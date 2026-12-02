// Jagannath story — characters, drawn in the Divine Stories Studio style (ink #2a1a10 outlines, 3-stop gradients,
// gold on every ornament, warm rim light). Origin of every character = top of the head/crown, x = 0 centre line.
const A0 = require('../../engine/art.js');
// brown-skinned limbs: drop the blue bicep highlight that art.js draws for Vishnu's blue skin
const A = { ...A0, arm: (...a) => A0.arm(...a).replace(/<path[^>]*#9cc0ff[^>]*\/>/g, '') };
const F = require('../../engine/faces.js');
const INK = '#2a1a10';
const lerp = (a, b, t) => a + (b - a) * t;

const defs = `<defs>
  <radialGradient id="jgFace" cx=".45" cy=".38" r=".75"><stop offset="0" stop-color="#3a3c58"/><stop offset=".55" stop-color="#1c1d2c"/><stop offset="1" stop-color="#0a0a12"/></radialGradient>
  <radialGradient id="bbFace" cx=".45" cy=".38" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#f1ece2"/><stop offset="1" stop-color="#c9bfae"/></radialGradient>
  <radialGradient id="sbFace" cx=".45" cy=".38" r=".75"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".6" stop-color="#f4c43c"/><stop offset="1" stop-color="#c8901a"/></radialGradient>
  <linearGradient id="silkY" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".55" stop-color="#f2b62a"/><stop offset="1" stop-color="#b8780e"/></linearGradient>
  <linearGradient id="silkR" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8443a"/><stop offset=".55" stop-color="#bd201b"/><stop offset="1" stop-color="#7a0e0c"/></linearGradient>
  <linearGradient id="silkG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3aa070"/><stop offset=".55" stop-color="#13784a"/><stop offset="1" stop-color="#0a4a2c"/></linearGradient>
  <linearGradient id="silkB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a7ad8"/><stop offset=".55" stop-color="#2c4aa8"/><stop offset="1" stop-color="#16286a"/></linearGradient>
  <linearGradient id="cotton" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffdf6"/><stop offset=".6" stop-color="#efe8d6"/><stop offset="1" stop-color="#c9bc9c"/></linearGradient>
  <radialGradient id="mdSkin" cx=".42" cy=".42" r=".72"><stop offset="0" stop-color="#deac80"/><stop offset=".62" stop-color="#b87e52"/><stop offset="1" stop-color="#84522e"/></radialGradient>
  <linearGradient id="mdSkinL" gradientUnits="userSpaceOnUse" x1="-140" y1="0" x2="140" y2="0"><stop offset="0" stop-color="#deac80"/><stop offset=".45" stop-color="#b87e52"/><stop offset="1" stop-color="#84522e"/></linearGradient>
  <radialGradient id="bySkin" cx=".42" cy=".4" r=".72"><stop offset="0" stop-color="#b98a74"/><stop offset=".62" stop-color="#8a5e4c"/><stop offset="1" stop-color="#583a30"/></radialGradient>
  <linearGradient id="bySkinL" gradientUnits="userSpaceOnUse" x1="-90" y1="0" x2="90" y2="0"><stop offset="0" stop-color="#b98a74"/><stop offset=".45" stop-color="#8a5e4c"/><stop offset="1" stop-color="#583a30"/></linearGradient>
  <linearGradient id="svSkinL" gradientUnits="userSpaceOnUse" x1="-140" y1="0" x2="140" y2="0"><stop offset="0" stop-color="#b47a50"/><stop offset=".45" stop-color="#8a5634"/><stop offset="1" stop-color="#5a3420"/></linearGradient>
  <linearGradient id="potGold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a4a10"/><stop offset=".3" stop-color="#f2c14e"/><stop offset=".5" stop-color="#fff1b8"/><stop offset=".75" stop-color="#c8891f"/><stop offset="1" stop-color="#6a3a0a"/></linearGradient>
</defs>`;

// ------------------------------------------------------------------ garlands
const marigoldBall = (x, y, r, c = '#f39a1e') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#9a4a08" stroke-width="1.2"/><circle cx="${x - r * .25}" cy="${y - r * .3}" r="${r * .45}" fill="#ffc35a" opacity=".8"/>`;
function garland(x0, y0, x1, y1, sag, r = 13, seed = 3, cols = ['#f39a1e', '#d9600f', '#f39a1e', '#fff3d6']) {
  const n = Math.max(6, Math.round(Math.hypot(x1 - x0, y1 - y0 + sag) / (r * 1.5)));
  let o = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag;
    o += marigoldBall(x, y, r * (i % 4 === 3 ? .8 : 1), cols[i % cols.length]);
  }
  return o;
}
function tulasiString(x0, y0, x1, y1, sag, s = 1) {
  const n = Math.round(Math.hypot(x1 - x0, sag * 1.4) / (14 * s)); let o = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * sag, a = (i % 2 ? 40 : -40);
    o += `<ellipse transform="translate(${x},${y}) rotate(${a})" rx="${5 * s}" ry="${10 * s}" fill="#2f7a3a" stroke="#123a18" stroke-width="1"/>`;
  }
  return o;
}

// ------------------------------------------------------------------ JAGANNATH / BALABHADRA / SUBHADRA (temple form)
// o.kind: 'jagannath' | 'balabhadra' | 'subhadra'; o.eyes: 'open' | 'soft' (half lids) | 'fever'; o.smile 0..1 (wider)
// o.id unique. Height ≈ 1000 units (Subhadra ≈ 780), crown top at y 0.
function deity(x, y, s = 1, o = {}) {
  const kind = o.kind || 'jagannath', id = 'dt' + kind[0] + (o.id || '');
  const J = kind === 'jagannath', B = kind === 'balabhadra', S = kind === 'subhadra';
  const k = S ? .78 : 1;
  const face = J ? 'url(#jgFace)' : B ? 'url(#bbFace)' : 'url(#sbFace)';
  const faceInk = J ? '#05050a' : B ? '#8a7a64' : '#8a5a10';
  const robe = J ? 'url(#silkY)' : B ? 'url(#silkG)' : 'url(#silkR)';
  const robe2 = J ? 'url(#silkR)' : B ? 'url(#silkR)' : 'url(#silkY)';
  const hw = 236, top = 210, bot = 640;
  const head = `M${-hw + 40} ${top} C ${-hw * .5} ${top - 30} ${hw * .5} ${top - 30} ${hw - 40} ${top} C ${hw + 6} ${top + 30} ${hw + 6} ${top + 120} ${hw} ${top + 220}
    C ${hw - 6} ${bot - 60} ${hw - 40} ${bot - 10} ${hw - 120} ${bot} L ${-hw + 120} ${bot} C ${-hw + 40} ${bot - 10} ${-hw + 6} ${bot - 60} ${-hw} ${top + 220}
    C ${-hw - 6} ${top + 120} ${-hw - 6} ${top + 30} ${-hw + 40} ${top}Z`;
  // eyes
  const ey = 382, ex = 106;
  const lid = o.eyes === 'soft' ? .42 : o.eyes === 'fever' ? .58 : 0;
  const eye = (sx) => {
    const cx = ex * sx;
    const shape = J ? `<circle cx="${cx}" cy="${ey}" r="80"/>` : B ? `<ellipse cx="${cx}" cy="${ey}" rx="84" ry="60"/>` : `<path d="M${cx - 76} ${ey} C ${cx - 50} ${ey - 64} ${cx + 50} ${ey - 64} ${cx + 76} ${ey} C ${cx + 50} ${ey + 56} ${cx - 50} ${ey + 56} ${cx - 76} ${ey}Z"/>`;
    const R = J ? 80 : B ? 62 : 54;
    const pr = J ? 34 : B ? 30 : 26;
    const look = (o.look || 0) * 10;
    return `<clipPath id="${id}e${sx}">${shape}</clipPath>
      <g>${shape.replace('/>', ` fill="#fffaf0" stroke="#c8201a" stroke-width="${J ? 11 : 9}"/>`)}
      <g clip-path="url(#${id}e${sx})">
        <circle cx="${cx + look}" cy="${ey + 4}" r="${pr + 6}" fill="#c8201a" opacity=".25"/>
        <circle cx="${cx + look}" cy="${ey + 4}" r="${pr}" fill="#0c0a0e"/>
        <circle cx="${cx + look + pr * .35}" cy="${ey - pr * .3}" r="${pr * .28}" fill="#fff"/>
        <circle cx="${cx + look - pr * .3}" cy="${ey + pr * .35}" r="${pr * .12}" fill="#fff" opacity=".8"/>
        ${lid ? `<rect x="${cx - 100}" y="${ey - R - 30}" width="200" height="${(R * 2 + 30) * lid + 30}" fill="${J ? '#22233a' : B ? '#ece6da' : '#f0be3a'}"/><path d="M${cx - 90} ${ey - R + (R * 2) * lid} Q ${cx} ${ey - R + (R * 2) * lid + 12} ${cx + 90} ${ey - R + (R * 2) * lid}" stroke="${faceInk}" stroke-width="6" fill="none"/>` : ''}
      </g>
      ${shape.replace('/>', ` fill="none" stroke="${INK}" stroke-width="4"/>`)}</g>`;
  };
  const sm = o.smile ?? 0, mw = (J ? 150 : B ? 130 : 96) * (1 + sm * .1), my = J ? 520 : B ? 525 : 515, md = (J ? 70 : 56) * (1 + sm * .25);
  const mouth = `<path d="M${-mw} ${my - 6} C ${-mw * .6} ${my + md} ${mw * .6} ${my + md} ${mw} ${my - 6} C ${mw * .55} ${my + md * .45} ${-mw * .55} ${my + md * .45} ${-mw} ${my - 6}Z" fill="#c8201a" stroke="${INK}" stroke-width="3"/>
    <path d="M${-mw * .7} ${my + md * .32} C ${-mw * .3} ${my + md * .62} ${mw * .3} ${my + md * .62} ${mw * .7} ${my + md * .32}" stroke="#7a0a08" stroke-width="5" fill="none" opacity=".7"/>
    <path d="M${-mw * .5} ${my + md * .6} Q 0 ${my + md * .82} ${mw * .5} ${my + md * .6}" stroke="#ff8a7a" stroke-width="3" fill="none" opacity=".6"/>`;
  const nose = `<path d="M0 300 C -6 340 -16 410 -34 462 Q 0 478 34 462 C 16 410 6 340 0 300Z" fill="${J ? '#2a2c40' : B ? '#fffaf0' : '#ffe48a'}" stroke="#c8201a" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-30 460 Q 0 474 30 460" stroke="${INK}" stroke-width="3" fill="none"/>`;
  // forehead: gold chita (diamond) + red-white tilak, brows
  const brow = (sx) => `<path transform="scale(${sx},1)" d="M28 ${ey - 108} C 70 ${ey - 132} 150 ${ey - 128} 196 ${ey - 92}" stroke="${J ? '#c8201a' : '#c8201a'}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  const chita = `<path d="M0 232 L 22 262 L 0 292 L -22 262Z" fill="url(#goldV)" stroke="#7a4a10" stroke-width="2.5"/><circle cx="0" cy="262" r="8" fill="#d1261c" stroke="#7a4a10" stroke-width="1.5"/>
    ${[-1, 1].map(sx => `<circle cx="${sx * 34}" cy="262" r="5" fill="url(#gold)" stroke="#7a4a10"/>`).join('')}`;
  // crown
  const fan = `<g transform="translate(0,${top - 90})">${[...Array(13)].map((_, i) => { const a = -84 + i * 14; return `<g transform="rotate(${a})"><path d="M-22 0 C -30 -120 -20 -200 0 -236 C 20 -200 30 -120 22 0Z" fill="url(#goldV)" stroke="#7a4a10" stroke-width="2.4"/><path d="M-8 -40 C -10 -110 -6 -170 0 -196 C 6 -170 10 -110 8 -40Z" fill="${i % 2 ? '#bd201b' : '#13784a'}" opacity=".85"/><circle cy="-212" r="9" fill="#fff1b8" stroke="#7a4a10" stroke-width="1.5"/></g>`; }).join('')}
    <path d="M-250 0 A 250 250 0 0 1 250 0" fill="none" stroke="url(#gold)" stroke-width="12"/></g>`;
  const crown = `<g>${o.fan === false ? '' : fan}
    <path d="M${-hw + 10} ${top + 20} Q 0 ${top - 18} ${hw - 10} ${top + 20} L ${hw - 30} ${top - 46} Q 0 ${top - 80} ${-hw + 30} ${top - 46}Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="3"/>
    ${[...Array(9)].map((_, i) => { const xx = -hw + 50 + i * ((hw * 2 - 100) / 8); return `<circle cx="${xx}" cy="${top - 14 + Math.abs(xx) * .08}" r="9" fill="${i % 2 ? '#13784a' : '#d1261c'}" stroke="#7a4a10" stroke-width="1.6"/>`; }).join('')}
    <path d="M${-hw + 34} ${top - 46} L ${-hw + 60} ${top - 150} C ${-80} ${top - 196} ${80} ${top - 196} ${hw - 60} ${top - 150} L ${hw - 34} ${top - 46} Q 0 ${top - 80} ${-hw + 34} ${top - 46}Z" fill="url(#goldV)" stroke="#7a4a10" stroke-width="3"/>
    ${[-1, 0, 1].map(i => `<path d="M${i * 120 - 34} ${top - 70} Q ${i * 120} ${top - 150 + Math.abs(i) * 20} ${i * 120 + 34} ${top - 70}Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="2"/><circle cx="${i * 120}" cy="${top - 96 + Math.abs(i) * 10}" r="11" fill="#d1261c" stroke="#7a4a10" stroke-width="1.6"/>`).join('')}
    <path d="M-50 ${top - 186} C -40 ${top - 230} 40 ${top - 230} 50 ${top - 186}Z" fill="url(#gold)" stroke="#7a4a10" stroke-width="2.5"/>
    <path d="M0 ${top - 222} C 14 ${top - 250} 10 ${top - 280} 0 ${top - 300} C -10 ${top - 280} -14 ${top - 250} 0 ${top - 222}Z" fill="url(#goldV)" stroke="#7a4a10" stroke-width="2"/>
    ${garland(-hw + 20, top + 6, hw - 20, top + 6, -24, 10, 5, ['#fff3d6', '#f39a1e', '#fff3d6', '#d9600f'])}
    ${B ? [...Array(7)].map((_, i) => { const a = -60 + i * 20; return `<g transform="translate(0,${top - 120}) rotate(${a}) translate(0,-130)"><path d="M-24 40 C -30 0 -16 -30 0 -34 C 16 -30 30 0 24 40Z" fill="#2a6a5a" stroke="#0a2a20" stroke-width="2.4"/><path d="M-10 20 C -12 0 -6 -12 0 -14 C 6 -12 12 0 10 20Z" fill="#9adcb0" opacity=".7"/><circle cx="-7" cy="-12" r="3" fill="#ffd66b"/><circle cx="7" cy="-12" r="3" fill="#ffd66b"/></g>`; }).join('') : ''}
  </g>`;
  // flower ear ornaments (kundala) hanging beside the head
  const kundala = (sx) => `<g transform="translate(${sx * (hw + 8)},${top + 250})">
    ${[...Array(8)].map((_, i) => `<ellipse transform="rotate(${i * 45}) translate(0,-24)" rx="10" ry="18" fill="url(#gold)" stroke="#7a4a10" stroke-width="1.6"/>`).join('')}
    <circle r="16" fill="#d1261c" stroke="#7a4a10" stroke-width="2"/><circle r="6" fill="#fff1b8"/>
    <path d="M0 40 L 0 90" stroke="url(#gold)" stroke-width="5"/>${marigoldBall(0, 100, 14)}${marigoldBall(0, 128, 11, '#fff3d6')}</g>`;
  // arms: short stumps reaching forward from under the head, with gold bands
  const stump = (sx) => S ? '' : `<g transform="scale(${sx},1)">
    <path d="M${hw - 70} 610 C ${hw + 20} 600 ${hw + 100} 610 ${hw + 112} 650 C ${hw + 120} 690 ${hw + 100} 724 ${hw + 60} 728 C ${hw + 10} 730 ${hw - 40} 724 ${hw - 70} 716Z" fill="${face}" stroke="${INK}" stroke-width="4"/>
    <path d="M${hw + 40} 606 Q ${hw + 52} 668 ${hw + 40} 728" stroke="url(#gold)" stroke-width="16" fill="none"/>
    <path d="M${hw + 40} 606 Q ${hw + 52} 668 ${hw + 40} 728" stroke="#d1261c" stroke-width="4" fill="none" stroke-dasharray="6 10"/>
    <ellipse cx="${hw + 104}" cy="666" rx="14" ry="40" fill="${J ? '#2a2c40' : B ? '#e8e0d0' : '#f4c43c'}" stroke="${INK}" stroke-width="3"/></g>`;
  // body: robe + border + garlands
  const body = `<path d="M${-hw + 60} 600 C ${-hw - 10} 700 ${-hw - 30} 860 ${-hw - 20} 1000 L ${hw + 20} 1000 C ${hw + 30} 860 ${hw + 10} 700 ${hw - 60} 600Z" fill="${robe}" stroke="${INK}" stroke-width="4"/>
    ${[-120, -60, 0, 60, 120].map(xx => `<path d="M${xx * .8} 640 C ${xx} 760 ${xx * 1.1} 880 ${xx * 1.2} 1000" stroke="${INK}" stroke-width="2" fill="none" opacity=".25"/>`).join('')}
    <path d="M${-hw - 20} 960 L ${hw + 20} 960 L ${hw + 20} 1000 L ${-hw - 20} 1000Z" fill="${robe2}" stroke="${INK}" stroke-width="3"/>
    <path d="M${-hw - 20} 966 L ${hw + 20} 966" stroke="url(#gold)" stroke-width="6"/>
    <path d="M${-hw + 30} 640 Q 0 690 ${hw - 30} 640 L ${hw - 20} 676 Q 0 728 ${-hw + 20} 676Z" fill="${robe2}" stroke="${INK}" stroke-width="3"/>
    <path d="M${-hw + 24} 660 Q 0 712 ${hw - 24} 660" stroke="url(#gold)" stroke-width="6" fill="none"/>
    ${garland(-hw + 40, 640, hw - 40, 640, 280, 15, 7)}
    ${tulasiString(-hw + 70, 650, hw - 70, 650, 220, 1.1)}
    ${garland(-hw + 90, 650, hw - 90, 650, 160, 12, 9, ['#fff3d6', '#fff3d6', '#f39a1e'])}
    <path d="M0 790 l 22 30 -22 30 -22 -30z" fill="url(#goldV)" stroke="#7a4a10" stroke-width="2"/><circle cx="0" cy="820" r="8" fill="#13784a"/>`;
  const rim = `<path d="M${-hw + 40} ${top + 10} C ${-hw * .5} ${top - 18} ${hw * .5} ${top - 18} ${hw - 40} ${top + 10} C ${hw + 2} ${top + 40} ${hw + 2} ${top + 120} ${hw - 4} ${top + 210}" stroke="${o.rim || '#ffe2bd'}" stroke-width="6" fill="none" opacity="${J ? .55 : .35}" filter="url(#sBlur)"/>`;
  return `<g transform="translate(${x},${y}) scale(${s * k})">
    ${o.halo === false ? '' : `<ellipse cx="0" cy="${top + 200}" rx="${hw + 160}" ry="${hw + 200}" fill="url(#lampGlow)" opacity="${o.glow ?? .55}"/>`}
    ${body}
    ${stump(1)}${stump(-1)}
    <path d="${head}" fill="${face}" stroke="${INK}" stroke-width="5"/>
    ${rim}
    ${kundala(1)}${kundala(-1)}
    ${brow(1)}${brow(-1)}
    ${eye(1)}${eye(-1)}
    ${nose}${mouth}${chita}
    ${o.sweat ? [[-170, 300], [170, 320], [-120, 250], [140, 260]].map(([xx, yy], i) => `<path transform="translate(${xx},${yy + ((o.sweat * 40 + i * 13) % 40)})" d="M0 -14 C 8 -2 10 6 0 12 C -10 6 -8 -2 0 -14Z" fill="#dff2ff" stroke="#9ac0e0" stroke-width="1.5" opacity=".85"/>`).join('') : ''}
    ${crown}
  </g>`;
}

// ------------------------------------------------------------------ shared male body bits (as rishi-indra.js)
const TORSO = 'M -19.5 120 L -21.8 151 C -44 155 -66 160 -80 168 C -94 176 -100 196 -98 216 C -96 232 -90 242 -82 246 C -76 250 -74 258 -73 268 C -70 300 -65 334 -64.4 376 L -66.7 430 L 66.7 430 L 64.4 376 C 65 334 70 300 73 268 C 74 258 76 250 82 246 C 90 242 96 232 98 216 C 100 196 94 176 80 168 C 66 160 44 155 21.8 151 L 19.5 120 Z';
const legs = (SK, SH, k = 1) => {
  const a = A.arm([-34 * k, 470], [-38 * k, 700], [-32 * k, 898], SK, SH, [72 * k, 68 * k, 48 * k, 50 * k, 30]);
  const b = A.arm([34 * k, 470], [38 * k, 700], [32 * k, 898], SK, SH, [72 * k, 68 * k, 48 * k, 50 * k, 30]);
  const foot = (sx) => `<g transform="scale(${sx},1)"><path d="M-50 898 C -60 914 -58 930 -40 934 L -12 934 C -4 928 -8 912 -16 898Z" fill="${SK}" stroke="${INK}" stroke-width="2"/></g>`;
  return a + b + foot(1) + foot(-1);
};
const kanthi = (w, y0, d) => `<path d="M${-w} ${y0} C ${-w * .8} ${y0 + d} ${w * .8} ${y0 + d} ${w} ${y0}" fill="none" stroke="#e8dcc0" stroke-width="5" stroke-dasharray="1 5.5" stroke-linecap="round"/>`;
const anjali = (SK, SH, cy = 268, sc = 1) => `<g transform="translate(0,${cy}) scale(${sc}) translate(0,-268)">
  <path d="M0 166 C 12 170 19 192 20 216 C 21 238 18 254 0 268 C -18 254 -21 238 -20 216 C -19 192 -12 170 0 166Z" fill="${SK}" stroke="${INK}" stroke-width="2.2"/>
  <path d="M0 170 L 0 264" stroke="${INK}" stroke-width="1.4"/>
  ${[188, 202, 216].map(yy => `<path d="M-14 ${yy} Q -7 ${yy + 3} 0 ${yy + 1} M14 ${yy} Q 7 ${yy + 3} 0 ${yy + 1}" stroke="${SH}" stroke-width="1.1" fill="none"/>`).join('')}
  <path d="M-16 236 Q -8 230 -2 242 M16 236 Q 8 230 2 242" stroke="${SH}" stroke-width="1.4" fill="none"/></g>`;

// ------------------------------------------------------------------ MADHAVDAS — an elderly Odia Vaishnava devotee
// shaven head with shikha, short grey beard, white urdhva-pundra tilak, tulasi kanthi beads, white dhoti + shawl
const MADHAV_FACE = { W: 45, chin: 132, cheek: .95, jaw: .52, noseY: 96, mouthY: 112, eye: { ex: 20.5, ey: 67, ew: 25, eh: 9.5, tilt: 1, irisK: .9, flick: 2 },
  liner: 2.1, crease: true, brow: { x0: 6, x1: 35, y: 52, arch: 3, t: 3.4 }, nose: 'defined', lips: { w: 9.5, up: 3.2, lo: 4.8, c1: '#8a4a3a', c2: '#a46050' }, smile: true };
function madhavHead(o = {}) {
  const face = { ...MADHAV_FACE, id: 'md' + (o.id || '') + (o.eyes || ''), skin: 'url(#mdSkin)', shade: '#84522e', rim: '#fff0d8', blush: o.fever ? .45 : .1,
    eyes: o.eyes || 'open', mouth: o.mouth, smile: o.mouth ? o.mouth === 'smile' : true, tears: o.tears, sad: o.sad, look: o.look };
  const by = face.brow.y, my = face.mouthY;
  face.overlay = `${[-1, 1].map(sx => `<path transform="scale(${sx},1)" d="M6 ${by + 1} C 14 ${by - 5} 27 ${by - 5} 36 ${by + 2}" stroke="#e4dccc" stroke-width="3.6" fill="none" stroke-linecap="round"/>`).join('')}
    ${[0, 1].map(k => `<path d="M-18 ${by - 14 - k * 6} Q 0 ${by - 16 - k * 6} 18 ${by - 14 - k * 6}" stroke="#84522e" stroke-width="1.2" fill="none" opacity=".55"/>`).join('')}
    ${[-1, 1].map(sx => `<path transform="scale(${sx},1)" d="M24 ${by + 34} q 6 6 12 4" stroke="#84522e" stroke-width="1.2" fill="none" opacity=".6"/>`).join('')}
    <path d="M-38 ${my - 22} C -42 ${my + 6} -26 ${my + 40} 0 ${my + 48} C 26 ${my + 40} 42 ${my + 6} 38 ${my - 22} C 30 ${my - 4} 16 ${my + 2} 0 ${my + 2} C -16 ${my + 2} -30 ${my - 4} -38 ${my - 22}Z" fill="#e4dccc" stroke="#b8ae9c" stroke-width="1.3"/>
    ${[-20, -8, 4, 16].map(xx => `<path d="M${xx} ${my + 8} C ${xx * 1.05} ${my + 22} ${xx * .8} ${my + 34} ${xx * .6} ${my + 42}" stroke="#c8bea8" stroke-width="1.2" fill="none"/>`).join('')}
    <path d="M0 ${my - 7} C -9 ${my - 11} -22 ${my - 8} -27 ${my + 2} C -18 ${my - 2} -9 ${my - 2} 0 ${my - 3} C 9 ${my - 2} 18 ${my - 2} 27 ${my + 2} C 22 ${my - 8} 9 ${my - 11} 0 ${my - 7}Z" fill="#f0eadc" stroke="#b8ae9c" stroke-width="1"/>
    ${o.mouth === 'open' ? `<ellipse cx="0" cy="${my + 4}" rx="7" ry="5" fill="#4a1410"/>` : ''}
    ${o.fever ? [[-30, 36], [32, 30], [-12, 22]].map(([xx, yy]) => `<path transform="translate(${xx},${yy})" d="M0 -6 C 4 -1 5 3 0 6 C -5 3 -4 -1 0 -6Z" fill="#e8f6ff" stroke="#a8c8e0" stroke-width="1"/>`).join('') : ''}`;
  const tilak = `<path d="M-9 ${by - 44} L -7 ${by - 4} Q 0 ${by + 6} 7 ${by - 4} L 9 ${by - 44}" stroke="#fff7e8" stroke-width="4.4" fill="none" stroke-linecap="round"/>
    <path d="M0 ${by - 40} L 0 ${by - 6}" stroke="#d1261c" stroke-width="2.6" stroke-linecap="round"/><path d="M0 ${by + 6} L 0 ${by + 26}" stroke="#fff7e8" stroke-width="3.4" stroke-linecap="round"/>`;
  return `${F.faceP(face)}
    <path d="M-45 46 C -46 14 -26 -2 0 -2 C 26 -2 46 14 45 46 C 40 26 24 12 0 12 C -24 12 -40 26 -45 46Z" fill="url(#mdSkin)" stroke="${INK}" stroke-width="2"/>
    <path d="M-45 58 C -46 66 -45 72 -43 76 L -41 75 C -42 70 -42 64 -41 58Z M45 58 C 46 66 45 72 43 76 L 41 75 C 42 70 42 64 41 58Z" fill="#d8d0c0" opacity=".8"/>
    <path d="M-20 4 C -10 -2 10 -2 20 4" stroke="#fff" stroke-width="3" opacity=".25" fill="none"/>
    <path d="M6 -2 C 14 -12 14 -28 6 -38 C 2 -28 0 -16 2 -2Z" fill="#d8d0c0" stroke="#a89e8c" stroke-width="1.2"/>
    ${tilak}`;
}
// o.pose: 'stand' | 'anjali' | 'mala' | 'reach' (right hand reaching toward +x)
function madhav(x, y, s = 1, o = {}) {
  const SK = 'url(#mdSkinL)', SH = '#84522e', pose = o.pose || 'stand';
  const Jr = pose === 'anjali' ? { sh: [-74, 200], el: [-96, 318], wr: [-20, 262] } : pose === 'mala' ? { sh: [-74, 200], el: [-96, 330], wr: [-30, 300] } : { sh: [-74, 200], el: [-90, 320], wr: [-92, 430] };
  const Jl = pose === 'anjali' ? { sh: [74, 200], el: [96, 318], wr: [20, 262] } : pose === 'reach' ? { sh: [74, 200], el: [150, 280], wr: [230, 250] } : { sh: [74, 200], el: [90, 320], wr: [92, 430] };
  const aw = [40, 38, 29, 29, 23];
  const hangHand = (wr, sx) => `<g transform="translate(${wr[0]},${wr[1] + 2}) rotate(${sx * 6}) scale(${sx * .62},-.62)">${A.openPalm(SK, SH, sx)}</g>`;
  const handR = pose === 'anjali' ? '' : pose === 'mala' ? `<g transform="translate(-30,300)"><path d="M-30 -40 C -42 -10 -36 30 0 34 C 36 30 42 -10 30 -40Z" fill="#e8dcc0" stroke="#8a7a5a" stroke-width="2"/><path d="M-30 -40 Q 0 -30 30 -40" stroke="#c8202a" stroke-width="4" fill="none"/><g transform="translate(0,-14) scale(.55)">${A.holdingHand(SK, SH, -1, false)}</g></g>` : hangHand(Jr.wr, -1);
  const handL = pose === 'anjali' ? '' : pose === 'reach' ? `<g transform="translate(244,246) rotate(-80) scale(.6)">${A.openPalm(SK, SH, 1)}</g>` : hangHand(Jl.wr, 1);
  return `<g transform="translate(${x},${y}) scale(${s})">
    ${legs(SK, SH, .9)}
    <path d="M-68 420 C -86 520 -92 640 -86 780 L -40 800 L -10 760 L 10 760 L 40 800 L 86 780 C 92 640 86 520 68 420Z" fill="url(#cotton)" stroke="#8a7a5a" stroke-width="2"/>
    <path d="M-86 772 L -40 794 L -10 754 L 10 754 L 40 794 L 86 772" stroke="#e07818" stroke-width="5" fill="none"/>
    ${[-50, -24, 24, 50].map(xx => `<path d="M${xx * .8} 440 C ${xx} 580 ${xx * 1.1} 680 ${xx * 1.2} 780" stroke="#c8bc9c" stroke-width="2" fill="none"/>`).join('')}
    <path d="M-10 430 C -14 560 -12 680 -16 760 L 16 760 C 12 680 14 560 10 430Z" fill="#f4eee0" stroke="#a89a78" stroke-width="1.4"/>
    <g transform="scale(.88,1)">
      ${A.arm(Jr.sh, Jr.el, Jr.wr, SK, SH, aw)}${pose === 'reach' ? '' : A.arm(Jl.sh, Jl.el, Jl.wr, SK, SH, aw)}
      <path d="${TORSO}" fill="${SK}" stroke="${INK}" stroke-width="2.2"/>
      <path d="M-40 230 Q -20 240 -6 236 M40 230 Q 20 240 6 236" stroke="${SH}" stroke-width="1.6" fill="none" opacity=".5"/>
      ${[0, 1, 2].map(k => `<path d="M-30 ${262 + k * 14} Q -14 ${266 + k * 14} -4 ${262 + k * 14} M30 ${262 + k * 14} Q 14 ${266 + k * 14} 4 ${262 + k * 14}" stroke="${SH}" stroke-width="1.2" fill="none" opacity=".35"/>`).join('')}
      <!-- white shawl over the left shoulder, saffron edge -->
      <path d="M26 152 C 62 156 92 170 98 210 C 98 260 82 320 72 380 L 72 430 L -66 430 C -40 380 -6 320 18 268 C 28 230 28 190 26 152Z" fill="url(#cotton)" stroke="#8a7a5a" stroke-width="2"/>
      <path d="M-66 430 C -40 380 -6 320 18 268 C 28 230 28 190 26 152" stroke="#e07818" stroke-width="6" fill="none"/>
      ${[0, 1, 2].map(k => `<path d="M${40 + k * 16} 172 C ${30 + k * 16} 260 ${0 + k * 20} 340 ${-30 + k * 26} 430" stroke="#c8bc9c" stroke-width="2" fill="none" opacity=".7"/>`).join('')}
      <path d="M-66 400 Q 0 414 66 400" stroke="#e07818" stroke-width="8" fill="none"/>
      ${pose === 'reach' ? A.arm(Jl.sh, Jl.el, Jl.wr, SK, SH, aw) : ''}
    </g>
    ${pose === 'anjali' || pose === 'mala' ? `<g transform="scale(.88,1)">${A.arm(Jr.el, [(Jr.el[0] + Jr.wr[0]) / 2, (Jr.el[1] + Jr.wr[1]) / 2 + 6], Jr.wr, SK, SH, [29, 29, 28, 26, 23])}${pose === 'anjali' ? A.arm(Jl.el, [(Jl.el[0] + Jl.wr[0]) / 2, (Jl.el[1] + Jl.wr[1]) / 2 + 6], Jl.wr, SK, SH, [29, 29, 28, 26, 23]) : ''}</g>` : ''}
    ${kanthi(18, 132, 22)}${kanthi(22, 134, 34)}
    ${madhavHead(o)}
    ${pose === 'anjali' ? anjali(SK, SH, 268, .9) : ''}${handR}${handL}
  </g>`;
}
// Madhavdas ill, lying on his back on a mat, seen from above (frontal art rotated); o.lift 0..1 tries to rise
function madhavLying(x, y, s = 1, o = {}) {
  const SK = 'url(#mdSkinL)', SH = '#84522e', lift = o.lift || 0;
  return `<g transform="translate(${x},${y}) scale(${s})">
    <rect x="-560" y="-150" width="1180" height="300" rx="16" fill="#c8a060" stroke="#6a4a20" stroke-width="3"/>
    ${[...Array(22)].map((_, i) => `<path d="M${-550 + i * 53} -146 L ${-550 + i * 53} 146" stroke="#a07a40" stroke-width="2" opacity=".6"/>`).join('')}
    <path d="M-560 -120 L 620 -120 M-560 120 L 620 120" stroke="#8a2a1a" stroke-width="6" opacity=".6"/>
    <ellipse cx="-420" cy="0" rx="110" ry="80" fill="url(#cotton)" stroke="#8a7a5a" stroke-width="2"/>
    <g transform="translate(${-500 + lift * 40},0) rotate(${-90 + lift * 14})">
      <g transform="scale(.88,1)"><path d="${TORSO}" fill="${SK}" stroke="${INK}" stroke-width="2.2"/></g>
      ${kanthi(18, 132, 22)}
      ${madhavHead({ ...o, eyes: o.eyes || 'closed' })}
    </g>
    <!-- quilt (kantha) over the body -->
    <path d="M-300 -140 C -200 -150 400 -150 560 -120 C 600 -60 600 60 560 120 C 400 150 -200 150 -300 140 C -320 60 -320 -60 -300 -140Z" fill="#7a2a3a" stroke="${INK}" stroke-width="3"/>
    ${[...Array(9)].map((_, i) => `<path d="M${-280 + i * 100} -130 L ${-280 + i * 100} 130" stroke="#f2c14e" stroke-width="2" stroke-dasharray="6 8" opacity=".7"/>`).join('')}
    ${[-80, 0, 80].map(yy => `<path d="M-300 ${yy} L 570 ${yy}" stroke="#e8a0a0" stroke-width="2" stroke-dasharray="4 10" opacity=".6"/>`).join('')}
    <path d="M-300 -140 C -320 -60 -320 60 -300 140" stroke="#f2c14e" stroke-width="8" fill="none"/>
    <!-- hands resting on the quilt -->
    <g transform="translate(-250,-70) rotate(-90) scale(.55)">${A.holdingHand(SK, SH, 1, false)}</g>
  </g>`;
}

// ------------------------------------------------------------------ THE BOY — a little village boy (the Lord in disguise)
// dusky skin, curly hair with a peacock feather, yellow dhoti, red sash, tulasi beads. Height ≈ 620 units at s = 1.
const BOY_FACE = { W: 44, chin: 120, cheek: 1.04, jaw: .62, noseY: 88, mouthY: 101, irisCol: '#3a2410',
  eye: { ex: 20, ey: 66, ew: 26, eh: 14.5, tilt: .5, irisK: .92, flick: 1 }, crease: true, liner: 2.3,
  brow: { x0: 7, x1: 32, y: 47, arch: 4, t: 2.4 }, nose: 'button', blush: .3, blushY: 88,
  lips: { w: 7.5, up: 3, lo: 4.8, c1: '#a8444a', c2: '#c25a5a' }, smile: true };
function boyHead(o = {}) {
  const face = { ...BOY_FACE, id: 'by' + (o.id || '') + (o.eyes || ''), skin: 'url(#bySkin)', shade: '#583a30', rim: '#bcd6ff',
    eyes: o.eyes || 'open', mouth: o.mouth || 'smile', smile: (o.mouth || 'smile') === 'smile', look: o.look };
  const curls = [...Array(13)].map((_, i) => { const a = Math.PI * (1.05 + i * .075); return `<circle cx="${Math.cos(a) * 46}" cy="${46 + Math.sin(a) * 52}" r="${13 + (i % 3) * 2}" fill="#120c0a" stroke="#000" stroke-width="1"/>`; }).join('');
  // divine eyes (the reveal): the boy's eyes become the Lord's round eyes
  const div = o.divine || 0;
  const divEyes = div > 0 ? [-1, 1].map(sx => `<g opacity="${div}"><circle cx="${sx * 20}" cy="66" r="${15 + div * 2}" fill="#fffaf0" stroke="#c8201a" stroke-width="3.2"/><circle cx="${sx * 20}" cy="67" r="7" fill="#0c0a0e"/><circle cx="${sx * 20 + 2.5}" cy="64" r="2" fill="#fff"/></g>`).join('') : '';
  return `<path d="M0 -6 C -50 -6 -60 30 -58 60 C -56 84 -50 96 -44 100 L 44 100 C 50 96 56 84 58 60 C 60 30 50 -6 0 -6Z" fill="#120c0a"/>
    ${F.faceP(face)}${divEyes}
    ${curls}
    <path d="M-40 18 C -30 0 30 0 40 18 C 30 12 -30 12 -40 18Z" fill="#120c0a"/>
    <path d="M-44 20 Q 0 4 44 20" stroke="url(#gold)" stroke-width="5" fill="none"/>
    <!-- peacock feather tucked in the hair -->
    <g transform="translate(26,4) rotate(22)"><path d="M0 0 C -2 -30 -1 -60 0 -84" stroke="#8a6a2a" stroke-width="2"/>
      <path d="M0 -40 C -18 -50 -20 -84 0 -100 C 20 -84 18 -50 0 -40Z" fill="#1f7a52" stroke="#0e4430" stroke-width="1.4"/>
      <ellipse cx="0" cy="-74" rx="10" ry="14" fill="#2a6ab8"/><ellipse cx="0" cy="-74" rx="6" ry="9" fill="#d8a020"/><ellipse cx="0" cy="-74" rx="3" ry="5" fill="#0a1a4a"/></g>
    <path d="M-3 30 L 0 46 L 3 30Z" fill="#fff7e8"/><circle cx="0" cy="34" r="2.4" fill="#d1261c"/>`;
}
// ---- the boy's hands (child-sized, same construction as Tulasi's verified relaxed hand: palm, 4 fingers, thumb in front)
const bFinger = (fx, y0, len, w, SK, SH) => `<path d="M${fx - w / 2} ${y0} C ${fx - w / 2 - .5} ${y0 + len * .5} ${fx - w / 2} ${y0 + len * .8} ${fx - w / 2 + .5} ${y0 + len - w / 2} A ${w / 2} ${w / 2} 0 0 0 ${fx + w / 2 + .5} ${y0 + len - w / 2} C ${fx + w / 2 + .5} ${y0 + len * .8} ${fx + w / 2 + .3} ${y0 + len * .5} ${fx + w / 2} ${y0}Z" fill="${SK}" stroke="${INK}" stroke-width="1.5"/>
  <path d="M${fx - w / 2 + 1} ${y0 + len * .45} L ${fx + w / 2 - 1} ${y0 + len * .45}" stroke="${SH}" stroke-width=".9" opacity=".8"/>`;
const bangle = `<path d="M-10 -2 Q 0 3 10 -2" stroke="url(#gold)" stroke-width="4" fill="none"/><path d="M-10 -7 Q 0 -2 10 -7" stroke="#b8201a" stroke-width="2.4" fill="none"/>`;
// relaxed hanging hand, side view; origin = wrist, hand hangs down (+y)
const bRelaxed = (x, y, sx, rot, SK, SH) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sx * .78},.78)">
  ${[[9, 24, 5.4], [3.8, 29, 5.8], [-1.4, 30, 6], [-6.6, 27, 5.8]].map(([fx, len, w]) => bFinger(fx, 30, len, w, SK, SH)).join('')}
  <path d="M-11 -2 C -13 10 -13 22 -10 33 C -4 37 5 37 12 33 C 13 22 13 10 11 -2Z" fill="${SK}" stroke="${INK}" stroke-width="1.8"/>
  <path d="M-10.5 5 C -13 9 -16 18 -15.5 28 C -15.3 33 -14.6 36 -13.6 38 A 4.2 4.2 0 0 0 -5.6 38.6 C -7.4 32 -7.8 23 -6.4 16 C -7.4 10 -8.8 7 -10.5 5Z" fill="${SK}" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>${bangle}</g>`;
// fist gripping a vertical handle (fan stick): knuckles toward the viewer, thumb wrapped over; origin = wrist, fist above (−y)
const bFist = (x, y, sx, rot, SK, SH) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sx * .8},.8)">
  <path d="M-13 0 C -15 -12 -15 -26 -12 -36 C -4 -40 6 -40 13 -36 C 15 -26 15 -12 13 0Z" fill="${SK}" stroke="${INK}" stroke-width="1.8"/>
  ${[-9, -3, 3, 9].map((fx, i) => `<path d="M${fx - 3.4} ${-34 + i * 1.2} C ${fx - 4} ${-44 + i} ${fx + 4} ${-44 + i} ${fx + 3.4} ${-34 + i * 1.2}" fill="${SK}" stroke="${INK}" stroke-width="1.4"/>`).join('')}
  <path d="M12 -12 C 20 -16 22 -28 16 -34 C 12 -37 6 -34 6 -30 C 10 -27 12 -20 8 -16Z" fill="${SK}" stroke="${INK}" stroke-width="1.5"/>
  <path d="M-10 -24 Q 0 -20 10 -24" stroke="${SH}" stroke-width="1" fill="none" opacity=".7"/>${bangle}</g>`;
// palm turned up under a bowl, fingers curling up its side; origin = wrist
const bCup = (x, y, sx, SK, SH) => `<g transform="translate(${x},${y}) scale(${sx * .8},.8)">
  <path d="M0 -10 C -10 -2 -22 4 -40 6 C -46 6 -48 14 -42 18 C -26 22 -10 18 2 10Z" fill="${SK}" stroke="${INK}" stroke-width="1.7"/>
  ${[-36, -29, -22, -15].map((fx, i) => `<path d="M${fx - 3} ${6 - i * .6} C ${fx - 5} ${-4 - i} ${fx - 1} ${-10 - i} ${fx + 3} ${-6 - i}" stroke="${INK}" stroke-width="5.6" stroke-linecap="round" fill="none"/><path d="M${fx - 3} ${6 - i * .6} C ${fx - 5} ${-4 - i} ${fx - 1} ${-10 - i} ${fx + 3} ${-6 - i}" stroke="${SK}" stroke-width="3.4" stroke-linecap="round" fill="none"/>`).join('')}
  <g transform="rotate(90)">${bangle}</g></g>`;
// fingers pinched together holding a morsel, pointing up; origin = wrist
const bPinch = (x, y, sx, rot, SK, SH) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sx * .8},.8)">
  <path d="M-11 0 C -13 -10 -13 -22 -10 -32 C -4 -36 5 -36 12 -32 C 13 -22 13 -10 11 0Z" fill="${SK}" stroke="${INK}" stroke-width="1.8"/>
  ${[[-6, 20, 5.4], [-1, 24, 5.6], [4, 22, 5.4]].map(([fx, len, w]) => `<g transform="translate(0,-30) scale(1,-1)">${bFinger(fx, 0, len, w, SK, SH)}</g>`).join('')}
  <path d="M11 -12 C 18 -20 18 -36 10 -48 C 6 -50 3 -46 5 -42 C 9 -34 8 -24 4 -18Z" fill="${SK}" stroke="${INK}" stroke-width="1.5"/>
  <circle cx="2" cy="-60" r="9" fill="#fff8e0" stroke="#c8b070" stroke-width="1.2"/><circle cx="-1" cy="-63" r="2.5" fill="#fff"/>${bangle}</g>`;

// o.pose: 'stand' | 'bowl' (holds a bowl, right hand lifts a morsel) | 'wash' (o.phase 0..1: cloth raised → struck)
//         | 'fan' (o.phase drives the sway); o.divine 0..1 glow. Child proportions: ≈4.6 heads, round tummy, short legs.
function boy(x, y, s = 1, o = {}) {
  const SK = 'url(#bySkinL)', SH = '#583a30', pose = o.pose || 'stand', ph = o.phase ?? 0;
  const aw = [29, 28, 22, 21, 17];
  const shR = [-38, 162], shL = [38, 162];
  let Jr, Jl;
  if (pose === 'bowl') { Jr = { sh: shR, el: [-70, 214], wr: [-64, 166] }; Jl = { sh: shL, el: [60, 226], wr: [30, 262] }; }
  else if (pose === 'wash') { const hy = lerp(150, 300, ph), ey = lerp(214, 250, ph); Jr = { sh: shR, el: [-68, ey], wr: [-24, hy] }; Jl = { sh: shL, el: [68, ey], wr: [24, hy] }; }
  else if (pose === 'fan') { const sw = Math.sin(ph * 6.28) * 10; Jr = { sh: shR, el: [-62, 222], wr: [-62, 288] }; Jl = { sh: shL, el: [84, 196], wr: [92 + sw, 128] }; }
  else { Jr = { sh: shR, el: [-62, 222], wr: [-62, 288] }; Jl = { sh: shL, el: [62, 222], wr: [62, 288] }; }
  const fore = (J) => A.arm(J.el, [(J.el[0] + J.wr[0]) / 2, (J.el[1] + J.wr[1]) / 2 + 3], J.wr, SK, SH, [20, 20, 19, 18, 15]);
  let hands = '', prop = '', front = '';
  if (pose === 'bowl') {
    prop = `<g transform="translate(6,262)"><path d="M-44 -6 C -42 26 42 26 44 -6Z" fill="url(#potGold)" stroke="#6a3a0a" stroke-width="2"/><ellipse cx="0" cy="-6" rx="44" ry="9" fill="#f4e6b0" stroke="#6a3a0a" stroke-width="2"/>${[...Array(9)].map((_, i) => `<circle cx="${-28 + i * 7}" cy="${-8 + (i % 2) * 3}" r="2.8" fill="#fff8e0"/>`).join('')}</g>`;
    front = fore(Jl);
    hands = `${bCup(40, 266, 1, SK, SH)}${bPinch(Jr.wr[0], Jr.wr[1] + 4, -1, 10, SK, SH)}`;
  } else if (pose === 'wash') {
    const cy = Jl.wr[1] - 30, sw = ph * 30;
    prop = `<path d="M-30 ${cy} C -40 ${cy + 60} ${-44 - sw} ${cy + 120} ${-40 - sw} ${cy + 180 - sw} L ${40 + sw} ${cy + 180 - sw} C ${44 + sw} ${cy + 120} 40 ${cy + 60} 30 ${cy}Z" fill="url(#cotton)" stroke="#8a7a5a" stroke-width="2"/>
      ${[-14, 0, 14].map(x => `<path d="M${x} ${cy + 10} C ${x * 1.2} ${cy + 80} ${x * 1.6} ${cy + 130} ${x * 2} ${cy + 172 - sw}" stroke="#c8bc9c" stroke-width="1.6" fill="none"/>`).join('')}
      <path d="M${-40 - sw} ${cy + 172 - sw} L ${40 + sw} ${cy + 172 - sw}" stroke="#e07818" stroke-width="5"/>`;
    hands = `${bFist(Jr.wr[0], Jr.wr[1], -1, 0, SK, SH)}${bFist(Jl.wr[0], Jl.wr[1], 1, 0, SK, SH)}`;
  } else if (pose === 'fan') {
    prop = `<g transform="translate(${Jl.wr[0]},${Jl.wr[1] - 28}) rotate(${Math.sin(ph * 6.28) * 16})"><path d="M0 14 L 0 -40" stroke="#6a4a20" stroke-width="5" stroke-linecap="round"/><path d="M0 -40 C -58 -60 -58 -146 0 -156 C 58 -146 58 -60 0 -40Z" fill="#d8b060" stroke="#6a4a20" stroke-width="2.5"/>${[...Array(5)].map((_, i) => `<path d="M0 -42 L ${-38 + i * 19} -146" stroke="#8a6a2a" stroke-width="1.4"/>`).join('')}</g>`;
    hands = `${bRelaxed(Jr.wr[0], Jr.wr[1], -1, 4, SK, SH)}${bFist(Jl.wr[0], Jl.wr[1], 1, -8, SK, SH)}`;
  } else hands = `${bRelaxed(Jr.wr[0], Jr.wr[1], -1, 4, SK, SH)}${bRelaxed(Jl.wr[0], Jl.wr[1], 1, -4, SK, SH)}`;
  // soft child torso: narrow rounded shoulders, round tummy
  const torso = 'M -12 114 L -13 134 C -26 137 -36 140 -43 146 C -52 154 -54 168 -52 182 C -49 200 -50 222 -51 246 C -52 270 -48 288 -45 302 L 45 302 C 48 288 52 270 51 246 C 50 222 49 200 52 182 C 54 168 52 154 43 146 C 36 140 26 137 13 134 L 12 114 Z';
  const legsB = [-1, 1].map(sx => `<path d="M${sx * 6} 400 C ${sx * 4} 450 ${sx * 6} 500 ${sx * 10} 538 L ${sx * 30} 538 C ${sx * 35} 500 ${sx * 39} 450 ${sx * 38} 400Z" fill="${SK}" stroke="${INK}" stroke-width="2.2"/><path d="M${sx * 30} 470 C ${sx * 33} 495 ${sx * 32} 515 ${sx * 29} 532" stroke="${SH}" stroke-width="5" opacity=".35" fill="none"/><path d="M${sx * 14} 462 q ${sx * 8} 4 ${sx * 14} 0" stroke="${SH}" stroke-width="1.2" opacity=".6" fill="none"/>`).join('') +
    [-1, 1].map(sx => `<g transform="scale(${sx},1)"><path d="M-34 536 C -44 544 -44 556 -32 558 L -10 558 C -2 556 -4 544 -10 536Z" fill="${SK}" stroke="${INK}" stroke-width="2"/>${[-30, -24, -18].map(tx => `<path d="M${tx} 552 l 0 5" stroke="${SH}" stroke-width="1" opacity=".6"/>`).join('')}</g>`).join('');
  return `<g transform="translate(${x},${y}) scale(${s}) translate(0,62)">
    ${o.divine ? `<ellipse cx="0" cy="230" rx="${240 + o.divine * 80}" ry="${340 + o.divine * 80}" fill="url(#lampGlow)" opacity="${o.divine * .9}"/>` : ''}
    ${legsB}
    <path d="M-50 290 C -60 340 -62 390 -58 438 L -18 448 L 0 414 L 18 448 L 58 438 C 62 390 60 340 50 290Z" fill="url(#silkY)" stroke="#7a4a08" stroke-width="2"/>
    <path d="M-58 432 L -18 442 L 0 410 L 18 442 L 58 432" stroke="#bd201b" stroke-width="5" fill="none"/>
    ${[-30, -12, 12, 30].map(xx => `<path d="M${xx} 306 C ${xx * 1.05} 360 ${xx * 1.1} 400 ${xx * 1.2} 436" stroke="#b8780e" stroke-width="1.6" fill="none" opacity=".7"/>`).join('')}
    ${pose === 'wash' ? '' : A.arm(Jr.sh, Jr.el, Jr.wr, SK, SH, aw) + A.arm(Jl.sh, Jl.el, Jl.wr, SK, SH, aw)}
    <path d="${torso}" fill="${SK}" stroke="${INK}" stroke-width="2.2"/>
    <path d="M-30 200 Q -16 208 -5 204 M30 200 Q 16 208 5 204" stroke="${SH}" stroke-width="1.3" fill="none" opacity=".45"/>
    <path d="M-34 268 C -20 286 20 286 34 268" stroke="${SH}" stroke-width="1.4" fill="none" opacity=".35"/>
    <path d="M0 262 q 3 4 0 7" stroke="${SH}" stroke-width="1.8" fill="none" opacity=".8"/>
    <path d="M-49 286 Q 0 302 49 286 L 51 306 Q 0 322 -51 306Z" fill="url(#silkR)" stroke="#5a0a08" stroke-width="1.6"/>
    <path d="M30 304 C 36 330 34 356 40 384 L 52 382 C 48 356 50 330 46 304Z" fill="url(#silkR)" stroke="#5a0a08" stroke-width="1.4"/>
    ${kanthi(13, 124, 16)}
    ${boyHead(o)}
    ${pose === 'wash' ? prop + A.arm(Jr.sh, Jr.el, Jr.wr, SK, SH, aw) + A.arm(Jl.sh, Jl.el, Jl.wr, SK, SH, aw) : ''}
    ${pose === 'wash' ? '' : prop}${front}${hands}
  </g>`;
}

// ------------------------------------------------------------------ SEVAK (temple servitor) for wide shots: pours a golden pot
function sevak(x, y, s = 1, o = {}) {
  const SK = 'url(#svSkinL)', SH = '#5a3420', pour = o.pour ?? .5;
  const Jr = { sh: [-74, 200], el: [-120, 120], wr: [-60 + pour * 20, 40 - pour * 10] }, Jl = { sh: [74, 200], el: [120, 130], wr: [70, 50] };
  const face = { ...MADHAV_FACE, id: 'sv' + (o.id || ''), skin: 'url(#mdSkin)', shade: '#5a3420', eyes: 'lowered', smile: true, blush: .05 };
  return `<g transform="translate(${x},${y}) scale(${s})">
    ${legs(SK, SH, .95)}
    <path d="M-70 420 C -84 500 -88 600 -84 700 L 84 700 C 88 600 84 500 70 420Z" fill="url(#cotton)" stroke="#8a7a5a" stroke-width="2"/>
    <path d="M-84 690 L 84 690" stroke="#bd201b" stroke-width="7"/>
    ${A.arm(Jr.sh, Jr.el, Jr.wr, SK, SH, [42, 40, 30, 30, 24])}${A.arm(Jl.sh, Jl.el, Jl.wr, SK, SH, [42, 40, 30, 30, 24])}
    <path d="${TORSO}" fill="${SK}" stroke="${INK}" stroke-width="2.2"/>
    <path d="M70 168 C 30 250 -20 330 -60 410" stroke="#fffaf0" stroke-width="3" fill="none"/>
    <path d="M-66 400 Q 0 414 66 400" stroke="#bd201b" stroke-width="10" fill="none"/>
    ${F.faceP(face)}
    <path d="M-45 46 C -46 14 -26 -2 0 -2 C 26 -2 46 14 45 46 C 40 26 24 12 0 12 C -24 12 -40 26 -45 46Z" fill="url(#mdSkin)" stroke="${INK}" stroke-width="2"/>
    <path d="M-9 8 L -7 48 Q 0 56 7 48 L 9 8" stroke="#fff7e8" stroke-width="4" fill="none"/>
    <g transform="translate(${(Jr.wr[0] + Jl.wr[0]) / 2},${(Jr.wr[1] + Jl.wr[1]) / 2 - 40}) rotate(${-30 - pour * 60})">
      <path d="M-50 -30 C -70 20 -50 70 0 74 C 50 70 70 20 50 -30 Q 0 -44 -50 -30Z" fill="url(#potGold)" stroke="#6a3a0a" stroke-width="2.5"/>
      <path d="M-22 -36 L -26 -66 L 26 -66 L 22 -36Z" fill="url(#potGold)" stroke="#6a3a0a" stroke-width="2"/>
      <ellipse cx="0" cy="-66" rx="30" ry="8" fill="#c8891f" stroke="#6a3a0a" stroke-width="2"/>
      <path d="M-50 10 Q 0 24 50 10" stroke="#bd201b" stroke-width="5" fill="none"/></g>
    <g transform="translate(${Jr.wr[0]},${Jr.wr[1]}) scale(-.55,.55)">${A.holdingHand(SK, SH, -1, false)}</g>
    <g transform="translate(${Jl.wr[0]},${Jl.wr[1]}) scale(.55,.55)">${A.holdingHand(SK, SH, 1, false)}</g>
  </g>`;
}

module.exports = { defs, deity, madhav, madhavHead, madhavLying, boy, boyHead, sevak, garland, tulasiString, marigoldBall, TORSO, legs, kanthi, anjali, MADHAV_FACE, A, INK };
