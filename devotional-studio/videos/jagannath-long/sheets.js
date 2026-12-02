const A = require('../../engine/art.js'); const C = require('../../engine/characters.js'); const J = require('../jagannath-short/chars.js'); const K = require('./chars2.js');
const W = 1920, H = 1080;
const svg = (b) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${A.defs()}${C.defs2()}${J.defs}${K.defs}<rect width="${W}" height="${H}" fill="#f4ecdc"/>${b}</svg>`;
const label = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-style="italic" font-size="26" fill="#4a3a20">${t}</text>`;
const name = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Cinzel, serif" font-weight="700" font-size="30" fill="#8a3a14">${t}</text>`;
const sh = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="100" ry="11" fill="#7a5a30" opacity=".22" filter="url(#blur3)"/>`;
module.exports = {
  castA: () => svg(`
    ${sh(170, 1000)}${K.indradyumna(170, 130, .9, { pose: 'anjali', id: 'a' })}${name(170, 90, 'INDRADYUMNA')}${label(170, 1050, 'the king · prayer')}
    ${sh(420, 1000)}${K.queen(420, 145, .92, { pose: 'neutral', id: 'b', eyes: 'open', sad: true })}${name(420, 90, 'GUNDICHA')}${label(420, 1050, 'the queen · worried')}
    ${sh(670, 1000)}${K.vidyapati(670, 130, .9, { pose: 'anjali', eyes: 'lowered', id: 'c' })}${name(670, 90, 'VIDYAPATI')}${label(670, 1050, 'the priest')}
    ${sh(930, 1000)}${K.vishwavasu(930, 130, .9, { pose: 'offer', eyes: 'lowered', id: 'd' })}${name(930, 90, 'VISHWAVASU')}${label(930, 1050, 'Sabar chief · forest flowers')}
    ${sh(1190, 1000)}${K.carpenter(1190, 140, .9, { id: 'e' })}${name(1190, 90, 'THE CARPENTER')}${label(1190, 1050, 'chisel and mallet')}
    ${sh(1440, 1000)}${K.salbeg(1440, 130, .9, { pose: 'stand', id: 'f', eyes: 'open' })}${name(1440, 90, 'SALBEG')}${label(1440, 1050, 'young soldier')}
    ${sh(1690, 1000)}${K.mother(1690, 145, .92, { pose: 'anjali', id: 'g' })}${name(1690, 90, "SALBEG'S MOTHER")}${label(1690, 1050, 'prayer')}`),
  castB: () => svg(`
    ${sh(250, 1000)}${K.gajapati(250, 130, .9, { id: 'h', eyes: 'lowered' })}${name(250, 90, 'GAJAPATI KING')}${label(250, 1050, 'golden broom · Chhera Pahanra')}
    ${sh(560, 1000)}${K.salbeg(560, 130, .9, { devotee: true, pose: 'anjali', id: 'i', eyes: 'lowered', tears: true })}${name(560, 90, 'SALBEG')}${label(560, 1050, 'the devotee · singing to Jagannath')}
    ${sh(870, 1000)}${K.indradyumna(870, 130, .9, { pose: 'point', id: 'j', eyes: 'open' })}${label(870, 1050, 'the king · commands')}
    ${sh(1180, 1000)}${K.vishwavasu(1180, 130, .9, { pose: 'raise', id: 'k', eyes: 'open', mouth: 'open' })}${label(1180, 1050, 'lifting the holy log')}
    ${[['indra', K.indradyumna, { eyes: 'closed', tears: true, sad: true }, 'king · grief'], ['vis', K.vishwavasu, { eyes: 'closed', tears: true }, 'devotion · tears'], ['sal', K.salbeg, { bandage: true, eyes: 'closed', sad: true }, 'Salbeg · wounded'], ['car', K.carpenter, { eyes: 'open', mouth: 'smile', pose: 'stand' }, 'carpenter · knowing smile']].map(([id, fn, o, lab], i) => {
      const cx = 1490 + (i % 2) * 250, cy = 270 + Math.floor(i / 2) * 430;
      return `<clipPath id="hh${id}"><rect x="${cx - 115}" y="${cy - 150}" width="230" height="290" rx="14"/></clipPath><g clip-path="url(#hh${id})">${fn(cx, cy - 120, 1.25, { ...o, id: 'z' + id })}</g>${label(cx, cy + 180, lab)}`; }).join('')}`),
};
