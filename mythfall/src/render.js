// Mythfall 3D view. Reads the World; never changes it. Every object shown is a downloaded model (assets.js);
// rings, health bars and the minimap are interface markers.
import * as THREE from 'three';
import { Puppet, piece, pieceParts, defs, school } from './assets.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { camPos, gfxLevel, pixelRatio, lerpYaw, isTouch, perfSlow } from './camera.js';
import { BUILD_PARTS, NODE_PARTS } from './buildings.js';
import { NATURAL } from './animspeed.js';
import { Fog, fogScene } from './fog.js';
const UP_Y = new THREE.Vector3(0, 1, 0);
export const wallTier = (T) => T?.ups?.fortwall ? 3 : T?.ups?.stonewall ? 2 : 1;
const LITE = typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches;
import { BUILDS, POWERS , DAY_LEN } from './data.js';
export const TEAMC = [0x3aa0ff, 0xff4a3a, 0xbbbbbb];
const lerpAng = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
const WATER_Y = -0.14;
// how each kind of land looks: ground colours, water, sky, and which downloaded scenery models stand on it
const BIOME_LOOK = {
  meadow: { ground: 0x4f7a2c, ground2: 0x3d6524, shore: 0xc9b98a, bed: 0x5a4f37, rock: 0x86827a, water: 0x2f7d99, sky: 0x9ccbe8, deco: ['Bush_Round', 'Bush_Large', 'Bush_Round', 'Bush2'], grass: 'Grass' },
  forest: { ground: 0x3f6a26, ground2: 0x2f5520, shore: 0xb9a97a, bed: 0x4f4632, rock: 0x7f7c74, water: 0x2c7590, sky: 0x9cc6df, deco: ['Bush_Round', 'Bush_Large', 'Bush1', 'Bush3'], grass: 'Grass' },
  autumn: { ground: 0x6d6a30, ground2: 0x7d5a2a, shore: 0xb7a37a, bed: 0x564832, rock: 0x86807a, water: 0x2f6f88, sky: 0xc4d2da, deco: ['Bush1_autumn', 'Bush2_autumnred', 'Bush3_autumn', 'Rock2'], grass: 'Grass3_dry' },
  taiga: { ground: 0x4a5e36, ground2: 0x3a4c2e, shore: 0xa9a084, bed: 0x45443a, rock: 0x7a7b7e, water: 0x2d6a80, sky: 0xb2c6d4, deco: ['Bush1_dark', 'Bush3_dark', 'Rock1', 'Rock3'], grass: 'Grass3' },
  snow: { ground: 0xe6edf1, ground2: 0xcfdbe3, shore: 0xb2c6d0, bed: 0x4f5a63, rock: 0x7b7e86, water: 0x3b6f87, sky: 0xc9d7e2, deco: ['Bush1_snow', 'Bush3_snow', 'Rock1', 'Rock3'], grass: null },
  desert: { ground: 0xd8b878, ground2: 0xc79f62, shore: 0x8f9f55, bed: 0x6f6145, rock: 0x9b7655, water: 0x2a95a6, sky: 0xbfd6e6, deco: ['Cactus', 'Cactus2', 'Cactus3', 'Bones', 'Rock2'], grass: null },
  savanna: { ground: 0xb79c52, ground2: 0xa18640, shore: 0x8c8a4e, bed: 0x6a5a3c, rock: 0x9a8064, water: 0x3a8a96, sky: 0xc8d8e2, deco: ['Bush2_olive', 'Rock2', 'Bush3_olive', 'Bones'], grass: 'Grass3_dry' },
  jungle: { ground: 0x2f6a2a, ground2: 0x245a22, shore: 0x9a9a62, bed: 0x3e3a2a, rock: 0x6f7a68, water: 0x2f8a7e, sky: 0xa8cfd8, deco: ['Bush1_jungle', 'Bush3_jungle', 'Bush_Large', 'Bush2_jungle'], grass: 'Grass' },
  marsh: { ground: 0x4b5a35, ground2: 0x3c4a2b, shore: 0x5c6a3c, bed: 0x34342a, rock: 0x6f6e66, water: 0x48685a, sky: 0xaab8b6, deco: ['Bush2_dark', 'Bush3_olive', 'DeadTree_1', 'Bush_Round'], grass: 'Grass3_olive' },
  highlands: { ground: 0x66784a, ground2: 0x7a7866, shore: 0xa7a08a, bed: 0x4a4a42, rock: 0x8a8680, water: 0x3a7290, sky: 0xaec4d6, deco: ['Rock1', 'Rock2', 'Rock3', 'Bush1_dark'], grass: 'Grass3' },
};
const TREE_LOOK = { Tree_1: ['Tree_1', 1.6], Tree_3: ['Tree_3', 1.5], Oak: ['Tree3', 1.45], Autumn: ['Tree2_autumn', 1.4], AutumnRed: ['Tree3_autumnred', 1.4], Spruce: ['Tree1_dark', 1.35], SpruceTall: ['Tree4_dark', 1.3], Pine: ['Tree1_snow', 1.35], PineTall: ['Tree4_snow', 1.3], Palm: ['BigPalmTree', 0.62], PalmJ: ['SmallPalmTree', 0.95], DeadTree: ['DeadTree', 0.75], Acacia: ['Tree2_olive', 1.3], Acacia2: ['Tree3_olive', 1.25], Jungle: ['Tree4_jungle', 1.5], Swamp: ['Tree2_dark', 1.3] };
const DECO_SCALE = { Bush_Round: 1.1, Bush_Large: 0.9, Bush2: 1.1, Cactus: 1.1, Cactus2: 1.0, Cactus3: 1.0, Bones: 0.8, Rock1: 0.5, Rock2: 0.6, Rock3: 0.45, DeadTree_1: 0.9 };
const GRASS = new THREE.Color().setRGB(0.07 * 2.2, 0.1219 * 2.2, 0.0479 * 2.2, THREE.LinearSRGBColorSpace); // the pack's own grass colour

export class View {
  constructor(canvas) {
    this.canvas = canvas; this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.r.outputColorSpace = THREE.SRGBColorSpace; this.r.toneMapping = THREE.ACESFilmicToneMapping; this.r.toneMappingExposure = 1.15; this.r.shadowMap.enabled = true; this.r.shadowMap.type = isTouch ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap; this.r.shadowMap.autoUpdate = !isTouch; this.shFrame = 0; // phones redraw shadows every other frame
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(0x9ccbe8); this.scene.fog = new THREE.Fog(0x9ccbe8, 40, 90);
    this.cam = new THREE.PerspectiveCamera(45, 1, 0.1, 300); this.camT = { x: 12, z: 36, dist: 22, pitch: 0.95, yaw: 0 }; this.camC = { ...this.camT };
    this.scene.add(this.hemi = new THREE.HemisphereLight(0xeef4ff, 0x4a5a30, 1.9)); const sun = this.sun = new THREE.DirectionalLight(0xfff0d8, 2.4); sun.position.set(-30, 50, 20); this.scene.add(sun); this.scene.add(sun.target);
    const sc = sun.shadow.camera; sc.left = sc.bottom = -34; sc.right = sc.top = 34; sc.near = 1; sc.far = 140; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; this.applyQuality();
    this.units = new Map(); this.fx = []; this.ringGeo = new THREE.RingGeometry(0.34, 0.44, 20).rotateX(-Math.PI / 2); this.plane = new THREE.PlaneGeometry(1, 1);
  }
  tc(t) { return t === 2 || t == null ? TEAMC[2] : t === this.team ? TEAMC[0] : TEAMC[1]; } // you are always blue
  applyQuality() { // sharper rendering, real shadows on High and Ultra
    const q = gfxLevel(); this.r.setPixelRatio(pixelRatio(q, this.canvas.clientWidth || innerWidth)); const size = q === 'ultra' ? (isTouch ? 2048 : 4096) : isTouch ? 1024 : 2048;
    const touch = matchMedia('(pointer:coarse)').matches; this.sun.castShadow = q !== 'low' && !perfSlow(); this.r.shadowMap.needsUpdate = true; // shadows on High and Ultra, sharp enough to read
    if (this.sun.shadow.mapSize.x !== size) { this.sun.shadow.mapSize.set(size, size); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; }
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight; if (w && h) this.r.setSize(w, h, false);
  }
  resize() { const w = this.canvas.clientWidth, h = this.canvas.clientHeight; this.r.setPixelRatio(pixelRatio(gfxLevel(), w || innerWidth)); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  inst(name, list, scale = 1) { // many copies of one kit model in one draw call
    const parts = pieceParts(name); if (!parts.length || !list.length) return null; const geos = [], mats = [];
    for (const p of parts) { const g = p.geo.clone(); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); for (const k of ['position', 'normal', 'uv']) { const a = g.attributes[k]; if (a && (a.normalized || !(a.array instanceof Float32Array))) { const n = a.itemSize, f = new Float32Array(a.count * n); for (let i = 0; i < a.count; i++) for (let c = 0; c < n; c++) f[i * n + c] = a.getComponent(i, c); g.setAttribute(k, new THREE.BufferAttribute(f, n)); } } geos.push(g); mats.push(p.mat); }
    if (geos.some(g => g.attributes.uv)) { for (const g of geos) if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); } // keep texture coordinates, so textured leaves and bark show
    const m = new THREE.InstancedMesh(mergeGeometries(geos, true), mats.length > 1 ? mats : mats[0], list.length); const M = new THREE.Matrix4(), q = new THREE.Quaternion();
    (this.props ||= []).push([m, list]); list.forEach((o, i) => { q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, o.r || 0); const s = (o.s || 1) * scale; M.compose(new THREE.Vector3(o.x, o.y ?? (this.W ? this.W.hAt(o.x, o.z) - 0.05 : 0), o.z), q, new THREE.Vector3(s, s, s)); m.setMatrixAt(i, M); });
    this.world.add(m); return m;
  }
  // grass, flowers and small decorative rocks under a new building are cleared away, so nothing pokes through its floor (trees, rocks and mines must be used up first)
  clearProps(x, z, r) { const Z = new THREE.Matrix4().makeScale(0, 0, 0); for (const [m, list] of this.props || []) { if (this.treeSets?.some(t => t[0] === m) || m === this.stumps) continue; let ch = false; list.forEach((o, i) => { if (!o.gone && Math.hypot(o.x - x, o.z - z) < r) { o.gone = true; m.setMatrixAt(i, Z); ch = true; } }); if (ch) m.instanceMatrix.needsUpdate = true; } }
  setWorld(W, team, fog = true) { this.props = [];
    if (this.world) this.scene.remove(this.world); for (const [, o] of this.units) { this.scene.remove(o.g); o.pup.dispose(); } this.units.clear();
    this.W = W; this.team = team; const world = this.world = new THREE.Group(); this.scene.add(world);
    const ground = this.terrain(W); world.add(ground); this.ground = ground;
    const BIO = BIOME_LOOK[W.biome] || BIOME_LOOK.meadow; this.bio = BIO;
    this.scene.background.set(BIO.sky); this.scene.fog.color.set(BIO.sky);
    if (W.wet && W.wet.some(v => v === 1 || v === 2)) { const wm = new THREE.MeshStandardMaterial({ color: BIO.water, transparent: true, opacity: 0.7, roughness: 0.12, metalness: 0.25, depthWrite: false }); const water = this.water = new THREE.Mesh(new THREE.PlaneGeometry(W.W + 80, W.H + 80).rotateX(-Math.PI / 2), wm); water.position.set(W.W / 2, WATER_Y, W.H / 2); water.renderOrder = 1; water.receiveShadow = true; world.add(water); } else this.water = null;
    // scenery for the map's land: green meadow, desert or frozen north (Quaternius Ruins, Desert and Nature packs)
    const bush = [], bushL = [], grass = [], extra = {};
    for (const d of W.deco) { const k = d.k; const o = { x: d.x, z: d.z, r: d.r, s: 0.9 + k * 0.5 }; const pick = BIO.deco[Math.floor(k * BIO.deco.length) % BIO.deco.length]; (extra[pick] ||= []).push(o); }
    // every tree on the map can be chopped: one instanced set per kind of tree
    const byKind = {}; for (const g of W.groves) { const kind = TREE_LOOK[g.kind] ? g.kind : (g.v < 0.5 ? 'Tree_1' : 'Tree_3'); (byKind[kind] ||= []).push({ x: g.x, z: g.z, r: g.v * 40, s: 0.85 + (g.v * 7 % 1) * 0.35, n: g }); }
    let sd = 7; const rr = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    if (BIO.grass) for (let i = 0; i < 900; i++) { const x = rr() * W.W, z = rr() * W.H; if (W.wetAt(x, z)) continue; grass.push({ x, z, r: rr() * 6, s: 0.5 + rr() * 0.6 }); }
    this.treeSets = Object.entries(byKind).map(([k, list]) => [this.inst(TREE_LOOK[k][0], list, TREE_LOOK[k][1]), list, TREE_LOOK[k][1]]); this.stumps = this.inst('Stump', W.groves.map(g => ({ x: g.x, z: g.z, r: g.v * 40, s: 1e-4 })), 2.4); this.felled = new Set();
    for (const [name, list] of Object.entries(extra)) this.inst(name, list, DECO_SCALE[name] || (/^Bush\d/.test(name) ? 0.9 : 1)); if (grass.length) this.inst(BIO.grass, grass, BIO.grass === 'Grass' ? 0.9 : 0.7);
    // schools of fish swimming in circles where boats can fish
    this.schools = (W.fish || []).map((f, i) => { const g = new THREE.Group(); g.position.set(f.x, WATER_Y - 0.12, f.z); const fish = []; for (let k = 0; k < 4; k++) { const s = school(); if (!s) break; s.m.scale.setScalar(0.0022 * (0.8 + (k % 3) * 0.15)); g.add(s.m); fish.push({ ...s, a: k * 1.57 + i, r: 0.7 + (k % 2) * 0.5, sp: 0.8 + k * 0.12 }); } world.add(g); return { f, g, fish }; });
    // bases
    this.bmesh = new Map(); if (this.ghostG) { this.scene.remove(this.ghostG); this.ghostG = null; this.ghostK = null; }
    this.syncBuilds();
    // trees to chop and berry bushes, from the ruins pack
    this.nmesh = W.berries.map(n => [n, 'berries']).map(([n, k]) => { const g = this.assemble(NODE_PARTS[k]); g.position.set(n.x, W.hAt(n.x, n.z), n.z); g.rotation.y = (n.x * 7 + n.z) % 6; world.add(g); return { n, g, k }; });
    // gold deposits: rock outcrops with gold ore showing, and a mine cart; they shrink as they are mined
    const GOLD = new THREE.MeshStandardMaterial({ color: 0xf2c14e, metalness: 0.75, roughness: 0.32, emissive: 0x3a2600 });
    const ore = (s) => { const c = piece('CrystalRock', s); let i = 0; c.traverse(o => { if (o.isMesh) { if (i++ > 0) o.material = GOLD; } }); return c; };
    this.mmesh = W.mines.map(m => { const g = new THREE.Group(); const parts = []; for (const [dx, dz, s, k] of [[0, 0, 2.6, 'RockTall'], [1.3, 0.7, 2.2, 'ore'], [-1.1, 0.8, 2.0, 'ore'], [0.3, -1.2, 1.9, 'ore'], [-1.4, -0.9, 1.6, 'RockLarge'], [1.5, -0.9, 1.7, 'ore']]) { const c = k === 'ore' ? ore(s) : piece(k, s); c.position.set(dx, 0, dz); c.rotation.y = dx * 3 + dz; g.add(c); parts.push(c); } const cart = piece('Cart', 0.6); cart.position.set(2.4, 0, 1.6); cart.rotation.y = 0.6; g.add(cart); g.userData.parts = parts; g.position.set(m.x, W.hAt(m.x, m.z), m.z); world.add(g); return g; });
    // stone quarries: piles of grey boulders
    this.qmesh = W.quarries.map(q => { const g = new THREE.Group(); const parts = []; for (const [dx, dz, s, k] of [[0, 0, 2.8, 'RockLarge'], [1.4, 0.8, 2.2, 'RockTall'], [-1.2, 0.9, 2.4, 'RockLarge'], [0.4, -1.3, 2.0, 'RockTall'], [-1.3, -1.0, 1.8, 'RockLarge'], [1.6, -0.8, 1.6, 'RockLarge']]) { const c = piece(k, s); c.position.set(dx, 0, dz); c.rotation.y = dx * 2.3 + dz * 1.7; g.add(c); parts.push(c); } g.userData.parts = parts; g.position.set(q.x, W.hAt(q.x, q.z), q.z); world.add(g); return g; });
    // shrines: a fox statue on a stone floor, ring shows the owner
    // relics: a small chest on a glowing ring; carried, it floats over the hero; at home it sits beside the temple
    this.rmesh = (W.relics || []).map(r => { const g = new THREE.Group(); const c = piece('Chest', 0.55); g.add(c); const ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 0.95, 32).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xbfe7ff, transparent: true, opacity: 0.85, depthWrite: false })); ring.position.y = 0.06; g.add(ring); g.userData.ring = ring; g.userData.chest = c; this.world.add(g); return g; });
    this.smesh = W.shrines.map(s => { const g = new THREE.Group(); const f = piece('Floor_Diamond', 1.6); g.add(f); const st = piece('Statue_Fox', 0.75); st.position.y = 0.18; g.add(st); for (const a of [0, 1, 2, 3]) { const c = piece('Column_Round_Short', 0.8); c.position.set(Math.cos(a * Math.PI / 2 + 0.78) * 2.4, 0, Math.sin(a * Math.PI / 2 + 0.78) * 2.4); g.add(c); } const ring = new THREE.Mesh(new THREE.RingGeometry(3.3, 3.6, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); ring.position.y = 0.06; g.add(ring); g.userData.ring = ring; g.position.set(s.x, W.hAt(s.x, s.z), s.z); world.add(g); return g; });
    const aniso = this.r.capabilities.getMaxAnisotropy(); world.traverse(o => { if (o.isMesh) { o.castShadow = o !== ground && o !== this.water; o.receiveShadow = true; for (const m of [].concat(o.material)) if (m?.map && m.map.anisotropy !== aniso) { m.map.anisotropy = aniso; m.map.needsUpdate = true; } } });
    this.selRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffe060, transparent: true, opacity: 0.8, depthWrite: false })); this.selRing.visible = false; this.selRing.position.y = 0.08; world.add(this.selRing);
    const h = W.teams[team].home; this.camT.x = this.camC.x = h.x; this.camT.z = this.camC.z = h.z;
    if (this.fog) this.fog.off(); this.fog = fog ? new Fog(W, team) : null; fogScene(this.scene); this.fogT = 0;
  }
  flag(team) { const f = piece('Flag_Wall', 1); f.traverse(o => { if (o.isMesh && o.material.name === 'Flag') { o.material = o.material.clone(); o.material.color.set(this.tc(team)).multiplyScalar(0.55); } }); return f; }
  // put a building or a grove together from its kit pieces (see buildings.js)
  assemble(parts, team) { const g = new THREE.Group(); for (const p of parts) { const m = p.name === 'FLAG' ? this.flag(team) : piece(p.name, 1); m.scale.setScalar(p.s); m.position.set(p.x, p.y, p.z); m.rotation.y = p.ry; if (p.rz) m.rotation.z = p.rz; g.add(m); } if (this.sun?.castShadow !== undefined) g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; }
  syncBuilds() {
    const W = this.W; if (!W || !this.world) return;
    for (const b of W.builds) {
      let g = this.bmesh.get(b.id);
      if (!g) { this.clearProps(b.x, b.z, BUILDS[b.kind].r + 0.3); g = this.assemble(BUILD_PARTS[b.kind] || BUILD_PARTS.tower, b.team); g.position.set(b.x, this.groundUnder(b.x, b.z, BUILDS[b.kind].r), b.z); g.userData.y0 = g.position.y; const ang = Math.atan2(W.W / 2 - b.x, W.H / 2 - b.z); g.rotation.y = b.kind === 'dock' && b.water ? Math.atan2(b.water.x - b.x, b.water.z - b.z) : b.kind === 'temple' || b.kind === 'tower' ? (b.team ? -Math.PI / 2 : Math.PI / 2) : Math.round(ang / (Math.PI / 2)) * Math.PI / 2; this.world.add(g); this.bmesh.set(b.id, g); }
      if (b.kind === 'wall') { const tier = b.gate ? 'g' : wallTier(W.teams[b.team]); if (g.userData.tier !== tier) { const ng = this.assemble(BUILD_PARTS[tier === 'g' ? 'gate' : tier === 3 ? 'wall3' : tier === 2 ? 'wall2' : 'wall'], b.team); if (tier === 'g') ng.userData.leaf = ng.children[1]; ng.position.copy(g.position); ng.userData.tier = tier; this.world.remove(g); this.world.add(ng); this.bmesh.set(b.id, ng); g = ng; } this.alignWall(b, g);
        if (g.userData.leaf) { let open = false; for (const u of W.units) if (!u.dead && !u.inside && u.team === b.team && !u.flying && Math.abs(u.x - b.x) < 3 && Math.abs(u.z - b.z) < 3) { open = true; break; } const L = g.userData.leaf; L.position.y += ((open ? -2.3 : 0) - L.position.y) * Math.min(1, (this._dt || 0.016) * 5); } }
      if (b.dead) { g.visible = false; continue; } g.visible = !this.fog || b.team === this.team || this.fog.isExp(b.x, b.z);
      const p = b.done ? 1 : Math.max(0.12, b.prog || 0); g.scale.set(1, p, 1);
    }
  }
  // a see-through copy of a building that follows the pointer while you choose where to put it
  // rain or snow: thin falling streaks that follow the camera (an effect, like spell sparks)
  weatherFx(wk) { const want = wk === 'rain' || wk === 'snow' ? wk : null; if (this.wxK !== want) { if (this.wx) { this.scene.remove(this.wx); this.wx.geometry.dispose(); this.wx = null; } this.wxK = want; if (want) { const n = isTouch || perfSlow() ? 500 : 1100; const pos = new Float32Array(n * 3); for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - 0.5) * 60; pos[i * 3 + 1] = Math.random() * 25; pos[i * 3 + 2] = (Math.random() - 0.5) * 60; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); this.wx = new THREE.Points(g, new THREE.PointsMaterial({ color: want === 'snow' ? 0xffffff : 0xaac4e0, size: want === 'snow' ? 0.16 : 0.07, transparent: true, opacity: want === 'snow' ? 0.9 : 0.55, depthWrite: false })); this.wx.frustumCulled = false; this.scene.add(this.wx); } }
    if (this.wx) { const p = this.wx.geometry.attributes.position, a = p.array, dt = this._dt || 0.016, sp = this.wxK === 'snow' ? 2.2 : 16; for (let i = 0; i < a.length; i += 3) { a[i + 1] -= sp * dt; if (this.wxK === 'snow') a[i] += Math.sin(a[i + 1] + i) * dt * 0.4; if (a[i + 1] < 0) a[i + 1] += 25; } p.needsUpdate = true; const c = this.camT || { x: 0, z: 0 }; this.wx.position.set(c.x, 0, c.z); } }
  shake(s) { this.shakeK = Math.max(this.shakeK || 0, s); }
  ghost(kind, x, z, ok) {
    if (!kind) { if (this.ghostG) this.ghostG.visible = false; return; }
    if (!this.ghostG || this.ghostK !== kind) {
      if (this.ghostG) this.scene.remove(this.ghostG); this.ghostK = kind; this.ghostG = this.assemble(BUILD_PARTS[kind], this.team); this.ghostMats = [];
      this.ghostG.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.55; o.material.depthWrite = false; o.castShadow = false; this.ghostMats.push(o.material); } });
      const ring = new THREE.Mesh(new THREE.RingGeometry(BUILDS[kind].r - 0.1, BUILDS[kind].r + 0.15, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x60ff80, transparent: true, opacity: 0.9, depthWrite: false })); ring.position.y = 0.08; this.ghostG.add(ring); this.ghostRing = ring; this.scene.add(this.ghostG);
    }
    this.ghostG.visible = true; this.ghostG.position.set(x, this.groundUnder(x, z, BUILDS[kind].r), z); const ang = Math.atan2(this.W.W / 2 - x, this.W.H / 2 - z); const dw = kind === 'dock' ? this.W.dockWater(x, z) : null; this.ghostG.rotation.y = dw ? Math.atan2(dw.x - x, dw.z - z) : Math.round(ang / (Math.PI / 2)) * Math.PI / 2;
    this.ghostRing.material.color.set(ok ? 0x60ff80 : 0xff5040);
  }
  unitObj(u) {
    const pup = new Puppet(u.kind, u.champ ? this.W?.teams[u.team]?.skin : u.kind === 'gatherer' && u.id % 2 ? 'm_villager-woman' : null); pup.root.traverse(o => { if (o.isMesh) o.castShadow = true; }); const g = new THREE.Group(); g.add(pup.root); const d = defs[u.kind];
    const ring = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ color: this.tc(u.team), transparent: true, opacity: 0.9, depthWrite: false })); ring.position.y = 0.05; ring.scale.setScalar(u.champ ? 2.4 : Math.max(1.1, d.h * 0.9)); g.add(ring);
    const bar = new THREE.Group(); const bg = new THREE.Mesh(this.plane, new THREE.MeshBasicMaterial({ color: 0x000000, depthTest: false, transparent: true, opacity: 0.6 })); bg.scale.set(u.champ ? 1.6 : 0.9, 0.12, 1); bar.add(bg);
    const fg = new THREE.Mesh(this.plane, new THREE.MeshBasicMaterial({ color: this.tc(u.team), depthTest: false })); fg.scale.set(bg.scale.x - 0.04, 0.08, 1); fg.position.z = 0.001; bar.add(fg); bg.renderOrder = 10; fg.renderOrder = 11; bar.position.y = d.h + (u.flying ? 1.6 : 0.35); g.add(bar);
    const loads = {}; if (u.kind === 'gatherer') for (const [k, name, sc] of [['gold', 'Coin_Pile', 4], ['wood', 'Crate', 0.28], ['food', 'Bucket', 0.9]]) { const m = piece(name, sc); m.position.set(0, d.h * 0.9, 0); m.visible = false; g.add(m); loads[k] = m; }
    return { g, pup, ring, bar, fg, bgW: bg.scale.x, loads, lx: u.x, lz: u.z, spd: 0, team: u.team };
  }
  // a wall piece lines up with the nearest wall piece next to it, or faces away from its own temple
  alignWall(b, g) { let best = null, bd = 3.6; for (const o of this.W.builds) if (o !== b && !o.dead && o.kind === 'wall' && o.team === b.team) { const d = Math.hypot(o.x - b.x, o.z - b.z); if (d < bd) { bd = d; best = o; } }
    if (best) g.rotation.y = Math.atan2(-(best.z - b.z), best.x - b.x); else { const h = this.W.teams[b.team].home; g.rotation.y = Math.atan2(b.x - h.x, b.z - h.z); } }
  syncUnits(dt) {
    const W = this.W; const seen = new Set();
    for (const u of W.units) {
      let o = this.units.get(u.id); if (o && o.team !== u.team) { this.scene.remove(o.g); o.pup.dispose(); o = null; }
      if (!o) { o = this.unitObj(u); this.units.set(u.id, o); this.scene.add(o.g); o.g.position.set(u.x, W.hAt(u.x, u.z), u.z); }
      seen.add(u.id); o.g.visible = !u.inside && (!this.fog || u.team === this.team || this.fog.isVis(u.x, u.z)); if (u.inside) continue;
      // the game moves units 30 times a second; glide between those steps so movement is smooth at any frame rate
      if (o.sx == null || Math.hypot(u.x - o.sx, u.z - o.sz) > 3) { o.sx = u.x; o.sz = u.z; o.lx = u.x; o.lz = u.z; } else { const k = Math.min(1, dt * 16); o.sx += (u.x - o.sx) * k; o.sz += (u.z - o.sz) * k; }
      const mv = Math.hypot(o.sx - o.lx, o.sz - o.lz) / Math.max(dt, 1e-3); o.lx = o.sx; o.lz = o.sz; o.spd += (mv - o.spd) * Math.min(1, dt * 8);
      const gy = u.naval ? WATER_Y + (defs[u.kind].swim ? -0.08 : Math.sin(W.time * 1.6 + u.id) * 0.05) : Math.max(W.hAt(o.sx, o.sz), u.flying ? -9 : -0.6); o.g.position.set(o.sx, gy + (u.flying ? (u.dead ? Math.max(0.05, 1.4 - (u.deadT || 0) * 2.4) : 1.4 + Math.sin(W.time * 2 + u.id) * 0.15) : 0), o.sz); o.ring.position.y = u.flying ? -1.35 : u.naval ? 0.3 : 0.05; if (u.naval && !defs[u.kind].swim) { o.pup.root.rotation.z = Math.sin(W.time * 1.3 + u.id) * 0.035; o.pup.root.rotation.x = Math.sin(W.time * 1.1 + u.id * 2) * 0.025; }
      o.g.rotation.y = lerpAng(o.g.rotation.y, Math.atan2(u.fx || 0, u.fz || 1), Math.min(1, dt * 12));
      let st = 'idle'; if (u.dead) st = 'die'; else if (u.praying && o.spd < 0.3) st = 'pray'; else if (u.stun > 0.1 || u.root > 0) st = 'hit'; else if (u.kind === 'gatherer' && (u.work > 0 || u.building) && o.spd < 0.35 && u.atkAnim > -1) { st = 'work'; o.moving = false; } else if ((o.moving = o.moving ? o.spd > 0.18 : o.spd > 0.45)) { const nat = o.pup.nat || NATURAL[u.kind]; st = nat ? (o.spd > nat.move * 1.5 ? 'run' : 'move') : (o.spd > 3.8 ? 'run' : 'move'); o.ts = nat ? o.spd / nat[st] : o.spd / 2.5; }
      if (!u.dead && u.atkAnim > 0.2 && !o.af) { o.pup.fire('attack'); o.af = true; } if (u.atkAnim <= 0) o.af = false;
      if (!u.dead && u.hitT > 0.15 && !o.hf && st !== 'work' && !(u.atkAnim > 0)) { o.pup.fire('hit'); o.hf = true; } if (u.hitT <= 0) o.hf = false;
      // far-away units animate less often, which saves a lot of work on phones
      const far = Math.abs(u.x - this.camC.x) + Math.abs(u.z - this.camC.z) > this.camC.dist * 1.6; o.acc = (o.acc || 0) + dt; if (!far || u.champ || (o.tick = ((o.tick || 0) + 1) % 4) === 0) { o.pup.update(o.acc, st, o.ts || 1); o.acc = 0; }
      if (u.dead) { o.ring.visible = o.bar.visible = false; if (!(u.prey && u.meat > 0)) o.g.position.y -= Math.max(0, u.deadT - (u.naval ? 0.5 : 2)) * (u.naval ? 0.5 : 0.3); if (u.naval && !defs[u.kind].swim) o.pup.root.rotation.z = Math.min(0.6, u.deadT * 0.3); continue; }
      o.ring.visible = true; const f = Math.max(0, u.hp / u.maxhp); o.fg.scale.x = (o.bgW - 0.04) * f; o.fg.position.x = -(o.bgW - 0.04) / 2 * (1 - f);
      o.bar.quaternion.copy(o.g.quaternion).invert().multiply(this.cam.quaternion); o.bar.visible = f < 0.999 || !!u.champ; for (const k in o.loads) o.loads[k].visible = u.carry > 0 && (u.carryType || 'gold') === k;
      o.ring.material.opacity = u.root > 0 ? 1 : 0.9; const sel = !!this.selIds?.has(u.id); if (sel !== !!o.sel) { o.sel = sel; o.ring.material.color.set(sel ? 0xffe060 : (u.prey ? 0x8a7a50 : this.tc(u.team))); o.ring.scale.multiplyScalar(sel ? 1.35 : 1 / 1.35); }
    }
    for (const [id, o] of this.units) if (!seen.has(id)) { this.scene.remove(o.g); o.pup.dispose(); this.units.delete(id); }
  }
  // ---- effects: thrown kit models, lightning lines, rings ----
  // ---- spells and missiles: downloaded crystal, rock and meteor models, glowing in the spell's colour ----
  glowMat(col) { this.gm ||= new Map(); let m = this.gm.get(col); if (!m) { m = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.8, roughness: 0.35 }); this.gm.set(col, m); } return m; }
  glow(name, s, col) { const m = piece(name, s); const mat = this.glowMat(col); m.traverse(o => { if (o.isMesh) { o.material = mat; o.castShadow = false; } }); return m; }
  sparks(x, y, z, col, n, o = {}) {
    if (LITE) n = Math.ceil(n * 0.5); // phones: half as many sparks, same look
    if (this.fog && !this.fog.isVis(x, z)) return; // nothing to see in the fog
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.28, sp = (o.spread ?? 1.5) * (0.4 + Math.random() * 0.6), rr = (o.r || 0) * Math.sqrt(Math.random());
      const m = o.plain ? piece(o.model || 'Rock', (o.s || 0.5) * (0.6 + Math.random() * 0.8)) : this.glow(o.model || 'Crystal', (o.s || 0.1) * (0.6 + Math.random() * 0.8), col);
      m.position.set(x + Math.cos(a) * rr, y + (o.h || 0) * Math.random() + (this.W ? Math.max(WATER_Y, this.W.hAt(x, z)) : 0), z + Math.sin(a) * rr); m.rotation.set(Math.random() * 6, Math.random() * 6, 0); this.scene.add(m);
      const life = (o.life || 0.8) * (0.7 + Math.random() * 0.6), sw = o.swirl ? 1 : 0;
      this.fx.push({ o: m, t: life, max: life, vel: [Math.cos(a + sw * 1.4) * sp * (o.out ?? 1), (o.up ?? 2) * (0.5 + Math.random()), Math.sin(a + sw * 1.4) * sp * (o.out ?? 1)], grav: o.grav ?? 3, spin: 5, shrink: true, s0: m.scale.x });
    }
  }
  shot(e) {
    const hex = e.k === 'hex', fire = e.k === 'fire'; let m, col = 0;
    if (e.k === 'arrow') { m = new THREE.Group(); const a = piece('Arrow', 0.7); a.position.y = -0.5; m.add(a); m.userData.aim = true; }
    if (m) { /* arrow */ } else if (hex) { col = 0xb060ff; m = this.glow('Crystal', 0.2, col); } else if (fire) { col = 0xff7a20; m = piece('Meteor', e.fly ? 0.55 : 0.4); } else m = piece('Rock', e.k === 'tower' ? 1.3 : 0.9);
    if (this.fog && !this.fog.isVis(e.x1, e.z1) && !this.fog.isVis(e.x2, e.z2)) m.visible = false;
    this.scene.add(m); const life = hex || fire ? 0.45 : 0.35;
    this.fx.push({ o: m, t: life, max: life, from: [e.x1, (e.y || (e.fly ? 1.8 : 0.9)) + Math.max(WATER_Y, this.W.hAt(e.x1, e.z1)), e.z1], to: [e.x2, 0.7 + Math.max(WATER_Y, this.W.hAt(e.x2, e.z2)), e.z2], spin: m.userData.aim ? 0 : hex ? 9 : fire ? 4 : 10, aim: !!m.userData.aim, trail: col ? { col, t: 0 } : null,
      end: col ? () => { this.sparks(e.x2, 0.7, e.z2, col, hex ? 10 : 8, { spread: 2.2, up: 1.6, life: 0.5 }); this.ring(e.x2, e.z2, col, hex ? 1.4 : 1.2, 0.35); } : null });
  }
  // aiming a god power: a ring the size of the power's area follows your finger or mouse (interface marker)
  showAim(x, z, r, col) { if (!this.aim) { this.aim = new THREE.Group(); const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 56).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false, depthTest: false })); const disc = new THREE.Mesh(new THREE.CircleGeometry(0.9, 56).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false, depthTest: false })); ring.renderOrder = disc.renderOrder = 20; this.aim.add(ring, disc); this.aim.userData = { ring, disc }; this.scene.add(this.aim); }
    const a = this.aim; a.visible = true; a.userData.ring.material.color.set(col); a.userData.disc.material.color.set(col); a.scale.setScalar(r); a.position.set(x, 0.15 + (this.W ? Math.max(WATER_Y, this.W.hAt(x, z)) : 0), z); }
  hideAim() { if (this.aim) this.aim.visible = false; }
  ring(x, z, col, r, life = 0.6) { const m = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: col, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.position.set(x, 0.12 + (this.W ? Math.max(WATER_Y, this.W.hAt(x, z)) : 0), z); this.scene.add(m); this.fx.push({ o: m, t: life, max: life, grow: r, own: true }); }
  bolt(x, z, col = 0xcfe6ff) { const pts = []; let px = x + (Math.random() - 0.5) * 2, pz = z + (Math.random() - 0.5) * 2; for (let i = 0; i <= 8; i++) { const k = i / 8; pts.push(new THREE.Vector3(px + (x - px) * k + (Math.random() - 0.5) * 0.8 * (1 - k), 18 * (1 - k), pz + (z - pz) * k + (Math.random() - 0.5) * 0.8 * (1 - k))); } const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col })); this.scene.add(l); this.fx.push({ o: l, t: 0.25, max: 0.25, own: true }); this.flash = 0.15; }
  scatter(name, x, z, n, r, life, s = 1) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, d = Math.random() * r; const m = piece(name, s * (0.7 + Math.random() * 0.6)); m.position.set(x + Math.cos(a) * d, this.W ? this.W.hAt(x + Math.cos(a) * d, z + Math.sin(a) * d) : 0, z + Math.sin(a) * d); m.rotation.y = Math.random() * 6; this.scene.add(m); this.fx.push({ o: m, t: life, max: life, pop: true }); } }
  onEvent(e) {
    switch (e.type) {
      case 'shot': this.shot(e); break;
      case 'finale': this.shake(0.55); this.sparks(e.x, 2.2, e.z, 0xffd060, 26, { r: 2.5, spread: 3, up: 3.5, life: 0.9 }); this.ring(e.x, e.z, 0xffffff, 4.2, 0.4); break;
      case 'burn': this.sparks(e.x, 0.6, e.z, 0xff7a20, 18, { r: 2.2, spread: 1.4, up: 2.4, life: 0.8 }); this.ring(e.x, e.z, 0xff5a10, 2.6, 0.45); break;
      case 'power': { const c = { bolt: 0xbfe0ff, gale: 0xe0f4ff, tempest: 0x8fb0ff, pack: 0x7adf6a, vines: 0x5aa040, stampede: 0xa08060, mend: 0x80ff90, flare: 0xffa040, rebirth: 0xffe080, tide: 0x7ad8ff, whirl: 0x3ac0d0, kraken: 0x2a90c0, plague: 0x7ab030, shadows: 0x6a30a0, eclipse: 0x9a40d0 }[e.key]; this.ring(e.x, e.z, c, { bolt: 2.5, gale: 5, tempest: 6, vines: 4.5, mend: 4.5, flare: 4, rebirth: 6, tide: 4, whirl: 4.5, kraken: 3 }[e.key] || 2, 0.8);
        if (e.key === 'plague') { this.sparks(e.x, 0.3, e.z, 0x8ac040, 34, { r: R, spread: 0.5, up: 0.8, grav: -0.2, life: 2, s: 0.14 }); }
        if (e.key === 'shadows') { this.sparks(e.x, 0.1, e.z, 0x6a30a0, 30, { r: 1.5, spread: 1, up: 3, grav: 0, life: 1.4 }); }
        if (e.key === 'eclipse') { this.flash = 0; this.sparks(e.x, 4, e.z, 0x9a40d0, 40, { r: R, up: -0.5, grav: 2, life: 1.6 }); this.ring(e.x, e.z, 0x2a0a40, 6, 1.4); }
        if (e.key === 'tide') { this.sparks(e.x, 0.1, e.z, 0x9ae4ff, 34, { r: 1, spread: 6, up: 2.2, grav: 5, life: 0.9, s: 0.14 }); this.ring(e.x, e.z, 0xd8f6ff, 5, 0.7); }
        if (e.key === 'whirl') { this.sparks(e.x, 0.2, e.z, 0x3ac0d0, 40, { r: 3.5, spread: 3, up: 0.4, grav: 0, swirl: true, life: 2.2 }); this.sparks(e.x, 0.2, e.z, 0xe8fbff, 16, { r: 1, spread: 2, up: 0.3, grav: 0, swirl: true, life: 1.6 }); }
        if (e.key === 'kraken') { this.sparks(e.x, 0.1, e.z, 0xd8f6ff, 40, { r: 1.5, spread: 3, up: 5, grav: 7, life: 1.3, s: 0.16 }); this.ring(e.x, e.z, 0x9ae4ff, 6, 1.2); }
        const R = POWERS[e.key]?.r || 2;
        if (e.key === 'bolt') { this.bolt(e.x, e.z); this.bolt(e.x, e.z); this.sparks(e.x, 0.3, e.z, 0xbfe0ff, 18, { spread: 4, up: 3, life: 0.7 }); }
        if (e.key === 'gale') this.sparks(e.x, 0.6, e.z, 0xe8f6ff, 26, { r: 1, spread: 6, up: 0.8, grav: 0, swirl: true, life: 1.1 });
        if (e.key === 'tempest') this.sparks(e.x, 6, e.z, 0x8fb0ff, 20, { r: R, up: 0.4, grav: 6, life: 1.2 });
        if (e.key === 'pack' || e.key === 'stampede') this.sparks(e.x, 0.3, e.z, 0xffe060, 16, { r: 2, spread: 2, up: 3, life: 0.9 });
        if (e.key === 'vines') this.sparks(e.x, 0.2, e.z, 0x5aff60, 22, { r: R, spread: 0.6, up: 2.5, grav: 0.5, life: 1.2 });
        if (e.key === 'mend') this.sparks(e.x, 0.2, e.z, 0x80ff90, 30, { r: R, spread: 0.3, up: 2.2, grav: -0.6, life: 1.4 });
        if (e.key === 'rebirth') { this.sparks(e.x, 0.2, e.z, 0xffe080, 36, { r: R, spread: 0.4, up: 4, grav: -0.5, life: 1.8 }); this.sparks(e.x, 0.2, e.z, 0xffffff, 12, { r: 1, spread: 0.2, up: 7, grav: 0, life: 1.4 }); }
        if (e.key === 'flare') for (let i = 0; i < 6; i++) { const a = Math.random() * 6.28, d = Math.random() * R, x = e.x + Math.cos(a) * d, z = e.z + Math.sin(a) * d; const m = piece('Meteor', 0.8); this.scene.add(m); const t = 0.35 + i * 0.08; this.fx.push({ o: m, t, max: t, from: [x + 3, 14, z - 2], to: [x, 0.2, z], spin: 3, trail: { col: 0xff8a30, t: 0 }, end: () => { this.sparks(x, 0.3, z, 0xffa040, 10, { spread: 3, up: 3, life: 0.6 }); this.ring(x, z, 0xff7a20, 1.6, 0.4); } }); } if (e.key === 'vines') this.scatter('Bush_Round', e.x, e.z, 10, 4.5, 4, 0.7); if (e.key === 'flare') this.scatter('Woodfire', e.x, e.z, 8, 4, 2, 1.4); if (e.key === 'gale') this.scatter('Grass', e.x, e.z, 16, 5, 0.8, 1.4); break; }
      case 'strike': this.bolt(e.x, e.z, 0x9fb8ff); this.ring(e.x, e.z, 0x9fb8ff, 2.2, 0.4); this.sparks(e.x, 0.3, e.z, 0x9fb8ff, 10, { spread: 3, up: 3, life: 0.6 }); break;
      case 'heal': this.sparks(e.x, 0.3, e.z, 0x80ff90, 7, { r: 0.4, spread: 0.3, up: 2, grav: -0.5, life: 1, s: 0.08 }); this.ring(e.x, e.z, 0x80ff90, 0.9, 0.4); break;
      case 'ability': { const col = { whirl: 0xff8040, slam: 0xd0c0a0, warcry: 0xffd040, bloom: 0x80ff90, surge: 0x5ad0ff, drain: 0xa050e0 }[e.ab] || 0xffffff; this.ring(e.x, e.z, col, e.ab === 'bloom' ? 6 : e.r || 4, 0.6); if ((e.rank || 1) >= 2) this.ring(e.x, e.z, 0xffe060, (e.r || 4) + 0.6, 0.8);
        if (e.ab === 'surge') this.sparks(e.x, 0.3, e.z, col, 26 + 8 * (e.rank || 1), { r: 1, spread: 7, up: 2, grav: -0.6, life: 0.7 });
        if (e.ab === 'drain') this.sparks(e.x, 1, e.z, col, 22, { r: e.r || 4, spread: -3, up: 0.6, grav: 0, life: 0.8 });
        if (e.ab === 'whirl') this.sparks(e.x, 0.8, e.z, col, 18, { r: 1.5, spread: 5, up: 0.5, grav: 0, swirl: true, life: 0.5 });
        if (e.ab === 'slam') this.sparks(e.x, 0.1, e.z, 0, 12, { plain: true, model: 'Rock', s: 0.9, r: 1.5, spread: 3, up: 4, grav: 9, life: 0.9 });
        if (e.ab === 'warcry') this.sparks(e.x, 0.5, e.z, col, 20, { r: 2, spread: 0.5, up: 3, grav: -0.3, life: 1.2 });
        if (e.ab === 'bloom') this.sparks(e.x, 0.2, e.z, col, 28, { r: 6, spread: 0.3, up: 2, grav: -0.5, life: 1.3 });
        break; }
      case 'tamed': { const u = this.W.units.find(v => v.id === e.id); if (u) { this.ring(u.x, u.z, 0xffe060, 2.5, 0.8); this.sparks(u.x, 0.4, u.z, 0xffe060, 14, { r: 1, spread: 1, up: 3, life: 1 }); } break; }
      case 'wreck': { const b = this.bmesh.get(e.id); if (b) b.visible = false; this.scatter('Wall_Broken', e.x, e.z, 5, 3, 600, 0.8); break; }
      case 'level': { const u = this.W.units.find(v => v.id === e.id); if (u) { this.ring(u.x, u.z, 0xffe060, 3, 1); this.sparks(u.x, 0.2, u.z, 0xffe060, 16, { r: 0.8, spread: 0.3, up: 4, grav: -0.3, life: 1.2 }); } break; }
    }
  }
  render(dt, follow) { this._dt = dt;
    const W = this.W; if (!W) return;
    if (this.fog) { this.fog.update(dt); this.fog.draw(dt); } this.fogT -= dt; if (this.fogT <= 0) { this.fogT = 0.5; fogScene(this.scene); }
    this.syncUnits(dt);
    for (const f of this.fx) {
      if (f.vel) { const p = f.o.position; p.x += f.vel[0] * dt; p.y = Math.max(0.05, p.y + f.vel[1] * dt); p.z += f.vel[2] * dt; f.vel[1] -= f.grav * dt; }
      if (f.spin) { f.o.rotation.y += f.spin * dt; f.o.rotation.x += f.spin * 0.6 * dt; }
      if (f.shrink) f.o.scale.setScalar(f.s0 * Math.min(1, f.t / f.max * 2.2));
      if (f.trail && f.o.visible) { f.trail.t -= dt; if (f.trail.t <= 0) { f.trail.t = LITE ? 0.07 : 0.035; this.sparks(f.o.position.x, f.o.position.y, f.o.position.z, f.trail.col, 1, { spread: 0.2, up: 0.3, grav: 0, life: 0.3, s: 0.07 }); } }
      f.t -= dt; const k = 1 - f.t / f.max; if (f.t <= 0 && f.end) { const cb = f.end; f.end = null; cb(); } if (f.aim) { const p0 = f.o.position.clone(); f.o.userData.p0 = p0; } if (f.from) f.o.position.set(f.from[0] + (f.to[0] - f.from[0]) * k, f.from[1] + (f.to[1] - f.from[1]) * k + Math.sin(k * Math.PI) * 0.8, f.from[2] + (f.to[2] - f.from[2]) * k); if (f.aim && f.o.userData.p0) { const d = f.o.position.clone().sub(f.o.userData.p0); if (d.lengthSq() > 1e-8) f.o.quaternion.setFromUnitVectors(UP_Y, d.normalize()); } if (f.grow) { f.o.scale.setScalar(0.2 + f.grow * k); f.o.material.opacity = 1 - k; } if (f.pop && f.max < 10) f.o.scale.setScalar(Math.min(1, (f.max - f.t) * 4) * Math.min(1, f.t * 3)); if (f.t <= 0) { this.scene.remove(f.o); if (f.own) f.o.geometry.dispose(); } }
    this.fx = this.fx.filter(f => f.t > 0);
    (W.relics || []).forEach((r, i) => { const g = this.rmesh?.[i]; if (!g) return; const car = r.carrier != null ? W.units.find(u => u.id === r.carrier) : null; let x = r.x, z = r.z, y = W.hAt(x, z); if (r.home >= 0) { const tp = W.teams[r.home]?.temple; if (tp) { const a = i * 1.7; x = tp.x + Math.cos(a) * (tp.r + 1.2); z = tp.z + Math.sin(a) * (tp.r + 1.2); y = W.hAt(x, z); } }
      if (car) { y = W.hAt(car.x, car.z) + 2.4 + Math.sin(W.time * 3) * 0.12; g.userData.chest.scale.setScalar(0.6); g.userData.ring.visible = false; g.userData.chest.rotation.y += this._dt || 0.016; } else { g.userData.chest.scale.setScalar(1); g.userData.ring.visible = r.home < 0; g.userData.ring.material.opacity = 0.55 + Math.sin(W.time * 2.5 + i) * 0.3; }
      g.position.set(x, y, z); g.visible = !this.fog || (car ? (car.team === this.team || this.fog.isVis(x, z)) : this.fog.isExp(x, z)); });
    // day and night, and the weather: the sun dims and cools at night, fog thickens the haze
    { const f = (W.time % DAY_LEN) / DAY_LEN; const nightK = Math.max(0, Math.min(1, (f - 0.6) / 0.06)) * Math.max(0, Math.min(1, (1.0 - f) / 0.06)); const wk = W.weather?.k; const dim = (wk === 'rain' ? 0.75 : wk === 'fog' ? 0.85 : wk === 'snow' ? 0.9 : 1);
      if (this.sun) { this.sun.intensity = (2.4 - 1.8 * nightK) * dim; this.sun.color.setRGB(1 - 0.45 * nightK, 0.94 - 0.3 * nightK, 0.85 + 0.1 * nightK); } if (this.hemi) this.hemi.intensity = (1.9 - 1.1 * nightK) * dim;
      this.weatherFx(wk); }
    W.shrines.forEach((s, i) => { this.smesh[i].visible = !this.fog || this.fog.isExp(s.x, s.z); const r = this.smesh[i].userData.ring; r.material.color.set(s.own >= 0 ? this.tc(s.own) : s.cap < 0 ? 0x9cd0ff : s.cap > 0 ? 0xffb0a0 : 0xffd23a); r.scale.setScalar((0.75 + 0.25 * (s.own >= 0 ? 1 : Math.abs(s.cap))) * (1 + 0.06 * Math.sin(W.time * 4))); r.material.opacity = 0.75 + 0.25 * Math.sin(W.time * 4); r.material.transparent = true; /* a glowing ring marks each shrine, even in the fog */ });
    const shrink = (g, f) => { const ps = g.userData.parts, show = Math.ceil(f * ps.length); ps.forEach((c, i) => { c.visible = i < show; }); g.visible = f > 0; };
    W.mines.forEach((m, i) => shrink(this.mmesh[i], Math.max(0, m.gold / (m.max || 4000))));
    W.quarries.forEach((q, i) => shrink(this.qmesh[i], Math.max(0, q.stone / (q.max || 900))));
    // felled trees leave a stump; a tree being chopped shakes a little
    if (this.treeSets) { const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), P = new THREE.Vector3(), S = new THREE.Vector3(); for (const [m, list, sc] of this.treeSets) { if (!m) continue; let dirty = false; list.forEach((o, i) => { const g = o.n; const gone = g.wood <= 0; if (gone && !this.felled.has(g)) { this.felled.add(g); M.makeScale(0, 0, 0); m.setMatrixAt(i, M); dirty = true; const k = W.groves.indexOf(g); Q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, g.v * 40); M.compose(P.set(g.x, W.hAt(g.x, g.z) - 0.05, g.z), Q, S.setScalar(2.4)); if (this.stumps) { this.stumps.setMatrixAt(k, M); this.stumps.instanceMatrix.needsUpdate = true; } } else if (!gone && g.wood < g.max && g.wood !== o.last) { o.last = g.wood; o.shake = 0.35; } if (o.shake > 0) { o.shake -= dt; const a = Math.sin(o.shake * 40) * 0.04 * (o.shake / 0.35); Q.setFromEuler(new THREE.Euler(a, o.r || 0, a * 0.6)); const s = (o.s || 1) * sc; M.compose(P.set(o.x, 0, o.z), Q, S.setScalar(s)); m.setMatrixAt(i, M); dirty = true; } }); if (dirty) m.instanceMatrix.needsUpdate = true; } }
    for (const o of this.nmesh) { const amt = o.n.food, f = Math.max(0, amt / o.n.max); const kids = o.g.children; const show = Math.ceil(f * kids.length); kids.forEach((c, i) => { c.visible = i < show; }); }
    this.syncBuilds();
    for (const b of W.builds) { const g = this.bmesh.get(b.id); if (g && !b.dead) g.position.y = (g.userData.y0 || 0) + (b.hitT > 0 ? Math.sin(W.time * 60) * 0.03 : 0); if (b.hitT > 0) b.hitT -= dt; }
    if (follow) { const lead = 2 * Math.cos(this.camT.pitch); this.camT.x = follow.x + Math.sin(this.camT.yaw) * lead; this.camT.z = follow.z + Math.cos(this.camT.yaw) * lead; }
    const c = this.camC, t = this.camT, k = Math.min(1, dt * 6); for (const key of ['x', 'z', 'dist', 'pitch']) c[key] += (t[key] - c[key]) * k; c.yaw = lerpYaw(c.yaw || 0, t.yaw || 0, k);
    const gyT = Math.max(0, W.hAt(c.x, c.z)); c.gy = c.gy == null ? gyT : c.gy + (gyT - c.gy) * Math.min(1, dt * 3); const cp = camPos(c); const camFloor = Math.max(0, W.hAt(cp.x, cp.z), W.hAt((cp.x + c.x) / 2, (cp.z + c.z) / 2)) + 1.6; this.cam.position.set(cp.x, Math.max(cp.y + c.gy, camFloor), cp.z); /* the camera never dips into a hill or mountain behind it */ this.cam.lookAt(c.x, c.gy, c.z); if (this.shakeK > 0.01) { const k = this.shakeK; this.cam.position.x += (Math.random() - 0.5) * k; this.cam.position.y += (Math.random() - 0.5) * k * 0.6; this.cam.position.z += (Math.random() - 0.5) * k; this.shakeK *= Math.pow(0.02, dt); }
    { const wk = this.W?.weather?.k, k = wk === 'fog' ? 0.45 : wk === 'rain' || wk === 'snow' ? 0.75 : 1; this.scene.fog.near = (c.dist + 40) * k; this.scene.fog.far = (c.dist + 120) * k; } // only the far distance fades, so the battle stays crisp
    this.sun.target.position.set(c.x, 0, c.z); this.sun.position.set(c.x - 30, 50, c.z + 20);
    if (this.flash > 0) { this.flash -= dt; this.scene.background.set(0xffffff); } else this.scene.background.set(this.bio?.sky ?? 0x9ccbe8);
    if (this.water) this.water.position.y = WATER_Y + Math.sin(W.time * 0.8) * 0.015;
    if (this.schools) for (const s of this.schools) { const live = s.f.food > 0; s.g.visible = live && (!this.fog || this.fog.isExp(s.f.x, s.f.z)); if (!s.g.visible) continue; const near = Math.abs(s.f.x - c.x) + Math.abs(s.f.z - c.z) < c.dist * 1.8; for (const f of s.fish) { f.a += dt * f.sp; f.m.position.set(Math.cos(f.a) * f.r, Math.sin(f.a * 2) * 0.05, Math.sin(f.a) * f.r); f.m.rotation.y = -f.a; if (near) f.mixer.update(dt); } }
    if (isTouch) this.r.shadowMap.needsUpdate = (this.shFrame++ & 1) === 0;
    this.r.render(this.scene, this.cam);
  }
  pick(cx, cy) { const r = this.canvas.getBoundingClientRect(); const v = new THREE.Vector2((cx - r.left) / r.width * 2 - 1, -(cy - r.top) / r.height * 2 + 1); const ray = new THREE.Raycaster(); ray.setFromCamera(v, this.cam); const o = ray.ray.origin, d = ray.ray.direction; if (Math.abs(d.y) < 1e-4) return null; let h = 0, p = null; for (let i = 0; i < 4; i++) { const tt = (h - o.y) / d.y; if (tt <= 0) return null; p = { x: o.x + d.x * tt, z: o.z + d.z * tt }; h = this.W ? Math.max(WATER_Y, this.W.hAt(p.x, p.z)) : 0; } return p; }
  groundUnder(x, z, r) { const W = this.W; if (!W) return 0; let lo = 9; for (const [dx, dz] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) lo = Math.min(lo, Math.max(-0.1, W.hAt(x + dx, z + dz))); return lo; }
  // the ground: one mesh shaped by the map's hills and river beds, coloured for its land
  terrain(W) { const BIO = BIOME_LOOK[W.biome] || BIOME_LOOK.meadow; const step = gfxLevel() === 'low' ? 2 : 1; const geo = new THREE.PlaneGeometry(W.W + 80, W.H + 80, Math.round((W.W + 80) / step), Math.round((W.H + 80) / step)).rotateX(-Math.PI / 2); const pos = geo.attributes.position, col = new Float32Array(pos.count * 3); const c = new THREE.Color(), base = new THREE.Color(BIO.ground), dark = new THREE.Color(BIO.ground2), shore = new THREE.Color(BIO.shore), bed = new THREE.Color(BIO.bed), rock = new THREE.Color(BIO.rock);
    const wetNear = (x, z, r) => { for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { const w = W.wetAt(x + dx, z + dz); if (w === 1 || w === 2) return true; } return false; };
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) + W.W / 2, z = pos.getZ(i) + W.H / 2; const cx = Math.min(W.W - 0.5, Math.max(0.5, x)), cz = Math.min(W.H - 0.5, Math.max(0.5, z)); const h = W.hAt(cx, cz); pos.setY(i, h); const w = W.wetAt(cx, cz); const n = (Math.sin(x * 0.37 + z * 0.21) + Math.sin(z * 0.53 - x * 0.17) + Math.sin(x * 1.7) * 0.3) * 0.25 + 0.5;
      c.copy(base).lerp(dark, Math.min(1, Math.max(0, n * 0.8 + (h > 1 ? -0.2 : 0.1)))); if (h > 2.1 || w === 3) c.lerp(rock, Math.min(1, (h - 2.1) * 0.8 + (w === 3 ? 0.6 : 0))); if (w === 1 || w === 2) c.copy(bed); else if (wetNear(cx, cz, 1)) c.lerp(shore, 0.75); else if (wetNear(cx, cz, 2)) c.lerp(shore, 0.35); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals(); const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0 })); m.position.set(W.W / 2, 0, W.H / 2); m.receiveShadow = true; return m; }
}
