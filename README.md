# Muhammad Akash - Portfolio

Frontend portfolio built with Tailwind CSS (v3) plus a small set of design tokens.
Spec: see the Portfolio Requirements doc.

## Setup

```bash
npm install
npm run build   # one-time build -> dist/styles.css
npm run dev     # rebuild on every change
```

Open `index.html` in a browser (or use a local server such as VS Code Live Server).

## Structure

```
QA-CHECKLIST.md         automated test results and manual checks to do
DEPLOY.md               step-by-step launch on GitHub Pages
scripts/preflight.js    finds placeholders left to fix (npm run check)
404.html                not-found page (paths start with /portfolio/)
sitemap.xml, robots.txt search engine files
index.html              homepage (hero, about, education, skills, projects, contact, footer)
projects/index.html     projects page with filters
projects/<slug>/        one case study each: dayloom, golden-spoon, law-firm-site
src/tokens.css          design tokens: the single source of truth
src/input.css           fonts, base styles, layout primitives
src/components.css      buttons, nav, cards, tags, form fields, status chip
src/sections.css        hero, contact, footer styles
tailwind.config.js      maps Tailwind classes to the tokens
assets/fonts/           self-hosted Manrope and Inter (latin, variable)
assets/img/             project screenshots (made by npm run screenshots, plus golden-spoon-before.webp)
dist/styles.css         compiled CSS (commit this; GitHub Pages serves it)
js/nav.js               mobile menu, scrolled header, current-section marker
js/main.js              scroll reveal
js/projects.js          project filters (keyboard accessible, announces result count)
js/contact.js           contact form: validation, error messages, sending
```

## Rules

- Change a color, radius or size in `src/tokens.css` only. Never hard-code values in components.
- Run `npm run build` and commit `dist/styles.css` before every deploy. Do not use the Tailwind CDN.
- Use relative links (no leading `/`) so the site works under `/portfolio/` on GitHub Pages.

## Progress

- [x] 1. Foundation
- [x] 2. Components
- [x] 3. Homepage
- [x] 4. Projects page
- [x] 5. Case studies
- [x] 6. Contact
- [x] 7. Extras (resume, 404, SEO)
- [x] 8. Testing (automated; see QA-CHECKLIST.md for the manual checks)
- [x] 9. Launch guide (see DEPLOY.md)

## Before launch

Run `npm run check`: it rebuilds the CSS and lists every placeholder still left. Then follow `DEPLOY.md`.

## TODO before launch

1. **Screenshots (one-time setup, then one command):**
   ```bash
   npm install --no-save playwright sharp
   npx playwright install chromium
   npm run screenshots          # THEME=light npm run screenshots for Dayloom's light theme
   ```
   This writes `dayloom`, `golden-spoon` and `law-firm-site` desktop and mobile images to `assets/img/`.
   Then add your own `assets/img/golden-spoon-before.webp` (a 1440x900 screenshot of the old site).
2. Rewrite the three About paragraphs in your own words (search `TODO` in `index.html`)
3. In each case study (`projects/<slug>/index.html`), write the one `[bracketed]` sentence under "What I learned and what I'd improve", and check that every drafted statement is true of your project
4. Check the repo links (`github.com/muhammadakashcodes/dayloom`, `/goldenSpoon`, `/lawFirmSite`) exist and are public
- Replace `assets/Muhammad-Akash-Resume.pdf` (currently a placeholder PDF) with your own one-page résumé, same file name
- If the site address changes (for example a custom domain), update: the canonical and Open Graph URLs in every page, `sitemap.xml`, `robots.txt`, and the `/portfolio/` paths in `404.html`
- `robots.txt` is only read by search engines at the root of a domain. On a `/portfolio/` project site it is ignored, so submit `sitemap.xml` in Google Search Console instead.
- Optional: replace the generated icon (`assets/icon.svg` and the PNGs) and the social preview (`assets/og-image.png`) with your own design
