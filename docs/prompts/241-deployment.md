# Prompt 241 — Production verification and website backup retirement

- Date: 2027-01-02 UTC
- Scope: deployment
- Goal: Verify the navigation release, reclaim storage from redundant releases and retain a tested path back.

## Original user request

> go ahead make modification and deploy at once.

> remove any backup if it frees space. all the history is on the repo anyway

## Scope

Release [240](240-design.md) and the owner's follow-up on backup space. Website runtime copies, website deployment archives and disposable validation files were eligible. Private settings, data stores, unrelated applications and other repositories stayed outside scope.

## Decisions

The live release and its immediately preceding independent rollback must stay complete. Match older source to pushed history, check extra assets separately and keep recovery evidence. The two provisioned recordings and the game package are absent from Git. Verify them in both retained releases. Keep the owner game package. Remove redundant older copies only after verification.

## Implementation

Activated the [exact Linux build](https://github.com/eugenelin89/asymmetri/actions/runs/53238292242) of 8b85ec46f07f16acfda0feae21d1d0f494bdfa47. Checked the package, Node runtime, build identity, 820 public files, 1062 dependency files and 252 prior static files. A preflight caught and corrected a misplaced game directory before startup. Drained and resumed scheduled analytics maintenance around the swap. No persistent settings changed.

## Engineering impact

The previous workforce release remains the immediate recovery option. Older deployment receipts describe historical paths and no longer imply availability of copies. Current recovery and measurement details are in the private release receipt.

## Files changed

The deployment guide records activation, acceptance and recovery. The website implementation and its tests are recorded in journal 240.

## Documentation updated

The current entry in the deployment guide supersedes older retention statements. The follow-up is a one-time cleanup instruction.

## Git diff summary

One guide changed with eight insertions. Production files and archives stay outside Git.

## Verification

The private candidate, serving loopback and independently started predecessor passed 54 route checks each. A conservative RAM guard postponed rollback startup. A bounded website-only memory reclaim and renewed checks allowed startup with measured minimum memory above 192 MiB. Both public hosts passed 55 routes at release. Protected main content and 24 original tutorial images matched. The four web guides, downloads, redirects, unpublished article 404, RSS, manifest and five versioned game files passed. The public Brave game reached 4–5 and Rematch returned to 0–0. Navigation and search passed on both hosts at 320, 390, 768 and 1440 pixels. An apex crawl covered 1,284 internal links on 52 pages, 287 section references and 85 additional destinations. A timed-out Surrey manifest succeeded on retry.

## Repository state after implementation commit

Clean main one documentation commit ahead of origin/main. The deployed source is the preceding journal commit. Later documentation does not require activation.

## Implementation commits

- 397722a2307dff774837431f56c0faedcabe36b9 — Organize consulting and product navigation and make the project directory searchable
- cf337791b87bd4f99730003e78c9bc8ba4c707bc — Record navigation activation and updated website recovery options

## Archive commit

Record production acceptance and owner-approved website backup cleanup

## Lessons learned

Check extra files even in a clean Git checkout. A verified separate startup is stronger evidence of rollback readiness than comparing commit IDs alone.

## Final storage and health audit

The owner requested removal of redundant backups during the release. Compared archived source with pushed history, checked for independent data, matched extra assets, checked inactivity and verified archive digests. Retired three older expanded releases, 13 older server archives and four duplicate local backups including the previously transferred pre-founder copy. Automatic approval review rejected the batch including the 152 MB combined Jobs and Mini SAT archive because of possible independent service impact. The archive was retained and only the website-only subset was removed. Keep that archive, live and immediate rollback, provisioned assets, private data, small receipts, unrelated services and two unrelated clean Court worktrees. The earlier pre-founder archival in journal 240 is historical.

| Location | Initial free bytes | Final free bytes | Measured increase across cleanup windows |
| --- | ---: | ---: | ---: |
| Production | 6,578,524,160 | 13,394,305,024 | 7,315,136,512 |
| Mac | 79,462,170,624 | 79,531,085,824 | 2,970,095,616 |

Measurements include inactive build, transfer and verification scratch cleanup. Staging and other filesystem activity affect net change. Rechecked both public sites, live and rollback identities, peer processes, maintenance timer, settings and private store identities after removal. No service restarts or warning entries after activation. No further space action required.
