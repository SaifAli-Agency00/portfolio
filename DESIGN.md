# Design: "Speed lab" (light and dark)

Who it's for: owners of WordPress, Shopify and Kajabi sites who need a faster, findable site with working lead tracking. The page should feel fast, clear and trustworthy, with proof before claims.

## Color
Every color is a CSS variable in `app/globals.css`. Light is the default; dark follows the visitor's system setting or the header switch (saved in localStorage).

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | #f7f7f2 | #0b0d0c | page |
| `--surface` | #ffffff | #121614 | cards, panels |
| `--sunk` | #efeee7 | #1a1f1c | chips, code |
| `--rule` | #e1dfd5 | #252c28 | borders |
| `--text` | #121410 | #eef2ec | headings, body |
| `--muted` | #5b6056 | #98a198 | secondary text (6:1+) |
| `--primary` | #0b6b3a | #3ed37d | buttons, links, focus |
| `--on-primary` | #ffffff | #05120a | text on primary |
| `--accent` | #c8f169 | #c8f169 | lime highlight and buttons on dark bands; never text on light |
| `--ring-a/b/c` | teal / green / lime | brighter | hero disc, 3D ring, glows only |
| `--band` | #111510 | #111513 | footer and audit band |

Green is the action color because PageSpeed uses green for "good".

## Typography
One family: Schibsted Grotesk (variable), weights 400 to 750. Numbers, labels and kickers use the system monospace (no download). Headings are tight (-0.025em to -0.045em). Body 17px, line height 1.6.

## Spacing and shape
Content width 1200px, gutter clamp(20px, 4vw, 48px), sections clamp(72px, 10vw, 128px). Radius 8 / 14 / 22px, pills 999px. One shadow (`--shadow`).

## Components
Buttons: primary (green, arrow), quiet (outline). Cards: 1px border, surface fill, small tilt and spotlight under the pointer. Chips: pill tags. Kicker: mono uppercase label with a short rule.

## Motion and 3D
- Hero: photo on a gradient disc with a 3D particle "speed ring" that fills to 99%. Three.js (about 135 KB gzipped) loads in its own chunk only after the page has loaded and the browser is idle, and only on large screens with a mouse, a real GPU, 4+ CPU cores, no Save-Data and no Reduce motion. Everyone else sees the CSS ring.
- Scroll reveals use CSS scroll-driven animations (no JavaScript). Platforms strip scrolls slowly.
- Everything stops with "Reduce motion".

## Imagery
Real photo (cut out, WebP, 12 to 19 KB) in the hero. Case and blog art are the existing generated SVGs.
