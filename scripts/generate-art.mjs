// Draws the site's artwork as small SVG files in public/art/.
// Every picture is made here from shapes, so nothing is borrowed from anyone else.
// Run with: node scripts/generate-art.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = join(process.cwd(), "public", "art");
mkdirSync(OUT, { recursive: true });

const C = {
  bg: "#060b16",
  bg2: "#0a1222",
  panel: "#0e192d",
  panel2: "#13213a",
  line: "rgba(146,178,222,.26)",
  text: "#e9f1fd",
  muted: "#98aac6",
  dim: "#6b7f9f",
  neon: "#3fd38a",
  cyan: "#2fd6f0",
  violet: "#a78bfa",
  amber: "#ffb547",
  red: "#ff5d73",
};
const MONO = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";
const W = 640;
const H = 400;

// Shared motion. Everything stops for people who ask for less motion.
const baseStyle = `
.tw{animation:tw 2.6s ease-in-out infinite}
.fl{animation:fl 4s ease-in-out infinite}
.pu{transform-box:fill-box;transform-origin:center;animation:pu 2.2s ease-in-out infinite}
.rp{transform-box:fill-box;transform-origin:center;animation:rp 2.4s ease-out infinite}
@keyframes tw{0%,100%{opacity:.2}50%{opacity:1}}
@keyframes fl{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes pu{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}
@keyframes rp{0%{transform:scale(.4);opacity:.9}100%{transform:scale(1.8);opacity:0}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.mv{display:none}}`;

function frame({ label, accent, glowAt = [320, 190], body, style = "", title }) {
  const stars = [
    [60, 76], [150, 84], [560, 60], [600, 130], [40, 200], [590, 230], [250, 30], [420, 36], [510, 18],
  ]
    .map(([x, y], i) => `<rect class="tw" x="${x}" y="${y}" width="3" height="3" fill="${i % 3 ? C.muted : accent}" style="animation-delay:${(i * 0.37).toFixed(2)}s"/>`)
    .join("");
  // Perspective floor grid
  const vx = 320;
  const vy = 250;
  let floor = "";
  for (let x = -480; x <= 1120; x += 80) floor += `<line x1="${vx}" y1="${vy}" x2="${x}" y2="${H}"/>`;
  [300, 318, 342, 372].forEach((y) => (floor += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`));
  const corner = (x, y, sx, sy) =>
    `<path d="M${x} ${y + 22 * sy} V${y} H${x + 22 * sx}" fill="none" stroke="${accent}" stroke-opacity=".7" stroke-width="2"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${title}">
<title>${title}</title>
<defs>
<linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1830"/><stop offset="1" stop-color="${C.bg}"/></linearGradient>
<radialGradient id="glow" cx="${glowAt[0] / W}" cy="${glowAt[1] / H}" r=".55"><stop offset="0" stop-color="${accent}" stop-opacity=".32"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.neon}"/><stop offset=".5" stop-color="${C.cyan}"/><stop offset="1" stop-color="${C.violet}"/></linearGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${accent}" stop-opacity="0"/><stop offset="1" stop-color="${accent}" stop-opacity=".35"/></linearGradient>
<clipPath id="fc"><rect x="0" y="${vy + 40}" width="${W}" height="${H}"/></clipPath>
</defs>
<style>${baseStyle}${style}</style>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<g clip-path="url(#fc)" stroke="url(#fade)" stroke-width="1">${floor}</g>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
${stars}
${body}
${corner(16, 16, 1, 1)}${corner(W - 16, 16, -1, 1)}${corner(16, H - 16, 1, -1)}${corner(W - 16, H - 16, -1, -1)}
<text x="34" y="44" font-family="${MONO}" font-size="12" letter-spacing="2.5" fill="${C.muted}">${label}</text>
<rect x="34" y="52" width="38" height="3" rx="1.5" fill="${accent}"/>
</svg>`;
}

// Point on a circle, angle in degrees measured counter-clockwise from 3 o'clock.
const pt = (cx, cy, r, a) => [cx + r * Math.cos((a * Math.PI) / 180), cy - r * Math.sin((a * Math.PI) / 180)];
const arc = (cx, cy, r, a1, a2) => {
  const [x1, y1] = pt(cx, cy, r, a1);
  const [x2, y2] = pt(cx, cy, r, a2);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 ${Math.abs(a1 - a2) > 180 ? 1 : 0} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`;
};

const win = (x, y, w, h, extra = "") =>
  `<g ${extra}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${C.panel}" stroke="${C.line}" stroke-width="1.5"/>
<rect x="${x}" y="${y}" width="${w}" height="26" rx="12" fill="${C.panel2}"/><rect x="${x}" y="${y + 14}" width="${w}" height="12" fill="${C.panel2}"/>
<circle cx="${x + 16}" cy="${y + 13}" r="4" fill="${C.red}"/><circle cx="${x + 30}" cy="${y + 13}" r="4" fill="${C.amber}"/><circle cx="${x + 44}" cy="${y + 13}" r="4" fill="${C.neon}"/>
<rect x="${x + 64}" y="${y + 8}" width="${Math.min(150, w - 90)}" height="10" rx="5" fill="${C.bg2}"/></g>`;

const art = {};

// 1. Website development: a page being assembled block by block.
art["case-build"] = frame({
  title: "A website being built block by block",
  label: "STAGE · BUILD",
  accent: C.cyan,
  style: `.dr{animation:dr 3.2s cubic-bezier(.22,1,.36,1) infinite}@keyframes dr{0%{transform:translateY(-70px);opacity:0}25%,80%{transform:translateY(0);opacity:1}100%{opacity:0}}`,
  body: `<g class="fl">${win(150, 70, 340, 226)}
<rect x="168" y="110" width="304" height="8" rx="4" fill="${C.panel2}"/>
<rect x="168" y="130" width="150" height="82" rx="8" fill="url(#g)" opacity=".9"/>
<rect x="332" y="134" width="120" height="10" rx="5" fill="${C.text}" opacity=".85"/>
<rect x="332" y="152" width="96" height="7" rx="3.5" fill="${C.muted}" opacity=".6"/>
<rect x="332" y="166" width="108" height="7" rx="3.5" fill="${C.muted}" opacity=".6"/>
<rect x="332" y="188" width="72" height="20" rx="10" fill="${C.neon}"/>
<rect x="168" y="226" width="92" height="54" rx="8" fill="${C.panel2}" stroke="${C.line}"/>
<rect x="274" y="226" width="92" height="54" rx="8" fill="${C.panel2}" stroke="${C.line}"/>
<rect x="380" y="226" width="92" height="54" rx="8" fill="none" stroke="${C.cyan}" stroke-dasharray="5 5"/>
<g class="dr"><rect x="380" y="226" width="92" height="54" rx="8" fill="${C.violet}" opacity=".85"/><rect x="392" y="240" width="50" height="7" rx="3.5" fill="${C.bg}" opacity=".5"/><rect x="392" y="254" width="34" height="7" rx="3.5" fill="${C.bg}" opacity=".5"/></g></g>
<g class="fl" style="animation-delay:-1.4s"><rect x="520" y="110" width="40" height="40" rx="8" fill="${C.neon}" opacity=".9"/><rect x="70" y="200" width="34" height="34" rx="8" fill="${C.violet}" opacity=".8"/><rect x="92" y="130" width="22" height="22" rx="6" fill="${C.amber}" opacity=".85"/></g>
<path d="M500 250 l0 26 l7 -7 l5 11 l5 -2 l-5 -11 l10 0 z" fill="${C.text}" stroke="${C.bg}" stroke-width="1.5"/>`,
});

// 2. Performance: a speed gauge swinging into the green.
{
  const cx = 320, cy = 262, r = 130;
  const ticks = Array.from({ length: 13 }, (_, i) => {
    const a = 180 - i * 15;
    const [x1, y1] = pt(cx, cy, r - 30, a);
    const [x2, y2] = pt(cx, cy, r - 18, a);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${C.muted}" stroke-opacity=".6" stroke-width="2"/>`;
  }).join("");
  const streaks = [90, 120, 150, 180]
    .map((y, i) => `<rect class="sk mv" x="40" y="${y}" width="${60 + i * 14}" height="3" rx="1.5" fill="${i % 2 ? C.cyan : C.neon}" style="animation-delay:${i * 0.3}s"/>`)
    .join("");
  art["case-speed"] = frame({
    title: "A speed gauge moving into the fast zone",
    label: "STAGE · SPEED",
    accent: C.neon,
    glowAt: [320, 230],
    style: `.nd{transform-origin:${cx}px ${cy}px;animation:nd 3.6s cubic-bezier(.22,1,.36,1) infinite}@keyframes nd{0%,8%{transform:rotate(-78deg)}45%,85%{transform:rotate(58deg)}100%{transform:rotate(-78deg)}}
.sk{animation:sk 1.6s linear infinite}@keyframes sk{0%{transform:translateX(-40px);opacity:0}30%{opacity:1}100%{transform:translateX(120px);opacity:0}}`,
    body: `<path d="${arc(cx, cy, r, 180, 0)}" fill="none" stroke="${C.panel2}" stroke-width="26" stroke-linecap="round"/>
<path d="${arc(cx, cy, r, 180, 122)}" fill="none" stroke="${C.red}" stroke-width="22" stroke-linecap="round"/>
<path d="${arc(cx, cy, r, 118, 62)}" fill="none" stroke="${C.amber}" stroke-width="22"/>
<path d="${arc(cx, cy, r, 58, 0)}" fill="none" stroke="${C.neon}" stroke-width="22" stroke-linecap="round"/>
${ticks}
<g class="nd"><path d="M${cx - 7} ${cy} L${cx} ${cy - 112} L${cx + 7} ${cy} Z" fill="${C.text}"/></g>
<circle cx="${cx}" cy="${cy}" r="18" fill="${C.panel2}" stroke="${C.neon}" stroke-width="3"/>
<circle cx="${cx}" cy="${cy}" r="6" fill="${C.neon}"/>
<text x="${cx + 118}" y="${cy - 104}" font-family="${MONO}" font-size="13" font-weight="700" fill="${C.neon}" letter-spacing="2">FAST</text>
<text x="${cx - 168}" y="${cy - 104}" font-family="${MONO}" font-size="13" font-weight="700" fill="${C.red}" letter-spacing="2">SLOW</text>
${streaks}
<path d="M560 150 l-22 40 h16 l-10 36 l30 -48 h-17 l11 -28 z" fill="${C.amber}" class="pu"/>`,
  });
}

// 3. Conversion tracking: actions on a site flowing into an events dashboard.
{
  const nodes = [
    { y: 92, color: C.cyan, icon: (x, y) => `<rect x="${x - 12}" y="${y - 10}" width="24" height="5" rx="2" fill="${C.bg}"/><rect x="${x - 12}" y="${y - 1}" width="24" height="5" rx="2" fill="${C.bg}"/><rect x="${x - 12}" y="${y + 8}" width="14" height="5" rx="2" fill="${C.bg}"/>` },
    { y: 160, color: C.neon, icon: (x, y) => `<path d="M${x - 9} ${y - 12} q-4 4 0 14 q6 10 16 12 q4 0 6 -4 l-6 -6 l-5 3 q-5 -3 -7 -8 l3 -5 z" fill="${C.bg}"/>` },
    { y: 228, color: C.amber, icon: (x, y) => `<rect x="${x - 13}" y="${y - 9}" width="26" height="18" rx="3" fill="${C.bg}"/><path d="M${x - 13} ${y - 8} l13 10 l13 -10" fill="none" stroke="${C.amber}" stroke-width="2.5"/>` },
    { y: 296, color: C.violet, icon: (x, y) => `<path d="M${x - 12} ${y - 10} h24 v15 h-14 l-7 6 v-6 h-3 z" fill="${C.bg}"/>` },
  ];
  const nx = 110, hx = 300, hy = 194;
  const paths = nodes.map((n) => `M${nx + 30} ${n.y} C ${nx + 100} ${n.y}, ${hx - 80} ${hy}, ${hx - 30} ${hy}`);
  const out = `M${hx + 30} ${hy} C ${hx + 60} ${hy}, 370 ${hy}, 404 ${hy}`;
  const bars = [58, 92, 74, 120, 100, 140]
    .map((h, i) => `<rect class="bar" x="${424 + i * 22}" y="${300 - h}" width="14" height="${h}" rx="3" fill="${i === 5 ? C.neon : i % 2 ? C.cyan : C.violet}" style="animation-delay:${i * 0.12}s"/>`)
    .join("");
  art["case-tracking"] = frame({
    title: "Form, call, email and chat clicks flowing into an events dashboard",
    label: "STAGE · TRACKING",
    accent: C.violet,
    glowAt: [300, 194],
    style: `.bar{transform-box:fill-box;transform-origin:50% 100%;animation:bar 3s cubic-bezier(.22,1,.36,1) infinite}@keyframes bar{0%{transform:scaleY(.15)}40%,85%{transform:scaleY(1)}100%{transform:scaleY(.15)}}`,
    body: `${paths.map((d) => `<path d="${d}" fill="none" stroke="${C.line}" stroke-width="2"/>`).join("")}
<path d="${out}" fill="none" stroke="${C.line}" stroke-width="2"/>
${paths
  .map(
    (d, i) =>
      `<circle class="mv" r="5" fill="${nodes[i].color}"><animateMotion dur="2.4s" begin="${(i * 0.5).toFixed(1)}s" repeatCount="indefinite" path="${d}"/></circle>`,
  )
  .join("")}
<circle class="mv" r="5" fill="${C.neon}"><animateMotion dur="1.2s" repeatCount="indefinite" path="${out}"/></circle>
${nodes
  .map(
    (n) =>
      `<rect x="${nx - 28}" y="${n.y - 28}" width="56" height="56" rx="14" fill="${n.color}"/>${n.icon(nx, n.y)}`,
  )
  .join("")}
<circle cx="${hx}" cy="${hy}" r="44" fill="${C.violet}" opacity=".18" class="rp"/>
<circle cx="${hx}" cy="${hy}" r="32" fill="${C.panel2}" stroke="${C.violet}" stroke-width="3"/>
<text x="${hx}" y="${hy + 6}" text-anchor="middle" font-family="${MONO}" font-size="17" font-weight="700" fill="${C.violet}">&lt;/&gt;</text>
<rect x="404" y="110" width="170" height="210" rx="14" fill="${C.panel}" stroke="${C.line}" stroke-width="1.5"/>
<text x="424" y="140" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${C.muted}">EVENTS</text>
<circle cx="552" cy="136" r="5" fill="${C.neon}" class="pu"/>
<line x1="420" y1="300" x2="558" y2="300" stroke="${C.line}"/>
${bars}`,
  });
}

// 4. E-commerce: product cards on a shelf, the middle one lifted, a cart nearby.
{
  const card = (x, y, color, shape, hi) => `<g ${hi ? 'class="fl"' : ""}>
<rect x="${x}" y="${y}" width="120" height="164" rx="14" fill="${C.panel}" stroke="${hi ? C.neon : C.line}" stroke-width="${hi ? 2.5 : 1.5}"/>
<rect x="${x + 12}" y="${y + 12}" width="96" height="78" rx="9" fill="${C.panel2}"/>
${shape(x + 60, y + 51, color)}
<rect x="${x + 12}" y="${y + 102}" width="70" height="8" rx="4" fill="${C.text}" opacity=".8"/>
<rect x="${x + 12}" y="${y + 116}" width="42" height="7" rx="3.5" fill="${C.muted}" opacity=".6"/>
<rect x="${x + 12}" y="${y + 134}" width="96" height="20" rx="10" fill="${hi ? C.neon : C.panel2}"/></g>`;
  const gem = (x, y, c) => `<path d="M${x - 22} ${y - 8} L${x - 10} ${y - 22} H${x + 10} L${x + 22} ${y - 8} L${x} ${y + 24} Z" fill="${c}"/><path d="M${x - 22} ${y - 8} H${x + 22}" stroke="${C.bg}" stroke-opacity=".4" stroke-width="2"/>`;
  const bag = (x, y, c) => `<rect x="${x - 20}" y="${y - 10}" width="40" height="34" rx="6" fill="${c}"/><path d="M${x - 10} ${y - 10} v-6 a10 10 0 0 1 20 0 v6" fill="none" stroke="${c}" stroke-width="4"/>`;
  const shoe = (x, y, c) => `<path d="M${x - 28} ${y + 14} v-18 l14 -10 l8 10 q18 4 34 10 v8 z" fill="${c}"/><rect x="${x - 28}" y="${y + 12}" width="56" height="6" rx="3" fill="${C.text}" opacity=".85"/>`;
  art["case-store"] = frame({
    title: "Product cards on a shelf with a shopping cart",
    label: "STAGE · STORE",
    accent: C.neon,
    glowAt: [320, 180],
    style: `.co{animation:co 1.8s ease-in-out infinite}@keyframes co{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}`,
    body: `${card(120, 104, C.violet, bag, false)}${card(260, 84, C.neon, gem, true)}${card(400, 104, C.cyan, shoe, false)}
<rect x="100" y="284" width="440" height="10" rx="5" fill="${C.panel2}"/>
<g transform="translate(548 300)"><path d="M-30 -40 h10 l10 40 h40 l8 -28 h-52" fill="none" stroke="${C.text}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="-4" cy="10" r="5" fill="${C.text}"/><circle cx="24" cy="10" r="5" fill="${C.text}"/>
<g class="co"><circle cx="6" cy="-58" r="9" fill="${C.amber}"/><text x="6" y="-54" text-anchor="middle" font-family="${MONO}" font-size="11" font-weight="700" fill="${C.bg}">$</text></g></g>`,
  });
}

// 5. UX / behaviour analytics: a heatmap with a cursor path and click ripples.
art["case-ux"] = frame({
  title: "A page heatmap with a cursor path and clicks",
  label: "STAGE · INSIGHT",
  accent: C.amber,
  glowAt: [300, 170],
  style: `.dp{stroke-dasharray:6 8;animation:dp 1.4s linear infinite}@keyframes dp{to{stroke-dashoffset:-28}}`,
  body: `<defs><radialGradient id="ht"><stop offset="0" stop-color="${C.red}" stop-opacity=".95"/><stop offset=".45" stop-color="${C.amber}" stop-opacity=".6"/><stop offset="1" stop-color="${C.amber}" stop-opacity="0"/></radialGradient>
<radialGradient id="hc"><stop offset="0" stop-color="${C.cyan}" stop-opacity=".7"/><stop offset="1" stop-color="${C.cyan}" stop-opacity="0"/></radialGradient></defs>
${win(130, 64, 380, 252)}
<rect x="150" y="106" width="180" height="16" rx="8" fill="${C.text}" opacity=".75"/>
<rect x="150" y="132" width="140" height="8" rx="4" fill="${C.muted}" opacity=".5"/>
<rect x="150" y="160" width="96" height="28" rx="14" fill="${C.panel2}" stroke="${C.line}"/>
<rect x="352" y="104" width="138" height="92" rx="10" fill="${C.panel2}"/>
<rect x="150" y="214" width="104" height="80" rx="10" fill="${C.panel2}"/><rect x="268" y="214" width="104" height="80" rx="10" fill="${C.panel2}"/><rect x="386" y="214" width="104" height="80" rx="10" fill="${C.panel2}"/>
<circle cx="198" cy="174" r="58" fill="url(#ht)" class="pu"/>
<circle cx="420" cy="150" r="46" fill="url(#hc)"/>
<circle cx="320" cy="254" r="38" fill="url(#ht)" opacity=".7"/>
<path class="dp" d="M560 330 C 500 300, 460 250, 420 230 S 300 220, 270 200 S 220 180, 200 176" fill="none" stroke="${C.text}" stroke-width="2.5" stroke-linecap="round"/>
<circle cx="198" cy="174" r="14" fill="none" stroke="${C.text}" stroke-width="2" class="rp"/>
<circle cx="320" cy="254" r="12" fill="none" stroke="${C.text}" stroke-width="2" class="rp" style="animation-delay:1.2s"/>
<path d="M200 176 l0 26 l7 -7 l5 11 l5 -2 l-5 -11 l10 0 z" fill="${C.text}" stroke="${C.bg}" stroke-width="1.5"/>`,
});

// 6. Landing page: a phone with a glowing call-to-action and arrows pointing in.
art["case-landing"] = frame({
  title: "A mobile landing page with a glowing call-to-action button",
  label: "STAGE · LANDING",
  accent: C.neon,
  glowAt: [320, 300],
  style: `.ar{animation:ar 1.6s ease-in-out infinite}@keyframes ar{0%,100%{transform:translateX(0)}50%{transform:translateX(10px)}}.al{animation:al 1.6s ease-in-out infinite}@keyframes al{0%,100%{transform:translateX(0)}50%{transform:translateX(-10px)}}`,
  body: `<rect x="110" y="110" width="110" height="150" rx="12" fill="${C.panel}" stroke="${C.line}" opacity=".7" class="fl"/>
<rect x="420" y="96" width="110" height="150" rx="12" fill="${C.panel}" stroke="${C.line}" opacity=".7" class="fl" style="animation-delay:-2s"/>
<rect x="124" y="124" width="82" height="40" rx="6" fill="${C.violet}" opacity=".6"/><rect x="434" y="110" width="82" height="40" rx="6" fill="${C.cyan}" opacity=".5"/>
<rect x="255" y="46" width="130" height="300" rx="24" fill="${C.panel}" stroke="${C.text}" stroke-opacity=".55" stroke-width="2.5"/>
<rect x="298" y="56" width="44" height="8" rx="4" fill="${C.bg2}"/>
<rect x="268" y="78" width="104" height="70" rx="10" fill="url(#g)"/>
<rect x="268" y="160" width="90" height="9" rx="4.5" fill="${C.text}" opacity=".85"/>
<rect x="268" y="176" width="70" height="7" rx="3.5" fill="${C.muted}" opacity=".6"/>
<rect x="268" y="190" width="80" height="7" rx="3.5" fill="${C.muted}" opacity=".6"/>
<rect x="268" y="212" width="48" height="40" rx="8" fill="${C.panel2}"/><rect x="324" y="212" width="48" height="40" rx="8" fill="${C.panel2}"/>
<rect x="262" y="282" width="116" height="40" rx="20" fill="${C.neon}" opacity=".3" class="rp"/>
<rect x="268" y="286" width="104" height="32" rx="16" fill="${C.neon}" class="pu"/>
<rect x="294" y="299" width="52" height="6" rx="3" fill="${C.bg}" opacity=".6"/>
<g class="ar"><path d="M196 302 h44 m-12 -12 l12 12 l-12 12" fill="none" stroke="${C.cyan}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
<g class="al"><path d="M444 302 h-44 m12 -12 l-12 12 l12 12" fill="none" stroke="${C.violet}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`,
});

// 7. Technical SEO: a clean site tree, a magnifier and climbing rank bars.
art["case-seo"] = frame({
  title: "A tidy site structure under a magnifying glass with rising bars",
  label: "STAGE · SEO",
  accent: C.cyan,
  glowAt: [300, 180],
  style: `.ln{stroke-dasharray:200;stroke-dashoffset:200;animation:ln 4s ease-in-out infinite}@keyframes ln{0%{stroke-dashoffset:200}35%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:200}}
.rb{transform-box:fill-box;transform-origin:50% 100%;animation:rb 4s cubic-bezier(.22,1,.36,1) infinite}@keyframes rb{0%{transform:scaleY(.2)}40%,90%{transform:scaleY(1)}100%{transform:scaleY(.2)}}`,
  body: `${[
    [300, 100, 220, 180], [300, 100, 300, 180], [300, 100, 380, 180],
    [220, 180, 180, 260], [220, 180, 250, 260], [380, 180, 350, 260], [380, 180, 420, 260],
  ]
    .map(([a, b, c, d]) => `<line class="ln" x1="${a}" y1="${b + 16}" x2="${c}" y2="${d - 14}" stroke="${C.cyan}" stroke-opacity=".7" stroke-width="2"/>`)
    .join("")}
<rect x="268" y="84" width="64" height="32" rx="8" fill="${C.cyan}"/>
${[220, 300, 380].map((x) => `<rect x="${x - 28}" y="166" width="56" height="28" rx="7" fill="${C.panel2}" stroke="${C.cyan}" stroke-width="1.5"/>`).join("")}
${[180, 250, 350, 420].map((x) => `<rect x="${x - 22}" y="246" width="44" height="24" rx="6" fill="${C.violet}" opacity=".85"/>`).join("")}
<g class="fl"><circle cx="470" cy="140" r="46" fill="${C.cyan}" fill-opacity=".1" stroke="${C.text}" stroke-width="7"/><line x1="503" y1="173" x2="540" y2="210" stroke="${C.text}" stroke-width="12" stroke-linecap="round"/><path d="M450 128 a24 24 0 0 1 22 -12" fill="none" stroke="${C.text}" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/></g>
<g transform="translate(70 0)">${[40, 64, 92]
    .map((h, i) => `<rect class="rb" x="${i * 26}" y="${300 - h}" width="18" height="${h}" rx="4" fill="${i === 2 ? C.neon : C.cyan}" style="animation-delay:${i * 0.15}s"/>`)
    .join("")}<path d="M-4 220 l26 -20 l26 8 l26 -26" fill="none" stroke="${C.neon}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`,
});

// 8. Smart Media Optimizer: a heavy image squeezed into a light WebP.
art["case-plugin"] = frame({
  title: "A large image compressed into a small WebP file",
  label: "SIDE QUEST · PLUGIN",
  accent: C.violet,
  glowAt: [320, 190],
  style: `.gr{transform-origin:320px 190px;animation:gr 4s linear infinite}@keyframes gr{to{transform:rotate(360deg)}}
.pg{transform-box:fill-box;transform-origin:0 50%;animation:pg 3s cubic-bezier(.22,1,.36,1) infinite}@keyframes pg{0%{transform:scaleX(.05)}70%,100%{transform:scaleX(1)}}`,
  body: `${(() => {
    const pic = (x, y, s, stroke) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="${s / 10}" fill="${C.panel2}" stroke="${stroke}" stroke-width="2.5"/>
<circle cx="${x + s * 0.7}" cy="${y + s * 0.3}" r="${s * 0.1}" fill="${C.amber}"/>
<path d="M${x + s * 0.08} ${y + s * 0.86} L${x + s * 0.36} ${y + s * 0.46} L${x + s * 0.56} ${y + s * 0.7} L${x + s * 0.7} ${y + s * 0.56} L${x + s * 0.92} ${y + s * 0.86} Z" fill="${C.cyan}" opacity=".85"/>`;
    const gear = Array.from({ length: 8 }, (_, i) => `<rect x="-6" y="-36" width="12" height="14" rx="3" fill="${C.violet}" transform="rotate(${i * 45})"/>`).join("");
    return `${pic(90, 100, 160, C.line)}
<rect x="100" y="270" width="64" height="22" rx="6" fill="${C.red}"/><text x="132" y="286" text-anchor="middle" font-family="${MONO}" font-size="12" font-weight="700" fill="${C.bg}">JPG</text>
<g class="gr"><g transform="translate(320 190)">${gear}<circle r="26" fill="${C.violet}"/><circle r="11" fill="${C.bg}"/></g></g>
<path d="M266 190 h-6 M380 190 h-6" stroke="${C.muted}" stroke-width="3"/>
<g class="fl">${pic(420, 140, 104, C.neon)}</g>
<rect x="430" y="262" width="76" height="22" rx="6" fill="${C.neon}"/><text x="468" y="278" text-anchor="middle" font-family="${MONO}" font-size="12" font-weight="700" fill="${C.bg}">WEBP</text>
<rect x="190" y="320" width="260" height="10" rx="5" fill="${C.panel2}"/>
<rect class="pg" x="190" y="320" width="260" height="10" rx="5" fill="url(#g)"/>`;
  })()}`,
});

// 9. PerfPilot: a score ring filling up, a little plane circling it, fixes ranked on the side.
{
  const cx = 300, cy = 200, r = 92;
  const circ = 2 * Math.PI * r;
  art["project-perfpilot"] = frame({
    title: "PerfPilot: a speed score ring with a plane flying around it and a ranked list of fixes",
    label: "SIDE QUEST · PERFPILOT",
    accent: C.neon,
    glowAt: [300, 200],
    style: `.ring{stroke-dasharray:${circ.toFixed(1)};animation:ring 4s cubic-bezier(.22,1,.36,1) infinite}@keyframes ring{0%{stroke-dashoffset:${circ.toFixed(1)}}45%,90%{stroke-dashoffset:${(circ * 0.08).toFixed(1)}}100%{stroke-dashoffset:${circ.toFixed(1)}}}
.orb{transform-origin:${cx}px ${cy}px;animation:orb 6s linear infinite}@keyframes orb{to{transform:rotate(360deg)}}`,
    body: `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.panel2}" stroke-width="18"/>
<circle class="ring" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#g)" stroke-width="18" stroke-linecap="round" transform="rotate(-90 ${cx} ${cy})"/>
<circle cx="${cx}" cy="${cy}" r="62" fill="${C.panel}"/>
<path d="M${cx - 34} ${cy + 6} L${cx + 36} ${cy - 22} L${cx + 6} ${cy + 30} L${cx - 2} ${cy + 10} Z" fill="${C.text}"/><path d="M${cx - 2} ${cy + 10} L${cx + 36} ${cy - 22}" stroke="${C.bg}" stroke-width="2"/>
<g class="orb"><circle cx="${cx}" cy="${cy - r - 26}" r="4" fill="${C.cyan}"/><circle cx="${cx - 14}" cy="${cy - r - 24}" r="2.5" fill="${C.cyan}" opacity=".6"/><circle cx="${cx - 26}" cy="${cy - r - 20}" r="1.5" fill="${C.cyan}" opacity=".35"/></g>
<g transform="translate(436 116)">${[150, 110, 76]
      .map(
        (w, i) => `<g transform="translate(0 ${i * 58})"><rect width="164" height="44" rx="10" fill="${C.panel}" stroke="${i === 0 ? C.neon : C.line}" stroke-width="1.5"/>
<circle cx="22" cy="22" r="12" fill="${i === 0 ? C.neon : C.panel2}"/><text x="22" y="27" text-anchor="middle" font-family="${MONO}" font-size="13" font-weight="700" fill="${i === 0 ? C.bg : C.muted}">${i + 1}</text>
<rect x="44" y="14" width="${w * 0.7}" height="7" rx="3.5" fill="${C.text}" opacity=".8"/><rect x="44" y="26" width="${w * 0.45}" height="6" rx="3" fill="${C.muted}" opacity=".5"/></g>`,
      )
      .join("")}</g>
<g transform="translate(70 140)" fill="none" stroke="${C.muted}" stroke-width="3"><rect width="40" height="68" rx="8"/><rect x="0" y="96" width="76" height="50" rx="6"/><path d="M-8 154 h92"/></g>
<circle cx="90" cy="200" r="4" fill="${C.neon}" class="pu"/>`,
  });
}

// 10. Nexa AI: a chat widget answering, with a lead captured.
art["project-nexa"] = frame({
  title: "Nexa AI: a website chat window answering a visitor and capturing a lead",
  label: "SIDE QUEST · NEXA AI",
  accent: C.violet,
  glowAt: [320, 200],
  style: `.dt{animation:dt 1.2s ease-in-out infinite}@keyframes dt{0%,100%{opacity:.25;transform:translateY(0)}50%{opacity:1;transform:translateY(-3px)}}
.ld{animation:ld 4.5s cubic-bezier(.22,1,.36,1) infinite}@keyframes ld{0%,30%{transform:translateX(40px);opacity:0}45%,92%{transform:translateX(0);opacity:1}100%{opacity:0}}
.sp{transform-box:fill-box;transform-origin:center;animation:sp 5s linear infinite}@keyframes sp{to{transform:rotate(360deg)}}`,
  body: `<rect x="150" y="56" width="300" height="276" rx="18" fill="${C.panel}" stroke="${C.line}" stroke-width="1.5"/>
<rect x="150" y="56" width="300" height="50" rx="18" fill="${C.panel2}"/><rect x="150" y="88" width="300" height="18" fill="${C.panel2}"/>
<circle cx="180" cy="81" r="15" fill="url(#g)"/><path class="sp" d="M180 70 L183 78 L191 81 L183 84 L180 92 L177 84 L169 81 L177 78 Z" fill="${C.bg}"/>
<rect x="204" y="72" width="70" height="8" rx="4" fill="${C.text}" opacity=".85"/><circle cx="210" cy="90" r="3.5" fill="${C.neon}"/><rect x="218" y="87" width="40" height="6" rx="3" fill="${C.muted}" opacity=".6"/>
<rect x="168" y="124" width="170" height="44" rx="14" fill="${C.panel2}"/><rect x="182" y="136" width="130" height="7" rx="3.5" fill="${C.text}" opacity=".7"/><rect x="182" y="150" width="96" height="7" rx="3.5" fill="${C.text}" opacity=".45"/>
<rect x="290" y="182" width="142" height="36" rx="14" fill="url(#g)"/><rect x="304" y="196" width="110" height="7" rx="3.5" fill="${C.bg}" opacity=".55"/>
<rect x="168" y="232" width="86" height="34" rx="14" fill="${C.panel2}"/>
${[0, 1, 2].map((i) => `<circle class="dt" cx="${190 + i * 20}" cy="249" r="5" fill="${C.violet}" style="animation-delay:${i * 0.18}s"/>`).join("")}
<rect x="168" y="290" width="264" height="28" rx="14" fill="${C.bg2}" stroke="${C.line}"/><circle cx="416" cy="304" r="9" fill="${C.violet}"/>
<g class="ld"><rect x="404" y="226" width="150" height="62" rx="12" fill="${C.panel}" stroke="${C.neon}" stroke-width="2"/>
<circle cx="428" cy="257" r="13" fill="${C.neon}"/><path d="M421 257 l5 5 l9 -10" fill="none" stroke="${C.bg}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<text x="450" y="252" font-family="${MONO}" font-size="11" font-weight="700" letter-spacing="1.5" fill="${C.neon}">NEW LEAD</text><rect x="450" y="262" width="80" height="6" rx="3" fill="${C.muted}" opacity=".6"/></g>
<g class="fl" style="animation-delay:-1s"><path d="M520 96 L526 112 L542 118 L526 124 L520 140 L514 124 L498 118 L514 112 Z" fill="${C.cyan}"/><path d="M92 220 L96 230 L106 234 L96 238 L92 248 L88 238 L78 234 L88 230 Z" fill="${C.violet}"/></g>`,
});

// 11. The player card: a pixel-art developer behind a laptop.
{
  const P = {
    H: "#16203a", h: "#2f4677", S: "#c98b5e", s: "#a56c45", E: "#060b16", M: "#6e3f27",
    W: "#e9f1fd", B: "#a78bfa", b: "#7c5fe0", C: "#2fd6f0", L: "#98aac6", l: "#2a3a5e", G: "#3fd38a",
  };
  const map = [
    "......HHHHHHHH......",
    "....HHHHHHHHHHHH....",
    "...HHHhhHHHHHhHHH...",
    "...HHHHHHHHHHHHHH...",
    "...HHSSSSSSSSSSHH...",
    "...HSSSSSSSSSSSSH...",
    "...HSSWESSSSWESSH...",
    "..sSSSEESSSSEESSSs..",
    "...SSSSSSSSSSSSSS...",
    "...SSSSMSSSSMSSSS...",
    "...sSSSSMMMMSSSSs...",
    "....sSSSSSSSSSSs....",
    ".......sSSSSs.......",
    "....BBBBCSSCBBBB....",
    "..BBBBBBBCCBBBBBBB..",
    ".BBBBBBBBBBBBBBBBBB.",
    ".BBLLLLLLLLLLLLLLBB.",
    ".BBLllllllllllllLBB.",
    ".bBLlllllGGlllllLBb.",
    ".bBLllllllllllllLBb.",
    ".bBLLLLLLLLLLLLLLBb.",
    "..LLLLLLLLLLLLLLLL..",
  ];
  const px = 12;
  let rects = "";
  map.forEach((row, y) => {
    if (row.length !== 20) throw new Error(`player row ${y} is ${row.length} wide`);
    // Merge runs of the same colour into one rectangle: smaller file, no seams.
    for (let x = 0; x < row.length; ) {
      const ch = row[x];
      let n = 1;
      while (row[x + n] === ch) n++;
      if (ch !== ".") {
        const cls = ch === "E" ? ' class="eye"' : ch === "G" ? ' class="pu"' : "";
        rects += `<rect${cls} x="${x * px}" y="${y * px}" width="${n * px}" height="${px}" fill="${P[ch]}"/>`;
      }
      x += n;
    }
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 380" width="320" height="380" role="img" aria-label="Pixel-art avatar of Saif at his laptop">
<title>Pixel-art avatar of Saif at his laptop</title>
<defs><radialGradient id="gl" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="${C.violet}" stop-opacity=".35"/><stop offset="1" stop-color="${C.violet}" stop-opacity="0"/></radialGradient>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.neon}"/><stop offset=".5" stop-color="${C.cyan}"/><stop offset="1" stop-color="${C.violet}"/></linearGradient>
<pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="rgba(146,178,222,.08)"/></pattern></defs>
<style>${baseStyle}
.bob{animation:bob 1.2s steps(2) infinite}@keyframes bob{50%{transform:translateY(4px)}}
.eye{animation:eye 4s steps(1) infinite}@keyframes eye{0%,92%{opacity:1}94%,98%{opacity:0}}</style>
<rect width="320" height="380" rx="20" fill="${C.panel}"/>
<rect width="320" height="380" rx="20" fill="url(#grid)"/>
<rect width="320" height="380" rx="20" fill="url(#gl)"/>
<text x="24" y="38" font-family="${MONO}" font-size="12" font-weight="700" letter-spacing="2.5" fill="${C.neon}">PLAYER 1</text>
<text x="296" y="38" text-anchor="end" font-family="${MONO}" font-size="12" letter-spacing="2" fill="${C.muted}">LV. DEV</text>
<rect x="40" y="56" width="10" height="10" fill="${C.amber}" class="tw"/><rect x="272" y="88" width="8" height="8" fill="${C.cyan}" class="tw" style="animation-delay:.8s"/><rect x="260" y="200" width="6" height="6" fill="${C.neon}" class="tw" style="animation-delay:1.5s"/>
<g class="bob"><g transform="translate(40 58)" shape-rendering="crispEdges">${rects}</g></g>
<rect x="24" y="334" width="36" height="12" rx="3" fill="${C.red}"/><text x="42" y="344" text-anchor="middle" font-family="${MONO}" font-size="9" font-weight="700" fill="${C.bg}">HP</text>
<rect x="66" y="334" width="230" height="12" rx="6" fill="${C.bg2}"/><rect x="66" y="334" width="210" height="12" rx="6" fill="${C.red}"/>
<rect x="24" y="352" width="36" height="12" rx="3" fill="${C.neon}"/><text x="42" y="362" text-anchor="middle" font-family="${MONO}" font-size="9" font-weight="700" fill="${C.bg}">XP</text>
<rect x="66" y="352" width="230" height="12" rx="6" fill="${C.bg2}"/><rect x="66" y="352" width="168" height="12" rx="6" fill="url(#g)"/>
</svg>`;
  art["player"] = svg;
  // Kept for the social share picture, which places the sprite itself.
  art.__sprite = rects;
}

// 12. The picture shown when the site is shared (public/og.png is a 1200x630 screenshot of og.svg).
{
  const sprite = art.__sprite;
  delete art.__sprite;
  let floor = "";
  for (let x = -600; x <= 1800; x += 100) floor += `<line x1="600" y1="380" x2="${x}" y2="630"/>`;
  [450, 480, 520, 575].forEach((y) => (floor += `<line x1="0" y1="${y}" x2="1200" y2="${y}"/>`));
  art["og"] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1830"/><stop offset="1" stop-color="${C.bg}"/></linearGradient>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.neon}"/><stop offset=".5" stop-color="${C.cyan}"/><stop offset="1" stop-color="${C.violet}"/></linearGradient>
<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.cyan}" stop-opacity="0"/><stop offset="1" stop-color="${C.cyan}" stop-opacity=".35"/></linearGradient>
<radialGradient id="gl" cx=".78" cy=".45" r=".5"><stop offset="0" stop-color="${C.violet}" stop-opacity=".4"/><stop offset="1" stop-color="${C.violet}" stop-opacity="0"/></radialGradient>
<clipPath id="fc"><rect x="0" y="430" width="1200" height="200"/></clipPath></defs>
<rect width="1200" height="630" fill="url(#bg)"/><g clip-path="url(#fc)" stroke="url(#fade)">${floor}</g><rect width="1200" height="630" fill="url(#gl)"/>
<text x="80" y="120" font-family="${MONO}" font-size="22" font-weight="700" letter-spacing="5" fill="${C.neon}">PLAYER 1 · READY</text>
<text x="80" y="210" font-family="Schibsted Grotesk Variable, Arial, sans-serif" font-size="84" font-weight="800" fill="${C.text}">Saif Ali</text>
<text x="80" y="268" font-family="Schibsted Grotesk Variable, Arial, sans-serif" font-size="34" font-weight="600" fill="${C.muted}">Web Developer &amp; Technical SEO</text>
<rect x="80" y="300" width="460" height="8" rx="4" fill="url(#g)"/>
<text x="80" y="370" font-family="Schibsted Grotesk Variable, Arial, sans-serif" font-size="28" fill="${C.text}">Fast websites · SEO · Conversion tracking</text>
<g transform="translate(790 110) scale(1.5)" shape-rendering="crispEdges">${sprite}</g>
</svg>`;
}

for (const [name, svg] of Object.entries(art)) {
  const min = svg.replace(/\n\s*/g, "\n").trim();
  writeFileSync(join(OUT, `${name}.svg`), min + "\n");
  console.log(`${name}.svg  ${(Buffer.byteLength(min) / 1024).toFixed(1)} KB`);
}
