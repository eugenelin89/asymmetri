# Prompt 227 — Publish Creekside Courier support and privacy resources

- Date — December 2, 2026
- Scope — deployment
- Goal — Provide working, stable website resources for the Creekside Courier iPhone release.

## Original user request

> Deploy to app store. In asymmetri.co, build pages for the required pages. Create any screenshot, icon necessary. [Private scheduling details redacted.]

## Scope and decisions

Creekside Courier has its own support and privacy addresses. Both pages use semantic HTML, a local stylesheet and native links. Players can read them directly from a phone. The support page links to the adapted map database and its sources. The policy explains where the game saves progress and what happens when a player contacts support or visits the website.

## Implementation and engineering impact

The existing production Next.js server serves four static resources under `/creekside-courier/`. An isolated instance served the candidate before the website service refreshed its public-file index. The active Linux build is `MhN5hp2ZqaQr1-7fIdL4s`. This release adds no dependency or server-side data collection.

## Files changed and documentation

Two HTML pages, a shared stylesheet and a ZIP containing three GeoJSON files, ten CSV files and an attribution notice. The content guide identifies the public URLs, and the asset manifest records the download's origin, licence, size and checksum.

## Git diff summary

Six files changed with 81 text insertions and one 106,199-byte binary in the comparison with `f0e2641`.

## Verification

- The production Next.js build and its prebuild tests passed. TypeScript and ESLint finished with one existing tutorial navigation warning. The production dependency audit reported zero vulnerabilities.
- HTTPS GETs on apex and www matched the committed bytes for all four files. The game pages and five existing product routes returned HTTP 200 on both hostnames. Both new pages fit 393-pixel and 1280-pixel browser viewports without horizontal overflow and exposed their contact links.
- A separate rollback runtime served five loopback checks. To reverse only this additive release, move the new public directory out of the serving tree and refresh the website service. The November 26 application and its retained rollback remain available.
- Post-deployment checks confirmed the website, ingress, investment, Ask, Buildclub and Nginx services running. The temporary candidate and rollback ports were closed. The transfer archive was removed from the production host. After preserving a checksum-verified copy of one cached installer, removing that duplicate brought production above the 6 GiB guard. The final check measured 6,458,359,808 bytes available.
- On the development Mac, the inactive, reproducible dependency and Next build directories were removed. Free space rose from 38,125,387,776 to 39,140,073,472 bytes during cleanup, a measured increase of 1,014,685,696 bytes. Serving and recovery runtimes were retained.

## Repository state after implementation

The implementation and supporting documentation were committed on `main` over `f0e2641`. The public assets are byte-identical to the files in the first implementation commit.

## Implementation commits

- `ca9f216` — Publish Creekside Courier support, privacy and open map data.
- `fe51076` — Document Creekside Courier resources and map provenance.

## Archive commit

Record Creekside Courier website deployment and verification

## Lessons learned

Verify public assets by downloading them from each hostname. A working server process alone does not prove that Next.js has indexed a newly added public directory.
