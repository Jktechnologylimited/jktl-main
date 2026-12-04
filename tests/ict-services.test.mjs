import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ts from "typescript";
import * as routing from "../lib/seo/routing.mjs";
const require = createRequire(import.meta.url);
function load(file, dependencies = {}) {
  const mod = { exports: {} };
  const code = ts.transpileModule(
    readFileSync(new URL(file, import.meta.url), "utf8"),
    {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
        jsx: ts.JsxEmit.ReactJSX,
        esModuleInterop: true,
      },
    },
  ).outputText;
  new Function("require", "module", "exports", code)(
    (id) => (id in dependencies ? dependencies[id] : require(id)),
    mod,
    mod.exports,
  );
  return mod.exports;
}
const services = load("../data/ict-services.ts");
const validation = load("../lib/quotation-request.ts", {
  "@/data/ict-services": services,
});
const valid = {
  type: "ict-quotation",
  name: "Example Visitor",
  businessName: "Example School",
  email: "VISITOR@example.test",
  phone: "+234 800 000 0000",
  location: "Yenagoa, Bayelsa",
  service: "ict-equipment-supply",
  message: "We need five laptops and help with setup.",
  product: "business-email",
  plan: "standard",
  billing: "yearly",
};

test("quotation validation requires the requested contact/scope fields and retains existing product context", () => {
  const inquiry = validation.quotationRequest(valid);
  assert.equal(inquiry.email, "visitor@example.test");
  assert.equal(inquiry.service, "ICT Equipment Supply");
  assert.equal(inquiry.meta.location, valid.location);
  assert.equal(inquiry.meta.product, "business-email");
  assert.equal(inquiry.meta.plan, "standard");
  assert.equal(inquiry.meta.billing, "yearly");
  for (const change of [
    { name: "" },
    { email: "bad" },
    { email: "hello@example.test\nBcc: other@test.test" },
    { phone: "call me" },
    { phone: "123" },
    { location: "" },
    { service: "invented-service" },
    { message: "" },
    { message: "x".repeat(5001) },
    { businessName: {} },
    { website: "spam.test" },
    { product: "x".repeat(81) },
  ])
    assert.equal(
      validation.quotationRequest({ ...valid, ...change }),
      null,
      JSON.stringify(change).slice(0, 90),
    );
  assert.equal(
    validation.quotationRequest({ ...valid, businessName: undefined })
      .businessName,
    "",
  );
});

test("quotation delivery uses the existing store/provider, fixes the recipient, escapes HTML and never reports an unaccepted email as sent", async () => {
  let storage = true,
    mailState = "ok";
  const saved = [],
    mail = [];
  const api = load("../app/api/contact/route.ts", {
    "@/lib/quotation-request": validation,
    "@/lib/template-support-request": { templateSupportRequest: () => null },
    "@/lib/inquiries": {
      saveInquiry: async (input) => {
        saved.push(input);
        return storage;
      },
    },
    "@/lib/mail-layout": load("../lib/mail-layout.ts"),
    "@/lib/mail": {
      sendMainMail: async (input) => {
        mail.push(input);
        if (mailState === "throw") throw Error("provider unavailable");
        return mailState === "missing" ? undefined : { ok: mailState === "ok" };
      },
    },
  });
  const { NextRequest } = require("next/server");
  const post = (data, origin = "https://jktl.com.ng") =>
    api.POST(
      new NextRequest("https://jktl.com.ng/api/contact", {
        method: "POST",
        headers: { origin, "content-type": "application/json" },
        body: JSON.stringify(data),
      }),
    );
  let response = await post({
    ...valid,
    message: 'Need <script>alert("x")</script>',
    to: ["other@example.test"],
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.deepEqual(mail[0].to, ["info@jktl.com.ng"]);
  assert.ok(!mail[0].html.includes("<script>"));
  assert.ok(mail[0].html.includes("&lt;script&gt;"));
  assert.match(mail[0].text, /Yenagoa/);
  assert.equal(saved[0].meta.serviceId, "ict-equipment-supply");
  assert.equal((await post(valid, "https://evil.test")).status, 403);
  assert.equal((await post({ ...valid, phone: "bad" })).status, 400);
  assert.equal(saved.length, 1);
  for (mailState of ["missing", "reject", "throw"]) {
    response = await post(valid);
    assert.equal(response.status, 503);
    const body = await response.json();
    assert.equal(body.success, false);
    assert.match(body.error, /saved.*could not notify/);
    assert.match(body.error, /info@jktl.com.ng/);
  }
  storage = false;
  mailState = "missing";
  response = await post(valid);
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /could not deliver/);
  mailState = "ok";
  assert.equal(
    (await post(valid)).status,
    200,
    "Provider acceptance remains a real submission if the optional storage is unavailable",
  );
});

test("six static services render one meaningful H1, self-canonicals, useful scope, quotation links and honest structured data", async () => {
  const Link = ({ children, ...props }) => createElement("a", props, children);
  const icons = Object.fromEntries(
    services.ictServices.map((service) => [service.icon, () => null]),
  );
  const metadata = load("../lib/seo/metadata.ts", { "./routing.mjs": routing });
  const page = load("../app/services/[service]/page.tsx", {
    "@/data/ict-services": services,
    "@/lib/seo/metadata": metadata,
    "@/components/corporate/ServiceCards": { serviceIcons: icons },
    "@/components/corporate/QuotationCTA": { QuotationCTA: () => null },
    "next/link": Link,
    "next/navigation": {
      notFound: () => {
        throw Error("404");
      },
    },
  });
  assert.equal(page.dynamicParams, false);
  assert.equal(page.generateStaticParams().length, 6);
  const titles = new Set();
  for (const service of services.ictServices) {
    const params = { params: Promise.resolve({ service: service.slug }) };
    const meta = await page.generateMetadata(params);
    titles.add(meta.title);
    assert.equal(
      meta.alternates.canonical,
      `https://jktl.com.ng/services/${service.slug}`,
    );
    const html = renderToStaticMarkup(await page.default(params));
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    assert.ok(html.includes(service.name.replace(/&/g, "&amp;")));
    assert.ok(html.includes(services.quotationUrl(service.slug)));
    const schema = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
    );
    assert.equal(schema["@graph"][0].url, meta.alternates.canonical);
    assert.equal(schema["@graph"][0].provider.name, "JK Technology Limited");
    assert.equal("offers" in schema["@graph"][0], false);
    assert.equal("address" in schema["@graph"][0].provider, false);
  }
  assert.equal(titles.size, 6);
  await assert.rejects(
    () => page.default({ params: Promise.resolve({ service: "missing" }) }),
    /404/,
  );
});

test("corporate guide answers quotation questions without redirecting visitors into account support", () => {
  const kb = load("../lib/support-knowledge.ts");
  const answer = kb.guideReply("Which ICT services does JKTL provide?");
  assert.equal(answer.guides[0].route, "/services");
  assert.match(answer.reply, /quotation-based/);
  assert.match(answer.reply, /info@jktl.com.ng/);
  assert.ok(!answer.reply.includes("request a human in Help & support"));
  const library = load("../components/support/HelpLibrary.tsx", {
    "@/lib/support-knowledge": kb,
    "next/link": ({ children, ...props }) =>
      createElement("a", props, children),
    "lucide-react": { ArrowUpRight: () => null },
  });
  const html = renderToStaticMarkup(createElement(library.HelpLibrary));
  assert.ok(html.includes('href="/services"'));
  assert.ok(!html.includes('href="https://business.jktl.com.ng/services"'));
});
