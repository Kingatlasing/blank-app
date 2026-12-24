// Delvewar 3D view (three.js, low-poly). Reads World state; never changes it.
import * as THREE from 'three';
import { camPos, gfxLevel, pixelRatio, lerpYaw } from './camera.js';
import { TILE, CREATURES, ROOMS, TRAPS } from './data.js';
import { Puppet, piece, pieceGeometry } from './assets.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const TEAMC = [0x3aa0ff, 0xff4a3a];
const ROCK_H = 1.3;
const c3 = (hex) => new THREE.Color(hex);
const WHITE = new THREE.Color(0xffffff);
// trap -> [dungeon kit model, scale, height]
const TRAP_PIECE = { spike: ['Trap_spikes', 0.45, 0], tar: ['Bucket', 1.1, 0], alarm: ['Torch', 0.9, 0], wooddoor: ['Arch_Door', 0.4, 0], steeldoor: ['Arch_bars', 0.4, 0],
  gas: ['Vase', 1.5, 0], flame: ['Woodfire', 0.8, 0], boulder: ['Barrel', 0.55, 0], freeze: ['Spikes', 0.4, 0], pit: ['Trapdoor_open', 0.45, 0.05], lightning: ['Column', 0.22, 0], blades: ['Sword_WallMount', 1.0, 0.3],
  lava: ['Floor_Modular', 0.5, 0.02], water: ['Floor_Modular', 0.5, 0.02], collapse: ['Floor_BricksSeparate', 0.6, 0.01] };
// danger tiles reuse the dungeon floor model with a new finish: glowing lava, still water
const TRAP_FINISH = { lava: { color: 0xff5a10, emissive: 0xff3a00, emissiveIntensity: 1.4, roughness: 0.6, metalness: 0 }, water: { color: 0x2a78c0, emissive: 0x0a2a50, emissiveIntensity: 0.5, roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.82 } };

// gold and gems show as tinted copies of the downloaded crystal rock model (no coin or bag models)
const GOLDC = new THREE.Color(0xffc83a).multiplyScalar(1.5), GEMC = new THREE.Color(0xc58cff).multiplyScalar(1.4);
function goldChunk(sc) { const g = piece('OreRock', sc); g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.color.multiply(GOLDC); } }); return g; }
export class View {
  constructor(canvas) {
    this.canvas = canvas;
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.r.setPixelRatio(pixelRatio(gfxLevel(), canvas.clientWidth || innerWidth));
    this.r.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene(); this.scene.background = c3(0x07050a); this.scene.fog = new THREE.Fog(0x07050a, 26, 60);
    this.cam = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    this.camT = { x: 8, z: 18, dist: 22, pitch: 0.95, yaw: 0 }; this.camCur = { ...this.camT };
    this.scene.add(new THREE.HemisphereLight(0xd8ccff, 0x4a3a28, 1.7));
    const sun = new THREE.DirectionalLight(0xffe2b0, 2.2); sun.position.set(-10, 30, 14); this.scene.add(sun);
    this.team = 0; this.units = new Map(); this.fxObjs = []; this.parts = []; this.labels = [];
    this.geo = {
      box: new THREE.BoxGeometry(1, 1, 1), sph: new THREE.IcosahedronGeometry(0.5, 1), sphLo: new THREE.IcosahedronGeometry(0.5, 0), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 8), cone: new THREE.ConeGeometry(0.5, 1, 6),
      ring: new THREE.RingGeometry(0.34, 0.44, 16).rotateX(-Math.PI / 2), plane: new THREE.PlaneGeometry(1, 1), tor: new THREE.TorusGeometry(0.6, 0.12, 6, 16).rotateX(Math.PI / 2),
    };
    this.mats = new Map();
    this.buildStatic();
  }
  mat(hex, opts = {}) { const k = hex + JSON.stringify(opts); if (!this.mats.has(k)) this.mats.set(k, new THREE.MeshLambertMaterial({ color: hex, ...opts })); return this.mats.get(k); }
  applyQuality() { this.resize(); }
  showSel(cells) { const m = new THREE.Matrix4(), c = new THREE.Color(); let i = 0; for (const [x, z, y, col] of cells) { if (i >= 400) break; m.makeTranslation(x + 0.5, y, z + 0.5); this.sel.setMatrixAt(i, m); this.sel.setColorAt(i, c.set(col)); i++; } this.sel.count = i; this.sel.instanceMatrix.needsUpdate = true; if (this.sel.instanceColor) this.sel.instanceColor.needsUpdate = true; }
  resize() { const w = this.canvas.clientWidth, h = this.canvas.clientHeight; this.r.setPixelRatio(pixelRatio(gfxLevel(), w || innerWidth)); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }

  buildStatic() {
    this.mapGroup = new THREE.Group(); this.scene.add(this.mapGroup);
    this.hover = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false }));
    this.hover.position.y = 0.08; this.scene.add(this.hover);
    this.rect = this.hover.clone(); this.rect.material = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.22, depthWrite: false }); this.rect.visible = false; this.scene.add(this.rect);
    // selected tiles: one see-through square per tile, coloured by what the drag will do (interface marker, not art)
    this.sel = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.94, 0.94).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.6, depthWrite: false }), 400); this.sel.count = 0; this.sel.renderOrder = 5; this.sel.frustumCulled = false; this.scene.add(this.sel);
    this.hand = new THREE.Group(); this.scene.add(this.hand); // the hand is the cursor; no drawn mesh
    this.light = new THREE.PointLight(0xff9a40, 30, 9, 1.6); this.light.position.y = 2.5; this.scene.add(this.light);
  }

  setWorld(W, team) {
    this.W = W; this.team = team;
    if (this.inst) for (const m of Object.values(this.inst)) { this.mapGroup.remove(m); m.dispose(); }
    for (const o of this.trapObjs || []) this.scene.remove(o);
    for (const [, o] of this.units) this.scene.remove(o.g);
    this.units.clear(); this.trapObjs = [];
    const N = W.W * W.H;
    const mk = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.count = 0; m.frustumCulled = false; this.mapGroup.add(m); return m; }; // always drawn: three.js measures these once, while still empty, and would then hide them for good
    // every visible map piece is an instance of a downloaded dungeon-kit model
    const inst = (name, n, sx, sy, sz, oy = 0, rot = 0, matOpts) => {
      const parts = pieceGeometry(name); const geos = [], mats = [];
      const xf = new THREE.Matrix4().compose(new THREE.Vector3(0, oy, 0), new THREE.Quaternion().setFromAxisAngle(THREE.Object3D.DEFAULT_UP, rot), new THREE.Vector3(sx, sy, sz));
      for (const p of parts || []) { const g = p.geo.clone(); for (const k of Object.keys(g.attributes)) if (!['position', 'normal'].includes(k)) g.deleteAttribute(k); if (g.attributes.position.normalized || !(g.attributes.position.array instanceof Float32Array)) { const a = g.attributes.position; const f = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { f[i * 3] = a.getX(i); f[i * 3 + 1] = a.getY(i); f[i * 3 + 2] = a.getZ(i); } g.setAttribute('position', new THREE.BufferAttribute(f, 3)); } if (g.attributes.normal && !(g.attributes.normal.array instanceof Float32Array)) { const a = g.attributes.normal; const f = new Float32Array(a.count * 3); for (let i = 0; i < a.count; i++) { f[i * 3] = a.getX(i); f[i * 3 + 1] = a.getY(i); f[i * 3 + 2] = a.getZ(i); } g.setAttribute('normal', new THREE.BufferAttribute(f, 3)); } g.applyMatrix4(xf); geos.push(g.index ? g : g); let m = p.mat; if (matOpts) { m = m.clone(); Object.assign(m, matOpts); } mats.push(m); }
      const geo = geos.length ? mergeGeometries(geos.map(g => g.index ? g : g), true) : new THREE.BufferGeometry();
      return mk(geo, mats.length > 1 ? mats : mats[0] || new THREE.MeshBasicMaterial(), n);
    };
    const P = Math.ceil(N / 3);
    this.inst = {
      rock: inst('Wall_Modular', N, 0.5, ROCK_H / 2, 2.27),
      // gold blocks: the same wall model with a shiny, softly glowing gold finish, and glowing gold ore on top
      goldrock: inst('Wall_Modular', N, 0.5, ROCK_H / 2, 2.27, 0, 0, { color: new THREE.Color(0xffcf3a), metalness: 0.7, roughness: 0.25, emissive: new THREE.Color(0xb07800), emissiveIntensity: 0.8, map: null }),
      goldore: inst('OreRock', N, 1.1, 0.9, 1.1, 0, 0, { color: new THREE.Color(0xffe066), metalness: 0.5, roughness: 0.3, emissive: new THREE.Color(0xffb000), emissiveIntensity: 1 }),
      floor: inst('Floor_Modular', N, 0.5, 0.4, 0.5, -0.05),
      seal: inst('Arch_bars', W.H * 2, 0.4, 0.4, 0.4),
      vein: inst('OreRock', N, 1.1, 0.9, 1.1),
      crate: inst('Crate', P, 0.45, 0.45, 0.45), barrel: inst('Barrel', P, 0.4, 0.4, 0.4), bucket: inst('Bucket', P, 0.8, 0.8, 0.8),
      table: inst('Table_Big', P, 0.3, 0.45, 0.3), rack: inst('Sword_WallMount', P, 0.7, 0.7, 0.7, 0.35), pedestal: inst('Pedestal', P, 0.3, 0.3, 0.3), dummy: inst('Dummy', P, 0.75, 0.75, 0.75), target: inst('TargetWithArrows', P, 1.1, 1.1, 1.1),
      bars: inst('Arch_bars', P, 0.4, 0.4, 0.4), fire: inst('Woodfire', P, 0.6, 0.6, 0.6), chest: inst('Chest', P, 0.55, 0.55, 0.55), column: inst('Column', P, 0.25, 0.3, 0.25),
      rubble: inst('Floor_BricksSeparate', N, 0.6, 0.6, 0.6), skull: inst('Skull', P, 0.7, 0.7, 0.7), vase: inst('Vase', P, 1, 1, 1),
      mark: mk(new THREE.BoxGeometry(1.02, 0.04, 1.02), new THREE.MeshBasicMaterial({ color: 0x4fc8ff, transparent: true, opacity: 0.6, depthWrite: false }), N),
    };
    { const GOLD = new THREE.MeshStandardMaterial({ color: 0xf2c14e, metalness: 0.75, roughness: 0.32, emissive: 0x3a2600 }); const v = this.inst.vein; if (Array.isArray(v.material)) v.material = v.material.map((m, i) => i === 0 ? m : GOLD); }
    // hearts: a marble pedestal with a skull, lit in the team colour. Portals: a stone arch.
    this.hearts = W.teams.map((T, i) => { if (!T.heart) return null; const g = new THREE.Group(); const ped = piece('Pedestal', 0.7); g.add(ped); const orb = piece('Skull', 2.2); orb.position.y = 1.55; g.add(orb); for (let k = 0; k < 4; k++) { const c = piece('Column', 0.45); c.position.set(k < 2 ? -1.25 : 1.25, 0, k % 2 ? -1.25 : 1.25); g.add(c); } g.position.set(T.heart.x + 0.5, 0, T.heart.z + 0.5); const pl = new THREE.PointLight(TEAMC[i], 25, 8, 1.5); pl.position.y = 2.2; g.add(pl); this.scene.add(g); g.userData.orb = orb; return g; });
    this.portals = W.teams.map((T) => { if (!T.portal) return null; const g = piece('Arch', 0.55); g.position.set(T.portal.x + 0.5, 0, T.portal.z + 0.5); const pl = new THREE.PointLight(0xb04aff, 14, 5, 1.5); pl.position.y = 1.4; g.add(pl); this.scene.add(g); return g; });
    this.mapStamp = -1; this.refreshMap(true);
    const H = W.teams[team].heart || { x: W.W / 2, z: W.H / 2 }; this.camT.x = H.x + 0.5; this.camT.z = H.z + 0.5; Object.assign(this.camCur, this.camT);
  }

  tileColor(t, x, z, seenNow) { // a light tint over the stone floor model (team ground and rooms)
    const n = ((x * 73856093) ^ (z * 19349663)) & 255; const j = 0.92 + (n / 255) * 0.12; let col;
    switch (t.t) {
      case TILE.CLAIM: col = c3(t.own === this.team ? 0xb8ccff : 0xffb8b0); break;
      case TILE.ROOM: { const rt = t.room === 'decoy' && t.own !== this.team ? 'treasury' : t.room; col = c3(0xffffff).lerp(c3(ROOMS[rt].color), 0.45); break; }
      case TILE.HEART: col = c3(0xe0d8ff); break;
      case TILE.PORTAL: col = c3(0xd8b8ff); break;
      default: col = c3(0xd8ccc0);
    }
    col.multiplyScalar(j * 2.4); if (!seenNow) col.multiplyScalar(0.45);
    return col;
  }
  refreshMap(force) {
    const W = this.W; if (!W) return;
    if (!force && !W.mapDirty && !W.mapDirtyGold && this.visStamp === this.visAge) return;
    const now = performance.now(); if (!force && now - (this.mapAt || 0) < 300) return; this.mapAt = now; // rebuild the whole map at most about three times a second (it used to happen every frame)
    W.mapDirty = false; W.mapDirtyGold = false; this.visStamp = this.visAge;
    const I = this.inst; const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const s = new THREE.Vector3(); const p = new THREE.Vector3();
    const cnt = {}; for (const k of Object.keys(I)) cnt[k] = 0;
    const vis = W.vis[this.team]; const team = this.team;
    const put = (key, x, y, z, sc = 1, col = null, rot = 0, sy = sc) => { const mesh = I[key]; const i = cnt[key]++; if (i >= mesh.instanceMatrix.count) { cnt[key]--; return; } q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, rot); p.set(x, y, z); s.set(sc, sy, sc); m.compose(p, q, s); mesh.setMatrixAt(i, m); if (col || mesh.instanceColor) mesh.setColorAt(i, col || WHITE); };
    for (let z = 0; z < W.H; z++) for (let x = 0; x < W.W; x++) {
      const t = W.tiles[z * W.W + x]; const seen = t.seen[team] || W.mode === 'sandbox'; const now = vis[z * W.W + x] || t.own === team;
      const n = ((x * 73856093) ^ (z * 19349663)) & 255; const j = 0.85 + (n / 255) * 0.25; const rot = (n & 3) * Math.PI / 2;
      const cx = x + 0.5, cz = z + 0.5;
      if (!seen) { put('rock', cx, 0, cz, 1, c3(0x3a3440).multiplyScalar(j), 0, 1 + (n % 7) * 0.02); if (t.mark[team]) put('mark', cx, 1.5, cz); continue; }
      if (t.t === TILE.SEAL) { put('seal', cx, 0, cz, 1, null, Math.PI / 2); put('floor', cx, 0, cz, 1, c3(0xffa0a0).multiplyScalar(2)); continue; }
      if (t.t === TILE.ROCK || t.t === TILE.HARD || t.t === TILE.GOLD || t.t === TILE.GEM) {
        // earth you can dig is warm brown; bedrock you cannot dig is dark slate and taller; gold blocks show gold ore on top
        const col = (t.t === TILE.HARD ? c3(0x34323e) : t.t === TILE.GOLD ? c3(0xffc22e).multiplyScalar(1.3) : t.t === TILE.GEM ? c3(0xd8a0ff) : c3(0xe2b98c)).multiplyScalar(j * (now ? 1 : 0.5));
        if (t.t === TILE.GOLD) put('goldrock', cx, 0, cz, 1, c3(0xffffff).multiplyScalar(now ? 1 : 0.55), (n & 1) * Math.PI, 1 + (n % 5) * 0.02); else put('rock', cx, 0, cz, 1, col, (n & 1) * Math.PI, (t.t === TILE.HARD ? 1.3 : 1) + (n % 5) * 0.02);
        if (t.t === TILE.GOLD && t.gold > 0) put('goldore', cx, ROCK_H - 0.02, cz, 0.75 + 0.4 * Math.cbrt(Math.min(1, t.gold / 420)), null, rot); if (t.t === TILE.GEM) put('vein', cx, ROCK_H - 0.02, cz, 0.9, GEMC, rot);
        if (t.mark[team]) put('mark', cx, 1.5, cz);
        continue;
      }
      put('floor', cx, 0, cz, 1, this.tileColor(t, x, z, now), rot);
      if (t.pile > 0) put('vein', cx, 0.04, cz, 0.25 + 0.3 * Math.cbrt(Math.min(1, t.pile / 600)), GOLDC, rot); // mined gold waiting to be carried: a small gold ore chunk
      if (t.t === TILE.ROOM) {
        const enemyDecoy = t.room === 'decoy' && t.own !== team; const rt = enemyDecoy ? 'treasury' : t.room;
        const dmg = t.maxhp ? t.hp / t.maxhp : 1; const odd = (x + z) % 2 === 0;
        if (rt === 'treasury') { const g = t.room === 'decoy' ? 220 : t.gold; if (g > 0 || enemyDecoy) { const f = Math.cbrt(Math.min(1, g / 400)); put('chest', cx, 0.04, cz, 0.6 + 0.45 * f, null, rot); } }
        else if (rt === 'lair') { if (odd) put('fire', cx, 0.04, cz, 1, null, rot); else put('crate', cx, 0.04, cz, 1, null, rot); }
        else if (rt === 'hatchery') { if (odd) put('bucket', cx, 0.04, cz, 1, null, rot); else if (n % 3 === 0) put('barrel', cx, 0.04, cz, 1, null, rot); }
        else if (rt === 'pit') { if (odd) put(n % 2 ? 'dummy' : 'target', cx, 0.04, cz, 1, null, rot); else if (n % 3 === 0) put('rack', cx, 0.04, cz, 1, null, rot); }
        else if (rt === 'workshop') { if (odd) put('table', cx, 0.04, cz, 1, null, rot); else if (n % 2) put('crate', cx, 0.04, cz, 0.8, null, rot); }
        else if (rt === 'library') { if (odd) put('pedestal', cx, 0.04, cz); else if (n % 3 === 0) put('vase', cx, 0.04, cz, 1, null, rot); }
        else if (rt === 'altar') { if (odd && n % 2) put('column', cx, 0.04, cz, 0.45, null, rot); else if (odd) put('fire', cx, 0.04, cz, 1, null, rot); else if (n % 3 === 0) put('skull', cx, 0.04, cz, 1, null, rot); }
        else if (rt === 'prison') { if (z % 2 === 0) put('bars', cx, 0.04, cz, 1, null, 0); else if (n % 4 === 0) put('skull', cx, 0.04, cz, 1, null, rot); }
        if (dmg < 0.99) put('rubble', cx, 0.04, cz, 0.4 + 0.8 * (1 - dmg), null, rot);
      }
    }
    for (const [key, mesh] of Object.entries(I)) { mesh.count = cnt[key]; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; }
    this.refreshTraps();
    this.hearts.forEach((h, i) => { if (h) h.visible = !W.teams[i].heartDead && (i === team || W.tile(W.teams[i].heart.x, W.teams[i].heart.z).seen[team]); });
  }
  refreshTraps() {
    for (const o of this.trapObjs) this.scene.remove(o); this.trapObjs = [];
    const W = this.W; const team = this.team;
    for (let i = 0; i < W.tiles.length; i++) {
      const t = W.tiles[i]; if (!t.trap) continue; const x = i % W.W, z = (i / W.W) | 0;
      const mine = t.trap.team === team; const d = TRAPS[t.trap.type];
      if (!mine && !(d.door && t.seen[team]) && !W.teams[team].revealed.has(i)) continue;
      const g = this.trapMesh(t.trap.type, t.trap); g.position.set(x + 0.5, 0, z + 0.5);
      if (!t.trap.built) g.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.4; } });
      if (d.door) { const [dx] = W.bestDir(x, z); g.rotation.y = dx ? Math.PI / 2 : 0; }
      if (!mine) { const r = new THREE.Mesh(this.geo.ring, this.mat(0xff3030)); r.position.y = 0.06; g.add(r); }
      this.scene.add(g); this.trapObjs.push(g);
    }
  }
  trapMesh(type, tr) { // each trap is a downloaded dungeon-kit model
    const [name, sc, y] = TRAP_PIECE[type] || ['Spikes', 0.4, 0];
    const g = new THREE.Group(); const pc = piece(name, sc); pc.position.y = y; g.add(pc);
    if (TRAP_FINISH[type]) { const f = TRAP_FINISH[type]; pc.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.map = null; for (const [k, v] of Object.entries(f)) { if (k === 'color' || k === 'emissive') o.material[k] = new THREE.Color(v); else o.material[k] = v; } o.material.needsUpdate = true; } }); if (type === 'lava') g.userData.glow = pc; }
    if (type === 'flame' && tr.dir) { const [dx, dz] = tr.dir; pc.position.x -= dx * 0.2; pc.position.z -= dz * 0.2; }
    if (type === 'blades') g.userData.spin = pc;
    return g;
  }

  unitMesh(u) {
    const g = new THREE.Group(); const pup = new Puppet(u.kind); const body = pup.root; g.add(body);
    const isImp = u.kind === 'imp'; const s = isImp ? 0.42 : CREATURES[u.kind].size;
    // team ring and health bar are interface markers, not art
    const ring = new THREE.Mesh(this.geo.ring, new THREE.MeshBasicMaterial({ color: TEAMC[u.team], transparent: true, opacity: 0.85 })); ring.position.y = 0.07; ring.scale.setScalar(isImp ? 0.8 : Math.max(1, s * 1.6)); g.add(ring);
    const bar = new THREE.Group(); const bg = new THREE.Mesh(this.geo.plane, new THREE.MeshBasicMaterial({ color: 0x000000, depthTest: false, transparent: true, opacity: 0.7 })); bg.scale.set(0.8, 0.1, 1); bar.add(bg);
    const fg = new THREE.Mesh(this.geo.plane, new THREE.MeshBasicMaterial({ color: TEAMC[u.team], depthTest: false })); fg.scale.set(0.78, 0.07, 1); fg.position.z = 0.001; bar.add(fg); bar.renderOrder = 10; bg.renderOrder = 10; fg.renderOrder = 11;
    bar.position.y = pup.height + 0.25; g.add(bar);
    const sack = goldChunk(0.32); sack.position.set(0, pup.height * 0.55, -0.3); sack.visible = false; g.add(sack);
    g.userData = { body, pup, ring, bar, fg, sack, lastX: u.x, lastZ: u.z };
    return g;
  }

  syncUnits(dt) {
    const W = this.W; const team = this.team; const seenIds = new Set();
    for (const u of W.units) {
      let o = this.units.get(u.id);
      if (!o) { o = { g: this.unitMesh(u), team: u.team }; this.units.set(u.id, o); this.scene.add(o.g); }
      if (o.team !== u.team) { this.scene.remove(o.g); o.g.userData.pup.dispose(); o.g = this.unitMesh(u); o.team = u.team; this.scene.add(o.g); }
      seenIds.add(u.id);
      const g = o.g; const ud = g.userData; const pup = ud.pup;
      const visible = !u.held && !u.removed && (u.team === team || W.canSee(team, u) || u.dead);
      g.visible = visible;
      // glide between the game's 30-a-second steps so movement looks smooth at any frame rate
      if (ud.sx == null || Math.hypot(u.x - ud.sx, u.z - ud.sz) > 2.5) { ud.sx = u.x; ud.sz = u.z; ud.lastX = u.x; ud.lastZ = u.z; } else { const k = Math.min(1, dt * 16); ud.sx += (u.x - ud.sx) * k; ud.sz += (u.z - ud.sz) * k; }
      const moved = Math.hypot(ud.sx - ud.lastX, ud.sz - ud.lastZ) / Math.max(dt, 1e-3); ud.lastX = ud.sx; ud.lastZ = ud.sz;
      ud.spd = (ud.spd || 0) + (moved - (ud.spd || 0)) * Math.min(1, dt * 8);
      if (!visible) continue;
      g.position.set(ud.sx, 0, ud.sz);
      const ang = Math.atan2(u.fx || 0, u.fz || 1); g.rotation.y = lerpAng(g.rotation.y, ang, Math.min(1, dt * 12));
      // animation state from the simulation
      let state = 'idle';
      const working = u.kind === 'imp' && u.job && !(u.job.path && u.job.path.length) && ['dig', 'claim', 'build', 'convert'].includes(u.job.kind);
      if (u.dead) state = 'die'; else if (u.prisoner || u.stun > 0.2) state = 'hit'; else if (working) state = 'work'; else if ((ud.moving = ud.moving ? ud.spd > 0.18 : ud.spd > 0.45)) state = ud.spd > (pup.nat ? pup.nat.move * 1.5 : 2.6) ? 'run' : 'move';
      if (!u.dead && u.atkAnim > 0.25 && !ud.atkFired) { pup.fire('attack'); ud.atkFired = true; } if (u.atkAnim <= 0) ud.atkFired = false;
      if (!u.dead && u.hitT > 0 && !ud.hitFired && state !== 'work') { pup.fire('hit'); ud.hitFired = true; } if (u.hitT <= 0) ud.hitFired = false;
      // far-away units animate less often, which saves a lot of work on phones
      const c0 = this.camCur, far = Math.abs(u.x - c0.x) + Math.abs(u.z - c0.z) > c0.dist * 1.4; ud.acc = (ud.acc || 0) + dt; if (!far || (ud.tick = ((ud.tick || 0) + 1) % 4) === 0) { pup.update(ud.acc * (u.haste > 0 ? 1.5 : 1) * (u.freeze > 0 ? 0 : 1), state, pup.nat && pup.nat[state] ? ud.spd / pup.nat[state] : ud.spd / 1.6); ud.acc = 0; }
      if (u.dead) { ud.bar.visible = false; ud.ring.visible = false; ud.deadT = (ud.deadT || 0) + dt; g.position.y = -Math.max(0, (ud.deadT - 1.6) * 0.3); continue; }
      const f = Math.max(0, u.hp / u.maxhp); ud.fg.scale.x = 0.78 * f; ud.fg.position.x = -0.39 * (1 - f);
      ud.bar.quaternion.copy(g.quaternion).invert().multiply(this.cam.quaternion); ud.bar.visible = f < 0.999 || u.possessed > 0;
      ud.sack.visible = u.carry > 0;
      const ghost = u.invisible && u.team === team; if (ghost !== ud.ghost) { ud.ghost = ghost; ud.body.traverse(m => { if (m.isMesh) { if (!m.userData.baseMat) m.userData.baseMat = m.material; if (ghost) { if (!m.userData.ghostMat) { m.userData.ghostMat = m.userData.baseMat.clone(); m.userData.ghostMat.transparent = true; m.userData.ghostMat.opacity = 0.45; } m.material = m.userData.ghostMat; } else m.material = m.userData.baseMat; } }); }
      ud.ring.material.opacity = u.possessed > 0 ? 1 : 0.85; ud.ring.scale.setScalar((u.kind === 'imp' ? 0.8 : Math.max(1, (CREATURES[u.kind]?.size || 0.5) * 1.6)) * (u.possessed > 0 ? 1.4 + Math.sin(W.time * 8) * 0.1 : 1) * (u.mode === 'raid' && u.team === team ? 1.15 : 1));
      if (u.prisoner) ud.ring.material.color.set(0x888888);
      const dropSq = u.dropT > 0 ? 0.8 + 0.2 * (1 - u.dropT / 0.4) : 1; ud.body.scale.set(1, dropSq, 1);
    }
    for (const [id, o] of this.units) if (!seenIds.has(id)) { this.scene.remove(o.g); o.g.userData.pup.dispose(); this.units.delete(id); }
  }

  // ---------- effects ----------
  // bits that fly out (coins, stone chunks) are small copies of kit models
  part(x, y, z, col, n = 6, spd = 2, life = 0.6, size = 0.08, up = 2) {
    const kind = col === 0xffd23a ? 'OreRock' : [0x7a6a5a, 0x9a8a7a, 0x6a5a4a, 0x8a7a6a].includes(col) ? 'Floor_BricksSeparate' : null; if (!kind) return;
    for (let i = 0; i < n; i++) {
      let p = this.parts.find(q => q.life <= 0 && q.kind === kind);
      if (!p) { if (this.parts.length > 300) return; p = { m: kind === 'OreRock' ? goldChunk(1) : piece(kind, 1), life: 0, kind }; this.parts.push(p); this.scene.add(p.m); }
      p.m.visible = true; p.m.position.set(x, y, z); p.m.scale.setScalar(kind === 'OreRock' ? size * 2.2 : size * 1.6); p.m.rotation.set(Math.random() * 6, Math.random() * 6, 0); p.life = life * (0.6 + Math.random() * 0.6); p.max = p.life;
      p.v = [(Math.random() - 0.5) * spd, Math.random() * up, (Math.random() - 0.5) * spd];
    }
  }
  beam(x1, z1, x2, z2, col, y = 0.8, life = 0.2) { const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1, y, z1), new THREE.Vector3((x1 + x2) / 2 + (Math.random() - 0.5) * 0.4, y + 0.3, (z1 + z2) / 2), new THREE.Vector3(x2, y, z2)]); const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: col })); this.scene.add(l); this.fxObjs.push({ o: l, life }); }
  shot(x1, z1, x2, z2, col) { const m = piece('Vase', 1.0); this.scene.add(m); this.fxObjs.push({ o: m, life: 0.25, max: 0.25, from: [x1, z1], to: [x2, z2] }); }
  ringFx(x, z, col, r = 2, life = 0.5) { const m = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: col, transparent: true, side: THREE.DoubleSide })); m.position.set(x, 0.15, z); this.scene.add(m); this.fxObjs.push({ o: m, life, max: life, grow: r }); }
  shake(s) { this.shakeK = Math.max(this.shakeK || 0, s); }
  onEvent(e) {
    const W = this.W; const team = this.team; const seen = (x, z) => W.vis[team][W.idx(Math.floor(x), Math.floor(z))];
    switch (e.type) {
      case 'dig': this.part(e.x, 0.9, e.z, 0x7a6a5a, 3, 2, 0.5, 0.07); break;
      case 'coin': this.part(e.x, 0.6, e.z, 0xffd23a, 4, 1.5, 0.6, 0.07); break;
      case 'hit': if (seen(e.x, e.z)) this.part(e.x, 0.7, e.z, 0xff4040, 3, 2, 0.35, 0.06); break;
      case 'shit': this.part(e.x, 0.4, e.z, 0x9a8a7a, 2, 2, 0.4, 0.07); break;
      case 'wreck': this.part(e.x, 0.4, e.z, 0x6a5a4a, 12, 3, 0.8, 0.12, 3); break;
      case 'death': if (seen(e.x, e.z)) this.part(e.x, 0.5, e.z, 0x501010, 10, 2.5, 0.8, 0.1); break;
      case 'slap': this.part(e.x, 1, e.z, 0xffffff, 8, 3, 0.4, 0.07); this.ringFx(e.x, e.z, 0xffffff, 1, 0.3); break;
      case 'drop': this.ringFx(e.x, e.z, 0xc9a0ff, 1.5, 0.4); this.part(e.x, 0.2, e.z, 0x8a7a6a, 10, 3, 0.5, 0.08, 1); break;
      case 'shot': if (seen(e.x1, e.z1) || seen(e.x2, e.z2)) this.shot(e.x1, e.z1, e.x2, e.z2, e.kind === 'hexcaster' ? 0x60a0ff : e.kind === 'sporeling' ? 0xb6e04a : 0xffffff); break;
      case 'heal': this.part(e.x, 0.8, e.z, 0x60ff80, e.big ? 20 : 6, 1.5, 0.8, 0.08); break;
      case 'spell': if (e.sp === 'lightning') { for (let k = 0; k < 3; k++) this.beam(e.x + (Math.random() - 0.5), e.z + (Math.random() - 0.5), e.x, e.z, 0xc0a0ff, 6, 0.3); this.ringFx(e.x, e.z, 0xc0a0ff, 1.8, 0.4); } else if (e.sp === 'heal') this.ringFx(e.x, e.z, 0x60ff80, 2.5, 0.6); else if (e.sp === 'cavein') this.part(e.x, 1.5, e.z, 0x6a5a4a, 30, 2, 1, 0.15, 0.5); else this.ringFx(e.x, e.z, 0xffff60, 1, 0.5); break;
      case 'zap': this.beam(e.x1, e.z1, e.x2, e.z2, 0xc0a0ff, 0.8, 0.25); break;
      case 'flame': for (let k = 0; k < 24; k++) this.part(e.x + e.dx * Math.random() * 3.5, 0.5, e.z + e.dz * Math.random() * 3.5, Math.random() < 0.5 ? 0xff7a20 : 0xffd040, 1, 1, 0.6, 0.15, 2); break;
      case 'finale': this.shake(0.45); this.ringFx(e.x, e.z, 0xff4060, 2.8, 0.45); this.part(e.x + 0.5, 1.2, e.z + 0.5, 0xffd060, 22, 3, 0.7, 0.09); break;
      case 'freeze': this.ringFx(e.x, e.z, 0x80e0ff, 2.3, 0.6); this.part(e.x, 0.5, e.z, 0xc0f0ff, 16, 3, 0.6, 0.08); break;
      case 'boom': this.part(e.x, 0.6, e.z, 0x6a5a4a, 16, 3, 0.8, 0.14); break;
      case 'pound': this.ringFx(e.x, e.z, 0xffa040, 2.2, 0.4); this.part(e.x, 0.2, e.z, 0x8a7a6a, 14, 4, 0.5, 0.1, 1); break;
      case 'wail': this.ringFx(e.x, e.z, 0xbfe6ff, 2.5, 0.5); break;
      case 'screech': this.ringFx(e.x, e.z, 0xffffff, 5, 0.6); break;
      case 'built': this.part(e.x, 0.5, e.z, 0xffffff, 8, 2, 0.5, 0.06); break;
      case 'level': { const u = W.unitById(e.id); if (u) this.part(u.x, 1, u.z, 0xffd23a, 14, 1.5, 0.9, 0.08, 3); break; }
      case 'heartDead': this.part(e.x, 1.4, e.z, 0xffffff, 60, 6, 1.5, 0.18, 6); this.ringFx(e.x, e.z, 0xffffff, 6, 1); break;
      case 'trap': if (e.trap === 'spike') this.part(e.x, 0.3, e.z, 0xdddddd, 6, 1, 0.3, 0.06, 3); if (e.trap === 'alarm') this.ringFx(e.x, e.z, 0xffd23a, 4.5, 0.8); if (e.trap === 'pit') this.part(e.x, 0.2, e.z, 0x000000, 12, 1, 0.6, 0.1, 1); if (e.team === team || seen(e.x, e.z)) this.refreshTrapsSoon = true; break;
      case 'possess': this.ringFx(W.unitById(e.id)?.x || 0, W.unitById(e.id)?.z || 0, 0xc9a0ff, 2, 0.6); break;
    }
  }

  // ---------- frame ----------
  render(dt, possessed) {
    this.shine = (this.shine || 0) + dt; const gm = [this.inst?.goldrock?.material, this.inst?.goldore?.material].flat().filter(Boolean); const glow = 0.75 + 0.35 * Math.sin(this.shine * 2.6); for (const m of gm) if (m.emissive) m.emissiveIntensity = glow;
    const W = this.W; if (!W) return;
    this.visAge = Math.floor(W.time / 0.3);
    this.refreshMap(false);
    if (this.refreshTrapsSoon) { this.refreshTrapsSoon = false; this.refreshTraps(); }
    this.syncUnits(dt);
    // fx from world (gas, boulders)
    this.worldFx = this.worldFx || [];
    for (const o of this.worldFx) this.scene.remove(o); this.worldFx = [];
    for (const f of W.fx) {
      if (!W.vis[this.team][W.idx(Math.floor(f.x), Math.floor(f.z))]) continue;
      if (f.kind === 'gas') { const m = new THREE.Mesh(this.geo.sph, this.mat(0x7ac943, { transparent: true, opacity: 0.35 * Math.min(1, f.t), depthWrite: false })); m.scale.set(f.r * 2, 0.9, f.r * 2); m.position.set(f.x, 0.4, f.z); this.scene.add(m); this.worldFx.push(m); }
      if (f.kind === 'boulder') { const m = this.boulderM ||= piece('Barrel', 0.55); m.children[0].rotation.z = Math.PI / 2; m.position.set(f.x, 0.45, f.z); m.rotation.set(W.time * 8 * f.dz, 0, -W.time * 8 * f.dx); this.scene.add(m); this.worldFx.push(m); }
    }
    for (const p of this.parts) { if (p.life <= 0) continue; p.life -= dt; if (p.life <= 0) { p.m.visible = false; continue; } p.v[1] -= dt * 6; p.m.position.x += p.v[0] * dt; p.m.position.y = Math.max(0.05, p.m.position.y + p.v[1] * dt); p.m.position.z += p.v[2] * dt; p.m.rotation.x += dt * 6; }
    for (const f of this.fxObjs) { f.life -= dt; if (f.from) { const k = 1 - f.life / f.max; f.o.position.set(f.from[0] + (f.to[0] - f.from[0]) * k, 0.8 + Math.sin(k * Math.PI) * 0.6, f.from[1] + (f.to[1] - f.from[1]) * k); } if (f.grow) { const k = 1 - f.life / f.max; f.o.scale.setScalar(0.2 + f.grow * k); f.o.material.opacity = 1 - k; } if (f.life <= 0) { this.scene.remove(f.o); if (f.o.isLine || f.grow) f.o.geometry?.dispose?.(); } }
    this.fxObjs = this.fxObjs.filter(f => f.life > 0);
    this.hearts.forEach((h, i) => { if (h && h.visible) { const T = W.teams[i]; h.userData.orb.rotation.y += dt * 0.6; h.userData.orb.position.y = 1.55 + Math.sin(W.time * 2) * 0.08 * (1 + (1 - T.heartHp / T.heartMax) * 3); } });
    
    for (const o of this.trapObjs) if (o.userData.spin) o.userData.spin.rotation.y += dt * 12;
    for (const o of this.trapObjs) if (o.userData.glow) o.userData.glow.traverse(m => { if (m.isMesh) m.material.emissiveIntensity = 1.2 + 0.4 * Math.sin(this.shine * 3 + o.position.x); });
    // camera
    const c = this.camCur, t = this.camT; const k = Math.min(1, dt * 8);
    if (possessed) {
      const u = possessed; const back = 3.2, up = 2.6; const fx = u.fx || 0, fz = u.fz || 1; const l = Math.hypot(fx, fz) || 1;
      this.ptarget = this.ptarget || { x: u.x, z: u.z, fx, fz };
      this.ptarget.fx += (fx / l - this.ptarget.fx) * Math.min(1, dt * 3); this.ptarget.fz += (fz / l - this.ptarget.fz) * Math.min(1, dt * 3);
      const px = u.x - this.ptarget.fx * back, pz = u.z - this.ptarget.fz * back;
      this.cam.position.lerp(new THREE.Vector3(px, up, pz), Math.min(1, dt * 6)); this.cam.lookAt(u.x + this.ptarget.fx * 2, 0.8, u.z + this.ptarget.fz * 2);
      t.x = u.x; t.z = u.z; Object.assign(c, t);
      this.scene.fog.near = 6; this.scene.fog.far = 22;
    } else {
      this.ptarget = null;
      for (const key of ['x', 'z', 'dist', 'pitch']) c[key] += (t[key] - c[key]) * k; c.yaw = lerpYaw(c.yaw || 0, t.yaw || 0, k);
      const cp = camPos(c); this.cam.position.set(cp.x, cp.y, cp.z); this.cam.lookAt(c.x, 0, c.z); if (this.shakeK > 0.01) { const k = this.shakeK; this.cam.position.x += (Math.random() - 0.5) * k; this.cam.position.y += (Math.random() - 0.5) * k * 0.6; this.cam.position.z += (Math.random() - 0.5) * k; this.shakeK *= Math.pow(0.02, dt); }
      this.scene.fog.near = c.dist + 4; this.scene.fog.far = c.dist + 34;
    }
    this.light.position.set(c.x, 3, c.z);
    this.r.render(this.scene, this.cam);
  }
  pick(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect(); const v = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    const ray = new THREE.Raycaster(); ray.setFromCamera(v, this.cam);
    const o = ray.ray.origin, d = ray.ray.direction;
    // try rock tops first (y = ROCK_H), then floor (y = 0)
    for (const y of [ROCK_H, 0.05]) { if (Math.abs(d.y) < 1e-4) continue; const tt = (y - o.y) / d.y; if (tt < 0) continue; const x = o.x + d.x * tt, z = o.z + d.z * tt; const tl = this.W.tile(Math.floor(x), Math.floor(z)); if (!tl) continue; const solid = !this.W.isWalk(tl) || !tl.seen[this.team]; if (y === ROCK_H && !solid) continue; return { x, z, tx: Math.floor(x), tz: Math.floor(z) }; }
    return null;
  }
  project(x, y, z) { const v = new THREE.Vector3(x, y, z).project(this.cam); const r = this.canvas.getBoundingClientRect(); return { x: (v.x + 1) / 2 * r.width + r.left, y: (1 - v.y) / 2 * r.height + r.top, behind: v.z > 1 }; }
}
function lerpAng(a, b, t) { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; }
