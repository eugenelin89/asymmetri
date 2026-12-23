# Prompt 235 — Publish the consulting website

- Date: 2026-12-23
- Scope: deployment
- Goal: Activate the tested consulting site and confirm continuity on both domains.

## Original user request

> once done, deploy at once,  no need for my approval

## Scope and decisions

This replaces the initial review hold in [234](234-design.md). Release only the website. Use the existing Node 22 Linux verification process, guarded staging and independent complete rollback. No infrastructure, retention policy, product release, paid services or private data changes.

## Implementation and engineering impact

The exact [Linux candidate](https://github.com/eugenelin89/asymmetri/actions/runs/51312633609) for c2ff295 passed verification. Confirmed ZIP and package digests, source, Node version and transfer hash. Staged an independent checkout, copied identical dependencies after both package files matched, verified 816 public files and retained prior static URLs. The first identity check stopped before any service change. Confirmed site health and used the existing administrator route to invoke the application-owner helper. Paused maintenance, switched the complete website, verified loopback health and resumed the timer.

## Files changed

The deployment guide records the released source, new routes and recovery evidence. Independent operational receipts remain private.

## Documentation updated

Updated the current release note and preserved historical decisions. No application change followed the verified Linux package.

## Git diff summary

One file changed, three lines added and one removed in the deployment guide.

## Verification

The staged and serving builds passed 38 route checks. The prior build started independently and passed 34. Both hosts passed live assessment completion and restart at 320, 390, 768 and 1440 pixels with no answer requests. The live desktop and phone captures matched the reviewed build. Verified the directory, service email subjects, redirects, legacy hashes, sitemap, all tutorial modules, path and view choices, protected page comparisons, 24 original images per host and campus weather reads. Verified game asset bytes, compression and cache headers on loopback. No messages were sent. LinkedIn blocked the external automated link check.

The first preflight retained its active staging files for the successful retry. The final audit removed the verified disposable transfer and local build outputs, package, isolated cache and test files. Preserved the serving and rollback directories, historic recovery material, private stores, credentials, user files and existing worktrees. Configuration and store identities matched. After cleanup, the serving release, immediate predecessor, neighbouring services and maintenance schedule passed their checks. The private release receipt records the before and after measurements. No retention exception or new cleanup blocker.

## Repository state after implementation commit

Clean main, one documentation commit ahead of the release on origin/main. The production runtime is c2ff295 including the cebe20d implementation.

## Implementation commits

- 399e056 — Record the verified consulting website release

## Archive commit

Record activation, public checks and cleanup for the consulting launch

## Lessons learned

Verify the identity switch before stopping any service. Compare uncompressed JavaScript with its source bytes and request gzip only for precompressed assets.

## Follow-up ideas

Review the self-assessment with business owners and use permissioned pilot evidence to refine the examples.
