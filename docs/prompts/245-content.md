# Prompt 245 — Refresh the Asymmetri One articles

- Date: 2027-01-02 UTC
- Scope: content and publication
- Goal: Bring the three published articles up to date with the owner’s revisions.

## Original user request

> I upated knowlege base articles. Please update the website

## Scope

Update the existing series and links on the public site. Preserve article order, URLs and publication dates. Leave private source material in its original workspace.

## Decisions

Use the latest public-facing manuscript sections, including revised first-person examples and tables. Retain attribution and omit internal appendices and draft PDFs. The three articles were updated on the same UTC date they were published. The 18 original diagrams and their descriptions are unchanged. Match their new placement in the text.

## Implementation

Refresh the introductory experiment, first briefing and Alex implementation. Update the summaries and resolve five references to their public articles.

## Engineering impact

Only local article paths become inline links. Search and reading time use their visible wording. No new dependencies or changes to the list layout.

## Files changed

Series catalogue, article detail rendering and styles, article text helper, tests and guides.

## Documentation updated

The consulting and testing guides cover public cross-references and search text.

## Git diff summary

Seven files changed, 218 insertions and 234 deletions. Most changes are the revised articles.

## Verification

Node 24 checks passed with the existing tutorial warning. Vinext build, 19 focused tests, audit with no production vulnerabilities and diff checks passed. Local Brave verified full article text, link targets, diagram order, search, four article widths and 45 listing cases.

## Repository state after implementation commit

Clean main ahead by one implementation commit.

## Implementation commits

- ef8ebf0a64aa94acbce665900f7076e7516b000a

## Archive commit

Record the revised Asymmetri One publication request

## Lessons learned

Check the order of diagrams even when the image files have not changed.

## Follow-up ideas

Continue checking the visible copy and link targets against the next revision.

## Release verification and cleanup

[Linux build 53259815978](https://github.com/eugenelin89/asymmetri/actions/runs/53259815978) passed. Activated at 06:32 UTC. The candidate, loopback, both public hosts and independent rollback passed 23 pages and feeds, Motion text and 24 originals, 18 diagrams and game package checks. Public Brave checked all three articles against the catalogue, five inline links, figure order, search and layout at four article widths and 45 listing cases per domain. One connection timeout cleared on retry. The game reached 0–5 and Rematch reset to 0–0.

The verified transfer cleanup recovered 5,791,744 server bytes. Free bytes changed from 11,919,630,336 to 11,428,831,232 including the release. Removing build outputs, local dependencies, downloads, private extraction and test files recovered 1550835712 bytes during cleanup windows. Mac free bytes changed from 78076579840 to 77747752960 with other disk activity. Preserved previous worktrees, active and recovery runtimes, private receipts and storage. Peer, store, timer and public checks passed after cleanup. No release cleanup pending.
