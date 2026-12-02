const A = require('../../engine/art.js'); const C = require('../../engine/characters.js'); const J = require('./chars.js');
const W = 1920, H = 1080;
module.exports = {
  cast: () => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${A.defs()}${C.defs2()}${J.defs}
    <rect width="${W}" height="${H}" fill="#2a1418"/>
    ${J.deity(260, 120, .5, { kind: 'balabhadra', id: 'a' })}${J.deity(560, 190, .5, { kind: 'subhadra', id: 'b' })}${J.deity(870, 120, .5, { kind: 'jagannath', id: 'c' })}
    ${J.madhav(1180, 120, .9, { pose: 'mala', id: 'm' })}${J.madhav(1430, 120, .9, { pose: 'anjali', eyes: 'lowered', tears: true, id: 'm2' })}
    ${J.boy(1700, 380, .95, { pose: 'bowl', id: 'b1' })}
  </svg>`,
  close: () => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${A.defs()}${C.defs2()}${J.defs}
    <rect width="${W}" height="${H}" fill="#1a1020"/>
    ${J.deity(330, 60, .85, { kind: 'jagannath', id: 'd', eyes: 'fever', sweat: .3 })}
    <g transform="translate(820,120) scale(3)">${J.madhavHead({ id: 'h', fever: true, eyes: 'lowered' })}</g>
    <g transform="translate(1200,120) scale(3)">${J.boyHead({ id: 'h2' })}</g>
    <g transform="translate(1600,120) scale(3)">${J.boyHead({ id: 'h3', divine: 1 })}</g>
    ${J.madhavLying(1250, 830, .55, { id: 'l', fever: true })}
    ${J.boy(1820, 560, .7, { pose: 'wash', phase: .3, id: 'w' })}
  </svg>`,
};
