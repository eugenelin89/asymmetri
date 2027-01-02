# Prompt 240 — Site navigation and directory search

- Date: 2027-01-02 UTC
- Scope: design and deployment
- Goal: Make consulting, reading, product and help destinations easy to find while retaining the current visual identity.

## Original user request

> I think the website is unorganized even though so far the design looks good. go thru the whole site and make sure it is organized professionally and easy to navigate and easy to find content. Shortly, I will introduce similar to knowledge base and 即時動態 on rong-rise.com so we need to organize the site to make it not confusing.

> go ahead make modification and deploy at once.

## Scope

Shared consulting and product navigation, public directory, long pages and production release. Keep standalone apps, protected product content, existing URLs, noindex policies and the separate research archive intact.

## Decisions

Group examples under Work and reusable material under Learn. Projects opens the product and support directory directly. Company groups founder information, hiring and contact. Keep future dated updates distinct from evergreen reference material as in the owner's [reference](https://rong-rise.com/). Defer those publications until content is available.

## Implementation

Use native disclosures with Escape and focus handling, a grouped footer and links from product pages back to Projects. Add section shortcuts to the homepage, FAQ and services. Add a portfolio exit to Projects and a return to Insights on each article. Show only represented article categories. Search the directory including public guide and article titles. Keep the original group fragments stable when filtering.

## Engineering impact

Server-rendered links remain available without scripting. Search uses local memory with no requests, tracking, new services or dependencies. Existing product styles, asset sources and deployment workflow remain in place.

## Files changed

The shared shells, navigation controller, site content, consulting styles, directory, article and consulting routes changed together. The browser checks cover menu and search behavior and distinguish service disclosures from the header.

## Documentation updated

README, architecture, consulting, content and testing guidance explain navigation, publication boundaries and acceptance.

## Git diff summary

22 files changed, 359 insertions and 73 deletions across navigation, directory search, tests and guidance.

## Verification

Node 24, TypeScript, ESLint, 18 focused tests, 572 prebuild tests, standard Next webpack build, Vinext build, production dependency audit, diff and privacy checks passed. One existing Motion tutorial lint warning. Brave checked navigation at 320, 390, 768 and 1440 CSS pixels including reduced motion, keyboard dismissal and focus, clearing search, page anchors, images, console and overflow. Workforce journeys passed. The local build passed 54 routes. Both public hosts passed 55 before activation, including the separate practice app. Protected main text and 24 tutorial image hashes matched.

## Capacity before release

Initial free space was 77,599,776 KiB locally and 6,578,524,160 bytes on the host. The Git database, assets, documentation, two unrelated clean Court worktrees on pushed history and prior receipts are retained. The server lacked headroom for staging above 6 GiB. Verified the clean inactive pre-founder runtime, checked owners, use, service references, mounts and links, then streamed the complete archive to durable private owner storage. Gzip, size, SHA-256 and full GNU tar comparison passed. Retiring only the expanded duplicate recovered 429,273,088 bytes, leaving 7,007,641,600. Preserve the current and immediate rollback, older pre-consulting and pre-Court runtimes and all retained archives. Exact recovery evidence stays private.

## Repository state after implementation commit

Clean main one commit ahead of origin/main.

## Implementation commits

- 397722a2307dff774837431f56c0faedcabe36b9 — Organize consulting and product navigation and make the project directory searchable

## Archive commit

Record the site navigation brief and release checks

## Lessons learned

Visitors looking for product support need a different path from readers reviewing engineering examples. Test search with fragments and phone widths, and keep published lists separate from drafts.
