import * as THREE from 'three';
import { loadGLB } from './glb.mjs';
const g = await loadGLB(process.argv[2]);
g.scene.updateMatrixWorld(true);
g.scene.traverse(o => { if (o.isMesh) { const p=o.geometry.attributes.position; console.log(o.type, o.name, 'v', p.count, 'norm', p.normalized, p.array.constructor.name, 'side', o.material.side, 'mat', o.material.type, o.material.color?.getHexString(), 'vc', !!o.geometry.attributes.color, 'det', o.matrixWorld.determinant().toFixed(3), o.isSkinnedMesh ? 'bindDet '+o.bindMatrix.determinant().toFixed(3) : ''); } });
const box = new THREE.Box3().setFromObject(g.scene, true); console.log(box.min.toArray(), box.max.toArray());
