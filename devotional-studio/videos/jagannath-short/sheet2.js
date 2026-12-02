const A = require('../../engine/art.js'); const C = require('../../engine/characters.js'); const J = require('./chars.js'); const Wd = require('./world.js');
const W = 1920, H = 1080, t = 1.3;
const svg = (b) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${A.defs()}${C.defs2()}${J.defs}${Wd.defs}${b}</svg>`;
const clip = (x, y, w, h, s, inner, id) => `<clipPath id="c${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#c${id})"><g transform="translate(${x + w / 2},${y + h / 2}) scale(${s}) translate(-960,-540)">${inner}</g></g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#000" stroke-width="4"/>`;
module.exports = {
  env1: () => svg(`
    ${clip(0, 0, 640, 1080, .6, `${Wd.BG('url(#skyDawnP)')}<circle cx="960" cy="420" r="260" fill="url(#sunDisc)"/>${Wd.rays(960, 420, 24, t)}${Wd.shriMandir(960, 900, .8, t)}<rect x="-900" y="900" width="3720" height="1100" fill="url(#road)"/>${Wd.crowd(3, 960, -200, 2200, .5, t)}${Wd.crowd(4, 1060, -200, 2200, .8, t)}`, 1)}
    ${clip(640, 0, 640, 1080, .6, `${Wd.BG('url(#skyDay)')}${Wd.snanaMandap(960, 760, 1, t)}${J.deity(700, 300, .42, { kind: 'balabhadra', id: 'x1', fan: false })}${J.deity(960, 360, .42, { kind: 'subhadra', id: 'x2', fan: false })}${J.deity(1220, 300, .42, { kind: 'jagannath', id: 'x3', fan: false })}${Wd.pourStream(1220, 160, 520, t)}${J.sevak(1360, 60, .4, { pour: .8 })}${Wd.crowd(5, 1000, -200, 2200, .7, t, { hands: .7 })}`, 2)}
    ${clip(1280, 0, 640, 1080, .6, `${Wd.BG('#1a0a08')}${Wd.templeDoors(960, 1000, 1, t, .4)}${Wd.nilaChakra(0,0,1,t)}`, 3)}`),
  env2: () => svg(`
    ${clip(0, 0, 640, 1080, .6, `${Wd.hutInterior(t)}${J.madhavLying(960, 960, .8, { fever: true })}`, 4)}
    ${clip(640, 0, 640, 1080, .6, `${Wd.puriLane(t, { lamps: 1 })}${J.madhav(960, 280, .75, { pose: 'mala' })}`, 5)}
    ${clip(1280, 0, 640, 1080, .6, `${Wd.ghat(t)}${J.boy(960, 520, .7, { pose: 'wash', phase: .4 })}`, 6)}`),
  env3: () => svg(`
    ${clip(0, 0, 640, 1080, .4, `${Wd.BG('url(#skyDusk)')}<circle cx="960" cy="300" r="300" fill="url(#sunDisc)"/>${Wd.ratha(960, 1000, .7, t, { deity: true })}<rect x="-900" y="1000" width="3720" height="1100" fill="url(#road)"/>${Wd.crowd(7, 1100, -900, 2800, .9, t, { hands: .8 })}`, 7)}
    ${clip(640, 0, 640, 1080, .6, `${Wd.BG('url(#skyDusk)')}${Wd.mazar(960, 900, .9, t)}<rect x="-900" y="900" width="3720" height="1100" fill="url(#road)"/>`, 8)}
    ${clip(1280, 0, 640, 1080, .6, `${Wd.BG('#120806')}${Wd.kadhaBowl(960, 640, 1.2, t)}`, 9)}`),
};
