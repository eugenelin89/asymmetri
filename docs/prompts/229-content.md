# Prompt 229: Use the Asymmetri brand spelling

- Date: 2026-12-11
- Scope: content
- Goal: Use the owner’s preferred brand spelling throughout the new consulting homepage.

## Original user request

> You used the word "Asymmetry" but should be "Asymmetri"

## Scope and decisions

This steers the active homepage and deployment task. The illustration caption becomes “The Asymmetri principle”. The brand explanation begins “Asymmetri is about finding an advantage through a different approach.” Existing product pages remain unchanged.

## Implementation and engineering impact

Two text replacements in the homepage and a short implementation-report update. No route, dependency or data change. The correction is included in the pending production release.

## Files changed and documentation updated

Homepage copy and the consulting implementation report.

## Git diff summary

Two files changed, five insertions and two deletions.

## Verification

The two unintended spellings were located in the new homepage. Browser verification checks that neither new page contains “Asymmetry”, that mobile content does not overflow, and that the recently refined navigation targets are at least 44px high. The exact source is rebuilt by the established Linux workflow before deployment.

## Repository state after implementation commit

Main branch. The unrelated generated Next.js development typing path is excluded from source commits. The active task continues through deployment and final live verification.

## Implementation commits

- `9542a0e` — Use Asymmetri consistently on the consulting homepage.

## Archive commit

Record the Asymmetri spelling correction

## Lessons learned

Use the brand’s deliberate spelling even when explaining its underlying concept.


## Completed release

The consulting homepage, directory and corrected brand spelling are live from source `29ddf59`. Public checks and cleanup are complete. See the [public release summary](../CONSULTING_HOMEPAGE_RELEASE_2026-12-11.md). Detailed operational and recovery evidence is retained privately.
