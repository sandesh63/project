// Divine Stories Studio — YouTube thumbnails for the Jagannath videos (5 long at 1280x720, 1 Short at 1080x1920),
// in the Tulasi set's style (style.js): chunky outlined titles, tag ribbons, rays, split screens with a bolt.
// Artwork = our own characters and sets drawn fresh at thumbnail size (no captions).
// render: node thumbnails/thumbs-render.js thumbnails/jagannath "" thumbnails/thumbs-jagannath.js
const { DEFS, FONT, T, tag, rays, bolt, zig, L, V } = require('./style.js');
const A = require('../engine/art.js'), C = require('../engine/characters.js'), N = require('../engine/anim.js');
const J = require('../videos/jagannath-short/chars.js'), Wd = require('../videos/jagannath-short/world.js');
const K = require('../videos/jagannath-long/chars2.js'), X = require('../videos/jagannath-long/world2.js');
const t = 1.7; // a still moment for flames, flags and petals
const WDEFS = `${A.defs()}${C.defs2()}${J.defs}${Wd.defs}${K.defs}${X.defs}<defs>
  <linearGradient id="bgTemple" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b0d24"/><stop offset=".55" stop-color="#4a1418"/><stop offset="1" stop-color="#1a0806"/></linearGradient></defs>`;
// a world-unit scene (1920x1080 space) cropped to viewBox vb and placed in box [x,y,w,h]
const scene = (inner, vb, box, extra = '') => `<svg x="${box[0]}" y="${box[1]}" width="${box[2]}" height="${box[3]}" viewBox="${vb.join(' ')}" preserveAspectRatio="xMidYMid slice" ${extra}>${WDEFS}${inner}</svg>`;
const mandala = (cx, cy, r, col, op) => A.mandalaGlow(cx, cy, r, col, op);

const long = {
  // 1. the fever — Jagannath with heavy feverish eyes, cold blue light
  jag1_god_falls_sick: () => L(`<rect width="1280" height="720" fill="#0b1640"/>${rays(900, 330, 30, 1000, '#5fd8ff', .16)}
    ${scene(`${mandala(960, 520, 640, '#9fb8ff', .45)}${J.deity(960, 150, .9, { kind: 'jagannath', id: 'th1', eyes: 'fever', sweat: 1.3, glow: .5, rim: '#bcd6ff' })}`, [560, 40, 820, 840], [480, 0, 800, 720])}
    <rect width="1280" height="720" fill="url(#tVig)"/>
    ${T('GOD', 260, 230, 170, 'url(#tGold)', { glow: '#ff8a00' })}${T('FALLS', 260, 400, 150, 'url(#tGold)', { glow: '#ff8a00' })}
    ${T('SICK?', 270, 590, 190, 'url(#tBlue)', { glow: '#2a6bff', rot: -3 })}
    ${tag('EVERY YEAR', 1060, 640, 46, '#e0002a', '#fff', { rot: -4 })}`),
  // 2. the reveal — sick Madhavdas | the boy's eyes turn into Jagannath's
  jag2_the_boy_was_god: () => { const e = zig(650, -20, 590, 740, 6, 24), left = `M-10 -10 L${e.map(p => p.join(' ')).join(' L')} L-10 740Z`;
    return L(`<rect width="1280" height="720" fill="#12081e"/>
      <clipPath id="j2r"><rect x="560" width="720" height="720"/></clipPath>
      <g clip-path="url(#j2r)"><rect x="560" width="720" height="720" fill="#ff8a00"/>${rays(980, 330, 30, 900, '#ffe14d', .4)}
        ${scene(`<ellipse cx="960" cy="470" rx="700" ry="700" fill="url(#lampGlow)" opacity=".8"/><g transform="translate(960,120) scale(4.4)">${J.boyHead({ id: 'th2b', divine: 1 })}</g>`, [700, 40, 520, 760], [600, 0, 680, 720])}</g>
      <clipPath id="j2l"><path d="${left}"/></clipPath>
      <g clip-path="url(#j2l)"><rect width="720" height="720" fill="#2a1430"/>${rays(320, 340, 26, 900, '#9fb8ff', .12)}
        ${scene(`<rect x="-900" y="-900" width="3720" height="2880" fill="#3a2418"/>${J.madhav(960, 120, 1.9, { id: 'th2m', eyes: 'wide', mouth: 'open', tears: true })}`, [760, 60, 420, 560], [-60, 0, 760, 720])}</g>
      ${bolt(650, -20, 590, 740, 6, 24, '#ffd23f', 7)}
      <rect y="470" width="1280" height="250" fill="url(#tBotFade)"/>
      ${T('THE BOY', 300, 640, 120, '#fff')}${T('WAS GOD!', 950, 640, 128, 'url(#tFire)', { glow: '#ff6a00', rot: -3 })}
      ${tag('15 DAYS', 1090, 90, 44, '#13784a', '#fff', { rot: 4 })}`); },
  // 3. the chariot stops before a tomb
  jag3_why_chariot_stops: () => L(`<rect width="1280" height="720" fill="#2a1430"/>
    ${scene(`${Wd.BG('url(#skyDusk)')}<circle cx="1300" cy="380" r="280" fill="url(#sunDisc)"/>${Wd.rays(1300, 380, 24, t, .14)}${Wd.ratha(1330, 920, .5, t, { deity: true, roll: 140 })}
      <rect x="-900" y="920" width="3720" height="1100" fill="url(#road)"/>${Wd.mazar(760, 980, .82, t)}${Wd.crowd(29, 1040, 1080, 2400, .6, t, { hands: .5 })}`, [420, 120, 1440, 810], [0, 0, 1280, 720])}
    <rect width="1280" height="720" fill="url(#tVig)"/><rect width="1280" height="260" fill="url(#tTopFade)"/>
    ${T('WHY DOES IT', 640, 120, 104, '#fff')}${T('STOP HERE?', 640, 250, 140, 'url(#tGold)', { glow: '#ff8a00', rot: -2 })}
    ${tag('MUSLIM DEVOTEE', 360, 640, 46, '#127a40', '#fff', { rot: -4 })}`),
  // 4. Salbeg — kept out of the temple, so God came out
  jag4_salbeg_not_allowed: () => L(`<rect width="1280" height="720" fill="#1a0a14"/>${rays(980, 300, 28, 1000, '#ffd23f', .18)}
    ${scene(`${mandala(960, 440, 640, '#ffcf6a', .5)}${J.deity(960, 110, .95, { kind: 'jagannath', id: 'th4j', glow: .8 })}`, [560, 0, 800, 900], [660, 90, 620, 700])}
    ${scene(`<ellipse cx="960" cy="380" rx="700" ry="600" fill="url(#lampGlow)" opacity=".5"/><g transform="translate(960,90) scale(2.5)">${K.man(0, 0, 1, K.P.salbegDevotee, { id: 'th4s', pose: 'anjali', eyes: 'open', tears: true, mouth: 'soft', look: 3 })}</g>`, [560, 60, 800, 1020], [-40, 60, 640, 760])}
    <rect width="1280" height="720" fill="url(#tVig)"/>
    ${T('NOT ALLOWED', 640, 110, 112, 'url(#tFire)', { glow: '#e0002a' })}${T('SO GOD CAME OUT', 960, 690, 92, 'url(#tGold)', { glow: '#ff8a00', rot: -2 })}
    ${tag('SALBEG', 260, 660, 52, '#127a40', '#fff', { rot: -4 })}`),
  // 5. 108 pots, then the fever
  jag5_108_pots_fever: () => L(`<rect width="1280" height="720" fill="#3a78c8"/>
    ${scene(`${Wd.BG('url(#skyDay)')}${Wd.clouds(80, 9, '#fff', .8, 0)}${Wd.snanaMandap(960, 820, 1, t)}
      <path d="M480 560 L 1460 560 L 1480 586 L 460 586Z" fill="url(#stoneW)" stroke="#2a1a10" stroke-width="3"/>
      ${[740, 990, 1240].map((x, i) => J.sevak(x, 560 - 934 * .36 + 10, .36, { pour: .74, id: 'ts' + i })).join('')}${X.quartet(t, { s: .42, y: 360, xs: [610, 860, 1110, 1330], id: 'tq' })}
      ${[[700, 290, 610, 434], [950, 290, 860, 494], [1200, 290, 1110, 434]].map(([mx, my, tx, ty]) => `<path d="M${mx} ${my} Q ${mx + (tx - mx) * .55} ${my - 6} ${tx} ${ty}" stroke="#e8f6ff" stroke-width="10" fill="none" stroke-linecap="round"/>${Wd.pourStream(tx, ty, ty + 200, t, 26, .6)}`).join('')}
      ${Wd.crowd(5, 1000, -300, 2300, .55, t, { hands: .8 })}`, [400, 120, 1120, 630], [0, 0, 1280, 720])}
    <rect width="1280" height="720" fill="url(#tVig)"/><rect y="440" width="1280" height="280" fill="url(#tBotFade)"/>
    ${T('108 POTS', 400, 640, 150, 'url(#tGold)', { glow: '#ff8a00', rot: -3 })}${T('THEN FEVER!', 960, 650, 110, 'url(#tBlue)', { glow: '#2a6bff', rot: -3 })}
    ${tag('SNANA PURNIMA', 1060, 80, 40, '#e0002a', '#fff', { rot: 4 })}`),
};

const shorts = {
  // Short: top — feverish Jagannath + "GOD FALLS ILL?"; bottom — the boy's divine eyes + "15 DAYS"
  jag_short_god_falls_ill: () => V(`<rect width="1080" height="1920" fill="#0b1640"/>
    <clipPath id="sT"><rect width="1080" height="1010"/></clipPath>
    <g clip-path="url(#sT)">${rays(540, 560, 30, 1300, '#5fd8ff', .16)}
      ${scene(`${mandala(960, 520, 640, '#9fb8ff', .45)}${J.deity(960, 150, .9, { kind: 'jagannath', id: 'ts1', eyes: 'fever', sweat: 1.3, glow: .5, rim: '#bcd6ff' })}`, [660, 300, 600, 345], [0, 380, 1080, 621])}
      <rect width="1080" height="420" fill="url(#tTopFade)"/>
      ${T('GOD FALLS', 540, 180, 150, 'url(#tGold)', { glow: '#ff8a00' })}${T('ILL?', 540, 340, 170, 'url(#tBlue)', { glow: '#2a6bff', rot: -2 })}</g>
    <path d="M0 1010 L 1080 960 L 1080 1920 L 0 1920Z" fill="#ff8a00"/>
    <clipPath id="sB"><path d="M0 1010 L 1080 960 L 1080 1920 L 0 1920Z"/></clipPath>
    <g clip-path="url(#sB)">${rays(540, 1440, 30, 1100, '#ffe14d', .4)}
      ${scene(`<ellipse cx="960" cy="470" rx="700" ry="700" fill="url(#lampGlow)" opacity=".8"/><g transform="translate(960,120) scale(4.4)">${J.boyHead({ id: 'tsb', divine: 1 })}</g>`, [680, 170, 560, 640], [0, 980, 1080, 1240])}</g>
    ${bolt(0, 1010, 1080, 960, 7, 18, '#ffd23f', 8)}
    <rect y="1560" width="1080" height="360" fill="url(#tBotFade)"/>
    ${T('THE BOY WAS GOD', 540, 1740, 104, '#fff', { rot: -2 })}
    ${tag('15 DAYS', 540, 1850, 70, '#e0002a', '#fff', { rot: -3 })}
    <rect width="1080" height="1920" fill="url(#tVig)"/>`),
};

module.exports = { ...long, ...shorts };
