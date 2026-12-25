# Architecture

## Next.js and content

The Next.js 16 App Router serves a single portfolio page. [`src/app/page.js`](../src/app/page.js) composes the site chrome, hero, selected work, web builds, about, experience, and contact. Navigation uses in-page anchors. The page and its section components render on the server by default. Client components handle media controls, the active navigation link and scroll progress.

- [`src/content/projects.js`](../src/content/projects.js) holds project titles, summaries, contributions, engineering notes, links, and media descriptors. [Project sections](../src/app/_components/project-sections.js) render five projects with the stack, contribution, and design decisions visible. The first two selected entries receive featured cards. A separate web section presents three standalone sites.
- [`src/content/profile.js`](../src/content/profile.js) holds the profile, education, experience, contact links, and public résumé path. [Profile sections](../src/app/_components/profile-sections.js) render that content. [Site chrome](../src/app/_components/site-chrome.js) provides the SATURNMADE mark, text navigation and a two-pixel reading progress bar.
- [`src/app/layout.js`](../src/app/layout.js) sets document metadata and the canonical URL. App Router metadata files provide robots.txt, sitemap, icon, manifest, and social images. [`next.config.mjs`](../next.config.mjs) sets response headers, including noindex for the public résumé.

## Layout and media

[`src/app/globals.css`](../src/app/globals.css) imports Tailwind CSS and defines the site’s tokens, responsive grids, typography, focus styles, and motion rules. Fixed-aspect media containers reserve thumbnail space. The portrait uses Next.js Image, and project posters and recordings live in [`public/media`](../public/media).

- [MediaDialog](../src/app/_components/media-dialog.js) uses native `<dialog>` and video controls for the larger player. Each dialog stays hidden until opened. Website previews play on request and respect reduced motion and data preferences. Closing it or hiding the tab pauses playback.
- [ProjectPreview](../src/app/_components/project-preview.js) shares a 1600 × 900 poster, a muted inline clip and an enlarged player across the two featured projects and three web builds. A mouse hover starts playback. On touch screens, a tap plays immediately or a five-second timer starts when at least 60% of the frame is visible. Leaving the frame or hiding the tab pauses playback. Reduced motion and data saving disable automatic playback.

## Accessibility

The page uses a skip link, named navigation, semantic landmarks and headings, visible keyboard focus, meaningful image alternatives, and native `details` disclosures for engineering notes. Native dialogs support keyboard activation, Escape, and focus return. On phones the wordmark scrolls out of view, leaving navigation pinned. Inline preview widths scale with the small viewport height to keep the full poster visible. Only the expand control opens the dialog. Reduced motion disables automatic previews, smooth scrolling, card movement and illustration transitions.
