import * as THREE from 'three'; import fs from 'fs';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Canvas, drawObject } from './raster.mjs';
const buf = fs.readFileSync(process.argv[2]); const g = await new Promise((r, j) => new GLTFLoader().parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength), '', r, j));
const nodes = g.scene.children[0].children.length ? g.scene.children[0].children : g.scene.children; const CW = 180, CH = 180, per = 9; const cv = new Canvas(CW * per, CH * Math.ceil(nodes.length / per));
nodes.forEach((n, i) => { const holder = new THREE.Group(); const c = n.clone(); c.position.set(0, 0, 0); holder.add(c); holder.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(holder); const r = Math.max(...b.getSize(new THREE.Vector3()).toArray()); const ctr = b.getCenter(new THREE.Vector3()); const cam = new THREE.PerspectiveCamera(30, 1, r * 0.01, r * 20); cam.position.set(ctr.x + r * 1.4, ctr.y + r * 1.1, ctr.z + r * 1.9); cam.lookAt(ctr); cam.updateProjectionMatrix(); drawObject(cv, holder, cam, [(i % per) * CW, Math.floor(i / per) * CH, CW, CH]); });
cv.save(process.argv[3]); console.log(nodes.map(n => n.name).join(' '));
