# ADR 013 — Real-world case study review

**Status:** Owner approved for public release on December 8, 2026 (ET); owner confirmed permission from F.Y.C. to use name, branding, imagery and the website and event-manager screenshots.

## Evidence

- Events Manager screenshots are of the actual working React/TypeScript application, private source snapshot `7c6944c`. Captures came from a newly seeded disposable training lab at loopback, with `training: true`, `persistentTraining: false`, `integrationsEnabled: false`, and no external connections. Every visible booking, count, and task is fictional. No real customer records or connected accounts were accessed.
- Updated F.Y.C. website case study compares the actual public SpotHopper site (homepage https://thefycnyc.com/ and group/events page https://thefycnyc.com/party; captured December 7, 2026 ET) with the proposed local build from revision `7662307` (homepage and /private-events/). Matched 1440×900 desktop and 390×844 mobile viewport captures; the public homepage seasonal pop-up was dismissed normally to compare unobstructed hero content. The local site was rendered with outbound requests blocked. The proposed redesign is not a verified live-client deployment; no performance or conversion claims. Captures are not generated mockups.
- The portfolio uses screenshots from the running builds, not newly generated visual mockups. The owner confirmed publication permission for the identified case-study assets. The release uses the final reviewed tree without prior draft history.
- At Joshua’s request, the current review has no founder photograph. The original text-only founder layout is restored.

## Checks

- `npm run lint`, `npx tsc --noEmit`, `npm test` (45 tests), `npm run build` passed. The existing contact page and processing code are unchanged.
- Reviewed privately on desktop and mobile before release.
- Client asset permission and release approval confirmed by the owner. The project descriptions identify the working training application and proposed website redesign without unverified outcomes. Leave the founder section text-only until the owner supplies and approves a professional photograph.

## Founder portrait decision

The founder section remains text-only until the owner supplies a professional headshot. No portrait asset or draft history is included in this release.

## Release verification and rollback

The release changes the homepage portfolio content and styling only. No contact page, handler, provider setting, domain, or database migration is included. Previous production revision: `cc8d6693154c298e9a9144aeac661aa52341238c`. If the site or contact route fails its smoke check, restore the previous production deployment and investigate.
