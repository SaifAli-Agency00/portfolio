// Draws the blog's pictures as small SVG files in public/art/blog/,
// plus a 1200x630 PNG per post for social sharing (public/art/blog/<slug>-og.png).
// Every picture is made here from shapes, in the same palette as scripts/generate-art.mjs.
// Run with: node scripts/generate-blog-art.mjs
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "art", "blog");
mkdirSync(OUT, { recursive: true });

const C = {
  bg: "#050b1a",
  bg2: "#0a1428",
  panel: "#0f1c38",
  panel2: "#16284d",
  line: "rgba(196,181,253,.22)",
  text: "#eef4ff",
  muted: "#93a3c6",
  neon: "#22d3ee",
  cyan: "#3d82ff",
  violet: "#5ce1ff",
  amber: "#93c5fd",
  red: "#f43f5e",
  green: "#34d399",
  top: "#0d1833",
};
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,'DejaVu Sans Mono',monospace";
const SANS = "system-ui,-apple-system,'Segoe UI',Roboto,Inter,Arial,sans-serif";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// ---------- small drawing helpers ----------
const t = (x, y, s, { size = 20, fill = C.text, anchor = "start", weight = 400, font = SANS, ls = 0 } = {}) =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}"${ls ? ` letter-spacing="${ls}"` : ""}>${esc(s)}</text>`;
const box = (x, y, w, h, { fill = C.panel, stroke = C.line, r = 12, sw = 1.5, dash = "" } = {}) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
const arrow = (x1, y1, x2, y2, color = C.muted) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const L = 12, Wd = 7;
  const bx = x2 - L * Math.cos(a), by = y2 - L * Math.sin(a);
  const p = (dx, dy) => `${(bx + dx).toFixed(1)} ${(by + dy).toFixed(1)}`;
  const nx = -Math.sin(a) * Wd, ny = Math.cos(a) * Wd;
  return `<line x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke="${color}" stroke-width="2.5"/><path d="M${x2} ${y2} L${p(nx, ny)} L${p(-nx, -ny)} Z" fill="${color}"/>`;
};
const pill = (x, y, w, label, color) =>
  `${box(x, y, w, 34, { fill: color, stroke: "none", r: 17 })}${t(x + w / 2, y + 23, label, { size: 16, weight: 700, fill: C.bg, anchor: "middle", font: MONO })}`;
const check = (x, y, color = C.neon) =>
  `<circle cx="${x}" cy="${y}" r="13" fill="${color}"/><path d="M${x - 6} ${y} l4 5 l8 -10" fill="none" stroke="${C.bg}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const cross = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="13" fill="${C.red}"/><path d="M${x - 5} ${y - 5} l10 10 M${x + 5} ${y - 5} l-10 10" stroke="${C.text}" stroke-width="3" stroke-linecap="round"/>`;
const win = (x, y, w, h) =>
  `${box(x, y, w, h, { fill: C.panel })}<path d="M${x} ${y + 30} H${x + w}" stroke="${C.line}"/>
<circle cx="${x + 18}" cy="${y + 15}" r="5" fill="${C.red}"/><circle cx="${x + 34}" cy="${y + 15}" r="5" fill="${C.amber}"/><circle cx="${x + 50}" cy="${y + 15}" r="5" fill="${C.neon}"/>
${box(x + 70, y + 9, Math.min(220, w - 100), 12, { fill: C.bg2, stroke: "none", r: 6 })}`;
const pt = (cx, cy, r, a) => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
const arc = (cx, cy, r, a1, a2) => {
  const [x1, y1] = pt(cx, cy, r, a1);
  const [x2, y2] = pt(cx, cy, r, a2);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${Math.abs(a1 - a2) > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};
const gauge = (cx, cy, r, needleAngle, sw = 20) => {
  const [nx, ny] = pt(cx, cy, r - 26, needleAngle);
  return `<path d="${arc(cx, cy, r, 180, 0)}" fill="none" stroke="${C.panel2}" stroke-width="${sw + 6}" stroke-linecap="round"/>
<path d="${arc(cx, cy, r, 180, 122)}" fill="none" stroke="${C.red}" stroke-width="${sw}" stroke-linecap="round"/>
<path d="${arc(cx, cy, r, 118, 62)}" fill="none" stroke="${C.amber}" stroke-width="${sw}"/>
<path d="${arc(cx, cy, r, 58, 0)}" fill="none" stroke="${C.green}" stroke-width="${sw}" stroke-linecap="round"/>
<line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="${C.text}" stroke-width="6" stroke-linecap="round"/>
<circle cx="${cx}" cy="${cy}" r="${sw * 0.7}" fill="${C.panel2}" stroke="${C.neon}" stroke-width="3"/>`;
};

const defs = `<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.neon}"/><stop offset=".5" stop-color="${C.cyan}"/><stop offset="1" stop-color="${C.violet}"/></linearGradient></defs>`;

// Explainer figure: flat panel, big readable labels, no motion.
function figure({ title, w = 720, h = 440, body }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>${defs}
<rect width="${w}" height="${h}" rx="18" fill="${C.bg2}"/>
<rect x="1" y="1" width="${w - 2}" height="${h - 2}" rx="17" fill="none" stroke="${C.line}"/>
${body}
</svg>`;
}

// Cover: the site's projection-room scene (glow, stars, floor grid, corner marks) at 1200x630.
function cover({ title, label, accent, glowAt = [600, 280], body }) {
  const W = 1200, H = 630;
  const stars = [[90, 110], [240, 70], [1010, 90], [1110, 190], [70, 330], [1120, 380], [470, 50], [760, 60], [930, 30], [330, 160]]
    .map(([x, y], i) => `<rect x="${x}" y="${y}" width="4" height="4" fill="${i % 3 ? C.muted : accent}" opacity="${i % 2 ? 0.5 : 0.9}"/>`)
    .join("");
  const vx = 600, vy = 400;
  let floor = "";
  for (let x = -900; x <= 2100; x += 130) floor += `<line x1="${vx}" y1="${vy}" x2="${x}" y2="${H}"/>`;
  [470, 498, 536, 586].forEach((y) => (floor += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`));
  const corner = (x, y, sx, sy) => `<path d="M${x} ${y + 30 * sy} V${y} H${x + 30 * sx}" fill="none" stroke="${accent}" stroke-opacity=".75" stroke-width="2.5"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title>${defs.replace("</defs>", "")}
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.top}"/><stop offset="1" stop-color="${C.bg}"/></linearGradient>
<radialGradient id="glow" cx="${glowAt[0] / W}" cy="${glowAt[1] / H}" r=".55"><stop offset="0" stop-color="${accent}" stop-opacity=".3"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${accent}" stop-opacity="0"/><stop offset="1" stop-color="${accent}" stop-opacity=".35"/></linearGradient>
<clipPath id="fc"><rect x="0" y="${vy + 60}" width="${W}" height="${H}"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<g clip-path="url(#fc)" stroke="url(#fade)" stroke-width="1.2">${floor}</g>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
${stars}
${body}
${corner(24, 24, 1, 1)}${corner(W - 24, 24, -1, 1)}${corner(24, H - 24, 1, -1)}${corner(W - 24, H - 24, -1, -1)}
${t(56, 70, label, { size: 18, fill: C.muted, font: MONO, ls: 3 })}
<rect x="56" y="82" width="56" height="4" rx="2" fill="${accent}"/>
</svg>`;
}

const posts = {};

// ======================================================================
// 1. Why is my WordPress site slow?
// ======================================================================
{
  const slug = "why-is-my-wordpress-site-slow";
  const bars = [
    ["HTML", 0, 420, C.red],
    ["hero.jpg", 120, 560, C.amber],
    ["builder.js", 60, 380, C.amber],
    ["fonts", 200, 260, C.muted],
    ["chat widget", 320, 300, C.muted],
  ]
    .map(([n, off, len, col], i) => {
      const y = 228 + i * 46;
      return `${t(300, y + 20, n, { size: 18, fill: C.muted, font: MONO, anchor: "end" })}${box(320 + off * 0.75, y, len * 0.75, 26, { fill: col, stroke: "none", r: 6 })}`;
    })
    .join("");
  posts[slug] = {
    cover: cover({
      title: "A slow WordPress page: a browser waterfall with long loading bars and a speed gauge in the slow zone",
      label: "GUIDE · WORDPRESS SPEED",
      accent: C.neon,
      body: `${win(120, 140, 790, 330)}
${t(160, 205, "Network", { size: 18, fill: C.text, font: MONO, weight: 700 })}${t(880, 205, "waiting…", { size: 18, fill: C.amber, font: MONO, anchor: "end" })}
${bars}
<g transform="translate(1035 380)">${gauge(0, 0, 92, 150, 18)}</g>
${t(1035, 426, "SLOW", { size: 20, weight: 700, fill: C.red, font: MONO, anchor: "middle", ls: 3 })}`,
    }),
    figures: {
      cache: figure({
        title: "How page caching works: without a cache WordPress runs PHP and database queries for every visit; with a cache it sends a saved HTML copy",
        h: 470,
        body: `${t(40, 56, "Without page caching", { size: 24, weight: 700 })}
${box(40, 80, 140, 64)}${t(110, 119, "Visitor", { size: 20, anchor: "middle" })}
${arrow(186, 112, 232, 112)}
${box(240, 80, 160, 64, { stroke: C.amber })}${t(320, 119, "PHP runs", { size: 20, anchor: "middle" })}
${arrow(406, 112, 452, 112)}
${box(460, 80, 220, 64, { stroke: C.amber })}${t(570, 119, "Database queries", { size: 20, anchor: "middle" })}
${t(40, 186, "Repeated for every single visitor → slow first byte", { size: 19, fill: C.red })}
<line x1="40" y1="222" x2="680" y2="222" stroke="${C.line}"/>
${t(40, 270, "With page caching", { size: 24, weight: 700 })}
${box(40, 294, 140, 64)}${t(110, 333, "Visitor", { size: 20, anchor: "middle" })}
${arrow(186, 326, 232, 326, C.neon)}
${box(240, 294, 260, 64, { stroke: C.neon, fill: "rgba(244,114,182,.12)" })}${t(370, 333, "Saved HTML copy", { size: 20, anchor: "middle" })}
${check(540, 326)}${t(564, 333, "Fast", { size: 20, fill: C.neon, weight: 700 })}
${t(40, 400, "WordPress builds the page once; the cache serves it.", { size: 19, fill: C.muted })}
${t(40, 432, "Run one page cache, not two.", { size: 19, fill: C.muted })}`,
      }),
      images: figure({
        title: "An oversized image: a 4000 pixel wide phone photo shown in a 600 pixel box, with the fixes resize, convert to WebP or AVIF, and lazy-load below the fold",
        h: 460,
        body: `${t(40, 56, "Ship the size you show", { size: 24, weight: 700 })}
${box(40, 86, 360, 240, { fill: C.panel2, stroke: C.red, dash: "8 6" })}
${t(220, 200, "4000 px photo", { size: 22, anchor: "middle", fill: C.red, weight: 700 })}
${t(220, 230, "straight from a phone", { size: 18, anchor: "middle", fill: C.muted })}
${box(64, 232, 120, 54, { fill: "url(#g)", stroke: "none", r: 8 })}
${t(64, 310, "shown at 600 px", { size: 17, fill: C.neon, font: MONO })}
${check(450, 120)}${t(476, 127, "Resize to display size", { size: 20 })}
${check(450, 180)}${t(476, 187, "Convert to WebP or AVIF", { size: 20 })}
${check(450, 240)}${t(476, 247, "Lazy-load below the fold", { size: 20 })}
${cross(450, 300)}${t(476, 307, "Never lazy-load the hero", { size: 20 })}
${t(40, 410, "The browser downloads every byte, even the pixels it throws away.", { size: 19, fill: C.muted })}`,
      }),
      order: figure({
        title: "Where to start fixing a slow WordPress site: measure, fix hosting and caching, fix images and the main image, trim scripts and plugins, then measure again",
        h: 400,
        body: `${t(40, 56, "Fix in order of impact", { size: 24, weight: 700 })}
${[
  ["1", "Measure", "PageSpeed, mobile first", C.cyan],
  ["2", "Server + cache", "TTFB, page caching", C.neon],
  ["3", "Images + LCP", "size, format, priority", C.neon],
  ["4", "Scripts + plugins", "delay, remove, replace", C.amber],
  ["5", "Measure again", "same pages, same test", C.cyan],
]
  .map(([n, a, b, col], i) => {
    const y = 84 + i * 60;
    return `<circle cx="64" cy="${y + 22}" r="20" fill="${col}"/>${t(64, y + 29, n, { size: 20, weight: 700, fill: C.bg, anchor: "middle", font: MONO })}
${t(100, y + 22, a, { size: 21, weight: 700 })}${t(100, y + 46, b, { size: 17, fill: C.muted })}${i < 4 ? `<line x1="64" y1="${y + 44}" x2="64" y2="${y + 62}" stroke="${C.line}" stroke-width="2"/>` : ""}`;
  })
  .join("")}
<g transform="translate(560 230)">${gauge(0, 0, 100, 40, 18)}</g>
${t(560, 280, "FAST", { size: 20, weight: 700, fill: C.green, font: MONO, anchor: "middle", ls: 3 })}`,
      }),
    },
  };
}

// ======================================================================
// 2. Core Web Vitals explained
// ======================================================================
{
  const slug = "core-web-vitals-explained";
  const mini = (cx, label, sub, angle, col) =>
    `<g transform="translate(${cx} 360)">${gauge(0, 0, 120, angle, 20)}</g>${t(cx, 420, label, { size: 40, weight: 700, anchor: "middle", fill: col, font: MONO })}${t(cx, 456, sub, { size: 19, anchor: "middle", fill: C.muted })}`;
  const band = (y, name, good, mid, poor) => {
    const x = 210, w = 470;
    return `${t(40, y + 34, name, { size: 26, weight: 700, font: MONO })}
${box(x, y + 8, w * 0.45, 40, { fill: C.green, stroke: "none", r: 8 })}${box(x + w * 0.45, y + 8, w * 0.3, 40, { fill: C.amber, stroke: "none", r: 0 })}${box(x + w * 0.75, y + 8, w * 0.25, 40, { fill: C.red, stroke: "none", r: 8 })}
${t(x + w * 0.225, y + 35, good, { size: 18, weight: 700, fill: C.bg, anchor: "middle" })}${t(x + w * 0.6, y + 35, mid, { size: 18, weight: 700, fill: C.bg, anchor: "middle" })}${t(x + w * 0.875, y + 35, poor, { size: 18, weight: 700, fill: C.text, anchor: "middle" })}`;
  };
  posts[slug] = {
    cover: cover({
      title: "Three gauges for the Core Web Vitals: LCP for loading, INP for responsiveness and CLS for visual stability",
      label: "GUIDE · CORE WEB VITALS",
      accent: C.cyan,
      glowAt: [600, 320],
      body: `${mini(270, "LCP", "loading", 40, C.neon)}${mini(600, "INP", "responsiveness", 60, C.cyan)}${mini(930, "CLS", "visual stability", 30, C.violet)}`,
    }),
    figures: {
      thresholds: figure({
        title: "Core Web Vitals thresholds: LCP good at 2.5 seconds or less, poor over 4 seconds; INP good at 200 milliseconds or less, poor over 500 milliseconds; CLS good at 0.1 or less, poor over 0.25",
        h: 400,
        body: `${t(40, 56, "What counts as good", { size: 24, weight: 700 })}
${t(210 + 470 * 0.225, 92, "Good", { size: 17, fill: C.green, anchor: "middle", weight: 700 })}${t(210 + 470 * 0.6, 92, "Needs work", { size: 17, fill: C.amber, anchor: "middle", weight: 700 })}${t(210 + 470 * 0.875, 92, "Poor", { size: 17, fill: C.red, anchor: "middle", weight: 700 })}
${band(104, "LCP", "≤ 2.5 s", "≤ 4 s", "> 4 s")}
${band(178, "INP", "≤ 200 ms", "≤ 500 ms", "> 500 ms")}
${band(252, "CLS", "≤ 0.1", "≤ 0.25", "> 0.25")}
${t(40, 360, "Google judges each one at the 75th percentile of real visits.", { size: 19, fill: C.muted })}`,
      }),
      "lab-field": figure({
        title: "Lab data versus field data: Lighthouse lab data is one simulated load and shows fixes at once; field data is real Chrome users over 28 days and is what Google uses",
        h: 450,
        body: `${t(40, 56, "Lab data vs field data", { size: 24, weight: 700 })}
${box(40, 84, 310, 300, { stroke: C.cyan })}
${t(66, 124, "LAB · Lighthouse", { size: 18, weight: 700, fill: C.cyan, font: MONO })}
${win(66, 142, 258, 90)}${box(86, 186, 150, 10, { fill: C.cyan, stroke: "none", r: 5 })}${box(86, 206, 100, 10, { fill: C.muted, stroke: "none", r: 5 })}
${t(66, 270, "One simulated load", { size: 19 })}${t(66, 300, "Shows a fix right away", { size: 19 })}${t(66, 330, "Uses TBT in place of INP", { size: 19, fill: C.muted })}
${box(370, 84, 310, 300, { stroke: C.neon })}
${t(396, 124, "FIELD · CrUX", { size: 18, weight: 700, fill: C.neon, font: MONO })}
${Array.from({ length: 18 }, (_, i) => `<circle cx="${410 + (i % 6) * 44}" cy="${160 + Math.floor(i / 6) * 28}" r="9" fill="${i % 5 === 0 ? C.amber : C.neon}" opacity="${0.55 + (i % 3) * 0.15}"/>`).join("")}
${t(396, 270, "Real Chrome visitors", { size: 19 })}${t(396, 300, "Last 28 days", { size: 19 })}${t(396, 330, "What Google uses", { size: 19, fill: C.neon, weight: 700 })}
${t(40, 420, "Fix in the lab, then give field data a few weeks to catch up.", { size: 19, fill: C.muted })}`,
      }),
      cls: figure({
        title: "Layout shift explained: an image without width and height pushes the text down when it loads; reserving the space keeps the layout still",
        h: 440,
        body: `${t(40, 56, "Why layouts jump (CLS)", { size: 24, weight: 700 })}
${box(40, 84, 300, 280, { fill: C.panel })}${t(60, 116, "No size set", { size: 18, fill: C.red, weight: 700, font: MONO })}
${box(60, 132, 260, 110, { fill: C.panel2, stroke: C.red, dash: "6 5", r: 8 })}${t(190, 194, "image arrives late", { size: 17, anchor: "middle", fill: C.muted })}
${box(60, 262, 220, 14, { fill: C.text, stroke: "none", r: 7 })}${box(60, 288, 180, 12, { fill: C.muted, stroke: "none", r: 6 })}${box(60, 310, 200, 12, { fill: C.muted, stroke: "none", r: 6 })}
${arrow(300, 180, 300, 262, C.red)}${t(190, 352, "text jumps down", { size: 18, anchor: "middle", fill: C.red })}
${box(380, 84, 300, 280, { fill: C.panel })}${t(400, 116, "width + height set", { size: 18, fill: C.neon, weight: 700, font: MONO })}
${box(400, 132, 260, 110, { fill: "url(#g)", stroke: "none", r: 8 })}
${box(400, 262, 220, 14, { fill: C.text, stroke: "none", r: 7 })}${box(400, 288, 180, 12, { fill: C.muted, stroke: "none", r: 6 })}${box(400, 310, 200, 12, { fill: C.muted, stroke: "none", r: 6 })}
${check(650, 334)}${t(630, 340, "space reserved", { size: 18, anchor: "end", fill: C.neon })}
${t(40, 410, "The same goes for ads, embeds, banners and late-loading fonts.", { size: 19, fill: C.muted })}`,
      }),
    },
  };
}

// ======================================================================
// 3. Technical SEO checklist
// ======================================================================
{
  const slug = "technical-seo-checklist-small-business";
  const items = ["Indexable pages", "robots.txt", "XML sitemap", "One URL per page", "Titles + headings", "Internal links", "Structured data", "No broken links", "Mobile + speed", "Search Console"];
  posts[slug] = {
    cover: cover({
      title: "A technical SEO checklist on a clipboard next to a magnifying glass over a search result",
      label: "GUIDE · TECHNICAL SEO",
      accent: C.violet,
      body: `${box(250, 120, 380, 400, { fill: C.panel, r: 18 })}${box(370, 104, 140, 34, { fill: C.panel2, r: 10 })}
${items.slice(0, 6).map((s, i) => `${check(300, 180 + i * 54, i < 5 ? C.neon : C.cyan)}${t(328, 187 + i * 54, s, { size: 22 })}`).join("")}
${box(690, 170, 320, 150, { fill: C.panel })}${box(712, 196, 200, 14, { fill: C.cyan, stroke: "none", r: 7 })}${box(712, 224, 150, 10, { fill: C.neon, stroke: "none", r: 5 })}${box(712, 248, 260, 9, { fill: C.muted, stroke: "none", r: 4.5 })}${box(712, 268, 220, 9, { fill: C.muted, stroke: "none", r: 4.5 })}
<circle cx="900" cy="330" r="78" fill="rgba(167,139,250,.12)" stroke="${C.violet}" stroke-width="10"/><line x1="956" y1="386" x2="1030" y2="460" stroke="${C.violet}" stroke-width="18" stroke-linecap="round"/>`,
    }),
    figures: {
      pipeline: figure({
        title: "How a page gets into Google: crawl, index, rank. robots.txt can block crawling and a noindex tag blocks indexing",
        h: 400,
        body: `${t(40, 56, "Crawl → index → rank", { size: 24, weight: 700 })}
${[["Crawl", "Googlebot fetches", C.cyan], ["Index", "Google stores it", C.neon], ["Rank", "shown in results", C.violet]]
  .map(([a, b, col], i) => {
    const x = 40 + i * 230;
    return `${box(x, 90, 190, 100, { stroke: col })}${t(x + 95, 132, a, { size: 26, weight: 700, anchor: "middle", fill: col })}${t(x + 95, 164, b, { size: 17, anchor: "middle", fill: C.muted })}${i < 2 ? arrow(x + 196, 140, x + 226, 140) : ""}`;
  })
  .join("")}
${cross(70, 246)}${t(96, 253, "robots.txt Disallow stops crawling", { size: 19 })}
${cross(70, 296)}${t(96, 303, "a noindex tag keeps it out of the index", { size: 19 })}
${check(70, 346)}${t(96, 353, "Search Console's Pages report shows why", { size: 19 })}`,
      }),
      canonical: figure({
        title: "One version of every page: http, www and non-www versions redirect with a 301 to a single https URL, which the canonical tag points to",
        h: 420,
        body: `${t(40, 56, "One address per page", { size: 24, weight: 700 })}
${["http://example.com/page", "http://www.example.com/page", "https://www.example.com/page", "…/page?utm_source=x"]
  .map((u, i) => `${box(40, 86 + i * 62, 340, 46, { fill: C.panel })}${t(56, 116 + i * 62, u, { size: 16, font: MONO, fill: C.muted })}${arrow(386, 109 + i * 62, 446, 200 + (i - 1.5) * 10, i < 3 ? C.amber : C.cyan)}`)
  .join("")}
${box(452, 160, 228, 92, { stroke: C.neon, fill: "rgba(244,114,182,.12)" })}${t(566, 198, "https://example.com", { size: 16, font: MONO, anchor: "middle" })}${t(566, 226, "/page", { size: 16, font: MONO, anchor: "middle" })}
${t(452, 290, "301 redirect", { size: 18, fill: C.amber, weight: 700 })}${t(452, 316, "for other hosts", { size: 17, fill: C.muted })}
${t(452, 348, "canonical tag", { size: 18, fill: C.cyan, weight: 700 })}${t(452, 374, "for URL parameters", { size: 17, fill: C.muted })}`,
      }),
      checklist: figure({
        title: "The 10-point technical SEO checklist: indexable pages, robots.txt, XML sitemap, one URL per page, titles and headings, internal links, structured data, no broken links, mobile and speed, Search Console",
        h: 420,
        body: `${t(40, 56, "The 10-point checklist", { size: 24, weight: 700 })}
${items
  .map((s, i) => {
    const col = i < 5 ? 0 : 1;
    const row = i % 5;
    const x = 40 + col * 340, y = 96 + row * 60;
    return `<circle cx="${x + 20}" cy="${y + 18}" r="20" fill="${C.panel2}" stroke="${C.neon}" stroke-width="2"/>${t(x + 20, y + 25, String(i + 1), { size: 18, weight: 700, anchor: "middle", fill: C.neon, font: MONO })}${t(x + 52, y + 25, s, { size: 21 })}`;
  })
  .join("")}`,
      }),
    },
  };
}

// ======================================================================
// 4. Track leads with GA4 and Google Tag Manager
// ======================================================================
{
  const slug = "track-leads-with-ga4-and-google-tag-manager";
  posts[slug] = {
    cover: cover({
      title: "Lead tracking: form, phone, email and booking actions flowing through Google Tag Manager into GA4 key events on a chart",
      label: "GUIDE · GA4 + GTM",
      accent: C.amber,
      body: `${[["Form sent", C.neon], ["Phone tap", C.cyan], ["Email click", C.violet], ["Booking", C.amber]]
  .map(([s, col], i) => `${box(120, 140 + i * 82, 230, 60, { fill: C.panel, stroke: col })}${t(235, 178 + i * 82, s, { size: 22, anchor: "middle" })}${arrow(356, 170 + i * 82, 476, 310, col)}`)
  .join("")}
${box(484, 262, 170, 96, { fill: C.panel2, stroke: C.text })}${t(569, 304, "GTM", { size: 30, weight: 700, anchor: "middle", font: MONO })}${t(569, 334, "triggers", { size: 17, anchor: "middle", fill: C.muted })}
${arrow(660, 310, 726, 310, C.neon)}
${box(734, 160, 340, 300, { fill: C.panel })}${t(760, 200, "GA4 · key events", { size: 20, weight: 700, fill: C.neon, font: MONO })}
${[70, 110, 90, 150, 130, 190, 210].map((v, i) => `${box(770 + i * 42, 430 - v, 28, v, { fill: i > 4 ? C.neon : C.panel2, stroke: "none", r: 5 })}`).join("")}`,
    }),
    figures: {
      flow: figure({
        title: "How lead tracking flows: a visitor action fires a Google Tag Manager trigger, which sends a GA4 event such as generate_lead, which you mark as a key event",
        h: 400,
        body: `${t(40, 56, "From click to key event", { size: 24, weight: 700 })}
${[["Visitor acts", "form, tap, booking", C.cyan], ["GTM trigger", "fires once", C.text], ["GA4 event", "generate_lead", C.amber], ["Key event", "counted as a lead", C.neon]]
  .map(([a, b, col], i) => {
    const y = 84 + i * 74;
    return `${box(40, y, 400, 58, { stroke: col })}${t(64, y + 37, a, { size: 21, weight: 700, fill: col })}${t(420, y + 37, b, { size: 17, anchor: "end", fill: C.muted, font: i === 2 ? MONO : SANS })}${i < 3 ? arrow(240, y + 60, 240, y + 72) : ""}`;
  })
  .join("")}
${t(480, 120, "Also sent", { size: 18, fill: C.muted })}
${t(480, 152, "phone_click", { size: 18, font: MONO, fill: C.cyan })}${t(480, 182, "email_click", { size: 18, font: MONO, fill: C.violet })}
${t(480, 230, "Parameter", { size: 18, fill: C.muted })}${t(480, 262, "form_name", { size: 18, font: MONO, fill: C.amber })}`,
      }),
      triggers: figure({
        title: "Which Google Tag Manager trigger to use: thank-you message or data layer event for forms, a link click starting with tel: for phone, mailto: for email, and the calendly.event_scheduled message for embedded bookings",
        h: 460,
        body: `${t(40, 56, "One trigger per lead action", { size: 24, weight: 700 })}
${[["Form", "thank-you shown / data layer event", C.neon], ["Phone", "link click, URL starts tel:", C.cyan], ["Email", "link click, URL starts mailto:", C.violet], ["Booking", "calendly.event_scheduled", C.amber]]
  .map(([a, b, col], i) => {
    const y = 86 + i * 78;
    return `${box(40, y, 640, 62, { fill: C.panel })}${box(40, y, 8, 62, { fill: col, stroke: "none", r: 4 })}${t(68, y + 39, a, { size: 21, weight: 700 })}${t(660, y + 39, b, { size: 17, anchor: "end", fill: C.muted, font: MONO })}`;
  })
  .join("")}
${t(40, 428, "Fire on success, not on the button press.", { size: 19, fill: C.muted })}`,
      }),
      test: figure({
        title: "Test before you trust the numbers: GTM Preview mode, then GA4 DebugView, then mark the lead events as key events in GA4 Admin",
        h: 360,
        body: `${t(40, 56, "Test, then mark key events", { size: 24, weight: 700 })}
${[["GTM Preview", "each trigger fires once", C.cyan], ["DebugView", "events arrive in GA4", C.amber], ["Key events", "mark them in Admin", C.neon]]
  .map(([a, b, col], i) => {
    const x = 40 + i * 226;
    return `${box(x, 96, 196, 150, { stroke: col })}<circle cx="${x + 98}" cy="${140}" r="22" fill="${col}"/>${t(x + 98, 148, String(i + 1), { size: 22, weight: 700, anchor: "middle", fill: C.bg, font: MONO })}${t(x + 98, 196, a, { size: 21, weight: 700, anchor: "middle" })}${t(x + 98, 224, b, { size: 16, anchor: "middle", fill: C.muted })}${i < 2 ? arrow(x + 200, 171, x + 222, 171) : ""}`;
  })
  .join("")}
${t(40, 306, "Then watch Traffic acquisition and Landing page reports", { size: 19, fill: C.muted })}
${t(40, 334, "with key events added.", { size: 19, fill: C.muted })}`,
      }),
    },
  };
}

// ======================================================================
// 5. Speed up an Elementor website
// ======================================================================
{
  const slug = "speed-up-elementor-website";
  // Nested wrappers: each level a box inside the last.
  const nest = (x, y, w, h, levels, cols) =>
    Array.from({ length: levels }, (_, i) => box(x + i * 16, y + i * 16, w - i * 32, h - i * 32, { fill: i % 2 ? C.panel : C.panel2, stroke: cols[i % cols.length], r: 10 })).join("");
  posts[slug] = {
    cover: cover({
      title: "Speeding up an Elementor website: deeply nested page builder blocks slimmed down next to a speed gauge moving into the fast zone",
      label: "GUIDE · ELEMENTOR SPEED",
      accent: C.cyan,
      glowAt: [600, 300],
      body: `${nest(110, 140, 330, 330, 6, [C.red, C.amber, C.muted])}
${box(206, 236, 138, 138, { fill: C.amber, stroke: "none", r: 8 })}${t(275, 312, "widget", { size: 20, weight: 700, fill: C.bg, anchor: "middle", font: MONO })}
${arrow(470, 305, 560, 305, C.cyan)}
${box(590, 170, 300, 270, { fill: C.panel, stroke: C.cyan, r: 14 })}
${box(614, 196, 252, 60, { fill: C.amber, stroke: "none", r: 8 })}${box(614, 270, 120, 70, { fill: "url(#g)", stroke: "none", r: 8 })}${box(746, 270, 120, 70, { fill: C.panel2, stroke: "none", r: 8 })}${box(614, 354, 252, 60, { fill: C.panel2, stroke: "none", r: 8 })}
<g transform="translate(1030 380)">${gauge(0, 0, 92, 35, 18)}</g>
${t(1030, 426, "FAST", { size: 20, weight: 700, fill: C.green, font: MONO, anchor: "middle", ls: 3 })}`,
    }),
    figures: {
      dom: figure({
        title: "Elementor sections and columns versus Flexbox Containers: the old structure nests each widget several levels deep, a container holds widgets directly",
        h: 440,
        body: `${t(40, 56, "Sections + columns vs containers", { size: 24, weight: 700 })}
${t(40, 98, "Old structure", { size: 18, weight: 700, fill: C.amber, font: MONO })}
${box(40, 112, 310, 250, { fill: C.panel2, stroke: C.muted })}${t(56, 136, "section", { size: 15, font: MONO, fill: C.muted })}
${box(56, 146, 278, 200, { fill: C.panel, stroke: C.muted })}${t(72, 170, "wrapper", { size: 15, font: MONO, fill: C.muted })}
${box(72, 180, 246, 150, { fill: C.panel2, stroke: C.muted })}${t(88, 204, "column", { size: 15, font: MONO, fill: C.muted })}
${box(88, 214, 214, 100, { fill: C.panel, stroke: C.muted })}${t(104, 238, "widget wrap", { size: 15, font: MONO, fill: C.muted })}
${box(104, 250, 182, 48, { fill: C.amber, stroke: "none", r: 8 })}${t(195, 280, "widget", { size: 17, weight: 700, fill: C.bg, anchor: "middle", font: MONO })}
${t(380, 98, "Container", { size: 18, weight: 700, fill: C.neon, font: MONO })}
${box(380, 112, 300, 250, { fill: C.panel2, stroke: C.neon })}${t(396, 136, "container", { size: 15, font: MONO, fill: C.muted })}
${[0, 1, 2].map((i) => `${box(396, 152 + i * 66, 268, 52, { fill: i === 1 ? "url(#g)" : C.amber, stroke: "none", r: 8 })}${t(530, 184 + i * 66, "widget", { size: 17, weight: 700, fill: C.bg, anchor: "middle", font: MONO })}`).join("")}
${t(40, 404, "Fewer nested elements: less HTML to send, style and lay out.", { size: 19, fill: C.muted })}`,
      }),
      hero: figure({
        title: "Elementor hero section and LCP: a CSS background image with an entrance animation is found and shown late, an image widget without animation shows straight away",
        h: 440,
        body: `${t(40, 56, "Make the hero easy to load", { size: 24, weight: 700 })}
${box(40, 84, 300, 280, { fill: C.panel })}${t(60, 116, "Slow hero", { size: 18, fill: C.red, weight: 700, font: MONO })}
${box(60, 132, 260, 120, { fill: C.panel2, stroke: C.red, dash: "6 5", r: 8 })}${t(190, 186, "CSS background", { size: 17, anchor: "middle", fill: C.muted })}${t(190, 212, "image, found late", { size: 17, anchor: "middle", fill: C.muted })}
${box(60, 266, 200, 16, { fill: C.text, stroke: "none", r: 8, }).replace("<rect", '<rect opacity=".25"')}
${cross(78, 322)}${t(100, 328, "fades in after JS", { size: 18 })}
${box(380, 84, 300, 280, { fill: C.panel })}${t(400, 116, "Fast hero", { size: 18, fill: C.neon, weight: 700, font: MONO })}
${box(400, 132, 260, 120, { fill: "url(#g)", stroke: "none", r: 8 })}${t(530, 198, "Image widget", { size: 18, anchor: "middle", fill: C.bg, weight: 700 })}
${box(400, 266, 200, 16, { fill: C.text, stroke: "none", r: 8 })}
${check(418, 322)}${t(440, 328, "no animation above fold", { size: 18 })}
${t(40, 404, "Right size, WebP or AVIF, and never lazy-loaded.", { size: 19, fill: C.muted })}`,
      }),
      order: figure({
        title: "Order to speed up an Elementor site: measure, performance settings, hero and LCP, fonts and icons, addons, caching and script delay, containers, then measure again",
        h: 420,
        body: `${t(40, 56, "Fix in this order", { size: 24, weight: 700 })}
${[
  ["Measure", C.cyan],
  ["Performance settings", C.neon],
  ["Hero + LCP", C.neon],
  ["Fonts + icons", C.amber],
  ["Unused addons", C.amber],
  ["Cache + delay JS", C.violet],
  ["Containers", C.violet],
  ["Measure again", C.cyan],
]
  .map(([a, col], i) => {
    const colN = i < 4 ? 0 : 1;
    const row = i < 4 ? i : i - 4;
    const x = 40 + colN * 340, y = 92 + row * 76;
    return `<circle cx="${x + 22}" cy="${y + 22}" r="22" fill="${col}"/>${t(x + 22, y + 30, String(i + 1), { size: 20, weight: 700, fill: C.bg, anchor: "middle", font: MONO })}${t(x + 58, y + 30, a, { size: 21, weight: 700 })}`;
  })
  .join("")}`,
      }),
    },
  };
}

// ======================================================================
// 6. LocalBusiness schema for WordPress
// ======================================================================
{
  const slug = "localbusiness-schema-wordpress";
  const pin = (x, y, s = 1, col = C.neon) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -60 C-34 -60 -52 -34 -52 -10 C-52 24 0 66 0 66 C0 66 52 24 52 -10 C52 -34 34 -60 0 -60 Z" fill="${col}"/><circle cx="0" cy="-12" r="18" fill="${C.bg}"/></g>`;
  const code = (x, y, lines) =>
    lines.map(([k, v, ind], i) => `${t(x + (ind || 0) * 22, y + i * 30, k, { size: 19, font: MONO, fill: C.cyan })}${v ? t(x + (ind || 0) * 22 + k.length * 11.6 + 8, y + i * 30, v, { size: 19, font: MONO, fill: C.amber }) : ""}`).join("");
  posts[slug] = {
    cover: cover({
      title: "LocalBusiness schema for WordPress: a map pin and business details connected to structured data code and a search result",
      label: "GUIDE · LOCAL SCHEMA",
      accent: C.neon,
      glowAt: [520, 300],
      body: `${pin(220, 300, 1.4)}
${box(330, 150, 420, 300, { fill: C.panel, r: 14 })}${t(356, 190, "{ JSON-LD }", { size: 20, weight: 700, font: MONO, fill: C.text })}
${code(356, 232, [['"@type":', '"Plumber"'], ['"name":', '"…"'], ['"address":', '{…}'], ['"telephone":', '"…"'], ['"openingHours":', '[…]'], ['"geo":', '{…}']])}
${arrow(770, 300, 830, 300, C.neon)}
${box(850, 200, 260, 200, { fill: C.panel })}${box(872, 226, 150, 14, { fill: C.cyan, stroke: "none", r: 7 })}${box(872, 254, 200, 10, { fill: C.muted, stroke: "none", r: 5 })}${box(872, 274, 170, 10, { fill: C.muted, stroke: "none", r: 5 })}
${check(890, 318)}${t(912, 325, "address", { size: 17, fill: C.text })}${check(890, 360)}${t(912, 367, "hours", { size: 17, fill: C.text })}`,
    }),
    figures: {
      fields: figure({
        title: "LocalBusiness schema properties mapped from a business card: name, address, telephone, url, opening hours, geo coordinates, image, price range and sameAs",
        h: 460,
        body: `${t(40, 56, "Your details → schema properties", { size: 24, weight: 700 })}
${box(40, 84, 250, 320, { fill: C.panel })}${pin(165, 160, 0.6)}
${box(64, 220, 200, 14, { fill: C.text, stroke: "none", r: 7 })}${box(64, 250, 170, 10, { fill: C.muted, stroke: "none", r: 5 })}${box(64, 272, 150, 10, { fill: C.muted, stroke: "none", r: 5 })}${box(64, 302, 120, 10, { fill: C.cyan, stroke: "none", r: 5 })}${box(64, 332, 180, 10, { fill: C.amber, stroke: "none", r: 5 })}${box(64, 362, 100, 10, { fill: C.muted, stroke: "none", r: 5 })}
${arrow(300, 244, 352, 244)}
${[["name", "required", C.neon], ["address", "required", C.neon], ["telephone", "", C.cyan], ["url", "", C.cyan], ["openingHoursSpecification", "", C.cyan], ["geo", "", C.cyan], ["image · priceRange · sameAs", "", C.muted]]
  .map(([a, b, col], i) => `${t(370, 110 + i * 44, a, { size: 18, font: MONO, fill: col, weight: b ? 700 : 400 })}${b ? t(680, 110 + i * 44, b, { size: 15, anchor: "end", fill: C.neon }) : ""}`)
  .join("")}
${t(40, 436, "Name and address are what Google asks for; add the rest when true.", { size: 18, fill: C.muted })}`,
      }),
      where: figure({
        title: "Adding LocalBusiness schema in WordPress from one source: an SEO plugin or a code snippet, not both, to avoid duplicate or conflicting markup",
        h: 420,
        body: `${t(40, 56, "One source of schema", { size: 24, weight: 700 })}
${box(40, 90, 280, 110, { stroke: C.cyan })}${t(180, 136, "SEO plugin", { size: 22, weight: 700, anchor: "middle", fill: C.cyan })}${t(180, 166, "fill in a form", { size: 17, anchor: "middle", fill: C.muted })}
${t(360, 152, "or", { size: 20, anchor: "middle", fill: C.muted })}
${box(400, 90, 280, 110, { stroke: C.amber })}${t(540, 136, "Code snippet", { size: 22, weight: 700, anchor: "middle", fill: C.amber })}${t(540, 166, "JSON-LD in wp_head", { size: 17, anchor: "middle", fill: C.muted, font: MONO })}
${check(70, 250)}${t(96, 257, "One block, one set of business details", { size: 19 })}
${cross(70, 300)}${t(96, 307, "Theme + plugin + snippet all adding their own", { size: 19 })}
${cross(70, 350)}${t(96, 357, "Two different addresses or phone numbers", { size: 19 })}`,
      }),
      test: figure({
        title: "Testing LocalBusiness schema: run the Rich Results Test, check the Schema Markup Validator, then compare the details with the Google Business Profile",
        h: 380,
        body: `${t(40, 56, "Test before you trust it", { size: 24, weight: 700 })}
${[["Rich Results Test", "fix any errors", C.cyan], ["Schema Validator", "validator.schema.org", C.amber], ["Business Profile", "same details", C.neon]]
  .map(([a, b, col], i) => {
    const x = 40 + i * 226;
    return `${box(x, 96, 196, 160, { stroke: col })}<circle cx="${x + 98}" cy="140" r="22" fill="${col}"/>${t(x + 98, 148, String(i + 1), { size: 22, weight: 700, anchor: "middle", fill: C.bg, font: MONO })}${t(x + 98, 198, a, { size: 19, weight: 700, anchor: "middle" })}${t(x + 98, 228, b, { size: 15, anchor: "middle", fill: C.muted })}${i < 2 ? arrow(x + 200, 176, x + 222, 176) : ""}`;
  })
  .join("")}
${t(40, 314, "Run it again after a theme change, a plugin update", { size: 19, fill: C.muted })}
${t(40, 342, "or new opening hours.", { size: 19, fill: C.muted })}`,
      }),
    },
  };
}

// ======================================================================
// 7. WordPress SEO checklist
// ======================================================================
{
  const slug = "wordpress-seo-checklist";
  const items = ["Search visibility", "Permalinks", "One SEO plugin", "XML sitemap", "Titles + metas", "Thin archives", "One H1", "Image alt text", "Internal links", "Schema", "Speed", "Redirects"];
  const toggle = (x, y, on) =>
    `${box(x, y, 52, 28, { fill: on ? C.neon : C.panel2, stroke: "none", r: 14 })}<circle cx="${on ? x + 38 : x + 14}" cy="${y + 14}" r="10" fill="${on ? C.bg : C.muted}"/>`;
  posts[slug] = {
    cover: cover({
      title: "WordPress SEO checklist: a WordPress settings screen with search visibility, permalinks and sitemap ticked, next to a search result",
      label: "GUIDE · WORDPRESS SEO",
      accent: C.neon,
      glowAt: [560, 300],
      body: `${win(120, 130, 560, 360)}
${t(150, 200, "Settings", { size: 22, weight: 700, font: MONO })}
${[["Search engine visibility", true], ["Permalinks: post name", true], ["XML sitemap", true], ["Noindex thin archives", true], ["One SEO plugin", true]]
  .map(([a, on], i) => `${t(150, 252 + i * 50, a, { size: 21 })}${toggle(590, 232 + i * 50, on)}`)
  .join("")}
${arrow(700, 310, 770, 310, C.neon)}
${box(790, 210, 300, 200, { fill: C.panel })}${box(814, 238, 170, 14, { fill: C.cyan, stroke: "none", r: 7 })}${box(814, 266, 240, 10, { fill: C.muted, stroke: "none", r: 5 })}${box(814, 286, 200, 10, { fill: C.muted, stroke: "none", r: 5 })}
${check(832, 340)}${t(856, 347, "indexed", { size: 18 })}${check(832, 380)}${t(856, 387, "on Google", { size: 18 })}`,
    }),
    figures: {
      settings: figure({
        title: "WordPress SEO settings to check: search engine visibility under Settings > Reading, post name permalinks and one SEO plugin with its XML sitemap",
        h: 440,
        body: `${t(40, 56, "Three settings to check first", { size: 24, weight: 700 })}
${[["Settings > Reading", "Discourage search engines: OFF", false], ["Settings > Permalinks", "Post name: ON", true], ["SEO plugin", "One plugin, one sitemap", true]]
  .map(([a, b, on], i) => {
    const y = 88 + i * 100;
    return `${box(40, y, 640, 80, { fill: C.panel })}${t(64, y + 34, a, { size: 20, weight: 700, font: MONO, fill: C.cyan })}${t(64, y + 62, b, { size: 18, fill: C.muted })}${toggle(600, y + 26, on)}`;
  })
  .join("")}
${t(40, 418, "The first one is often left switched on after a site launch.", { size: 18, fill: C.muted })}`,
      }),
      noindex: figure({
        title: "Which WordPress pages to index and which to noindex: pages, posts and useful categories indexed; tag, author, date and attachment archives kept out of search",
        h: 420,
        body: `${t(40, 56, "Index these, keep these out", { size: 24, weight: 700 })}
${box(40, 84, 300, 280, { stroke: C.neon })}${t(64, 120, "INDEX", { size: 18, weight: 700, font: MONO, fill: C.neon })}
${["Pages", "Posts", "Useful categories", "Service pages"].map((a, i) => `${check(78, 160 + i * 50)}${t(102, 167 + i * 50, a, { size: 20 })}`).join("")}
${box(380, 84, 300, 280, { stroke: C.red })}${t(404, 120, "NOINDEX", { size: 18, weight: 700, font: MONO, fill: C.red })}
${["Tag archives", "Date archives", "Author archives*", "Attachment pages"].map((a, i) => `${cross(418, 160 + i * 50)}${t(442, 167 + i * 50, a, { size: 20 })}`).join("")}
${t(40, 400, "* on a single-author site. Set these in your SEO plugin.", { size: 17, fill: C.muted })}`,
      }),
      checklist: figure({
        title: "The 12-point WordPress SEO checklist: search visibility, permalinks, one SEO plugin, sitemap, titles, thin archives, headings, image alt text, internal links, schema, speed and redirects",
        h: 420,
        body: `${t(40, 56, "The 12-point WordPress SEO checklist", { size: 24, weight: 700 })}
${items
  .map((s, i) => {
    const col = i < 6 ? 0 : 1;
    const row = i % 6;
    const x = 40 + col * 340, y = 86 + row * 52;
    return `<circle cx="${x + 18}" cy="${y + 16}" r="18" fill="${C.panel2}" stroke="${C.neon}" stroke-width="2"/>${t(x + 18, y + 22, String(i + 1), { size: 16, weight: 700, anchor: "middle", fill: C.neon, font: MONO })}${t(x + 48, y + 23, s, { size: 20 })}`;
  })
  .join("")}`,
      }),
    },
  };
}


// ======================================================================
// 8-14. Week of 31 Dec 2026 to 6 Jan 2027 (scheduled posts)
// ======================================================================
{
  // A simple list panel used on several covers: a window with rows, each with a mark and a label.
  const listWin = (x, y, w, head, rows) =>
    `${win(x, y, w, 70 + rows.length * 50)}${t(x + 30, y + 66, head, { size: 22, weight: 700, font: MONO })}` +
    rows.map(([label, ok], i) => `${ok === true ? check(x + 44, y + 104 + i * 50) : ok === false ? cross(x + 44, y + 104 + i * 50) : `<circle cx="${x + 44}" cy="${y + 104 + i * 50}" r="13" fill="${C.amber}"/>`}${t(x + 70, y + 111 + i * 50, label, { size: 20 })}`).join("");
  const serp = (x, y) =>
    `${box(x, y, 300, 190, { fill: C.panel })}${box(x + 24, y + 28, 170, 14, { fill: C.cyan, stroke: "none", r: 7 })}${box(x + 24, y + 56, 240, 10, { fill: C.muted, stroke: "none", r: 5 })}${box(x + 24, y + 76, 200, 10, { fill: C.muted, stroke: "none", r: 5 })}`;

  posts["woocommerce-seo"] = {
    cover: cover({
      title: "WooCommerce SEO: a product page and a category page connected to a search result with price and stock details",
      label: "GUIDE · WOOCOMMERCE SEO",
      accent: C.neon,
      body: `${listWin(110, 120, 560, "Store SEO", [["Category intros", true], ["Product titles", true], ["Own descriptions", true], ["Filter URLs canonical", true], ["Product schema", true]])}
${arrow(690, 300, 770, 300, C.neon)}${serp(790, 200)}${t(814, 330, "$49 · In stock", { size: 20, fill: C.neon, font: MONO, weight: 700 })}${t(814, 362, "★★★★★", { size: 20, fill: C.amber })}`,
    }),
    figures: {},
  };

  posts["google-tag-manager-wordpress"] = {
    cover: cover({
      title: "Google Tag Manager on WordPress: a container with tags, triggers and variables connected to a WordPress site and Google Analytics",
      label: "GUIDE · GOOGLE TAG MANAGER",
      accent: C.cyan,
      body: `${box(110, 170, 250, 230, { fill: C.panel })}${t(235, 230, "WordPress", { size: 26, weight: 700, anchor: "middle" })}${t(235, 270, "<head>", { size: 20, fill: C.muted, font: MONO, anchor: "middle" })}${box(150, 300, 170, 40, { fill: C.cyan, stroke: "none", r: 10 })}${t(235, 327, "GTM-XXXX", { size: 18, weight: 700, fill: C.bg, font: MONO, anchor: "middle" })}
${arrow(380, 285, 450, 285, C.cyan)}
${box(470, 150, 300, 270, { stroke: C.cyan })}${t(620, 196, "Container", { size: 22, weight: 700, anchor: "middle", font: MONO })}${pill(500, 220, 240, "Tags", C.neon)}${pill(500, 270, 240, "Triggers", C.cyan)}${pill(500, 320, 240, "Variables", C.violet)}
${arrow(790, 285, 860, 285, C.cyan)}
${box(880, 200, 220, 170, { fill: C.panel })}${t(990, 255, "GA4", { size: 30, weight: 700, anchor: "middle", fill: C.neon })}${t(990, 295, "events", { size: 20, anchor: "middle", fill: C.muted })}${t(990, 330, "key events", { size: 20, anchor: "middle", fill: C.muted })}`,
    }),
    figures: {},
  };

  posts["discovered-currently-not-indexed"] = {
    cover: cover({
      title: "Google Search Console page indexing report with pages marked Discovered currently not indexed moving into the Indexed column",
      label: "GUIDE · SEARCH CONSOLE",
      accent: C.neon,
      body: `${box(110, 150, 440, 270, { fill: C.panel })}${t(140, 200, "Not indexed", { size: 22, weight: 700, font: MONO, fill: C.amber })}
${["Discovered", "Crawled", "Discovered"].map((a, i) => `${box(140, 225 + i * 58, 380, 42, { fill: C.panel2, stroke: "none", r: 10 })}${t(160, 253 + i * 58, a + " – not indexed", { size: 18, fill: C.text })}`).join("")}
${arrow(570, 285, 650, 285, C.neon)}
${box(670, 150, 420, 270, { fill: C.panel, stroke: C.neon })}${t(700, 200, "Indexed", { size: 22, weight: 700, font: MONO, fill: C.neon })}
${["/services/", "/blog/guide/", "/work/case/"].map((a, i) => `${check(714, 246 + i * 58)}${t(740, 253 + i * 58, a, { size: 20, font: MONO })}`).join("")}`,
    }),
    figures: {
      statuses: figure({
        title: "How a URL moves through Google: discovered from a sitemap or link, crawled, then indexed, with Discovered currently not indexed and Crawled currently not indexed as the two waiting points",
        h: 400,
        body: `${t(40, 56, "From sitemap to search results", { size: 24, weight: 700 })}
${[["Discovered", "sitemap, links", C.muted], ["Crawled", "Googlebot visits", C.cyan], ["Indexed", "can show in Google", C.neon]].map(([a, b, col], i) => `${box(40 + i * 230, 110, 190, 96, { stroke: col })}${t(135 + i * 230, 152, a, { size: 22, weight: 700, anchor: "middle", fill: col })}${t(135 + i * 230, 184, b, { size: 17, anchor: "middle", fill: C.muted })}${i < 2 ? arrow(232 + i * 230, 158, 268 + i * 230, 158) : ""}`).join("")}
${box(40, 250, 300, 110, { fill: C.panel2, stroke: C.amber, dash: "6 6" })}${t(60, 286, "Discovered – not indexed", { size: 18, weight: 700, fill: C.amber })}${t(60, 316, "waiting for a crawl:", { size: 17, fill: C.muted })}${t(60, 340, "links, clean sitemap, speed", { size: 17, fill: C.muted })}
${box(380, 250, 300, 110, { fill: C.panel2, stroke: C.amber, dash: "6 6" })}${t(400, 286, "Crawled – not indexed", { size: 18, weight: 700, fill: C.amber })}${t(400, 316, "seen, not convinced:", { size: 17, fill: C.muted })}${t(400, 340, "thin, duplicate, unclear", { size: 17, fill: C.muted })}`,
      }),
    },
  };

  posts["hire-wordpress-developer"] = {
    cover: cover({
      title: "Hiring a freelance WordPress developer: a checklist of questions next to a WordPress site with speed, SEO and security marked",
      label: "GUIDE · HIRING",
      accent: C.cyan,
      body: `${listWin(110, 120, 520, "Questions to ask", [["Work you've done?", true], ["Staging and backups?", true], ["Speed and SEO?", true], ["Who owns the domain?", true], ["Promises a #1 ranking", false]])}
${box(700, 170, 380, 260, { fill: C.panel })}${t(890, 230, "WordPress site", { size: 24, weight: 700, anchor: "middle" })}
${[["Speed", C.neon], ["SEO", C.cyan], ["Backups", C.violet]].map(([a, col], i) => `${pill(740 + i * 112, 280, 100, a, col)}`).join("")}
${t(890, 380, "handed over, in your name", { size: 19, anchor: "middle", fill: C.muted })}`,
    }),
    figures: {},
  };

  posts["what-a-website-audit-includes"] = {
    cover: cover({
      title: "A website audit report with sections for speed, technical SEO, tracking and conversions, each marked with a priority",
      label: "GUIDE · WEBSITE AUDIT",
      accent: C.neon,
      body: `${win(160, 110, 880, 370)}${t(200, 180, "Audit report", { size: 26, weight: 700, font: MONO })}
${[["Speed & Core Web Vitals", "HIGH", C.red], ["Technical SEO", "HIGH", C.red], ["Tracking & GA4", "MEDIUM", C.amber], ["Mobile & conversions", "MEDIUM", C.amber], ["Security basics", "LOW", C.neon]].map(([a, p, col], i) => `${t(200, 232 + i * 50, a, { size: 21 })}${pill(860, 210 + i * 50, 140, p, col)}`).join("")}`,
    }),
    figures: {
      report: figure({
        title: "What a useful website audit report includes: a short summary, issues ranked by impact and effort, evidence for each finding and a clear next step",
        h: 420,
        body: `${t(40, 56, "What a useful audit gives you", { size: 24, weight: 700 })}
${[["1", "Short summary", "the 3 to 5 things that matter"], ["2", "Priorities", "impact and effort for each issue"], ["3", "Evidence", "numbers and screenshots"], ["4", "Next step", "what you fix, what a developer fixes"]].map(([n, a, b], i) => `<circle cx="70" cy="${118 + i * 76}" r="20" fill="${C.panel2}" stroke="${C.neon}" stroke-width="2"/>${t(70, 125 + i * 76, n, { size: 18, weight: 700, anchor: "middle", fill: C.neon, font: MONO })}${t(110, 116 + i * 76, a, { size: 22, weight: 700 })}${t(110, 142 + i * 76, b, { size: 18, fill: C.muted })}`).join("")}`,
      }),
    },
  };

  posts["google-search-console-setup-wordpress"] = {
    cover: cover({
      title: "Google Search Console setup for WordPress: a verified property with a submitted sitemap and the Pages and Performance reports",
      label: "GUIDE · SEARCH CONSOLE",
      accent: C.cyan,
      body: `${listWin(110, 120, 520, "Search Console setup", [["Add property", true], ["Verify ownership", true], ["Submit sitemap", true], ["Link to GA4", true], ["Check monthly", true]])}
${box(700, 160, 390, 290, { fill: C.panel })}${t(730, 205, "Performance", { size: 22, weight: 700, font: MONO })}
<polyline points="730,400 790,380 850,390 910,340 970,320 1030,270 1060,250" fill="none" stroke="${C.cyan}" stroke-width="4" stroke-linejoin="round"/>
<polyline points="730,420 790,415 850,410 910,400 970,392 1030,380 1060,372" fill="none" stroke="${C.neon}" stroke-width="3" stroke-linejoin="round"/>
${t(730, 245, "impressions", { size: 17, fill: C.cyan })}${t(870, 245, "clicks", { size: 17, fill: C.neon })}`,
    }),
    figures: {},
  };

  posts["wordpress-301-redirects"] = {
    cover: cover({
      title: "301 redirects in WordPress: an old URL pointing straight to a new URL, next to a redirect chain with three hops",
      label: "GUIDE · REDIRECTS",
      accent: C.neon,
      body: `${box(120, 170, 260, 64, { fill: C.panel })}${t(250, 210, "/old-page/", { size: 22, font: MONO, anchor: "middle" })}${arrow(390, 202, 560, 202, C.neon)}${pill(420, 160, 110, "301", C.neon)}${box(580, 170, 260, 64, { fill: C.panel, stroke: C.neon })}${t(710, 210, "/new-page/", { size: 22, font: MONO, anchor: "middle" })}${check(880, 202)}
${["/a/", "/b/", "/c/", "/d/"].map((a, i) => `${box(120 + i * 230, 330, 160, 56, { fill: C.panel2 })}${t(200 + i * 230, 366, a, { size: 20, font: MONO, anchor: "middle", fill: C.muted })}${i < 3 ? arrow(286 + i * 230, 358, 344 + i * 230, 358, C.red) : ""}`).join("")}${t(120, 430, "chain: 3 hops", { size: 20, fill: C.red, font: MONO })}`,
    }),
    figures: {
      chain: figure({
        title: "A redirect chain from an old URL through two more redirects before the final page, compared with a single 301 redirect straight to the final page",
        h: 380,
        body: `${t(40, 56, "Redirect chain vs one redirect", { size: 24, weight: 700 })}
${t(40, 110, "Chain", { size: 18, weight: 700, fill: C.red, font: MONO })}
${["/old/", "/old-2/", "/new/", "/final/"].map((a, i) => `${box(40 + i * 170, 130, 130, 52, { fill: C.panel2 })}${t(105 + i * 170, 163, a, { size: 18, font: MONO, anchor: "middle" })}${i < 3 ? arrow(174 + i * 170, 156, 206 + i * 170, 156, C.red) : ""}`).join("")}
${t(40, 250, "Fixed", { size: 18, weight: 700, fill: C.neon, font: MONO })}
${box(40, 270, 130, 52, { fill: C.panel2 })}${t(105, 303, "/old/", { size: 18, font: MONO, anchor: "middle" })}${arrow(174, 296, 546, 296, C.neon)}${pill(300, 262, 100, "301", C.neon)}${box(550, 270, 130, 52, { fill: C.panel2, stroke: C.neon })}${t(615, 303, "/final/", { size: 18, font: MONO, anchor: "middle" })}`,
      }),
    },
  };
}

// ---------- write files ----------
const min = (svg) => svg.replace(/\n\s*/g, "\n").trim() + "\n";
for (const [slug, { cover: c, figures }] of Object.entries(posts)) {
  writeFileSync(join(OUT, `${slug}.svg`), min(c));
  console.log(`${slug}.svg  ${(Buffer.byteLength(min(c)) / 1024).toFixed(1)} KB`);
  for (const [name, svg] of Object.entries(figures)) {
    writeFileSync(join(OUT, `${slug}-${name}.svg`), min(svg));
    console.log(`${slug}-${name}.svg  ${(Buffer.byteLength(min(svg)) / 1024).toFixed(1)} KB`);
  }
}

// Social share PNGs: the cover with the post title on a dark band (sharp ships with Next.js).
const titles = {
  "why-is-my-wordpress-site-slow": ["Why is my WordPress site slow?", "10 common causes and how to fix them"],
  "core-web-vitals-explained": ["Core Web Vitals explained", "LCP, INP and CLS in plain English"],
  "technical-seo-checklist-small-business": ["Technical SEO audit checklist", "for small business websites"],
  "track-leads-with-ga4-and-google-tag-manager": ["Track leads with GA4 + GTM", "forms, calls and bookings"],
  "speed-up-elementor-website": ["How to speed up Elementor", "8 fixes that work"],
  "localbusiness-schema-wordpress": ["Local business schema for WordPress", "a step-by-step guide"],
  "wordpress-seo-checklist": ["WordPress SEO checklist", "12 settings to check on your site"],
  "woocommerce-seo": ["WooCommerce SEO", "10 fixes for product and category pages"],
  "google-tag-manager-wordpress": ["Google Tag Manager on WordPress", "a step-by-step setup"],
  "discovered-currently-not-indexed": ["Discovered – not indexed?", "what it means and how to fix it"],
  "hire-wordpress-developer": ["Hiring a WordPress developer?", "12 questions to ask first"],
  "what-a-website-audit-includes": ["What a website audit includes", "and what you should get back"],
  "google-search-console-setup-wordpress": ["Google Search Console setup", "for WordPress sites"],
  "wordpress-301-redirects": ["301 redirects in WordPress", "without redirect chains"],
};
try {
  const { default: sharp } = await import("sharp");
  for (const [slug, { cover: c }] of Object.entries(posts)) {
    // Posts with a screenshot cover (<slug>.webp) keep the share picture made with it.
    if (existsSync(join(OUT, `${slug}.webp`))) continue;
    const [a, b] = titles[slug];
    const band = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<rect y="470" width="1200" height="160" fill="${C.bg}" opacity=".92"/>
<text x="56" y="540" font-family="Inter Display, Inter, DejaVu Sans, sans-serif" font-size="54" font-weight="800" fill="${C.text}">${esc(a)}</text>
<text x="56" y="592" font-family="Inter, DejaVu Sans, sans-serif" font-weight="600" font-size="32" fill="${C.neon}">${esc(b)}</text>
<text x="1144" y="592" text-anchor="end" font-family="DejaVu Sans, sans-serif" font-size="22" fill="${C.muted}">Saif Ali</text></svg>`;
    await sharp(Buffer.from(c))
      .composite([{ input: Buffer.from(band) }])
      .png({ compressionLevel: 9, palette: true, quality: 90 })
      .toFile(join(OUT, `${slug}-og.png`));
    console.log(`${slug}-og.png`);
  }
} catch (e) {
  console.warn("Skipped PNGs:", e.message);
}
