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

test("the published Asymmetri One series includes readable examples and public diagrams", async () => {
  const { asymmetriOne } = await import("../content/asymmetri-one.ts");
  const { articleText } = await import("../lib/insights.ts");
  const { readFileSync } = await import("node:fs");
  const posts = publishedOnly(asymmetriOne);
  assert.deepEqual(posts.map(post => post.seriesLabel), ["Start here", "Part 1", "Part 2"]);
  assert.match(articleText(posts[1]), /Dispatch hasn’t confirmed/);
  assert.match(articleText(posts[0]), /08 · My time/);
  assert.match(articleText(posts[1]), /24\.325 seconds/);
  assert.match(articleText(posts[2]), /2016 iMac/);
  const diagrams = new Set();
  for (const post of posts) {
    assert.doesNotMatch(JSON.stringify(post), /\.md\b|\.\.\/|<details>|· Draft/);
    assert.doesNotMatch(articleText(post), /\/insights\/|\]\(/);
    for (const [, slug] of JSON.stringify(post).matchAll(/\]\(\/insights\/([a-z0-9-]+)\)/g)) {
      assert.ok(post.related.includes(slug), slug);
    }
    assert.ok(post.related.every(slug => posts.some(other => other.slug === slug)));
    for (const block of post.sections.flatMap(section => section.paragraphs)) {
      if (typeof block === "string" || !block.image) continue;
      assert.ok(block.alt.trim());
      assert.match(block.image, /^\/images\/insights\/[a-z-]+\.svg$/);
      const svg = readFileSync(new URL("../public" + block.image, import.meta.url), "utf8");
      assert.ok(svg.includes(`viewBox="0 0 ${block.width} ${block.height}"`));
      assert.doesNotMatch(svg, /<script|<foreignObject|\shref=|\sonload=/i);
      diagrams.add(block.image);
    }
  }
  assert.equal(diagrams.size, 18);
});
