const A = require('../../engine/art.js'); const C = require('../../engine/characters.js'); const J = require('./chars.js');
const W = 1920, H = 1080;
const svg = (b) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${A.defs()}${C.defs2()}${J.defs}<rect width="${W}" height="${H}" fill="#f4ecdc"/>${b}</svg>`;
const label = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-style="italic" font-size="26" fill="#4a3a20">${t}</text>`;
const title = (x, t) => `<text x="${x}" y="70" text-anchor="middle" font-family="Cinzel, serif" font-weight="700" font-size="42" fill="#8a3a14">${t}</text>`;
const shadow = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="12" fill="#7a5a30" opacity=".22" filter="url(#blur3)"/>`;
const head = (cx, cy, inner, id, lab) => `<clipPath id="h${id}"><rect x="${cx - 130}" y="${cy - 150}" width="260" height="300" rx="16"/></clipPath>
  <g clip-path="url(#h${id})">${inner}</g>${label(cx, cy + 190, lab)}`;
module.exports = {
  sheetJagannath: () => svg(`${title(470, 'JAGANNATH · BALABHADRA · SUBHADRA')}
    ${shadow(170, 600, 150)}${J.deity(170, 230, .37, { kind: 'balabhadra', id: 'b' })}
    ${shadow(420, 600, 120)}${J.deity(420, 300, .37, { kind: 'subhadra', id: 's' })}
    ${shadow(700, 600, 150)}${J.deity(700, 230, .37, { kind: 'jagannath', id: 'j' })}
    ${label(170, 650, 'Balabhadra')}${label(420, 650, 'Subhadra')}${label(700, 650, 'Jagannath')}
    ${J.deity(470, 760, .2, { kind: 'jagannath', id: 'jr', fan: false, halo: false })}${J.deity(330, 790, .16, { kind: 'subhadra', id: 'sr', fan: false, halo: false })}${J.deity(610, 760, .2, { kind: 'balabhadra', id: 'br', fan: false, halo: false })}
    ${label(470, 1000, 'on the chariot / snana (no fan crown)')}
    ${[['open', 0, 'darshan · eyes open'], ['smile', 1, 'blessing · smile'], ['soft', 0, 'compassion · soft eyes'], ['fever', 0, 'anasara · fever']].map(([e, sm, lab], i) => {
      const cx = 1130 + (i % 2) * 330 + (i > 1 ? 0 : 0), cy = 260 + Math.floor(i / 2) * 420; const ex = i % 2 ? 1500 : 1170;
      return head(ex, cy, J.deity(ex, cy - 105, .38, { kind: 'jagannath', id: 'e' + i, eyes: e === 'smile' ? 'open' : e, smile: sm, sweat: e === 'fever' ? .3 : 0, fan: false, halo: false }), 'j' + i, lab); }).join('')}`),
  sheetMadhav: () => svg(`${title(300, 'MADHAVDAS')}
    ${shadow(170, 1010, 110)}${J.madhav(170, 120, .93, { pose: 'stand', id: 'a' })}
    ${shadow(420, 1010, 110)}${J.madhav(420, 120, .93, { pose: 'anjali', eyes: 'lowered', id: 'b' })}
    ${label(170, 1060, 'standing')}${label(420, 1060, 'prayer · anjali')}
    ${[['chanting · eyes lowered', { eyes: 'lowered' }], ['curious · looks at the boy', { eyes: 'open', look: 3, mouth: 'soft' }], ['speaking · "Prabhu…"', { eyes: 'open', mouth: 'open' }],
       ['ill · fever', { eyes: 'closed', fever: true, sad: true, mouth: 'soft' }], ['devotion · tears', { eyes: 'lowered', tears: true, mouth: 'soft' }], ['healed · peaceful', { eyes: 'closed', mouth: 'smile' }]].map(([lab, o], i) => {
      const cx = 820 + (i % 3) * 360, cy = 290 + Math.floor(i / 3) * 450;
      return head(cx, cy, `<g transform="translate(${cx},${cy - 110}) scale(1.3)">${J.madhavHead({ ...o, id: 'mh' + i })}</g>`, 'm' + i, lab); }).join('')}`),
  sheetBoy: () => svg(`${title(440, 'THE BOY (THE LORD IN DISGUISE)')}
    ${shadow(140, 1000, 80)}${J.boy(140, 360, 1.0, { pose: 'stand', id: 'a' })}
    ${shadow(360, 1000, 80)}${J.boy(360, 360, 1.0, { pose: 'bowl', id: 'b', eyes: 'lowered' })}
    ${shadow(580, 1000, 80)}${J.boy(580, 360, 1.0, { pose: 'fan', phase: .2, id: 'c' })}
    ${label(140, 1050, 'standing')}${label(360, 1050, 'feeding')}${label(580, 1050, 'fanning')}
    ${[['innocent smile', { eyes: 'open' }], ['serving · eyes lowered', { eyes: 'lowered' }], ['the reveal begins', { eyes: 'open', divine: .45 }], ['divine eyes · Jagannath', { eyes: 'open', divine: 1 }]].map(([lab, o], i) => {
      const cx = 960 + (i % 2) * 400 + 160, cy = 280 + Math.floor(i / 2) * 450;
      return head(cx, cy, `<g transform="translate(${cx},${cy - 140}) scale(1.75)">${J.boyHead({ ...o, id: 'bh' + i })}</g>`, 'b' + i, lab); }).join('')}`),
};
