import { loadGLB } from './glb.mjs'; import fs from 'fs';
const dir=process.argv[2];
for (const n of process.argv[3].split(',')) { const g=await loadGLB(`${dir}/${n}.glb`); console.log(n.padEnd(14), (fs.statSync(`${dir}/${n}.glb`).size/1024|0)+'K', g.animations.map(a=>a.name.replace('CharacterArmature|','')+':'+a.duration.toFixed(1)).join(' ')); }
