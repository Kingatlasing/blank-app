import * as THREE from 'three'; import fs from 'fs'; import { loadGLB } from './glb.mjs'; import { Canvas, drawObject } from './raster.mjs';
const [out, ...files] = process.argv.slice(2); const S = 200; const cv = new Canvas(S * files.length, S);
let i = 0; for (const f of files) { const g = await loadGLB(f); const clip = g.animations.find(a => /Idle$/.test(a.name)) || g.animations[0]; const mx = new THREE.AnimationMixer(g.scene); if (clip) { mx.clipAction(clip).play(); mx.update(0.3); }
  const holder = new THREE.Group(); holder.add(g.scene); holder.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(holder, true); const c = b.getCenter(new THREE.Vector3()); const r = b.getSize(new THREE.Vector3()).length() * 0.5;
  const cam = new THREE.PerspectiveCamera(28, 1, r * 0.01, r * 30); cam.position.copy(c).add(new THREE.Vector3(0.55, 0.35, 1.8).normalize().multiplyScalar(r / Math.tan(14 * Math.PI / 180))); cam.lookAt(c); cam.updateProjectionMatrix();
  drawObject(cv, holder, cam, [i * S, 0, S, S]); i++; }
cv.save(out, false); console.log('ok');
