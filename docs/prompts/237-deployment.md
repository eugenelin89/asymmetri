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

The consulting guide distinguishes publication and revision dates. The deployment guide records the active revision and the capacity check required before another release. Detailed operational evidence stays in the private receipt.

## Git diff summary

The publication commit changed two files with 254 insertions and one deletion. Publication replaces the empty catalogue and adds a maintenance note. The post-release deployment guide update added two lines.

## Verification

TypeScript, lint, 19 focused tests, production dependency audit, Vinext and Next builds, 572 prebuild tests and whitespace checks passed. The existing tutorial lint warning and local filesystem tracing warnings remain. Checked the protected pages and original tutorial assets on both domains before and after activation.

The [Linux build](https://github.com/eugenelin89/asymmetri/actions/runs/52019083590) for 7de2869 passed. Verified the outer and inner archives and transfer. Activated December 26 at 22:45:07 UTC. The staged and active releases each passed 48 route checks. The independent December 23 recovery copy passed all 35 predecessor routes. The service manager recorded exit 143 during the planned stop of the old process. The new service had no warnings or automatic restarts. Maintenance resumed and peer identities and private storage settings matched.

Both domains passed the 20 consulting page checks, complete article paragraphs against the approved drafts, structured data, canonicals, related links, feed, sitemap, four download hashes, email draft without sending, assessments, tutorial controls, redirects and protected product pages. Browser checks used 320, 390, 768 and 1440 CSS pixels. Early browser checks sampled different loading states and timed out on the ROI canonical with request interception. Matched the tutorial baseline before interactive controls loaded and tested the controls separately. Normal browser sessions and direct HTML checks passed. Game files, match and Rematch passed. The Stanford weather endpoint returned its supported unavailable state. All six public article responses matched the release build after cleanup.

## Cleanup audit

Local free space started at 65,704,050,688 bytes. Removing inactive local build output, downloaded packages and verification scratch increased free space from 64,609,669,120 to 65,458,302,976 bytes, a measured gain of 848,633,856. Kept the active preview, development cache, installed dependencies, review evidence and unrelated worktrees.

Production started at 7,032,406,016 free bytes. Removing the verified inactive transfer and empty directory increased free space from 6,597,038,080 to 6,602,526,720 bytes, a measured gain of 5,488,640. Retained the live site, complete immediate predecessor, protected earlier copies, configuration and stores. No disposable release staging remains. The last check found about 160 MB above the 6 GiB floor. Arrange additional headroom before another full candidate using the approved retention procedure. No change to retention.

## Repository state after implementation commit

Clean main one commit ahead of origin/main at the time of the implementation commit.

## Implementation commits

- c83df5cf81ed2756bfe243c90a32168eb3d5adc6 — Publish the three approved Asymmetri Insights articles
- 14af92f7942b2a2ff07225a67128013f605f906e — Record verified Phase 2 activation and capacity for the next release (documentation only)

## Archive commit

Record the approved Phase 2 publication candidate

## Lessons learned

Keep publication dates explicit, verify the three complete article bodies against the reviewed originals, and inspect capacity before staging. Use an independent restart test for the immediate predecessor.
