// Downloaded 3D models (Quaternius, CC0). Nothing here is drawn in code: every mesh is a loaded model.
// Monsters: Quaternius "Ultimate Monsters" style GLBs. Dungeon: Quaternius "Modular Dungeon" kit (converted to one GLB).
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { CREATURES } from './data.js';
import { isMeshy, meshyClips, fitSpeed, natural, stayPut, cutAttacks, deadGap, brighten, SIZE } from './meshy.js';

// creature kind -> model file, and target height in tiles
export const MODEL = {
  imp: ['m_imp', 0.8], grubling: ['slime_green', 0.7], stonehide: ['m_ice-troll', 1.25], skulker: ['ninja_brute', 0.95], burrower: ['m_rock-crab', 0.8],
  duskwing: ['m_duskwing', 0.8], hexcaster: ['m_sorcerer', 0.9], mirewitch: ['m_mirewitch', 1.05], gloomfang: ['m_werewolf', 1.05],
  bonelash: ['ghost_skull', 1.0], ogrok: ['m_orc', 1.35], cinderfiend: ['m_trident-demon', 1.05], wailwraith: ['m_wraith', 1.05], mawling: ['skull_hopper', 1.0],
  sporeling: ['mushroom_imp', 0.75], shardknight: ['alien_big', 1.15], colossus: ['m_abyss-colossus', 1.9], lich: ['ghost_skull', 1.55], wyrm: ['m_titan-dragon', 1.85],
};
const FLYERS = new Set(['duskwing']);
export const KIT_URL = 'assets/models/dungeon_kit.glb';
const base = (n) => `assets/models/${n}.glb`;

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const cache = new Map(); let kit = null;
// every texture is sampled with full anisotropic filtering so surfaces stay sharp at an angle
const sharpen = (g) => { if (!g || !g.scene) throw new Error('model came back empty'); g.scene.traverse(o => { if (!o.isMesh) return; for (const m of [].concat(o.material)) for (const k of ['map', 'normalMap', 'emissiveMap', 'roughnessMap', 'metalnessMap']) if (m[k]) { m[k].anisotropy = 16; m[k].needsUpdate = true; } }); return g; };
// a model that fails to download is tried again (phones on a weak signal), so the loading screen never hangs on one hiccup
const loadOne = (url, tries = 3) => new Promise((res, rej) => loader.load(url, g => res(sharpen(g)), undefined, (e) => tries > 1 ? setTimeout(() => loadOne(url, tries - 1).then(res, rej), 800) : rej(e)));

export async function loadAll(onProgress) {
  const files = [...new Set(Object.values(MODEL).map(m => m[0]))];
  let done = 0; const total = files.length + 3; kit = {}; const tick = () => onProgress && onProgress(++done / total);
  await Promise.all([
    ...files.map(f => loadOne(base(f)).then(g => { if (!g || !g.scene) { console.warn('model missing'); if (typeof tick === 'function') tick(); return; } prepModel(g, f); cache.set(f, g); tick(); })),
    // gold ore: a rock with crystals, shapes baked in and standing on the ground (CC0 low-poly library)
    loadOne('assets/models/crystal_rock.glb').then(g => { if (!g || !g.scene) { console.warn('model missing'); if (typeof tick === 'function') tick(); return; } g.scene.updateMatrixWorld(true); const w = new THREE.Group(); const ms = []; g.scene.traverse(o => { if (o.isMesh) ms.push(new THREE.Mesh(o.geometry.clone().applyMatrix4(o.matrixWorld), o.material)); }); const b = new THREE.Box3(); for (const m of ms) { m.geometry.computeBoundingBox(); b.union(m.geometry.boundingBox); } const c = b.getCenter(new THREE.Vector3()); for (const m of ms) { m.geometry.translate(-c.x, -b.min.y, -c.z); w.add(m); } ms[0].material = new THREE.MeshStandardMaterial({ color: 0x8b8680, roughness: 0.92, flatShading: true }); w.name = 'OreRock'; kit.OreRock = w; tick(); }),
    ...[KIT_URL, 'assets/models/medieval_kit.glb'].map(u => loadOne(u).then(g => { if (!g || !g.scene) { console.warn('model missing'); if (typeof tick === 'function') tick(); return; } const root = g.scene.getObjectByName('DungeonKit') || g.scene.getObjectByName('MedievalKit') || g.scene; for (const c of root.children) { c.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = true; } }); kit[c.name] = c; } tick(); })),
  ]);
}
function prepModel(g, file) {
  if (isMeshy(file)) { g.userData.file = file; brighten(g.scene); stayPut(g.animations); cutAttacks(g.scene, g.animations); g.userData.gap = deadGap(g.scene, g.animations); }
  g.scene.traverse(o => { if (o.isMesh) { o.frustumCulled = false; if (o.material && !isMeshy(file)) o.material.side = THREE.FrontSide; } });
  // measure height in its first idle pose
  const clip = (isMeshy(file) && meshyClips(g.animations).idle) || g.animations.find(a => /\|?Idle$|Flying_Idle$|Bat_Flying$|\|Flying$/.test(a.name)) || g.animations[0];
  const m = new THREE.AnimationMixer(g.scene); if (clip) { m.clipAction(clip).play(); m.update(0.01); }
  g.scene.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g.scene, true); g.userData.h = b.max.y - Math.min(0, b.min.y); g.userData.minY = b.min.y;
  m.stopAllAction(); m.uncacheRoot(g.scene);
}

// which clip to use for each action, matched by name ending
const CLIPS = {
  idle: [/\|Idle$/, /Flying_Idle$/, /^Idle$/], move: [/\|Walk$/, /Fast_Flying$/, /\|Flying$/], run: [/\|Run$/, /Fast_Flying$/, /\|Walk$/],
  attack: [/\|Punch$/, /Headbutt$/, /Bite_Front$/, /\|Weapon$/], weapon: [/\|Weapon$/, /Headbutt$/, /Bite_Front$/, /\|Punch$/], hit: [/HitReact$/, /HitRecieve$/],
  die: [/\|Death$/, /Death$/], work: [/\|Punch$/, /Bite_InPlace$/, /Headbutt$/, /Bite_Front$/], held: [/Jump_Idle$/, /Flying_Idle$/, /\|Jump$/], cheer: [/\|Yes$/, /Dance$/, /\|Wave$/],
};
const WEAPON = new Set(['ninja_brute', 'orc_brute', 'demon', 'mushroom_king', 'demon_blue']);

export class Puppet {
  constructor(kind) {
    const [file, height] = MODEL[kind] || MODEL.grubling; const g = cache.get(file) || cache.get(MODEL.grubling[0]) || cache.values().next().value; if (!g) throw new Error('no models loaded yet');
    this.root = new THREE.Group(); this.model = SkeletonUtils.clone(g.scene); this.root.add(this.model);
    const s = height / (g.userData.h || 1) * (SIZE[g.userData.file] || 1); this.model.scale.setScalar(s); this.model.position.y = -Math.min(0, g.userData.minY) * s;
    this.height = height; this.mixer = new THREE.AnimationMixer(this.model); this.actions = {};
    const find = (list) => { for (const re of list) { const c = g.animations.find(a => re.test(a.name)); if (c) return c; } return null; };
    const mf = g.userData.file, mc = mf ? meshyClips(g.animations, FLYERS.has(kind)) : null;
    for (const k of Object.keys(CLIPS)) { const c = mc ? mc[k] : find(k === 'attack' && WEAPON.has(file) ? CLIPS.weapon : CLIPS[k]); if (c) this.actions[k] = this.mixer.clipAction(c); }
    for (const k of ['attack', 'hit', 'die', 'work']) { const a = this.actions[k]; if (a) { a.setLoop(k === 'work' ? THREE.LoopRepeat : THREE.LoopOnce, Infinity); a.clampWhenFinished = true; } }
    this.cur = null; this.oneShot = null; if (mf) { fitSpeed(this.actions, CREATURES[kind]?.rate); this.nat = natural(mf, height * (SIZE[mf] || 1), FLYERS.has(kind)); this.standY = this.model.position.y; this.gap = g.userData.gap * s; }
    if (mf && FLYERS.has(kind)) { this.baseY = this.model.position.y; this.lift = height * 0.7; this.model.position.y += this.lift; } // the bat's flying clip plays at ground level, so lift it
    this.set('idle');
  }
  set(name, fade = 0.15) {
    const a = this.actions[name] || this.actions.idle; if (!a || this.cur === a) return;
    a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.play(); if (this.cur) this.cur.crossFadeTo(a, fade, false); this.cur = a; this.curName = name;
  }
  // one-shot action (attack/hit) that returns to the base state when finished
  fire(name) { const a = this.actions[name]; if (!a) return; this.set(name, 0.08); this.oneShotT = a.getClip().duration / (a.timeScale || 1); }
  update(dt, state, speed) {
    if (this.gap && state === 'die') this.model.position.y = Math.max(this.standY - this.gap, this.model.position.y - dt * this.gap); // settle onto the ground
    if (this.lift && state === 'die') this.model.position.y = Math.max(this.baseY, this.model.position.y - dt * 2.4); // a shot-down flyer falls to the floor
    if (this.oneShotT > 0) { this.oneShotT -= dt; if (this.oneShotT > 0 && state !== 'die') { this.mixer.update(dt); return; } }
    if (state === 'move' || state === 'run') { const a = this.actions[state] || this.actions.move; if (a) a.timeScale = THREE.MathUtils.clamp(speed, 0.6, this.nat ? 3.2 : 1.8); }
    this.set(state); this.mixer.update(dt);
  }
  dispose() { this.mixer.stopAllAction(); this.mixer.uncacheRoot(this.model); }
}

// a placed copy of a dungeon kit piece, scaled so the kit's 2-unit grid fits one tile
export function piece(name, scale = 0.5) {
  const src = kit && kit[name]; const g = new THREE.Group(); if (!src) return g;
  const c = src.clone(true); c.position.set(0, 0, 0); c.rotation.set(0, 0, 0); c.scale.setScalar(scale); g.add(c); return g;
}
export function pieceGeometry(name) { // merged geometry + materials of one kit piece, for instancing
  const src = kit && kit[name]; if (!src) return null; const out = [];
  src.updateMatrixWorld(true); src.traverse(o => { if (o.isMesh) out.push({ geo: o.geometry, mat: o.material }); }); return out;
}
export const hasKit = () => !!kit;
