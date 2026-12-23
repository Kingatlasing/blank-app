// Delvewar AI keeper. Uses the same World actions a player uses.
import { TILE, DIGGABLE, CREATURES, TRAPS, ROOMS } from './data.js';
import { dist } from './sim.js';

const SHAPES = { 4: [2, 2], 6: [3, 2], 9: [3, 3], 12: [4, 3], 16: [4, 4] };
const LEVELS = {
  easy:   { raidFrac: 0.4, handCd: 9, spellCd: 8, react: 0.35, imps: 5, traps: 0.5 },
  normal: { raidFrac: 0.55, handCd: 5, spellCd: 5, react: 0.7, imps: 7, traps: 1, learn: 0.6 },
  hard:   { raidFrac: 0.65, handCd: 2.5, spellCd: 3, react: 1, imps: 9, traps: 1.4, learn: 1 },
};

export class KeeperAI {
  constructor(world, team, level = 'normal') {
    this.w = world; this.team = team; this.L = LEVELS[level] || LEVELS.normal; this.level = level;
    this.plan = []; this.reserved = new Set(); this.corridors = []; this.t = 0; this.handT = 0; this.spellT = 0; this.raidSent = false; this.lastPhase = null;
    this.trapT = 0; this.tunnelsDone = 0;
  }
  ownHalf(x) { return this.w.mode !== 'match' ? true : (this.team === 0 ? x <= 26 : x >= 29); }
  wishlist() {
    const T = this.w.teams[this.team]; const need = { treasury: 9, lair: 9, workshop: 9, hatchery: 9, library: 4 };
    for (const k of T.draft) for (const [r, n] of CREATURES[k].needs) need[r] = Math.max(need[r] || 0, n);
    const order = ['treasury', 'lair', 'workshop', 'hatchery', 'library', 'pit', 'prison'];
    const list = []; for (const r of order) if (need[r]) list.push([r, Math.min(16, need[r] <= 4 ? 4 : need[r] <= 6 ? 6 : need[r] <= 9 ? 9 : 16)]);
    if (this.level !== 'easy') list.push(['decoy', 4]);
    return list;
  }
  rectOk(x0, z0, w, h) {
    const W = this.w;
    for (let z = z0; z < z0 + h; z++) for (let x = x0; x < x0 + w; x++) {
      const t = W.tile(x, z); if (!t || !this.ownHalf(x)) return false;
      if (this.reserved.has(W.idx(x, z))) return false;
      if (!(DIGGABLE.has(t.t) && t.t !== TILE.GEM || t.t === TILE.FLOOR || (t.t === TILE.CLAIM && t.own === this.team))) return false;
      if (x <= 1 || z <= 1 || x >= W.W - 2 || z >= W.H - 2) return false;
    }
    return true;
  }
  touches(x0, z0, w, h) {
    const W = this.w;
    for (let z = z0 - 1; z <= z0 + h; z++) for (let x = x0 - 1; x <= x0 + w; x++) {
      const inside = x >= x0 && x < x0 + w && z >= z0 && z < z0 + h; if (inside) continue;
      if ((x < x0 || x >= x0 + w) && (z < z0 || z >= z0 + h)) continue; // no corners
      const t = W.tile(x, z); if (!t) continue;
      if (W.ownTerritory(t, this.team) || this.reserved.has(W.idx(x, z))) return true;
    }
    return false;
  }
  placeRect(room, size) {
    const W = this.w; const [a, b] = SHAPES[size]; const H = W.teams[this.team].heart;
    let best = null, bs = 1e9;
    for (const [w, h] of [[a, b], [b, a]]) for (let z0 = 2; z0 < W.H - 2 - h; z0++) for (let x0 = 2; x0 < W.W - 2 - w; x0++) {
      if (!this.rectOk(x0, z0, w, h) || !this.touches(x0, z0, w, h)) continue;
      let rock = 0; for (let z = z0; z < z0 + h; z++) for (let x = x0; x < x0 + w; x++) if (DIGGABLE.has(W.tile(x, z).t)) rock++;
      const cx = x0 + w / 2, cz = z0 + h / 2; let s = Math.hypot(cx - H.x, cz - H.z) + rock * 0.15 + W.rand() * 1.5;
      if (room === 'decoy') s = -Math.hypot(cx - H.x, cz - H.z) * 0.5 + W.rand();
      if (s < bs) { bs = s; best = { room, x0, z0, w, h }; }
    }
    if (!best) return null;
    for (let z = best.z0; z < best.z0 + best.h; z++) for (let x = best.x0; x < best.x0 + best.w; x++) this.reserved.add(W.idx(x, z));
    this.plan.push(best); return best;
  }
  planTunnel(row) {
    // dig from territory to the natural tunnel on the given row (match map)
    const W = this.w; const targets = [];
    for (let x = 0; x < W.W; x++) { const t = W.tile(x, row); if (t && t.t === TILE.FLOOR && this.ownHalf(x)) targets.push(W.idx(x, row)); }
    if (!targets.length) return;
    const f = W.dijkstra(targets, (t, x) => { if (!this.ownHalf(x) || t.t === TILE.HARD || t.t === TILE.SEAL || t.t === TILE.GEM) return -1; return t.t === TILE.GOLD ? 2 : DIGGABLE.has(t.t) ? 1 : 0.2; });
    // walk from nearest own tile down the field
    let start = -1, bv = 1e9; W.tiles.forEach((t, i) => { if (W.ownTerritory(t, this.team) && f[i] < bv) { bv = f[i]; start = i; } });
    if (start < 0) return; const path = []; let cur = start;
    for (let k = 0; k < 80 && f[cur] > 0; k++) { const x = cur % W.W, z = (cur / W.W) | 0; let nb = -1, nv = f[cur]; for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { if (!W.in(x + dx, z + dz)) continue; const j = W.idx(x + dx, z + dz); if (f[j] < nv) { nv = f[j]; nb = j; } } if (nb < 0) break; cur = nb; path.push(cur); }
    for (const i of path) { const x = i % W.W, z = (i / W.W) | 0; W.markDig(this.team, x, z); this.reserved.add(i); }
    this.corridors.push(path);
  }
  update(dt) {
    const W = this.w; if (W.phase === 'over') return;
    this.t -= dt; this.handT -= dt; this.spellT -= dt; this.trapT -= dt;
    if (W.phase !== this.lastPhase) { this.onPhase(W.phase); this.lastPhase = W.phase; }
    if (this.t > 0) return; this.t = 0.5;
    const T = W.teams[this.team]; const gold = W.goldOf(this.team);
    // first: plan everything
    if (!this.plan.length) { for (const [r, n] of this.wishlist()) this.placeRect(r, n); const Hh = W.teams[this.team].heart; W.tiles.forEach((t, i) => { const x = i % W.W, z = (i / W.W) | 0; if (t.t === TILE.GOLD && this.ownHalf(x) && Math.hypot(x - Hh.x, z - Hh.z) < 13) W.markDig(this.team, x, z); }); if (W.mode === 'match') { const rows = [7, 28]; this.planTunnel(rows[this.team === 0 ? 0 : 1]); this.planTunnel(rows[this.team === 0 ? 1 : 0]); } }
    // dig marks
    for (const p of this.plan) for (let z = p.z0; z < p.z0 + p.h; z++) for (let x = p.x0; x < p.x0 + p.w; x++) { const t = W.tile(x, z); if (DIGGABLE.has(t.t) && !t.mark[this.team]) W.markDig(this.team, x, z); }
    // rooms
    let reserve = this.building() ? 150 : 400;
    for (const p of this.plan) {
      for (let z = p.z0; z < p.z0 + p.h; z++) for (let x = p.x0; x < p.x0 + p.w; x++) {
        const t = W.tile(x, z); if (t.t === TILE.CLAIM && t.own === this.team && !t.trap && W.goldOf(this.team) > ROOMS[p.room].cost + reserve) W.placeRoom(this.team, x, z, p.room);
      }
    }
    // imps
    const imps = W.units.filter(u => u.team === this.team && u.kind === 'imp' && !u.dead).length;
    if (imps < this.L.imps && gold > W.impPrice(this.team) + (this.building() ? 150 : 400)) W.buyImp(this.team);
    // traps on corridors and in the decoy
    if (this.trapT <= 0 && gold > 450) { this.trapT = 3 / this.L.traps; this.placeTraps(); }
    if (W.phase === 'clash' || W.phase === 'final' || W.mode !== 'match') this.fight();
  }
  building() { return this.w.phase === 'build' || this.w.phase === 'rebuild'; }
  placeTraps() {
    const W = this.w; const cands = [];
    for (const path of this.corridors) path.forEach((i, k) => { const t = W.tiles[i]; if (t.t === TILE.CLAIM && t.own === this.team && !t.trap) cands.push({ i, k, door: k === path.length - 3 || k === path.length - 2 }); });
    const decoy = this.plan.find(p => p.room === 'decoy');
    if (decoy) for (let z = decoy.z0; z < decoy.z0 + decoy.h; z++) for (let x = decoy.x0; x < decoy.x0 + decoy.w; x++) { const t = W.tile(x, z); if (t.t === TILE.ROOM && !t.trap) cands.push({ i: W.idx(x, z), k: 0, door: false, decoy: true }); }
    if (!cands.length) return;
    let c = cands[Math.floor(W.rand() * cands.length)];
    if (this.walked && this.L.learn && W.rand() < this.L.learn) { const hot = cands.filter(q => (this.walked.get(q.i) || 0) > 2).sort((a, b) => this.walked.get(b.i) - this.walked.get(a.i)); if (hot.length) c = hot[0]; } const x = c.i % W.W, z = (c.i / W.W) | 0;
    const types = c.door ? ['steeldoor', 'wooddoor'] : c.decoy ? ['gas', 'spike', 'freeze', 'blades', 'lightning'] : ['spike', 'flame', 'boulder', 'gas', 'freeze', 'lightning', 'pit', 'tar', 'alarm', 'blades', 'lava', 'water', 'collapse'];
    const ok = types.filter(t => W.canTrap(this.team, t) && W.goldOf(this.team) > TRAPS[t].cost + 200);
    if (!ok.length) return; W.placeTrap(this.team, x, z, ok[Math.floor(W.rand() * ok.length)]);
  }
  onPhase(p) {
    const W = this.w;
    if (p === 'clash' || p === 'final') { this.raidSent = false; this.raidAt = W.time + (p === 'final' ? 6 : 14) + W.rand() * 6; }
  }
  fight() {
    const W = this.w, T = W.teams[this.team];
    const mine = W.creatures(this.team).filter(u => !u.held);
    // send a raid
    if (!this.raidSent && W.time >= (this.raidAt || 0) && W.mode === 'match') {
      this.raidSent = true;
      const sorted = mine.slice().sort((a, b) => (b.maxhp * CREATURES[b.kind].atk) - (a.maxhp * CREATURES[a.kind].atk));
      const n = Math.max(1, Math.round(sorted.length * this.L.raidFrac));
      // keep the best defender home, send a mix
      sorted.forEach((u, i) => { if (i === 0 && sorted.length > 2) return; if (i <= n) W.setMode(this.team, u.id, 'raid'); });
      if (T.hand.length) { /* drop anything held */ }
    }
    // pull back badly hurt raiders isn't possible by hand (enemy land); recall them with the field by switching to guard
    for (const u of mine) if (u.mode === 'raid' && u.hp < u.maxhp * 0.22 && W.rand() < this.L.react * 0.5) W.setMode(this.team, u.id, 'guard');
    if (W.mode === 'match' && W.time > (this.raidAt || 0) + 50 && mine.filter(u => u.mode === 'raid').length < 2 && mine.length > 3 && W.rand() < 0.05) { this.raidSent = false; this.raidAt = W.time + 5; }
    // intruders in my land
    const intruders = W.units.filter(u => !u.dead && !u.held && u.team !== this.team && u.kind !== 'imp' && !u.prisoner && W.canSee(this.team, u) && W.nearOwn(this.team, Math.floor(u.x), Math.floor(u.z), 1));
    if (intruders.length && this.handT <= 0) {
      this.handT = this.L.handCd;
      const tgt = intruders[Math.floor(W.rand() * intruders.length)];
      const free = mine.filter(u => u.mode === 'guard' && !W.enemyInRange(u, 3) && W.ownTerritory(W.tile(Math.floor(u.x), Math.floor(u.z)), this.team)).sort((a, b) => dist(b, tgt) - dist(a, tgt));
      if (free.length && dist(free[0], tgt) > 4) {
        if (W.grab(this.team, free[0].id)) { const s = this.dropSpot(tgt); if (s) W.drop(this.team, s.x, s.z); else W.drop(this.team, Math.floor(free[0].x), Math.floor(free[0].z)); }
      }
    }
    this.walked ||= new Map(); for (const u of intruders) { const i = W.idx(Math.floor(u.x), Math.floor(u.z)); this.walked.set(i, (this.walked.get(i) || 0) + 1); }
    if (intruders.length >= 2) this.pressure = W.time;
    if (W.mode === 'match' && this.pressure && !intruders.length && W.time - this.pressure > 3 && W.time - this.pressure < 8 && W.time - (this.lastCounter || -99) > 40 && mine.filter(u => u.mode !== 'raid').length >= 3 && (W.phase === 'clash' || W.phase === 'final')) { this.lastCounter = W.time; this.pressure = 0; this.raidSent = false; this.raidAt = W.time + 1; W.emit?.({ type: 'counter', team: this.team }); }
    if (this.L.learn && W.setMode) { const T2 = W.teams[this.team]; const hurt = T2.heart && T2.heartHp < T2.heartMax * 0.7; const guards = mine.filter(u => u.mode === 'heart'); if (hurt && !guards.length) { const g = mine.filter(u => u.mode === 'guard').sort((a, b) => b.maxhp - a.maxhp)[0]; if (g) W.setMode(this.team, g.id, 'heart'); } }
    // spells
    if (this.spellT <= 0 && intruders.length) {
      this.spellT = this.L.spellCd;
      let best = null, bn = 0; for (const a of intruders) { const n = intruders.filter(b => dist(a, b) < 1.6).length; if (n > bn) { bn = n; best = a; } }
      if (best && (bn >= 2 || best.hp < 120) && T.mana >= 80) W.castSpell(this.team, 'lightning', best.x, best.z);
      else { const hurt = mine.filter(u => u.hp < u.maxhp * 0.5 && W.ownTerritory(W.tile(Math.floor(u.x), Math.floor(u.z)), this.team)); if (hurt.length && T.mana >= 60) W.castSpell(this.team, 'heal', hurt[0].x, hurt[0].z); }
    }
    // manual traps: fire when an intruder is lined up
    if (W.rand() < this.L.react) for (let i = 0; i < W.tiles.length; i++) {
      const t = W.tiles[i]; if (!t.trap || t.trap.team !== this.team || !t.trap.built || !t.trap.armed || !TRAPS[t.trap.type].manual) continue;
      const x = i % W.W, z = (i / W.W) | 0;
      if (t.trap.type === 'lightning') { if (intruders.some(u => Math.hypot(u.x - x - 0.5, u.z - z - 0.5) < 3)) W.triggerTrap(this.team, x, z); continue; }
      if (t.trap.type === 'collapse') { if (intruders.filter(u => Math.abs(Math.floor(u.x) - x) + Math.abs(Math.floor(u.z) - z) <= 1).length >= 1) W.triggerTrap(this.team, x, z); continue; }
      const [dx, dz] = t.trap.dir; let n = 0; for (let k = 1; k <= 4; k++) n += W.unitsOnTile(x + dx * k, z + dz * k).filter(u => u.team !== this.team).length;
      if (n >= 1) W.triggerTrap(this.team, x, z);
    }
  }
  dropSpot(tgt) { const W = this.w; for (let r = 0; r < 3; r++) for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { const x = Math.floor(tgt.x) + dx, z = Math.floor(tgt.z) + dz; const t = W.tile(x, z); if (t && W.ownTerritory(t, this.team)) return { x, z }; } return null; }
}

// Build a finished dungeon instantly (used for raid targets and testing).
export function instantBuild(W, team, budget, opts = {}) {
  const ai = new KeeperAI(W, team, opts.level || 'normal');
  const T = W.teams[team];
  for (const [r, n] of ai.wishlist()) ai.placeRect(r, n);
  for (const p of ai.plan) for (let z = p.z0; z < p.z0 + p.h; z++) for (let x = p.x0; x < p.x0 + p.w; x++) { const t = W.tile(x, z); t.t = TILE.CLAIM; t.own = team; t.mark = [0, 0]; t.gold = 0; }
  // connect rooms with claimed corridors to the heart
  const H = T.heart;
  for (const p of ai.plan) { let x = p.x0, z = p.z0; while (x !== H.x || z !== H.z) { const t = W.tile(x, z); if (t.t !== TILE.HEART && t.t !== TILE.PORTAL && t.t !== TILE.ROOM) { if (!(t.t === TILE.CLAIM && t.own === team)) { t.t = TILE.CLAIM; t.own = team; } } if (x !== H.x && (W.rand() < 0.5 || z === H.z)) x += Math.sign(H.x - x); else z += Math.sign(H.z - z); } }
  W.teams[team].heartGold = Math.max(W.teams[team].heartGold, budget + 4000);
  for (const p of ai.plan) for (let z = p.z0; z < p.z0 + p.h; z++) for (let x = p.x0; x < p.x0 + p.w; x++) W.placeRoom(team, x, z, p.room);
  W.recount();
  // corridor list for traps: claimed tiles that are not rooms
  const corridor = []; W.tiles.forEach((t, i) => { if (t.t === TILE.CLAIM && t.own === team) corridor.push(i); });
  ai.corridors = [corridor];
  W.teams[team].heartGold = 99999; let traps = opts.traps ?? 8;
  for (let k = 0; k < traps * 3 && traps > 0; k++) { const before = W.tiles.filter(t => t.trap).length; ai.placeTraps(); if (W.tiles.filter(t => t.trap).length > before) traps--; }
  for (const t of W.tiles) if (t.trap && t.trap.team === team) { t.trap.built = 1; t.trap.armed = true; }
  // fill treasuries
  W.teams[team].heartGold = 0;
  const loot = opts.loot ?? budget; W.addGold(team, loot);
  W.mapDirty = true; W.fieldDirty = true;
  return ai;
}
