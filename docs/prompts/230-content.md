# Prompt 230: Rename the directory to Projects

- Date: 2026-12-15
- Scope: content
- Goal: Link to Projects from the homepage and deploy the directory at /projects.

## Original user request

> change "all pages" to "Projects": [https://asymmetri.co/](https://asymmetri.co/)\
> chage [https://asymmetri.co/pages](https://asymmetri.co/pages) to [https://asymmetri.co/projects](https://asymmetri.co/projects)\
> Don't need to check with me. Fix and deploy.

## Scope and decisions

Both the header and footer use “Projects”. A permanent redirect preserves links to `/pages`, including query parameters and browser section jumps. The four directory groups and all 32 destinations retain their order, URLs and content.

## Implementation

Moved the App Router page to `/projects`. Shared the navigation label, path and description through `consulting.projects`. The directory title, canonical, social metadata, sitemap and redirect all use the shared values.

## Engineering impact

The route change requires an independent Linux build and a complete rollback. There are no changes to dependencies, assets, contact links, data collection or product pages. Keep the existing locked TypeScript package in the release for the scheduled maintenance loader.

## Files changed and documentation updated

The directory, consulting shell, site content, sitemap and Next configuration implement the move. The README and architecture, strategy, content, visual, asset, deployment and testing guides document discovery, compatibility and verification.

## Git diff summary

14 files changed, 41 insertions and 23 deletions. The route file moved and the link definitions now share one source.

## Verification

TypeScript and ESLint passed with the existing tutorial navigation warning. All 572 prebuild tests, the standard Next.js webpack build, Vinext build, production audit and whitespace checks passed. The changed public copy and references passed privacy review.

Brave verified header and footer links, keyboard focus and skip navigation, 44px targets, reduced motion, contact links, legacy fragments, canonical and social metadata, and the 308 with query and section preserved at 320, 390, 768 and 1440 CSS pixels. No overflow or browser errors appeared. All 32 local destinations responded. The directory links and four protected Motion pages matched the pre-release public baseline on both hosts, including 24 tutorial image URLs.

## Repository state after implementation commit

Clean main, one commit ahead of origin/main. The two existing unrelated worktrees remain untouched. The owner requested deployment. The release process uses the exact pushed journal revision for the Linux candidate, followed by production verification and a private recovery and cleanup receipt.

## Implementation commits

- `1e1b191` — Rename the directory to Projects and permanently redirect /pages

## Archive commit

Record the Projects URL change and pre-release checks

## Lessons learned

Test a bookmarked section in a browser as well as the HTTP redirect. The browser carries the fragment to the new URL.

## Completed release

[Linux verification](https://github.com/eugenelin89/asymmetri/actions/runs/49646121269) passed for the pushed journal revision. The [Projects directory](https://asymmetri.co/projects) is live. The first activation check restarted the previous release before any directory moved. The verified retry succeeded. Both hosts passed all 32 destination checks and the complete four-width browser suite on repeat. Independent rollback verification, peer checks and cleanup are complete. The previous runtime and protected archives remain intact. Temporary downloads and local build outputs were removed. The private release receipt records measured free space, recovered bytes, retention and maintenance verification.
