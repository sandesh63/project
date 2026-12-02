// Character test: the 3D cast in a lamp-lit temple hall. t picks the camera (stills at several angles).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/RoomEnvironment.js';
import { deity3d, madhav3d, boy3d, mats } from '../chars3d.js';
export const DURATION = 6;
export function lampStand(m) { const g = new THREE.Group();
  const l = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [.22, 0], [.2, .04], [.06, .08], [.04, .9], [.07, .95], [.04, 1.0], [.03, 1.2], [.18, 1.24], [.2, 1.28], [0, 1.27]].map(([r, y]) => new THREE.Vector2(r, y)), 32), m.brass); l.castShadow = true; g.add(l);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const f = new THREE.Mesh(new THREE.SphereGeometry(.025, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffd27a })); f.scale.y = 2; f.position.set(Math.sin(a) * .17, 1.33, Math.cos(a) * .17); g.add(f); }
  const pl = new THREE.PointLight(0xffa040, 6, 6, 1.6); pl.position.y = 1.45; pl.castShadow = false; g.add(pl); return g; }
export async function setup({ THREE: T, renderer, w, h }) {
  const scene = new THREE.Scene(), m = mats();
  const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .45;
  scene.background = new THREE.Color(0x2a1012); scene.fog = new THREE.Fog(0x2a1012, 7, 16);
  const cam = new THREE.PerspectiveCamera(32, w / h, .1, 100);
  scene.add(new THREE.HemisphereLight(0xffe2c0, 0x3a1a10, .35));
  const key = new THREE.DirectionalLight(0xffd9a8, 3.2); key.position.set(-3, 5, 5); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -4, right: 4, top: 4, bottom: -2 }); key.shadow.bias = -.0004; key.shadow.radius = 4; scene.add(key);
  const rim = new THREE.DirectionalLight(0x9fc0ff, 2.4); rim.position.set(3, 3, -4); scene.add(rim);
  // floor: polished stone, back wall with pillars
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshPhysicalMaterial({ color: 0x7a4a30, roughness: .35, clearcoat: .5 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshStandardMaterial({ color: 0x5a2420, roughness: .9 })); wall.position.set(0, 6, -3.5); wall.receiveShadow = true; scene.add(wall);
  for (let i = -3; i <= 3; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(.22, .26, 6, 24), new THREE.MeshStandardMaterial({ color: 0xc8a070, roughness: .7 })); p.position.set(i * 1.6, 3, -3); p.castShadow = p.receiveShadow = true; scene.add(p); }
  const B = deity3d('balabhadra'), Su = deity3d('subhadra'), Ja = deity3d('jagannath');
  B.position.set(-2.3, 0, -1.4); Su.position.set(-1.2, 0, -1.4); Ja.position.set(0, 0, -1.4); [B, Su, Ja].forEach(d => { d.scale.setScalar(.8); scene.add(d); });
  const Md = madhav3d({ pose: 'anjali' }); Md.position.set(1.2, 0, -.6); Md.rotation.y = -.25; scene.add(Md);
  const By = boy3d({ pose: 'bowl' }); By.position.set(2.1, 0, -.5); By.rotation.y = -.35; scene.add(By);
  [-3.2, 3.1].forEach(x => { const l = lampStand(m); l.position.set(x, 0, -.4); scene.add(l); });
  return { scene, cam, Ja, Md, By };
}
const SHOTS = [
  { pos: [.1, 1.5, 7.6], tgt: [.1, 1.0, -1] },          // 0 wide lineup
  { pos: [-.2, 1.9, 1.6], tgt: [0, 1.75, -1.4] },     // 1 Jagannath close
  { pos: [1.0, 1.62, .6], tgt: [1.2, 1.55, -.6] },    // 2 Madhavdas close
  { pos: [1.85, 1.05, .45], tgt: [2.1, 1.0, -.5] },   // 3 boy close
  { pos: [2.8, 1.4, 3.5], tgt: [.6, 1.1, -.8] },      // 4 three-quarter angle
  { pos: [1.85, 1.05, .45], tgt: [2.1, 1.0, -.5], divine: 1 }, // 5 boy divine
];
export function frame({ renderer }, st, t) {
  const s = SHOTS[Math.min(SHOTS.length - 1, Math.floor(t))];
  st.cam.position.set(...s.pos); st.cam.lookAt(...s.tgt);
  st.By.pose({ pose: 'bowl', divine: s.divine || 0, look: [0, 0] });
  st.Md.pose({ pose: 'anjali', lid: .35, look: [.3, 0] });
  renderer.render(st.scene, st.cam);
}
