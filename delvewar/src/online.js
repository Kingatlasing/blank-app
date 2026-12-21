// Host-authoritative sync for Delvewar: the host runs the dungeon war; the guest sends its actions and
// receives a compact picture (changed tiles only) 12 times a second.
const R = (v) => Math.round(v * 100) / 100;
const tileArr = (t) => [t.t, t.own, t.room, Math.round(t.hp), Math.round(t.gold), Math.round(t.pile), t.mark[0], t.mark[1], t.seen[0], t.seen[1], t.trap ? [t.trap.type, t.trap.team, t.trap.built, t.trap.armed ? 1 : 0, Math.round(t.trap.hp), t.trap.dir] : 0, t.maxhp || 0];
export class Sender {
  constructor() { this.last = []; }
  snap(W, events) {
    const tiles = []; W.tiles.forEach((t, i) => { const a = tileArr(t); const k = JSON.stringify(a); if (this.last[i] !== k) { this.last[i] = k; tiles.push(i, a); } });
    return {
      t: 'snap', time: R(W.time), phase: W.phase, phaseLeft: R(W.phaseLeft), phaseIdx: W.phaseIdx, tiles,
      u: W.units.map(u => [u.id, u.kind, u.team, R(u.x), R(u.z), R(u.fx || 0), R(u.fz || 0), Math.round(u.hp), u.maxhp, u.lvl, (u.dead ? 1 : 0) | (u.held ? 2 : 0) | (u.invisible ? 4 : 0) | (u.prisoner ? 8 : 0) | (u.removed ? 16 : 0) | (u.mode === 'raid' ? 32 : 0) | (u.job && !(u.job.path && u.job.path.length) && ['dig', 'claim', 'build', 'convert'].includes(u.job.kind) ? 64 : 0), R(u.stun), R(u.freeze), R(u.haste), R(u.slapped), R(u.atkAnim), R(u.hitT), R(u.dropT || 0), u.carry, Math.round(u.happy), R(u.possessed || 0), u.xp || 0, R(u.turn || 0)]),
      T: W.teams.map(T => [R(T.mana), Math.round(T.heartHp), T.heartMax, T.heartDead, Math.round(T.heartGold), T.hand, T.stats, T.standing, T.possess, [...T.revealed], T.roomCount, T.draft, T.combos]),
      fx: W.fx.map(f => ({ kind: f.kind, x: R(f.x), z: R(f.z), r: f.r, t: R(f.t), dx: f.dx, dz: f.dz })), e: events,
    };
  }
}
export function applySnap(W, s) {
  W.time = s.time; W.phase = s.phase; W.phaseLeft = s.phaseLeft; W.phaseIdx = s.phaseIdx;
  for (let i = 0; i < s.tiles.length; i += 2) { const t = W.tiles[s.tiles[i]], a = s.tiles[i + 1]; [t.t, t.own, t.room, t.hp, t.gold, t.pile] = a; t.mark = [a[6], a[7]]; t.seen = [a[8], a[9]]; t.maxhp = a[11]; t.trap = a[10] ? { type: a[10][0], team: a[10][1], built: a[10][2], armed: !!a[10][3], hp: a[10][4], dir: a[10][5] } : null; }
  if (s.tiles.length) { W.mapDirty = true; W.fieldDirty = true; }
  const byId = new Map(W.units.map(u => [u.id, u])); const next = [];
  for (const a of s.u) {
    let u = byId.get(a[0]); if (!u || u.kind !== a[1]) u = { id: a[0], kind: a[1], x: a[3], z: a[4], anim: 0, carryDrop() {} };
    const f = a[10];
    Object.assign(u, { team: a[2], tx: a[3], tz: a[4], fx: a[5], fz: a[6], hp: a[7], maxhp: a[8], lvl: a[9], dead: !!(f & 1), held: !!(f & 2), invisible: !!(f & 4), prisoner: !!(f & 8), removed: !!(f & 16), mode: f & 32 ? 'raid' : 'guard', job: f & 64 ? { kind: 'dig', path: [] } : null, stun: a[11], freeze: a[12], haste: a[13], slapped: a[14], atkAnim: a[15], hitT: a[16], dropT: a[17], carry: a[18], happy: a[19], possessed: a[20], xp: a[21], turn: a[22] });
    u.ctrl ||= {}; next.push(u);
  }
  W.units = next; W._byId = null;
  s.T.forEach((a, i) => { const T = W.teams[i]; [T.mana, T.heartHp, T.heartMax, T.heartDead, T.heartGold, T.hand, T.stats, T.standing, T.possess] = a; T.revealed = new Set(a[9]); T.roomCount = a[10]; T.draft = a[11]; T.combos = a[12]; });
  W.fx = s.fx; for (const e of s.e) W.events.push(e);
  W.computeVis();
}
export function smooth(W, dt) { const k = Math.min(1, dt * 12); for (const u of W.units) { if (u.tx == null) continue; const dx = u.tx - u.x, dz = u.tz - u.z; if (Math.abs(dx) + Math.abs(dz) > 4) { u.x = u.tx; u.z = u.tz; } else { u.x += dx * k; u.z += dz * k; } } }
// actions a guest may ask the host to run; the host always runs them for the guest's own team
export const GUEST_ACTIONS = ['markDig', 'placeRoom', 'sellRoom', 'placeTrap', 'sellTrap', 'buyImp', 'grab', 'drop', 'slap', 'castSpell', 'unpossess', 'triggerTrap', 'ransom', 'turnPrisoner', 'setMode'];
