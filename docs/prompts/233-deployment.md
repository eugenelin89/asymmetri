# Prompt 233 — Publish Jobs and retire the approved older rollback

- Date: 2026-12-17
- Scope: deployment
- Goal: Clear the storage constraint and publish the Jobs change without transferring a recovery copy to the Mac.

## Original user request

> sure, no need to save the rollback now its been running for almost a month. just clean out space and don't move any file to my Mac

> once its done, deploy change

## Scope and decisions

The approval covered the single November 22 pre-Court Damage rollback identified in the preceding question. The owner declined archival. Verified the exact historical source, build, clean state, pushed ancestry, separately provisioned audio, inactivity and absence of configuration references. Retired only that expanded directory. Other retained releases, recovery archives, private data, services and settings remain intact. The approval applies to this one operation.

## Implementation and engineering impact

Published the [Jobs implementation](232-content.md) using the exact [Linux candidate](https://github.com/eugenelin89/asymmetri/actions/runs/50113866873) for 1f68e60. Subsequent source changes were documentation only. Verified the package checksums, source, runtime, unchanged lockfile, independently copied dependencies, public resources and maintenance imports. The new site passed private checks before the directory switch. Resumed scheduled maintenance after loopback acceptance. Kept the previous website independently runnable.

## Files changed and documentation updated

The deployment guide records the live Jobs link and the retired recovery location. No application code changed during this follow-up.

## Git diff summary

One documentation file changed with two inserted lines.

## Verification

Both public hosts served the posting, homepage and directory links, canonical and sitemap. All 34 directory destinations, Motion page comparisons, 24 tutorial originals per host and redirects passed. Brave followed Jobs at 320, 390, 768 and 1440 pixels. Verified focus, introduction link, recipient, subject and no overflow or console errors. The immediate previous release passed an independent startup check. Removed the temporary Linux download and smoke-test files. Verified serving and fallback identities, disk headroom, peer health and active maintenance timer. Exact measurements and recovery details remain in the private server receipt. No rollback or release package was saved to the Mac. [Issue #20](https://github.com/eugenelin89/asymmetri/issues/20) is resolved.

## Repository state after implementation commit

Clean main one commit ahead of origin/main. The deployed application is unchanged by these records.

## Implementation commits

- cc1e67e — Record the Jobs release and retire the obsolete recovery reference

## Archive commit

Record the approved cleanup and verified Jobs deployment

## Lessons learned

Keep the retirement decision specific to the named older release. Recheck the immediate predecessor independently before discarding test outputs.
