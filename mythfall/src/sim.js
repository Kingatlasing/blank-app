const r0 = (a, b) => Math.hypot(a, b);
// Mythfall simulation: plain data, no graphics, fixed 30 Hz steps. Can be ported to Unity as-is.
import { makeMap } from './mapgen.js';
import { MINORS, RELICS, DAY_LEN, AVATAR_TIME } from './data.js';
import { MAP, UNITS, BEASTS, CHAMPS, GODS, POWERS, AGES, MATCH_TIME, BUILDS, JOBS, COUNTER, UPGRADES } from './data.js';

const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export class World {
  constructor({ seed = 1, champs = ['aric', 'brenna'], gods = ['storm', 'storm'], mission = null, map = null, skins = [] } = {}) {
    this.skinsCfg = skins;
    champs = gods.map((g, i) => GODS[g]?.hero || champs[i]); // every god comes with its own hero
    this.mission = mission; this.mapOpts = map || {};
    this.seed = seed; this.time = 0; this.events = []; this.units = []; this.builds = []; this.nextId = 1; this.over = null; this.fx = [];
    this.W = MAP.W; this.H = MAP.H;
    this.teams = [0, 1].map(i => ({ id: i, gold: 200, wood: 250, stone: 100, food: 300, favor: 20, split: { food: 4, hunt: 1, wood: 3, gold: 2, stone: 1, favor: 1 }, auto: true, rally: 'food', bell: false, age: 1, ageT: 0, god: gods[i], champKind: champs[i], champ: null, order: 'follow', cds: {}, kills: 0, lost: 0, tamed: 0, powersCast: 0, champRespawn: 0, warcry: 0, ups: {}, mod: { unit: {}, gather: {}, carry: 0, shoot: {}, bhp: {} } }));
    this.build();
  }
  rand() { this.seed = (this.seed * 16807) % 2147483647; return (this.seed - 1) / 2147483646; }
  emit(e) { this.events.push(e); }
  build() {
    const H = this.H, W = this.W;
    // the map: random every match (or fixed for a campaign mission), mirrored and checked so both sides can win
    const M = makeMap(W, H, { seed: (this.mapOpts.seed ?? this.seed * 13 + 7), ...this.mapOpts }); this.map = M; this.wet = M.wet; this.ht = M.ht; this.biome = M.biome; this.waterKind = M.water; this.hasWater = M.wet.some(v => v === 2);
    this.fish = M.fish.map(f => ({ ...f }));
    for (const t of [0, 1]) {
      const x = t === 0 ? 12 : W - 12, z = H / 2, s = t === 0 ? 1 : -1;
      this.teams[t].home = { x, z };
      this.addBuild(t, 'temple', x, z); this.addBuild(t, 'tower', x + 9 * s, z - 9); this.addBuild(t, 'tower', x + 9 * s, z + 9);
      this.spawnChamp(t);
      for (let k = 0; k < 5; k++) this.spawn(t, 'gatherer', x + 3 * s, z - 2 + k);
      for (let k = 0; k < 2; k++) this.spawn(t, 'hoplite', x + 5 * s, z - 1 + k * 2);
    }
    for (const m of M.mines) this.mines.push({ x: m.x, z: m.z, gold: m.gold, ...(m.base != null ? { base: m.x < W / 2 ? 0 : 1 } : {}) });
    for (const g of M.groves) this.groves.push({ x: g.x, z: g.z, wood: g.wood, max: g.max, tree: true, v: g.v, kind: g.kind });
    for (const q of M.quarries) this.quarries.push({ x: q.x, z: q.z, stone: q.stone, ...(q.base != null ? { base: q.x < W / 2 ? 0 : 1 } : {}) });
    for (const b of M.berries) this.berries.push({ x: b.x, z: b.z, food: b.food, max: b.food });
    for (const q of this.quarries) q.max = q.stone;
    for (const m of this.mines) m.max = m.gold;
    this.shrines = M.shrines.map(s => ({ ...s })); (this.skinsCfg || []).forEach((m, i) => { if (this.teams[i] && typeof m === 'string') this.teams[i].skin = m; }); this.relics = (M.relics || []).map((r, i) => ({ id: i, x: r.x, z: r.z, kind: i % RELICS.length, carrier: null, home: -1 })); this.weather = { k: 'clear', t: 90 + this.rand() * 60 }; this.biome = M.biome;
    for (const c of M.camps) for (let i = 0; i < c.n; i++) { const u = this.spawn(2, c.kind, c.x + i * 1.5, c.z + i); u.camp = { x: c.x, z: c.z }; }
    for (const h of M.herds) for (let k = 0; k < h.n; k++) { const u = this.spawn(2, k === 0 ? 'stag' : 'deer', h.x + (k % 2) * 1.5, h.z + Math.floor(k / 2) * 1.5); u.home = { x: u.x, z: u.z }; }
    this.deco = M.deco; this.areas();
  }
  seaSize(p) { if (!p || !this.seaArea) return 0; const a = this.seaArea[this.cellOf(p.x, p.z)]; if (a < 0) return 0; this._seaN ||= {}; if (this._seaN[a] == null) { let n = 0; for (const v of this.seaArea) if (v === a) n++; this._seaN[a] = n; } return this._seaN[a]; }
  // label each connected piece of land and of water once, so impossible trips are known straight away
  areas() { const W = this.W, H = this.H, N = W * H; for (const naval of [false, true]) { const lab = new Int32Array(N).fill(-1); let id = 0; const ok = (i) => { const w = this.wet[i]; return naval ? (w === 1 || w === 2) : w <= 1; };
      for (let i0 = 0; i0 < N; i0++) { if (lab[i0] >= 0 || !ok(i0)) continue; const st = [i0]; lab[i0] = id; while (st.length) { const i = st.pop(), x = i % W, z = (i / W) | 0; for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, nz = z + dz; if (nx < 0 || nz < 0 || nx >= W || nz >= H) continue; const j = nz * W + nx; if (lab[j] < 0 && ok(j)) { lab[j] = id; st.push(j); } } } id++; }
      if (naval) this.seaArea = lab; else this.landArea = lab; } }
  // ---------- ground, water and finding a way around it ----------
  unstick(u) { if (u.naval || u.flying || this.passable(u.x, u.z, false)) return; const p = this.nearestOpen(u.x, u.z, false, 8); if (p) { u.x = p[0]; u.z = p[1]; } }
  cellOf(x, z) { return Math.min(this.H - 1, Math.max(0, Math.floor(z))) * this.W + Math.min(this.W - 1, Math.max(0, Math.floor(x))); }
  wetAt(x, z) { return this.wet ? this.wet[this.cellOf(x, z)] : 0; }
  passable(x, z, naval) { if (x < 0.5 || z < 0.5 || x > this.W - 0.5 || z > this.H - 0.5) return false; const w = this.wet ? this.wet[this.cellOf(x, z)] : 0; return naval ? (w === 1 || w === 2) : w <= 1; }
  lineOK(x0, z0, x1, z1, naval, team) { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(l / 0.45); const bm = team == null || naval ? null : this.blocks(); const s0 = bm ? this.cellOf(x0, z0) : -1; for (let i = 1; i <= n; i++) { const k = i / n, x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k; if (!this.passable(x, z, naval)) return false; if (bm) { const c = this.cellOf(x, z), v = bm[c]; if (v && v !== team + 1 && c !== s0) return false; } } return true; }
  // which ground cells buildings stand on, rebuilt whenever a building goes up or falls; a gate cell holds its team, so only that team walks through
  blocks() { let sig = 0; for (const b of this.builds) if (!b.dead) sig = (sig * 31 + b.id * 7 + (b.gate ? 3 : 1)) | 0; if (this._bm && this._bsig === sig) return this._bm; const W = this.W, H = this.H, bm = this._bm && this._bm.length === W * H ? this._bm.fill(0) : new Int8Array(W * H); this._bsig = sig; this._bm = bm;
    for (const b of this.builds) { if (b.dead || b.kind === 'farm') continue; const r = b.r + 0.2, v = b.gate ? b.team + 1 : -1; for (let z = Math.max(0, Math.floor(b.z - r)); z <= Math.min(H - 1, Math.floor(b.z + r)); z++) for (let x = Math.max(0, Math.floor(b.x - r)); x <= Math.min(W - 1, Math.floor(b.x + r)); x++) if (Math.hypot(x + 0.5 - b.x, z + 0.5 - b.z) < r) { const i = z * W + x; if (v === -1 || bm[i] === 0) bm[i] = v; } }
    return bm; }
  toggleGate(t, id) { const b = this.builds.find(x => x.id === id); if (!b || b.dead || b.team !== t || b.kind !== 'wall') return 'Only your own walls can become gates'; b.gate = !b.gate; this.emit({ type: 'gate', id: b.id, on: b.gate }); return null; }
  // ground height for drawing: hills from the map, river and lake beds lower
  hAt(x, z) { if (!this.ht) return 0; const W = this.W, H = this.H; const g = (cx, cz) => { cx = Math.min(W - 1, Math.max(0, cx)); cz = Math.min(H - 1, Math.max(0, cz)); const i = cz * W + cx, w = this.wet[i]; return w === 2 ? -0.95 : w === 1 ? -0.32 : this.ht[i]; }; const fx = x - 0.5, fz = z - 0.5, x0 = Math.floor(fx), z0 = Math.floor(fz), a = fx - x0, b = fz - z0; return (g(x0, z0) * (1 - a) + g(x0 + 1, z0) * a) * (1 - b) + (g(x0, z0 + 1) * (1 - a) + g(x0 + 1, z0 + 1) * a) * b; }
  nearestOpen(x, z, naval, maxR = 14) { if (this.passable(x, z, naval)) return [x, z]; for (let r = 1; r <= maxR; r++) { let best = null, bd = 1e9; for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue; const px = Math.floor(x) + dx + 0.5, pz = Math.floor(z) + dz + 0.5; if (!this.passable(px, pz, naval)) continue; const d = Math.hypot(px - x, pz - z); if (d < bd) { bd = d; best = [px, pz]; } } if (best) return best; } return null; }
  // A* over the map's 1x1 cells; returns a short list of turning points, or null
  findPath(x0, z0, x1, z1, naval, team) {
    const bm = team == null || naval ? null : this.blocks(), mine = team + 1;
    const W = this.W, H = this.H, N = W * H; const start = this.nearestOpen(x0, z0, naval); if (!start) return null; const area = naval ? this.seaArea : this.landArea; const si = this.cellOf(start[0], start[1]), myA = area[si];
    // the goal must be in the same piece of land or water: else head for the closest point of it
    let goal = null; { const gx0 = Math.floor(x1), gz0 = Math.floor(z1); for (let r = 0; r <= 30 && !goal; r++) { let bd = 1e9; for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue; const px = gx0 + dx, pz = gz0 + dz; if (px < 0 || pz < 0 || px >= W || pz >= H) continue; if (area[pz * W + px] !== myA) continue; if (bm && bm[pz * W + px] && bm[pz * W + px] !== mine) continue; const d = Math.hypot(px + 0.5 - x1, pz + 0.5 - z1); if (d < bd) { bd = d; goal = [px + 0.5, pz + 0.5]; } } } }
    if (!goal) return null; if (this.cellOf(goal[0], goal[1]) === this.cellOf(x1, z1)) goal = [x1, z1];
    const gi = this.cellOf(goal[0], goal[1]); if (si === gi || this.lineOK(start[0], start[1], goal[0], goal[1], naval, team)) return [[goal[0], goal[1]]];
    if (!this._g || this._g.length !== N) { this._g = new Float32Array(N); this._from = new Int32Array(N); this._stamp = new Uint32Array(N); this._shut = new Uint32Array(N); this._hp = new Int32Array(N * 4); this._hf = new Float32Array(N * 4); this._run = 0; }
    const G = this._g, from = this._from, stamp = this._stamp, shut = this._shut, hp = this._hp, hf = this._hf, run = ++this._run; const gx = gi % W, gz = (gi / W) | 0; let n = 0;
    const hh = (i) => { const dx = Math.abs(i % W - gx), dz = Math.abs(((i / W) | 0) - gz); return (Math.max(dx, dz) + 0.414 * Math.min(dx, dz)) * 1.05; };
    const push = (i, f) => { let k = n++; hp[k] = i; hf[k] = f; while (k > 0) { const p = (k - 1) >> 1; if (hf[p] <= f) break; hp[k] = hp[p]; hf[k] = hf[p]; k = p; } hp[k] = i; hf[k] = f; };
    const pop = () => { const top = hp[0]; n--; if (n > 0) { const li = hp[n], lf = hf[n]; let k = 0; for (;;) { const l = 2 * k + 1; if (l >= n) break; const r = l + 1; const m = r < n && hf[r] < hf[l] ? r : l; if (hf[m] >= lf) break; hp[k] = hp[m]; hf[k] = hf[m]; k = m; } hp[k] = li; hf[k] = lf; } return top; };
    const wet = this.wet; const ok = (cx, cz) => { if (cx < 0 || cz < 0 || cx >= W || cz >= H) return false; const w = wet[cz * W + cx]; if (naval) return w === 1 || w === 2; if (w > 1) return false; if (bm) { const v = bm[cz * W + cx]; if (v && v !== mine) return false; } return true; };
    stamp[si] = run; G[si] = 0; from[si] = -1; push(si, hh(si)); let found = false;
    while (n > 0 && n < hp.length - 8) { const i = pop(); if (shut[i] === run) continue; shut[i] = run; if (i === gi) { found = true; break; } const cx = i % W, cz = (i / W) | 0;
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dz) continue; const nx = cx + dx, nz = cz + dz; if (!ok(nx, nz)) continue; if (dx && dz && (!ok(cx + dx, cz) || !ok(cx, cz + dz))) continue; const j = nz * W + nx; if (shut[j] === run) continue; const ng = G[i] + (dx && dz ? 1.414 : 1); if (stamp[j] !== run || ng < G[j]) { stamp[j] = run; G[j] = ng; from[j] = i; push(j, ng + hh(j)); } } }
    if (!found) return null; const cells = []; for (let i = gi; i !== -1; i = from[i]) cells.push(i); cells.reverse();
    const pts = cells.map(i => [i % W + 0.5, ((i / W) | 0) + 0.5]); pts[0] = [start[0], start[1]]; pts[pts.length - 1] = [goal[0], goal[1]];
    const out = []; let k = 0; while (k < pts.length - 1) { let j = Math.min(pts.length - 1, k + 40); while (j > k + 1 && !this.lineOK(pts[k][0], pts[k][1], pts[j][0], pts[j][1], naval, team)) j--; out.push(pts[j]); k = j; } return out;
  }

  get mines() { return this._mines ||= []; }
  get groves() { return this._groves ||= []; }
  get berries() { return this._berries ||= []; }
  get quarries() { return this._quarries ||= []; }
  // a forest: single trees to chop, each with a little wood, scattered around a spot
  forest(cx, cz, n, spread) { for (let i = 0; i < n; i++) { let x, z, k = 0; do { const a = this.rand() * 6.28, r = Math.sqrt(this.rand()) * spread; x = cx + Math.cos(a) * r; z = cz + Math.sin(a) * r; k++; } while (k < 12 && this.groves.some(g => Math.hypot(g.x - x, g.z - z) < 1.3)); x = Math.max(1.5, Math.min(this.W - 1.5, x)); z = Math.max(1.5, Math.min(this.H - 1.5, z)); this.groves.push({ x, z, wood: 150, max: 150, tree: true, v: this.rand() }); } }
  addBuild(team, kind, x, z, done = true) { if (kind === 'dock') { const b = this.addBuild0(team, kind, x, z, done); b.water = this.dockWater(x, z); return b; } return this.addBuild0(team, kind, x, z, done); }
  addBuild0(team, kind, x, z, done = true) { const d = BUILDS[kind]; const hp = Math.round(d.hp * this.bhpMul(team, kind)); const b = { id: this.nextId++, team, kind, x, z, r: d.r, hp: done ? hp : Math.ceil(hp * 0.1), maxhp: hp, queue: [], trainT: 0, cd: 0, isBuild: true, prog: done ? 1 : 0, done }; this.builds.push(b); if (kind === 'temple') this.teams[team].temple = b; this.emit({ type: 'build', id: b.id }); return b; }
  // can a building of this size go here? Inside your land, clear of other buildings, mines, trees and shrines.
  spotOk(t, kind, x, z) {
    const r = BUILDS[kind].r; if (x < r + 1 || z < r + 1 || x > this.W - r - 1 || z > this.H - r - 1) return 'Too close to the edge';
    if (this.wet) { const dock = kind === 'dock'; let wetN = 0, deepN = 0, cliff = 0, deepNear = false; for (let dz = -Math.ceil(r + 2); dz <= r + 2; dz++) for (let dx = -Math.ceil(r + 2); dx <= r + 2; dx++) { const d2 = Math.hypot(dx, dz); const w = this.wetAt(x + dx, z + dz); if (d2 <= r) { if (w === 1 || w === 2) wetN++; if (w === 2) deepN++; if (w === 3) cliff++; } if (d2 <= r + 2 && w === 2) deepNear = true; }
      if (cliff) return 'Too steep: pick flatter ground'; if (dock) { if (!deepNear || !this.dockWater(x, z)) return 'Build the Dock right on a shore, next to deep water'; if (this.wetAt(x, z) === 2) return 'Put the Dock on the shore, not in the water'; } else if (deepN) return 'You cannot build in deep water. Shallow water is fine.'; }
    for (const b of this.builds) if (!b.dead && Math.hypot(b.x - x, b.z - z) < (kind === 'wall' && b.kind === 'wall' ? 2.2 : b.r + r + (kind === 'wall' || b.kind === 'wall' ? 0.2 : 0.6))) return 'Too close to another building';
    for (const m of this.mines) if (m.gold > 0 && Math.hypot(m.x - x, m.z - z) < r + 2.6) return 'A gold mine is in the way. Mine it out first.';
    for (const m of this.quarries) if (m.stone > 0 && Math.hypot(m.x - x, m.z - z) < r + 2.6) return 'Rocks are in the way. Mine them out first.';
    for (const m of this.berries) if (m.food > 0 && Math.hypot(m.x - x, m.z - z) < r + 2.6) return 'Berry bushes are in the way. Gather them first.';
    for (const m of this.groves) if (m.wood > 0 && Math.hypot(m.x - x, m.z - z) < r + 0.9) return 'Trees are in the way. Chop them down first.';
    for (const s of this.shrines) if (Math.hypot(s.x - x, s.z - z) < r + 4) return 'Too close to a shrine';
    const home = this.teams[t].temple, far = kind === 'dock' ? 1.6 : 1; const near = Math.hypot(home.x - x, home.z - z) < 30 * far || this.builds.some(b => b.team === t && !b.dead && b.done && Math.hypot(b.x - x, b.z - z) < 13 * far);
    return near ? null : 'Build near your temple or your other buildings';
  }
  placeBuild(t, kind, x, z, ids) {
    const d = BUILDS[kind], T = this.teams[t]; if (!d || !d.cost) return 'Cannot build that'; x = +x; z = +z; if (!isFinite(x) || !isFinite(z)) return 'Pick a spot';
    if (d.age > T.age) return 'Needs ' + AGES[d.age - 1].name; if (d.max && this.builds.filter(b => b.team === t && !b.dead && b.kind === kind).length >= d.max) return 'You have the most ' + d.name + 's you can build';
    const bad = this.spotOk(t, kind, x, z); if (bad) return bad; if (!this.canAfford(t, d.cost)) return this.short(t, d.cost);
    this.pay(t, d.cost); const b = this.addBuild(t, kind, x, z, false);
    // the two nearest villagers go and build it
    const mine = this.units.filter(u => u.team === t && !u.dead && u.kind === 'gatherer' && !u.inside); const near = (a, c) => Math.hypot(a.x - x, a.z - z) - Math.hypot(c.x - x, c.z - z);
    let vs = Array.isArray(ids) ? mine.filter(u => ids.includes(u.id)) : [];
    if (!vs.length) { vs = mine.filter(u => !u.buildId && (u.job === 'idle' || !u.job)).sort(near).slice(0, 2); if (!vs.length) vs = mine.filter(u => !u.buildId).sort(near).slice(0, 1); }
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
  assign(t, ids, job, x, z, bid) {
    if (!Array.isArray(ids)) return 'no villagers'; let n = 0;
    const open = this.builds.filter(b => b.team === t && !b.dead && !b.done);
    for (const id of ids.slice(0, 60)) { const u = this.units.find(v => v.id === id && v.team === t && !v.dead && v.kind === 'gatherer'); if (!u) continue; n++; u.inside = null;
      if (job === 'build') { const b = (bid && open.find(o => o.id === bid)) || open.sort((a, c) => dist(u, a) - dist(u, c))[0]; if (b) u.buildId = b.id; continue; }
      if (job === 'move') { u.job = 'idle'; u.node = null; u.buildId = null; const k = n - 1; u.goTo = { x: +x + (k % 4) * 0.9 - 1.3, z: +z + Math.floor(k / 4) * 0.9 }; continue; }
      if (!JOBS.includes(job)) return 'no such job'; u.job = job; u.node = null; u.buildId = null; u.goTo = null;
      if (x != null && isFinite(+x)) { if (job === 'food' && bid) { const f = this.builds.find(b => b.id === bid && b.team === t && BUILDS[b.kind].farm && b.done); if (f && (!f.worker || !this.units.some(v => v.id === f.worker && !v.dead && v.node === f))) { u.node = f; f.worker = u.id; } } else { const ns = this.nodesFor(job).filter(m => this.amountOf(m) > 0).sort((a, c) => Math.hypot(a.x - x, a.z - z) - Math.hypot(c.x - x, c.z - z)); if (ns[0] && Math.hypot(ns[0].x - x, ns[0].z - z) < 8) u.node = ns[(n - 1) % Math.min(ns.length, job === 'wood' ? 4 : 1)]; } } }
    return n ? null : 'No villagers picked';
  }
  // players: send picked soldiers somewhere, or at an enemy (tid). They hold that spot afterwards and fight anything that comes near.
  command(t, ids, x, z, tid = null) {
    if (!Array.isArray(ids)) return 'no units'; x = +x; z = +z; if (!isFinite(x) || !isFinite(z)) return 'Pick a spot';
    const us = ids.slice(0, 80).map(id => this.units.find(v => v.id === id && v.team === t && !v.dead && !v.champ && v.kind !== 'gatherer' && !v.inside)).filter(Boolean); if (!us.length) return 'No soldiers picked';
    us.forEach((u, i) => { const ring = i === 0 ? 0 : 1 + Math.floor((i - 1) / 6), a = i * 1.05, rad = ring * 1.4; u.cmd = { x: x + Math.cos(a) * rad, z: z + Math.sin(a) * rad, tid }; u.hold = null; });
    this.emit({ type: 'command', team: t, x, z, tid }); return null;
  }
  stop(t, ids) { if (!Array.isArray(ids)) return null; for (const u of this.units) if (u.team === t && ids.includes(u.id) && !u.dead) { if (u.kind === 'gatherer') { u.job = 'idle'; u.node = null; u.buildId = null; u.goTo = null; } else { u.cmd = null; u.hold = { x: u.x, z: u.z }; } } return null; }
  // the town bell: villagers run inside the temple, towers and storehouses, which then shoot harder. Ring again to send them back.
  ringBell(t) { const T = this.teams[t]; T.bell = !T.bell; if (T.bell) T.bellRung = (T.bellRung || 0) + 1; this.emit({ type: 'bell', team: t, on: T.bell }); if (!T.bell) for (const u of this.units) if (u.team === t && u.inside) this.leave(u); return null; }
  leave(u) { const b = this.builds.find(x => x.id === u.inside); if (!b && this.units.some(v => v.id === u.inside)) return; u.inside = null; if (b) { const a = this.rand() * 6.28; u.x = b.x + Math.cos(a) * (b.r + 0.8); u.z = b.z + Math.sin(a) * (b.r + 0.8); } }
  garrisoned(b) { let n = 0; for (const u of this.units) if (u.inside === b.id) n++; return n; }
  shiftSplit(t, job) { const S = this.teams[t].split; const other = JOBS.filter(j => j !== job && S[j] > 0).sort((a, b) => S[b] - S[a])[0]; if (!other) return null; S[other]--; S[job]++; return null; }
  short(t, c) { const T = this.teams[t]; for (const k of ['food', 'wood', 'stone', 'gold', 'favor']) if ((c[k] || 0) > (T[k] || 0)) return 'Not enough ' + k; return 'Not enough'; }
  statsOf(kind) { return UNITS[kind] || BEASTS[kind] || CHAMPS[kind]; }
  spawn(team, kind, x, z, extra = {}) {
    const d = this.statsOf(kind); const u = { id: this.nextId++, team, kind, x, z, meat: d.meat || 0, prey: !!d.prey, fx: team === 1 ? -1 : 1, fz: 0, hp: Math.round(d.hp * (this.teams[team]?.mod?.unit[kind]?.hp || 1)), maxhp: Math.round(d.hp * (this.teams[team]?.mod?.unit[kind]?.hp || 1)), cd: 0, atkAnim: 0, hitT: 0, dead: false, deadT: 0, carry: 0, flying: !!d.flying, naval: !!d.naval, slow: 0, root: 0, stun: 0, lvl: 1, xp: 0, ...extra };
    this.units.push(u); this.emit({ type: 'spawn', id: u.id }); return u;
  }
  spawnChamp(t) { const T = this.teams[t]; const h = T.home; const u = this.spawn(t, T.champKind, h.x + (t ? -4 : 4), h.z, { champ: true, lvl: T.champLvl || 1, xp: T.champXp || 0 }); T.champ = u; this.levelStats(u); return u; }
  levelStats(u) { const d = CHAMPS[u.kind]; const m = 1 + (u.lvl - 1) * 0.12; const f = u.hp / u.maxhp || 1; u.maxhp = Math.round(d.hp * m * (this.teams[u.team]?.champMul || 1)); u.hp = Math.round(u.maxhp * f); u.atkMul = m; }
  // ---- upgrades ----
  um(u, k, base = 1) { const m = this.teams[u.team]?.mod?.unit[u.kind]; return m && m[k] != null ? m[k] : base; }
  bhpMul(t, kind) { const b = this.teams[t]?.mod?.bhp || {}; return (b.all || 1) * (b[kind] || 1); }
  gMul(t, job) { return this.teams[t]?.mod?.gather[job] || 1; }
  research(t, bid, id) {
    const T = this.teams[t], U = UPGRADES[id], b = this.builds.find(x => x.id === +bid); if (!U || !b || b.team !== t || b.dead) return 'Pick one of your buildings';
    if (b.kind !== U.b) return 'Research that at a ' + BUILDS[U.b].name; if (!b.done) return 'Finish building it first'; if (T.ups[id]) return 'Already done';
    if (U.need && !T.ups[U.need]) return 'Needs ' + UPGRADES[U.need].name + ' first'; if (U.age > T.age) return 'Needs ' + AGES[U.age - 1].name;
    if (this.builds.some(x => x.team === t && x.res && x.res.id === id)) return 'Already researching'; if (b.res) return 'This building is busy researching';
    if (!this.canAfford(t, U.cost)) return this.short(t, U.cost); this.pay(t, U.cost); b.res = { id, t: 0 }; return null;
  }
  applyUp(t, id) {
    const T = this.teams[t], U = UPGRADES[id], M = T.mod; T.ups[id] = 1;
    if (U.eff) for (const k of U.units) { const m = M.unit[k] ||= {}; for (const [e, v] of Object.entries(U.eff)) m[e] = e === 'armor' || e === 'range' ? (m[e] || 0) + v : (m[e] || 1) * v;
      if (U.eff.hp) for (const u of this.units) if (u.team === t && u.kind === k && !u.dead) { u.maxhp = Math.round(u.maxhp * U.eff.hp); u.hp = Math.round(u.hp * U.eff.hp); } }
    if (U.gather) for (const [j, v] of Object.entries(U.gather)) M.gather[j] = (M.gather[j] || 1) * v;
    if (U.wall) M.wall = Math.max(M.wall || 1, U.wall); if (U.carry) M.carry += U.carry; if (U.shoot) for (const [k, v] of Object.entries(U.shoot)) M.shoot[k] = (M.shoot[k] || 1) * v;
    if (U.bhp) { for (const [k, v] of Object.entries(U.bhp)) M.bhp[k] = (M.bhp[k] || 1) * v; for (const b of this.builds) if (b.team === t && !b.dead && (U.bhp.all || U.bhp[b.kind])) { const v = (U.bhp.all || 1) * (U.bhp[b.kind] || 1); b.maxhp = Math.round(b.maxhp * v); b.hp = Math.round(b.hp * v); } }
    this.emit({ type: 'researched', team: t, id });
  }
  stat(u, k) { const d = this.statsOf(u.kind); let v = d[k]; if (k === 'speed') { const wk = this.weather?.k; if (wk === 'rain' && d.naval) v *= 0.75; else if (wk === 'snow' && !d.naval && !d.flying) v *= 0.9; } if (k === 'atk' && this._night && (d.night || this.teams[u.team]?.god === 'hollow')) v *= 1.2; if (k === 'atk' || k === 'speed') v *= this.um(u, k); if (k === 'range') v = (v || 1) + this.um(u, 'range', 0); if (k === 'atk') v *= (u.atkMul || 1) * (this.teams[u.team]?.warcry > 0 ? 1.3 : 1) * (u.vet || 1); if (k === 'speed') { v *= u.slow > 0 ? 0.5 : 1; if (this.teams[u.team]?.warcry > 0) v *= 1.25; } return v; }
  pop(t) { let n = 0; for (const u of this.units) if (u.team === t && !u.dead && !u.champ && u.summon == null && !u.tamed) n += UNITS[u.kind]?.pop || 1; for (const b of this.builds) if (b.team === t && !b.dead) for (const k of b.queue) n += UNITS[k].pop; return n; }
  popCap(t) { let houses = 0; for (const b of this.builds) if (b.team === t && !b.dead && b.done && b.kind === 'house') houses++; return Math.min(AGES[this.teams[t].age - 1].pop, 10 + houses * BUILDS.house.pop); }
  canAfford(t, c) { const T = this.teams[t]; return (c.gold || 0) <= T.gold && (c.favor || 0) <= T.favor && (c.wood || 0) <= T.wood && (c.food || 0) <= T.food && (c.stone || 0) <= (T.stone || 0); }
  pay(t, c) { const T = this.teams[t]; for (const k of ['gold', 'wood', 'stone', 'food', 'favor']) T[k] -= c[k] || 0; }
  // ---------- player actions ----------
  trainerFor(t, kind) { const list = this.builds.filter(b => b.team === t && !b.dead && b.done && BUILDS[b.kind].trains?.includes(kind)); return list.sort((a, b) => a.queue.length - b.queue.length)[0] || null; }
  train(t, kind) {
    const T = this.teams[t], d = UNITS[kind]; if (!d) return 'no such unit';
    const tm = this.trainerFor(t, kind); if (!tm) { const need = Object.entries(BUILDS).find(([, b]) => b.trains?.includes(kind)); return 'Build a ' + (need ? need[1].name : 'building') + ' first'; }
    if (d.minor && !(T.minors || []).includes(d.minor)) return 'Needs the blessing of ' + MINORS[d.minor].name; if (d.god && d.god !== T.god) return 'Only ' + GODS[d.god].name + '\'s side can call this avatar'; if (d.cls === 'avatar' && this.time < AVATAR_TIME) return 'The gods walk the earth after ' + (AVATAR_TIME / 60) + ' minutes'; if (d.cls === 'avatar' && T.avatarUsed) return 'Your god has already walked the earth this match'; if (d.age > T.age) return 'Needs ' + AGES[d.age - 1].name; if (!this.canAfford(t, d.cost)) return this.short(t, d.cost);
    if (this.pop(t) + d.pop > this.popCap(t)) return this.popCap(t) < AGES[T.age - 1].pop ? 'No room. Build a House.' : 'No room. Reach the next age for more.';
    if (d.max && this.units.filter(u => u.team === t && u.kind === kind && !u.dead).length + this.builds.reduce((n, b) => n + (b.team === t ? b.queue.filter(k => k === kind).length : 0), 0) >= d.max) return 'Only one at a time';
    if (tm.queue.length >= 6) return 'Queue full';
    this.pay(t, d.cost); tm.queue.push(kind); if (d.cls === 'avatar') T.avatarUsed = true; return null;
  }
  // the next age: pick one of the two lesser gods your god offers for it
  ageUp(t, minor) { const T = this.teams[t]; const A = AGES[T.age]; if (!A || T.ageT > 0) return 'Already at the top age'; const opts = GODS[T.god].minors?.[T.age - 1] || []; if (!minor || !opts.includes(minor)) minor = opts[0]; if (!this.canAfford(t, A.cost)) return this.short(t, A.cost); this.pay(t, A.cost); T.ageT = A.time; T.nextMinor = minor; return null; }
  powersOf(t) { const T = this.teams[t]; return [GODS[T.god].powers[0], ...(T.minors || []).map(m => MINORS[m].power)]; }
  blessing(t, m) { const T = this.teams[t], P = MINORS[m]?.perk, M = T.mod; if (!P) return; (T.minors ||= []).push(m);
    if (P.units) for (const k of P.units) { const mm = M.unit[k] ||= {}; for (const [e, v] of Object.entries(P.eff)) mm[e] = (mm[e] || 1) * v; if (P.eff.hp) for (const u of this.units) if (u.team === t && u.kind === k && !u.dead) { u.maxhp = Math.round(u.maxhp * P.eff.hp); u.hp = Math.round(u.hp * P.eff.hp); } }
    if (P.gather) for (const [j, v] of Object.entries(P.gather)) M.gather[j] = (M.gather[j] || 1) * v; if (P.shoot) for (const [k, v] of Object.entries(P.shoot)) M.shoot[k] = (M.shoot[k] || 1) * v;
    if (P.champ) { T.champMul = (T.champMul || 1) * P.champ; const c = T.champ; if (c && !c.dead) { c.maxhp = Math.round(c.maxhp * P.champ); c.hp = Math.round(c.hp * P.champ); } }
    this.emit({ type: 'minor', team: t, m }); }
  setOrder(t, o) { for (const u of this.units) if (u.team === t) { u.cmd = null; u.hold = null; } if (this.teams[t].order === o) return; this.teams[t].order = o; this.emit({ type: 'order', team: t, o }); }
  cast(t, key, x, z) {
    const T = this.teams[t], P = POWERS[key]; if (!P || !this.powersOf(t).includes(key)) return 'Your gods do not grant that power';
    if ((T.cds[key] || 0) > 0) return 'Recharging'; if (T.favor < P.favor) return 'Not enough favor';
    T.favor -= P.favor; T.cds[key] = P.cd; T.powersCast++; this.emit({ type: 'power', team: t, key, x, z });
    const foes = (r) => this.units.filter(u => !u.dead && u.team !== t && Math.hypot(u.x - x, u.z - z) < r);
    const friends = (r) => this.units.filter(u => !u.dead && u.team === t && Math.hypot(u.x - x, u.z - z) < r);
    switch (key) {
      case 'bolt': for (const u of foes(P.r)) this.damage(u, 140, null, t); for (const b of this.builds) if (b.team !== t && Math.hypot(b.x - x, b.z - z) < P.r + b.r) this.damage(b, 120, null, t); break;
      case 'gale': for (const u of foes(P.r)) { const dx = u.x - x, dz = u.z - z, l = Math.hypot(dx, dz) || 1; u.x += dx / l * 4; u.z += dz / l * 4; u.slow = 6; u.stun = 0.8; this.clamp(u); this.unstick(u); this.damage(u, 30, null, t); } break;
      case 'tempest': this.fx.push({ kind: 'tempest', team: t, x, z, r: P.r, t: 7, tick: 0 }); break;
      case 'tide': for (const u of foes(P.r)) { const dx = u.x - x, dz = u.z - z, l = Math.hypot(dx, dz) || 1; u.x += dx / l * 3; u.z += dz / l * 3; u.stun = 0.6; this.clamp(u); this.unstick(u); this.damage(u, u.naval ? 120 : 35, null, t); } break;
      case 'whirl': for (const u of foes(P.r)) { if (u.naval || this.wetAt(u.x, u.z)) { u.root = 5; this.damage(u, 160, null, t); } else { u.slow = 6; this.damage(u, 25, null, t); } } this.fx.push({ kind: 'whirl', x, z, r: P.r, t: 5 }); break;
      case 'kraken': { const p = this.nearestOpen(x, z, true, 12); if (!p || this.wetAt(p[0], p[1]) !== 2) { T.favor += P.favor; T.cds[key] = 0; T.powersCast--; return 'Cast it on or near deep water'; } this.spawn(t, 'leviathan', p[0], p[1], { summon: 60, hunt: true }); break; }
      case 'plague': for (const u of foes(P.r)) { this.damage(u, 90, null, t); u.slow = 6; } for (const b of this.builds) if (b.team !== t && Math.hypot(b.x - x, b.z - z) < P.r + b.r) this.damage(b, 60, null, t); break;
      case 'shadows': for (let i = 0; i < 3; i++) { const p = this.nearestOpen(x + i - 1, z, false, 6) || [x, z]; this.spawn(t, 'minotaur', p[0], p[1], { summon: 35 }); } break;
      case 'eclipse': for (const u of foes(P.r)) { u.stun = 2.5; this.damage(u, 60, null, t); } for (const u of friends(P.r)) u.hp = Math.min(u.maxhp, u.hp + u.maxhp * 0.3); break;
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
    if (v.dead || v.hp <= 0) return; let a = amt; if (!v.isBuild) { const arm = (this.statsOf(v.kind).armor || 0) + this.um(v, 'armor', 0); a = Math.max(amt * 0.25, amt - arm * 2); } else if (src && UNITS[src.kind]?.siege) a *= UNITS[src.kind].siege;
    if (src && !v.isBuild) { const m = COUNTER[this.statsOf(src.kind).cls]?.[this.statsOf(v.kind).cls]; if (m) a *= m; if (v.prey && src.kind === 'gatherer') a *= 3; }
    v.hp -= a; v.hitT = 0.25; if (src && !v.isBuild && v.team === 2) { v.target = src; v.enraged = 5; }
    this.emit({ type: 'hit', x: v.x, z: v.z, b: !!v.isBuild, team: v.team, by: src ? src.team : team }); if (v.isBuild && v.kind === 'temple' && v.hp > 0 && v.hp < v.maxhp * 0.2) this.emit({ type: 'finale', x: v.x, z: v.z, team: v.team, left: v.hp / v.maxhp });
    if (v.hp <= 0) {
      v.hp = 0; const kt = src ? src.team : team;
      if (v.isBuild) { v.dead = true; for (const g of this.units) if (g.inside === v.id) this.leave(g); this.emit({ type: 'wreck', id: v.id, x: v.x, z: v.z, kind: v.kind }); if (v.kind === 'temple') this.finish(1 - v.team, 'temple'); if (kt === 0 || kt === 1) this.teams[kt].favor += v.kind === 'temple' ? 0 : 25; return; }
      v.dead = true; v.deadT = 0; this.emit({ type: 'death', id: v.id, x: v.x, z: v.z, champ: !!v.champ }); if (UNITS[v.kind]?.carry) for (const c of this.units) if (c.inside === v.id && !c.dead) { c.dead = true; c.deadT = 9; c.inside = null; }
      if ((kt === 0 || kt === 1) && !v.prey) { if (v.team !== 2) { this.teams[kt].kills++; this.teams[kt].favor += v.champ ? 20 : (UNITS[v.kind]?.myth ? 8 : 2); } else this.teams[kt].gold += 60; if (src && src.champ) this.gainXp(src, v.champ ? 120 : v.team === 2 ? 50 : 25); }
      if (v.team === 0 || v.team === 1) { this.teams[v.team].lost++; if (v.naval) this.teams[v.team].shipsLost = (this.teams[v.team].shipsLost || 0) + 1; if (v.kind === 'gatherer') this.teams[v.team].lostV = (this.teams[v.team].lostV || 0) + 1; }
      if (v.champ) { const T = this.teams[v.team]; T.champRespawn = 10 + v.lvl * 2; T.champLvl = v.lvl; T.champXp = v.xp; }
    }
  }
  gainXp(c, n) { c.xp += n; const need = 100 + c.lvl * 60; if (c.xp >= need && c.lvl < 10) { c.xp -= need; c.lvl++; this.levelStats(c); c.hp = Math.min(c.maxhp, c.hp + c.maxhp * 0.3); this.emit({ type: 'level', id: c.id, lvl: c.lvl, team: c.team }); } }
  reviveChamp(t, x, z) { const T = this.teams[t]; const old = T.champ; if (old) this.units = this.units.filter(u => u !== old); const c = this.spawnChamp(t); if (x != null) { c.x = x; c.z = z; } this.emit({ type: 'revive', team: t, id: c.id }); }
  isNight() { return (this.time % DAY_LEN) / DAY_LEN > 0.62; }
  sightMul() { return (this.isNight() ? 0.7 : 1) * (this.weather?.k === 'fog' ? 0.7 : 1); }
  stepWorld(dt) {
    const wasNight = this._night, night = this.isNight(); if (wasNight !== night) { this._night = night; if (wasNight !== undefined) this.emit({ type: 'daynight', night }); }
    const Wt = this.weather; Wt.t -= dt; if (Wt.t <= 0) { const cold = ['snow', 'taiga', 'highlands'].includes(this.biome), dry = ['desert', 'savanna'].includes(this.biome); const pool = Wt.k !== 'clear' ? ['clear'] : dry ? ['clear', 'fog'] : cold ? ['snow', 'fog', 'clear'] : ['rain', 'fog', 'clear']; Wt.k = pool[Math.floor(this.rand() * pool.length)]; Wt.t = Wt.k === 'clear' ? 120 + this.rand() * 90 : 50 + this.rand() * 40; this.emit({ type: 'weather', k: Wt.k }); }
    // relics
    for (const r of this.relics) { if (r.home >= 0) continue; const c = r.carrier != null && this.units.find(u => u.id === r.carrier); if (c && !c.dead) { r.x = c.x; r.z = c.z; const tp = this.teams[c.team]?.temple; if (tp && !tp.dead && Math.hypot(tp.x - c.x, tp.z - c.z) < tp.r + 2.2) { r.home = c.team; r.carrier = null; c.relic = null; this.relicBonus(c.team, r.kind); this.emit({ type: 'relic', team: c.team, kind: r.kind, x: tp.x, z: tp.z }); } continue; } if (r.carrier != null) { r.carrier = null; this.emit({ type: 'relicDrop', x: r.x, z: r.z }); }
      for (const u of this.near(r.x, r.z, 1.6)) if (u.champ && !u.dead && u.relic == null && u.team < 2 && Math.hypot(u.x - r.x, u.z - r.z) < 1.5) { r.carrier = u.id; u.relic = r.id; this.emit({ type: 'relicPick', team: u.team, kind: r.kind, x: r.x, z: r.z }); break; } }
    for (const T of this.teams) if (T.relicFavor) T.favor = Math.min(200, T.favor + T.relicFavor * dt);
    // wonders
    for (const b of this.builds) if (b.kind === 'wonder' && !b.dead && b.done) { if (b.wt == null) { b.wt = 0; this.emit({ type: 'wonder', team: b.team, id: b.id }); } b.wt += dt; if (b.wt >= 180) this.finish(b.team, 'wonder'); }
  }
  relicBonus(t, k) { const T = this.teams[t], R = RELICS[k], M = T.mod; T.relicN = (T.relicN || 0) + 1; if (R.gather) for (const [j, v] of Object.entries(R.gather)) M.gather[j] = (M.gather[j] || 1) * v; if (R.favor) T.relicFavor = (T.relicFavor || 0) + R.favor; if (R.units) for (const k2 of R.units) { const mm = M.unit[k2] ||= {}; for (const [e, v] of Object.entries(R.eff)) mm[e] = (mm[e] || 1) * v; } if (R.myth) for (const [k2, d] of Object.entries(UNITS)) if (d.cls === 'myth') { const mm = M.unit[k2] ||= {}; mm.hp = (mm.hp || 1) * R.myth; } }
  finish(winner, why) { if (this.over) return; this.over = { winner, why }; this.emit({ type: 'over', winner, why }); }
  // a coarse grid of units so nearby lookups don't scan the whole map (big armies stay smooth on phones)
  buildGrid() { const C = 4, cols = Math.ceil(this.W / C) + 1; this.gC = C; this.gCols = cols; const g = this.grid = new Map(); for (const u of this.units) { if (u.dead || u.inside) continue; const k = Math.floor(u.z / C) * cols + Math.floor(u.x / C); let a = g.get(k); if (!a) g.set(k, a = []); a.push(u); } }
  near(x, z, r) { const C = this.gC, cols = this.gCols, out = []; if (!this.grid) return this.units; const x0 = Math.floor((x - r) / C), x1 = Math.floor((x + r) / C), z0 = Math.floor((z - r) / C), z1 = Math.floor((z + r) / C); for (let gz = z0; gz <= z1; gz++) for (let gx = x0; gx <= x1; gx++) { const a = this.grid.get(gz * cols + gx); if (a) for (const u of a) out.push(u); } return out; }
  clamp(u) { u.x = Math.max(1, Math.min(this.W - 1, u.x)); u.z = Math.max(1, Math.min(this.H - 1, u.z)); }
  enemiesNear(u, r, withBuild = true) { let best = null, bd = r; for (const v of this.near(u.x, u.z, r)) { if (v.dead || v.prey || v.team === u.team || (u.team !== 2 && v.team === 2 && !(v.enraged > 0 && v.target === u)) || (u.team === 2 && v.team === 2)) continue; if (v.flying && !this.statsOf(u.kind).ranged && !u.flying && !u.champ) continue; const d = dist(u, v); if (v.naval !== u.naval && !u.flying && !v.flying) { const ud = this.statsOf(u.kind); if (!ud.ranged || d > this.stat(u, 'range') + 1.5) continue; } if (d < bd) { bd = d; best = v; } } if (!best && withBuild && u.team !== 2) for (const b of this.builds) { if (b.dead || b.team === u.team) continue; const d = dist(u, b) - b.r; if (u.naval && d > this.stat(u, 'range') + 0.5) continue; if (d < bd) { bd = d; best = b; } } return best; }
  // where a Dock's ships come out and drop off: the nearest deep water cell
  dockWater(x, z) { let best = null, bd = 1e9; for (let dz = -6; dz <= 6; dz++) for (let dx = -6; dx <= 6; dx++) { const px = Math.floor(x) + dx + 0.5, pz = Math.floor(z) + dz + 0.5; if (this.wetAt(px, pz) !== 2) continue; const d = Math.hypot(px - x, pz - z); if (d < bd) { bd = d; best = { x: px, z: pz }; } } return best; }
  // ---------- ships and sea monsters ----------
  navalStep(u, dt) {
    const T = this.teams[u.team], d = UNITS[u.kind];
    if (d.fisher) return this.fishStep(u, T, dt);
    if (u.cmd && !u.cmd.tid) { if (this.moveTo(u, u.cmd.x, u.cmd.z, dt, 0.8)) { u.hold = { x: u.x, z: u.z }; u.cmd = null; } return; }
    if (d.carry) return; // transports wait where they are sent
    let tgt = null; if (u.cmd && u.cmd.tid) { tgt = this.units.find(w => w.id === u.cmd.tid) || this.builds.find(b => b.id === u.cmd.tid); if (!tgt || tgt.dead) { u.cmd = null; tgt = null; } }
    if (!tgt) tgt = this.enemiesNear(u, (d.range || 1) + 5);
    if (tgt) return this.attack(u, tgt, dt);
    // no orders: hunt the enemy fleet and docks when the side attacks, else guard your own docks
    const foes = this.units.filter(v => !v.dead && v.naval && v.team !== u.team && v.team !== 2); const docks = this.builds.filter(b => !b.dead && b.kind === 'dock' && b.team !== u.team);
    const goal = (u.hunt || T.navyHunt || T.order === 'attack') ? [...foes, ...docks].sort((a, b) => dist(a, u) - dist(b, u))[0] : null;
    if (goal) { this.moveTo(u, goal.x, goal.z, dt, (d.range || 1) * 0.8); return; }
    const home = u.hold || this.builds.find(b => !b.dead && b.kind === 'dock' && b.team === u.team)?.water; if (home) this.moveTo(u, home.x, home.z, dt, 2.5);
  }
  fishStep(u, T, dt) {
    const cap = 15 + (T.mod.carry || 0);
    if (u.cmd) { if (this.moveTo(u, u.cmd.x, u.cmd.z, dt, 0.8)) u.cmd = null; else return; }
    if (u.carry >= cap || (u.carry > 0 && (!u.node || u.node.food <= 0) && !this.fish.some(f => f.food > 0))) { let best = null, bd = 1e9; for (const b of this.builds) { if (b.team !== u.team || b.dead || !b.done || b.kind !== 'dock' || !b.water) continue; const dd = dist(u, b.water); if (dd < bd) { bd = dd; best = b; } } if (!best) return; if (this.moveTo(u, best.water.x, best.water.z, dt, 1.5)) { T.food += Math.floor(u.carry); this.emit({ type: 'drop', id: u.id, team: u.team, res: 'food', n: Math.floor(u.carry) }); u.carry = 0; u.carryType = null; } return; }
    if (!u.node || u.node.food <= 0) { u.node = null; let bd = 1e9; for (const f of this.fish) { if (f.food <= 0) continue; const crowd = this.units.filter(v => v !== u && v.node === f && !v.dead).length; const dd = dist(u, f) + crowd * 8; if (dd < bd) { bd = dd; u.node = f; } } if (!u.node) return; }
    if (this.moveTo(u, u.node.x, u.node.z, dt, 1.6)) { const g = Math.min(u.node.food, dt * 0.75 * this.gMul(u.team, 'fish')); u.node.food -= g; u.carry += g; u.carryType = 'food'; u.work = 0.3; u.fx = Math.cos(this.time + u.id); u.fz = Math.sin(this.time + u.id); }
  }
  // load chosen troops or villagers onto a transport: they walk to the shore and climb on
  load(t, shipId, ids) { const ship = this.units.find(v => v.id === +shipId && v.team === t && !v.dead && UNITS[v.kind]?.carry); if (!ship) return 'Pick one of your Transport Ships'; if (!Array.isArray(ids) || !ids.length) return 'Pick troops or villagers first, then tap Load';
    let room = UNITS[ship.kind].carry - this.units.filter(v => v.inside === ship.id && !v.dead).length, n = 0; for (const id of ids.slice(0, 40)) { if (room <= 0) break; const v = this.units.find(w => w.id === id && w.team === t && !w.dead && !w.naval && !w.champ && !w.flying && !w.inside); if (!v) continue; v.board = ship.id; v.cmd = null; v.hold = null; v.goTo = null; room--; n++; }
    return n ? null : (room <= 0 ? 'The ship is full' : 'Pick troops or villagers to load'); }
  boardStep(u, dt) { const ship = this.units.find(v => v.id === u.board && !v.dead); if (!ship || this.units.filter(v => v.inside === ship.id && !v.dead).length >= UNITS[ship.kind].carry) { u.board = null; return; }
    this.moveTo(u, ship.x, ship.z, dt, 0.5); if (dist(u, ship) < 3.4) { u.inside = ship.id; u.board = null; u.carry = 0; this.emit({ type: 'board', id: u.id, ship: ship.id }); } }
  unload(t, shipId) { const ship = this.units.find(v => v.id === +shipId && v.team === t && !v.dead && UNITS[v.kind]?.carry); if (!ship) return 'Pick one of your Transport Ships'; const cargo = this.units.filter(v => v.inside === ship.id && !v.dead); if (!cargo.length) return 'The ship is empty';
    const spots = []; for (let r = 1; r <= 5 && spots.length < cargo.length; r++) for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue; const px = Math.floor(ship.x) + dx + 0.5, pz = Math.floor(ship.z) + dz + 0.5; if (this.wetAt(px, pz) === 0 && px > 1 && pz > 1 && px < this.W - 1 && pz < this.H - 1) spots.push([px, pz]); }
    if (!spots.length) return 'Sail right next to land first'; cargo.forEach((v, i) => { const [px, pz] = spots[i % spots.length]; v.inside = null; v.x = px + (i / spots.length | 0) * 0.3; v.z = pz; v.hold = { x: v.x, z: v.z }; }); this.emit({ type: 'unload', id: ship.id, n: cargo.length }); this.teams[t].unloads = (this.teams[t].unloads || 0) + 1; return null; }
  moveTo(u, x, z, dt, stop = 0.2) { if (u.root > 0 || u.stun > 0) return true; const l = Math.hypot(x - u.x, z - u.z); if (l < stop) return true;
    // stuck on a corner or in a crowd: find a new way round and step aside
    const pg = u.prog ||= { x: u.x, z: u.z, t: 0 }; pg.t += dt; if (pg.t > 1.4) { if (Math.hypot(u.x - pg.x, u.z - pg.z) < 0.3 && l > stop + 0.6) { u.path = null; u.pathT = 0; u.losT = 0; const sx = -(z - u.z) / (l || 1), sz = (x - u.x) / (l || 1), k = this.rand() < 0.5 ? 0.45 : -0.45; const nx = u.x + sx * k, nz = u.z + sz * k; if (this.passable(nx, nz, !!u.naval)) { u.x = nx; u.z = nz; } } pg.x = u.x; pg.z = u.z; pg.t = 0; }
    let tx = x, tz = z; const nav = !!u.naval, water = !u.flying, tm = u.team === 2 ? null : u.team;
    if (water) {
      const gk = this.cellOf(x, z); if (u.losGoal !== gk || (u.losT = (u.losT || 0) - dt) <= 0) { u.losGoal = gk; u.losT = 0.4; u.losOK = this.lineOK(u.x, u.z, x, z, nav, tm); }
      if (!u.losOK) {
        u.pathT = (u.pathT || 0) - dt; const moved = u.pathGoal == null || Math.max(Math.abs(u.pathGoal % this.W - gk % this.W), Math.abs(((u.pathGoal / this.W) | 0) - ((gk / this.W) | 0))) > 2; if ((!u.path && (u.pathT <= 0 || moved)) || (u.path && (moved || u.pathT <= 0))) { u.path = this.findPath(u.x, u.z, x, z, nav, tm); u.pathGoal = gk; u.pathT = u.path ? 4 : 2; u.pathI = 0; }
        if (!u.path) return l < stop + 3; // nowhere to go: the spot can't be reached on foot (or by boat)
        while (u.pathI < u.path.length - 1 && (Math.hypot(u.path[u.pathI][0] - u.x, u.path[u.pathI][1] - u.z) < 0.5 || this.lineOK(u.x, u.z, u.path[u.pathI + 1][0], u.path[u.pathI + 1][1], nav, tm))) u.pathI++;
        [tx, tz] = u.path[u.pathI]; if (u.pathI === u.path.length - 1 && Math.hypot(tx - u.x, tz - u.z) < Math.max(stop, 0.4)) return true;
      } else u.path = null;
    }
    const dx = tx - u.x, dz = tz - u.z, d = Math.hypot(dx, dz) || 1e-6; const s = Math.min(d, this.stat(u, 'speed') * dt); let nx = u.x + dx / d * s, nz = u.z + dz / d * s;
    if (water && !this.passable(nx, nz, nav)) { if (this.passable(nx, u.z, nav)) nz = u.z; else if (this.passable(u.x, nz, nav)) nx = u.x; else { nx = u.x; nz = u.z; } }
    u.x = nx; u.z = nz; u.fx = dx / d; u.fz = dz / d; this.clamp(u); return false; }
  attack(u, v, dt) {
    const d = this.statsOf(u.kind); const reach = this.stat(u, 'range') + (v.isBuild ? v.r : 0.3);
    const dd = dist(u, v); if (dd > reach) { this.moveTo(u, v.x, v.z, dt, reach * 0.9); return; }
    u.fx = (v.x - u.x) / (dd || 1); u.fz = (v.z - u.z) / (dd || 1); if (u.cd > 0 || u.stun > 0) return;
    u.cd = d.rate / (this.teams[u.team]?.warcry > 0 ? 1.3 : 1); u.atkAnim = 0.3;
    if (d.burns) { const a = this.stat(u, 'atk'); for (const w of this.near(u.x, u.z, d.burns + 1)) if (!w.dead && w.team !== u.team && this.statsOf(w.kind)?.naval && dist(w, u) < d.burns) this.damage(w, a, u, u.team); for (const b of this.builds) if (!b.dead && b.team !== u.team && dist(b, u) < d.burns + b.r) this.damage(b, a * 0.6, u, u.team); this.emit({ type: 'burn', x: u.x, z: u.z }); this.damage(u, 10, null, u.team); return; }
    if (d.heals) { const hurt = this.units.filter(a => !a.dead && a.team === u.team && a !== u && a.hp < a.maxhp && dist(a, u) < d.range).sort((a, b) => a.hp / a.maxhp - b.hp / b.maxhp)[0]; if (hurt) { hurt.hp = Math.min(hurt.maxhp, hurt.hp + 30 * this.um(u, 'heal')); this.emit({ type: 'heal', x: hurt.x, z: hurt.z }); return; } }
    if (d.ranged) { this.emit({ type: 'shot', from: u.id, x1: u.x, z1: u.z, x2: v.x, z2: v.z, k: d.ranged, fly: u.flying }); }
    this.damage(v, this.stat(u, 'atk'), u, u.team);
  }
  // ---------- per-step ----------
  step(dt) {
    this.stepWorld(dt);
    if (this.over) return; this.time += dt;
    this.buildGrid();
    this.ecoT = (this.ecoT || 0) - dt; if (this.ecoT <= 0) { this.ecoT = 0.5; for (const T of this.teams) this.rebalance(T.id); }
    for (const T of this.teams) {
      for (const k in T.cds) T.cds[k] = Math.max(0, T.cds[k] - dt); if (T.warcry > 0) T.warcry -= dt;
      if (T.ageT > 0) { T.ageT -= dt; if (T.ageT <= 0) { T.age++; T.ageT = 0; this.emit({ type: 'age', team: T.id, age: T.age }); if (T.nextMinor) { this.blessing(T.id, T.nextMinor); T.nextMinor = null; } } }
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
        if (builders) { const add = dt / BUILDS[b.kind].time * Math.pow(builders, 0.7); b.prog = Math.min(1, b.prog + add); b.hp = Math.min(b.maxhp, b.hp + add * b.maxhp * 0.9); if (b.prog >= 1) { b.done = true; b.hp = Math.max(b.hp, b.maxhp * 0.98); for (const v of this.units) if (v.buildId === b.id) { v.buildId = null; if (BUILDS[b.kind].farm && (v.job === 'idle' || !v.job) && !b.worker) { v.job = 'food'; v.node = b; b.worker = v.id; } } this.emit({ type: 'built', id: b.id, team: b.team, kind: b.kind, x: b.x, z: b.z }); } }
        continue;
      }
      if (b.res) { b.res.t += dt; if (b.res.t >= UPGRADES[b.res.id].time) { const id = b.res.id; b.res = null; this.applyUp(b.team, id); } }
      if (b.queue.length) { b.trainT += dt; const k = b.queue[0]; const need = (k === 'gatherer' ? 3.5 : 4) + (UNITS[k].pop - 1) * 3 + (UNITS[k].myth ? 4 : 0); if (b.trainT >= need) { b.trainT = 0; b.queue.shift(); if (UNITS[k].naval && b.water) { const nu = this.spawn(b.team, k, b.water.x + (this.rand() - 0.5), b.water.z + (this.rand() - 0.5)); this.emit({ type: 'trained', team: b.team, kind: k, id: nu.id }); continue; } const dx = this.W / 2 - b.x, dz = this.H / 2 - b.z, l = Math.hypot(dx, dz) || 1; this.spawn(b.team, k, b.x + dx / l * (b.r + 1.2) + (this.rand() - 0.5) * 2, b.z + dz / l * (b.r + 1.2) + (this.rand() - 0.5) * 2); } }
      // towers and the temple shoot
      const shoots = BUILDS[b.kind].shoots; if (!shoots) continue;
      const BD = BUILDS[b.kind]; b.cd -= dt; const range = BD.range || (b.kind === 'temple' ? 8 : 9); if (b.cd <= 0) { let tgt = null, bd = range; for (const u of this.near(b.x, b.z, range)) { if (u.dead || u.team === b.team || u.team === 2 || u.inside) continue; const d = dist(u, b); if (d < bd) { bd = d; tgt = u; } } if (tgt) { b.cd = BD.rate || 1.2; this.emit({ type: 'shot', x1: b.x, z1: b.z, x2: tgt.x, z2: tgt.z, k: BD.arrows ? 'arrow' : 'tower', y: b.kind === 'tower' || b.kind === 'archer' ? 4.5 : 3 }); this.damage(tgt, shoots * (this.teams[b.team].mod.shoot[b.kind] || 1) * (1 + this.garrisoned(b) * 0.3), null, b.team); } else b.cd = 0.3; }
    }
    for (const f of this.fx) { f.t -= dt; if (f.kind === 'tempest') { f.tick -= dt; if (f.tick <= 0) { f.tick = 0.8; const x = f.x + (this.rand() - 0.5) * f.r * 1.6, z = f.z + (this.rand() - 0.5) * f.r * 1.6; this.emit({ type: 'strike', x, z }); for (const u of this.units) if (!u.dead && u.team !== f.team && Math.hypot(u.x - x, u.z - z) < 2.2) this.damage(u, 70, null, f.team); for (const b of this.builds) if (!b.dead && b.team !== f.team && Math.hypot(b.x - x, b.z - z) < 2 + b.r) this.damage(b, 60, null, f.team); } } }
    this.fx = this.fx.filter(f => f.t > 0);
    for (const u of this.units) {
      if (u.dead) { u.deadT += dt; continue; }
      u.cd -= dt; u.atkAnim -= dt; u.hitT -= dt; u.slow -= dt; u.root -= dt; u.stun -= dt; if (u.enraged > 0) u.enraged -= dt; if (u.abCd > 0) u.abCd -= dt; if (u.dashCd > 0) u.dashCd -= dt;
      if (u.summon != null) { u.summon -= dt; if (u.summon <= 0) { u.dead = true; u.deadT = 0; this.emit({ type: 'death', id: u.id, x: u.x, z: u.z }); continue; } }
      if (u.inside) continue; if (u.board) { this.boardStep(u, dt); continue; } if (u.naval && !u.champ) { this.navalStep(u, dt); continue; } if (u.champ) this.champStep(u, dt); else if (u.prey) this.preyStep(u, dt); else if (u.team === 2) this.beastStep(u, dt); else if (u.kind === 'gatherer') this.gatherStep(u, dt); else this.armyStep(u, dt);
    }
    // keep units from stacking: light separation
    const alive = this.units.filter(u => !u.dead); if (this.hasWater) for (const u of alive) { u.ox = u.x; u.oz = u.z; }
    for (const a of alive) for (const b of this.near(a.x, a.z, 0.9)) { if (b.id <= a.id || b.dead || a.flying !== b.flying) continue; const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), m = 0.9; if (d > 0 && d < m) { const p = (m - d) / 2 * (a.team === b.team ? 0.45 : 1); /* friends slide past each other; enemies hold their ground */ a.x -= dx / d * p; a.z -= dz / d * p; b.x += dx / d * p; b.z += dz / d * p; } }
    for (const b of this.builds) { if (b.dead || b.kind === 'farm') continue; for (const u of this.near(b.x, b.z, b.r + 0.5)) { if (b.gate && u.team === b.team) continue; const dx = u.x - b.x, dz = u.z - b.z, d = Math.hypot(dx, dz), m = b.r + 0.4; if (!u.dead && !u.flying && !u.naval && d < m && d > 0) { u.x = b.x + dx / d * m; u.z = b.z + dz / d * m; } } }
    if (this.hasWater) for (const u of alive) if (!u.flying && !u.inside && u.ox != null && !this.passable(u.x, u.z, u.naval)) { if (this.passable(u.ox, u.oz, u.naval)) { u.x = u.ox; u.z = u.oz; } else if (!u.naval) this.unstick(u); }
    this.units = this.units.filter(u => !(u.dead && u.deadT > 6 && !u.champ && !(u.prey && u.meat > 0)));
    if (this.time >= MATCH_TIME) { const a = this.teams[0].temple.hp / this.teams[0].temple.maxhp, b = this.teams[1].temple.hp / this.teams[1].temple.maxhp; this.finish(a === b ? (this.teams[0].kills >= this.teams[1].kills ? 0 : 1) : a > b ? 0 : 1, 'time'); }
  }
  champStep(u, dt) {
    const T = this.teams[u.team]; const inp = u.input || {}; u.input = null;
    if (inp.ai) return this.armyStep(u, dt, true);
    if (inp.mx || inp.mz) { const l = Math.hypot(inp.mx, inp.mz) || 1; if (u.root <= 0 && u.stun <= 0) { const s = this.stat(u, 'speed') * dt * Math.min(1, l); let nx = u.x + inp.mx / l * s, nz = u.z + inp.mz / l * s; if (this.hasWater && !this.passable(nx, nz, false)) { if (this.passable(nx, u.z, false)) nz = u.z; else if (this.passable(u.x, nz, false)) nx = u.x; else { nx = u.x; nz = u.z; } } u.x = nx; u.z = nz; u.fx = inp.mx / l; u.fz = inp.mz / l; this.clamp(u); } }
    if (inp.dash && !(u.dashCd > 0)) { u.dashCd = 4; const s = 5, ox = u.x, oz = u.z; u.x += u.fx * s; u.z += u.fz * s; this.clamp(u); if (this.hasWater && !this.passable(u.x, u.z, false)) { u.x = ox; u.z = oz; } this.emit({ type: 'dash', id: u.id }); }
    if (inp.attack && u.cd <= 0) { // swing at everything in a cone in front
      const d = CHAMPS[u.kind]; u.cd = d.rate; u.atkAnim = 0.3; let hit = 0;
      for (const v of this.units) { if (v.dead || v.team === u.team) continue; const dx = v.x - u.x, dz = v.z - u.z, dd = Math.hypot(dx, dz); if (dd > d.range + 0.6) continue; if (dd > 0.6 && (dx * u.fx + dz * u.fz) / dd < 0.2) continue; this.damage(v, this.stat(u, 'atk'), u, u.team); hit++; }
      for (const b of this.builds) { if (b.dead || b.team === u.team) continue; if (dist(u, b) - b.r < d.range) { this.damage(b, this.stat(u, 'atk') * 0.6, u, u.team); hit++; } }
      this.emit({ type: 'swing', id: u.id, hit });
    }
    if (inp.ability && !(u.abCd > 0)) this.ability(u);
  }
  ability(u) {
    const d = CHAMPS[u.kind]; const L = u.lvl || 1, rank = L >= 7 ? 3 : L >= 4 ? 2 : 1, pow = 1 + (L - 1) * 0.12, rad = 4 + (rank - 1) * 0.8;
    u.abCd = Math.max(7, 12 - (L - 1) * 0.5); u.atkAnim = 0.5; this.emit({ type: 'ability', id: u.id, ab: d.ability, x: u.x, z: u.z, rank, r: rad });
    const foes = this.units.filter(v => !v.dead && v.team !== u.team && v.team !== undefined && dist(u, v) < rad && !v.isBuild);
    if (d.ability === 'whirl') for (const v of foes) { this.damage(v, this.stat(u, 'atk') * 1.8 * pow, u, u.team); if (rank >= 2 && !v.dead) this.damage(v, this.stat(u, 'atk') * 0.6 * pow, u, u.team); if (rank >= 3) v.slow = 3; }
    if (d.ability === 'slam') for (const v of foes) { this.damage(v, this.stat(u, 'atk') * 1.2 * pow, u, u.team); v.stun = 1.3 + (rank - 1) * 0.5; }
    if (d.ability === 'warcry') { this.teams[u.team].warcry = 8 + (rank - 1) * 3; if (rank >= 3) for (const v of this.units) if (!v.dead && v.team === u.team && dist(u, v) < 8) v.hp = Math.min(v.maxhp, v.hp + v.maxhp * 0.2); }
    if (d.ability === 'surge') for (const v of foes) { const dx = v.x - u.x, dz = v.z - u.z, l = Math.hypot(dx, dz) || 1, k = 2.5 + rank; const ox = v.x, oz = v.z; v.x += dx / l * k; v.z += dz / l * k; this.clamp(v); if (!this.passable(v.x, v.z, !!v.naval)) { v.x = ox; v.z = oz; } v.slow = 2 + rank; this.damage(v, this.stat(u, 'atk') * 1.0 * pow, u, u.team); }
    if (d.ability === 'drain') { let got = 0; for (const v of foes) { const a = this.stat(u, 'atk') * 1.1 * pow; this.damage(v, a, u, u.team); got += a * (0.35 + 0.1 * rank); } u.hp = Math.min(u.maxhp, u.hp + got); }
    if (d.ability === 'bloom') for (const v of this.units) if (!v.dead && v.team === u.team && dist(u, v) < 6) v.hp = Math.min(v.maxhp, v.hp + 150);
  }
  armyStep(u, dt, isChampAI = false) {
    const T = this.teams[u.team]; const d = this.statsOf(u.kind);
    if (d.cls === 'scout' && !isChampAI) return this.scoutStep(u, T, dt);
    if (d.cls === 'avatar') { const foe = this.units.find(v => !v.dead && v.team !== u.team && v.team < 2 && this.statsOf(v.kind)?.cls === 'avatar'); if (foe) { if (!u.dueling && dist(u, foe) < 25) { u.dueling = foe.id; this.emit({ type: 'duel', a: u.id, b: foe.id, x: (u.x + foe.x) / 2, z: (u.z + foe.z) / 2 }); } return this.attack(u, foe, dt); } }
    if (u.charge) { const e = this.enemiesNear(u, 3); if (e) return this.attack(u, e, dt); if (this.moveTo(u, u.charge.x, u.charge.z, dt, 3)) u.charge = null; return; }
    if (!isChampAI && u.cmd) { const c = u.cmd; if (c.tid) { const v = this.units.find(w => w.id === c.tid) || this.builds.find(b => b.id === c.tid); if (v && !v.dead) return this.attack(u, v, dt); u.cmd = null; u.hold = { x: u.x, z: u.z }; } else { if (this.moveTo(u, c.x, c.z, dt, 0.4)) { u.hold = { x: c.x, z: c.z }; u.cmd = null; } return; } }
    if (!isChampAI && u.hold) { const tgt = this.enemiesNear(u, d.ranged ? Math.max(8, d.range + 1) : 8); if (tgt && Math.hypot(tgt.x - u.hold.x, tgt.z - u.hold.z) < 14) return this.attack(u, tgt, dt); this.moveTo(u, u.hold.x, u.hold.z, dt, 0.5); return; }
    const order = isChampAI ? (u.aiOrder || 'attack') : T.order; const c = T.champ;
    const aggro = order === 'defend' ? 10 : 7; const tgt = this.enemiesNear(u, (d.ranged ? Math.max(aggro, d.range + 1) : aggro));
    if (tgt && !(order === 'follow' && c && !c.dead && dist(u, c) > 12)) return this.attack(u, tgt, dt);
    if (isChampAI && u.aiMove) { this.moveTo(u, u.aiMove.x, u.aiMove.z, dt, 1); return; }
    if (order === 'follow' && c && !c.dead && !isChampAI) { const idx = u.id % 12, ang = idx / 12 * Math.PI * 2, rad = 2.2 + (idx % 3) * 0.9; this.moveTo(u, c.x - c.fx * 1.5 + Math.cos(ang) * rad, c.z - c.fz * 1.5 + Math.sin(ang) * rad, dt, 0.6); return; }
    if (order === 'attack' || (order === 'follow' && (!c || c.dead))) { const e = this.teams[1 - u.team].temple; if (order === 'attack') { this.moveTo(u, e.x, e.z + ((u.id % 5) - 2) * 1.2, dt, e.r + 0.5); return; } }
    const h = T.home; const idx = u.id % 10; this.moveTo(u, h.x + (u.team ? -6 : 6) + (idx % 3) * 1.2, h.z - 4 + Math.floor(idx / 3) * 1.6, dt, 0.6);
  }
  // scouts run across the map on their own, visiting places nobody has looked at yet; a spot you send them to comes first
  scoutGoal(t, x, z) { const T = this.teams[t]; if (!this.units.some(u => !u.dead && u.team === t && u.kind === 'scout')) return 'Train a Scout at your temple first.'; T.scoutTo = { x: Math.max(2, Math.min(this.W - 2, x)), z: Math.max(2, Math.min(this.H - 2, z)) }; for (const u of this.units) if (u.team === t && u.kind === 'scout') u.wp = null; return null; }
  scoutStep(u, T, dt) {
    const foe = this.enemiesNear(u, 4.5); if (foe && u.hp < u.maxhp * 0.6) { const a = Math.atan2(u.z - foe.z, u.x - foe.x); this.moveTo(u, u.x + Math.cos(a) * 6, u.z + Math.sin(a) * 6, dt, 0.5); return; }
    if (foe && foe.kind === 'scout') return this.attack(u, foe, dt);
    const C = 12, nx = Math.ceil(this.W / C), nz = Math.ceil(this.H / C); T.seenCells ||= new Array(nx * nz).fill(0);
    const ci = Math.min(nx - 1, Math.floor(u.x / C)) + Math.min(nz - 1, Math.floor(u.z / C)) * nx; T.seenCells[ci] = 1;
    if (T.scoutTo) { if (this.moveTo(u, T.scoutTo.x, T.scoutTo.z, dt, 2)) T.scoutTo = null; return; }
    if (!u.wp || T.seenCells[u.wp.i]) { let best = null, bd = Infinity; for (let i = 0; i < nx * nz; i++) { if (T.seenCells[i]) continue; const x = (i % nx + 0.5) * C, z = (Math.floor(i / nx) + 0.5) * C; const e = this.teams[1 - u.team].temple; const dd = Math.hypot(x - u.x, z - u.z) + (Math.hypot(x - e.x, z - e.z) < 14 ? 40 : 0) + ((i * 7 + u.id) % 5); if (dd < bd) { bd = dd; best = { i, x, z }; } }
      if (!best) { T.seenCells.fill(0); return; } u.wp = best; }
    if (this.moveTo(u, u.wp.x, u.wp.z, dt, 3)) T.seenCells[u.wp.i] = 1;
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
    if (!T.auto) { for (const u of vs) if (!JOBS.includes(u.job) && u.job !== 'idle') { u.job = 'idle'; u.node = null; } return; }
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
  nodesFor(job) { return job === 'gold' ? this.mines : job === 'wood' ? this.groves : job === 'stone' ? this.quarries : job === 'food' ? this.berries : []; }
  amountOf(n) { return n.prey ? n.meat : (n.gold ?? n.wood ?? n.stone ?? n.food ?? 0); }
  resOf(n) { return n.gold != null ? 'gold' : n.wood != null ? 'wood' : n.stone != null ? 'stone' : 'food'; }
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
    if (u.carry >= 10 + T.mod.carry || (u.carry > 0 && (!u.node || this.amountOf(u.node) <= 0) && !u.node?.isBuild)) { const d = this.dropFor(u); if (!d) return; if (this.moveTo(u, d.x, d.z, dt, d.r + 0.6)) { T[u.carryType || 'gold'] += u.carry; this.emit({ type: 'coin', x: u.x, z: u.z, team: u.team, res: u.carryType }); u.carry = 0; } return; }
    const job = u.job || (T.auto ? 'food' : 'idle');
    if (job === 'idle') { u.praying = false; u.node = null; if (u.carry > 0) { const d = this.dropFor(u); if (d && this.moveTo(u, d.x, d.z, dt, d.r + 0.6)) { T[u.carryType || 'gold'] += u.carry; this.emit({ type: 'coin', x: u.x, z: u.z, team: u.team, res: u.carryType }); u.carry = 0; } return; } if (u.goTo && this.moveTo(u, u.goTo.x, u.goTo.z, dt, 0.3)) u.goTo = null; return; }
    if (job === 'favor') { // pray at the temple: favor flows in while they kneel there
      const tm = T.temple; if (!tm || tm.dead) { u.job = 'food'; return; } if (u.carry > 0) { const d = this.dropFor(u); if (d && this.moveTo(u, d.x, d.z, dt, d.r + 0.6)) { T[u.carryType || 'gold'] += u.carry; u.carry = 0; } return; }
      const a = (u.id * 2.4) % 6.28; if (this.moveTo(u, tm.x + Math.cos(a) * (tm.r + 1.1), tm.z + Math.sin(a) * (tm.r + 1.1), dt, 0.4)) { u.fx = tm.x - u.x; u.fz = tm.z - u.z; u.praying = true; T.favor += dt * 0.28 * this.gMul(u.team, 'favor'); u.work = (u.work || 0) + dt; } return;
    }
    u.praying = false;
    if (job === 'hunt' && (!u.node || !u.node.prey || u.node.meat <= 0 || !u.node.dead)) { // find meat, or a deer to bring down
      const carcass = this.units.filter(v => v.prey && v.dead && v.meat > 0).sort((a, b) => dist(u, a) - dist(u, b))[0];
      if (carcass && dist(u, carcass) < 40) u.node = carcass;
      else { const prey = this.units.filter(v => v.prey && !v.dead).sort((a, b) => dist(u, a) - dist(u, b))[0]; if (prey && dist(u, prey) < 45 && u.carry < 10) { u.node = null; u.hunting = prey; return this.attack(u, prey, dt); } u.hunting = null; }
    }
    if (job === 'hunt' && u.node && u.node.prey) { const n = u.node; if (u.carry >= 10 + T.mod.carry) { u.node = n; } else if (this.moveTo(u, n.x, n.z, dt, 1.0)) { u.fx = n.x - u.x || 0.01; u.fz = n.z - u.z; u.work = (u.work || 0) + dt * this.gMul(u.team, 'hunt'); u.atkAnim = (u.work % 1.2) < 0.3 ? 0.3 : 0; if (u.work >= 1.6) { u.work = 0; const g = Math.min(10, n.meat); n.meat -= g; n.deadT = Math.min(n.deadT, 3); if (u.carryType !== 'food') u.carry = 0; u.carryType = 'food'; u.carry += g; } } return; }
    if (!u.node || u.node.dead || (!u.node.isBuild && this.amountOf(u.node) <= 0) || (u.node.isBuild && u.node.worker && u.node.worker !== u.id)) u.node = this.findNode(u, job);
    if (!u.node) { // nothing left for this job: the computer moves them to another one; yours stand and wait
      if (!T.auto) { u.job = 'idle'; this.emit({ type: 'idle', id: u.id, team: u.team }); return; }
      for (const j of JOBS) if (j !== job) { const n = this.findNode(u, j); if (n) { u.job = j; u.node = n; break; } }
      if (!u.node) return;
    }
    const n = u.node; const farm = n.isBuild;
    if (this.moveTo(u, n.x + (farm ? ((u.id % 3) - 1) * 0.6 : 0), n.z, dt, farm ? 0.5 : 1.5)) {
      u.fx = (n.x - u.x) || 0.01; u.fz = n.z - u.z; u.work = (u.work || 0) + dt * this.gMul(u.team, farm ? 'farm' : n.food != null ? 'berry' : this.resOf(n)); u.atkAnim = (u.work % 1.2) < 0.3 ? 0.3 : 0;
      if (u.work >= (farm ? 3 : 2.2)) { u.work = 0; const type = farm ? 'food' : this.resOf(n); if (u.carryType && u.carryType !== type) u.carry = 0; u.carryType = type; if (farm) u.carry += 10; else { const g = Math.min(10, n[type]); n[type] -= g; u.carry += g; if (n[type] <= 0) this.emit({ type: 'depleted', x: n.x, z: n.z }); } }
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
