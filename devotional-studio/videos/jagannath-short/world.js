// Jagannath story — sets. World units: 1920 × 1080 frame, vertical camera shows x 960 ± 303 at zoom 1.
// Every set is drawn oversized (x −900 … 2820, y −900 … 1980) so the camera can push and pan without black edges.
const A = require('../../engine/art.js');
const N = require('../../engine/anim.js');
const J = require('./chars.js');
const { clamp, lerp, noise } = N;
const INK = '#2a1a10';

const BG = (fill, op = 1) => `<rect x="-900" y="-900" width="3720" height="2880" fill="${fill}" opacity="${op}"/>`;
const rr = (seed) => A.rng(seed);

const defs = `<defs>
  <linearGradient id="skyDawnP" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a6a"/><stop offset=".35" stop-color="#b8507a"/><stop offset=".62" stop-color="#f59a4a"/><stop offset=".8" stop-color="#ffd27a"/><stop offset="1" stop-color="#ffe9b0"/></linearGradient>
  <linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a78c8"/><stop offset=".6" stop-color="#9cc4ec"/><stop offset="1" stop-color="#f6e6c4"/></linearGradient>
  <linearGradient id="skyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141a4a"/><stop offset=".45" stop-color="#5a2a5a"/><stop offset=".75" stop-color="#d8603a"/><stop offset="1" stop-color="#ffb05a"/></linearGradient>
  <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050822"/><stop offset=".7" stop-color="#1c1d52"/><stop offset="1" stop-color="#3a2a4a"/></linearGradient>
  <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6aa8"/><stop offset="1" stop-color="#1a3060"/></linearGradient>
  <linearGradient id="seaDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e08a5a"/><stop offset=".3" stop-color="#7a4a6a"/><stop offset="1" stop-color="#1a1a40"/></linearGradient>
  <linearGradient id="stoneW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff4e0"/><stop offset=".5" stop-color="#ead8b8"/><stop offset="1" stop-color="#a88a64"/></linearGradient>
  <linearGradient id="stoneWarm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8c89a"/><stop offset=".5" stop-color="#c8a070"/><stop offset="1" stop-color="#7a5a3a"/></linearGradient>
  <linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c89a6a"/><stop offset="1" stop-color="#6a4a2a"/></linearGradient>
  <linearGradient id="mudWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4a26"/><stop offset=".5" stop-color="#b8703a"/><stop offset="1" stop-color="#7a3e1e"/></linearGradient>
  <linearGradient id="mudWallN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a2a"/><stop offset=".55" stop-color="#5a3428"/><stop offset="1" stop-color="#2a160e"/></linearGradient>
  <linearGradient id="floorMud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3a1e"/><stop offset="1" stop-color="#2a140a"/></linearGradient>
  <linearGradient id="woodDoor" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5a2e14"/><stop offset=".5" stop-color="#8a4a22"/><stop offset="1" stop-color="#4a220e"/></linearGradient>
  <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa8c8"/><stop offset="1" stop-color="#1e4a6a"/></linearGradient>
  <linearGradient id="waterFall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f6ff" stop-opacity=".95"/><stop offset="1" stop-color="#9ad0f0" stop-opacity=".2"/></linearGradient>
  <linearGradient id="rathaRed" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a0e0c"/><stop offset=".3" stop-color="#d8302a"/><stop offset=".7" stop-color="#bd201b"/><stop offset="1" stop-color="#6a0a08"/></linearGradient>
  <linearGradient id="rathaYel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a8700e"/><stop offset=".3" stop-color="#ffd24a"/><stop offset=".7" stop-color="#f2b62a"/><stop offset="1" stop-color="#9a6008"/></linearGradient>
  <linearGradient id="rathaWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2a"/><stop offset="1" stop-color="#4a2a10"/></linearGradient>
  <linearGradient id="domeW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e8e4dc"/><stop offset="1" stop-color="#9a948a"/></linearGradient>
  <linearGradient id="chadar" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2aa060"/><stop offset=".6" stop-color="#127a40"/><stop offset="1" stop-color="#084a24"/></linearGradient>
  <linearGradient id="kadha" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3a12"/><stop offset="1" stop-color="#2a1004"/></linearGradient>
  <radialGradient id="sunDisc" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffbe6"/><stop offset=".5" stop-color="#ffe08a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
  <radialGradient id="warmPool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".75"/><stop offset=".5" stop-color="#ff9a3a" stop-opacity=".3"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
  <radialGradient id="moonPoolR" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#bcd2ff" stop-opacity=".55"/><stop offset="1" stop-color="#7f9ad8" stop-opacity="0"/></radialGradient>
  <linearGradient id="hazeL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe2b0" stop-opacity="0"/><stop offset="1" stop-color="#ffe2b0" stop-opacity=".55"/></linearGradient>
  <linearGradient id="shaft" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff2c8" stop-opacity="0"/></linearGradient>
  <pattern id="patta" width="60" height="40" patternUnits="userSpaceOnUse"><rect width="60" height="40" fill="#bd201b"/><path d="M0 20 Q 15 2 30 20 T 60 20" stroke="#f2c14e" stroke-width="3" fill="none"/><circle cx="15" cy="26" r="3" fill="#fff3d6"/><circle cx="45" cy="14" r="3" fill="#fff3d6"/><path d="M0 2 H60 M0 38 H60" stroke="#1a0a06" stroke-width="3"/></pattern>
  <pattern id="pattaG" width="48" height="36" patternUnits="userSpaceOnUse"><rect width="48" height="36" fill="#13784a"/><path d="M24 4 C 34 12 34 24 24 32 C 14 24 14 12 24 4Z" fill="#f2c14e" stroke="#1a0a06" stroke-width="1.4"/><circle cx="24" cy="18" r="3" fill="#bd201b"/><path d="M0 1 H48 M0 35 H48" stroke="#1a0a06" stroke-width="2"/></pattern>
  <pattern id="thatch" width="40" height="30" patternUnits="userSpaceOnUse"><rect width="40" height="30" fill="#6a4a1e"/><path d="M0 30 L 10 0 M10 30 L 20 0 M20 30 L 30 0 M30 30 L 40 0" stroke="#a0783a" stroke-width="3"/><path d="M5 30 L 15 0 M25 30 L 35 0" stroke="#3a2a10" stroke-width="1.5"/></pattern>
  <pattern id="tiles" width="36" height="22" patternUnits="userSpaceOnUse"><rect width="36" height="22" fill="#a8482a"/><path d="M0 22 Q 9 10 18 22 Q 27 10 36 22" fill="#c8603a" stroke="#5a2010" stroke-width="1.5"/></pattern>
  <pattern id="stripeRY" width="56" height="10" patternUnits="userSpaceOnUse"><rect width="28" height="10" fill="#c8241e"/><rect x="28" width="28" height="10" fill="#f2b62a"/></pattern>
  <pattern id="stripeRG" width="56" height="10" patternUnits="userSpaceOnUse"><rect width="28" height="10" fill="#c8241e"/><rect x="28" width="28" height="10" fill="#13784a"/></pattern>
</defs>`;

// ------------------------------------------------------------------ small props
const lampDiya = (x, y, s, t, seed = 1) => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-70 0 Q 0 46 70 0 Q 0 16 -70 0Z" fill="url(#goldV)" stroke="#7a4a10" stroke-width="2"/>
  <g transform="translate(40,-2) scale(1.6)">${A.flame(0, 0, 1, noise(t, seed) * 4)}</g></g>`;
const clayDiya = (x, y, s, t, seed = 1, lit = 1) => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-40 0 C -36 22 36 22 40 0 Q 0 10 -40 0Z" fill="#b8602a" stroke="#4a2008" stroke-width="2"/><path d="M30 -2 L 46 -8 L 40 4Z" fill="#b8602a" stroke="#4a2008" stroke-width="1.5"/>
  ${lit > 0 ? `<g opacity="${lit}" transform="translate(40,-6)">${A.flame(0, 0, .9, noise(t, seed) * 3)}</g>` : ''}</g>`;
const palm = (x, y, s, sway = 0, col = '#1a3a22') => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-10 0 C -6 -150 10 -300 30 -440 L 44 -440 C 26 -300 12 -150 12 0Z" fill="#5a3a1e" stroke="#2a1a0a" stroke-width="2"/>
  ${[...Array(9)].map((_, i) => `<path d="M-8 ${-40 - i * 44} L 14 ${-46 - i * 44}" stroke="#3a2410" stroke-width="2"/>`).join('')}
  <g transform="translate(37,-440) rotate(${sway})">${[...Array(9)].map((_, i) => { const a = -170 + i * 22; return `<g transform="rotate(${a})"><path d="M0 0 C 70 -20 150 -10 210 30 C 150 10 70 6 0 6Z" fill="${col}" stroke="#0a1a0e" stroke-width="1.5"/>${[...Array(7)].map((_, k) => `<path d="M${30 + k * 24} ${-6 + k * 2} l 10 ${18 + k}" stroke="${col}" stroke-width="5"/>`).join('')}</g>`; }).join('')}
  <circle cx="-6" cy="10" r="10" fill="#6a4a1e"/><circle cx="8" cy="14" r="10" fill="#7a5a26"/></g></g>`;
const bell = (x, y, s, t) => `<g transform="translate(${x},${y}) rotate(${Math.sin(t * 2.2) * 5}) scale(${s})"><path d="M0 0 L 0 60" stroke="url(#gold)" stroke-width="4"/><path d="M-30 110 C -30 70 -20 60 0 60 C 20 60 30 70 30 110Z" fill="url(#goldV)" stroke="#7a4a10" stroke-width="2"/><ellipse cx="0" cy="110" rx="34" ry="7" fill="url(#gold)" stroke="#7a4a10"/><circle cx="0" cy="120" r="6" fill="#7a4a10"/></g>`;
// hanging marigold toran across the top of a frame (foreground richness)
const toran = (y, t, x0 = 560, x1 = 1360, sag = 60) => `${J.garland(x0, y, x1, y, sag + Math.sin(t * 1.3) * 4, 14, 3)}
  ${[...Array(9)].map((_, i) => { const x = x0 + (x1 - x0) * i / 8, yy = y + Math.sin(i / 8 * Math.PI) * sag; return `<g transform="translate(${x},${yy}) rotate(${Math.sin(t * 1.5 + i) * 4})">${J.garland(0, 0, 0, 90, 0, 9, i, ['#f39a1e', '#d9600f', '#fff3d6'])}<path d="M-12 100 L 0 130 L 12 100Z" fill="#13784a"/></g>`; }).join('')}`;
const flag = (x, y, s, t, c1 = '#c8241e', c2 = '#f2b62a') => { const w = (k) => Math.sin(t * 6 + k) * 10;
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0 L 0 -150" stroke="#5a3a1e" stroke-width="5"/>
  <path d="M0 -150 C 40 ${-150 + w(0)} 90 ${-140 + w(1)} 150 ${-120 + w(2)} C 100 ${-110 + w(1)} 50 ${-104 + w(0)} 0 -96Z" fill="${c1}" stroke="#4a0a08" stroke-width="2"/>
  <path d="M0 -122 C 40 ${-122 + w(0) * .6} 80 ${-118 + w(1) * .6} 110 ${-114 + w(2) * .6}" stroke="${c2}" stroke-width="7" fill="none"/></g>`; };
const nilaChakra = (x, y, s, t) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="44" fill="none" stroke="#5a6a8a" stroke-width="9"/><circle r="44" fill="none" stroke="#c8d4ea" stroke-width="2.4"/>
  ${[...Array(8)].map((_, i) => `<path transform="rotate(${i * 22.5})" d="M0 -40 L 0 40" stroke="#6a7a9a" stroke-width="5"/>`).join('')}<circle r="10" fill="#8a9aba" stroke="#3a4a6a" stroke-width="2"/></g>`;
const stars = (seed, n = 160, h = 700) => { const r = rr(seed); let o = ''; for (let i = 0; i < n; i++) o += `<circle cx="${-400 + r() * 2720}" cy="${-400 + r() * (h + 400)}" r="${r() * 1.8 + .3}" fill="#fff" opacity="${r() * .8 + .15}"/>`; return o; };
const clouds = (y, seed, col = '#fff', op = .8, sp = 0) => { const r = rr(seed); return [...Array(12)].map(() => `<ellipse cx="${-300 + ((r() * 2500 + sp) % 2600)}" cy="${y + r() * 90}" rx="${90 + r() * 140}" ry="${30 + r() * 30}" fill="${col}" opacity="${op}"/>`).join(''); };
const rays = (cx, cy, n, t, op = .12, len = 1400) => `<g transform="translate(${cx},${cy})">${[...Array(n)].map((_, i) => `<path transform="rotate(${i * 360 / n + t * 3})" d="M0 -40 L 18 ${-len} L -18 ${-len}Z" fill="#fff2c0" opacity="${i % 2 ? op * .5 : op}"/>`).join('')}</g>`;
const shafts = (x, y, ang, n, t, op = .35) => `<g transform="translate(${x},${y}) rotate(${ang})">${[...Array(n)].map((_, i) => `<rect x="${i * 70 - n * 35}" y="0" width="${36 + (i % 3) * 18}" height="1400" fill="url(#shaft)" opacity="${op * (.6 + .4 * Math.sin(t * .8 + i * 1.7))}"/>`).join('')}</g>`;

// procedural crowd: rows of devotees, raised hands at times, warm clothes. depth k 0 (far) … 1 (near)
function crowd(seed, y, x0, x1, k, t, { hands = .4, dim = 0, density = 1 } = {}) {
  const r = rr(seed); let o = ''; const sp = (14 + k * 40) / density;
  const cols = ['#f2b62a', '#c8241e', '#fff3d6', '#e07818', '#13784a', '#d8608a', '#fffaf0', '#2a6ab8'];
  for (let x = x0; x < x1; x += sp * (.7 + r() * .6)) {
    const h = (40 + k * 120) * (.85 + r() * .3), w = h * .36, yy = y + r() * 10 * (1 + k), c = cols[Math.floor(r() * cols.length)], skin = r() < .5 ? '#8a5634' : '#6a3e24';
    const up = r() < hands, wave = Math.sin(t * 3 + x * .07) * h * .06;
    o += `<g transform="translate(${x},${yy})">
      ${up ? `<path d="M${-w * .4} ${-h * .78} L ${-w * .7} ${-h * 1.12 + wave} M${w * .4} ${-h * .78} L ${w * .7} ${-h * 1.12 - wave}" stroke="${skin}" stroke-width="${w * .22}" stroke-linecap="round"/>` : ''}
      <path d="M${-w / 2} 0 C ${-w / 2} ${-h * .5} ${-w * .45} ${-h * .78} 0 ${-h * .8} C ${w * .45} ${-h * .78} ${w / 2} ${-h * .5} ${w / 2} 0Z" fill="${c}"/>
      <circle cy="${-h * .88}" r="${w * .32}" fill="${skin}"/>${r() < .4 ? `<path d="M${-w * .34} ${-h * .9} Q 0 ${-h * 1.06} ${w * .34} ${-h * .9}" fill="#1a0e08"/>` : ''}</g>`;
  }
  return `<g filter="${k < .3 ? 'url(#blur3)' : ''}">${o}${dim ? `<rect x="${x0}" y="${y - 200}" width="${x1 - x0}" height="260" fill="#1a1020" opacity="${dim}"/>` : ''}</g>`;
}

// ------------------------------------------------------------------ SHRI MANDIR, PURI (origin = ground at the gate, centre)
// rekha deula (curved tower) with ribs and amalaka, Nila Chakra and the flag; jagamohana in front; outer wall,
// Singhadwara (lion gate) with lions and the Aruna stambha. o.night: lamps glow along the walls.
function shriMandir(x, y, s, t, o = {}) {
  const lit = o.lit ?? 0; // 0 day → 1 lamps
  const ribs = (H, wb, wt, n, col) => [...Array(n)].map((_, i) => { const u = -1 + 2 * (i + .5) / n;
    return `<path d="M${u * wb} 0 C ${u * wb * 1.02} ${-H * .62} ${u * wt * 1.9} ${-H * .93} ${u * wt} ${-H}" stroke="${col}" stroke-width="3" fill="none" opacity=".55"/>`; }).join('');
  const rekha = (H, wb, wt) => `M${-wb} 0 L ${-wb} ${-H * .18} C ${-wb * 1.02} ${-H * .62} ${-wt * 1.9} ${-H * .93} ${-wt} ${-H} L ${wt} ${-H} C ${wt * 1.9} ${-H * .93} ${wb * 1.02} ${-H * .62} ${wb} ${-H * .18} L ${wb} 0Z`;
  const bands = (H, wb, wt, n) => [...Array(n)].map((_, i) => { const v = (i + 1) / (n + 1), yy = -H * .18 - (H * .82) * v, ww = lerp(wb, wt, Math.pow(v, 2.6)) * 1.01;
    return `<path d="M${-ww} ${yy} Q 0 ${yy + 6} ${ww} ${yy}" stroke="#8a6a4a" stroke-width="5" fill="none" opacity=".5"/>`; }).join('');
  const tower = (H, wb, wt) => `<path d="${rekha(H, wb, wt)}" fill="url(#stoneW)" stroke="${INK}" stroke-width="3"/>
    ${ribs(H, wb, wt, 9, '#a88a64')}${bands(H, wb, wt, 12)}
    <path d="M${wb * .25} 0 L ${wb * .25} ${-H * .18} C ${wb * .26} ${-H * .62} ${wt * .5} ${-H * .93} ${wt * .28} ${-H} L ${wt} ${-H} C ${wt * 1.9} ${-H * .93} ${wb * 1.02} ${-H * .62} ${wb} ${-H * .18} L ${wb} 0Z" fill="#5a3a2a" opacity=".22"/>
    <!-- amalaka, khapuri, kalasha, Nila Chakra, flag -->
    <ellipse cx="0" cy="${-H - 16}" rx="${wt * 1.5}" ry="22" fill="url(#stoneW)" stroke="${INK}" stroke-width="3"/>
    ${[...Array(14)].map((_, i) => `<path d="M${-wt * 1.5 + i * wt * 3 / 13} ${-H - 30} L ${-wt * 1.5 + i * wt * 3 / 13} ${-H - 2}" stroke="#8a6a4a" stroke-width="2.4"/>`).join('')}
    <path d="M${-wt * .8} ${-H - 36} Q 0 ${-H - 80} ${wt * .8} ${-H - 36}Z" fill="url(#stoneW)" stroke="${INK}" stroke-width="2.4"/>
    <path d="M-16 ${-H - 66} C -26 ${-H - 96} 26 ${-H - 96} 16 ${-H - 66}Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="2"/>
    ${nilaChakra(0, -H - 140, 1, t)}
    <path d="M0 ${-H - 184} L 0 ${-H - 330}" stroke="#4a3a2a" stroke-width="5"/>
    ${flag(0, -H - 180, 1.1, t, '#c8241e', '#f2b62a')}${flag(0, -H - 240, .8, t + 1, '#f2b62a', '#c8241e')}`;
  const pidha = (H, wb, n) => `${[...Array(n)].map((_, i) => { const y0 = -H * .3 - i * (H * .7 / n), w0 = wb * (1 - i / (n + 1.5));
      return `<path d="M${-w0 - 14} ${y0} L ${-w0 + 6} ${y0 - H * .7 / n + 4} L ${w0 - 6} ${y0 - H * .7 / n + 4} L ${w0 + 14} ${y0}Z" fill="url(#stoneW)" stroke="${INK}" stroke-width="2.4"/>
        <path d="M${w0 * .3} ${y0} L ${w0 * .32} ${y0 - H * .7 / n + 4} L ${w0 - 6} ${y0 - H * .7 / n + 4} L ${w0 + 14} ${y0}Z" fill="#5a3a2a" opacity=".2"/>`; }).join('')}
    <rect x="${-wb}" y="${-H * .3}" width="${wb * 2}" height="${H * .3}" fill="url(#stoneW)" stroke="${INK}" stroke-width="2.4"/>
    <path d="M${-wb * .5} ${-H * .985} C ${-wb * .5} ${-H * 1.12} ${wb * .5} ${-H * 1.12} ${wb * .5} ${-H * .985}Z" fill="url(#stoneW)" stroke="${INK}" stroke-width="2.4"/>
    <path d="M-12 ${-H * 1.08} C -20 ${-H * 1.14} 20 ${-H * 1.14} 12 ${-H * 1.08}Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="1.6"/>`;
  const lamps = lit > 0 ? [...Array(30)].map((_, i) => `<circle cx="${-560 + i * 38.6}" cy="-150" r="5" fill="#ffd27a" opacity="${lit * (.6 + .4 * Math.sin(t * 4 + i))}" filter="url(#glow)"/>`).join('') : '';
  const lion = (sx) => `<g transform="translate(${sx * 150},-10) scale(${sx},1)"><path d="M-40 0 L -40 -50 C -40 -90 -20 -110 0 -110 C 30 -110 44 -84 40 -50 L 40 0Z" fill="url(#stoneWarm)" stroke="${INK}" stroke-width="2.4"/>
    <circle cx="0" cy="-104" r="34" fill="#d8b080" stroke="${INK}" stroke-width="2.4"/>${[...Array(10)].map((_, i) => `<circle cx="${Math.cos(i * .63) * 34}" cy="${-104 + Math.sin(i * .63) * 34}" r="9" fill="#b8865a" stroke="${INK}" stroke-width="1.2"/>`).join('')}
    <circle cx="0" cy="-104" r="22" fill="#e8c090" stroke="${INK}" stroke-width="2"/><circle cx="-8" cy="-108" r="3" fill="${INK}"/><circle cx="8" cy="-108" r="3" fill="${INK}"/><path d="M-8 -94 Q 0 -88 8 -94" stroke="${INK}" stroke-width="2" fill="none"/></g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">
    <!-- bada deula (main tower) behind -->
    <g transform="translate(0,-170)">${tower(860, 220, 110)}</g>
    <!-- jagamohana in front, lower -->
    <g transform="translate(0,-150)">${pidha(470, 250, 8)}</g>
    <!-- outer wall (meghanada pacheri) -->
    <rect x="-900" y="-210" width="1800" height="210" fill="url(#stoneWarm)" stroke="${INK}" stroke-width="3"/>
    ${[...Array(45)].map((_, i) => `<path d="M${-900 + i * 40} -210 l 10 -22 h 20 l 10 22Z" fill="url(#stoneWarm)" stroke="${INK}" stroke-width="1.6"/>`).join('')}
    <path d="M-900 -150 H 900" stroke="#6a4a2a" stroke-width="3" opacity=".5"/>
    ${lamps}
    <!-- singhadwara -->
    <g transform="translate(0,0)">
      <rect x="-120" y="-300" width="240" height="300" fill="url(#stoneW)" stroke="${INK}" stroke-width="3"/>
      ${[...Array(5)].map((_, i) => `<path d="M${-140 + i * 10} ${-300 - i * 26} L ${140 - i * 10} ${-300 - i * 26} L ${126 - i * 10} ${-326 - i * 26} L ${-126 + i * 10} ${-326 - i * 26}Z" fill="url(#stoneW)" stroke="${INK}" stroke-width="2"/>`).join('')}
      <path d="M-30 -430 C -30 -470 30 -470 30 -430Z" fill="url(#stoneW)" stroke="${INK}" stroke-width="2"/>
      <path d="M-70 0 L -70 -170 C -70 -220 70 -220 70 -170 L 70 0Z" fill="${lit > .5 ? '#ffb347' : '#3a1a0e'}" stroke="${INK}" stroke-width="3"/>
      ${lit > 0 ? `<ellipse cx="0" cy="-90" rx="90" ry="110" fill="url(#warmPool)" opacity="${lit}"/>` : ''}
      <path d="M-70 -170 C -70 -220 70 -220 70 -170" stroke="url(#gold)" stroke-width="8" fill="none"/>
      ${lion(1)}${lion(-1)}
    </g>
    <!-- aruna stambha -->
    <g transform="translate(-330,0)"><rect x="-16" y="-420" width="32" height="400" fill="url(#stoneWarm)" stroke="${INK}" stroke-width="2.4"/>
      ${[...Array(16)].map((_, i) => `<path d="M-16 ${-40 - i * 24} H 16" stroke="#6a4a2a" stroke-width="1.6" opacity=".6"/>`).join('')}
      <rect x="-30" y="-30" width="60" height="30" fill="url(#stoneWarm)" stroke="${INK}" stroke-width="2"/><path d="M-26 -420 Q 0 -460 26 -420Z" fill="url(#stoneWarm)" stroke="${INK}" stroke-width="2"/>
      <path d="M-12 -470 C -18 -500 18 -500 12 -470 L 8 -440 L -8 -440Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="1.6"/></g>
  </g>`;
}

// ------------------------------------------------------------------ SNANA MANDAP (bathing platform) — origin = platform top centre
function snanaMandap(x, y, s, t, o = {}) {
  const pillars = [-700, -420, 420, 700].map(px => `<g transform="translate(${px},0)"><rect x="-26" y="-640" width="52" height="640" fill="url(#stoneW)" stroke="${INK}" stroke-width="3"/>
    ${[...Array(10)].map((_, i) => `<path d="M-26 ${-60 - i * 60} H 26" stroke="#8a6a4a" stroke-width="2" opacity=".5"/>`).join('')}
    <rect x="-40" y="-660" width="80" height="26" fill="url(#stoneW)" stroke="${INK}" stroke-width="2.4"/><rect x="-40" y="-26" width="80" height="26" fill="url(#stoneW)" stroke="${INK}" stroke-width="2.4"/></g>`).join('');
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-820 -700 L 820 -700 L 760 -660 L -760 -660Z" fill="url(#stoneW)" stroke="${INK}" stroke-width="3"/>
    <rect x="-800" y="-760" width="1600" height="60" fill="url(#patta)" stroke="${INK}" stroke-width="3"/>
    ${pillars}
    ${[...Array(9)].map((_, i) => bell(-640 + i * 160, -660, .6, t + i)).join('')}
    <rect x="-860" y="0" width="1720" height="120" fill="url(#stoneWarm)" stroke="${INK}" stroke-width="3"/>
    ${[...Array(12)].map((_, i) => `<path d="M${-860 + i * 143} 0 V 120" stroke="#6a4a2a" stroke-width="2" opacity=".5"/>`).join('')}
    <rect x="-860" y="0" width="1720" height="22" fill="url(#pattaG)"/>
  </g>`;
}
// water pouring from a pot held above: stream from (x,y0) down to y1, with splash
function pourStream(x, y0, y1, t, w = 22, op = 1) {
  const wob = (k) => Math.sin(t * 9 + k) * 3;
  let drops = ''; const r = rr(Math.floor(x));
  for (let i = 0; i < 26; i++) { const ph = (t * (1.6 + r()) + r()) % 1, a = r() * 6.28; drops += `<circle cx="${x + Math.cos(a) * 80 * ph}" cy="${y1 - Math.sin(a) * 40 * ph * (1 - ph) * 4 + 20 * ph}" r="${2 + r() * 3}" fill="#e8f6ff" opacity="${(1 - ph) * .9 * op}"/>`; }
  return `<g opacity="${op}"><path d="M${x - w / 2} ${y0} C ${x - w / 2 + wob(1)} ${(y0 + y1) / 2} ${x - w * .3 + wob(2)} ${y1 - 40} ${x - w * .2} ${y1} L ${x + w * .2} ${y1} C ${x + w * .3 + wob(3)} ${y1 - 40} ${x + w / 2 + wob(4)} ${(y0 + y1) / 2} ${x + w / 2} ${y0}Z" fill="url(#waterFall)"/>
    <path d="M${x - 3} ${y0 + 10} L ${x - 2 + wob(5)} ${y1 - 10}" stroke="#fff" stroke-width="3" opacity=".7"/>${drops}</g>`;
}
// golden pot (ghada)
const ghada = (x, y, s, tilt = 0) => `<g transform="translate(${x},${y}) rotate(${tilt}) scale(${s})">
  <path d="M-50 -30 C -70 20 -50 70 0 74 C 50 70 70 20 50 -30 Q 0 -44 -50 -30Z" fill="url(#potGold)" stroke="#6a3a0a" stroke-width="2.5"/>
  <path d="M-22 -36 L -26 -66 L 26 -66 L 22 -36Z" fill="url(#potGold)" stroke="#6a3a0a" stroke-width="2"/><ellipse cx="0" cy="-66" rx="30" ry="8" fill="#c8891f" stroke="#6a3a0a" stroke-width="2"/>
  <path d="M-52 10 Q 0 24 52 10" stroke="#bd201b" stroke-width="6" fill="none"/><path d="M-46 30 Q 0 42 46 30" stroke="#fff3d6" stroke-width="3" fill="none" stroke-dasharray="3 6"/>
  ${J.garland(-30, -40, 30, -40, 14, 6, 2)}</g>`;

// ------------------------------------------------------------------ TEMPLE DOORS (Anasara: doors close) — origin = threshold centre
function templeDoors(x, y, s, t, close = 0) {
  const leaf = (sx) => { const k = 1 - close * .0; const ox = sx * (1 - close) * 300;
    return `<g transform="translate(${ox},0)"><g transform="scale(${sx},1)">
      <rect x="0" y="-720" width="260" height="720" fill="url(#woodDoor)" stroke="${INK}" stroke-width="4"/>
      ${[0, 1, 2, 3].map(r => [0, 1].map(c => `<rect x="${24 + c * 118}" y="${-694 + r * 170}" width="96" height="150" rx="8" fill="none" stroke="#3a1a08" stroke-width="5"/><path d="M${72 + c * 118} ${-660 + r * 170} l 26 40 -26 40 -26 -40z" fill="url(#gold)" stroke="#7a4a10" stroke-width="1.6"/>`).join('')).join('')}
      ${[...Array(7)].map((_, r) => [...Array(4)].map((_, c) => `<circle cx="${30 + c * 66}" cy="${-700 + r * 112}" r="7" fill="url(#gold)" stroke="#7a4a10" stroke-width="1"/>`).join('')).join('')}
      <circle cx="236" cy="-360" r="22" fill="none" stroke="url(#gold)" stroke-width="7"/></g></g>`; };
  return `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-420" y="-900" width="840" height="900" fill="url(#stoneWarm)" stroke="${INK}" stroke-width="4"/>
    ${[...Array(14)].map((_, i) => `<path d="M-420 ${-60 - i * 60} H 420" stroke="#6a4a2a" stroke-width="2" opacity=".35"/>`).join('')}
    <path d="M-330 -720 L -330 -800 Q 0 -900 330 -800 L 330 -720Z" fill="url(#stoneW)" stroke="${INK}" stroke-width="3"/>
    <path d="M-120 -800 Q 0 -880 120 -800" stroke="url(#gold)" stroke-width="14" fill="none"/><path d="M0 -880 l 30 40 -30 40 -30 -40z" fill="url(#goldV)" stroke="#7a4a10" stroke-width="2"/><circle cx="0" cy="-840" r="10" fill="#d1261c"/>
    <rect x="-300" y="-740" width="600" height="740" fill="#0a0406"/>
    <ellipse cx="0" cy="-360" rx="${300 * (1 - close)}" ry="420" fill="url(#warmPool)" opacity="${1 - close}"/>
    <g opacity="${1 - close * .9}">${J.deity(0, -640, .55, { kind: 'jagannath', id: 'door', glow: .3, fan: false })}</g>
    ${leaf(-1)}${leaf(1)}
    <rect x="-340" y="-760" width="40" height="760" fill="url(#stoneW)" stroke="${INK}" stroke-width="3"/><rect x="300" y="-760" width="40" height="760" fill="url(#stoneW)" stroke="${INK}" stroke-width="3"/>
    <rect x="-360" y="-24" width="720" height="24" fill="url(#stoneW)" stroke="${INK}" stroke-width="3"/>
    ${toran(-760, t, -330, 330, 50)}
  </g>`;
}

// ------------------------------------------------------------------ KADHA (herbal decoction) — origin = bowl centre
function kadhaBowl(x, y, s, t, o = {}) {
  const steam = [...Array(5)].map((_, i) => { const ph = (t * .35 + i * .2) % 1; return `<path d="M${-60 + i * 30} ${-40 - ph * 300} c 20 -30 -20 -60 0 -90 c 20 -30 -20 -60 0 -90" stroke="#fff" stroke-width="${10 - ph * 6}" fill="none" opacity="${.35 * Math.sin(ph * Math.PI)}" stroke-linecap="round" filter="url(#blur3)"/>`; }).join('');
  const leaf = (lx, ly, a, sc = 1) => `<g transform="translate(${lx},${ly}) rotate(${a}) scale(${sc})"><path d="M0 0 C 14 -10 30 -10 40 0 C 30 10 14 10 0 0Z" fill="#2f7a3a" stroke="#123a18" stroke-width="1.4"/><path d="M0 0 L 40 0" stroke="#123a18" stroke-width="1"/></g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">
    <!-- banana leaf -->
    <path d="M-420 60 C -300 -10 300 -10 420 60 C 300 130 -300 130 -420 60Z" fill="#2a8a3a" stroke="#0e4a1a" stroke-width="3"/>
    ${[...Array(16)].map((_, i) => `<path d="M${-380 + i * 50} ${40} L ${-400 + i * 52} ${100}" stroke="#1a6a2a" stroke-width="2"/>`).join('')}<path d="M-420 60 H 420" stroke="#9ad08a" stroke-width="4"/>
    <!-- ginger, pepper, tulasi, clove -->
    <path d="M-330 50 c 20 -20 50 -10 60 -30 c 10 20 40 10 30 30 c -10 20 -70 20 -90 0z" fill="#d8b070" stroke="#6a4a20" stroke-width="2"/>
    ${[...Array(12)].map((_, i) => `<circle cx="${230 + (i % 4) * 14}" cy="${40 + Math.floor(i / 4) * 12}" r="5" fill="#2a1a10"/>`).join('')}
    ${leaf(-200, 70, -20)}${leaf(-170, 84, 10)}${leaf(160, 80, 200)}${leaf(130, 92, 170, .8)}
    <!-- brass bowl -->
    <path d="M-150 -20 C -150 60 -90 100 0 100 C 90 100 150 60 150 -20Z" fill="url(#potGold)" stroke="#6a3a0a" stroke-width="3"/>
    <ellipse cx="0" cy="-20" rx="150" ry="34" fill="url(#gold)" stroke="#6a3a0a" stroke-width="3"/>
    <ellipse cx="0" cy="-16" rx="132" ry="26" fill="url(#kadha)"/>
    <ellipse cx="-30" cy="-22" rx="40" ry="6" fill="#c8884a" opacity=".5"/>
    ${leaf(30, -20, -10, .6)}${leaf(-60, -14, 30, .5)}
    <path d="M-150 30 Q 0 70 150 30" stroke="#bd201b" stroke-width="5" fill="none"/>
    ${steam}
  </g>`;
}

// ------------------------------------------------------------------ HUT INTERIOR (Madhavdas' home) — whole frame
// ochre mud wall with a pattachitra band, thatch beams, small window, a little Jagannath pata painting, lamp niche.
function hutInterior(t, o = {}) {
  const night = o.night ?? 0, fl = noise(t, 9), win = o.window || 'day';
  return `${BG(night > .5 ? 'url(#mudWallN)' : 'url(#mudWall)')}
    <rect x="-900" y="-900" width="3720" height="660" fill="url(#thatch)"/>
    ${[...Array(9)].map((_, i) => `<rect x="${-700 + i * 420}" y="-260" width="40" height="40" fill="#3a2410" transform="rotate(0)"/>`).join('')}
    <rect x="-900" y="-260" width="3720" height="44" fill="#4a2e12" stroke="${INK}" stroke-width="3"/>
    <rect x="-900" y="-216" width="3720" height="70" fill="url(#patta)" opacity=".9"/>
    <!-- window -->
    <g transform="translate(1420,330)"><rect x="-130" y="-170" width="260" height="300" fill="${win === 'night' ? 'url(#skyNight)' : 'url(#skyDawnP)'}" stroke="${INK}" stroke-width="5"/>
      ${win === 'night' ? `<circle cx="40" cy="-80" r="30" fill="#f4f6ff"/>` : `<circle cx="20" cy="40" r="60" fill="url(#sunDisc)"/>`}
      ${palm(-60, 160, .35, Math.sin(t) * 3, win === 'night' ? '#0a1420' : '#1a3a22')}
      ${[-1, 0, 1].map(i => `<rect x="${i * 70 - 7}" y="-170" width="14" height="300" fill="#4a2e12" stroke="${INK}" stroke-width="2"/>`).join('')}
      <rect x="-150" y="130" width="300" height="26" fill="#5a3a1e" stroke="${INK}" stroke-width="3"/></g>
    ${win === 'night' ? '' : shafts(1420, 200, 28, 3, t, .28)}
    <!-- Jagannath pata painting on the wall -->
    <g transform="translate(520,280)"><rect x="-120" y="-150" width="240" height="300" fill="#f4e6c0" stroke="#3a1a08" stroke-width="6"/>
      <rect x="-108" y="-138" width="216" height="276" fill="url(#patta)" opacity=".9"/><rect x="-90" y="-120" width="180" height="240" fill="#f8ecd0"/>
      ${J.deity(0, -100, .17, { kind: 'jagannath', id: 'pata', halo: false })}</g>
    <!-- lamp niche -->
    <g transform="translate(960,420)"><path d="M-70 60 L -70 -40 Q 0 -110 70 -40 L 70 60Z" fill="#2a140a" stroke="#5a3418" stroke-width="5"/>
      <ellipse cx="0" cy="10" rx="${170 + fl * 6}" ry="${150 + fl * 6}" fill="url(#warmPool)" opacity="${.55 + night * .35}"/>${clayDiya(-10, 50, 1, t, 3)}</g>
    <!-- clay pots and a broom -->
    <g transform="translate(1180,860)"><path d="M-60 0 C -90 -60 -60 -130 0 -130 C 60 -130 90 -60 60 0Z" fill="#a8502a" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="-124" rx="34" ry="10" fill="#6a2a10"/><path d="M-70 -50 Q 0 -30 70 -50" stroke="#f2e0b0" stroke-width="5" fill="none" stroke-dasharray="8 8"/></g>
    <g transform="translate(1290,880) scale(.7)"><path d="M-60 0 C -90 -60 -60 -130 0 -130 C 60 -130 90 -60 60 0Z" fill="#8a3a1a" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="-124" rx="34" ry="10" fill="#4a1a08"/></g>
    <rect x="-900" y="860" width="3720" height="1100" fill="url(#floorMud)"/>
    <path d="M-900 860 H 2820" stroke="#2a140a" stroke-width="6"/>
    <!-- alpana (rice-paste floor art) -->
    <g transform="translate(960,980)" opacity=".55">${[...Array(12)].map((_, i) => `<ellipse transform="rotate(${i * 30}) translate(0,-60)" rx="16" ry="44" fill="none" stroke="#fff3e0" stroke-width="4"/>`).join('')}<circle r="22" fill="none" stroke="#fff3e0" stroke-width="4"/></g>
    ${night > 0 ? BG('#0a0a2a', night * .35) : ''}`;
}

// ------------------------------------------------------------------ PURI LANE at dusk (Madhavdas walks home)
function puriLane(t, o = {}) {
  const house = (x, y, s, seed) => { const r = rr(seed); const c = r() < .5 ? '#f4e6d0' : '#e8d4b4';
    return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-260" width="300" height="260" fill="${c}" stroke="${INK}" stroke-width="3"/>
      <path d="M-180 -250 L 0 -380 L 180 -250Z" fill="url(#tiles)" stroke="${INK}" stroke-width="3"/>
      <rect x="-40" y="-150" width="80" height="150" fill="#5a2e14" stroke="${INK}" stroke-width="2.4"/><rect x="-130" y="-200" width="60" height="60" fill="#3a1a0e" stroke="${INK}" stroke-width="2.4"/>
      <rect x="70" y="-200" width="60" height="60" fill="${o.lamps ? '#ffb347' : '#3a1a0e'}" stroke="${INK}" stroke-width="2.4"/>
      <rect x="-150" y="-40" width="300" height="40" fill="#bd201b" opacity=".5"/>${[...Array(5)].map((_, i) => `<circle cx="${-120 + i * 60}" cy="-20" r="6" fill="#fff3e0" opacity=".8"/>`).join('')}</g>`; };
  return `${BG('url(#skyDusk)')}
    <circle cx="1280" cy="520" r="200" fill="url(#sunDisc)" opacity=".9"/>
    ${clouds(240, 4, '#f4a07a', .35, t * 8)}
    ${shriMandir(820, 760, .42, t, { lit: .6 })}
    <rect x="-900" y="740" width="3720" height="1300" fill="url(#road)"/>
    ${house(300, 900, 1, 1)}${house(1640, 900, 1, 2)}${house(80, 960, 1.15, 3)}${house(1880, 960, 1.15, 4)}
    ${palm(1500, 760, .8, Math.sin(t * .8) * 3)}${palm(420, 780, .9, Math.sin(t * .7 + 1) * 3)}
    <path d="M-900 980 C 400 960 1500 960 2820 980 L 2820 1980 L -900 1980Z" fill="#7a5232" opacity=".6"/>
    ${[...Array(8)].map((_, i) => `<path d="M${-200 + i * 330} ${1060 + (i % 2) * 40} q 30 -10 60 0" stroke="#5a3a20" stroke-width="4" fill="none" opacity=".5"/>`).join('')}`;
}

// ------------------------------------------------------------------ GHAT (temple tank) where the boy washes clothes
function ghat(t, o = {}) {
  const ripples = [...Array(6)].map((_, i) => { const ph = (t * .5 + i / 6) % 1; return `<ellipse cx="${960 + (i % 3 - 1) * 90}" cy="${980}" rx="${40 + ph * 260}" ry="${10 + ph * 50}" fill="none" stroke="#e8f6ff" stroke-width="${3 * (1 - ph)}" opacity="${(1 - ph) * .7}"/>`; }).join('');
  return `${BG('url(#skyDay)')}
    ${clouds(120, 8, '#fff', .8, t * 10)}
    ${shriMandir(1150, 600, .3, t)}
    ${palm(400, 640, .7, Math.sin(t * .8) * 3)}${palm(1600, 660, .75, Math.sin(t * .8 + 2) * 3)}
    <rect x="-900" y="600" width="3720" height="140" fill="#3a6a3a"/>
    ${[...Array(7)].map((_, i) => `<rect x="-900" y="${640 + i * 22}" width="3720" height="22" fill="${i % 2 ? '#d8b88a' : '#c8a070'}" stroke="#6a4a2a" stroke-width="1.5"/>`).join('')}
    <rect x="-900" y="794" width="3720" height="1200" fill="url(#water)"/>
    ${[...Array(10)].map((_, i) => `<path d="M${-200 + (i * 280 + t * 30) % 2400} ${830 + (i % 4) * 40} q 40 -8 80 0" stroke="#bfe4f6" stroke-width="3" fill="none" opacity=".5"/>`).join('')}
    <!-- washing stone -->
    <path d="M700 1010 L 1220 1010 L 1180 900 L 740 900Z" fill="#8a8274" stroke="${INK}" stroke-width="3"/><path d="M740 900 L 1180 900 L 1170 880 L 750 880Z" fill="#a89e8e" stroke="${INK}" stroke-width="2"/>
    ${ripples}`;
}

// ------------------------------------------------------------------ RATHA (Nandighosha) — origin = ground centre under the chariot
// o.deity: draw Jagannath seated inside; o.roll: wheel rotation (deg)
function ratha(x, y, s, t, o = {}) {
  const roll = o.roll || 0;
  const wheel = (wx, wy, r) => `<g transform="translate(${wx},${wy})"><circle r="${r}" fill="none" stroke="url(#rathaWood)" stroke-width="${r * .2}"/><circle r="${r}" fill="none" stroke="${INK}" stroke-width="3"/><circle r="${r * .8}" fill="none" stroke="${INK}" stroke-width="2"/>
    <g transform="rotate(${roll})">${[...Array(12)].map((_, i) => `<path transform="rotate(${i * 30})" d="M-5 0 L -4 ${-r * .82} L 4 ${-r * .82} L 5 0Z" fill="#6a3a14" stroke="${INK}" stroke-width="1.4"/>`).join('')}</g>
    <circle r="${r * .2}" fill="#bd201b" stroke="${INK}" stroke-width="2.4"/><circle r="${r * .08}" fill="url(#gold)"/></g>`;
  const tier = (i, n) => { const y0 = -620 - i * 62, w0 = 380 - 300 * Math.pow(i / n, 1.15), w1 = 380 - 300 * Math.pow((i + 1) / n, 1.15);
    return `<path d="M${-w0} ${y0} L ${-w1} ${y0 - 62} L ${w1} ${y0 - 62} L ${w0} ${y0}Z" fill="url(#stripeRY)" stroke="${INK}" stroke-width="2.4"/>
      <path d="M${-w0} ${y0} L ${w0} ${y0}" stroke="url(#gold)" stroke-width="6"/>
      ${[...Array(Math.max(1, Math.round(w0 / 40)))].map((_, k) => `<path d="M${-w0 + 20 + k * 40} ${y0} l 20 18 l 20 -18Z" fill="#fff3d6" stroke="${INK}" stroke-width="1"/>`).join('')}`; };
  const horse = (hx, sx, ph) => { const lift = Math.max(0, Math.sin(t * 4 + ph)) * 14;
    return `<g transform="translate(${hx * 1.5},-40) scale(${sx * 1.5},1.5)">
      <path d="M-30 0 C -40 -80 -30 -130 0 -150 C 30 -130 40 -80 30 0Z" fill="#f4f0e8" stroke="${INK}" stroke-width="2.4"/>
      <path d="M-18 -140 C -26 -190 -20 -230 0 -250 C 20 -230 26 -190 18 -140Z" fill="#f4f0e8" stroke="${INK}" stroke-width="2.4"/>
      <path d="M-14 -236 L -20 -270 L -6 -248 M14 -236 L 20 -270 L 6 -248" fill="#f4f0e8" stroke="${INK}" stroke-width="2"/>
      <circle cx="-9" cy="-218" r="4" fill="${INK}"/><circle cx="9" cy="-218" r="4" fill="${INK}"/><ellipse cx="0" cy="-150" rx="14" ry="8" fill="#e8c8b8" stroke="${INK}" stroke-width="1.4"/>
      <path d="M-30 -100 Q 0 -86 30 -100" stroke="#bd201b" stroke-width="10" fill="none"/>${J.garland(-26, -120, 26, -120, 26, 6, 3)}
      <path d="M-20 -20 L -24 ${70 - lift} M20 -20 L 22 70" stroke="#f4f0e8" stroke-width="16" stroke-linecap="round"/><path d="M-20 -20 L -24 ${70 - lift} M20 -20 L 22 70" stroke="${INK}" stroke-width="1.6" fill="none" opacity=".4"/>
      <path d="M-4 -250 C -20 -230 -26 -190 -24 -150" stroke="#2a1a10" stroke-width="8" fill="none"/></g>`; };
  return `<g transform="translate(${x},${y}) scale(${s})">
    <!-- canopy: 16 tiers of red-yellow cloth narrowing to the top, kalasha and flag -->
    ${[...Array(16)].map((_, i) => tier(i, 16)).join('')}
    <path d="M-60 -1612 C -60 -1680 60 -1680 60 -1612Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="3"/>
    <path d="M0 -1660 L 0 -1880" stroke="#5a3a1e" stroke-width="6"/>${flag(0, -1700, 1.3, t)}
    <!-- sanctum: columns, deity -->
    <rect x="-330" y="-620" width="660" height="330" fill="#3a0a0c" stroke="${INK}" stroke-width="3"/>
    ${o.deity ? `<ellipse cx="0" cy="-450" rx="260" ry="200" fill="url(#warmPool)" opacity=".8"/>${J.deity(0, -600, .3, { kind: 'jagannath', id: 'rt', glow: .3, fan: false })}` : ''}
    ${[-310, -150, 150, 310].map(cx => `<rect x="${cx - 14}" y="-620" width="28" height="330" fill="url(#rathaYel)" stroke="${INK}" stroke-width="2"/>`).join('')}
    ${J.garland(-330, -610, 330, -610, 70, 14, 7)}
    <!-- platform with painted panels -->
    <rect x="-420" y="-300" width="840" height="140" fill="url(#rathaRed)" stroke="${INK}" stroke-width="3"/>
    ${[...Array(6)].map((_, i) => `<rect x="${-400 + i * 136}" y="-286" width="116" height="112" fill="#f4e6c0" stroke="#3a1a08" stroke-width="4"/><circle cx="${-342 + i * 136}" cy="-230" r="34" fill="${['#13784a', '#bd201b', '#f2b62a'][i % 3]}" stroke="#3a1a08" stroke-width="3"/><circle cx="${-342 + i * 136}" cy="-230" r="12" fill="#f4e6c0"/>`).join('')}
    <rect x="-440" y="-170" width="880" height="30" fill="url(#rathaYel)" stroke="${INK}" stroke-width="2.4"/>
    <rect x="-420" y="-140" width="840" height="40" fill="url(#rathaWood)" stroke="${INK}" stroke-width="2.4"/>
    ${[-330, -110, 110, 330].map(wx => wheel(wx, -40, 150)).join('')}
    <!-- four wooden horses and the charioteer -->
    ${horse(-150, 1, 0)}${horse(-50, 1, 1.4)}${horse(50, -1, 2.1)}${horse(150, -1, .7)}
    <!-- ropes to the crowd -->
    ${[-260, -90, 90, 260].map((rx, i) => `<path d="M${rx * .5} -60 C ${rx} 20 ${rx * 1.6} 120 ${rx * 2.6} 300" stroke="#c8a060" stroke-width="16" fill="none"/><path d="M${rx * .5} -60 C ${rx} 20 ${rx * 1.6} 120 ${rx * 2.6} 300" stroke="#7a5a2a" stroke-width="16" fill="none" stroke-dasharray="6 10" opacity=".7"/>`).join('')}
  </g>`;
}

// ------------------------------------------------------------------ SALBEG'S MAZAR (a Muslim devotee's tomb by the Grand Road)
function mazar(x, y, s, t, o = {}) {
  const fl = noise(t, 4);
  return `<g transform="translate(${x},${y}) scale(${s})">
    <!-- neem tree behind -->
    <path d="M-280 0 C -270 -160 -300 -300 -250 -420 L -210 -420 C -240 -300 -220 -160 -230 0Z" fill="#4a3018" stroke="#1a0e06" stroke-width="2"/>
    ${[[-360, -460, 140], [-220, -540, 170], [-90, -470, 130], [-300, -600, 120]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1f4a2a"/><circle cx="${cx - r * .2}" cy="${cy - r * .25}" r="${r * .7}" fill="#2a6a3a" opacity=".8"/>`).join('')}
    <!-- base with arches -->
    <rect x="-200" y="-260" width="400" height="260" fill="url(#domeW)" stroke="${INK}" stroke-width="3"/>
    ${[-120, 0, 120].map(ax => `<path d="M${ax - 40} 0 L ${ax - 40} -130 Q ${ax} -200 ${ax + 40} -130 L ${ax + 40} 0Z" fill="${ax === 0 ? '#1a1410' : '#cfc8bc'}" stroke="${INK}" stroke-width="2.4"/>`).join('')}
    <ellipse cx="0" cy="-60" rx="70" ry="60" fill="url(#warmPool)" opacity="${.6 + fl * .05}"/>${clayDiya(0, -20, .8, t, 5)}
    <!-- the grave with a green chadar -->
    <path d="M-60 0 L -50 -46 L 50 -46 L 60 0Z" fill="url(#chadar)" stroke="${INK}" stroke-width="2"/><path d="M-56 -10 L 56 -10" stroke="url(#gold)" stroke-width="5"/>
    ${[...Array(5)].map((_, i) => `<circle cx="${-40 + i * 20}" cy="-30" r="5" fill="#f2c14e"/>`).join('')}
    <rect x="-230" y="-290" width="460" height="34" fill="url(#domeW)" stroke="${INK}" stroke-width="3"/>
    ${[...Array(12)].map((_, i) => `<path d="M${-226 + i * 38} -290 l 8 -18 h 22 l 8 18Z" fill="url(#domeW)" stroke="${INK}" stroke-width="1.6"/>`).join('')}
    <!-- dome -->
    <path d="M-150 -300 C -170 -420 -80 -500 0 -520 C 80 -500 170 -420 150 -300Z" fill="url(#domeW)" stroke="${INK}" stroke-width="3"/>
    <path d="M0 -520 L 0 -600" stroke="#7a6a4a" stroke-width="5"/><path d="M-14 -560 A 18 18 0 1 0 14 -560 A 14 14 0 1 1 -14 -560Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="1.4"/>
    ${[-1, 1].map(sx => `<g transform="translate(${sx * 200},-290)"><rect x="-14" y="-140" width="28" height="140" fill="url(#domeW)" stroke="${INK}" stroke-width="2"/><path d="M-20 -140 C -20 -180 20 -180 20 -140Z" fill="url(#domeW)" stroke="${INK}" stroke-width="2"/></g>`).join('')}
    <!-- green flag -->
    <g transform="translate(240,-430)">${flag(0, 0, .9, t, '#127a40', '#f2c14e')}</g>
  </g>`;
}

module.exports = { defs, BG, shriMandir, snanaMandap, pourStream, ghada, templeDoors, kadhaBowl, hutInterior, puriLane, ghat, ratha, mazar,
  crowd, lampDiya, clayDiya, palm, bell, toran, flag, nilaChakra, stars, clouds, rays, shafts };
