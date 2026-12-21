// Delvewar 3D view (three.js, low-poly). Reads World state; never changes it.
import * as THREE from 'three';
import { TILE, CREATURES, ROOMS, TRAPS } from './data.js';

const TEAMC = [0x3aa0ff, 0xff4a3a];
const ROCK_H = 1.3;
const c3 = (hex) => new THREE.Color(hex);

export class View {
  constructor(canvas) {
    this.canvas = canvas;
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.r.outputColorSpace = THREE.SRGBColorSpace;
    this.scene = new THREE.Scene(); this.scene.background = c3(0x07050a); this.scene.fog = new THREE.Fog(0x07050a, 26, 60);
    this.cam = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    this.camT = { x: 8, z: 18, dist: 22, pitch: 0.95, yaw: 0 }; this.camCur = { ...this.camT };
    this.scene.add(new THREE.HemisphereLight(0xb8a8ff, 0x2a1a10, 0.9));
    const sun = new THREE.DirectionalLight(0xffe2b0, 1.4); sun.position.set(-10, 30, 14); this.scene.add(sun);
    this.team = 0; this.units = new Map(); this.fxObjs = []; this.parts = []; this.labels = [];
    this.geo = {
      box: new THREE.BoxGeometry(1, 1, 1), sph: new THREE.IcosahedronGeometry(0.5, 1), sphLo: new THREE.IcosahedronGeometry(0.5, 0), cyl: new THREE.CylinderGeometry(0.5, 0.5, 1, 8), cone: new THREE.ConeGeometry(0.5, 1, 6),
      ring: new THREE.RingGeometry(0.34, 0.44, 16).rotateX(-Math.PI / 2), plane: new THREE.PlaneGeometry(1, 1), tor: new THREE.TorusGeometry(0.6, 0.12, 6, 16).rotateX(Math.PI / 2),
    };
    this.mats = new Map();
    this.buildStatic();
  }
  mat(hex, opts = {}) { const k = hex + JSON.stringify(opts); if (!this.mats.has(k)) this.mats.set(k, new THREE.MeshLambertMaterial({ color: hex, ...opts })); return this.mats.get(k); }
  resize() { const w = this.canvas.clientWidth, h = this.canvas.clientHeight; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); }

  buildStatic() {
    this.mapGroup = new THREE.Group(); this.scene.add(this.mapGroup);
    this.hover = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false }));
    this.hover.position.y = 0.08; this.scene.add(this.hover);
    this.rect = this.hover.clone(); this.rect.material = new THREE.MeshBasicMaterial({ color: 0xffd23a, transparent: true, opacity: 0.22, depthWrite: false }); this.rect.visible = false; this.scene.add(this.rect);
    // hand of the keeper
    const hand = new THREE.Group(); const skin = this.mat(0xc9a0ff, { emissive: 0x2a0a40 });
    const palm = new THREE.Mesh(this.geo.box, skin); palm.scale.set(0.5, 0.16, 0.55); hand.add(palm);
    for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(this.geo.cone, this.mat(0x1a1020)); f.scale.set(0.09, 0.35, 0.09); f.position.set(-0.18 + i * 0.12, -0.05, 0.38); f.rotation.x = Math.PI / 2 + 0.5; hand.add(f); }
    const th = new THREE.Mesh(this.geo.cone, this.mat(0x1a1020)); th.scale.set(0.1, 0.3, 0.1); th.position.set(0.32, -0.05, 0.05); th.rotation.z = -1.2; hand.add(th);
    hand.position.y = 1.6; this.hand = hand; this.scene.add(hand);
    this.light = new THREE.PointLight(0xff9a40, 30, 9, 1.6); this.light.position.y = 2.5; this.scene.add(this.light);
  }

  setWorld(W, team) {
    this.W = W; this.team = team;
    if (this.inst) for (const m of Object.values(this.inst)) { this.mapGroup.remove(m); m.dispose(); }
    for (const o of this.trapObjs || []) this.scene.remove(o);
    for (const [, o] of this.units) this.scene.remove(o.g);
    this.units.clear(); this.trapObjs = [];
    const N = W.W * W.H;
    const mk = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.count = 0; this.mapGroup.add(m); return m; };
    const rockGeo = new THREE.BoxGeometry(1, ROCK_H, 1); rockGeo.translate(0, ROCK_H / 2, 0);
    const flGeo = new THREE.BoxGeometry(0.98, 0.1, 0.98); flGeo.translate(0, 0.0, 0);
    this.inst = {
      rock: mk(rockGeo, new THREE.MeshLambertMaterial({ color: 0xffffff }), N),
      floor: mk(flGeo, new THREE.MeshLambertMaterial({ color: 0xffffff }), N),
      seal: mk(rockGeo, new THREE.MeshBasicMaterial({ color: 0xff2040, transparent: true, opacity: 0.35, depthWrite: false }), W.H * 2),
      gold: mk(this.geo.cyl, this.mat(0xffcc33, { emissive: 0x3a2400 }), N),
      prop: mk(this.geo.box, new THREE.MeshLambertMaterial({ color: 0xffffff }), N * 2),
      mark: mk(new THREE.BoxGeometry(1.02, 0.04, 1.02), new THREE.MeshBasicMaterial({ color: 0xffa030, transparent: true, opacity: 0.55, depthWrite: false }), N),
    };
    // hearts and portals
    this.hearts = W.teams.map((T, i) => { if (!T.heart) return null; const g = new THREE.Group(); const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(0.9, 1), this.mat(TEAMC[i], { emissive: TEAMC[i], emissiveIntensity: 0.6 })); orb.position.y = 1.4; g.add(orb); const ped = new THREE.Mesh(this.geo.cyl, this.mat(0x2a2030)); ped.scale.set(1.6, 0.5, 1.6); ped.position.y = 0.3; g.add(ped); for (let k = 0; k < 4; k++) { const p = new THREE.Mesh(this.geo.box, this.mat(0x3a2a40)); p.scale.set(0.3, 2.2, 0.3); p.position.set(k < 2 ? -1.2 : 1.2, 1.1, k % 2 ? -1.2 : 1.2); g.add(p); } g.position.set(T.heart.x + 0.5, 0, T.heart.z + 0.5); const pl = new THREE.PointLight(TEAMC[i], 25, 8, 1.5); pl.position.y = 2; g.add(pl); this.scene.add(g); g.userData.orb = orb; return g; });
    this.portals = W.teams.map((T) => { if (!T.portal) return null; const g = new THREE.Mesh(this.geo.tor, this.mat(0xb04aff, { emissive: 0x7020c0 })); g.position.set(T.portal.x + 0.5, 0.5, T.portal.z + 0.5); g.scale.set(0.7, 0.7, 0.7); this.scene.add(g); return g; });
    this.mapStamp = -1; this.refreshMap(true);
    const H = W.teams[team].heart || { x: W.W / 2, z: W.H / 2 }; this.camT.x = H.x + 0.5; this.camT.z = H.z + 0.5; Object.assign(this.camCur, this.camT);
  }

  tileColor(t, x, z, seenNow) {
    const W = this.W; let col;
    const n = ((x * 73856093) ^ (z * 19349663)) & 255; const j = 0.9 + (n / 255) * 0.2;
    switch (t.t) {
      case TILE.FLOOR: col = c3(0x4a3a2c); break;
      case TILE.CLAIM: col = c3(t.own === this.team ? 0x2e3f5c : 0x5c2e2e); if ((x + z) % 2) col.multiplyScalar(0.85); break;
      case TILE.ROOM: col = c3(ROOMS[t.room].color).multiplyScalar(0.55); if ((x + z) % 2) col.multiplyScalar(0.85); if (t.room === 'decoy' && t.own !== this.team) col = c3(ROOMS.treasury.color).multiplyScalar(0.55); break;
      case TILE.HEART: col = c3(0x1a1420); break;
      case TILE.PORTAL: col = c3(0x3a1a5a); break;
      default: col = c3(0x3a3a3a);
    }
    col.multiplyScalar(j); if (!seenNow) col.multiplyScalar(0.5);
    return col;
  }
  refreshMap(force) {
    const W = this.W; if (!W) return;
    if (!force && !W.mapDirty && !W.mapDirtyGold && this.visStamp === this.visAge) return;
    W.mapDirty = false; W.mapDirtyGold = false; this.visStamp = this.visAge;
    const I = this.inst; const m = new THREE.Matrix4(); const q = new THREE.Quaternion(); const s = new THREE.Vector3(); const p = new THREE.Vector3();
    let nr = 0, nf = 0, ns = 0, ng = 0, np = 0, nm = 0;
    const vis = W.vis[this.team]; const team = this.team;
    const setI = (mesh, i, x, y, z, sx, sy, sz, col, rot = 0) => { q.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, rot); p.set(x, y, z); s.set(sx, sy, sz); m.compose(p, q, s); mesh.setMatrixAt(i, m); if (col) mesh.setColorAt(i, col); };
    for (let z = 0; z < W.H; z++) for (let x = 0; x < W.W; x++) {
      const t = W.tiles[z * W.W + x]; const seen = t.seen[team] || W.mode === 'sandbox'; const now = vis[z * W.W + x] || t.own === team;
      const n = ((x * 73856093) ^ (z * 19349663)) & 255; const j = 0.85 + (n / 255) * 0.25;
      if (!seen) { setI(I.rock, nr++, x + 0.5, 0, z + 0.5, 1, 1 + (n % 7) * 0.02, 1, c3(0x24202a).multiplyScalar(j)); if (t.mark[team]) setI(I.mark, nm++, x + 0.5, ROCK_H + 0.04, z + 0.5, 1, 1, 1); continue; }
      if (t.t === TILE.SEAL) { setI(I.seal, ns++, x + 0.5, 0, z + 0.5, 1, 1.1, 1); setI(I.floor, nf++, x + 0.5, 0, z + 0.5, 1, 1, 1, c3(0x301018)); continue; }
      if (t.t === TILE.ROCK || t.t === TILE.HARD || t.t === TILE.GOLD || t.t === TILE.GEM) {
        let col = t.t === TILE.HARD ? c3(0x15141c) : t.t === TILE.GOLD ? c3(0x8a7420) : t.t === TILE.GEM ? c3(0x6a2aa0) : c3(0x4a3e36);
        col.multiplyScalar(j * (now ? 1 : 0.55));
        setI(I.rock, nr++, x + 0.5, 0, z + 0.5, 1, (t.t === TILE.HARD ? 1.15 : 1) + (n % 5) * 0.02, 1, col);
        if (t.t === TILE.GOLD || t.t === TILE.GEM) { for (let k = 0; k < 2; k++) setI(I.gold, ng++, x + 0.25 + ((n >> k) & 1) * 0.5, ROCK_H + 0.02, z + 0.3 + k * 0.4, 0.22, 0.12, 0.22, t.t === TILE.GEM ? c3(0xd070ff) : null); }
        if (t.mark[team]) setI(I.mark, nm++, x + 0.5, ROCK_H + 0.04, z + 0.5, 1, 1, 1);
        continue;
      }
      setI(I.floor, nf++, x + 0.5, 0, z + 0.5, 1, 1, 1, this.tileColor(t, x, z, now));
      if (t.pile > 0) setI(I.gold, ng++, x + 0.5, 0.1, z + 0.5, 0.25 + Math.min(0.35, t.pile / 800), 0.12 + Math.min(0.3, t.pile / 1500), 0.25 + Math.min(0.35, t.pile / 800));
      if (t.t === TILE.ROOM) {
        const enemyDecoy = t.room === 'decoy' && t.own !== team; const rt = enemyDecoy ? 'treasury' : t.room;
        const dmg = t.maxhp ? t.hp / t.maxhp : 1; const pc = c3(ROOMS[rt].color);
        if (rt === 'treasury') { const g = t.room === 'decoy' ? 220 : t.gold; if (g > 0 || enemyDecoy) setI(I.gold, ng++, x + 0.5, 0.1, z + 0.5, 0.55, 0.15 + g / 1000, 0.55); }
        else if (rt === 'lair') setI(I.prop, np++, x + 0.5, 0.12, z + 0.5, 0.7, 0.1, 0.45, c3(0x8a6aa0).multiplyScalar(dmg * 0.5 + 0.5), n);
        else if (rt === 'hatchery') { if ((x + z) % 2 === 0) setI(I.prop, np++, x + 0.5 + Math.sin(W.time + n) * 0.2, 0.2, z + 0.5, 0.22, 0.22, 0.28, c3(0xf2f2e0)); }
        else if (rt === 'pit') { if ((x * 3 + z) % 3 === 0) setI(I.prop, np++, x + 0.5, 0.5, z + 0.5, 0.14, 0.9, 0.14, c3(0x8a5a3a)); }
        else if (rt === 'workshop') { if ((x + z) % 2 === 0) setI(I.prop, np++, x + 0.5, 0.25, z + 0.5, 0.4, 0.3, 0.25, c3(0x6a7a8a)); }
        else if (rt === 'library') { if (z % 2 === 0) setI(I.prop, np++, x + 0.5, 0.55, z + 0.5, 0.8, 1.0, 0.25, c3(0x5a3a2a)); }
        else if (rt === 'prison') { setI(I.prop, np++, x + 0.5, 0.45, z + 0.1, 0.9, 0.8, 0.06, c3(0x555555)); }
        if (dmg < 0.99) setI(I.prop, np++, x + 0.5, 0.06, z + 0.5, 0.9 * (1 - dmg), 0.02, 0.9 * (1 - dmg), c3(0x000000));
      }
    }
    for (const [mesh, n] of [[I.rock, nr], [I.floor, nf], [I.seal, ns], [I.gold, ng], [I.prop, np], [I.mark, nm]]) { mesh.count = n; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; }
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
  trapMesh(type, tr) {
    const g = new THREE.Group(); const d = TRAPS[type]; const M = (hex, o) => this.mat(hex, o);
    const add = (geo, hex, sx, sy, sz, y = 0, x = 0, z = 0, o) => { const m = new THREE.Mesh(geo, M(hex, o)); m.scale.set(sx, sy, sz); m.position.set(x, y, z); g.add(m); return m; };
    switch (type) {
      case 'spike': for (let k = 0; k < 4; k++) add(this.geo.cone, 0xbbbbbb, 0.14, 0.35, 0.14, 0.2, (k % 2 - 0.5) * 0.4, ((k >> 1) - 0.5) * 0.4); break;
      case 'tar': add(this.geo.cyl, 0x111111, 0.85, 0.03, 0.85, 0.07); break;
      case 'alarm': add(this.geo.cyl, 0x3a2a1a, 0.08, 0.9, 0.08, 0.45); add(this.geo.cone, 0xd4af37, 0.35, 0.3, 0.35, 0.95); break;
      case 'wooddoor': add(this.geo.box, 0x8a5a2a, 1, 1.3, 0.2, 0.65); add(this.geo.box, 0x3a2a1a, 1.02, 0.1, 0.22, 1.0); break;
      case 'steeldoor': add(this.geo.box, 0x8899aa, 1, 1.35, 0.25, 0.67); add(this.geo.box, 0x445566, 0.2, 1.36, 0.27, 0.67); break;
      case 'gas': add(this.geo.cyl, 0x2a3a2a, 0.4, 0.15, 0.4, 0.08); add(this.geo.sphLo, 0x7ac943, 0.25, 0.25, 0.25, 0.25, 0, 0, { emissive: 0x2a5a10 }); break;
      case 'flame': { const m = add(this.geo.cyl, 0x553322, 0.35, 0.5, 0.35, 0.25); add(this.geo.cone, 0xff6a1a, 0.22, 0.3, 0.22, 0.6, 0, 0, { emissive: 0x802000 }); const [dx, dz] = tr.dir; m.position.x -= dx * 0.2; m.position.z -= dz * 0.2; break; }
      case 'boulder': add(this.geo.sphLo, 0x6a5a4a, 0.8, 0.8, 0.8, 0.45); break;
      case 'freeze': add(this.geo.cyl, 0x7fdcff, 0.7, 0.04, 0.7, 0.07, 0, 0, { emissive: 0x206080 }); break;
      case 'pit': add(this.geo.box, 0x3a2a1a, 0.85, 0.05, 0.85, 0.07); add(this.geo.box, 0x1a120a, 0.05, 0.06, 0.85, 0.08); break;
      case 'lightning': add(this.geo.cyl, 0xb88cff, 0.6, 0.04, 0.6, 0.07, 0, 0, { emissive: 0x4020a0 }); add(this.geo.cone, 0xb88cff, 0.2, 0.5, 0.2, 0.35, 0, 0, { emissive: 0x4020a0 }); break;
      case 'blades': { const b = add(this.geo.box, 0xcfcfcf, 0.9, 0.04, 0.12, 0.25); add(this.geo.cyl, 0x666666, 0.1, 0.3, 0.1, 0.12); g.userData.spin = b; break; }
    }
    return g;
  }

  unitMesh(u) {
    const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
    const isImp = u.kind === 'imp'; const d = isImp ? null : CREATURES[u.kind];
    const size = isImp ? 0.42 : d.size; const col = isImp ? 0xd0503a : d.color;
    const M = (hex, o) => this.mat(hex, o); const add = (geo, hex, sx, sy, sz, x, y, z, o, parent = body) => { const m = new THREE.Mesh(geo, M(hex, o)); m.scale.set(sx, sy, sz); m.position.set(x, y, z); parent.add(m); return m; };
    const s = size;
    const shapes = {
      imp: () => { add(this.geo.sph, col, 0.42, 0.5, 0.38, 0, 0.3, 0); add(this.geo.sph, col, 0.36, 0.32, 0.34, 0, 0.66, 0.04); add(this.geo.cone, col, 0.1, 0.25, 0.1, -0.17, 0.82, 0).rotation.z = 0.8; add(this.geo.cone, col, 0.1, 0.25, 0.1, 0.17, 0.82, 0).rotation.z = -0.8; const pick = add(this.geo.box, 0x777777, 0.05, 0.05, 0.45, 0.24, 0.45, 0.18); pick.rotation.x = 0.6; return; },
      stonehide: () => { add(this.geo.box, col, 0.9, 0.75, 0.75, 0, 0.45, 0); add(this.geo.box, 0x6a6f79, 0.5, 0.4, 0.45, 0, 0.95, 0.15); add(this.geo.box, col, 0.25, 0.55, 0.25, -0.55, 0.35, 0.1); add(this.geo.box, col, 0.25, 0.55, 0.25, 0.55, 0.35, 0.1); },
      skulker: () => { add(this.geo.cone, col, 0.5, 0.75, 0.5, 0, 0.38, 0); add(this.geo.sph, 0x2a1a40, 0.35, 0.35, 0.35, 0, 0.82, 0.02); add(this.geo.box, 0xdddddd, 0.04, 0.04, 0.35, 0.22, 0.4, 0.22); },
      burrower: () => { add(this.geo.sph, col, 0.6, 0.45, 0.75, 0, 0.3, 0); add(this.geo.cone, 0xddccaa, 0.2, 0.3, 0.2, 0, 0.32, 0.45).rotation.x = Math.PI / 2; add(this.geo.box, 0x6a4a2a, 0.15, 0.08, 0.3, -0.32, 0.12, 0.25); add(this.geo.box, 0x6a4a2a, 0.15, 0.08, 0.3, 0.32, 0.12, 0.25); },
      duskwing: () => { add(this.geo.sph, col, 0.3, 0.3, 0.35, 0, 0.9, 0); const l = add(this.geo.box, 0x24243a, 0.6, 0.04, 0.3, -0.38, 0.95, 0); const r = add(this.geo.box, 0x24243a, 0.6, 0.04, 0.3, 0.38, 0.95, 0); g.userData.wings = [l, r]; },
      hexcaster: () => { add(this.geo.cone, col, 0.55, 0.9, 0.55, 0, 0.45, 0); add(this.geo.sph, 0xe0c8a0, 0.3, 0.3, 0.3, 0, 0.98, 0); add(this.geo.cone, 0x1a3a7a, 0.38, 0.45, 0.38, 0, 1.25, 0); add(this.geo.sphLo, 0x80c0ff, 0.14, 0.14, 0.14, 0.32, 0.7, 0.2, { emissive: 0x3070ff }); },
      mirewitch: () => { add(this.geo.cone, col, 0.6, 0.85, 0.6, 0, 0.42, 0); add(this.geo.sph, 0x8ab070, 0.3, 0.3, 0.3, 0, 0.95, 0); add(this.geo.cyl, 0x5a3a1a, 0.05, 1.1, 0.05, 0.32, 0.55, 0.1); add(this.geo.sphLo, 0x90ff90, 0.14, 0.14, 0.14, 0.32, 1.12, 0.1, { emissive: 0x30a030 }); },
      gloomfang: () => { add(this.geo.box, col, 0.5, 0.45, 0.9, 0, 0.42, 0); add(this.geo.box, col, 0.42, 0.38, 0.42, 0, 0.6, 0.55); add(this.geo.cone, 0xeeeeee, 0.06, 0.15, 0.06, -0.1, 0.42, 0.75).rotation.x = Math.PI; add(this.geo.cone, 0xeeeeee, 0.06, 0.15, 0.06, 0.1, 0.42, 0.75).rotation.x = Math.PI; for (const [x, z] of [[-0.2, -0.3], [0.2, -0.3], [-0.2, 0.3], [0.2, 0.3]]) add(this.geo.box, col, 0.12, 0.3, 0.12, x, 0.15, z); },
      bonelash: () => { add(this.geo.box, col, 0.35, 0.55, 0.25, 0, 0.55, 0); add(this.geo.sph, col, 0.3, 0.32, 0.3, 0, 1.0, 0); add(this.geo.cyl, 0x7a5a3a, 0.04, 1.6, 0.04, 0.28, 0.7, 0.2).rotation.x = 0.4; add(this.geo.cone, 0xcccccc, 0.08, 0.2, 0.08, 0.28, 1.4, 0.5).rotation.x = 0.4; add(this.geo.box, col, 0.1, 0.4, 0.1, -0.1, 0.18, 0); add(this.geo.box, col, 0.1, 0.4, 0.1, 0.1, 0.18, 0); },
      ogrok: () => { add(this.geo.sph, col, 1.0, 0.95, 0.85, 0, 0.6, 0); add(this.geo.sph, 0x8a6a4a, 0.45, 0.4, 0.4, 0, 1.12, 0.2); add(this.geo.cyl, 0x4a3a2a, 0.12, 0.9, 0.12, 0.58, 0.5, 0.25).rotation.x = 0.5; add(this.geo.sph, 0x4a3a2a, 0.3, 0.3, 0.3, 0.58, 0.85, 0.55); },
      cinderfiend: () => { add(this.geo.sph, col, 0.55, 0.7, 0.5, 0, 0.5, 0, { emissive: 0x802000 }); add(this.geo.cone, 0xffb030, 0.35, 0.5, 0.35, 0, 1.0, 0, { emissive: 0xc06000 }); add(this.geo.cone, 0x401010, 0.08, 0.25, 0.08, -0.15, 0.85, 0.1); add(this.geo.cone, 0x401010, 0.08, 0.25, 0.08, 0.15, 0.85, 0.1); },
      wailwraith: () => { add(this.geo.cone, col, 0.55, 1.0, 0.55, 0, 0.75, 0, { transparent: true, opacity: 0.7, emissive: 0x3060a0 }).rotation.x = Math.PI; add(this.geo.sph, 0xffffff, 0.35, 0.38, 0.35, 0, 1.3, 0, { transparent: true, opacity: 0.8 }); },
      mawling: () => { add(this.geo.sph, col, 1.0, 0.8, 1.0, 0, 0.5, 0); add(this.geo.box, 0x6a1a2a, 0.6, 0.12, 0.1, 0, 0.45, 0.48); for (let k = 0; k < 5; k++) add(this.geo.cone, 0xffffff, 0.06, 0.12, 0.06, -0.24 + k * 0.12, 0.55, 0.48).rotation.x = Math.PI; },
      sporeling: () => { add(this.geo.cyl, 0xe8e0c0, 0.25, 0.5, 0.25, 0, 0.25, 0); add(this.geo.sph, col, 0.75, 0.45, 0.75, 0, 0.62, 0); for (let k = 0; k < 3; k++) add(this.geo.sphLo, 0xffffff, 0.1, 0.1, 0.1, Math.cos(k * 2) * 0.22, 0.78, Math.sin(k * 2) * 0.22); },
      shardknight: () => { add(this.geo.box, col, 0.55, 0.65, 0.4, 0, 0.6, 0, { emissive: 0x206060 }); add(this.geo.box, 0x4aa6a0, 0.35, 0.35, 0.35, 0, 1.1, 0); add(this.geo.cone, col, 0.12, 0.4, 0.12, 0, 1.45, 0, { emissive: 0x206060 }); add(this.geo.box, 0xdfffff, 0.06, 0.9, 0.06, 0.38, 0.6, 0.2, { emissive: 0x408080 }); add(this.geo.box, col, 0.4, 0.55, 0.06, -0.36, 0.55, 0.15); },
      colossus: () => { add(this.geo.sph, col, 1.2, 1.4, 1.0, 0, 0.9, 0, { emissive: 0x200010 }); add(this.geo.sph, 0x60203a, 0.55, 0.5, 0.5, 0, 1.75, 0.2); add(this.geo.cone, 0x1a0a10, 0.15, 0.6, 0.15, -0.3, 2.1, 0.1).rotation.z = 0.4; add(this.geo.cone, 0x1a0a10, 0.15, 0.6, 0.15, 0.3, 2.1, 0.1).rotation.z = -0.4; add(this.geo.sphLo, 0xff2040, 0.1, 0.1, 0.1, -0.12, 1.8, 0.45, { emissive: 0xff0020 }); add(this.geo.sphLo, 0xff2040, 0.1, 0.1, 0.1, 0.12, 1.8, 0.45, { emissive: 0xff0020 }); },
      grubling: () => { add(this.geo.sph, col, 0.55, 0.5, 0.6, 0, 0.3, 0); add(this.geo.sph, col, 0.38, 0.32, 0.36, 0, 0.62, 0.15); add(this.geo.box, 0x334411, 0.3, 0.06, 0.08, 0, 0.6, 0.33); },
    };
    (shapes[u.kind] || shapes.grubling)();
    if (!['hexcaster', 'mirewitch', 'colossus', 'wailwraith', 'mawling', 'sporeling'].includes(u.kind)) {
      // eyes
      const ey = u.kind === 'imp' ? 0.7 : u.kind === 'stonehide' ? 1.0 : u.kind === 'ogrok' ? 1.15 : u.kind === 'gloomfang' ? 0.68 : u.kind === 'duskwing' ? 0.95 : u.kind === 'burrower' ? 0.42 : u.kind === 'skulker' ? 0.85 : u.kind === 'shardknight' ? 1.12 : u.kind === 'grubling' ? 0.66 : 1.02;
      const ez = u.kind === 'gloomfang' ? 0.76 : u.kind === 'burrower' ? 0.36 : u.kind === 'grubling' ? 0.33 : u.kind === 'ogrok' ? 0.4 : 0.17;
      add(this.geo.sphLo, 0xffee66, 0.08, 0.08, 0.08, -0.08, ey, ez, { emissive: 0xffaa00 }); add(this.geo.sphLo, 0xffee66, 0.08, 0.08, 0.08, 0.08, ey, ez, { emissive: 0xffaa00 });
    }
    body.scale.setScalar(isImp ? 0.9 : s / 0.6 * 0.9);
    const ring = new THREE.Mesh(this.geo.ring, new THREE.MeshBasicMaterial({ color: TEAMC[u.team], transparent: true, opacity: 0.85 })); ring.position.y = 0.07; ring.scale.setScalar(isImp ? 0.8 : Math.max(1, s * 1.6)); g.add(ring);
    const bar = new THREE.Group(); const bg = new THREE.Mesh(this.geo.plane, new THREE.MeshBasicMaterial({ color: 0x000000, depthTest: false, transparent: true, opacity: 0.7 })); bg.scale.set(0.8, 0.1, 1); bar.add(bg);
    const fg = new THREE.Mesh(this.geo.plane, new THREE.MeshBasicMaterial({ color: TEAMC[u.team], depthTest: false })); fg.scale.set(0.78, 0.07, 1); fg.position.z = 0.001; bar.add(fg); bar.renderOrder = 10; bg.renderOrder = 10; fg.renderOrder = 11;
    bar.position.y = isImp ? 1.1 : 0.6 + s * 1.6; g.add(bar);
    const sack = add(this.geo.sph, 0xd4a020, 0.25, 0.25, 0.25, 0, 0.6, -0.3, { emissive: 0x3a2a00 }, g); sack.visible = false;
    const flag = add(this.geo.cone, 0xff3030, 0.12, 0.2, 0.12, 0, bar.position.y + 0.25, 0, { emissive: 0x801010 }, g); flag.rotation.x = Math.PI; flag.visible = false;
    const lvl = new THREE.Group(); g.add(lvl);
    g.userData = { ...g.userData, body, ring, bar, fg, sack, flag, lvl, lvlShown: 1 };
    return g;
  }

  syncUnits(dt) {
    const W = this.W; const team = this.team; const seenIds = new Set();
    for (const u of W.units) {
      let o = this.units.get(u.id);
      if (u.prisoner && !o) { /* prisoners render too */ }
      if (!o) { o = { g: this.unitMesh(u), team: u.team }; this.units.set(u.id, o); this.scene.add(o.g); }
      if (o.team !== u.team) { this.scene.remove(o.g); o.g = this.unitMesh(u); o.team = u.team; this.scene.add(o.g); }
      seenIds.add(u.id);
      const g = o.g; const ud = g.userData;
      const visible = !u.held && !u.removed && (u.team === team || W.canSee(team, u) || u.dead);
      g.visible = visible; if (!visible) continue;
      g.position.set(u.x, 0, u.z);
      const ang = Math.atan2(u.fx || 0, u.fz || 1); g.rotation.y = lerpAng(g.rotation.y, ang, Math.min(1, dt * 12));
      const bob = Math.abs(Math.sin(u.anim * 1.6)) * 0.08; ud.body.position.y = bob + (u.kind === 'duskwing' ? Math.sin(W.time * 6 + u.id) * 0.1 : 0);
      ud.body.rotation.x = u.atkAnim > 0 ? Math.sin(u.atkAnim / 0.3 * Math.PI) * 0.5 : 0;
      if (ud.wings) { const a = Math.sin(W.time * 18 + u.id) * 0.6; ud.wings[0].rotation.z = a; ud.wings[1].rotation.z = -a; }
      if (u.dead) { ud.body.rotation.z = Math.min(Math.PI / 2, (ud.deadT = (ud.deadT || 0) + dt * 4)); g.position.y = -Math.max(0, (ud.deadT - 1.6) * 0.3); ud.bar.visible = false; ud.ring.visible = false; continue; }
      const sq = u.dropT > 0 ? 1 - u.dropT : 1; ud.body.scale.y = (ud.baseSY ??= ud.body.scale.y) * (0.75 + 0.25 * sq);
      const f = Math.max(0, u.hp / u.maxhp); ud.fg.scale.x = 0.78 * f; ud.fg.position.x = -0.39 * (1 - f);
      ud.bar.quaternion.copy(this.cam.quaternion); ud.bar.visible = f < 0.999 || u.possessed > 0;
      ud.sack.visible = u.carry > 0; ud.flag.visible = u.mode === 'raid' && u.team === team;
      const tint = u.freeze > 0 ? 0x80e0ff : u.hitT > 0 ? 0xffffff : u.slapped > 0 ? 0xffa0a0 : null;
      if (tint !== ud.tint) { ud.tint = tint; ud.body.traverse(m => { if (m.isMesh) { if (!m.userData.baseMat) m.userData.baseMat = m.material; m.material = tint ? this.mat(tint, { emissive: tint, emissiveIntensity: 0.5 }) : m.userData.baseMat; } }); }
      const ghost = u.invisible && u.team === team && !tint; if (ghost !== ud.ghost) { ud.ghost = ghost; ud.body.traverse(m => { if (m.isMesh) { if (!m.userData.baseMat) m.userData.baseMat = m.material; if (ghost) { if (!m.userData.ghostMat) { m.userData.ghostMat = m.userData.baseMat.clone(); m.userData.ghostMat.transparent = true; m.userData.ghostMat.opacity = 0.45; } m.material = m.userData.ghostMat; } else m.material = m.userData.baseMat; } }); }
      ud.ring.material.opacity = u.possessed > 0 ? 1 : 0.85; ud.ring.scale.setScalar((u.kind === 'imp' ? 0.8 : Math.max(1, (CREATURES[u.kind]?.size || 0.5) * 1.6)) * (u.possessed > 0 ? 1.4 + Math.sin(W.time * 8) * 0.1 : 1));
      if (u.prisoner) { ud.body.rotation.z = 0.3; ud.ring.material.color.set(0x888888); }
      if (ud.lvlShown !== u.lvl && u.kind !== 'imp') { ud.lvlShown = u.lvl; while (ud.lvl.children.length) ud.lvl.remove(ud.lvl.children[0]); for (let k = 1; k < u.lvl; k++) { const st = new THREE.Mesh(this.geo.sphLo, this.mat(0xffd23a, { emissive: 0x806000 })); st.scale.setScalar(0.1); st.position.set((k - u.lvl / 2) * 0.14, ud.bar.position.y + 0.12, 0); ud.lvl.add(st); } }
      ud.lvl.quaternion.copy(g.quaternion).invert().multiply(this.cam.quaternion);
    }
    for (const [id, o] of this.units) if (!seenIds.has(id)) { this.scene.remove(o.g); this.units.delete(id); }
  }

  // ---------- effects ----------
  part(x, y, z, col, n = 6, spd = 2, life = 0.6, size = 0.08, up = 2) {
    for (let i = 0; i < n; i++) {
      let p = this.parts.find(q => q.life <= 0);
      if (!p) { if (this.parts.length > 400) return; p = { m: new THREE.Mesh(this.geo.sphLo, new THREE.MeshBasicMaterial({ color: col, transparent: true })), life: 0 }; this.parts.push(p); this.scene.add(p.m); }
      p.m.material.color.set(col); p.m.visible = true; p.m.position.set(x, y, z); p.m.scale.setScalar(size); p.life = life * (0.6 + Math.random() * 0.6); p.max = p.life;
      p.v = [(Math.random() - 0.5) * spd, Math.random() * up, (Math.random() - 0.5) * spd];
    }
  }
  beam(x1, z1, x2, z2, col, y = 0.8, life = 0.2) { const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1, y, z1), new THREE.Vector3((x1 + x2) / 2 + (Math.random() - 0.5) * 0.4, y + 0.3, (z1 + z2) / 2), new THREE.Vector3(x2, y, z2)]); const l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: col })); this.scene.add(l); this.fxObjs.push({ o: l, life }); }
  shot(x1, z1, x2, z2, col) { const m = new THREE.Mesh(this.geo.sphLo, new THREE.MeshBasicMaterial({ color: col })); m.scale.setScalar(0.22); this.scene.add(m); this.fxObjs.push({ o: m, life: 0.25, max: 0.25, from: [x1, z1], to: [x2, z2] }); }
  ringFx(x, z, col, r = 2, life = 0.5) { const m = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: col, transparent: true, side: THREE.DoubleSide })); m.position.set(x, 0.15, z); this.scene.add(m); this.fxObjs.push({ o: m, life, max: life, grow: r }); }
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
      if (f.kind === 'boulder') { const m = new THREE.Mesh(this.geo.sphLo, this.mat(0x6a5a4a)); m.scale.setScalar(0.85); m.position.set(f.x, 0.45, f.z); m.rotation.set(W.time * 8 * f.dz, 0, -W.time * 8 * f.dx); this.scene.add(m); this.worldFx.push(m); }
    }
    for (const p of this.parts) { if (p.life <= 0) continue; p.life -= dt; if (p.life <= 0) { p.m.visible = false; continue; } p.v[1] -= dt * 6; p.m.position.x += p.v[0] * dt; p.m.position.y = Math.max(0.05, p.m.position.y + p.v[1] * dt); p.m.position.z += p.v[2] * dt; p.m.material.opacity = Math.min(1, p.life / p.max * 1.5); }
    for (const f of this.fxObjs) { f.life -= dt; if (f.from) { const k = 1 - f.life / f.max; f.o.position.set(f.from[0] + (f.to[0] - f.from[0]) * k, 0.8 + Math.sin(k * Math.PI) * 0.6, f.from[1] + (f.to[1] - f.from[1]) * k); } if (f.grow) { const k = 1 - f.life / f.max; f.o.scale.setScalar(0.2 + f.grow * k); f.o.material.opacity = 1 - k; } if (f.life <= 0) { this.scene.remove(f.o); f.o.geometry?.dispose?.(); } }
    this.fxObjs = this.fxObjs.filter(f => f.life > 0);
    this.hearts.forEach((h, i) => { if (h && h.visible) { const T = W.teams[i]; h.userData.orb.rotation.y += dt; const s = 1 + Math.sin(W.time * 3) * 0.05 * (1 + (1 - T.heartHp / T.heartMax) * 3); h.userData.orb.scale.setScalar(s); } });
    this.portals.forEach(p => { if (p) p.rotation.y += dt * 2; });
    for (const o of this.trapObjs) if (o.userData.spin) o.userData.spin.rotation.y += dt * 12;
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
      for (const key of ['x', 'z', 'dist', 'pitch']) c[key] += (t[key] - c[key]) * k;
      this.cam.position.set(c.x, Math.sin(c.pitch) * c.dist, c.z + Math.cos(c.pitch) * c.dist); this.cam.lookAt(c.x, 0, c.z);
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
