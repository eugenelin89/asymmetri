import test from "node:test";
import assert from "node:assert/strict";
import { dimensions } from "../content/readiness.ts";
import { scoreReadiness } from "../lib/readiness.ts";
import { publishedOnly, readingTime, rss } from "../lib/insights.ts";

const profile = (value = 2) => dimensions.map(area => area.questions.map(() => value));

test("consistent profiles distinguish basic preparation from a supervised pilot", () => {
  const full = scoreReadiness(profile());
  assert.equal(full.total, 40);
  assert.ok(full.areas.every(area => area.points === 8 && area.label === "Strength"));
  assert.match(full.title, /supervised/);
  assert.match(scoreReadiness(profile(0)).title, /controls/);
  const early = profile(0);
  early[3] = early[4] = [2, 2, 1, 1];
  assert.match(scoreReadiness(early).title, /basics/);
});

test("one missing control overrides 38/40, and partial controls also block", () => {
  for (const index of [3, 4]) {
    for (let q = 0; q < 4; q++) {
      const answers = profile();
      answers[index][q] = 0;
      const result = scoreReadiness(answers);
      assert.equal(result.total, 38);
      assert.equal(result.areas[index].blocked, true);
      assert.match(result.title, /controls/);
    }
    const answers = profile();
    answers[index] = [1, 1, 1, 2];
    assert.match(scoreReadiness(answers).title, /controls/);
  }
});

test("30 is inclusive and a weak dimension cannot be averaged away", () => {
  const answers = profile().map(() => [2, 2, 1, 1]);
  assert.match(scoreReadiness(answers).title, /supervised/);
  answers[0][0] = 1;
  assert.match(scoreReadiness(answers).title, /offline/);
  const weak = profile();
  weak[2] = [1, 1, 1, 0];
  assert.match(scoreReadiness(weak).title, /offline/);
});

test("reject incomplete, sparse and invalid profiles", () => {
  for (const invalid of [[], profile().slice(1), Array(5), profile(-1), profile(3), profile(1.1), profile(NaN)]) {
    assert.throws(() => scoreReadiness(invalid));
  }
});

test("published pages and escaped feed use descending publication dates and omit drafts", () => {
  const articles = [
    { status: "published", title: "A & B", slug: "older", published: "2026-01-01" },
    { status: "draft", title: "private", slug: "secret" },
    { status: "published", title: "<C>", slug: "new", published: "2026-02-01" },
  ].map(post => ({ ...post, category: "AI Engineering", description: "Research & development" }));
  assert.deepEqual(publishedOnly(articles).map(a => a.slug), ["new", "older"]);
  const feed = rss(articles, "https://example.org");
  assert.doesNotMatch(feed, /private|secret/);
  assert.match(feed, /&lt;C&gt;.*A &amp; B/s);
  assert.equal(readingTime({ sections: [{ paragraphs: ["one ".repeat(201)] }] }), 2);
});
