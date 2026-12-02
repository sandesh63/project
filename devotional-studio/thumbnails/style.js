// Shared thumbnail style (copied from thumbs.js, the Tulasi set): titles, tags, rays, bolts, defs.
// ---------- shared pieces of the channel's thumbnail style ----------
const DEFS = `<defs>
  <linearGradient id="tGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c2"/><stop offset=".45" stop-color="#ffd23f"/><stop offset="1" stop-color="#ff8a00"/></linearGradient>
  <linearGradient id="tFire" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe14d"/><stop offset=".5" stop-color="#ff6a00"/><stop offset="1" stop-color="#e0002a"/></linearGradient>
  <linearGradient id="tBlue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6fbff"/><stop offset=".5" stop-color="#5fd8ff"/><stop offset="1" stop-color="#2a6bff"/></linearGradient>
  <linearGradient id="tPink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0fa"/><stop offset=".5" stop-color="#ff7ad9"/><stop offset="1" stop-color="#c2189b"/></linearGradient>
  <linearGradient id="tGreen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4ffd6"/><stop offset=".5" stop-color="#8cff5a"/><stop offset="1" stop-color="#17a84a"/></linearGradient>
  <linearGradient id="tStone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f2f2"/><stop offset=".55" stop-color="#9a9aa4"/><stop offset="1" stop-color="#4a4a56"/></linearGradient>
  <radialGradient id="tVig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>
  <linearGradient id="tBotFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></linearGradient>
  <linearGradient id="tTopFade" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".75"/></linearGradient>
  <filter id="tGlow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="tSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter>
  <filter id="tStoneF"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="1.1" intercept=".05"/><feFuncG type="linear" slope="1.1" intercept=".05"/><feFuncB type="linear" slope="1.15" intercept=".08"/></feComponentTransfer></filter>
</defs>`;

const FONT = { impact: "'Anton', Impact, sans-serif", indian: "'Yatra One', serif", title: "'Cinzel Decorative', serif", hand: "'Kalam', cursive", round: "'Baloo 2', sans-serif" };

// chunky outlined title: hard offset shadow + thick dark stroke + gradient fill (+ optional glow)
function T(str, x, y, size, fill, o = {}) {
  const f = o.font || FONT.impact, anchor = o.anchor || 'middle', sw = o.sw || size * .13, rot = o.rot ? ` rotate(${o.rot} ${x} ${y})` : '';
  const ls = o.ls != null ? o.ls : 1, stroke = o.stroke || '#16040a', w = o.weight || 400;
  const base = `x="${x}" y="${y}" font-family="${f}" font-weight="${w}" font-size="${size}" text-anchor="${anchor}" letter-spacing="${ls}"`;
  return `<g transform="${rot}">
    ${o.glow ? `<text ${base} fill="${o.glow}" stroke="${o.glow}" stroke-width="${sw * 2.2}" filter="url(#tSoft)" opacity=".85">${str}</text>` : ''}
    <text ${base} transform="translate(${size * .05},${size * .07})" fill="#000" stroke="#000" stroke-width="${sw}" stroke-linejoin="round" opacity=".75">${str}</text>
    <text ${base} fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" style="paint-order:stroke">${str}</text>
  </g>`;
}
// slanted colour ribbon with a word on it
function tag(str, x, y, size, bg, fg = '#fff', o = {}) {
  const w = o.w || str.length * size * .62 + size * 1.2, h = size * 1.45, rot = o.rot || -4;
  return `<g transform="translate(${x},${y}) rotate(${rot})">
    <rect x="${-w / 2 + 6}" y="${-h / 2 + 8}" width="${w}" height="${h}" rx="${h * .18}" fill="#000" opacity=".55"/>
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${h * .18}" fill="${bg}" stroke="#fff" stroke-width="${size * .09}"/>
    <text y="${size * .36}" text-anchor="middle" font-family="${o.font || FONT.round}" font-weight="800" font-size="${size}" fill="${fg}" letter-spacing="1">${str}</text>
  </g>`;
}
function rays(cx, cy, n, r, col, op = .35, rot = 0) {
  let s = '';
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + rot, b = a + Math.PI / n * .55;
    s += `M${cx} ${cy} L${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)} L${(cx + Math.cos(b) * r).toFixed(1)} ${(cy + Math.sin(b) * r).toFixed(1)}Z`; }
  return `<path d="${s}" fill="${col}" opacity="${op}"/>`;
}
// jagged lightning-style split line from (x1,y1) to (x2,y2)
function bolt(x1, y1, x2, y2, n, amp, col, w) {
  let pts = [];
  for (let i = 0; i <= n; i++) { const k = i / n; pts.push([x1 + (x2 - x1) * k + (i % 2 ? amp : -amp) * (i && i < n ? 1 : 0), y1 + (y2 - y1) * k]); }
  const d = 'M' + pts.map(p => p.map(v => v.toFixed(0)).join(' ')).join(' L');
  return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w * 3}" opacity=".45" filter="url(#tSoft)"/><path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linejoin="miter"/>`;
}
function zig(x1, y1, x2, y2, n, amp) { // polygon edge points (for clipping a split)
  const pts = []; for (let i = 0; i <= n; i++) { const k = i / n; pts.push([x1 + (x2 - x1) * k + (i % 2 ? amp : -amp) * (i && i < n ? 1 : 0), y1 + (y2 - y1) * k]); }
  return pts;
}
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${DEFS}${body}</svg>`;
const L = (body) => svg(1280, 720, body);
const V = (body) => svg(1080, 1920, body);

module.exports = { DEFS, FONT, T, tag, rays, bolt, zig, svg, L, V };
