// 6 s camera test: crane down from the fan crown, glide past the deities to Madhavdas and the boy, whose eyes turn divine.
import * as THREE from 'three';
import { setup as base } from './cast3d.js';
export const DURATION = 6;
export const setup = base;
const ease = (t) => t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const path = new THREE.CatmullRomCurve3([V(-1.2, 2.6, 2.4), V(-.2, 1.9, 1.7), V(.9, 1.6, 1.4), V(2.0, 1.2, 1.1), V(2.3, 1.05, .55)]);
const look = new THREE.CatmullRomCurve3([V(0, 2.1, -1.4), V(0, 1.6, -1.4), V(1.2, 1.5, -.6), V(2.1, 1.05, -.5), V(2.1, 1.0, -.5)]);
function V(x, y, z) { return new THREE.Vector3(x, y, z); }
export function frame({ renderer }, st, t) {
  const u = ease(Math.min(1, t / 5.4));
  st.cam.position.copy(path.getPointAt(u)); st.cam.lookAt(look.getPointAt(u));
  const d = Math.min(1, Math.max(0, (t - 4.6) / .8));
  st.By.pose({ pose: 'bowl', divine: d, look: [-.3, 0], lid: ((t % 4) < .12) ? 1 : .1 });
  st.Md.pose({ pose: 'anjali', lid: ((t + 1.3) % 3.7) < .12 ? 1 : .35, look: [.3, 0], nod: Math.sin(t * 1.3) * .03 });
  st.Ja.pose({ smile: Math.min(1, Math.max(0, (t - 1) / 1.2)) });
  renderer.render(st.scene, st.cam);
}
