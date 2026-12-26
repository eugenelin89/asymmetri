# Prompt 237 · Publish approved articles and release Phase 2

- Date: 2026-12-26
- Scope: deployment
- Goal: Publish the reviewed website and three articles on both production domains with independent recovery and live verification.

## Original user request

> I’ve reviewed the updated website and all three draft articles. I approve them for publication. Publish the articles, deploy Phase 2 to production and verify the live website.

## Scope

The owner approved release of the Phase 2 website from [journal 236](236-platform.md) and all three reviewed English articles. No additional planning material, translations, private drafts, new services, infrastructure or retention changes are included.

## Decisions

Use the existing published catalogue and date all three entries December 26. Preserve reviewed text, source links and IDs. Keep release testing, production activation and post-activation evidence distinct. Use the exact pushed Linux build, unchanged production dependencies, the protected assets and a complete independent predecessor.

## Implementation

Promoted the automation, systems maintenance and project management articles into the source catalogue. The public homepage, Insights index, related links, FAQ, sitemap and RSS use the same published records.

## Engineering impact

The application gains three statically generated routes and Article metadata. No dependency, data store, service or routing configuration change. No live inquiry or email submission is required to verify the draft builder.

## Files changed

The article catalogue contains the three approved records. The consulting guide records their stable slugs and date handling.

## Documentation updated

The consulting guide distinguishes publication and revision dates. Deployment status and final operational checks belong in the release receipt after the exact commit has been tested.

## Git diff summary

Two files changed, 254 insertions and one deletion. Publication replaces the empty catalogue and adds a maintenance note.

## Verification

TypeScript, lint, 19 focused tests, production dependency audit, Vinext and Next builds, 572 prebuild tests and whitespace checks passed. One existing tutorial warning remains. The protected pages and original tutorial assets on both domains were checked before activation. This archive identifies the release candidate only. Consult the deployment guide and the private receipt for activation and recovery evidence.

## Repository state after implementation commit

Clean main one commit ahead of origin/main at the time of the implementation commit.

## Implementation commits

- c83df5cf81ed2756bfe243c90a32168eb3d5adc6 — Publish the three approved Asymmetri Insights articles

## Archive commit

Record the approved Phase 2 publication candidate

## Lessons learned

Keep publication dates explicit, verify the three complete article bodies against the reviewed originals, and inspect capacity before staging. Use an independent restart test for the immediate predecessor.
