# Technical decisions — MKT Colorado

Public, durable technical decisions only. For each new entry record date, decision, reason and affected files. Do not include confidential plans or business strategy.

## 2026-12-19 — shared lightweight project memory
- Keep instructions in `AGENTS.md` and reference files in the root so authorized collaborators can share the same versioned technical context; no third-party memory service is required.
- Preserve the existing external-link rule and enforcement workflow. Approved explicit same-tab exceptions must stay intact; preserve existing rel values.
- Keep edits scoped, preserve approved layouts and shared behavior, and review relevant diffs before publishing. Use Git history for rollback and review rather than replacing files blindly.
- Loving Longmont is the dedicated Longmont guide. `longmont.html` already offers both a new-tab link and an intentional same-tab fallback. Preserve that exception; verify current behavior before claiming automatic opening works.
- Retain the existing directory and regional navigation rather than splitting into separate sites; keep archived content out of active discovery.

2026-12-19 — Load the browser exclusion check before GA4 and assets/contact-clicks.js on public pages. Use analytics-preferences.html per browser. Verify website_click, phone_click, email_click and directions_click in GA4 after rollout.

## 2026-12-24 — Community brand and staged domain cutover
- Visitor-facing identity is Loving Colorado Life. The existing MKT Colorado internal data placement key remains unchanged for compatibility.
- Keep CNAME, canonical URLs, sitemap and existing service URLs on the current domain until the authorized domain cutover. MKT Visibility remains a creative partner.

## 2026-12-24 — Restore statewide brand
- MKT Colorado is again the public statewide brand; the mktcolorado.com canonical domain remains unchanged. Loving Longmont is separate. Keep the MKT Visibility services page and free listing intake.

## 2026-12-25 — Loving Colorado identity
- Public statewide identity is Loving Colorado; the masthead uses the approved gold peaks and red heart wordmark, with the existing banner photos, navy background, gold divider and tagline intact.
- Retain the current CNAME, canonical URLs, sitemap, service links and stable data identifiers until a verified domain cutover. Archived and design-draft material remains unchanged.

## 2026-12-26 — Loving Longmont navigation
- Links intended to navigate to the Longmont town guide point directly to https://lovinglongmont.com/ and open in a new tab. The legacy statewide town page and individual profile handoffs remain intact.

## 2026-12-26 — Made-to-request town mugs
- Use flat original town artwork in the existing cup layout only for towns with no completed cup; keep existing product cards and purchase links. Request links open the shared Tally form in a new tab and pass the town and artwork reference. No payment at request time.

## 2026-12-26 — Portrait mug art
- Use portrait flat print artwork on white with navy script town names and gold accents for missing mugs. Retain original PNG files separately and use optimized WebP copies for public request cards.

## 2026-12-26 — Mobile service-area businesses
- For service-area directory listings, omit the street address when requested, retain city and coverage area, and offer phone, email and official website links. No hours or directions to private locations.


## 2026-12-26 — Town-edition layout and mug panels
- The user approved a Loving Longmont-inspired local homepage pattern across the internal town guides, with town-specific navigation to separate history, things-to-do, events, community and directory pages. Keep statewide navigation in the network bar and make Explore Colorado red. Keep the shared Shop Now destination.
- New or existing town mugs and made-to-request artwork use `section.cr-home-shop#town-cup` on the town homepage, not the old right-side cup sidebar. Use the correct existing product/request link and local artwork; omit the section when no design exists. Preserve accurate distinction between product and request-only artwork.
- Use verified existing town photos/history/listings; do not invent local events or business facts. Full search and listings live in the dedicated town directory; homepages show a short preview. Do not duplicate profiles, modify owner confirmation/story stars or change the stand-alone Loving Longmont/Denver/Estes Park sites as part of this template rollout.


## 2026-12-26 — Vivid request-only artwork revisions
- Use the Aspen and La Salle vivid palette for new and revised unmade cup designs; preserve existing landmark composition, completed product assets and current town homepage shop section. Retain old image URLs for earlier requests and point current image and Tally links to the new vivid asset.

## 2026-12-26 — Verify business operating status
- Check the official About page and current contact/store pages or announcements before adding listings. Exclude permanently closed stores or businesses that cannot be verified as currently operating in the listed capacity. Preserve no-hours and no-duplicate policies.


2026-12-26 — Town directory photo-card categories now span the directory and display up to three cards per desktop row, two on tablets, and one on narrow screens; existing filtering and text-only category layouts preserved.


## 2026-12-28 — Town editorial homepage pattern
- Use Loving Longmont’s homepage order for town editorial homepages, with opt-in `assets/town-home-editorial.css` and verified town-specific content. Do not populate absent categories, events, merchandise or confirmation badges with invented information. Durango is the first pilot.


2026-12-28 — Standardized the LovingColorado.org logo for all community mastheads through the shared navigator and the legacy logo asset; corrected the editorial town homepage full-width section to avoid horizontal scrolling. Durango desktop menu remains a single row and mobile menu collapsible. Verify post-deploy at desktop and phone widths.

2026-12-28 — Town editorial shop displays use the matching town's own artwork on the featured mug, not Longmont's. Reuse existing town artwork where available; if missing, create and retain the matching print PNG before publishing the display. Keep artwork and lifestyle mockup distinct, and use the existing custom-order form for an unpublished design.

2026-12-28 — Migrated Loving Denver and Loving Estes Park into `/denver/` and `/estes-park/`, preserving town-specific pages and their local assets. Old flat Colorado URLs and original GitHub Pages URLs receive page-specific permanent-intent static redirects (JavaScript + fallback); query strings and anchors are preserved. The previous statewide guide remains available within each folder. Keep Loving Longmont on its separate domain and avoid re-creating disconnected town repos or changing existing author profile URLs. Update canonical URLs, sitemap and town switching before activating redirects.



### 2026-12-28 — Shared town homepage design
Use Durango (and Loving Longmont) as the editorial design reference for every Loving Colorado town homepage. Use `assets/town-home-editorial.css` and `.te-home` sections in the established order; preserve each town’s own authored history, known listings, calendar and artwork. Keep directories, histories, events and profiles as functional dedicated pages. If a local asset or listing is missing, show an honest text/contribution state and do not use another town’s cup or invent business facts. Keep legacy page URLs and redirects intact.

## 2026-12-28 — town content enrichment
- Work alphabetically, preserving current town-home editorial structure and existing verified content. Use `town-content-progress.json` as cumulative progress ledger; separately record verified dated public events and source links, leave event dates blank rather than inventing them, and retain existing mug art before creating original town-specific designs. Clearly label illustrative mockups and never represent custom-request items as stocked products.

## 2026-12-28 — direct destination links
- Updated verified legacy navigation and search aliases to the final live destinations. Preserve historical redirects for shared links.

- 2026-12-28: Point legacy town/profile and search links at confirmed direct destinations; preserve legacy redirects for previously shared URLs.

- 2026-12-28 — Comprehensive Loving Colorado town completion checklist: `town-completion-checklist.json` tracks all 368 town homepages, subpages, directory profiles, navigation, artwork, source verification and live QA. Research-pass status remains distinct from full completion. Loving Longmont is the read-only design reference.

- 2026-12-28 — Use full available content width for town subpage introductions and article paragraphs. Float editorial history-story figures beside the prose at desktop sizes and stack them at narrow widths, retaining captions and intentional card/hero layouts.

- 2026-12-28 — Alma and Almont research pass: original community stories, credited Wikimedia town photos, current event sources, new Kiki’s Peak Produce and Almont Resort profiles, directory and search links. Existing mug previews retained. Kiki’s seasonal status is noted; official site was accessible through web search but automated direct requests returned HTTP 406. Full layout, imagery rights, print assets and live QA remain pending.

- 2026-12-28 — Every town history page uses the Longmont editorial order where source-backed material is available: introduction with town mug, timeline of verified milestones, story cards, historic places, museums/archives and research resources; full-width Google Maps directly before footer. Do not invent milestones or availability. Loving Longmont exception authorizes only the missing history map.

## 2026-12-29 — Full-width text and small print
- Full-width text: standalone story sections, introductions without a side panel, article paragraphs, source notes, gallery-wide credits, attributions and other standalone small print must span the full available main content column (the same left and right boundaries as the gallery). Do not impose an arbitrary paragraph/section max-width; keep the normal responsive page gutters. Text inside intentional cards, contact panels, individual-image captions and side-by-side media layouts fills its own column, not the entire page; retain responsive stacking and image wraps. Apply through `guide.css` and `business-profile.css`; remove conflicting local caps when updating a page.

## 2026-12-29 — Full-width existing business profiles
- Full-width text: all existing and new business/author/resource profiles must use the full available main content or intentionally allocated panel width for prose, introductions, gallery-wide credits, attribution, notes, sources and small print. Retain page gutters, individual image captions, photo/video positioning, responsive contact columns and custom book scenes. Remove local width caps or use the shared profile-specific override; verify desktop/mobile when changing the layout.

- 2026-12-29 — Full-width profile flow: the shared 5280 profile layout now places the business story after the top introduction and contact/photo rail, spanning the complete content grid. Preserve the upper-right rail, original story content, related galleries, links, custom book/video layouts and responsive stacking. JavaScript syntax checked; live representative QA after deployment.

## 2026-12-29 — Inline playback exceptions
- Skunk Draggin’ and Memories Old Time Portraits: play inside their existing custom header on desktop and mobile. Do not add the expanded-player overlay or a separate larger-video button; retain Memories’ end card and Replay behavior.

- Skunk Draggin’ starts automatically, muted, with inline playback; keep the existing loop and allow viewers to unmute using the player.

## 2026-12-29 — Compact business-profile flow
- Standard profiles: place the first descriptive story section immediately after the introduction, using the available left-hand space beside the right photo/contact rail. Later story sections, gallery-wide captions and media span the full content width. Eliminate empty paragraphs, unnecessary hard line breaks in ordinary prose and blank media placeholders; preserve meaningful address lines, accessibility, owner-approved images and custom/upgraded video or book designs. Do not publish opening hours.

## 2026-12-30 — Shared network search
- All general header searches submit to the Loving Colorado network-wide search; directory/category filters and town pickers remain local controls. The public Colorado sitemap and directory are read live, and `assets/network-search-index.json` adds public pages from Loving Longmont, MKT Visibility, MKT Colorado, Open Theory Cove, Boulder County Photography, The Traveling Cameras, and Colorado pages absent from the directory. Denver and Estes Park resolve to their current Loving Colorado folders. Search title and description, rank title matches first, and open off-site results in a new tab. Only active public sitemap entries are eligible; never include private upgrade previews, archives or noindex utilities.
- After adding or updating a public page or sibling site sitemap, refresh the supplemental index using `scripts/rebuild-network-search.py` (or equivalent verified source metadata) and check the shared search. No scheduled job was added. The initial index and current Colorado directory cover 4,456 listed public pages. JavaScript syntax and a representative media query passed locally; public deployment/mobile checks pending.

- 2026-12-30 — Elizabeth town pass uses existing Durango editorial layout, the existing mug/shop link, source-linked local profiles without unverified badges or opening hours, and date-expiring local events. No duplicate supplemental search entries for pages covered by directory.json.

## 2026-12-30 — CopyCo inline scene
- Preserve the custom small-business print scene and its single native inline player, with projective monitor alignment and two art-directed crops at 720px and below. Keep the same 35-second source, normal controls, no autoplay or looping, and the scoped drop shadow.

## 2026-12-31 — Approved Colorado flag heart footer identity
- Keep the white Georgia-style LovingColorado.org wordmark on navy with additional spacing before the red heart. The heart has a blue–white–blue Colorado flag band across its center, a right-opening red C around a complete gold disk, and red top and bottom. The inline vector in `assets/network-navigation.js` is the approved reference for future logo exploration; do not change header or favicon without approval.

2026-12-31 — Use `assets/colorado-flag-heart.svg` for the LovingColorado.org identity wherever the statewide masthead or shared footer shows the wordmark. Red heart top/bottom, horizontal blue/white/blue flag bands, correctly proportioned right-opening circular red C and complete gold disk; never add an arrow or cut the disk. Retain existing town wordmarks and favicon until separately approved.

## 2026-12-31 — Alamosa-style town mug display
- Updated Mead's `mead.html` slim cup feature to a square outdoor product mockup (`assets/town-mugs/mead-mug-square.webp`). Preserved request form, flat print artwork and shop link. The approved Alamosa reference uses square imagery in the left 30% of the compact editorial card, with heading, short copy and buttons on the right; stack on narrow screens. Show a single vivid mug close to camera, centered and filling roughly 80–85% of the square, with visible margin on every side and no cropped handle, rim or base. No excessive scenery or edge-touching mugs. Preserve live products and existing buy links; request-only designs retain prefilled Tally request links. Apply the standard on future town mug updates without changing other listings indiscriminately.

2026-12-31 — Use the shared `assets/colorado-flag-heart.svg` next to each town name in the community navigation header; visible emblem should be slightly shorter than uppercase lettering. Use cap-relative sizing with em fallback and preserve line spacing; do not alter directory video indicators or browser favicon.

2026-12-31 — Avoid repeated hearts: the statewide support-local banner now uses the LovingColorado.org wordmark alone, without an emblem. Keep the Colorado flag-heart beside town names and in the footer.

2026-12-31 — Use bold editorial typography for the shared support-local masthead: prominent white Georgia LovingColorado.org wordmark, signature teal sweep beneath, and smaller two-line slogan. No heart in this banner; existing town-name and footer hearts remain.

2026-12-31 — The statewide homepage event preview is derived from the dated statewide events list (`#upcoming-business-events`), limited to four rows; dates expire after the last scheduled day in America/Denver. Never maintain an independent fixed week of featured events. On fetch failure, use only still-valid fallback entries; do not invent replacement dates. Town date filters retain existing local limits and search.

## 2027-01-01 — Mandatory client photo banner
- Reinforce the existing black lower-right exact business name banner and direct internal profile link for all authorized client listing photographs. Label unrelated category artwork and town photos accurately; preserve imagery credits and layout. See `AGENTS.md`.

2027-01-01 — Use the approved `assets/colorado-flag-heart.svg` artwork for browser favicons across all public pages. Keep `/favicon.svg`, `/favicon.ico` (16/32/48/64 px), any migrated local favicon assets and shared navigation cache version in sync. Do not alter other site imagery or directory indicators.

2027-01-01 — Video-first upgrade layout: All upgraded video profiles and video-upgrade previews must place the bespoke, full-width video scene directly after the standard site navigation, before any generic community masthead, breadcrumbs, story or contact sections. Suppress the generic masthead using the custom scene class and `data-lc-custom-masthead="true"`; maintain the scene's custom artwork, readable text, existing video controls, and responsive mobile layout. Preserve noindex on previews and never publish a proposed upgrade as a live profile without approval. If no video has been supplied, retain the explicit placeholder in the proposed scene. Affected: bespoke profile and preview HTML and `.github/scripts/community-masthead-audit.py`.

2027-01-01 — Adopt approved television-style design for homepage business/community video spotlights only. Use illustrative scenes, inset real player with downward shadow, preserve card footprint and behavior. See AGENTS.md and assets/video-spotlight.css.
