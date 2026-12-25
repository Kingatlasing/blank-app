// Every model here is a downloaded CC0 model (Quaternius and Kenney packs), the same low-poly look as the other games.
// Nothing is drawn in code: kit pieces are only recoloured where the pack shipped them without colours.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const files = new Map(); // file -> gltf
const kitParts = {};      // node name -> Object3D
const templates = {};     // kind -> { obj, skinned, clips }

// a file that fails to download is tried again, so a weak signal never hangs the loading screen
const loadOne = (url, tries = 4) => new Promise((res, rej) => loader.load(url, res, undefined, e => tries > 1 ? setTimeout(() => loadOne(url, tries - 1).then(res, rej), 900) : rej(e)));

// kind: [file or kit part, size, how to size ('h' height, 'w' widest side, 'f' footprint)]
export const KINDS = {
  // heroes (skins)
  hero: ['adventurer', 1.0, 'h'], rogue: ['rogue', 1.0, 'h'], ranger: ['hooded_adventurer', 1.0, 'h'], king: ['monarch', 1.05, 'h'],
  pirate: ['pirate', 1.0, 'h'], worker: ['worker', 0.95, 'h'], soldier: ['soldier', 1.0, 'h'],
  // creatures
  slime: ['slime_spiky', 0.55, 'h'], imp: ['mushroom_imp', 0.6, 'h'], blob: ['blob_wizard', 0.65, 'h'], crab: ['crab', 0.5, 'h'],
  bee: ['armored_bee', 0.6, 'h'], dragon: ['dragon_whelp', 0.9, 'h'], yeti: ['yeti', 1.5, 'h'], orc: ['orc_brute', 1.4, 'h'], dino: ['dino', 1.3, 'h'],
  deer: ['deer', 1.0, 'h'], stag: ['stag', 1.25, 'h'], zombie: ['zombie', 1.0, 'h'], grunt: ['zombie_grunt', 0.8, 'h'], skeleton: ['skeleton', 1.0, 'h'], ghost: ['ghost', 0.9, 'h'],
  // props
  crystal: ['crystal', 0.55, 'h'], gem: ['gem_pink', 0.4, 'h'], coin: ['coin', 0.4, 'h'], meteor: ['meteor', 0.45, 'w'], pebble: ['rock_small', 0.35, 'w'],
  boulder: ['rock_large', 1.1, 'w'], spire: ['rock_tall', 1.3, 'w'], ore: ['crystal_rock', 0.8, 'h'], stump: ['stump', 0.45, 'h'],
  chest: ['chest', 0.6, 'w'], target: ['target', 0.9, 'h'], campfire: ['campfire', 0.6, 'w'], fence: ['fence', 0.9, 'w'], blaster: ['blaster_a', 0.5, 'w'], bigblaster: ['blaster_h', 0.7, 'w'], blasterC: ['blaster_c', 0.6, 'w'], blasterE: ['blaster_e', 0.6, 'w'], blasterK: ['blaster_k', 0.7, 'w'],
  oak: ['tree_oak', 2.2, 'h'], pine: ['tree_pine', 2.4, 'h'],
  tree: ['@Tree1', 2.4, 'h'], tree2: ['@Tree2', 2.6, 'h'], tree3: ['@Tree3', 2.2, 'h'], tree4: ['@Tree4', 2.4, 'h'],
  bush: ['@Bush1', 0.7, 'h'], bush2: ['@Bush2', 0.6, 'h'], grass: ['@Grass1', 0.3, 'h'], grass2: ['@Grass2', 0.3, 'h'],
  rock: ['@Rock1', 0.7, 'h'], rock2: ['@Rock2', 0.6, 'h'], rock3: ['@Rock3', 0.8, 'h'],
  crate: ['@Crate', 0.75, 'h'], barrel: ['@Barrel', 0.8, 'h'], column: ['@Column', 1.8, 'h'], pedestal: ['@Pedestal', 0.6, 'h'], torch: ['@Torch', 1.0, 'h'],
  spikes: ['@Trap_spikes', 0.92, 'f'], trapdoor: ['@Trapdoor_open', 0.95, 'f'], coins: ['@Coin_Pile', 0.5, 'w'], woodfire: ['@Woodfire', 0.7, 'w'], skull: ['@Skull', 0.3, 'w'],
  floor: ['@Floor_Modular', 1.0, 'f'], stonefloor: ['@Floor_SquareLarge', 1.0, 'f'], diamondfloor: ['@Floor_Diamond', 1.0, 'f'], wall: ['@Wall_Modular', 1.0, 'w'],
  arch: ['@Arch_Round', 1.8, 'h'], archdoor: ['@Arch_Door', 1.8, 'h'], statue: ['@Statue_Stag', 1.3, 'h'], ruinwall: ['@Wall_Broken', 1.0, 'w'], cart: ['@Cart', 1.0, 'w'],
  log: ['@WoodLog', 1.0, 'w'], heart: ['@Heart', 0.4, 'h'], scroll: ['@Scroll', 0.4, 'w'], sword: ['@Sword_big', 0.8, 'w'], armor: ['@Armor_Metal', 0.5, 'h'],
  tower: ['@Tower', 3.2, 'h'], windmill: ['@Windmill', 3.4, 'h'], barn: ['@SmallBarn', 2.4, 'h'], silo: ['@Silo', 3.0, 'h'], dummy: ['@Dummy', 1.1, 'h'], watchtower: ['@WatchTowerWRoof', 3.4, 'h'], coop: ['@ChickenCoop', 1.4, 'h'],
  cactus: ['@Cactus', 1.4, 'h'], palm: ['@BigPalmTree', 3.0, 'h'], deadtree: ['@DeadTree', 2.2, 'h'],
};
// the words players can use with spawn() in Scene Magic (friendly names)
export const SPAWNABLE = ['tree', 'pine', 'oak', 'bush', 'rock', 'boulder', 'crystal', 'gem', 'coin', 'chest', 'deer', 'stag', 'slime', 'imp', 'blob', 'crab', 'bee', 'dragon', 'yeti', 'orc', 'dino', 'zombie', 'skeleton', 'ghost', 'hero', 'king', 'worker', 'crate', 'barrel', 'tower', 'windmill', 'barn', 'statue', 'campfire', 'cactus', 'palm', 'mushroom', 'stump', 'target', 'torch', 'column', 'fence'];
const ALIAS = { mushroom: 'imp' };
export const kindOf = k => ALIAS[k] || k;

const CLIPS = {
  idle: [/\|Idle$/, /^Idle$/, /Flying_Idle$/, /Skeleton_Idle$/, /Man_Idle$/, /Idle/],
  walk: [/\|Walk$/, /^Walk$/, /Fast_Flying$/, /Skeleton_Running$/, /Man_Walk$/],
  run: [/\|Run$/, /^Run$/, /\|Gallop$/, /^Gallop$/, /Fast_Flying$/, /Skeleton_Running$/, /Man_Run$/, /Walk$/],
  attack: [/Sword_Slash$/, /Man_SwordSlash$/, /Dagger_Attack$/, /\|Attack$/, /\|Punch_Right$/, /\|Punch$/, /^Punch$/, /Bite_Front$/, /Headbutt$/, /Skeleton_Attack$/, /\|Weapon$/],
  shoot: [/Idle_Shoot$/, /Idle_Gun_Shoot$/, /Gun_Shoot$/, /Run_Gun$/, /Punch/],
  hit: [/HitRecieve$/, /HitReact$/, /RecieveHit$/, /Idle_HitReact_Left$/, /HitRecieve/],
  die: [/\|Death$/, /^Death$/, /Skeleton_Death$/, /Man_Death$/, /Death/, /Dea$/],
  jump: [/Gallop_Jump$/, /Man_RunningJump$/, /\|Jump$/, /^Jump$/, /\|Roll$/, /Man_Jump$/],
  cheer: [/\|Wave$/, /Man_Clapping$/, /\|Yes$/, /^Yes$/, /\|Dance$/, /Interact$/, /Eating$/],
  dance: [/\|Dance$/, /\|Yes$/, /Man_Clapping$/, /\|Wave$/],
  no: [/\|No$/, /HitRe/],
  spawn: [/Skeleton_Spawn$/, /\|Jump$/],
};
function pick(anims) { const out = {}; for (const k in CLIPS) for (const re of CLIPS[k]) { const c = anims.find(a => re.test(a.name)); if (c) { out[k] = c; break; } } return out; }

const MAT = {
  leaf: new THREE.MeshStandardMaterial({ color: 0x5fa03a, roughness: 0.9, flatShading: true }),
  bark: new THREE.MeshStandardMaterial({ color: 0x7a5232, roughness: 1, flatShading: true }),
  rock: new THREE.MeshStandardMaterial({ color: 0x8d8f94, roughness: 1, flatShading: true }),
  grass: new THREE.MeshStandardMaterial({ color: 0x6cb544, roughness: 1, flatShading: true }),
};

// only: a list of kinds to load (a smaller game that needs a few models); kits: which kit files those kinds come from
export async function loadAll(onProgress, only = null, onlyKits = null) {
  const want = only ? Object.fromEntries(Object.entries(KINDS).filter(([k]) => only.includes(k))) : KINDS;
  const used = new Set(Object.values(want).map(v => v[0]).filter(f => f[0] !== '@'));
  const kits = onlyKits || ['dungeon_kit', 'nature_kit', 'ruins_kit', 'items_kit', 'medieval_kit', 'desert_kit'];
  const list = [...used, ...kits]; let done = 0; const tick = () => onProgress && onProgress(++done / (list.length + 1));
  const [desertPal] = await Promise.all([kits.includes('desert_kit') ? new Promise(r => new THREE.TextureLoader().load('assets/models/Desert_Palette.png', r, undefined, () => r(null))) : null]); tick();
  if (desertPal) { desertPal.colorSpace = THREE.SRGBColorSpace; desertPal.magFilter = desertPal.minFilter = THREE.NearestFilter; desertPal.generateMipmaps = false; }
  const failed = [];
  await Promise.all(list.map(f => loadOne(`assets/models/${f}.glb`).then(g => {
    if (kits.includes(f)) {
      const root = g.scene.children.length === 1 ? g.scene.children[0] : g.scene;
      for (const c of [...root.children]) {
        if (f === 'nature_kit') { const meshes = []; c.traverse(o => o.isMesh && meshes.push(o)); for (const o of meshes) o.geometry.computeBoundingBox(); const low = meshes.length > 1 ? meshes.reduce((a, b) => a.geometry.boundingBox.min.y <= b.geometry.boundingBox.min.y ? a : b) : null; for (const o of meshes) o.material = /^Rock/.test(c.name) ? MAT.rock : /^Grass/.test(c.name) ? MAT.grass : (/^Tree/.test(c.name) && o === low) ? MAT.bark : MAT.leaf; }
        if (f === 'desert_kit' && desertPal) { const m = new THREE.MeshStandardMaterial({ map: desertPal, roughness: 0.9, flatShading: true }); c.traverse(o => { if (o.isMesh) o.material = m; }); }
        c.traverse(o => { if (o.isMesh && o.material && o.material.name === 'Texture_Leaves' && !o.material.map) o.material = MAT.leaf; });
        kitParts[c.name] = c;
      }
    } else files.set(f, g);
    tick();
  }).catch(e => { console.warn('model failed', f, e); failed.push(f); tick(); })));
  for (const k in want) build(k);
  return failed;
}

function build(kind) {
  const [src, size, mode] = KINDS[kind];
  let obj, clips = {}, skinned = false;
  if (src[0] === '@') { const p = kitParts[src.slice(1)]; if (!p) return; obj = p.clone(true); obj.position.set(0, 0, 0); obj.rotation.set(0, 0, 0); obj.scale.set(1, 1, 1); }
  else { const g = files.get(src); if (!g) return; obj = SkeletonUtils.clone(g.scene); clips = pick(g.animations); g.scene.traverse(o => { if (o.isSkinnedMesh) skinned = true; }); }
  obj.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (skinned) o.frustumCulled = false; } });
  // measure in the idle pose so feet sit on the ground
  if (clips.idle) { const m = new THREE.AnimationMixer(obj); m.clipAction(clips.idle).play(); m.update(0.01); obj.updateMatrixWorld(true); }
  const box = new THREE.Box3().setFromObject(obj, true); const sz = box.getSize(new THREE.Vector3()); const c = box.getCenter(new THREE.Vector3());
  const s = mode === 'h' ? size / (sz.y || 1) : mode === 'w' ? size / (Math.max(sz.x, sz.z, sz.y) || 1) : size / (Math.max(sz.x, sz.z) || 1);
  const inner = new THREE.Group(); inner.add(obj); obj.position.set(-c.x, -box.min.y, -c.z); inner.scale.setScalar(s);
  const wrap = new THREE.Group(); wrap.add(inner);
  templates[kind] = { obj: wrap, clips, skinned, h: sz.y * s, w: Math.max(sz.x, sz.z) * s };
}
export const has = k => !!templates[kindOf(k)];
export const sizeOf = k => templates[kindOf(k)] || { h: 1, w: 1 };

// a placed model; animated ones get a mixer and play(name)
export class Thing {
  constructor(kind) {
    kind = kindOf(kind); const t = templates[kind] || templates.crate || Object.values(templates)[0];
    this.kind = kind; this.root = t.skinned ? SkeletonUtils.clone(t.obj) : t.obj.clone(true); this.h = t.h; this.w = t.w;
    this.root.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (t.skinned) o.frustumCulled = false; } });
    this.clips = t.clips; this.mixer = Object.keys(t.clips).length ? new THREE.AnimationMixer(this.root) : null; this.cur = null; this.once = 0;
    if (this.mixer) this.play('idle');
  }
  play(name, opts = {}) {
    if (!this.mixer) return 0; const clip = this.clips[name] || (name === 'run' && this.clips.walk) || this.clips.idle; if (!clip) return 0;
    const a = this.mixer.clipAction(clip); if (this.cur === a && !opts.once) return clip.duration;
    a.reset(); a.timeScale = opts.speed || 1; a.setLoop(opts.once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity); a.clampWhenFinished = !!opts.once; a.enabled = true; a.setEffectiveWeight(1); a.play();
    if (this.cur && this.cur !== a) this.cur.crossFadeTo(a, opts.fade ?? 0.15, false); this.cur = a; this.curName = name;
    if (opts.once && opts.then) this.once = { t: clip.duration / (opts.speed || 1), then: opts.then }; else this.once = 0;
    return clip.duration / (opts.speed || 1);
  }
  update(dt) { if (!this.mixer) return; this.mixer.update(dt); if (this.once) { this.once.t -= dt; if (this.once.t <= 0) { const n = this.once.then; this.once = 0; this.play(n); } } }
  glow(color = 0x66ccff, strength = 0.6) { this.root.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.emissive = new THREE.Color(color); o.material.emissiveIntensity = strength; } }); return this; }
  tint(color, amount = 0.5) { const c = new THREE.Color(color); this.root.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.lerp(c, amount); } }); return this; }
  dispose() { if (this.mixer) { this.mixer.stopAllAction(); this.mixer.uncacheRoot(this.root); } this.root.removeFromParent(); }
}
export const THREE_ = THREE;
