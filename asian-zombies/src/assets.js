// Loading: every download retries, so a dropped connection never leaves the loading screen stuck.
import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
const A = 'assets/';
export const Z = { m: {}, crowd: {}, tex: {} };
let gltf, ktx;
const tl = new T.TextureLoader();
export function initLoaders(r) {
  ktx = new KTX2Loader().setTranscoderPath(A + 'basis/').setWorkerLimit(3).detectSupport(r);
  gltf = new GLTFLoader().setKTX2Loader(ktx).setMeshoptDecoder(MeshoptDecoder);
}
const wait = t => new Promise(r => setTimeout(r, t));
export async function retry(fn, n = 5) {
  for (let i = 0; ; i++) {
    let timer;
    try { return await Promise.race([fn(), new Promise((_, no) => { timer = setTimeout(() => no(Error('slow')), 30000); })]); }
    catch (e) { if (i >= n - 1) throw e; await wait(400 * (i + 1) ** 2); }
    finally { clearTimeout(timer); }
  }
}
const buf = async u => { const r = await fetch(u); if (!r.ok) throw Error(u + ' ' + r.status); return r.arrayBuffer(); };
const parse = b => new Promise((ok, no) => gltf.parse(b, '', ok, no));
export const model = name => retry(async () => {
  const g = await parse(await buf(`${A}m/${name}.glb`));
  g.scene.updateMatrixWorld(true);
  let mesh; g.scene.traverse(o => { if (o.isMesh && !mesh) mesh = o; });
  const geo = mesh.geometry.clone();
  // Quantised attributes can't take a float transform, so unpack positions and normals first.
  for (const k of ['position', 'normal']) {
    const a = geo.attributes[k]; if (!a) continue;
    const f = new Float32Array(a.count * 3);
    for (let i = 0; i < a.count; i++) { f[i * 3] = a.getX(i); f[i * 3 + 1] = a.getY(i); f[i * 3 + 2] = a.getZ(i); }
    geo.setAttribute(k, new T.BufferAttribute(f, 3));
  }
  geo.applyMatrix4(mesh.matrixWorld); geo.computeBoundingBox(); geo.computeBoundingSphere();
  return Z.m[name] = { geo, mat: mesh.material, box: geo.boundingBox };
});
export const crowd = name => retry(async () => {
  const [g, bin, meta] = await Promise.all([buf(`${A}crowd/${name}.glb`).then(parse), buf(`${A}crowd/${name}.bin`), buf(`${A}crowd/${name}.json`).then(b => JSON.parse(new TextDecoder().decode(b)))]);
  let mesh; g.scene.traverse(o => { if (o.isSkinnedMesh) mesh = o; });
  return Z.crowd[name] = { mesh, bin, meta };
});
export const tex = (name, srgb, file = name + '.ktx2') => retry(async () => {
  const t = await (file.endsWith('ktx2') ? ktx : tl).loadAsync(`${A}tex/${file}`);
  t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8;
  return Z.tex[name] = t;
});
export async function all(jobs, onStep) { let n = 0; onStep(0); await Promise.all(jobs.map(async j => { await j(); onStep(++n / jobs.length); })); }
