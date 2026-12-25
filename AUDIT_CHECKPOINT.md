# Portfolio audit

- [x] M1 Curation, portrait and first row
- [x] M2 Engineering copy and project order
- [x] M3 Responsive layout and accessibility

Playwright runs against the production build at 1280×937, 390×844 and 375×667. The two phones use DPR 2.

## M1

Initial build exited 1 on a missing shared gameplay dialog, now restored. Two initial browser runs exited 1 due to stale cache and image density. Final desktop cards both measured 717.58px. Portrait decoded at 1080px on desktop and 2048px on phones.

- npm run build — exit 0
- node scripts/audit.mjs 1 — exit 0

Changed files

- AUDIT_CHECKPOINT.md
- DEVELOPMENT.md
- README.md
- docs/release-notes-2026-11.md
- package-lock.json
- package.json
- public/media/jipuk-preview.mp4
- public/media/jipuk.webp
- public/media/saturn.webp
- public/media/st-detailing-preview.mp4
- public/media/st-detailing.webp
- public/media/tethyn-preview.mp4
- public/media/tethyn.webp
- scripts/audit.mjs
- src/app/_components/profile-sections.js
- src/app/_components/project-sections.js
- src/app/_components/website-preview.js
- src/app/globals.css
- src/app/page.js
- src/content/profile.js
- src/content/projects.js

## M2

The first order check included the hidden player title (exit 1). Project headings now verify the first three cards explicitly. Verified hero copy, stacks, contributions and decisions at all widths.

- npm run build — exit 0
- node scripts/audit.mjs 2 — exit 0

Changed files

- AUDIT_CHECKPOINT.md
- scripts/audit.mjs
- src/app/_components/profile-sections.js
- src/app/_components/project-sections.js
- src/app/globals.css
- src/app/layout.js
- src/app/opengraph-image.js
- src/content/profile.js
- src/content/projects.js

## M3

Both desktop cards measured 788.95px. No console or network errors, mobile overflow, undersized controls, hidden or duplicate headings, or missing new-tab labels were detected. npm run lint and npm run check:privacy each exited 0.

- npm run build — exit 0
- node scripts/audit.mjs 3 — exit 0

Changed files

- AUDIT_CHECKPOINT.md
- docs/architecture.md
- scripts/audit.mjs
- src/app/_components/external-link.js
- src/app/_components/media-dialog.js
- src/app/globals.css

## M4 Project illustrations and web builds

- [x] Keep five engineering cards and add a separate Web & Interactive Builds section.
- [x] Restore the Tempo character strip and retain gameplay media from main. Restore both site posters and recordings from a6d1692. Use the local StageCraft marketplace capture and original diagrams for Castward, Checkers2088 and Trade Ops.
- [x] Verify the dark palette, media frames, desktop sheen, motion preferences and responsive layout.

The first expanded test exited 1 on the desktop About link and controls reduced by the perspective transform. Minimum sizes and vertical translation fixed both issues.

- git diff main --stat — exit 0
- git restore of the three Tempo assets and four web assets — exit 0
- npm run lint — exit 0
- npm run build — exit 0
- node scripts/audit.mjs — exit 0 at 1280×937, 390×844 and 375×667
- git diff --cached --check — exit 0

The featured cards both measured 891.84px. All visible images decoded, both website recordings played and all four web destinations returned HTTP 200. No console or network errors were recorded. The portrait source remained 2048×2048. Axe found no text contrast violations and the conservative text color check reached a minimum of 6.61 to 1. Mobile right edges stayed within the viewport. Visible navigation and project controls met the 44px minimum in both dimensions.

Changed files

- AUDIT_CHECKPOINT.md
- DEVELOPMENT.md
- README.md
- docs/architecture.md
- package-lock.json
- package.json
- public/media/jipuk-preview.mp4
- public/media/jipuk.webp
- public/media/st-detailing-preview.mp4
- public/media/st-detailing.webp
- public/media/stagecraft.png
- scripts/audit.mjs
- src/app/_components/gameplay-preview.js
- src/app/_components/project-illustration.js
- src/app/_components/project-sections.js
- src/app/_components/scroll-reveals.js
- src/app/globals.css
- src/app/page.js
- src/content/projects.js

## Card copy follow-up

- [x] Add the StageCraft live demo and show Castward leadership, approximate implementation share and three study rounds using the owner's description.
- The demo returned HTTP 200. npm run build and node scripts/audit.mjs each exited 0 across the same three viewports.

Changed files

- AUDIT_CHECKPOINT.md
- scripts/audit.mjs
- src/content/projects.js

## M5 Neutral palette, typography and project copy

- [x] Use locally served Geist, warm ivory type, neutral diagrams and one copper interaction token.
- [x] Frame the StageCraft and Digital Letter images and check idle and hover brightness.
- [x] Verify the existing StageCraft demo URL, accessible label and target size. Clarify the Castward team size, JavaScript share and study rounds using the owner's account.
- [x] Capture and review final-1280.png and final-390.png from the local production build.

The production checks covered 1280×937, 390×844 and 375×667. Minimum visible font size was 13px. The first two desktop cards measured 916.08px each. Axe reported zero color contrast violations and the conservative text contrast estimate was at least 5.07 to 1. No resting cyan text or vector strokes were detected.

- npm run lint && npm run build — exit 0
- node scripts/audit.mjs — exit 0
- Playwright screenshot capture — exit 0

Changed files

- AUDIT_CHECKPOINT.md
- package-lock.json
- package.json
- scripts/audit.mjs
- src/app/_components/project-illustration.js
- src/app/_components/project-sections.js
- src/app/_components/site-chrome.js
- src/app/globals.css
- src/app/icon.svg
- src/app/layout.js
- src/app/opengraph-image.js
- src/content/projects.js

## M6 Web portfolio and interactive previews

- [x] Restore TETHYN to Web & Interactive Builds only, superseding its prior exclusion.
- [x] Capture five 1600 × 900 WebP posters from project pages. Use the StageCraft and ST Detailing homepages and the Trials of Tempo title menu. Add a silent StageCraft homepage recording.
- [x] Verify hover, tap, delayed mobile playback, offscreen pause, enlarged playback and reduced motion. Verify every external project link opens a separate tab with an isolated opener. The browser test intercepts outbound traffic for the popup checks.

An initial timing assertion exited 1 because it started measuring after the preview entered view. The corrected test measures from a fresh entry. Final mobile start times were 5004ms and 5003ms. Both desktop feature cards measured 864.02px.

- npm run lint && npm run build — exit 0
- node scripts/audit.mjs — exit 0 at 1280×937, 390×844 and 375×667
- Playwright screenshot capture — exit 0

Changed files

- AUDIT_CHECKPOINT.md
- DEVELOPMENT.md
- README.md
- docs/architecture.md
- public/media/jipuk.webp
- public/media/st-detailing.webp
- public/media/stagecraft-home.webp
- public/media/stagecraft-preview.mp4
- public/media/stagecraft.png
- public/media/tempo-menu.webp
- public/media/tempo-run.webp
- public/media/tethyn-preview.mp4
- public/media/tethyn.webp
- scripts/audit.mjs
- src/app/_components/gameplay-preview.js
- src/app/_components/media-dialog.js
- src/app/_components/project-illustration.js
- src/app/_components/project-preview.js
- src/app/_components/project-sections.js
- src/app/globals.css
- src/content/projects.js

## M7 Minimal navigation and typography

- [x] Alternate black and white sections. Use a 2px scroll indicator, text navigation, 60% inactive links, muted chartreuse and a single filled résumé action.
- [x] Remove the footer shortcut, orbit, grid, decorative illustrations, sheen and scroll effects. Retain the working media previews.
- [x] Use IBM Plex Sans at 400, 500 and 600 and IBM Plex Mono at 400 and 500. Use 13px for section indices under the revised minimum. Next requires the variable Newsreader face to expose opsz, with CSS restricting it to the italic surname at 400.

All five navigation targets passed section, progress and color checks. Both featured projects measured 839.61px at desktop width. The minimum measured text contrast was 5.74 to 1. Preview and link tests passed on all three viewports.

- npm run lint && npm run build && node scripts/audit.mjs — exit 0 at 1280×937, 390×844 and 375×667
- Playwright screenshot capture — exit 0

Changed files

- AUDIT_CHECKPOINT.md
- docs/architecture.md
- package-lock.json
- package.json
- scripts/audit.mjs
- src/app/_components/profile-sections.js
- src/app/_components/project-illustration.js
- src/app/_components/project-sections.js
- src/app/_components/scroll-reveals.js
- src/app/_components/site-chrome.js
- src/app/globals.css
- src/app/layout.js
- src/app/page.js

## M8 Dark bento restoration

- [x] Restore the 738d39d grid, SATURNMADE brand and three SVG illustrations. Keep the Plex and Newsreader fonts, current posters, inline video controls and progress indicator.
- [x] Limit Web & Interactive Builds to Digital Letter Website and ST Detailing. Remove the third entry and its files. Check the complete page and links for the excluded brand.
- [x] Check CSS-only card lift, key travel and shadow compression with normal and reduced motion. Keep the ivory and slate resting palette and a single copper interaction token.
- [x] Verify the Castward contribution and StageCraft demo and GitHub links.

The desktop row measured 882.20px on both sides. All three viewport runs found 13px minimum text, no broken images, no undersized controls and zero Axe contrast violations. The conservative minimum text contrast was 5.85 to 1. Neither phone had right-edge overflow.

- npm run lint && npm run build — exit 0
- node scripts/audit.mjs — exit 0 at 1280×937, 390×844 and 375×667
- Playwright screenshot capture — exit 0 for bento3d-1280.png and bento3d-390.png

Changed files

- AUDIT_CHECKPOINT.md
- README.md
- docs/architecture.md
- public/media/tethyn-preview.mp4
- public/media/tethyn.webp
- scripts/audit.mjs
- src/app/_components/profile-sections.js
- src/app/_components/project-illustration.js
- src/app/_components/project-sections.js
- src/app/_components/site-chrome.js
- src/app/globals.css
- src/app/icon.svg
- src/app/manifest.js
- src/app/opengraph-image.js
- src/app/page.js
- src/content/projects.js

## M9 Copper hierarchy and restored TETHYN preview

- [x] Restore TETHYN in Web & Interactive Builds with its HD poster, silent video and external link. Keep the five engineering cards separate. Label the StageCraft demo link “Open website”.
- [x] Use copper for section and project headings, the role, navigation and interactive cues. Match published project typefaces with weights up to 600. Keep IBM Plex Sans on Checkers2088 and Trade Ops.
- [x] Tighten the experience list and give the contact links icons, a smaller email label, keyboard focus and press feedback.

Both featured cards measured 882.20px high at desktop width. Five previews passed playback and enlarged-player checks. Phone autoplay started after 5.003 and 5.006 seconds on the timed frame. The minimum measured contrast was 5.85 to 1, with zero Axe contrast violations and no console or network errors.

- npm run build — exit 0
- npm run lint — exit 0
- node scripts/audit.mjs — initial exit 1 for the previous “Live demo” label. Updated the assertion for “Open website” and retained the exact URL check. Final exit 0 at 1280×937, 390×844 and 375×667.
- npm run check:privacy — exit 0
- npm run check:production — exit 0
- Playwright screenshots and responsive width checks — exit 0 for copper-1280.png, copper-390.png, copper-web-768.png and copper-web-1339.png

Changed files

- AUDIT_CHECKPOINT.md
- README.md
- docs/architecture.md
- package-lock.json
- package.json
- public/media/tethyn-preview.mp4
- public/media/tethyn.webp
- scripts/audit.mjs
- src/app/_components/profile-sections.js
- src/app/globals.css
- src/app/layout.js
- src/content/profile.js
- src/content/projects.js

## M10 Card motion and compact phone previews

- [x] Set all five section headings and their indices to warm white. Keep copper project titles, navigation feedback and actions.
- [x] Add a 5px hover lift, a highlighted edge and small movements in the forecast, checker and chart illustrations. Preserve keyboard feedback and reduced motion.
- [x] Size all five phone previews against available screen height, keep the full poster in view and reserve enlargement for the expand control. Let the wordmark scroll away on narrow screens.
- [x] Visually review desktop, portrait and landscape captures. Adjust landscape dialog width and the 667px web card layout, then capture the final build again.

Inline previews measured 148px at 375×667 and 186px at 390×844, rounded to the nearest pixel. Timed playback began at 5.011 and 5.008 seconds respectively. Both featured cards measured 882.20px tall on desktop. The minimum measured text contrast was 5.85 to 1. All viewport audits passed with no console or network errors.

- npm run lint && npm run build && node scripts/audit.mjs — exit 0 at 1280×937, 390×844 and 375×667
- Playwright screenshot and geometry checks — exit 0 at 320×568, 375×667, 390×844, 667×375, 844×390 and 1280×937
- git diff --check — exit 0

Changed files

- AUDIT_CHECKPOINT.md
- docs/architecture.md
- scripts/audit.mjs
- src/app/_components/project-illustration.js
- src/app/_components/project-preview.js
- src/app/_components/site-chrome.js
- src/app/globals.css
