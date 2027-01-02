# Prompt 242 — Direct navigation and a shorter consulting homepage

- Date: 2027-01-02 UTC
- Scope: design and deployment
- Goal: Let visitors reach consulting and reading directly, with an immediate public release.

## Original user request

> I still think it is too complicated... Can you model it after rong-rise.com?

> deploy at once. no one is visiting the site so i just look at the live site as test

## Scope

Consulting shell, homepage, editorial labels, testing and production release. Keep existing content routes, products and the independent directory. No accounts, fabricated news or third-party media.

## Decisions

Adapt the direct desktop links, single phone menu, introductory actions, recent items, three services and FAQ pattern from [RongRise](https://rong-rise.com/). Preserve Asymmetri’s identity and lever illustration. Use actual article dates until separate updates are ready. Put longer explanations behind optional controls.

## Implementation

Six sections replace twelve. A consultation and Knowledge Base lead the page. The article catalogue and downloads keep their URLs. Visitors can expand the workflow example, recurring task list or consulting process. The founder section links directly to the portfolio, pilot and original Motion comparison. Existing support routes, directory search, contact and legacy sports links remain available.

## Engineering impact

Native mobile disclosure, direct desktop links, section offsets for the sticky header and keyboard support. Reuse published data and FAQ answers. No dependencies, new files under public, external requests for answers or routing changes.

## Files changed

Consulting layout, shared styles, navigation content, home, FAQ, articles, resources and two browser tests.

## Documentation updated

README, consulting, architecture, content, visual identity and testing guidance describe the presentation and actions.

## Git diff summary

16 files changed, 258 insertions and 341 deletions. Most deletions consolidate the first page and remove unused styling.

## Verification

Node 24 checks, 18 focused tests, 572 prebuild tests, Next webpack and Vinext builds, production dependency audit, privacy and whitespace scans passed. One pre-existing tutorial lint warning. Local Brave keyboard, anchor, form, example, menu and navigation checks passed across phone, tablet and desktop widths. At 390 pixels the initial page height fell from 13,001 to 4,712 pixels. Removed outdated colour references in the accessible diagram description after visual acceptance. Initial local free space was 77,627,528 KiB and server free space was 13,394,198,528 bytes. Both unrelated Court worktrees are clean on pushed history and retained.

## Repository state after implementation commit

Clean main one commit ahead of origin/main.

## Implementation commits

- 2d854736ea21cdfb137a83eb9930a740a857b9c6 — Simplify the homepage and expose direct consulting and knowledge links

## Archive commit

Record the direct navigation request and live release plan

## Lessons learned

Measure how soon visitors can see useful content on phones. A direct link can save visitors from guessing the meaning of a group label.
