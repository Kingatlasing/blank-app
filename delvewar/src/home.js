// Delvewar home base: your forever dungeon, raids both ways, leagues and rewards.
import { World, rng } from './sim.js';
import { KeeperAI, instantBuild } from './ai.js';
import { TILE, CREATURES, DRAFTABLE, TRAPS, TRAP_ORDER, ROOMS } from './data.js';
import { sfx, vo } from './audio.js';
import { Recorder, saveReplay, loadReplay, hasReplay, applyFrame } from './replay.js';
import { addSeasonXp } from './season.js';

const KEY = 'delvewar.v1';
const LEAGUES = [[0, 'Dirt'], [200, 'Copper'], [500, 'Iron'], [900, 'Obsidian'], [1400, 'Brimstone'], [2000, 'Hellfire']];
const NAMES = ['Grimtusk', 'Mortessa', 'Vexmoor', 'Old Bilge', 'Sablethorn', 'Duke Murk', 'Ashgrin', 'Nettlebone', 'Gorvane', 'Lady Cinder', 'Skarn', 'Moldwick', 'Rotmaw', 'Hexley', 'Brannoch', 'Quillgut'];
const GUILDS = ['The Low Halls', 'Rust Crown', 'Ninth Pit', 'Gloam Syndicate', 'Ember Court'];
const START_TRAPS = ['spike', 'tar', 'alarm', 'wooddoor'];
const day = () => new Date().toISOString().slice(0, 10);
const weekId = () => { const d = new Date(); const j = new Date(d.getFullYear(), 0, 1); return d.getFullYear() + '-w' + Math.ceil(((d - j) / 864e5 + j.getDay() + 1) / 7); };

export function league(t) { let L = LEAGUES[0]; for (const l of LEAGUES) if (t >= l[0]) L = l; const i = LEAGUES.indexOf(L); return { name: L[1], next: LEAGUES[i + 1]?.[0] }; }
export function loadProfile() {
  let P = null; try { P = JSON.parse(localStorage.getItem(KEY)); } catch (e) { P = null; }
  if (!P || P.v !== 1) {
    const r = Math.random; const extra = DRAFTABLE.filter(k => !CREATURES[k].rare).sort(() => r() - 0.5).slice(0, 2);
    P = { v: 1, seed: (r() * 1e9) | 0, trophies: 0, best: 0, gems: 20, streak: 0, wins: 0, losses: 0, season: new Date().toISOString().slice(0, 7),
      coll: Object.fromEntries(['grubling', ...extra].map(k => [k, { xp: 0, lvl: 1 }])), blueprints: START_TRAPS.slice(), home: null, lastSeen: Date.now(), shieldUntil: 0,
      defense: { stopped: 0, lost: 0, killed: 0 }, log: [], revenge: [], daily: { day: day(), wins: 0, claimed: false }, week: { id: weekId(), best: 0 }, guild: null, pendingGold: 0, seen: {} };
  }
  // monthly season reset
  const s = new Date().toISOString().slice(0, 7); if (P.season !== s) { P.season = s; if (P.trophies > 1000) P.trophies = Math.round(1000 + (P.trophies - 1000) / 2); }
  if (P.daily.day !== day()) P.daily = { day: day(), wins: 0, claimed: false };
  if (P.week.id !== weekId()) P.week = { id: weekId(), best: 0 };
  return P;
}
export function saveProfile(P) { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* storage full */ } }

function addXp(P, kind, xp) { if (!CREATURES[kind]) return; const c = P.coll[kind] || (P.coll[kind] = { xp: 0, lvl: 1 }); c.xp += xp; const th = [0, 60, 180, 400, 800]; while (c.lvl < 5 && c.xp >= th[c.lvl]) c.lvl++; }
function unlockSomething(P, rand = Math.random) {
  const lockedC = DRAFTABLE.filter(k => !P.coll[k]); const lockedT = TRAP_ORDER.filter(k => !P.blueprints.includes(k));
  if (lockedC.length && (rand() < 0.5 || !lockedT.length)) { const k = lockedC[Math.floor(rand() * lockedC.length)]; P.coll[k] = { xp: 0, lvl: 1 }; return `New creature for your home dungeon: ${CREATURES[k].name}`; }
  if (lockedT.length) { const k = lockedT[Math.floor(rand() * lockedT.length)]; P.blueprints.push(k); return `New trap blueprint: ${TRAPS[k].name}`; }
  P.gems += 25; return '+25 gems';
}
export function matchRewards(P, r, ranked, W) {
  const won = r.winner === 0, lines = [];
  let tr = won ? 30 + r.stars[0] * 5 : r.winner < 0 ? 0 : -15 - (3 - r.stars[0]) * 3; if (ranked) tr = Math.round(tr * 1.5);
  if (won) { P.streak++; P.wins++; if (P.streak >= 2) { tr += Math.min(15, P.streak * 3); lines.push(`🔥 ${P.streak} win streak bonus`); } } else if (r.winner === 1) { P.streak = 0; P.losses++; }
  P.trophies = Math.max(0, P.trophies + tr); P.best = Math.max(P.best, P.trophies);
  lines.unshift(`${tr >= 0 ? '+' : ''}${tr} trophies · ${league(P.trophies).name} league`);
  const gems = won ? 10 + r.stars[0] * 3 : 3; P.gems += gems; lines.push(`+${gems} gems`);
  const gold = Math.round(r.stolen[0] * 0.5 + (won ? 400 : 100)); P.pendingGold += gold; lines.push(`+${gold} gold sent to your home Treasury`);
  for (const u of W.units) if (u.team === 0 && u.kind !== 'imp') addXp(P, u.kind, Math.round(u.xp * 0.6 + 10));
  lines.push('Creatures you used gained experience at home');
  if (won && Math.random() < 0.6) lines.push('🗝 ' + unlockSomething(P));
  saveProfile(P); return { lines };
}

// ---------- home map ----------
function newHomeWorld(P) {
  const W = new World({ W: 64, H: 44, seed: P.seed, mode: 'home' }); const R = rng(P.seed);
  for (let z = 0; z < W.H; z++) for (let x = 0; x < W.W; x++) { const t = W.tile(x, z); t.t = (x === 0 || z === 0 || x === W.W - 1 || z === W.H - 1) ? TILE.HARD : TILE.ROCK; }
  for (let z = 18; z <= 26; z++) for (let x = 6; x <= 14; x++) W.setTile(x, z, TILE.CLAIM, 0);
  W.placeHeart(0, 10, 22); W.setTile(7, 19, TILE.PORTAL, 0); W.teams[0].portal = { x: 7, z: 19 };
  // hero gate on the far side with an old tunnel toward you
  W.setTile(61, 22, TILE.PORTAL, 1); W.teams[1].portal = { x: 61, z: 22 }; W.teams[1].heart = { x: 61, z: 22 }; W.teams[1].noSpawn = true;
  for (let x = 32; x <= 60; x++) { W.setTile(x, 22, TILE.FLOOR); if (R() < 0.3) W.setTile(x, 21, TILE.FLOOR); }
  const free = (x, z, r) => { for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { const t = W.tile(x + dx, z + dz); if (!t || t.t !== TILE.ROCK || t.feature) return false; } return true; };
  const spot = (r) => { for (let k = 0; k < 200; k++) { const x = 3 + Math.floor(R() * (W.W - 6)), z = 3 + Math.floor(R() * (W.H - 6)); if (Math.abs(x - 10) < 8 && Math.abs(z - 22) < 7) continue; if (Math.abs(z - 22) < 2 && x > 30) continue; if (free(x, z, r)) return { x, z }; } return null; };
  for (let i = 0; i < 16; i++) { const s = spot(1); if (!s) continue; for (let k = 0; k < 3 + R() * 3; k++) { const t = W.tile(s.x + Math.round(R() * 2 - 1), s.z + Math.round(R() * 2 - 1)); if (t && t.t === TILE.ROCK) { t.t = TILE.GOLD; t.gold = 500; } } }
  for (let i = 0; i < 3; i++) { const s = spot(1); if (s) { const t = W.tile(s.x, s.z); t.t = TILE.GEM; t.gold = 1e9; } }
  for (let i = 0; i < 10; i++) { const s = spot(1); if (s) W.tile(s.x, s.z).t = TILE.HARD; }
  const lost = ['library', 'pit', 'workshop', 'hatchery', 'treasury'];
  for (let i = 0; i < 4; i++) { const s = spot(2); if (!s) continue; const room = lost[Math.floor(R() * lost.length)]; for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) W.tile(s.x + dx, s.z + dz).feature = 'lost:' + room; }
  const mons = DRAFTABLE.filter(k => !CREATURES[k].rare);
  for (let i = 0; i < 5; i++) { const s = spot(1); if (s) W.tile(s.x, s.z).feature = 'monster:' + mons[Math.floor(R() * mons.length)]; }
  for (let i = 0; i < 3; i++) { const s = spot(1); if (s) W.tile(s.x, s.z).feature = 'tomb'; }
  for (let i = 0; i < 6; i++) W.spawnImp(0);
  W.teams[0].heartGold = 4000;
  return W;
}
function serialize(W) {
  const tiles = W.tiles.map(t => [t.t, t.own, t.room || 0, Math.round(t.gold), Math.round(t.pile), t.mark[0], t.trap ? [t.trap.type, t.trap.built ? 1 : 0] : 0, t.seen[0], t.feature || 0]);
  const units = W.units.filter(u => u.team === 0 && !u.dead && !u.prisoner).map(u => [u.kind, +u.x.toFixed(2), +u.z.toFixed(2), u.lvl, Math.round(u.xp), Math.round(u.hp), Math.round(u.happy), u.post || 0]);
  return { tiles, units, heartGold: Math.round(W.teams[0].heartGold), mana: Math.round(W.teams[0].mana), time: Date.now() };
}
function deserialize(P, S) {
  const W = newHomeWorld(P); W.units = W.units.filter(u => false);
  S.tiles.forEach((a, i) => { const t = W.tiles[i]; [t.t, t.own] = a; t.room = a[2] || null; t.gold = a[3]; t.pile = a[4]; t.mark = [a[5], 0]; t.trap = a[6] ? { type: a[6][0], team: 0, built: a[6][1], armed: !!a[6][1], cd: 0, hp: TRAPS[a[6][0]].hp || 120, maxhp: TRAPS[a[6][0]].hp || 120, dir: [1, 0], corridor: false } : null; t.seen = [a[7], 0]; t.feature = a[8] || null; if (t.t === TILE.ROOM) { t.hp = 260; t.maxhp = 260; } });
  for (let i = 0; i < W.tiles.length; i++) { const t = W.tiles[i]; if (t.trap) { const x = i % W.W, z = (i / W.W) | 0; t.trap.dir = W.bestDir(x, z); t.trap.corridor = W.isCorridor(x, z); } }
  for (const [kind, x, z, lvl, xp, hp, happy, post] of S.units) { if (kind !== 'imp' && !CREATURES[kind]) continue; const u = kind === 'imp' ? W.makeUnit(0, 'imp', x, z) : W.spawnCreature(0, kind, x, z, lvl); u.xp = xp; u.hp = Math.min(u.maxhp, hp); if (happy !== undefined) u.happy = happy; if (post) u.post = post; }
  W.teams[0].heartGold = S.heartGold; W.teams[0].mana = S.mana || 100;
  W.mapDirty = true; W.fieldDirty = true; W.recount(); return W;
}

// ---------- enter / leave ----------
export function enterHome(G, api) {
  const P = G.prof; let W;
  try { W = P.home ? deserialize(P, P.home) : newHomeWorld(P); } catch (e) { console.warn(e); W = newHomeWorld(P); }
  W.teams[0].draft = Object.keys(P.coll); W.teams[1].draft = [];
  W.phase = 'free'; W.phases = null;
  W.featureHook = (x, z, team, how) => feature(G, api, x, z, team, how);
  G.mode = 'home'; G.team = 0; G.ais = []; G.apiRef = api; window.__delveG = G; G.home = { raidT: 200 + Math.random() * 120, saveT: 10, incoming: null, kind: 'raid', heroNext: false };
  W.mapDirty = true; W.recount(); W.computeVis();
  if (P.pendingGold > 0) { W.addGold(0, P.pendingGold); P.pendingGold = 0; }
  // creatures join at their collection level
  W.spawnLevel = (k) => P.coll[k]?.lvl || 1;
  api.beginWorld(W);
  const away = offline(G, W);
  if (away) setTimeout(() => awayReport(G, api, away), 300);
  else api.note('Welcome home. Dig into the dark to find gold, lost rooms, sleeping monsters and hero tombs.');
  saveHome(G);
}
export function leave(G, api) {
  if (G.mode === 'raid') { modal('<h3 style="margin-top:0">Retreat now?</h3><p>You keep the stars and gold you already have.</p>', [['Keep raiding', null], ['Retreat', () => endRaid(G, api, G.W.result(), true)]]); return; }
  saveHome(G); api.showMenu();
}
function saveHome(G) { if (G.mode !== 'home' || !G.W) return; G.prof.home = serialize(G.W); G.prof.lastSeen = Date.now(); saveProfile(G.prof); }
if (typeof window !== 'undefined') window.addEventListener('beforeunload', () => { try { const G = window.__delveG; if (G) saveHome(G); } catch (e) { /* ignore */ } });

function defensePower(W) {
  let p = 0; for (const t of W.tiles) if (t.trap && t.trap.team === 0 && t.trap.built) p += TRAPS[t.trap.type].cost / 40;
  for (const u of W.creatures(0)) p += (u.maxhp * CREATURES[u.kind].atk) / 2500 * (1 + (u.lvl - 1) * 0.2);
  return p;
}
function offline(G, W) {
  const P = G.prof; const away = Date.now() - (P.lastSeen || Date.now()); if (away < 5 * 60e3) return null;
  const hrs = Math.min(8, away / 36e5); const lines = [];
  // gem seams and portal tribute keep working while you are away
  const gems = W.tiles.filter(t => t.t === TILE.GEM && t.seen[0]).length; const income = Math.round(hrs * (300 + gems * 400));
  const got = W.addGold(0, income); if (got) lines.push(`While you were away your imps gathered ${got} gold.`);
  const n = Date.now() < P.shieldUntil ? 0 : Math.min(2, Math.floor(hrs / 1.2 + Math.random()));
  const raids = []; for (let i = 0; i < n; i++) raids.push({ name: NAMES[Math.floor(Math.random() * NAMES.length)], size: Math.min(9, 3 + Math.floor(P.trophies / 250) + Math.floor(Math.random() * 2)), lvl: 1 + Math.floor(P.trophies / 450), seed: (Math.random() * 1e9) | 0 });
  if (!lines.length && !raids.length) return null;
  return { lines, raids };
}
// a raid that happened while you were away is really played out on a copy of your dungeon, a slice at a time so the game stays smooth; you can watch it afterwards
function playAwayRaid(G, raid, done) {
  const P = G.prof; let RW; try { RW = deserialize(P, serialize(G.W)); } catch (e) { console.warn(e); return done(null); }
  RW.teams[0].draft = []; RW.teams[1].draft = []; RW.phase = 'free'; RW.phases = null; RW.teams[0].noSpawn = true; RW.rand = rng(raid.seed); RW.computeVis();
  const pool = DRAFTABLE.filter(k => !CREATURES[k].rare); const R = rng(raid.seed + 1);
  for (let i = 0; i < raid.size; i++) { const u = RW.spawnCreature(1, pool[Math.floor(R() * pool.length)], 60.5 - R(), 22.5 + (R() - 0.5), raid.lvl); u.mode = 'raid'; u.digger = true; }
  const rec = new Recorder(serialize(RW), { who: raid.name }); const s0 = RW.teams[1].stats.stolen; const dt = 1 / 15; let t = 0;
  const slice = () => { for (let k = 0; k < 120 && t < 150; k++) { RW.step(dt); rec.sample(RW, dt); RW.events.length = 0; t += dt; if (!RW.units.some(u => u.team === 1 && !u.dead && u.kind !== 'imp')) { t = 999; break; } }
    if (t < 150) return setTimeout(slice, 0);
    const stolen = Math.round(RW.teams[1].stats.stolen - s0), won = stolen <= 0 && !RW.teams[0].heartDead; const stars = won ? 0 : Math.max(1, RW.stars(1)); const killed = RW.units.filter(u => u.team === 1 && u.dead).length;
    done({ won, stolen, stars, killed, replay: saveReplay(rec.finish({ won, stolen })) }); };
  slice();
}
function awayReport(G, api, away) {
  const P = G.prof, W = G.W, lines = away.lines.slice(); let revenge = null; const raids = away.raids.slice();
  const next = () => {
    const raid = raids.shift(); if (!raid) { saveHome(G); modal(`<h3 style="margin-top:0">While you were away</h3>${lines.map(l => `<p>${l}</p>`).join('')}${P.log[0]?.replay && !P.log[0].won ? '<p>Open 📜 to watch the raid.</p>' : ''}`, [['OK', null]].concat(revenge ? [['Revenge raid', () => raidPicker(G, api, revenge)]] : [])); return; }
    api.note(`Checking what ${raid.name} did while you were away…`);
    playAwayRaid(G, raid, (r) => {
      if (!r) { next(); return; }
      if (r.stolen) W.spend(0, Math.min(W.goldOf(0), r.stolen)); const trophyD = r.won ? 10 : -8 * r.stars; P.trophies = Math.max(0, P.trophies + trophyD);
      if (!r.won) { P.defense.lost++; P.shieldUntil = Date.now() + 4 * 36e5; revenge = { name: raid.name, trophies: Math.max(0, P.trophies + Math.round((Math.random() - 0.4) * 80)), seed: (Math.random() * 1e9) | 0 }; P.revenge.unshift(revenge); P.revenge = P.revenge.slice(0, 5); }
      else { P.defense.stopped++; P.defense.killed += r.killed; }
      P.log.unshift({ t: Date.now(), who: raid.name, stars: r.stars, gold: r.stolen, won: r.won, replay: r.replay }); P.log = P.log.slice(0, 20);
      lines.push(r.won ? `${raid.name} raided you and your dungeon held (+10 trophies, ${r.killed} raiders down).` : `${raid.name} raided you: ${'★'.repeat(r.stars)}, took ${r.stolen} gold (${trophyD} trophies). Shield on for 4 hours.`);
      if (!r.won) raids.length = 0; next();
    });
  };
  next();
}

// ---------- discoveries ----------
function feature(G, api, x, z, team, how) {
  const W = G.W, P = G.prof; const t = W.tile(x, z); const f = t.feature; if (!f || team !== 0) return;
  if (f.startsWith('lost:') && how === 'claim') {
    const room = f.slice(5); t.feature = null; t.t = TILE.ROOM; t.room = room; t.own = 0; t.hp = 260; t.maxhp = 260; W.mapDirty = true; W.recountDirty = true;
    if (!G.home.lostMsg || W.time - G.home.lostMsg > 5) { api.note(`You uncovered a lost ${ROOMS[room].name}! Free rooms.`); sfx('win'); G.home.lostMsg = W.time; }
  }
  if (f.startsWith('monster:') && how === 'dug') {
    const k = f.slice(8); t.feature = null; const lvl = 1 + Math.floor(P.trophies / 400); const u = W.spawnCreature(0, k, x + 0.5, z + 0.5, Math.min(4, lvl)); u.mode = 'guard';
    if (!P.coll[k]) P.coll[k] = { xp: 0, lvl: 1 }; W.teams[0].draft = Object.keys(P.coll);
    api.note(`A sleeping ${CREATURES[k].name} woke up and joined you!`); sfx('spawn');
  }
  if (f === 'tomb' && how === 'dug') {
    t.feature = null; const heroes = ['shardknight', 'bonelash', 'wailwraith', 'hexcaster'];
    for (let i = 0; i < 3; i++) { const u = W.spawnCreature(1, heroes[Math.floor(Math.random() * heroes.length)], x + 0.5, z + 0.5, 1 + Math.floor(P.trophies / 500)); u.mode = 'raid'; u.digger = true; }
    t.pile += 600; P.gems += 15; const what = unlockSomething(P);
    api.note(`You cracked a hero tomb! Its guardians are awake. Loot: 600 gold, 15 gems. ${what}`); sfx('horn');
  }
}

// ---------- live raids and hero invasions at home ----------
export function tick(G, api, dt) {
  if (G.mode === 'home') {
    const H = G.home, W = G.W, P = G.prof; nightTick(G, api, dt);
    H.saveT -= dt; if (H.saveT <= 0) { H.saveT = 15; saveHome(G); window.__delveG = G; }
    // keep new arrivals at collection level
    for (const u of W.units) if (u.team === 0 && u.kind !== 'imp' && !u.lvlSet) { u.lvlSet = true; const L = W.spawnLevel?.(u.kind) || 1; if (u.lvl < L) W.setLevel(u, L); }
    if (H.incoming) {
      if (G.rec) G.rec.sample(W, dt);
      H.incoming.t -= dt; const left = W.units.filter(u => u.team === 1 && !u.dead && u.kind !== 'imp' && !u.prisoner);
      if (!left.length || H.incoming.t <= 0) {
        const won = !left.length; const inc = H.incoming; H.incoming = null; const stolen = Math.round(W.teams[1].stats.stolen - inc.stolen0);
        if (won) { const g = 300 + inc.size * 80; W.addGold(0, g); P.defense.stopped++; P.defense.killed += inc.size; P.trophies += inc.hero ? 0 : 12; if (inc.hero) P.gems += 20; api.note(inc.hero ? `You beat the heroes! +20 gems, +${g} gold.` : `You stopped ${inc.name}'s raid! +12 trophies, +${g} gold.`); sfx('win'); if (inc.hero) api.note('🗝 ' + unlockSomething(P)); }
        else { for (const u of left) { u.dead = true; u.removed = true; } P.trophies = Math.max(0, P.trophies - 8); api.note(`${inc.name} got away with ${stolen} gold.`); P.revenge.unshift({ name: inc.name, trophies: P.trophies + 20, seed: (Math.random() * 1e9) | 0 }); P.revenge = P.revenge.slice(0, 5); }
        const rid = G.rec ? saveReplay(G.rec.finish({ won, stolen })) : null; G.rec = null;
        if (inc.night) nightOver(G, api, won); P.log.unshift({ t: Date.now(), who: inc.name, stars: won ? 0 : 1, gold: won ? 0 : stolen, won, live: true, replay: rid }); P.log = P.log.slice(0, 20); saveHome(G);
      }
      return;
    }
    if (Date.now() < P.shieldUntil) return;
    if (H.paused) return;
    H.raidT -= dt;
    if (H.raidT <= 0) {
      H.raidT = 240 + Math.random() * 180; const hero = H.heroNext; H.heroNext = !H.heroNext;
      const size = Math.min(9, 3 + Math.floor(P.trophies / 250) + Math.floor(Math.random() * 2)); const pool = hero ? ['shardknight', 'bonelash', 'hexcaster', 'mirewitch', 'wailwraith'] : DRAFTABLE.filter(k => !CREATURES[k].rare);
      const name = hero ? 'A hero party' : NAMES[Math.floor(Math.random() * NAMES.length)];
      for (let i = 0; i < size; i++) { const u = W.spawnCreature(1, pool[Math.floor(Math.random() * pool.length)], 60.5 - Math.random(), 22.5 + (Math.random() - 0.5), 1 + Math.floor(P.trophies / 450)); u.mode = 'raid'; u.digger = true; }
      H.incoming = { name, size, t: 150, hero, stolen0: W.teams[1].stats.stolen }; G.rec = new Recorder(serialize(W), { who: name });
      api.note(`⚠ ${name} is raiding your dungeon live! Grab, drop, slap and possess to defend.`); sfx('horn');
      const g = W.teams[1].portal; api.G.view.camT.x = Math.max(g.x - 14, 12); api.G.view.camT.z = g.z;
    }
  }
  if (G.mode === 'raid' && G.raid) {
    const W = G.W; const alive = W.creatures(0).filter(u => !u.dead).length + W.teams[0].hand.length;
    if (!alive && W.phase !== 'over' && !G.raid.ending) { G.raid.ending = true; setTimeout(() => endRaid(G, api, W.result(), false), 1200); }
    if (W.stars(0) === 3 && !G.raid.ending) { G.raid.ending = true; setTimeout(() => endRaid(G, api, W.result(), false), 1500); }
  }
}

export function hud(G, api) {
  const W = G.W, P = G.prof; const T = W.teams[0]; const lg = league(P.trophies);
  const el = document.getElementById('phase'); document.getElementById('ready').classList.add('hidden');
  if (G.mode === 'home') {
    const sh = Date.now() < P.shieldUntil ? ` · 🛡 ${Math.ceil((P.shieldUntil - Date.now()) / 6e4)}m` : '';
    el.innerHTML = `My Dungeon<small>${lg.name} · ${P.trophies}🏆 · ${P.gems}💎${sh}</small>`;
    const inc = G.home.incoming;
    document.getElementById('score').innerHTML = inc ? `<div class="sr" style="color:var(--red)">⚠ ${inc.name}</div><div class="sr"><span>Raiders left</span><span>${W.units.filter(u => u.team === 1 && !u.dead && u.kind !== 'imp').length}</span></div><div class="sr"><span>Time</span><span>${Math.ceil(inc.t)}s</span></div>`
      : `<div class="row" style="gap:4px;justify-content:flex-end"><button class="btn small" id="hRaid">⚔ Raid</button><button class="btn small" id="hNight">🌙 ${P.night || 1}</button><button class="btn small" id="hLog">📜</button><button class="btn small" id="hChest">🎁</button><button class="btn small" id="hGuild">🏰</button></div><div class="sr" style="margin-top:4px"><span>Defenses held</span><span>${P.defense.stopped} · ☠${P.defense.killed}</span></div>`;
    if (!inc) { document.getElementById('hRaid').onclick = () => raidPicker(G, api); document.getElementById('hLog').onclick = () => showLog(G); document.getElementById('hNight').onclick = () => nightPicker(G, api); document.getElementById('hChest').onclick = () => chest(G); document.getElementById('hGuild').onclick = () => guild(G); }
  } else if (G.mode === 'raid') {
    el.innerHTML = `Raid: ${G.raid.opp.name} ${Math.floor(W.phaseLeft / 60)}:${String(Math.ceil(W.phaseLeft) % 60).padStart(2, '0')}<small>Drop your army on your camp, then send them in</small>`;
    const st = W.stars(0);
    document.getElementById('score').innerHTML = `<div class="sr"><span>Stars</span><span class="stars">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span></div><div class="sr"><span>Wrecked</span><span>${Math.round(W.destruction(1) * 100)}%</span></div><div class="sr"><span>Gold stolen</span><span>${Math.round(T.stats.stolen)}</span></div><div class="sr"><span>Kills</span><span>${T.stats.kills}</span></div>`;
  }
}

// ---------- modals ----------
export function modal(html, buttons) {
  const m = document.getElementById('modal'); m.classList.remove('hidden');
  m.innerHTML = `<div class="card">${html}<div class="row" style="margin-top:10px">${buttons.map((b, i) => `<button class="btn small ${i === 0 ? '' : 'gold'}" data-i="${i}">${b[0]}</button>`).join('')}</div></div>`;
  m.onclick = (e) => { const b = e.target.closest('button[data-i]'); if (!b) { if (e.target === m) m.classList.add('hidden'); return; } m.classList.add('hidden'); const f = buttons[+b.dataset.i][1]; if (f) f(); };
  return m;
}
function showLog(G) {
  const P = G.prof;
  modal(`<h3 style="margin-top:0">Defense log</h3><p>Raids stopped: ${P.defense.stopped} · Raiders killed: ${P.defense.killed} · Raids lost: ${P.defense.lost}</p>${P.log.length ? P.log.map(l => `<div class="opp"><div>${l.who}${l.live ? ' (live)' : ''}<small>${new Date(l.t).toLocaleString()}</small></div><div>${l.won ? '🛡 held' : '★'.repeat(l.stars) + ' · -' + l.gold + '💰'}${hasReplay(l.replay) ? ` <button class="btn small" data-rp="${l.replay}">▶ Watch</button>` : ''}</div></div>`).join('') : '<p>No raids yet.</p>'}
    ${P.revenge.length ? '<h3>Revenge</h3>' + P.revenge.map((r, i) => `<div class="opp"><div>${r.name}<small>${r.trophies} trophies</small></div><button class="btn small gold" data-rv="${i}">Revenge</button></div>`).join('') : ''}`, [['Close', null]]);
  document.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { document.getElementById('modal').classList.add('hidden'); startReplay(G, G.apiRef, b.dataset.rp); });
  document.querySelectorAll('[data-rv]').forEach(b => b.onclick = () => { const r = P.revenge.splice(+b.dataset.rv, 1)[0]; document.getElementById('modal').classList.add('hidden'); startRaid(G, G.apiRef, { ...r, revenge: true }); });
}
function chest(G) {
  const P = G.prof; const ready = P.daily.wins >= 3 && !P.daily.claimed;
  modal(`<h3 style="margin-top:0">Daily raid chest</h3><p>Win 3 raids today to open it: ${Math.min(3, P.daily.wins)}/3</p><div class="stars3">${'🟪'.repeat(Math.min(3, P.daily.wins))}${'⬛'.repeat(Math.max(0, 3 - P.daily.wins))}</div>`, ready ? [['Later', null], ['Open chest', () => { P.daily.claimed = true; P.gems += 40; G.W.addGold(0, 1500); const u = unlockSomething(P); saveProfile(P); modal(`<h3>Chest opened!</h3><p>+40 gems · +1500 gold<br>🗝 ${u}</p>`, [['Nice', null]]); sfx('win'); }]] : [['OK', null]]);
}
function guild(G) {
  const P = G.prof;
  if (!P.guild) { modal(`<h3 style="margin-top:0">Join a guild</h3><p>Guild members' raid stars add up in the weekend guild war.</p>${GUILDS.map((g, i) => `<div class="opp"><div>${g}<small>${12 + i * 3} members</small></div><button class="btn small gold" data-g="${i}">Join</button></div>`).join('')}`, [['Close', null]]);
    document.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { P.guild = { name: GUILDS[+b.dataset.g], war: { id: weekId(), stars: 0 } }; saveProfile(P); document.getElementById('modal').classList.add('hidden'); guild(G); }); return; }
  if (P.guild.war.id !== weekId()) P.guild.war = { id: weekId(), stars: 0 };
  const R = rng(weekId().split('').reduce((a, c) => a + c.charCodeAt(0), 0)); const us = P.guild.war.stars + Math.round(40 + R() * 60), them = Math.round(60 + R() * 70);
  const rival = GUILDS.filter(g => g !== P.guild.name)[Math.floor(R() * 4)];
  modal(`<h3 style="margin-top:0">${P.guild.name}</h3><p>Guild war this week vs <b>${rival}</b></p><div class="opp"><div>${P.guild.name}<small>your stars: ${P.guild.war.stars}</small></div><div class="stars">${us}★</div></div><div class="opp"><div>${rival}</div><div class="stars">${them}★</div></div><p style="font-size:13px;color:var(--dim)">Other members are simulated until online play arrives. Your raid stars count for real.</p>`, [['Close', null], ['Leave guild', () => { P.guild = null; saveProfile(P); }]]);
}

// ---------- raiding other dungeons ----------
function opponents(P) {
  const list = []; for (let i = 0; i < 3; i++) { const t = Math.max(0, P.trophies + Math.round((Math.random() - 0.5) * 300)); list.push({ name: NAMES[Math.floor(Math.random() * NAMES.length)], trophies: t, seed: (Math.random() * 1e9) | 0 }); }
  const wk = weekId(); list.push({ name: 'Dungeon of the Week', trophies: 1200, seed: wk.split('').reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0, weekly: true });
  return list;
}
export function raidPicker(G, api, revenge) {
  G.apiRef = api; const P = G.prof; const opps = (revenge ? [{ ...revenge, revenge: true }] : []).concat(opponents(P));
  const army = G.W.creatures(0).filter(u => !u.dead);
  if (!army.length) { modal('<h3 style="margin-top:0">No army yet</h3><p>Build rooms so creatures come through your portal, then raid.</p>', [['OK', null]]); return; }
  modal(`<h3 style="margin-top:0">Pick a dungeon to raid</h3><p style="font-size:13px">You bring up to 12 of your ${army.length} creatures. They come home afterwards, wounded or not.</p>${opps.map((o, i) => `<div class="opp"><div>${o.revenge ? '⚔ Revenge: ' : ''}${o.name}<small>${o.weekly ? `Same dungeon for everyone this week · your best ${P.week.best ? P.week.best + 's to 3 stars' : 'none yet'}` : o.trophies + ' trophies · loot about ' + (800 + o.trophies * 2)}</small></div><button class="btn small gold" data-o="${i}">Raid</button></div>`).join('')}`, [['Cancel', null]]);
  document.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { document.getElementById('modal').classList.add('hidden'); startRaid(G, api, opps[+b.dataset.o]); });
}
function startRaid(G, api, opp) {
  saveHome(G); const P = G.prof; const home = G.W;
  const army = home.creatures(0).filter(u => !u.dead).sort((a, b) => b.lvl - a.lvl || b.maxhp - a.maxhp).slice(0, 12).map(u => ({ kind: u.kind, lvl: u.lvl, xp: u.xp, id: u.id }));
  const W = new World({ W: 46, H: 30, seed: opp.seed, mode: 'raid' }); const R = rng(opp.seed);
  for (let z = 0; z < W.H; z++) for (let x = 0; x < W.W; x++) { const t = W.tile(x, z); t.t = (x === 0 || z === 0 || x === W.W - 1 || z === W.H - 1) ? TILE.HARD : TILE.ROCK; }
  for (let z = 11; z <= 19; z++) for (let x = 2; x <= 7; x++) W.setTile(x, z, TILE.CLAIM, 0);
  W.placeHeart(0, 4, 15); W.teams[0].noSpawn = true; W.teams[0].portal = { x: 6, z: 15 };
  for (const row of [15, 8 + Math.floor(R() * 3), 20 + Math.floor(R() * 3)]) for (let x = 8; x <= 28; x++) W.setTile(x, row, TILE.FLOOR);
  for (let z = 8; z <= 22; z++) W.setTile(28, z, TILE.FLOOR);
  for (let z = 12; z <= 18; z++) for (let x = 33; x <= 41; x++) W.setTile(x, z, TILE.CLAIM, 1);
  W.placeHeart(1, 38, 15); W.teams[1].portal = { x: 34, z: 13 }; W.setTile(34, 13, TILE.PORTAL, 1); W.teams[1].noSpawn = true;
  for (let x = 29; x <= 32; x++) W.setTile(x, 15, TILE.FLOOR);
  const lvl = opp.weekly ? 'hard' : opp.trophies > 900 ? 'hard' : opp.trophies > 300 ? 'normal' : 'easy';
  const draft = DRAFTABLE.slice().sort(() => R() - 0.5).slice(0, 5); W.teams[1].draft = ['grubling', ...draft];
  const ai = instantBuild(W, 1, 0, { level: lvl, traps: Math.round(5 + opp.trophies / 150), loot: 800 + opp.trophies * 2 });
  W.teams[1].heartGold += 300 + opp.trophies;
  const n = Math.round(4 + opp.trophies / 200 + R() * 3); const elig = W.teams[1].draft;
  for (let i = 0; i < Math.min(14, n); i++) { const H = W.teams[1].heart; const u = W.spawnCreature(1, elig[Math.floor(R() * elig.length)], H.x + 0.5 + (R() - 0.5) * 4, H.z + 0.5 + (R() - 0.5) * 4, 1 + Math.floor(opp.trophies / 500)); u.mode = 'guard'; }
  for (let i = 0; i < 3; i++) W.spawnImp(1);
  for (const a of army) { const u = W.spawnCreature(0, a.kind, 3.5 + Math.random() * 3, 12.5 + Math.random() * 6, a.lvl); u.xp = a.xp; u.homeId = a.id; u.mode = 'raid'; }
  // first few start in your hand so you can drop them where you want
  W.computeVis(); W.recount();
  for (const u of W.creatures(0).slice(0, 4)) { u.mode = 'raid'; W.grab(0, u.id); }
  for (const t of W.tiles) t.seen[0] = 1; // you scouted it before attacking
  W.phases = [['raid', 180]]; W.setPhase('raid', 180);
  G.mode = 'raid'; G.team = 0; G.ais = [ai]; ai.raidSent = true; G.raid = { opp, home, army, start: Date.now() };
  api.beginWorld(W); G.view.camT.x = 14; G.view.camT.z = 15;
  api.note(`Raiding ${opp.name}. Your army marches in. Drop the four in your hand, possess a brute, fire your spells. 3 minutes.`);
  sfx('horn');
}
export function onOver(G, api, result) { if (G.mode === 'raid' && !G.raid.ending) { G.raid.ending = true; endRaid(G, api, result, false); } }
function endRaid(G, api, r, retreat) {
  const P = G.prof, W = G.W, R = G.raid; if (!R || R.done) return; R.done = true;
  const stars = W.stars(0), stolen = Math.round(W.teams[0].stats.stolen + W.creatures(0).reduce((a, u) => a + (u.carry || 0) * 0, 0)), kills = W.teams[0].stats.kills;
  const tr = stars ? 8 + stars * 7 + Math.max(0, Math.round((R.opp.trophies - P.trophies) / 20)) : -6;
  P.trophies = Math.max(0, P.trophies + tr); P.best = Math.max(P.best, P.trophies);
  const loot = stolen + stars * 150; P.pendingGold += loot; const lines = [`${tr >= 0 ? '+' : ''}${tr} trophies`, `+${loot} gold to your Treasury`];
  if (stars) { P.daily.wins++; if (P.guild) { if (P.guild.war.id !== weekId()) P.guild.war = { id: weekId(), stars: 0 }; P.guild.war.stars += stars; lines.push(`+${stars}★ for ${P.guild.name}`); } }
  if (R.opp.weekly && stars === 3) { const s = Math.round((Date.now() - R.start) / 1000); if (!P.week.best || s < P.week.best) { P.week.best = s; lines.push(`New best on the Dungeon of the Week: ${s}s`); } }
  if (P.daily.wins === 3 && !P.daily.claimed) lines.push('🎁 Daily raid chest is ready to open');
  // creatures go home with their experience
  const byHome = new Map(); for (const u of W.units) if (u.team === 0 && u.homeId) byHome.set(u.homeId, u);
  for (const hu of R.home.units) { const ru = byHome.get(hu.id); if (!ru) continue; hu.xp = ru.xp; if (ru.lvl > hu.lvl) R.home.setLevel(hu, ru.lvl); hu.hp = ru.dead ? hu.maxhp * 0.3 : Math.max(hu.maxhp * 0.3, ru.hp); addXp(P, hu.kind, Math.round(ru.xp * 0.3)); }
  P.home = serialize(R.home); saveProfile(P);
  const st = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  G.mode = 'home'; G.raid = null;
  api.show('result'); G.lastSeason = r && !retreat ? 70 : 30; addSeasonXp(G.prof, G.lastSeason, 'delvewar'); api.achieve?.({ raidWon: (r?.stars || 0) > 0, stars: r?.stars || 0, stolen: r?.stolen?.[0] || 0, kills: r?.kills?.[0] || 0 }); saveProfile(G.prof);
  const el = document.getElementById('result');
  el.innerHTML = `<div class="big" style="color:${stars ? 'var(--gold)' : 'var(--red)'}">${stars ? 'Raid won' : retreat ? 'Retreated' : 'Raid failed'}</div><div class="stars3">${st}</div><div class="card" style="text-align:center">${Math.round(W.destruction(1) * 100)}% wrecked · ${stolen} gold stolen · ${kills} kills<br>${lines.join('<br>')}</div><div class="row"><button class="btn gold" id="rHome2">Back to my dungeon</button></div>`;
  document.getElementById('rHome2').onclick = () => enterHome(G, api);
  sfx(stars ? 'win' : 'lose');
}

export const _test = { newHomeWorld, serialize, deserialize, defensePower, playAwayRaid: (...a) => playAwayRaid(...a) };

// ---------- hero nights: a solo defense mode, a little harder each night you survive ----------
const NIGHT_HEROES = ['shardknight', 'hexcaster', 'skulker', 'bonelash', 'mirewitch', 'wailwraith', 'stonehide'];
function nightPicker(G, api) {
  const P = G.prof; const n = P.night || 1; if (G.home.incoming) return;
  modal(`<h3 style="margin-top:0">🌙 Night ${n}: hero invasion</h3><p>Three waves of knights, wizards and thieves come through the hero gate, each night stronger than the last. Keep them from your gold and your Heart.</p><p>Win: +${300 + n * 150} gold and +${10 + n * 5} 💎. Each night you survive, the next one is harder.</p>`, [['Not now', null], ['Start the night', () => startNight(G, api)]]);
}
function nightWave(G, api, k) { setTimeout(() => vo('hero_atk', { force: true }), 400);
  const W = G.W, P = G.prof, n = P.night || 1; const size = Math.min(12, 1 + n + k); const lvl = Math.min(5, 1 + Math.floor((n - 1) / 2) + (k === 2 && n >= 3 ? 1 : 0));
  const pool = NIGHT_HEROES.slice(0, Math.min(NIGHT_HEROES.length, 2 + n));
  for (let i = 0; i < size; i++) { const u = W.spawnCreature(1, pool[(i + k) % pool.length], 60.5 - Math.random(), 22.5 + (Math.random() - 0.5), lvl); u.mode = 'raid'; u.digger = true; }
  G.home.incoming.size += size; api.note(`🌙 Wave ${k + 1} of 3: ${size} heroes at the gate.`); sfx('horn');
}
function startNight(G, api) {
  const W = G.W, H = G.home, n = G.prof.night || 1; if (H.incoming) return;
  H.incoming = { name: `Night ${n} heroes`, size: 0, t: 210, hero: true, night: { n, wave: 0, next: 0 }, stolen0: W.teams[1].stats.stolen }; G.rec = new Recorder(serialize(W), { who: `Night ${n} heroes` });
  nightWave(G, api, 0); H.incoming.night.wave = 1; H.incoming.night.next = 45;
  const g = W.teams[1].portal; G.view.camT.x = Math.max(g.x - 14, 12); G.view.camT.z = g.z;
}
export function nightTick(G, api, dt) { const inc = G.home?.incoming; if (!inc || !inc.night || inc.night.wave >= 3) return; inc.night.next -= dt; if (inc.night.next <= 0) { nightWave(G, api, inc.night.wave); inc.night.wave++; inc.night.next = 45; inc.t = Math.max(inc.t, 90); } }
function nightOver(G, api, won) {
  const P = G.prof, n = P.night || 1;
  if (won) { const g = 300 + n * 150, gems = 10 + n * 5; G.W.addGold(0, g); P.gems += gems; P.night = n + 1; api.note(`🌙 You survived night ${n}! +${g} gold, +${gems} 💎. Night ${n + 1} will be harder.`); sfx('win'); api.achieve?.({}); }
  else { const T = G.W.teams[0]; if (T.heartDead) { T.heartDead = false; T.heartHp = T.heartMax; } api.note(`🌙 The heroes broke through on night ${n}. Rebuild and try again.`); }
}

// ---------- replays ----------
export function startReplay(G, api, id) {
  const rep = loadReplay(id); if (!rep) { api.note('That replay is no longer saved.'); return; }
  saveHome(G); let W; try { W = deserialize(G.prof, rep.snap); } catch (e) { console.warn(e); api.note('That replay could not be opened.'); return; }
  W.units = []; W.phase = 'free'; W.phases = null; W.teams[1].noSpawn = true; W.teams[0].noSpawn = true;
  G.mode = 'replay'; G.team = 0; G.ais = []; G.rp = { rep, t: 0, speed: 1, units: new Map(), ev: 0 };
  api.beginWorld(W); const g = W.teams[1].portal; G.view.camT.x = Math.max(g.x - 14, 12); G.view.camT.z = g.z;
  api.note(`Watching ${rep.meta.who}'s raid on your dungeon. Use 1×, 2× or 4× to change speed.`);
}
export function replayTick(G, api, dt) {
  const R = G.rp, W = G.W; if (!R) return; R.t = Math.min(R.rep.len, R.t + dt * R.speed);
  applyFrame(W, R.rep, R.t, R.units);
  while (R.ev < R.rep.ev.length && R.rep.ev[R.ev][0] <= R.t) { const e = R.rep.ev[R.ev++][1]; if (e.team === undefined || e.type !== 'note') { G.view.onEvent(e); if (e.type === 'trap') sfx(e.trap === 'boulder' || e.trap === 'collapse' ? 'boom' : 'trap'); if (e.type === 'death') sfx('die'); } }
  if (R.t >= R.rep.len && !R.done) { R.done = true; api.note(R.rep.result.won ? 'Replay over: your dungeon held.' : `Replay over: they got away with ${R.rep.result.stolen} gold.`); }
}
export function replayHud(G, api) {
  const R = G.rp; const el = document.getElementById('phase'); document.getElementById('ready').classList.add('hidden');
  el.innerHTML = `Replay: ${R.rep.meta.who}<small>${Math.floor(R.t / 60)}:${String(Math.floor(R.t) % 60).padStart(2, '0')} / ${Math.floor(R.rep.len / 60)}:${String(Math.floor(R.rep.len) % 60).padStart(2, '0')}</small>`;
  const sc = document.getElementById('score'); if (sc.dataset.rp !== String(R.speed) + R.done) { sc.dataset.rp = String(R.speed) + R.done;
    sc.innerHTML = `<div class="row" style="gap:4px;justify-content:flex-end">${[1, 2, 4].map(s => `<button class="btn small ${R.speed === s ? 'gold' : ''}" data-sp="${s}">${s}×</button>`).join('')}<button class="btn small" id="rpExit">← Home</button></div>${R.rep.result.won ? '' : `<div class="row" style="justify-content:flex-end;margin-top:4px"><button class="btn small gold" id="rpRev">⚔ Revenge</button></div>`}`;
    sc.querySelectorAll('[data-sp]').forEach(b => b.onclick = () => { R.speed = +b.dataset.sp; });
    document.getElementById('rpExit').onclick = () => { G.rp = null; enterHome(G, api); };
    const rv = document.getElementById('rpRev'); if (rv) rv.onclick = () => { G.rp = null; enterHome(G, api); setTimeout(() => raidPicker(G, api, { name: R.rep.meta.who, trophies: G.prof.trophies + 20, seed: (Math.random() * 1e9) | 0 }), 200); }; }
}

