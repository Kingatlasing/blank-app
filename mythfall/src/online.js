import { BUILDS, BEASTS, UNITS } from './data.js';
// Host-authoritative sync for Mythfall: the host runs the battle, the guest sends its stick, buttons and orders,
// and receives a compact picture of the battle 15 times a second.
const R = (v) => Math.round(v * 100) / 100;
export function snapshot(W, events) {
  return {
    t: 'snap', time: R(W.time),
    u: W.units.map(u => [u.id, u.kind, u.team, R(u.x), R(u.z), R(u.fx || 0), R(u.fz || 0), Math.round(u.hp), u.maxhp, (u.dead ? 1 : 0) | (u.flying ? 2 : 0) | (u.champ ? 4 : 0) | (u.summon != null ? 8 : 0), R(u.deadT), R(u.atkAnim), R(u.hitT), u.carry, u.lvl, R(u.stun), R(u.root), R(u.work || 0), R(u.abCd || 0), R(u.dashCd || 0), u.xp || 0, u.carryType || 0, u.building ? 1 : 0, u.inside || 0, u.praying ? 1 : 0, u.meat || 0]),
    b: W.builds.map(b => [b.id, Math.round(b.hp), b.dead ? 1 : 0, b.queue, R(b.trainT), b.kind, b.team, R(b.x), R(b.z), R(b.prog), b.res ? [b.res.id, R(b.res.t)] : 0]),
    T: W.teams.map(T => [Math.floor(T.gold), R(T.favor), Math.floor(T.wood), Math.floor(T.food), T.split, T.age, R(T.ageT), T.order, T.cds, R(T.champRespawn), T.kills, T.tamed, T.powersCast, T.champ?.id, R(T.warcry || 0), T.lost, T.bell ? 1 : 0, T.ups, Math.floor(T.stone || 0), T.minors || [], T.nextMinor || 0]),
    s: W.shrines.map(s => [s.own, R(s.cap)]), m: W.mines.map(m => Math.floor(m.gold)), g: W.groves.map(n => Math.floor(n.wood)), f: W.berries.map(n => Math.floor(n.food)), q: W.quarries.map(n => Math.floor(n.stone)), fi: (W.fish || []).map(n => Math.floor(n.food)), e: events, over: W.over,
  };
}
export function applySnap(W, s) {
  W.time = s.time; const byId = new Map(W.units.map(u => [u.id, u])); const next = [];
  for (const a of s.u) {
    let u = byId.get(a[0]); const fresh = !u || u.kind !== a[1];
    if (fresh) u = { id: a[0], kind: a[1], x: a[3], z: a[4] };
    Object.assign(u, { team: a[2], tx: a[3], tz: a[4], fx: a[5], fz: a[6], hp: a[7], maxhp: a[8], dead: !!(a[9] & 1), flying: !!(a[9] & 2), champ: !!(a[9] & 4), summon: a[9] & 8 ? 1 : null, deadT: a[10], atkAnim: a[11], hitT: a[12], carry: a[13], lvl: a[14], stun: a[15], root: a[16], work: a[17], abCd: a[18], dashCd: a[19], xp: a[20], carryType: a[21] || null, building: !!a[22], inside: a[23] || null, praying: !!a[24], meat: a[25] || 0, prey: !!BEASTS[a[1]]?.prey, naval: !!UNITS[a[1]]?.naval });
    next.push(u);
  }
  W.units = next; const ub = new Map(next.map(u => [u.id, u]));
  s.b.forEach((a) => { let b = W.builds.find(x => x.id === a[0]); if (!b) { b = { id: a[0], kind: a[5], team: a[6], x: a[7], z: a[8], r: BUILDS[a[5]]?.r || 2, maxhp: BUILDS[a[5]]?.hp || 1000, isBuild: true, queue: [], cd: 0 }; if (a[5] === 'dock') b.water = W.dockWater(a[7], a[8]); W.builds.push(b); } if (a[1] < b.hp) b.hitT = 0.25; b.hp = a[1]; b.dead = !!a[2]; b.queue = a[3]; b.trainT = a[4]; b.prog = a[9]; b.done = a[9] >= 1; b.res = a[10] ? { id: a[10][0], t: a[10][1] } : null; });
  s.T.forEach((a, i) => { const T = W.teams[i]; [T.gold, T.favor, T.wood, T.food, T.split, T.age, T.ageT, T.order, T.cds, T.champRespawn, T.kills, T.tamed, T.powersCast] = a; T.champ = ub.get(a[13]) || T.champ; T.warcry = a[14]; T.lost = a[15]; T.bell = !!a[16]; T.ups = a[17] || T.ups || {}; T.stone = a[18] || 0; T.minors = a[19] || []; T.nextMinor = a[20] || null; });
  s.s.forEach((a, i) => { W.shrines[i].own = a[0]; W.shrines[i].cap = a[1]; }); s.m.forEach((g, i) => { W.mines[i].gold = g; }); (s.g || []).forEach((v, i) => { if (W.groves[i]) W.groves[i].wood = v; }); (s.f || []).forEach((v, i) => { if (W.berries[i]) W.berries[i].food = v; }); (s.q || []).forEach((v, i) => { if (W.quarries[i]) W.quarries[i].stone = v; }); (s.fi || []).forEach((v, i) => { if (W.fish?.[i]) W.fish[i].food = v; });
  if (s.over) W.over = s.over; for (const e of s.e) W.events.push(e);
}
// smooth movement between pictures on the guest
export function smooth(W, dt) { const k = Math.min(1, dt * 12); for (const u of W.units) { if (u.tx == null) continue; const dx = u.tx - u.x, dz = u.tz - u.z; if (Math.abs(dx) + Math.abs(dz) > 6) { u.x = u.tx; u.z = u.tz; } else { u.x += dx * k; u.z += dz * k; } } }
