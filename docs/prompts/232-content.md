# Prompt 232 — Jobs and the commercial partnership

- Date: 2026-12-17
- Scope: content
- Goal: Publish the supplied position and make it discoverable from the homepage.

## Original user request

> Create a page for jobs, link it to homepage, with the following position:
> Deploy at once.

The attached posting sought a Commercial Co-Founder / Business Development Partner for Asymmetri Labs, initially focused on Asymmetri Motion. It described a Vancouver hybrid or remote, flexible 3–5 hour week, a 90-day exploration with no base salary or required investment, negotiated performance-based revenue sharing and possible future equity and co-founder status by agreement. It covered the app, founder experience, partnerships, sales, pricing, strategy, preferred and additional qualifications, directions to explore, limited commercial traction, uncertain product-market fit, goals for the first 90 days and an invitation to introduce oneself over coffee.

## Scope and decisions

Added Jobs to the shared homepage navigation, footer, Projects directory and sitemap. Kept Labs as the recruiting team and Sports as the home of Motion. Condensed the introduction and put the terms near the top. Preserved all 47 list items. The posting gave no separate application address, so the invitation uses the existing public company address with the position as subject.

## Implementation and engineering impact

A server-rendered route uses the consulting shell, scoped responsive styling, one H1, an introduction anchor and existing metadata utilities. No new assets, dependencies, application storage or tracking. Product routes are unchanged.

## Files changed and documentation updated

The Jobs route and CSS, shared consulting header and styles, Projects page, sitemap and shared content implement the listing. README, architecture, content, visual identity and testing guides cover navigation, editing, identity and checks.

## Git diff summary

12 files changed, 268 insertions and 14 deletions for the posting, navigation and documentation.

## Verification

TypeScript, ESLint (one existing tutorial warning), Vinext build, production dependency audit, privacy and reference review and whitespace checks passed. Headless Brave checked the homepage, Jobs and Projects at 320, 390, 651, 768, 920 and 1440 pixels. Verified keyboard focus, reduced motion, link sizes, canonical, recipient and subject, one H1, list completeness, no overflow and no console errors. Both public hosts served the baseline homepage, Projects and protected Motion resources. The Apple link returned successfully. Release preflight found insufficient disk headroom for staging. Production verification remains separate from this source change.

## Repository state after implementation commit

Clean main, one commit ahead of origin/main. Two older worktrees were clean and reachable from main. They remain outside this change.

## Implementation commits

- 05720d5 — Add Jobs and link the Motion commercial partnership from the homepage

## Archive commit

Record the Jobs posting and responsive verification

## Lessons learned

Keep the exploratory terms easy to find, and verify the recruiting subject separately from the consulting contact link.

## Release preflight and cleanup

[Linux candidate verification](https://github.com/eugenelin89/asymmetri/actions/runs/50113866873) passed for the journal revision, including the production build, regression gates, audit and packaging. Public deployment remains pending [the retention decision](https://github.com/eugenelin89/asymmetri/issues/20). The serving website, immediate rollback and peers remain unchanged. Both hosts passed the protected page checks, including all 24 original tutorial images. Removed local build outputs, installed dependencies and test scratch. No server files were removed. The private receipt retains the measured disk changes, exact recovery identities and inventory.
