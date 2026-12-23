import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import fs from 'fs';
// images can't decode in node; give the loader a stub so models still load (textures come back blank)
globalThis.self ??= globalThis;
if (!globalThis.document) globalThis.document = { createElementNS: () => { const el = { style: {}, _l: {}, addEventListener(t, f) { (this._l[t] ||= []).push(f); }, removeEventListener() {}, set src(v) { setTimeout(() => (this._l.error || []).forEach(f => f({})), 0); } }; return el; } };
export async function loadGLB(path) {
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder); await MeshoptDecoder.ready;
  const buf = fs.readFileSync(path); const ab = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength);
  return await new Promise((res, rej) => loader.parse(ab, '', res, rej));
}
