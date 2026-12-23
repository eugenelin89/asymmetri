# Consulting website

Asymmetri offers independent AI consulting to small and midsize businesses. Sports and Labs remain peer collections. Projects and Jobs retain their URLs and share the consulting header and footer. Product routes keep their own navigation and content.

## Routes and rendering

| URL | Responsibility |
| --- | --- |
| `/` | Offer, lever, business problems, services, interactive examples, experience, engagement, safeguards and contact |
| `/services` | Five anchored service descriptions, deliverables, examples and email links |
| `/portfolio` | Work, including evidence status, human decisions, limitations and possible applications |
| `/about` | Founder history, company story, original coaching account and both collections |
| `/assessment` | Free self-assessment and printable preliminary report |
| `/get-in-touch` | Email address, copy action, draft link and prompts for a useful first conversation |

The existing permanent redirects from `/work` to `/labs` and `/contact` to `/#contact` stay in place. Keep both homepage anchors `services` and `contact`, the legacy Sports hash handler, Projects and Jobs. The offering called Work is a portfolio, never a new division.

Pages use server components, `components/consulting-shell.tsx`, `app/consulting.module.css` and the local social preview. The root Organization schema identifies the founder as a Person. Each Service on the services page refers to that organization by ID. Route metadata uses `pageMetadata`. Navigation destinations feed the sitemap. Make sure new entries are indexable and unique. Keep product SEO, tutorial’s exact www canonical and noindex policies intact.

## Updating content

- In `content/site.ts`, edit `consulting.services`. Preserve each ID for incoming links. Include audience, scope, deliverable, example, short summary and the specific next step. The title also supplies the email subject and structured data. The first service is the paid professional review. Distinguish it from both an introductory conversation and the free browser exercise. Publish no pricing without approval.
- Use `consulting.work` for portfolio entries. The homepage features the first three. Keep a stable ID, status, problem, method, human and AI responsibilities, output, potential use, evidence limit and approved links. The adaptive planning figure belongs to its current ID. For a future verified client example, obtain permission and evidence first, remove identifying details, separate measured outcomes from estimates, add a distinct client section and revise the current no-client disclosure. An employer, anonymized exercise or founder product is never a customer reference.
- `founder` and `about` supply the biography and origin. Confirm the title, location, LinkedIn destination, previous roles, 79 integration projects and 41 institutions with the owner when updating claims. These counts concern past financial systems work only. Keep AI-assisted product development distinct from released Motion features. Reconfirm private project descriptions, service scope and support commitments before expanding them. No testimonials, performance figures or new photographs are assumed.
- Edit `content/workflows.ts` for the fictional examples and `components/workflow-demo.tsx` for their controls. Keep outcomes illustrative, include a human checkpoint and use invented requests throughout. No live customer system is connected.
- The shared mailbox comes from `contactEmail` in `content/site.ts`. Changing it also affects existing product and Jobs links. `consulting.emailDraft` adds a fixed subject. Services use their titles. Verify the recipient and subject without sending. Clipboard denial exposes selectable text.

## Assessment rules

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
