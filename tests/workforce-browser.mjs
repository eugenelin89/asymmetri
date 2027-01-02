// Run against a local production preview. Playwright is an optional external test tool.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir } from "node:fs/promises";

const { chromium } = createRequire(import.meta.url)("playwright");
const baseURL = "http://127.0.0.1:4317";
const output = process.env.REVIEW_OUTPUT;
if (output) await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH });
const page = await browser.newPage({ baseURL, reducedMotion: "reduce" });
page.setDefaultTimeout(6000);
const errors = [];
page.on("pageerror", error => errors.push(error.message));
page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
const button = name => page.getByRole("button", { name, exact: true });
const go = async path => {
  const response = await page.goto(path, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
};
const shot = async name => {
  if (output) await page.screenshot({ path: `${output}/${name}.png`, fullPage: true });
};
const text = selector => page.locator(selector).innerText();
const fit = async () => assert.ok(await page.evaluate(() =>
  document.documentElement.scrollWidth <= innerWidth &&
  [...document.images].every(img => img.hasAttribute("alt") && (!img.complete || img.naturalWidth > 0))),
  page.url() + " layout or image error");

try {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
    for (const path of ["/", "/project-one", "/services", "/assessment"]) {
      await go(path);
      assert.equal(await page.locator("h1").count(), 1);
      assert.equal(new URL(await page.locator("link[rel=canonical]").getAttribute("href")).href, "https://asymmetri.co" + path);
      assert.equal(await page.locator('meta[property="og:title"]').getAttribute("content"), await page.title());
      await fit();
      assert.deepEqual(await page.locator("header nav a:visible, main button:visible, main label:visible, main a:not(p a):visible, main summary:visible").evaluateAll(elements =>
        elements.filter(el => el.getBoundingClientRect().height < 44).map(el => el.innerText)), []);
      await shot((path.slice(1) || "home") + "-" + width);
      await page.keyboard.press("Tab");
      assert.match(await text(":focus"), /Skip to content/);
      await page.keyboard.press("Enter");
      assert.equal(await page.locator(":focus").getAttribute("id"), "main-content");
      assert.ok(await page.locator(":focus").evaluate(el => getComputedStyle(el).outlineStyle !== "none"));
      if (output) await page.pdf({ path: `${output}/${path.slice(1) || "home"}.pdf`, format: "Letter" });
    }
    console.log("Layout and keyboard", width);
  }
  await go("/");
  await page.getByText("Explore Project One", { exact: false }).first().click();
  await page.waitForURL(baseURL + "/project-one");
  await page.waitForLoadState("networkidle");
  const radios = page.locator('input[name="pilot"]');
  await radios.first().focus();
  for (const name of ["AI Chief of Staff", "Research and Business Development Analyst", "Systems Administrator"]) {
    assert.equal(await text("main section:first-of-type h3"), name);
    await page.keyboard.press("ArrowRight");
  }
  const demo = page.locator("#backup");
  for (const [mode, status] of [["Routine run", "Checks passed"], ["Failed restore", "Unresolved"], ["Missing report", "Unknown"]]) {
    await button(mode).click();
    assert.equal(await demo.locator("strong").innerText(), status);
    await button("Reveal next check").click();
    assert.equal(await demo.locator("strong").innerText(), status);
    assert.match(await demo.innerText(), /Next check/);
    if (mode === "Failed restore" && output) await demo.screenshot({ path: output + "/failed.png" });
    await button("Reset").click();
    assert.equal(await demo.locator("strong").innerText(), "Checks passed");
    assert.doesNotMatch(await demo.innerText(), /Next check/);
  }

  await go("/services");
  const ids = ["opportunity-assessment", "process-analysis", "vendor-evaluation", "adoption", "training-support",
    "personal-assistant", "automation", "integration", "custom-applications", "knowledge", "project-management",
    "agents", "workflow-monitoring", "maintenance", "systems", "recovery", "application-monitoring", "quality",
    "cost", "handover", "advisory"];
  assert.deepEqual(await page.locator("main details").evaluateAll(items => items.map(el => el.id)), ids);
  assert.deepEqual(await page.locator("main script[type='application/ld+json']").evaluate(el =>
    JSON.parse(el.textContent)["@graph"].map(item => item.url.split("#")[1])), ids);
  for (const id of ids) assert.equal(await page.locator(`#${id} a[href^='mailto:']`).count(), 1);
  for (const link of await page.locator("main a[href^='#']").all()) {
    assert.equal(await page.locator(await link.getAttribute("href")).count(), 1);
  }
  await go("/");
  await page.locator("#examples-title summary").click();
  await page.getByRole("button", { name: /Next step/ }).click();
  assert.equal(await page.locator("#examples-title ol button").nth(1).getAttribute("aria-current"), "step");
  await page.locator("#problems summary").click();
  await page.getByRole("link", { name: /Design your AI team/ }).click();
  await page.waitForURL(baseURL + "/assessment#design-your-team");
  await page.waitForLoadState("networkidle");
  const requests = [];
  const record = request => requests.push(request.url());
  page.on("request", record);
  const choices = page.locator("#design-your-team input[type=checkbox]");
  for (const i of [0, 1, 2]) await choices.nth(i).check();
  assert.ok(await choices.nth(3).isDisabled());
  await page.locator("input[name=priority]").nth(1).check();
  assert.match(await text("#design-your-team h3"), /lead follow-up/);
  await choices.nth(1).uncheck();
  assert.ok(await choices.nth(3).isEnabled());
  assert.match(await text("#design-your-team h3"), /inbox/);
  await shot("role-card");
  await button("Use this task in question 3 ↓").click();
  for (const key of ["industry", "size", "tasks", "tools", "hours", "adoption", "goal", "review"]) {
    const input = page.locator(`input[name="${key}"]`).first();
    if (key === "tasks") assert.ok(await input.isChecked());
    else if (key === "hours") await page.locator("input[value=some]").check();
    else await input.check();
    await page.getByRole("button", { name: /Continue|See my results/ }).click();
  }
  assert.match(await text("h1"), /first opportunities/);
  const draft = await page.locator("main a[href^='mailto:']").getAttribute("href");
  assert.ok(!draft.includes("body="));
  assert.equal(page.url(), baseURL + "/assessment#design-your-team");
  assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie]), [0, 0, ""]);
  assert.deepEqual(requests, []);
  page.off("request", record);
  if (output) await page.pdf({ path: output + "/report.pdf", format: "Letter" });
  await page.evaluate(() => { navigator.clipboard.writeText = async () => { throw Error("denied"); }; });
  await button("Copy summary").click();
  await page.locator("textarea[readonly]").waitFor();
  await button("Restart assessment").click();
  assert.equal(await page.locator("input:checked").count(), 0);
  await button("Skip to the eight questions ↓").click();
  assert.ok(await page.locator(":focus").getByText("Question 1 of 8").count());
  assert.deepEqual(errors, []);
  console.log("Pilot, backup, catalogue, delegation, private assessment, restart and skip passed");
} finally {
  await browser.close();
}
