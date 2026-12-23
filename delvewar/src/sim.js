// Delvewar simulation. No rendering here: the renderer and UI read world state
// and drain world.events. Positions are in tile units (tile centre = i + 0.5).
import { TILE, WALKABLE, DIGGABLE, CREATURES, ROOMS, TRAPS, SPELLS, COMBOS, RIVALS, IMP_COST, MAX_IMPS, QUIPS } from './data.js';

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const DIRS4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const DIRS8 = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
const INF = 1e9;
const ROOM_HP = 260, HEART_HP = 3200, TRAP_HP = 120;

class Heap {
  constructor() { this.k = []; this.v = []; }
  push(key, val) { const k = this.k, v = this.v; let i = k.length; k.push(key); v.push(val); while (i > 0) { const p = (i - 1) >> 1; if (k[p] <= k[i]) break; [k[p], k[i]] = [k[i], k[p]]; [v[p], v[i]] = [v[i], v[p]]; i = p; } }
  pop() { const k = this.k, v = this.v; const top = v[0]; const lk = k.pop(), lv = v.pop(); if (k.length) { k[0] = lk; v[0] = lv; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < k.length && k[l] < k[m]) m = l; if (r < k.length && k[r] < k[m]) m = r; if (m === i) break; [k[m], k[i]] = [k[i], k[m]]; [v[m], v[i]] = [v[i], v[m]]; i = m; } } return top; }
  get size() { return this.k.length; }
}

export class World {
  constructor(opts = {}) {
    this.W = opts.W || 56; this.H = opts.H || 36;
    this.rand = rng(opts.seed || 1);
    this.mode = opts.mode || 'match'; // match | home | raid
    this.tiles = [];
    for (let i = 0; i < this.W * this.H; i++) this.tiles.push({ t: TILE.ROCK, own: -1, room: null, hp: 0, gold: 0, pile: 0, mark: [0, 0], trap: null, seen: [0, 0], under: TILE.ROCK, feature: null });
    this.vis = [new Uint8Array(this.W * this.H), new Uint8Array(this.W * this.H)];
    this.units = []; this.nextId = 1;
    this.events = []; this.fx = []; // fx: transient objects (boulders, gas clouds)
    this.time = 0; this.phase = 'build'; this.phaseLeft = 150; this.phases = opts.phases || null; this.phaseIdx = 0;
    this.teams = [0, 1].map(id => ({ id, mana: 120, heart: null, heartHp: HEART_HP, heartMax: HEART_HP, heartDead: false, heartGold: 0, portal: null,
      draft: ['grubling'], hand: [], stats: { stolen: 0, kills: 0, destroyed: 0 }, standing: 0, payTimer: 60, spawnTimer: 6, alarm: null, ai: null,
      possess: null, combos: [], roomCount: {}, revealed: new Set(), noSpawn: false }));
    this.fieldDirty = true; this.fieldTimer = 0; this.visTimer = 0; this.secTimer = 0;
    this.fields = { raid: [null, null], home: [null, null], guard: [null, null], dig: [null, null] };
    this.flags = {};
  }
  idx(x, z) { return z * this.W + x; }
  in(x, z) { return x >= 0 && z >= 0 && x < this.W && z < this.H; }
  tile(x, z) { return this.in(x, z) ? this.tiles[z * this.W + x] : null; }
  emit(e) { this.events.push(e); }
  say(team, kind) { const l = QUIPS[kind]; if (l) this.emit({ type: 'say', team, kind, text: l[Math.floor(this.rand() * l.length)] }); }
  isWalk(t) { return WALKABLE.has(t.t); }
  ownTerritory(t, team) { return t.own === team && (t.t === TILE.CLAIM || t.t === TILE.ROOM || t.t === TILE.HEART || t.t === TILE.PORTAL); }

  // ---------- map building ----------
  setTile(x, z, t, own = -1) { const tl = this.tile(x, z); if (!tl) return; tl.t = t; tl.own = own; if (t !== TILE.ROOM) { tl.room = null; } this.fieldDirty = true; this.mapDirty = true; }
  mirror(x) { return this.W - 1 - x; }

  buildMatchMap() {
    const { W, H } = this, r = this.rand;
    for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) {
      const t = this.tile(x, z);
      t.t = (x === 0 || z === 0 || x === W - 1 || z === H - 1) ? TILE.HARD : TILE.ROCK;
    }
    const half = (fn) => { for (const team of [0, 1]) fn(team, (x) => team === 0 ? x : this.mirror(x)); };
    half((team, X) => {
      for (let z = 14; z <= 22; z++) for (let x = 3; x <= 11; x++) this.setTile(X(x), z, TILE.CLAIM, team);
      // gold veins
      const veins = [[13, 10], [14, 10], [13, 11], [14, 11], [12, 26], [13, 26], [12, 27], [13, 27], [3, 8], [4, 8], [3, 7], [17, 20], [17, 21], [22, 14], [22, 15], [23, 22]];
      for (const [x, z] of veins) { this.setTile(X(x), z, TILE.GOLD); this.tile(X(x), z).gold = 420; }
      for (const [x, z] of [[9, 5], [10, 5], [20, 11], [20, 25], [6, 30], [7, 30], [24, 18]]) this.setTile(X(x), z, TILE.HARD);
      this.setTile(X(26), 17, TILE.GEM); this.tile(X(26), 17).gold = 99999;
      // natural tunnels toward the middle
      for (let x = 18; x <= 27; x++) { this.setTile(X(x), 7, TILE.FLOOR); this.setTile(X(x), 28, TILE.FLOOR); }
      for (let x = 12; x <= 23; x++) this.setTile(X(x), 18, TILE.FLOOR);
      for (let z = 16; z <= 19; z++) for (let x = 24; x <= 27; x++) if (!(x === 26 && z === 17)) this.setTile(X(x), z, TILE.FLOOR);
      this.placeHeart(team, X(7), 18);
      this.setTile(X(4), 15, TILE.PORTAL, team); this.teams[team].portal = { x: X(4), z: 15 };
      this.teams[team].heartGold = 3200;
    });
    // seal columns
    for (let z = 1; z < H - 1; z++) for (const x of [27, 28]) { const t = this.tile(x, z); t.under = t.t; t.t = TILE.SEAL; t.own = -1; }
    for (let i = 0; i < 5; i++) { this.spawnImp(0); this.spawnImp(1); }
    this.mapDirty = true; this.fieldDirty = true;
  }

  placeHeart(team, cx, cz) {
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) this.setTile(cx + dx, cz + dz, TILE.HEART, team);
    this.teams[team].heart = { x: cx, z: cz };
  }

  // ---------- gold ----------
  goldOf(team) { let g = this.teams[team].heartDead ? 0 : this.teams[team].heartGold; for (const t of this.tiles) if (t.t === TILE.ROOM && t.own === team && t.room === 'treasury') g += t.gold; return Math.floor(g); }
  goldCap(team) { let c = this.teams[team].heartDead ? 0 : 5000; for (const t of this.tiles) if (t.t === TILE.ROOM && t.own === team && t.room === 'treasury') c += ROOMS.treasury.cap; return c; }
  addGold(team, amt) {
    let left = amt;
    for (const t of this.tiles) { if (left <= 0) break; if (t.t === TILE.ROOM && t.own === team && t.room === 'treasury') { const room = ROOMS.treasury.cap - t.gold; const put = Math.min(room, left); t.gold += put; left -= put; } }
    if (left > 0 && !this.teams[team].heartDead) { const room = 5000 - this.teams[team].heartGold; const put = Math.min(room, left); this.teams[team].heartGold += put; left -= put; }
    if (amt - left > 0) this.mapDirtyGold = true;
    return amt - left;
  }
  spend(team, amt) {
    if (this.goldOf(team) < amt) return false;
    let left = amt; const T = this.teams[team];
    const take = Math.min(T.heartGold, left); T.heartGold -= take; left -= take;
    for (const t of this.tiles) { if (left <= 0) break; if (t.t === TILE.ROOM && t.own === team && t.room === 'treasury' && t.gold > 0) { const k = Math.min(t.gold, left); t.gold -= k; left -= k; } }
    this.mapDirtyGold = true;
    return true;
  }

  // ---------- rooms and counts ----------
  recount() {
    for (const T of this.teams) T.roomCount = {};
    for (const t of this.tiles) if (t.t === TILE.ROOM && t.own >= 0) { const c = this.teams[t.own].roomCount; c[t.room] = (c[t.room] || 0) + 1; }
    for (const T of this.teams) {
      const combos = [];
      for (const c of COMBOS) if (this.roomsTouch(T.id, c.a, c.b)) combos.push(c);
      const before = T.combos.map(c => c.text).join();
      T.combos = combos;
      if (combos.map(c => c.text).join() !== before) for (const c of combos) if (!before.includes(c.text)) this.emit({ type: 'note', team: T.id, text: 'Combo: ' + c.text });
    }
  }
  roomsTouch(team, a, b) {
    for (let z = 0; z < this.H; z++) for (let x = 0; x < this.W; x++) { const t = this.tile(x, z); if (t.t !== TILE.ROOM || t.own !== team || t.room !== a) continue; for (const [dx, dz] of DIRS4) { const n = this.tile(x + dx, z + dz); if (n && n.t === TILE.ROOM && n.own === team && n.room === b) return true; } }
    return false;
  }
  hasCombo(team, a) { return this.teams[team].combos.some(c => c.a === a || c.b === a); }
  workshopTiles(team) { return this.teams[team].roomCount.workshop || 0; }
  libraryTiles(team) { return this.teams[team].roomCount.library || 0; }

  // ---------- player/AI actions (return true on success) ----------
  markDig(team, x, z, on = true) {
    const t = this.tile(x, z); if (!t || !DIGGABLE.has(t.t)) return false;
    if (team === 0 ? x >= 27 : x <= 28) { if (this.mode === 'match') return false; }
    t.mark[team] = on ? 1 : 0; this.mapDirty = true; return true;
  }
  placeRoom(team, x, z, room) {
    const t = this.tile(x, z); if (!t || t.own !== team || (t.t !== TILE.CLAIM && !(t.t === TILE.ROOM && t.room !== room))) return false;
    if (t.trap && TRAPS[t.trap.type].door) return false;
    const cost = ROOMS[room].cost; if (!this.spend(team, cost)) return false;
    if (t.t === TILE.ROOM && t.room === 'treasury' && t.gold > 0) { t.pile += t.gold; t.gold = 0; }
    t.t = TILE.ROOM; t.room = room; t.hp = ROOM_HP; t.maxhp = ROOM_HP; t.gold = 0; this.mapDirty = true; this.fieldDirty = true; this.recountDirty = true;
    return true;
  }
  sellRoom(team, x, z) {
    const t = this.tile(x, z); if (!t || t.own !== team || t.t !== TILE.ROOM) return false;
    if (t.room === 'treasury' && t.gold > 0) { t.pile += t.gold; t.gold = 0; }
    this.addGold(team, Math.floor(ROOMS[t.room].cost / 2)); t.t = TILE.CLAIM; t.room = null; this.mapDirty = true; this.fieldDirty = true; this.recountDirty = true; return true;
  }
  canTrap(team, type) {
    const d = TRAPS[type]; if (this.workshopTiles(team) < d.workshop) return false;
    if (this.mode === 'match' && (this.phase === 'clash' || this.phase === 'final') && !d.clash) return false;
    return true;
  }
  placeTrap(team, x, z, type) {
    const t = this.tile(x, z); const d = TRAPS[type];
    if (!t || t.own !== team || t.trap || !(t.t === TILE.CLAIM || (t.t === TILE.ROOM && !d.door))) return false;
    if (!this.canTrap(team, type)) return false;
    if (this.unitsOnTile(x, z).some(u => u.team !== team)) return false;
    if (!this.spend(team, d.cost)) return false;
    t.trap = { type, team, built: 0, armed: false, cd: 0, hp: d.hp || TRAP_HP, maxhp: d.hp || TRAP_HP, dir: this.bestDir(x, z), corridor: this.isCorridor(x, z) };
    this.mapDirty = true; this.fieldDirty = true; return true;
  }
  sellTrap(team, x, z) { const t = this.tile(x, z); if (!t || !t.trap || t.trap.team !== team) return false; this.addGold(team, Math.floor(TRAPS[t.trap.type].cost / 2)); t.trap = null; this.mapDirty = true; this.fieldDirty = true; return true; }
  bestDir(x, z) { let best = [1, 0], bl = -1; for (const [dx, dz] of DIRS4) { let l = 0; while (l < 8) { const n = this.tile(x + dx * (l + 1), z + dz * (l + 1)); if (!n || !this.isWalk(n)) break; l++; } if (l > bl) { bl = l; best = [dx, dz]; } } return best; }
  isCorridor(x, z) { const w = DIRS4.map(([dx, dz]) => { const n = this.tile(x + dx, z + dz); return !!(n && this.isWalk(n)); }); const n = w.filter(Boolean).length; return n === 1 || (n === 2 && ((w[0] && w[1]) || (w[2] && w[3]))); }
  buyImp(team) { const n = this.units.filter(u => u.team === team && u.kind === 'imp' && !u.dead).length; if (n >= MAX_IMPS) return false; if (!this.spend(team, IMP_COST + n * 40)) return false; this.spawnImp(team); return true; }
  impPrice(team) { const n = this.units.filter(u => u.team === team && u.kind === 'imp' && !u.dead).length; return n >= MAX_IMPS ? 0 : IMP_COST + n * 40; }

  grab(team, uid) {
    const u = this.unitById(uid); const T = this.teams[team];
    if (!u || u.dead || u.team !== team || u.held || u.prisoner || T.hand.length >= 8 || u.possessed) return false;
    const t = this.tile(Math.floor(u.x), Math.floor(u.z)); if (!t || !this.ownTerritory(t, team)) return false;
    u.held = true; u.carryDrop(); T.hand.push(u.id); u.path = null; u.job = null; this.emit({ type: 'grab', team, id: u.id }); return true;
  }
  drop(team, x, z, which = -1) {
    const T = this.teams[team]; if (!T.hand.length) return false;
    const t = this.tile(x, z); if (!t || !this.ownTerritory(t, team)) return false;
    const id = which >= 0 ? T.hand.splice(T.hand.indexOf(which), 1)[0] : T.hand.pop(); const u = this.unitById(id); if (!u) return false;
    u.held = false; u.x = x + 0.5 + (this.rand() - 0.5) * 0.3; u.z = z + 0.5 + (this.rand() - 0.5) * 0.3; u.stun = Math.max(u.stun, 0.35); u.path = null; u.job = null; u.dropT = 0.4;
    for (const e of this.units) if (!e.dead && !e.held && e.team !== team && dist(e, u) < 1.3) this.damage(e, u.kind === 'imp' ? 4 : 15, u, 'drop');
    this.emit({ type: 'drop', team, id: u.id, x: u.x, z: u.z }); return true;
  }
  slap(team, uid) {
    const u = this.unitById(uid); if (!u || u.dead || u.team !== team || u.held) return false;
    const t = this.tile(Math.floor(u.x), Math.floor(u.z)); if (!t || !this.ownTerritory(t, team)) return false;
    u.slapped = 8; u.hp = Math.max(1, u.hp - u.maxhp * 0.06); if (u.happy !== undefined) u.happy = Math.max(0, u.happy - 2);
    this.emit({ type: 'slap', team, id: u.id, x: u.x, z: u.z }); if (this.rand() < 0.25) this.say(team, 'slap'); return true;
  }
  setMode(team, uid, mode) { const u = this.unitById(uid); if (!u || u.team !== team || u.kind === 'imp') return false; if (mode === 'heart') { u.mode = 'guard'; u.post = 'heart'; } else { u.mode = mode; u.post = null; } u.path = null; u.wdest = null; return true; }
  castSpell(team, sp, x, z, uid) {
    const T = this.teams[team], d = SPELLS[sp]; if (!d) return false;
    if (T.heartDead && sp !== 'possess') return false;
    if (this.libraryTiles(team) < d.library) return false;
    const mana = sp === 'possess' ? d.mana : d.mana; if (T.mana < mana) return false;
    const tx = Math.floor(x), tz = Math.floor(z); const t = this.tile(tx, tz);
    if (sp === 'heal') {
      if (!t || !this.vis[team][this.idx(tx, tz)]) return false;
      let n = 0; for (const u of this.units) if (!u.dead && !u.held && u.team === team && Math.hypot(u.x - x, u.z - z) < 2.5) { u.hp = Math.min(u.maxhp, u.hp + u.maxhp * 0.45); n++; }
      T.mana -= mana; this.emit({ type: 'spell', sp, team, x, z }); return true;
    }
    if (sp === 'speed') { const u = this.unitById(uid) || this.nearestUnit(x, z, u => u.team === team && !u.held, 1.5); if (!u) return false; u.haste = 15; T.mana -= mana; this.emit({ type: 'spell', sp, team, x: u.x, z: u.z }); return true; }
    if (sp === 'lightning') {
      if (!t || !this.vis[team][this.idx(tx, tz)]) return false;
      // must be on or within 3 tiles of own ground
      let near = false; for (let dz = -3; dz <= 3 && !near; dz++) for (let dx = -3; dx <= 3; dx++) { const n = this.tile(tx + dx, tz + dz); if (n && this.ownTerritory(n, team)) { near = true; break; } }
      if (!near) { this.emit({ type: 'note', team, text: 'Lightning only strikes on or near your own ground.' }); return false; }
      T.mana -= mana; for (const u of this.units) if (!u.dead && !u.held && u.team !== team && Math.hypot(u.x - x, u.z - z) < 1.6) this.damage(u, 95 * (u.kind === 'shardknight' ? 0.5 : 1), null, 'lightning', team);
      this.emit({ type: 'spell', sp, team, x, z }); return true;
    }
    if (sp === 'cavein') {
      if (!t || !this.vis[team][this.idx(tx, tz)] || !(t.t === TILE.FLOOR || (t.t === TILE.CLAIM && !t.trap))) return false;
      T.mana -= mana; for (const u of this.unitsOnTile(tx, tz)) { this.damage(u, 90, null, 'cavein', team); if (!u.dead) { const s = this.nearestWalk(tx, tz); if (s) { u.x = s.x + 0.5; u.z = s.z + 0.5; } } }
      t.t = TILE.ROCK; t.own = -1; t.pile = 0; this.mapDirty = true; this.fieldDirty = true; this.emit({ type: 'spell', sp, team, x: tx + 0.5, z: tz + 0.5 }); return true;
    }
    if (sp === 'possess') {
      const u = this.unitById(uid); if (!u || u.dead || u.team !== team || u.kind === 'imp' || u.held) return false;
      if (T.possess) this.unpossess(team);
      T.mana -= mana; u.possessed = 25; u.ctrl = { mx: 0, mz: 0, attack: false, ability: false }; T.possess = u.id; this.emit({ type: 'possess', team, id: u.id }); return true;
    }
    return false;
  }
  unpossess(team) { const T = this.teams[team]; const u = this.unitById(T.possess); if (u) { u.possessed = 0; u.ctrl = null; u.path = null; } T.possess = null; this.emit({ type: 'unpossess', team }); }
  triggerTrap(team, x, z) {
    const t = this.tile(x, z); if (!t || !t.trap || t.trap.team !== team || !t.trap.built) return false;
    const d = TRAPS[t.trap.type]; if (!d.manual || !t.trap.armed) return false;
    this.fireTrap(x, z, t, null, true); return true;
  }
  ransom(team, uid) { const u = this.unitById(uid); if (!u || !u.prisoner || u.captor !== team) return false; let g = 150 + (u.lvl - 1) * 60; if (this.hasCombo(team, 'prison') && this.roomsTouch(team, 'treasury', 'prison')) g *= 2; this.addGold(team, g); u.dead = true; u.removed = true; this.emit({ type: 'note', team, text: `Ransomed a ${CREATURES[u.kind].name} for ${g} gold.` }); return true; }
  turnPrisoner(team, uid) { const u = this.unitById(uid); if (!u || !u.prisoner || u.captor !== team) return false; u.turning = 20; this.emit({ type: 'note', team, text: `Turning the ${CREATURES[u.kind].name}. 20 seconds.` }); return true; }

  // ---------- units ----------
  makeUnit(team, kind, x, z) {
    const isImp = kind === 'imp'; const d = isImp ? null : CREATURES[kind];
    const u = { id: this.nextId++, team, kind, x, z, fx: 1, fz: 0, hp: isImp ? 70 : d.hp, maxhp: isImp ? 70 : d.hp, lvl: 1, xp: 0, cd: 0, stun: 0, slow: 0, freeze: 0, haste: 0, slapped: 0, poison: 0,
      carry: 0, mode: 'guard', happy: 80, held: false, dead: false, path: null, job: null, abilityCd: 0, wailCd: 4, anim: 0, atkAnim: 0, hitT: 0, seenBy: [0, 0], lastTrapTile: -1, invisible: kind === 'skulker' };
    u.carryDrop = () => { if (u.carry > 0) { const t = this.tile(Math.floor(u.x), Math.floor(u.z)); if (t) { t.pile += u.carry; this.mapDirty = true; } u.carry = 0; } };
    this.units.push(u); return u;
  }
  spawnImp(team) { const P = this.teams[team].heart; const u = this.makeUnit(team, 'imp', P.x + 0.5 + (this.rand() - 0.5), P.z + 0.5 + (this.rand() - 0.5)); this.emit({ type: 'spawn', id: u.id, team }); return u; }
  spawnCreature(team, kind, x, z, lvl = 1) {
    const P = this.teams[team].portal || this.teams[team].heart;
    const u = this.makeUnit(team, kind, (x ?? P.x + 0.5), (z ?? P.z + 0.5));
    if (lvl > 1) this.setLevel(u, lvl);
    this.emit({ type: 'spawn', id: u.id, team, kind }); return u;
  }
  setLevel(u, lvl) { const d = CREATURES[u.kind]; if (!d) return; u.lvl = lvl; const m = 1 + (lvl - 1) * 0.12; const frac = u.hp / u.maxhp; u.maxhp = Math.round(d.hp * m); u.hp = u.maxhp * frac; }
  unitById(id) { return this.units.find(u => u.id === id); }
  unitsOnTile(x, z) { return this.units.filter(u => !u.dead && !u.held && Math.floor(u.x) === x && Math.floor(u.z) === z); }
  nearestUnit(x, z, pred, maxd = 99) { let best = null, bd = maxd; for (const u of this.units) { if (u.dead || u.held || !pred(u)) continue; const d = Math.hypot(u.x - x, u.z - z); if (d < bd) { bd = d; best = u; } } return best; }
  nearestWalk(x, z) { for (let r = 1; r < 6; r++) for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { const t = this.tile(x + dx, z + dz); if (t && this.isWalk(t)) return { x: x + dx, z: z + dz }; } return null; }
  creatures(team) { return this.units.filter(u => u.team === team && !u.dead && u.kind !== 'imp' && !u.prisoner); }
  stat(u, k) { const d = CREATURES[u.kind]; const m = 1 + (u.lvl - 1) * 0.12; return d[k] * (k === 'atk' ? m : 1); }

  damage(u, amt, src, why, srcTeam) {
    if (u.dead || u.held) return;
    let a = amt; if (u.kind !== 'imp') { const ar = CREATURES[u.kind].armor; a = Math.max(1, a - ar); }
    if (u.possessed) a *= 0.8;
    u.hp -= a; u.hitT = 0.25;
    this.emit({ type: 'hit', id: u.id, x: u.x, z: u.z, amt: Math.round(a), team: u.team });
    if (src && src.kind !== 'imp') { src.xp += a * 0.05; }
    if (u.hp <= 0) this.kill(u, src, srcTeam ?? (src ? src.team : -1));
  }
  kill(u, src, byTeam) {
    u.dead = true; u.hp = 0; u.carryDrop();
    if (u.possessed) this.unpossess(u.team);
    if (byTeam >= 0 && byTeam !== u.team) {
      this.teams[byTeam].stats.kills++;
      if (src && src.kind !== 'imp') { src.xp += 25; }
    }
    // prison capture
    const t = this.tile(Math.floor(u.x), Math.floor(u.z));
    if (u.kind !== 'imp' && byTeam >= 0 && t && this.ownTerritory(t, byTeam) && (this.teams[byTeam].roomCount.prison || 0) > this.units.filter(p => p.prisoner && p.captor === byTeam && !p.dead).length && this.rand() < 0.45) {
      const cell = this.tiles.findIndex(c => c.t === TILE.ROOM && c.own === byTeam && c.room === 'prison');
      if (cell >= 0) {
        const pu = this.makeUnit(u.team, u.kind, (cell % this.W) + 0.5, Math.floor(cell / this.W) + 0.5); pu.prisoner = true; pu.captor = byTeam; pu.hp = pu.maxhp * 0.3; this.setLevel(pu, u.lvl);
        this.emit({ type: 'note', team: byTeam, text: `Captured a ${CREATURES[u.kind].name}! Turn it or ransom it in the Army panel.` });
      }
    }
    this.emit({ type: 'death', id: u.id, x: u.x, z: u.z, team: u.team, kind: u.kind });
    if (u.team === 0 || u.team === 1) { const T = this.teams[u.team]; const hi = T.hand.indexOf(u.id); if (hi >= 0) T.hand.splice(hi, 1); }
  }

  // ---------- fields ----------
  dijkstra(sources, passCost) {
    const N = this.W * this.H; const f = new Float32Array(N).fill(INF); const h = new Heap();
    for (const s of sources) { f[s] = 0; h.push(0, s); }
    while (h.size) {
      const i = h.pop(); const x = i % this.W, z = (i / this.W) | 0; const fi = f[i];
      for (const [dx, dz] of DIRS4) {
        const nx = x + dx, nz = z + dz; if (!this.in(nx, nz)) continue; const j = nz * this.W + nx;
        const c = passCost(this.tiles[j], nx, nz); if (c < 0) continue;
        const nd = fi + c; if (nd < f[j]) { f[j] = nd; h.push(nd, j); }
      }
    }
    return f;
  }
  doorBlocks(t, team) { return t.trap && TRAPS[t.trap.type].door && t.trap.built && t.trap.team !== team; }
  computeFields() {
    for (const team of [0, 1]) {
      const enemy = 1 - team; const src = []; const home = [];
      this.tiles.forEach((t, i) => {
        if ((t.t === TILE.ROOM || t.t === TILE.HEART) && t.own === enemy) src.push(i);
        if (this.ownTerritory(t, team)) home.push(i);
      });
      const pass = (t) => { if (!this.isWalk(t)) return -1; if (this.doorBlocks(t, team)) return 7; return 1; };
      this.fields.raid[team] = this.dijkstra(src, pass);
      this.fields.home[team] = this.dijkstra(home, pass);
      const H = this.teams[enemy].heart; const hs = H ? [this.idx(H.x, H.z)] : src.slice(0, 1);
      this.fields.dig[team] = this.dijkstra(hs, (t, x) => { if (t.t === TILE.HARD || t.t === TILE.SEAL) return -1; if (this.mode === 'match' && (team === 0 ? x > 27 && false : false)) return -1; if (DIGGABLE.has(t.t)) return 3; if (this.doorBlocks(t, team)) return 7; return 1; });
    }
    this.fieldDirty = false;
  }
  computeGuard() {
    for (const team of [0, 1]) {
      const src = [];
      for (const u of this.units) {
        if (u.dead || u.held || u.team === team || u.prisoner) continue;
        if (!this.canSee(team, u)) continue;
        const t = this.tile(Math.floor(u.x), Math.floor(u.z)); if (!t) continue;
        if (this.mode === 'home' || this.nearOwn(team, Math.floor(u.x), Math.floor(u.z), 3)) src.push(this.idx(Math.floor(u.x), Math.floor(u.z)));
      }
      const A = this.teams[team].alarm; if (A && A.t > 0) src.push(this.idx(A.x, A.z));
      this.fields.guard[team] = src.length ? this.dijkstra(src, (t) => this.isWalk(t) && !this.doorBlocks(t, team) ? 1 : -1) : null;
    }
  }
  nearOwn(team, x, z, r) { for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { const t = this.tile(x + dx, z + dz); if (t && this.ownTerritory(t, team)) return true; } return false; }

  // ---------- visibility ----------
  computeVis() {
    for (const team of [0, 1]) {
      const v = this.vis[team]; v.fill(0);
      const mark = (cx, cz, r) => { for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { if (dx * dx + dz * dz > r * r + 1) continue; const x = cx + dx, z = cz + dz; if (!this.in(x, z)) continue; const i = z * this.W + x; v[i] = 1; this.tiles[i].seen[team] = 1; } };
      for (let z = 0; z < this.H; z++) for (let x = 0; x < this.W; x++) { const t = this.tiles[z * this.W + x]; if (this.ownTerritory(t, team)) mark(x, z, 1); }
      for (const u of this.units) if (!u.dead && !u.held && u.team === team && !u.prisoner) mark(Math.floor(u.x), Math.floor(u.z), u.kind === 'duskwing' ? 6 : u.kind === 'imp' ? 3 : 4);
    }
  }
  canSee(team, u) {
    if (u.team === team) return true;
    if (!this.vis[team][this.idx(Math.floor(u.x), Math.floor(u.z))]) return false;
    if (u.invisible && !u.revealT) { const near = this.units.some(o => !o.dead && !o.held && o.team === team && dist(o, u) < 1.8); if (!near) return false; }
    return true;
  }

  // ---------- phases ----------
  setPhase(p, len) {
    this.phase = p; this.phaseLeft = len;
    const open = p === 'clash' || p === 'final' || p === 'free' || p === 'raid';
    if (this.mode === 'match') for (let z = 1; z < this.H - 1; z++) for (const x of [27, 28]) {
      const t = this.tile(x, z);
      if (open && t.t === TILE.SEAL) { t.t = t.under; t.own = -1; }
      else if (!open && t.t !== TILE.SEAL && t.t !== TILE.HARD) { t.under = this.isWalk(t) ? TILE.FLOOR : (DIGGABLE.has(t.t) ? t.t : TILE.ROCK); t.t = TILE.SEAL; t.own = -1; t.room = null; t.trap = null; }
    }
    if (!open && this.mode === 'match') {
      // recall everyone on the wrong side
      for (const u of this.units) {
        if (u.dead || u.held || u.prisoner) continue;
        const wrong = u.team === 0 ? u.x >= 27 : u.x < 29;
        if (wrong) { if (u.carry > 0 && u.kind !== 'imp') { this.creditSteal(u.team, u.carry); u.carry = 0; } const P = this.teams[u.team].heart; u.x = P.x + 0.5 + (this.rand() - 0.5) * 2; u.z = P.z + 0.5 + (this.rand() - 0.5) * 2; u.path = null; u.job = null; }
        if (u.kind !== 'imp') u.mode = 'guard';
      }
      for (const T of this.teams) if (T.possess) this.unpossess(T.id);
    } else if (this.mode === 'match') { this.say(0, 'clash'); }
    this.mapDirty = true; this.fieldDirty = true;
    this.emit({ type: 'phase', phase: p });
  }
  creditSteal(team, amt) { const got = this.addGold(team, amt); this.teams[team].stats.stolen += amt; this.emit({ type: 'stolen', team, amt }); if (this.rand() < 0.4) this.say(team, 'stole'); return got; }

  standingValue(team) {
    let v = 0; for (const t of this.tiles) { if (t.own !== team) continue; if (t.t === TILE.ROOM && t.room !== 'decoy') v += 1; if (t.trap && t.trap.built && t.trap.team === team) v += 1; }
    if (!this.teams[team].heartDead) v += 10; return v;
  }
  destruction(team) { const T = this.teams[team]; const s = T.standing; const d = T.stats.destroyed; return d + s > 0 ? d / (d + s) : 0; }
  stars(attacker) { const d = 1 - attacker; const p = this.destruction(d); return (p >= 0.5 ? 1 : 0) + (this.teams[d].heartDead ? 1 : 0) + (p >= 0.999 ? 1 : 0); }
  result() {
    const s0 = this.stars(0), s1 = this.stars(1), a = this.teams[0].stats, b = this.teams[1].stats;
    let w = -1, why = '';
    if (s0 !== s1) { w = s0 > s1 ? 0 : 1; why = 'stars'; }
    else if (a.stolen !== b.stolen) { w = a.stolen > b.stolen ? 0 : 1; why = 'gold stolen'; }
    else if (a.kills !== b.kills) { w = a.kills > b.kills ? 0 : 1; why = 'kills'; }
    return { winner: w, why, stars: [s0, s1], stolen: [a.stolen, b.stolen], kills: [a.kills, b.kills], pct: [this.destruction(1), this.destruction(0)] };
  }

  structureHit(team, x, z, amt, attacker) {
    // team = owner of the structure
    const t = this.tile(x, z); if (!t) return;
    const mul = attacker && (attacker.kind === 'cinderfiend' ? 2 : attacker.kind === 'ogrok' || attacker.kind === 'colossus' ? 1.5 : 1);
    const a = amt * (mul || 1);
    if (t.t === TILE.HEART) {
      const T = this.teams[team]; if (T.heartDead) return;
      T.heartHp -= a; if (this.rand() < 0.05) this.say(team, 'heartHit'); if (T.heartHp > 0 && T.heartHp < T.heartMax * 0.2 && T.heart) this.emit({ type: 'finale', x: T.heart.x, z: T.heart.z, team, left: T.heartHp / T.heartMax });
      this.emit({ type: 'shit', x: x + 0.5, z: z + 0.5, team });
      if (T.heartGold > 0 && attacker && attacker.carry < CREATURES[attacker.kind].carry) { const k = Math.min(T.heartGold, a * 1.5, CREATURES[attacker.kind].carry - attacker.carry); T.heartGold -= k; attacker.carry += k; this.mapDirtyGold = true; }
      if (T.heartHp <= 0) {
        T.heartDead = true; T.heartHp = 0; this.teams[1 - team].stats.destroyed += 0; T.stats.destroyed += 10;
        for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) { const h = this.tile(T.heart.x + dx, T.heart.z + dz); h.t = TILE.FLOOR; h.own = -1; }
        if (T.heartGold > 0) { this.tile(T.heart.x, T.heart.z).pile += T.heartGold; T.heartGold = 0; }
        for (const u of this.creatures(team)) u.happy = Math.max(0, u.happy - 30);
        this.emit({ type: 'heartDead', team, x: T.heart.x + 0.5, z: T.heart.z + 0.5 });
        this.mapDirty = true; this.fieldDirty = true;
      }
      return;
    }
    if (t.t === TILE.ROOM && t.own === team) {
      t.hp -= a; this.emit({ type: 'shit', x: x + 0.5, z: z + 0.5, team });
      if (t.room === 'treasury' && t.gold > 0 && attacker && attacker.carry < CREATURES[attacker.kind].carry) {
        const k = Math.min(t.gold, a * 2, CREATURES[attacker.kind].carry - attacker.carry); t.gold -= k; attacker.carry += k; this.mapDirtyGold = true;
        if (this.rand() < 0.08) this.say(team, 'steal');
      }
      if (t.hp <= 0) {
        if (t.room !== 'decoy') this.teams[team].stats.destroyed += 1;
        if (t.room === 'treasury' && t.gold > 0) { t.pile += t.gold; t.gold = 0; }
        if (t.trap) { if (t.trap.built) this.teams[team].stats.destroyed += 1; t.trap = null; }
        t.t = TILE.FLOOR; t.own = -1; t.room = null; this.mapDirty = true; this.fieldDirty = true; this.recountDirty = true;
        this.emit({ type: 'wreck', x: x + 0.5, z: z + 0.5, team });
      }
    }
  }
  trapHit(x, z, amt, attacker) {
    const t = this.tile(x, z); if (!t || !t.trap) return; const mul = attacker && attacker.kind === 'cinderfiend' ? 2 : (attacker && (attacker.kind === 'ogrok' || attacker.kind === 'colossus') ? 1.5 : 1);
    t.trap.hp -= amt * mul; this.emit({ type: 'shit', x: x + 0.5, z: z + 0.5, team: t.trap.team });
    if (t.trap.hp <= 0) { const team = t.trap.team; if (t.trap.built) this.teams[team].stats.destroyed += 1; t.trap = null; this.mapDirty = true; this.fieldDirty = true; this.emit({ type: 'wreck', x: x + 0.5, z: z + 0.5, team }); }
  }

  // ---------- traps ----------
  fireTrap(x, z, t, victim, manual) {
    const tr = t.trap, d = TRAPS[tr.type], team = tr.team; const corr = tr.corridor ? 1.3 : 1;
    const enemies = (r, cx = x + 0.5, cz = z + 0.5) => this.units.filter(u => !u.dead && !u.held && !u.prisoner && u.team !== team && Math.hypot(u.x - cx, u.z - cz) < r);
    this.teams[1 - team].revealed.add(this.idx(x, z));
    switch (tr.type) {
      case 'spike': if (victim) this.damage(victim, d.dmg * corr, null, 'trap', team); break;
      case 'alarm': this.teams[team].alarm = { x, z, t: 12 }; for (const u of enemies(4.5)) u.revealT = 8; this.emit({ type: 'note', team, text: 'Alarm! Guards are on their way.' }); break;
      case 'gas': this.fx.push({ kind: 'gas', team, x: x + 0.5, z: z + 0.5, r: 1.7, t: 6, dmg: d.dmg * corr }); break;
      case 'flame': { const [dx, dz] = tr.dir; for (const u of this.units) { if (u.dead || u.held || u.team === team) continue; const rx = u.x - (x + 0.5), rz = u.z - (z + 0.5); const along = rx * dx + rz * dz, side = Math.abs(rx * dz - rz * dx); if (along > -0.4 && along < 3.6 && side < 0.8) this.damage(u, d.dmg * corr, null, 'trap', team); } this.emit({ type: 'flame', x: x + 0.5, z: z + 0.5, dx, dz }); break; }
      case 'boulder': { const [dx, dz] = tr.dir; this.fx.push({ kind: 'boulder', team, x: x + 0.5, z: z + 0.5, dx, dz, t: 6, hit: new Set(), dmg: d.dmg * corr }); t.trap = null; this.mapDirty = true; break; }
      case 'freeze': for (const u of enemies(2.3)) { u.freeze = 3; this.damage(u, d.dmg, null, 'trap', team); } this.emit({ type: 'freeze', x: x + 0.5, z: z + 0.5 }); break;
      case 'pit': if (victim) { this.damage(victim, d.dmg * corr, null, 'trap', team); if (!victim.dead) { victim.carryDrop(); const P = this.teams[victim.team].portal || this.teams[victim.team].heart; victim.x = P.x + 0.5; victim.z = P.z + 0.5; victim.stun = 3; victim.path = null; this.emit({ type: 'note', team, text: `Trapdoor dropped a raider back to its own side.` }); } } t.trap = null; this.mapDirty = true; this.fieldDirty = true; break;
      case 'lightning': { let src = { x: x + 0.5, z: z + 0.5 }; const hit = new Set(); for (let k = 0; k < 3; k++) { const u = this.nearestUnit(src.x, src.z, u => u.team !== team && !hit.has(u.id) && !u.prisoner, 4.5); if (!u) break; hit.add(u.id); this.emit({ type: 'zap', x1: src.x, z1: src.z, x2: u.x, z2: u.z }); this.damage(u, d.dmg * corr * (u.kind === 'shardknight' ? 0.5 : 1) * (u.wet > 0 ? 1.6 : 1), null, 'trap', team); src = u; } break; }
      case 'collapse': { for (const u of this.units) { if (u.dead || u.held || u.team === team || u.prisoner) continue; const fx = Math.floor(u.x), fz = Math.floor(u.z); if (Math.abs(fx - x) + Math.abs(fz - z) > 1) continue; this.damage(u, (fx === x && fz === z ? d.dmg : d.dmg * 0.4) * corr, null, 'trap', team); u.stun = 2; }
        for (const u of this.unitsOnTile(x, z)) { const nb = [[1, 0], [-1, 0], [0, 1], [0, -1]].find(([ax, az]) => this.passableFor(u, x + ax, z + az)); if (nb) { u.x = x + nb[0] + 0.5; u.z = z + nb[1] + 0.5; } }
        t.trap = null; t.t = TILE.ROCK; t.own = -1; t.room = null; t.mark = [0, 0]; this.mapDirty = true; this.fieldDirty = true; this.emit({ type: 'spell', sp: 'cavein', team, x: x + 0.5, z: z + 0.5 }); break; }
      default: break;
    }
    if (t.trap) { t.trap.armed = false; t.trap.cd = d.rearm; }
    this.emit({ type: 'trap', trap: tr.type, x: x + 0.5, z: z + 0.5, team, manual: !!manual });
  }
  updateTraps(dt) {
    for (let z = 0; z < this.H; z++) for (let x = 0; x < this.W; x++) {
      const t = this.tiles[z * this.W + x]; const tr = t.trap; if (!tr || !tr.built) continue;
      const d = TRAPS[tr.type]; if (d.door) continue;
      if (!tr.armed) { if (d.rearm > 0) { tr.cd -= dt; if (tr.cd <= 0) tr.armed = true; } continue; }
      if (tr.type === 'blades') { tr.cd -= dt; if (tr.cd <= 0) { tr.cd = d.rearm; for (const u of this.units) if (!u.dead && !u.held && u.team !== tr.team && !u.prisoner && Math.hypot(u.x - x - 0.5, u.z - z - 0.5) < 1.25) this.damage(u, d.dmg, null, 'trap', tr.team); } continue; }
      if (tr.type === 'tar') { for (const u of this.unitsOnTile(x, z)) if (u.team !== tr.team && u.kind !== 'duskwing') u.slow = Math.max(u.slow, 1.2); continue; }
      // danger tiles: lava burns and flooded floor slows anyone of the other side standing in it (fliers stay clear)
      if (tr.type === 'lava') { for (const u of this.unitsOnTile(x, z)) if (u.team !== tr.team && !u.held && !u.prisoner && !CREATURES[u.kind]?.fly) { this.damage(u, d.dmg * dt, null, 'trap', tr.team); u.burnT = 0.5; } continue; }
      if (tr.type === 'water') { for (const u of this.unitsOnTile(x, z)) if (u.team !== tr.team && !CREATURES[u.kind]?.fly) { u.slow = Math.max(u.slow, 0.8); u.wet = 2; } continue; }
      if (tr.type === 'collapse') continue; // fired by hand
      // trigger check
      if (tr.type === 'flame' || tr.type === 'boulder') {
        const [dx, dz] = tr.dir; let found = null;
        for (let k = 0; k <= 3 && !found; k++) for (const u of this.unitsOnTile(x + dx * k, z + dz * k)) if (u.team !== tr.team && !u.prisoner && (tr.type !== 'boulder' || u.kind !== 'duskwing')) { found = u; break; }
        if (found && !this.teams[tr.team].manualOnly) this.fireTrap(x, z, t, found);
        continue;
      }
      for (const u of this.unitsOnTile(x, z)) {
        if (u.team === tr.team || u.prisoner) continue;
        if (u.kind === 'duskwing' && (tr.type === 'spike' || tr.type === 'pit' || tr.type === 'gas')) continue;
        const ti = this.idx(x, z);
        if (u.kind === 'skulker') { if (u.lastTrapTile !== ti) { u.lastTrapTile = ti; u.dodged = this.rand() < 0.7 ? ti : -1; } if (u.dodged === ti) continue; }
        this.fireTrap(x, z, t, u); break;
      }
    }
    // effects
    for (const f of this.fx) {
      f.t -= dt;
      if (f.kind === 'gas') { for (const u of this.units) if (!u.dead && !u.held && u.team !== f.team && u.kind !== 'duskwing' && Math.hypot(u.x - f.x, u.z - f.z) < f.r) this.damage(u, f.dmg * dt, null, 'gas', f.team); }
      if (f.kind === 'boulder') {
        const nx = f.x + f.dx * 5 * dt, nz = f.z + f.dz * 5 * dt; const nt = this.tile(Math.floor(nx), Math.floor(nz));
        if (!nt || !this.isWalk(nt)) { f.t = 0; this.emit({ type: 'boom', x: f.x, z: f.z }); continue; }
        f.x = nx; f.z = nz;
        for (const u of this.units) if (!u.dead && !u.held && u.team !== f.team && u.kind !== 'duskwing' && !f.hit.has(u.id) && Math.hypot(u.x - f.x, u.z - f.z) < 0.8) { f.hit.add(u.id); this.damage(u, f.dmg, null, 'boulder', f.team); u.stun = Math.max(u.stun, 1); }
        if (nt.trap && TRAPS[nt.trap.type].door && nt.trap.team !== f.team) { this.trapHit(Math.floor(nx), Math.floor(nz), 400, null); f.t = 0; }
      }
    }
    this.fx = this.fx.filter(f => f.t > 0);
    for (const T of this.teams) if (T.alarm) { T.alarm.t -= dt; if (T.alarm.t <= 0) T.alarm = null; }
  }

  // ---------- imps ----------
  impBFS(u, maxD = 80) {
    const W = this.W; const start = this.idx(Math.floor(u.x), Math.floor(u.z)); const prev = new Int32Array(this.W * this.H).fill(-2); const dist = new Int16Array(this.W * this.H);
    const q = [start]; prev[start] = -1; let qi = 0; const order = [];
    while (qi < q.length) { const i = q[qi++]; order.push(i); if (dist[i] > maxD) continue; const x = i % W, z = (i / W) | 0;
      for (const [dx, dz] of DIRS4) { const nx = x + dx, nz = z + dz; if (!this.in(nx, nz)) continue; const j = nz * W + nx; if (prev[j] !== -2) continue; const t = this.tiles[j]; if (!this.isWalk(t) || this.doorBlocks(t, u.team)) continue; prev[j] = i; dist[j] = dist[i] + 1; q.push(j); } }
    return { prev, dist, order };
  }
  pathTo(prev, j) { const p = []; while (j >= 0) { p.push(j); j = prev[j]; } p.reverse(); p.shift(); return p.map(i => ({ x: i % this.W, z: (i / this.W) | 0 })); }
  findImpJob(u) {
    const team = u.team; const { prev, dist, order } = this.impBFS(u);
    const claims = new Map(); for (const o of this.units) if (o.kind === 'imp' && o.job && o !== u && !o.dead) claims.set(o.job.key, (claims.get(o.job.key) || 0) + 1);
    let best = null, bs = INF;
    const consider = (score, job) => { if (score < bs) { bs = score; best = job; } };
    for (const i of order) {
      const d = dist[i]; if (d * 1 > bs) break;
      const t = this.tiles[i]; const x = i % this.W, z = (i / this.W) | 0;
      if (u.carry >= 60 || (u.carry > 0 && t.pile === 0 && false)) {
        if ((t.t === TILE.ROOM && t.own === team && t.room === 'treasury' && t.gold < ROOMS.treasury.cap) || (t.t === TILE.HEART && t.own === team && !this.teams[team].heartDead && this.teams[team].heartGold < 5000)) consider(d - 5, { kind: 'deposit', x, z, key: 'dep' + i + Math.random(), dest: i });
        continue;
      }
      if (t.pile > 0 && (this.ownTerritory(t, team) || this.nearOwn(team, x, z, 3))) consider(d - 2, { kind: 'pile', x, z, key: 'pile' + i, dest: i });
      if (t.trap && t.trap.team === team && !t.trap.built && (claims.get('b' + i) || 0) < 1) consider(d + 1, { kind: 'build', x, z, key: 'b' + i, dest: i });
      for (const [dx, dz] of DIRS4) {
        const n = this.tile(x + dx, z + dz); if (!n) continue; const ni = this.idx(x + dx, z + dz);
        if (n.mark[team] && DIGGABLE.has(n.t) && (claims.get('d' + ni) || 0) < 2) consider(d + 2, { kind: 'dig', x: x + dx, z: z + dz, key: 'd' + ni, dest: i });
      }
      if (t.t === TILE.FLOOR && (claims.get('c' + i) || 0) < 1 && this.adjOwn(x, z, team)) {
        if (this.mode !== 'match' || (team === 0 ? x < 27 : x > 28) || this.phase === 'clash' || this.phase === 'final') consider(d + 1, { kind: 'claim', x, z, key: 'c' + i, dest: i });
      }
      if (t.t === TILE.CLAIM && t.own === 1 - team && this.adjOwn(x, z, team) && !t.trap && (claims.get('c' + i) || 0) < 1) consider(d + 9, { kind: 'convert', x, z, key: 'c' + i, dest: i });
    }
    if (u.carry > 0 && !best) { /* nowhere to deposit: keep */ }
    if (best) { best.path = this.pathTo(prev, best.dest); best.work = 0; }
    return best;
  }
  adjOwn(x, z, team) { for (const [dx, dz] of DIRS4) { const n = this.tile(x + dx, z + dz); if (n && this.ownTerritory(n, team)) return true; } return false; }
  updateImp(u, dt) {
    if (u.stun > 0) return;
    const speed = 2.7 * (u.slapped > 0 ? 1.5 : 1) * (u.slow > 0 ? 0.4 : 1) * (u.haste > 0 ? 1.5 : 1);
    // flee raiders in own land
    const threat = this.nearestUnit(u.x, u.z, o => o.team !== u.team && o.kind !== 'imp' && !o.prisoner && this.canSee(u.team, o), 2.2);
    if (threat && !u.job?.flee) { u.job = { kind: 'flee', flee: true, t: 1.2, key: 'flee' + u.id }; const dx = u.x - threat.x, dz = u.z - threat.z, l = Math.hypot(dx, dz) || 1; u.fleeDir = [dx / l, dz / l]; }
    if (u.job && u.job.flee) { u.job.t -= dt; this.moveFree(u, u.fleeDir[0], u.fleeDir[1], speed * 1.1, dt); if (u.job.t <= 0) u.job = null; return; }
    u.think = (u.think || 0) - dt;
    if (!u.job) { if (u.think > 0) { this.wander(u, dt, speed * 0.5); return; } u.think = 0.6 + this.rand() * 0.6; u.job = this.findImpJob(u); if (!u.job) return; }
    const j = u.job;
    // validate
    const jt = this.tile(j.x, j.z);
    if ((j.kind === 'dig' && (!jt.mark[u.team] || !DIGGABLE.has(jt.t))) || (j.kind === 'claim' && jt.t !== TILE.FLOOR) || (j.kind === 'pile' && jt.pile <= 0) || (j.kind === 'build' && (!jt.trap || jt.trap.built)) || (j.kind === 'convert' && !(jt.t === TILE.CLAIM && jt.own === 1 - u.team))) { u.job = null; return; }
    if (j.path && j.path.length) { if (this.followPath(u, j.path, speed, dt) === 'blocked') { u.job = null; } return; }
    // at work spot
    u.working = true; const rate = (u.slapped > 0 ? 2 : 1);
    if (j.kind === 'dig') {
      { const fx = Math.floor(u.x), fz = Math.floor(u.z); u.x = Math.min(fx + 0.76, Math.max(fx + 0.24, u.x)); u.z = Math.min(fz + 0.76, Math.max(fz + 0.24, u.z)); } // stand a step back from the rock face, so the imp doesn't sink into the wall
      u.face = [j.x + 0.5 - u.x, j.z + 0.5 - u.z];
      j.work += dt * rate; u.anim += dt * 12; if (this.rand() < dt * 3) this.emit({ type: 'dig', x: j.x + 0.5, z: j.z + 0.5 });
      const need = jt.t === TILE.GOLD ? 0.9 : jt.t === TILE.GEM ? 1.4 : 1.5;
      if (jt.t === TILE.GEM) {
        if (j.work >= need) { j.work = 0; u.carry += 40; this.emit({ type: 'coin', x: u.x, z: u.z }); if (u.carry >= 120) u.job = null; }
      } else if (jt.t === TILE.GOLD) {
        // gold is mined a scoop at a time, so the pile on the vein shrinks until nothing is left
        if (j.work >= need) { j.work = 0; const k = Math.min(jt.gold, 60); jt.gold -= k; u.carry += k; this.mapDirtyGold = true; this.emit({ type: 'coin', x: j.x + 0.5, z: j.z + 0.5 });
          if (jt.gold <= 0) { jt.gold = 0; jt.t = TILE.FLOOR; jt.mark = [0, 0]; jt.own = -1; this.mapDirty = true; this.fieldDirty = true; this.onDug(j.x, j.z, u.team); u.job = null; }
          else if (u.carry >= 120) u.job = null; }
      } else if (j.work >= need * (jt.t === TILE.GOLD ? 2.6 : 1)) { const wasGold = jt.t === TILE.GOLD; jt.t = TILE.FLOOR; jt.mark = [0, 0]; jt.own = -1; if (wasGold) { jt.pile += jt.gold; jt.gold = 0; this.emit({ type: 'coin', x: j.x + 0.5, z: j.z + 0.5 }); } this.mapDirty = true; this.fieldDirty = true; this.onDug(j.x, j.z, u.team); u.job = null; }
    } else if (j.kind === 'claim' || j.kind === 'convert') {
      j.work += dt * rate; u.anim += dt * 8;
      if (j.work >= (j.kind === 'claim' ? 0.9 : 2.5)) { jt.t = TILE.CLAIM; jt.own = u.team; this.mapDirty = true; this.fieldDirty = true; u.job = null; if (jt.feature && this.featureHook) this.featureHook(j.x, j.z, u.team, 'claim'); }
    } else if (j.kind === 'pile') {
      const take = Math.min(jt.pile, 200 - u.carry); jt.pile -= take; u.carry += take; this.mapDirty = true; u.job = null;
    } else if (j.kind === 'deposit') {
      const got = this.addGold(u.team, u.carry); u.carry -= got; if (got > 0) this.emit({ type: 'coin', x: u.x, z: u.z }); u.job = null; if (u.carry > 0) u.think = 1.5;
    } else if (j.kind === 'build') {
      j.work += dt * rate; u.anim += dt * 10; if (j.work >= 2.2) { jt.trap.built = 1; jt.trap.armed = true; this.mapDirty = true; this.fieldDirty = true; u.job = null; this.emit({ type: 'built', x: j.x + 0.5, z: j.z + 0.5 }); }
    } else u.job = null;
  }
  onDug(x, z, team) { const t = this.tile(x, z); this.emit({ type: 'dug', x: x + 0.5, z: z + 0.5, team }); if (t.feature && this.featureHook) this.featureHook(x, z, team, 'dug'); }

  // ---------- movement ----------
  passableFor(u, x, z) { const t = this.tile(x, z); if (!t) return false; if (!this.isWalk(t)) return false; if (u.kind !== 'wailwraith' && this.doorBlocks(t, u.team)) return false; return true; }
  moveFree(u, dx, dz, speed, dt) {
    const l = Math.hypot(dx, dz); if (l < 1e-4) return; dx /= l; dz /= l; u.fx = dx; u.fz = dz; u.anim += dt * speed * 3;
    const nx = u.x + dx * speed * dt, nz = u.z + dz * speed * dt;
    if (this.passableFor(u, Math.floor(nx), Math.floor(u.z))) u.x = nx;
    if (this.passableFor(u, Math.floor(u.x), Math.floor(nz))) u.z = nz;
    const tx = Math.floor(u.x), tz = Math.floor(u.z); // keep away from wall edges
    const fx = u.x - tx, fz = u.z - tz, m = 0.22;
    if (fx < m && !this.passableFor(u, tx - 1, tz)) u.x = tx + m; if (fx > 1 - m && !this.passableFor(u, tx + 1, tz)) u.x = tx + 1 - m;
    if (fz < m && !this.passableFor(u, tx, tz - 1)) u.z = tz + m; if (fz > 1 - m && !this.passableFor(u, tx, tz + 1)) u.z = tz + 1 - m;
  }
  moveTo(u, tx, tz, speed, dt) { const dx = tx - u.x, dz = tz - u.z, l = Math.hypot(dx, dz); if (l < 0.08) return true; const s = Math.min(speed * dt, l); u.fx = dx / l; u.fz = dz / l; u.x += u.fx * s; u.z += u.fz * s; u.anim += dt * speed * 3; return l <= speed * dt; }
  followPath(u, path, speed, dt) {
    const n = path[0]; if (!this.passableFor(u, n.x, n.z) && !(u.kind === 'imp' && this.isWalk(this.tile(n.x, n.z)))) return 'blocked';
    if (this.moveTo(u, n.x + 0.5, n.z + 0.5, speed, dt)) path.shift(); return 'ok';
  }
  stepField(u, f, speed, dt, attackDoor) {
    const cx = Math.floor(u.x), cz = Math.floor(u.z); const ci = this.idx(cx, cz);
    if (!f || f[ci] >= INF) return 'none';
    if (f[ci] === 0) return 'arrived';
    let best = null, bv = f[ci];
    for (const [dx, dz] of DIRS8) {
      const nx = cx + dx, nz = cz + dz; const j = this.idx(nx, nz); if (!this.in(nx, nz)) continue;
      if (dx && dz && (!this.isWalk(this.tile(cx + dx, cz)) || !this.isWalk(this.tile(cx, cz + dz)))) continue;
      const v = f[j] + (dx && dz ? 0.41 : 0); if (v < bv - 0.01) { bv = v; best = [nx, nz]; }
    }
    if (!best) return 'none';
    const nt = this.tile(best[0], best[1]);
    if (u.kind !== 'wailwraith' && this.doorBlocks(nt, u.team)) { if (attackDoor) return { door: best }; return 'none'; }
    this.moveTo(u, best[0] + 0.5, best[1] + 0.5, speed, dt); return 'ok';
  }
  wander(u, dt, speed) {
    u.wt = (u.wt || 0) - dt;
    if (u.wt <= 0 || !u.wdest) {
      u.wt = 2 + this.rand() * 3; const cx = Math.floor(u.x), cz = Math.floor(u.z);
      let pick = null;
      // creatures like their rooms: lair, hatchery, pit
      if (u.post === 'heart' && this.teams[u.team].heart && !this.teams[u.team].heartDead) { const H = this.teams[u.team].heart; for (let k = 0; k < 10 && !pick; k++) { const x = Math.floor(H.x) + Math.round((this.rand() - 0.5) * 6), z = Math.floor(H.z) + Math.round((this.rand() - 0.5) * 6); if (this.passableFor(u, x, z)) pick = { x, z }; } }
      if (!pick && u.kind !== 'imp' && u.post !== 'heart') { const want = ['lair', 'pit', 'hatchery', 'library', 'altar'][Math.floor(this.rand() * 5)]; for (let r = 1; r < 9 && !pick; r++) for (let k = 0; k < 6; k++) { const x = cx + Math.round((this.rand() - 0.5) * 2 * r), z = cz + Math.round((this.rand() - 0.5) * 2 * r); const t = this.tile(x, z); if (t && t.t === TILE.ROOM && t.own === u.team && t.room === want) { pick = { x, z }; break; } } }
      if (!pick) for (let k = 0; k < 8; k++) { const x = cx + Math.round((this.rand() - 0.5) * 6), z = cz + Math.round((this.rand() - 0.5) * 6); const t = this.tile(x, z); if (t && this.ownTerritory(t, u.team) && this.passableFor(u, x, z)) { pick = { x, z }; break; } }
      u.wdest = pick ? { x: pick.x + 0.2 + this.rand() * 0.6, z: pick.z + 0.2 + this.rand() * 0.6 } : null;
    }
    if (u.wdest) { const dx = u.wdest.x - u.x, dz = u.wdest.z - u.z; if (Math.hypot(dx, dz) > 0.15) this.moveFree(u, dx, dz, speed, dt); else u.wdest = null; }
  }

  // ---------- creatures ----------
  enemyInRange(u, r) { return this.nearestUnit(u.x, u.z, o => o.team !== u.team && !o.prisoner && this.canSee(u.team, o), r); }
  attackUnit(u, e, mul) {
    const d = CREATURES[u.kind];
    u.cd = d.rate * (u.slapped > 0 ? 0.7 : 1) * (u.haste > 0 ? 0.6 : 1); u.atkAnim = 0.3; u.fx = e.x - u.x; u.fz = e.z - u.z;
    let dmg = this.stat(u, 'atk') * mul * (u.happy < 30 ? 0.75 : 1) * (u.possessed ? 1.3 : 1);
    if (u.kind === 'gloomfang' && this.rand() < 0.25) dmg *= 2;
    if (u.kind === 'shardknight' && (e.kind === 'hexcaster' || e.kind === 'mirewitch')) dmg *= 1.5;
    if (u.kind === 'ogrok' && e.kind === 'imp') dmg *= 2;
    if (d.range > 2) this.emit({ type: 'shot', kind: u.kind, x1: u.x, z1: u.z, x2: e.x, z2: e.z, team: u.team });
    else this.emit({ type: 'swing', id: u.id });
    this.damage(e, dmg, u);
    if (u.kind === 'hexcaster') for (const o of this.units) if (o !== e && !o.dead && !o.held && o.team !== u.team && dist(o, e) < 1.3) this.damage(o, dmg * 0.6, u);
    if (u.kind === 'sporeling') e.poison = 3;
  }
  healNear(u) {
    const d = CREATURES[u.kind]; let best = null, bf = 0.85;
    for (const o of this.units) if (!o.dead && !o.held && o.team === u.team && o.kind !== 'imp' && !o.prisoner && dist(o, u) < d.range) { const f = o.hp / o.maxhp; if (f < bf) { bf = f; best = o; } }
    if (!best) return false; best.hp = Math.min(best.maxhp, best.hp + this.stat(u, 'atk') * 3); u.cd = d.rate; u.atkAnim = 0.3; this.emit({ type: 'heal', x: best.x, z: best.z }); return true;
  }
  useAbility(u) {
    if (u.abilityCd > 0) return false; const k = u.kind;
    if (k === 'ogrok' || k === 'colossus' || k === 'stonehide' || k === 'mawling') { for (const o of this.units) if (!o.dead && !o.held && o.team !== u.team && dist(o, u) < 2.2) { this.damage(o, this.stat(u, 'atk') * 1.6, u); o.stun = Math.max(o.stun, 1); } this.emit({ type: 'pound', x: u.x, z: u.z }); u.abilityCd = 6; }
    else if (k === 'skulker') { u.dash = 0.5; u.revealT = 0; u.abilityCd = 6; this.emit({ type: 'dash', id: u.id }); }
    else if (k === 'duskwing') { for (let dz = -5; dz <= 5; dz++) for (let dx = -5; dx <= 5; dx++) { const x = Math.floor(u.x) + dx, z = Math.floor(u.z) + dz; const t = this.tile(x, z); if (t && t.trap && t.trap.team !== u.team) this.teams[u.team].revealed.add(this.idx(x, z)); } this.emit({ type: 'screech', x: u.x, z: u.z }); u.abilityCd = 5; }
    else if (k === 'mirewitch') { for (const o of this.units) if (!o.dead && !o.held && o.team === u.team && dist(o, u) < 3) o.hp = Math.min(o.maxhp, o.hp + o.maxhp * 0.3); this.emit({ type: 'heal', x: u.x, z: u.z, big: true }); u.abilityCd = 8; }
    else if (k === 'wailwraith') { for (const o of this.units) if (!o.dead && !o.held && o.team !== u.team && dist(o, u) < 3) o.slow = 3; this.emit({ type: 'wail', x: u.x, z: u.z }); u.abilityCd = 5; }
    else { const e = this.enemyInRange(u, CREATURES[u.kind].range + 0.6); if (e) { this.attackUnit(u, e, 2.5); u.abilityCd = 5; } else { const s = this.structNear(u); if (s) { this.hitStruct(u, s, 2.5); u.abilityCd = 5; } else return false; } }
    return true;
  }
  structNear(u, r = 1.3) {
    const cx = Math.floor(u.x), cz = Math.floor(u.z); let best = null, bd = r;
    for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
      const x = cx + dx, z = cz + dz; const t = this.tile(x, z); if (!t) continue;
      const isS = ((t.t === TILE.ROOM || t.t === TILE.HEART) && t.own >= 0 && t.own !== u.team) || (t.trap && t.trap.team !== u.team && (t.trap.built || TRAPS[t.trap.type].door) && (TRAPS[t.trap.type].door || this.teams[u.team].revealed.has(this.idx(x, z))));
      if (!isS) continue; const d = Math.hypot(x + 0.5 - u.x, z + 0.5 - u.z); if (d < bd) { bd = d; best = { x, z }; }
    }
    return best;
  }
  hitStruct(u, s, mul = 1) {
    const d = CREATURES[u.kind]; u.cd = d.rate * (u.slapped > 0 ? 0.7 : 1); u.atkAnim = 0.3; u.fx = s.x + 0.5 - u.x; u.fz = s.z + 0.5 - u.z;
    const t = this.tile(s.x, s.z); const dmg = this.stat(u, 'atk') * mul * (u.possessed ? 1.3 : 1);
    if (t.trap && t.trap.team !== u.team && t.t !== TILE.HEART && (TRAPS[t.trap.type].door || t.t !== TILE.ROOM)) this.trapHit(s.x, s.z, dmg, u);
    else this.structureHit(t.own, s.x, s.z, dmg, u);
    this.emit({ type: 'swing', id: u.id });
  }
  updateCreature(u, dt) {
    const d = CREATURES[u.kind];
    if (u.prisoner) { if (u.turning > 0) { u.turning -= dt; if (u.turning <= 0) { u.prisoner = false; u.team = u.captor; u.hp = u.maxhp * 0.6; u.mode = 'guard'; this.emit({ type: 'note', team: u.captor, text: `The ${d.name} now serves you.` }); } } return; }
    if (u.stun > 0 || u.freeze > 0) return;
    if (u.poison > 0) { u.poison -= dt; this.damage(u, 5 * dt, null, 'poison'); if (u.dead) return; }
    u.cd -= dt; u.abilityCd -= dt;
    let speed = d.speed * (u.slapped > 0 ? 1.4 : 1) * (u.haste > 0 ? 1.5 : 1) * (u.slow > 0 ? 0.4 : 1) * (u.happy < 30 ? 0.85 : 1) * (u.carry > 0 ? 0.8 : 1) * (u.dash > 0 ? 3 : 1);
    if (u.dash > 0) u.dash -= dt;
    if (u.revealT > 0) u.revealT -= dt;
    // regen at home
    const here = this.tile(Math.floor(u.x), Math.floor(u.z));
    if (here && this.ownTerritory(here, u.team)) { let r = 0.01; if (here.room === 'lair') r = 0.04; if (here.room === 'hatchery' && u.kind === 'mawling') r = 0.12; if (here.room === 'pit' && this.roomsTouch(u.team, 'pit', 'hatchery')) r = 0.06; u.hp = Math.min(u.maxhp, u.hp + u.maxhp * r * dt); if (here.room === 'pit' && u.mode === 'guard') u.xp += dt * 1.2; if (here.room === 'library') u.xp += dt * (CREATURES[u.kind].role === 'caster' || u.kind === 'hexcaster' || u.kind === 'mirewitch' ? (this.roomsTouch(u.team, 'library', 'lair') ? 2 : 1) : 0.35); }
    if (u.post === 'heart' && !u.dead) { const H = this.teams[u.team].heart; if (H) u.hp = Math.min(u.maxhp, u.hp + u.maxhp * 0.02 * dt * (Math.hypot(u.x - H.x, u.z - H.z) < 4 ? 1 : 0)); }
    // levels
    const th = [0, 30, 80, 160, 280]; if (u.lvl < 5 && u.xp >= th[u.lvl] && this.mode !== 'raidLocked') { this.setLevel(u, u.lvl + 1); u.hp = Math.min(u.maxhp, u.hp + u.maxhp * 0.2); this.emit({ type: 'level', id: u.id, lvl: u.lvl, team: u.team }); }
    // wail passive
    if (u.kind === 'wailwraith') { u.wailCd -= dt; if (u.wailCd <= 0) { const e = this.enemyInRange(u, 2.5); if (e) { u.wailCd = 5; for (const o of this.units) if (!o.dead && !o.held && o.team !== u.team && dist(o, u) < 2.5) o.slow = 2; this.emit({ type: 'wail', x: u.x, z: u.z }); } } }

    if (u.possessed) { this.updatePossessed(u, dt, speed); return; }

    // healer
    if (u.kind === 'mirewitch' && u.cd <= 0 && this.healNear(u)) return;
    // fight anyone in range
    const e = this.enemyInRange(u, d.range + 0.25);
    if (e) { if (u.cd <= 0) this.attackUnit(u, e, 1); u.fx = e.x - u.x; u.fz = e.z - u.z; return; }
    // AI-ish ability use for big guys when crowded
    if (u.abilityCd <= 0 && (u.kind === 'ogrok' || u.kind === 'colossus') && this.units.filter(o => !o.dead && !o.held && o.team !== u.team && dist(o, u) < 2).length >= 3) { this.useAbility(u); return; }

    const aggro = this.enemyInRange(u, u.mode === 'raid' ? 3.5 : 5);
    if (u.mode === 'raid') {
      if (u.carry >= d.carry * 0.95 || (u.carry > 0 && !this.anyEnemyGold(u.team))) {
        const r = this.stepField(u, this.fields.home[u.team], speed, dt, true);
        if (r === 'arrived') { this.creditSteal(u.team, u.carry); u.carry = 0; }
        else if (r && r.door) this.hitDoorTile(u, r.door);
        else if (r === 'none' && u.carry > 0 && here && this.ownTerritory(here, u.team)) { this.creditSteal(u.team, u.carry); u.carry = 0; }
        if (r !== 'none') return;
      }
      if (aggro) { this.moveFree(u, aggro.x - u.x, aggro.z - u.z, speed, dt); return; }
      const s = this.structNear(u);
      if (s) { if (u.cd <= 0) this.hitStruct(u, s); return; }
      const r = this.stepField(u, this.fields.raid[u.team], speed, dt, true);
      if (r && r.door) { this.hitDoorTile(u, r.door); return; }
      if (r === 'none' || r === 'arrived') {
        if (u.kind === 'burrower' || u.digger) { this.burrow(u, dt, speed * (u.digger ? 0.7 : 1)); return; }
        // sealed or nothing left: wait near the front
        this.wander(u, dt, speed * 0.4);
      }
      return;
    }
    // guard
    if (aggro) { this.moveFree(u, aggro.x - u.x, aggro.z - u.z, speed, dt); return; }
    const gf = this.fields.guard[u.team];
    if (gf) { const ci = this.idx(Math.floor(u.x), Math.floor(u.z)); if (gf[ci] < 22) { const r = this.stepField(u, gf, speed, dt, false); if (r === 'ok') return; } }
    if (here && !this.ownTerritory(here, u.team)) { const r = this.stepField(u, this.fields.home[u.team], speed, dt, true); if (r && r.door) this.hitDoorTile(u, r.door); if (r !== 'none') return; }
    this.wander(u, dt, speed * 0.45);
  }
  anyEnemyGold(team) { const e = 1 - team; if (!this.teams[e].heartDead && this.teams[e].heartGold > 0) return true; return this.tiles.some(t => t.t === TILE.ROOM && t.own === e && t.room === 'treasury' && t.gold > 0); }
  hitDoorTile(u, [x, z]) { if (u.cd > 0) return; const d = CREATURES[u.kind]; u.cd = d.rate; u.atkAnim = 0.3; u.fx = x + 0.5 - u.x; u.fz = z + 0.5 - u.z; this.trapHit(x, z, this.stat(u, 'atk'), u); this.emit({ type: 'swing', id: u.id }); }
  burrow(u, dt, speed) {
    const f = this.fields.dig[u.team]; const cx = Math.floor(u.x), cz = Math.floor(u.z); if (!f) return;
    let best = null, bv = f[this.idx(cx, cz)];
    for (const [dx, dz] of DIRS4) { const nx = cx + dx, nz = cz + dz; if (!this.in(nx, nz)) continue; const v = f[this.idx(nx, nz)]; if (v < bv) { bv = v; best = [nx, nz]; } }
    if (!best) { this.wander(u, dt, speed * 0.4); return; }
    const t = this.tile(best[0], best[1]);
    if (DIGGABLE.has(t.t)) { u.digT = (u.digT || 0) + dt; u.fx = best[0] + 0.5 - u.x; u.fz = best[1] + 0.5 - u.z; u.atkAnim = 0.2; if (this.rand() < dt * 3) this.emit({ type: 'dig', x: best[0] + 0.5, z: best[1] + 0.5 }); if (u.digT > 1.1) { u.digT = 0; if (t.t === TILE.GOLD) { const k = Math.min(t.gold, u.kind === 'burrower' ? 40 : 140); t.gold -= k; if (u.kind === 'burrower') u.carry = Math.min(CREATURES.burrower.carry, u.carry + k); else t.pile += k; this.mapDirtyGold = true; if (t.gold > 0) return; } t.t = TILE.FLOOR; t.own = -1; t.mark = [0, 0]; this.mapDirty = true; this.fieldDirty = true; } return; }
    this.moveTo(u, best[0] + 0.5, best[1] + 0.5, speed, dt);
  }
  updatePossessed(u, dt, speed) {
    u.possessed -= dt; const c = u.ctrl || {};
    if (u.possessed <= 0) { this.unpossess(u.team); return; }
    if (c.mx || c.mz) this.moveFree(u, c.mx, c.mz, speed * 1.15, dt);
    if (c.ability) { c.ability = false; this.useAbility(u); }
    if (c.attack && u.cd <= 0) {
      const d = CREATURES[u.kind];
      if (u.kind === 'mirewitch' && this.healNear(u)) return;
      // prefer enemy roughly in front
      let best = null, bs = INF;
      for (const o of this.units) { if (o.dead || o.held || o.team === u.team || o.prisoner || !this.canSee(u.team, o)) continue; const dd = dist(o, u); if (dd > d.range + 0.6) continue; const dot = ((o.x - u.x) * u.fx + (o.z - u.z) * u.fz) / (dd || 1); const s = dd - dot * 0.8; if (s < bs) { bs = s; best = o; } }
      if (best) this.attackUnit(u, best, 1);
      else { const s = this.structNear(u, 1.6); if (s) this.hitStruct(u, s); else { u.cd = 0.3; u.atkAnim = 0.3; this.emit({ type: 'swing', id: u.id }); } }
    }
    // carrying gold home
    const here = this.tile(Math.floor(u.x), Math.floor(u.z)); if (u.carry > 0 && here && this.ownTerritory(here, u.team)) { this.creditSteal(u.team, u.carry); u.carry = 0; }
  }

  // ---------- economy tick ----------
  spawnTick(team, dt) {
    const T = this.teams[team]; if (T.noSpawn || !T.portal) return;
    T.spawnTimer -= dt; if (T.spawnTimer > 0) return; T.spawnTimer = 7 + this.rand() * 3;
    const cr = this.creatures(team); const lair = T.roomCount.lair || 0;
    const cap = Math.min(24, 3 + lair);
    if (cr.length >= cap) return;
    const hasBoss = cr.some(c => CREATURES[c.kind].boss); const bosses = hasBoss ? [] : Object.keys(CREATURES).filter(k => CREATURES[k].boss && CREATURES[k].needs.every(([r, n]) => (T.roomCount[r] || 0) >= n));
    if (bosses.length && this.rand() < 0.5) { const k = bosses[Math.floor(this.rand() * bosses.length)]; const P = T.portal || T.heart; if (P) { const u = this.spawnCreature(team, k, P.x, P.z, 2); this.emit({ type: 'note', team, text: `A boss answered your Dark Altar: the ${CREATURES[k].name}!` }); this.emit({ type: 'boss', team, kind: k, id: u?.id }); return; } }
    const elig = T.draft.filter(k => CREATURES[k].needs.every(([r, n]) => (T.roomCount[r] || 0) >= n) && !(CREATURES[k].rare && cr.some(c => c.kind === k)));
    if (!elig.length) return;
    // prefer the fanciest creature you qualify for, but keep some variety
    const w = elig.map(k => { const n = cr.filter(c => c.kind === k).length; return (k === 'grubling' ? 0.6 : 1.6) / (1 + n * 0.8); });
    let r = this.rand() * w.reduce((a, b) => a + b, 0), pick = elig[0];
    for (let i = 0; i < elig.length; i++) { r -= w[i]; if (r <= 0) { pick = elig[i]; break; } }
    const u = this.spawnCreature(team, pick); u.mode = 'guard';
    this.emit({ type: 'note', team, text: `A ${CREATURES[pick].name} came through your portal.` });
  }
  wagesOf(team) { return Math.round(this.creatures(team).reduce((s, c) => s + CREATURES[c.kind].wage, 0) * (this.mode === 'match' ? 0.7 : 1)); }
  payday(team) {
    const T = this.teams[team]; const cr = this.creatures(team); if (!cr.length) return;
    const wages = Math.round(cr.reduce((s, c) => s + CREATURES[c.kind].wage, 0) * (this.mode === 'match' ? 0.7 : 1));
    const paid = this.spend(team, wages);
    const food = (T.roomCount.hatchery || 0) * 3, beds = (T.roomCount.lair || 0) + 2;
    for (const c of cr) { let d = paid ? 10 : -35; if (cr.length > food) d -= 12; if (cr.length > beds) d -= 8; c.happy = Math.max(0, Math.min(100, c.happy + d)); }
    if (!paid) { this.say(team, 'grumpy'); this.emit({ type: 'note', team, text: `Payday: you could not pay ${wages} gold. Creatures are grumpy.` }); }
    else this.emit({ type: 'note', team, text: `Payday: paid ${wages} gold in wages.` + (cr.length > food ? ' Some went hungry.' : '') });
    for (const [a, b] of RIVALS) { const A = cr.find(c => c.kind === a), B = cr.find(c => c.kind === b); if (A && B && this.rand() < 0.35) { A.hp *= 0.85; B.hp *= 0.85; this.say(team, 'rival'); } }
    // deserters in home/match build only
    for (const c of cr) if (c.happy <= 0 && this.rand() < 0.4) { c.dead = true; c.removed = true; this.emit({ type: 'note', team, text: `A ${CREATURES[c.kind].name} quit your dungeon.` }); }
  }

  // ---------- main tick ----------
  step(dt) {
    this.time += dt;
    if (this.recountDirty !== false) { this.recount(); this.recountDirty = false; }
    this.fieldTimer -= dt; if (this.fieldDirty || this.fieldTimer <= 0) { this.computeFields(); this.fieldTimer = 1.0; }
    this.visTimer -= dt; if (this.visTimer <= 0) { this.computeVis(); this.computeGuard(); this.visTimer = 0.3; }
    // phase clock
    if (this.phases && this.phase !== 'over') {
      this.phaseLeft -= dt;
      if (this.phaseLeft <= 0) { this.phaseIdx++; const p = this.phases[this.phaseIdx]; if (p) this.setPhase(p[0], p[1]); else { this.phase = 'over'; this.emit({ type: 'over', result: this.result() }); } }
    }
    for (const T of this.teams) {
      if (!T.heartDead) T.mana = Math.min(200 + this.libraryTiles(T.id) * 20, T.mana + dt * (2 + this.libraryTiles(T.id) * 0.3));
      T.payTimer -= dt; if (T.payTimer <= 0) { T.payTimer = 60; if (!T.noSpawn) this.payday(T.id); }
      this.spawnTick(T.id, dt);
      if (!T.heartDead && this.mode === 'match') this.addGold(T.id, dt * 6);
    }
    for (const u of this.units) {
      if (u.dead || u.held) continue;
      u.hitT -= dt; u.atkAnim -= dt; u.dropT -= dt;
      for (const k of ['stun', 'slow', 'freeze', 'haste', 'slapped']) if (u[k] > 0) u[k] -= dt;
      if (u.kind === 'imp') this.updateImp(u, dt); else this.updateCreature(u, dt);
    }
    // separation: only enemy fighters block each other; your own imps and creatures walk past one another in the halls
    const live = this.units.filter(u => !u.dead && !u.held && !u.prisoner);
    for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) {
      const a = live[i], b = live[j]; if (a.team === b.team || a.kind === 'imp' || b.kind === 'imp') continue; const dx = b.x - a.x, dz = b.z - a.z; const d2 = dx * dx + dz * dz; const rr = 0.42; if (d2 > rr * rr || d2 < 1e-6) continue;
      const d = Math.sqrt(d2), p = (rr - d) * 0.5; const nx = dx / d * p, nz = dz / d * p;
      if (!a.possessed && this.passableFor(a, Math.floor(a.x - nx), Math.floor(a.z - nz))) { a.x -= nx; a.z -= nz; }
      if (!b.possessed && this.passableFor(b, Math.floor(b.x + nx), Math.floor(b.z + nz))) { b.x += nx; b.z += nz; }
    }
    // keep bodies a little way off the rock faces, so models don't sink into the walls
    for (const u of live) { if (u.possessed) continue; const fx = Math.floor(u.x), fz = Math.floor(u.z), m = u.kind === 'imp' ? 0.2 : 0.26; if (!this.passableFor(u, fx, fz)) continue;
      if (u.x - fx < m && !this.passableFor(u, fx - 1, fz)) u.x = fx + m; if (fx + 1 - u.x < m && !this.passableFor(u, fx + 1, fz)) u.x = fx + 1 - m;
      if (u.z - fz < m && !this.passableFor(u, fx, fz - 1)) u.z = fz + m; if (fz + 1 - u.z < m && !this.passableFor(u, fx, fz + 1)) u.z = fz + 1 - m; }
    this.updateTraps(dt);
    this.secTimer -= dt;
    if (this.secTimer <= 0) { this.secTimer = 0.5; for (const T of this.teams) T.standing = this.standingValue(T.id); this.units = this.units.filter(u => !u.dead || (this.time - (u.deadAt ??= this.time)) < 3); if (this.mode === 'match' && this.phase !== 'over' && (this.stars(0) === 3 || this.stars(1) === 3)) { this.phase = 'over'; this.emit({ type: 'over', result: this.result() }); } }
  }
}
export function dist(a, b) { return Math.hypot(a.x - b.x, a.z - b.z); }
