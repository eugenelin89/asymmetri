import assert from "node:assert/strict";
import test from "node:test";
import { pilot } from "../content/project-one.ts";
import { questions } from "../content/assessment.ts";
import { roleCard, toggleTask, recommend } from "../lib/assessment.ts";
import { checkBackup, examples, initialRun, updateRun } from "../lib/backup-example.ts";
import { publishedOnly, rss } from "../lib/insights.ts";

test("each proposed role has a distinct assignment, limits and escalation", () => {
  assert.deepEqual(pilot.map(item => item.id), ["001", "002", "003"]);
  for (const role of pilot) {
    for (const field of ["name", "purpose", "input", "output", "tools", "limit", "failure", "escalation", "measure"]) {
      assert.ok(role[field]?.trim());
    }
  }
  assert.match(pilot[1].limit, /No sending/);
  assert.match(pilot[2].limit, /No production access/);
});

test("a copy cannot override missing or failed restore evidence", () => {
  assert.equal(checkBackup(examples.routine.report).status, "Checks passed");
  for (const report of [undefined, examples.missing.report, {}, { copy: "Success" }, { restore: "Passed" }]) {
    assert.equal(checkBackup(report).status, "Unknown");
    assert.match(checkBackup(report).decision, /Escalate/);
  }
  for (const report of [examples.failed.report, { restore: "Failed" }]) {
    assert.equal(checkBackup(report).status, "Unresolved");
    assert.match(checkBackup(report).decision, /open/);
  }
});

test("revealing a check never resolves an incident and switching or resetting clears it", () => {
  const failed = updateRun(initialRun, "failed");
  const revealed = updateRun(failed, "reveal");
  assert.equal(revealed.revealed, true);
  assert.equal(checkBackup(examples[revealed.scenario].report).status, "Unresolved");
  const missing = updateRun(revealed, "missing");
  assert.equal(missing.revealed, false);
  assert.deepEqual(updateRun(updateRun(missing, "reveal"), "reset"), initialRun);
});

test("three responsibilities maximum, reversible selection and a complete card per real task", () => {
  const tasks = Object.keys(questions.find(q => q.key === "tasks").choices).filter(key => key !== "none");
  assert.deepEqual(tasks.reduce(toggleTask, []), tasks.slice(0, 3));
  assert.deepEqual(toggleTask(toggleTask(tasks.slice(0, 3), tasks[0]), tasks[3]), tasks.slice(1, 4));
  for (const task of tasks) {
    const card = roleCard(task);
    for (const field of ["input", "title", "action", "approval", "measure"]) assert.ok(card[field]?.trim());
  }
});

test("manual review for rare and sensitive tasks leaves low-need advice intact", () => {
  const profile = { industry: ["other"], size: ["solo"], tasks: ["leads"], tools: ["mail"],
    hours: ["some"], adoption: ["new"], goal: ["time"], review: ["routine"] };
  assert.match(recommend(profile, { leads: "occasional" }).pilot, /manual for now/);
  assert.match(recommend({ ...profile, review: ["sensitive"] }, {}).pilot, /manual for now/);
  assert.match(recommend({ ...profile, hours: ["minimal"] }, {}).pilot, /Hold off/);
});

test("a Project One article needs both publication and an approved, complete finding", () => {
  const finding = { status: "owner-approved", start: "2026-01-01", end: "2026-01-02", sampleSize: 2,
    baseline: "Synthetic", method: "Fictional", result: "Example", limitations: "Illustrative" };
  const article = { slug: "public", status: "published", title: "Fictional", category: "AI Experiments",
    description: "Example only", published: "2026-01-03", finding };
  const records = [article, { ...article, status: "draft", slug: "hidden-draft" },
    ...[{ status: "draft" }, { sampleSize: 0 }, { end: "2025-01-02" }, { method: "" }].map(change =>
      ({ ...article, slug: "hidden-report", finding: { ...finding, ...change } }))];
  assert.deepEqual(publishedOnly(records), [article]);
  assert.doesNotMatch(rss(records, "https://example.org"), /hidden/);
});
