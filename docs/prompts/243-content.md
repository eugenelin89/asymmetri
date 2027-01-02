# Prompt 243 — Publish the Asymmetri One Knowledge Base series

- Date: 2027-01-02 UTC
- Scope: content and website deployment
- Goal: Let visitors read the three illustrated articles and find related material.

## Original user request

> Publish knowledge base articles from [private repository link redacted]
>
> publish on the website
>
> use rong-rise.com as reference

## Scope

Publish the owner-supplied articles on the public website. Keep the planning workspace private. Leave the source repository and independent product routes unchanged.

## Decisions

Follow the [RongRise Knowledge Base](https://rong-rise.com/knowledge/) search and topic pattern with existing website styles. The three manuscripts are dated January 1. Their public release date is January 2. Preserve the Start here, Part 1 and Part 2 order. Omit internal appendices, private links and draft PDFs. Preserve author attribution, experiment limits, RongRise credit, dates, examples and diagrams. Clarify that the follow-up test is proposed.

## Implementation

Published the experiment introduction, first assignment and Alex implementation as HTML with 18 original diagrams. Reuse the existing feed, directory, latest articles, related reading and sitemap. Include the practice prompt, tables, quotations and full-size links.

## Engineering impact

Typed article blocks and a client-side filter over public text. No new dependencies, raw HTML, third-party requests or persistence. Compact topic buttons and keyboard-accessible contents keep small screens usable.

## Files changed

Article catalogue, text helpers, index and detail views, local styles, public diagrams and consulting tests.

## Documentation updated

README, content, consulting, architecture, testing and asset guides cover the reading order, owner material and verification.

## Git diff summary

33 files changed, 1,369 insertions and 43 deletions. Most additions are the manuscripts and their SVG diagrams.

## Verification

Node 24 checks, Vinext and Next production builds, 19 focused tests, 572 prebuild tests, zero production audit findings and clean diff checks. One existing tutorial navigation lint warning. Local Brave checked topic combinations, search, reset, keyboard contents, diagrams and table layout at 320, 390, 768 and 1440 pixels. Both public hosts passed the pre-release comparisons, including all 24 Motion originals.

## Repository state after implementation commit

Clean main ahead by one commit. No unrelated work staged.

## Implementation commits

- 8d4f1833ce3fb17e4ed79b85fdf5197bc347dddb

## Archive commit

Record the Knowledge Base publication request and verification

## Lessons learned

Check the first visible article on phones. A vertical topic list can consume the screen before the reader reaches the title.

## Follow-up ideas

Keep the reading order when extending the series. Only distribute downloadable editions after review of their private references and draft markings.
