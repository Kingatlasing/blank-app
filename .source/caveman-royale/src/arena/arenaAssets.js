// Coliseum assets, loaded the first time the coliseum is opened. Every 3D model is a free Meshy community
// model (CC0, see ASSETS.md), shrunk for the game. Static models (the amphitheatre, gates, props, gear) are
// used as they come; the beasts, spectators and the emperor were auto-rigged in Blender by tools/rig/*.py:
// the beasts carry hand-keyed walk/run/idle/attack/death clips, the spectators are baked into seated poses.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const M = 'assets/arena/meshy/', R = 'assets/arena/rig/';
export const BUILD = ['colosseum', 'arch', 'portcullis', 'gate', 'trapdoor', 'flag', 'standard', 'torch', 'trireme', 'net', 'column',
  'statue', 'legionary', 'helm_thraex', 'caesar_stand', 'caesar_wave', 'caesar_salute'];
// Gear: per-model fix so every weapon has its tip at +Y (edge across X), shields face +Z and helmets look +Z.
export const GEAR = {
  gladius: { rot: [0, 0, Math.PI] }, pugio: { rot: [0, 0, Math.PI] }, sica: { rot: [0, 0, Math.PI / 2] }, club: { align: true },
  trident: {}, spear: {}, scutum: {}, scutum2: {}, parma: {}, parmula: {}, helm_murmillo: {}, helm_secutor: {},
};
export const CROWD = ['m_sit', 'm_cheer', 'm_point', 'm_wave', 'f_sit', 'f_cheer', 'f_point', 'f_wave'];
export const BEASTS = ['lion', 'bull', 'boar', 'bear', 'wolf'];
// Meshy nature models shared with the islands (public/assets/meshy/nature, M_<kind>_<name>__h<height>.glb).
// Missing files are skipped, so the hunt still runs with whatever is there.
export const NATURE = [];

export const AA = { build: {}, gear: {}, beasts: {}, crowd: {}, nature: {}, seats: [], loaded: false };

let loading = null;
export function loadArenaAssets(onProgress) {
  if (AA.loaded) return Promise.resolve();
  if (loading) return loading;
  const manager = new THREE.LoadingManager();
  manager.onProgress = (url, n, total) => onProgress?.(n / total, url);
  const L = new GLTFLoader(manager);
  const jobs = [];
  const lite = matchMedia('(pointer: coarse)').matches || innerWidth * devicePixelRatio < 1300;
  for (const n of BUILD) jobs.push(L.loadAsync(`${M}${n === 'colosseum' && lite ? 'colosseum_lite' : n}.glb`).then((g) => { AA.build[n] = bake(g.scene, { recenter: n !== 'colosseum' }); }));
  for (const n of CROWD) jobs.push(L.loadAsync(`${M}${n}.glb`).then((g) => { AA.crowd[n] = bake(g.scene, { recenter: false, doubleSide: true }); }));
  for (const [n, fix] of Object.entries(GEAR)) jobs.push(L.loadAsync(`${M}${n}.glb`).then((g) => { AA.gear[n] = prop(g.scene, fix); }));
  for (const n of BEASTS) jobs.push(L.loadAsync(`${R}${n}.glb`).then((g) => { AA.beasts[n] = beast(g); }));
  // seat spots on the amphitheatre's terraces (raycast once offline from the model, see tools/rig/README)
  jobs.push(fetch('assets/arena/seats.json').then((r) => r.json()).then((a) => { AA.seats = a; }).catch(() => { AA.seats = []; }));
  for (const f of NATURE) {
    const h = +(/__h([\d.]+)/.exec(f)?.[1] || 0);
    jobs.push(L.loadAsync(`assets/meshy/nature/${f}`).then((g) => { const b = bake(g.scene, { recenter: true }); b.height = h || b.size.y; AA.nature[f] = b; }).catch(() => {}));
  }
  loading = Promise.all(jobs).then(() => { AA.loaded = true; });
  return loading;
}

// Meshy exports are PBR with metal maps; the arena has no environment map, so metal would render black.
// Keep the colour, normal and roughness detail, drop the metalness.
function matte(m, doubleSide = false) {
  const out = new THREE.MeshStandardMaterial({
    name: m.name, map: m.map || null, color: m.color ? m.color.clone() : new THREE.Color(0xffffff), normalMap: m.normalMap || null,
    roughness: 0.85, metalness: 0, side: doubleSide ? THREE.DoubleSide : m.side, transparent: m.transparent, alphaTest: m.alphaTest,
  });
  if (out.map) out.map.colorSpace = THREE.SRGBColorSpace;
  else out.color.multiplyScalar(0.62); // untextured (the trident): dull steel instead of bright white
  return out;
}

// Bake a static model into model-space geometries, one per material. Returns { parts:[{geometry, material, name}], box, size }.
// recenter: centre on x/z and stand it on y = 0.
function bake(obj, { recenter = true, doubleSide = false } = {}) {
  obj.updateMatrixWorld(true);
  const parts = [];
  const box = new THREE.Box3();
  obj.traverse((m) => {
    if (!m.isMesh) return;
    const g = m.geometry.clone();
    // quantized meshes (int16 positions, int8 normals) must be widened to floats before baking the node transform in
    for (const k of Object.keys(g.attributes)) {
      const at = g.attributes[k]; if (at.array instanceof Float32Array && !at.isInterleavedBufferAttribute) continue;
      const f = new Float32Array(at.count * at.itemSize);
      for (let i = 0; i < at.count; i++) for (let c = 0; c < at.itemSize; c++) f[i * at.itemSize + c] = at.getComponent(i, c);
      g.setAttribute(k, new THREE.BufferAttribute(f, at.itemSize));
    }
    g.applyMatrix4(m.matrixWorld);
    if (!g.attributes.normal) g.computeVertexNormals();
    g.computeBoundingBox(); box.union(g.boundingBox);
    for (const mat of [].concat(m.material)) parts.push({ geometry: g, material: matte(mat, doubleSide), name: mat.name || m.name });
  });
  if (recenter) {
    const c = box.getCenter(new THREE.Vector3());
    const geos = new Set(parts.map((p) => p.geometry));
    for (const g of geos) g.translate(-c.x, -box.min.y, -c.z);
    box.translate(new THREE.Vector3(-c.x, -box.min.y, -c.z));
  }
  for (const p of parts) { p.geometry.computeBoundingBox(); p.geometry.computeBoundingSphere(); }
  return { parts, box, size: box.getSize(new THREE.Vector3()) };
}

// Weapons, shields, helmets: a centred group in the game's gear frame. userData.size = extents.
function prop(obj, fix = {}) {
  obj.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true;
    const metal = /blade|sword|dagger|spear|trident|iron|steel|helm/i.test(o.name + (o.material?.name || ''));
    o.material = [].concat(o.material).map((m) => { const c = matte(m); c.roughness = metal ? 0.5 : 0.8; return c; });
    if (o.material.length === 1) o.material = o.material[0];
  });
  const inner = new THREE.Group(); inner.add(obj);
  if (fix.rot) inner.rotation.set(...fix.rot);
  if (fix.align) inner.quaternion.copy(alignLongAxis(obj));
  inner.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(inner);
  const wrap = new THREE.Group();
  inner.position.sub(box.getCenter(new THREE.Vector3()));
  wrap.add(inner);
  wrap.userData.size = box.getSize(new THREE.Vector3());
  return wrap;
}
// Rotation that turns a model's longest principal axis to +Y (keeping whichever end is already higher on top).
function alignLongAxis(obj) {
  obj.updateMatrixWorld(true);
  const pts = []; const v = new THREE.Vector3();
  obj.traverse((m) => { if (!m.isMesh) return; const p = m.geometry.attributes.position; const step = Math.max(1, Math.floor(p.count / 3000)); for (let i = 0; i < p.count; i += step) pts.push(v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).clone()); });
  const c = new THREE.Vector3(); for (const p of pts) c.add(p); c.divideScalar(pts.length);
  // power iteration on the covariance matrix
  let a = new THREE.Vector3(0.3, 1, 0.2).normalize();
  for (let it = 0; it < 30; it++) {
    const n = new THREE.Vector3();
    for (const p of pts) { const d = v.subVectors(p, c); n.addScaledVector(d, d.dot(a)); }
    a = n.normalize();
  }
  if (a.y < 0) a.negate();
  return new THREE.Quaternion().setFromUnitVectors(a, new THREE.Vector3(0, 1, 0));
}

// Animated beast: the scene and its clips (Walk, Run, Idle, Attack, Death).
function beast(gltf) {
  const obj = gltf.scene;
  const clips = {};
  for (const c of gltf.animations) clips[c.name] = c;
  obj.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true; o.frustumCulled = false;
      o.material = [].concat(o.material).map((m) => matte(m));
      if (o.material.length === 1) o.material = o.material[0];
    }
  });
  const box = new THREE.Box3().setFromObject(obj);
  return { scene: obj, clips, size: box.getSize(new THREE.Vector3()), box };
}

// Instance helper: a clone of a gear prop scaled so its longest side is `len` metres.
export function gearInstance(name, len, thin = 1) {
  const src = AA.gear[name]; if (!src) return new THREE.Group();
  const g = src.clone(true);
  g.traverse((o) => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone(); });
  const s = src.userData.size, k = len / Math.max(s.x, s.y, s.z); g.scale.set(k * thin, k, k * thin);
  return g;
}
// A plain mesh group of a baked build model (not instanced), scaled uniformly.
export function buildMesh(name, scale = 1, { shadow = true } = {}) {
  const g = new THREE.Group(); const src = AA.build[name]; if (!src) return g;
  for (const p of src.parts) { const m = new THREE.Mesh(p.geometry, p.material); m.castShadow = shadow; m.receiveShadow = true; g.add(m); }
  g.scale.setScalar(scale); return g;
}
