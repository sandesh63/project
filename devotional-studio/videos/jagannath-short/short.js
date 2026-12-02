// Jagannath's fever (Anasara) and the devotee Madhavdas — YouTube Short (9:16), 28 shots, English captions,
// timed to the owner's Hindi voice-over (voice.mp3 → words.json, Whisper medium). Same look and engine as the Tulasi Short v2.
const fs = require('fs');
const path = require('path');
const A = require('../../engine/art.js');
const C = require('../../engine/characters.js');
const N = require('../../engine/anim.js');
const J = require('./chars.js');
const Wd = require('./world.js');
const { clamp, lerp, ease, prog, fade, noise } = N;

const W = 1080, H = 1920, FPS = 30, DURATION = 66.6;
const BASE = H / 1080;
const SPEC = { grain: .10, cut: .15, caption: { y: 1440, size: 58, maxChars: 24, lineH: 82 }, safeTop: 230 };

let GRAIN = '';
const gp = path.join(__dirname, '..', 'tulasi-preview', 'grain.png');
if (fs.existsSync(gp)) GRAIN = 'data:image/png;base64,' + fs.readFileSync(gp).toString('base64');
const WORDS = JSON.parse(fs.readFileSync(path.join(__dirname, 'words.json'), 'utf8'));

// ------------------------------------------------------------ helpers
const cam = (inner, { s = 1, fx = 960, fy = 540, px = 0, py = 0, rot = 0 } = {}) =>
  `<g transform="translate(${W / 2 + px},${H / 2 + py}) rotate(${rot}) scale(${BASE * s}) translate(${-fx},${-fy})">${inner}</g>`;
const BG = Wd.BG;
const breathe = (svg, t, ax, ay, amp = .012, ph = 0) => { const b = Math.sin(t * 1.6 + ph); return `<g transform="translate(${ax},${ay}) scale(${1 + amp * .35 * b},${1 + amp * b}) translate(${-ax},${-ay})">${svg}</g>`; };
const sway = (svg, t, ax, ay, deg = 1.2, ph = 0) => `<g transform="rotate(${Math.sin(t * .6 + ph) * deg} ${ax} ${ay})">${svg}</g>`;
const blink = (t, base, seed = 0) => ((base === 'open' || base === 'lowered') && ((t + seed) % 4.1) < .12) ? 'closed' : base;
const speaking = (t, a = 0, b = 99) => t >= a && t <= b && WORDS.some(([s, e]) => t >= s && t <= e) && Math.floor(t * 9) % 2 === 0;
const burst = (cx, cy, p, n = 46, seed = 4, col = '#ffe7a0', R = 260) => {
  if (p <= 0 || p >= 1) return ''; const r = A.rng(seed); let out = '';
  for (let i = 0; i < n; i++) { const a = r() * 6.283, d = R * (.2 + p * (.6 + r() * .8)); out += `<circle cx="${cx + Math.cos(a) * d}" cy="${cy + Math.sin(a) * d}" r="${(1.5 + r() * 3.5) * (1 - p * .6)}" fill="${col}" opacity="${(1 - p) * (.6 + r() * .4)}" filter="url(#glow)"/>`; }
  return out;
};
const gold3D = (x, y, size, text, op = 1, sc = 1) => `<g opacity="${op}" transform="translate(${x},${y}) scale(${sc})"><text text-anchor="middle" font-family="'Cinzel Decorative', Cinzel, serif" font-weight="900" font-size="${size}" fill="url(#goldV)" stroke="#3a1a04" stroke-width="${size * .06}" style="paint-order:stroke" filter="url(#glow)">${text}</text></g>`;
const petalsRoad = (seed, y0, y1, n = 60) => { const r = A.rng(seed); let o = ''; for (let i = 0; i < n; i++) { const x = -400 + r() * 2720, y = y0 + r() * (y1 - y0), c = r() < .7 ? '#f39a1e' : r() < .5 ? '#d9600f' : '#fff3d6'; o += `<ellipse cx="${x}" cy="${y}" rx="${5 + r() * 6}" ry="${3 + r() * 3}" transform="rotate(${r() * 180} ${x} ${y})" fill="${c}" opacity=".85"/>`; } return o; };
const mandala = (cx, cy, r, col, op, t, sp = 3) => `<g transform="rotate(${t * sp} ${cx} ${cy})">${A.mandalaGlow(cx, cy, r, col, op)}</g>`;
// Madhavdas propped on a pillow (close-ups of the sick man): frontal bust, quilt over the body
const madhavBed = (x, y, s, o, t) => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-170 150 C -180 110 -150 90 -120 92 L 120 92 C 150 90 180 110 170 150 L 176 330 L -176 330Z" fill="url(#cotton)" stroke="#8a7a5a" stroke-width="3"/>
  <path d="M-150 120 Q 0 104 150 120" stroke="#c8bc9c" stroke-width="3" fill="none"/>
  <g transform="translate(0,${-(o.lift || 0) * 40}) rotate(${o.tilt ?? -6} 0 300)">${J.madhav(0, 0, 1, o)}</g>
  <path d="M-300 380 C -200 360 200 360 300 380 L 320 900 L -320 900Z" fill="#7a2a3a" stroke="#2a1a10" stroke-width="3"/>
  ${[...Array(6)].map((_, i) => `<path d="M${-260 + i * 104} 390 L ${-270 + i * 108} 900" stroke="#f2c14e" stroke-width="2" stroke-dasharray="6 8" opacity=".7"/>`).join('')}
  <path d="M-300 380 C -200 360 200 360 300 380" stroke="#f2c14e" stroke-width="8" fill="none"/></g>`;
const fifteen = (cx, cy, R, t, litUntil, op = 1) => [...Array(15)].map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 15, x = cx + Math.cos(a) * R * .9, y = cy + Math.sin(a) * R;
  const lit = clamp((t - litUntil[0] - i * (litUntil[1] - litUntil[0]) / 15) / .12);
  return `${lit > 0 ? `<ellipse cx="${x}" cy="${y - 20}" rx="70" ry="70" fill="url(#warmPool)" opacity="${lit * .6 * op}"/>` : ''}${Wd.clayDiya(x - 22, y, .7, t, i, lit * op)}`; }).join('');

// Snana Purnima: sevaks stand on a raised stone dais behind the deities and tilt golden pots; water arcs onto each crown
const SK_K = .36, DAIS = 560;
function snanaPour(t) {
  const trio = [[700, 360, 'balabhadra', 'a'], [960, 420, 'subhadra', 'b'], [1220, 360, 'jagannath', 'c']];
  const sev = [[850, 0], [1110, 1.1], [1370, 2.2]];
  let o = `<path d="M560 ${DAIS} L 1420 ${DAIS} L 1440 ${DAIS + 26} L 540 ${DAIS + 26}Z" fill="url(#stoneW)" stroke="#2a1a10" stroke-width="3"/>
    <rect x="560" y="${DAIS + 26}" width="860" height="240" fill="url(#stoneWarm)" stroke="#2a1a10" stroke-width="3"/>
    ${[...Array(6)].map((_, i) => `<path d="M${560 + i * 172} ${DAIS + 26} V ${DAIS + 266}" stroke="#6a4a2a" stroke-width="2" opacity=".45"/>`).join('')}`;
  const arcs = [];
  sev.forEach(([sx, ph], i) => {
    const pour = .72 + Math.sin(t * 2 + ph) * .06, y = DAIS - 934 * SK_K + 10;
    o += J.sevak(sx, y, SK_K, { pour, id: 'p' + i });
    const a = (-30 - pour * 60) * Math.PI / 180, cx = 5 + 10 * pour, cy = 5 - 5 * pour;
    const mx = sx + (cx + 66 * Math.sin(a)) * SK_K, my = y + (cy - 66 * Math.cos(a)) * SK_K;
    const [dx, dy, kind] = trio[i]; const tx = dx, ty = dy + (kind === 'subhadra' ? 100 : 80) * .42 + 40;
    arcs.push([mx, my, tx, ty, ph]);
  });
  o += trio.map(([x, y, kind, id]) => J.deity(x, y, .42, { kind, id: 's4' + id, fan: false, glow: .3 })).join('');
  // arcing streams, splash on the crown, sheets of water running down
  o += arcs.map(([mx, my, tx, ty, ph]) => { const w = 9 + Math.sin(t * 9 + ph) * 1.5, c1x = mx + (tx - mx) * .55, c1y = my - 6;
    return `<path d="M${mx} ${my} Q ${c1x} ${c1y} ${tx} ${ty}" stroke="#e8f6ff" stroke-width="${w}" fill="none" opacity=".9" stroke-linecap="round"/>
      <path d="M${mx} ${my} Q ${c1x} ${c1y} ${tx} ${ty}" stroke="#fff" stroke-width="2.5" fill="none" opacity=".9"/>
      ${Wd.pourStream(tx, ty, ty + 200, t + ph, 26, .55)}`; }).join('');
  return o;
}

// ------------------------------------------------------------ 28 shots
const S = [
  // 1  0–1.45 HOOK "क्या आप जानते हैं": the Lord's face in the sanctum, lamps flare, push-in
  { a: 0, b: 1.45, f: (t) => cam(`${BG('url(#bgTemple)')}${mandala(960, 520, 640, '#ffcf6a', .55, t, 4)}
      ${A.prabhavali(960, 1240, 520, { flames: 27, thick: 34, pillar: 520 })}
      ${breathe(J.deity(960, 150, .9, { kind: 'jagannath', id: 's1', glow: .7 }), t, 960, 1100, .006)}
      ${A.nilavilakku(640, 1220, 1.0, noise(t, 2) * 3)}${A.nilavilakku(1280, 1220, 1.0, noise(t, 5) * 3)}${N.petalsAnim(3, 22, 1920, 1080, t)}`,
    { s: lerp(1.04, .96, prog(t, 0, 1.45, ease.out)), fy: 470 }) },
  // 2  1.45–2.85 "भगवान जगन्नाथ": Shri Mandir at dawn, the camera tilts down from the Nila Chakra and the flag
  { a: 1.45, b: 2.85, f: (t) => { const p = prog(t, 1.45, 2.85, ease.inOut);
    return cam(`${BG('url(#skyDawnP)')}<circle cx="960" cy="420" r="300" fill="url(#sunDisc)"/>${Wd.rays(960, 420, 24, t, .13)}${Wd.clouds(150, 5, '#ffd0a0', .35, t * 20)}
      ${Wd.shriMandir(960, 980, .95, t)}<rect x="-900" y="980" width="3720" height="1100" fill="url(#road)"/>${petalsRoad(4, 1000, 1500)}
      ${Wd.crowd(3, 1040, -300, 2300, .45, t, { hands: .5 })}${Wd.crowd(4, 1150, -300, 2300, .75, t, { hands: .6 })}${N.embersAnim(8, 40, 1920, 1080, t, { color: '#fff2c0', speed: 20, op: .5 })}`,
      { s: .78, fy: lerp(240, 560, p) }); }, title: [1.85, 2.85, 'JAGANNATH'] },
  // 3  2.85–4.95 "हर साल बीमार पड़ते हैं": the Lord, feverish — heavy lids, sweat, a cold blue light
  { a: 2.85, b: 4.95, f: (t) => { const f = prog(t, 3.4, 4.1);
    return cam(`${BG('url(#bgTemple)')}${BG('#0c1440', f * .75)}${mandala(960, 520, 600, f > .5 ? '#9fb8ff' : '#ffcf6a', .45 - f * .15, t, 2)}
      <g transform="translate(960,600) scale(${1 + Math.sin(t * 30) * .002 * f}) translate(-960,-600)">${J.deity(960, 160, .9, { kind: 'jagannath', id: 's3', eyes: f > .4 ? 'fever' : 'open', sweat: f > .2 ? t : 0, glow: .5 - f * .3, rim: f > .5 ? '#bcd6ff' : undefined })}</g>
      <ellipse cx="960" cy="560" rx="700" ry="800" fill="#7fa0ff" opacity="${f * .12}" filter="url(#softGlow)"/>`,
      { s: lerp(.95, 1.04, prog(t, 2.85, 4.95)), fy: 470, px: f * noise(t * 8, 3) * 2 }); } },
  // 4  4.95–7.25 "108 घड़ों से स्नान": Snana Purnima — sevaks pour golden pots over the deities, 108 rises in gold
  { a: 4.95, b: 7.25, f: (t) => { const n = Math.min(108, Math.round(prog(t, 5.2, 6.1, ease.out) * 108));
    return cam(`${BG('url(#skyDay)')}${Wd.clouds(80, 9, '#fff', .8, t * 12)}
      ${Wd.snanaMandap(960, 820, 1, t)}
      ${snanaPour(t)}
      ${[...Array(9)].map((_, i) => Wd.ghada(620 + i * 85, 800, .55)).join('')}
      ${Wd.crowd(5, 1000, -300, 2300, .55, t, { hands: .7 })}${Wd.crowd(6, 1110, -300, 2300, .85, t, { hands: .7 })}
      ${gold3D(960, 175, 140, n, prog(t, 5.2, 5.5), 1 + .08 * prog(t, 6.0, 6.2, ease.out) * (1 - prog(t, 6.2, 6.6)))}
      ${gold3D(960, 228, 44, 'GHADE JAL', prog(t, 5.9, 6.3))}`,
      { s: .92, fy: lerp(420, 520, prog(t, 4.95, 7.25)) }); } },
  // 5  7.25–9.55 "के बाद उन्हें बुखार आ जाता है": dripping wet, the fever comes — lids drop, a shiver
  { a: 7.25, b: 9.55, f: (t) => { const f = prog(t, 8.2, 8.9);
    const drips = (() => { const r = A.rng(31); let o = ''; for (let i = 0; i < 26; i++) { const x = 760 + r() * 400, ph = (t * (.8 + r()) + r()) % 1; o += `<path transform="translate(${x},${300 + ph * 700})" d="M0 -12 C 6 -2 8 4 0 10 C -8 4 -6 -2 0 -12Z" fill="#dff2ff" opacity="${(1 - ph) * .8}"/>`; } return o; })();
    return cam(`${BG('#0a1030')}${BG('url(#bgTemple)', 1 - f)}${mandala(960, 520, 600, '#9fb8ff', .25 + f * .2, t, 2)}
      <g transform="translate(${noise(t * 14, 1) * 3 * f},0)">${J.deity(960, 160, .9, { kind: 'jagannath', id: 's5', eyes: f > .5 ? 'fever' : 'open', sweat: t, glow: .35, rim: '#bcd6ff' })}</g>${drips}
      <ellipse cx="960" cy="560" rx="700" ry="800" fill="#7fa0ff" opacity="${f * .14}" filter="url(#softGlow)"/>`,
      { s: lerp(.95, 1.02, prog(t, 7.25, 9.55)) + prog(t, 8.3, 8.6, ease.out) * .05 * (1 - prog(t, 8.6, 9.4)), fy: 470 }); } },
  // 6  9.55–12.45 "15 दिन मंदिर के दरवाजे बंद रहते हैं": the great doors swing shut, 15 DAYS
  { a: 9.55, b: 12.45, f: (t) => { const c = prog(t, 10.4, 11.8, ease.inOut);
    return cam(`${BG('#140806')}${BG('url(#bgTemple)', .6)}${Wd.templeDoors(960, 1000, 1.05, t, c)}
      ${A.nilavilakku(560, 1060, .85, noise(t, 2) * 3)}${A.nilavilakku(1360, 1060, .85, noise(t, 5) * 3)}
      <rect x="-900" y="1000" width="3720" height="1000" fill="#2a140c"/>${Wd.crowd(12, 1180, -300, 2300, .9, t, { hands: .1, dim: .5 })}
      ${gold3D(960, 200, 120, '15 DIN', prog(t, 9.6, 10.0), lerp(1.15, 1, prog(t, 9.6, 10.1, ease.out)))}`,
      { s: lerp(.95, 1.05, prog(t, 9.55, 12.45)), fy: lerp(480, 600, prog(t, 9.55, 12.45)) + (t > 11.75 ? noise(t * 20) * 4 * (1 - prog(t, 11.8, 12.1)) : 0) }); } },
  // 7  12.45–14.85 "और उन्हें काढ़ा पिलाया जाता है": the herbal decoction steams on a banana leaf
  { a: 12.45, b: 14.85, f: (t) => cam(`${BG('#1a0a06')}<ellipse cx="960" cy="560" rx="700" ry="560" fill="url(#warmPool)" opacity=".55"/>
      ${A.nilavilakku(700, 520, .8, noise(t, 2) * 3)}${A.nilavilakku(1220, 520, .8, noise(t, 7) * 3)}
      ${Wd.kadhaBowl(960, 720, 1.25, t)}${N.embersAnim(14, 30, 1920, 1080, t, { color: '#ffd27a', speed: 18, op: .5 })}`,
    { s: lerp(1.0, 1.22, prog(t, 12.45, 14.85)), fy: lerp(620, 680, prog(t, 12.45, 14.85)) }), title: [13.2, 14.8, 'KADHA'] },
  // 8  14.85–16.1 "क्यों?": darkness, only the Lord's eyes and one lamp
  { a: 14.85, b: 16.1, f: (t) => cam(`${BG('#040208')}<g opacity="${.55 + .1 * Math.sin(t * 6)}">${J.deity(960, 120, .95, { kind: 'jagannath', id: 's8', halo: false })}</g>
      <rect x="-900" y="680" width="3720" height="1400" fill="#040208" opacity=".85"/><rect x="-900" y="-900" width="3720" height="1250" fill="#040208" opacity=".55"/>
      <ellipse cx="960" cy="860" rx="420" ry="300" fill="url(#lampGlow)" opacity=".85"/>${Wd.lampDiya(960, 900, 1.6, t, 7)}`,
    { s: 1.0 + prog(t, 15.0, 15.35, ease.out) * .07, fy: 560 }) },
  // 9  16.1–20.1 "कहते हैं, पुरी में माधवदास नाम के एक भक्त थे": the Puri lane at dusk, Madhavdas walks chanting
  { a: 16.1, b: 20.1, f: (t) => { const lt = t - 16.1;
    return cam(`${Wd.puriLane(t, { lamps: 1 })}${petalsRoad(9, 1000, 1400, 30)}
      <g transform="translate(0,${Math.abs(Math.sin(lt * 3.2)) * -6})">${J.madhav(960, 330 + lt * 6, .66 + lt * .012, { pose: 'mala', eyes: blink(t, 'lowered', .3), mouth: speaking(t) ? 'soft' : 'smile', id: 's9' })}</g>
      ${N.embersAnim(9, 30, 1920, 1080, t, { color: '#ffd27a', speed: 15, op: .5 })}`,
      { s: lerp(.95, 1.08, prog(t, 16.1, 20.1)), fy: lerp(560, 640, prog(t, 16.1, 20.1)) }); }, title: [17.7, 20.0, 'MADHAVDAS'] },
  // 10 20.1–22.3 "एक दिन वो इतने बीमार पड़े": night, the hut, he lies ill on his mat
  { a: 20.1, b: 22.3, f: (t) => cam(`${Wd.hutInterior(t, { night: 1, window: 'night' })}${J.madhavLying(980, 990, .9, { id: 's10', fever: true })}
      <ellipse cx="560" cy="990" rx="380" ry="200" fill="#7f9ad8" opacity=".12" filter="url(#softGlow)"/>`,
    { s: lerp(.9, 1.1, prog(t, 20.1, 22.3)), fx: lerp(820, 640, prog(t, 20.1, 22.3)), fy: lerp(700, 860, prog(t, 20.1, 22.3)) }) },
  // 11 22.3–24.35 "कि उठ भी नहीं पाते थे": close — he tries to rise and falls back
  { a: 22.3, b: 24.35, f: (t) => { const lift = Math.sin(prog(t, 22.5, 23.7) * Math.PI) * .6;
    return cam(`${Wd.hutInterior(t, { night: 1, window: 'night' })}${madhavBed(960, 220, 1.35, { id: 's11', fever: true, eyes: lift > .2 ? 'lowered' : 'closed', mouth: 'soft', sad: true, lift, tilt: -8 }, t)}`,
      { s: 1.15, fy: 520 }); } },
  // 12 24.35–26.1 "तब एक नन्हा लड़का": morning light floods the doorway, a little boy stands in it
  { a: 24.35, b: 26.1, f: (t) => { const o = prog(t, 24.4, 25.2, ease.out), lit = prog(t, 24.9, 25.8);
    return cam(`${BG('url(#mudWall)')}<rect x="-900" y="-900" width="3720" height="660" fill="url(#thatch)"/><rect x="-900" y="-216" width="3720" height="70" fill="url(#patta)" opacity=".9"/>
      <path d="M780 920 L 780 360 Q 960 260 1140 360 L 1140 920Z" fill="url(#skyDawnP)"/><circle cx="960" cy="560" r="220" fill="url(#sunDisc)" opacity="${o}"/>
      ${Wd.palm(860, 900, .5, 0)}
      <path d="M780 360 Q 870 300 960 300 L 960 920 L 780 920Z" fill="url(#woodDoor)" stroke="#2a1a10" stroke-width="3" transform="translate(780,0) scale(${1 - o * .85},1) translate(-780,0)"/>
      <path d="M1140 360 Q 1050 300 960 300 L 960 920 L 1140 920Z" fill="url(#woodDoor)" stroke="#2a1a10" stroke-width="3" transform="translate(1140,0) scale(${1 - o * .85},1) translate(-1140,0)"/>
      <path d="M750 930 L 750 350 Q 960 220 1170 350 L 1170 930 L 1140 930 L 1140 360 Q 960 260 780 360 L 780 930Z" fill="#4a2a16" stroke="#2a1a10" stroke-width="4"/>
      <rect x="-900" y="920" width="3720" height="1100" fill="url(#floorMud)"/><path d="M780 920 L 1140 920 L 1500 1300 L 420 1300Z" fill="#ffe2a0" opacity="${o * .35}"/>
      <g filter="${lit < .5 ? 'url(#silRimW)' : ''}"><g opacity="${prog(t, 24.6, 25.1)}">${J.boy(960, 380, .9, { id: 's12', eyes: blink(t, 'open', .5) })}</g></g>
      <rect x="-900" y="-900" width="3720" height="2880" fill="#000" opacity="${(1 - lit) * .35}"/>${Wd.shafts(960, 360, 0, 4, t, .25 * o)}`,
      { s: lerp(1.0, 1.08, prog(t, 24.35, 26.1)), fy: 600 }); } },
  // 13 26.1–28.05 "रोज आकर उनकी सेवा करने लगा": he fans the old man day after day; Madhavdas smiles
  { a: 26.1, b: 28.05, f: (t) => cam(`${Wd.hutInterior(t, { night: 0 })}${J.madhavLying(1240, 1000, .8, { id: 's13', eyes: 'lowered', mouth: 'smile' })}
      ${J.boy(980, 470, .85, { pose: 'fan', phase: t * .9, id: 's13b', eyes: blink(t, 'lowered', .9) })}`,
    { s: .95, fx: lerp(900, 980, prog(t, 26.1, 28.05)), fy: 740 }) },
  // 14 28.05–29.45 "उनके कपड़े धोता": at the temple tank he beats the clothes on the stone
  { a: 28.05, b: 29.45, f: (t) => { const ph = (Math.sin(t * 7) + 1) / 2;
    return cam(`${Wd.ghat(t)}${J.boy(960, 400, .9, { pose: 'wash', phase: ph, id: 's14' })}
      ${ph > .85 ? Wd.pourStream(960, 820, 900, t, 4, 0) + burst(960, 900, (t * 3.5) % 1, 20, 3, '#e8f6ff', 120) : ''}`,
      { s: 1.05, fy: 620 }); } },
  // 15 29.45–31.15 "खाना खिलाता": he feeds him from a small bowl
  { a: 29.45, b: 31.15, f: (t) => cam(`${Wd.hutInterior(t, { night: 0 })}
      ${madhavBed(820, 260, 1.0, { id: 's15', eyes: 'lowered', mouth: speaking(t) ? 'open' : 'smile', lift: .25, tilt: 4 }, t)}
      ${J.boy(1120, 377, 1.1, { pose: 'bowl', id: 's15b', eyes: blink(t, 'lowered', .2) })}`,
    { s: 1.15, fx: lerp(960, 1000, prog(t, 29.45, 31.15)), fy: 560 }) },
  // 16 31.15–33.45 "एक दिन माधवदास ने": Madhavdas looks up at the boy, curious
  { a: 31.15, b: 33.45, f: (t) => cam(`${Wd.hutInterior(t, { night: 0 })}${madhavBed(960, 160, 1.7, { id: 's16', eyes: t > 32.2 ? 'open' : 'lowered', look: 3, mouth: 'soft', tilt: -4 }, t)}`,
    { s: lerp(1.05, 1.15, prog(t, 31.15, 33.45)), fy: 420 }) },
  // 17 33.45–35.35 "उसकी आँखें देखीं": the boy's eyes — they turn into the Lord's great round eyes
  { a: 33.45, b: 35.35, f: (t) => { const d = prog(t, 34.0, 35.0, ease.inOut);
    return cam(`${BG('url(#mudWall)')}<ellipse cx="960" cy="470" rx="${500 + d * 200}" ry="${500 + d * 200}" fill="url(#lampGlow)" opacity="${.3 + d * .6}"/>${mandala(960, 470, 560, '#ffcf6a', d * .5, t, 6)}
      <g transform="translate(960,120) scale(4.6)">${J.boyHead({ id: 's17', divine: d, eyes: 'open' })}</g>${burst(960, 420, prog(t, 34.9, 35.4), 50, 8)}`,
      { s: lerp(1.0, 1.1, prog(t, 33.45, 35.35)) + d * .05, fy: 440 }); } },
  // 18 35.35–37.95 "वो खुद जगन्नाथ थे": white flash — the Lord himself stands in the hut, crowned, glowing
  { a: 35.35, b: 37.95, f: (t) => { const g = prog(t, 36.1, 36.9, ease.out);
    return cam(`${Wd.hutInterior(t, { night: 0 })}${BG('#ffcf6a', .15 + g * .1)}${Wd.rays(960, 480, 24, t, .1 + g * .08)}${mandala(960, 480, 680, '#ffcf6a', .5 + g * .2, t, 5)}
      ${breathe(J.deity(960, 210, .82, { kind: 'jagannath', id: 's18', glow: .8, smile: .3 }), t, 960, 1000, .006)}
      ${N.embersAnim(18, 70, 1920, 1080, t, { color: '#ffe7a0', speed: 35 })}${N.petalsAnim(18, 22, 1920, 1080, t, { speed: 45 })}`,
      { s: lerp(1.15, 1.0, prog(t, 35.35, 37.0, ease.out)), fy: 560 }); }, title: [36.2, 37.95, 'JAGANNATH'] },
  // 19 37.95–40.45 "प्रभु, आप चाहते तो...": Madhavdas, hands joined, tears, speaks
  { a: 37.95, b: 40.45, f: (t) => cam(`${Wd.hutInterior(t, { night: 0 })}${BG('#ffcf6a', .18)}<ellipse cx="1300" cy="400" rx="600" ry="700" fill="url(#lampGlow)" opacity=".7"/>
      ${madhavBed(960, 180, 1.6, { id: 's19', pose: 'anjali', eyes: 'lowered', tears: true, mouth: speaking(t) ? 'open' : 'soft', tilt: 0 }, t)}`,
    { s: lerp(1.05, 1.12, prog(t, 37.95, 40.45)), fy: 470 }) },
  // 20 40.45–42.85 "...मेरी बीमारी पल में दूर कर देते": two-shot, the devotee before his Lord
  { a: 40.45, b: 42.85, f: (t) => cam(`${Wd.hutInterior(t, { night: 0 })}${BG('#ffcf6a', .16)}${mandala(1110, 440, 520, '#ffcf6a', .45, t, 4)}
      ${breathe(J.deity(1110, 250, .55, { kind: 'jagannath', id: 's20', glow: .7, smile: .2, fan: false }), t, 1110, 800, .006)}
      ${madhavBed(760, 320, .95, { id: 's20m', pose: 'anjali', eyes: 'open', look: 4, tears: true, mouth: speaking(t) ? 'open' : 'soft', tilt: 6 }, t)}`,
    { s: 1.0, fx: lerp(900, 980, prog(t, 40.45, 42.85)), fy: 560 }) },
  // 21 42.85–44.4 "प्रभु मुस्कुराए": the Lord's smile widens
  { a: 42.85, b: 44.4, f: (t) => cam(`${BG('url(#bgTemple)')}${mandala(960, 480, 640, '#ffcf6a', .55, t, 4)}${Wd.rays(960, 480, 24, t, .08)}
      ${J.deity(960, 150, .92, { kind: 'jagannath', id: 's21', smile: prog(t, 43.2, 43.9, ease.out), glow: .8 })}`,
    { s: lerp(1.0, 1.08, prog(t, 42.85, 44.4)), fy: 470 }), },
  // 22 44.4–47.8 "कर्म भोगना पड़ता है माधव, तुम्हारी बीमारी के": the Lord speaks gently over his devotee
  { a: 44.4, b: 47.8, f: (t) => cam(`${Wd.hutInterior(t, { night: 0 })}${BG('#ffcf6a', .14)}${mandala(960, 420, 600, '#ffcf6a', .45, t, 3)}
      ${breathe(J.deity(960, 140, .7, { kind: 'jagannath', id: 's22', smile: .6 + (speaking(t) ? .3 : 0), glow: .75, fan: false }), t, 960, 800, .006)}
      ${N.embersAnim(22, 50, 1920, 1080, t, { color: '#ffe7a0', speed: 25 })}`,
    { s: lerp(1.0, 1.08, prog(t, 44.4, 47.8)), fy: 560 }) },
  // 23 47.8–49.35 "पंद्रह दिन बाकी हैं": fifteen lamps light one by one — fifteen days left
  { a: 47.8, b: 49.35, f: (t) => cam(`${BG('#0c0610')}<ellipse cx="960" cy="560" rx="600" ry="420" fill="url(#warmPool)" opacity="${.2 + prog(t, 47.9, 49) * .3}"/>
      ${fifteen(960, 520, 270, t, [47.95, 48.95])}${gold3D(960, 575, 170, '15', prog(t, 47.95, 48.3), lerp(1.2, 1, prog(t, 47.95, 48.4, ease.out)))}`,
    { s: 1.0, fy: 560 }) },
  // 24 49.35–52.75 "वो पंद्रह दिन मैं ले लेता हूँ": the illness leaves Madhavdas as dark smoke and flows into the Lord's light
  { a: 49.35, b: 52.75, f: (t) => { const p = prog(t, 49.9, 52.2);
    const wisps = (() => { const r = A.rng(77); let o = ''; for (let i = 0; i < 60; i++) { const q = clamp(p * 1.5 - r() * .5), x0 = 760 + r() * 120, y0 = 640 + r() * 160;
      const x = lerp(x0, 1120 + (r() - .5) * 60, q), y = lerp(y0, 440 + (r() - .5) * 80, q) - Math.sin(q * Math.PI) * 180;
      o += q > 0 && q < 1 ? `<circle cx="${x}" cy="${y}" r="${6 + r() * 10}" fill="${q < .6 ? '#5a3a7a' : '#ffe08a'}" opacity="${.5 * Math.sin(q * Math.PI)}" filter="url(#glow)"/>` : ''; } return o; })();
    return cam(`${Wd.hutInterior(t, { night: 0 })}${BG('#ffcf6a', .12 + p * .1)}${mandala(1110, 440, 520 + p * 80, '#ffcf6a', .45 + p * .2, t, 4)}
      ${J.deity(1110, 250, .55, { kind: 'jagannath', id: 's24', glow: .7 + p * .3, smile: .5, eyes: p > .6 ? 'soft' : 'open', fan: false })}
      ${madhavBed(760, 320, .95, { id: 's24m', pose: 'anjali', eyes: p > .5 ? 'closed' : 'open', look: 4, mouth: 'smile', fever: p < .4, tilt: 6 }, t)}
      ${wisps}${N.embersAnim(24, 50, 1920, 1080, t, { color: '#ffe7a0', speed: 30, op: p })}`,
      { s: 1.0, fx: lerp(980, 940, p), fy: 560 }); } },
  // 25 52.75–55.75 "इसीलिए, आज भी भगवान हर साल": today — the temple at night, lamps along the walls, devotees
  { a: 52.75, b: 55.75, f: (t) => cam(`${BG('url(#skyNight)')}${Wd.stars(5)}<circle cx="1260" cy="160" r="54" fill="#f4f6ff"/><circle cx="1260" cy="160" r="140" fill="#cfe0ff" opacity=".12" filter="url(#softGlow)"/>
      ${Wd.shriMandir(960, 980, .95, t, { lit: 1 })}<rect x="-900" y="980" width="3720" height="1100" fill="#3a2418"/>
      ${[...Array(24)].map((_, i) => Wd.clayDiya(380 + i * 50, 1010 + (i % 2) * 14, .5, t, i)).join('')}
      ${Wd.crowd(25, 1100, -300, 2300, .6, t, { hands: .15, dim: .35 })}${Wd.crowd(26, 1220, -300, 2300, .9, t, { hands: .1, dim: .45 })}`,
    { s: .8, fy: lerp(380, 600, prog(t, 52.75, 55.75, ease.inOut)) }), title: [53.4, 55.6, 'AAJ BHI'] },
  // 26 55.75–58.25 "पंद्रह दिन बीमार रहते हैं": Anasara — doors shut, the kadha offered, lamps burn outside
  { a: 55.75, b: 58.25, f: (t) => cam(`${BG('#140806')}${Wd.templeDoors(960, 900, .95, t, 1)}<rect x="-900" y="900" width="3720" height="1100" fill="#2a140c"/>
      ${Wd.kadhaBowl(960, 1010, .6, t)}${A.nilavilakku(600, 1000, .8, noise(t, 2) * 3)}${A.nilavilakku(1320, 1000, .8, noise(t, 5) * 3)}
      ${gold3D(960, 160, 110, '15 DIN', 1)}`,
    { s: lerp(1.05, .95, prog(t, 55.75, 58.25)), fy: 560 }) },
  // 27 58.25–60.15 "लेकिन उनका रथ": Ratha Yatra — the great chariot rolls through the crowd, camera cranes down
  { a: 58.25, b: 60.15, f: (t) => { const p = prog(t, 58.25, 60.15, ease.inOut);
    return cam(`${BG('url(#skyDawnP)')}<circle cx="960" cy="200" r="280" fill="url(#sunDisc)"/>${Wd.rays(960, 200, 24, t, .1)}
      ${Wd.ratha(960, 1000, .62, t, { deity: true, roll: t * 30 })}<rect x="-900" y="1000" width="3720" height="1100" fill="url(#road)"/>${petalsRoad(27, 1010, 1600, 90)}
      ${Wd.crowd(27, 1080, -400, 2400, .7, t, { hands: .8 })}${Wd.crowd(28, 1200, -400, 2400, 1, t, { hands: .8 })}${N.petalsAnim(27, 30, 1920, 1080, t, { speed: 70 })}`,
      { s: .62, fy: lerp(-60, 560, p) }); }, title: [58.9, 60.1, 'RATHA YATRA'] },
  // 28 60.15–63.85 "एक मुसलमान भक्त की मज़ार के सामने क्यों रुकता है?": the chariot halts before a tomb — why?
  { a: 60.15, b: 63.85, f: (t) => { const stop = prog(t, 60.2, 61.6, ease.out), p = prog(t, 60.4, 61.8, ease.inOut);
    return cam(`${BG('url(#skyDusk)')}<circle cx="1200" cy="420" r="240" fill="url(#sunDisc)" opacity=".8"/>
      ${Wd.ratha(lerp(1500, 1180, stop), 900, .48, t, { deity: true, roll: 60 + stop * 50 })}
      <rect x="-900" y="900" width="3720" height="1100" fill="url(#road)"/>${petalsRoad(28, 910, 1400, 60)}
      ${Wd.mazar(760, 960, .72, t)}
      ${Wd.crowd(29, 1020, 1000, 2400, .6, t, { hands: .3, dim: .25 })}
      <rect x="-900" y="-900" width="3720" height="2880" fill="#140a24" opacity="${prog(t, 62.2, 63.6) * .35}"/>`,
      { s: lerp(.62, .82, p), fx: lerp(1120, 820, p), fy: lerp(520, 640, p) }); } },
  // 29 63.85–66.6 "पूरी कथा देखिए, लिंक नीचे है": end card — chariot silhouette at dusk, title, arrow
  { a: 63.85, b: 66.6, f: (t) => cam(`${BG('url(#skyDusk)')}<circle cx="960" cy="560" r="320" fill="url(#sunDisc)"/>${Wd.rays(960, 560, 24, t, .1)}
      <g filter="url(#silhouetteF)">${Wd.ratha(960, 1000, .55, t, { roll: 0 })}</g><rect x="-900" y="1000" width="3720" height="1100" fill="#1a0e14"/>
      ${N.petalsAnim(29, 22, 1920, 1080, t, { speed: 45, op: .8 })}${N.embersAnim(31, 40, 1920, 1080, t, { color: '#fff2c0', speed: 25 })}`,
    { s: .78, fy: 560 }), title: [63.9, 66.6, 'JAGANNATH', 'big'], arrow: [65.3, 66.6] },
];

const CAPS = [
  [0.0, 1.4, 'Kya aap jaante hain…'],
  [1.42, 4.6, 'Bhagwan ★Jagannath★ har saal bimaar padte hain?'],
  [5.3, 7.3, '★108 ghadon★ se snaan ke baad…'],
  [7.95, 9.45, 'unhe ★bukhaar★ aa jaata hai.'],
  [9.6, 12.3, '★15 din★ mandir ke darwaaze band rehte hain…'],
  [12.55, 14.8, 'aur unhe ★kaadha★ pilaaya jaata hai.'],
  [15.0, 15.95, '★Kyun?★', 1.3],
  [16.15, 17.7, 'Kehte hain, Puri mein…'],
  [17.72, 19.7, '★Madhavdas★ naam ke ek bhakt the.'],
  [20.2, 23.6, 'Ek din woh itne bimaar pade… ki uth bhi nahi paate the.'],
  [24.4, 27.7, 'Tab ek nanha ★ladka★ roz aakar unki seva karne laga…'],
  [28.1, 31.0, 'unke kapde dhota, khaana khilaata.'],
  [31.2, 34.4, 'Ek din Madhavdas ne uski ★aankhein★ dekhin…'],
  [35.36, 37.6, 'Woh khud ★Jagannath★ the!', 1.15],
  [38.25, 40.4, '"Prabhu, aap chaahte toh…"'],
  [40.45, 42.5, '"…meri bimaari pal mein door kar dete."'],
  [42.92, 44.3, 'Prabhu ★muskuraaye★.'],
  [44.45, 46.7, '"Karm bhogna padta hai, Madhav."'],
  [46.8, 49.25, '"Tumhaari bimaari ke ★15 din★ baaki hain."'],
  [49.38, 52.3, '"Woh 15 din ★main le leta hoon★."'],
  [52.82, 55.7, 'Isiliye aaj bhi Bhagwan…'],
  [55.8, 57.8, 'har saal ★15 din★ bimaar rehte hain.'],
  [58.25, 60.1, 'Lekin unka ★rath★…'],
  [60.15, 61.8, 'ek Musalmaan bhakt ki ★mazaar★…'],
  [61.85, 63.5, '…ke saamne kyun rukta hai?'],
  [63.9, 66.5, 'Poori katha dekhiye — ★link neeche hai★'],
];

function wrap(text, max) {
  const words = text.split(' '); const lines = []; let cur = '';
  for (const w of words) { const plain = (cur + ' ' + w).replace(/★/g, '').trim(); if (plain.length > max && cur) { lines.push(cur); cur = w; } else cur = (cur ? cur + ' ' : '') + w; }
  if (cur) lines.push(cur); return lines;
}
function captionSVG(t) {
  let out = '';
  for (const [a, b, text, big = 1] of CAPS) {
    const op = fade(t, a - .08, b + .25, .15, .2); if (op <= 0) continue;
    const pop = lerp(.9, 1, prog(t, a - .08, a + .12, ease.out)), size = SPEC.caption.size * big;
    const lines = wrap(text, Math.round(SPEC.caption.maxChars / big));
    const y0 = SPEC.caption.y - (lines.length - 1) * SPEC.caption.lineH * big / 2;
    const ls = lines.map((ln, i) => { let hl = false;
      const spans = ln.split(/(★)/).filter(Boolean).map(p => { if (p === '★') { hl = !hl; return ''; } return `<tspan fill="${hl ? '#ffd66b' : '#fff8ec'}">${p.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</tspan>`; }).join('');
      return `<text x="${W / 2}" y="${y0 + i * SPEC.caption.lineH * big}" text-anchor="middle" font-family="Cinzel, serif" font-weight="700" font-size="${size}" style="paint-order:stroke" stroke="#120604" stroke-width="10" stroke-linejoin="round">${spans}</text>`; }).join('');
    out += `<g opacity="${op}" transform="translate(${W / 2},${SPEC.caption.y}) scale(${pop}) translate(${-W / 2},${-SPEC.caption.y})">${ls}</g>`;
  }
  return out;
}

const defs = `<defs>
  <linearGradient id="bgTemple" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b0d24"/><stop offset=".55" stop-color="#4a1418"/><stop offset="1" stop-color="#1a0806"/></linearGradient>
  <linearGradient id="topBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
  <linearGradient id="cband" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
  <filter id="silRimW" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 .05  0 0 0 0 .03  0 0 0 0 .02  0 0 0 1 0" result="dark"/><feMorphology operator="dilate" radius="2" in="SourceAlpha" result="d"/><feGaussianBlur in="d" stdDeviation="4" result="b"/><feFlood flood-color="#ffe2a0"/><feComposite in2="b" operator="in" result="rim"/><feMerge><feMergeNode in="rim"/><feMergeNode in="dark"/></feMerge></filter>
  <filter id="silhouetteF"><feColorMatrix type="matrix" values="0 0 0 0 .05  0 0 0 0 .02  0 0 0 0 .05  0 0 0 1 0"/></filter>
  <pattern id="grainPat" width="512" height="512" patternUnits="userSpaceOnUse"><image href="${GRAIN}" width="512" height="512"/></pattern>
</defs>`;

const FLASHES = [[36.2, .22, 1], [15.02, .12, .3], [6.1, .12, .25]];
function frame(t) {
  let body = '', title = null, arrow = null;
  for (const s of S) {
    if (t < s.a - .001 || t > s.b + SPEC.cut) continue;
    const op = s.a === 0 ? 1 : clamp((t - s.a) / SPEC.cut);
    if (op > 0) body += `<g opacity="${op.toFixed(3)}">${s.f(t)}</g>`;
    if (s.title && t >= s.title[0] && t <= s.title[1]) title = s.title;
    if (s.arrow && t >= s.arrow[0]) arrow = s.arrow;
  }
  const flash = Math.max(0, ...FLASHES.map(([c, w, k]) => k * clamp(1 - Math.abs(t - c) / w)));
  if (flash > 0) body += `<rect width="${W}" height="${H}" fill="#fff8ea" opacity="${flash.toFixed(3)}"/>`;
  const hook = t < 4.6 ? 1 : fade(t, 0, 4.95, .3, .3);
  let titleSvg = '';
  if (title) { const p = prog(t, title[0], title[0] + .6, ease.out), big = title[3] === 'big';
    titleSvg = `<g opacity="${p * fade(t, title[0], title[1], .1, .25)}" transform="translate(${W / 2},${SPEC.safeTop + 60}) scale(${lerp(1.15, 1, p)})">
      <rect x="-540" y="-120" width="1080" height="200" fill="url(#topBand)" opacity=".6"/>
      <text text-anchor="middle" font-family="'Cinzel Decorative', Cinzel, serif" font-weight="900" font-size="${big ? 104 : 84}" letter-spacing="${big ? 6 : 10}" fill="url(#goldV)" style="paint-order:stroke" stroke="#2a0e04" stroke-width="9" filter="url(#glow)">${title[2]}</text></g>`; }
  const gx = Math.floor((t * 977) % 512), gy = Math.floor((t * 613) % 512);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    ${A.defs()}${C.defs2()}${J.defs}${Wd.defs}${defs}
    ${body}
    <rect width="${W}" height="${H}" fill="url(#vignette)"/>
    ${GRAIN ? `<rect x="${-gx}" y="${-gy}" width="${W + 512}" height="${H + 512}" fill="url(#grainPat)" opacity="${SPEC.grain}" style="mix-blend-mode:overlay"/>` : ''}
    <rect y="${SPEC.caption.y - 180}" width="${W}" height="320" fill="url(#cband)"/>
    ${hook > 0 && !title ? `<g opacity="${hook}"><rect width="${W}" height="330" fill="url(#topBand)"/><text x="${W / 2}" y="${SPEC.safeTop - 20}" text-anchor="middle" font-family="Cinzel, serif" font-weight="900" font-size="72" fill="url(#goldV)" style="paint-order:stroke" stroke="#120604" stroke-width="10">BHAGWAN BIMAAR?</text></g>` : ''}
    ${titleSvg}
    ${captionSVG(t)}
    ${arrow ? `<g opacity="${fade(t, arrow[0], arrow[1], .15, .2)}" transform="translate(${W / 2},${1590 + Math.abs(Math.sin(t * 5)) * 22})"><path d="M-34 0 L 0 34 L 34 0" fill="none" stroke="#ffd66b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M-34 -36 L 0 -2 L 34 -36" fill="none" stroke="#ffd66b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/></g>` : ''}
  </svg>`;
}

const SHOTS = S.map((s, i) => ({ n: i + 1, a: s.a, b: s.b }));
module.exports = { W, H, FPS, DURATION, frame, CAPS, SHOTS };
