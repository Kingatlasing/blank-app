// Beasts for the hunts: they rise from the hypogeum through trapdoors, pick the nearest gladiator, stalk or charge,
// and bite/gore when close. Their attacks can be dodged or taken on a raised shield, and blades hit their bodies
// (a row of spheres along the spine, plus the head).
import * as THREE from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { AA } from './arenaAssets.js';
import { BEASTS } from './classes.js';
import { segSegDist } from './combat.js';

const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _c1 = new THREE.Vector3(), _c2 = new THREE.Vector3();
const damp = THREE.MathUtils.damp;

export class Beast {
  constructor(arena, type, pos, yaw = 0) {
    this.arena = arena; this.type = type; this.def = BEASTS[type]; this.isBeast = true;
    const src = AA.beasts[this.def.model];
    this.root = new THREE.Group(); this.root.position.copy(pos);
    this.model = SkeletonUtils.clone(src.scene);
    const s = src.size, len = Math.max(s.x, s.z);
    this.scale = this.def.len / len;
    this.model.scale.multiplyScalar(this.scale);
    this.turn = new THREE.Group(); this.turn.rotation.y = this.def.yaw; this.turn.add(this.model);
    this.model.traverse((o) => {
      if (o.isMesh) {
        o.material = [].concat(o.material).map((m) => { const c = m.clone(); if (this.def.tint != null) c.color.multiply(new THREE.Color(this.def.tint)).multiplyScalar(1.8); return c; });
        if (o.material.length === 1) o.material = o.material[0];
      }
    });
    this.root.add(this.turn); arena.scene.add(this.root);
    this.height = s.y * this.scale; this.width = Math.min(s.x, s.z) * this.scale; this.len = this.def.len;
    this.mixer = new THREE.AnimationMixer(this.model);
    this.clips = src.clips; this.cur = null;
    this.hp = this.def.hp * (arena.beastScale || 1); this.maxHp = this.hp; this.alive = true;
    this.yaw = yaw; this.vel = new THREE.Vector3(); this.state = 'rise'; this.t = 0; this.cd = 1 + Math.random(); this.target = null;
    this.rise = -this.height - 0.4; this.root.position.y = this.rise;
    this.spheres = [];
    const n = Math.max(2, Math.round(this.len / Math.max(0.5, this.width))) + 1;
    for (let i = 0; i < n; i++) this.spheres.push({ c: new THREE.Vector3(), r: Math.max(0.3, this.width * 0.6), f: i / (n - 1) - 0.5 });
    this.play(this.def.idle);
    this.flinch = 0;
  }
  get pos() { return this.root.position; }
  fwd(out = new THREE.Vector3()) { return out.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); }
  play(name, { once = false, rate = 1, fade = 0.2 } = {}) {
    const clip = this.clips[name]; if (!clip) return null;
    const a = this.mixer.clipAction(clip);
    if (this.cur === a && !once) { a.setEffectiveTimeScale(rate); return a; }
    a.reset(); a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat); a.clampWhenFinished = once; a.setEffectiveTimeScale(rate); a.fadeIn(fade).play();
    if (this.cur && this.cur !== a) this.cur.fadeOut(fade);
    this.cur = a; return a;
  }

  // Blade segment against the body. Returns the hit point or null.
  hitTest(p0, p1, out) {
    for (const s of this.spheres) {
      if (segSegDist(p0, p1, s.c, s.c, _c1, _c2) < s.r) { if (out) out.copy(_c1); return s; }
    }
    return null;
  }

  takeHit(h) {
    if (!this.alive) return 0;
    this.hp -= h.dmg; this.flinch = 0.25;
    if (h.push) this.vel.addScaledVector(h.push, 0.4 / Math.max(1, this.len / 2));
    if (this.hp <= 0) this.die(h.by);
    else if (this.state === 'windup' && h.dmg > 14 && this.len < 3) { this.state = 'recover'; this.t = 0; } // a solid hit interrupts small beasts
    return h.dmg;
  }
  die(by) {
    this.alive = false; this.state = 'dead'; this.t = 0;
    if (!this.play(this.def.death, { once: true })) this.tipOver = 0.001;
    this.arena.onBeastKilled?.(this, by);
  }

  update(dt) {
    this.t += dt; this.cd -= dt; this.flinch -= dt;
    const def = this.def;
    if (this.state === 'dead') {
      if (this.tipOver) { this.tipOver = Math.min(1, this.tipOver + dt * 2.5); this.turn.rotation.z = this.tipOver * Math.PI / 2; }
      this.mixer.update(dt); return;
    }
    if (this.state === 'rise') {
      this.rise = Math.min(0, this.rise + dt * (this.height + 0.4) / 1.6);
      this.root.position.y = this.rise;
      if (this.rise >= 0) { this.state = 'hunt'; this.t = 0; }
      this.mixer.update(dt); return;
    }
    // choose prey: nearest gladiator still in the fight (re-check every second)
    if (!this.target || !this.target.alive || this.target.out || this.target.down || (this.retarget -= dt) < 0) {
      this.retarget = 1;
      let best = null, bd = 1e9;
      for (const f of this.arena.fighters) {
        if (!f.alive || f.out || f.down) continue;
        const d = f.pos.distanceTo(this.pos) * (f.isPlayer ? this.arena.preyBias || 1 : 1);
        if (d < bd) { bd = d; best = f; }
      }
      this.target = best;
    }
    const T = this.target;
    let speed = 0, wantYaw = this.yaw;
    if (T) {
      _v.subVectors(T.pos, this.pos); _v.y = 0;
      const dist = _v.length();
      wantYaw = Math.atan2(-_v.x, -_v.z);
      const reach = def.reach + this.len * 0.35;
      if (this.state === 'hunt') {
        speed = def.speed * (dist > 8 ? 1 : 0.75);
        if (def.kind === 'pack' && dist < reach * 2.2 && this.cd > 0) { speed = def.speed * 0.35; wantYaw += Math.sin(this.t * 1.7 + this.len) * 1.1; } // circle while waiting
        if (dist < reach && this.cd <= 0) { this.state = 'windup'; this.t = 0; this.play(def.attack || 'Jump', { once: true, rate: def.attack ? 1.2 : 1.4 }); }
        if (def.kind !== 'pack' && dist > 5 && dist < 16 && this.cd <= 0 && this.len >= 1.3) { this.state = 'charge'; this.t = 0; this.chargeDir = wantYaw; this.arena.sound?.('roar', this); }
      } else if (this.state === 'charge') {
        wantYaw = this.chargeDir + Math.atan2(Math.sin(wantYaw - this.chargeDir), Math.cos(wantYaw - this.chargeDir)) * 0.25;
        this.chargeDir = wantYaw;
        speed = def.speed * 1.45;
        if (dist < reach) { this.strike(T, 1.3); this.state = 'recover'; this.t = 0; this.cd = def.cd; }
        if (this.t > 2.4) { this.state = 'recover'; this.t = 0; this.cd = def.cd * 0.5; }
      } else if (this.state === 'windup') {
        speed = def.kind === 'pack' ? def.speed * 0.6 : 0.5;
        if (this.t > 0.42) { if (dist < reach * 1.25) this.strike(T, 1); this.state = 'recover'; this.t = 0; this.cd = def.cd * (0.8 + Math.random() * 0.5); }
      } else if (this.state === 'recover') {
        speed = def.speed * 0.25;
        if (this.t > 0.6) { this.state = 'hunt'; this.t = 0; }
      }
    }
    if (this.flinch > 0) speed *= 0.3;
    // turn and move
    let d = wantYaw - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    const turnRate = this.state === 'charge' ? 1.2 : 4 / Math.max(1, this.len / 2.5);
    this.yaw += THREE.MathUtils.clamp(d, -turnRate * dt, turnRate * dt);
    const f = this.fwd(_w);
    this.vel.x = damp(this.vel.x, f.x * speed, 5, dt); this.vel.z = damp(this.vel.z, f.z * speed, 5, dt);
    this.pos.addScaledVector(this.vel, dt);
    this.pos.y = 0; // beasts wade in water and never climb onto boats
    // keep apart from other beasts and from people
    for (const o of this.arena.beasts) {
      if (o === this || !o.alive || o.state === 'rise') continue;
      _v.subVectors(this.pos, o.pos); _v.y = 0; const dd = _v.length(), m = (this.width + o.width) * 0.6;
      if (dd < m && dd > 1e-3) this.pos.addScaledVector(_v, (m - dd) / dd * 0.5);
    }
    for (const p of this.arena.fighters) {
      if (!p.alive) continue;
      _v.subVectors(p.pos, this.pos); _v.y = 0; const dd = _v.length(), m = this.width * 0.55 + 0.35;
      if (dd < m && dd > 1e-3) p.pos.addScaledVector(_v, (m - dd) / dd);
    }
    this.arena.colosseum.collide(this.pos, this.width * 0.5);
    this.root.rotation.y = this.yaw;
    // animation
    if (this.state === 'hunt' || this.state === 'charge' || this.state === 'recover') {
      const sp = Math.hypot(this.vel.x, this.vel.z);
      if (sp > def.speed * 0.55) this.play(def.run, { rate: (def.runRate || 1) * Math.max(0.7, sp / def.speed) });
      else if (sp > 0.4) this.play(def.walk || def.run, { rate: def.walk ? 1 : (def.runRate || 1) * 0.6 });
      else this.play(def.idle);
    }
    this.mixer.update(dt);
    // hit spheres along the body
    for (const s of this.spheres) s.c.copy(this.pos).addScaledVector(f, s.f * this.len * 0.85).setY(this.pos.y + Math.max(0.5, this.height * (s.f > 0.3 ? 0.62 : 0.5)));
  }

  // Bite / gore: hits unless dodged (i-frames) or taken on a shield turned toward the beast.
  strike(T, mult) {
    if (!T || !T.alive || T.down) return;
    const def = this.def;
    this.arena.sound?.('bite', this);
    if (T.iframes > 0) { this.arena.floater?.(T, 'Dodged!', '#bfe'); return; }
    _v.subVectors(this.pos, T.pos); _v.y = 0; _v.normalize();
    const push = _w.copy(_v).multiplyScalar(-(2 + this.len) * mult);
    if (T.shield && T.blocking && T.shield.n.dot(_v) > 0.35) {
      T.spend(def.dmg * 1.1 * mult); T.vel.add(push.multiplyScalar(0.6)); T.stats.blocks++;
      this.arena.fxSpark?.(T.shield.c, 0xffe0a0);
      if (T.st < 0) T.stagger(0.9);
      this.arena.sound?.('block', T);
      return;
    }
    const zone = this.len > 4 ? 'torso' : Math.random() < 0.5 ? 'lleg' : 'torso';
    const dmg = def.dmg * mult * (0.85 + Math.random() * 0.3);
    T.lastHitBy = this;
    const got = T.takeHit({ dmg, zone, type: 'cut', blunt: def.kind === 'charge', push, poise: def.kind === 'charge' ? 40 : 10, by: this });
    this.arena.onHit?.(this, T, got, zone, T.chest ? T.chest() : T.pos);
  }

  dispose() { this.root.removeFromParent(); }
}
