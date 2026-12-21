// Mythfall 3D view. Reads the World; never changes it. Every object shown is a downloaded model (assets.js);
// rings, health bars and the minimap are interface markers.
import * as THREE from 'three';
import { Puppet, piece, pieceParts, defs } from './assets.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { camPos, gfxLevel, pixelRatio, lerpYaw } from './camera.js';
import { BUILD_PARTS, NODE_PARTS } from './buildings.js';
import { BUILDS } from './data.js';
export const TEAMC = [0x3aa0ff, 0xff4a3a, 0xbbbbbb];
const lerpAng = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; };
const GRASS = new THREE.Color().setRGB(0.07 * 2.2, 0.1219 * 2.2, 0.0479 * 2.2, THREE.LinearSRGBColorSpace); // the pack's own grass colour

export class View {
  constructor(canvas) {
    this.canvas = canvas; this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.r.outputColorSpace = THREE.SRGBColorSpace; this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(0x9ccbe8); this.scene.fog = new THREE.Fog(0x9ccbe8, 40, 90);
    this.cam = new THREE.PerspectiveCamera(45, 1, 0.1, 300); this.camT = { x: 12, z: 36, dist: 22, pitch: 0.95, yaw: 0 }; this.camC = { ...this.camT };
    this.scene.add(new THREE.HemisphereLight(0xeef4ff, 0x4a5a30, 1.9)); const sun = this.sun = new THREE.DirectionalLight(0xfff0d8, 2.4); sun.position.set(-30, 50, 20); this.scene.add(sun); this.scene.add(sun.target);
    const sc = sun.shadow.camera; sc.left = sc.bottom = -44; sc.right = sc.top = 44; sc.near = 1; sc.far = 140; sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; this.applyQuality();
    this.units = new Map(); this.fx = []; this.ringGeo = new THREE.RingGeometry(0.34, 0.44, 20).rotateX(-Math.PI / 2); this.plane = new THREE.PlaneGeometry(1, 1);
  }
  tc(t) { return t === 2 || t == null ? TEAMC[2] : t === this.team ? TEAMC[0] : TEAMC[1]; } // you are always blue
  applyQuality() { // sharper rendering, real shadows on High and Ultra
    const q = gfxLevel(); this.r.setPixelRatio(pixelRatio(q, this.canvas.clientWidth || innerWidth)); const size = q === 'ultra' ? 4096 : 2048;
    const touch = matchMedia('(pointer:coarse)').matches; this.sun.castShadow = q === 'ultra' || (q === 'high' && !touch); // phones skip shadows unless set to Ultra if (this.sun.shadow.mapSize.x !== size) { this.sun.shadow.mapSize.set(size, size); this.sun.shadow.map?.dispose(); this.sun.shadow.map = null; }
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight; if (w && h) this.r.setSize(w, h, false);
  }
  resize() { const w = this.canvas.clientWidth, h = this.canvas.clientHeight; this.r.setPixelRatio(pixelRatio(gfxLevel(), w || innerWidth)); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }
  inst(name, list, scale = 1) { // many copies of one kit model in one draw call
    const parts = pieceParts(name); if (!parts.length || !list.length) return null; const geos = [], mats = [];
    for (const p of parts) { const g = p.geo.clone(); for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k); for (const k of ['position', 'normal', 'uv']) { const a = g.attributes[k]; if (a && (a.normalized || !(a.array instanceof Float32Array))) { const n = a.itemSize, f = new Float32Array(a.count * n); for (let i = 0; i < a.count; i++) for (let c = 0; c < n; c++) f[i * n + c] = a.getComponent(i, c); g.setAttribute(k, new THREE.BufferAttribute(f, n)); } } geos.push(g); mats.push(p.mat); }
    if (geos.some(g => !g.attributes.uv)) for (const g of geos) g.deleteAttribute('uv');
    const m = new THREE.InstancedMesh(mergeGeometries(geos, true), mats.length > 1 ? mats : mats[0], list.length); const M = new THREE.Matrix4(), q = new THREE.Quaternion();
    list.forEach((o, i) => { q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, o.r || 0); const s = (o.s || 1) * scale; M.compose(new THREE.Vector3(o.x, o.y || 0, o.z), q, new THREE.Vector3(s, s, s)); m.setMatrixAt(i, M); });
    this.world.add(m); return m;
  }
  setWorld(W, team) {
    if (this.world) this.scene.remove(this.world); for (const [, o] of this.units) { this.scene.remove(o.g); o.pup.dispose(); } this.units.clear();
    this.W = W; this.team = team; const world = this.world = new THREE.Group(); this.scene.add(world);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(W.W + 80, W.H + 80).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: GRASS })); ground.position.set(W.W / 2, 0, W.H / 2); world.add(ground);
    // nature from the ruins pack
    const trees = [], trees3 = [], dead = [], bush = [], bushL = [], grass = [];
    for (const d of W.deco) { const k = d.k; const o = { x: d.x, z: d.z, r: d.r, s: 0.9 + k * 0.5 }; if (k < 0.28) trees.push(o); else if (k < 0.45) trees3.push(o); else if (k < 0.52) dead.push(o); else if (k < 0.72) bush.push(o); else bushL.push(o); }
    let sd = 7; const rr = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
    for (let i = 0; i < 700; i++) grass.push({ x: rr() * W.W, z: rr() * W.H, r: rr() * 6, s: 0.5 + rr() * 0.6 });
    this.inst('Tree_1', trees, 1.6); this.inst('Tree_3', trees3, 1.5); this.inst('DeadTree_1', dead, 1.2); this.inst('Bush_Round', bush, 1.1); this.inst('Bush_Large', bushL, 0.9); this.inst('Grass', grass, 0.9);
    // bases
    this.bmesh = new Map(); if (this.ghostG) { this.scene.remove(this.ghostG); this.ghostG = null; this.ghostK = null; }
    this.syncBuilds();
    // trees to chop and berry bushes, from the ruins pack
    this.nmesh = [...W.groves.map(n => [n, 'grove']), ...W.berries.map(n => [n, 'berries'])].map(([n, k]) => { const g = this.assemble(NODE_PARTS[k]); g.position.set(n.x, 0, n.z); g.rotation.y = (n.x * 7 + n.z) % 6; world.add(g); return { n, g, k }; });
    // gold mines: piles of coins with a chest and a cart
    this.mmesh = W.mines.map(m => { const g = new THREE.Group(); for (const [dx, dz, s] of [[0, 0, 7], [0.9, 0.4, 5], [-0.7, 0.6, 6], [0.2, -0.8, 5]]) { const c = piece('Coin_Pile', s); c.position.set(dx, 0, dz); g.add(c); } const ch = piece('Chest', 0.9); ch.position.set(-0.4, 0, -1.2); g.add(ch); const cart = piece('Cart', 0.6); cart.position.set(1.8, 0, -1.2); cart.rotation.y = 0.6; g.add(cart); g.position.set(m.x, 0, m.z); world.add(g); return g; });
    // shrines: a fox statue on a stone floor, ring shows the owner
    this.smesh = W.shrines.map(s => { const g = new THREE.Group(); const f = piece('Floor_Diamond', 1.6); g.add(f); const st = piece('Statue_Fox', 0.75); st.position.y = 0.18; g.add(st); for (const a of [0, 1, 2, 3]) { const c = piece('Column_Round_Short', 0.8); c.position.set(Math.cos(a * Math.PI / 2 + 0.78) * 2.4, 0, Math.sin(a * Math.PI / 2 + 0.78) * 2.4); g.add(c); } const ring = new THREE.Mesh(new THREE.RingGeometry(3.3, 3.6, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.7 })); ring.position.y = 0.06; g.add(ring); g.userData.ring = ring; g.position.set(s.x, 0, s.z); world.add(g); return g; });
    world.traverse(o => { if (o.isMesh) { o.castShadow = o !== ground; o.receiveShadow = true; } });
    this.selRing = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffe060, transparent: true, opacity: 0.8, depthWrite: false })); this.selRing.visible = false; this.selRing.position.y = 0.08; world.add(this.selRing);
    const h = W.teams[team].home; this.camT.x = this.camC.x = h.x; this.camT.z = this.camC.z = h.z;
  }
  flag(team) { const f = piece('Flag_Wall', 1); f.traverse(o => { if (o.isMesh && o.material.name === 'Flag') { o.material = o.material.clone(); o.material.color.set(this.tc(team)).multiplyScalar(0.55); } }); return f; }
  // put a building or a grove together from its kit pieces (see buildings.js)
  assemble(parts, team) { const g = new THREE.Group(); for (const p of parts) { const m = p.name === 'FLAG' ? this.flag(team) : piece(p.name, 1); m.scale.setScalar(p.s); m.position.set(p.x, p.y, p.z); m.rotation.y = p.ry; g.add(m); } if (this.sun?.castShadow !== undefined) g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; }
  syncBuilds() {
    const W = this.W; if (!W || !this.world) return;
    for (const b of W.builds) {
      let g = this.bmesh.get(b.id);
      if (!g) { g = this.assemble(BUILD_PARTS[b.kind] || BUILD_PARTS.tower, b.team); g.position.set(b.x, 0, b.z); const ang = Math.atan2(W.W / 2 - b.x, W.H / 2 - b.z); g.rotation.y = b.kind === 'temple' || b.kind === 'tower' ? (b.team ? -Math.PI / 2 : Math.PI / 2) : Math.round(ang / (Math.PI / 2)) * Math.PI / 2; this.world.add(g); this.bmesh.set(b.id, g); }
      if (b.dead) { g.visible = false; continue; }
      const p = b.done ? 1 : Math.max(0.12, b.prog || 0); g.scale.set(1, p, 1);
    }
  }
  // a see-through copy of a building that follows the pointer while you choose where to put it
  ghost(kind, x, z, ok) {
    if (!kind) { if (this.ghostG) this.ghostG.visible = false; return; }
    if (!this.ghostG || this.ghostK !== kind) {
      if (this.ghostG) this.scene.remove(this.ghostG); this.ghostK = kind; this.ghostG = this.assemble(BUILD_PARTS[kind], this.team); this.ghostMats = [];
      this.ghostG.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.55; o.material.depthWrite = false; o.castShadow = false; this.ghostMats.push(o.material); } });
      const ring = new THREE.Mesh(new THREE.RingGeometry(BUILDS[kind].r - 0.1, BUILDS[kind].r + 0.15, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x60ff80, transparent: true, opacity: 0.9, depthWrite: false })); ring.position.y = 0.08; this.ghostG.add(ring); this.ghostRing = ring; this.scene.add(this.ghostG);
    }
    this.ghostG.visible = true; this.ghostG.position.set(x, 0, z); const ang = Math.atan2(this.W.W / 2 - x, this.W.H / 2 - z); this.ghostG.rotation.y = Math.round(ang / (Math.PI / 2)) * Math.PI / 2;
    this.ghostRing.material.color.set(ok ? 0x60ff80 : 0xff5040);
  }
  unitObj(u) {
    const pup = new Puppet(u.kind); pup.root.traverse(o => { if (o.isMesh) o.castShadow = true; }); const g = new THREE.Group(); g.add(pup.root); const d = defs[u.kind];
    const ring = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ color: this.tc(u.team), transparent: true, opacity: 0.9, depthWrite: false })); ring.position.y = 0.05; ring.scale.setScalar(u.champ ? 2.4 : Math.max(1.1, d.h * 0.9)); g.add(ring);
    const bar = new THREE.Group(); const bg = new THREE.Mesh(this.plane, new THREE.MeshBasicMaterial({ color: 0x000000, depthTest: false, transparent: true, opacity: 0.6 })); bg.scale.set(u.champ ? 1.6 : 0.9, 0.12, 1); bar.add(bg);
    const fg = new THREE.Mesh(this.plane, new THREE.MeshBasicMaterial({ color: this.tc(u.team), depthTest: false })); fg.scale.set(bg.scale.x - 0.04, 0.08, 1); fg.position.z = 0.001; bar.add(fg); bg.renderOrder = 10; fg.renderOrder = 11; bar.position.y = d.h + (u.flying ? 1.6 : 0.35); g.add(bar);
    const loads = {}; if (u.kind === 'gatherer') for (const [k, name, sc] of [['gold', 'Coin_Pile', 4], ['wood', 'Crate', 0.28], ['food', 'Bucket', 0.9]]) { const m = piece(name, sc); m.position.set(0, d.h * 0.9, 0); m.visible = false; g.add(m); loads[k] = m; }
    return { g, pup, ring, bar, fg, bgW: bg.scale.x, loads, lx: u.x, lz: u.z, spd: 0, team: u.team };
  }
  syncUnits(dt) {
    const W = this.W; const seen = new Set();
    for (const u of W.units) {
      let o = this.units.get(u.id); if (o && o.team !== u.team) { this.scene.remove(o.g); o.pup.dispose(); o = null; }
      if (!o) { o = this.unitObj(u); this.units.set(u.id, o); this.scene.add(o.g); o.g.position.set(u.x, 0, u.z); }
      seen.add(u.id); o.g.visible = !u.inside; if (u.inside) continue;
      const mv = Math.hypot(u.x - o.lx, u.z - o.lz) / Math.max(dt, 1e-3); o.lx = u.x; o.lz = u.z; o.spd += (mv - o.spd) * Math.min(1, dt * 10);
      o.g.position.set(u.x, u.flying ? 1.4 + Math.sin(W.time * 2 + u.id) * 0.15 : 0, u.z); o.ring.position.y = u.flying ? -1.35 : 0.05;
      o.g.rotation.y = lerpAng(o.g.rotation.y, Math.atan2(u.fx || 0, u.fz || 1), Math.min(1, dt * 12));
      let st = 'idle'; if (u.dead) st = 'die'; else if (u.praying && o.spd < 0.3) st = 'pray'; else if (u.stun > 0.1 || u.root > 0) st = 'hit'; else if (u.kind === 'gatherer' && (u.work > 0 || u.building) && o.spd < 0.3 && u.atkAnim > -1) st = 'work'; else if (o.spd > 0.3) st = o.spd > 3.8 ? 'run' : 'move';
      if (!u.dead && u.atkAnim > 0.2 && !o.af) { o.pup.fire('attack'); o.af = true; } if (u.atkAnim <= 0) o.af = false;
      if (!u.dead && u.hitT > 0.15 && !o.hf && st !== 'work' && !(u.atkAnim > 0)) { o.pup.fire('hit'); o.hf = true; } if (u.hitT <= 0) o.hf = false;
      // far-away units animate less often, which saves a lot of work on phones
      const far = Math.abs(u.x - this.camC.x) + Math.abs(u.z - this.camC.z) > this.camC.dist * 1.6; o.acc = (o.acc || 0) + dt; if (!far || u.champ || (o.tick = ((o.tick || 0) + 1) % 4) === 0) { o.pup.update(o.acc, st, o.spd / 2.5); o.acc = 0; }
      if (u.dead) { o.ring.visible = o.bar.visible = false; if (!(u.prey && u.meat > 0)) o.g.position.y -= Math.max(0, u.deadT - 2) * 0.3; continue; }
      o.ring.visible = true; const f = Math.max(0, u.hp / u.maxhp); o.fg.scale.x = (o.bgW - 0.04) * f; o.fg.position.x = -(o.bgW - 0.04) / 2 * (1 - f);
      o.bar.quaternion.copy(o.g.quaternion).invert().multiply(this.cam.quaternion); o.bar.visible = f < 0.999 || !!u.champ; for (const k in o.loads) o.loads[k].visible = u.carry > 0 && (u.carryType || 'gold') === k;
      o.ring.material.opacity = u.root > 0 ? 1 : 0.9; const sel = !!this.selIds?.has(u.id); if (sel !== !!o.sel) { o.sel = sel; o.ring.material.color.set(sel ? 0xffe060 : (u.prey ? 0x8a7a50 : this.tc(u.team))); o.ring.scale.multiplyScalar(sel ? 1.35 : 1 / 1.35); }
    }
    for (const [id, o] of this.units) if (!seen.has(id)) { this.scene.remove(o.g); o.pup.dispose(); this.units.delete(id); }
  }
  // ---- effects: thrown kit models, lightning lines, rings ----
  shot(e) { const name = e.k === 'fire' ? 'Torch' : 'Vase'; const m = piece(name, e.k === 'fire' ? 0.9 : 1.6); if (e.k === 'fire') m.rotation.x = Math.PI / 2; this.scene.add(m); this.fx.push({ o: m, t: 0.35, max: 0.35, from: [e.x1, (e.y || (e.fly ? 1.8 : 0.9)), e.z1], to: [e.x2, 0.7, e.z2] }); }
  ring(x, z, col, r, life = 0.6) { const m = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: col, transparent: true, depthWrite: false, side: THREE.DoubleSide })); m.position.set(x, 0.12, z); this.scene.add(m); this.fx.push({ o: m, t: life, max: life, grow: r, own: true }); }
  bolt(x, z, col = 0xcfe6ff) { const pts = []; let px = x + (Math.random() - 0.5) * 2, pz = z + (Math.random() - 0.5) * 2; for (let i = 0; i <= 8; i++) { const k = i / 8; pts.push(new THREE.Vector3(px + (x - px) * k + (Math.random() - 0.5) * 0.8 * (1 - k), 18 * (1 - k), pz + (z - pz) * k + (Math.random() - 0.5) * 0.8 * (1 - k))); } const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: col })); this.scene.add(l); this.fx.push({ o: l, t: 0.25, max: 0.25, own: true }); this.flash = 0.15; }
  scatter(name, x, z, n, r, life, s = 1) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, d = Math.random() * r; const m = piece(name, s * (0.7 + Math.random() * 0.6)); m.position.set(x + Math.cos(a) * d, 0, z + Math.sin(a) * d); m.rotation.y = Math.random() * 6; this.scene.add(m); this.fx.push({ o: m, t: life, max: life, pop: true }); } }
  onEvent(e) {
    switch (e.type) {
      case 'shot': this.shot(e); break;
      case 'power': { const c = { bolt: 0xbfe0ff, gale: 0xe0f4ff, tempest: 0x8fb0ff, pack: 0x7adf6a, vines: 0x5aa040, stampede: 0xa08060, mend: 0x80ff90, flare: 0xffa040, rebirth: 0xffe080 }[e.key]; this.ring(e.x, e.z, c, { bolt: 2.5, gale: 5, tempest: 6, vines: 4.5, mend: 4.5, flare: 4, rebirth: 6 }[e.key] || 2, 0.8);
        if (e.key === 'bolt') { this.bolt(e.x, e.z); this.bolt(e.x, e.z); } if (e.key === 'vines') this.scatter('Bush_Round', e.x, e.z, 10, 4.5, 4, 0.7); if (e.key === 'flare') this.scatter('Woodfire', e.x, e.z, 8, 4, 2, 1.4); if (e.key === 'gale') this.scatter('Grass', e.x, e.z, 16, 5, 0.8, 1.4); break; }
      case 'strike': this.bolt(e.x, e.z, 0x9fb8ff); this.ring(e.x, e.z, 0x9fb8ff, 2.2, 0.4); break;
      case 'ability': this.ring(e.x, e.z, { whirl: 0xff8040, slam: 0xd0c0a0, warcry: 0xffd040, bloom: 0x80ff90 }[e.ab], e.ab === 'bloom' ? 6 : 4, 0.6); break;
      case 'tamed': { const u = this.W.units.find(v => v.id === e.id); if (u) this.ring(u.x, u.z, 0xffe060, 2.5, 0.8); break; }
      case 'wreck': { const b = this.bmesh.get(e.id); if (b) b.visible = false; this.scatter('Wall_Broken', e.x, e.z, 5, 3, 600, 0.8); break; }
      case 'level': { const u = this.W.units.find(v => v.id === e.id); if (u) this.ring(u.x, u.z, 0xffe060, 3, 1); break; }
    }
  }
  render(dt, follow) {
    const W = this.W; if (!W) return;
    this.syncUnits(dt);
    for (const f of this.fx) { f.t -= dt; const k = 1 - f.t / f.max; if (f.from) f.o.position.set(f.from[0] + (f.to[0] - f.from[0]) * k, f.from[1] + (f.to[1] - f.from[1]) * k + Math.sin(k * Math.PI) * 0.8, f.from[2] + (f.to[2] - f.from[2]) * k); if (f.grow) { f.o.scale.setScalar(0.2 + f.grow * k); f.o.material.opacity = 1 - k; } if (f.pop && f.max < 10) f.o.scale.setScalar(Math.min(1, (f.max - f.t) * 4) * Math.min(1, f.t * 3)); if (f.t <= 0) { this.scene.remove(f.o); if (f.own) f.o.geometry.dispose(); } }
    this.fx = this.fx.filter(f => f.t > 0);
    W.shrines.forEach((s, i) => { const r = this.smesh[i].userData.ring; r.material.color.set(s.own >= 0 ? this.tc(s.own) : s.cap < 0 ? 0x9cd0ff : s.cap > 0 ? 0xffb0a0 : 0xffffff); r.scale.setScalar(0.6 + 0.4 * (s.own >= 0 ? 1 : Math.abs(s.cap))); });
    W.mines.forEach((m, i) => { const s = 0.35 + 0.65 * Math.min(1, m.gold / (m.max || 4000)); this.mmesh[i].scale.set(s, s, s); this.mmesh[i].visible = m.gold > 0; });
    for (const o of this.nmesh) { const amt = o.n.wood ?? o.n.food, f = Math.max(0, amt / o.n.max); const kids = o.g.children; const show = Math.ceil(f * kids.length); kids.forEach((c, i) => { c.visible = i < show; }); }
    this.syncBuilds();
    for (const b of W.builds) { const g = this.bmesh.get(b.id); if (g && !b.dead) g.position.y = b.hitT > 0 ? Math.sin(W.time * 60) * 0.03 : 0; if (b.hitT > 0) b.hitT -= dt; }
    if (follow) { const lead = 2 * Math.cos(this.camT.pitch); this.camT.x = follow.x + Math.sin(this.camT.yaw) * lead; this.camT.z = follow.z + Math.cos(this.camT.yaw) * lead; }
    const c = this.camC, t = this.camT, k = Math.min(1, dt * 6); for (const key of ['x', 'z', 'dist', 'pitch']) c[key] += (t[key] - c[key]) * k; c.yaw = lerpYaw(c.yaw || 0, t.yaw || 0, k);
    const cp = camPos(c); this.cam.position.set(cp.x, cp.y, cp.z); this.cam.lookAt(c.x, 0, c.z);
    this.scene.fog.near = c.dist + 18; this.scene.fog.far = c.dist + 75;
    this.sun.target.position.set(c.x, 0, c.z); this.sun.position.set(c.x - 30, 50, c.z + 20);
    if (this.flash > 0) { this.flash -= dt; this.scene.background.set(0xffffff); } else this.scene.background.set(0x9ccbe8);
    this.r.render(this.scene, this.cam);
  }
  pick(cx, cy) { const r = this.canvas.getBoundingClientRect(); const v = new THREE.Vector2((cx - r.left) / r.width * 2 - 1, -(cy - r.top) / r.height * 2 + 1); const ray = new THREE.Raycaster(); ray.setFromCamera(v, this.cam); const o = ray.ray.origin, d = ray.ray.direction; if (Math.abs(d.y) < 1e-4) return null; const tt = -o.y / d.y; return tt > 0 ? { x: o.x + d.x * tt, z: o.z + d.z * tt } : null; }
}
