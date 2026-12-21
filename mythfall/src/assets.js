// Downloaded 3D models only (Quaternius, CC0). Units: "Ultimate Monsters" style animated GLBs.
// World: Quaternius "Ultimate Modular Ruins" (temples, trees, statues) and "Modular Dungeon" (gold, chests) kits.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { UNITS, BEASTS, CHAMPS } from './data.js';

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const cache = new Map(); const kit = {};
// every texture is sampled with full anisotropic filtering so surfaces stay sharp at an angle
const sharpen = (g) => { g.scene.traverse(o => { if (!o.isMesh) return; for (const m of [].concat(o.material)) for (const k of ['map', 'normalMap', 'emissiveMap', 'roughnessMap', 'metalnessMap']) if (m[k]) { m[k].anisotropy = 16; m[k].needsUpdate = true; } }); return g; };
const loadOne = (url) => new Promise((res, rej) => loader.load(url, g => res(sharpen(g)), undefined, rej));
const texLoad = (url) => new Promise((res, rej) => new THREE.TextureLoader().load(url, t => { t.anisotropy = 16; res(t); }, undefined, rej));
export const defs = { ...UNITS, ...BEASTS, ...CHAMPS };

export async function loadAll(onProgress) {
  const files = [...new Set(Object.values(defs).map(d => d.model))]; const weapons = [...new Set(Object.values(defs).map(d => d.weapon).filter(Boolean))];
  let done = 0; const total = files.length + weapons.length + 2; const tick = () => onProgress && onProgress(++done / total);
  const [leaf, bark] = await Promise.all([texLoad('assets/models/Leaf_Texture.png'), texLoad('assets/models/Bark_Texture.jpg')]);
  for (const t of [leaf, bark]) { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = false; }
  await Promise.all([
    ...files.map(f => loadOne(`assets/models/${f}.glb`).then(g => { prep(g); cache.set(f, g); tick(); })),
    ...weapons.map(f => loadOne(`assets/models/${f}.glb`).then(g => { const b = new THREE.Box3().setFromObject(g.scene); const sz = b.getSize(new THREE.Vector3()); g.userData.len = Math.max(sz.x, sz.y, sz.z); cache.set('w:' + f, g); tick(); })),
    ...['ruins_kit', 'dungeon_kit'].map(k => loadOne(`assets/models/${k}.glb`).then(g => {
      const root = g.scene.children.length === 1 ? g.scene.children[0] : g.scene;
      for (const c of root.children) { c.traverse(o => { if (!o.isMesh) return; const n = o.material.name; if (n === 'Texture_Leaves') { o.material = o.material.clone(); o.material.map = leaf; o.material.alphaTest = 0.5; o.material.side = THREE.DoubleSide; o.material.color.set(0xffffff); } else if (n === 'Bark') { o.material = o.material.clone(); o.material.map = bark; o.material.color.set(0xffffff); } }); kit[c.name] = c; }
      tick();
    })),
  ]);
}
function prep(g) {
  g.scene.traverse(o => { if (o.isMesh) o.frustumCulled = false; });
  const clip = g.animations.find(a => /\|Idle$|Flying_Idle$|\|Flying$/.test(a.name)) || g.animations[0];
  const m = new THREE.AnimationMixer(g.scene); if (clip) { m.clipAction(clip).play(); m.update(0.01); }
  g.scene.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g.scene, true); g.userData.h = b.max.y - Math.min(0, b.min.y); g.userData.minY = b.min.y; m.stopAllAction(); m.uncacheRoot(g.scene);
}
// animation clips by what they are for; names are matched without the armature prefix (e.g. 'CharacterArmature|Run')
const CLIPS = {
  idle: [/^Idle_Sword$/, /^Idle$/, /^Man_Idle$/, /^Flying_Idle$/, /^Flying$/, /^Dragon_Flying$/],
  move: [/^Walk$/, /^Man_Walk$/, /^Fast_Flying$/, /^Flying$/, /^Dragon_Flying$/],
  run: [/^Run$/, /^Man_Run$/, /^Gallop$/, /^Fast_Flying$/, /^Walk$/, /^Flying$/],
  attack: [/^Punch$/, /^Punch_Right$/, /^Man_Punch$/, /^Headbutt$/, /^Bite_Front$/, /^Attack_Headbutt$/, /^Attack$/],
  weapon: [/^Sword_Slash$/, /^Man_SwordSlash$/, /^Weapon$/, /^Headbutt$/, /^Bite_Front$/, /^Punch$/],
  shoot: [/^Gun_Shoot$/, /^Idle_Gun_Shoot$/, /^Weapon$/, /^Punch$/],
  hit: [/HitReact/, /HitRecieve$/, /^RecieveHit$/, /^Idle_HitReact_Left$/],
  die: [/Death$/], work: [/^Interact$/, /^Man_SwordSlash$/, /^Man_Punch$/, /^Punch$/, /^Bite_InPlace$/, /^Headbutt$/, /^Eating$/],
  pray: [/^Man_Clapping$/, /^Wave$/, /^Yes$/, /^Interact$/],
  cheer: [/^Yes$/, /Dance$/, /^Wave$/, /^Man_Clapping$/],
};
const bare = (n) => n.replace(/^.*\|/, '');
const WEAPON = new Set(['ninja_brute', 'orc_brute', 'demon', 'mushroom_king', 'demon_blue']);
export class Puppet {
  constructor(kind) {
    const d = defs[kind]; const g = cache.get(d.model);
    this.root = new THREE.Group(); this.model = SkeletonUtils.clone(g.scene); this.root.add(this.model);
    const s = d.h / (g.userData.h || 1); this.model.scale.setScalar(s); this.model.position.y = -Math.min(0, g.userData.minY) * s; this.height = d.h;
    this.mixer = new THREE.AnimationMixer(this.model); this.actions = {};
    const find = (list) => { for (const re of list) { const c = g.animations.find(a => re.test(bare(a.name))); if (c) return c; } return null; };
    const armed = d.weapon || WEAPON.has(d.model);
    for (const k of Object.keys(CLIPS)) { const c = find(k === 'attack' ? (d.ranged && d.model === 'hooded_adventurer' ? CLIPS.shoot : armed ? CLIPS.weapon : CLIPS.attack) : k === 'idle' && !armed ? CLIPS.idle.slice(1) : CLIPS[k]); if (c) this.actions[k] = this.mixer.clipAction(c); }
    if (d.weapon) { // put the pack's sword, greatsword or axe in the right hand
      let hand = null; this.model.traverse(o => { if (!hand && o.isBone && /WristR$|PalmR$/.test(o.name)) hand = o; }); const w = cache.get('w:' + d.weapon);
      if (hand && w) { this.model.updateMatrixWorld(true); const ws = new THREE.Vector3(); hand.getWorldScale(ws); const m = w.scene.clone(true); const frac = d.weapon === 'greatsword' ? 0.55 : d.weapon === 'axe' ? 0.33 : 0.45; m.scale.setScalar(frac * d.h / w.userData.len / ws.x); hand.add(m); }
    }
    for (const k of ['attack', 'hit', 'die', 'cheer']) { const a = this.actions[k]; if (a) { a.setLoop(THREE.LoopOnce, 1); a.clampWhenFinished = true; } }
    this.set('idle');
  }
  set(name, fade = 0.15) { const a = this.actions[name] || this.actions.idle; if (!a || this.cur === a) return; a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.play(); if (this.cur) this.cur.crossFadeTo(a, fade, false); this.cur = a; this.curName = name; }
  fire(name) { const a = this.actions[name]; if (!a) return; this.cur = null; this.set(name, 0.06); this.oneShotT = a.getClip().duration; }
  update(dt, state, speed) {
    if (this.oneShotT > 0) { this.oneShotT -= dt; if (this.oneShotT > 0 && state !== 'die') { this.mixer.update(dt); return; } }
    if (state === 'move' || state === 'run') { const a = this.actions[state] || this.actions.move; if (a) a.timeScale = THREE.MathUtils.clamp(speed, 0.6, 1.8); }
    this.set(state); this.mixer.update(dt);
  }
  dispose() { this.mixer.stopAllAction(); this.mixer.uncacheRoot(this.model); }
}
export function piece(name, scale = 1) { const src = kit[name]; const g = new THREE.Group(); if (!src) { console.warn('missing piece', name); return g; } const c = src.clone(true); c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); c.scale.setScalar(scale); g.add(c); return g; }
export function pieceParts(name) { const src = kit[name]; const out = []; src?.traverse(o => { if (o.isMesh) out.push({ geo: o.geometry, mat: o.material }); }); return out; }
