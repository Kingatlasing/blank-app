// Downloaded 3D models only (Quaternius, CC0). Units: "Ultimate Monsters" style animated GLBs.
// World: Quaternius "Ultimate Modular Ruins" (temples, trees, statues) and "Modular Dungeon" (gold, chests) kits.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { isMeshy, meshyClips, fitSpeed, natural, stayPut, cutAttacks, deadGap, brighten, SIZE } from './meshy.js';
import { UNITS, BEASTS, CHAMPS } from './data.js';

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const cache = new Map(); const kit = {};
// every texture is sampled with full anisotropic filtering so surfaces stay sharp at an angle
const sharpen = (g) => { g.scene.traverse(o => { if (!o.isMesh) return; for (const m of [].concat(o.material)) for (const k of ['map', 'normalMap', 'emissiveMap', 'roughnessMap', 'metalnessMap']) if (m[k]) { m[k].anisotropy = 16; m[k].needsUpdate = true; } }); return g; };
// a model that fails to download is tried again, so the loading screen never hangs on one hiccup
const loadOne = (url, tries = 3) => new Promise((res, rej) => loader.load(url, g => res(sharpen(g)), undefined, (e) => tries > 1 ? setTimeout(() => loadOne(url, tries - 1).then(res, rej), 800) : rej(e)));
const texLoad = (url) => new Promise((res, rej) => new THREE.TextureLoader().load(url, t => { t.anisotropy = 16; res(t); }, undefined, rej));
export const defs = { ...UNITS, ...BEASTS, ...CHAMPS };

export async function loadAll(onProgress) {
  const files = [...new Set(Object.values(defs).map(d => d.model))];
  let done = 0; const total = files.length + 2; const tick = () => onProgress && onProgress(++done / total);
  const [leaf, bark] = await Promise.all([texLoad('assets/models/Leaf_Texture.png'), texLoad('assets/models/Bark_Texture.jpg')]);
  for (const t of [leaf, bark]) { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = false; }
  await Promise.all([
    ...files.map(f => loadOne(`assets/models/${f}.glb`).then(g => { prep(g, f); cache.set(f, g); tick(); })),
    ...['ruins_kit', 'dungeon_kit'].map(k => loadOne(`assets/models/${k}.glb`).then(g => {
      const root = g.scene.children.length === 1 ? g.scene.children[0] : g.scene;
      for (const c of root.children) { c.traverse(o => { if (!o.isMesh) return; const n = o.material.name; if (n === 'Texture_Leaves') { o.material = o.material.clone(); o.material.map = leaf; o.material.alphaTest = 0.5; o.material.side = THREE.DoubleSide; o.material.color.set(0xffffff); } else if (n === 'Bark') { o.material = o.material.clone(); o.material.map = bark; o.material.color.set(0xffffff); } }); kit[c.name] = c; }
      tick();
    })),
  ]);
}
function prep(g, file) {
  if (isMeshy(file)) { g.userData.file = file; brighten(g.scene); stayPut(g.animations); cutAttacks(g.scene, g.animations); g.userData.gap = deadGap(g.scene, g.animations); }
  g.scene.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
  const clip = (isMeshy(file) && meshyClips(g.animations).idle) || g.animations.find(a => /\|Idle$|Flying_Idle$|\|Flying$/.test(a.name)) || g.animations[0];
  const m = new THREE.AnimationMixer(g.scene); if (clip) { m.clipAction(clip).play(); m.update(0.01); }
  g.scene.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g.scene, true); g.userData.h = b.max.y - Math.min(0, b.min.y); g.userData.minY = b.min.y; m.stopAllAction(); m.uncacheRoot(g.scene);
}
const CLIPS = {
  idle: [/\|Idle$/, /Flying_Idle$/, /\|Flying$/], move: [/\|Walk$/, /Fast_Flying$/, /\|Flying$/], run: [/\|Run$/, /Fast_Flying$/, /\|Walk$/, /\|Flying$/],
  attack: [/\|Punch$/, /Headbutt$/, /Bite_Front$/], weapon: [/\|Weapon$/, /Headbutt$/, /Bite_Front$/, /\|Punch$/], hit: [/HitReact$/, /HitRecieve$/],
  die: [/Death$/], work: [/\|Punch$/, /Bite_InPlace$/, /Headbutt$/, /Bite_Front$/], cheer: [/\|Yes$/, /Dance$/, /\|Wave$/],
};
const WEAPON = new Set(['ninja_brute', 'orc_brute', 'demon', 'mushroom_king', 'demon_blue']);
export class Puppet {
  constructor(kind) {
    const d = defs[kind]; const g = cache.get(d.model);
    this.root = new THREE.Group(); this.model = SkeletonUtils.clone(g.scene); this.root.add(this.model);
    const s = d.h / (g.userData.h || 1) * (SIZE[g.userData.file] || 1); this.model.scale.setScalar(s); this.model.position.y = -Math.min(0, g.userData.minY) * s; this.height = d.h;
    this.mixer = new THREE.AnimationMixer(this.model); this.actions = {};
    const find = (list) => { for (const re of list) { const c = g.animations.find(a => re.test(a.name)); if (c) return c; } return null; };
    const mf = g.userData.file, mc = mf ? meshyClips(g.animations, d.flying) : null;
    for (const k of Object.keys(CLIPS)) { const c = mc ? mc[k] : find(k === 'attack' && WEAPON.has(d.model) ? CLIPS.weapon : CLIPS[k]); if (c) this.actions[k] = this.mixer.clipAction(c); }
    for (const k of ['attack', 'hit', 'die', 'cheer']) { const a = this.actions[k]; if (a) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; } }
    if (mf) { fitSpeed(this.actions, d.rate); this.nat = natural(mf, d.h * (SIZE[mf] || 1), d.flying); this.standY = this.model.position.y; this.gap = g.userData.gap * s; }
    this.set('idle');
  }
  set(name, fade = 0.15) { const a = this.actions[name] || this.actions.idle; if (!a || this.cur === a) return; a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.play(); if (this.cur) this.cur.crossFadeTo(a, fade, false); this.cur = a; this.curName = name; }
  fire(name) { const a = this.actions[name]; if (!a) return; this.cur = null; this.set(name, 0.06); this.oneShotT = a.getClip().duration / (a.timeScale || 1); }
  update(dt, state, speed) {
    if (this.gap && state === 'die') this.model.position.y = Math.max(this.standY - this.gap, this.model.position.y - dt * this.gap); // settle onto the ground
    if (this.oneShotT > 0) { this.oneShotT -= dt; if (this.oneShotT > 0 && state !== 'die') { this.mixer.update(dt); return; } }
    if (state === 'move' || state === 'run') { const a = this.actions[state] || this.actions.move; if (a) a.timeScale = THREE.MathUtils.clamp(speed, 0.6, this.nat ? 3.2 : 1.8); }
    this.set(state); this.mixer.update(dt);
  }
  dispose() { this.mixer.stopAllAction(); this.mixer.uncacheRoot(this.model); }
}
export function piece(name, scale = 1) { const src = kit[name]; const g = new THREE.Group(); if (!src) { console.warn('missing piece', name); return g; } const c = src.clone(true); c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); c.scale.setScalar(scale); g.add(c); return g; }
export function pieceParts(name) { const src = kit[name]; const out = []; src?.traverse(o => { if (o.isMesh) out.push({ geo: o.geometry, mat: o.material }); }); return out; }
