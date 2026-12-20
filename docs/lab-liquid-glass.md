# Lab: this site's glass vs Liquid Glass UI

An experiment, not a production change. The route `/lab` puts the portfolio's own material
(`GlassSurface` / `.glass`: `backdrop-filter` + the SVG displacement lens) next to
[Liquid Glass UI](https://liquidglass.onemorethink.dev) (bilalgursen/liquid-glass, MIT, v3.4 beta).
Each pair stands on an **identical backdrop** in three scenes:

| Scene | Backdrop | What it tests |
| --- | --- | --- |
| A · Dark editorial room | radial lights, a `filter: blur()` disc, a `rotate()` slab, a crisp ring, a hairline grid | the `/` world, and two CSS features `AmbientLight` relies on |
| B · Neo-Memphis | hard geometry on cream, inside the `.memphis` token scope | the `/memphis` world |
| C · Real content, moving | a same-origin raster image + large type sliding behind the glass | does the glass bend the DOM itself, not only colour? |

`/lab` is `noindex, nofollow` and is not in `sitemap.ts`. A readout at the top shows what the
browser actually runs (SVG lens tier, WebGL2, how many kit surfaces have drawn).

## What was installed

```bash
npx skills add bilalgursen/liquid-glass --skill liquid-glass --agent claude-code --copy -y
npx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/card.json \
  https://liquidglass.onemorethink.dev/r/button.json \
  https://liquidglass.onemorethink.dev/r/tabs.json
```

- The skill went into `.claude/skills/liquid-glass/` (project scope), tracked by `skills-lock.json`.
- The components went into `src/components/liquid-glass/` (8 files, ~360 KB of source). They are
  copied verbatim, never edited: that is the kit's hard rule.
- **New dependencies:** `@ui-sdk/core` and `@ui-sdk/react`, both pinned at `0.1.0-beta.13`. Button
  and Tabs need them; GlassCard needs nothing.
- **`components.json`:** a minimal hand-written one, because shadcn refuses to add without it. It
  was written by hand so that `shadcn init` would not rewrite `globals.css` or add `lib/utils`.
- **Small repo changes the vendored code forced:**
  - `tsconfig.json`: `target` goes from ES2017 to ES2018, because `dom-snapshot.ts` uses the regex
    `s` flag. SWC does the actual compiling, so the shipped output does not change.
  - `eslint.config.mjs`: ignores `src/components/liquid-glass/**`. The kit writes refs during
    render and breaks `prefer-const`, and we can't fix that without editing the files.

## Findings

### How each one works

- **Current material:** the browser does the work. It applies `backdrop-filter: blur() saturate()`
  to the real pixels behind the surface. On Chromium desktop it also applies
  `url(#lg-lens)`, an `feDisplacementMap` that bends only the edge ring. It costs no JS beyond the
  glare spring.
- **The kit:** WebGL cannot read the pixels of the page. So each clear surface **repaints the DOM
  behind it into a Canvas2D picture**, using a small renderer in `dom-snapshot.ts`, and then
  refracts that picture in a shared WebGL2 context.
  - What the picture reproduces: backgrounds (colours, linear and radial gradients, images),
    rounded borders, text, inline SVG, `<img>`, `<video>`, `<canvas>`.
  - What it misses, per the file's own header: **`filter`, shadows, conic gradients, most masks,
    `rotate()` and `::before`/`::after`**.

### Visual quality (Chrome 159, macOS)

- **A · dark room**
  - **Kit:** the rim refraction is real and crisp. The amber ring visibly bends along the card's
    edge, which the current lens can only suggest.
  - **Kit's limits:** the `blur(28px)` disc shows up inside the glass as a **sharp-edged blob**.
    The rotated slab shows up **upright** inside the glass while it is tilted outside it, which
    breaks continuity at the rim.
  - **Why that matters:** `AmbientLight` is built from exactly these two things (blurred discs, a
    rotated slab). Dropped over the real `/` page, the kit would show artefacts unless the ambient
    lights were rebuilt with plain radial gradients.
  - **Current:** a softer, warmer frost that reads the room faithfully.
- **B · Memphis**
  - **Kit:** the card is near-opaque white (85% white tint on light pages). That makes it very
    legible, but the geometry behind it mostly disappears. Only the rim shows bent stripes.
  - **Current:** a frosted mix of the shapes' colours, which is closer to the "null material" idea
    in the README. Both buttons look good.
- **C · real content**
  - **Kit:** it **does** bend real DOM content. Through the card you can see the large headline
    and the raster image warped at the rim, and with `live` they move frame by frame.
  - **Kit's limit:** it picked its **dark** tint here because it decides the tone from the nearest
    ancestor's background colour, not from what is actually behind the glass. The cell is dark
    under the light image, so the card turned grey over a light picture.
  - **Current:** it frosts the image, but its text tokens are the dark-theme ones (white), so
    contrast over a light picture is poor. Neither one is perfect here.

### Browsers

| | Current material | Kit |
| --- | --- | --- |
| **Chromium desktop** | frost + SVG edge refraction (lens tier) | WebGL2 refraction + frost ✔ |
| **Safari / WebKit** | frost only (no SVG backdrop displacement) | WebGL2 refraction ✔: drawn in Playwright WebKit 27.2 (`Kit surfaces drawn` counted, refraction visible) |
| **Firefox** | frost only | not verified (Playwright's Firefox build was not installed; skipped rather than downloading it) |
| **No WebGL2** | — | falls back to its own CSS look (backdrop-blur + translucent fill) |

The kit's real selling point is that it **brings the refraction to Safari**, which the current
SVG lens cannot do.

**Caveat on the WebKit screenshots:** headless Playwright WebKit does not render `backdrop-filter`
at all, even on a trivial test page. So the current material looks unfrosted in those
screenshots, but that comes from the tool. Real Safari renders the frost.

**Theming gotcha:** the kit's CSS fallbacks use Tailwind's `dark:` variant, which follows
`prefers-color-scheme`. This site is always dark (`color-scheme: dark`), so a visitor whose OS is
in light mode gets the kit's **light** fallbacks before the first frame, and permanently without
WebGL2. For example, the selected GlassTabs pill was white in headless Chrome. Fixing that would
mean switching Tailwind's `dark` variant to a class/attribute strategy.

### Cost

| Route | JS on first load (gzip) |
| --- | --- |
| `/` | 241.5 KiB (unchanged: the kit is only imported by `/lab`) |
| `/memphis` | 240.6 KiB |
| `/lab` | 292.5 KiB |
| Kit + UI SDK + lab page (the one `/lab`-only chunk) | **64.8 KiB gzip** (177.6 KiB minified) |

How this was measured: the script chunks referenced by each prerendered HTML file in `.next/`,
compressed with gzip -9.

- **Runtime:** headless Chrome on an Apple Silicon Mac held 60 fps with **zero long tasks** over 5 s,
  in scene C with `live` surfaces animating and in the still scenes.
- **Not measured:** a mid-range Android phone. That is where a Canvas2D repaint of the DOM on every
  frame (`live`) is most likely to hurt.
- **Current material:** almost no JS. Its cost is GPU compositing for `backdrop-filter`, already
  budgeted at about 6 surfaces per viewport.

### API and ergonomics

- **Good:**
  - The components are well documented, accessible (real `<button>`, `aria-hidden` canvas), and
    respect reduced motion.
  - The props are small (`material`, `tint`, `blur`, `live`, `size`).
  - The skill is genuinely useful: it carries every component's props and the layout rules.
- **Friction for this repo:**
  - **The kit owns the look.** The spring, the refraction profile and the tint are shader
    constants we are told never to edit. The portfolio's identity (the glare that trails the
    pointer, the tokens re-declared per world in `.memphis`) can't be expressed through the kit's
    props.
  - **Beta dependency:** UI SDK is in beta, and its API "may still change".
  - **Vendored files** need lint/TS exceptions.
  - **Layout constraints:** fixed control heights (32/40/48/64 px) and "8 px between glass
    buttons" are rules the current layouts don't follow.

## Recommendation: **adopt partially, later, and not as the main material**

- **Keep the current material** for the cards, the nav and the metadata panels. It matches the
  ambient lights (blur, rotation) the site is built on, it follows the per-world tokens, it costs
  almost no JS, and it is the subject of the portfolio itself.
- **Where the kit is worth it:** **small controls over rich imagery on Safari**, where we
  currently show only frost. Two good candidates:
  - the variant switch;
  - the hover control over the project screenshots in the planned Work redesign, which shows
    real-site screenshots. Those are plain `<img>`, which the kit samples well.
- **Prerequisites before using it on real pages:**
  1. Rebuild the ambient lights behind kit surfaces without `filter`/`rotate`, or keep kit
     surfaces away from them.
  2. Switch Tailwind's `dark` variant to a selector strategy, so the fallbacks follow the site's
     theme rather than the OS.
  3. Measure on a real mid-range phone before shipping any `live` surface.
  4. Wait for UI SDK to leave beta, or use only GlassCard, which needs no UI SDK.
- **Not verified:** Firefox, real Safari on iOS (WebGL2 memory limits), and a low-end Android.
