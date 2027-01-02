# Consulting website

Asymmetri specializes in AI Workforce Consulting & Engineering for small businesses. Sports and Labs remain peer collections. Projects and Jobs retain their URLs and share the consulting header and footer. Product routes keep their own navigation and content.

## Navigation and future publishing

The desktop header links directly to the primary pages. Small screens use one Menu disclosure. The homepage leads with a consultation and the Knowledge Base, followed by the three latest published articles, services, founder, common questions and contact. The examples, recurring tasks and engagement steps expand within Services. The founder section links to Project One, the portfolio and Motion. Preserve all section IDs and the directory fragments. Sports and Labs keep their product menus.

The Knowledge Base uses the existing article catalogue at `/insights`. Keep results in document order with one row per article. The metadata stacks above the headline on phones. Resource and contact links follow the entire list. Downloads uses `/resources`. Dated news (即時動態) remains separate from this material. Until announcements are approved, the homepage dates refer to published articles only.

## Routes and rendering

| URL | Responsibility |
| --- | --- |
| `/` | Consultation, latest articles, services and demos, founder, FAQ and contact |
| `/project-one` | Proposed three-role pilot, fictional backup demonstration and publication status |
| `/services` | Five decisions, three capabilities and 21 anchored service descriptions with email links |
| `/portfolio` | Work, including evidence status, human decisions, limitations and possible applications |
| `/about` | Founder history, company story, original coaching account and both collections |
| `/assessment` | Optional task selection, eight questions and printable preliminary report |
| `/get-in-touch` | Six inquiry topics, draft builder and explicit email or clipboard handoff |
| `/how-we-use-ai` | Interactive founder responsibilities, inputs, risks and approvals |
| `/faq` | Questions grouped by decision |
| `/readiness` | Twenty questions, five areas and printable readiness report |
| `/resources`, `/resources/[slug]` | Two checklists, manual ROI worksheet and fictional report |
| `/insights`, `/insights/[slug]`, `/rss.xml` | Category filter, articles and RSS feed |

The existing permanent redirects from `/work` to `/labs` and `/contact` to `/#contact` stay in place. Keep both homepage anchors `services` and `contact`, the legacy Sports hash handler, Projects and Jobs. The portfolio stays at `/portfolio`.

Pages use server components, `components/consulting-shell.tsx`, `app/consulting.module.css` and the local social preview. The root Organization schema identifies the founder as a Person. Each Service on the services page refers to that organization by ID. Route metadata uses `pageMetadata`. Navigation destinations feed the sitemap. Make sure new entries are indexable and unique. Keep product SEO, tutorial’s exact www canonical and noindex policies intact.

## Updating content

- The homepage uses `founder.introduction` for the consultant’s career and `consulting.pitchComparison` for one example from coaching. Keep the distinction between building many applications and developing Motion for iPhone. The example links to `/tutorial#compare-frames` to show the real comparison. Check that the link still opens the matching step after tutorial changes.
- In `content/site.ts`, edit `capabilities` and the services within each group. Preserve each ID for incoming links. Include audience, scope, deliverable, example, short summary, success measure and the specific next step. The title also supplies the email subject and structured data. The first service is the paid professional review. Distinguish it from both an introductory conversation and the free browser exercise. Publish no pricing without approval.
- Use `consulting.work` for portfolio entries. The service, portfolio and practice illustrations are separate from product screenshots. Keep a stable ID, status, problem, method, human and AI responsibilities, output, potential use, evidence limit and approved links. The adaptive planning figure belongs to its current ID. For a future verified client example, obtain permission and evidence first, remove identifying details, separate measured outcomes from estimates, add a distinct client section and revise the current no-client disclosure. An employer, anonymized exercise or founder product is never a customer reference.
- `founder` and `about` supply the biography and origin. Confirm the title, location, LinkedIn destination, previous roles, 79 integration projects and 41 institutions with the owner when updating claims. These counts concern past financial systems work only. Keep AI-assisted product development distinct from released Motion features. Reconfirm private project descriptions, service scope and support commitments before expanding them. No testimonials, performance figures or new photographs are assumed.
- Edit `content/workflows.ts` for the fictional examples and `components/workflow-demo.tsx` for their controls. Keep outcomes illustrative, include a human checkpoint and use invented requests throughout. No live customer system is connected.
- The shared mailbox comes from `contactEmail` in `content/site.ts`. Changing it also affects existing product and Jobs links. `consulting.emailDraft` adds a fixed subject. Services use their titles. Verify the recipient and subject without sending. Clipboard denial exposes selectable text.

## Project One

Keep the three proposed roles in `content/project-one.ts` separate from the nine examples in `content/practice.ts`. Eugene reviews every proposal. The sample in `lib/backup-example.ts` checks the report, copy and restore independently. Revealing a check never runs it. The service stages in `consulting.decisions` link to existing IDs. Keep the paid one-workflow assessment first and the free introduction and private exercises distinct.

### Publishing a finding

Use the Insights workflow below. Keep proposed entries outside the checkout. Add a `finding` to the article with ISO `start` and `end` dates, positive integer `sampleSize`, manual `baseline`, `method`, `result`, `limitations` and `status`. Verify source records, comparable periods, review time, failures, cost and privacy with Eugene. Separate hours recovered from expenses reduced. Keep revenue, personnel and prospect details private. After his explicit approval of the release text, set the finding to `owner-approved` and the article to `published`. Check the full article and Project One link. The public catalogue excludes the entire article if the finding lacks approval. Without findings, show the measurement plan alone.

Review each exact version separately, even when the wording is shared.

- [ ] HTML — check the rendered page, accessible text, mobile layout, metadata, serialized data, links, feed and sitemap against the approved evidence.
- [ ] PDF — open the final exported file. Verify dates, units, limits, links, page breaks, metadata and absence of hidden notes or identifying details.
- [ ] Email — inspect the exact recipient list, subject, body, links and attachments. Remove private examples and obtain separate authorization before sending.

## Insights and local drafts

The first three articles were approved for publication on December 26, 2026. Their canonical slugs are `n8n-or-python`, `maintaining-computer-systems` and `long-term-engineering-projects`. The homepage, index, related links, FAQ, RSS and sitemap use the published catalogue. Keep the original publication date on later revisions and change the updated date. The preview skips private copies of published slugs.

Use the existing TypeScript content approach. Follow the `Article` type in `lib/insights.ts`. Keep unapproved text in a private JSON array outside the checkout with status `draft`, a unique lowercase hyphenated slug, title, description, author, ISO updated date, category, tags, illustration caption and stages, ordered sections with headings and plain paragraphs, reference titles and URLs, related slugs and service IDs. Use only approved HTTPS sources. No raw HTML is accepted. Reading time rounds up at 200 words per minute.

1. Run `node scripts/review-insights.mjs /path/to/private-drafts.json` and open `http://127.0.0.1:4317/insights`. The default input is `../phase2-review/drafts.json`. Keep the file small enough for a local process environment. Only the development server receives the JSON. Review listings and articles are marked noindex. The homepage, RSS, sitemap and static parameters always use published records alone.
2. Review evidence, permissions, author voice, links, related topics and dates with the owner. For an approved article, copy its object into `catalogue` in `content/insights.ts`, change status to `published` and add `published` and `updated` dates as YYYY-MM-DD. Use the actual publication date. There is no scheduling. Do not commit any unapproved text, even with draft status.
3. Check the production build separately. Confirm canonical, social fields, Article data, category filtering, related links, RSS, sitemap and the three newest homepage entries. When no articles are public the homepage shows resources and the feed is empty. A source update does not authorize deployment.

## Readiness and resources

Each of five areas has four equally weighted answers worth 0, 1 or 2. A zero or total below six in either of the final two areas blocks live use. Otherwise 30/40 with at least four in every area suggests a supervised pilot. Below 20 suggests groundwork. Other scores suggest offline practice. Keep `content/readiness.ts`, `lib/readiness.ts` and tests aligned. This is informal guidance. Answers are never included in contact drafts.

Edit `content/resources.json`. Regenerate the four tracked downloads with `python3 scripts/resource-pdfs.py` using a local Python environment with ReportLab. This is an offline authoring tool, independent of both website builds. Check rendering, field labels, arithmetic and the asset manifest. Fields capture values for manual calculation only. The web and PDF versions have no submit action.

## Localization

The consulting shell uses `en-CA`. Keep the current URLs as English canonicals. Review `zh-Hant` copy privately, keyed to the same route, capability and portfolio IDs. Before launch, complete the connected pages, interactive labels, error messages, printable materials, alt text and metadata. Have a fluent reviewer confirm terminology and local business usage. Introduce explicit localized routes and document language, reciprocal hreflang and self-canonicals only for complete page pairs. Add those pages to the sitemap. Check fonts, wrapping, keyboard navigation, mail drafts, print and assessment parity. Add a language switch only when both destinations are ready. Leave product routes and tutorial canonical unchanged.

## Assessment rules

The optional `/assessment#design-your-team` exercise uses the existing task labels. Choose up to three and prioritize one. Only the explicit transfer button preselects a task for question three. Skip leaves the questions untouched. The card reuses the recommendation and approval text alongside a task-specific input and measure. For all-infrequent, sensitive or high-impact work the pilot suggests manual review. Scoring and low-need overrides are unchanged.

`content/assessment.ts` defines ordered questions, stable option keys and frequency labels. Keep question keys in sync with the initial answer state in `app/assessment/assessment.tsx`, the report, metadata and tests. The input type follows the multi-select flag. “None” is exclusive. The hours question also displays one editable frequency per chosen task, initially weekly. Deselecting a task removes its frequency.

`lib/assessment.ts` is a pure function. It derives answer types from the questionnaire. Each idea has a task, related tasks, relevant goals, software, sectors, exposure, proposed action, benefit, approval and two fictional test cases. Keep enough related steps for a single task to produce three useful options.

| Signal | Points |
| --- | --- |
| Selected task | 10 plus 0, 2 or 4 for occasional, weekly or most days, plus 1, 2 or 3 for combined weekly hours of 2–5, 6–10 or over 10 |
| Related task only | 4 |
| Matching goal, any matching tool, matching sector | 4, 2 and 1 respectively |
| Higher exposure when review is required or uncertain | Subtract 3 |

Exclude unrelated tasks. Rank descending with source order breaking ties. Return the number of selected tasks bounded to three through five. These weights determine order only. Exposure plus review gives higher complexity. Missing software fit, exposure or review alone gives moderate complexity. Otherwise complexity is lower. The first recommendation determines the pilot cases. Adoption level and organization size shape the trial and reviewer instructions. Update the on-page explanation and tests together with any rule change.

Below two weekly hours or with very little repetitive work, replace the shortlist with three low-cost checks and defer automation purchases. Uncertainty, sensitivity, approvals and high-impact decisions require additional review. Trials begin with fictional examples and a person retains final authority. No return or time saving is forecast.

## Privacy and future integrations

The page holds answers in React state only. Reloading or restarting clears the session. No query strings, form endpoint, tracking, storage, model calls or third-party scripts carry answers. Printing and copying are explicit visitor actions and include the summary. The consultation email contains no answers. Keep the Motion privacy policy specific to Motion.

Any future scheduling or customer relationship service requires separate approval. Start at the Contact action, keep a working plain email fallback, describe the destination and retention terms, preview exactly what would be shared and require a deliberate opt-in. Collect the minimum necessary, keep credentials server-side and test cancellation, errors, deletion and successful delivery before claiming receipt. Keep the self-assessment usable without identification.

## Local checks

Use Node 24, `npm ci`, then `npm run dev:next -- --webpack --hostname 127.0.0.1 --port 4317`. Open [the local website](http://127.0.0.1:4317/). Run `node --test tests/assessment.test.mjs` and the [website checks](TESTING.md). The assessment needs no environment variables or service subscriptions.

### Asymmetri One

The January 2, 2027 series lives in `content/asymmetri-one.ts` in reading order. Keep its introduction, assignment and implementation together for equal publication dates. This is the founder’s supervised experiment. Its scorecard includes targets, and the assessment follow-up is hypothetical. Keep these field notes separate from formal Project One findings.

Use the typed blocks in `lib/insights.ts` for quotations, prompts, accessible tables and local diagrams. An empty first heading introduces the article. Inline emphasis and code are rendered as text elements. Use `[label](/insights/article-slug)` for cross-references to published articles. Only these internal article paths become links. Search and reading time use the visible link text. Store no private links, source appendices or draft PDFs. Topic buttons and client-side search combine terms across the public title, description, tags, category and body, including diagram alternatives. The development-only preview rules still apply.
