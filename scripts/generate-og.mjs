// Social share pictures (1200 x 630 PNG) for the pages that had none: the free audit page,
// the blog index, every service page and every case study. Blog posts keep their own.
// Run with: node --experimental-strip-types scripts/generate-og.mjs
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { caseStudies } from "../content/site.ts";
import { servicePages } from "../content/servicePages.ts";

const OUT = join(process.cwd(), "public", "og");
mkdirSync(OUT, { recursive: true });

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Breaks a title into lines of about `max` characters. */
function wrap(text, max) {
  const lines = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if ((line + " " + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = (line + " " + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

function card({ kicker, title, pill }) {
  let size = 68;
  let lines = wrap(title, 26);
  if (lines.length > 3) {
    size = 54;
    lines = wrap(title, 34);
  }
  const lh = size * 1.12;
  const top = 250 - ((lines.length - 1) * lh) / 2;
  const tspans = lines
    .map((l, i) => `<text x="72" y="${(top + i * lh).toFixed(0)}" font-family="Inter Display, Inter, DejaVu Sans, sans-serif" font-size="${size}" font-weight="800" letter-spacing="-1.5" fill="#eef3ff">${esc(l)}</text>`)
    .join("");
  const pillW = pill ? Math.round(pill.length * 17.5 + 56) : 0;
  const pillSvg = pill
    ? `<g transform="translate(72 ${Math.round(top + lines.length * lh - 8)})"><rect width="${pillW}" height="56" rx="28" fill="#0057ff"/><text x="${pillW / 2}" y="37" text-anchor="middle" font-family="DejaVu Sans Mono, monospace" font-size="26" font-weight="700" fill="#ffffff">${esc(pill)}</text></g>`
    : "";
  let grid = "";
  for (let x = 0; x <= 1200; x += 60) grid += `<line x1="${x}" y1="0" x2="${x}" y2="630"/>`;
  for (let y = 0; y <= 630; y += 60) grid += `<line x1="0" y1="${y}" x2="1200" y2="${y}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#050a17"/><stop offset="1" stop-color="#0b1838"/></linearGradient>
<radialGradient id="glow" cx="0.82" cy="0.3" r="0.55"><stop offset="0" stop-color="#0057ff" stop-opacity=".55"/><stop offset=".55" stop-color="#00b2ff" stop-opacity=".12"/><stop offset="1" stop-color="#00b2ff" stop-opacity="0"/></radialGradient>
<radialGradient id="ring" cx=".5" cy=".5" r=".5"><stop offset=".78" stop-color="#5ce1ff" stop-opacity="0"/><stop offset=".86" stop-color="#5ce1ff" stop-opacity=".55"/><stop offset=".94" stop-color="#0057ff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="1200" height="630" fill="url(#bg)"/>
<g stroke="#5ce1ff" stroke-opacity=".05">${grid}</g>
<rect width="1200" height="630" fill="url(#glow)"/>
<ellipse cx="1010" cy="210" rx="250" ry="250" fill="url(#ring)"/>
<text x="72" y="104" font-family="DejaVu Sans Mono, monospace" font-size="24" font-weight="700" letter-spacing="3" fill="#5ce1ff">${esc(kicker.toUpperCase())}</text>
${tspans}
${pillSvg}
<line x1="72" y1="538" x2="1128" y2="538" stroke="#1f2b48" stroke-width="2"/>
<text x="72" y="584" font-family="Inter, DejaVu Sans, sans-serif" font-size="28" font-weight="700" fill="#eef3ff">Saif Ali</text>
<text x="196" y="584" font-family="Inter, DejaVu Sans, sans-serif" font-size="26" fill="#9aa6c4">WordPress developer &amp; technical SEO</text>
<text x="1128" y="584" text-anchor="end" font-family="Inter, DejaVu Sans, sans-serif" font-size="24" fill="#9aa6c4">saifali-webdev.vercel.app</text>
</svg>`;
}

const pages = [
  { file: "free-audit", kicker: "Free, no obligation", title: "Free website audit: speed, SEO and lead tracking", pill: "20-minute call" },
  { file: "blog", kicker: "Blog", title: "WordPress speed, technical SEO and GA4 tracking guides" },
  ...servicePages.map((s) => ({ file: `service-${s.slug}`, kicker: "Service", title: s.title })),
  ...caseStudies.map((c) => ({
    file: `work-${c.slug}`,
    kicker: c.kind === "plugin" ? "My own plugin" : `Case study · ${c.category}`,
    title: c.title.replace(/:.*$/, ""),
    pill: c.headline,
  })),
];

for (const p of pages) {
  await sharp(Buffer.from(card(p)))
    .png({ compressionLevel: 9, palette: true, quality: 90 })
    .toFile(join(OUT, `${p.file}.png`));
  console.log(`og/${p.file}.png`);
}
