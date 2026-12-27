# Local development

## Consulting review

After the standard setup, run `npm run build:next -- --webpack`, then `node_modules/.bin/next start --hostname 127.0.0.1 --port 4317`. Test both homepage journeys with the [consulting checks](TESTING.md#consulting-homepage-and-directory-acceptance). For editing, use `npm run dev:next -- --webpack --hostname 127.0.0.1 --port 4317` instead. Stop the preview before rebuilding.

## Prerequisites

- macOS or another environment that can run Node.js
- nvm or another Node.js version manager
- npm
- Git

The supported Node.js release is declared in `.nvmrc`. When nvm is available,
load it when necessary, then install and activate that release:

```bash
export NVM_DIR="$HOME/.nvm"
source "$NVM_DIR/nvm.sh"
nvm install
nvm use
```

Confirm the active tools:

```bash
node --version
npm --version
```

If nvm is unavailable, activate the `.nvmrc` release with another version
manager. The important requirement is that `node --version` matches `.nvmrc`.

## Install

Use the committed lockfile:

```bash
npm ci
```

Use `npm install` only when intentionally changing dependencies. Review changes
to both `package.json` and `package-lock.json`.

The Ask launch validation adds three previously missing optional WASM transitive
lock entries (`@emnapi/core`, `@emnapi/runtime`, `@emnapi/wasi-threads`) needed by
the existing dependency graph for a clean Linux install. No top-level package or
existing locked version changes. Keep isolated validation caches inside ignored
staging storage, and skip native install scripts on hosts without the matching
build tooling; receiver native acceptance must use its actual compatible runtime.

The October 7 security baseline uses Next.js/eslint-config-next 16.3.6 and the
existing Sharp override at 0.35.5. React/React DOM remain 19.2.6. See the
[dependency security review](DEPENDENCY_SECURITY_2026-10-07.md) for advisory
paths, transitive lockfile updates and production Node 22 compatibility.

## Development server

```bash
npm run dev
```

Vinext reports the local URL and port. Open that exact URL rather than assuming
port 3000. The server supports normal source refresh during development.

The standard Next.js development server remains available for compatibility
diagnosis:

```bash
npm run dev:next
```

Do not run both servers on the same port.

For the [consulting site](CONSULTING_WEBSITE.md), run `npm run dev:next -- --webpack --hostname 127.0.0.1 --port 4317` and visit `http://127.0.0.1:4317/assessment`. No keys or integrations are needed. For draft-only article review, stop the regular development server and run `node scripts/review-insights.mjs /path/to/private-drafts.json` on the same port. It binds to loopback. Restart it after editing the private file. See the [publishing guide](CONSULTING_WEBSITE.md#insights-and-local-drafts) for the format. Never pass private drafts to a hosted build.

## Common commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run the Vinext development server used by the Sites build |
| `npm run dev:next` | Run the standard Next.js development server |
| `node --test tests/assessment.test.mjs` | Check scoring, privacy safeguards in recommendations and minimal-work rules |
| `npm run check` | Run TypeScript and ESLint checks |
| `npm run typecheck` | Run strict TypeScript checking |
| `npm run lint` | Run ESLint |
| `npm run build` | Create the deployable Vinext Worker bundle in `dist/` |
| `npm run build:next` | Create the standard Next.js build used by DigitalOcean production |
| `npm run start` | Serve an existing Vinext build locally; this is not the DigitalOcean production command |
| `npm audit --omit=dev` | Check production dependencies for known issues |

DigitalOcean production uses `npm run build:next`, then systemd starts
`node_modules/.bin/next start` directly. See `docs/DEPLOYMENT.md`.

## Environment

The public site requires no environment variables. Do not add credentials,
private athlete information, production application URLs, or source-system
secrets to local environment files.

`.openai/hosting.json` contains the Sites project identifier. It is source
configuration, not an environment file or credential store.

## Editing workflow

1. Read `AGENTS.md` and the relevant documents under `docs/`.
2. Change shared identity, product facts, portfolio copy and approved video
   IDs/notices in the typed exports in `content/site.ts`.
3. Change route composition under `app/`.
4. Change shared visuals or structure under `components/`.
5. Update documentation and the asset manifest when their subject changes.
6. Run the checks described in `docs/TESTING.md`.
7. Follow the engineering-journal and two-commit policy in `AGENTS.md`.

## Troubleshooting

### Node engine warnings

Run `nvm use` when nvm is available, then compare `node --version` with
`.nvmrc` before changing a dependency or lockfile.

### Stale generated output

`dist/` and `.next/` are generated and ignored. A clean build replaces the
relevant output; do not commit either directory.

### Port already in use

Stop the prior development process or use the alternative port printed by the
development server. Do not scan unrelated ports.

### Wrangler output

Wrangler writes local logs under `.wrangler/`, which is ignored. Do not commit
those logs or copy credentials from them into documentation.

### `Cannot read properties of undefined (reading 'fetch')`

If the stack points to `worker/index.ts` and `/_vinext/image`, stop and restart
`npm run dev`. The Cloudflare Vite configuration declares the local `ASSETS`
and `IMAGES` bindings required by Vinext image optimization. A server that was
already running before a configuration update may need a full restart.


### Product-video checks

Motion renders its YouTube player directly without autoplay; BotSquad has a plain
official-channel link. A fresh Network panel can show Google/YouTube resources
on Motion page load, before Play. Check the native player, disclosure and external
fallback, including when player requests are blocked. The iframe's origin referrer is intentional;
removing it can cause YouTube error 153. Do not add an SDK, remote thumbnail or
preconnect to solve playback failures. Cross-origin player errors are not reliably
observable by the parent, so the external link is always present.

## Isolated investment receiver

Install its separate lockfile with `npm --prefix receiver ci`; run `npm run receiver:test` and `npm run receiver:build`. No installation/build starts it. Runtime data must be private and outside checkout. Explicit configuration, manual startup and diagnostics are in [INVESTMENT_RECEIVER.md](INVESTMENT_RECEIVER.md). Tests use only disposable local keys/storage and synthetic data.

INV-02 advances the local repository security baseline to Next.js and
`eslint-config-next` 16.3.8, the minimal available patch outside the newly reported
16.0.0–16.3.7 audit range. This does not change the installed production version.

## INV-03 isolated archive views

The `/botsquad/trade` pages render an empty state by default. A private local
fixture can set `ASYMMETRI_INVESTMENT_READ_ORIGIN=http://127.0.0.1:PORT`,
`ASYMMETRI_INVESTMENT_EXPERIMENT`, `ASYMMETRI_INVESTMENT_RUN` and
`ASYMMETRI_INVESTMENT_EVIDENCE_MODE=synthetic_fixture`. Match receiver authority to
the origin. For an explicitly public-authority receiver on loopback, set the
server-only `ASYMMETRI_INVESTMENT_READ_AUTHORITY` to that exact authority. The
transport validates the loopback origin and uses native HTTP to preserve Host;
never derive this setting from visitor headers. Never point a development UI at real private records. The [runbook](INV-03-OPERATIONS.md)
describes routes, safe formats and visibility. `npm run build:next -- --webpack`
is a supported local compatibility fallback when Turbopack's subprocess cannot
bind a local socket; record the default-build failure rather than hiding it.

## Disposable INV-04 showcase preview

This local preview is part of the Asymmetri website/receiver repository, not a BotSquad HQ deployment. It uses the pinned `receiver/vendor/investment/v1/` files from [BotSquad's canonical contract](https://github.com/eugenelin89/bot_messenger/tree/9ff8cc984954f2e822ec191de60dcd39607ea1a7/contracts/investment/v1). See the [integration map](BOTSQUAD_INTEGRATION.md) and [authoritative investment roadmap](https://github.com/eugenelin89/bot_messenger/blob/main/docs/experiments/investment/ROADMAP.md). The demonstration has no real worker execution or investment publisher authority; it must never populate operational receiver storage.



Use Node from `.nvmrc` and install the existing root/receiver lockfiles. This is
explicit local tooling, never application startup or a production seed command:

```sh
npm run showcase:preview
# Another terminal:
ASYMMETRI_INVESTMENT_READ_ORIGIN=http://127.0.0.1:4318 \
ASYMMETRI_INVESTMENT_EXPERIMENT=fixture-experiment \
ASYMMETRI_INVESTMENT_RUN=fixture-run \
ASYMMETRI_INVESTMENT_EVIDENCE_MODE=synthetic_fixture \
npm run dev:next -- --webpack --hostname 127.0.0.1 --port 4317
```

Open `http://127.0.0.1:4317/botsquad/trade`. The launcher creates a new private
temporary database/content tree, signs and validates synthetic fixture batches,
then disables its publisher and revokes all ephemeral test keys. The loopback
adapter accepts GET only. Ctrl-C closes it and removes its disposable files.
There is no production data-directory argument and no operational credentials.

After `npm run receiver:build`, `node receiver/dist/test/showcase-preview.js --stale`
advances only the synthetic clock. `--empty` creates no published records. Test-only
stdin commands are `offline`, `online`, `fail-events`, `withdraw`, `reset` (expire
cursors) and `append`. Append briefly authorizes one in-memory local test key,
submits one signed synthetic activity, then revokes it in `finally`. These commands
are not HTTP endpoints and cannot target production. A withdrawn fixture is
monotonic; restart the disposable preview to obtain a fresh fixture.

Omit all `ASYMMETRI_INVESTMENT_*` values to verify the default unconfigured state.
Never set fixture variables on the operational deployment. Stop development before
production builds to avoid competing writes to `.next`; run `npm run build:next --
--webpack` if the documented Turbopack environment-permission failure occurs.

## Private Ask source verification

Use `npm run check --prefix receiver`, `npm run build --prefix receiver`, then
`node --test receiver/dist/test/ask*.test.js` for the focused synthetic boundary.
Tests need local loopback socket permission and disposable private directories.
The full `npm run receiver:test` includes these files. Runtime has a distinct
`ASYMMETRI_ASK_CONFIG` and offline CLI, documented in
[ASK-01](ASK-01-PRIVATE-RECEIVER.md); no public Ask UI or production service starts
automatically. No additional package dependency is required.

For producer typed-client acceptance, use the explicit [synthetic HTTPS fixture](ASK-01-INTEROPERABILITY.md). It creates only temporary loopback state and a one-hour test key; its command is never an operational service or public preview.

## Dormant Ask visitor interface

[The local Ask guide](ASK-03-WEBSITE-UI.md#local-verification) records the
explicit development-only flag, focused Node tests and disposable browser-adapter
requirements. The flag alone supplies no receiver. It cannot provide a synthetic disclosure or enable questions
in a production build. The production client may check apex availability while
the approved production disclosure list remains empty. Stop Next development before either production build.

The standard receiver suite now includes four subscription-capability consumer
cases after its existing tests. To run those cases alone after receiver build:

```bash
ASK_CAPABILITY_RUNTIME=receiver node --test receiver/deploy/ask-capability-acceptance.test.mjs
```

They use disposable directories and no model or live authority.

## Vancouver development

See `projects/vancouver/README.md`. Node 24 remains the local runtime. Three.js and
its type declarations are locked npm dependencies. Optional offline geography
uses an external Python venv and `projects/vancouver/tools/requirements.txt`; it
is not required to run the committed snapshot. `npm run test:vancouver` checks
geometry predicates, bounded driving and dataset provenance/topology.
The October 30 dependency baseline uses Next.js/eslint-config-next 16.4.3.

V0.2 uses `refine_city.py` in that external environment to derive a separate
snapshot from the immutable V0.1 input. See the project README for commands and
versioning. Run both `npm run build:next -- --webpack` and `npm run build` before
release. Test driving with keyboard and held touch buttons, expansion/Escape,
Lite, pause/resume and route leave/return; never equate viewport checks with a
physical-device test.

V0.3 adds `build_v03.py --height-source /external/cache/building-footprints-2009.json`.
Use the pinned bounded request/digest in its manifest; the importer rejects a
changed upstream response or changed existing output. Node tests need no Python
or network and drive the complete circuit in both directions at four frame rates.

V0.4 adds `extract_nrcan.py /external/cache/nrcan-buildings.json` (optional
`pyarrow==20.0.0`) and `build_v04.py --nrcan-source /external/cache/nrcan-buildings.json`.
Read the project README for ETag, transfer-cap and immutable-output safeguards.
Development mode exposes Local graphics recovery test → Interrupt/Restore WebGL;
production omits these controls. Test actual loss and both restore/retry paths,
independent held controls and blur/background recovery.

V0.5 also exposes Local elevation proof in development. Expand it to lazily mount
the separate synthetic ramp/deck/underpass scene; use its South, North and
Underpass starts with ordinary keyboard controls. It is not geographic Cambie
acceptance and must not appear in either production build. Compact layouts use
Menu to pause motion while opening places/routes/map/settings. Test both a narrow
portrait viewport and a short landscape viewport, including safe-area spacing,
focus/Escape and released controls after closing. Simulator Safari results must be
reported separately from physical iOS/Android hardware.

## Surrey, City of Adventure

`npm run dev:next` serves `/labs/surrey`; choose Play Now to load the map and WebGL2
runtime. Run `npm run test:surrey` for deterministic gameplay/geometry tests.
The optional offline importer uses its own Python environment and external cache;
normal development, testing and builds use committed assets without geographic
network calls. See `projects/surrey/README.md` for controls and reproducibility.

V0.2 adds V/F aerial controls, a journal, six street stories and a complete second
case. Continue Game reads this origin's `asymmetri.surrey.save.v2`; New Game replaces
it after confirmation. Separate localhost ports and public hosts have separate
saves. Storage failures must not block play. Avoid creating debug teleport or
mission-completion controls for browser acceptance.

V0.3 keeps that save key and explicitly accepts V0.2's old map identity. The view-
help dismissal uses a separate key and never removes story progress. For phone
checks, verify expanded play, the compact objective, Menu, on-demand map/aerial
tools and Return to Player at 320/390px and landscape. The owner supplied physical
iPhone screenshots of V0.2 occlusion; emulated post-fix checks are not physical-
device performance claims. Offline reproduction now uses
`projects/surrey/tools/reconstruct_city.py --cache /path/to/v03-source-cache`; run
`projects/surrey/tools/test_reconstruction.py` in the same Shapely 2.0.7 environment.
Keep original raw receipts: current server serialization/edits may not reproduce
pinned hashes. `build_city.py` and its original cache remain the V0.1 path.


## Richmond Learns to Drive

Run `npm run dev:next -- --port 3015 --hostname 127.0.0.1`, then visit
`http://127.0.0.1:3015/labs/richmond`. Start lazily loads the local snapshot and
renderer. `npm run test:richmond` runs pure simulation and continuous movement
journeys against shipped geographic bytes. Both supported builds use committed
assets and need no GIS service. `prebuild:next` runs Surrey and Richmond tests.

Use Node from `.nvmrc`; GIS tooling is separately pinned in
`projects/richmond/tools/requirements.txt`. Keep raw bounded OSM API caches and
Python environments outside Git. Offline import commands, CRS, hashes and refresh
rules are in `projects/richmond/README.md`. Do not regenerate an immutable version
in place or perform acquisition/compilation on the production server.

Richmond saves use `asymmetri.richmond.save.v1`; browser origins have independent
saves. Test explicit resets only in your own development game. Report physical
phone, viewport, pure simulation and browser journey evidence separately.

## Surrey transport iteration

V0.5 uses the existing `npm run test:surrey` / Next / Vinext commands. Its small
transport JSON is versioned separately from the untouched V0.3 city. Reproduction
is offline from pinned retained receipts; see `projects/surrey/README.md`.
Browser acceptance must use normal movement and held pedal controls, with no
injected saves/poses. Confirm the delivery reward and preserved earlier cases after
reload. Keep local preview ports separate from concurrent Vancouver/Richmond work.

## Vancouver V0.6 research

The local Vancouver page defaults to V0.5. Expand Local handling comparison to select the unaccepted V0.6 candidate, then restart the same route for manual measurement. Local Cambie research candidate mounts a separate lab; widths and public connections remain unverified. Offline reproduction uses an external venv and `projects/vancouver/tools/requirements-elevation.txt`, with pinned bounded inputs; see [the elevation workflow](VANCOUVER_V06_ELEVATION_2026-10-30.md). No production dependency or public data URL changes.

## Surrey V0.6 offline transport

Use Node24 and the existing lockfile. `projects/surrey/README.md` documents the
Shapely2.0.7 offline derivation and exact-runtime validation commands. Raw City
receipts stay outside Git; pass their paths explicitly. Source checksums/counts
and coordinate correspondence are mandatory; both generators reject different
existing output. The runtime imports only the versioned snapshot, never a live
GIS/routing API. Test with `npm run test:surrey`; the V0.6 candidate acceptance
record lists the unresolved rendered-browser gate. Do not infer browser or
physical-iPhone acceptance from unit tests or DOM-only viewport measurements.

## UBC Virtual Campus

Use `npm run dev:next -- --port 3026 --hostname 127.0.0.1` and open `/labs/ubc`.
The separate port avoids other GIS workstreams. `npm run test:ubc` validates
continuous interior movement, stairs, collision, source registry and environmental
logic. Browser use was disabled during initial implementation; real visual and
physical-device acceptance remains pending. No production deployment is implied.

Orchard V0.2 uses the same UBC port/start flow. Search Orchard Commons, Visit
entrance, walk inside and use Residence guide. Doors support E/tap; step clear
of a moving leaf. Call the lift, board fully and use Ride. No room teleport is
needed. Stop the task-owned local server when validation finishes.

UBC V0.3 adds First person / Third person (V), Shift to run, and left/right arrows
to turn. Map selections offer Go here or Guide me. Test against local `/labs/ubc`;
use ordinary controls and visible map/floor-guide positions for browser acceptance.

For UBC V0.3 optional profiles, launch Next with a disposable absolute private
`UBC_PROFILE_DIR` as described in [community operations](UBC_COMMUNITY_OPERATIONS.md).
Without it, profile APIs return an explicit unconfigured 503; ordinary exploration
still works. Never store recovery codes or profile state in Git/public assets.
Source-directory research parsers need a separate BeautifulSoup environment, not
an application dependency installation. See the [V0.3 report](UBC_CAMPUS_LIFE_V03.md).

## Case Western Reserve campus

Use Node24 and `npm run dev:next -- --webpack --port 3031`, then open `/labs/cwru`. Run `npm run test:cwru`, `npm run check`, `npm run build` and the production dependency audit. In a concurrently edited checkout, use an isolated exported validation directory with its own build output; do not share `.next` with another running server. Stop the task-owned server after validation. To exercise public profiles, set `CWRU_PROFILE_DIR` to a disposable absolute directory outside the checkout, for example `/private/tmp/cwru-community-validation`. See [profile operations](CWRU_COMMUNITY_OPERATIONS.md). In Cleveland, Automatic runs Halloween October 24–November 7 and Christmas November 8–December 31, 2026. A visitor can replay either edition. Test audio from an entry or sound gesture, including festive fade-out, weather continuing in Regular, mute and hidden-tab suspension.

## Shared campus reviews and play reporting

For local persistence, set `CAMPUS_REVIEWS_DATA_DIR` and `CAMPUS_ANALYTICS_DATA_DIR` to separate absolute private 0700 directories outside the checkout. Leave them unset to verify fail-closed behavior. Their JSON files are 0600 and must never be served or copied into build artifacts. Use local synthetic review/session fixtures only; do not post testing reviews to production. `npm run test:campus-reviews` and `npm run test:campus-analytics` exercise the isolated temporary stores. See the modules' operations guides for moderation, report and prune commands. No external AI or analytics service is required.

## Stanford local preview

With the repository Node version, run `STANFORD_PROFILE_DIR=/private/tmp/stanford-local-community npm run dev:next -- --webpack --hostname 127.0.0.1 --port 3037`, then open `/labs/stanford`. Use `npm run test:stanford` for the focused suite. Regenerate source-bound simulation data with `node projects/stanford/tools/compile_seasonal.mjs` after changing source geography, collision geometry or people. Keep private participant files outside the repository/public directory. Concurrent campus validation must use separate output directories. See `projects/stanford/README.md`.

## UBC performance tooling

Run `npm run ubc:benchmark` for an isolated, minified engine harness at the printed
loopback URL, or `npm run ubc:benchmark:build` to build it without a listener.
Output is ignored under `dist/ubc-benchmark`; stop the server with Ctrl-C.
No package install is needed beyond the existing lockfile. Do not run CPU-heavy
builds/tests during samples. [Protocol, source manifest and limits](UBC_V05_FOUNDATION.md).


## Local Christmas walks

Stanford’s “Jingle Bells” recording ships in the checkout. For UBC and CWRU sound, place the two owner-held recordings at the [exact paths and hashes in the asset manifest](ASSET_MANIFEST.md). Each campus fetches only its own recording after sound is enabled.

On the repository Node version, run `npm run dev:next -- --hostname localhost --port 3065` and open `/labs/ubc`, `/labs/stanford` or `/labs/cwru` on that origin. Each explorer can run with its community stores unconfigured. The weather handler reads public ECCC or NWS observations and needs no API key. A run without upstream network access still provides the campus clock, sunlight, scenery and controls. Use Atmosphere to select a replay or Photo to stage a lighting and weather comparison. [Browser fixtures and tests](TESTING.md).

### My Music

Open `/mymusic` and enter a public Google Drive folder URL. No environment values
or Google account setup are needed. Outbound HTTPS to Google's public Drive and
content hosts is required for folder reads and streaming. Run its synthetic
regressions with `node --test tests/mymusic.test.mjs`.

To open a folder automatically, build the link with
`"/mymusic?" + new URLSearchParams({ folder: driveFolderUrl })`. Encode the complete
Drive URL, including any `resourcekey` parameter. The queue loads on arrival;
playback is attempted automatically, with a Play prompt when the browser blocks it. No parameter (or an empty one) keeps manual entry.
Loading a pasted folder successfully updates the address automatically; copy it
to share the folder. Failed/cancelled scans leave the address unchanged.
