import * as THREE from 'three'; import { loadGLB } from './glb.mjs'; import { Canvas, drawObject } from './raster.mjs';
const D = '/home/claude/blank-app/mythfall/assets/models';
const combos = JSON.parse(process.argv[3]); const S = 260; const cv = new Canvas(S * combos.length, S); let i = 0;
for (const [model, weapon, clipRe, rx, ry, rz, px, py, pz, ws] of combos) {
  const g = await loadGLB(`${D}/${model}.glb`); const w = await loadGLB(`${D}/${weapon}.glb`);
  const clip = g.animations.find(a => new RegExp(clipRe).test(a.name)); const mx = new THREE.AnimationMixer(g.scene); if (clip) { mx.clipAction(clip).play(); mx.update(clip.duration * 0.3); }
  let bone = null; g.scene.traverse(o => { if (!bone && o.isBone && /WristR$|PalmR$/.test(o.name)) bone = o; });
  g.scene.updateMatrixWorld(true); const ws0 = new THREE.Vector3(); bone.getWorldScale(ws0);
  const hb = new THREE.Box3().setFromObject(g.scene, true); const H = hb.max.y - hb.min.y; const wb = new THREE.Box3().setFromObject(w.scene); const wsz = wb.getSize(new THREE.Vector3()); const L = Math.max(wsz.x, wsz.y, wsz.z); const wp = w.scene; wp.rotation.set(rx, ry, rz); wp.position.set(px, py, pz); wp.scale.setScalar(ws * H / L / ws0.x); bone.add(wp); console.log(model, weapon, 'H', H.toFixed(2), 'L', L.toFixed(2), 'axis', wsz.toArray().map(v=>v.toFixed(2)).join(' '));
  const holder = new THREE.Group(); holder.add(g.scene); holder.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g.scene, true); const c = b.getCenter(new THREE.Vector3()); const r = b.getSize(new THREE.Vector3()).length() * 0.5;
  const cam = new THREE.PerspectiveCamera(28, 1, r * 0.01, r * 30); cam.position.copy(c).add(new THREE.Vector3(0.9, 0.25, 1.4).normalize().multiplyScalar(r / Math.tan(14 * Math.PI / 180))); cam.lookAt(c); cam.updateProjectionMatrix();
  drawObject(cv, holder, cam, [i * S, 0, S, S]); i++;
}
cv.save(process.argv[2], false); console.log('ok');
