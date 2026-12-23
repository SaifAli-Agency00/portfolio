# Design: "Speed lab" (light and dark)

Who it's for: owners of WordPress, Shopify and Kajabi sites who need a faster, findable site with working lead tracking. The page should feel fast, clear and trustworthy, with proof before claims.

## Color
Every color is a CSS variable in `app/globals.css`. Light is the default; dark follows the visitor's system setting or the header switch (saved in localStorage).

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | #faf8ff | #0b0816 | page |
| `--surface` | #ffffff | #151027 | cards, panels |
| `--sunk` | #f2eefb | #1c1533 | chips, code, quiet fills |
| `--rule` | #e6dff6 | #271f44 | borders and dividers |
| `--text` | #140f24 | #f4f0ff | headings |
| `--body` | #3a3352 | #d2cbe8 | long reading text |
| `--muted` | #5b5474 | #a59cc4 | secondary text (6.9:1 on light) |
| `--primary` | #7c3aed | #a78bfa | buttons, links, focus |
| `--primary-hover` | #6d28d9 | #c4b5fd | hover on primary |
| `--on-primary` | #ffffff | #140a2e | text on primary (5.7:1 light) |
| `--primary-text` | #6d28d9 | #b9a3ff | violet used as text |
| `--primary-soft` | #f1eafe | violet at 14% | tint behind violet text |
| `--accent` | #f472b6 | #f472b6 | pink buttons and highlights on dark bands; never text on light |
| `--on-accent` | #1d0a17 | #1d0a17 | text on pink |
| `--ring-a/b/c` | #8b5cf6 / #ec4899 / #f97316 | #a78bfa / #f472b6 / #fb923c | hero disc and 3D ring only |
| `--band` | #140f24 | #120e22 | footer and audit band |
| `--art-bg` | #0d0a1c | #0d0a1c | behind drawn pictures while they load |

Violet is the action color and pink is the highlight; Saif picked this pair on Dec 22, 2026. The hero and audit band glows use only violet and pink (ring-a and ring-b), so dark mode has no orange haze. The orange ring-c appears only as the tail of the 3D ring.

## Typography
Headings: Bricolage Grotesque (variable, optical size), tight tracking (-0.02em to -0.04em). Body: Instrument Sans (variable). Both self-hosted from @fontsource-variable. Kickers use the system monospace (no download). Body 17px, line height 1.6.

## Spacing and shape
Content width 1200px, gutter clamp(20px, 4vw, 48px), sections clamp(72px, 10vw, 128px). Radius 8 / 14 / 22px, pills 999px. One shadow (`--shadow`).

## Components
Buttons: primary (electric blue, arrow), quiet (outline). Cards: 1px border, 22px radius, surface fill, soft resting shadow, 3px lift on hover. Card grids use CSS subgrid so titles, details and links line up across each row. Chips: pill tags. Kicker: mono uppercase label with a short rule.

## Motion and 3D
- Hero: photo on a gradient disc with a 3D particle "speed ring" that fills to 99%. Three.js (about 135 KB gzipped) loads in its own chunk only after the page has loaded and the browser is idle, and only on large screens with a mouse, a real GPU, 4+ CPU cores, no Save-Data and no Reduce motion. Everyone else sees the CSS ring.
- Scroll reveals use CSS scroll-driven animations (no JavaScript). Platforms strip scrolls slowly.
- Everything stops with "Reduce motion".

## Imagery
Real photo (cut out, WebP, 12 to 19 KB) in the hero. Case, project and blog art are SVGs drawn by `scripts/generate-art.mjs` and `scripts/generate-blog-art.mjs` on a night violet base (#0d0a1c) with pink, violet and magenta highlights; share PNGs are rendered from them with sharp. Re-run those scripts after any palette change so the pictures match.
