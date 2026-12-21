// Captures the client-work screenshots from the live sites and writes them
// as WebP into public/work/<slug>/, plus a typed manifest of their sizes
// (src/content/work-shots.ts) so next/image always gets real dimensions.
//
//   node scripts/capture-work.mjs            # every shot
//   ONLY=jipes node scripts/capture-work.mjs # one project
//
// Needs `playwright` and `sharp`. They are not dependencies of the portfolio
// (one-off tooling); point CAPTURE_DEPS at any package.json whose
// node_modules has both, e.g.
//   CAPTURE_DEPS=~/dev/jipes-showroom/package.json node scripts/capture-work.mjs
// Uses the installed Google Chrome (channel "chrome") with the GPU enabled, so
// the WebGL page (/willys) renders the real 3D scene.

import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(
  process.env.CAPTURE_DEPS
    ? path.resolve(process.env.CAPTURE_DEPS.replace(/^~/, process.env.HOME))
    : import.meta.url
);
const { chromium } = require("playwright");
const sharp = require("sharp");

// 2x like the phone shots: the case study shows desktop captures up to
// 1150 CSS px wide, which a Retina screen draws with ~2300 device pixels.
// next/image still serves smaller widths to 1x screens and phones.
const DESKTOP = { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 };
const MOBILE = {
  viewport: { width: 393, height: 852 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
};

/**
 * One entry per screenshot. `full` = whole page (scrolled through first so
 * lazy images and scroll reveals have run). `section` = viewport capture
 * scrolled to that element. `webgl` waits for the 3D scene; `motion` keeps
 * animations on (reduced motion is the default, so reveals render final).
 */
const SHOTS = {
  jipes: [
    { name: "home-desktop", url: "https://jipes.com.br/", device: DESKTOP },
    { name: "home-mobile", url: "https://jipes.com.br/", device: MOBILE },
    { name: "home-full", url: "https://jipes.com.br/", device: DESKTOP, full: true },
    { name: "estoque-desktop", url: "https://jipes.com.br/estoque?f=trilha", device: DESKTOP },
    { name: "estoque-mobile", url: "https://jipes.com.br/estoque?f=trilha", device: MOBILE },
    { name: "car-desktop", url: "https://jipes.com.br/estoque/willys-1972", device: DESKTOP },
    { name: "car-mobile", url: "https://jipes.com.br/estoque/willys-1972", device: MOBILE },
    { name: "willys-desktop", url: "https://jipes.com.br/willys?nointro", device: DESKTOP, webgl: true },
    { name: "willys-mobile", url: "https://jipes.com.br/willys?nointro", device: MOBILE, webgl: true },
  ],
  // Motion on: under reduced motion the hero's contact card stays hidden.
  esiosecco: [
    { name: "home-desktop", url: "https://esioseccodespachante.com.br/", device: DESKTOP, motion: true },
    { name: "home-mobile", url: "https://esioseccodespachante.com.br/", device: MOBILE, motion: true },
    { name: "home-full", url: "https://esioseccodespachante.com.br/", device: DESKTOP, full: true, motion: true },
    { name: "services-desktop", url: "https://esioseccodespachante.com.br/", device: DESKTOP, motion: true, section: "#servicos" },
    { name: "request-desktop", url: "https://esioseccodespachante.com.br/", device: DESKTOP, motion: true, section: "#pedido" },
  ],
};

// The 3D page signals readiness on window.__jipes (see jipes-showroom's
// scripts/shot.mjs): loader gone, then the intro finished.
async function waitForWebGL(page) {
  await page.waitForFunction(
    () => {
      const l = document.getElementById("loader");
      return !l || l.classList.contains("done");
    },
    null,
    { timeout: 120000 }
  );
  await page
    .waitForFunction(() => window.__jipes?.xp?.state?.introDone, null, { timeout: 120000 })
    .catch(() => console.warn("  (3D intro flag not seen — capturing what is on screen)"));
  await page.waitForTimeout(3500);
}

// Scroll through the page so lazy images load and scroll-driven reveals run.
// Wheel events (not scrollTo) so smooth-scroll libraries follow along.
async function scrollThrough(page, mobile) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += 500) {
    if (mobile) await page.evaluate((y) => window.scrollTo(0, y), y);
    else await page.mouse.wheel(0, 500);
    await page.waitForTimeout(160);
  }
  await page.waitForTimeout(1200);
  await page.evaluate(() => window.scrollTo(0, 0));
  if (!mobile) await page.mouse.wheel(0, -height * 2);
  await page.waitForTimeout(1500);
}

// Floating bars (WhatsApp button, mobile call bar) cover content in a
// capture; the top header stays.
async function hideFloatingBars(page) {
  await page.evaluate(() => {
    for (const el of document.querySelectorAll("body *")) {
      const cs = getComputedStyle(el);
      if (cs.position !== "fixed" && cs.position !== "sticky") continue;
      const r = el.getBoundingClientRect();
      if (r.height > 0 && r.top > innerHeight * 0.45) el.style.visibility = "hidden";
    }
  });
}

const only = process.env.ONLY;
const manifest = {};
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--use-angle=metal", "--enable-gpu", "--ignore-gpu-blocklist"],
});

for (const [slug, shots] of Object.entries(SHOTS)) {
  if (only && only !== slug) continue;
  const dir = path.join(root, "public", "work", slug);
  fs.mkdirSync(dir, { recursive: true });
  manifest[slug] = {};

  for (const shot of shots) {
    const ctx = await browser.newContext({
      ...shot.device,
      // Reduced motion: both sites then render reveals in their final state.
      // The 3D page needs motion on, or it shows its static poster.
      reducedMotion: shot.webgl || shot.motion ? "no-preference" : "reduce",
    });
    const page = await ctx.newPage();
    const mobile = Boolean(shot.device.isMobile);
    await page.goto(shot.url, { waitUntil: shot.webgl ? "domcontentloaded" : "networkidle", timeout: 60000 });
    if (shot.webgl) await waitForWebGL(page);
    else await page.waitForTimeout(1500);
    if (shot.full) await scrollThrough(page, mobile);
    if (shot.section) {
      await page.evaluate((sel) => {
        const el = document.querySelector(sel);
        // below the site's fixed header
        window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 110);
      }, shot.section);
      await page.waitForTimeout(1800); // scroll reveals
    }
    await hideFloatingBars(page);

    const png = await page.screenshot({ fullPage: Boolean(shot.full), animations: "disabled" });
    const out = path.join(dir, `${shot.name}.webp`);
    const img = sharp(png);
    const meta = await img.metadata();
    await img.webp({ quality: shot.full ? 72 : 80, effort: 6 }).toFile(out);
    // Link-preview images are drawn by next/og, which reads JPEG, not WebP.
    if (shot.name === "home-desktop") {
      await sharp(png).resize(1200).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(dir, "og-shot.jpg"));
    }
    manifest[slug][shot.name] = {
      src: `/work/${slug}/${shot.name}.webp`,
      width: meta.width,
      height: meta.height,
    };
    const kb = (fs.statSync(out).size / 1024).toFixed(0);
    console.log(`${slug}/${shot.name}.webp  ${meta.width}×${meta.height}  ${kb} KB`);
    await ctx.close();
  }
}
await browser.close();

// Merge with the existing manifest, per shot: ONLY=<slug> runs keep the
// other projects, and shots this script doesn't take (the Jipes panel,
// captured from a local mock with test data) stay in place.
const manifestFile = path.join(root, "src", "content", "work-shots.ts");
let previous = {};
if (fs.existsSync(manifestFile)) {
  const m = fs.readFileSync(manifestFile, "utf8").match(/= (\{[\s\S]*\}) as const;/);
  if (m) previous = JSON.parse(m[1]);
}
const merged = { ...previous };
for (const [slug, shots] of Object.entries(manifest)) merged[slug] = { ...previous[slug], ...shots };
fs.writeFileSync(
  manifestFile,
  `// Generated by scripts/capture-work.mjs — do not edit by hand.\n` +
    `// Real pixel sizes of the screenshots in public/work/, for next/image.\n` +
    `// The Jipes panel shots (panel-*, divulgar*) come from a local mock with\n` +
    `// test data, not from this script; its merge keeps them.\n\n` +
    `export const workShots = ${JSON.stringify(merged, null, 2)} as const;\n`
);
console.log(`wrote ${path.relative(root, manifestFile)}`);
