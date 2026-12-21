// Host-authoritative sync for Mythfall: the host runs the battle, the guest sends its stick, buttons and orders,
// and receives a compact picture of the battle 15 times a second.
const R = (v) => Math.round(v * 100) / 100;
export function snapshot(W, events) {
  return {
    t: 'snap', time: R(W.time),
    u: W.units.map(u => [u.id, u.kind, u.team, R(u.x), R(u.z), R(u.fx || 0), R(u.fz || 0), Math.round(u.hp), u.maxhp, (u.dead ? 1 : 0) | (u.flying ? 2 : 0) | (u.champ ? 4 : 0) | (u.summon != null ? 8 : 0), R(u.deadT), R(u.atkAnim), R(u.hitT), u.carry, u.lvl, R(u.stun), R(u.root), R(u.work || 0), R(u.abCd || 0), R(u.dashCd || 0), u.xp || 0]),
    b: W.builds.map(b => [b.id, Math.round(b.hp), b.dead ? 1 : 0, b.queue, R(b.trainT)]),
    T: W.teams.map(T => [Math.floor(T.gold), R(T.favor), T.age, R(T.ageT), T.order, T.cds, R(T.champRespawn), T.kills, T.tamed, T.powersCast, T.champ?.id, R(T.warcry || 0), T.lost]),
    s: W.shrines.map(s => [s.own, R(s.cap)]), m: W.mines.map(m => Math.floor(m.gold)), e: events, over: W.over,
  };
}
export function applySnap(W, s) {
  W.time = s.time; const byId = new Map(W.units.map(u => [u.id, u])); const next = [];
  for (const a of s.u) {
    let u = byId.get(a[0]); const fresh = !u || u.kind !== a[1];
    if (fresh) u = { id: a[0], kind: a[1], x: a[3], z: a[4] };
    Object.assign(u, { team: a[2], tx: a[3], tz: a[4], fx: a[5], fz: a[6], hp: a[7], maxhp: a[8], dead: !!(a[9] & 1), flying: !!(a[9] & 2), champ: !!(a[9] & 4), summon: a[9] & 8 ? 1 : null, deadT: a[10], atkAnim: a[11], hitT: a[12], carry: a[13], lvl: a[14], stun: a[15], root: a[16], work: a[17], abCd: a[18], dashCd: a[19], xp: a[20] });
    next.push(u);
  }
  W.units = next; const ub = new Map(next.map(u => [u.id, u]));
  s.b.forEach((a, i) => { const b = W.builds.find(x => x.id === a[0]); if (!b) return; if (a[1] < b.hp) b.hitT = 0.25; b.hp = a[1]; b.dead = !!a[2]; b.queue = a[3]; b.trainT = a[4]; });
  s.T.forEach((a, i) => { const T = W.teams[i]; [T.gold, T.favor, T.age, T.ageT, T.order, T.cds, T.champRespawn, T.kills, T.tamed, T.powersCast] = a; T.champ = ub.get(a[10]) || T.champ; T.warcry = a[11]; T.lost = a[12]; });
  s.s.forEach((a, i) => { W.shrines[i].own = a[0]; W.shrines[i].cap = a[1]; }); s.m.forEach((g, i) => { W.mines[i].gold = g; });
  if (s.over) W.over = s.over; for (const e of s.e) W.events.push(e);
}
// smooth movement between pictures on the guest
export function smooth(W, dt) { const k = Math.min(1, dt * 12); for (const u of W.units) { if (u.tx == null) continue; const dx = u.tx - u.x, dz = u.tz - u.z; if (Math.abs(dx) + Math.abs(dz) > 6) { u.x = u.tx; u.z = u.tz; } else { u.x += dx * k; u.z += dz * k; } } }
