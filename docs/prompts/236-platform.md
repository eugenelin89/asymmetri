# Prompt 236 · Consulting authority, lead generation and AI operations

- Date: 2026-12-26
- Scope: platform
- Goal: Make an independent consulting practice easier to assess and contact while retaining public product access and private editorial review.

## Original user request

> Pasted text contains the user's request.

Large attachment summarized for public record. Private paths, planning material and unpublished copy omitted. Implement all four milestones in order. Review the existing experience and accessible references, retain the wordmark, lever, colours, headline, Canadian English, product URLs and evidence boundaries. Add career context, consulting, engineering and operations, expanded work, a free introductory conversation and a draft-only email mechanism. Demonstrate nine founder responsibilities. Build a lightweight publishing system with category filtering, metadata, RSS and three owner-review drafts. Provide a FAQ, four ungated web and PDF guides and a second private questionnaire with operational and privacy safeguards. Prepare a private editorial backlog, Traditional Chinese review text and future roadmap. Verify builds, accessibility, privacy, navigation, layouts and existing routes. Supply screenshots, file inventory, owner decisions and maintenance instructions. No deployment, paid infrastructure, external communications or autonomous business services.

## Scope

Consulting routes, shared consulting shell, project directory, metadata, editorial source, tests and documentation. Existing applications, redirects, infrastructure and protected Motion resources are preserved. Separate local review files contain unpublished material and screenshots. No deployment.

## Decisions

Keep the three offers and evidence limits visible. Identify the 79 projects and 41 institutions as previous employment. Keep the 2002 career start separate from AI experience. Distinguish no-cost self-assessments and the 30-minute discussion from a paid review and separately agreed implementation or support. Use existing typography in place of a new portrait. Keep drafts outside the public repository. Use local structured content, labelled examples, native controls and explicit approval points. Never infer cash savings from recovered capacity.

## Implementation

1. Expanded services, portfolio, founder introduction, homepage, inquiry topics and mail draft builder.
2. Added the role explorer, article index, detail pages, RSS, related links, FAQ and a private review launcher.
3. Added the 20-question readiness exercise, guarded recommendations and four HTML/PDF pairs with matching text.
4. Added sitemap entries, structured metadata, editorial instructions, localization guidance and private review material.

## Engineering impact

Server pages retain the consulting CSS and navigation. Small client components manage local selections, reports, filtering and draft preparation. No runtime dependencies, provider, forms endpoint, tracking or storage added. The offline PDF generator uses ReportLab. A scoped Git attribute treats each download as binary. The existing opportunity scoring logic remains intact. Unpublished entries are unavailable to production builds.

## Files changed

- Homepage, service, portfolio, founder, directory, assessment and contact pages, shared consulting shell and styles.
- New practice, FAQ, readiness, resources, Insights and feed routes with supporting content and helpers.
- Public PDF downloads, rendering and preview scripts, consulting tests and scoped PDF attributes.
- README and consulting, architecture, content, local workflow, testing, asset, brand, identity and deployment guides.

## Documentation updated

The consulting guide covers route ownership, manual publishing, development-only preview, localization, resource regeneration, scoring, portfolio editing and approval boundaries. Related guides link these tasks to checks and recovery-safe release practices.

## Git diff summary

52 files changed, 1,636 insertions and 106 deletions. Most changes add structured content, new public routes and local interactions.

## Verification

Node 24.10.0 matched the pinned major. TypeScript and lint passed with one existing tutorial warning. Vinext and Next production builds succeeded. The Next prebuild ran 572 tests. Vancouver added 74 and the assessments, editorial logic and archive checks added 19, all passing. Production dependency audit returned zero vulnerabilities. Diff whitespace and scoped privacy checks passed.

Headless Brave exercised 17 production pages plus the four local editorial views at 320, 390, 768 and 1440 pixels. Checked keyboard navigation, focus, reduced motion, layout, demonstrations, disclosures, reports and copy fallback. Neither assessment generated answer-related requests. All paragraphs matched the final private draft source. Both tested reports printed on one Letter page. Rendered all four PDFs and checked 34 form fields against their annotations. Verified RSS, sitemap, metadata, redirects, protected routes, unpublished URL 404s and production output isolation. The Next runtime cached negative responses to test requests only. Vinext also served the new routes and the RSS feed. Its static server delivered PDF downloads as binary streams. Mini SAT returned 404 locally and 200 publicly. Automated LinkedIn access returned HTTP 999. No email was sent.

## Storage review

Initial free space was 69,188,579,328 bytes. The checkout initially had about 108 MiB of Git data, 93 MiB of public assets and 58 MiB of documentation. After stopping the test servers, removed inactive generated dist (129 MiB), production Next output and cache (about 171 MiB), and test scratch (about 2 MiB). All were created and verified in this session. Free space went from 65,396,862,976 to 65,716,117,504 bytes across cleanup, an observed gain of 319,254,528 bytes. Directory sizes are estimates. Retained the active preview, its development cache (about 65 MiB), installed dependencies (about 773 MiB) and owner review files (about 3 MiB). Two pre-existing Court worktrees (about 162 MiB each) had clean, remotely reachable revisions. They are unrelated and their session ownership is unverified. No worktree removal, retention change or server cleanup was attempted. No unresolved Phase 2 cleanup candidate.

## Repository state after implementation commit

Clean main, one implementation commit ahead of origin/main before the journal. Private review material remains outside version control.

## Implementation commits

- 1804c0d65435c48e83475bc5c407c56ff8b099e9 — Expand consulting services, founder work, Insights and private readiness tools

## Archive commit

Record Phase 2 consulting implementation and review checks

## Lessons learned

Compare rendered paragraphs against the full draft and check the empty published state separately. Exercise low controls with high total scores. Inspect printed margins as well as page counts. Keep approved source publication separate from production activation.
