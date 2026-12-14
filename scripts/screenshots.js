#!/usr/bin/env node
/* Captures the case-study screenshots from your live projects.
   One-time setup (not part of the site, so it is not in package.json):
     npm install --no-save playwright sharp
     npx playwright install chromium
   Then:
     npm run screenshots
   Writes WebP files to assets/img/: <slug>-desktop.webp (1440x900) and <slug>-mobile.webp (780x1248).
   Dayloom has a light and a dark theme: pick with  THEME=light npm run screenshots  (default: dark). */
const path = require("path");
const fs = require("fs");

let chromium, sharp;
try {
  ({ chromium } = require("playwright"));
  sharp = require("sharp");
} catch (e) {
  console.log(
    "\nMissing tools. Run these once, then try again:\n  npm install --no-save playwright sharp\n  npx playwright install chromium\n",
  );
  process.exit(1);
}

const SITES = [
  { slug: "dayloom", url: "https://muhammadakashcodes.github.io/dayloom/" },
  {
    slug: "golden-spoon",
    url: "https://muhammadakashcodes.github.io/goldenSpoon/",
  },
  {
    slug: "law-firm-site",
    url: "https://muhammadakashcodes.github.io/lawFirmSite/",
  },
];
const OUT = path.join(__dirname, "..", "assets", "img");
const THEME = process.env.THEME === "light" ? "light" : "dark";
fs.mkdirSync(OUT, { recursive: true });

async function shoot(browser, site, kind) {
  const mobile = kind === "mobile";
  const context = await browser.newContext({
    viewport: mobile
      ? { width: 390, height: 624 }
      : { width: 1440, height: 900 },
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile,
    hasTouch: mobile,
    reducedMotion: "reduce", // so reveal animations are finished
    colorScheme: THEME,
  });
  const page = await context.newPage();
  const url =
    process.env["SHOT_URL_" + site.slug.toUpperCase().replace(/-/g, "_")] ||
    site.url;
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(1000);
  const png = await page.screenshot({ type: "png" });
  const file = path.join(OUT, `${site.slug}-${kind}.webp`);
  await sharp(png).webp({ quality: 82 }).toFile(file);
  console.log("saved", path.relative(process.cwd(), file));
  await context.close();
}

(async () => {
  const browser = await chromium.launch();
  for (const site of SITES) {
    await shoot(browser, site, "desktop");
    await shoot(browser, site, "mobile");
  }
  await browser.close();
  console.log(
    "\nDone. Also add assets/img/golden-spoon-before.webp (a 1440x900 screenshot of the old site).",
  );
})();
