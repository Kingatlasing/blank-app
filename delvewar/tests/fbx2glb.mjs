// Convert a Quaternius FBX (with its animations) to GLB using three.js's own loader and exporter.
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import fs from 'fs';
globalThis.FileReader ??= class { readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend?.(); }); } readAsDataURL(b) { b.arrayBuffer().then(r => { this.result = 'data:application/octet-stream;base64,' + Buffer.from(r).toString('base64'); this.onloadend?.(); }); } };
globalThis.self ??= globalThis; globalThis.window ??= globalThis; globalThis.document ??= { createElementNS: () => ({ style: {} }), createElement: () => ({ getContext: () => null, style: {} }) };
const [inp, out, scale = '1'] = process.argv.slice(2);
const buf = fs.readFileSync(inp); const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
const obj = new FBXLoader().parse(ab, ''); obj.scale.multiplyScalar(+scale);
obj.traverse(o => { if (o.isMesh || o.isSkinnedMesh) { const ms = [].concat(o.material).map(m => { const n = new THREE.MeshStandardMaterial({ color: m.color || 0xffffff, roughness: 0.8, metalness: 0, name: m.name, flatShading: true }); return n; }); o.material = ms.length > 1 ? ms : ms[0]; } });
const b = new THREE.Box3().setFromObject(obj); console.log(inp.split('/').pop(), 'size', b.getSize(new THREE.Vector3()).toArray().map(v => v.toFixed(2)).join(' x '), 'anims', obj.animations.map(a => a.name + ':' + a.duration.toFixed(2)).join(', '));
const glb = await new GLTFExporter().parseAsync(obj, { binary: true, animations: obj.animations });
fs.writeFileSync(out, Buffer.from(glb)); console.log('wrote', out, (fs.statSync(out).size / 1024 | 0) + 'K');
