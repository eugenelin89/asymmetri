# Prompt 234 — Consulting launch and browser self-assessment

- Date: 2026-12-23
- Scope: design
- Goal: Help small and midsize business owners understand practical consulting services and start a relevant conversation.

## Original user request

> Pasted text contains the user's request.
> Project — Asymmetri AI Consulting Website

The large brief requested an implementation in the existing website. Review the current site and available planning material privately. Preserve the brand, leverage illustration, headline, independent product collections, all existing routes and redirects, Projects and Jobs. Write in Canadian English. Present business problems, five purchasable services with deliverables and email next steps, illustrated workflows for three sectors, Eugene Lin’s background, five carefully qualified examples, the engagement process and responsible use. Separate prior employment, founder work, proposed uses and actual customer evidence.

Build a free private questionnaire with meaningful deterministic recommendations, a supervised trial, approvals, accessible progress and back navigation, print, copy, restart and optional email. Distinguish it from the paid professional review. Avoid sensitive information, automatic transmission, invented results, pricing, subscriptions, external integrations and email sending. Cover responsive design, search metadata, structured data, scoring tests, regression checks, documentation and a review handoff with screenshots, file changes, instructions, open questions and future recommendations. The original review hold was superseded by the later explicit request to deploy immediately. Private attachment details and internal planning content are omitted.

## Scope and decisions

Kept the permanent Work and Contact redirects intact by placing the new destinations at `/portfolio` and `/get-in-touch`. Integrated the original About account. Preserved the product directory, all product assets and the existing shared mailbox. The free exercise uses no server, tracking, AI service or identification. Low repetition defaults to manual improvements. Review-sensitive work requires human control.

## Implementation and engineering impact

Server-rendered editorial pages share the consulting navigation, scoped styling, service catalogue and organization identity. Small interactive components handle fictional workflow steps, copying and the assessment. Questions are separated from the pure recommendation function. Print hides navigation and controls. No dependency, persistent store, product capability or deployment infrastructure change.

## Files changed

Homepage, shared shell and styles, founder page, Services, Work, Contact and assessment routes, metadata and sitemap, consulting data, examples, copy and walkthrough controls, assessment engine and Node tests.

## Documentation updated

The consulting guide covers content, future examples, rules, privacy and lead capture. Updated the onboarding, architecture, asset, content, local setup, deployment, testing and visual identity guides.

## Git diff summary

28 files changed, 1,320 insertions and 264 deletions. The new flows reuse the existing design and hosting paths.

## Verification

Node 24 type checking and lint passed with the existing tutorial navigation warning. Next.js webpack and Vinext builds passed. All 572 prebuild and 123 additional tests passed, including all 511 nonempty task subsets. Production audit reported zero vulnerabilities. Whitespace and public-content checks passed.

Local Brave covered 320, 390, 768 and 1440 pixels, five profiles at each size, all three demos, keyboard focus, reduced motion, metadata, anchor destinations, print, copy fallback, back, restart and reload. No assessment requests or storage writes were observed. Automated accessibility checks found no violations on the tested surfaces. The sample report now prints on one Letter page. Both App Store link variants and the separate Mini SAT site responded. LinkedIn blocked the automated request. The founder’s supplied profile and employment history remain owner-sourced.

## Repository state after implementation commit

Clean main, one commit ahead of origin/main. Only the canonical checkout changed. Two existing clean historical worktrees were reachable from pushed main and left alone. Initial local free space and generated output inventory are in the private deployment record. Build and test outputs are in use through release acceptance. The separate release record covers cleanup and activation.

## Implementation commits

- cebe20d — Introduce founder-led AI consulting, service and work pages and a private assessment

## Archive commit

Record consulting launch decisions and verification

## Lessons learned

Check permanent routes before picking navigation paths. Render the actual print result to catch an empty trailing page.

## Follow-up ideas

Test the recommendations with owners and publish a permissioned pilot account with a clear baseline when evidence exists.
