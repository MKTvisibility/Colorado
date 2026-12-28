# Loving Colorado — technical project map

Public website: https://lovingcolorado.org/
Repository: `MKTvisibility/Colorado` · default branch: `main`.

Statewide guide to Colorado towns, independent businesses, makers, experiences and local stories.

## Key paths (not exhaustive)

- `denver/` and `estes-park/`: migrated standalone town guides with local pages and assets; legacy `.html` routes and former GitHub Pages paths redirect individually.
- `index.html`: homepage; `towns.html`, `regions.html`, town HTML files: geographic navigation.
- `businesses.html`, `directory.json`, `profile-*.html`: business directory and profiles; `directory-layout.css/js`, `business-profile.css/js`, `town-directory.css/js`, `town-profile-cards.css`: presentation.
- `events.html`: events; `home.css`, `guide.css/js`, `routes.js`, `discovery.js`, `mkt-search.js`: shared presentation/navigation/discovery.
- `assets/`, `images/`: media; `archive/`: retired content.
- `.github/workflows/`: external link policy and targeted footer maintenance.
- `CNAME`: custom domain; preserve unless explicitly changing hosting.
- `.github/workflows/external-link-policy.yml`: existing external-link enforcement; check relevant workflow triggers before changes.
- Root `AGENTS.md`: instructions; `DECISIONS.md`, `TODO.md`, `HANDOFF.md`, `CHANGELOG.md`: public-safe technical project memory.

## Working with the site

This is a static HTML/CSS/JavaScript website. Start from the actual current source; paths and workflows can evolve. Verify case-sensitive paths, internal and external links, metadata, responsive layout and affected behavior. Review relevant site workflows before deploying. Do not assume build or preview commands without checking the current repo. Update this map only when verified changes make it stale.

Last verified structure: 2026-12-19.
