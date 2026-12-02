// Divine Stories Studio — 3D versions of the Jagannath-story cast, built from three.js primitives (no external models).
// Look: soft stylised 3D (rounded forms, big readable eyes), glossy painted wood for the deities, real gold, silk and cotton.
// Units: metres. Every builder returns a THREE.Group standing on y = 0, facing +z, with a .pose(opts) method for animation.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/RoundedBoxGeometry.js';

// ------------------------------------------------------------ materials
const M = {};
export function mats() {
  if (M.gold) return M;
  const phys = (o) => new THREE.MeshPhysicalMaterial(o);
  Object.assign(M, {
    gold: phys({ color: 0xf2c14e, metalness: 1, roughness: .28, envMapIntensity: 1.3 }),
    goldDark: phys({ color: 0xc8891f, metalness: 1, roughness: .35 }),
    red: phys({ color: 0xc8201a, roughness: .35, clearcoat: .6 }),
    redSilk: phys({ color: 0xb81c18, roughness: .55, sheen: 1, sheenColor: new THREE.Color(0xff8a70), sheenRoughness: .4 }),
    yellowSilk: phys({ color: 0xf2b62a, roughness: .5, sheen: 1, sheenColor: new THREE.Color(0xfff0b0), sheenRoughness: .35 }),
    greenSilk: phys({ color: 0x13784a, roughness: .5, sheen: 1, sheenColor: new THREE.Color(0x9adcb0), sheenRoughness: .4 }),
    cotton: phys({ color: 0xf4eee0, roughness: .85, sheen: .6, sheenColor: new THREE.Color(0xffffff) }),
    saffron: phys({ color: 0xe07818, roughness: .7 }),
    jFace: phys({ color: 0x15161f, roughness: .3, clearcoat: 1, clearcoatRoughness: .15 }),
    bFace: phys({ color: 0xf1ece2, roughness: .35, clearcoat: .8 }),
    sFace: phys({ color: 0xf2bf38, roughness: .35, clearcoat: .8 }),
    eyeWhite: phys({ color: 0xfffaf0, roughness: .2, clearcoat: 1 }),
    pupil: phys({ color: 0x08070a, roughness: .1, clearcoat: 1 }),
    white: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    skinM: phys({ color: 0x8e5a38, roughness: .5, sheen: .5, sheenColor: new THREE.Color(0xffb090), clearcoat: .15 }),
    skinB: phys({ color: 0x6a4030, roughness: .45, sheen: .6, sheenColor: new THREE.Color(0xffc8a8), clearcoat: .2 }),
    lips: phys({ color: 0x9a4a44, roughness: .4 }),
    hairWhite: phys({ color: 0xe9e3d6, roughness: .9 }),
    hairBlack: phys({ color: 0x0e0a08, roughness: .55, clearcoat: .15 }),
    tilak: new THREE.MeshStandardMaterial({ color: 0xfff7e8, roughness: .8 }),
    kumkum: new THREE.MeshStandardMaterial({ color: 0xd1261c, roughness: .6 }),
    marigold: phys({ color: 0xf39a1e, roughness: .7, sheen: .5, sheenColor: new THREE.Color(0xffd080) }),
    marigoldDeep: phys({ color: 0xd9600f, roughness: .7 }),
    jasmine: phys({ color: 0xfff6e6, roughness: .6 }),
    leaf: phys({ color: 0x2f7a3a, roughness: .6 }),
    bead: new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: .6 }),
    gemRed: phys({ color: 0xd1261c, roughness: .05, transmission: .2, clearcoat: 1 }),
    gemGreen: phys({ color: 0x13784a, roughness: .05, clearcoat: 1 }),
    peacockG: phys({ color: 0x1f7a52, roughness: .4, iridescence: .6 }),
    peacockB: phys({ color: 0x2a6ab8, roughness: .3, iridescence: .8 }),
    peacockY: phys({ color: 0xd8a020, roughness: .3 }),
    brass: phys({ color: 0xd8a040, metalness: 1, roughness: .3 }),
  });
  return M;
}

// ------------------------------------------------------------ helpers
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mesh = (g, m, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const sph = (r, m, sx = 1, sy = 1, sz = 1, seg = 32) => { const o = mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * .75)), m); o.scale.set(sx, sy, sz); return o; };
// capsule limb from a to b
function limb(a, b, r, m, r2) {
  const d = b.clone().sub(a), L = d.length();
  const g = r2 ? new THREE.CylinderGeometry(r2, r, L, 20, 1) : new THREE.CapsuleGeometry(r, L, 8, 20);
  const o = mesh(g, m); o.position.copy(a).add(b).multiplyScalar(.5);
  o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); return o;
}
const joint = (p, r, m) => at(sph(r, m, 1, 1, 1, 20), p.x, p.y, p.z);
function tube(pts, r, m, closed = false, seg = 64) { const c = new THREE.CatmullRomCurve3(pts, closed); return mesh(new THREE.TubeGeometry(c, seg, r, 10, closed), m); }
function lathe(profile, m, seg = 48) { return mesh(new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), seg), m); }
function extrude(pts2, depth, m, bevel = .006) {
  const s = new THREE.Shape(pts2.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 16 });
  return mesh(g, m);
}
// a flat draped band along a curve (cloth): faces outward from the body's vertical axis
function ribbon(pts, w, m, lift = 0) {
  const c = new THREE.CatmullRomCurve3(pts), n = 60, pos = [], idx = [];
  for (let i = 0; i <= n; i++) { const p = c.getPointAt(i / n), T = c.getTangentAt(i / n), N = V(p.x, 0, p.z).normalize(), B = T.clone().cross(N).normalize();
    const q = p.clone().add(N.clone().multiplyScalar(lift)); pos.push(...q.clone().add(B.clone().multiplyScalar(w / 2)).toArray(), ...q.clone().add(B.clone().multiplyScalar(-w / 2)).toArray());
    if (i < n) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const mm = m.clone(); mm.side = THREE.DoubleSide; return mesh(g, mm);
}
// beads/flowers along a curve, instanced
function beads(pts, n, r, m, { closed = false, alt = null, scaleJitter = 0 } = {}) {
  const c = new THREE.CatmullRomCurve3(pts, closed), g = new THREE.SphereGeometry(r, 14, 10), grp = new THREE.Group();
  const list = alt ? [m, ...alt] : [m];
  list.forEach((mm, k) => {
    const idx = [...Array(n)].map((_, i) => i).filter(i => i % list.length === k);
    const im = new THREE.InstancedMesh(g, mm, idx.length); im.castShadow = true;
    const d = new THREE.Object3D();
    idx.forEach((i, j) => { d.position.copy(c.getPointAt(closed ? i / n : i / (n - 1))); const s = 1 + (scaleJitter ? Math.sin(i * 12.9898) * scaleJitter : 0); d.scale.set(s, s * .8, s); d.updateMatrix(); im.setMatrixAt(j, d.matrix); });
    grp.add(im);
  });
  return grp;
}
// a marigold garland hanging between two points with sag, in front of a surface at depth z(x,y)
function garland(a, b, sag, n, r, zf, cols) {
  const pts = [...Array(9)].map((_, i) => { const u = i / 8, x = a.x + (b.x - a.x) * u, y = a.y + (b.y - a.y) * u - Math.sin(u * Math.PI) * sag; return V(x, y, zf(x, y)); });
  return beads(pts, n, r, cols[0], { alt: cols.slice(1), scaleJitter: .12 });
}
// eye: white ball, iris, pupil, highlight, and an upper lid (skin cap) whose closure animates
function eye(r, irisCol, skin, o = {}) {
  const g = new THREE.Group(), m = mats();
  g.add(sph(r, m.eyeWhite));
  const iris = new THREE.Group();
  iris.add(at(mesh(new THREE.CircleGeometry(r * .62, 28), new THREE.MeshPhysicalMaterial({ color: irisCol, roughness: .2, clearcoat: 1 }), false), 0, 0, r * 1.002));
  iris.add(at(mesh(new THREE.CircleGeometry(r * .3, 24), m.pupil, false), 0, 0, r * 1.006));
  iris.add(at(mesh(new THREE.CircleGeometry(r * .13, 16), m.white, false), r * .22, r * .24, r * 1.01));
  g.add(iris);
  const lidG = new THREE.SphereGeometry(r * 1.06, 28, 16, 0, Math.PI * 2, 0, Math.PI * .5);
  const lid = mesh(lidG, skin, false); g.add(lid);
  g.setLid = (k) => { lid.rotation.x = -Math.PI * .5 + k * Math.PI * .62; lid.visible = k > .02; }; // k 0 open … 1 closed
  g.look = (x, y) => { iris.rotation.y = x * .35; iris.rotation.x = -y * .3; };
  g.setLid(o.lid ?? .15);
  return g;
}

// ============================================================ JAGANNATH / BALABHADRA / SUBHADRA (temple form)
// kind: 'jagannath' | 'balabhadra' | 'subhadra'. Height ≈ 2.3 m (crown tip). pose({ lid, smile })
export function deity3d(kind = 'jagannath', o = {}) {
  const m = mats(), Jk = kind === 'jagannath', Bk = kind === 'balabhadra', Sk = kind === 'subhadra';
  const root = new THREE.Group(), g = new THREE.Group(); root.add(g);
  if (Sk) g.scale.setScalar(.8);
  const face = Jk ? m.jFace : Bk ? m.bFace : m.sFace, robe = Jk ? m.yellowSilk : Bk ? m.greenSilk : m.redSilk, robe2 = Sk ? m.yellowSilk : m.redSilk;
  // robe (lathe), red border, collar
  const rb = lathe([[0, 0], [.6, 0], [.62, .06], [.58, .4], [.52, .8], [.46, 1.0], [.3, 1.04], [0, 1.04]], robe); rb.scale.z = .78; g.add(rb);
  const border = mesh(new THREE.TorusGeometry(.6, .045, 12, 64), robe2); border.rotation.x = Math.PI / 2; border.scale.y = .78; border.position.y = .07; g.add(border);
  const gb = mesh(new THREE.TorusGeometry(.6, .014, 8, 64), m.gold); gb.rotation.x = Math.PI / 2; gb.scale.y = .78; gb.position.y = .13; g.add(gb);
  const collar = mesh(new THREE.TorusGeometry(.44, .05, 12, 64), robe2); collar.rotation.x = Math.PI / 2; collar.scale.y = .8; collar.position.y = .98; g.add(collar);
  // head: glossy rounded block
  const HW = 1.0, HH = .9, HD = .72, HY = 1.48;
  const head = mesh(new RoundedBoxGeometry(HW, HH, HD, 8, .24), face); head.position.y = HY; g.add(head);
  const FZ = HD / 2 + .002; // front plane
  // eyes: big discs with red rims
  const eyes = [];
  [-1, 1].forEach(sx => {
    const e = new THREE.Group(); e.position.set(sx * .225, HY + .06, FZ);
    const R = Jk ? .17 : Bk ? .17 : .13, sy = Bk ? .72 : Sk ? .7 : 1;
    const white = mesh(new THREE.CylinderGeometry(R, R, .03, 48), m.eyeWhite); white.rotation.x = Math.PI / 2; white.scale.z = sy; e.add(white);
    const rim = mesh(new THREE.TorusGeometry(R, .024, 14, 64), m.red); rim.scale.y = sy; rim.position.z = .012; e.add(rim);
    const pupil = mesh(new THREE.CylinderGeometry(R * .43, R * .43, .03, 40), m.pupil); pupil.rotation.x = Math.PI / 2; pupil.position.z = .022; e.add(pupil);
    const hl = mesh(new THREE.CircleGeometry(R * .12, 16), m.white, false); hl.position.set(R * .14, R * .14 * sy + .01, .04); e.add(hl);
    // lid: a face-coloured cap that slides down over the top of the eye
    const lid = mesh(new THREE.CylinderGeometry(R * 1.15, R * 1.15, .045, 48, 1, false, 0, Math.PI), face);
    lid.rotation.set(Math.PI / 2, 0, Math.PI / 2); lid.scale.z = sy; lid.position.z = .02; e.add(lid);
    e.userData = { lid, R, sy }; e.setLid = (k) => { lid.visible = k > .02; lid.position.y = R * sy * (1 - k * 1.05); lid.scale.x = 1; };
    e.setLid(0); g.add(e); eyes.push(e);
  });
  // brows: red arcs
  [-1, 1].forEach(sx => g.add(tube([V(sx * .06, HY + .29, FZ + .004), V(sx * .2, HY + .33, FZ + .004), V(sx * .38, HY + .27, FZ - .01)], .016, m.red)));
  // nose: raised triangular ridge outlined in red
  const noseShape = [[0, .17], [-.055, -.08], [.055, -.08]];
  const nose = extrude(noseShape, .03, face, .01); nose.position.set(0, HY - .08, FZ - .01); g.add(nose);
  g.add(tube([V(0, HY + .1, FZ + .036), V(-.06, HY - .17, FZ + .036), V(.06, HY - .17, FZ + .036), V(0, HY + .1, FZ + .036)], .009, m.red, true, 48));
  // mouth: red crescent (scaled by smile)
  const mouthG = new THREE.Group(); mouthG.position.set(0, HY - .25, FZ - .004); g.add(mouthG);
  const mw = Jk ? .3 : Bk ? .27 : .2;
  const crescent = [...Array(25)].map((_, i) => { const u = i / 24, x = -mw + 2 * mw * u; return [x, -Math.sin(u * Math.PI) * .14]; }).concat([...Array(25)].map((_, i) => { const u = 1 - i / 24, x = -mw + 2 * mw * u; return [x, -Math.sin(u * Math.PI) * .06 + .005]; }));
  const mouth = extrude(crescent, .02, m.red, .008); mouthG.add(mouth);
  // forehead chita (gold diamond with a ruby)
  const chita = mesh(new THREE.OctahedronGeometry(.05), m.gold); chita.scale.set(1, 1.3, .4); chita.position.set(0, HY + .3, FZ + .01); g.add(chita);
  g.add(at(sph(.02, m.gemRed), 0, HY + .3, FZ + .03));
  // arms: stumps reaching forward with gold bands
  if (!Sk) [-1, 1].forEach(sx => {
    const a = V(sx * .48, 1.0, .02), b = V(sx * .78, 1.02, .26);
    g.add(limb(a, b, .1, face));
    const band = mesh(new THREE.TorusGeometry(.105, .022, 10, 32), m.gold); band.position.copy(a.clone().lerp(b, .6)); band.quaternion.setFromUnitVectors(V(0, 0, 1), b.clone().sub(a).normalize()); g.add(band);
  });
  // crown: lathe tiers + gems + fan crest
  const crown = new THREE.Group(); crown.position.y = HY + HH / 2 - .06; crown.scale.z = .78; g.add(crown);
  crown.add(lathe([[0, 0], [.52, 0], [.53, .06], [.5, .12], [.44, .14], [.47, .2], [.42, .34], [.3, .42], [.22, .46], [.24, .5], [.12, .56], [.1, .62], [.05, .7], [0, .78]], m.gold));
  for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; crown.add(at(sph(.026, i % 2 ? m.gemGreen : m.gemRed), Math.sin(a) * .53, .06, Math.cos(a) * .53)); }
  for (let i = 0; i < 9; i++) { const a = (i / 8 - .5) * Math.PI * .9; crown.add(at(sph(.03, m.gemRed), Math.sin(a) * .45, .26, Math.cos(a) * .45)); }
  crown.add(beads([...Array(13)].map((_, i) => { const a = i / 12 * Math.PI * 2; return V(Math.sin(a) * .535, .14, Math.cos(a) * .535); }), 40, .026, m.jasmine, { closed: true, alt: [m.marigold] }));
  if (o.fan !== false) {
    const fan = new THREE.Group(); fan.position.set(0, .3, -.32); crown.add(fan);
    const petal = [[-.05, 0], [-.07, .25], [-.03, .5], [0, .58], [.03, .5], [.07, .25], [.05, 0]];
    for (let i = 0; i < 13; i++) {
      const p = new THREE.Group(); p.rotation.z = (-84 + i * 14) * Math.PI / 180;
      const pe = extrude(petal, .02, m.gold, .008); pe.position.y = .1; p.add(pe);
      const inl = extrude(petal.map(([x, y]) => [x * .45, y * .7 + .06]), .012, i % 2 ? m.red : m.gemGreen, .004); inl.position.set(0, .12, .026); p.add(inl);
      p.add(at(sph(.022, m.jasmine), 0, .71, .01)); fan.add(p);
    }
    const arc = mesh(new THREE.TorusGeometry(.62, .02, 10, 64, Math.PI), m.gold); arc.position.y = .02; fan.add(arc);
  }
  if (Bk) { // serpent hood behind Balabhadra's crown
    for (let i = 0; i < 7; i++) { const a = (-60 + i * 20) * Math.PI / 180, h = new THREE.Group(); h.position.set(Math.sin(a) * .42, .5 + Math.cos(a) * .3, -.2); h.rotation.z = -a;
      h.add(sph(.08, new THREE.MeshPhysicalMaterial({ color: 0x2a6a5a, roughness: .35, clearcoat: .8 }), 1, 1.4, .5)); h.add(at(sph(.012, m.gold), -.03, .06, .04)); h.add(at(sph(.012, m.gold), .03, .06, .04)); crown.add(h); }
  }
  // kundala earrings: gold flower + hanging marigolds
  [-1, 1].forEach(sx => {
    const k = new THREE.Group(); k.position.set(sx * (HW / 2 + .03), HY + .02, .05); g.add(k);
    for (let i = 0; i < 8; i++) { const p = sph(.035, m.gold, 1, 1.8, .5); const a = i / 8 * Math.PI * 2; p.position.set(Math.sin(a) * .05, Math.cos(a) * .05, 0); p.rotation.z = -a; k.add(p); }
    k.add(sph(.03, m.gemRed)); k.add(limb(V(0, -.05, 0), V(0, -.2, 0), .008, m.gold)); k.add(at(sph(.035, m.marigold), 0, -.24, 0)); k.add(at(sph(.028, m.jasmine), 0, -.3, 0));
  });
  // garlands across the chest (follow the robe surface)
  const zf = (x, y) => { const r = .46 + (1.0 - y) * .14; return Math.sqrt(Math.max(.0001, r * r - x * x)) * .78 + .05; };
  g.add(garland(V(-.42, .96, 0), V(.42, .96, 0), .55, 46, .036, zf, [m.marigold, m.marigoldDeep, m.marigold, m.jasmine]));
  g.add(garland(V(-.36, .97, 0), V(.36, .97, 0), .42, 40, .02, (x, y) => zf(x, y) + .02, [m.leaf]));
  g.add(garland(V(-.3, .98, 0), V(.3, .98, 0), .3, 30, .028, (x, y) => zf(x, y) + .04, [m.jasmine, m.jasmine, m.marigold]));
  root.pose = (p = {}) => { eyes.forEach(e => e.setLid(p.lid ?? 0)); const s = p.smile ?? 0; mouthG.scale.set(1 + s * .12, 1 + s * .35, 1); };
  root.pose({});
  return root;
}

// ============================================================ shared human body
function humanBody(spec) {
  const m = mats(), g = new THREE.Group(), S = spec.skin;
  const H = spec.h; // total height
  const k = H / 1.7;
  const hipY = .96 * k, shY = 1.4 * k, neckY = 1.47 * k;
  // torso (lean capsule), neck
  const torso = sph(.155 * k, S, spec.chest || 1.0, 1.65, .72); torso.position.y = 1.2 * k; g.add(torso);
  g.add(limb(V(0, 1.38 * k, 0), V(0, neckY + .03, .005), .045 * k, S));
  // legs (shins below the dhoti) + feet
  [-1, 1].forEach(sx => {
    g.add(limb(V(sx * .075 * k, .62 * k, 0), V(sx * .07 * k, .08 * k, .0), .045 * k, S));
    const foot = sph(.05 * k, S, .9, .55, 1.9); foot.position.set(sx * .075 * k, .035 * k, .05 * k); g.add(foot);
  });
  return { g, k, hipY, shY, neckY };
}
// arm with shoulder, elbow, wrist targets → capsules + simple hand
function arm(g, sh, el, wr, r, S, handStyle = 'open') {
  g.add(limb(sh, el, r, S)); g.add(joint(el, r * .98, S)); g.add(limb(el, wr, r * .85, S));
  const hand = new THREE.Group(); hand.position.copy(wr); hand.quaternion.setFromUnitVectors(V(0, -1, 0), wr.clone().sub(el).normalize()); g.add(hand);
  const palm = sph(r * 1.25, S, 1, 1.25, .55); palm.position.y = -r * 1.1; hand.add(palm);
  if (handStyle !== 'fist') for (let i = 0; i < 4; i++) hand.add(limb(V((i - 1.5) * r * .5, -r * 2.0, 0), V((i - 1.5) * r * .55, -r * (3.1 + (i === 1 || i === 2 ? .3 : 0)), r * .1), r * .22, S));
  hand.add(limb(V(r * .9, -r * 1.2, r * .2), V(r * 1.4, -r * 2.1, r * .5), r * .25, S));
  return hand;
}

// ============================================================ MADHAVDAS — elderly Odia Vaishnava devotee (≈1.7 m)
// pose({ lid, look:[x,y], smile, pose:'stand'|'anjali'|'mala', mouth 0..1 })
export function madhav3d(o = {}) {
  const m = mats(), S = m.skinM, root = new THREE.Group();
  const { g, k } = humanBody({ h: 1.7, skin: S, chest: .95 }); root.add(g);
  // dhoti
  const dh = lathe([[0, .55], [.2, .55], [.215, .6], [.2, .8], [.18, 1.0], [.165, 1.04], [0, 1.04]], m.cotton); dh.scale.z = .8; g.add(dh);
  const dhb = mesh(new THREE.TorusGeometry(.212, .012, 8, 48), m.saffron); dhb.rotation.x = Math.PI / 2; dhb.scale.y = .8; dhb.position.y = .575; g.add(dhb);
  const kach = mesh(new THREE.BoxGeometry(.06, .4, .02), m.cotton); kach.position.set(0, .78, .17); g.add(kach);
  // shawl: a draped band from the right hip over the left shoulder
  const shawlPts = [V(-.17, .98, .1), V(-.08, 1.12, .13), V(.04, 1.26, .12), V(.12, 1.39, .07), V(.16, 1.43, -.02), V(.15, 1.32, -.12), V(.1, 1.1, -.13)];
  g.add(ribbon(shawlPts, .13, m.cotton)); g.add(ribbon(shawlPts.map(p => p.clone().multiplyScalar(1).add(V(-.05, -.04, .006))), .02, m.saffron, .004));
  const waist = mesh(new THREE.TorusGeometry(.175, .03, 10, 48), m.cotton); waist.rotation.x = Math.PI / 2; waist.scale.y = .78; waist.position.y = 1.03; g.add(waist);
  // head
  const head = new THREE.Group(); head.position.set(0, 1.6, .01); g.add(head);
  head.add(sph(.115, S, .95, 1.12, 1.0));
  [-1, 1].forEach(sx => head.add(at(sph(.03, S, .45, 1, .7), sx * .11, -.005, -.005)));
  head.add(at(sph(.019, S, 1, 1.15, 1.1), 0, -.028, .112)); [-1, 1].forEach(sx => head.add(at(sph(.026, S, 1, .7, .5), sx * .05, -.03, .088)));
  const eyes = [-1, 1].map(sx => { const e = eye(.021, 0x4a2a14, S, { lid: .25 }); e.position.set(sx * .041, .012, .093); head.add(e); return e; });
  [-1, 1].forEach(sx => { const b = limb(V(sx * .02, .045, .108), V(sx * .07, .05, .095), .009, m.hairWhite); head.add(b); });
  // beard + moustache (white, soft)
  const beard = sph(.1, m.hairWhite, .95, .95, .62); beard.position.set(0, -.105, .058); head.add(beard);
  const beard2 = sph(.06, m.hairWhite, 1, 1.1, .6); beard2.position.set(0, -.18, .07); head.add(beard2);
  [-1, 1].forEach(sx => head.add(limb(V(0, -.052, .118), V(sx * .045, -.068, .1), .011, m.hairWhite)));
  const mouth = sph(.016, new THREE.MeshStandardMaterial({ color: 0x4a1410 }), 1.4, .5, .5); mouth.position.set(0, -.078, .112); head.add(mouth);
  // shikha (tuft) + grey fringe at the back
  head.add(at(sph(.022, m.hairWhite, 1, 1.4, 1), -.01, .12, -.06)); head.add(limb(V(-.01, .14, -.06), V(-.02, .2, -.05), .01, m.hairWhite, .002));
  const fringe = mesh(new THREE.TorusGeometry(.1, .025, 10, 32, Math.PI), m.hairWhite); fringe.rotation.set(0, Math.PI, 0); fringe.position.set(0, -.01, -.02); fringe.scale.set(1.08, .6, 1); head.add(fringe);
  // tilak: white U with a red line, on the forehead surface
  const zs = (x, y) => Math.sqrt(Math.max(0, 1 - (x / .109) ** 2 - (y / .129) ** 2)) * .115 + .003;
  [-1, 1].forEach(sx => head.add(tube([V(sx * .012, .11, zs(sx * .012, .11)), V(sx * .011, .07, zs(sx * .011, .07)), V(sx * .006, .045, zs(sx * .006, .045))], .0045, m.tilak, false, 16)));
  head.add(tube([V(-.007, .048, zs(0, .048)), V(0, .04, zs(0, .04)), V(.007, .048, zs(0, .048))], .004, m.tilak, false, 12));
  head.add(tube([V(0, .105, zs(0, .105)), V(0, .055, zs(0, .055))], .003, m.kumkum, false, 8));
  // tulasi kanthi beads at the neck
  g.add(beads([...Array(13)].map((_, i) => { const a = i / 12 * Math.PI * 2; return V(Math.sin(a) * .055, 1.46 + Math.cos(a) * .012 - (Math.cos(a) > 0 ? .012 : 0), Math.cos(a) * .05); }), 30, .007, m.bead, { closed: true }));
  // arms (rebuilt per pose)
  let arms = new THREE.Group(); g.add(arms);
  const buildArms = (p) => {
    g.remove(arms); arms = new THREE.Group(); g.add(arms);
    const L = V(.19, 1.38, 0), R = V(-.19, 1.38, 0), r = .036;
    if (p === 'anjali') { arm(arms, R, V(-.2, 1.16, .1), V(-.02, 1.28, .2), r, S); arm(arms, L, V(.2, 1.16, .1), V(.02, 1.28, .2), r, S); }
    else if (p === 'mala') { arm(arms, R, V(-.21, 1.15, .06), V(-.07, 1.18, .2), r, S, 'fist'); arm(arms, L, V(.22, 1.12, 0), V(.22, .9, .04), r, S);
      const bag = sph(.06, m.cotton, 1, 1.25, .7); bag.position.set(-.06, 1.13, .22); arms.add(bag); }
    else { arm(arms, R, V(-.22, 1.12, 0), V(-.22, .9, .04), r, S); arm(arms, L, V(.22, 1.12, 0), V(.22, .9, .04), r, S); }
  };
  let cur = null;
  root.pose = (p = {}) => {
    if ((p.pose || 'stand') !== cur) { cur = p.pose || 'stand'; buildArms(cur); }
    eyes.forEach(e => { e.setLid(p.lid ?? .25); if (p.look) e.look(...p.look); });
    mouth.scale.set(1.4, .5 + (p.mouth || 0) * 1.5, .5); head.rotation.set(p.nod || 0, p.turn || 0, p.tilt || 0);
  };
  root.head = head; root.pose(o);
  return root;
}

// ============================================================ THE BOY — little village boy, the Lord in disguise (≈1.1 m)
// pose({ lid, look, divine 0..1, pose:'stand'|'bowl'|'fan', phase })
export function boy3d(o = {}) {
  const m = mats(), S = m.skinB, root = new THREE.Group();
  const { g } = humanBody({ h: 1.1, skin: S, chest: .9 }); root.add(g);
  g.scale.set(1.05, .98, 1.05);
  // dhoti (pitambara) + red sash
  const dh = lathe([[0, .3], [.135, .3], [.145, .34], [.13, .5], [.115, .64], [.105, .67], [0, .67]], m.yellowSilk); dh.scale.z = .82; g.add(dh);
  const db = mesh(new THREE.TorusGeometry(.142, .008, 8, 48), m.red); db.rotation.x = Math.PI / 2; db.scale.y = .82; db.position.y = .315; g.add(db);
  const sash = mesh(new THREE.TorusGeometry(.112, .02, 10, 48), m.redSilk); sash.rotation.x = Math.PI / 2; sash.scale.y = .8; sash.position.y = .66; g.add(sash);
  g.add(limb(V(.06, .66, .085), V(.08, .5, .1), .016, m.redSilk));
  // head (big, childlike)
  const head = new THREE.Group(); head.position.set(0, 1.0, .01); g.add(head);
  head.add(sph(.118, S, 1, 1.05, .98));
  [-1, 1].forEach(sx => head.add(at(sph(.028, S, .45, 1, .7), sx * .115, -.01, 0)));
  head.add(at(sph(.014, S, 1.1, .85, 1), 0, -.03, .114));
  const eyes = [-1, 1].map(sx => { const e = eye(.03, 0x2a1808, S, { lid: .1 }); e.position.set(sx * .045, .01, .088); head.add(e); return e; });
  // divine eyes: red rings that grow over the boy's eyes
  const div = [-1, 1].map(sx => { const d = new THREE.Group(); d.position.set(sx * .045, .01, .121);
    const w = mesh(new THREE.CircleGeometry(.036, 32), new THREE.MeshBasicMaterial({ color: 0xfffaf0 }), false); d.add(w);
    const ring = mesh(new THREE.TorusGeometry(.036, .006, 10, 40), new THREE.MeshBasicMaterial({ color: 0xd8241c }), false); d.add(ring);
    d.add(at(mesh(new THREE.CircleGeometry(.016, 24), m.pupil, false), 0, 0, .002)); d.add(at(mesh(new THREE.CircleGeometry(.005, 12), m.white, false), .005, .005, .004));
    head.add(d); return d; });
  [-1, 1].forEach(sx => head.add(limb(V(sx * .022, .06, .108), V(sx * .068, .062, .095), .006, m.hairBlack)));
  const smile = tube([V(-.022, -.06, .108), V(0, -.068, .113), V(.022, -.06, .108)], .004, m.lips, false, 16); head.add(smile);
  // curly hair: clusters of spheres over the top and back
  const curls = new THREE.Group(); head.add(curls);
  const cap = sph(.124, m.hairBlack, 1, 1.02, 1); cap.position.y = .012; cap.scale.set(1, 1, .98); const capCut = new THREE.Group(); head.add(cap);
  cap.geometry = new THREE.SphereGeometry(.124, 32, 20, 0, Math.PI * 2, 0, Math.PI * .42); cap.rotation.x = -.35;
  for (let i = 0; i < 160; i++) { const u = Math.acos(1 - (i + .5) / 160 * 1.3), v = i * 2.39996; const y = Math.cos(u), r = Math.sin(u);
    const p = V(Math.cos(v) * r * .128, y * .132 + .012, Math.sin(v) * r * .126); if (p.z > .05 && p.y < .07) continue;
    curls.add(at(sph(.017 + (i % 3) * .003, m.hairBlack, 1, 1, 1, 12), p.x, p.y, p.z)); }
  const band = mesh(new THREE.TorusGeometry(.124, .007, 8, 48, Math.PI * 1.1), m.gold); band.rotation.set(-.25, 0, Math.PI * -.05); band.position.set(0, .06, .01); head.add(band);
  // peacock feather
  const fth = new THREE.Group(); fth.position.set(.05, .15, -.02); fth.rotation.z = -.4; head.add(fth);
  fth.add(limb(V(0, 0, 0), V(0, .2, 0), .003, m.goldDark));
  const vane = sph(.04, m.peacockG, .6, 1.3, .15); vane.position.y = .19; fth.add(vane);
  fth.add(at(sph(.022, m.peacockB, .7, 1, .2), 0, .2, .006)); fth.add(at(sph(.013, m.peacockY, .7, 1, .2), 0, .2, .01)); fth.add(at(sph(.006, m.pupil, .7, 1, .2), 0, .2, .013));
  // tilak
  head.add(at(mesh(new THREE.ConeGeometry(.007, .03, 12), m.tilak, false), 0, .07, .113)); head.add(at(sph(.005, m.kumkum), 0, .06, .118));
  g.add(beads([...Array(13)].map((_, i) => { const a = i / 12 * Math.PI * 2; return V(Math.sin(a) * .05, .9 + Math.cos(a) * .01 - (Math.cos(a) > 0 ? .012 : 0), Math.cos(a) * .045); }), 26, .006, m.bead, { closed: true }));
  // glow for the reveal
  const glow = new THREE.PointLight(0xffb040, 0, 2, 2); glow.position.set(0, 1.3, -.4); root.add(glow);
  let arms = new THREE.Group(); g.add(arms); let cur = null, props = new THREE.Group(); g.add(props);
  const buildArms = (p, ph = 0) => {
    g.remove(arms); arms = new THREE.Group(); g.add(arms); g.remove(props); props = new THREE.Group(); g.add(props);
    const L = V(.12, .87, 0), R = V(-.12, .87, 0), r = .026;
    if (p === 'bowl') { arm(arms, L, V(.15, .72, .06), V(.05, .76, .17), r, S); arm(arms, R, V(-.16, .74, .06), V(-.06, .8, .2), r, S, 'fist');
      const bowl = mesh(new THREE.SphereGeometry(.07, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), m.brass); bowl.position.set(.02, .79, .2); props.add(bowl);
      const rice = mesh(new THREE.CircleGeometry(.066, 24), m.jasmine); rice.rotation.x = -Math.PI / 2; rice.position.set(.02, .785, .2); props.add(rice); }
    else if (p === 'fan') { const sw = Math.sin(ph * Math.PI * 2) * .12; arm(arms, R, V(-.14, .7, 0), V(-.14, .56, .04), r, S); const hl = arm(arms, L, V(.2, .9, .05), V(.18 + sw * .3, 1.06, .1), r, S, 'fist');
      const fan = new THREE.Group(); fan.position.set(.18 + sw * .3, 1.08, .1); fan.rotation.z = sw * 2; props.add(fan);
      fan.add(limb(V(0, 0, 0), V(0, .12, 0), .006, m.goldDark)); const leaf = sph(.1, new THREE.MeshPhysicalMaterial({ color: 0xd8b060, roughness: .8, side: THREE.DoubleSide }), 1, 1.1, .08); leaf.position.y = .2; fan.add(leaf); }
    else { arm(arms, R, V(-.14, .7, 0), V(-.14, .56, .04), r, S); arm(arms, L, V(.14, .7, 0), V(.14, .56, .04), r, S); }
  };
  root.pose = (p = {}) => {
    const ps = p.pose || 'stand'; if (ps !== cur || ps === 'fan') { cur = ps; buildArms(ps, p.phase || 0); }
    eyes.forEach(e => { e.setLid(p.lid ?? .1); if (p.look) e.look(...p.look); });
    const d = p.divine || 0; div.forEach(x => { x.visible = d > .01; x.scale.setScalar(.4 + d * .6); });
    glow.intensity = d * 1.2; head.rotation.set(p.nod || 0, p.turn || 0, p.tilt || 0);
  };
  root.head = head; root.pose(o);
  return root;
}
