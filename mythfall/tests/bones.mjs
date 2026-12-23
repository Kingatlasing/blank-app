import { loadGLB } from './glb.mjs';
for (const f of process.argv.slice(2)) { const g = await loadGLB(f); const names = []; g.scene.traverse(o => { if (o.isBone && /hand|wrist|fist|palm|index/i.test(o.name)) names.push(o.name); if (o.isMesh && !o.isSkinnedMesh) names.push('mesh:' + o.name); }); console.log(f.split('/').pop(), names.slice(0, 14).join(' ')); }
