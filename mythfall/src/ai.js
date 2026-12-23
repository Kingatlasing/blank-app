// Computer opponent for Mythfall: runs the economy, army, champion and god powers for one side.
import { UNITS, GODS, POWERS, AGES, BUILDS, UPGRADES } from './data.js';
const LV = { easy: { think: 1.2, army: 12, power: 0.5, tame: 0.3 }, normal: { think: 0.7, army: 9, power: 0.8, tame: 0.55 }, hard: { think: 0.4, army: 7, power: 1, tame: 0.8, wonder: true } };
export class AI {
  constructor(W, team, level = 'normal', opts = {}) { this.W = W; this.t = team; this.L = LV[level] || LV.normal; this.th = 0; this.pt = 0; this.mode = 'grow'; this.passive = !!opts.passive; }
  update(dt) {
    const W = this.W, t = this.t, T = W.teams[t]; const c = T.champ;
    if (c && !c.dead) W.controlChamp(t, 0, 0, { ai: true });
    this.th -= dt; this.pt -= dt; if (this.th > 0) return; this.th = this.L.think;
    const mine = W.units.filter(u => u.team === t && !u.dead); const army = mine.filter(u => !u.champ && u.kind !== 'gatherer' && !u.prey && !u.naval); const gath = mine.filter(u => u.kind === 'gatherer').length;
    // economy: villagers, buildings, ages, then troops from every building that trains them
    const nextAge = AGES[T.age]; const saving = nextAge && T.ageT <= 0 && W.time > 80 * T.age && gath >= 10;
    const has = (k, done) => W.builds.filter(b => b.team === t && !b.dead && b.kind === k && (!done || b.done)).length;
    const home = T.home; const wantVill = 12 + T.age * 4;
    if (gath >= 6 && !W.units.some(u => u.team === t && u.kind === 'scout' && !u.dead) && !T.temple.queue.includes('scout') && W.canAfford(t, UNITS.scout.cost)) W.train(t, 'scout');
    if (gath < wantVill && T.temple.queue.length < (gath < 6 ? 3 : 2) && W.pop(t) < W.popCap(t)) W.train(t, 'gatherer');
    // what to build next
    const plan = [];
    if (W.popCap(t) - W.pop(t) <= 3 && W.popCap(t) < AGES[T.age - 1].pop && !W.builds.some(b => b.team === t && b.kind === 'house' && !b.done && !b.dead)) plan.push('house');
    if (!has('barracks')) plan.push('barracks');
    if (!has('store') && W.time > 40) plan.push('store');
    if (has('farm') < Math.min(6, Math.floor(gath / 4)) && W.berries.filter(n => n.food > 0 && Math.hypot(n.x - home.x, n.z - home.z) < 25).length === 0) plan.push('farm');
    if (!has('hall') && W.time > 120) plan.push('hall');
    if (T.age >= 2 && !has('den')) plan.push('den');
    if (has('barracks', true) && has('barracks') < 2 && T.age >= 2) plan.push('barracks');
    if (W.time > 300 && has('tower') < 3) plan.push('tower');
    if (W.time > 240 && has('archer') < 2) plan.push('archer');
    if (W.hasWater && W.time > 150 && !has('dock') && gath >= 10) plan.push('dock');
    { const near = W.mines.filter(m => m.gold > 0 && Math.hypot(m.x - home.x, m.z - home.z) < 30).length; if (W.time > 200 && near <= 1 && !this.expandAt) { const far = W.mines.filter(m => m.gold > 400 && !W.builds.some(b => b.team === 1 - t && !b.dead && Math.hypot(b.x - m.x, b.z - m.z) < 16)).sort((p, q) => Math.hypot(p.x - home.x, p.z - home.z) - Math.hypot(q.x - home.x, q.z - home.z))[0]; if (far) this.expandAt = { x: far.x, z: far.z }; }
      if (this.expandAt && !W.builds.some(b => b.team === t && !b.dead && b.kind === 'store' && Math.hypot(b.x - this.expandAt.x, b.z - this.expandAt.z) < 10)) plan.push('store'); else if (this.expandAt && W.time > 300 && !W.builds.some(b => b.team === t && !b.dead && b.kind === 'tower' && Math.hypot(b.x - this.expandAt.x, b.z - this.expandAt.z) < 12)) plan.push('tower'); }
    if (this.L.wonder && T.age >= 3 && !has('wonder') && W.canAfford(t, BUILDS.wonder.cost)) plan.push('wonder');
    // the fleet: fishing boats while there are fish, then warships
    const dock = W.builds.find(b => b.team === t && b.kind === 'dock' && b.done && !b.dead); if (dock && dock.queue.length < 2) { const n = (k) => W.units.filter(u => u.team === t && u.kind === k && !u.dead).length + dock.queue.filter(q => q === k).length; const fishLeft = W.fish.some(f => f.food > 0 && W.seaArea[W.cellOf(f.x, f.z)] === W.seaArea[W.cellOf(dock.water.x, dock.water.z)]);
      if (fishLeft && n('fishboat') < 3) W.train(t, 'fishboat'); else if (W.time > 300 && W.seaSize(dock.water) > 400 && n('galley') < 2 + T.age) W.train(t, 'galley'); else if (T.age >= 2 && W.seaSize(dock.water) > 400 && n('siegeship') < 1) W.train(t, 'siegeship'); else if (T.age >= 2 && W.seaSize(dock.water) > 80 && n('ramship') < 1 && W.units.some(u => u.team === 1 - t && u.naval && !u.dead)) W.train(t, 'ramship'); else if (T.age >= 2 && W.seaSize(dock.water) > 400 && n('fireship') < 1 && T.favor > 30) W.train(t, 'fireship'); else if (T.age >= 2 && W.seaSize(dock.water) > 400 && n('shark') < 2 && T.favor > 60) W.train(t, 'shark'); else if (this.mode === 'attack' && this.raidSea(dock) && n('transport') < 1 && W.rand() < 0.3) W.train(t, 'transport'); }
    this.shoreRaid(army);
    T.navyHunt = this.mode === 'attack' || W.units.filter(u => u.team === t && u.naval && !u.dead && !UNITS[u.kind].fisher && !UNITS[u.kind].carry).length >= 4;
    if (T.wood > 400 && has('farm') < 8 && gath >= 6) plan.push('farm');
    for (const k of plan) { if (W.canAfford(t, BUILDS[k].cost)) { const p = this.spot(k); if (p) { W.placeBuild(t, k, p.x, p.z); break; } } else if (k === 'house' || k === 'barracks') break; }
    // split villagers by what is short
    // split villagers by what is short (the computer sets its split directly; players use the + buttons)
    const sp = { food: 4, hunt: W.units.some(v => v.prey && (!v.dead || v.meat > 0) && Math.hypot(v.x - home.x, v.z - home.z) < 30) ? 2 : 0, wood: plan.length ? 4 : 2, gold: T.age >= 2 || W.time > 150 ? 4 : 2, favor: W.time > 90 ? 2 : 1, stone: W.time > 60 ? 2 : 1 }; if ((T.stone || 0) < 120) sp.stone += 1; if ((T.stone || 0) > 600) sp.stone = 0;
    if (T.food < 150) sp.food += 3; if (T.wood < 100 && plan.length) sp.wood += 2; if (T.gold < 100) sp.gold += 2; if (T.wood > 800) sp.wood = 1; if (T.gold > 1200) sp.gold = 1; if (T.food > 1200) sp.food = 1; if (T.favor > 200) sp.favor = 0;
    T.split = sp;
    if (saving && W.canAfford(t, nextAge.cost)) { const o = GODS[T.god].minors?.[T.age - 1] || []; W.ageUp(t, o[Math.floor(W.rand() * o.length)]); }
    // upgrades: when there is spare, research one at a building that is free
    if (!saving && W.rand() < 0.3) { const opts = Object.entries(UPGRADES).filter(([id, U]) => !T.ups[id] && U.age <= T.age && (!U.need || T.ups[U.need]) && Object.entries(U.cost).every(([r, v]) => T[r] >= v * 2)); for (const [id, U] of opts.sort(() => W.rand() - 0.5)) { const b = W.builds.find(x => x.team === t && x.kind === U.b && x.done && !x.dead && !x.res); if (b && !W.research(t, b.id, id)) break; } }
    else if ((!saving || W.rand() < 0.3) && (gath >= wantVill - 3 || T.food >= 150)) for (const b of W.builds) {
      if (b.team === t && !b.dead && b.done && b.kind === 'temple' && !T.avatarUsed && T.age >= 3 && W.time >= 600 && T.favor >= 160 && T.gold >= 420) W.train(t, 'avatar_' + T.god);
      if (b.team === t && !b.dead && b.done && b.kind === 'temple' && b.queue.length < 2 && W.rand() < 0.3) { const my = BUILDS.temple.trains.filter(k => UNITS[k].minor && (T.minors || []).includes(UNITS[k].minor) && UNITS[k].age <= T.age); if (my.length) W.train(t, my[Math.floor(W.rand() * my.length)]); }
      if (b.team !== t || b.dead || !b.done || b.kind === 'temple' || b.kind === 'dock' || !BUILDS[b.kind].trains || b.queue.length >= 2) continue;
      const opts = BUILDS[b.kind].trains.filter(k => UNITS[k].age <= T.age); const want = opts[Math.floor(W.rand() * opts.length)]; if (want) W.train(t, want);
    }
    // what to do with the army
    const threat = W.units.filter(u => !u.dead && u.team === 1 - t && Math.hypot(u.x - home.x, u.z - home.z) < 18);
    if (threat.length >= 2) { this.mode = 'defend'; this.wasDefending = true; }
    else if (this.wasDefending && army.length >= Math.max(5, this.L.army * 0.6) && !this.passive) { this.wasDefending = false; this.mode = 'attack'; this.counterUntil = W.time + 60; W.emit({ type: 'counter', team: t }); }
    else if (this.counterUntil > W.time) this.mode = 'attack';
    else if (army.length >= this.L.army + T.age * 2 && !this.passive) this.mode = 'attack';
    else if (army.length < 3) this.mode = 'grow';
    else if (this.mode === 'defend') this.mode = 'grow';
    if (c && !c.dead) {
      if (c.hp < c.maxhp * 0.28) { c.aiOrder = 'follow'; c.aiMove = { x: home.x, z: home.z }; W.setOrder(t, 'defend'); }
      else if (this.mode === 'defend') { W.setOrder(t, 'defend'); c.aiOrder = 'defend'; c.aiMove = { x: threat[0]?.x ?? home.x, z: threat[0]?.z ?? home.z }; }
      else if (this.mode === 'attack') { W.setOrder(t, 'follow'); c.aiOrder = 'attack'; c.aiMove = null; }
      else if (c.relic != null) { W.setOrder(t, 'follow'); c.aiOrder = 'follow'; c.aiMove = { x: T.temple.x, z: T.temple.z }; }
      else if (W.relics?.some(r => r.home < 0 && r.carrier == null) && W.rand() < 0.5) { const r = W.relics.filter(r => r.home < 0 && r.carrier == null).sort((a, b) => Math.hypot(a.x - c.x, a.z - c.z) - Math.hypot(b.x - c.x, b.z - c.z))[0]; W.setOrder(t, 'follow'); c.aiOrder = 'follow'; c.aiMove = { x: r.x, z: r.z }; }
      else { // grow: take the nearest shrine not ours, with the army in tow
        const s = W.shrines.filter(s => s.own !== t).sort((a, b) => Math.hypot(a.x - c.x, a.z - c.z) - Math.hypot(b.x - c.x, b.z - c.z))[0];
        W.setOrder(t, 'follow'); c.aiOrder = 'follow'; c.aiMove = s ? { x: s.x, z: s.z } : { x: home.x + (t ? -10 : 10), z: home.z };
      }
      // tame a nearby hurt beast
      const b = W.tryTame(t); if (b && b.hp < b.maxhp * 0.6 && W.rand() < 0.5) W.tameResult(t, b, this.L.tame + W.rand() * 0.3);
    }
    if (this.pt <= 0 && W.rand() < this.L.power) { this.pt = 2; this.usePower(); }
  }
  // find a free spot for a building near home, toward the middle of the map
  // a shore spot for a Dock, near the town or any of the side's buildings
  // a shore raid: load a few soldiers on a transport, sail to the coast nearest the enemy temple, land them there and send them in
  // is there water near the enemy temple that a boat from our dock can reach?
  raidSea(dock) { const W = this.W, foe = W.teams[1 - this.t]?.temple; if (!foe || !dock?.water) return null; const p = W.nearestOpen(foe.x, foe.z, true, 26); if (!p) return null; const A = W.seaArea; return A[W.cellOf(p[0], p[1])] === A[W.cellOf(dock.water.x, dock.water.z)] && Math.hypot(p[0] - dock.water.x, p[1] - dock.water.z) > 25 ? p : null; }
  shoreRaid(army) { const W = this.W, t = this.t; const foe = W.teams[1 - t]?.temple; if (!foe || foe.dead) return; let R = this.raid;
    if (R) { const ship = W.units.find(u => u.id === R.ship && !u.dead); if (!ship) { this.raid = null; return; } const aboard = W.units.filter(u => u.inside === ship.id && !u.dead);
      if (R.phase === 'load') { if (aboard.length >= R.n || W.time > R.until) { if (!aboard.length) { this.raid = null; return; } const p = this.raidSea({ water: ship }); if (!p) { if (aboard.length) W.unload(t, ship.id); this.raid = null; return; } R.phase = 'sail'; R.to = p; R.until = W.time + 90; } }
      if (R.phase === 'sail') { W.command(t, [ship.id], R.to[0], R.to[1]); if (Math.hypot(ship.x - R.to[0], ship.z - R.to[1]) < 4 || W.time > R.until) { if (!W.unload(t, ship.id)) { const ids = aboard.map(u => u.id); W.command(t, ids, foe.x, foe.z, foe.id); W.emit({ type: 'shoreRaid', team: t, x: ship.x, z: ship.z }); this.raid = null; } else if (W.time > R.until) { R.phase = 'home'; R.until = W.time + 60; } } }
      if (R.phase === 'home') { const d = W.builds.find(b => b.team === t && b.kind === 'dock' && !b.dead && b.water); if (!d) { this.raid = null; return; } W.command(t, [ship.id], d.water.x, d.water.z); if (!W.unload(t, ship.id) || W.time > R.until) this.raid = null; }
      return; }
    if (this.mode !== 'attack' || this.nextRaid > W.time) return; const ship = W.units.find(u => u.team === t && u.kind === 'transport' && !u.dead && !W.units.some(v => v.inside === u.id)); if (!ship) return;
    const troops = army.filter(u => !u.inside && !UNITS[u.kind]?.flying && Math.hypot(u.x - ship.x, u.z - ship.z) < 40).slice(0, 6); if (troops.length < 4) return;
    if (W.load(t, ship.id, troops.map(u => u.id))) return; this.raid = { ship: ship.id, phase: 'load', n: troops.length, until: W.time + 40 }; this.nextRaid = W.time + 150; }
  dockSpot() { const W = this.W, t = this.t; if (this.noDock > W.time) return null; const mine = W.builds.filter(b => b.team === t && !b.dead && b.done); let best = null, bd = 1e9;
    for (let i = 0; i < 260; i++) { const b = mine[Math.floor(W.rand() * mine.length)]; const r = 3 + W.rand() * (b.kind === 'temple' ? 46 : 20), a = W.rand() * 6.28; const x = b.x + Math.cos(a) * r, z = b.z + Math.sin(a) * r; if (W.spotOk(t, 'dock', x, z)) continue; const d = Math.hypot(x - W.teams[t].home.x, z - W.teams[t].home.z); if (d < bd) { bd = d; best = { x, z }; } }
    if (!best) this.noDock = W.time + 60; return best; }
  spot(kind) {
    if (kind === 'dock') return this.dockSpot();
    const W = this.W, t = this.t, h = W.teams[t].home; const inward = t ? -1 : 1;
    if ((kind === 'store' || kind === 'tower') && this.expandAt) for (let i = 0; i < 60; i++) { const a = W.rand() * 6.28, r = 4 + W.rand() * 6; const x = this.expandAt.x + Math.cos(a) * r, z = this.expandAt.z + Math.sin(a) * r; if (!W.spotOk(t, kind, x, z)) return { x, z }; }
    for (let i = 0; i < 40; i++) { const r = 7 + W.rand() * 18, a = (W.rand() - 0.5) * Math.PI * 1.4; let x = h.x + Math.cos(a) * r * inward, z = h.z + Math.sin(a) * r; if (kind === 'store') { const g = W.groves.filter(n => n.wood > 0).sort((p, q) => Math.hypot(p.x - h.x, p.z - h.z) - Math.hypot(q.x - h.x, q.z - h.z))[0]; if (g) { x = g.x + (W.rand() - 0.5) * 10; z = g.z + (W.rand() - 0.5) * 10; } } if (!W.spotOk(t, kind, x, z)) return { x, z }; }
    return null;
  }
  usePower() {
    const W = this.W, t = this.t, T = W.teams[t];
    for (const key of W.powersOf(t)) {
      const P = POWERS[key]; if (P.age > T.age || (T.cds[key] || 0) > 0 || T.favor < P.favor) continue;
      const foes = W.units.filter(u => !u.dead && u.team === 1 - t); const friends = W.units.filter(u => !u.dead && u.team === t);
      const best = (list, r) => { let b = null, bn = 0; for (const u of list) { const n = list.filter(v => Math.hypot(v.x - u.x, v.z - u.z) < r).length; if (n > bn) { bn = n; b = u; } } return [b, bn]; };
      if (['bolt', 'gale', 'tempest', 'vines', 'flare', 'plague', 'eclipse', 'tide', 'whirl'].includes(key)) { const near = foes.filter(f => friends.some(a => Math.hypot(a.x - f.x, a.z - f.z) < 10)); const [b, n] = best(near, P.r); if (b && n >= (key === 'bolt' ? 2 : 3)) { W.cast(t, key, b.x, b.z); return; } }
      else if (key === 'mend') { const hurt = friends.filter(u => u.hp < u.maxhp * 0.6); const [b, n] = best(hurt, P.r); if (b && n >= 3) { W.cast(t, key, b.x, b.z); return; } }
      else if (key === 'rebirth') { if (T.champ.dead) { W.cast(t, key, T.home.x, T.home.z); return; } }
      else if (T.champ && !T.champ.dead && foes.some(f => Math.hypot(f.x - T.champ.x, f.z - T.champ.z) < 12)) { W.cast(t, key, T.champ.x, T.champ.z); return; }
    }
  }
}
