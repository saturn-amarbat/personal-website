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
