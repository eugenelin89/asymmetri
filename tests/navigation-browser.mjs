// Requires the same optional Playwright setup as workforce-browser.mjs.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH });
const baseURL = process.env.REVIEW_URL ?? "http://127.0.0.1:4317";
const page = await browser.newPage({ baseURL, reducedMotion: "reduce" });
const errors = [];
page.on("pageerror", error => errors.push(error.message));
page.on("console", message => {
  if (message.type() === "error") errors.push(message.text());
});
page.setDefaultTimeout(8000);

async function visit(path) {
  const response = await page.goto(path, { waitUntil: "load" });
  assert.equal(response.status(), 200, path);
  assert.deepEqual(await page.evaluate(() => {
    const issues = [];
    if (document.documentElement.scrollWidth > innerWidth) issues.push("Overflow");
    for (const link of document.querySelectorAll("main a[href^='#']")) {
      if (!document.getElementById(link.hash.slice(1))) issues.push(link.hash);
    }
    for (const image of document.images) {
      if (!image.hasAttribute("alt") || (image.complete && !image.naturalWidth)) issues.push(image.src);
    }
    return issues;
  }), [], path);
}

try {
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await visit("/");
    const nav = page.locator("header nav").first();
    const learn = nav.locator("summary", { hasText: "Learn" });
    await learn.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").getAttribute("href"), "/insights");
    assert.ok(await page.locator(":focus").evaluate(el => getComputedStyle(el).outlineStyle !== "none"));
    await page.keyboard.press("Escape");
    assert.ok(await learn.evaluate(el => el === document.activeElement));
    assert.equal(await nav.locator("details[open]").count(), 0);
    for (const summary of await nav.locator("summary").all()) {
      await summary.click();
      assert.equal(await nav.locator("details[open]").count(), 1);
      assert.ok(await nav.locator("details[open] a:visible").evaluateAll(items =>
        items.length > 0 && items.every(el => {
          const box = el.getBoundingClientRect();
          return box.left >= 0 && box.right <= innerWidth && box.height >= 44;
        })));
    }
    await page.locator("h1").click();
    assert.equal(await nav.locator("details[open]").count(), 0);
    await nav.locator('a[href="/projects"]').click();
    await page.waitForURL("**/projects");
    const search = page.getByRole("searchbox");
    await search.fill("motion support");
    await page.locator("main article").first().waitFor();
    await page.waitForFunction(() => document.querySelectorAll("main article").length === 1);
    assert.equal(await page.locator("main article h3 a").getAttribute("href"), "/motion");
    await search.fill("no-such-entry");
    await page.getByText(/No matches/).waitFor();
    await search.fill("n8n");
    await page.locator('main a[href="/insights/n8n-or-python"]').waitFor();
    await search.fill("");
    await page.locator("main #collection-0").waitFor();
    for (const path of ["/projects", "/services", "/faq", "/jobs", "/portfolio", "/insights",
      "/insights/n8n-or-python", "/resources", "/resources/roi", "/sports", "/labs", "/support"]) {
      await visit(path);
    }
    await nav.locator("summary", { hasText: "More" }).click();
    await nav.locator('a[href="/projects"]').click();
    await page.waitForURL("**/projects");
    console.log("Menu, focus, search, anchors, product return and layout passed", width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
