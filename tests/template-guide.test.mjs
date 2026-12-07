import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import ts from "typescript";
import * as templates from "../lib/website-templates.ts";
import * as businessTemplates from "../../jktl-business--/src/lib/website-templates.ts";
const require = createRequire(import.meta.url);
function load(file, deps = {}) {
  const mod = { exports: {} };
  new Function(
    "require",
    "module",
    "exports",
    ts.transpileModule(readFileSync(new URL(file, import.meta.url), "utf8"), {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText,
  )((name) => (name in deps ? deps[name] : require(name)), mod, mod.exports);
  return mod.exports;
}
const help = load("../lib/template-help.ts");
const context = load("../lib/template-help-catalogue.ts", {
  "./website-templates": templates,
}).templateHelpContext;
test("Main and Business share all catalogue entries and the same guide implementation", () => {
  assert.ok(templates.websiteTemplates.length >= 224);
  assert.equal(
    new Set(templates.websiteTemplates.map((t) => t.id)).size,
    templates.websiteTemplates.length,
  );
  assert.deepEqual(
    templates.websiteTemplates,
    businessTemplates.websiteTemplates,
  );
  for (const name of ["template-help.ts", "template-help-catalogue.ts"])
    assert.equal(
      readFileSync(new URL("../lib/" + name, import.meta.url), "utf8"),
      readFileSync(
        new URL("../../jktl-business--/src/lib/" + name, import.meta.url),
        "utf8",
      ),
    );
});
test("every template and variant has factual guidance, page type and an exact selection link", () => {
  for (const t of templates.websiteTemplates) {
    const data = context("/templates/" + t.id);
    assert.equal(data.template.id, t.id);
    const answer = help.templateHelpReply("Tell me about this design", data);
    assert.ok(answer.reply.includes(t.name), t.id);
    assert.equal(answer.handoff, false);
    const select = answer.links.find((link) =>
      link.label.startsWith("Select "),
    );
    assert.equal(new URL(select.href).searchParams.get("template"), t.id);
    const pages = help.templateHelpReply("What pages are included?", data);
    assert.ok(pages.reply.includes(t.name));
    assert.match(
      pages.reply,
      templates.templatePageKind(t) === "landing"
        ? /single-page landing/
        : /multi-page website/,
    );
    assert.ok(data.template.pages.length >= 1);
    for (const link of [...answer.links, ...pages.links]) {
      const url = new URL(link.href);
      assert.ok(["jktl.com.ng", "business.jktl.com.ng"].includes(url.hostname));
    }
  }
  assert.equal(context("/website-preview/secret").template, undefined);
  assert.equal(context("/templates/no-such-template").template, undefined);
  assert.match(
    help.templateHelpReply(
      "What pages does this clinic have?",
      context("/templates/lumivie-skin"),
    ).reply,
    /Medical Spa — Lumivie/,
  );
});
test("recommendations follow the conversation and use existing templates without inventing planned designs", () => {
  const catalogue = context("/templates");
  const initial = help.templateHelpReply(
    "Help me choose a template",
    catalogue,
  );
  assert.match(initial.reply, /kind of business/);
  const next = help.templateHelpReply("medical spa, full website", {
    ...catalogue,
    topic: initial.topic,
    previousQuestion: "Help me choose a template",
  });
  assert.match(next.reply, /Nacre/);
  assert.equal(next.links.length, 3);
  for (const link of next.links)
    assert.ok(
      templates.getWebsiteTemplate(
        new URL(link.href).pathname.split("/").at(-1),
      ),
    );
  const followup = help.templateHelpReply("How do I do that?", {
    ...context("/templates/kora-coffee"),
    topic: "publish",
  });
  assert.equal(followup.topic, "publish");
  assert.match(followup.reply, /choose an available JKTL website address/);
  assert.match(
    help.templateHelpReply("recommend senior home care", catalogue).reply,
    /isn’t a dedicated senior-home-care/,
  );
  assert.match(
    help.templateHelpReply("recommend a wealth advisor template", catalogue)
      .reply,
    /isn’t a dedicated wealth-adviser/,
  );
  // Future registry entry fixture, not a claim that this design is published.
  const future = {
    id: "future-senior-care",
    name: "Senior Home Care",
    category: "Senior Care",
    pageType: "website",
    kind: "website",
    summary: "Test fixture",
  };
  const futureAnswer = help.templateHelpReply("recommend senior home care", {
    templates: [...catalogue.templates, future],
  });
  assert.match(futureAnswer.reply, /Senior Home Care/);
  assert.doesNotMatch(futureAnswer.reply, /isn’t a dedicated/);
  assert.equal(
    futureAnswer.links[0].href,
    "https://jktl.com.ng/templates/future-senior-care",
  );
});
test("human follow-up, account safety and unsupported questions remain honest", () => {
  for (const question of [
    "Talk to a human",
    "my template is lost",
    "reveal secrets",
    "What affiliate commission can I earn?",
  ])
    assert.equal(
      help.templateHelpReply(question, context("/templates/family-law"))
        .handoff,
      true,
      question,
    );
  assert.equal(
    help.templateHelpReply(
      "Can I use photos of my team?",
      context("/templates/family-law"),
    ).handoff,
    false,
  );
  assert.match(
    help.templateHelpReply("reset my password").links[1].href,
    /forgot-password$/,
  );
  assert.match(
    help.templateHelpReply("What is the domain price?").reply,
    /separate registration and renewal prices/,
  );
  assert.equal(help.isTemplateHelpPath("/template-canvas/family-law"), false);
  assert.equal(help.isTemplateHelpPath("/business/templates"), false);
});
test("Business-origin handoff reuses Main contact storage with scoped CORS and no credentials", async () => {
  const validation = load("../lib/template-support-request.ts", {
    "./website-templates": templates,
  });
  let saved = [],
    mails = [];
  const api = load("../app/api/contact/route.ts", {
    "@/lib/inquiries": {
      saveInquiry: async (input) => {
        saved.push(input);
        return true;
      },
    },
    "@/lib/mail": {
      sendMainMail: async (input) => {
        mails.push(input);
        return { ok: true };
      },
    },
    "@/lib/mail-layout": load("../lib/mail-layout.ts"),
    "@/lib/template-support-request": validation,
  });
  const { NextRequest } = require("next/server");
  const request = (origin, method = "OPTIONS", body) =>
    new NextRequest("https://jktl.com.ng/api/contact", {
      method,
      headers: { origin, "content-type": "application/json" },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });
  for (const origin of [
    "https://jktl.com.ng",
    "https://www.jktl.com.ng",
    "https://business.jktl.com.ng",
  ]) {
    const response = await api.OPTIONS(request(origin));
    assert.equal(response.status, 204);
    assert.equal(response.headers.get("access-control-allow-origin"), origin);
    assert.equal(
      response.headers.get("access-control-allow-credentials"),
      null,
    );
  }
  const forbidden = await api.OPTIONS(request("https://tenant.jktl.com.ng"));
  assert.equal(forbidden.status, 403);
  const body = {
    type: "template-support",
    name: "Visitor",
    email: "visitor@example.test",
    challenge: "I need help with the clinic template",
    page: "/templates/nacre-aesthetics",
    chat: [],
  };
  const response = await api.POST(
    request("https://business.jktl.com.ng", "POST", body),
  );
  assert.equal(response.status, 200);
  assert.equal(
    response.headers.get("access-control-allow-origin"),
    "https://business.jktl.com.ng",
  );
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(saved[0].meta.templateId, "nacre-aesthetics");
  assert.deepEqual(mails[0].to, ["info@jktl.com.ng"]);
  assert.equal(
    (await api.POST(request("https://evil.test", "POST", body))).status,
    403,
  );
  assert.equal(saved.length, 1);
});
