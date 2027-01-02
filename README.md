# Asymmetri

Asymmetri specializes in AI Workforce Consulting & Engineering for small businesses. [Project One](https://asymmetri.co/project-one) describes a proposed internal pilot. Visitors can [choose a task to delegate](https://asymmetri.co/assessment#design-your-team) before taking the free assessment. See the [consulting guide](docs/CONSULTING_WEBSITE.md) for the service catalogue, founder portfolio, publishing workflow and two private browser-based self-assessments. [Projects](https://asymmetri.co/projects) indexes the independent product pages, experiments and resources. Product pages retain their content, design, metadata and URLs.

The [project directory](https://asymmetri.co/projects) searches public entries, including support links and published reading titles. The header links directly to Services, About, the [Knowledge Base](https://asymmetri.co/insights), FAQ, Downloads, Projects and a free consultation. Phones show the same links in a single menu. Search the Knowledge Base by topic or text, or start with [What is Asymmetri One?](https://asymmetri.co/insights/what-is-asymmetri-one).

[Consulting homepage release and verification](docs/CONSULTING_HOMEPAGE_RELEASE_2026-12-11.md).

The following Sports/Labs structure describes the preserved product collections, rather than the consulting homepage.

```text
Asymmetri.co
├── Asymmetri Sports
│   └── Asymmetri Motion
└── Asymmetri Labs
    ├── BotSquad
    │   ├── BotSquad Research
    │   │   └── BotSquad Trade
    │   └── Ask BotSquad
    └── Virtual Worlds
        ├── Vancouver, City in Progress
        ├── Surrey, City of Adventure
        ├── Richmond Learns to Drive
        ├── UBC Virtual Campus
        ├── Stanford Virtual Campus
        └── Case Western Reserve Virtual Campus
```

Sports builds products for athletes, coaches and teams. Labs is a playground for
open-source experiments, featuring Virtual Worlds. Everything built in Labs is open
source; this rule does not apply to every Sports product. The two remain peers
under Asymmetri, without claiming a common codebase.

As of November 14, BotSquad is omitted from the global header/footer navigation
and the Labs project index and metadata. Its pages, internal navigation, assets
and compatibility redirects remain available at their existing URLs.

Asymmetri Motion is available on the [Apple App Store](https://apps.apple.com/us/app/asymmetri-motion/id6825059131)
for iPhone with iOS 17 or later. `/motion/try` preserves existing links with
a temporary redirect to the App Store.
The separate individual Hitting app is in development;
one professional Cloud-backed Team app remains planned.
Team Pitching/Hitting/Baseball are entitlements within that one Team app.
BotSquad is experimental, MIT licensed and self-hosted on an operator-controlled
Ubuntu HQ, accessed through a private SSH-tunnel browser. Native mobile is deferred.
The [BotSquad public-story review](docs/BOTSQUAD_PAGE_REVIEW_2026-10-07.md) records
current evidence, engineering limits and the illustrative Motion workflow.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | AI consulting for small and midsize businesses |
| `/project-one` | Three proposed assistant roles and a fictional backup check |
| `/services` | Five customer decisions and the consulting, engineering and operations catalogue |
| `/readiness` | Implementation readiness across five dimensions |
| `/how-we-use-ai` | Nine AI-assisted founder responsibilities |
| `/insights`, `/insights/[slug]`, `/rss.xml` | Articles and RSS feed |
| `/resources`, `/resources/[slug]` | Web guides and PDF downloads |
| `/faq` | Questions about working with Asymmetri |
| `/portfolio` | Work and evidence limits |
| `/assessment` | Free self-assessment and printable report |
| `/get-in-touch` | Email Eugene about a process |
| `/jobs` | Commercial partnership opening with Asymmetri Labs |
| `/projects` | Directory of independent products, experiments and resources |
| `/pages` | Permanent redirect to `/projects` |
| `/sports` | Sports division, authentic baseball origin, Motion and product family |
| `/labs` | Open-source playground and current experiments |
| `/labs/gis` | Virtual Worlds: Vancouver, Surrey, Richmond, UBC and CWRU cards, with an explanation of street and building reconstruction |
| `/labs/cwru` | Case Western Reserve Virtual Campus: live V0.1 with sourced University Circle geography, 17 enterable reconstructions, simulated campus people and 16 Halloween creature/costume types |
| `/labs/ubc` | UBC Virtual Campus: unofficial GIS campus preview; live V0.4 includes nine reconstructed walkable interiors, first/third-person exploration, encounter-only educational characters, opt-in public profiles and optional Halloween atmosphere |
| `/labs/richmond` | Richmond Learns to Drive V0.1: connected GIS delivery world, walkable mall and YVR, fictional Open Airfield |
| `/labs/surrey` | Surrey, City of Adventure: day/night city, fictional cases, driving, compact phone controls and local saves |
| `/labs/vancouver` | Vancouver V0.5: False Creek driving, compact phone controls and sourced landmarks |
| `/motion` | Measure, track, compare and learn: pitching history, recorded performance context, evidence and family |
| `/motion/try` | Temporary HTTP 307 redirect to the Apple App Store listing |
| `/botsquad` | Persistent AI-team experiment, current capabilities, reference team, Asymmetri uses, setup and roadmap |
| `/botsquad/research` | Research hub within BotSquad, linking to BotSquad Trade |
| `/botsquad/trade` | Published operational outcome, dated latest-decision summary, reasoning, portfolio, next review and expandable timeline, followed by the full public archive |
| `/botsquad/trade/guide` | Illustrated technical guide to the Trade architecture, daily process, evidence and recovery limits |
| `/botsquad/trade/hq-guide` | Current HQ navigation and first-task tutorial, followed by a historical Trade investigation and diagnostic guide |
| `/botsquad/investment` and every nested suffix | Permanent compatibility redirect to the matching `/botsquad/trade` URL |
| `/botsquad/ask` | Closed public Q&A page; availability and reviewed-disclosure gated visitor client |
| `/about` | Founder, prior employment, company philosophy and sports origin |
| `/tutorial` | Protected Motion guide: why and how to build history, with stable hashes and original-image links |
| `/privacy`, `/support` | Protected Motion policy and support articles |
| `/sport`, `/work` | Permanent compatibility redirects to `/sports`, `/labs` |

The three campus explorers share a [2026 Christmas edition](docs/CAMPUS_CHRISTMAS_2026.md). Walk from the UBC Gateway to the AMS Nest atrium, from the Stanford Oval through Main Quad to Green Library, or from Kelvin Smith Library to the Tinkham Veale commons. Each visit starts with campus-local daylight and shows nearby weather when a fresh station report is available. With Campus sound on, each walk has its own bell instrumental: “Winter Wonderland” at UBC, “Jingle Bells” at Stanford and “Rudolph the Red-Nosed Reindeer” at CWRU. [Christmas edition release](docs/CAMPUS_CHRISTMAS_RELEASE_2026-11-08.md) · [Campus soundtrack release](docs/CAMPUS_CAROLS_RELEASE_2026-11-09.md)

The [adopted UBC flagship roadmap](docs/UBC_ROADMAP.md) prioritizes realism and
performance. [V0.5 foundation work](docs/UBC_V05_FOUNDATION.md) has begun with local
benchmarking; this planning milestone is separate from the existing public
“V0.5 — Campus community” label and is not a completed foundation release.

UBC V0.4 is [verified live](docs/UBC_LANDMARKS_HALLOWEEN_RELEASE_2026-10-31.md).
The [landmarks and Halloween implementation report](docs/UBC_LANDMARKS_HALLOWEEN_2026-10-31.md)
records the gateway arrival, Beaty/Irving interiors, athletics detail, seasonal
controls and remaining coverage/performance limits. The
[actual browser gallery](docs/validation/ubc-landmarks-halloween/README.md)
distinguishes local development views and responsive checks from live acceptance.
Existing campus-life, character conversations and opt-in public profiles remain
available.
The [After Dark follow-up](docs/UBC_HALLOWEEN_AFTER_DARK_2026-10-31.md) adds a seasonal welcome, monsters, costumes, optional pursuit and sound. Its [production acceptance](docs/UBC_AFTER_DARK_RELEASE_2026-10-31.md) verifies the live release and immediate movement after closing panels.

The root homepage introduces the consulting offer and links to Projects in the header and footer. Contact opens the email guide. The legacy contact redirect reaches the homepage contact section. Jobs remains in the footer and Projects. Use `node --test tests/assessment.test.mjs` to check the recommendation rules.

Virtual Worlds groups the city projects without moving them: `/labs/vancouver`,
`/labs/surrey` and all existing data, asset and deep links remain unchanged.
The Labs menu opens Virtual Worlds; the category cards open the original city routes.

The main canonical pages, including Virtual Worlds, UBC and all three cities, are indexable. Trade and Ask retain their existing noindex policy. Tutorial retains exactly
`https://www.asymmetri.co/tutorial`; other pages use the apex canonical.
Protected Motion routes serve actual content on both hosts. Legacy fragments
and route mappings are documented in [Architecture](docs/ARCHITECTURE.md).

Trade URL compatibility and rollback: [October 15 migration](docs/BOTSQUAD_TRADE_URL_MIGRATION_2026-10-15.md).

Current BotSquad page hierarchy: [October 13 navigation decision](docs/BOTSQUAD_HIERARCHY_2026-10-13.md).

Company decision, source review and verified pre-change rollback marker:
[October 7 company architecture](docs/COMPANY_ARCHITECTURE_2026-10-07.md).
The September portfolio record and prompt journals remain historical evidence.

The preserved Graphite + Teal identity gives Sports and Labs one shared dark
umbrella system, with neutral light reading sections. Motion retains its own teal
and all existing assets. Shared CSS tokens control surfaces, actions and diagrams. See [Visual identity](docs/VISUAL_IDENTITY.md).

Motion’s public philosophy is **Measure changes. Preserve the evidence. Investigate
relationships. Humans interpret.** The [current product review](docs/MOTION_PRODUCT_REVIEW.md)
records the October 21 v1.2 source review, current release/family states,
baseball-first public names and their unchanged scientific measurement mappings.

## Technology

The [November 20 LTS migration](docs/UBUNTU_LTS_MIGRATION_2026-11-20.md)
upgraded the existing DigitalOcean server to Ubuntu 24.04.5 LTS and Ubuntu's
patched NGINX package `1.24.0-2ubuntu7.21`. The original IPs, server plan,
website release, peer sites and persistent data were preserved. Encrypted
owner-held backups and actual restoration checks passed; the temporary rehearsal
server and both migration snapshots were deleted after acceptance. The October
[INFRA-01 cancellation](docs/INFRA-01-CANCELLATION.md) remains a historical decision.
The Next.js application security update was explicitly deferred by the owner.
[INFRA-02](docs/INFRA-02-RECEIVER-DEPLOYMENT.md), the
[shared ingress release](docs/INGRESS_RELEASE_2026-10-13.md), and the subsequent
[investment activation](docs/INV-REAL-01-WEBSITE.md) retain their separate scope
and authority boundaries.

Next.js App Router, React, TypeScript, Tailwind CSS, Next.js image and metadata
APIs, and Vinext/Cloudflare Workers packaging for OpenAI Sites. The
`asymmetri.co` production site uses the standard Next.js build and server behind
Nginx and systemd on a DigitalOcean Ubuntu Droplet. The owner-requested campus
community modules provide public reviews and private play reporting described
in the plain campus privacy article; their persistent stores are separate from public profiles.
Deployment status is documented in the campus release receipts. A separate, default-disabled
investment archive receiver has its own SQLite/signature boundary. INV-03 adds
exact artifact/discussion pages behind an explicit loopback read configuration;
the installed receiver now accepts the exact finite HQ publisher scope and serves the initial configured portfolio. The investment
website is public; see the [current release receipt](docs/INV-REAL-01-WEBSITE.md) and
[receiver runbook](docs/INVESTMENT_RECEIVER.md).
Motion's YouTube player uses a verified upload from `@Asymmetri` and appears
directly on page load without autoplay. Its privacy disclosure and normal
external fallback link remain visible. BotSquad links to the same official channel without an
off-channel player. Tutorial screenshots contain only the
owner-authorized retained pitching media described in the asset manifest.

## Local development

Use the Node version in `.nvmrc`.

```bash
nvm install
nvm use
npm ci
npm run dev
```

## Verification

```bash
npm run check
npm run build:next
npm run build
npm audit --omit=dev
git diff --check
```

Shared identity, navigation, product copy, contact details, concept captions and
approved video IDs/disclosures live in typed exports in `content/site.ts`. See `docs/ASSET_MANIFEST.md` before
changing public assets.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [DigitalOcean deployment and rollback](docs/DEPLOYMENT.md)
- [SSH and CLI deployment access](docs/CLI_ACCESS.md)
- [Server storage maintenance](docs/SERVER_MAINTENANCE.md)
- [Local development](docs/LOCAL_DEVELOPMENT.md)
- [Testing](docs/TESTING.md)
- [October 7 dependency security review](docs/DEPENDENCY_SECURITY_2026-10-07.md)
- [Content guide](docs/CONTENT_GUIDE.md)
- [Motion product claims and source review](docs/MOTION_PRODUCT_REVIEW.md)
- [Website privacy audit](docs/WEBSITE_PRIVACY_AUDIT.md)
- [Asset manifest](docs/ASSET_MANIFEST.md)
- [Tutorial coverage and source review](docs/TUTORIAL_REVIEW.md)
- [Tutorial media and generation prompts](docs/TUTORIAL_MEDIA.md)

- [Historical September portfolio decisions](docs/PORTFOLIO_REDESIGN.md)

## BotSquad investment showcase (INV-04 / INV-REAL-01)

**Repository ownership and handoff.** This repository owns the Asymmetri website, investment REST receiver and public artifact/archive views. [BotSquad HQ](https://github.com/eugenelin89/bot_messenger) owns workers, the planned paper simulator (INV-05), free-source adapter (INV-06), trusted HQ publisher (INV-07) and later employee operation. BotSquad also owns the [canonical version 1.0 contract](https://github.com/eugenelin89/bot_messenger/tree/507f93afaa0d5e8ede28922e82fc677b8b5cc4e2/contracts/investment/v1); this repository vendors its nine matching files in `receiver/vendor/investment/v1/`. Follow the [authoritative investment roadmap](https://github.com/eugenelin89/bot_messenger/blob/main/docs/experiments/investment/ROADMAP.md) for milestone dependencies and status, and the [cross-repository integration map](docs/BOTSQUAD_INTEGRATION.md) for ownership and release coordination.


The source-level [investment showcase](docs/INV-04-VALIDATION.md) adds the team,
discussion desk, research, decisions, portfolio, holdings and transaction journal
at `/botsquad/trade`, exact-run pages at `/botsquad/trade/runs/[runId]`,
decision pages, methodology, and a disabled `/botsquad/ask` preview. Existing exact
artifact, discussion and record URLs remain available. These routes are noindex
and are not added to the public sitemap. The website was released on October 13; see the release receipt below.

Production reads now expose the official configured portfolio, actual Atlas/Maya
roster and USD 100,000 initialization journal. No market observation, employee turn
or completed investment result is established yet. Unconfigured environments
still render their truthful empty state. See [local development](docs/LOCAL_DEVELOPMENT.md)
for the explicitly invoked disposable synthetic preview and [receiver boundaries](docs/INVESTMENT_RECEIVER.md).

Current observed-paper website semantics, source acceptance, release status and remaining
integration are recorded in [INV-REAL-01 website handoff](docs/INV-REAL-01-WEBSITE.md).

Private Ask receiver source and recovery commands are documented in
[ASK-01 private boundary](docs/ASK-01-PRIVATE-RECEIVER.md). The public Ask page
remains disabled; this source milestone does not activate visitor intake or HQ.

Shared-apex HTTPS is installed and verified; [the release receipt](docs/INGRESS_RELEASE_2026-10-13.md) records exact sources, confinement, renewal and all-host preservation. Ask intake remains disabled. HQ reports repaired private authentication; initial signed investment publication and public reads are verified in the current handoff. The [synthetic interoperability launcher](docs/ASK-01-INTEROPERABILITY.md) provides a separate temporary HTTPS fixture for typed-client acceptance.

## Dormant Ask visitor interface

The [closed launch packet](docs/ASK-LAUNCH-CLOSED.md) records the exact inactive
configuration, remaining authority/custody facts and release sequence. It does
not enable visitor questions or authorize paid model execution.

[Ask UI boundaries and local acceptance](docs/ASK-03-WEBSITE-UI.md) cover the
production visitor path and isolated synthetic acceptance. Genuine intake remains
disabled through the absent reviewed disclosure and disabled receiver. No production
configuration enables the local fixture. See [readiness and remaining gates](docs/ASK-04-READINESS.md).

The [closed Ask production-path release](docs/ASK-LAUNCH-RELEASE_2026-10-14.md) records
its current public deployment and unchanged private-service boundaries.

The subsequent [closed Ask receiver rollout](docs/ASK-04-RECEIVER-RELEASE_2026-10-13.md)
installs its reviewed recovery/availability fixes with intake still disabled,
236 passing Linux receiver tests and independent rollback evidence.

The [Ask operational safeguards](docs/ASK-04-OPERATIONS_2026-10-13.md) add verified
zero-swap/core-memory limits and isolated recovery acceptance while keeping intake
closed and preserving the live investment.

## October 13 navigation and closed contract release

The [current release receipt](docs/BOTSQUAD-NAVIGATION-RELEASE_2026-10-13.md) records the BotSquad Research hub,
shared navigation, neutral investment introduction and installed closed Ask
activity-contract source. It supersedes earlier runtime identities while preserving
live investment records, protected Motion pages and unchanged service configuration.
Public Ask remains closed. The subsequent [configuration-read source packet](docs/ASK-CONFIGURATION-READ_2026-10-13.md) adds the private reconciliation endpoint; its deployment is recorded separately.

The subsequent [portrait release](docs/BOTSQUAD-PORTRAITS-RELEASE_2026-10-13.md)
adds the approved Atlas/Maya images to Investment team cards, with verified live
images and preserved product routes. It updates only the website runtime.

The [closed configuration endpoint release](docs/ASK-CONFIGURATION-RELEASE_2026-10-13.md)
installs the signed private reconciliation read after 254 passing Linux cases.
Public Ask stays closed; the website portrait build and investment service are preserved.

The [October 14 close-recovery packet](docs/INVESTMENT_CLOSE_RECOVERY_2026-10-14.md)
adds one-session amendment validation and public methodology/benchmark evidence.
The original run remains immutable; software acceptance is separate from an actual
employee decision, published fill and production activation. Ask remains paused.

The [verified October 14 investment release](docs/INVESTMENT_CLOSE_RELEASE_2026-10-14.md)
records current website/receiver identities, preserved archive history, portraits
and closed Ask state.

## Vancouver V0.5

An independent, browser-rendered eastern False Creek experiment with aerial and
arcade driving modes. [Project setup, data, controls and limits](projects/vancouver/README.md).
Vancouver-specific code/models are MIT; City and NRCan data have separate attribution.
V0.5 adds progressive manual input, clearer compact controls, camera obstruction
handling and an isolated synthetic elevation proof. Geographic coverage and data
remain V0.4. [Release evidence and limits](docs/VANCOUVER_V05_RELEASE_2026-10-30.md).
The [Linux candidate workflow](.github/workflows/website-linux-candidate.yml) builds
public website source on Node 22.23.1 without production credentials or automatic
deployment. Releases still use the documented SSH candidate/rollback workflow.

## Surrey, City of Adventure

A separate playable Labs game with City of Surrey geography, walking, encounters,
five implemented cases, 17.0 km of connected driving paths, eight GPS destinations, bounded traffic, moving train scenery, day/night lighting, aerial exploration and browser-local saves. V0.6 remains an isolated candidate pending rendered-browser acceptance; V0.5 is live. [Controls, architecture, sources and limits](projects/surrey/README.md).

## Richmond Learns to Drive

An independent delivery adventure under Virtual Worlds at `/labs/richmond`. Drive,
park, walk, collect and deliver food; explore original Richmond Centre and YVR
interiors; shop and use the fictional Open Airfield. Progress and fictional CAD
remain in this browser. On phones, controls sit outside the playing view and a
single paused panel holds the map, orders or details. No runtime dependencies were
added. [Coverage, controls, ODbL data and limits](projects/richmond/README.md).
[Coordination and actual acceptance evidence](docs/RICHMOND_HANDOFF.md).

## Case Western Reserve Virtual Campus

The independent CWRU explorer is implemented at `/labs/cwru`. See the [project guide](projects/cwru/README.md) for controls, geographic provenance, building coverage, people-source limits and the Halloween crowd. The [implementation report](docs/CWRU_CAMPUS_2026-10-31.md) records source coverage and limits; the [production receipt](docs/CWRU_RELEASE_2026-10-31.md) records the verified October 31 V0.1 deployment, private profile persistence and recovery evidence. The [community follow-up](docs/CWRU_COMMUNITY_INTEGRATION_2026-10-31.md) adds reviews and private play reporting, with the requested privacy-panel removal and larger running instructions [verified live at exact b360](docs/CWRU_COMMUNITY_RELEASE_2026-10-31.md).

## Campus community services

Reusable visitor reviews and private play reporting support UBC, CWRU and Stanford. Each campus workstream owns its integration, testing and rollout; its release receipt identifies the live behavior. Where enabled, reviews appear above the footer and measurement begins only inside a ready explorer. The owner-requested privacy-card removal is recorded in the [UI follow-up](docs/UBC_PRIVACY_UI_2026-10-31.md); browser privacy signals and saved opt-outs remain supported. The two stores are independent of public character profiles and fail closed until configured outside the checkout. See [community update](docs/UBC_CAMPUS_COMMUNITY_2026-10-31.md), [verified UBC release](docs/UBC_COMMUNITY_RELEASE_2026-10-31.md), [review operations](docs/CAMPUS_REVIEWS_OPERATIONS.md) and [analytics operations](projects/campus-analytics/README.md). Implementation and production activation are separate; consult the release receipt for the active source.

## Stanford Virtual Campus

`/labs/stanford` adds an independent Stanford explorer with 32 enterable landmark reconstructions, 12 outdoor venue groups, source-linked faculty/students/athletes, personal public characters, and calendar-based base/Halloween editions with original spatial sound. See [implementation and evidence](docs/STANFORD_CAMPUS_2026-10-31.md), [project guide](projects/stanford/README.md), and [local screenshots](docs/validation/stanford/README.md). Run `npm run test:stanford` for the campus suite. The initial campus release is [live and verified](docs/STANFORD_RELEASE_2026-10-31.md); shared reviews and private usage reporting remain a separate follow-up.

## My Music

`/mymusic` is an unlisted public-folder audio player. Paste a Google Drive folder
link shared as “Anyone with the link”; it discovers audio in nested folders and
plays a queue with native audio controls, shuffle, Repeat 1 and Repeat All.
After loading, copy the page address to share the folder. Opening a link with
`?folder=` and the URL-encoded Drive folder URL loads that queue and attempts playback automatically. If the browser blocks
autoplay, press Play on the audio controls.
No Google sign-in or setup is required.
See [architecture](docs/ARCHITECTURE.md#unlisted-music-player) for the keyless Drive
adapter and its limits.

## OpenMP3 iPhone review resources

`/mymusic/openmp3` introduces the free iPhone player; nested `/support` and `/privacy` pages provide app-specific help and data handling. Only `/mymusic` links into this product family from existing pages. All three routes are noindex and omitted from global navigation and sitemap. The availability label is “App Store review pending”; publication is not yet claimed.

## Court Damage

The [waterfront arcade page](https://asymmetri.co/court-damage/play) loads the versioned Unity player after Play now. The game’s own Let’s Play button starts the match. The [support page](https://asymmetri.co/court-damage/support) and [privacy policy](https://asymmetri.co/court-damage/privacy) cover iPhone and browser play. Their direct URLs stay outside the homepage and sitemap. [iPhone resource release](docs/COURT_DAMAGE_RESOURCES_RELEASE_2026-11-22.md) · [Web player deployment](docs/DEPLOYMENT.md#court-damage-web-player)
