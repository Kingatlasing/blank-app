// Computer opponent for Mythfall: runs the economy, army, champion and god powers for one side.
import { UNITS, GODS, POWERS, AGES } from './data.js';
const LV = { easy: { think: 1.2, army: 12, power: 0.5, tame: 0.3 }, normal: { think: 0.7, army: 9, power: 0.8, tame: 0.55 }, hard: { think: 0.4, army: 7, power: 1, tame: 0.8 } };
export class AI {
  constructor(W, team, level = 'normal') { this.W = W; this.t = team; this.L = LV[level] || LV.normal; this.th = 0; this.pt = 0; this.mode = 'grow'; }
  update(dt) {
    const W = this.W, t = this.t, T = W.teams[t]; const c = T.champ;
    if (c && !c.dead) W.controlChamp(t, 0, 0, { ai: true });
    this.th -= dt; this.pt -= dt; if (this.th > 0) return; this.th = this.L.think;
    const mine = W.units.filter(u => u.team === t && !u.dead); const army = mine.filter(u => !u.champ && u.kind !== 'gatherer'); const gath = mine.filter(u => u.kind === 'gatherer').length;
    // economy and training
    const nextAge = AGES[T.age]; const saving = nextAge && T.ageT <= 0 && W.time > 60 * T.age && gath >= 6;
    if (saving && W.canAfford(t, nextAge.cost)) W.ageUp(t);
    else if (T.temple.queue.length < 2) {
      let want = gath < 5 + T.age * 2 ? 'gatherer' : null;
      if (!want) { const opts = ['brute', 'brute', 'hexer']; if (T.age >= 2) opts.push('ninja', 'healer', 'yeti', 'whelp'); if (T.age >= 3) opts.push('dragon'); want = opts[Math.floor(W.rand() * opts.length)]; }
      const reserve = saving ? nextAge.cost.gold : 0; if (T.gold - (UNITS[want].cost.gold || 0) >= reserve || want === 'gatherer') W.train(t, want);
    }
    // what to do with the army
    const home = T.home; const threat = W.units.filter(u => !u.dead && u.team === 1 - t && Math.hypot(u.x - home.x, u.z - home.z) < 18);
    if (threat.length >= 2) this.mode = 'defend';
    else if (army.length >= this.L.army + T.age * 2) this.mode = 'attack';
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
