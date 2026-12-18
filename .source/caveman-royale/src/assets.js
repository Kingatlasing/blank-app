// Asset loading. Every model here is a third-party CC0 asset; see ASSETS.md for sources.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { allNatureModels } from './biomes.js';

// Nature models for every island type are listed in biomes.js. Most are Quaternius megakit glTFs in nature/;
// the ones below live in biome/ as .glb (converted from other Quaternius and Kenney packs, see ASSETS.md).
const BIOME_GLB = new Set(['PalmTree_1', 'PalmTree_2', 'PalmTree_3', 'PalmTree_4', 'PalmTree_5', 'PineTree_Snow', 'PineTreeTall_Snow', 'treeSnow',
  'Cactus_1', 'Cactus_2', 'Cactus_3', 'Skull', 'Bones']);
// Models whose source units are off get scaled to this height (metres).
const FIT = { treeSnow: 7.5, PalmTree_1: 9, PalmTree_2: 9.5, PalmTree_3: 8, PalmTree_4: 7, PalmTree_5: 4.5, Cactus_1: 1.6, Cactus_2: 1.9, Cactus_3: 2.2, Skull: 0.45, Bones: 0.5 };
// Small extra props (glb) for the new tools. A Meshy community model in assets/meshy/<id>.glb replaces the stand-in when present.
export const PROP_GLB = { torch: 'Torch', campfire: 'Woodfire', club: 'Club', stick: 'WoodenStaff', sharpstick: 'WoodenStaff', blowgun: 'WoodenStaff', hammer: 'Hammer_Double' };
export const MESHY_PROPS = ['torch', 'sharpstick', 'stick', 'hammer', 'pickaxe', 'axe', 'knife']; // the ones in public/assets/meshy
export const WEAPON_FILES = {
  knife: 'Dagger', axe: 'Axe_Small', pickaxe: 'Hammer_Small', spear: 'Spear',
  bow: 'Bow_Wooden', pingun: 'Bow_Wooden2', arrow: 'Arrow',
};

// Meshy cavemen (rigged in Meshy, animated with the UAL clips through retarget.js). Missing files are skipped.
export const CAVEMEN = ['caveman1', 'caveman2', 'caveman3', 'caveman4']; // add caveman2..5 here as more Meshy characters are made
// Optional Meshy armour models worn on the chest.
export const ARMOR_FILES = {}; // e.g. { barkplate: 'bark_plate', stoneplate: 'stone_plate' } once Meshy models exist
export const assets = { nature: {}, weapons: {}, props: {}, meshy: {}, character: null, clips: {}, crate: null, chest: null, cavemen: [], armor: {} };

// Turn a loaded scene into instancing parts: [{geometry, material, matrix}]
function toParts(scene, name) {
  if (FIT[name] || name.startsWith('M_')) {
    // Meshy files carry their in-game height in the name: M_jungle_tree_1__h9 -> 9 m (before the shape scale in world.js)
    const mh = /__h([\d.]+)$/.exec(name); FIT[name] ||= mh ? +mh[1] : 1;
    const b0 = new THREE.Box3().setFromObject(scene), h = b0.max.y - b0.min.y;
    scene.scale.multiplyScalar(FIT[name] / h); scene.updateMatrixWorld(true);
    const b1 = new THREE.Box3().setFromObject(scene);
    scene.position.y -= b1.min.y; scene.position.x -= (b1.min.x + b1.max.x) / 2; scene.position.z -= (b1.min.z + b1.max.z) / 2;
  }
  scene.updateMatrixWorld(true);
  const parts = [];
  scene.traverse((o) => {
    if (o.isMesh) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m) => {
        if (m.map) { m.map.colorSpace = THREE.SRGBColorSpace; m.map.anisotropy = 4; }
        if (m.metalness > 0) m.metalness = 0;
        if ((m.name && /leaf|leaves|grass|flower|fern|plant/i.test(m.name + (m.map?.name || ''))) || m.alphaTest > 0) {
          // Alpha to coverage keeps leaves solid far away (plain alpha testing loses most of a leaf card in the
          // smaller mip levels, which made distant trees look bare and dead).
          m.alphaTest = 0.3; m.alphaToCoverage = true; m.transparent = false; m.side = THREE.DoubleSide;
          if (m.map) { m.map.generateMipmaps = true; m.map.minFilter = THREE.LinearMipmapLinearFilter; }
        }
      });
      parts.push({ geometry: o.geometry, material: o.material, matrix: o.matrixWorld.clone() });
    }
  });
  const box = new THREE.Box3().setFromObject(scene);
  return { parts, box };
}

export async function loadAll(onProgress) {
  const manager = new THREE.LoadingManager();
  manager.onProgress = (url, loaded, total) => onProgress?.(loaded / total, url);
  const gltf = new GLTFLoader(manager);
  const fbx = new FBXLoader(manager);
  const jobs = [];
  for (const n of allNatureModels()) {
    if (LYING[n]) { // a Meshy prop reused as a ground pickup, laid flat (fallen sticks)
      const [file, len] = LYING[n];
      jobs.push(gltf.loadAsync(`assets/meshy/${file}.glb`).then((g) => { assets.nature[n] = toParts(layFlat(matte(g.scene), len), n); }).catch(() => {}));
      continue;
    }
    // M_* are Meshy community models (assets/meshy/nature); a missing one is simply left out of the island
    const meshy = n.startsWith('M_');
    const url = meshy ? `assets/meshy/nature/${n}.glb` : BIOME_GLB.has(n) ? `assets/biome/${n}.glb` : `assets/nature/${n}.gltf`;
    const job = gltf.loadAsync(url).then((g) => { assets.nature[n] = toParts(meshy ? matte(g.scene) : g.scene, n); });
    jobs.push(meshy ? job.catch(() => {}) : job);
  }
  for (const [id, f] of Object.entries(PROP_GLB)) {
    jobs.push(gltf.loadAsync(`assets/biome/${f}.glb`).then((g) => { assets.props[id] = normalizeProp(g.scene, false); }));
  }
  for (const id of MESHY_PROPS) {
    jobs.push(gltf.loadAsync(`assets/meshy/${id}.glb`).then((g) => { assets.meshy[id] = normalizeProp(standUp(matte(g.scene), POINTY.has(id)), false); }).catch(() => {}));
  }
  for (const [id, f] of Object.entries(WEAPON_FILES)) {
    jobs.push(fbx.loadAsync(`assets/weapons/${f}.fbx`).then((o) => { assets.weapons[id] = normalizeProp(o); }));
  }
  jobs.push(fbx.loadAsync('assets/props/Chest.fbx').then((o) => { assets.chest = normalizeProp(o); }));
  jobs.push(gltf.loadAsync('assets/props/crate.glb').then((g) => { assets.crate = g.scene; }));
  jobs.push(gltf.loadAsync('assets/char/UAL1.glb').then((g) => {
    assets.character = g.scene;
    g.scene.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    for (const c of g.animations) assets.clips[c.name] = c;
  }));
  const cavemen = new Array(CAVEMEN.length).fill(null);
  CAVEMEN.forEach((n, i) => jobs.push(gltf.loadAsync(`assets/char/${n}.glb`).then((g) => {
    g.scene.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; if (o.material.map) o.material.map.anisotropy = 4;
      // Community models ship PBR metal maps; with no environment map they render almost black, so use plain matte skin and fur.
      const m = o.material; if (m.metalnessMap || m.metalness > 0) { m.metalnessMap = null; m.roughnessMap = null; m.metalness = 0; m.roughness = 0.85; m.needsUpdate = true; } } });
    cavemen[i] = { scene: g.scene, name: n };
  }).catch(() => {})));
  for (const [id, f] of Object.entries(ARMOR_FILES)) {
    jobs.push(gltf.loadAsync(`assets/armor/${f}.glb`).then((g) => { assets.armor[id] = normalizeProp(g.scene, false); }).catch(() => {}));
  }
  await Promise.all(jobs);
  assets.cavemen = cavemen.filter(Boolean);
}

// Meshy props that also lie around the island as pickups: name -> [file in assets/meshy, length in metres]
const LYING = { MeshyStick: ['stick', 1.1], MeshyStickB: ['sharpstick', 0.9] };
function layFlat(obj, len) {
  obj.updateMatrixWorld(true);
  const size = new THREE.Box3().setFromObject(obj).getSize(new THREE.Vector3());
  const g = new THREE.Group(); g.add(obj);
  if (size.y >= size.x && size.y >= size.z) g.rotation.z = Math.PI / 2; // long side upright -> lay it along x
  g.rotation.y = 0.4;
  g.scale.setScalar(len / Math.max(size.x, size.y, size.z));
  g.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(g), c = b.getCenter(new THREE.Vector3());
  const outer = new THREE.Group(); g.position.set(-c.x, -b.min.y, -c.z); outer.add(g); outer.updateMatrixWorld(true);
  return outer;
}

// Meshy PBR materials render dark without an environment map: make them plain matte.
function matte(scene) {
  scene.traverse((o) => { if (o.isMesh) { const m = o.material; m.metalnessMap = null; m.metalness = 0; m.roughness = 0.85; if (m.map) m.map.anisotropy = 4; m.needsUpdate = true; } });
  return scene;
}

// FBX props come in centimetres with Phong materials; convert to a centred, metre-scaled group.
// Meshy models come in any orientation. Turn the longest side upright and put the heavy end (the head of an axe,
// the wrapped end of a torch) on top; for pointy things (sharpened stick) the thin end goes on top instead.
const POINTY = new Set(['sharpstick']);
function standUp(obj, pointy) {
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj), size = box.getSize(new THREE.Vector3());
  const ax = size.x >= size.y && size.x >= size.z ? 'x' : size.z >= size.y ? 'z' : 'y';
  const g = new THREE.Group(); g.add(obj);
  if (ax === 'x') g.rotation.z = Math.PI / 2; else if (ax === 'z') g.rotation.x = -Math.PI / 2;
  g.updateMatrixWorld(true);
  // which end is heavier: spread of vertices across the top 30% vs the bottom 30%
  const b = new THREE.Box3().setFromObject(g), v = new THREE.Vector3();
  const h = b.max.y - b.min.y, top = new THREE.Box3(), bot = new THREE.Box3();
  g.traverse((o) => {
    if (!o.isMesh) return; const pos = o.geometry.attributes.position;
    for (let i = 0; i < pos.count; i += 7) {
      v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
      if (v.y > b.max.y - h * 0.3) top.expandByPoint(v); else if (v.y < b.min.y + h * 0.3) bot.expandByPoint(v);
    }
  });
  const w = (bx) => (bx.isEmpty() ? 0 : (bx.max.x - bx.min.x) * (bx.max.z - bx.min.z));
  const heavyTop = w(top) >= w(bot);
  if (heavyTop === pointy) { const f = new THREE.Group(); f.add(g); f.rotation.x = Math.PI; return f; }
  return g;
}
function normalizeProp(obj, convert = true) {
  obj.traverse((o) => {
    if (o.isMesh && !convert) o.castShadow = true;
    else if (o.isMesh) {
      o.castShadow = true;
      const conv = (m) => new THREE.MeshStandardMaterial({ color: m.color, map: m.map || null, roughness: 0.8, metalness: 0.0, name: m.name });
      o.material = Array.isArray(o.material) ? o.material.map(conv) : conv(o.material);
    }
  });
  const box = new THREE.Box3().setFromObject(obj);
  const size = box.getSize(new THREE.Vector3());
  const wrap = new THREE.Group();
  obj.position.sub(box.getCenter(new THREE.Vector3()));
  wrap.add(obj);
  wrap.userData.size = size;
  return wrap;
}

// Clone a prop and scale it so its longest side equals `length` metres.
export function propInstance(src, length) {
  const g = src.clone(true);
  g.traverse((o) => { if (o.isMesh) o.material = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone(); });
  const s = src.userData.size; const max = Math.max(s.x, s.y, s.z);
  g.scale.setScalar(length / max);
  return g;
}
