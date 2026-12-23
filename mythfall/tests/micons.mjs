// Pictures of every unit, beast and champion, rendered from their downloaded models (no drawing).
import * as THREE from 'three'; import fs from 'fs';
import { loadGLB } from './glb.mjs'; import { Canvas, drawObject } from './raster.mjs';
import { UNITS, BEASTS, CHAMPS } from '../src/data.js';
const [lib, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true }); const S = 288;
const all = [...Object.entries(UNITS).map(([k, d]) => ['u_' + k, d]), ...Object.entries(BEASTS).map(([k, d]) => ['u_' + k, d]), ...Object.entries(CHAMPS).map(([k, d]) => ['ch_' + k, d])];
for (const [name, d] of all) {
  const g = await loadGLB(`${lib}/${d.model}.glb`); const clip = g.animations.find(a => /\|Idle$|Flying_Idle$/.test(a.name)) || g.animations[0]; const mx = new THREE.AnimationMixer(g.scene); if (clip) { mx.clipAction(clip).play(); mx.update(clip.duration * 0.25); }
  const holder = new THREE.Group(); holder.add(g.scene); holder.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(holder, true); const c = b.getCenter(new THREE.Vector3()); const r = b.getSize(new THREE.Vector3()).length() * 0.5;
  const cam = new THREE.PerspectiveCamera(28, 1, r * 0.01, r * 30); cam.position.copy(c).add(new THREE.Vector3(0.55, 0.35, 1.8).normalize().multiplyScalar(r / Math.tan(14 * Math.PI / 180))); cam.lookAt(c); cam.updateProjectionMatrix();
  const cv = new Canvas(S, S); drawObject(cv, holder, cam, [0, 0, S, S]); cv.save(`${out}/${name}.png`, true);
}
console.log('done', all.length);
