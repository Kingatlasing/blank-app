// Raid replays: while someone raids your dungeon, the game writes down where every creature stands a few times a second
// and which traps fired. Watching a replay puts those creatures back on a copy of your dungeon as it was when the raid began.
// No drawing here: the replay reuses the same creature models as the game.
const KEY = 'delvewar.replays';
const KEEP = ['trap', 'death', 'stolen', 'zap', 'freeze', 'spell', 'heartDead', 'wreck', 'possess'];
const STEP = 0.4; // seconds between samples

export class Recorder {
  constructor(snap, meta) { this.snap = snap; this.meta = meta; this.frames = []; this.ev = []; this.t = 0; this.acc = STEP; this.ids = new Map(); this.kinds = []; this.seen = new WeakSet(); }
  sample(W, dt) {
    this.t += dt; this.acc += dt;
    for (const e of W.events) if (!this.seen.has(e) && KEEP.includes(e.type)) { this.seen.add(e); this.ev.push([+this.t.toFixed(1), e]); }
    if (this.acc < STEP) return; this.acc = 0;
    const fr = [];
    for (const u of W.units) {
      if (u.removed || u.held || u.prisoner || u.kind === 'imp' && u.team === 0 && u.dead) continue;
      let k = this.ids.get(u.id); if (k === undefined) { k = this.kinds.length; this.ids.set(u.id, k); this.kinds.push([u.team, u.kind]); }
      fr.push([k, Math.round(u.x * 20), Math.round(u.z * 20), Math.round(Math.atan2(u.fz || 0, u.fx || 1) * 50), Math.round(100 * Math.max(0, u.hp) / (u.maxhp || 1)), u.atkAnim > 0 ? 1 : 0, u.dead ? 1 : 0]);
    }
    this.frames.push(fr);
  }
  finish(result) { return { snap: this.snap, meta: this.meta, kinds: this.kinds, frames: this.frames, ev: this.ev.map(([t, e]) => [t, { ...e }]), result, len: +this.t.toFixed(1), step: STEP }; }
}

export function saveReplay(rep) {
  let list = []; try { list = JSON.parse(localStorage.getItem(KEY)) || []; } catch { list = []; }
  rep.id = Date.now() + '' + Math.floor(Math.random() * 1000); list.unshift(rep); list = list.slice(0, 2);
  for (;;) { try { localStorage.setItem(KEY, JSON.stringify(list)); break; } catch { if (list.length <= 1) { try { localStorage.removeItem(KEY); } catch {} return null; } list.pop(); } }
  return rep.id;
}
export function loadReplay(id) { try { return (JSON.parse(localStorage.getItem(KEY)) || []).find(r => r.id === id) || null; } catch { return null; } }
export const hasReplay = (id) => !!id && !!loadReplay(id);

// put the recorded creatures into the world at time t (positions eased between samples)
export function applyFrame(W, rep, t, units) {
  const i = Math.min(rep.frames.length - 1, Math.floor(t / rep.step)), f = Math.min(1, t / rep.step - i);
  const A = rep.frames[i] || [], B = rep.frames[i + 1] || A; const bm = new Map(B.map(r => [r[0], r]));
  const live = new Set();
  for (const a of A) {
    const [k, x0, z0, ang, hp, atk, dead] = a; const b = bm.get(k) || a; const [team, kind] = rep.kinds[k];
    let u = units.get(k); if (!u) { u = { id: 900000 + k, team, kind, x: x0 / 20, z: z0 / 20, fx: 1, fz: 0, hp: 100, maxhp: 100, lvl: 1, happy: 80, job: null, mode: team === 1 ? 'raid' : 'guard', slow: 0, stun: 0, replay: true }; units.set(k, u); W.units.push(u); }
    u.x = (x0 + (b[1] - x0) * f) / 20; u.z = (z0 + (b[2] - z0) * f) / 20; u.fx = Math.cos(ang / 50); u.fz = Math.sin(ang / 50); u.hp = hp; u.atkAnim = atk ? 0.3 : 0; u.dead = !!dead; live.add(k);
  }
  for (const [k, u] of units) if (!live.has(k)) { u.removed = true; u.dead = true; units.delete(k); W.units = W.units.filter(v => v !== u); }
}
