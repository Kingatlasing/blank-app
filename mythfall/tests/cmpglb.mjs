import { loadGLB } from '/home/claude/mythfall-build/test/glb.mjs';
import * as THREE from 'three';
for (const f of process.argv.slice(2)) { for (const dir of ['/tmp/glbbak/', '/home/claude/blank-app/mythfall/assets/models/']) {
  const g = await loadGLB(dir + f); let sk = 0, mesh = 0, names = new Set(); g.scene.traverse(o => { if (o.isSkinnedMesh) sk++; if (o.isMesh) mesh++; if (o.name) names.add(o.name); });
  const b = new THREE.Box3().setFromObject(g.scene); const bad = g.animations.reduce((n, a) => n + a.tracks.filter(t => !g.scene.getObjectByName(t.name.split('.')[0])).length, 0);
  console.log(f.padEnd(20), dir.includes('bak') ? 'before' : 'after ', 'skinned', sk, 'meshes', mesh, 'names', names.size, 'anims', g.animations.length, 'unbound tracks', bad, 'size', b.getSize(new THREE.Vector3()).toArray().map(v => v.toFixed(2)).join('x'));
} }
