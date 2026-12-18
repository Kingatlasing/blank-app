// Coliseum assets, loaded the first time the coliseum is opened. Every model is a CC0 Quaternius asset
// (see ASSETS.md): modular dungeon pieces build the amphitheatre, posed background characters fill the seats,
// medieval weapons/shields/helmets equip the gladiators and the animal + dinosaur packs supply the beasts.
import * as THREE from 'three';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';

const BASE = 'assets/arena/';
export const BUILD = ['Arch', 'Column2', 'Wall_Modular', 'WallCover_Modular', 'Floor_Modular', 'Stairs_Modular', 'Banner', 'Banner_wall', 'Torch',
  'Trapdoor', 'Trapdoor_open', 'Trap_spikes', 'Statue_Horse', 'Pedestal', 'Pedestal2', 'Arch_Door', 'Arch_bars', 'Viking boat', 'Boat', 'Barrel', 'Crate', 'Vase', 'Woodfire'];
export const GEAR = ['Sword', 'Sword_2', 'Dagger_2', 'Spear', 'Shield_Round', 'Shield_Round_2', 'Shield_Heater', 'Shield_Heater_2',
  'K_Helmet1', 'K_Helmet2', 'K_Helmet3', 'K_ShortSword', 'K_Club', 'K_ShoulderPads'];
export const BEASTS = ['Wolf', 'Pig', 'Cow', 'Velociraptor', 'Trex', 'Triceratops'];
export const CROWD = ['Male_Sitting_Cheering', 'Female_Sitting_Cheering', 'Male_Sitting', 'Female_Sitting', 'Male_Standing_Waving', 'Male_Standing_Hips', 'Woman_Standing_Waving'];

// The dungeon kit is dark grey; the amphitheatre is travertine, so its stone is re-tinted warm and light.
const STONE = { Statue: 0x8a6a3a, Marble: 0xd8d0c0, Main: 0x8e1b1b, Wall_Dark: 0x9a8a6e, Wall_Medium: 0xb3a183, Wall_Highlights: 0xcdbd9b, Grey_Floor: 0xb8aa8c, DarkGrey_Floor: 0x9a8c70 };

export const AA = { build: {}, gear: {}, beasts: {}, crowd: {}, loaded: false };

let loading = null;
export function loadArenaAssets(onProgress) {
  if (AA.loaded) return Promise.resolve();
  if (loading) return loading;
  const manager = new THREE.LoadingManager();
  manager.onProgress = (url, n, total) => onProgress?.(n / total, url);
  const L = new FBXLoader(manager);
  const enc = (s) => encodeURIComponent(s);
  const jobs = [];
  for (const n of BUILD) jobs.push(L.loadAsync(`${BASE}build/${enc(n)}.fbx`).then((o) => { AA.build[n] = bake(o, true, n === 'Statue_Horse' || n === 'Vase'); }));
  for (const n of GEAR) jobs.push(L.loadAsync(`${BASE}gear/${enc(n)}.fbx`).then((o) => { AA.gear[n] = prop(o); }));
  for (const n of CROWD) jobs.push(L.loadAsync(`${BASE}crowd/${enc(n)}.fbx`).then((o) => { AA.crowd[n] = bake(o, false); }));
  for (const n of BEASTS) jobs.push(L.loadAsync(`${BASE}beasts/${enc(n)}.fbx`).then((o) => { AA.beasts[n] = beast(o); }));
  loading = Promise.all(jobs).then(() => { AA.loaded = true; });
  return loading;
}

// Bake a static model into metre-scale geometries, one per material (the kit's meshes have hundreds of
// material groups, which would be hundreds of draw calls each). Returns { parts:[{geometry, material, name}], box }.
function bake(obj, stone, recenter = false) {
  obj.updateMatrixWorld(true);
  const byMat = new Map();
  const scale = new THREE.Matrix4().makeScale(0.01, 0.01, 0.01);
  obj.traverse((m) => {
    if (!m.isMesh) return;
    const mats = [].concat(m.material);
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    if (m.isSkinnedMesh) bakeSkin(m, g);
    g.applyMatrix4(m.matrixWorld);
    g.applyMatrix4(scale);
    const groups = g.groups.length ? g.groups : [{ start: 0, count: g.attributes.position.count, materialIndex: 0 }];
    for (const gr of groups) {
      const mat = mats[gr.materialIndex] || mats[0];
      const key = mat.name || 'm' + gr.materialIndex;
      if (!byMat.has(key)) byMat.set(key, { mat, pos: [], nrm: [] });
      const e = byMat.get(key);
      const P = g.attributes.position.array, N = g.attributes.normal?.array;
      e.pos.push(P.subarray(gr.start * 3, (gr.start + gr.count) * 3));
      if (N) e.nrm.push(N.subarray(gr.start * 3, (gr.start + gr.count) * 3));
    }
  });
  const parts = [];
  const box = new THREE.Box3();
  for (const [name, e] of byMat) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(concat(e.pos), 3));
    if (e.nrm.length === e.pos.length) geo.setAttribute('normal', new THREE.BufferAttribute(concat(e.nrm), 3));
    else geo.computeVertexNormals();
    geo.computeBoundingBox(); geo.computeBoundingSphere();
    box.union(geo.boundingBox);
    const col = stone && STONE[name] != null ? new THREE.Color(STONE[name]) : e.mat.color.clone();
    const material = new THREE.MeshStandardMaterial({ color: col, roughness: 0.9, metalness: 0, name, side: e.mat.side, flatShading: false });
    parts.push({ geometry: geo, material, name });
  }
  if (recenter) {
    const c = box.getCenter(new THREE.Vector3());
    for (const p of parts) { p.geometry.translate(-c.x, 0, -c.z); p.geometry.computeBoundingBox(); p.geometry.computeBoundingSphere(); }
    box.translate(new THREE.Vector3(-c.x, 0, -c.z));
  }
  return { parts, box, size: box.getSize(new THREE.Vector3()) };
}
function concat(list) {
  let n = 0; for (const a of list) n += a.length;
  const out = new Float32Array(n); let o = 0; for (const a of list) { out.set(a, o); o += a.length; }
  return out;
}
// Posed characters are skinned: apply the pose once so they can be instanced as plain meshes.
function bakeSkin(m, g) {
  const v = new THREE.Vector3(); const pos = g.attributes.position;
  const src = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry;
  m.skeleton.update();
  const sk = { geometry: src, skeleton: m.skeleton, bindMatrix: m.bindMatrix, bindMatrixInverse: m.bindMatrixInverse, matrixWorld: m.matrixWorld };
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(src.attributes.position, i);
    THREE.SkinnedMesh.prototype.applyBoneTransform.call(sk, i, v);
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
}

// FBX meshes come with hundreds of tiny material groups (one draw call each). Re-order the index so each
// material is one contiguous group: same look, a handful of draw calls.
function compactGroups(g) {
  if (!g.groups || g.groups.length <= 1) return;
  const byMat = new Map();
  const idx = g.index ? g.index.array : null;
  for (const gr of g.groups) {
    const list = byMat.get(gr.materialIndex) || []; byMat.set(gr.materialIndex, list);
    const end = Math.min(gr.start + gr.count, idx ? idx.length : g.attributes.position.count);
    for (let i = gr.start; i < end; i++) list.push(idx ? idx[i] : i);
  }
  if (byMat.size === g.groups.length) return;
  const total = [...byMat.values()].reduce((n, l) => n + l.length, 0);
  const out = total > 65535 || g.attributes.position.count > 65535 ? new Uint32Array(total) : new Uint16Array(total);
  g.clearGroups(); let o = 0;
  for (const [mi, list] of [...byMat.entries()].sort((x, y) => x[0] - y[0])) { out.set(list, o); g.addGroup(o, list.length, mi); o += list.length; }
  g.setIndex(new THREE.BufferAttribute(out, 1));
}

// Weapons, shields, helmets: centred group, real materials, metres. userData.size = original extents (relative).
function prop(obj) {
  obj.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true; compactGroups(o.geometry);
    // no environment map in the arena, so metal is faked with a lighter, glossier colour instead of metalness
    const conv = (m) => { const metal = /steel|gold|grey|metal|iron/i.test(m.name); const c = m.color.clone(); if (metal) c.offsetHSL(0, 0, 0.12); else c.multiplyScalar(1.6);
      return new THREE.MeshStandardMaterial({ color: c, roughness: metal ? 0.35 : 0.75, metalness: 0, name: m.name }); };
    o.material = Array.isArray(o.material) ? o.material.map(conv) : conv(o.material);
  });
  const box = new THREE.Box3().setFromObject(obj);
  const wrap = new THREE.Group();
  obj.position.sub(box.getCenter(new THREE.Vector3()));
  wrap.add(obj);
  wrap.userData.size = box.getSize(new THREE.Vector3());
  return wrap;
}

// Animated beast: keep the scene and its clips (named without the "Armature|" prefix).
function beast(obj) {
  const clips = {};
  for (const c of obj.animations) clips[c.name.split('|').pop().replace(/^(TRex|Triceratops|Velociraptor)_/, '')] = c;
  obj.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = true; o.frustumCulled = false; compactGroups(o.geometry);
      const conv = (m) => new THREE.MeshStandardMaterial({ color: m.color, map: m.map || null, roughness: 0.85, metalness: 0, name: m.name });
      o.material = Array.isArray(o.material) ? o.material.map(conv) : conv(o.material);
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
