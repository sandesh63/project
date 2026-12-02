const A = require('../../engine/art.js'); const C = require('../../engine/characters.js'); const J = require('../jagannath-short/chars.js'); const K = require('./chars2.js');
const lab = (x, t) => `<text x="${x}" y="1040" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-style="italic" font-size="26" fill="#4a3a20">${t}</text>`;
module.exports = { mother: () => `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">${A.defs()}${C.defs2()}${J.defs}${K.defs}<rect width="1920" height="1080" fill="#f4ecdc"/>
  <text x="300" y="70" text-anchor="middle" font-family="Cinzel, serif" font-weight="700" font-size="40" fill="#8a3a14">SALBEG'S MOTHER</text>
  ${K.mother(170, 140, .92, { pose: 'neutral', id: 'a' })}${lab(170, 'standing')}${K.mother(430, 140, .92, { pose: 'anjali', id: 'b', eyes: 'closed' })}${lab(430, 'prayer')}
  ${[['gentle · eyes lowered', { eyes: 'lowered' }], ['speaking to her son', { eyes: 'open', mouth: 'open' }], ['worried · tears', { eyes: 'open', sad: true, tears: true }], ['peaceful smile', { eyes: 'closed', mouth: 'smile' }]].map(([t, o], i) => {
    const cx = 900 + (i % 2) * 520, cy = 280 + Math.floor(i / 2) * 430;
    return `<g transform="translate(${cx},${cy - 150}) scale(1.6)">${K.motherHead({ ...o, id: 'h' + i })}</g><text x="${cx}" y="${cy + 170}" text-anchor="middle" font-family="'Cormorant Garamond', serif" font-style="italic" font-size="26" fill="#4a3a20">${t}</text>`; }).join('')}
</svg>` };
