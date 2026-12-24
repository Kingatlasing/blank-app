// Downloaded 3D models only (Quaternius, CC0). Units: "Ultimate Monsters" style animated GLBs.
// World: Quaternius "Ultimate Modular Ruins" (temples, trees, statues) and "Modular Dungeon" (gold, chests) kits.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { isMeshy, meshyClips, fitSpeed, natural, stayPut, cutAttacks, deadGap, brighten, SIZE, ARMED } from './meshy.js';
import { UNITS, BEASTS, CHAMPS } from './data.js';
import { pickClips } from './anim.js';

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const cache = new Map(); const kit = {};
// every texture is sampled with full anisotropic filtering so surfaces stay sharp at an angle
const sharpen = (g) => { if (!g || !g.scene) throw new Error('model came back empty'); g.scene.traverse(o => { if (!o.isMesh) return; for (const m of [].concat(o.material)) for (const k of ['map', 'normalMap', 'emissiveMap', 'roughnessMap', 'metalnessMap']) if (m[k]) { m[k].anisotropy = 16; m[k].needsUpdate = true; } }); return g; };
// a model that fails to download is tried again (phones on a weak signal), so the loading screen never hangs on one hiccup
const loadOne = (url, tries = 3) => new Promise((res, rej) => loader.load(url, g => res(sharpen(g)), undefined, (e) => tries > 1 ? setTimeout(() => loadOne(url, tries - 1).then(res, rej), 800) : rej(e)));
const texLoad = (url) => new Promise((res, rej) => new THREE.TextureLoader().load(url, t => { t.anisotropy = 16; res(t); }, undefined, rej));
export const defs = { ...UNITS, ...BEASTS, ...CHAMPS };

export async function loadAll(onProgress) {
  const files = [...new Set([...Object.values(defs).map(d => d.model), 'm_villager-woman'])]; const weapons = [...new Set(Object.values(defs).map(d => d.weapon).filter(Boolean))];
  let done = 0; const total = files.length + weapons.length + 14; const tick = () => onProgress && onProgress(++done / total);
  const [leaf, bark, desertPal] = await Promise.all([texLoad('assets/models/Leaf_Texture.png'), texLoad('assets/models/Bark_Texture.jpg'), texLoad('assets/models/Desert_Palette.png')]);
  desertPal.colorSpace = THREE.SRGBColorSpace; desertPal.magFilter = THREE.NearestFilter; desertPal.minFilter = THREE.NearestFilter; desertPal.generateMipmaps = false;
  for (const t of [leaf, bark]) { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = false; }
  await Promise.all([
    ...files.map(f => loadOne(`assets/models/${f}.glb`).then(g => { if (!g || !g.scene) { console.warn('model missing', f); tick(); return; } prep(g, f); cache.set(f, g); tick(); })),
    ...weapons.map(f => loadOne(`assets/models/${f}.glb`).then(g => { if (!g || !g.scene) { console.warn('model missing'); if (typeof tick === 'function') tick(); return; } const b = new THREE.Box3().setFromObject(g.scene); const sz = b.getSize(new THREE.Vector3()); g.userData.len = Math.max(sz.x, sz.y, sz.z); cache.set('w:' + f, g); tick(); })),
    // spell and missile pieces: a crystal (magic), a small rock (sling stones and tower shots) and a meteor (fire)
    ...[['crystal', 'Crystal'], ['rock_small', 'Rock'], ['meteor', 'Meteor']].map(([f, n]) => loadOne(`assets/models/${f}.glb`).then(g => { if (!g || !g.scene) { console.warn('model missing'); if (typeof tick === 'function') tick(); return; } const b = new THREE.Box3().setFromObject(g.scene); const c = b.getCenter(new THREE.Vector3()); g.scene.position.sub(c); const w = new THREE.Group(); w.add(g.scene); w.name = n; kit[n] = w; tick(); })),
    // ground props (rocks, gold ore, stumps): shapes baked in, standing on the ground, centred
    ...[['rock_large', 'RockLarge'], ['rock_tall', 'RockTall'], ['crystal_rock', 'CrystalRock'], ['stump', 'Stump']].map(([f, n]) => loadOne(`assets/models/${f}.glb`).then(g => { if (!g || !g.scene) { console.warn('model missing'); if (typeof tick === 'function') tick(); return; } g.scene.updateMatrixWorld(true); const w = new THREE.Group(); const meshes = []; g.scene.traverse(o => { if (o.isMesh) { const m = new THREE.Mesh(o.geometry.clone().applyMatrix4(o.matrixWorld), o.material); m.name = o.name; meshes.push(m); } }); const b = new THREE.Box3(); for (const m of meshes) { m.geometry.computeBoundingBox(); b.union(m.geometry.boundingBox); } const c = b.getCenter(new THREE.Vector3()); for (const m of meshes) { m.geometry.translate(-c.x, -b.min.y, -c.z); w.add(m); } recolor(n, meshes); w.name = n; kit[n] = w; tick(); })),
    ...['ruins_kit', 'dungeon_kit', 'medieval_kit', 'items_kit'].map(k => loadOne(`assets/models/${k}.glb`).then(g => { if (!g || !g.scene) { console.warn('model missing'); if (typeof tick === 'function') tick(); return; }
      const root = g.scene.children.length === 1 ? g.scene.children[0] : g.scene;
      for (const c of root.children) { c.traverse(o => { if (!o.isMesh) return; const n = o.material.name; if ((n === 'Texture_Leaves' || n === 'Bark') && !o.geometry.attributes.uv) { o.material = /Bark/i.test(o.name) ? BARK : LEAVES; } else if (n === 'Texture_Leaves') { o.material = o.material.clone(); o.material.map = leaf; o.material.alphaTest = 0.5; o.material.side = THREE.DoubleSide; o.material.color.set(0xffffff); } else if (n === 'Bark') { o.material = o.material.clone(); o.material.map = bark; o.material.color.set(0xffffff); } }); kit[c.name] = c; }
      tick();
    })),
    // desert plants (Quaternius Desert pack, coloured by the pack's own palette picture)
    loadOne('assets/models/desert_kit.glb').then(g => { if (!g || !g.scene) { console.warn('model missing'); if (typeof tick === 'function') tick(); return; } const root = g.scene.children.length === 1 ? g.scene.children[0] : g.scene; const mat = new THREE.MeshStandardMaterial({ map: desertPal, roughness: 0.9, flatShading: true }); for (const c of root.children) { c.traverse(o => { if (o.isMesh) o.material = mat; }); kit[c.name] = c; } tick(); }),
    // trees, bushes and rocks for green and frozen maps (Quaternius Nature pack): the pack sets colours by part, so leaves are green, trunks brown, rocks grey
    loadOne('assets/models/nature_kit.glb').then(g => { if (!g || !g.scene) { console.warn('model missing'); if (typeof tick === 'function') tick(); return; } const root = g.scene.children.length === 1 ? g.scene.children[0] : g.scene; for (const c of root.children) { const meshes = []; c.traverse(o => { if (o.isMesh) meshes.push(o); }); for (const o of meshes) o.geometry.computeBoundingBox();
      const low = meshes.length > 1 ? meshes.reduce((a, b) => a.geometry.boundingBox.min.y <= b.geometry.boundingBox.min.y ? a : b) : null;
      for (const o of meshes) { const n = o.material.name; const trunk = /^Tree/.test(n) || o === low && /^Tree\d/.test(c.name); const isRock = /^Rock/.test(c.name), isGrass = /^Grass/.test(c.name); o.material = trunk ? NBARK : isRock ? NROCK : isGrass ? NGRASS : NLEAF; }
      kit[c.name] = c; if (/^(Tree|Bush|Grass)/.test(c.name)) for (const [tint, mat] of Object.entries(TINTS)) { const sc = c.clone(true); sc.traverse(o => { if (o.isMesh && (o.material === NLEAF || o.material === NGRASS)) o.material = mat; }); sc.name = c.name + '_' + tint; kit[sc.name] = sc; } } tick(); }),
    // a school of fish swimming in the water (Quaternius Animated Fish pack)
    loadOne('assets/models/fish1.glb').then(g => { if (!g || !g.scene) { console.warn('model missing'); if (typeof tick === 'function') tick(); return; } cache.set('fish1', g); tick(); }),
  ]);
}
function prep(g, file) {
  if (isMeshy(file)) { g.userData.file = file; brighten(g.scene); stayPut(g.animations); cutAttacks(g.scene, g.animations); g.userData.gap = deadGap(g.scene, g.animations); }
  g.scene.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
  const clip = (isMeshy(file) && meshyClips(g.animations).idle) || g.animations.find(a => /\|Idle$|Flying_Idle$|\|Flying$/.test(a.name)) || g.animations[0];
  const m = new THREE.AnimationMixer(g.scene); if (clip) { m.clipAction(clip).play(); m.update(0.01); }
  g.scene.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g.scene, true); g.userData.h = b.max.y - Math.min(0, b.min.y); g.userData.minY = b.min.y; m.stopAllAction(); m.uncacheRoot(g.scene);
}
const GRIP = [Math.PI / 2, 0, 0]; // how the pack's weapons sit in a Meshy hand
export class Puppet {
  constructor(kind, model) {
    const d = defs[kind] || defs.gatherer; const g = cache.get(model && cache.get(model) ? model : d.model) || cache.get(defs.gatherer?.model) || cache.values().next().value; if (!g) throw new Error('no models loaded yet');
    this.root = new THREE.Group(); this.model = SkeletonUtils.clone(g.scene); this.root.add(this.model);
    const s = d.h / (g.userData.h || 1) * (SIZE[g.userData.file] || 1); this.model.scale.setScalar(s); this.model.position.y = -Math.min(0, g.userData.minY) * s; this.height = d.h;
    this.mixer = new THREE.AnimationMixer(this.model); this.actions = {};
    const mf = g.userData.file; const picked = mf ? meshyClips(g.animations, d.flying) : pickClips(g.animations, d); for (const k in picked) this.actions[k] = this.mixer.clipAction(picked[k]);
    if (d.weapon && !ARMED.has(g.userData.file)) { // put the pack's sword, greatsword or axe in the right hand
      let hand = null; this.model.traverse(o => { if (!hand && o.isBone && (/WristR$|PalmR$/.test(o.name) || mf && /^(mixamorig)?RightHand$/.test(o.name))) hand = o; }); const w = cache.get('w:' + d.weapon);
      if (hand && w) { this.model.updateMatrixWorld(true); const ws = new THREE.Vector3(); hand.getWorldScale(ws); const m = w.scene.clone(true); const frac = d.weapon === 'greatsword' ? 0.55 : d.weapon === 'axe' ? 0.33 : 0.45; m.scale.setScalar(frac * d.h / w.userData.len / ws.x); if (mf) { m.rotation.set(...GRIP); m.position.set(0, 0.09 / 1.8 * g.userData.h / ws.x * s, 0); } hand.add(m); }
    }
    for (const k of ['attack', 'hit', 'die', 'cheer']) { const a = this.actions[k]; if (a) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; } }
    if (mf) { fitSpeed(this.actions, d.rate); this.nat = natural(mf, d.h * (SIZE[mf] || 1), d.flying); this.standY = this.model.position.y; this.gap = g.userData.gap * s; }
    this.set('idle');
  }
  set(name, fade = 0.15) { const a = this.actions[name] || this.actions.idle; if (!a || this.cur === a) return; a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.play(); if (this.cur) this.cur.crossFadeTo(a, fade, false); this.cur = a; this.curName = name; }
  fire(name) { const a = this.actions[name]; if (!a) return; this.cur = null; this.set(name, 0.06); this.oneShotT = a.getClip().duration / (a.timeScale || 1); }
  update(dt, state, speed) {
    if (this.gap && state === 'die') this.model.position.y = Math.max(this.standY - this.gap, this.model.position.y - dt * this.gap); // settle onto the ground
    if (this.oneShotT > 0) { this.oneShotT -= dt; if (this.oneShotT > 0 && state !== 'die') { this.mixer.update(dt); return; } }
    if (state === 'move' || state === 'run') { const a = this.actions[state] || this.actions.move; if (a) a.timeScale = THREE.MathUtils.clamp(speed, 0.5, 3.2); }
    this.set(state); this.mixer.update(dt);
  }
  dispose() { this.mixer.stopAllAction(); this.mixer.uncacheRoot(this.model); }
}
const NLEAF = new THREE.MeshStandardMaterial({ color: 0x3f7a35, roughness: 0.85, flatShading: true }), NBARK = new THREE.MeshStandardMaterial({ color: 0x5d4128, roughness: 0.95, flatShading: true }), NROCK = new THREE.MeshStandardMaterial({ color: 0x8a8680, roughness: 0.95, flatShading: true }), NGRASS = new THREE.MeshStandardMaterial({ color: 0x6a9a3e, roughness: 0.9, flatShading: true }), NSNOW = new THREE.MeshStandardMaterial({ color: 0xc9dcd6, roughness: 0.8, flatShading: true });
// leaf colours for each kind of land: frosted, autumn orange and red, dry olive, dark spruce, bright jungle, dry grass
const TINTS = Object.fromEntries(Object.entries({ snow: 0xc9dcd6, autumn: 0xd07a2a, autumnred: 0xa8402a, olive: 0x7f8a3a, dark: 0x2c5228, jungle: 0x2f8f3c, dry: 0xbfa358 }).map(([k, c]) => [k, new THREE.MeshStandardMaterial({ color: c, roughness: 0.85, flatShading: true })]));
export function school() { const g = cache.get('fish1'); if (!g) return null; const m = SkeletonUtils.clone(g.scene); const mixer = new THREE.AnimationMixer(m); const clip = g.animations[0]; if (clip) mixer.clipAction(clip).play(); return { m, mixer }; }
const LEAVES = new THREE.MeshStandardMaterial({ color: 0x4e8a3c, roughness: 0.85, flatShading: true }), BARK = new THREE.MeshStandardMaterial({ color: 0x6b4a30, roughness: 0.95, flatShading: true });
// these library models come in odd palette colours: give rocks a natural grey and stumps a bark brown
function recolor(n, meshes) { meshes.forEach((m, i) => { const c = n === 'Stump' ? (i === 0 ? 0x6b4a30 : 0xc9a27a) : (n === 'CrystalRock' && i > 0 ? null : i === 0 ? 0x8b8680 : 0x9d9a92); if (c == null) return; m.material = new THREE.MeshStandardMaterial({ color: c, roughness: 0.92, metalness: 0, flatShading: true }); }); }
export function piece(name, scale = 1) { const src = kit[name]; const g = new THREE.Group(); if (!src) { console.warn('missing piece', name); return g; } const c = src.clone(true); c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); c.scale.setScalar(scale); g.add(c); return g; }
// the parts of a kit model with each part's own offset and size baked in (as plain float data), ready to merge for instancing
const floatAttr = (a) => { if (!a || (!a.normalized && a.array instanceof Float32Array)) return a; const n = a.itemSize, f = new Float32Array(a.count * n); for (let i = 0; i < a.count; i++) for (let c = 0; c < n; c++) f[i * n + c] = a.getComponent(i, c); return new THREE.BufferAttribute(f, n); };
export function pieceParts(name) { const src = kit[name]; const out = []; if (!src) return out; src.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(src.matrixWorld).invert();
  src.traverse(o => { if (!o.isMesh) return; const g = o.geometry.clone(); for (const k of ['position', 'normal', 'uv']) if (g.attributes[k]) g.setAttribute(k, floatAttr(g.attributes[k])); g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld)); out.push({ geo: g, mat: o.material }); }); return out; }
