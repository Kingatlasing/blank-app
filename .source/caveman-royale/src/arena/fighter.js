// A gladiator: an animated Meshy caveman body (shared Character class) plus the arena melee model.
//
// How the fighting works (the same for the player and the AI):
//  - The weapon hand follows a "guard cursor" (a point on a disc in front of the chest). The mouse or a thumb moves
//    the cursor; the hand chases it with a spring whose speed depends on the weapon, stamina and arm wounds,
//    so a heavy spear feels heavy and a tired arm is slow. The blade tilts toward the cursor: cursor high-right =
//    blade cocked high-right, ready to cut down-left; cursor in the middle = point aimed at the enemy.
//  - A committed CUT swings from the side the cursor is on, through the middle, to the opposite side. Winding up
//    further first makes it stronger but slower and easier to read. A THRUST drives the point forward at the
//    height the cursor is held. Fast free movement of the blade can also nick (weakly).
//  - Blades, shields and bodies all physically collide: a blade that meets a shield is blocked, one that meets
//    the other blade is parried (catching a committed swing with your own moving blade staggers the attacker),
//    and one that reaches the body hits a zone (head, body, arms, legs) reduced by that zone's armour.
//  - Holding BLOCK hands the cursor to the shield (or turns the blade into a parrying guard when there is none).
//  - Everything costs stamina; cuts make bleeding wounds that need binding; heavy hits break poise and stagger.
import * as THREE from 'three';
import { Character } from '../character.js';
import { gearInstance } from './arenaAssets.js';
import { WEAPONS, SHIELDS, CLASSES, resolveKit } from './classes.js';
import { BodyCapsules } from './combat.js';

const UP = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _t = new THREE.Vector3(), _d = new THREE.Vector3(), _p = new THREE.Vector3();
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion(), _m = new THREE.Matrix4(), _id = new THREE.Quaternion();
const _x = new THREE.Vector3(), _y = new THREE.Vector3(), _z = new THREE.Vector3();
const clamp = THREE.MathUtils.clamp, damp = THREE.MathUtils.damp;
const ease = (u) => u * u * (3 - 2 * u);

export class Fighter {
  constructor(arena, { name, cls, kit = 'class', look = 0, isPlayer = false, team = null, tint = null }) {
    this.arena = arena; this.name = name; this.isPlayer = isPlayer; this.team = team;
    this.c = new Character(arena.scene, name, isPlayer, look);
    if (tint != null) this.c.tint(tint);
    this.c.root.updateMatrixWorld(true);
    this.clsId = cls; this.def = CLASSES[cls];
    this.alive = true; this.out = false; this.down = false;
    this.maxHp = this.def.hp; this.hp = this.maxHp;
    this.maxSt = this.def.stamina; this.st = this.maxSt; this.stWait = 0;
    this.poise = 100; this.wounds = []; this.favor = 50;
    this.yaw = 0; this.vel = new THREE.Vector3(); this.move = new THREE.Vector2(); this.sprint = false; this.onGround = true;
    this.g = new THREE.Vector2(0.35, 0.25); this.gT = this.g.clone(); this.gV = new THREE.Vector2();
    this.sg = new THREE.Vector2(0, 0); this.sgT = new THREE.Vector2(); this.blocking = false; this.wantBlock = false;
    this.act = null; this.ext = 0; this.ikW = 1; this.lock = null; this.iframes = 0;
    this.stats = { kills: 0, beastKills: 0, dmg: 0, taken: 0, parries: 0, blocks: 0, hits: 0, heads: 0 };
    this.cap = new BodyCapsules(this.c.model);
    this.blade = { grip: new THREE.Vector3(), dir: new THREE.Vector3(0, 0, -1), tip: new THREE.Vector3(), base: new THREE.Vector3(), butt: new THREE.Vector3(),
      pTip: new THREE.Vector3(), pBase: new THREE.Vector3(), speed: 0, edge: new THREE.Vector3(1, 0, 0) };
    this.blade2 = null; // dimachaerus: second sword
    this.shield = null; // { c, n, u, r, hw, hh, th }
    this.dirL = new THREE.Vector3(0.3, 0.4, 0.8).normalize(); // blade direction in body space
    const M = this.c.model;
    this.bones = {
      ua_r: M.getObjectByName('upperarm_r'), la_r: M.getObjectByName('lowerarm_r'), h_r: M.getObjectByName('hand_r'), th_r: M.getObjectByName('thumb_01_r'),
      ua_l: M.getObjectByName('upperarm_l'), la_l: M.getObjectByName('lowerarm_l'), h_l: M.getObjectByName('hand_l'), th_l: M.getObjectByName('thumb_01_l'),
      spine: M.getObjectByName('spine_03'), spine2: M.getObjectByName('spine_02'), head: M.getObjectByName('Head'),
    };
    const B = this.c.body;
    this.vis = { h_r: B?.getObjectByName('RightHand') || this.bones.h_r, h_l: B?.getObjectByName('LeftHand') || this.bones.h_l,
      head: B?.getObjectByName('Head') || this.bones.head, spine: B?.getObjectByName('Spine') || this.bones.spine };
    this.attachments = [];
    this.gear = new THREE.Group(); arena.scene.add(this.gear);
    this.kitId = kit; const K = resolveKit(cls, kit); this.specialId = K.special;
    this.setLoadout(K.weapon, K.shield, K.offhand);
    if (this.def.helmet) this.attach(gearInstance(this.def.helmet, 0.42), this.vis.head, new THREE.Vector3(0, 0.1, 0.045), Math.PI);
    if (this.def.shoulder) this.attach(gearInstance('K_ShoulderPads', 0.46), this.vis.spine, new THREE.Vector3(0, 0.2, 0), Math.PI);
    this.c.anim.setLocomotion('Idle_Loop'); this.c.anim.setUpper('Sword_Idle');
  }

  get pos() { return this.c.pos; }
  get w() { return this.weapon; }
  fwd(out = new THREE.Vector3()) { return out.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); }
  right(out = new THREE.Vector3()) { return out.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw)); }
  // body-space (x right, y up, z forward) to world
  toWorld(l, out) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return out.set(this.pos.x + l.x * c - l.z * s, this.pos.y + l.y, this.pos.z - l.x * s - l.z * c); }
  dirToWorld(l, out) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return out.set(l.x * c - l.z * s, l.y, -l.x * s - l.z * c); }
  chest(out = new THREE.Vector3()) { return out.set(this.pos.x, this.pos.y + 1.3, this.pos.z); }
  get busy() { return !!this.act; }
  get stFactor() { return this.st < 15 ? 0.6 : this.st < 35 ? 0.85 : 1; }

  // ---------- gear ----------
  setLoadout(weaponId, shieldId, offId) {
    for (const o of [this.wObj, this.w2Obj, this.sObj]) o?.removeFromParent();
    this.wObj = this.w2Obj = this.sObj = null;
    this.weaponId = weaponId; this.weapon = WEAPONS[weaponId];
    this.wObj = this.makeWeapon(this.weapon);
    this.offId = offId || null; this.off = offId ? WEAPONS[offId] : null;
    if (this.off) { this.w2Obj = this.makeWeapon(this.off); this.blade2 = { grip: new THREE.Vector3(), dir: new THREE.Vector3(), tip: new THREE.Vector3(), base: new THREE.Vector3(), butt: new THREE.Vector3(), pTip: new THREE.Vector3(), pBase: new THREE.Vector3(), speed: 0, edge: new THREE.Vector3(1, 0, 0) }; }
    else this.blade2 = null;
    this.shieldId = shieldId || null; this.shieldDef = shieldId ? SHIELDS[shieldId] : null;
    if (this.shieldDef) {
      const sd = this.shieldDef;
      const inner = gearInstance(sd.model, Math.max(sd.w, sd.h));
      const g = new THREE.Group(); g.add(inner); this.gear.add(g); this.sObj = g;
      this.shield = { c: new THREE.Vector3(), n: new THREE.Vector3(), u: new THREE.Vector3(), r: new THREE.Vector3(), hw: sd.w / 2, hh: sd.h / 2, th: 0.07 };
    } else this.shield = null;
  }
  makeWeapon(w) {
    const inner = gearInstance(w.model, w.len, w.thin || (w.low ? 1 : 0.55));
    inner.position.y = (0.5 - w.grip) * w.len;
    const g = new THREE.Group(); g.add(inner); this.gear.add(g);
    return g;
  }
  // Rigidly attach a prop to a bone, with its offset given in the body's rest frame (bone-relative after that).
  attach(obj, bone, restPos, restYaw) {
    if (!bone) return;
    this.c.root.updateMatrixWorld(true);
    const bq = bone.getWorldQuaternion(new THREE.Quaternion()), bp = bone.getWorldPosition(new THREE.Vector3());
    const rq = this.c.root.getWorldQuaternion(new THREE.Quaternion()).multiply(new THREE.Quaternion().setFromAxisAngle(UP, restYaw));
    const offQ = bq.clone().invert().multiply(rq);
    const offP = restPos.clone().applyQuaternion(bq.clone().invert());
    void bp;
    this.gear.add(obj);
    this.attachments.push({ obj, bone, offQ, offP });
  }

  // ---------- commands (player input and AI call these) ----------
  aim(x, y) { // set the guard cursor target (clamped to the unit disc)
    const v = this.blocking && this.shield ? this.sgT : this.gT;
    v.set(x, y); if (v.lengthSq() > 1) v.normalize();
  }
  nudge(dx, dy) { const v = this.blocking && this.shield ? this.sgT : this.gT; this.aim(v.x + dx, v.y + dy); }
  canAct() { return this.alive && !this.down && !this.act; }

  cut(from = null) {
    if (!this.canAct()) { this.queued = 'cut'; this.queueT = 0.25; return false; }
    this.blocking = false;
    let s = from ? from.clone() : this.g.clone();
    if (s.length() < 0.3) s.set(0.3, 0.95);
    s.normalize().multiplyScalar(0.95);
    const windDist = s.distanceTo(this.g);
    const w = this.weapon, k = 1 / this.stFactor;
    this.spend(w.cost * (0.8 + windDist * 0.2));
    this.act = { type: 'cut', phase: 'wind', t: 0, wind: (0.07 + windDist * 0.11) * k, dur: w.strike * k * (this.armSlow || 1), rec: 0.2 * k,
      from: s, to: s.clone().multiplyScalar(-0.8), start: this.g.clone(), power: 0.8 + windDist * 0.25, hit: new Set(), hand: 1 };
    this.arena.sound?.('swing', this);
    return true;
  }
  thrust() {
    if (!this.canAct()) { this.queued = 'thrust'; this.queueT = 0.25; return false; }
    this.blocking = false;
    const w = this.weapon, k = 1 / this.stFactor;
    this.spend(w.cost * 0.85);
    this.act = { type: 'thrust', phase: 'wind', t: 0, wind: 0.11 * k, dur: 0.17 * k * (this.armSlow || 1), rec: 0.26 * k, power: 1, hit: new Set(), aimY: clamp(this.g.y, -0.8, 0.8), aimX: clamp(this.g.x * 0.5, -0.5, 0.5), hand: 1 };
    return true;
  }
  feint() { // cancel a wind-up (or the first moment of a strike) and recover quickly
    const a = this.act;
    if (!a || (a.type !== 'cut' && a.type !== 'thrust')) return false;
    if (a.phase === 'wind' || (a.phase === 'strike' && a.t < 0.05)) {
      this.spend(7); this.act = { type: 'recover', t: 0, dur: 0.12 }; this.stats.feints = (this.stats.feints || 0) + 1; return true;
    }
    return false;
  }
  setBlock(on) {
    this.wantBlock = on;
    if (on && this.act && (this.act.type === 'cut' || this.act.type === 'thrust')) this.feint();
  }
  dodge(dx, dz) { // body-space direction; (0,0) hops back
    if (!this.alive || this.down || (this.act && !['recover', 'recoil'].includes(this.act.type))) return false;
    if (this.st < 8) return false;
    if (Math.hypot(dx, dz) < 0.2) { dx = 0; dz = -1; }
    const l = Math.hypot(dx, dz); dx /= l; dz /= l;
    this.spend(18);
    this.act = { type: 'dodge', t: 0, dur: 0.38, dx, dz };
    this.iframes = 0.24;
    const anim = Math.abs(dx) > Math.abs(dz) ? (dx < 0 ? 'Dodge_Left' : 'Dodge_Right') : dz > 0 ? 'Roll' : 'Dodge_Left';
    this.fullAnim(anim, 1.6);
    return true;
  }
  bash() { // shield bash (or kick): breaks poise and guard, short range
    if (!this.canAct()) return false;
    this.spend(16);
    this.act = { type: 'bash', t: 0, dur: 0.5, hitT: 0.2, done: false };
    if (this.shield) this.sgT.set(0, 0.1); else this.fullAnim('Kick', 1.4);
    return true;
  }
  special() {
    if (!this.canAct()) return false;
    const sp = this.specialId;
    if (sp === 'charge') { if (this.st < 25 || !this.shield) return false; this.spend(25); this.act = { type: 'charge', t: 0, dur: 0.9, done: false }; return true; }
    if (sp === 'feint') { // whip a cut from the side opposite the cursor
      const s = this.g.clone(); if (s.length() < 0.3) s.set(0.6, 0.7); this.cut(s.multiplyScalar(-1)); if (this.act) { this.act.wind *= 0.55; this.act.power *= 0.9; } return true;
    }
    if (sp === 'net' && !this.netGone) { this.netGone = true; this.spend(15); this.arena.throwNet?.(this); this.act = { type: 'recover', t: 0, dur: 0.45 }; this.fullAnim('Spell_Simple_Shoot', 1.3); return true; }
    if (sp === 'throw' && this.weaponId === 'hasta') { this.spend(15); this.arena.throwSpear?.(this); this.setLoadout('pugio', this.shieldId, null); this.act = { type: 'recover', t: 0, dur: 0.5 }; this.fullAnim('Spell_Simple_Shoot', 1.3); return true; }
    if (sp === 'lunge') { if (this.st < 20) return false; this.thrust(); if (this.act) { this.act.power = 1.45; this.act.wind *= 1.4; this.act.lunge = true; this.spend(8); } return true; }
    if (sp === 'double' && this.blade2) { this.cut(); if (this.act) this.act.double = true; return true; }
    return false;
  }
  taunt() {
    if (!this.canAct()) return false;
    this.act = { type: 'taunt', t: 0, dur: 1.3 }; this.fullAnim(Math.random() < 0.5 ? 'Counter_Angry' : 'Celebration', 1.2);
    this.arena.onTaunt?.(this);
    return true;
  }
  bindWound() {
    if (!this.canAct() || !this.wounds.length) return false;
    this.act = { type: 'bind', t: 0, dur: 2.2 }; this.c.anim.setUpper('Interact', { once: false });
    return true;
  }
  spend(n) { this.st = Math.max(-10, this.st - n); this.stWait = 0.7; }

  fullAnim(name, speed = 1) {
    const a = this.c.anim; a.playFull(name, { once: true });
    const ac = a.act(name, 'full'); if (ac) ac.setEffectiveTimeScale(speed);
    this.fullT = (ac ? ac.getClip().duration / speed : 0.6) * 0.92;
  }

  // ---------- being hit ----------
  // Returns the damage actually dealt.
  takeHit(h) {
    if (!this.alive) return 0;
    if (this.iframes > 0 && !h.unblockable) return 0;
    const arm = this.def.armor[h.zone] || 0;
    let dmg = h.dmg * (1 - arm) * (this.dmgScale || 1);
    if (this.down) dmg *= 1.5;
    this.hp -= dmg; this.stats.taken += dmg;
    this.poise -= dmg * (h.blunt ? 3.2 : 2.1) + (h.poise || 0);
    // wounds: sharp hits that get through armour bleed until bound
    if (!h.blunt && dmg >= 6 && this.wounds.length < 4) this.wounds.push({ rate: (h.type === 'thrust' ? 0.45 : 0.3) * (dmg / 15), t: 0, zone: h.zone, worse: false });
    if (h.zone === 'rleg' || h.zone === 'lleg') this.legHurt = Math.min(0.35, (this.legHurt || 0) + 0.08);
    if (h.zone === 'rarm') this.armSlow = Math.min(1.3, (this.armSlow || 1) + 0.06);
    if (h.zone === 'head' && dmg > 8) this.dazed = 1.2;
    // knock the blade off line and react
    this.gV.x += (Math.random() - 0.5) * 6; this.gV.y += (Math.random() - 0.5) * 6;
    if (this.act && (this.act.type === 'cut' || this.act.type === 'thrust') && this.act.phase !== 'recover' && dmg > 9) this.act = null;
    if (this.poise < 0) { this.stagger(0.75); this.poise = 60; }
    else this.flinchAt(h, dmg);
    if (h.push) this.vel.addScaledVector(h.push, 1);
    return dmg;
  }
  stagger(t) {
    if (!this.alive || this.down) return;
    this.act = { type: 'stagger', t: 0, dur: t }; this.blocking = false;
    this.gT.set((Math.random() - 0.5) * 1.6, -0.6); this.flinch = { t: 0, dur: Math.max(0.6, t), amt: 1.5, side: Math.random() - 0.5, head: false };
  }
  // Hit reaction: the torso snaps back (and twists away from the side that was struck), then settles into the stance again.
  // Procedural on top of the current animation, so the sword stance never swaps for a square-on pose (that read as a spin).
  flinchAt(h, dmg) {
    const side = h.zone === 'larm' ? -1 : h.zone === 'rarm' ? 1 : h.zone === 'lleg' ? -0.5 : h.zone === 'rleg' ? 0.5 : (Math.random() - 0.5) * 0.8;
    const amt = clamp(dmg / 12, 0.35, 1.2) * (h.blunt ? 1.25 : 1);
    if (this.flinch && this.flinch.t < this.flinch.dur * 0.3 && this.flinch.amt >= amt) return;
    this.flinch = { t: 0, dur: 0.42 + amt * 0.18, amt, side, head: h.zone === 'head', low: h.zone === 'lleg' || h.zone === 'rleg' };
  }
  applyFlinch(dt) {
    const F = this.flinch; if (!F) return 0;
    F.t += dt; const u = F.t / F.dur;
    if (u >= 1) { this.flinch = null; return 0; }
    const e = u < 0.14 ? Math.sin((u / 0.14) * Math.PI / 2) : Math.pow(1 - (u - 0.14) / 0.86, 2);
    const B = this.bones, R = this.right(_x), amt = F.amt * e * (window.__flx || 1);
    this.c.model.updateMatrixWorld(true);
    const lean = F.low ? 0.3 : 0.55; // radians of back-lean at full strength, split over two spine bones
    for (const bone of [B.spine2, B.spine]) {
      if (!bone) continue;
      _q.setFromAxisAngle(R, lean * amt * 0.5); rotWorld(bone, _q);
      _q.setFromAxisAngle(UP, F.side * 0.35 * amt * 0.5); rotWorld(bone, _q);
    }
    if (B.head) { _q.setFromAxisAngle(R, (F.head ? 0.5 : 0.15) * amt); rotWorld(B.head, _q); }
    return e * F.amt;
  }
  recoil(t = 0.35) { if (this.alive && !this.down) { this.act = { type: 'recoil', t: 0, dur: t }; this.gT.multiplyScalar(-0.3); this.gV.multiplyScalar(-0.5); } }
  entangle(t) { if (this.alive && !this.down) { this.act = { type: 'netted', t: 0, dur: t }; this.blocking = false; this.c.anim.setUpper('Push_Loop'); } }

  // ---------- per-frame ----------
  update(dt) {
    if (!this.alive) { this.vel.multiplyScalar(0.9); return; }
    this.iframes -= dt; this.dazed = Math.max(0, (this.dazed || 0) - dt);
    if (this.fullT > 0) { this.fullT -= dt; if (this.fullT <= 0) { this.c.anim.clearFull(); this.c.anim.setUpper(this.down ? null : 'Sword_Idle'); } }
    // stamina, poise, bleeding
    this.stWait -= dt;
    const busyAtk = this.act && (this.act.type === 'cut' || this.act.type === 'thrust');
    if (this.stWait <= 0 && !busyAtk) this.st = Math.min(this.maxSt, this.st + this.def.regen * (this.blocking ? 0.35 : 1) * (this.sprint ? 0.3 : 1) * dt);
    this.poise = Math.min(100, this.poise + 25 * dt);
    let bleed = 0;
    for (const w of this.wounds) {
      w.t += dt;
      if (!w.worse && w.t > 40) { w.worse = true; w.rate *= 2.2; if (this.isPlayer) this.arena.toast?.('Your wound is getting worse. Bind it! (B)'); }
      bleed += w.rate;
    }
    if (bleed > 0) { this.hp -= bleed * dt; this.stats.taken += bleed * dt; this.bleedFx = (this.bleedFx || 0) + dt * bleed; }
    if (this.hp <= 0) { this.arena.onZeroHp(this, this.lastHitBy); if (!this.alive || this.down) return; }

    // queued input (pressed during a recovery)
    if (this.queued) { this.queueT -= dt; if (this.queueT <= 0) this.queued = null; else if (!this.act) { const q = this.queued; this.queued = null; if (q === 'cut') this.cut(); else this.thrust(); } }

    // blocking (needs stamina)
    this.blocking = this.wantBlock && this.st > 0 && (!this.act || ['recover', 'charge'].includes(this.act.type)) && !this.down;

    // actions
    this.updateAct(dt);

    // guard cursor spring (a committed swing drives it directly)
    const a = this.act;
    // the blade follows the mouse / blade pad closely (1.8x the old spring) so a fast flick is a fast slash
    const omega = this.weapon.agility * 1.8 * this.stFactor / (this.armSlow || 1) * (this.dazed > 0 ? 0.6 : 1) * (this.st < 10 ? 0.7 : 1);
    if (a && (a.type === 'cut' || a.type === 'thrust')) { /* set in updateAct */ }
    else {
      const k = omega * omega, c = 2 * omega;
      this.gV.x += (k * (this.gT.x - this.g.x) - c * this.gV.x) * dt; this.gV.y += (k * (this.gT.y - this.g.y) - c * this.gV.y) * dt;
      this.g.addScaledVector(this.gV, dt);
      if (this.g.lengthSq() > 1.1) this.g.setLength(1.05);
    }
    const so = 13 * this.stFactor / (this.shieldDef?.weight || 1);
    this.sg.x = damp(this.sg.x, this.blocking ? this.sgT.x : 0, so, dt); this.sg.y = damp(this.sg.y, this.blocking ? this.sgT.y : -0.15, so, dt);
    this.ext = damp(this.ext, this.extT || 0, 30, dt);

    // facing
    const lockT = this.lock && this.lock.alive ? this.lock : null;
    let turn = 9;
    if (a && (a.type === 'cut' || a.type === 'thrust') && a.phase === 'strike') turn = 2.5;
    if (a && (a.type === 'stagger' || a.type === 'netted' || a.type === 'dodge')) turn = 1;
    if (lockT && !this.faceMove) this.wantYaw = Math.atan2(-(lockT.pos.x - this.pos.x), -(lockT.pos.z - this.pos.z));
    if (this.wantYaw != null) {
      let d = this.wantYaw - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
      this.yaw += clamp(d, -turn * dt, turn * dt);
    }

    // movement
    let sp = (lockT ? 2.9 : 4.4) * this.def.speed;
    if (this.sprint && !lockT) sp = 6.4 * this.def.speed;
    if (this.sprint && lockT && this.move.y > 0.5) sp = 4.6 * this.def.speed;
    sp *= 1 - (this.legHurt || 0); if (this.st < 15) sp *= 0.8; if (this.blocking) sp *= 0.72;
    if (this.arena.inWater?.(this)) sp *= 0.55;
    let mx = this.move.x, mz = this.move.y;
    if (a) {
      if (a.type === 'dodge') { mx = a.dx; mz = a.dz; sp = 6.6 * (1 - a.t / a.dur * 0.6); }
      else if (a.type === 'charge') { mx = 0; mz = 1; sp = 6.8; }
      else if (a.lunge && a.phase === 'strike') { mx = 0; mz = 1; sp = 5.2; }
      else if (a.type === 'cut' || a.type === 'thrust') { sp *= a.phase === 'strike' ? 0.35 : 0.6; if (a.phase === 'strike') { mz = mz * 0.5 + 0.6; } }
      else if (a.type === 'stagger' || a.type === 'netted' || a.type === 'taunt') sp = a.type === 'netted' ? 0.6 : 0.5;
      else if (a.type === 'bind') sp *= 0.3;
      else if (a.type === 'down') sp = 0;
    }
    if (this.down) sp = 0;
    const l = Math.hypot(mx, mz); if (l > 1) { mx /= l; mz /= l; }
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw);
    const wx = mx * c - mz * s, wz = -mx * s - mz * c;
    const accel = this.onGround ? 14 : 3;
    this.vel.x = damp(this.vel.x, wx * sp, accel, dt); this.vel.z = damp(this.vel.z, wz * sp, accel, dt);
    this.vel.y -= 22 * dt;
    if (this.wantJump && this.onGround && !this.act) { this.vel.y = 6.2; this.onGround = false; this.spend(6); }
    this.wantJump = false;
    this.pos.addScaledVector(this.vel, dt);
    this.arena.colosseum.collide(this.pos, 0.38);
    const gy = this.arena.colosseum.groundAt(this.pos.x, this.pos.z, this.pos.y);
    if (this.pos.y <= gy) { this.pos.y = gy; this.vel.y = 0; this.onGround = true; } else this.onGround = this.pos.y - gy < 0.05;
    // local velocity for the legs
    this.fwdSpeed = -this.vel.x * s - this.vel.z * c; this.sideSpeed = this.vel.x * c - this.vel.z * s;
    this.speedNow = Math.hypot(this.vel.x, this.vel.z);
  }

  updateAct(dt) {
    const a = this.act; if (!a) { this.extT = 0; return; }
    a.t += dt;
    if (a.type === 'cut') {
      if (a.phase === 'wind') {
        const u = Math.min(1, a.t / Math.max(0.01, a.wind));
        this.g.copy(a.start).lerp(a.from, ease(u)); this.extT = -0.05;
        if (u >= 1) { a.phase = 'strike'; a.t = 0; }
      } else if (a.phase === 'strike') {
        const u = Math.min(1, a.t / a.dur);
        const prev = this.g.clone();
        this.g.copy(a.from).lerp(a.to, ease(u));
        this.gV.subVectors(this.g, prev).divideScalar(Math.max(dt, 1e-3));
        this.extT = Math.sin(u * Math.PI) * (this.weapon.low ? 0.1 : 0.2);
        a.active = u > 0.08 && u < 0.97;
        if (u >= 1) { a.phase = 'recover'; a.t = 0; a.active = false; this.gT.copy(this.g); this.gV.set(0, 0); }
      } else if (a.t >= a.rec) { this.act = null; this.extT = 0; }
    } else if (a.type === 'thrust') {
      const tx = a.aimX, ty = a.aimY;
      this.g.x = damp(this.g.x, tx, 18, dt); this.g.y = damp(this.g.y, ty, 18, dt);
      if (a.phase === 'wind') { this.extT = -0.16; if (a.t >= a.wind) { a.phase = 'strike'; a.t = 0; } }
      else if (a.phase === 'strike') {
        const u = Math.min(1, a.t / a.dur); this.extT = 0.46 + (this.weapon.reach || 0) * 0.4; a.active = u > 0.15;
        if (u >= 1) { a.phase = 'recover'; a.t = 0; a.active = false; }
      } else { this.extT = 0; if (a.t >= a.rec) { this.act = null; this.gT.copy(this.g); } }
    } else if (a.type === 'bash') {
      this.extT = a.t < a.hitT ? -0.1 : 0.28;
      if (!a.done && a.t >= a.hitT) { a.done = true; this.arena.resolveBash(this, 1.5, 1); }
      if (a.t >= a.dur) this.act = null;
    } else if (a.type === 'charge') {
      this.sgT.set(0, 0); this.wantBlock = true;
      if (!a.done && this.arena.resolveBash(this, 1.25, 1.6)) { a.done = true; a.t = Math.max(a.t, a.dur - 0.25); }
      if (a.t >= a.dur) { this.act = null; this.wantBlock = false; }
    } else if (a.type === 'bind') {
      if (a.t >= a.dur) {
        this.act = null; this.c.anim.setUpper('Sword_Idle');
        this.wounds.sort((x, y) => y.rate - x.rate); this.wounds.shift();
        if (this.isPlayer) this.arena.toast?.(this.wounds.length ? `Wound bound. ${this.wounds.length} still bleeding.` : 'Bleeding stopped.');
      }
    } else if (a.type === 'netted') {
      this.g.set(0.1, -0.7); if (a.t >= a.dur) { this.act = null; this.c.anim.setUpper('Sword_Idle'); }
    } else if (a.t >= a.dur) { this.act = null; this.extT = 0; }
  }

  // ---------- pose: animation, arm IK, gear ----------
  animate(dt, camPos) {
    const C = this.c, A = C.anim;
    C.root.rotation.y = this.yaw;
    if (!this.alive) { A.update(dt); C.retarget?.update(); this.placeGear(true); return; }
    const a = this.act;
    const full = !!A.full;
    if (!full && !this.down) {
      const sp = this.speedNow || 0, fz = this.fwdSpeed || 0, fx = this.sideSpeed || 0;
      let name = 'Idle_Loop', rate = 1;
      if (sp > 0.4) {
        if (Math.abs(fz) >= Math.abs(fx)) name = fz > 0 ? (sp > 5.2 ? 'Sprint_Loop' : 'Jog_Fwd_Loop') : 'Jog_Bwd_Loop';
        else name = fx < 0 ? 'Jog_Left_Loop' : 'Jog_Right_Loop';
        rate = clamp(sp / (name === 'Sprint_Loop' ? 7 : 4.2), 0.55, 1.4);
      } else if (this.st < 25) name = 'Idle_Tired_Loop';
      if (!this.onGround) name = 'Jump_Loop';
      A.setLocomotion(name, rate);
      if (!A.upperOverride) A.setUpper('Sword_Idle');
    }
    A.update(dt);
    const fl = this.applyFlinch(dt); this.flinchK = fl;
    // arms: IK toward the weapon hand target and the shield / off-hand target
    const want = full || this.down || (a && a.type === 'bind') ? 0 : 1;
    this.ikW = damp(this.ikW, want, 14, dt);
    this.computeTargets(dt);
    if (this.ikW > 0.01) {
      C.model.updateMatrixWorld(true);
      const B = this.bones;
      ik2(B.ua_r, B.la_r, B.h_r, this.handR, this.poleR, this.ikW);
      if (this.handL) ik2(B.ua_l, B.la_l, B.h_l, this.handL, this.poleL, this.ikW);
      if (this.spine && false) void 0;
    }
    C.retarget?.update();
    this.placeGear(false);
  }

  // Body-space hand targets and blade direction from the guard cursor.
  computeTargets(dt) {
    const g = this.g, w = this.weapon, a = this.act;
    const low = w.low;
    const ext = this.ext;
    const hl = low
      ? _t.set(0.2 + g.x * 0.26, 1.02 + g.y * 0.3, 0.28 + ext)
      : _t.set(0.2 + g.x * 0.36, 1.26 + g.y * 0.36, 0.4 - 0.1 * (g.x * g.x + g.y * g.y) + ext);
    // blade direction: tilts toward the cursor; a thrust points it straight at the line of attack
    let dl;
    if (a && a.type === 'thrust') dl = _d.set(g.x * 0.12, g.y * 0.45 + (low ? 0.05 : 0), 1);
    else if (low) dl = _d.set(g.x * 0.45, g.y * 0.55 + 0.12, 1);
    else if (this.blocking && !this.shield) dl = _d.set(-0.9 + g.x * 0.2, 0.25 + g.y * 0.6, 0.55); // parrying guard: blade across the body
    else dl = _d.set(g.x * 1.15, g.y * 1.15 + 0.25, 0.75);
    dl.normalize();
    const k = 1 - Math.exp(-(a && a.phase === 'strike' ? 40 : 18) * dt);
    this.dirL.lerp(dl, k).normalize();
    if (this.flinchK) { hl.z -= 0.12 * this.flinchK; hl.y -= 0.05 * this.flinchK; }
    this.handR = this.toWorld(hl, this.handR || new THREE.Vector3());
    this.poleR = this.toWorld(_p.set(0.75, 0.75, -0.25), this.poleR || new THREE.Vector3());
    // off hand
    if (this.shield) {
      const s = this.sg;
      const blocking = this.blocking || (a && a.type === 'charge');
      const cl = blocking ? _p.set(-0.08 + s.x * 0.32, 1.2 + s.y * 0.38, 0.5) : _p.set(-0.3, 1.08, 0.36);
      this.shieldCL = (this.shieldCL || new THREE.Vector3()).copy(cl);
      if (a && a.type === 'bash') this.shieldCL.z += this.ext;
      this.handL = this.toWorld(_a.copy(this.shieldCL).add(_b.set(0, -0.05, -0.08)), this.handL || new THREE.Vector3());
    } else if (w.twoHand) {
      const back = this.dirToWorld(this.dirL, _b).multiplyScalar(-0.5);
      this.handL = (this.handL || new THREE.Vector3()).copy(this.handR).add(back);
    } else if (this.blade2) {
      // second sword: mirrors the guard on the left, slightly lower, crossing when parrying
      const g2x = this.blocking ? 0.1 - g.x * 0.3 : -0.35 - g.x * 0.25, g2y = this.blocking ? 0.25 : -0.05 + g.y * 0.3;
      const b2 = (a && a.double && a.phase === 'strike') ? 1 : 0;
      const gx = b2 ? g.x - 0.35 : g2x, gy = b2 ? g.y - 0.1 : g2y;
      this.g2 = (this.g2 || new THREE.Vector2()).set(gx, gy);
      this.handL = this.toWorld(_a.set(-0.2 + gx * 0.3, 1.2 + gy * 0.32, 0.36 + (b2 ? this.ext : 0)), this.handL || new THREE.Vector3());
      this.dirL2 = (this.dirL2 || new THREE.Vector3()).set(gx * 1.1, gy * 1.1 + 0.3, 0.8).normalize();
    } else {
      this.handL = this.toWorld(_a.set(-0.24, 1.1, 0.25), this.handL || new THREE.Vector3());
    }
    this.poleL = this.toWorld(_b.set(-0.75, 0.7, -0.25), this.poleL || new THREE.Vector3());
  }

  placeGear(dead) {
    const b = this.blade;
    b.pTip.copy(b.tip); b.pBase.copy(b.base);
    this.vis.h_r.getWorldPosition(b.grip);
    if (dead || this.ikW < 0.5) {
      // follow the forearm when the arm is animated rather than aimed
      this.bones.la_r.getWorldPosition(_a); this.bones.h_r.getWorldPosition(_b);
      b.dir.subVectors(_b, _a).normalize().lerp(this.dirToWorld(this.dirL, _c), this.ikW).normalize();
    } else this.dirToWorld(this.dirL, b.dir);
    this.orientWeapon(this.wObj, b, this.weapon);
    // second sword
    if (this.blade2 && this.w2Obj) {
      const b2 = this.blade2; b2.pTip.copy(b2.tip); b2.pBase.copy(b2.base);
      this.vis.h_l.getWorldPosition(b2.grip);
      this.dirToWorld(this.dirL2 || _c.set(0, 0.5, 1).normalize(), b2.dir).normalize();
      this.orientWeapon(this.w2Obj, b2, this.off);
    }
    // shield
    if (this.shield && this.sObj) {
      const sh = this.shield, cl = this.shieldCL || _a.set(-0.3, 1.08, 0.36);
      this.vis.h_l.getWorldPosition(_b);
      const nl = this.blocking ? _c.set(this.sg.x * 0.45, this.sg.y * 0.35, 1) : _c.set(-0.35, -0.05, 1);
      this.dirToWorld(nl.normalize(), sh.n);
      sh.c.copy(_b).addScaledVector(sh.n, 0.09);
      if (dead) { sh.c.y = Math.max(sh.c.y, this.pos.y + 0.1); }
      sh.u.copy(UP).addScaledVector(sh.n, -sh.n.y).normalize();
      sh.r.crossVectors(sh.u, sh.n).normalize();
      _m.makeBasis(sh.r, sh.u, sh.n); this.sObj.quaternion.setFromRotationMatrix(_m); this.sObj.position.copy(sh.c);
      void cl;
    }
    for (const at of this.attachments) {
      at.bone.getWorldQuaternion(_q); at.bone.getWorldPosition(_a);
      at.obj.quaternion.copy(_q).multiply(at.offQ);
      at.obj.position.copy(_a).add(_b.copy(at.offP).applyQuaternion(_q));
    }
    this.cap.update();
  }

  orientWeapon(obj, b, w) {
    // edge leads in the direction the blade is moving
    _a.copy(b.tip).sub(b.pTip);
    const vlen = _a.length();
    if (vlen > 0.004) { _a.addScaledVector(b.dir, -_a.dot(b.dir)); if (_a.lengthSq() > 1e-6) b.edge.lerp(_a.normalize(), 0.35); }
    b.edge.addScaledVector(b.dir, -b.edge.dot(b.dir)); if (b.edge.lengthSq() < 1e-6) b.edge.set(1, 0, 0).addScaledVector(b.dir, -b.dir.x);
    b.edge.normalize();
    _z.crossVectors(b.edge, b.dir).normalize();
    _m.makeBasis(b.edge, b.dir, _z);
    obj.quaternion.setFromRotationMatrix(_m); obj.position.copy(b.grip);
    const fwdLen = w.len * (1 - w.grip);
    b.tip.copy(b.grip).addScaledVector(b.dir, fwdLen);
    b.base.copy(b.grip).addScaledVector(b.dir, fwdLen * (1 - w.edge));
    b.butt.copy(b.grip).addScaledVector(b.dir, -w.len * w.grip);
    b.speed = b.tip.distanceTo(b.pTip) / Math.max(1e-3, this.arena.dt || 0.016);
  }

  // Bleeding, standing, alive: a short status for the HUD and the AI.
  get bleeding() { return this.wounds.reduce((s, w) => s + w.rate, 0); }

  dispose() { this.c.dispose(); this.gear.removeFromParent(); }
}

// Two-bone IK in world space: rotates a (upper arm) and b (forearm) so c (hand) reaches target T,
// with the elbow bending toward the pole point. w blends from the animated pose (0) to the solution (1).
const A = new THREE.Vector3(), Bp = new THREE.Vector3(), Cp = new THREE.Vector3(), D = new THREE.Vector3(), PV = new THREE.Vector3(), BD = new THREE.Vector3(), TN = new THREE.Vector3();
function rotWorld(bone, dq) {
  bone.getWorldQuaternion(_q2);
  const target = _q3.copy(dq).multiply(_q2);
  bone.parent.getWorldQuaternion(_q2).invert();
  bone.quaternion.copy(_q2.multiply(target));
  bone.updateMatrixWorld(true);
}
export function ik2(a, b, c, T, pole, w) {
  if (!a || !b || !c) return;
  a.getWorldPosition(A); b.getWorldPosition(Bp); c.getWorldPosition(Cp);
  const lab = A.distanceTo(Bp), lbc = Bp.distanceTo(Cp);
  D.subVectors(T, A); const dist = clamp(D.length(), Math.abs(lab - lbc) + 0.01, (lab + lbc) * 0.999); D.normalize();
  const cosA = clamp((lab * lab + dist * dist - lbc * lbc) / (2 * lab * dist), -1, 1), sinA = Math.sqrt(1 - cosA * cosA);
  PV.subVectors(pole, A); PV.addScaledVector(D, -PV.dot(D)); if (PV.lengthSq() < 1e-6) PV.set(0, -1, 0); PV.normalize();
  BD.copy(A).addScaledVector(D, cosA * lab).addScaledVector(PV, sinA * lab);
  _q.setFromUnitVectors(_a.subVectors(Bp, A).normalize(), _b.subVectors(BD, A).normalize());
  if (w < 1) _q.copy(_id.identity().slerp(_q, w));
  rotWorld(a, _q);
  b.getWorldPosition(Bp); c.getWorldPosition(Cp);
  TN.copy(A).addScaledVector(D, dist);
  _q.setFromUnitVectors(_a.subVectors(Cp, Bp).normalize(), _b.subVectors(TN, Bp).normalize());
  if (w < 1) _q.copy(_id.identity().slerp(_q, w));
  rotWorld(b, _q);
}
