// Jagannath long video — new characters, same build system as Madhavdas (videos/jagannath-short/chars.js) and Tulasi
// (engine/characters.js). Origin = top of the head, x = 0 centre, ≈935 units tall at s = 1 (women: Tulasi body).
const C = require('../../engine/characters.js');
const F = require('../../engine/faces.js');
const J = require('../jagannath-short/chars.js');
const { A, TORSO, legs, kanthi, anjali, INK } = J;

const defs = `<defs>
  <radialGradient id="kSkin" cx=".42" cy=".42" r=".72"><stop offset="0" stop-color="#f4cba0"/><stop offset=".62" stop-color="#dca476"/><stop offset="1" stop-color="#a86e44"/></radialGradient>
  <linearGradient id="kSkinL" gradientUnits="userSpaceOnUse" x1="-140" y1="0" x2="140" y2="0"><stop offset="0" stop-color="#f4cba0"/><stop offset=".45" stop-color="#dca476"/><stop offset="1" stop-color="#a86e44"/></linearGradient>
  <radialGradient id="wSkin" cx=".42" cy=".42" r=".72"><stop offset="0" stop-color="#9a6a48"/><stop offset=".62" stop-color="#6e4428"/><stop offset="1" stop-color="#422614"/></radialGradient>
  <linearGradient id="wSkinL" gradientUnits="userSpaceOnUse" x1="-140" y1="0" x2="140" y2="0"><stop offset="0" stop-color="#9a6a48"/><stop offset=".45" stop-color="#6e4428"/><stop offset="1" stop-color="#422614"/></linearGradient>
  <radialGradient id="cSkin" cx=".42" cy=".42" r=".72"><stop offset="0" stop-color="#d8a47c"/><stop offset=".62" stop-color="#b07a52"/><stop offset="1" stop-color="#7a4c2c"/></radialGradient>
  <linearGradient id="cSkinL" gradientUnits="userSpaceOnUse" x1="-140" y1="0" x2="140" y2="0"><stop offset="0" stop-color="#d8a47c"/><stop offset=".45" stop-color="#b07a52"/><stop offset="1" stop-color="#7a4c2c"/></linearGradient>
  <linearGradient id="silkRed2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8302a"/><stop offset=".55" stop-color="#a8141a"/><stop offset="1" stop-color="#6a0a0c"/></linearGradient>
  <linearGradient id="silkGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".55" stop-color="#f0c050"/><stop offset="1" stop-color="#b88418"/></linearGradient>
  <linearGradient id="silkGreen2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a9a6a"/><stop offset=".55" stop-color="#127a4a"/><stop offset="1" stop-color="#08482a"/></linearGradient>
  <linearGradient id="saffronS" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6a23a"/><stop offset=".55" stop-color="#e07818"/><stop offset="1" stop-color="#9a4a0c"/></linearGradient>
  <linearGradient id="ochre" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c8904a"/><stop offset=".55" stop-color="#9a6428"/><stop offset="1" stop-color="#5a3812"/></linearGradient>
  <linearGradient id="silkWhite" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f0ece2"/><stop offset="1" stop-color="#c8c0ac"/></linearGradient>
  <!-- Queen Gundicha: royal blue silk saree, gold blouse -->
  <radialGradient id="gFace" cx=".42" cy=".42" r=".72"><stop offset="0" stop-color="#f8d4ae"/><stop offset=".62" stop-color="#e6b286"/><stop offset="1" stop-color="#bc845a"/></radialGradient>
  <linearGradient id="gSkin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f8d4ae"/><stop offset=".5" stop-color="#e6b286"/><stop offset="1" stop-color="#bc845a"/></linearGradient>
  <linearGradient id="gBlouse" gradientUnits="userSpaceOnUse" x1="-120" y1="150" x2="120" y2="280"><stop offset="0" stop-color="#ffd34a"/><stop offset=".55" stop-color="#e8a818"/><stop offset="1" stop-color="#a86e08"/></linearGradient>
  <linearGradient id="gSaree" gradientUnits="userSpaceOnUse" x1="-110" y1="0" x2="110" y2="0"><stop offset="0" stop-color="#3a52b8"/><stop offset=".45" stop-color="#22348a"/><stop offset="1" stop-color="#121c52"/></linearGradient>
  <pattern id="gButta" width="30" height="34" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="2.2" fill="#f2c14e" opacity=".9"/><circle cx="23" cy="25" r="2.2" fill="#f2c14e" opacity=".9"/><path d="M23 6 l 2 3 -2 3 -2 -3z M8 22 l 2 3 -2 3 -2 -3z" fill="#f2c14e" opacity=".7"/></pattern>
  <!-- Salbeg's mother: cream cotton saree, red border, maroon blouse -->
  <radialGradient id="mFace" cx=".42" cy=".42" r=".72"><stop offset="0" stop-color="#ecc29a"/><stop offset=".62" stop-color="#d09e74"/><stop offset="1" stop-color="#a0704a"/></radialGradient>
  <linearGradient id="mSkin2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ecc29a"/><stop offset=".5" stop-color="#d09e74"/><stop offset="1" stop-color="#a0704a"/></linearGradient>
  <linearGradient id="mBlouse" gradientUnits="userSpaceOnUse" x1="-120" y1="150" x2="120" y2="280"><stop offset="0" stop-color="#9a2a3a"/><stop offset=".55" stop-color="#6a1424"/><stop offset="1" stop-color="#3a0812"/></linearGradient>
  <linearGradient id="mSaree" gradientUnits="userSpaceOnUse" x1="-110" y1="0" x2="110" y2="0"><stop offset="0" stop-color="#fffaf0"/><stop offset=".45" stop-color="#efe6d2"/><stop offset="1" stop-color="#c8bca0"/></linearGradient>
  <pattern id="mButta" width="30" height="34" patternUnits="userSpaceOnUse"><circle cx="15" cy="17" r="1.4" fill="#bd201b" opacity=".35"/></pattern>
</defs>`;

// ------------------------------------------------------------ pieces
const crownK = (sc = 1, white = false) => `<g transform="translate(0,-16) scale(${sc})">
  ${white ? `<path d="M-52 34 C -56 0 -40 -26 0 -30 C 40 -26 56 0 52 34 Q 0 22 -52 34Z" fill="url(#silkWhite)" stroke="#8a7a5a" stroke-width="1.6"/>
    ${[-36, -18, 0, 18, 36].map(x => `<path d="M${x} ${30 - Math.abs(x) * .1} C ${x - 6} 0 ${x + 6} -16 ${x * .4} -26" stroke="#c8bca0" stroke-width="1.6" fill="none"/>`).join('')}
    <path d="M-52 30 Q 0 18 52 30" stroke="url(#gold)" stroke-width="7" fill="none"/>
    <path d="M0 -24 l 12 -30 -12 -40 -12 40z" fill="url(#goldV)" stroke="#7a4a10" stroke-width="1.4"/><ellipse cx="0" cy="12" rx="9" ry="8" fill="#d1261c" stroke="#7a4a10"/>
    <path d="M10 -28 C 30 -60 20 -96 4 -110" stroke="#fffaf0" stroke-width="6" fill="none" stroke-linecap="round"/>` :
  `<path d="M-56 40 Q 0 22 56 40 L 54 14 Q 0 -2 -54 14Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="1.6"/>
    <path d="M-50 14 L -44 -22 C -26 -40 26 -40 44 -22 L 50 14Z" fill="url(#goldV)" stroke="#7a4a10" stroke-width="1.6"/>
    ${[-10, 2].map((yy, i) => `<path d="M${-48 + i * 2} ${yy} Q 0 ${yy - 9} ${48 - i * 2} ${yy}" stroke="#7a4a10" stroke-width="2" fill="none"/>`).join('')}
    ${[-30, 0, 30].map(x => `<path d="M${x - 14} -26 Q ${x} ${-58 + Math.abs(x) * .3} ${x + 14} -26Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="1.4"/><circle cx="${x}" cy="${-36 + Math.abs(x) * .15}" r="4" fill="#d1261c" stroke="#7a4a10" stroke-width=".7"/>`).join('')}
    <path d="M0 -50 C 8 -60 6 -74 0 -82 C -6 -74 -8 -60 0 -50Z" fill="url(#gold)" stroke="#7a4a10"/>
    <ellipse cx="0" cy="24" rx="9" ry="7" fill="#d1261c" stroke="#7a4a10"/>${[-30, 30].map(x => `<circle cx="${x}" cy="28" r="4" fill="#13784a" stroke="#7a4a10" stroke-width=".8"/>`).join('')}
`}</g>`;
const turban = (col = 'url(#silkWhite)', band = '#127a40', jewel = true) => `<g transform="translate(0,-8)">
  <path d="M-54 44 C -60 6 -40 -24 0 -28 C 40 -24 60 6 54 44 Q 0 30 -54 44Z" fill="${col}" stroke="#8a7a5a" stroke-width="1.8"/>
  ${[0, 1, 2].map(k => `<path d="M${-52 + k * 4} ${34 - k * 18} Q 0 ${20 - k * 22} ${52 - k * 4} ${34 - k * 18}" stroke="#c8bca0" stroke-width="2" fill="none"/>`).join('')}
  <path d="M-54 40 Q 0 26 54 40" stroke="${band}" stroke-width="8" fill="none"/>
  ${jewel ? `<circle cx="0" cy="18" r="7" fill="${band}" stroke="#7a4a10" stroke-width="1.5"/><path d="M0 12 C 6 -6 4 -20 -2 -30" stroke="#fffaf0" stroke-width="4" fill="none"/>` : ''}</g>`;
const shikha = (col) => `<path d="M6 -2 C 14 -12 14 -28 6 -38 C 2 -28 0 -16 2 -2Z" fill="${col}"/>`;
const tilakU = (by) => `<path d="M-9 ${by - 44} L -7 ${by - 4} Q 0 ${by + 6} 7 ${by - 4} L 9 ${by - 44}" stroke="#fff7e8" stroke-width="4.4" fill="none" stroke-linecap="round"/><path d="M0 ${by - 40} L 0 ${by - 6}" stroke="#d1261c" stroke-width="2.6" stroke-linecap="round"/>`;
const tilakDot = (by) => `<circle cx="0" cy="${by - 10}" r="3.4" fill="#d1261c"/>`;
const moustache = (my, col) => `<path d="M-2 ${my - 7} C -8 ${my - 11} -18 ${my - 10} -23 ${my - 3} C -16 ${my - 6} -8 ${my - 5} -2 ${my - 5}Z M2 ${my - 7} C 8 ${my - 11} 18 ${my - 10} 23 ${my - 3} C 16 ${my - 6} 8 ${my - 5} 2 ${my - 5}Z" fill="${col}"/>`;
const beardShort = (my, col) => `<path d="M-44 ${my - 34} C -44 ${my} -26 ${my + 30} 0 ${my + 34} C 26 ${my + 30} 44 ${my} 44 ${my - 34} C 40 ${my - 10} 26 ${my + 4} 12 ${my + 6} C 6 ${my + 2} -6 ${my + 2} -12 ${my + 6} C -26 ${my + 4} -40 ${my - 10} -44 ${my - 34}Z" fill="${col}" opacity=".95"/>`;
const beardLong = (my) => `<path d="M-40 ${my - 16} C -46 ${my + 40} -26 ${my + 120} 0 ${my + 150} C 26 ${my + 120} 46 ${my + 40} 40 ${my - 16} C 26 ${my - 2} -26 ${my - 2} -40 ${my - 16}Z" fill="#f4f0e6" stroke="#c8c0b0" stroke-width="1.4"/>
  ${[-24, -12, 0, 12, 24].map(x => `<path d="M${x} ${my + 8} C ${x * 1.1} ${my + 50} ${x * .7} ${my + 100} ${x * .3} ${my + 138}" stroke="#d8d0c0" stroke-width="1.4" fill="none"/>`).join('')}
  <path d="M0 ${my - 7} C -10 ${my - 12} -24 ${my - 8} -30 ${my + 4} C -20 ${my - 2} -10 ${my - 2} 0 ${my - 3} C 10 ${my - 2} 20 ${my - 2} 30 ${my + 4} C 24 ${my - 8} 10 ${my - 12} 0 ${my - 7}Z" fill="#fbf8f0" stroke="#c8c0b0" stroke-width="1"/>`;
const earring = (W) => [-1, 1].map(sx => `<g transform="translate(${sx * (W + 4)},90)"><circle r="7" fill="url(#gold)" stroke="#7a4a10"/><circle cy="12" r="4" fill="#d1261c"/></g>`).join('');
const bandOn = (a, b, w) => A.bandOn(a, b, .25, w);

// ------------------------------------------------------------ generic man (faces vary by preset)
// o: preset fields + pose: 'stand' | 'anjali' | 'point' | 'raise' | 'hold' (tool / broom in the right hand) | 'offer' (flowers in both hands)
function man(x, y, s, P, o = {}) {
  const SK = P.skinL, SH = P.shade, pose = o.pose || 'stand', k = P.build || 1;
  const face = { ...P.face, id: P.id + (o.id || '') + (o.eyes || '') + (o.mouth || ''), skin: P.skin, shade: SH, rim: '#fff0d8', blush: P.blush ?? .1,
    eyes: o.eyes || P.face.defaultEyes || 'open', mouth: o.mouth, smile: o.mouth ? o.mouth === 'smile' : true, tears: o.tears, sad: o.sad, look: o.look };
  const by = face.brow.y, my = face.mouthY, Wf = face.W;
  face.overlay = (P.beard === 'long' ? beardLong(my) : '') + (P.beard === 'short' ? beardShort(my, P.hairCol) : '') + (P.moustache || P.beard === 'short' ? moustache(my, P.beard === 'long' ? '#fbf8f0' : P.hairCol) : '') +
    (P.old ? `${[-1, 1].map(sx => `<path transform="scale(${sx},1)" d="M5 ${by + 1} C 14 ${by - 6} 28 ${by - 6} 38 ${by + 2}" stroke="#f4f0e6" stroke-width="4.4" fill="none" stroke-linecap="round"/>`).join('')}${[0, 1].map(i => `<path d="M-20 ${by - 14 - i * 6} Q 0 ${by - 17 - i * 6} 20 ${by - 14 - i * 6}" stroke="${SH}" stroke-width="1.2" fill="none" opacity=".6"/>`).join('')}` : '') +
    (o.mouth === 'open' && P.beard ? `<ellipse cx="0" cy="${my + 4}" rx="7" ry="5" fill="#4a1410"/>` : '') + (o.bandage ? `<path d="M-50 30 Q 0 10 50 30 L 50 46 Q 0 26 -50 46Z" fill="#fffaf0" stroke="#c8bca0" stroke-width="1.5"/><circle cx="24" cy="34" r="6" fill="#c8201a" opacity=".6"/>` : '');
  // arms
  const JJ = {
    stand: [{ sh: [-74, 200], el: [-92, 320], wr: [-94, 430] }, { sh: [74, 200], el: [92, 320], wr: [94, 430] }],
    anjali: [{ sh: [-74, 200], el: [-96, 318], wr: [-20, 262] }, { sh: [74, 200], el: [96, 318], wr: [20, 262] }],
    point: [{ sh: [-74, 200], el: [-92, 320], wr: [-94, 430] }, { sh: [74, 200], el: [150, 230], wr: [230, 170] }],
    raise: [{ sh: [-74, 200], el: [-130, 140], wr: [-120, 40] }, { sh: [74, 200], el: [130, 140], wr: [120, 40] }],
    hold: [{ sh: [-74, 200], el: [-110, 300], wr: [-70, 340] }, { sh: [74, 200], el: [92, 320], wr: [94, 430] }],
    offer: [{ sh: [-74, 200], el: [-96, 320], wr: [-30, 300] }, { sh: [74, 200], el: [96, 320], wr: [30, 300] }],
  }[pose];
  const [Jr, Jl] = JJ; const aw = [42 * k, 40 * k, 30 * k, 30 * k, 24];
  const hangHand = (wr, sx) => `<g transform="translate(${wr[0]},${wr[1] + 2}) rotate(${sx * 6}) scale(${sx * .62},-.62)">${A.openPalm(SK, SH, sx)}</g>`;
  const fore = (j) => A.arm(j.el, [(j.el[0] + j.wr[0]) / 2, (j.el[1] + j.wr[1]) / 2 + 6], j.wr, SK, SH, [31 * k, 31 * k, 29 * k, 27, 23]);
  let handsFront = '', prop = '';
  if (pose === 'anjali') handsFront = fore(Jr) + fore(Jl) + anjali(SK, SH, 268, .95);
  else if (pose === 'offer') { handsFront = fore(Jr) + fore(Jl) + `<g transform="translate(0,300)"><path d="M-46 -6 C -40 26 40 26 46 -6Z" fill="${SK}" stroke="${INK}" stroke-width="2"/>${[...Array(7)].map((_, i) => `<circle cx="${-30 + i * 10}" cy="${-12 - (i % 2) * 6}" r="8" fill="${['#f39a1e', '#fff3d6', '#e8344e'][i % 3]}" stroke="#7a3a08" stroke-width="1"/>`).join('')}</g>`; }
  else if (pose === 'hold') { handsFront = fore(Jr) + `<g transform="translate(-70,340) scale(.6)">${A.holdingHand(SK, SH, -1, false)}</g>` + hangHand(Jl.wr, 1); prop = o.prop || ''; }
  else if (pose === 'raise') handsFront = [Jr, Jl].map((j, i) => `<g transform="translate(${j.wr[0]},${j.wr[1]}) scale(${(i ? 1 : -1) * .6},.6)">${A.openPalm(SK, SH, i ? 1 : -1)}</g>`).join('');
  else if (pose === 'point') handsFront = hangHand(Jr.wr, -1) + `<g transform="translate(244,160) rotate(60) scale(.6)">${A.holdingHand(SK, SH, 1, true)}</g>`;
  else handsFront = hangHand(Jr.wr, -1) + hangHand(Jl.wr, 1);
  const ornaments = P.jewels ? `<path d="M-40 156 C -36 196 -14 214 0 220 C 14 214 36 196 40 156" fill="url(#gold)" stroke="#7a4a10" stroke-width="1.6"/>
    ${[-24, -12, 0, 12, 24].map(xx => `<circle cx="${xx}" cy="${178 + (24 - Math.abs(xx)) * .8}" r="4" fill="${xx === 0 ? '#13784a' : '#d1261c'}" stroke="#7a4a10" stroke-width=".8"/>`).join('')}
    ${pose === 'anjali' ? '' : J.garland(-46, 170, 46, 170, 90, 8, 3, ['#fff3d6', '#f39a1e'])}` : '';
  // clothing layers
  const top = {
    bare: '',
    shawl: (c, b) => `<path d="M26 152 C 62 156 92 170 98 210 C 98 260 82 320 72 380 L 72 430 L -66 430 C -40 380 -6 320 18 268 C 28 230 28 190 26 152Z" fill="${c}" stroke="${INK}" stroke-width="2"/>
      <path d="M-66 430 C -40 380 -6 320 18 268 C 28 230 28 190 26 152" stroke="${b}" stroke-width="7" fill="none"/>`,
    royal: (c, b) => `${[-1, 1].map(sx => `<path transform="scale(${sx},1)" d="M-24 156 C -60 162 -92 172 -100 196 C -104 212 -102 228 -96 238 C -86 214 -60 196 -30 186Z" fill="${c}" stroke="${INK}" stroke-width="1.6"/><path transform="scale(${sx},1)" d="M-30 186 C -60 196 -86 214 -96 238" stroke="${b}" stroke-width="5" fill="none"/>`).join('')}
      <path d="M86 196 C 40 270 -20 340 -60 410" stroke="#fffaf0" stroke-width="2.6" fill="none"/>`,
    kurta: (c, b) => `<path d="M-22 150 C -60 156 -96 172 -100 214 L -96 300 C -90 380 -92 520 -96 640 L 96 640 C 92 520 90 380 96 300 L 100 214 C 96 172 60 156 22 150 L 0 200Z" fill="${c}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M22 150 L 0 200 L -22 150 M0 200 L 0 640" stroke="${b}" stroke-width="5" fill="none"/><path d="M-96 632 L 96 632" stroke="${b}" stroke-width="7"/>
      ${[0, 1, 2, 3].map(i => `<circle cx="6" cy="${230 + i * 40}" r="3.6" fill="${b}"/>`).join('')}<path d="M-92 380 Q 0 396 92 380" stroke="${b}" stroke-width="10" fill="none"/>`,
    hide: (c, b) => `<path d="M30 150 C 60 160 90 180 96 220 L 60 260 C 40 230 20 200 -10 180Z" fill="${c}" stroke="${INK}" stroke-width="2"/>${[0, 1, 2].map(i => `<path d="M${40 + i * 14} ${168 + i * 10} l 8 14" stroke="${b}" stroke-width="2"/>`).join('')}`,
  }[P.top || 'bare'];
  const topSvg = typeof top === 'function' ? top(P.topCol, P.topBorder) : '';
  const lower = P.top === 'kurta' ? `<path d="M-60 600 L -64 880 L -20 884 L -6 640 L 6 640 L 20 884 L 64 880 L 60 600Z" fill="${P.lowerCol}" stroke="${INK}" stroke-width="2"/>`
    : P.lower === 'short' ? `<path d="M-68 420 C -84 470 -90 540 -86 600 L -20 610 L 0 560 L 20 610 L 86 600 C 90 540 84 470 68 420Z" fill="${P.lowerCol}" stroke="${INK}" stroke-width="2"/><path d="M-86 594 L -20 604 L 0 554 L 20 604 L 86 594" stroke="${P.lowerBorder}" stroke-width="6" fill="none"/>`
    : `<path d="M-68 420 C -86 520 -92 640 -86 780 L -40 800 L -10 760 L 10 760 L 40 800 L 86 780 C 92 640 86 520 68 420Z" fill="${P.lowerCol}" stroke="${INK}" stroke-width="2"/>
      <path d="M-86 772 L -40 794 L -10 754 L 10 754 L 40 794 L 86 772" stroke="${P.lowerBorder}" stroke-width="6" fill="none"/>
      ${[-50, -24, 24, 50].map(xx => `<path d="M${xx * .8} 440 C ${xx} 580 ${xx * 1.1} 680 ${xx * 1.2} 780" stroke="${INK}" stroke-width="1.6" fill="none" opacity=".2"/>`).join('')}
      <path d="M-10 430 C -14 560 -12 680 -16 760 L 16 760 C 12 680 14 560 10 430Z" fill="${P.lowerCol}" stroke="${INK}" stroke-width="1.4" opacity=".9"/>`;
  const hair = {
    crown: `<path d="M-48 32 C -44 18 -28 12 0 12 C 28 12 44 18 48 32 L 49 46 C 40 32 24 26 0 26 C -24 26 -40 32 -49 46Z" fill="${P.hairCol}"/>${crownK(1)}`, crownW: crownK(1, true), turban: turban(P.turbanCol, P.turbanBand, true), turbanPlain: turban(P.turbanCol, P.turbanBand, false),
    shikha: `<path d="M-45 46 C -46 14 -26 -2 0 -2 C 26 -2 46 14 45 46 C 40 26 24 12 0 12 C -24 12 -40 26 -45 46Z" fill="${P.skin}" stroke="${INK}" stroke-width="2"/>${shikha(P.hairCol)}`,
    long: `<path d="M-48 32 C -44 18 -28 12 0 12 C 28 12 44 18 48 32 L 49 42 C 40 30 24 24 0 24 C -24 24 -40 30 -49 42Z" fill="${P.hairCol}"/>
      <path d="M-26 12 C -32 -16 -20 -40 0 -44 C 20 -40 32 -16 26 12Z" fill="${P.hairCol}"/>
      ${(P.flowers ? [[-22, -24, '#f39a1e'], [0, -40, '#e8344e'], [22, -24, '#fff3d6'], [-12, -36, '#f39a1e'], [12, -36, '#fff3d6']] : []).map(([fx, fy, c]) => `<circle cx="${fx}" cy="${fy}" r="8" fill="${c}" stroke="#7a3a08" stroke-width="1"/>`).join('')}
      ${P.feather ? `<path d="M16 -30 C 30 -70 34 -110 26 -150" stroke="#3a2a1a" stroke-width="3" fill="none"/><path d="M26 -150 C 46 -120 46 -80 28 -60 C 18 -90 18 -120 26 -150Z" fill="#c84a2a" stroke="#5a1a0a" stroke-width="1.5"/>` : ''}`,
    longWhite: `<path d="M-46 30 C -42 16 -26 10 0 10 C 26 10 42 16 46 30 L 47 40 C 38 28 22 22 0 22 C -22 22 -38 28 -47 40Z" fill="#e8e2d4"/>`,
  }[P.hair];
  const hairBack = P.hair === 'crown' ? `<path d="M-50 30 C -54 70 -52 110 -46 130 L 46 130 C 52 110 54 70 50 30Z" fill="${P.hairCol}"/>` : P.hair === 'long' ? `<path d="M0 -4 C -48 -4 -62 22 -62 60 C -64 110 -60 150 -66 200 C -30 210 30 210 66 200 C 60 150 64 110 62 60 C 62 22 48 -4 0 -4Z" fill="${P.hairCol}"/>`
    : P.hair === 'longWhite' ? `<path d="M0 -4 C -44 -4 -60 20 -60 60 C -62 110 -56 150 -62 190 C -30 200 30 200 62 190 C 56 150 62 110 60 60 C 60 20 44 -4 0 -4Z" fill="#e8e2d4"/>` : '';
  const stoop = P.stoop ? `rotate(${P.stoop} 0 900)` : '';
  return `<g transform="translate(${x},${y}) scale(${s})"><g transform="${stoop}">
    ${o.glow ? `<circle cx="0" cy="300" r="380" fill="url(#lampGlow)" opacity="${o.glow}"/>` : ''}
    ${legs(SK, SH, .92 * k)}
    ${lower}
    ${hairBack}
    <g transform="scale(${.9 * k},1)">
      ${A.arm(Jr.sh, Jr.el, Jr.wr, SK, SH, aw)}${A.arm(Jl.sh, Jl.el, Jl.wr, SK, SH, aw)}
      <path d="${TORSO}" fill="${SK}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M-40 230 Q -20 240 -6 236 M40 230 Q 20 240 6 236" stroke="${SH}" stroke-width="1.6" fill="none" opacity=".5"/>
      ${P.top !== 'kurta' ? `<path d="M-66 400 Q 0 414 66 400" stroke="${P.sash || P.lowerBorder}" stroke-width="10" fill="none"/>` : ''}
      ${topSvg}
      ${P.jewels ? [-1, 1].map(sx => bandOn(sx < 0 ? Jr.sh : Jl.sh, sx < 0 ? Jr.el : Jl.el, 34)).join('') : ''}
      ${P.vines ? [-1, 1].map(sx => `<path d="M${sx * 80} 250 q ${sx * 14} 6 ${sx * 28} 0" stroke="#2f7a3a" stroke-width="7" fill="none"/>`).join('') : ''}
    </g>
    ${P.mala === 'tulasi' ? kanthi(18, 132, 22) + kanthi(22, 134, 34) : ''}${P.mala === 'seeds' ? `<path d="M-30 150 C -24 220 24 220 30 150" fill="none" stroke="#c8201a" stroke-width="7" stroke-dasharray="2 8" stroke-linecap="round"/><path d="M0 214 l -6 16 l 6 8 l 6 -8z" fill="#f4eee0" stroke="#5a4a3a"/>` : ''}
    ${P.thread ? `<path d="M70 168 C 30 250 -20 330 -60 410" stroke="#fffaf0" stroke-width="2.6" fill="none"/>` : ''}
    ${ornaments}
    ${F.faceP(face)}
    ${hair}
    ${P.tilak === 'U' ? tilakU(by) : P.tilak === 'dot' ? tilakDot(by) : ''}
    ${P.jewels ? earring(Wf) : ''}
    ${handsFront}${prop}
  </g></g>`;
}

// ------------------------------------------------------------ presets
const KING_FACE = { W: 48, chin: 134, cheek: 1.0, jaw: .56, noseY: 95, mouthY: 112, eye: { ex: 21, ey: 66, ew: 28, eh: 11, tilt: 1.5, irisK: .88, flick: 3.5 },
  liner: 2.6, crease: true, brow: { x0: 6, x1: 36, y: 51, arch: 4, t: 3.4 }, nose: 'soft', lips: { w: 11, up: 4, lo: 6, c1: '#a8443e', c2: '#c25a54' } };
const YOUNG_FACE = { W: 46, chin: 128, cheek: 1.0, jaw: .56, noseY: 92, mouthY: 108, eye: { ex: 20.5, ey: 65, ew: 27, eh: 11.5, tilt: 1, irisK: .9, flick: 2.5 },
  liner: 2.4, crease: true, brow: { x0: 6, x1: 34, y: 49, arch: 4, t: 3 }, nose: 'soft', lips: { w: 10, up: 3.6, lo: 5.4, c1: '#a8443e', c2: '#c25a54' } };
const OLD_FACE = { W: 46, chin: 136, cheek: .96, jaw: .52, noseY: 98, mouthY: 114, eye: { ex: 21, ey: 67, ew: 26, eh: 9, tilt: 1, irisK: .9, flick: 2 },
  liner: 2, crease: true, brow: { x0: 6, x1: 36, y: 52, arch: 3, t: 3.6 }, nose: 'defined', lips: { w: 10, up: 3.4, lo: 5, c1: '#8a4a3a', c2: '#a46050' }, defaultEyes: 'lowered' };
const TRIBAL_FACE = { W: 49, chin: 134, cheek: 1.02, jaw: .62, noseY: 96, mouthY: 113, eye: { ex: 21, ey: 66, ew: 27, eh: 10.5, tilt: 2, irisK: .88, flick: 2 },
  liner: 2.6, crease: true, brow: { x0: 5, x1: 37, y: 50, arch: 3, t: 4 }, nose: 'defined', lips: { w: 11, up: 4, lo: 6, c1: '#6a2a24', c2: '#844038' } };

const P = {
  indradyumna: { id: 'ind', skin: 'url(#kSkin)', skinL: 'url(#kSkinL)', shade: '#a86e44', face: KING_FACE, hair: 'crown', hairCol: '#1a1008', moustache: true,
    top: 'royal', topCol: 'url(#silkRed2)', topBorder: 'url(#gold)', lowerCol: 'url(#silkGold)', lowerBorder: '#bd201b', sash: 'url(#gold)', jewels: true, tilak: 'U', build: 1.05 },
  gajapati: { id: 'gaj', skin: 'url(#kSkin)', skinL: 'url(#kSkinL)', shade: '#a86e44', face: KING_FACE, hair: 'crownW', hairCol: '#1a1008', moustache: true,
    top: 'royal', topCol: 'url(#silkWhite)', topBorder: 'url(#gold)', lowerCol: 'url(#silkWhite)', lowerBorder: '#c8891f', sash: 'url(#gold)', jewels: true, tilak: 'U', build: 1.05 },
  vidyapati: { id: 'vid', skin: 'url(#kSkin)', skinL: 'url(#kSkinL)', shade: '#a86e44', face: YOUNG_FACE, hair: 'shikha', hairCol: '#1a1008',
    top: 'shawl', topCol: 'url(#saffronS)', topBorder: '#bd201b', lowerCol: 'url(#silkY)', lowerBorder: '#bd201b', thread: true, tilak: 'U', mala: 'tulasi' },
  vishwavasu: { id: 'vis', skin: 'url(#wSkin)', skinL: 'url(#wSkinL)', shade: '#422614', face: TRIBAL_FACE, hair: 'long', hairCol: '#0e0a08', flowers: true, feather: true, beard: 'short',
    top: 'hide', topCol: 'url(#ochre)', topBorder: '#2f7a3a', lower: 'short', lowerCol: 'url(#ochre)', lowerBorder: '#2f7a3a', sash: '#2f7a3a', mala: 'seeds', vines: true, tilak: 'dot', build: 1.1 },
  carpenter: { id: 'car', skin: 'url(#cSkin)', skinL: 'url(#cSkinL)', shade: '#7a4c2c', face: OLD_FACE, hair: 'turbanPlain', turbanCol: 'url(#ochre)', turbanBand: '#7a4a20', beard: 'long', old: true,
    top: 'bare', lowerCol: 'url(#ochre)', lowerBorder: '#5a3812', sash: '#5a3812', stoop: 3 },
  salbeg: { id: 'sal', skin: 'url(#kSkin)', skinL: 'url(#kSkinL)', shade: '#a86e44', face: YOUNG_FACE, hair: 'turban', turbanCol: 'url(#silkWhite)', turbanBand: '#127a40', hairCol: '#1a1008', beard: 'short',
    top: 'kurta', topCol: 'url(#silkGreen2)', topBorder: 'url(#gold)', lowerCol: 'url(#silkWhite)' },
  salbegDevotee: { id: 'sad', skin: 'url(#kSkin)', skinL: 'url(#kSkinL)', shade: '#a86e44', face: YOUNG_FACE, hair: 'turbanPlain', turbanCol: 'url(#silkWhite)', turbanBand: '#e07818', hairCol: '#1a1008', beard: 'short',
    top: 'kurta', topCol: 'url(#cotton)', topBorder: '#e07818', lowerCol: 'url(#cotton)', mala: 'tulasi' },
};
const indradyumna = (x, y, s, o) => man(x, y, s, P.indradyumna, o);
const gajapati = (x, y, s, o = {}) => man(x, y, s, P.gajapati, { ...o, pose: o.pose || 'hold', prop: o.pose && o.pose !== 'hold' ? '' : broom(o.sweep || 0) });
const vidyapati = (x, y, s, o) => man(x, y, s, P.vidyapati, o);
const vishwavasu = (x, y, s, o) => man(x, y, s, P.vishwavasu, o);
const carpenter = (x, y, s, o = {}) => man(x, y, s, P.carpenter, { ...o, pose: o.pose || 'hold', prop: o.pose && o.pose !== 'hold' ? '' : chisel() });
const salbeg = (x, y, s, o = {}) => man(x, y, s, o.devotee ? P.salbegDevotee : P.salbeg, o);
// props held in the right hand (screen left) at (−70, 340)
function chisel() { return `<g transform="translate(-70,330)"><rect x="-6" y="-80" width="12" height="70" rx="4" fill="url(#wood)" stroke="#2a1606" stroke-width="1.6"/><path d="M-5 -80 L 5 -80 L 3 -120 L -3 -120Z" fill="#b8b8c0" stroke="#4a4a52" stroke-width="1.4"/></g>
  <g transform="translate(94,420) rotate(-20)"><rect x="-8" y="-10" width="16" height="70" rx="4" fill="url(#wood)" stroke="#2a1606" stroke-width="1.6"/><rect x="-26" y="-36" width="52" height="30" rx="6" fill="#7a4a22" stroke="#2a1606" stroke-width="1.6"/></g>`; }
function broom(sw) { return `<g transform="translate(-70,330) rotate(${-20 + sw * 30})"><rect x="-5" y="-60" width="10" height="200" rx="4" fill="url(#gold)" stroke="#7a4a10" stroke-width="1.4"/>
  ${[...Array(9)].map((_, i) => `<path d="M0 140 L ${-30 + i * 7.5} 230" stroke="#f2c14e" stroke-width="3"/>`).join('')}<path d="M-12 140 L 12 140 L 14 156 L -14 156Z" fill="url(#gold)" stroke="#7a4a10"/></g>`; }
// glossy wooden/leather prop for wood
const woodDef = `<linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5a2a"/><stop offset="1" stop-color="#4a2a10"/></linearGradient>`;

// ------------------------------------------------------------ women (Tulasi body, own faces and colours)
const GUNDICHA_FACE = { W: 48, chin: 128, cheek: 1.0, jaw: .58, noseY: 92, mouthY: 106, irisCol: '#6a3a1a',
  eye: { ex: 21.5, ey: 66, ew: 28, eh: 12, tilt: 1, irisK: .86, flick: 3 }, lashes: true, crease: true, liner: 2.6,
  brow: { x0: 7, x1: 35, y: 49, arch: 4.5, t: 2.4 }, nose: 'soft', blush: .26, lips: { w: 9, up: 3.6, lo: 5.6, c1: '#b8404a', c2: '#d05a60' }, smile: true, hairVol: 4, hairSide: 3 };
// Salbeg's mother: an older, rounder, kind face — small heavy-lidded eyes, fuller cheeks, defined nose, smile lines, greying hair
const MOTHER_FACE = { W: 51, chin: 124, cheek: 1.07, jaw: .7, noseY: 92, mouthY: 106, irisCol: '#4a2a14',
  eye: { ex: 22.5, ey: 68, ew: 23, eh: 8.6, tilt: -.5, irisK: .92, flick: 0 }, lashes: false, crease: true, liner: 1.9, lowerLine: 1.4,
  brow: { x0: 9, x1: 34, y: 54, arch: 2, t: 1.8 }, nose: 'defined', blush: .08, cheekbone: true, lips: { w: 7.5, up: 2.6, lo: 4.2, c1: '#8a4a44', c2: '#a05a54' }, smile: true, hairVol: 1, hairSide: 1 };
const wrinkles = (sh) => `${[-1, 1].map(sx => `<g transform="scale(${sx},1)" stroke="${sh}" fill="none" stroke-linecap="round">
    <path d="M37 64 l 7 -3 M37 69 l 8 0 M37 74 l 7 3" stroke-width="1.1" opacity=".5"/>
    <path d="M14 78 q 9 4 17 0" stroke-width="1" opacity=".45"/>
    <path d="M14 96 C 18 104 18 110 14 116" stroke-width="1.6" opacity=".55"/></g>`).join('')}
  ${[0, 1, 2].map(i => `<path d="M-20 ${36 - i * 6} Q 0 ${33 - i * 6} 20 ${36 - i * 6}" stroke="${sh}" stroke-width="1.1" fill="none" opacity=".5"/>`).join('')}
  <path d="M-6 122 q 6 3 12 0" stroke="${sh}" stroke-width="1.2" fill="none" opacity=".5"/>`;
function queenHead(o = {}) {
  const p = { ...GUNDICHA_FACE, id: 'gq' + (o.id || '') + (o.eyes || '') + (o.mouth || ''), skin: 'url(#gFace)', shade: '#bc845a', eyes: o.eyes || 'open', mouth: o.mouth, tears: o.tears, sad: o.sad, smile: o.mouth ? o.mouth === 'smile' : true };
  return `<g>${F.tulasiHair(p, 'back')}<ellipse cx="0" cy="40" rx="${p.W + 16}" ry="30" fill="#16100c"/>${F.faceP(p)}${F.tulasiHair(p, 'front')}
    <circle cx="0" cy="${p.brow.y - 7}" r="3.6" fill="#c8201a"/>
    <g transform="translate(0,-4) scale(.62)">${crownK(1)}</g>
    ${[-1, 1].map(sx => `<g transform="translate(${sx * (p.W + 3)},84) scale(.8)"><circle r="5" fill="url(#gold)" stroke="#8a5a12" stroke-width=".8"/><path d="M-12 28 C -12 15 -6 10 0 10 C 6 10 12 15 12 28Z" fill="url(#gold)" stroke="#8a5a12" stroke-width="1"/>${[-10, -5, 0, 5, 10].map(x => `<circle cx="${x}" cy="31" r="1.8" fill="#fff6e6"/>`).join('')}</g>`).join('')}</g>`;
}
function motherHead(o = {}) {
  const p = { ...MOTHER_FACE, id: 'mh' + (o.id || '') + (o.eyes || '') + (o.mouth || ''), skin: 'url(#mFace)', shade: '#a0704a', eyes: o.eyes || 'lowered', mouth: o.mouth, tears: o.tears, sad: o.sad, smile: o.mouth ? o.mouth === 'smile' : true, overlay: wrinkles('#8a5a38') };
  // the pallu draped over her head
  return `<g><path d="M0 -14 C -62 -14 -74 30 -72 80 C -71 110 -76 136 -92 160 C -70 168 -46 160 -30 148 L 30 148 C 46 160 70 168 92 160 C 76 136 71 110 72 80 C 74 30 62 -14 0 -14Z" fill="url(#mSaree)" stroke="${INK}" stroke-width="2"/>
    <path d="M-92 160 C -70 168 -46 160 -30 148 M92 160 C 70 168 46 160 30 148" stroke="#bd201b" stroke-width="5" fill="none"/>
    ${F.tulasiHair(p, 'back')}${F.faceP(p)}${F.tulasiHair(p, 'front')}
    ${[-1, 1].map(sx => `<path transform="scale(${sx},1)" d="M3 -8 C ${p.W * .5} -6 ${p.W * .85} 8 ${p.W + 2} 34" stroke="#c8c4bc" stroke-width="2.4" fill="none" opacity=".85"/><path transform="scale(${sx},1)" d="M6 -6 C ${p.W * .45} 0 ${p.W * .75} 14 ${p.W - 2} 40" stroke="#a8a49c" stroke-width="1.6" fill="none" opacity=".7"/>`).join('')}
    <path d="M-60 40 C -56 4 -30 -6 0 -6 C 30 -6 56 4 60 40 C 50 16 28 6 0 6 C -28 6 -50 16 -60 40Z" fill="url(#mSaree)" stroke="${INK}" stroke-width="1.8"/>
    <path d="M-60 40 C -56 4 -30 -6 0 -6 C 30 -6 56 4 60 40" stroke="#bd201b" stroke-width="6" fill="none"/>
    ${[-14, 14].map(x => `<path d="M${x - 8} 30 q 8 -3 16 0" stroke="#a0704a" stroke-width="1" fill="none" opacity=".5"/>`).join('')}</g>`;
}
function queen(x, y, s, o = {}) {
  let b = C.tulasi(x, y, s, { ...o, pose: o.pose || 'neutral', headSvg: queenHead(o) });
  return b.replace(/url\(#tBlouse\)/g, 'url(#gBlouse)').replace(/url\(#tSaree\)/g, 'url(#gSaree)').replace(/url\(#tButta\)/g, 'url(#gButta)').replace(/url\(#tSkin\)/g, 'url(#gSkin)');
}
function mother(x, y, s, o = {}) {
  let b = C.tulasi(x, y, s, { ...o, pose: o.pose || 'neutral', headSvg: motherHead(o) });
  return b.replace(/url\(#tBlouse\)/g, 'url(#mBlouse)').replace(/url\(#tSaree\)/g, 'url(#mSaree)').replace(/url\(#tButta\)/g, 'url(#mButta)').replace(/url\(#tSkin\)/g, 'url(#mSkin2)')
    .replace(/#0f6a3c/g, '#bd201b');
}

module.exports = { defs: defs.replace('</defs>', woodDef + '</defs>'), man, P, indradyumna, gajapati, vidyapati, vishwavasu, carpenter, salbeg, queen, mother, queenHead, motherHead };
