// Jagannath long video — new sets and props (16:9). World units = 1920 × 1080 (camera zoom 1 shows the whole world).
const A = require('../../engine/art.js');
const N = require('../../engine/anim.js');
const J = require('../jagannath-short/chars.js');
const Wd = require('../jagannath-short/world.js');
const K = require('./chars2.js');
const { clamp, lerp, noise } = N;
const INK = '#2a1a10';
const BG = Wd.BG;

const defs = `<defs>
  <linearGradient id="caveG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1410"/><stop offset=".6" stop-color="#3a2a1e"/><stop offset="1" stop-color="#120c08"/></linearGradient>
  <linearGradient id="forestN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e2418"/><stop offset=".7" stop-color="#1e3a24"/><stop offset="1" stop-color="#0a160c"/></linearGradient>
  <linearGradient id="sickRoom" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e0e14"/><stop offset=".6" stop-color="#3e1a1a"/><stop offset="1" stop-color="#160806"/></linearGradient>
  <linearGradient id="tent" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0e2c0"/><stop offset=".55" stop-color="#d8c294"/><stop offset="1" stop-color="#9a8458"/></linearGradient>
  <linearGradient id="battleSky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a2a"/><stop offset=".55" stop-color="#8a3a2a"/><stop offset="1" stop-color="#e0803a"/></linearGradient>
  <linearGradient id="yamuna" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a8ab8"/><stop offset="1" stop-color="#1e3a5e"/></linearGradient>
  <linearGradient id="wellGold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a3a0a"/><stop offset=".3" stop-color="#e8b040"/><stop offset=".5" stop-color="#fff0b0"/><stop offset=".75" stop-color="#c8891f"/><stop offset="1" stop-color="#5a3008"/></linearGradient>
  <linearGradient id="sudarshanG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a0e0c"/><stop offset=".45" stop-color="#d8302a"/><stop offset="1" stop-color="#6a0a08"/></linearGradient>
  <linearGradient id="elephantG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3a3a4a"/><stop offset=".5" stop-color="#6a6a7a"/><stop offset="1" stop-color="#2a2a36"/></linearGradient>
  <linearGradient id="palmLeaf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8d098"/><stop offset="1" stop-color="#c8a868"/></linearGradient>
  <radialGradient id="blueHeal" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#cfe2ff" stop-opacity=".9"/><stop offset=".5" stop-color="#7fa8ff" stop-opacity=".35"/><stop offset="1" stop-color="#3a5aff" stop-opacity="0"/></radialGradient>
</defs>`;

// ------------------------------------------------------------ deities: Sudarshan, the elephant headdress (Gajanana Besha), the trio
// Sudarshan at Puri: a plain wooden pillar (neem), red, about the height of the male deities, clothed and garlanded —
// no face and no wheel. Origin = top of the pillar; height 900 units at s = 1 (same scale as J.deity, base level with theirs).
function sudarshan(x, y, s, o = {}) {
  const H = 900;
  return `<g transform="translate(${x},${y}) scale(${s})">
    <path d="M-72 50 C -72 8 -40 -14 0 -14 C 40 -14 72 8 72 50 L 72 ${H} L -72 ${H}Z" fill="url(#sudarshanG)" stroke="${INK}" stroke-width="4"/>
    <!-- red cloth wrapped around the pillar: diagonal folds, tied with gold bands -->
    ${[...Array(14)].map((_, i) => `<path d="M-72 ${80 + i * 60} L 72 ${36 + i * 60}" stroke="#5a0808" stroke-width="3" opacity=".45"/>`).join('')}
    <path d="M-34 0 C -38 300 -36 600 -40 ${H}" stroke="#ff7a6a" stroke-width="10" opacity=".25" fill="none"/>
    ${[120, 470, 820].map(yy => `<rect x="-78" y="${yy}" width="156" height="22" rx="6" fill="url(#gold)" stroke="#7a4a10" stroke-width="2"/>`).join('')}
    <path d="M-72 ${H - 50} L 72 ${H - 50}" stroke="#f2c14e" stroke-width="8"/>
    <path d="M-46 -10 C -46 -54 46 -54 46 -10Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="2.4"/><circle cx="0" cy="-56" r="11" fill="url(#gold)" stroke="#7a4a10" stroke-width="1.6"/>
    ${J.garland(-70, 60, 70, 60, 260, 14, 5)}${J.tulasiString(-62, 70, 62, 70, 190, 1.1)}${J.garland(-60, 80, 60, 80, 140, 12, 9, ['#fff3d6', '#fff3d6', '#f39a1e'])}</g>`;
}
// elephant headdress over a deity drawn with J.deity(x, y, s): ears, gold-capped forehead, trunk falling over the face
function gajaMask(x, y, s, kind = 'jagannath') {
  const k = kind === 'subhadra' ? .78 : 1, col = kind === 'balabhadra' ? '#f0ece2' : kind === 'subhadra' ? '#f2c040' : 'url(#elephantG)';
  return `<g transform="translate(${x},${y}) scale(${s * k})">
    ${[-1, 1].map(sx => `<path transform="scale(${sx},1)" d="M150 170 C 330 150 380 330 330 470 C 300 540 220 560 180 520 C 200 420 190 300 150 240Z" fill="${col}" stroke="${INK}" stroke-width="5"/>
      <path transform="scale(${sx},1)" d="M190 230 C 300 230 330 340 300 440" stroke="#d8607a" stroke-width="14" fill="none" opacity=".6"/>`).join('')}
    <path d="M-200 220 C -200 100 -120 40 0 40 C 120 40 200 100 200 220 L 170 300 L -170 300Z" fill="${col}" stroke="${INK}" stroke-width="5"/>
    <path d="M-190 210 Q 0 120 190 210 L 180 250 Q 0 170 -180 250Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="3"/>
    ${[-120, -60, 0, 60, 120].map(xx => `<circle cx="${xx}" cy="${200 - (120 - Math.abs(xx)) * .45}" r="11" fill="${xx === 0 ? '#13784a' : '#d1261c'}" stroke="#7a4a10" stroke-width="2"/>`).join('')}
    <path d="M-40 300 C -50 420 -40 520 -10 600 C 10 650 60 660 70 630 C 40 600 30 520 40 300Z" fill="${col}" stroke="${INK}" stroke-width="5"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-36 + i * 2} ${340 + i * 45} q 34 8 70 0" stroke="${INK}" stroke-width="2" fill="none" opacity=".4"/>`).join('')}
    ${[-1, 1].map(sx => `<path d="M${sx * 60} 300 C ${sx * 80} 360 ${sx * 110} 380 ${sx * 140} 370" stroke="#fffaf0" stroke-width="16" fill="none" stroke-linecap="round"/>`).join('')}</g>`;
}
// all four on the bathing platform: positions in world units, scale
function quartet(t, o = {}) {
  const sc = o.s ?? .42, y0 = o.y ?? 360, xs = o.xs ?? [610, 860, 1110, 1330];
  const kinds = ['balabhadra', 'subhadra', 'jagannath'];
  let out = sudarshan(xs[3], y0 + 100 * sc, sc);
  out += kinds.map((kd, i) => J.deity(xs[i], y0 + (kd === 'subhadra' ? 60 : 0), sc, { kind: kd, id: (o.id || 'q') + i, fan: false, glow: .3, eyes: o.eyes, sweat: o.sweat })).join('');
  if (o.gaja) out += kinds.map((kd, i) => gajaMask(xs[i], y0 + (kd === 'subhadra' ? 60 : 0) + 60 * sc, sc, kd)).join('');
  return out;
}

// ------------------------------------------------------------ Suna Kua — the golden well, at night
function sunaKua(x, y, s, t) {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <ellipse cx="0" cy="0" rx="300" ry="80" fill="url(#wellGold)" stroke="#5a3008" stroke-width="4"/>
    <ellipse cx="0" cy="-6" rx="250" ry="58" fill="#1a1006"/>
    <ellipse cx="0" cy="-6" rx="230" ry="50" fill="url(#warmPool)" opacity="${.6 + .1 * Math.sin(t * 3)}"/>
    <path d="M-300 0 L -300 140 Q 0 230 300 140 L 300 0 Q 0 80 -300 0Z" fill="url(#wellGold)" stroke="#5a3008" stroke-width="4"/>
    ${[...Array(9)].map((_, i) => `<path d="M${-280 + i * 70} ${40 + Math.sin(i / 8 * Math.PI) * 50} l 0 100" stroke="#7a4a10" stroke-width="3" opacity=".5"/>`).join('')}
    ${[-1, 1].map(sx => `<rect x="${sx * 260 - 14}" y="-300" width="28" height="300" fill="url(#wood)" stroke="${INK}" stroke-width="2"/>`).join('')}
    <rect x="-290" y="-310" width="580" height="22" rx="10" fill="url(#wood)" stroke="${INK}" stroke-width="2"/>
    <path d="M0 -300 L 0 ${-140 + Math.sin(t * 1.4) * 40}" stroke="#c8a060" stroke-width="5"/>${Wd.ghada(0, -100 + Math.sin(t * 1.4) * 40, .8)}</g>`;
}

// ------------------------------------------------------------ Anasara Ghara — the sickroom; deities rest on cushions behind a curtain
function anasaraRoom(t, o = {}) {
  const fl = noise(t, 3);
  return `${BG('url(#sickRoom)')}
    <rect x="-900" y="-900" width="3720" height="1100" fill="#2a1216"/>
    ${[...Array(7)].map((_, i) => `<rect x="${-200 + i * 380}" y="-200" width="60" height="1100" fill="#3a1a1a" stroke="#120606" stroke-width="3"/>`).join('')}
    <rect x="-900" y="860" width="3720" height="1100" fill="#24100c"/>
    ${[560, 1360].map((x, i) => `<ellipse cx="${x}" cy="560" rx="${300 + fl * 10}" ry="${280 + fl * 10}" fill="url(#warmPool)" opacity=".55"/>${A.nilavilakku(x, 900, .7, noise(t, i + 4) * 3)}`).join('')}
    <!-- low cushioned bed (pedestal) -->
    <rect x="420" y="760" width="1080" height="110" rx="20" fill="#7a2a3a" stroke="${INK}" stroke-width="4"/><path d="M420 790 H 1500" stroke="#f2c14e" stroke-width="6" stroke-dasharray="14 10"/>
    ${quartet(t, { s: .38, y: 410, xs: [640, 880, 1120, 1330], eyes: 'fever', id: o.id || 'an' })}
    <!-- light cotton sheets over the deities' bodies -->
    <path d="M500 700 C 700 680 1300 680 1420 700 L 1440 790 L 480 790Z" fill="url(#cotton)" stroke="#8a7a5a" stroke-width="3" opacity=".95"/>
    ${o.curtain ? `<g opacity="${o.curtain}"><path d="M-900 -900 L 900 -900 C 860 0 900 600 880 1980 L -900 1980Z" fill="#8a1a1a"/><path d="M2820 -900 L 1020 -900 C 1060 0 1020 600 1040 1980 L 2820 1980Z" fill="#8a1a1a"/>${[...Array(12)].map((_, i) => `<path d="M${-800 + i * 150} -900 C ${-790 + i * 150} 0 ${-810 + i * 150} 800 ${-800 + i * 150} 1980" stroke="#5a0a0a" stroke-width="10" fill="none" opacity=".6"/>`).join('')}</g>` : ''}`;
}
// Anasara Pati: three painted pattachitra panels hung in the doorway for darshan
function anasaraPati(x, y, s) {
  const panel = (px, kind, id) => `<g transform="translate(${px},0)"><rect x="-150" y="-230" width="300" height="460" fill="#f4e6c0" stroke="#3a1a08" stroke-width="8"/>
    <rect x="-134" y="-214" width="268" height="428" fill="url(#patta)" opacity=".85"/><rect x="-112" y="-192" width="224" height="384" fill="#f8ecd0"/>
    ${kind === 'n' ? `<g transform="translate(0,-170) scale(.32)">${A.vishnu ? '' : ''}${require('../../engine/characters.js').vishnu(0, 0, 1, { id: 'pati' + id, eyes: 'lowered' })}</g>` : J.deity(0, -150, .3, { kind, id: 'pt' + id, halo: false, fan: false })}
    <path d="M-112 160 Q 0 140 112 160" stroke="#bd201b" stroke-width="5" fill="none"/></g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">${panel(-340, 'balabhadra', 'a')}${panel(0, 'n', 'b')}${panel(340, 'subhadra', 'c')}
    ${J.garland(-500, -250, 500, -250, 60, 16, 4)}</g>`;
}

// ------------------------------------------------------------ the Sabar cave in the forest: Vishwavasu worships Neela Madhava
function saberCave(t, o = {}) {
  const fl = noise(t, 8);
  return `${BG('url(#forestN)')}
    ${[...Array(9)].map((_, i) => `<g transform="translate(${-400 + i * 330},${1000 - (i % 2) * 30}) scale(${1.1 + (i % 3) * .2})" opacity=".85">
      <path d="M-30 0 C -24 -160 -36 -320 -14 -500 L 14 -500 C 30 -320 24 -160 34 0Z" fill="#14100a"/>${[[-130, -520, 150], [0, -600, 190], [130, -520, 150]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#10261a"/>`).join('')}</g>`).join('')}
    <path d="M300 1100 C 360 600 560 260 960 230 C 1360 260 1560 600 1620 1100Z" fill="url(#caveG)" stroke="#0a0806" stroke-width="6"/>
    <path d="M480 1100 C 520 700 680 420 960 400 C 1240 420 1400 700 1440 1100Z" fill="#080604"/>
    <ellipse cx="960" cy="700" rx="${380 + fl * 10}" ry="${330 + fl * 10}" fill="url(#blueHeal)" opacity=".7"/>
    <!-- Neela Madhava: the blue form on a stone, flowers -->
    <path d="M820 900 L 1100 900 L 1080 840 L 840 840Z" fill="#4a3a2a" stroke="${INK}" stroke-width="3"/>
    <g transform="translate(960,470) scale(.42)">${require('../../engine/characters.js').vishnu(0, 0, 1, { id: 'nm' + (o.id || ''), eyes: 'lowered' })}</g>
    ${[...Array(14)].map((_, i) => J.marigoldBall(840 + i * 18, 836 - (i % 2) * 6, 9, ['#f39a1e', '#e8344e', '#fff3d6'][i % 3])).join('')}
    ${Wd.clayDiya(780, 880, .8, t, 3)}${Wd.clayDiya(1110, 880, .8, t, 5)}
    ${K.vishwavasu(560, 300, .78, { pose: 'offer', eyes: 'lowered', id: 'cv' + (o.id || '') })}
    ${N.embersAnim(4, 40, 1920, 1080, t, { color: '#cfe2ff', speed: 15, op: .6 })}`;
}

// ------------------------------------------------------------ Mughal camp, battle, the sickbed
function mughalCamp(t) {
  const tentS = (x, y, s, c = 'url(#tent)') => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200 0 L -120 -200 L 0 -260 L 120 -200 L 200 0Z" fill="${c}" stroke="${INK}" stroke-width="3"/><path d="M-30 0 L 0 -120 L 30 0Z" fill="#3a2010"/><path d="M0 -260 L 0 -330" stroke="#5a3a1e" stroke-width="5"/>${Wd.flag(0, -320, .5, t, '#127a40', '#f2c14e')}<path d="M-200 0 Q 0 -30 200 0" stroke="#bd201b" stroke-width="8" fill="none"/></g>`;
  return `${BG('url(#skyDusk)')}<circle cx="1500" cy="420" r="200" fill="url(#sunDisc)"/>
    <rect x="-900" y="720" width="3720" height="1300" fill="#8a6a42"/>
    ${tentS(300, 740, .9)}${tentS(1660, 740, .9)}${tentS(700, 780, 1.1)}${tentS(1300, 790, 1.15, '#e8d4a8')}
    ${[...Array(12)].map((_, i) => `<path d="M${-200 + i * 200} 1000 l 0 -160" stroke="#5a3a1e" stroke-width="5"/>${Wd.flag(-200 + i * 200, 860, .4, t + i, i % 2 ? '#127a40' : '#bd201b', '#f2c14e')}`).join('')}`;
}
function battle(t) {
  const r = A.rng(5); let sil = '';
  for (let i = 0; i < 26; i++) { const x = -300 + r() * 2500, y = 860 + r() * 140, sc = .5 + r() * .5, sw = Math.sin(t * 6 + i) * 20;
    sil += `<g transform="translate(${x},${y}) scale(${sc})" fill="#1a0c0a"><circle cy="-170" r="26"/><path d="M-30 -140 L 30 -140 L 40 0 L -40 0Z"/><path d="M0 -130 L ${80 + sw} ${-200 - sw}" stroke="#1a0c0a" stroke-width="10"/><path d="M${80 + sw} ${-200 - sw} l 40 -60" stroke="#c8c8d0" stroke-width="6"/></g>`; }
  return `${BG('url(#battleSky2)')}${Wd.clouds(200, 4, '#3a2020', .6, t * 30)}
    ${[...Array(8)].map((_, i) => `<circle cx="${(i * 280 + t * 40) % 2400 - 200}" cy="${700 - (i % 3) * 60}" r="${120 + (i % 3) * 40}" fill="#5a3a3a" opacity=".45" filter="url(#blur8)"/>`).join('')}
    <rect x="-900" y="900" width="3720" height="1100" fill="#3a2418"/>${sil}${N.embersAnim(6, 60, 1920, 1080, t, { color: '#ffb04a', speed: 90 })}`;
}
// a man lying on a bed seen from above (frontal art rotated), quilt over the body; fn = a man() builder
function lyingOn(fn, x, y, s, o = {}, quilt = '#2a5a7a') {
  return `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-600" y="-170" width="1240" height="340" rx="20" fill="#8a5a2a" stroke="${INK}" stroke-width="4"/>
    <rect x="-580" y="-150" width="1200" height="300" rx="14" fill="url(#cotton)" stroke="#8a7a5a" stroke-width="2"/>
    <ellipse cx="-440" cy="0" rx="120" ry="90" fill="url(#cotton)" stroke="#8a7a5a" stroke-width="2"/>
    <g transform="translate(-520,0) rotate(-90)"><g transform="translate(0,-10)">${fn(0, 0, 1, { ...o, pose: 'stand' })}</g></g>
    <path d="M-330 -150 C -200 -160 420 -160 590 -130 C 630 -60 630 60 590 130 C 420 160 -200 160 -330 150 C -350 60 -350 -60 -330 -150Z" fill="${quilt}" stroke="${INK}" stroke-width="3"/>
    ${[...Array(9)].map((_, i) => `<path d="M${-300 + i * 105} -140 L ${-300 + i * 105} 140" stroke="#f2c14e" stroke-width="2" stroke-dasharray="6 8" opacity=".6"/>`).join('')}</g>`;
}
function sickChamber(t, night = 1) {
  const fl = noise(t, 2);
  return `${BG(night ? '#120c18' : '#3a2418')}<rect x="-900" y="-900" width="3720" height="1760" fill="${night ? '#2a1e2a' : '#7a5232'}"/>
    ${[...Array(5)].map((_, i) => `<path d="M${200 + i * 380} 860 L ${200 + i * 380} 260 Q ${390 + i * 380} 120 ${580 + i * 380} 260 L ${580 + i * 380} 860" fill="none" stroke="#1a1018" stroke-width="18" opacity=".6"/>`).join('')}
    <rect x="-900" y="860" width="3720" height="1100" fill="${night ? '#1a1018' : '#4a2e1a'}"/>
    <g transform="translate(1600,640)"><rect x="-40" y="0" width="80" height="220" fill="#3a2010"/>${Wd.clayDiya(-20, 0, 1.2, t, 3)}<ellipse cx="0" cy="-30" rx="${260 + fl * 8}" ry="${230 + fl * 8}" fill="url(#warmPool)" opacity=".6"/></g>
    <path d="M-900 860 H 2820" stroke="#0a0608" stroke-width="5"/>`;
}

// ------------------------------------------------------------ temple gate guards (stop Salbeg), road, Vrindavan, homes, palm-leaf writing
function gateScene(t) {
  return `${BG('url(#skyDay)')}${Wd.clouds(120, 3, '#fff', .8, t * 10)}${Wd.shriMandir(960, 1000, .95, t)}<rect x="-900" y="1000" width="3720" height="1100" fill="url(#road)"/>`;
}
// a guard/priest barring the way with a staff
const guard = (x, y, s, id, sx = 1) => `<g transform="translate(${x},0) scale(${sx},1) translate(${-x},0)">${J.sevak(x, y, s, { pour: 0, id }).replace(/<g transform="translate\([^)]*\) rotate\([^)]*\)">\s*<path d="M-50 -30[\s\S]*?<\/g>/, '')}
  <rect x="${x - 70 * s}" y="${y - 40 * s}" width="${10 * s}" height="${980 * s}" rx="4" fill="url(#wood)" stroke="${INK}" stroke-width="2"/></g>`;
function roadside(t, o = {}) {
  return `${BG(o.dusk ? 'url(#skyDusk)' : 'url(#skyDay)')}${o.dusk ? '<circle cx="1500" cy="560" r="180" fill="url(#sunDisc)"/>' : Wd.clouds(140, 6, '#fff', .8, t * 10)}
    <path d="M-900 640 C 200 610 1600 620 2820 650 L 2820 1980 L -900 1980Z" fill="#7a8a4a"/>
    <path d="M760 640 C 700 760 400 900 -100 1080 L 2020 1080 C 1500 900 1200 760 1160 640Z" fill="url(#road)"/>
    ${[...Array(10)].map((_, i) => `<path d="M${880 - i * 40} ${660 + i * 44} q 30 -6 60 0" stroke="#5a3a20" stroke-width="4" fill="none" opacity=".5"/>`).join('')}
    <g transform="translate(1500,960) scale(1.3)"><path d="M-40 0 C -30 -150 -50 -300 -20 -460 L 20 -460 C 40 -300 34 -150 46 0Z" fill="#4a3018" stroke="#1a0e06" stroke-width="2"/>
      ${[[-180, -480, 160], [0, -560, 200], [170, -490, 160], [-90, -620, 140], [90, -630, 140]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1f4a2a"/><circle cx="${cx - r * .2}" cy="${cy - r * .25}" r="${r * .7}" fill="#2a6a3a" opacity=".8"/>`).join('')}</g>
    ${Wd.palm(200, 700, .6, Math.sin(t) * 3)}`;
}
function vrindavan(t) {
  return `${BG('url(#skyDawnP)')}<circle cx="1300" cy="420" r="220" fill="url(#sunDisc)"/>${Wd.rays(1300, 420, 24, t, .1)}
    <g transform="translate(1500,680) scale(.7)" fill="#7a3a50"><path d="M-160 0 L -160 -200 L -100 -200 L -60 -380 L 0 -460 L 60 -380 L 100 -200 L 160 -200 L 160 0Z"/><path d="M-6 -460 L 0 -520 L 6 -460Z"/></g>
    <rect x="-900" y="680" width="3720" height="140" fill="#3a6a3a"/>
    <rect x="-900" y="800" width="3720" height="1200" fill="url(#yamuna)"/>
    ${[...Array(12)].map((_, i) => `<path d="M${-200 + (i * 230 + t * 25) % 2400} ${840 + (i % 4) * 50} q 40 -8 80 0" stroke="#bfe4f6" stroke-width="3" fill="none" opacity=".5"/>`).join('')}
    <!-- kadamba tree with round yellow flowers -->
    <g transform="translate(420,820) scale(1.2)"><path d="M-40 0 C -30 -150 -50 -300 -20 -460 L 20 -460 C 40 -300 34 -150 46 0Z" fill="#4a3018"/>
      ${[[-180, -480, 160], [0, -560, 200], [170, -490, 160]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#2a5a2a"/>`).join('')}
      ${[...Array(24)].map((_, i) => `<circle cx="${-260 + (i * 47) % 520}" cy="${-640 + (i * 71) % 300}" r="12" fill="#f2c14e" stroke="#a8780e" stroke-width="2"/>`).join('')}</g>
    ${[...Array(6)].map((_, i) => `<g transform="translate(${-300 + i * 60},${840 + i * 30})"><rect width="${1300 - i * 60}" height="30" fill="${i % 2 ? '#d8b88a' : '#c8a070'}"/></g>`).join('')}`;
}
function odishaHomes(t) {
  const home = (x, y, s, i) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-160" y="-240" width="320" height="240" fill="#e8d4b4" stroke="${INK}" stroke-width="3"/>
    <path d="M-200 -230 L 0 -380 L 200 -230Z" fill="url(#thatch)" stroke="${INK}" stroke-width="3"/><rect x="-40" y="-150" width="80" height="150" fill="#ffb347" opacity=".9" stroke="${INK}" stroke-width="2.4"/>
    <rect x="-150" y="-30" width="300" height="30" fill="#bd201b" opacity=".5"/>${[...Array(5)].map((_, k) => `<circle cx="${-120 + k * 60}" cy="-15" r="6" fill="#fff3e0" opacity=".8"/>`).join('')}
    ${Wd.clayDiya(-110, -6, .5, t, i)}${Wd.clayDiya(110, -6, .5, t, i + 3)}<ellipse cx="0" cy="-80" rx="200" ry="140" fill="url(#warmPool)" opacity=".4"/></g>`;
  return `${BG('url(#skyDusk)')}<circle cx="300" cy="300" r="40" fill="#fff4d6"/>${Wd.stars(7, 80, 300)}
    <rect x="-900" y="860" width="3720" height="1200" fill="#3a2418"/>
    ${home(300, 880, 1, 1)}${home(960, 900, 1.15, 2)}${home(1620, 880, 1, 3)}${Wd.palm(640, 900, .7, Math.sin(t) * 3)}${Wd.palm(1290, 900, .75, Math.sin(t + 1) * 3)}`;
}
// palm leaf manuscript being written with a stylus
function palmLeaf(x, y, s, t, lines = 3) {
  return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-300" y="-40" width="600" height="80" rx="30" fill="url(#palmLeaf)" stroke="#6a4a1a" stroke-width="3"/>
    <circle cx="-240" cy="0" r="7" fill="#6a4a1a"/><circle cx="240" cy="0" r="7" fill="#6a4a1a"/>
    ${[...Array(lines)].map((_, i) => `<path d="M-200 ${-18 + i * 18} H ${-200 + Math.min(400, (t * 60 + i * 140) % 520)}" stroke="#3a2410" stroke-width="3" stroke-dasharray="10 6"/>`).join('')}</g>`;
}

module.exports = { defs, sudarshan, gajaMask, quartet, sunaKua, anasaraRoom, anasaraPati, saberCave, mughalCamp, battle, lyingOn, sickChamber, gateScene, guard, roadside, vrindavan, odishaHomes, palmLeaf };
