/* Read-only production-build checks. Business reads and email-provider outcomes use test fixtures. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const { chromium } = require("playwright");
const base = process.env.MAIN_URL || "http://localhost:3317";
const output = process.env.OUTPUT_DIR || "/tmp/jktl-ict-review";
const serviceSlugs = [
  "ict-equipment-supply",
  "printer-supplies-maintenance",
  "software-licensing-deployment",
  "it-support-maintenance",
  "cybersecurity-data-protection",
  "websites-business-software",
];
(async () => {
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: ["--no-sandbox"],
  });
  const errors = [],
    checks = [];
  try {
    for (const width of [1440, 1280, 768, 390, 320]) {
      const page = await browser.newPage({
        viewport: { width, height: 950 },
        reducedMotion: "reduce",
      });
      page.on("pageerror", (error) => errors.push(error.message));
      await page.route("https://business.jktl.com.ng/**", (route) =>
        route.fulfill({
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": base,
            "Access-Control-Allow-Credentials": "true",
          },
          body: JSON.stringify({
            features: [],
            appearance: { main: "christmas", business: "christmas" },
            reviews: [],
            items: [],
            approved: false,
            knowledge: [],
          }),
        }),
      );
      await page.route("**/api/pages/nav-items", (route) =>
        route.fulfill({
          contentType: "application/json",
          body: '{"nav":[],"footer":[]}',
        }),
      );
      for (const route of [
        "/",
        "/services",
        ...serviceSlugs.map((slug) => `/services/${slug}`),
        "/about",
        "/industries",
        "/contact",
        "/pricing",
        "/products/invoicing-payments",
        "/solutions/online-payments",
        "/how-it-works",
        "/templates/law-firm",
      ]) {
        const response = await page.goto(base + route, {
          waitUntil: "domcontentloaded",
        });
        assert.equal(response.status(), 200, route);
        assert.equal(await page.locator("h1").count(), 1, route);
        assert.equal(
          new URL(
            await page.locator('link[rel="canonical"]').getAttribute("href"),
          ).href,
          new URL(route, "https://jktl.com.ng").href,
        );
        assert.ok(
          (
            await page
              .locator('meta[name="description"]')
              .getAttribute("content")
          ).length > 80,
          route,
        );
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          true,
          route + " overflow at " + width,
        );
        checks.push({ route, width, status: 200 });
        if (route === "/") {
          assert.match(
            await page.locator("h1").innerText(),
            /ICT Equipment, Software Licensing and Technical Support/,
          );
          assert.equal(
            await page
              .getByRole("link", { name: "Create an Invoice", exact: true })
              .getAttribute("href"),
            "https://business.jktl.com.ng/signup?next=invoices",
          );
          assert.equal(
            await page
              .getByRole("link", {
                name: "Explore Free Templates",
                exact: true,
              })
              .getAttribute("href"),
            "/templates",
          );
          await page
            .locator('[data-seasonal-decoration="christmas"]')
            .waitFor();
          if ([1440, 390].includes(width))
            await page.screenshot({
              path: `${output}/home-${width}.png`,
              fullPage: true,
            });
        }
        if (route === "/templates/law-firm")
          assert.equal(
            await page
              .getByRole("link", { name: "Select Template", exact: false })
              .getAttribute("href"),
            "https://business.jktl.com.ng/login?template=law-firm",
          );
      }
      await page.goto(base + "/");
      if (width < 1280)
        await page
          .getByRole("button", { name: "Open navigation", exact: true })
          .click();
      await page.getByRole("button", { name: "Services", exact: true }).click();
      const equipment = page
        .locator(`#${width < 1280 ? "mobile" : "desktop"}-services`)
        .getByRole("link", { name: /^ICT Equipment Supply/ });
      await equipment.click();
      await page.waitForURL("**/services/ict-equipment-supply");
      if (width < 1280)
        await page
          .getByRole("button", { name: "Open navigation", exact: true })
          .click();
      await page
        .getByRole("button", { name: "JKTL Business", exact: true })
        .click();
      const businessMenu = page.locator(
        `#${width < 1280 ? "mobile" : "desktop"}-business`,
      );
      assert.equal(
        await businessMenu
          .getByRole("link", { name: /^Business sign in/ })
          .getAttribute("href"),
        "https://business.jktl.com.ng/login",
      );
      await businessMenu
        .getByRole("link", { name: /^Free invoicing/ })
        .waitFor();
      await page.keyboard.press("Escape");
      assert.equal(
        await page
          .locator(
            width < 1280
              ? '[aria-controls="mobile-navigation"]'
              : '[aria-controls="desktop-business"]',
          )
          .getAttribute("aria-expanded"),
        "false",
      );
      await page.goto(
        base +
          "/contact?service=software-licensing-deployment&product=business-email&plan=standard&billing=monthly#quotation",
      );
      assert.equal(
        await page.locator('select[name="service"]').inputValue(),
        "software-licensing-deployment",
      );
      await page.getByLabel("Name *", { exact: true }).fill("Example Reviewer");
      await page
        .getByLabel("Email *", { exact: true })
        .fill("reviewer@example.test");
      await page
        .getByLabel("Phone number *", { exact: true })
        .fill("+234 800 000 0000");
      await page
        .getByLabel("Location *", { exact: true })
        .fill("Port Harcourt, Rivers");
      await page
        .getByLabel("Requirements *", { exact: true })
        .fill("Please quote for five software licences. Test fixture only.");
      let body;
      await page.route("**/api/contact", (route) => {
        body = route.request().postDataJSON();
        return route.fulfill({
          status: 503,
          contentType: "application/json",
          body: JSON.stringify({
            success: false,
            error: "Delivery unavailable. Please email info@jktl.com.ng.",
          }),
        });
      });
      await page
        .getByRole("button", { name: "Send quotation request", exact: true })
        .click();
      await page.locator('form [role="alert"]').waitFor();
      assert.equal(
        await page
          .getByRole("heading", { name: "Enquiry sent to JKTL" })
          .count(),
        0,
      );
      assert.equal(
        await page.getByLabel("Requirements *", { exact: true }).inputValue(),
        "Please quote for five software licences. Test fixture only.",
      );
      assert.equal(body.service, "software-licensing-deployment");
      assert.equal(body.product, "business-email");
      assert.equal(body.billing, "monthly");
      await page.route("**/api/contact", (route) =>
        route.fulfill({
          contentType: "application/json",
          body: JSON.stringify({ success: true }),
        }),
      );
      await page
        .getByRole("button", { name: "Send quotation request", exact: true })
        .click();
      await page
        .getByRole("heading", { name: "Enquiry sent to JKTL", exact: true })
        .waitFor();
      if (width === 390)
        await page.screenshot({
          path: `${output}/quotation-success-390.png`,
          fullPage: true,
        });
      await page.close();
      console.log(
        `Passed ${width}px: corporate routes, SEO, navigation, templates, quotation success/failure and product enquiry context.`,
      );
    }
    const context = await browser.newContext({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    for (const route of [
      "/",
      "/services",
      ...serviceSlugs.map((slug) => "/services/" + slug),
    ]) {
      await page.goto(base + route, { waitUntil: "domcontentloaded" });
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(await page.locator("h1").isVisible(), true);
      assert.ok(
        await page
          .locator('a[href="/contact#quotation"], a[href^="/contact?service="]')
          .count(),
      );
    }
    const xml = await (await context.request.get(base + "/sitemap.xml")).text();
    const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(
      (match) => new URL(match[1]).pathname,
    );
    for (const route of [
      "/services",
      ...serviceSlugs.map((slug) => "/services/" + slug),
    ])
      assert.ok(paths.includes(route), route);
    assert.equal(paths.length, new Set(paths).size);
    assert.equal(
      paths.filter((route) => route.startsWith("/templates/")).length,
      42,
    );
    const summary = {
      checkedPages: checks.length,
      widths: [1440, 1280, 768, 390, 320],
      sitemapUrls: paths.length,
      indexableTemplates: 42,
      servicePages: 7,
      errors,
    };
    fs.writeFileSync(
      `${output}/summary.json`,
      JSON.stringify(summary, null, 2),
    );
    assert.deepEqual(errors, []);
    console.log(JSON.stringify(summary));
    await context.close();
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
