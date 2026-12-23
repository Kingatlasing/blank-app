import * as THREE from 'three'; import { loadGLB } from './glb.mjs';
for (const f of process.argv.slice(2)) { const g = await loadGLB(f); const b = new THREE.Box3().setFromObject(g.scene); console.log(f.split('/').pop(), 'h', b.getSize(new THREE.Vector3()).y.toFixed(2), '|', g.animations.map(a => a.name.replace(/^.*\|/, '')).join(',')); }
