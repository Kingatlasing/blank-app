// The Hero Path board in 3D: tiles, rocks and trees, gems, monsters, spikes and the portal; replays the hero's recorded moves.
import * as THREE from 'three';
import { parseMap, DIRS } from './grid.js';
import { sizeOf } from './assets.js';
import { sfx } from './audio.js';

export const TILE = 1.25;
const YAW = d => [Math.PI, Math.PI / 2, 0, -Math.PI / 2][d]; // model faces +z by default

export class GridView {
  constructor(stage) { this.stage = stage; this.speed = 1; this.queue = []; this.cur = null; }
  build(rows, opts = {}) {
    const st = this.stage; st.newScene(opts.theme || 'meadow'); st.cam.mode = 'orbit'; st.input = null; st.cam.minD = 4; st.cam.maxD = 34;
    st.ground.position.y = -3.2;
    const m = parseMap(rows); this.m = m; this.rows = rows; this.rules = opts.rules || {};
    const dungeon = opts.theme === 'dungeon'; const floorKind = dungeon ? 'floor' : 'stonefloor'; this.top = sizeOf(floorKind).h * 0.98;
    let seed = rows.join('').length * 31 + 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const blockers = dungeon ? ['crate', 'barrel', 'column', 'rock3', 'barrel'] : ['bush', 'bush2', 'rock', 'rock3', 'rock2', 'bush'];
    const edge = (x, y) => x === 0 || y === 0 || x === m.w - 1 || y === m.h - 1;
    const nearOpen = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < m.w && yy < m.h && m.tiles[xx + yy * m.w] === 1) return true; } return false; };
    this.cx = (m.w - 1) / 2 * TILE; this.cz = (m.h - 1) / 2 * TILE; this.objs = { gems: new Map(), foes: new Map(), spikes: new Map() };
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
      const t = m.tiles[x + y * m.w]; if (!t) continue; const p = this.pos(x, y);
      if (t === 2 && !nearOpen(x, y)) continue; // walls far from the path stay empty so the route is easy to read
      st.add(floorKind, p.x, p.z, { scale: TILE, static: true, rot: dungeon ? 0 : ((x + y) % 2) * Math.PI / 2 });
      if (t === 2) { const k = !dungeon && edge(x, y) && rnd() < 0.45 ? ['tree', 'tree2', 'tree4', 'pine'][(rnd() * 4) | 0] : blockers[(rnd() * blockers.length) | 0]; st.add(k, p.x, p.z, { y: this.top, rot: rnd() * 6.28, scale: /tree|pine/.test(k) ? 0.42 + rnd() * 0.12 : 1.05, static: true }); }
      else if (!dungeon && rnd() < 0.18) st.add('grass', p.x + (rnd() - 0.5) * 0.8, p.z + (rnd() - 0.5) * 0.8, { y: this.top, static: true, scale: 0.8 });
    }
    for (const k of m.spikes) { const [x, y] = k.split(',').map(Number); const p = this.pos(x, y); this.objs.spikes.set(k, st.add('spikes', p.x, p.z, { y: this.top - 0.02, scale: TILE * 0.95, static: true })); }
    for (const k of m.gems) { const [x, y] = k.split(',').map(Number); const p = this.pos(x, y); const g = st.add('crystal', p.x, p.z, { y: this.top + 0.25 }); g.glow(0x5ad8ff, 0.7); g.base = this.top + 0.25; g.spin = rnd() * 6; this.objs.gems.set(k, g); }
    for (const [k, f] of m.foes) { const [x, y] = k.split(',').map(Number); const p = this.pos(x, y); const o = st.add(f.kind, p.x, p.z, { y: this.top }); o.root.rotation.y = Math.atan2(m.hero ? (m.hero.x - x) : 0, m.hero ? (m.hero.y - y) : 1); o.hp = f.hp; this.objs.foes.set(k, o); }
    if (m.goal) { const [x, y] = m.goal.split(',').map(Number); const p = this.pos(x, y); const a = st.add('arch', p.x, p.z, { y: this.top, static: true, scale: 0.85 }); a.root.rotation.y = this.archYaw(x, y); this.goalObj = a;
      const orb = st.add('crystal', p.x, p.z, { y: this.top + 0.45, scale: 0.9 }); orb.glow(0xffb43a, 0.6); orb.base = this.top + 0.45; orb.spin = 0; this.portal = orb; this.updatePortal(m.gems.size === 0 && (!this.rules.allFoes || m.foes.size === 0) || !this.rules.allGems); }
    const h = m.hero || { x: 0, y: 0, dir: 2 }; const hp = this.pos(h.x, h.y);
    this.hero = st.add(opts.skin || 'hero', hp.x, hp.z, { y: this.top }); this.hero.root.rotation.y = YAW(h.dir); this.heroDir = h.dir;
    // the world below the floating board
    st.decorate(this.cx, this.cz, Math.max(m.w, m.h) * TILE * 0.7 + 2, 26, 70, dungeon ? ['boulder', 'spire', 'ore', 'rock3'] : ['tree', 'tree2', 'tree3', 'tree4', 'pine', 'bush', 'boulder'], m.w * 13 + m.h, -3.2);
    st.frameOn(this.cx, this.cz, Math.max(m.w, m.h) * TILE, { instant: !opts.keepCam, yaw: 0.35, pitch: 0.95 });
    this.bubble = opts.bubble; this.queue = []; this.cur = null; this.t = 0;
    if (this.tick) st.updaters.delete(this.tick); this.tick = dt => this.update(dt); st.updaters.add(this.tick);
  }
  isBoard(t) { const x = t.root.position.x, z = t.root.position.z; return x > -TILE && z > -TILE && x < this.m.w * TILE && z < this.m.h * TILE; }
  archYaw(x, y) { const free = d => { const [dx, dy] = DIRS[d]; const xx = x + dx, yy = y + dy; return xx >= 0 && yy >= 0 && xx < this.m.w && yy < this.m.h && this.m.tiles[xx + yy * this.m.w] === 1; }; return free(1) || free(3) ? Math.PI / 2 : 0; }
  pos(x, y) { return { x: x * TILE, z: y * TILE }; }
  updatePortal(open) { if (!this.portal) return; this.portalOpen = open; this.portal.root.visible = true; this.portal.root.traverse(o => { if (o.isMesh) o.material.emissiveIntensity = open ? 0.75 : 0.08; }); }
  play(log, onLine, onDone) { this.queue = log.slice(); this.onLine = onLine; this.onDone = onDone; this.cur = null; this.gemsLeft = this.m.gems.size; this.foesLeft = this.m.foes.size; }
  skip() { this.speed = 50; }
  update(dt) {
    const T = performance.now() / 1000;
    for (const g of this.objs.gems.values()) if (g.root.visible && !g.taken) { g.root.rotation.y += dt * 1.5; g.root.position.y = g.base + Math.sin(T * 2 + g.spin) * 0.08; }
    if (this.portal) { this.portal.root.rotation.y += dt * (this.portalOpen ? 2.5 : 0.4); this.portal.root.position.y = this.portal.base + Math.sin(T * 1.6) * 0.06; }
    for (const g of this.objs.gems.values()) if (g.taken) { g.tk += dt; g.root.position.y += dt * 3; g.root.rotation.y += dt * 10; const s = Math.max(0, 1 - g.tk * 1.6); g.root.scale.setScalar(s); if (s <= 0) g.root.visible = false; }
    if (!this.cur && this.queue.length) this.start(this.queue.shift());
    if (!this.cur) return;
    const c = this.cur; c.t += dt * this.speed; const k = Math.min(1, c.t / c.d); c.step && c.step(k, dt * this.speed);
    if (k >= 1) { c.end && c.end(); this.cur = null; if (!this.queue.length && this.onDone) { const f = this.onDone; this.onDone = null; f(); } }
  }
  start(a) {
    const H = this.hero, r = H.root; if (a.line && this.onLine) this.onLine(a.line);
    const ease = k => k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; const sp = Math.min(3, this.speed);
    const go = (d, step, end) => { this.cur = { t: 0, d, step, end }; };
    if (a.t === 'move') { const p = this.pos(a.x, a.y), from = r.position.clone(); H.play('walk', { speed: 1.4 * sp }); if (this.speed < 8) sfx('step', 0.25);
      go(0.42, k => { r.position.x = from.x + (p.x - from.x) * k; r.position.z = from.z + (p.z - from.z) * k; }, () => { if (!this.queue.length || this.queue[0].t !== 'move') H.play('idle'); }); }
    else if (a.t === 'turn') { const from = r.rotation.y; let to = YAW(a.dir); let d = to - from; d = Math.atan2(Math.sin(d), Math.cos(d)); go(0.22, k => { r.rotation.y = from + d * ease(k); }); }
    else if (a.t === 'jump') { const p = this.pos(a.x, a.y), from = r.position.clone(); H.play('jump', { once: true, speed: 1.2 * sp, then: 'idle' }); sfx('dash', 0.5);
      go(0.6, k => { r.position.x = from.x + (p.x - from.x) * k; r.position.z = from.z + (p.z - from.z) * k; r.position.y = this.top + Math.sin(k * Math.PI) * 0.9 - (a.fall && k > 0.5 ? (k - 0.5) * 8 : 0); }); }
    else if (a.t === 'attack') { H.play('attack', { once: true, speed: 1.3 * sp, then: 'idle' }); sfx('swing', 0.6); const f = a.k && this.objs.foes.get(a.k);
      go(0.55, null, () => { if (f) { sfx('hit', 0.7); if (a.hp <= 0) { f.play('die', { once: true }); sfx('die', 0.6); const o = f; setTimeout(() => { o.root.visible = false; }, 700 / Math.min(this.speed, 4)); this.objs.foes.delete(a.k); this.foesLeft--; this.checkPortal(); } else f.play('hit', { once: true, then: 'idle' }); } }); }
    else if (a.t === 'gem') { const g = this.objs.gems.get(a.k); if (g) { g.taken = true; g.tk = 0; } sfx('coin', 0.6); this.gemsLeft--; this.checkPortal(); go(0.05); }
    else if (a.t === 'bonk') { H.play('hit', { once: true, then: 'idle' }); sfx('impact', 0.6); const from = r.position.clone(); const [dx, dy] = DIRS[this.dirOf()]; go(0.4, k => { const s = Math.sin(k * Math.PI) * 0.25; r.position.x = from.x + dx * s; r.position.z = from.z + dy * s; }); }
    else if (a.t === 'fall') { const p = this.pos(a.x, a.y), from = r.position.clone(); sfx('lose', 0.4); H.play('jump', { once: true }); go(1.0, k => { r.position.x = from.x + (p.x - from.x) * Math.min(1, k * 2); r.position.z = from.z + (p.z - from.z) * Math.min(1, k * 2); r.position.y = this.top - Math.max(0, k - 0.4) * 9; }); }
    else if (a.t === 'ouch') { H.play('hit', { once: true }); sfx('hurt', 0.7); go(0.5); }
    else if (a.t === 'say' || a.t === 'log') { if (this.bubble) this.bubble(a.text, a.t); if (a.t === 'say') { H.play('cheer', { once: true, then: 'idle' }); sfx('click', 0.4); } go(a.t === 'say' ? 0.7 : 0.25); }
    else if (a.t === 'win') { H.play('cheer'); sfx('holy', 0.7); go(0.9, k => { r.rotation.y += 0.02; }); }
    else if (a.t === 'fail') { if (a.kind !== 'fall' && a.kind !== 'tired') H.play('no', { once: true, then: 'idle' }); go(0.4); }
    else go(0.01);
  }
  dirOf() { const y = this.hero.root.rotation.y; let best = 0, bd = 9; for (let d = 0; d < 4; d++) { const dd = Math.abs(Math.atan2(Math.sin(y - YAW(d)), Math.cos(y - YAW(d)))); if (dd < bd) { bd = dd; best = d; } } return best; }
  checkPortal() { if (!this.portal) return; const open = (!this.rules.allGems || this.gemsLeft <= 0) && (!this.rules.allFoes || this.foesLeft <= 0); if (open && !this.portalOpen) sfx('bell', 0.5); this.updatePortal(open); }
}
