import * as THREE from 'three';
import { loadGLB } from './glb.mjs';
const g = await loadGLB(process.argv[2]); const sc=g.scene; sc.updateMatrixWorld(true);
sc.traverse(m=>{ if(!m.isSkinnedMesh) return; m.skeleton.update(); const p=m.geometry.attributes.position; const b=new THREE.Box3(); let nan=0; const si=m.geometry.attributes.skinIndex, sw=m.geometry.attributes.skinWeight; let wsum=[1e9,-1e9];
 for(let i=0;i<p.count;i++){ const v=new THREE.Vector3().fromBufferAttribute(p,i); m.applyBoneTransform(i,v); v.applyMatrix4(m.matrixWorld); if(isNaN(v.x)) nan++; else b.expandByPoint(v); const s=sw.getX(i)+sw.getY(i)+sw.getZ(i)+sw.getW(i); wsum[0]=Math.min(wsum[0],s); wsum[1]=Math.max(wsum[1],s);} 
 console.log(m.name, 'nan',nan, b.min.toArray().map(x=>x.toFixed(2)), b.max.toArray().map(x=>x.toFixed(2)), 'wsum', wsum.map(x=>x.toFixed(2)), 'maxIdx', Math.max(...si.array)); });
