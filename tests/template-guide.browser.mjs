// Local builds only. Support delivery is intercepted; no real enquiries or mail.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const sites = [
  ["Main", process.env.TEMPLATE_MAIN_ORIGIN || "http://localhost:3181"],
  ["Business", process.env.TEMPLATE_BUSINESS_ORIGIN || "http://localhost:3182"],
];
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  for (const [site, base] of sites)
    for (const width of [1440, 390, 320]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } }),
        errors = [],
        requests = [];
      page.on("pageerror", (error) => errors.push(error.message));
      await page.addInitScript(() => {
        sessionStorage.setItem("jktl.chat.nudged", "1");
        localStorage.setItem(
          "jktl-pwa-remind-after",
          String(Date.now() + 86400000),
        );
      });
      let fails = false;
      await page.route("**/api/contact", async (route) => {
        const headers = {
          "Access-Control-Allow-Origin": base,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "content-type",
        };
        if (route.request().method() === "OPTIONS") {
          await route.fulfill({ status: 204, headers });
          return;
        }
        requests.push(route.request().postDataJSON());
        await route.fulfill({
          status: fails ? 503 : 200,
          headers,
          json: fails
            ? { error: "Fixture storage failure" }
            : { success: true, notified: true },
        });
      });
      await page.route("**/api/public/features", (route) =>
        route.fulfill({ json: { features: [] } }),
      );
      async function open(path) {
        assert.equal((await page.goto(base + path)).status(), 200);
        await page
          .getByRole("button", { name: "Chat with President", exact: true })
          .click();
        await page
          .getByRole("dialog", { name: "Free template help" })
          .waitFor();
      }
      const chat = () =>
        page.getByRole("dialog", { name: "Free template help" });
      async function ask(text) {
        const count = await chat()
          .locator('article[aria-label="Guide reply"]')
          .count();
        await chat()
          .getByRole("textbox", { name: "Ask about free templates" })
          .fill(text);
        await chat().getByRole("button", { name: "Send", exact: true }).click();
        await page.waitForFunction(
          (n) =>
            document.querySelectorAll(
              '[data-template-help] article[aria-label="Guide reply"]',
            ).length > n,
          count,
        );
        const finish = chat().getByRole("button", {
          name: "Show full reply",
          exact: true,
        });
        if (await finish.isVisible()) await finish.click();
        await page.waitForFunction(
          () =>
            !/(Typing reply|Checking the template guides)/.test(
              document.querySelector("[data-template-help] [role=status]")
                ?.textContent || "",
            ),
        );
        return await chat()
          .locator('article[aria-label="Guide reply"]')
          .last()
          .innerText();
      }
      await open("/templates");
      assert.match(await ask("Help me choose a template"), /kind of business/);
      assert.match(await ask("medical spa, full website"), /Nacre/);
      assert.equal(
        await chat()
          .getByRole("link", { name: "Preview Medical Spa — Nacre" })
          .getAttribute("href"),
        "https://jktl.com.ng/templates/nacre-aesthetics",
      );
      assert.match(await ask("Are the templates free?"), /without an account/);
      assert.equal(
        requests.length,
        0,
        "routine replies do not create enquiries",
      );
      await ask("Talk to a human");
      const form = chat().getByRole("form", {
        name: "Request human template support",
      });
      await form
        .getByLabel("Your name", { exact: true })
        .fill("Example Visitor");
      await form
        .getByLabel("Email address", { exact: true })
        .fill("visitor@example.test");
      fails = true;
      await form.getByRole("button", { name: "Send support request" }).click();
      await form
        .getByRole("status")
        .filter({ hasText: "could not be saved" })
        .waitFor();
      assert.equal(
        await form.getByLabel("Your name", { exact: true }).inputValue(),
        "Example Visitor",
      );
      fails = false;
      await form.getByRole("button", { name: "Send support request" }).click();
      await form
        .getByRole("status")
        .filter({ hasText: "sent to the JKTL team" })
        .waitFor();
      assert.equal(requests.at(-1).page, "/templates");
      assert.ok(requests.at(-1).chat.length > 0);

      await open("/templates/kora-coffee");
      await chat().getByLabel("Current template").waitFor();
      assert.match(
        await ask("What pages are included?"),
        /single-page landing/,
      );
      assert.equal(
        await chat()
          .getByRole("link", {
            name: "Select Coffee Shop Landing Page — Kora",
            exact: true,
          })
          .getAttribute("href"),
        "https://business.jktl.com.ng/login?template=kora-coffee",
      );
      assert.match(
        await ask("How do I publish my website?"),
        /choose an available JKTL website address/,
      );
      assert.match(
        await ask("How do I do that?"),
        /choose an available JKTL website address/,
      );

      await open("/templates/lumivie-skin");
      await chat().getByLabel("Current template").waitFor();
      assert.match(await ask("What pages are included?"), /multi-page website/);
      await page.frameLocator("iframe").locator("h1").first().waitFor();
      assert.equal(
        await page
          .frameLocator("iframe")
          .getByRole("button", { name: "Chat with President", exact: true })
          .count(),
        0,
      );
      assert.equal(
        await page.getByRole("dialog", { name: "Free template help" }).count(),
        1,
      );
      assert.equal(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        true,
      );
      await page.screenshot({
        path: `/tmp/jktl-template-guide-${site.toLowerCase()}-${width}.png`,
      });
      await chat()
        .getByRole("button", { name: "Request a person", exact: true })
        .click();
      const previewForm = chat().getByRole("form", {
        name: "Request human template support",
      });
      await previewForm
        .getByLabel("Your name", { exact: true })
        .fill("Example Visitor");
      await previewForm
        .getByLabel("Email address", { exact: true })
        .fill("visitor@example.test");
      await previewForm
        .getByLabel("Include the last 10 chat messages for context.")
        .uncheck();
      await previewForm
        .getByRole("button", { name: "Send support request" })
        .click();
      await previewForm
        .getByRole("status")
        .filter({ hasText: "sent to the JKTL team" })
        .waitFor();
      assert.equal(requests.at(-1).page, "/templates/lumivie-skin");
      assert.deepEqual(requests.at(-1).chat, []);
      await page.keyboard.press("Escape");
      assert.equal(await chat().count(), 0);
      await page.goto(base + "/template-canvas/lumivie-skin");
      await page.locator("h1").first().waitFor();
      assert.equal(await page.locator("[data-template-help]").count(), 0);
      assert.deepEqual(errors, []);
      console.log(
        JSON.stringify({
          site,
          width,
          context: true,
          followups: true,
          exactTemplateSelection: true,
          typing: true,
          humanDelivery: "success/failure/consent fixtures",
          oneOuterWidget: true,
          overflow: false,
          errors,
        }),
      );
      await page.close();
    }
  const page = await browser.newPage();
  await page.goto(sites[0][1] + "/pricing");
  await page
    .getByRole("button", { name: "Chat with President", exact: true })
    .click();
  await page.getByRole("dialog", { name: "JKTL guide chat" }).waitFor();
  await page.close();
  console.log("General Main chat outside templates remains available.");
} finally {
  await browser.close();
}
