import * as THREE from 'three';
import { loadGLB } from './glb.mjs';
import { Canvas, drawObject } from './raster.mjs';
const dir = process.argv[2]; const names = process.argv[3].split(','); const out = process.argv[4];
const CW = 200, CH = 220, perRow = Math.min(names.length, 8); const rows = Math.ceil(names.length / perRow);
const cv = new Canvas(CW * perRow, CH * rows);
for (let i = 0; i < names.length; i++) {
  const g = await loadGLB(`${dir}/${names[i]}.glb`); const sc = g.scene;
  // pose: idle-ish clip if any
  const clip = g.animations.find(a => /idle/i.test(a.name) && !/gun|eat|head|sword|neutral|attacking/i.test(a.name)) || g.animations.find(a => /fly|walk/i.test(a.name)) || g.animations[0];
  if (clip) { const m = new THREE.AnimationMixer(sc); m.clipAction(clip).play(); m.update(0.3); }
  sc.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(sc, true); const size = box.getSize(new THREE.Vector3()); const c = box.getCenter(new THREE.Vector3());
  const r = Math.max(size.x, size.y, size.z); const cam = new THREE.PerspectiveCamera(30, CW / CH, r * 0.01, r * 20);
  cam.position.set(c.x + r * 1.3, c.y + r * 0.7, c.z + r * 1.9); cam.lookAt(c); cam.updateProjectionMatrix();
  drawObject(cv, sc, cam, [(i % perRow) * CW, Math.floor(i / perRow) * CH, CW, CH]);
  console.log(names[i].padEnd(18), 'size', size.toArray().map(v => v.toFixed(2)).join(' x '), 'clip', clip?.name, 'meshes', (() => { let n = 0; sc.traverse(o => { if (o.isMesh) n++; }); return n; })());
}
cv.save(out);
