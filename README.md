# MONOWAR. — The Creative Fieldbook
A static, responsive portfolio for Mohtashim Monowar, built with Astro 5 and TypeScript.

## Run locally
Install Node.js 22 LTS, then run from this directory:

```bash
npm ci
npm run dev
```

Open the local URL printed in the terminal. For a production preview:

```bash
npm run build
npm run preview
```

The `dist/` folder is the complete generated static website. This ZIP also includes a prebuilt copy so you can test it without rebuilding using a local web server, e.g. `python -m http.server 8000 --directory dist`. Do not double-click the HTML files directly: the site expects to be served from the root of a domain.

## Deploy to your existing GitHub Pages site
1. Save a backup or create a branch of the current repository before replacing anything.
2. Copy the **contents of this folder**, including hidden files and `.github/`, into the root of the cloned `monowarz.github.io` repo. Do not copy `node_modules`. Remove old root HTML/CSS/JS files only after verifying that your backup or branch exists. Keep the supplied `public/CNAME` file (monowar.eu.org).
3. Commit and push to a feature branch first if you want to review the diff. Merge into `main` when ready.
4. In GitHub repository Settings → Pages, choose **GitHub Actions** as the build and deployment source. The included workflow builds and deploys on pushes to main, or manually from Actions.
5. Confirm the custom domain is still `monowar.eu.org` and HTTPS is enforced. Don't change DNS unless GitHub specifically reports a domain configuration issue.
6. Confirm the homepage, project URLs, videos, mobile menu and contact links from the live domain.

Alternative: deploy the prebuilt `dist/` contents to a separate publishing branch via GitHub Pages' branch-based method. Do not mix branch-based and Actions-based deployment. The source-based Actions workflow is recommended for ongoing updates.

No live changes or GitHub access were performed by the assistant.

## Structure
- `src/data/projects.ts`: edit project titles, descriptions, roles, years, thumbnails, links, videos and featured selection. The first featured project is the homepage lead.
- `src/data/experience.ts`: edit experience and honors.
- `src/components/`: reusable project cards and privacy-enhanced click-to-load video player.
- `src/layouts/Base.astro`: site navigation, footer, and SEO metadata.
- `src/styles/global.css`: design tokens, typography, layouts, accessible responsive interaction, reduced motion.
- `src/pages/work/[slug].astro`: reusable static case studies.
- `src/pages/lab/signal-field.astro`: working interactive Canvas project with pointer/touch controls, sliders, pause/reset and PNG export.
- `public/images/`: local optimized WebP images from the original portfolio, plus original SVG concept illustrations.
- `public/fonts/`: locally hosted Space Grotesk, Inter and DM Mono, under included OFL notices.

## Update content
To add a project, follow the shape of an existing object in `src/data/projects.ts`. Give it a unique slug, a category, a cover image in public/images, meaningful alt text, a concise description, your actual role, context and at least one case-study section. Optionally add a YouTube ID (11 characters), external link, year or featured flag. Rebuild. The homepage, filtered Work page, project route and sitemap update automatically.

For actual video showreel, add a professionally edited short reel and video poster; don't label an unrelated clip as a showreel. YouTube embeds are loaded only after an explicit click, and each has a direct YouTube fallback.

## Editorial verification before public launch
- This version uses nine projects anchored in the old website and the supplied master résumé. Descriptions are drafts; verify credits, exact project years, public sharing rights and context.
- The KID Museum, Attollo Prep and Steinman Foundation experience is listed on About; add dedicated project pages when approved media/links are supplied. No unavailable films are invented.
- Project Lighthouse is not attributed to the KID Museum.
- The Sincero cover was present in the old website; its original Behance link had a mismatched title. It is deliberately not linked until you supply the correct link.
- Personal/independent Duolingo-inspired content is clearly labeled as non-commissioned.
- The existing public résumé URL is reused. The master résumé PDF was deliberately excluded.
- Signal Field is a functional **website prototype**, not represented as your prior independent artwork. Between Us and Frequency are labeled future concepts with original illustrative covers.
- Replace the low-resolution portrait with a high-quality original image when available; use a recent public résumé link.
- Update or remove old organization/work labels as appropriate after reviewing the content. For client and partner work, confirm permission to publish.

## Design direction
Warm paper, carbon, graphite and signal orange; image-first editorial layouts; modest hover and entrance motion; minimal navigation; native scrolling. The Lab can be more expressive than the professional work. The commercial work stays front and center.

## V2 — rounded editorial refinement
The homepage now includes category filtering and expandable listings, with the graphic design work collected into a single visual group. The Work archive still exposes all individual projects. See CONTENT-EDITING.md for locations of every common content edit and instructions for adding your own optimized live film preview. The hero action buttons are side by side, key media now uses rounded corners, and the navigation contact pill reveals a custom green landscape on hover/focus.

## V2.1 — Warm editorial polish
Restores V1's #f5f3ee paper color, bold headline, navigation labels and footer typography; preserves rounded thumbnails and the blurred translucent sticky header. The desktop hero is sized to retain its intended two-line composition across typical viewport widths. Mobile Menu uses a rotating plus with an animated dropdown. The landscape contact button expands within the natural navigation layout (no reserved blank slot). A seventh homepage showcase, Sincero, is labeled as an individual Design Spotlight; its case study remains inside the graphic design collection and Work archive. The larger grid gutters give each showcase more breathing room.
