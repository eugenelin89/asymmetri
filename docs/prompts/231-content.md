# Prompt 231 — List Mini SAT on Projects

December 16, 2026 · Content

## Original user request

> also, put Mini SAT link under [https://asymmetri.co/projects](https://asymmetri.co/projects)

## Scope and decisions

Add one directory entry under Products & their resources. The link opens the standalone practice site at `/minisat` using the same ordinary anchor as adjacent products. The directory does not receive student information or embed the practice site.

## Implementation and engineering impact

The entry in `content/site.ts` describes timed practice and answer review. The content guide explains the route boundary. The production audit flagged semver 7.8.5, so only its compatible 7.8.6 lock entry changed. Existing product routes and shared navigation stay intact.

## Git diff summary

Three files changed, six lines added and three removed.

## Verification

TypeScript, ESLint, Vinext build, production audit and whitespace checks passed. The tutorial reader retains its existing navigation warning. Verify the exact Linux build and public Projects destination on release. Preserve the previous working runtime.

## Repository state and commits

Clean main after the implementation commit `cba367e` (Link Mini SAT from Projects and update the audited semver patch). The journal commit is “Record the Mini SAT directory change and checks”.

## Lessons learned

Check the standalone destination through the shared public host because the website development server only renders the directory.

## Completed release

[Linux verification](https://github.com/eugenelin89/asymmetri/actions/runs/49908445967) passed for the journal revision. Mini SAT is live under Products & their resources. All 33 destinations passed on both hosts. The link worked with the keyboard, remained 44 pixels high and fit without horizontal overflow at four viewport widths. The previous runtime passed an independent loopback check. Cleanup and service verification are complete. The private receipt records free space, retained runtimes and the capacity check needed before a future deployment.
