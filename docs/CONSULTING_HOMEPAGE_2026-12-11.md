# Consulting homepage and independent page directory

The owner requested a consulting front door for small and midsize businesses, a directory of independently usable product pages, and immediate production deployment.

## Result

The root page presents strategy, workflow automation, custom tools and handover under “Small team. Unfair advantage.” Its original vector lever illustration explains how a smaller starting point can produce a useful advantage. System serif typography, green ink, a neutral paper surface and restrained vermilion give the two new pages their own editorial treatment.

`/pages` indexes 32 public destinations, including product resources, city/campus experiments, BotSquad documentation and the preserved collections. Dynamic research records remain available through the Trade archive. Previous noindex policies are unchanged. All pre-existing product content, layouts, scripts, global CSS, routes and asset bytes are preserved. Old root Sports fragments and the contact URL retain their destination behavior.

## Implementation and checks

- New route-local CSS and consulting header/footer; no new dependencies, remote fonts, tracking or form backend.
- Homepage and directory metadata, a local 1200×630 social image and a `/pages` sitemap entry.
- Existing contact mailbox reused; examples explicitly describe possible workflows rather than client results.
- TypeScript and ESLint passed with one pre-existing tutorial navigation warning.
- Standard Next.js build, 572 prebuild tests, retained Vinext build and production dependency audit passed; zero reported production dependency vulnerabilities.
- Brave layout checks at 320, 390, 768 and 1440 pixels: no overflow, one H1, no broken images or runtime errors. Keyboard skip link and reduced motion passed.
- All directory destinations returned 200 locally. Sixteen existing product/resource pages were compared with production for content, title, canonical and robots metadata. A tutorial hydration timing difference was resolved by waiting for the same ready state; its content matched.

## Deployment

Production activation, public verification and release cleanup are complete. See the [public release summary](CONSULTING_HOMEPAGE_RELEASE_2026-12-11.md); operational details are retained privately. The existing DigitalOcean exact-source Linux candidate workflow applies. Provision the two existing campus recordings and pinned Court Damage game assets from the current verified runtime, and retain its independent complete rollback. No shared-host configuration or persistent store migration is part of this change.


The owner’s follow-up requires “Asymmetri” throughout the new homepage. The illustration caption reads “The Asymmetri principle”; the brand explanation uses “Asymmetri is about finding an advantage through a different approach.” Navigation and directory links also receive minimum 44px touch targets.
