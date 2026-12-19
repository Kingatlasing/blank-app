// AI gladiators. They use exactly the same moves as the player (aim, cut, thrust, block, dodge, bash, specials),
// read the opponent's wind-up after a reaction delay, and look for the side the opponent is not covering.
import * as THREE from 'three';

const _v = new THREE.Vector3();
const rnd = (a, b) => a + Math.random() * (b - a);

export class Brain {
  constructor(f, arena, diff) {
    this.f = f; this.arena = arena; this.d = diff;
    this.t = 0; this.cool = rnd(0.5, 1.5); this.strafe = Math.random() < 0.5 ? -1 : 1; this.strafeT = rnd(1, 3);
    this.react = 0; this.plan = null; this.retarget = 0; this.blockHold = 0;
    this.skill = diff.skill * rnd(0.85, 1.1); this.reactT = diff.react * rnd(0.85, 1.25);
  }
  reach() { const w = this.f.weapon; return w.len * (1 - w.grip) + (w.low ? 0.55 : 0.72); }

  pickTarget() {
    const f = this.f, A = this.arena;
    let best = null, bd = 1e9;
    const consider = (o, bias = 1) => {
      if (!o.alive || o.out || o.down || o === f) return;
      if (!o.isBeast && !A.areFoes(f, o)) return;
      const d = o.pos.distanceTo(f.pos) * bias;
      if (d < bd) { bd = d; best = o; }
    };
    for (const b of A.beasts) if (b.state !== 'rise') consider(b, 0.8);
    for (const o of A.fighters) consider(o, o === f.lock ? 0.7 : o.isPlayer ? A.playerBias || 1 : 1);
    if (A.duel && A.duel.includes(f)) { best = A.duel.find((o) => o !== f) || best; }
    return best;
  }

  update(dt) {
    const f = this.f, A = this.arena;
    if (!f.alive || f.out) return;
    this.t += dt; this.cool -= dt; this.retarget -= dt;
    if (f.down) { f.move.set(0, 0); f.setBlock(false); return; }
    if (this.retarget <= 0 || !this.target || !this.target.alive || this.target.out || this.target.down) { this.target = this.pickTarget(); this.retarget = rnd(0.8, 1.6); }
    const T = this.target;
    f.lock = T || null; f.sprint = false;
    if (!T) { f.move.set(0, 0); f.setBlock(false); if (f.bleeding > 0) f.bindWound(); return; }
    _v.subVectors(T.pos, f.pos); _v.y = 0;
    const dist = _v.length() - (T.isBeast ? T.len * 0.35 : 0);
    const R = this.reach();

    // bleeding badly and nobody close: bind the wound
    if (f.bleeding > 0.35 && dist > 5 && !f.act) { f.bindWound(); return; }

    // ---- defence: read the opponent's attack after a reaction delay ----
    const ta = T.act, threat = T.isBeast ? (T.state === 'windup' || T.state === 'charge') && dist < R + 2.5
      : (ta && (ta.type === 'cut' || ta.type === 'thrust') && ta.phase !== 'recover' && dist < R + 1.2) || (!ta && T.blade && T.blade.speed > 5 && dist < R + 0.9);
    if (threat) this.react += dt; else this.react = 0;
    let defending = false;
    if (threat && this.react > this.reactT) {
      if (this.react - dt <= this.reactT) this.choice = Math.random(); // decide once per attack
      defending = true;
      const good = this.choice < this.skill;
      if (T.isBeast) {
        if (f.shield && good) { f.setBlock(true); f.aim(0, -0.1); }
        else if (!f.act && f.st > 25 && good) { f.dodge(this.strafe, -0.4); }
      } else if (f.shield) {
        f.setBlock(true);
        // their right is our left: mirror the side the blow comes from
        if (!ta) f.aim(good ? -T.g.x * 0.85 : rnd(-1, 1), good ? T.g.y * 0.7 : 0);
        else if (ta.type === 'cut') f.aim(good ? -ta.from.x * 0.85 : rnd(-1, 1), good ? ta.from.y * 0.6 + ta.to.y * 0.2 : rnd(-0.5, 0.6));
        else f.aim(good ? -ta.aimX : 0, good ? ta.aimY * 0.8 : 0);
        this.blockHold = 0.25;
      } else if (good && this.choice < this.skill * 0.45 && f.st > 25 && !f.act) {
        f.dodge(this.strafe * 0.8, -0.6);
      } else {
        // parry with the blade: put it across the line of the blow
        f.setBlock(true);
        if (!ta) f.aim(-T.g.x * 0.7, T.g.y * 0.7);
        else if (ta.type === 'cut') f.aim(-ta.from.x * 0.5, ta.from.y * 0.5); else f.aim(-ta.aimX * 0.6, ta.aimY * 0.7);
        this.blockHold = 0.2;
      }
    } else if (!threat) {
      this.blockHold -= dt;
      if (this.blockHold <= 0) f.setBlock(false);
    }

    // ---- footwork ----
    this.strafeT -= dt; if (this.strafeT <= 0) { this.strafeT = rnd(1, 3.2); this.strafe = Math.random() < 0.5 ? -1 : 1; }
    let mz = 0, mx = this.strafe * 0.55;
    if (dist > R + 0.25) { mz = 1; mx *= 0.3; if (dist > 7) f.sprint = true; }
    else if (dist < R - 0.4) mz = -0.8;
    if (this.backOff > 0) { this.backOff -= dt; mz = -0.7; mx = this.strafe * 0.8; }
    if (!T.isBeast && T.act && T.act.phase === 'recover' && dist < R + 1.1 && dist > R - 0.3) mz = 1; // step in while they recover
    if (T.isBeast && T.state === 'charge') { mx = this.strafe; mz = 0; }
    if (f.st < 20 && !T.isBeast) { mz = Math.min(mz, -0.4); } // catch breath
    if (A.trapNear?.(f.pos)) { mz = -mz; mx = -mx; }
    f.move.set(mx, mz);

    // ---- offence ----
    if (this.flick) { // fast sweep of the guard across the body: a whip slash
      const k = this.flick; k.t += dt;
      if (k.t > 0.1 && !k.swept) { f.aim(k.x2, k.y2); k.swept = true; }
      if (k.t > 0.35) { this.flick = null; this.cool = rnd(0.4, 1.0) / this.d.aggro; this.backOff = Math.random() < this.skill ? 0.45 : 0; }
    }
    if (this.plan) {
      const p = this.plan; p.t += dt;
      if (p.t > p.delay && !f.act) {
        if (p.kind === 'cut') { f.cut(); if (p.feint && f.act) this.feintAt = rnd(0.04, 0.08); }
        else if (p.kind === 'thrust') f.thrust();
        else if (p.kind === 'bash') f.bash();
        else if (p.kind === 'special') f.special();
        this.plan = null; this.cool = rnd(0.5, 1.4) / this.d.aggro;
        if (Math.random() < this.skill * 0.7) this.backOff = rnd(0.3, 0.6);
      } else if (p.t > 1.2) this.plan = null;
    }
    if (this.feintAt != null && f.act && f.act.type === 'cut') {
      this.feintAt -= dt;
      if (this.feintAt <= 0 && f.act.phase === 'wind') { f.feint(); this.plan = { kind: 'cut', t: 0, delay: 0.05 }; f.aim(-f.g.x, rnd(-0.4, 0.8)); }
      if (this.feintAt <= 0) this.feintAt = null;
    }
    // punish: they whiffed and are recovering inside our reach
    if (!defending && !this.plan && !this.flick && !f.act && !T.isBeast && T.act && T.act.phase === 'recover' && dist < R + 0.1 && f.st > 15 && Math.random() < this.skill * dt * 6) {
      f.aim(rnd(-0.4, 0.4), rnd(0, 0.5)); this.plan = { kind: 'thrust', t: 0, delay: 0.02 };
    }
    // whip slash: a skilled fighter sweeps the blade across instead of a full committed cut
    if (!defending && !this.plan && !this.flick && this.cool <= 0 && !f.act && f.st > 25 && dist < R + 0.1 && Math.random() < this.skill * 0.35 * dt * 10) {
      const s = Math.random() < 0.5 ? -1 : 1, y = rnd(-0.2, 0.8);
      f.aim(s * 0.95, y); this.flick = { t: 0, x2: -s * 0.95, y2: y - rnd(0.2, 0.6) };
    }
    if (!defending && !this.plan && !this.flick && this.cool <= 0 && !f.act && f.st > 22) {
      const inRange = dist < R + 0.15;
      const sp = f.specialId;
      if (sp === 'net' && !f.netGone && dist > 2.5 && dist < 6.5 && !T.isBeast && Math.random() < 0.5) this.plan = { kind: 'special', t: 0, delay: 0.1 };
      else if (sp === 'throw' && f.weaponId === 'hasta' && dist > 5 && dist < 11 && Math.random() < 0.35) this.plan = { kind: 'special', t: 0, delay: 0.25 };
      else if (sp === 'charge' && dist > 1.6 && dist < 3.2 && f.st > 50 && Math.random() < 0.18) this.plan = { kind: 'special', t: 0, delay: 0.05 };
      else if (sp === 'lunge' && dist > R - 0.2 && dist < R + 0.7 && f.st > 40 && Math.random() < 0.2) { f.aim(rnd(-0.3, 0.3), rnd(0, 0.5)); this.plan = { kind: 'special', t: 0, delay: 0.08 }; }
      else if (inRange) {
        const tb = !T.isBeast && T.blocking;
        if (tb && dist < 1.5 && Math.random() < 0.25) this.plan = { kind: 'bash', t: 0, delay: 0.05 };
        else {
          // aim away from where they are covering. Their shield sits on our right as we face them.
          let gx, gy;
          const cover = T.isBeast ? null : T.shield ? { x: -T.sg.x - 0.4, y: T.sg.y } : { x: -T.g.x, y: T.g.y };
          if (T.isBeast) { gx = rnd(-0.6, 0.6); gy = T.height < 1.3 ? rnd(-0.95, -0.6) : rnd(-0.2, 0.5); }
          else if (cover && Math.random() < this.skill) { gx = cover.x > 0 ? rnd(-1, -0.5) : rnd(0.5, 1); gy = cover.y > 0.2 ? rnd(-0.9, -0.3) : rnd(0.2, 0.9); }
          else { gx = rnd(-1, 1); gy = rnd(-0.6, 1); }
          const thrust = f.weapon.low || f.weapon.thrust > f.weapon.cut * 1.2 ? Math.random() < 0.7 : Math.random() < (T.isBeast ? 0.5 : 0.3);
          if (sp === 'double' && Math.random() < 0.25) this.plan = { kind: 'special', t: 0, delay: 0.15 };
          else this.plan = { kind: thrust ? 'thrust' : 'cut', t: 0, delay: rnd(0.12, 0.4) * (1.3 - this.skill), feint: Math.random() < this.skill * 0.22 };
          f.aim(gx, thrust && !T.isBeast ? (cover && cover.y > 0.2 ? rnd(-0.6, -0.1) : rnd(0, 0.6)) : gy);
        }
      } else if (Math.random() < 0.02) f.aim(rnd(-0.6, 0.6), rnd(-0.2, 0.6));
    }
    // showing off to the crowd when the foe is hurt and far away
    if (!T.isBeast && !f.act && dist > 4 && T.hp < T.maxHp * 0.35 && Math.random() < dt * 0.15) f.taunt();
  }
}
