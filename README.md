# Muhammad Akash | Frontend Developer Portfolio

A fast, accessible, dark portfolio for a frontend developer and IT student: a single-page homepage, a filterable projects page, three full case studies, a contact form and a styled 404 page. Built with plain HTML, compiled Tailwind CSS and a little vanilla JavaScript, with no framework.

**Live site:** https://muhammadakashcodes.github.io/portfolio/

## Pages

| Page                    | Path                      | What it is                                                                      |
| ----------------------- | ------------------------- | ------------------------------------------------------------------------------- |
| Home                    | `index.html`              | Hero, About, Education, Skills, Featured projects, Contact, Footer              |
| Projects                | `projects/index.html`     | All projects with keyboard-accessible type filters                              |
| Dayloom                 | `projects/dayloom/`       | Case study: SaaS landing page                                                   |
| The Golden Spoon        | `projects/golden-spoon/`  | Case study: restaurant site rebuilt from an outdated one, with before and after |
| Francis George Law Firm | `projects/law-firm-site/` | Case study: website built from a Figma design                                   |
| Not found               | `404.html`                | Styled error page                                                               |

## Highlights

- **Accessible by design:** built toward WCAG 2.2 AA. Skip link, landmarks, one H1 per page, visible focus rings, focus never hidden by the sticky header, 44px touch targets, labeled form fields with linked error messages, and descriptive link and image text.
- **Responsive at every width:** mobile-first layout on a 12-column grid, no sideways scrolling down to 320px, and a menu that works with keyboard and screen readers.
- **Premium motion, used with restraint:** button light sweep and lift, a cursor spotlight on cards, slow image zoom, a sliding nav indicator, a frosted header on scroll, staggered reveals, image wipes, a scroll progress line and smooth page cross-fades. Only opacity and transform animate. Mouse effects apply to mouse users only. Everything that moves is switched off for `prefers-reduced-motion`, and all content stays visible with JavaScript off.
- **Fast:** self-hosted variable fonts, compiled and minified CSS, WebP images with set dimensions, and about 120 KB for the home page including fonts.
- **Contact form without a server:** validation with accessible error messages, sending through Formspree, a spam trap, and a visible email fallback if sending fails.
- **Search and sharing ready:** canonical URLs, Open Graph and Twitter tags, a social preview image, JSON-LD, `sitemap.xml` and favicons.
- **Résumé download:** `assets/Muhammad-Akash-Resume.pdf`, linked from the hero and the contact section.

## Tech stack

| Area      | Choice                                                                                    |
| --------- | ----------------------------------------------------------------------------------------- |
| Markup    | Semantic HTML5                                                                            |
| Styling   | Tailwind CSS 3.4 (built with the CLI, not the CDN) plus custom CSS built on design tokens |
| Scripting | Vanilla JavaScript, no dependencies                                                       |
| Fonts     | Manrope (headings) and Inter (body), self-hosted, latin subset                            |
| Forms     | Formspree                                                                                 |
| Hosting   | GitHub Pages                                                                              |

## Project structure

```
index.html                 homepage
404.html                   not-found page (paths start with /portfolio/)
projects/index.html        projects page with filters
projects/<slug>/           case studies: dayloom, golden-spoon, law-firm-site
src/tokens.css             design tokens: the single source of truth
src/components.css         buttons, nav, cards, tags, form fields
src/sections.css           hero, contact, footer, projects page, case studies
src/motion.css             all animation and hover effects
src/input.css              fonts, base styles, imports
tailwind.config.js         maps Tailwind classes to the tokens
dist/styles.css            compiled CSS (committed, served directly by GitHub Pages)
js/nav.js                  mobile menu, scrolled header, current section, sliding indicator
js/main.js                 scroll reveals
js/motion.js               card spotlight and magnetic button (mouse users only)
js/projects.js             project filters
js/contact.js              form validation and sending
scripts/preflight.js       finds placeholders left before launch
scripts/screenshots.js     captures project screenshots from the live sites
assets/img/                project screenshots (WebP)
assets/fonts/              Manrope and Inter
sitemap.xml, robots.txt    search engine files
```

## Getting started

Requires Node.js 18 or newer.

```bash
git clone https://github.com/muhammadakashcodes/portfolio.git
cd portfolio
npm install
npm run build        # builds dist/styles.css once
npm run dev          # rebuilds on every change
```

Open `index.html` in a browser, or serve the folder (for example `python3 -m http.server 8000`).

| Command               | What it does                                                  |
| --------------------- | ------------------------------------------------------------- |
| `npm run build`       | Compiles and minifies the CSS                                 |
| `npm run dev`         | Rebuilds the CSS on every change                              |
| `npm run check`       | Builds, then lists any placeholder content still in the pages |
| `npm run preflight`   | The placeholder check only                                    |
| `npm run screenshots` | Captures project screenshots (see below)                      |

## Design system

All values live in `src/tokens.css`. Tailwind reads them through `tailwind.config.js`, so there is one source of truth.

| Token              | Value     | Use                                        |
| ------------------ | --------- | ------------------------------------------ |
| `--bg`             | `#0B0D10` | Page background                            |
| `--surface`        | `#111419` | Cards                                      |
| `--surface-raised` | `#161A20` | Hovered and raised surfaces                |
| `--text`           | `#F2F4F7` | Primary text (about 17:1 contrast)         |
| `--text-2`         | `#A8B0BD` | Secondary text (about 9:1)                 |
| `--text-3`         | `#8B93A1` | Muted text (about 6:1)                     |
| `--accent-text`    | `#818CF8` | Links and small accent text (about 6.5:1)  |
| `--accent`         | `#4F46E5` | Button fill, with white text (about 6.3:1) |
| `--border-control` | `#667085` | Form and control borders (3:1 or better)   |

Typography is Manrope for headings and Inter for body text, with a fluid type scale. Layout is a 12-column grid with a 1200px container, 10 to 16px radii and restrained shadows.

## Case-study screenshots

Images live in `assets/img/` and are referenced by these names:

| File                       | Size             | Used for                                        |
| -------------------------- | ---------------- | ----------------------------------------------- |
| `<project>-desktop.webp`   | 1440 x 900       | Project cards and case-study result             |
| `<project>-mobile.webp`    | phone screenshot | Case-study result                               |
| `golden-spoon-before.webp` | 1440 x 900       | Before and after on the Golden Spoon case study |

`<project>` is `dayloom`, `golden-spoon` or `law-firm-site`. To recapture them from the live sites:

```bash
npm install --no-save playwright sharp
npx playwright install chromium
npm run screenshots              # THEME=light npm run screenshots for Dayloom's light theme
```

## Adding or changing a project

1. Add the screenshots to `assets/img/` using the naming above.
2. Copy an existing case study folder in `projects/` and edit it.
3. Add the project card to both `index.html` and `projects/index.html`, with a `data-category` on the projects page.
4. Add the page to `sitemap.xml`.
5. Run `npm run build`, then `npm run check`.

## Quality checks

Results before launch (December 2026):

| Check                                  | Result                                                                  |
| -------------------------------------- | ----------------------------------------------------------------------- |
| Lighthouse, desktop                    | 100 for Performance, Accessibility, Best practices and SEO              |
| Lighthouse, mobile (simulated slow 4G) | Performance 97 to 98, the other three 100                               |
| axe (WCAG 2.2 AA and best practices)   | 0 violations on every page, including form error states                 |
| HTML validation                        | 0 errors on every page                                                  |
| Keyboard walkthrough                   | Every stop shows a focus ring and nothing hides under the sticky header |
| Reduced motion and JavaScript off      | All content stays visible                                               |

The 404 page scores lower on SEO on purpose, because it is marked `noindex`. See `QA-CHECKLIST.md` for the full list, including manual screen-reader and real-device checks.

## Deployment

The site is served from GitHub Pages. Commit `dist/styles.css` with every change (`npm run build` first), and see `DEPLOY.md` for the full launch, rollback and custom-domain steps.

If the site moves to a custom domain, update the canonical and Open Graph URLs in each page, `sitemap.xml` and `robots.txt`, and change `/portfolio/` to `/` in `404.html`.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. Newer effects (cross-page fades, the scroll progress line, `color-mix` glows) are progressive: browsers without them simply skip them.

## Credits

- Fonts: [Manrope](https://fonts.google.com/specimen/Manrope) and [Inter](https://rsms.me/inter/), under the SIL Open Font License 1.1, packaged by [Fontsource](https://fontsource.org/)
- [Tailwind CSS](https://tailwindcss.com/) (MIT)
- Forms by [Formspree](https://formspree.io/)
- The law firm case study is based on the Figma Community design "Elegant Dark Law Firm Website" by Naghmeh (CC BY 4.0)

## License

The source code is released under the [MIT License](LICENSE). The written content, case-study text, screenshots and résumé are copyright 2026 Muhammad Akash, all rights reserved.

## Contact

Muhammad Akash, frontend developer and BS Information Technology student.
[muhammadakashcodes@gmail.com](mailto:muhammadakashcodes@gmail.com) · [GitHub](https://github.com/muhammadakashcodes) · [LinkedIn](https://www.linkedin.com/in/muhammadakashcodes)
