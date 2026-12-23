import * as THREE from 'three';
import { loadGLB } from './glb.mjs';
const g = await loadGLB(process.argv[2]); const sc=g.scene; sc.updateMatrixWorld(true);
const cam = new THREE.PerspectiveCamera(30,1,0.05,100); cam.position.set(5,3,8); cam.lookAt(0,1.4,0); cam.updateMatrixWorld(true);
let front=0, back=0, clip=0;
sc.traverse(m=>{ if(!m.isMesh) return; m.skeleton?.update(); const p=m.geometry.attributes.position, idx=m.geometry.index.array; for(let t=0;t<idx.length;t+=3){ const w=[]; for(let j=0;j<3;j++){ const v=new THREE.Vector3().fromBufferAttribute(p,idx[t+j]); m.applyBoneTransform(idx[t+j],v); v.applyMatrix4(m.matrixWorld); w.push(v);} const n=new THREE.Vector3().subVectors(w[1],w[0]).cross(new THREE.Vector3().subVectors(w[2],w[0])); if(n.dot(cam.position.clone().sub(w[0]))<0) back++; else front++; } });
console.log({front,back});
