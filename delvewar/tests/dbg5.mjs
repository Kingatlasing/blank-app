import * as THREE from 'three';
import { loadGLB } from './glb.mjs';
import { Canvas } from './raster.mjs';
const g = await loadGLB(process.argv[2]); const sc=g.scene; sc.updateMatrixWorld(true);
const cam=new THREE.PerspectiveCamera(30,1,0.05,100); cam.position.set(4,3,7); cam.lookAt(0,1.3,0); cam.updateMatrixWorld(true); cam.updateProjectionMatrix();
const vp=new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
const cv=new Canvas(300,300); let drawn=0, zc=0;
sc.traverse(m=>{ if(m.name!=='Demon_1') return; m.skeleton.update(); const p=m.geometry.attributes.position, idx=m.geometry.index.array;
 for(let t=0;t<idx.length;t+=3){ const ss=[]; for(let j=0;j<3;j++){ const v=new THREE.Vector3().fromBufferAttribute(p,idx[t+j]); m.applyBoneTransform(idx[t+j],v); v.applyMatrix4(m.matrixWorld); const s=v.applyMatrix4(vp); ss.push([(s.x+1)/2*300,(1-s.y)/2*300,s.z]); }
 if(ss.some(s=>s[2]<-1||s[2]>1)){zc++;continue;} drawn++; cv.tri(ss,[200,40,40]); }});
console.log({drawn,zc}); cv.save('/tmp/d5.png');
