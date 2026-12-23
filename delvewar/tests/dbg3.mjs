import * as THREE from 'three';
import { loadGLB } from './glb.mjs';
import { Canvas, drawObject } from './raster.mjs';
const g = await loadGLB(process.argv[2]); const sc=g.scene;
const cv=new Canvas(600,220);
const cams=(r)=>{const cam=new THREE.PerspectiveCamera(30,200/220,0.05,100); cam.position.set(4,3,7); cam.lookAt(0,1.3,0); return cam;};
sc.updateMatrixWorld(true);
drawObject(cv, sc, cams(), [0,0,200,220]);
// raw positions no skin
sc.traverse(m=>{ if(m.isSkinnedMesh){ m.__b=m.applyBoneTransform; m.applyBoneTransform=(i,v)=>v; }});
drawObject(cv, sc, cams(), [200,0,200,220]);
sc.traverse(m=>{ if(m.isSkinnedMesh){ m.applyBoneTransform=m.__b; }});
const mx=new THREE.AnimationMixer(sc); mx.clipAction(g.animations.find(a=>/\|Idle$/.test(a.name))).play(); mx.update(0.3); sc.updateMatrixWorld(true);
drawObject(cv, sc, cams(), [400,0,200,220]);
cv.save('/tmp/d3.png');
sc.traverse(m=>{ if(m.isSkinnedMesh){ const sw=m.geometry.attributes.skinWeight, si=m.geometry.attributes.skinIndex; console.log(m.name,'sw',sw.array.constructor.name,sw.normalized,'si',si.array.constructor.name, 'bones', m.skeleton.bones.length, [0,1,2].map(i=>[si.getX(i),si.getY(i),sw.getX(i).toFixed(2),sw.getY(i).toFixed(2)])); }});
