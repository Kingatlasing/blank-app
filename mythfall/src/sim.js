// Mythfall simulation: plain data, no graphics, fixed 30 Hz steps. Can be ported to Unity as-is.
import { MAP, UNITS, BEASTS, CHAMPS, GODS, POWERS, AGES, MATCH_TIME, BUILDS, JOBS, COUNTER } from './data.js';

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export class World {
  constructor({ seed = 1, champs = ['aric', 'brenna'], gods = ['storm', 'storm'], mission = null } = {}) {
    this.mission = mission;
    this.seed = seed; this.time = 0; this.events = []; this.units = []; this.builds = []; this.nextId = 1; this.over = null; this.fx = [];
    this.W = MAP.W; this.H = MAP.H;
    this.teams = [0, 1].map(i => ({ id: i, gold: 200, wood: 250, food: 300, favor: 20, split: { food: 4, hunt: 1, wood: 3, gold: 2, favor: 1 }, auto: true, rally: 'food', bell: false, age: 1, ageT: 0, god: gods[i], champKind: champs[i], champ: null, order: 'follow', cds: {}, kills: 0, lost: 0, tamed: 0, powersCast: 0, champRespawn: 0, warcry: 0 }));
    this.build();
  }
  rand() { this.seed = (this.seed * 16807) % 2147483647; return (this.seed - 1) / 2147483646; }
  emit(e) { this.events.push(e); }
  build() {
    const H = this.H, W = this.W;
    // bases at both ends, mirrored
    for (const t of [0, 1]) {
      const x = t === 0 ? 12 : W - 12, z = H / 2, s = t === 0 ? 1 : -1;
      this.teams[t].home = { x, z };
      this.addBuild(t, 'temple', x, z); this.addBuild(t, 'tower', x + 9 * s, z - 9); this.addBuild(t, 'tower', x + 9 * s, z + 9);
      for (const [dx, dz] of [[5, -10], [5, 10]]) this.mines.push({ x: x + dx * s, z: z + dz, gold: 3000, base: t });
      // trees to chop and berry bushes to pick, close to home
      for (const [dx, dz] of [[-7, -17], [-7, 17], [5, -25], [5, 25]]) this.groves.push({ x: x + dx * s, z: z + dz, wood: 1600, max: 1600 });
      for (const [dx, dz] of [[-4, -7], [-4, 7]]) this.berries.push({ x: x + dx * s, z: z + dz, food: 700, max: 700 });
      this.spawnChamp(t);
      for (let k = 0; k < 5; k++) this.spawn(t, 'gatherer', x + 3 * s, z - 2 + k);
      for (let k = 0; k < 2; k++) this.spawn(t, 'hoplite', x + 5 * s, z - 1 + k * 2);
      // a herd of deer to hunt near each town
      for (let k = 0; k < 4; k++) { const u = this.spawn(2, k === 0 ? 'stag' : 'deer', x + 10 * s + (k % 2) * 1.5, z + (t ? 13 : -13) + Math.floor(k / 2) * 1.5); u.home = { x: u.x, z: u.z }; }
    }
    // contested middle: rich mines, shrines and wild beast camps
    this.mines.push({ x: W / 2, z: 10, gold: 6000 }, { x: W / 2, z: H - 10, gold: 6000 });
    this.groves.push({ x: W / 2 - 14, z: 4, wood: 2500, max: 2500 }, { x: W / 2 + 14, z: H - 4, wood: 2500, max: 2500 }, { x: W / 2 + 14, z: 4, wood: 2500, max: 2500 }, { x: W / 2 - 14, z: H - 4, wood: 2500, max: 2500 });
    for (const m of this.mines) m.max = m.gold;
    this.shrines = [{ x: W / 2, z: H / 2, own: -1, cap: 0 }, { x: W / 2 - 22, z: 12, own: -1, cap: 0 }, { x: W / 2 + 22, z: H - 12, own: -1, cap: 0 }, { x: W / 2 - 22, z: H - 12, own: -1, cap: 0 }, { x: W / 2 + 22, z: 12, own: -1, cap: 0 }];
    const camps = [['dino', W / 2 - 12, H / 2 - 14], ['dino', W / 2 + 12, H / 2 + 14], ['crab', W / 2 - 12, H / 2 + 14], ['crab', W / 2 + 12, H / 2 - 14], ['spiky', W / 2 - 34, H / 2], ['spiky', W / 2 + 34, H / 2], ['bee', W / 2, 22], ['bee', W / 2, H - 22]];
    for (const [k, x, z] of camps) for (let i = 0; i < 2; i++) { const u = this.spawn(2, k, x + i * 1.5, z + i); u.camp = { x, z }; }
    for (const [x, z] of [[W / 2 - 26, H / 2 - 4], [W / 2 + 26, H / 2 + 4], [W / 2, 30], [W / 2, H - 30]]) for (let k = 0; k < 4; k++) { const u = this.spawn(2, k === 0 ? 'stag' : 'deer', x + (k % 2) * 1.5, z + Math.floor(k / 2) * 1.5); u.home = { x: u.x, z: u.z }; }
    // decoration spots (trees, bushes, statues) kept away from lanes
    this.deco = [];
    for (let i = 0; i < 140; i++) { const x = this.rand() * W, z = this.rand() * H; if (Math.abs(z - H / 2) < 8 && x > 20 && x < W - 20) continue; if (this.teams.some(t => Math.hypot(t.home.x - x, t.home.z - z) < 16)) continue; if ([...this.mines, ...this.groves, ...this.berries].some(m => Math.hypot(m.x - x, m.z - z) < 5) || this.shrines.some(m => Math.hypot(m.x - x, m.z - z) < 5)) continue; this.deco.push({ x, z, k: this.rand(), r: this.rand() * 6.28 }); }
  }
  get mines() { return this._mines ||= []; }
  get groves() { return this._groves ||= []; }
  get berries() { return this._berries ||= []; }
  addBuild(team, kind, x, z, done = true) { const d = BUILDS[kind]; const hp = d.hp; const b = { id: this.nextId++, team, kind, x, z, r: d.r, hp: done ? hp : Math.ceil(hp * 0.1), maxhp: hp, queue: [], trainT: 0, cd: 0, isBuild: true, prog: done ? 1 : 0, done }; this.builds.push(b); if (kind === 'temple') this.teams[team].temple = b; this.emit({ type: 'build', id: b.id }); return b; }
  // can a building of this size go here? Inside your land, clear of other buildings, mines, trees and shrines.
  spotOk(t, kind, x, z) {
    const r = BUILDS[kind].r; if (x < r + 1 || z < r + 1 || x > this.W - r - 1 || z > this.H - r - 1) return 'Too close to the edge';
    for (const b of this.builds) if (!b.dead && Math.hypot(b.x - x, b.z - z) < b.r + r + 0.6) return 'Too close to another building';
    for (const m of [...this.mines, ...this.groves, ...this.berries]) if (Math.hypot(m.x - x, m.z - z) < r + 2.6) return 'Too close to a mine or trees';
    for (const s of this.shrines) if (Math.hypot(s.x - x, s.z - z) < r + 4) return 'Too close to a shrine';
    const home = this.teams[t].temple; const near = Math.hypot(home.x - x, home.z - z) < 30 || this.builds.some(b => b.team === t && !b.dead && b.done && Math.hypot(b.x - x, b.z - z) < 13);
    return near ? null : 'Build near your temple or your other buildings';
  }
  placeBuild(t, kind, x, z) {
    const d = BUILDS[kind], T = this.teams[t]; if (!d || !d.cost) return 'Cannot build that'; x = +x; z = +z; if (!isFinite(x) || !isFinite(z)) return 'Pick a spot';
    if (d.age > T.age) return 'Needs ' + AGES[d.age - 1].name; if (d.max && this.builds.filter(b => b.team === t && !b.dead && b.kind === kind).length >= d.max) return 'You have the most ' + d.name + 's you can build';
    const bad = this.spotOk(t, kind, x, z); if (bad) return bad; if (!this.canAfford(t, d.cost)) return this.short(t, d.cost);
    this.pay(t, d.cost); const b = this.addBuild(t, kind, x, z, false);
    // the two nearest villagers go and build it
    const vs = this.units.filter(u => u.team === t && !u.dead && u.kind === 'gatherer' && !u.buildId).sort((a, c) => Math.hypot(a.x - x, a.z - z) - Math.hypot(c.x - x, c.z - z)).slice(0, 2);
    for (const u of vs) { u.buildId = b.id; u.mine = null; }
    return null;
  }
  // move one villager's worth of attention toward a job: food, wood or gold
  // players: send one more villager to a job (an idle one first, else one from the busiest other job)
  shiftWorker(t, job) {
    const T = this.teams[t]; if (!JOBS.includes(job)) return 'no such job';
    if (!T.auto) { T.rally = job; const vs = this.units.filter(u => u.team === t && !u.dead && u.kind === 'gatherer' && !u.inside && u.job !== job && !u.buildId); if (!vs.length) return 'No villagers to move'; const cnt = {}; for (const u of vs) cnt[u.job] = (cnt[u.job] || 0) + 1; const idle = vs.find(u => !u.node && !u.carry); const from = idle || vs.filter(u => u.job === Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a])[0]).sort((a, b) => a.carry - b.carry)[0]; from.job = job; from.node = null; return null; }
    return this.shiftSplit(t, job);
  }
  // players: give chosen villagers a job (or send them to build)
  assign(t, ids, job) {
    if (!Array.isArray(ids)) return 'no villagers'; let n = 0;
    const open = this.builds.filter(b => b.team === t && !b.dead && !b.done);
    for (const id of ids.slice(0, 60)) { const u = this.units.find(v => v.id === id && v.team === t && !v.dead && v.kind === 'gatherer'); if (!u) continue; n++; u.inside = null;
      if (job === 'build') { const b = open.sort((a, c) => dist(u, a) - dist(u, c))[0]; if (b) u.buildId = b.id; continue; }
      if (!JOBS.includes(job)) return 'no such job'; u.job = job; u.node = null; u.buildId = null; }
    return n ? null : 'No villagers picked';
  }
  // the town bell: villagers run inside the temple, towers and storehouses, which then shoot harder. Ring again to send them back.
  ringBell(t) { const T = this.teams[t]; T.bell = !T.bell; this.emit({ type: 'bell', team: t, on: T.bell }); if (!T.bell) for (const u of this.units) if (u.team === t && u.inside) this.leave(u); return null; }
  leave(u) { const b = this.builds.find(x => x.id === u.inside); u.inside = null; if (b) { const a = this.rand() * 6.28; u.x = b.x + Math.cos(a) * (b.r + 0.8); u.z = b.z + Math.sin(a) * (b.r + 0.8); } }
  garrisoned(b) { let n = 0; for (const u of this.units) if (u.inside === b.id) n++; return n; }
  shiftSplit(t, job) { const S = this.teams[t].split; const other = JOBS.filter(j => j !== job && S[j] > 0).sort((a, b) => S[b] - S[a])[0]; if (!other) return null; S[other]--; S[job]++; return null; }
  short(t, c) { const T = this.teams[t]; for (const k of ['food', 'wood', 'gold', 'favor']) if ((c[k] || 0) > (T[k] || 0)) return 'Not enough ' + k; return 'Not enough'; }
  statsOf(kind) { return UNITS[kind] || BEASTS[kind] || CHAMPS[kind]; }
  spawn(team, kind, x, z, extra = {}) {
    const d = this.statsOf(kind); const u = { id: this.nextId++, team, kind, x, z, meat: d.meat || 0, prey: !!d.prey, fx: team === 1 ? -1 : 1, fz: 0, hp: d.hp, maxhp: d.hp, cd: 0, atkAnim: 0, hitT: 0, dead: false, deadT: 0, carry: 0, flying: !!d.flying, slow: 0, root: 0, stun: 0, lvl: 1, xp: 0, ...extra };
    this.units.push(u); this.emit({ type: 'spawn', id: u.id }); return u;
  }
  spawnChamp(t) { const T = this.teams[t]; const h = T.home; const u = this.spawn(t, T.champKind, h.x + (t ? -4 : 4), h.z, { champ: true, lvl: T.champLvl || 1, xp: T.champXp || 0 }); T.champ = u; this.levelStats(u); return u; }
  levelStats(u) { const d = CHAMPS[u.kind]; const m = 1 + (u.lvl - 1) * 0.12; const f = u.hp / u.maxhp || 1; u.maxhp = Math.round(d.hp * m); u.hp = Math.round(u.maxhp * f); u.atkMul = m; }
  stat(u, k) { const d = this.statsOf(u.kind); let v = d[k]; if (k === 'atk') v *= (u.atkMul || 1) * (this.teams[u.team]?.warcry > 0 ? 1.3 : 1) * (u.vet || 1); if (k === 'speed') { v *= u.slow > 0 ? 0.5 : 1; if (this.teams[u.team]?.warcry > 0) v *= 1.25; } return v; }
  pop(t) { let n = 0; for (const u of this.units) if (u.team === t && !u.dead && !u.champ && u.summon == null && !u.tamed) n += UNITS[u.kind]?.pop || 1; for (const b of this.builds) if (b.team === t && !b.dead) for (const k of b.queue) n += UNITS[k].pop; return n; }
  popCap(t) { let houses = 0; for (const b of this.builds) if (b.team === t && !b.dead && b.done && b.kind === 'house') houses++; return Math.min(AGES[this.teams[t].age - 1].pop, 10 + houses * BUILDS.house.pop); }
  canAfford(t, c) { const T = this.teams[t]; return (c.gold || 0) <= T.gold && (c.favor || 0) <= T.favor && (c.wood || 0) <= T.wood && (c.food || 0) <= T.food; }
  pay(t, c) { const T = this.teams[t]; for (const k of ['gold', 'wood', 'food', 'favor']) T[k] -= c[k] || 0; }
  // ---------- player actions ----------
  trainerFor(t, kind) { const list = this.builds.filter(b => b.team === t && !b.dead && b.done && BUILDS[b.kind].trains?.includes(kind)); return list.sort((a, b) => a.queue.length - b.queue.length)[0] || null; }
  train(t, kind) {
    const T = this.teams[t], d = UNITS[kind]; if (!d) return 'no such unit';
    const tm = this.trainerFor(t, kind); if (!tm) { const need = Object.entries(BUILDS).find(([, b]) => b.trains?.includes(kind)); return 'Build a ' + (need ? need[1].name : 'building') + ' first'; }
    if (d.age > T.age) return 'Needs ' + AGES[d.age - 1].name; if (!this.canAfford(t, d.cost)) return this.short(t, d.cost);
    if (this.pop(t) + d.pop > this.popCap(t)) return this.popCap(t) < AGES[T.age - 1].pop ? 'No room. Build a House.' : 'No room. Reach the next age for more.';
    if (d.max && this.units.filter(u => u.team === t && u.kind === kind && !u.dead).length + this.builds.reduce((n, b) => n + (b.team === t ? b.queue.filter(k => k === kind).length : 0), 0) >= d.max) return 'Only one at a time';
    if (tm.queue.length >= 6) return 'Queue full';
    this.pay(t, d.cost); tm.queue.push(kind); return null;
  }
  ageUp(t) { const T = this.teams[t]; const A = AGES[T.age]; if (!A || T.ageT > 0) return 'Already at the top age'; if (!this.canAfford(t, A.cost)) return this.short(t, A.cost); this.pay(t, A.cost); T.ageT = A.time; return null; }
  setOrder(t, o) { if (this.teams[t].order === o) return; this.teams[t].order = o; this.emit({ type: 'order', team: t, o }); }
  cast(t, key, x, z) {
    const T = this.teams[t], P = POWERS[key]; if (!P || !GODS[T.god].powers.includes(key)) return 'not your god'; if (P.age > T.age) return 'Needs ' + AGES[P.age - 1].name;
    if ((T.cds[key] || 0) > 0) return 'Recharging'; if (T.favor < P.favor) return 'Not enough favor';
    T.favor -= P.favor; T.cds[key] = P.cd; T.powersCast++; this.emit({ type: 'power', team: t, key, x, z });
    const foes = (r) => this.units.filter(u => !u.dead && u.team !== t && Math.hypot(u.x - x, u.z - z) < r);
    const friends = (r) => this.units.filter(u => !u.dead && u.team === t && Math.hypot(u.x - x, u.z - z) < r);
    switch (key) {
      case 'bolt': for (const u of foes(P.r)) this.damage(u, 140, null, t); for (const b of this.builds) if (b.team !== t && Math.hypot(b.x - x, b.z - z) < P.r + b.r) this.damage(b, 120, null, t); break;
      case 'gale': for (const u of foes(P.r)) { const dx = u.x - x, dz = u.z - z, l = Math.hypot(dx, dz) || 1; u.x += dx / l * 4; u.z += dz / l * 4; u.slow = 6; u.stun = 0.8; this.clamp(u); this.damage(u, 30, null, t); } break;
      case 'tempest': this.fx.push({ kind: 'tempest', team: t, x, z, r: P.r, t: 7, tick: 0 }); break;
      case 'pack': for (let i = 0; i < 2; i++) this.spawn(t, 'dino', x + i, z, { summon: 40 }); break;
      case 'vines': for (const u of foes(P.r)) { u.root = 4; this.damage(u, 20, null, t); } this.fx.push({ kind: 'vines', x, z, r: P.r, t: 4 }); break;
      case 'stampede': { const tgt = this.teams[1 - t].temple; for (let i = 0; i < 6; i++) { const u = this.spawn(t, 'crab', x + (this.rand() - 0.5) * 3, z + (this.rand() - 0.5) * 3, { summon: 30, charge: { x: tgt.x, z: tgt.z } }); } break; }
      case 'mend': for (const u of friends(P.r)) u.hp = Math.min(u.maxhp, u.hp + 260); break;
      case 'flare': for (const u of foes(P.r)) this.damage(u, 110, null, t); for (const b of this.builds) if (b.team !== t && Math.hypot(b.x - x, b.z - z) < P.r + b.r) this.damage(b, 260, null, t); break;
      case 'rebirth': { if (T.champ.dead) { T.champRespawn = 0; this.reviveChamp(t, x, z); } for (const u of friends(P.r)) u.hp = u.maxhp; break; }
    }
    return null;
  }
  // champion control: vector from the player's stick, buttons as flags
  controlChamp(t, mx, mz, act) { const c = this.teams[t].champ; if (!c || c.dead) return; c.input = { mx, mz, ...act }; }
  tryTame(t) { // tame the nearest wild beast: works best when it is hurt
    const c = this.teams[t].champ; if (!c || c.dead) return null; const b = this.units.filter(u => u.team === 2 && !u.dead && dist(u, c) < 3.2).sort((a, b) => dist(a, c) - dist(b, c))[0]; return b || null;
  }
  tameResult(t, beast, quality) { // quality 0..1 from the timing bar
    if (typeof beast === 'number') beast = this.units.find(u => u.id === beast);
    if (!beast || beast.dead || beast.team !== 2) return false; const chance = quality * 0.7 + (1 - beast.hp / beast.maxhp) * 0.6;
    if (chance >= 0.75) { beast.team = t; beast.camp = null; beast.hp = beast.maxhp; beast.tamed = true; this.teams[t].tamed++; this.teams[t].favor += 10; this.emit({ type: 'tamed', team: t, id: beast.id }); return true; }
    beast.enraged = 6; beast.target = this.teams[t].champ; this.emit({ type: 'tameFail', team: t, id: beast.id }); return false;
  }
  // ---------- combat ----------
  damage(v, amt, src, team) {
    if (v.dead || v.hp <= 0) return; let a = amt; if (!v.isBuild) { const arm = this.statsOf(v.kind).armor || 0; a = Math.max(amt * 0.25, amt - arm * 2); } else if (src && UNITS[src.kind]?.siege) a *= UNITS[src.kind].siege;
    if (src && !v.isBuild) { const m = COUNTER[this.statsOf(src.kind).cls]?.[this.statsOf(v.kind).cls]; if (m) a *= m; if (v.prey && src.kind === 'gatherer') a *= 3; }
    v.hp -= a; v.hitT = 0.25; if (src && !v.isBuild && v.team === 2) { v.target = src; v.enraged = 5; }
    this.emit({ type: 'hit', x: v.x, z: v.z, b: !!v.isBuild });
    if (v.hp <= 0) {
      v.hp = 0; const kt = src ? src.team : team;
      if (v.isBuild) { v.dead = true; for (const g of this.units) if (g.inside === v.id) this.leave(g); this.emit({ type: 'wreck', id: v.id, x: v.x, z: v.z, kind: v.kind }); if (v.kind === 'temple') this.finish(1 - v.team, 'temple'); if (kt === 0 || kt === 1) this.teams[kt].favor += v.kind === 'temple' ? 0 : 25; return; }
      v.dead = true; v.deadT = 0; this.emit({ type: 'death', id: v.id, x: v.x, z: v.z, champ: !!v.champ });
      if ((kt === 0 || kt === 1) && !v.prey) { if (v.team !== 2) { this.teams[kt].kills++; this.teams[kt].favor += v.champ ? 20 : (UNITS[v.kind]?.myth ? 8 : 2); } else this.teams[kt].gold += 60; if (src && src.champ) this.gainXp(src, v.champ ? 120 : v.team === 2 ? 50 : 25); }
      if (v.team === 0 || v.team === 1) this.teams[v.team].lost++;
      if (v.champ) { const T = this.teams[v.team]; T.champRespawn = 10 + v.lvl * 2; T.champLvl = v.lvl; T.champXp = v.xp; }
    }
  }
  gainXp(c, n) { c.xp += n; const need = 100 + c.lvl * 60; if (c.xp >= need && c.lvl < 10) { c.xp -= need; c.lvl++; this.levelStats(c); c.hp = Math.min(c.maxhp, c.hp + c.maxhp * 0.3); this.emit({ type: 'level', id: c.id, lvl: c.lvl, team: c.team }); } }
  reviveChamp(t, x, z) { const T = this.teams[t]; const old = T.champ; if (old) this.units = this.units.filter(u => u !== old); const c = this.spawnChamp(t); if (x != null) { c.x = x; c.z = z; } this.emit({ type: 'revive', team: t, id: c.id }); }
  finish(winner, why) { if (this.over) return; this.over = { winner, why }; this.emit({ type: 'over', winner, why }); }
  // a coarse grid of units so nearby lookups don't scan the whole map (big armies stay smooth on phones)
  buildGrid() { const C = 4, cols = Math.ceil(this.W / C) + 1; this.gC = C; this.gCols = cols; const g = this.grid = new Map(); for (const u of this.units) { if (u.dead || u.inside) continue; const k = Math.floor(u.z / C) * cols + Math.floor(u.x / C); let a = g.get(k); if (!a) g.set(k, a = []); a.push(u); } }
  near(x, z, r) { const C = this.gC, cols = this.gCols, out = []; if (!this.grid) return this.units; const x0 = Math.floor((x - r) / C), x1 = Math.floor((x + r) / C), z0 = Math.floor((z - r) / C), z1 = Math.floor((z + r) / C); for (let gz = z0; gz <= z1; gz++) for (let gx = x0; gx <= x1; gx++) { const a = this.grid.get(gz * cols + gx); if (a) for (const u of a) out.push(u); } return out; }
  clamp(u) { u.x = Math.max(1, Math.min(this.W - 1, u.x)); u.z = Math.max(1, Math.min(this.H - 1, u.z)); }
  enemiesNear(u, r, withBuild = true) { let best = null, bd = r; for (const v of this.near(u.x, u.z, r)) { if (v.dead || v.prey || v.team === u.team || (u.team !== 2 && v.team === 2 && !(v.enraged > 0 && v.target === u)) || (u.team === 2 && v.team === 2)) continue; if (v.flying && !this.statsOf(u.kind).ranged && !u.flying && !u.champ) continue; const d = dist(u, v); if (d < bd) { bd = d; best = v; } } if (!best && withBuild && u.team !== 2) for (const b of this.builds) { if (b.dead || b.team === u.team) continue; const d = dist(u, b) - b.r; if (d < bd) { bd = d; best = b; } } return best; }
  moveTo(u, x, z, dt, stop = 0.2) { if (u.root > 0 || u.stun > 0) return true; const dx = x - u.x, dz = z - u.z, l = Math.hypot(dx, dz); if (l < stop) return true; const s = Math.min(l, this.stat(u, 'speed') * dt); u.x += dx / l * s; u.z += dz / l * s; u.fx = dx / l; u.fz = dz / l; this.clamp(u); return false; }
  attack(u, v, dt) {
    const d = this.statsOf(u.kind); const reach = (d.range || 1) + (v.isBuild ? v.r : 0.3);
    const dd = dist(u, v); if (dd > reach) { this.moveTo(u, v.x, v.z, dt, reach * 0.9); return; }
    u.fx = (v.x - u.x) / (dd || 1); u.fz = (v.z - u.z) / (dd || 1); if (u.cd > 0 || u.stun > 0) return;
    u.cd = d.rate / (this.teams[u.team]?.warcry > 0 ? 1.3 : 1); u.atkAnim = 0.3;
    if (d.heals) { const hurt = this.units.filter(a => !a.dead && a.team === u.team && a !== u && a.hp < a.maxhp && dist(a, u) < d.range).sort((a, b) => a.hp / a.maxhp - b.hp / b.maxhp)[0]; if (hurt) { hurt.hp = Math.min(hurt.maxhp, hurt.hp + 30); this.emit({ type: 'heal', x: hurt.x, z: hurt.z }); return; } }
    if (d.ranged) { this.emit({ type: 'shot', from: u.id, x1: u.x, z1: u.z, x2: v.x, z2: v.z, k: d.ranged, fly: u.flying }); }
    this.damage(v, this.stat(u, 'atk'), u, u.team);
  }
  // ---------- per-step ----------
  step(dt) {
    if (this.over) return; this.time += dt;
    this.buildGrid();
    this.ecoT = (this.ecoT || 0) - dt; if (this.ecoT <= 0) { this.ecoT = 0.5; for (const T of this.teams) this.rebalance(T.id); }
    for (const T of this.teams) {
      for (const k in T.cds) T.cds[k] = Math.max(0, T.cds[k] - dt); if (T.warcry > 0) T.warcry -= dt;
      if (T.ageT > 0) { T.ageT -= dt; if (T.ageT <= 0) { T.age++; T.ageT = 0; this.emit({ type: 'age', team: T.id, age: T.age }); } }
      if (T.champ.dead) { T.champRespawn -= dt; if (T.champRespawn <= 0) this.reviveChamp(T.id); }
      T.favor += dt * 0.04; // a trickle; real favor comes from villagers praying at the temple
      if (T.temple && !T.temple.dead) { T.food += dt * 0.8; T.gold += dt * 0.4; } // the temple's own small offerings, so a side can always rebuild
    }
    // shrines: stand on them to capture, held shrines give favor
    for (const s of this.shrines) {
      const near = [0, 1].map(t => this.units.filter(u => !u.dead && u.team === t && u.kind !== 'gatherer' && Math.hypot(u.x - s.x, u.z - s.z) < 3.5).length);
      const push = (near[0] > 0 && !near[1]) ? -1 : (near[1] > 0 && !near[0]) ? 1 : 0; // -1 toward team 0, +1 toward team 1
      if (push) { s.cap = Math.max(-1, Math.min(1, s.cap + push * dt / 6 * Math.min(3, Math.max(near[0], near[1])))); const nowOwn = s.cap <= -1 ? 0 : s.cap >= 1 ? 1 : (s.own !== -1 && Math.sign(s.cap) === (s.own ? 1 : -1) ? s.own : -1); if (nowOwn !== s.own) { s.own = nowOwn; this.emit({ type: 'shrine', own: nowOwn, x: s.x, z: s.z }); } }
      if (s.own >= 0) this.teams[s.own].favor += dt * 0.25;
    }
    // training
    for (const b of this.builds) {
      if (b.dead) continue; const T = this.teams[b.team];
      if (!b.done) { // waits for villagers to build it
        const builders = this.units.filter(u => u.buildId === b.id && !u.dead && u.building).length;
        if (builders) { const add = dt / BUILDS[b.kind].time * Math.pow(builders, 0.7); b.prog = Math.min(1, b.prog + add); b.hp = Math.min(b.maxhp, b.hp + add * b.maxhp * 0.9); if (b.prog >= 1) { b.done = true; b.hp = Math.max(b.hp, b.maxhp * 0.98); this.emit({ type: 'built', id: b.id, team: b.team, kind: b.kind, x: b.x, z: b.z }); } }
        continue;
      }
      if (b.queue.length) { b.trainT += dt; const k = b.queue[0]; const need = (k === 'gatherer' ? 3.5 : 4) + (UNITS[k].pop - 1) * 3 + (UNITS[k].myth ? 4 : 0); if (b.trainT >= need) { b.trainT = 0; b.queue.shift(); const dx = this.W / 2 - b.x, dz = this.H / 2 - b.z, l = Math.hypot(dx, dz) || 1; this.spawn(b.team, k, b.x + dx / l * (b.r + 1.2) + (this.rand() - 0.5) * 2, b.z + dz / l * (b.r + 1.2) + (this.rand() - 0.5) * 2); } }
      // towers and the temple shoot
      const shoots = BUILDS[b.kind].shoots; if (!shoots) continue;
      b.cd -= dt; const range = b.kind === 'temple' ? 8 : 9; if (b.cd <= 0) { let tgt = null, bd = range; for (const u of this.near(b.x, b.z, range)) { if (u.dead || u.team === b.team || u.team === 2 || u.inside) continue; const d = dist(u, b); if (d < bd) { bd = d; tgt = u; } } if (tgt) { b.cd = 1.2; this.emit({ type: 'shot', x1: b.x, z1: b.z, x2: tgt.x, z2: tgt.z, k: 'tower', y: b.kind === 'tower' ? 4 : 3 }); this.damage(tgt, shoots * (1 + this.garrisoned(b) * 0.3), null, b.team); } else b.cd = 0.3; }
    }
    for (const f of this.fx) { f.t -= dt; if (f.kind === 'tempest') { f.tick -= dt; if (f.tick <= 0) { f.tick = 0.8; const x = f.x + (this.rand() - 0.5) * f.r * 1.6, z = f.z + (this.rand() - 0.5) * f.r * 1.6; this.emit({ type: 'strike', x, z }); for (const u of this.units) if (!u.dead && u.team !== f.team && Math.hypot(u.x - x, u.z - z) < 2.2) this.damage(u, 70, null, f.team); for (const b of this.builds) if (!b.dead && b.team !== f.team && Math.hypot(b.x - x, b.z - z) < 2 + b.r) this.damage(b, 60, null, f.team); } } }
    this.fx = this.fx.filter(f => f.t > 0);
    for (const u of this.units) {
      if (u.dead) { u.deadT += dt; continue; }
      u.cd -= dt; u.atkAnim -= dt; u.hitT -= dt; u.slow -= dt; u.root -= dt; u.stun -= dt; if (u.enraged > 0) u.enraged -= dt; if (u.abCd > 0) u.abCd -= dt; if (u.dashCd > 0) u.dashCd -= dt;
      if (u.summon != null) { u.summon -= dt; if (u.summon <= 0) { u.dead = true; u.deadT = 0; this.emit({ type: 'death', id: u.id, x: u.x, z: u.z }); continue; } }
      if (u.inside) continue; if (u.champ) this.champStep(u, dt); else if (u.prey) this.preyStep(u, dt); else if (u.team === 2) this.beastStep(u, dt); else if (u.kind === 'gatherer') this.gatherStep(u, dt); else this.armyStep(u, dt);
    }
    // keep units from stacking: light separation
    const alive = this.units.filter(u => !u.dead);
    for (const a of alive) for (const b of this.near(a.x, a.z, 0.9)) { if (b.id <= a.id || b.dead || a.flying !== b.flying) continue; const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), m = 0.9; if (d > 0 && d < m) { const p = (m - d) / 2; a.x -= dx / d * p; a.z -= dz / d * p; b.x += dx / d * p; b.z += dz / d * p; } }
    for (const b of this.builds) { if (b.dead || b.kind === 'farm') continue; for (const u of this.near(b.x, b.z, b.r + 0.5)) { const dx = u.x - b.x, dz = u.z - b.z, d = Math.hypot(dx, dz), m = b.r + 0.4; if (!u.dead && !u.flying && d < m && d > 0) { u.x = b.x + dx / d * m; u.z = b.z + dz / d * m; } } }
    this.units = this.units.filter(u => !(u.dead && u.deadT > 6 && !u.champ && !(u.prey && u.meat > 0)));
    if (this.time >= MATCH_TIME) { const a = this.teams[0].temple.hp / this.teams[0].temple.maxhp, b = this.teams[1].temple.hp / this.teams[1].temple.maxhp; this.finish(a === b ? (this.teams[0].kills >= this.teams[1].kills ? 0 : 1) : a > b ? 0 : 1, 'time'); }
  }
  champStep(u, dt) {
    const T = this.teams[u.team]; const inp = u.input || {}; u.input = null;
    if (inp.ai) return this.armyStep(u, dt, true);
    if (inp.mx || inp.mz) { const l = Math.hypot(inp.mx, inp.mz) || 1; if (u.root <= 0 && u.stun <= 0) { const s = this.stat(u, 'speed') * dt * Math.min(1, l); u.x += inp.mx / l * s; u.z += inp.mz / l * s; u.fx = inp.mx / l; u.fz = inp.mz / l; this.clamp(u); } }
    if (inp.dash && !(u.dashCd > 0)) { u.dashCd = 4; const s = 5; u.x += u.fx * s; u.z += u.fz * s; this.clamp(u); this.emit({ type: 'dash', id: u.id }); }
    if (inp.attack && u.cd <= 0) { // swing at everything in a cone in front
      const d = CHAMPS[u.kind]; u.cd = d.rate; u.atkAnim = 0.3; let hit = 0;
      for (const v of this.units) { if (v.dead || v.team === u.team) continue; const dx = v.x - u.x, dz = v.z - u.z, dd = Math.hypot(dx, dz); if (dd > d.range + 0.6) continue; if (dd > 0.6 && (dx * u.fx + dz * u.fz) / dd < 0.2) continue; this.damage(v, this.stat(u, 'atk'), u, u.team); hit++; }
      for (const b of this.builds) { if (b.dead || b.team === u.team) continue; if (dist(u, b) - b.r < d.range) { this.damage(b, this.stat(u, 'atk') * 0.6, u, u.team); hit++; } }
      this.emit({ type: 'swing', id: u.id, hit });
    }
    if (inp.ability && !(u.abCd > 0)) this.ability(u);
  }
  ability(u) {
    const d = CHAMPS[u.kind]; u.abCd = 12; u.atkAnim = 0.5; this.emit({ type: 'ability', id: u.id, ab: d.ability, x: u.x, z: u.z });
    const foes = this.units.filter(v => !v.dead && v.team !== u.team && dist(u, v) < 4);
    if (d.ability === 'whirl') for (const v of foes) this.damage(v, this.stat(u, 'atk') * 1.8, u, u.team);
    if (d.ability === 'slam') for (const v of foes) { this.damage(v, this.stat(u, 'atk') * 1.2, u, u.team); v.stun = 1.3; }
    if (d.ability === 'warcry') this.teams[u.team].warcry = 8;
    if (d.ability === 'bloom') for (const v of this.units) if (!v.dead && v.team === u.team && dist(u, v) < 6) v.hp = Math.min(v.maxhp, v.hp + 150);
  }
  armyStep(u, dt, isChampAI = false) {
    const T = this.teams[u.team]; const d = this.statsOf(u.kind);
    if (u.charge) { const e = this.enemiesNear(u, 3); if (e) return this.attack(u, e, dt); if (this.moveTo(u, u.charge.x, u.charge.z, dt, 3)) u.charge = null; return; }
    const order = isChampAI ? (u.aiOrder || 'attack') : T.order; const c = T.champ;
    const aggro = order === 'defend' ? 10 : 7; const tgt = this.enemiesNear(u, (d.ranged ? Math.max(aggro, d.range + 1) : aggro));
    if (tgt && !(order === 'follow' && c && !c.dead && dist(u, c) > 12)) return this.attack(u, tgt, dt);
    if (isChampAI && u.aiMove) { this.moveTo(u, u.aiMove.x, u.aiMove.z, dt, 1); return; }
    if (order === 'follow' && c && !c.dead && !isChampAI) { const idx = u.id % 12, ang = idx / 12 * Math.PI * 2, rad = 2.2 + (idx % 3) * 0.9; this.moveTo(u, c.x - c.fx * 1.5 + Math.cos(ang) * rad, c.z - c.fz * 1.5 + Math.sin(ang) * rad, dt, 0.6); return; }
    if (order === 'attack' || (order === 'follow' && (!c || c.dead))) { const e = this.teams[1 - u.team].temple; if (order === 'attack') { this.moveTo(u, e.x, e.z + ((u.id % 5) - 2) * 1.2, dt, e.r + 0.5); return; } }
    const h = T.home; const idx = u.id % 10; this.moveTo(u, h.x + (u.team ? -6 : 6) + (idx % 3) * 1.2, h.z - 4 + Math.floor(idx / 3) * 1.6, dt, 0.6);
  }
  preyStep(u, dt) { // deer graze near home and run from danger
    if (u.hitT > 0 || u.fleeT > 0) { if (u.hitT > 0) u.fleeT = 2.5; u.fleeT -= dt; const foe = this.near(u.x, u.z, 6).find(v => !v.dead && v.team !== 2); if (foe) { const dx = u.x - foe.x, dz = u.z - foe.z, l = Math.hypot(dx, dz) || 1; this.moveTo(u, u.x + dx / l * 3, u.z + dz / l * 3, dt * 0.8, 0.1); } return; }
    u.wT = (u.wT || 0) - dt; if (u.wT <= 0) { u.wT = 3 + this.rand() * 4; const h = u.home || u; u.goal = { x: h.x + (this.rand() - 0.5) * 6, z: h.z + (this.rand() - 0.5) * 6 }; }
    if (u.goal && this.moveTo(u, u.goal.x, u.goal.z, dt * 0.25, 0.3)) u.goal = null;
  }
  beastStep(u, dt) {
    if (u.enraged > 0 && u.target && !u.target.dead) { if (dist(u, u.camp || u) > 14) { u.enraged = 0; u.target = null; } else return this.attack(u, u.target, dt); }
    const intr = this.units.find(v => !v.dead && v.team !== 2 && v.kind !== 'gatherer' && dist(u, v) < 2.5); if (intr && u.camp) { u.target = intr; u.enraged = 4; }
    if (u.camp) { if (dist(u, u.camp) > 1.5) this.moveTo(u, u.camp.x + (u.id % 2) * 1.5, u.camp.z, dt, 0.4); else if (u.hp < u.maxhp) u.hp = Math.min(u.maxhp, u.hp + dt * 15); }
  }
  // villagers: each has a job (food, wood or gold); they also go and build new buildings
  rebalance(t) {
    const T = this.teams[t]; const vs = this.units.filter(u => u.team === t && !u.dead && u.kind === 'gatherer'); if (!vs.length) return;
    const sum = JOBS.reduce((n, j) => n + T.split[j], 0) || 1; const want = {}; let given = 0;
    for (const j of JOBS) { want[j] = Math.floor(vs.length * T.split[j] / sum); given += want[j]; }
    for (const j of [...JOBS].sort((a, b) => T.split[b] - T.split[a])) { if (given >= vs.length) break; if (T.split[j] > 0) { want[j]++; given++; } }
    if (!T.auto) { for (const u of vs) if (!JOBS.includes(u.job)) { u.job = T.rally || 'food'; u.node = null; } this.autoBuilders(t, vs); return; }
    const have = {}; for (const j of JOBS) have[j] = 0; for (const u of vs) { if (!JOBS.includes(u.job)) u.job = null; else have[u.job]++; }
    for (const u of vs) if (!u.job) { const j = [...JOBS].sort((a, b) => (have[a] - want[a]) - (have[b] - want[b]))[0]; u.job = j; have[j]++; }
    // move one villager at a time, so changes look natural
    const over = JOBS.find(j => have[j] > want[j]), under = JOBS.find(j => have[j] < want[j]);
    if (over && under) { const u = vs.filter(v => v.job === over && !v.buildId).sort((a, b) => a.carry - b.carry)[0]; if (u) { u.job = under; u.node = null; } }
    this.autoBuilders(t, vs);
  }
  autoBuilders(t, vs) { // unbuilt buildings with nobody on them get the nearest free villager
    for (const b of this.builds) { if (b.team !== t || b.dead || b.done) continue; if (vs.some(v => v.buildId === b.id)) continue; const v = vs.filter(v => !v.buildId).sort((a, c) => dist(a, b) - dist(c, b))[0]; if (v) v.buildId = b.id; }
  }
  nodesFor(job) { return job === 'gold' ? this.mines : job === 'wood' ? this.groves : job === 'food' ? this.berries : []; }
  amountOf(n) { return n.prey ? n.meat : (n.gold ?? n.wood ?? n.food ?? 0); }
  dropFor(u) { let best = null, bd = 1e9; for (const b of this.builds) { if (b.team !== u.team || b.dead || !b.done || !BUILDS[b.kind].drop) continue; const d = dist(u, b) - b.r; if (d < bd) { bd = d; best = b; } } return best; }
  gatherStep(u, dt) {
    const T = this.teams[u.team]; u.building = false;
    if (T.bell) { // run to the nearest building with room and go inside
      let best = null, bd = 1e9; for (const b of this.builds) { if (b.team !== u.team || b.dead || !b.done || !BUILDS[b.kind].garrison) continue; if (this.garrisoned(b) >= BUILDS[b.kind].garrison) continue; const d = dist(u, b); if (d < bd) { bd = d; best = b; } }
      if (best && this.moveTo(u, best.x, best.z, dt, best.r + 0.6)) { u.inside = best.id; u.carry = 0; } return;
    }
    // run home from fighters (the temple and towers shoot them)
    if (u.fleeT > 0) { u.fleeT -= dt; const h = T.temple; this.moveTo(u, h.x, h.z, dt, h.r + 0.8); return; }
    if (u.hitT > 0.2 || (u.id + Math.floor(this.time * 30)) % 8 === 0) { const foe = this.near(u.x, u.z, 5.5).find(v => !v.dead && v.team !== u.team && v.team !== 2 && v.kind !== 'gatherer'); if (foe) { u.fleeT = 4; return; } }
    if (u.buildId) { const b = this.builds.find(x => x.id === u.buildId); if (!b || b.dead || b.done) u.buildId = null; else { if (this.moveTo(u, b.x, b.z, dt, b.r + 0.7)) { u.building = true; u.fx = (b.x - u.x) || 0.01; u.fz = b.z - u.z; u.work = (u.work || 0) + dt; u.atkAnim = (u.work % 1) < 0.3 ? 0.3 : 0; } return; } }
    // carrying a full load (or the spot ran dry): take it home to the nearest temple or storehouse
    if (u.carry >= 10 || (u.carry > 0 && (!u.node || this.amountOf(u.node) <= 0) && !u.node?.isBuild)) { const d = this.dropFor(u); if (!d) return; if (this.moveTo(u, d.x, d.z, dt, d.r + 0.6)) { T[u.carryType || 'gold'] += u.carry; this.emit({ type: 'coin', x: u.x, z: u.z, team: u.team, res: u.carryType }); u.carry = 0; } return; }
    const job = u.job || 'food';
    if (job === 'favor') { // pray at the temple: favor flows in while they kneel there
      const tm = T.temple; if (!tm || tm.dead) { u.job = 'food'; return; } if (u.carry > 0) { const d = this.dropFor(u); if (d && this.moveTo(u, d.x, d.z, dt, d.r + 0.6)) { T[u.carryType || 'gold'] += u.carry; u.carry = 0; } return; }
      const a = (u.id * 2.4) % 6.28; if (this.moveTo(u, tm.x + Math.cos(a) * (tm.r + 1.1), tm.z + Math.sin(a) * (tm.r + 1.1), dt, 0.4)) { u.fx = tm.x - u.x; u.fz = tm.z - u.z; u.praying = true; T.favor += dt * 0.28; u.work = (u.work || 0) + dt; } return;
    }
    u.praying = false;
    if (job === 'hunt' && (!u.node || !u.node.prey || u.node.meat <= 0 || !u.node.dead)) { // find meat, or a deer to bring down
      const carcass = this.units.filter(v => v.prey && v.dead && v.meat > 0).sort((a, b) => dist(u, a) - dist(u, b))[0];
      if (carcass && dist(u, carcass) < 40) u.node = carcass;
      else { const prey = this.units.filter(v => v.prey && !v.dead).sort((a, b) => dist(u, a) - dist(u, b))[0]; if (prey && dist(u, prey) < 45 && u.carry < 10) { u.node = null; u.hunting = prey; return this.attack(u, prey, dt); } u.hunting = null; }
    }
    if (job === 'hunt' && u.node && u.node.prey) { const n = u.node; if (u.carry >= 10) { u.node = n; } else if (this.moveTo(u, n.x, n.z, dt, 1.0)) { u.fx = n.x - u.x || 0.01; u.fz = n.z - u.z; u.work = (u.work || 0) + dt; u.atkAnim = (u.work % 1.2) < 0.3 ? 0.3 : 0; if (u.work >= 1.6) { u.work = 0; const g = Math.min(10, n.meat); n.meat -= g; n.deadT = Math.min(n.deadT, 3); if (u.carryType !== 'food') u.carry = 0; u.carryType = 'food'; u.carry += g; } } return; }
    if (!u.node || u.node.dead || (!u.node.isBuild && this.amountOf(u.node) <= 0) || (u.node.isBuild && u.node.worker && u.node.worker !== u.id)) u.node = this.findNode(u, job);
    if (!u.node) { // nothing left for this job: help with another one
      for (const j of JOBS) if (j !== job) { const n = this.findNode(u, j); if (n) { u.job = j; u.node = n; break; } }
      if (!u.node) return;
    }
    const n = u.node; const farm = n.isBuild;
    if (this.moveTo(u, n.x + (farm ? ((u.id % 3) - 1) * 0.6 : 0), n.z, dt, farm ? 0.5 : 1.5)) {
      u.fx = (n.x - u.x) || 0.01; u.fz = n.z - u.z; u.work = (u.work || 0) + dt; u.atkAnim = (u.work % 1.2) < 0.3 ? 0.3 : 0;
      if (u.work >= (farm ? 3 : 2.2)) { u.work = 0; const type = farm ? 'food' : (n.gold != null ? 'gold' : n.wood != null ? 'wood' : 'food'); if (u.carryType && u.carryType !== type) u.carry = 0; u.carryType = type; if (farm) u.carry += 10; else { const g = Math.min(10, n[type]); n[type] -= g; u.carry += g; if (n[type] <= 0) this.emit({ type: 'depleted', x: n.x, z: n.z }); } }
    }
  }
  findNode(u, job) {
    const t = u.team; let best = null, bd = 1e9;
    const danger = (x, z) => this.near(x, z, 7).some(v => !v.dead && v.team !== t && v.team !== 2);
    if (job === 'food') for (const b of this.builds) { if (b.team !== t || b.dead || !b.done || !BUILDS[b.kind].farm) continue; if (b.worker && b.worker !== u.id && this.units.some(v => v.id === b.worker && !v.dead && v.node === b)) continue; const d = dist(u, b) - 6; if (d < bd) { bd = d; best = b; } }
    for (const n of this.nodesFor(job)) { if (this.amountOf(n) <= 0) continue; const d = dist(u, n) + (danger(n.x, n.z) ? 60 : 0); if (d < bd) { bd = d; best = n; } }
    if (best?.isBuild) best.worker = u.id;
    return best;
  }
}
