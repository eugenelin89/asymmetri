// Uses the optional Playwright setup documented in docs/TESTING.md.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH });
const page = await browser.newPage({
  baseURL: process.env.REVIEW_URL ?? "http://127.0.0.1:4317",
  reducedMotion: "reduce",
});
const errors = [];
page.on("pageerror", error => errors.push(error.message));
page.on("console", message => {
  if (message.type() === "error") errors.push(message.text());
});

async function checkLayout(state) {
  const layout = await page.evaluate(() => {
    const section = document.querySelector('section[aria-label="Browse articles"]');
    const bounds = el => el.getBoundingClientRect();
    const items = [...section.querySelectorAll('a[href^="/insights/"], button')];
    const end = Math.max(...items.map(el => bounds(el).bottom));
    const links = [...document.querySelectorAll("main a")].filter(el => !section.contains(el));
    return {
      overflow: document.documentElement.scrollWidth - innerWidth,
      outside: Math.round(end - bounds(section).bottom),
      clearance: Math.round(Math.min(...links.map(el => bounds(el).top)) - end),
    };
  });
  const context = JSON.stringify({ width: page.viewportSize().width, state, ...layout });
  assert.ok(layout.clearance >= 16 && layout.outside <= 0 && layout.overflow <= 0, context);
}

try {
  await page.goto("/insights");
  await page.evaluate(() => document.fonts.ready);
  const results = page.locator('main a[href^="/insights/"]');
  const search = page.getByRole("searchbox");
  const total = await results.count();
  assert.ok(total > 1);
  for (const width of [1440, 1280, 921, 920, 768, 701, 700, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await checkLayout("all");
    await search.fill("maintain computer systems");
    await page.locator('main a[href="/insights/maintaining-computer-systems"]').waitFor();
    await page.waitForFunction(() => document.querySelectorAll('main a[href^="/insights/"]').length === 1);
    await checkLayout("one result");
    await search.fill("no-such-article-987654");
    const clear = page.getByRole("button", { name: "Clear search and filters" });
    await clear.waitFor();
    await checkLayout("no results");
    await clear.focus();
    await page.keyboard.press("Enter");
    await page.getByRole("button", { name: "Asymmetri One" }).click();
    await page.getByRole("button", { name: "Asymmetri One", pressed: true }).waitFor();
    await checkLayout("series");
    await page.getByRole("button", { name: "All", exact: true }).click();
    assert.equal(await results.count(), total);
    await checkLayout("reset");
    console.log("Layout passed", width);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
