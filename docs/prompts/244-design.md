# Prompt 244 — Keep Knowledge Base links below the articles

- Date: 2027-01-02 UTC
- Scope: design
- Goal: Correct overlapping text and links on the published Knowledge Base.

## Original user request

> i think UI is messed up

The accompanying screenshot shows resource and consultation links across the AI Operations title and summary. Private attachment path omitted.

## Scope

Repair the Knowledge Base listing in the published site. Preserve search, topics, articles and URLs.

## Decisions

The shared detail grid used percentage gaps between variable-height rows. Extra rows overflowed the grid vertically even when horizontal checks passed. Render one article at a time in normal document flow. Give each article its own grid for metadata and text, with a fixed vertical gap on phones.

## Implementation

Keep the links following the entire list. Use smaller responsive headlines and stack metadata above the title on narrow screens.

## Engineering impact

Scoped CSS and markup. No dependency, data or deployment procedure changes. Add browser coverage for all, single, empty, filtered and restored states.

## Files changed

Consulting CSS, article filter, browser regression test and two guides.

## Documentation updated

The consulting and testing guides describe the row layout and how to check link clearance.

## Git diff summary

5 files changed, 93 insertions and 6 deletions. Most additions implement the browser test.

## Verification

Reproduced 159 pixels of overlap at 1440 and 134 at 768 on the public site. Local Brave measured 30 pixels of clearance at both widths and 390. All 45 combinations passed. Node 24, 19 focused tests, type checking, lint with one previous tutorial warning, Vinext production build, audit with zero production vulnerabilities and diff checks passed. Both hosts passed pre-release route and media checks.

## Repository state after implementation commit

Clean main ahead of origin by the implementation commit.

## Implementation commits

- f9eb7eacbf2a21a92ca1a56e93cfcd506234f25b

## Archive commit

Record Knowledge Base overlap reproduction and layout checks

## Lessons learned

Measure the lower edge of dynamic results against the following controls. Testing only horizontal overflow missed the original regression.

## Follow-up ideas

Use this check as the collection grows.

## Release verification and cleanup

The [Linux build](https://github.com/eugenelin89/asymmetri/actions/runs/53255260324) passed and the correction went live at 05:47 UTC. Both public hosts passed all 45 layout cases. The three desktop, tablet and phone captures on the apex domain matched the local results. Each host passed 23 page and feed checks, protected Motion text and 24 originals, all 18 diagrams and the versioned game checks. The live match reached 0–5 and Rematch returned to 0–0. The previous release passed the independent startup and route checks. Service, peer, store and maintenance checks passed after cleanup.

Server free bytes changed from 12,410,183,680 to 11,919,773,696 including staging. Removing the verified transfer recovered 5,795,840 bytes. Mac free bytes changed from 78582071296 to 78077161472. Removing temporary dependencies, build output, downloads and verification scratch recovered 1551286272 bytes during cleanup. Net disk changes include unrelated activity. Preserved the serving and rollback runtimes, previous recovery files, existing worktrees and private evidence. No pending release cleanup.
