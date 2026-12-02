// Jagannath long video (16:9) — Snana Purnima, Anasara, Madhavdas, Salbeg. Built on the owner's 9 voice parts
// (voice/part01..09.mp3, Whisper word times in voice/partNN.json). The logo sting is inserted after Part 1 by mux.sh.
// Shot times are written relative to each part (seconds into that part) and placed on the film's timeline here.
const fs = require('fs');
const path = require('path');
const A = require('../../engine/art.js');
const C = require('../../engine/characters.js');
const N = require('../../engine/anim.js');
const J = require('../jagannath-short/chars.js');
const Wd = require('../jagannath-short/world.js');
const K = require('./chars2.js');
const X = require('./world2.js');
const { clamp, lerp, ease, prog, fade, noise } = N;

const W = 1920, H = 1080, FPS = 30;
const DUR = [50.91, 21.39, 63.71, 80.2, 70.69, 63.56, 80.77, 81.63, 23.95];
const GAP = .6, TAIL = 3.0;
const P = []; { let t = 0; DUR.forEach((d, i) => { P.push(t); t += d + GAP; }); }
const DURATION = +(P[8] + DUR[8] + TAIL).toFixed(2);
const WORDS = DUR.flatMap((_, i) => JSON.parse(fs.readFileSync(path.join(__dirname, 'voice', `part0${i + 1}.json`), 'utf8')).map(([a, b, w]) => [a + P[i], b + P[i], w]));
let GRAIN = '';
const gp = path.join(__dirname, '..', 'tulasi-preview', 'grain.png');
if (fs.existsSync(gp)) GRAIN = 'data:image/png;base64,' + fs.readFileSync(gp).toString('base64');

// ------------------------------------------------------------ helpers
const cam = (inner, { s = 1, fx = 960, fy = 540, px = 0, py = 0, rot = 0 } = {}) =>
  `<g transform="translate(${W / 2 + px},${H / 2 + py}) rotate(${rot}) scale(${s}) translate(${-fx},${-fy})">${inner}</g>`;
const BG = Wd.BG;
const breathe = (svg, t, ax, ay, amp = .01, ph = 0) => { const b = Math.sin(t * 1.6 + ph); return `<g transform="translate(${ax},${ay}) scale(${1 + amp * .35 * b},${1 + amp * b}) translate(${-ax},${-ay})">${svg}</g>`; };
const blink = (t, base, seed = 0) => ((base === 'open' || base === 'lowered') && ((t + seed) % 4.1) < .12) ? 'closed' : base;
const speaking = (t) => WORDS.some(([s, e]) => t >= s && t <= e) && Math.floor(t * 9) % 2 === 0;
const mandala = (cx, cy, r, col, op, t, sp = 3) => `<g transform="rotate(${t * sp} ${cx} ${cy})">${A.mandalaGlow(cx, cy, r, col, op)}</g>`;
const gold3D = (x, y, size, text, op = 1, sc = 1) => `<g opacity="${op}" transform="translate(${x},${y}) scale(${sc})"><text text-anchor="middle" font-family="'Cinzel Decorative', Cinzel, serif" font-weight="900" font-size="${size}" fill="url(#goldV)" stroke="#3a1a04" stroke-width="${size * .06}" style="paint-order:stroke" filter="url(#glow)">${text}</text></g>`;
const petalsRoad = (seed, y0, y1, n = 60) => { const r = A.rng(seed); let o = ''; for (let i = 0; i < n; i++) { const x = -400 + r() * 2720, y = y0 + r() * (y1 - y0), c = r() < .7 ? '#f39a1e' : r() < .5 ? '#d9600f' : '#fff3d6'; o += `<ellipse cx="${x}" cy="${y}" rx="${5 + r() * 6}" ry="${3 + r() * 3}" transform="rotate(${r() * 180} ${x} ${y})" fill="${c}" opacity=".85"/>`; } return o; };
const burst = (cx, cy, p, n = 46, seed = 4, col = '#ffe7a0', R = 260) => { if (p <= 0 || p >= 1) return ''; const r = A.rng(seed); let out = '';
  for (let i = 0; i < n; i++) { const a = r() * 6.283, d = R * (.2 + p * (.6 + r() * .8)); out += `<circle cx="${cx + Math.cos(a) * d}" cy="${cy + Math.sin(a) * d}" r="${(1.5 + r() * 3.5) * (1 - p * .6)}" fill="${col}" opacity="${(1 - p) * (.6 + r() * .4)}" filter="url(#glow)"/>`; } return out; };
const madhavBed = (x, y, s, o) => `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-170 150 C -180 110 -150 90 -120 92 L 120 92 C 150 90 180 110 170 150 L 176 330 L -176 330Z" fill="url(#cotton)" stroke="#8a7a5a" stroke-width="3"/>
  <g transform="translate(0,${-(o.lift || 0) * 40}) rotate(${o.tilt ?? -6} 0 300)">${J.madhav(0, 0, 1, o)}</g>
  <path d="M-300 380 C -200 360 200 360 300 380 L 320 900 L -320 900Z" fill="#7a2a3a" stroke="#2a1a10" stroke-width="3"/>
  ${[...Array(6)].map((_, i) => `<path d="M${-260 + i * 104} 390 L ${-270 + i * 108} 900" stroke="#f2c14e" stroke-width="2" stroke-dasharray="6 8" opacity=".7"/>`).join('')}
  <path d="M-300 380 C -200 360 200 360 300 380" stroke="#f2c14e" stroke-width="8" fill="none"/></g>`;
const fifteen = (cx, cy, R, t, lit0, lit1, op = 1) => [...Array(15)].map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 15, x = cx + Math.cos(a) * R * 1.5, y = cy + Math.sin(a) * R;
  const lit = clamp((t - lit0 - i * (lit1 - lit0) / 15) / .12);
  return `${lit > 0 ? `<ellipse cx="${x}" cy="${y - 20}" rx="70" ry="70" fill="url(#warmPool)" opacity="${lit * .6 * op}"/>` : ''}${Wd.clayDiya(x - 22, y, .7, t, i, lit * op)}`; }).join('');
const lalbeg = (x, y, s, o = {}) => K.man(x, y, s, { ...K.P.salbeg, id: 'lal', face: { ...K.P.salbeg.face, defaultEyes: 'open' }, beard: 'short', hairCol: '#4a4a4a', topCol: 'url(#silkRed2)', turbanBand: '#bd201b', build: 1.1 }, o);
// seated figure: the man's upper body (clipped at the waist) above folded legs in a cloth
let SEATN = 0;
const seated = (P0, x, y, s, o, cloth = 'url(#cotton)') => { const id = 'seat' + (SEATN++);
  return `<g transform="translate(${x},${y}) scale(${s})"><clipPath id="${id}"><rect x="-400" y="-400" width="800" height="830"/></clipPath>
    <path d="M-170 470 C -200 400 -120 380 0 390 C 120 380 200 400 170 470 C 120 500 -120 500 -170 470Z" fill="${cloth}" stroke="#2a1a10" stroke-width="2.4"/>
    <g clip-path="url(#${id})">${K.man(0, 0, 1, P0, o)}</g></g>`; };
const staffProp = `<g transform="translate(-70,330)"><rect x="-6" y="-300" width="12" height="900" rx="5" fill="url(#wood)" stroke="#2a1606" stroke-width="2"/><path d="M-10 -300 L 0 -340 L 10 -300Z" fill="#b8b8c0" stroke="#4a4a52"/></g>`;
const GUARD = { ...K.P.vidyapati, id: 'grd', skin: 'url(#cSkin)', skinL: 'url(#cSkinL)', shade: '#7a4c2c', top: 'bare', moustache: true, lowerCol: 'url(#cotton)', lowerBorder: '#bd201b', mala: null, tilak: 'U' };
const guardM = (x, y, s, id, sx = 1) => `<g transform="translate(${x},0) scale(${sx},1) translate(${-x},0)">${K.man(x, y, s, GUARD, { pose: 'hold', prop: staffProp, eyes: 'open', id })}</g>`;
const daita = (x, y, s, id, sx = 1) => `<g transform="translate(${x},0) scale(${sx},1) translate(${-x},0)">${K.man(x, y, s, { ...GUARD, id: 'dta' }, { pose: 'offer', eyes: 'lowered', id })}</g>`;
const VAIDYA = { ...K.P.carpenter, id: 'vdy', hair: 'shikha', hairCol: '#e8e2d4', top: 'shawl', topCol: 'url(#cotton)', topBorder: '#bd201b', lowerCol: 'url(#cotton)', lowerBorder: '#bd201b', stoop: 0 };
// the Snana pour on the 16:9 platform: sevaks on a stone dais behind, water arcs onto each crown
function snanaPour16(t, o = {}) {
  const DAIS = 560, k = .36, xs = [610, 860, 1110, 1330], trio = [[610, 360, 'balabhadra'], [860, 420, 'subhadra'], [1110, 360, 'jagannath'], [1330, 410, 'sudarshan']];
  let s = `<path d="M480 ${DAIS} L 1460 ${DAIS} L 1480 ${DAIS + 26} L 460 ${DAIS + 26}Z" fill="url(#stoneW)" stroke="#2a1a10" stroke-width="3"/><rect x="480" y="${DAIS + 26}" width="980" height="240" fill="url(#stoneWarm)" stroke="#2a1a10" stroke-width="3"/>`;
  const arcs = [];
  [740, 990, 1240, 1450].forEach((sx, i) => { const pour = .72 + Math.sin(t * 2 + i) * .06, y = DAIS - 934 * k + 10;
    s += J.sevak(sx, y, k, { pour, id: 'sp' + i + (o.id || '') });
    const a = (-30 - pour * 60) * Math.PI / 180, mx = sx + (5 + 10 * pour + 66 * Math.sin(a)) * k, my = y + (5 - 5 * pour - 66 * Math.cos(a)) * k;
    const [tx, ty] = trio[i]; arcs.push([mx, my, tx, ty + (i === 3 ? 0 : 74), i]); });
  s += X.quartet(t, { s: .42, y: 360, xs, gaja: o.gaja, id: 'sq' + (o.id || '') });
  if (!o.dry) s += arcs.map(([mx, my, tx, ty, ph]) => `<path d="M${mx} ${my} Q ${mx + (tx - mx) * .55} ${my - 6} ${tx} ${ty}" stroke="#e8f6ff" stroke-width="${9 + Math.sin(t * 9 + ph) * 1.5}" fill="none" opacity=".9" stroke-linecap="round"/><path d="M${mx} ${my} Q ${mx + (tx - mx) * .55} ${my - 6} ${tx} ${ty}" stroke="#fff" stroke-width="2.5" fill="none" opacity=".9"/>${Wd.pourStream(tx, ty, ty + 200, t + ph, 26, .55)}`).join('');
  return s;
}
const mandap = (t) => `${BG('url(#skyDay)')}${Wd.clouds(80, 9, '#fff', .8, t * 12)}${Wd.snanaMandap(960, 820, 1, t)}`;

// ------------------------------------------------------------ shots (part, a, b relative to the part; f(t, lt) with lt = time in part)
const S = [];
const shot = (part, a, b, f, extra = {}) => S.push({ a: P[part - 1] + a, b: P[part - 1] + b, part, f: (t) => f(t, t - P[part - 1]), ...extra,
  title: extra.title ? [P[part - 1] + extra.title[0], P[part - 1] + extra.title[1], extra.title[2], extra.title[3]] : null });

// ===== PART 1 — cold open
shot(1, 0, 9.4, (t, l) => cam(`${mandap(t)}${snanaPour16(t, { id: 'a' })}${Wd.crowd(5, 1000, -300, 2300, .55, t, { hands: .7 })}${Wd.crowd(6, 1110, -300, 2300, .85, t, { hands: .7 })}${gold3D(960, 170, 120, Math.min(108, Math.round(prog(l, 4.5, 8, ease.out) * 108)), prog(l, 4.5, 5))}`,
  { s: lerp(1.0, 1.1, prog(l, 0, 9.4)), fy: lerp(540, 470, prog(l, 0, 9.4)) }));
shot(1, 9.4, 13.0, (t, l) => cam(`${BG('url(#bgTemple)')}${mandala(960, 520, 640, '#ffcf6a', .45, t, 3)}${J.deity(960, 140, .9, { kind: 'jagannath', id: 'c1b', glow: .6 })}
  ${(() => { const r = A.rng(31); let o = ''; for (let i = 0; i < 26; i++) { const x = 760 + r() * 400, ph = (t * (.8 + r()) + r()) % 1; o += `<path transform="translate(${x},${300 + ph * 600})" d="M0 -12 C 6 -2 8 4 0 10 C -8 4 -6 -2 0 -12Z" fill="#dff2ff" opacity="${(1 - ph) * .8}"/>`; } return o; })()}`, { s: lerp(1.0, 1.08, prog(l, 9.4, 13)), fy: 480 }));
shot(1, 13.0, 16.4, (t, l) => { const f = prog(l, 13.3, 14.2); return cam(`${BG('url(#bgTemple)')}${BG('#0c1440', f * .75)}${mandala(960, 520, 600, '#9fb8ff', .35, t, 2)}
  <g transform="translate(${noise(t * 14, 1) * 3 * f},0)">${J.deity(960, 140, .9, { kind: 'jagannath', id: 'c1c', eyes: f > .4 ? 'fever' : 'open', sweat: t, glow: .4, rim: '#bcd6ff' })}</g>`, { s: lerp(1.08, 1.15, prog(l, 13, 16.4)), fy: 480 }); });
shot(1, 16.4, 22.5, (t, l) => { const c = prog(l, 17.0, 19.2, ease.inOut);
  return cam(`${BG('#140806')}${Wd.templeDoors(960, 980, .95, t, c)}<rect x="-900" y="980" width="3720" height="1100" fill="#2a140c"/>
    ${A.nilavilakku(560, 1040, .8, noise(t, 2) * 3)}${A.nilavilakku(1360, 1040, .8, noise(t, 5) * 3)}
    ${l > 19.4 ? `<g opacity="${prog(l, 19.5, 20.3)}"><g transform="translate(1180,1010)"><ellipse rx="110" ry="24" fill="url(#gold)" stroke="#7a4a10" stroke-width="2"/><ellipse rx="90" ry="16" fill="#3a2010" opacity=".6"/></g>${Wd.crowd(12, 1180, -300, 2300, .9, t, { hands: .05, dim: .5 })}</g>` : ''}
    ${gold3D(960, 170, 110, '15 DIN', prog(l, 17.6, 18.2))}`, { s: lerp(.95, 1.02, prog(l, 16.4, 22.5)), fy: 560 }); });
shot(1, 22.5, 30.4, (t, l) => { const fan = Math.sin(t * 2.4);
  return cam(`${X.anasaraRoom(t, { id: 'c1an' })}${daita(470, 330, .55, 'c1s1')}${daita(1450, 330, .55, 'c1s2', -1)}
    <g transform="translate(1440,560) rotate(${fan * 14})"><path d="M0 0 L 0 -60" stroke="#6a4a20" stroke-width="5"/><path d="M0 -60 C -60 -80 -60 -170 0 -180 C 60 -170 60 -80 0 -60Z" fill="#d8b060" stroke="#6a4a20" stroke-width="2.5"/></g>
    ${Wd.kadhaBowl(960, 960, .55, t)}`, { s: lerp(1.0, 1.12, prog(l, 22.5, 30.4)), fy: lerp(560, 640, prog(l, 22.5, 30.4)) }); }, { title: [22.8, 30.2, 'ANASARA'] });
shot(1, 30.4, 40.2, (t, l) => { const stop = prog(l, 35.5, 37.5, ease.out); return cam(`${BG('url(#skyDawnP)')}<circle cx="960" cy="240" r="260" fill="url(#sunDisc)"/>${Wd.rays(960, 240, 24, t, .1)}
  ${Wd.ratha(960, 980, .55, t, { deity: true, roll: l * 40 * (1 - stop) + stop * 140 })}<rect x="-900" y="980" width="3720" height="1100" fill="url(#road)"/>${petalsRoad(11, 990, 1500, 80)}
  ${Wd.crowd(27, 1040, -400, 2400, .6, t, { hands: .8 })}${Wd.crowd(28, 1110, -400, 2400, .95, t, { hands: .8 })}`, { s: lerp(.62, .7, prog(l, 30.4, 40.2)), fy: lerp(200, 520, prog(l, 30.4, 35, ease.inOut)), px: l > 37.4 && l < 38.2 ? noise(t * 30) * 4 : 0 }); });
shot(1, 40.2, 44.8, (t, l) => cam(`${BG('url(#skyDusk)')}<circle cx="1300" cy="420" r="240" fill="url(#sunDisc)" opacity=".8"/>${Wd.ratha(1350, 900, .48, t, { deity: true, roll: 140 })}
  <rect x="-900" y="900" width="3720" height="1100" fill="url(#road)"/>${Wd.mazar(760, 960, .8, t)}${Wd.crowd(29, 1020, 1100, 2400, .6, t, { hands: .3 })}`, { s: lerp(.8, .95, prog(l, 40.2, 44.8)), fx: lerp(1100, 800, prog(l, 40.2, 43, ease.inOut)), fy: 640 }));
shot(1, 44.8, 46.6, (t, l) => cam(`${BG('#040208')}<g opacity="${.55 + .1 * Math.sin(t * 6)}">${J.deity(960, 120, .95, { kind: 'jagannath', id: 'c1g', halo: false })}</g><rect x="-900" y="680" width="3720" height="1400" fill="#040208" opacity=".85"/>`, { s: 1 + prog(l, 44.8, 45.2, ease.out) * .06, fy: 480 }));
shot(1, 46.6, 50.91, (t, l) => cam(`${BG('#05030a')}${Wd.mazar(960, 900, 1.05, t)}<rect x="-900" y="900" width="3720" height="1100" fill="#140a10"/><rect x="-900" y="-900" width="3720" height="2880" fill="#05030a" opacity=".45"/>`,
  { s: lerp(1.1, 1.35, prog(l, 46.6, 50.9)), fy: lerp(640, 840, prog(l, 46.6, 50.9)) }));

// ===== PART 2 — intro
shot(2, 0, 8.6, (t, l) => { const r = A.rng(9); let fl = ''; for (let i = 0; i < 40; i++) { const x = 760 + r() * 400, h = 120 + r() * 240, ph = r() * 6; fl += `<path d="M${x - 30} 900 C ${x - 20} ${900 - h * .5} ${x + 10 + Math.sin(t * 6 + ph) * 14} ${900 - h * .8} ${x} ${900 - h} C ${x + 30} ${900 - h * .6} ${x + 40} ${900 - h * .3} ${x + 30} 900Z" fill="${i % 3 ? '#ff7a2a' : '#ffcf4a'}" opacity=".75"/>`; }
  return cam(`${BG('#0a0406')}<ellipse cx="960" cy="760" rx="600" ry="400" fill="url(#lampGlow)" opacity=".8"/>${fl}
    <g transform="translate(960,640)"><circle r="${90 + Math.sin(t * 3) * 6}" fill="url(#blueHeal)"/><circle r="40" fill="#e8f2ff" filter="url(#glow)"/>${[...Array(12)].map((_, i) => `<path transform="rotate(${i * 30 + t * 20})" d="M0 -50 L 8 -130 L -8 -130Z" fill="#cfe2ff" opacity=".6"/>`).join('')}</g>
    ${N.embersAnim(8, 80, 1920, 1080, t, { color: '#ffcf6a', speed: 120 })}`, { s: lerp(1.0, 1.15, prog(l, 0, 8.6)), fy: 640 }); });
shot(2, 8.6, 17.6, (t, l) => cam(`${BG('url(#bgTemple)')}${Wd.rays(960, 460, 24, t, .1)}${mandala(960, 460, 640, '#ffcf6a', .55, t, 4)}
  ${breathe(J.deity(960, 160, .85, { kind: 'jagannath', id: 'c2b', glow: .8, smile: .3 }), t, 960, 1000, .006)}${A.nilavilakku(560, 1060, .9, noise(t, 2) * 3)}${A.nilavilakku(1360, 1060, .9, noise(t, 5) * 3)}${N.petalsAnim(3, 30, 1920, 1080, t)}`,
  { s: lerp(1.05, .98, prog(l, 8.6, 17.6)), fy: 500 }), { title: [9.0, 17.4, 'JAGANNATH'] });
shot(2, 17.6, 21.39, (t, l) => { const d = prog(l, 17.8, 19.4, ease.in); return cam(`${BG('#120806')}<ellipse cx="960" cy="640" rx="500" ry="360" fill="url(#warmPool)" opacity=".6"/>${Wd.ghada(960, 760, 1.6)}
  <path transform="translate(960,${lerp(200, 640, d)})" d="M0 -26 C 14 -6 18 8 0 22 C -18 8 -14 -6 0 -26Z" fill="#e8f6ff" opacity="${d < 1 ? 1 : 0}"/>
  ${[0, 1, 2].map(k => { const p = clamp((l - 19.4 - k * .3) / 1.2); return p > 0 && p < 1 ? `<ellipse cx="960" cy="652" rx="${20 + p * 140}" ry="${5 + p * 26}" fill="none" stroke="#e8f6ff" stroke-width="${4 * (1 - p)}"/>` : ''; }).join('')}`, { s: 1.1, fy: 600 }); });

// ===== PART 3 — Snana Purnima
shot(3, 0, 4.6, (t, l) => cam(`${BG('url(#skyNight)')}${Wd.stars(3)}<circle cx="1320" cy="220" r="80" fill="#fff4d6"/><circle cx="1320" cy="220" r="200" fill="#fff2c8" opacity=".12" filter="url(#softGlow)"/>
  ${Wd.shriMandir(960, 1000, .9, t, { lit: 1 })}<rect x="-900" y="1000" width="3720" height="1100" fill="#2a1a14"/>`, { s: lerp(.85, .95, prog(l, 0, 4.6)), fy: lerp(300, 520, prog(l, 0, 4.6, ease.inOut)) }), { title: [.5, 4.4, 'JYESHTHA PURNIMA'] });
shot(3, 4.6, 14.1, (t, l) => { const xs = [400, 760, 1120, 1480].map(x => x + (l - 4.6) * 18);
  return cam(`${BG('url(#skyDawnP)')}<circle cx="960" cy="200" r="220" fill="url(#sunDisc)"/>${Wd.shriMandir(960, 760, .5, t)}<rect x="-900" y="760" width="3720" height="1300" fill="url(#road)"/>
    ${Wd.crowd(31, 800, -400, 2400, .35, t, { hands: .7 })}
    ${xs.map((x, i) => { const sw = Math.sin(t * 2.4 + i) * 6; const d = i === 3 ? X.sudarshan(x, 456, .36) : J.deity(x, i === 1 ? 470 : 420, .36, { kind: ['balabhadra', 'subhadra', 'jagannath'][i], id: 'ph' + i, fan: false, glow: .3 });
      return `<g transform="rotate(${sw} ${x} 900)">${d}</g>${[-1, 1].map(sx => J.sevak(x + sx * 150, 520, .34, { pour: 0, id: 'pc' + i + sx }).replace(/<g transform="translate\([^)]*\) rotate\([^)]*\)">\s*<path d="M-50 -30[\s\S]*?<\/g>/, '')).join('')}`; }).join('')}
    ${Wd.crowd(32, 1060, -400, 2400, .9, t, { hands: .9 })}`, { s: .9, fy: 560 }); }, { title: [5.5, 13.8, 'PAHANDI'] });
shot(3, 14.1, 23.1, (t, l) => cam(`${BG('url(#skyNight)')}${Wd.stars(4, 100, 400)}<rect x="-900" y="600" width="3720" height="1400" fill="#2a1a12"/>
  ${[...Array(5)].map((_, i) => `<rect x="${-200 + i * 520}" y="160" width="60" height="460" fill="url(#stoneWarm)" stroke="#2a1a10" stroke-width="3"/>`).join('')}
  ${X.sunaKua(960, 760, 1.1, t)}${J.sevak(1340, 330, .5, { pour: .2, id: 'sk' })}${A.nilavilakku(420, 980, .8, noise(t, 2) * 3)}`, { s: lerp(1.0, 1.12, prog(l, 14.1, 23.1)), fy: 600 }), { title: [18.9, 23.0, 'SUNA KUA'] });
shot(3, 23.1, 27.5, (t, l) => { const r = A.rng(12); let pet = ''; for (let i = 0; i < 30; i++) { const ph = (l * (.4 + r() * .3) + r()) % 1, x = 860 + r() * 200; pet += `<ellipse cx="${x + Math.sin(ph * 8) * 20}" cy="${300 + ph * 420}" rx="8" ry="5" transform="rotate(${ph * 360} ${x} ${300 + ph * 420})" fill="${['#f39a1e', '#fff3d6', '#e8344e', '#f2c14e'][i % 4]}" opacity="${ph < .9 ? .95 : 0}"/>`; }
  return cam(`${BG('#140806')}<ellipse cx="960" cy="600" rx="600" ry="420" fill="url(#warmPool)" opacity=".6"/>${Wd.ghada(960, 800, 2.2)}${pet}
    <g transform="translate(600,860)"><ellipse rx="110" ry="30" fill="url(#gold)"/><ellipse rx="90" ry="20" fill="#e8c890"/></g><g transform="translate(1320,860)"><ellipse rx="110" ry="30" fill="url(#gold)"/>${[...Array(8)].map((_, i) => `<rect x="${-60 + i * 15}" y="-20" width="12" height="12" fill="#fffaf0" transform="rotate(${i * 12})"/>`).join('')}</g>`, { s: 1.05, fy: 620 }); });
shot(3, 27.5, 32.9, (t, l) => { const hit = Math.abs(Math.sin(t * 7)); return cam(`${mandap(t)}${snanaPour16(t, { dry: true, id: 'd' })}
  ${[[300, 820], [1640, 820]].map(([x, y], i) => `<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="90" ry="40" fill="#8a3a1a" stroke="#2a1a10" stroke-width="3"/><rect x="-90" y="0" width="180" height="120" fill="#a8502a" stroke="#2a1a10" stroke-width="3"/>${J.sevak(0, -520 + hit * 6, .45, { pour: 0, id: 'dr' + i }).replace(/<g transform="translate\([^)]*\) rotate\([^)]*\)">\s*<path d="M-50 -30[\s\S]*?<\/g>/, '')}</g>`).join('')}
  ${Wd.crowd(33, 1000, -300, 2300, .6, t, { hands: .5 })}${Wd.crowd(34, 1110, -300, 2300, .9, t, { hands: .6 })}`, { s: .95, fy: 520 }); });
shot(3, 32.9, 48.4, (t, l) => { const cnt = [[36.1, 1110, 300, '35'], [38.6, 610, 300, '33'], [40.7, 860, 360, '22'], [42.9, 1330, 330, '18']];
  return cam(`${mandap(t)}${snanaPour16(t, { id: 'e' })}${Wd.crowd(5, 1000, -300, 2300, .55, t, { hands: .7 })}${Wd.crowd(6, 1110, -300, 2300, .85, t, { hands: .7 })}
    ${cnt.map(([at, x, y, n]) => gold3D(x, y, 90, n, prog(l, at, at + .3) * (l < 45.2 ? 1 : 1 - prog(l, 45.2, 45.6)), lerp(1.3, 1, prog(l, at, at + .35, ease.out)))).join('')}
    ${gold3D(960, 200, 150, '108', prog(l, 45.3, 45.7), lerp(1.3, 1, prog(l, 45.3, 45.8, ease.out)))}${gold3D(960, 262, 44, 'GHADE', prog(l, 45.6, 46))}`,
    { s: lerp(.95, 1.02, prog(l, 32.9, 48.4)), fy: 500 }); });
shot(3, 48.4, 53.8, (t, l) => cam(`${mandap(t)}${snanaPour16(t, { gaja: true, dry: true, id: 'g' })}${Wd.crowd(5, 1000, -300, 2300, .55, t, { hands: .8 })}${N.petalsAnim(48, 30, 1920, 1080, t)}`,
  { s: lerp(1.15, 1.0, prog(l, 48.4, 53.8, ease.out)), fy: 460 }), { title: [52.0, 53.8, 'GAJANAN BESHA'] });
shot(3, 53.8, 56.6, (t, l) => cam(`${BG('url(#skyDay)')}${Wd.snanaMandap(960, 700, .6, t)}${X.quartet(t, { s: .25, y: 420, xs: [800, 920, 1040, 1150], gaja: true, id: 'h' })}
  ${[0, 1, 2, 3, 4].map(k => Wd.crowd(40 + k, 760 + k * 70, -400, 2400, .3 + k * .17, t, { hands: .9 })).join('')}`, { s: lerp(.9, 1.0, prog(l, 53.8, 56.6)), fy: 620 }));
shot(3, 56.6, 63.71, (t, l) => { const d = prog(l, 57, 62); return cam(`${BG('url(#bgTemple)')}${BG('#06081e', d * .8)}${mandala(960, 520, 600, d > .5 ? '#9fb8ff' : '#ffcf6a', .4, t, 2)}
  ${J.deity(960, 140, .9, { kind: 'jagannath', id: 'c3i', eyes: d > .6 ? 'soft' : 'open', glow: .5 - d * .3, rim: d > .5 ? '#bcd6ff' : undefined })}<rect x="-900" y="-900" width="3720" height="2880" fill="#000" opacity="${prog(l, 62.6, 63.7) * .6}"/>`,
  { s: lerp(.95, 1.12, d), fy: 480 }); });

// ===== PART 4 — Anasara
shot(4, 0, 6.4, (t, l) => { const f = prog(l, .5, 3); return cam(`${BG('#0a1030')}${mandala(960, 520, 600, '#9fb8ff', .35, t, 2)}
  <g transform="translate(${noise(t * 14, 1) * 4 * f},0)">${J.deity(960, 140, .9, { kind: 'jagannath', id: 'c4a', eyes: f > .4 ? 'fever' : 'open', sweat: t, glow: .3, rim: '#bcd6ff' })}</g><ellipse cx="960" cy="560" rx="900" ry="700" fill="#7fa0ff" opacity="${f * .12}" filter="url(#softGlow)"/>`, { s: lerp(1.0, 1.08, prog(l, 0, 6.4)), fy: 480 }); });
shot(4, 6.4, 16.0, (t, l) => cam(X.anasaraRoom(t, { id: 'r1', curtain: 1 - prog(l, 7.0, 9.5, ease.inOut) }), { s: lerp(1.1, .95, prog(l, 6.4, 16)), fy: 560 }), { title: [12.6, 15.8, 'ANASARA GHAR'] });
shot(4, 16.0, 26.6, (t, l) => cam(`${BG('#1a0a08')}<rect x="-900" y="-900" width="3720" height="1760" fill="url(#stoneWarm)"/><rect x="380" y="140" width="1160" height="720" fill="#120606" stroke="#2a1a10" stroke-width="8"/>
  ${X.anasaraPati(960, 500, .9)}<rect x="-900" y="860" width="3720" height="1200" fill="#3a2418"/>${A.nilavilakku(300, 980, .8, noise(t, 1) * 3)}${A.nilavilakku(1620, 980, .8, noise(t, 4) * 3)}
  ${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${560 + i * 200},1010)"><ellipse rx="70" ry="90" fill="${['#f2b62a', '#c8241e', '#fff3d6', '#13784a', '#e07818'][i]}"/><circle cy="-110" r="34" fill="#6a3e24"/><path d="M-40 -30 L -6 -80 M40 -30 L 6 -80" stroke="#6a3e24" stroke-width="12" stroke-linecap="round"/></g>`).join('')}`,
  { s: lerp(.92, 1.02, prog(l, 16, 26.6)), fy: 560 }), { title: [19.6, 26.4, 'ANASARA PATI'] });
shot(4, 26.6, 32.3, (t, l) => cam(`${X.anasaraRoom(t, { id: 'r2' })}${daita(470, 330, .55, 'dt1')}${daita(1460, 330, .55, 'dt2', -1)}`, { s: .95, fy: 560 }), { title: [27.0, 32.0, 'DAITAPATI SEVAK'] });
shot(4, 32.3, 42.0, (t, l) => cam(`${X.saberCave(t, { id: 'c' })}<rect x="-900" y="-900" width="3720" height="2880" fill="#3a2a10" opacity=".18"/>`, { s: lerp(1.0, 1.1, prog(l, 32.3, 42)), fx: lerp(860, 960, prog(l, 32.3, 42)), fy: 600 }), { title: [34.4, 41.8, 'VISHWAVASU'] });
shot(4, 42.0, 49.7, (t, l) => cam(`${X.anasaraRoom(t, { id: 'r3' })}${Wd.kadhaBowl(960, 960, .55, t)}${daita(560, 340, .52, 'dt3')}`, { s: lerp(1.0, 1.15, prog(l, 42, 49.7)), fy: lerp(560, 700, prog(l, 42, 49.7)) }), { title: [48.4, 49.6, 'KAADHA'] });
shot(4, 49.7, 58.8, (t, l) => cam(`${BG('#1a0a08')}<ellipse cx="960" cy="560" rx="700" ry="500" fill="url(#warmPool)" opacity=".5"/>
  <g transform="translate(700,700)">${[...Array(10)].map((_, i) => `<path transform="rotate(${-60 + i * 12})" d="M0 0 L 0 -${120 + (i % 3) * 40}" stroke="#7a5a2a" stroke-width="${8 - (i % 3) * 2}"/>`).join('')}<ellipse rx="120" ry="30" fill="#5a3a1a"/></g>
  <g transform="translate(1220,720)"><path d="M-70 0 C -100 -80 -60 -160 0 -160 C 60 -160 100 -80 70 0Z" fill="url(#potGold)" stroke="#6a3a0a" stroke-width="3"/><ellipse cy="-156" rx="40" ry="10" fill="#c8891f"/><path d="M-60 -60 Q 0 -40 60 -60" stroke="#bd201b" stroke-width="5" fill="none"/></g>
  ${Wd.kadhaBowl(960, 880, .6, t)}`, { s: lerp(1.0, 1.1, prog(l, 49.7, 58.8)), fy: 640 }), { title: [49.8, 52.4, 'DASHAMULA · PHULURI TEL'] });
shot(4, 58.8, 66.0, (t, l) => { const o = prog(l, 59.2, 61, ease.inOut); return cam(`${BG('#140806')}${Wd.templeDoors(960, 980, .95, t, 1 - o)}${o > .3 ? Wd.rays(960, 500, 24, t, .12 * o) : ''}
  <rect x="-900" y="980" width="3720" height="1100" fill="#2a140c"/>${Wd.crowd(12, 1180, -300, 2300, .9, t, { hands: .9 * o })}${N.petalsAnim(58, 40, 1920, 1080, t, { op: o })}`, { s: lerp(1.0, 1.08, prog(l, 58.8, 66)), fy: 560 }); }, { title: [63.8, 65.9, 'NAVA YAUVANA'] });
shot(4, 66.0, 68.7, (t, l) => cam(`${BG('url(#skyDawnP)')}<circle cx="960" cy="200" r="260" fill="url(#sunDisc)"/>${Wd.ratha(960, 1000, .62, t, { deity: true, roll: l * 40 })}<rect x="-900" y="1000" width="3720" height="1100" fill="url(#road)"/>${Wd.crowd(27, 1080, -400, 2400, .8, t, { hands: .8 })}`,
  { s: .62, fy: lerp(200, 520, prog(l, 66, 68.7, ease.inOut)) }), { title: [66.4, 68.6, 'RATH YATRA'] });
shot(4, 68.7, 76.6, (t, l) => cam(`${BG('#050a22')}${Wd.stars(9, 140, 900)}<g transform="translate(960,640)"><circle r="320" fill="#1e4a8a"/><path d="M-200 -120 C -120 -180 -40 -100 40 -150 C 120 -200 200 -100 240 -40 C 160 0 80 -40 0 20 C -80 80 -160 20 -220 -20Z" fill="#2a7a4a" opacity=".8"/><circle r="320" fill="url(#blueHeal)" opacity=".4"/></g>
  <g opacity="${prog(l, 71, 74)}">${mandala(960, 380, 520, '#ffcf6a', .4, t, 3)}${J.deity(960, 60, .55, { kind: 'jagannath', id: 'c4j', eyes: l > 74.5 ? 'fever' : 'soft', glow: .6, fan: false })}</g>`, { s: lerp(.9, 1.05, prog(l, 68.7, 76.6)), fy: 520 }));
shot(4, 76.6, 80.2, (t, l) => cam(`${BG('#05030a')}<ellipse cx="960" cy="640" rx="420" ry="300" fill="url(#lampGlow)" opacity=".85"/>${Wd.lampDiya(960, 700, 1.6, t, 7)}`, { s: lerp(1.0, 1.25, prog(l, 76.6, 80.2)), fy: 640 }));

// ===== PART 5 — Madhavdas
shot(5, 0, 10.1, (t, l) => cam(`${Wd.puriLane(t, { lamps: 1 })}${petalsRoad(9, 1000, 1400, 30)}<g transform="translate(0,${Math.abs(Math.sin(l * 3.2)) * -6})">${J.madhav(960, 300 + l * 5, .7 + l * .01, { pose: 'mala', eyes: blink(t, 'lowered', .3), id: 'p5a' })}</g>`,
  { s: lerp(.85, .98, prog(l, 0, 10.1)), fy: lerp(540, 620, prog(l, 0, 10.1)) }), { title: [1.5, 9.8, 'MADHAVDAS'] });
shot(5, 10.1, 21.2, (t, l) => cam(`${BG('url(#skyDawnP)')}${Wd.shriMandir(960, 900, .9, t)}${[...Array(5)].map((_, i) => `<rect x="${560 - i * 30}" y="${900 + i * 30}" width="${800 + i * 60}" height="30" fill="${i % 2 ? '#d8b88a' : '#c8a070'}" stroke="#6a4a2a" stroke-width="1.5"/>`).join('')}
  <rect x="-900" y="1050" width="3720" height="1000" fill="url(#road)"/>
  ${J.madhav(760, 380, .62, { pose: l < 15 ? 'anjali' : 'reach', eyes: l < 15 ? 'closed' : 'lowered', mouth: speaking(t) ? 'soft' : 'smile', id: 'p5b' })}
  ${l > 15 ? `<g transform="translate(940,620)"><ellipse rx="70" ry="16" fill="#2a8a3a" stroke="#0e4a1a" stroke-width="2"/>${[...Array(6)].map((_, i) => J.marigoldBall(-40 + i * 16, -8, 7, ['#fff8e0', '#f39a1e'][i % 2])).join('')}</g>` : ''}
  ${N.embersAnim(51, 30, 1920, 1080, t, { color: '#ffe7a0', speed: 15, op: .5 })}`, { s: lerp(1.0, 1.1, prog(l, 10.1, 21.2)), fx: 860, fy: 620 }));
shot(5, 21.2, 30.7, (t, l) => cam(`${Wd.hutInterior(t, { night: 1, window: 'night' })}${J.madhavLying(980, 990, .9, { id: 'p5c', fever: true, lift: Math.max(0, Math.sin(prog(l, 25, 28) * Math.PI)) * .4 })}`, { s: lerp(.85, 1.05, prog(l, 21.2, 30.7)), fx: lerp(900, 700, prog(l, 21.2, 30.7)), fy: lerp(640, 820, prog(l, 21.2, 30.7)) }));
shot(5, 30.7, 33.4, (t, l) => cam(`${Wd.hutInterior(t, { night: 1, window: 'night' })}${J.madhavLying(980, 990, .9, { id: 'p5d', fever: true })}<rect x="-900" y="-900" width="3720" height="2880" fill="#000" opacity=".25"/>`, { s: .7, fy: 560 }));
shot(5, 33.4, 41.5, (t, l) => { const o = prog(l, 33.5, 34.5, ease.out); return cam(`${BG('url(#mudWall)')}<rect x="-900" y="-900" width="3720" height="660" fill="url(#thatch)"/><rect x="-900" y="-216" width="3720" height="70" fill="url(#patta)" opacity=".9"/>
  <path d="M780 920 L 780 360 Q 960 260 1140 360 L 1140 920Z" fill="url(#skyDawnP)"/><circle cx="960" cy="560" r="220" fill="url(#sunDisc)" opacity="${o}"/>
  <path d="M780 360 Q 870 300 960 300 L 960 920 L 780 920Z" fill="url(#woodDoor)" stroke="#2a1a10" stroke-width="3" transform="translate(780,0) scale(${1 - o * .85},1) translate(-780,0)"/>
  <path d="M1140 360 Q 1050 300 960 300 L 960 920 L 1140 920Z" fill="url(#woodDoor)" stroke="#2a1a10" stroke-width="3" transform="translate(1140,0) scale(${1 - o * .85},1) translate(-1140,0)"/>
  <path d="M750 930 L 750 350 Q 960 220 1170 350 L 1170 930 L 1140 930 L 1140 360 Q 960 260 780 360 L 780 930Z" fill="#4a2a16" stroke="#2a1a10" stroke-width="4"/>
  <rect x="-900" y="920" width="3720" height="1100" fill="url(#floorMud)"/><path d="M780 920 L 1140 920 L 1600 1300 L 320 1300Z" fill="#ffe2a0" opacity="${o * .3}"/>
  <g opacity="${prog(l, 34, 34.8)}">${J.boy(960, 300, 1.0, { id: 'p5e', eyes: blink(t, 'open', .5) })}</g>${Wd.shafts(960, 360, 0, 4, t, .25 * o)}`,
  { s: lerp(1.0, l > 37.3 ? 1.9 : 1.05, prog(l, 37.3, 39, ease.inOut)), fy: lerp(600, 440, prog(l, 37.3, 39, ease.inOut)) }); });
shot(5, 41.5, 44.7, (t, l) => cam(`${Wd.hutInterior(t, { night: 0 })}${J.madhavLying(1240, 1000, .8, { id: 'p5f', eyes: 'lowered', mouth: 'smile' })}${J.boy(980, 470, .85, { pose: 'fan', phase: t * .9, id: 'p5f2', eyes: blink(t, 'lowered', .9) })}`, { s: .9, fx: 1000, fy: 700 }));
shot(5, 44.7, 47.0, (t, l) => cam(`${Wd.ghat(t)}${J.boy(960, 400, .9, { pose: 'wash', phase: (Math.sin(t * 7) + 1) / 2, id: 'p5g' })}`, { s: 1.0, fy: 600 }));
shot(5, 47.0, 50.7, (t, l) => cam(`${Wd.hutInterior(t, { night: 0 })}${madhavBed(820, 260, 1.0, { id: 'p5h', eyes: 'lowered', mouth: speaking(t) ? 'open' : 'smile', lift: .25, tilt: 4 })}${J.boy(1120, 377, 1.1, { pose: 'bowl', id: 'p5h2', eyes: blink(t, 'lowered', .2) })}`, { s: 1.05, fx: 980, fy: 560 }));
shot(5, 50.7, 56.5, (t, l) => { const sky = (l - 50.7) * 2.2; return cam(`${Wd.hutInterior(t, { night: Math.sin(sky) < 0 ? .8 : 0, window: Math.sin(sky) < 0 ? 'night' : 'day' })}${madhavBed(960, 240, 1.0, { id: 'p5i', eyes: 'lowered', mouth: 'smile', lift: prog(l, 50.7, 56.5) * .5, tilt: 0 })}`, { s: 1.0, fy: 560 }); });
shot(5, 56.5, 61.0, (t, l) => cam(`${Wd.hutInterior(t, { night: 0 })}${madhavBed(960, 160, 1.7, { id: 'p5j', eyes: 'open', look: 3, mouth: 'soft', tilt: -4 })}`, { s: lerp(1.05, 1.15, prog(l, 56.5, 61)), fy: 420 }));
shot(5, 61.0, 69.0, (t, l) => { const d = prog(l, 63.5, 66.5, ease.inOut); return cam(`${BG('url(#mudWall)')}<ellipse cx="960" cy="470" rx="${500 + d * 300}" ry="${500 + d * 300}" fill="url(#lampGlow)" opacity="${.3 + d * .6}"/>${mandala(960, 470, 600, '#ffcf6a', d * .5, t, 6)}
  <g transform="translate(960,120) scale(4.4)">${J.boyHead({ id: 'p5k', divine: d, eyes: 'open' })}</g>${burst(960, 420, prog(l, 66.3, 67), 50, 8)}`, { s: lerp(1.0, 1.12, prog(l, 61, 69)), fy: 440 }); });
shot(5, 69.0, 70.69, (t, l) => cam(`${Wd.hutInterior(t, { night: 0 })}${BG('#ffcf6a', .2)}${madhavBed(960, 160, 1.7, { id: 'p5l', eyes: 'wide', mouth: 'open', tilt: 0 })}`, { s: 1.15, fy: 420 }));

// ===== PART 6 — the Lord takes the fifteen days
shot(6, 0, 6.2, (t, l) => cam(`${Wd.hutInterior(t, { night: 0 })}${BG('#ffcf6a', .16)}${Wd.rays(1180, 440, 24, t, .1)}${mandala(1180, 440, 560, '#ffcf6a', .5, t, 4)}
  ${breathe(J.deity(1180, 230, .58, { kind: 'jagannath', id: 'p6a', glow: .8, smile: .2 }), t, 1180, 800, .006)}${madhavBed(680, 300, .95, { id: 'p6a2', pose: 'anjali', eyes: 'open', look: 4, tears: true, mouth: speaking(t) ? 'open' : 'soft', tilt: 6 })}
  ${N.embersAnim(61, 60, 1920, 1080, t, { color: '#ffe7a0', speed: 30 })}`, { s: lerp(.95, 1.0, prog(l, 0, 6.2)), fy: 560 }));
shot(6, 6.2, 14.2, (t, l) => cam(`${Wd.hutInterior(t, { night: 0 })}${BG('#ffcf6a', .18)}<ellipse cx="1400" cy="400" rx="600" ry="700" fill="url(#lampGlow)" opacity=".7"/>${madhavBed(960, 160, 1.6, { id: 'p6b', pose: 'anjali', eyes: 'lowered', tears: true, mouth: speaking(t) ? 'open' : 'soft', tilt: 0 })}`, { s: lerp(1.05, 1.12, prog(l, 6.2, 14.2)), fy: 460 }));
shot(6, 14.2, 23.2, (t, l) => cam(`${BG('url(#bgTemple)')}${mandala(960, 480, 640, '#ffcf6a', .55, t, 4)}${Wd.rays(960, 480, 24, t, .08)}${J.deity(960, 150, .9, { kind: 'jagannath', id: 'p6c', smile: prog(l, 14.4, 15.4, ease.out) + (speaking(t) ? .15 : 0), glow: .8 })}`, { s: lerp(1.0, 1.08, prog(l, 14.2, 23.2)), fy: 480 }));
shot(6, 23.2, 31.2, (t, l) => { const d = prog(l, 26, 29, ease.inOut); return cam(`${Wd.hutInterior(t, { night: 0 })}${BG('#ffcf6a', .14)}${mandala(960, 440, 560, '#ffcf6a', .4, t, 3)}
  <g opacity="${1 - d}">${J.boy(960, 380, 1.05, { pose: 'fan', phase: t * .9, id: 'p6d', eyes: 'lowered' })}</g><g opacity="${d}">${J.deity(960, 220, .6, { kind: 'jagannath', id: 'p6d2', glow: .8, smile: .5 })}</g>`, { s: 1.0, fy: 560 }); });
shot(6, 31.2, 40.3, (t, l) => { const p = prog(l, 36, 39.8);
  const wisps = (() => { const r = A.rng(77); let o = ''; for (let i = 0; i < 70; i++) { const q = clamp(p * 1.5 - r() * .5), x0 = 600 + r() * 160, y0 = 620 + r() * 180, x = lerp(x0, 1180 + (r() - .5) * 60, q), y = lerp(y0, 440 + (r() - .5) * 80, q) - Math.sin(q * Math.PI) * 200;
    o += q > 0 && q < 1 ? `<circle cx="${x}" cy="${y}" r="${6 + r() * 10}" fill="${q < .6 ? '#5a3a7a' : '#ffe08a'}" opacity="${.5 * Math.sin(q * Math.PI)}" filter="url(#glow)"/>` : ''; } return o; })();
  return cam(`${Wd.hutInterior(t, { night: 0 })}${BG('#ffcf6a', .12 + p * .1)}${l < 36.5 ? `<g opacity="${1 - prog(l, 35.8, 36.5)}">${BG('#0c0610', .85)}${fifteen(960, 520, 270, t, 32.6, 34.6)}${gold3D(960, 575, 170, '15', prog(l, 32.6, 33))}</g>` : ''}
    <g opacity="${prog(l, 35.8, 36.5)}">${mandala(1180, 440, 520 + p * 80, '#ffcf6a', .45 + p * .2, t, 4)}${J.deity(1180, 230, .58, { kind: 'jagannath', id: 'p6e', glow: .7 + p * .3, smile: .5, eyes: p > .6 ? 'soft' : 'open' })}
    ${madhavBed(680, 300, .95, { id: 'p6e2', pose: 'anjali', eyes: p > .5 ? 'closed' : 'open', look: 4, mouth: 'smile', fever: p < .4, tilt: 6 })}${wisps}</g>`, { s: 1.0, fy: 560 }); });
shot(6, 40.3, 50.9, (t, l) => cam(`${BG('url(#skyNight)')}${Wd.stars(5)}<circle cx="1460" cy="180" r="54" fill="#f4f6ff"/>${Wd.shriMandir(960, 980, .95, t, { lit: 1 })}<rect x="-900" y="980" width="3720" height="1100" fill="#3a2418"/>
  ${[...Array(24)].map((_, i) => Wd.clayDiya(380 + i * 50, 1010 + (i % 2) * 14, .5, t, i)).join('')}${Wd.crowd(25, 1100, -300, 2300, .6, t, { hands: .15, dim: .35 })}`, { s: lerp(.8, .9, prog(l, 40.3, 50.9)), fy: lerp(380, 600, prog(l, 40.3, 50.9, ease.inOut)) }), { title: [41.5, 50.6, 'HAR SAAL · 15 DIN'] });
shot(6, 50.9, 63.56, (t, l) => cam(`${BG('url(#skyDawnP)')}<circle cx="960" cy="560" r="300" fill="url(#sunDisc)"/>${Wd.rays(960, 560, 24, t, .12)}
  <g opacity="${1 - prog(l, 56, 57.5)}">${J.deity(960, 130, .8, { kind: 'jagannath', id: 'p6g', glow: .7, eyes: 'soft', smile: .4 })}</g>
  <g opacity="${prog(l, 56, 57.5)}">${madhavBed(960, 140, 1.5, { id: 'p6g2', pose: 'anjali', eyes: 'closed', mouth: 'smile', tilt: 0 })}</g>${N.petalsAnim(62, 26, 1920, 1080, t, { speed: 40 })}`, { s: lerp(1.0, 1.08, prog(l, 50.9, 63.5)), fy: 500 }));

// ===== PART 7 — Salbeg: from soldier to devotee
shot(7, 0, 8.0, (t, l) => cam(`${X.mughalCamp(t)}${lalbeg(960, 200, .75, { pose: 'point', id: 'p7a' })}`, { s: lerp(.9, 1.0, prog(l, 0, 8)), fy: 580 }), { title: [5.6, 7.9, 'LALBEG'] });
shot(7, 8.0, 13.9, (t, l) => cam(`${BG('url(#mudWall)')}<rect x="-900" y="860" width="3720" height="1200" fill="url(#floorMud)"/>${Wd.rays(960, 300, 20, t, .06)}
  ${lalbeg(700, 160, .78, { id: 'p7b' })}${K.mother(1220, 175, .8, { id: 'p7b2', eyes: 'lowered', mouth: 'smile' })}`, { s: lerp(.95, 1.02, prog(l, 8, 13.9)), fy: 560 }), { title: [12.2, 13.8, 'SALBEG'] });
shot(7, 13.9, 17.4, (t, l) => cam(`${X.mughalCamp(t)}${K.salbeg(960, 200, .78, { pose: 'raise', id: 'p7c', eyes: 'open' })}`, { s: lerp(1.0, 1.06, prog(l, 13.9, 17.4)), fy: 560 }));
shot(7, 17.4, 19.8, (t, l) => cam(`${X.battle(t)}`, { s: 1.0, fy: 540, px: noise(t * 8) * 6, py: noise(t * 8, 3) * 4 }));
shot(7, 19.8, 22.2, (t, l) => cam(`${X.sickChamber(t, 1)}${X.lyingOn(K.salbeg, 960, 900, .85, { id: 'p7e', eyes: 'closed', sad: true, bandage: true })}${K.man(1400, 300, .55, VAIDYA, { id: 'vd', eyes: 'lowered', sad: true })}`, { s: .9, fy: 640 }));
shot(7, 22.2, 29.7, (t, l) => cam(`${X.sickChamber(t, 1)}${X.lyingOn(K.salbeg, 820, 960, .85, { id: 'p7f', eyes: 'closed', sad: true, bandage: true })}${K.mother(1250, 200, .8, { id: 'p7f2', eyes: 'open', mouth: speaking(t) ? 'open' : 'soft', tears: true, sad: true })}`, { s: lerp(.95, 1.05, prog(l, 22.2, 29.7)), fx: 1000, fy: 620 }));
shot(7, 29.7, 39.6, (t, l) => { const g = prog(l, 36.5, 39.4); return cam(`${X.sickChamber(t, 1)}${BG('#0a0e30', .4)}<ellipse cx="960" cy="420" rx="${300 + g * 300}" ry="${300 + g * 300}" fill="url(#blueHeal)" opacity="${g}"/>
  <g transform="translate(960,90) scale(2.6)">${K.man(0, 0, 1, K.P.salbeg, { id: 'p7g', eyes: 'closed', sad: g < .5, bandage: true, mouth: l > 37.3 && l < 38.6 ? 'open' : 'soft' })}</g>${N.embersAnim(71, 50, 1920, 1080, t, { color: '#cfe2ff', speed: 20, op: g })}`, { s: lerp(1.0, 1.08, prog(l, 29.7, 39.6)), fy: 420 }); });
shot(7, 39.6, 43.0, (t, l) => { const g = prog(l, 39.8, 42.6); return cam(`${X.sickChamber(t, 1)}${X.lyingOn(K.salbeg, 960, 900, .85, { id: 'p7h', eyes: 'closed', mouth: 'smile', bandage: g < .8 })}<ellipse cx="560" cy="900" rx="${200 + g * 300}" ry="${200 + g * 200}" fill="url(#blueHeal)" opacity="${.9 * Math.sin(g * Math.PI) + .2}"/>`, { s: .95, fx: 800, fy: 760 }); });
shot(7, 43.0, 50.3, (t, l) => { const drop = prog(l, 45.6, 46.6, ease.in); return cam(`${BG('url(#skyDawnP)')}<circle cx="960" cy="420" r="260" fill="url(#sunDisc)"/>${Wd.rays(960, 420, 24, t, .1)}<rect x="-900" y="900" width="3720" height="1100" fill="#7a6a42"/>
  ${l < 47.3 ? K.salbeg(960, 140, .8, { pose: 'stand', id: 'p7i', eyes: 'lowered' }) : K.salbeg(960, 140, .8, { devotee: true, pose: 'anjali', id: 'p7i2', eyes: 'closed', mouth: 'smile' })}
  <g transform="translate(${1060 + drop * 40},${560 + drop * 340}) rotate(${-30 + drop * 100})" opacity="${l < 47.3 ? 1 : 1 - prog(l, 47.3, 48)}"><path d="M0 0 L 0 -260" stroke="#c8c8d0" stroke-width="12"/><rect x="-26" y="0" width="52" height="14" fill="url(#gold)"/><rect x="-7" y="14" width="14" height="50" fill="#3a2010"/></g>`, { s: lerp(.95, 1.05, prog(l, 43, 50.3)), fy: 540 }); });
shot(7, 50.3, 60.6, (t, l) => { const xs = lerp(300, 760, prog(l, 50.3, 53.5)); return cam(`${X.gateScene(t)}${guardM(1060, 560, .46, 'g1')}${guardM(1220, 560, .46, 'g2', -1)}<path d="M1020 780 L 1260 740" stroke="url(#wood)" stroke-width="10"/>
  ${K.salbeg(xs, 540, .48, { devotee: true, pose: l > 54.5 ? 'anjali' : 'stand', id: 'p7j', eyes: l > 56 ? 'lowered' : 'open', sad: l > 56 })}`, { s: lerp(1.0, 1.3, prog(l, 53, 60.6)), fx: lerp(960, 900, prog(l, 53, 60.6)), fy: lerp(560, 760, prog(l, 53, 60.6)) }); });
shot(7, 60.6, 71.8, (t, l) => cam(`${BG('url(#skyDusk)')}<circle cx="1500" cy="420" r="200" fill="url(#sunDisc)"/>${Wd.shriMandir(1350, 860, .55, t, { lit: .5 })}<rect x="-900" y="860" width="3720" height="1200" fill="url(#road)"/>
  <path d="M300 980 L 860 980 L 840 920 L 320 920Z" fill="url(#stoneWarm)" stroke="#2a1a10" stroke-width="3"/>${seated(K.P.salbegDevotee, 580, 500, .82, { pose: 'offer', id: 'p7k', eyes: l < 66 ? 'lowered' : 'open', look: l > 66 && l < 69 ? 6 : 0 })}
  ${X.palmLeaf(580, 800, .5, l)}`, { s: lerp(1.0, .9, prog(l, 60.6, 71.8)), fx: lerp(760, 960, prog(l, 60.6, 71.8)), fy: 600 }), { title: [64.2, 71.6, 'BADA DANDA'] });
shot(7, 71.8, 80.77, (t, l) => { const w = prog(l, 72, 80.7); return cam(`${X.roadside(t, { dusk: true })}<g transform="translate(${lerp(960, 900, w)},${lerp(480, 560, w)}) scale(${lerp(.5, .2, w)})"><g transform="translate(0,${Math.abs(Math.sin(l * 3)) * -12})">${K.salbeg(0, 0, 1, { devotee: true, pose: 'stand', id: 'p7l' })}</g></g>`, { s: 1.0, fy: 560 }); }, { title: [76.8, 80.5, 'VRINDAVAN KI OR'] });

// ===== PART 8 — the chariot waits
shot(8, 0, 10.1, (t, l) => cam(`${X.vrindavan(t)}${K.salbeg(760, 340, .6, { devotee: true, pose: 'anjali', eyes: 'closed', mouth: speaking(t) ? 'open' : 'smile', id: 'p8a' })}`, { s: lerp(1.0, 1.08, prog(l, 0, 10.1)), fy: 560 }), { title: [.4, 4.4, 'VRINDAVAN'] });
shot(8, 10.1, 16.5, (t, l) => cam(`${X.vrindavan(t)}<g transform="translate(960,80) scale(2.4)">${K.man(0, 0, 1, K.P.salbegDevotee, { id: 'p8b', eyes: 'open', mouth: 'smile', look: 2 })}</g>`, { s: 1.05, fy: 420 }));
shot(8, 16.5, 28.0, (t, l) => { const fall = prog(l, 18.4, 21.5, ease.inOut); return cam(`${X.roadside(t, { dusk: true })}
  <g transform="translate(${lerp(820, 1300, prog(l, 16.5, 18.4))},${lerp(420, 300, prog(l, 16.5, 18.4))}) rotate(${fall * 8}) scale(${lerp(.45, .72, prog(l, 16.5, 18.4))})">${K.salbeg(0, 0, 1, { devotee: true, pose: 'stand', id: 'p8c', eyes: fall > .5 ? 'closed' : 'lowered', sad: true })}</g>`, { s: lerp(1.0, 1.2, prog(l, 18, 28)), fx: lerp(960, 1300, prog(l, 18, 22)), fy: lerp(560, 700, prog(l, 18, 22)) }); });
shot(8, 28.0, 36.4, (t, l) => cam(`${X.roadside(t, { dusk: true })}${BG('#1a0e20', .3)}<g transform="translate(960,80) scale(2.4)">${K.man(0, 0, 1, K.P.salbegDevotee, { id: 'p8d', pose: 'anjali', eyes: l > 31 ? 'closed' : 'open', tears: true, sad: true, mouth: speaking(t) ? 'open' : 'soft' })}</g>`, { s: lerp(1.0, 1.08, prog(l, 28, 36.4)), fy: 460 }));
shot(8, 36.4, 46.5, (t, l) => cam(`${BG('url(#skyDawnP)')}<circle cx="960" cy="200" r="280" fill="url(#sunDisc)"/>${Wd.rays(960, 200, 24, t, .1)}${Wd.ratha(960, 1000, .62, t, { deity: true, roll: l * 40 })}<rect x="-900" y="1000" width="3720" height="1100" fill="url(#road)"/>${petalsRoad(81, 1010, 1600, 90)}
  ${Wd.crowd(27, 1080, -400, 2400, .7, t, { hands: .8 })}${Wd.crowd(28, 1180, -400, 2400, 1, t, { hands: .8 })}${N.petalsAnim(81, 30, 1920, 1080, t, { speed: 70 })}`, { s: .62, fy: lerp(-80, 560, prog(l, 36.4, 42, ease.inOut)) }), { title: [41.6, 46.3, 'NANDIGHOSHA'] });
shot(8, 46.5, 56.3, (t, l) => { const strain = Math.sin(t * 8) * 4; return cam(`${BG(l < 52 ? 'url(#skyDawnP)' : 'url(#skyDusk)')}<circle cx="${lerp(960, 1500, prog(l, 46.5, 56.3))}" cy="${lerp(200, 520, prog(l, 46.5, 56.3))}" r="260" fill="url(#sunDisc)"/>
  ${Wd.ratha(960, 1000, .62, t, { deity: true, roll: 380 })}<rect x="-900" y="1000" width="3720" height="1100" fill="url(#road)"/>
  <g transform="translate(${strain},0)">${Wd.crowd(27, 1080, -400, 2400, .7, t, { hands: .3 })}${Wd.crowd(28, 1180, -400, 2400, 1, t, { hands: .2 })}</g>
  ${l > 53.4 ? J.sevak(1460, 560, .4, { pour: 0, id: 'pj' }).replace(/<g transform="translate\([^)]*\) rotate\([^)]*\)">\s*<path d="M-50 -30[\s\S]*?<\/g>/, '') : ''}`, { s: .7, fy: 560 }); }, { title: [54.9, 56.2, 'GHANTE BEET GAYE'] });
shot(8, 56.3, 63.6, (t, l) => { const w = prog(l, 56.5, 63); return cam(`${BG('url(#skyDusk)')}${Wd.ratha(960, 760, .4, t, { deity: true, roll: 380 })}<rect x="-900" y="760" width="3720" height="1300" fill="url(#road)"/>
  ${Wd.crowd(91, 860, -400, 2400, .5, t, { hands: .3 })}${Wd.crowd(92, 960, -400, 760, .9, t)}${Wd.crowd(93, 960, 1160, 2400, .9, t)}
  <g transform="translate(960,${lerp(1060, 860, w)}) scale(${lerp(.62, .42, w)})"><g transform="translate(0,-935) rotate(${Math.sin(l * 4) * 2} 0 900)">${K.salbeg(0, 0, 1, { devotee: true, pose: 'stand', id: 'p8g', eyes: 'lowered', sad: true })}</g></g>`, { s: lerp(.9, 1.0, w), fy: 640 }); }, { title: [62.9, 63.6, 'SALBEG'] });
shot(8, 63.6, 66.8, (t, l) => cam(`${BG('url(#skyDusk)')}${Wd.ratha(960, 1080, .9, t, { roll: 380 })}<rect x="-900" y="1060" width="3720" height="1100" fill="url(#road)"/>
  ${X.lyingOn((x, y, s, o) => K.salbeg(x, y, s, { ...o, devotee: true }), 800, 1010, .5, { id: 'p8h', eyes: 'closed' }, '#00000000').replace(/<rect x="-600"[^>]*\/>\s*<rect x="-580"[^>]*\/>\s*<ellipse cx="-440"[^>]*\/>/, '')}`, { s: 1.0, fy: 760 }));
shot(8, 66.8, 72.0, (t, l) => cam(`${BG('#120a1a')}${Wd.rays(960, 420, 24, t, .1)}${mandala(960, 420, 640, '#ffcf6a', .5, t, 3)}${J.deity(960, 110, .95, { kind: 'jagannath', id: 'p8i', glow: .8, look: -.2 })}`, { s: lerp(1.0, 1.2, prog(l, 66.8, 72)), fy: lerp(480, 400, prog(l, 66.8, 72)) }));
shot(8, 72.0, 77.8, (t, l) => cam(`${BG('url(#skyDusk)')}${BG('#ffcf6a', .18)}<ellipse cx="960" cy="380" rx="700" ry="600" fill="url(#lampGlow)" opacity=".8"/><g transform="translate(960,90) scale(2.5)">${K.man(0, 0, 1, K.P.salbegDevotee, { id: 'p8j', pose: 'anjali', eyes: l < 75 ? 'open' : 'closed', look: 0, tears: true, mouth: 'smile' })}</g>${N.embersAnim(87, 60, 1920, 1080, t, { color: '#ffe7a0', speed: 30 })}`, { s: lerp(1.0, 1.06, prog(l, 72, 77.8)), fy: 430 }));
shot(8, 77.8, 81.63, (t, l) => cam(`${BG('url(#skyDusk)')}<circle cx="1400" cy="420" r="240" fill="url(#sunDisc)"/>${Wd.ratha(960, 1000, .62, t, { deity: true, roll: 380 + prog(l, 78.4, 81.6) * 120 })}<rect x="-900" y="1000" width="3720" height="1100" fill="url(#road)"/>
  ${Wd.crowd(27, 1080, -400, 2400, .7, t, { hands: .9 })}${Wd.crowd(28, 1180, -400, 2400, 1, t, { hands: .9 })}${N.petalsAnim(88, 40, 1920, 1080, t, { speed: 80 })}`, { s: .66, fy: 520, px: -prog(l, 78.4, 81.6) * 60 }));

// ===== PART 9 — the bhajan and the mazar
shot(9, 0, 8.0, (t, l) => cam(`${BG('#140c08')}<ellipse cx="1300" cy="520" rx="500" ry="400" fill="url(#warmPool)" opacity=".6"/>${Wd.clayDiya(1360, 760, 1.4, t, 4)}
  ${seated({ ...K.P.salbegDevotee, beard: 'long', old: true, id: 'sold' }, 860, 230, 1.05, { pose: 'offer', id: 'p9a', eyes: 'lowered', mouth: speaking(t) ? 'soft' : 'smile' })}${X.palmLeaf(860, 560, .62, l)}`, { s: lerp(1.0, 1.1, prog(l, 0, 8)), fx: 900, fy: 560 }), { title: [4.9, 7.9, 'AHE NILA SAILA'] });
shot(9, 8.0, 11.9, (t, l) => cam(`${X.odishaHomes(t)}`, { s: lerp(1.0, 1.06, prog(l, 8, 11.9)), fy: 620 }));
shot(9, 11.9, 16.2, (t, l) => cam(`${BG('url(#skyDusk)')}<circle cx="1300" cy="420" r="200" fill="url(#sunDisc)" opacity=".7"/><rect x="-900" y="900" width="3720" height="1100" fill="url(#road)"/>${Wd.mazar(960, 960, .9, t)}`, { s: lerp(.9, 1.0, prog(l, 11.9, 16.2)), fy: 640 }));
shot(9, 16.2, 23.95 + TAIL, (t, l) => { const stop = prog(l, 16.4, 18.5, ease.out); return cam(`${BG('url(#skyDusk)')}<circle cx="1200" cy="420" r="240" fill="url(#sunDisc)" opacity=".8"/>
  ${Wd.ratha(lerp(1650, 1320, stop), 900, .48, t, { deity: true, roll: 60 + stop * 50 })}<rect x="-900" y="900" width="3720" height="1100" fill="url(#road)"/>${petalsRoad(98, 910, 1400, 60)}
  ${Wd.mazar(760, 960, .8, t)}${Wd.crowd(99, 1020, 1100, 2400, .6, t, { hands: .5 })}${N.petalsAnim(99, 30, 1920, 1080, t, { speed: 40 })}`, { s: lerp(.8, .9, prog(l, 16.2, 24)), fx: lerp(1100, 900, prog(l, 16.2, 22, ease.inOut)), fy: 600 }); }, { title: [23.9, 26.9, 'JAI JAGANNATH', 'big'] });

// ------------------------------------------------------------ captions (Hinglish), part-relative [part, start, end, text]
const CAPS_REL = [
  [1, 0, 9.3, 'Har saal Jyeshtha Purnima ko Puri mein Bhagwan Jagannath ko ★108 ghadon★ ke jal se snaan karaya jaata hai.'],
  [1, 9.4, 12.9, 'Aur phir ek ajeeb baat hoti hai.'], [1, 13.0, 16.3, 'Kehte hain, Bhagwan ko ★bukhaar★ ho jaata hai.'],
  [1, 16.4, 19.3, 'Mandir ke darwaaze ★pandrah din★ ke liye band ho jaate hain.'], [1, 19.5, 22.4, 'Na darshan, na bhog.'],
  [1, 22.6, 30.3, 'Andar Bhagwan ko ★kaadha★ pilaaya jaata hai, dawa lagaai jaati hai — jaise kisi ★bimaar bachche★ ki seva ho rahi ho.'],
  [1, 30.4, 40.0, 'Aur jab woh theek hokar Rath Yatra par nikalte hain… hazaaron logon ke kheenchne ke baawajood unka ★rath★ ek jagah ruk jaata hai.'],
  [1, 40.2, 44.6, 'Ek mandir ke saamne nahi… ek ★mazaar★ ke saamne.'], [1, 44.8, 46.5, 'Bhagwan bimaar kyun padte hain?'],
  [1, 46.6, 50.8, 'Aur unka rath ek ★Musalmaan bhakt★ ke liye kyun rukta hai?'],
  [2, .6, 8.5, 'Namaskar. Pichhli katha mein humne jaana tha Bhagwan Jagannath ke us ★hriday★ ke baare mein, jo chita mein bhi nahi jala.'],
  [2, 8.6, 17.5, 'Aaj ki katha hai unke ek aur roop ki — ek aise Bhagwan ki, jo apne bhakton ka ★dard khud le lete hain★.'],
  [2, 17.6, 21.3, 'Aur yeh katha shuru hoti hai ek ★jal ke snaan★ se.'],
  [3, 0, 4.5, 'Jyeshtha Purnima ko Bhagwan Jagannath ka ★prakat diwas★ maana jaata hai.'],
  [3, 4.6, 14.0, 'Us din Bhagwan, bhaiya Balabhadra, behen Subhadra aur ★Sudarshan★ — chaaron ko garbhagriha se bahar laaya jaata hai.'],
  [3, 14.1, 18.8, 'Raat mein mandir ke andar ek khaas kuein se jal nikala jaata hai.'], [3, 18.9, 23.0, '★Suna Kua★ — yaani sone ka kuan.'],
  [3, 23.1, 27.4, 'Jal mein chandan, kapoor aur sugandhit phool milaaye jaate hain.'],
  [3, 27.5, 32.8, 'Shankh, dhol, nagaadon ke beech Bhagwan ★Snana Mandap★ par viraajmaan hote hain.'], [3, 32.9, 36.0, 'Aur shuru hota hai snaan.'],
  [3, 36.1, 38.5, 'Jagannath ke liye ★35★ ghade.'], [3, 38.6, 40.6, 'Balabhadra ke liye ★33★.'], [3, 40.7, 42.8, 'Subhadra ke liye ★22★.'], [3, 42.9, 45.2, 'Aur Sudarshan ke liye ★18★.'],
  [3, 45.3, 48.3, 'Kul milaakar ★108 ghade★.'], [3, 48.4, 53.7, 'Snaan ke baad Bhagwan ko haathi ke roop mein sajaaya jaata hai — ★Gajanan Besha★.'],
  [3, 53.8, 56.5, 'Laakhon bhakt darshan karte hain.'], [3, 56.6, 63.5, 'Lekin is utsav ke baad jo hota hai… woh duniya ke kisi aur mandir mein nahi hota.'],
  [4, 0, 6.3, 'Kehte hain, itne thande jal se snaan ke baad Bhagwan ko ★bukhaar★ aa jaata hai.'],
  [4, 6.4, 12.6, 'Isliye unhe garbhagriha mein nahi le jaaya jaata. Unhe ek alag kamre mein rakha jaata hai.'],
  [4, 12.7, 15.9, '★Anasara Ghar★ — yaani bimaari ka kamra.'], [4, 16.0, 19.4, 'Pandrah din tak mandir mein darshan band rehte hain.'],
  [4, 19.5, 26.5, 'Bhakton ke liye wahan Bhagwan ki ek ★chitrit pratima★ lagaayi jaati hai, taaki woh door se hi pranaam kar sakein.'],
  [4, 26.6, 32.2, 'Aur andar Bhagwan ki seva karte hain ★Daita sevak★. Jaante hain yeh kaun hain?'],
  [4, 32.3, 41.9, 'Kehte hain yeh Sabar mukhiya ★Vishwavasu★ ke vansh ke log hain — wahi Vishwavasu, jinhone sabse pehle Neel Madhav ki pooja ki thi.'],
  [4, 42.0, 49.6, 'Daita sevak Bhagwan ko apne parivaar ka sadasya maante hain. Ve unhe jadi-bootiyon se bana ★kaadha★ dete hain.'],
  [4, 49.7, 58.7, 'Dashamula, phuluri tel lagaate hain, halka bhojan dete hain — bilkul waise hi, jaise ghar mein kisi bimaar ki seva ki jaati hai.'],
  [4, 58.8, 65.7, 'Pandrah din baad Bhagwan swasth hokar naye roop mein darshan dete hain — ★Nava Yauvana darshan★.'],
  [4, 65.8, 68.6, 'Aur phir nikalti hai ★Rath Yatra★.'],
  [4, 68.7, 76.5, 'Lekin sawaal wahi hai — jo poore sansaar ki bimaari door karte hain… woh khud ★bimaar kyun★ padte hain?'],
  [4, 76.6, 80.1, 'Iska uttar ek ★bhakt ki katha★ mein chhupa hai.'],
  [5, 0, 6.9, 'Bahut samay pehle Puri mein ★Madhavdas★ naam ke ek bhakt rehte the.'], [5, 7.0, 10.0, 'Akele the — na parivaar, na dhan.'],
  [5, 10.1, 14.5, 'Unka jeevan bas ek hi kaam tha — Prabhu Jagannath ka ★naam★.'],
  [5, 14.6, 21.1, 'Woh roz mandir ki seedhiyon par baithkar bhajan gaate, aur jo bhi milta, pehle Prabhu ko arpit karte.'],
  [5, 21.2, 28.0, 'Ek din Madhavdas bahut bimaar pad gaye. Pet ki aisi bimaari ki uth bhi nahi paate the.'],
  [5, 28.1, 33.3, 'Kamzori se shareer kaanpta tha. Unki seva karne wala koi nahi tha.'],
  [5, 33.4, 37.4, 'Tab hi ek din unki kutiya mein ek ★nanha sa ladka★ aaya.'], [5, 37.5, 41.4, 'Saanwla rang, badi-badi aankhen, honthon par muskaan.'],
  [5, 41.5, 50.6, 'Woh bina kuch kahe seva karne laga — paani laata, mailay kapde dhota, shareer saaf karta, khaana khilaata.'],
  [5, 50.7, 56.4, 'Din beete, ladka har din aata, aur Madhavdas dheere-dheere theek hone lage.'],
  [5, 56.6, 60.9, 'Ek din, jab Madhavdas ko hosh aaya, unhone us ladke ki ★aankhon★ mein dekha.'],
  [5, 61.0, 68.9, 'Aur unka dil kaanp utha — woh badi-badi gol aankhen… woh toh roz ★mandir★ mein dekhte the!'], [5, 69.0, 70.6, '★"Prabhu… aap?"★', 1.2],
  [6, 0, 6.1, 'Madhavdas ki aankhon se aansu behne lage. "Prabhu, aap toh ★Jagannath★ hain."'],
  [6, 6.2, 14.1, '"Ek ishaara karte toh meri bimaari pal bhar mein chali jaati. Phir aapne itne din mere mailay kapde kyun dhoye?"'],
  [6, 14.2, 23.1, 'Prabhu muskuraaye — "Madhav, jo ★karm★ tumhaare bhaagya mein likhe hain, unhe bhogna padta hai. Main unhe nahi mita sakta."'],
  [6, 23.2, 31.1, '"Lekin apne bhakt ko akele dukh sehte bhi nahi dekh sakta. Isliye main ★khud★ tumhaari seva karne aa gaya."'],
  [6, 31.2, 40.2, '"Tumhaari bimaari ke abhi ★pandrah din★ aur baaki hain. Woh pandrah din… ★main le leta hoon★."'],
  [6, 40.3, 50.8, 'Aur kehte hain, tab hi se har saal Bhagwan Jagannath pandrah din bimaar rehte hain — apne bhakt ka ★dard★ apne shareer par lekar.'],
  [6, 50.9, 57.0, 'Puraanon aur lok kathaon mein is katha ke alag-alag roop milte hain, lekin bhaav ek hi hai —'],
  [6, 57.1, 63.4, 'Bhagwan karm nahi mitaate… par karm ke dard mein bhakt ko ★kabhi akela nahi chhodte★.'],
  [7, 0, 7.9, 'Ab ek aur bhakt ki katha. Satrahvi sadi, Odisha. Ek Mughal senapati the — ★Lalbeg★.'],
  [7, 8.0, 13.8, 'Unhone ek Hindu vidhwa stree se vivaah kiya. Unke putra hue — ★Salbeg★.'],
  [7, 13.9, 19.7, 'Salbeg bade hokar pita ki tarah yoddha bane. Ek yuddh mein unhe gehra ghaav laga.'],
  [7, 19.8, 22.1, 'Vaidyon ne haath khade kar diye.'],
  [7, 22.2, 29.6, 'Tab unki maa ne unka haath thaama aur kaha — "Beta, ★Shri Krishna★ ka naam lo. Woh tumhe bacha lenge."'],
  [7, 29.7, 39.5, 'Salbeg ne kabhi Krishna ka naam nahi liya tha… par us raat dard mein unhone aankhen band ki, aur bas ★ek hi naam★ pukaara.'],
  [7, 39.6, 42.9, 'Aur kehte hain, unka ★ghaav bharne laga★.'],
  [7, 43.0, 50.2, 'Us din ke baad Salbeg badal gaye. Talwaar chhoot gayi, honthon par bas ★Krishna ka naam★ reh gaya.'],
  [7, 50.3, 56.3, 'Ve Prabhu ke darshan ke liye Puri pahunche — lekin mandir ke dwaar par unhe ★rok diya gaya★.'],
  [7, 56.4, 60.5, 'Ve doosre dharm mein janme the. Andar jaane ki anumati nahi thi.'],
  [7, 60.6, 65.8, 'Salbeg ne koi shikayat nahi ki. Ve mandir ke bahar ★Bada Danda★ par baith gaye.'],
  [7, 65.9, 71.7, 'Door se mandir ke shikhar par lehraate jhande ko dekhte… aur Prabhu ke liye ★bhajan★ likhte.'],
  [7, 71.8, 78.1, 'Unhone socha — jab main mandir mein nahi ja sakta, toh Prabhu ki leela bhoomi ★Vrindavan★ jaaunga.'],
  [7, 78.2, 80.6, 'Aur ve paidal Vrindavan chal pade.'],
  [8, 0, 7.1, 'Vrindavan mein Salbeg ne Krishna bhakti mein kai varsh bitaaye. Phir unke mann mein ek ichha jaagi —'],
  [8, 7.2, 10.0, '"Ek baar Prabhu ko ★rath par★ dekhna hai."'], [8, 10.1, 16.4, '"Rath Yatra ke din toh Prabhu khud mandir se bahar aate hain. Us din mujhe ★koi nahi rokega★."'],
  [8, 16.5, 22.9, 'Ve Puri ki or chal pade. Lekin raaste mein ★bimaar★ pad gaye. Shareer jawaab dene laga.'],
  [8, 23.0, 27.9, 'Rath Yatra ka din paas tha… aur Puri abhi bahut door.'],
  [8, 28.0, 36.3, 'Salbeg ne wahin raaste mein haath jode — "Prabhu, main aa raha hoon… bas ★mere aane tak ruk jaana★."'],
  [8, 36.4, 41.9, 'Udhar Puri mein Rath Yatra shuru hui. Hazaaron bhakt rassi kheench rahe the.'],
  [8, 42.0, 48.3, 'Jagannath ka rath ★Nandighosha★ Bada Danda par aage badha… aur achaanak ★ruk gaya★.'],
  [8, 48.4, 53.3, 'Log aur zor se kheenchne lage, par rath ek inch nahi hila.'], [8, 53.4, 56.2, 'Pujaari hairaan the. Ghante beet gaye.'],
  [8, 56.3, 63.5, 'Aur phir bheed ke beech se ek thaka hua, kamzor aadmi aage aaya — ★Salbeg★.'],
  [8, 63.6, 71.9, 'Ve rath ke pahiye ke paas gir pade… aur upar dekha — Prabhu ki ★badi aankhen★ unhe dekh rahi thin.'],
  [8, 72.0, 77.7, 'Salbeg ki aankhon se aansu behne lage. Unhone jee bhar kar ★darshan★ kiye.'],
  [8, 77.8, 81.5, 'Aur kehte hain, ★tab jaakar★ rath aage badha.'],
  [9, 0, 7.9, 'Salbeg ne apna baaki jeevan Prabhu ke bhajan likhne mein bitaaya. Unka likha bhajan — ★"Ahe Nila Saila"★ —'],
  [9, 8.0, 11.8, 'aaj bhi Odisha mein ghar-ghar gaaya jaata hai.'],
  [9, 11.9, 16.1, 'Jab unka dehaant hua, toh unhe ★Bada Danda★ ke paas hi dafnaaya gaya.'],
  [9, 16.2, 23.9, 'Aur aaj bhi har Rath Yatra mein Jagannath ka rath unki ★mazaar★ ke paas thodi der ke liye rukta hai.'],
];
const CAPS = CAPS_REL.map(([p, a, b, txt, big]) => [P[p - 1] + a, P[p - 1] + b, txt, big || 1]);
const CAP = { y: H - 92, size: 46, maxChars: 52, lineH: 58 };
function wrap(text, max) { const words = text.split(' '); const lines = []; let cur = '';
  for (const w of words) { const plain = (cur + ' ' + w).replace(/★/g, '').trim(); if (plain.length > max && cur) { lines.push(cur); cur = w; } else cur = (cur ? cur + ' ' : '') + w; }
  if (cur) lines.push(cur); return lines; }
function captionSVG(t) {
  let out = '';
  for (const [a, b, text, big] of CAPS) {
    const op = fade(t, a - .08, b + .2, .15, .2); if (op <= 0) continue;
    // long captions: show the half being spoken (split at the middle line)
    let lines = wrap(text, CAP.maxChars / big);
    if (lines.length > 2) { const half = Math.ceil(lines.length / 2), mid = a + (b - a) * half / lines.length; lines = t < mid ? lines.slice(0, half) : lines.slice(half); }
    const size = CAP.size * big, y0 = CAP.y - (lines.length - 1) * CAP.lineH;
    const ls = lines.map((ln, i) => { let hl = false;
      const spans = ln.split(/(★)/).filter(Boolean).map(p => { if (p === '★') { hl = !hl; return ''; } return `<tspan fill="${hl ? '#ffd66b' : '#fff8ec'}">${p.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</tspan>`; }).join('');
      return `<text x="${W / 2}" y="${y0 + i * CAP.lineH}" text-anchor="middle" font-family="Cinzel, serif" font-weight="700" font-size="${size}" style="paint-order:stroke" stroke="#140804" stroke-width="8" stroke-linejoin="round">${spans}</text>`; }).join('');
    out += `<g opacity="${op}">${ls}</g>`;
  }
  return out;
}

const defs = `<defs>
  <linearGradient id="bgTemple" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b0d24"/><stop offset=".55" stop-color="#4a1418"/><stop offset="1" stop-color="#1a0806"/></linearGradient>
  <linearGradient id="topBand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".65"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
  <linearGradient id="cband" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></linearGradient>
  <pattern id="grainPat" width="512" height="512" patternUnits="userSpaceOnUse"><image href="${GRAIN}" width="512" height="512"/></pattern>
</defs>`;
const FLASHES = [[P[4] + 66.3, .22, 1], [P[0] + 37.4, .12, .3], [P[3] + 59.4, .2, .5], [P[6] + 41, .2, .6]];

function frame(t) {
  let body = '', title = null;
  const CUT = .3;
  for (const s of S) {
    if (t < s.a - .001 || t > s.b + CUT) continue;
    const op = s.a === 0 ? 1 : clamp((t - s.a) / CUT);
    if (op > 0) body += `<g opacity="${op.toFixed(3)}">${s.f(t)}</g>`;
    if (s.title && t >= s.title[0] && t <= s.title[1]) title = s.title;
  }
  // between parts: hold the last frame of the previous shot (no black)
  if (!body) { const prev = S.filter(s => s.b <= t).pop(); if (prev) body = prev.f(prev.b); }
  const flash = Math.max(0, ...FLASHES.map(([c, w, k]) => k * clamp(1 - Math.abs(t - c) / w)));
  if (flash > 0) body += `<rect width="${W}" height="${H}" fill="#fff8ea" opacity="${flash.toFixed(3)}"/>`;
  let titleSvg = '';
  if (title) { const p = prog(t, title[0], title[0] + .6, ease.out), big = title[3] === 'big';
    titleSvg = `<g opacity="${p * fade(t, title[0], title[1], .1, .3)}" transform="translate(${W / 2},${big ? H / 2 - 40 : 120}) scale(${lerp(1.12, 1, p)})">
      <rect x="-960" y="-90" width="1920" height="160" fill="url(#topBand)" opacity=".55"/>
      <text text-anchor="middle" font-family="'Cinzel Decorative', Cinzel, serif" font-weight="900" font-size="${big ? 110 : 64}" letter-spacing="${big ? 8 : 10}" fill="url(#goldV)" style="paint-order:stroke" stroke="#2a0e04" stroke-width="${big ? 10 : 7}" filter="url(#glow)">${title[2]}</text></g>`; }
  const gx = Math.floor((t * 977) % 512), gy = Math.floor((t * 613) % 512);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    ${A.defs()}${C.defs2()}${J.defs}${Wd.defs}${K.defs}${X.defs}${defs}
    ${body}
    <rect width="${W}" height="${H}" fill="url(#vignette)"/>
    ${GRAIN ? `<rect x="${-gx}" y="${-gy}" width="${W + 512}" height="${H + 512}" fill="url(#grainPat)" opacity=".1" style="mix-blend-mode:overlay"/>` : ''}
    <rect y="${H - 240}" width="${W}" height="240" fill="url(#cband)"/>
    ${titleSvg}${captionSVG(t)}
  </svg>`;
}

const SHOTS = S.map((s, i) => ({ n: i + 1, a: s.a, b: s.b, part: s.part }));
module.exports = { W, H, FPS, DURATION, frame, CAPS, SHOTS, P, DUR, GAP, TAIL };
