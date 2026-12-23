import test from "node:test";
import assert from "node:assert/strict";
import { recommend } from "../lib/assessment.ts";
import { questions } from "../content/assessment.ts";

const realtor = {
  industry: ["property"], size: ["solo"], tasks: ["email", "leads", "scheduling"],
  tools: ["crm", "mail"], hours: ["moderate"], adoption: ["trial"], goal: ["sales"], review: ["routine"],
};
const agency = {
  ...realtor, industry: ["leads"], size: ["team"], tasks: ["reports", "leads", "support"],
  tools: ["forms", "crm"], hours: ["high"], adoption: ["connected"],
};
const education = {
  ...realtor, industry: ["education"], size: ["small"], tasks: ["projects", "documents", "email"],
  tools: ["files", "sheets"], goal: ["accuracy"], review: ["sensitive"],
};
const first = (profile, rates = {}) => recommend(profile, rates).opportunities[0];

test("independent realtor prioritizes lead follow-up with a personal review", () => {
  const report = recommend(realtor, { leads: "daily" });
  assert.equal(report.opportunities[0].id, "leads");
  assert.match(report.next, /yourself/);
  assert.match(report.pilot, /template/);
  assert.deepEqual(report, recommend(realtor, { leads: "daily" }));
});

test("lead agency can shift from intake to reporting when the goal changes", () => {
  assert.equal(first(agency).id, "leads");
  assert.equal(first({ ...agency, goal: ["accuracy"] }).id, "reports");
  assert.match(recommend(agency, {}).pilot, /separate test/);
  assert.match(recommend(agency, {}).next, /team member/);
});

test("international education coordinator gets document checks with human decisions", () => {
  assert.equal(first(education).id, "documents");
  assert.match(first(education).approval, /reviewer.*eligibility/);
  assert.equal(first(education).complexity, "Higher");
});

test("minimal work overrides high automation scores even when hours and tasks disagree", () => {
  for (const profile of [{ ...agency, hours: ["minimal"] }, { ...agency, tasks: ["none"] }]) {
    const report = recommend(profile, {});
    assert.equal(report.minimal, true);
    assert.match(report.pilot, /Hold off/);
    assert.equal(report.opportunities.length, 3);
    assert.ok(report.opportunities.every(o => o.complexity === "Lower" && !o.tool));
  }
});

test("sensitive, uncertain, approval and high-impact workflows trigger additional review", () => {
  for (const review of ["sensitive", "unsure", "approval", "impact"]) {
    const report = recommend({ ...agency, review: [review] }, {});
    assert.equal(report.cautious, true);
    assert.match(report.guardrail, /Additional review required.*fictional.*human reviewer/);
    assert.ok(report.opportunities.every(o => o.approval.length > 0));
  }
});

test("frequency, tool fit and sensitivity can each change the order", () => {
  const profile = { ...realtor, industry: ["other"], tasks: ["email", "scheduling"], goal: ["time"], tools: ["mail"] };
  assert.equal(first(profile).id, "email");
  assert.equal(first(profile, { scheduling: "daily" }).id, "scheduling");
  assert.equal(first({ ...profile, tools: ["tasks"] }).id, "scheduling");
  assert.equal(first({ ...profile, review: ["sensitive"] }).id, "scheduling");
});

test("all task combinations yield three to five distinct, explained steps in descending order", () => {
  const tasks = Object.keys(questions.find(q => q.key === "tasks").choices).filter(k => k !== "none");
  for (let mask = 1; mask < 2 ** tasks.length; mask++) {
    const chosen = tasks.filter((_, i) => mask & (1 << i));
    const { opportunities } = recommend({ ...education, tasks: chosen }, {});
    assert.ok(opportunities.length >= 3 && opportunities.length <= 5);
    assert.equal(new Set(opportunities.map(o => o.id)).size, opportunities.length);
    assert.ok(opportunities.every((o, i) => o.reason && o.approval && o.action && o.complexity &&
      (i === 0 || o.score <= opportunities[i - 1].score)));
    assert.ok(chosen.includes(opportunities[0].id));
  }
});
