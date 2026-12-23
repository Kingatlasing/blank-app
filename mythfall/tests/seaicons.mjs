// Pictures for the sea goddess's and the Hollow God's powers, rendered from the downloaded Quaternius fish models (no drawing).
import * as THREE from 'three'; import { loadGLB } from './glb.mjs'; import { Canvas, drawObject } from './raster.mjs';
const D = '/home/claude/blank-app/mythfall/assets/models', out = '/home/claude/blank-app/mythfall/assets/art'; const S = 288;
for (const [key, model, dir, t] of [['tide', 'dolphin', [1.4, 0.5, 0.6], 0.3], ['whirl', 'manta_ray', [0.3, 1.6, 0.9], 0.5], ['kraken', 'whale', [1.2, 0.35, 1.0], 0.2], ['plague', 'slime_spiky', [0.8, 0.5, 1.4], 0.3], ['shadows', 'orc_brute', [0.6, 0.3, 1.6], 0.3], ['eclipse', 'dragon', [0.9, 0.6, 1.4], 0.3]]) {
  const g = await loadGLB(`${D}/${model}.glb`); const mx = new THREE.AnimationMixer(g.scene); const clip = g.animations[0]; if (clip) { mx.clipAction(clip).play(); mx.update(clip.duration * t); }
  const holder = new THREE.Group(); holder.add(g.scene); holder.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(holder, true); const c = b.getCenter(new THREE.Vector3()); const r = b.getSize(new THREE.Vector3()).length() * 0.5;
  const cam = new THREE.PerspectiveCamera(28, 1, r * 0.01, r * 30); cam.position.copy(c).add(new THREE.Vector3(...dir).normalize().multiplyScalar(r / Math.tan(14 * Math.PI / 180) * 0.85)); cam.lookAt(c); cam.updateProjectionMatrix();
  const cv = new Canvas(S, S); drawObject(cv, holder, cam, [0, 0, S, S]); cv.save(`${out}/power_${key}.png`, true); console.log(key);
}
