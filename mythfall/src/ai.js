// Computer opponent for Mythfall: runs the economy, army, champion and god powers for one side.
import { UNITS, GODS, POWERS, AGES, BUILDS } from './data.js';
const LV = { easy: { think: 1.2, army: 12, power: 0.5, tame: 0.3 }, normal: { think: 0.7, army: 9, power: 0.8, tame: 0.55 }, hard: { think: 0.4, army: 7, power: 1, tame: 0.8 } };
export class AI {
  constructor(W, team, level = 'normal', opts = {}) { this.W = W; this.t = team; this.L = LV[level] || LV.normal; this.th = 0; this.pt = 0; this.mode = 'grow'; this.passive = !!opts.passive; }
  update(dt) {
    const W = this.W, t = this.t, T = W.teams[t]; const c = T.champ;
    if (c && !c.dead) W.controlChamp(t, 0, 0, { ai: true });
    this.th -= dt; this.pt -= dt; if (this.th > 0) return; this.th = this.L.think;
    const mine = W.units.filter(u => u.team === t && !u.dead); const army = mine.filter(u => !u.champ && u.kind !== 'gatherer' && !u.prey); const gath = mine.filter(u => u.kind === 'gatherer').length;
    // economy: villagers, buildings, ages, then troops from every building that trains them
    const nextAge = AGES[T.age]; const saving = nextAge && T.ageT <= 0 && W.time > 80 * T.age && gath >= 10;
    const has = (k, done) => W.builds.filter(b => b.team === t && !b.dead && b.kind === k && (!done || b.done)).length;
    const home = T.home; const wantVill = 12 + T.age * 4;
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
    if (W.time > 300 && has('tower') < 4) plan.push('tower');
    if (T.wood > 400 && has('farm') < 8 && gath >= 6) plan.push('farm');
    for (const k of plan) { if (W.canAfford(t, BUILDS[k].cost)) { const p = this.spot(k); if (p) { W.placeBuild(t, k, p.x, p.z); break; } } else if (k === 'house' || k === 'barracks') break; }
    // split villagers by what is short
    // split villagers by what is short (the computer sets its split directly; players use the + buttons)
    const sp = { food: 4, hunt: W.units.some(v => v.prey && (!v.dead || v.meat > 0) && Math.hypot(v.x - home.x, v.z - home.z) < 30) ? 2 : 0, wood: plan.length ? 4 : 2, gold: T.age >= 2 || W.time > 150 ? 4 : 2, favor: W.time > 90 ? 2 : 1 };
    if (T.food < 150) sp.food += 3; if (T.wood < 100 && plan.length) sp.wood += 2; if (T.gold < 100) sp.gold += 2; if (T.wood > 800) sp.wood = 1; if (T.gold > 1200) sp.gold = 1; if (T.food > 1200) sp.food = 1; if (T.favor > 200) sp.favor = 0;
    T.split = sp;
    if (saving && W.canAfford(t, nextAge.cost)) W.ageUp(t);
    else if ((!saving || W.rand() < 0.3) && (gath >= wantVill - 3 || T.food >= 150)) for (const b of W.builds) {
      if (b.team !== t || b.dead || !b.done || b.kind === 'temple' || !BUILDS[b.kind].trains || b.queue.length >= 2) continue;
      const opts = BUILDS[b.kind].trains.filter(k => UNITS[k].age <= T.age); const want = opts[Math.floor(W.rand() * opts.length)]; if (want) W.train(t, want);
    }
    // what to do with the army
    const threat = W.units.filter(u => !u.dead && u.team === 1 - t && Math.hypot(u.x - home.x, u.z - home.z) < 18);
    if (threat.length >= 2) this.mode = 'defend';
    else if (army.length >= this.L.army + T.age * 2 && !this.passive) this.mode = 'attack';
    else if (army.length < 3) this.mode = 'grow';
    else if (this.mode === 'defend') this.mode = 'grow';
    if (c && !c.dead) {
      if (c.hp < c.maxhp * 0.28) { c.aiOrder = 'follow'; c.aiMove = { x: home.x, z: home.z }; W.setOrder(t, 'defend'); }
      else if (this.mode === 'defend') { W.setOrder(t, 'defend'); c.aiOrder = 'defend'; c.aiMove = { x: threat[0]?.x ?? home.x, z: threat[0]?.z ?? home.z }; }
      else if (this.mode === 'attack') { W.setOrder(t, 'follow'); c.aiOrder = 'attack'; c.aiMove = null; }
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
  spot(kind) {
    const W = this.W, t = this.t, h = W.teams[t].home; const inward = t ? -1 : 1;
    for (let i = 0; i < 40; i++) { const r = 7 + W.rand() * 18, a = (W.rand() - 0.5) * Math.PI * 1.4; let x = h.x + Math.cos(a) * r * inward, z = h.z + Math.sin(a) * r; if (kind === 'store') { const g = W.groves.filter(n => n.wood > 0).sort((p, q) => Math.hypot(p.x - h.x, p.z - h.z) - Math.hypot(q.x - h.x, q.z - h.z))[0]; if (g) { x = g.x + (W.rand() - 0.5) * 10; z = g.z + (W.rand() - 0.5) * 10; } } if (!W.spotOk(t, kind, x, z)) return { x, z }; }
    return null;
  }
  usePower() {
    const W = this.W, t = this.t, T = W.teams[t];
    for (const key of GODS[T.god].powers) {
      const P = POWERS[key]; if (P.age > T.age || (T.cds[key] || 0) > 0 || T.favor < P.favor) continue;
      const foes = W.units.filter(u => !u.dead && u.team === 1 - t); const friends = W.units.filter(u => !u.dead && u.team === t);
      const best = (list, r) => { let b = null, bn = 0; for (const u of list) { const n = list.filter(v => Math.hypot(v.x - u.x, v.z - u.z) < r).length; if (n > bn) { bn = n; b = u; } } return [b, bn]; };
      if (['bolt', 'gale', 'tempest', 'vines', 'flare'].includes(key)) { const near = foes.filter(f => friends.some(a => Math.hypot(a.x - f.x, a.z - f.z) < 10)); const [b, n] = best(near, P.r); if (b && n >= (key === 'bolt' ? 2 : 3)) { W.cast(t, key, b.x, b.z); return; } }
      else if (key === 'mend') { const hurt = friends.filter(u => u.hp < u.maxhp * 0.6); const [b, n] = best(hurt, P.r); if (b && n >= 3) { W.cast(t, key, b.x, b.z); return; } }
      else if (key === 'rebirth') { if (T.champ.dead) { W.cast(t, key, T.home.x, T.home.z); return; } }
      else if (T.champ && !T.champ.dead && foes.some(f => Math.hypot(f.x - T.champ.x, f.z - T.champ.z) < 12)) { W.cast(t, key, T.champ.x, T.champ.z); return; }
    }
  }
}
