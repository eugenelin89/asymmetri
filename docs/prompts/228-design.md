# Prompt 228: Consulting front door and independent product directory

- Date: 2026-12-11
- Scope: design
- Goal: Position Asymmetri.co as practical AI consulting for smaller businesses while preserving independent product pages.

## Original user request

> Update Asymmetri.co landing page. I want to keep any sub pages as it is, so that I can use them as indepednent product pages not necessarily related. Prob create a page, Asymmetri.co/pages as a index of all the sub-pages.
> But as Asymmetri.co, I want to make it an AI Cosulting for small/medium business. The reason why it is called Assymetri.co is like asymmetri warfare, that using smart tactics and weapons (AI) to compete with large companies. Make the landing page less "AI feel" but like some real designer design the page. When you are done, no need to ask for approval, just deploy it, and surprise me!

## Scope and decisions

Change only the root marketing page, add `/pages`, and retain all pre-existing destination pages. Explain asymmetry through a lever study and business choices rather than literal military imagery. Present strategy, implementation and handover without invented clients, outcomes or prices. Use the existing contact mailbox. Explicit deployment authorization was received in the request.

## Implementation

An editorial consulting homepage, original inline vector illustration, matching local social image and a 32-destination independent directory. New CSS and header/footer are isolated from existing product pages. Existing Sports fragments, contact compatibility, tutorial canonical, product metadata and noindex policies remain.

## Engineering impact

No dependencies, API, persistent state, external fonts, analytics or form backend were added. Existing shared content is preserved verbatim before the appended consulting and directory exports. The sitemap gains only `/pages`.

## Files changed

Homepage composition; isolated stylesheet and consulting shell; directory route and editable content; social image; architecture, content, visual, testing and asset documentation.

## Documentation updated

README and the relevant guides describe the consulting front door and explicitly retain the prior product hierarchy within the unchanged subpages. The implementation report records verification and deployment prerequisites.

## Git diff summary

15 files changed, 388 insertions and 55 deletions, plus the new PNG social image. The change is confined to the new experience and supporting documentation.

## Verification

TypeScript and ESLint passed with one pre-existing tutorial warning. The standard Next build, 572 prebuild tests, retained Vinext build and production dependency audit passed. Brave checks at 320, 390, 768 and 1440 pixels verified layout, keyboard skip navigation, reduced motion and zero runtime errors. All 32 directory destinations returned 200 locally. Sixteen product/resource pages retained their content and metadata. Existing static product-page source and shared styling were not changed.

## Repository state after implementation commit

Main branch, implementation committed; no unrelated work was staged. Production deployment follows after the exact pushed Linux candidate is built and verified. A separate release receipt will record activation, rollback and cleanup evidence.

## Implementation commits

- `f5e8ac6` — Introduce AI consulting homepage and independent page directory.

## Archive commit

Record consulting homepage implementation and validation

## Lessons learned

Isolating the new front door avoids coupling independent products to consulting branding. Compare hydrated tutorial content at the same browser-ready state to avoid false differences.

## Follow-up ideas

None required for the requested release.


## Pre-release accessibility refinement

Implementation `867d904` gives header, footer and directory links minimum 44px touch targets. The production build passed after this CSS-only refinement. The owner’s subsequent spelling correction is recorded separately in Prompt 229.


## Completed release

The consulting homepage, directory and corrected brand spelling are live from source `29ddf59`. Public checks and cleanup are complete. See the [public release summary](../CONSULTING_HOMEPAGE_RELEASE_2026-12-11.md). Detailed operational and recovery evidence is retained privately.
