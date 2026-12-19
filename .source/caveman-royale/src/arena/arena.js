// Coliseum mode: one full day of games, played back to back.
//   Pompa (parade, cutscene) -> Venatio (morning hunt in a forest raised from the hypogeum) ->
//   Ludi meridiani (midday: the condemned get only sticks, spike traps and a bull) ->
//   Proelium or Naumachia (battle re-enactment, sometimes on a flooded floor with boats) ->
//   Munera (afternoon pair duels, classic matchups, the crowd decides mercy) -> Victor's ceremony.
// After every event there is a standings table; points come from survival, health left, kills, beasts,
// damage, parries/blocks and crowd favour. Lose without the crowd's favour and your day is over.
import * as THREE from 'three';
import { Colosseum, ARENA, mulberry } from './colosseum.js';
import { Fighter } from './fighter.js';
import { Beast } from './beasts.js';
import { Brain } from './ai.js';
import { CLASSES, CLASS_IDS, KIT_IDS, NAMES, DIFFICULTY, WEAPONS, BEASTS } from './classes.js';
import { ZONE_MULT, segShield, segSegDist } from './combat.js';
import { AA, gearInstance, buildMesh } from './arenaAssets.js';
import { ArenaHUD } from './hud.js';
import { ArenaSound } from './sound.js';
import { profile, saveProfile } from '../save.js';
import { assets } from '../assets.js';

const UP = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _c = new THREE.Vector3(), _d = new THREE.Vector3(), _hit = new THREE.Vector3();
const _p0 = new THREE.Vector3(), _p1 = new THREE.Vector3();
const damp = THREE.MathUtils.damp, clamp = THREE.MathUtils.clamp;

export const ARENA_BINDS = {
  forward: ['KeyW', 'ArrowUp'], back: ['KeyS', 'ArrowDown'], left: ['KeyA', 'ArrowLeft'], right: ['KeyD', 'ArrowRight'],
  cut: ['Mouse0'], thrust: ['Mouse2'], block: ['ShiftLeft', 'ShiftRight'], dodge: ['Space'], bash: ['KeyF'], special: ['KeyE'],
  lock: ['KeyQ', 'Mouse1'], bind: ['KeyB'], taunt: ['KeyT'], view: ['KeyV'], standings: ['Tab'], sprint: ['ControlLeft', 'KeyC'],
};

// The programme for the day. kind drives the rules; dur is the time limit in seconds.
function buildSchedule(rng) {
  const naval = rng() < 0.5;
  return [
    { kind: 'venatio', name: 'Venatio', sub: 'The Morning Hunt', dur: 150,
      text: 'The floor has become a forest. Beasts rise from the hypogeum. Hunt them, and stay alive until the horn.' },
    { kind: 'meridiani', name: 'Ludi Meridiani', sub: 'The Midday Condemned', dur: 80,
      text: 'At noon the condemned fight with sticks. Spikes spring from the sand and a bull is loose. Every fighter for himself.' },
    naval
      ? { kind: 'naumachia', name: 'Naumachia', sub: 'The Sea Battle', dur: 150, naval: true,
        text: 'The arena is flooded. Two fleets meet. Fight from the boats, and sink the other side.' }
      : { kind: 'proelium', name: 'Proelium', sub: 'The Battle Re-enactment', dur: 150,
        text: 'Two armies re-fight a famous battle. Stay with your side and break theirs.' },
    { kind: 'munera', name: 'Munera', sub: 'The Afternoon Duels', dur: 200,
      text: 'Pairs of gladiators, matched by type, fight before the host. When one falls, the crowd decides: mercy or the sword.' },
  ];
}

const TOURNAMENT = { kind: 'munera', name: 'Tournament', sub: 'Eight gladiators, one palm', dur: 200, tournament: true,
  text: 'Eight gladiators, one bracket. Win your bout to move up the chart: quarter-final, semi-final, final. Lose and the crowd decides your fate.' };

export class Arena {
  constructor(renderer, input, opts) {
    this.renderer = renderer; this.input = input; this.opts = opts;
    this.diff = DIFFICULTY[opts.difficulty] || DIFFICULTY.veteranus;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(profile.settings.fov, innerWidth / innerHeight, 0.05, 2600);
    this.scene.add(this.camera);
    this.quality = opts.quality ?? 1;
    this.colosseum = new Colosseum(this.scene, this.quality);
    this.rng = mulberry(Math.floor(Math.random() * 1e9));
    this.fighters = []; this.beasts = []; this.brains = new Map(); this.projectiles = []; this.fx = [];
    this.time = 0; this.dt = 1 / 60; this.cheer = 0.3; this.shake = 0;
    this.firstPerson = !!opts.firstPerson;
    this.camYaw = 0; this.camPitch = -0.15; this.camPos = new THREE.Vector3(0, 30, 60); this.camLook = new THREE.Vector3();
    this.schedule = opts.mode === 'tournament' ? [TOURNAMENT] : buildSchedule(this.rng); this.evIndex = -1; this.ev = null;
    this.binds = { ...ARENA_BINDS, ...(profile.arenaBinds || {}) };
    this.sfx = new ArenaSound();
    this.hud = new ArenaHUD(this);
    this.initFx();
    this.createFighters(opts.cls);
    this.state = 'cutscene';
    this.playCutscene(this.pompa());
  }

  // ---------------- setup ----------------
  createFighters(playerCls) {
    // ten gladiators: team events are five a side at most
    const rng = this.rng, N = this.opts.mode === 'tournament' ? 8 : 10;
    const names = [...NAMES].sort(() => rng() - 0.5);
    const look = Math.floor(rng() * 1000);
    this.player = this.addFighter({ name: 'You', cls: playerCls, kit: this.opts.kit || 'class', look, isPlayer: true });
    // every type appears at least once; the rest are random
    const pool = CLASS_IDS.filter((c) => c !== playerCls);
    for (let i = 1; i < N; i++) {
      const cls = i <= pool.length ? pool[i - 1] : CLASS_IDS[Math.floor(rng() * CLASS_IDS.length)];
      const kit = rng() < 0.3 ? KIT_IDS[1 + Math.floor(rng() * (KIT_IDS.length - 1))] : 'class';
      this.addFighter({ name: names[i], cls, kit, look: look + i });
    }
    // the reigning champion, kept out of the early events, waits for the final
    this.champion = null;
  }
  addFighter(o) {
    const f = new Fighter(this, o);
    f.score = 0; f.eventScores = [];
    f.dmgScale = o.isPlayer ? this.diff.dmgTaken : 1;
    this.fighters.push(f);
    if (!o.isPlayer) this.brains.set(f, new Brain(f, this, this.diff));
    return f;
  }
  get active() { return this.fighters.filter((f) => f.alive && !f.out); }
  inEvent(f) { return f.alive && !f.out && !f.benched; }

  areFoes(a, b) {
    if (a === b || !this.ev) return false;
    const k = this.ev.kind;
    if (k === 'venatio') return false;
    if (k === 'munera') return !!this.duel && this.duel.includes(a) && this.duel.includes(b);
    if (k === 'proelium' || k === 'naumachia') return a.team !== b.team;
    return true;
  }
  inWater(f) { return this.colosseum.waterLevel > 0 && f.pos.y < this.colosseum.waterLevel - 0.1; }
  trapNear(p) { return (this.colosseum.spikes || []).some((s) => (s.warn || s.up) && Math.hypot(p.x - s.x, p.z - s.z) < 1.6); }

  // ---------------- main update ----------------
  update(dt) {
    this.dt = dt; this.time += dt;
    this.sfx.update(dt, this.cheer);
    const S = this.state;
    if (S === 'paused') { this.input.consumeMouse(); return; }
    if (S === 'cutscene') this.updateCutscene(dt);
    else if (S === 'fight') this.updateFight(dt);
    else if (S === 'missio') this.updateMissio(dt);
    else this.idleCamera(dt);
    this.updateFx(dt);
    this.colosseum.update(dt, this.time, this.cheer);
    this.hud.update(dt);
    this.cheer = damp(this.cheer, this.cheerBase || 0.3, 0.6, dt);
  }

  updateFight(dt) {
    const ev = this.ev;
    ev.t += dt;
    this.playerInput(dt);
    for (const [f, br] of this.brains) if (this.inEvent(f)) br.update(dt);
    this.simulate(dt);
    this.eventLogic(dt);
    this.updateCamera(dt);
    this.checkEventEnd();
  }
  // physics, combat and animation for everyone on the sand
  simulate(dt) {
    const on = this.fighters.filter((f) => !f.benched);
    for (const f of on) f.update(dt);
    // people push each other apart
    for (let i = 0; i < on.length; i++) for (let j = i + 1; j < on.length; j++) {
      const a = on[i], b = on[j]; if (!a.alive || !b.alive) continue;
      _a.subVectors(a.pos, b.pos); _a.y = 0; const d = _a.length();
      if (d < 0.62 && d > 1e-4) { _a.multiplyScalar((0.62 - d) / d * 0.5); a.pos.add(_a); b.pos.sub(_a); }
    }
    for (const b of this.beasts) b.update(dt);
    this.camera.updateMatrixWorld();
    for (const f of on) { f.c.root.visible = true; f.animate(dt, this.camera.position); }
    this.resolveMelee();
    this.updateProjectiles(dt);
  }

  // ---------------- player controls ----------------
  bound(a) { return this.binds[a].some((c) => c && this.input.keys.has(c)); }
  hit(a) { return this.binds[a].some((c) => c && this.input.pressedSet.has(c)); }
  playerInput(dt) {
    const f = this.player, I = this.input, T = this.hud.touch;
    const m = I.consumeMouse();
    if (!this.inEvent(f) || f.down) { this.spectate(dt, m); return; }
    // targets
    if (this.hit('lock') || T.lockTap) { T.lockTap = false; this.cycleLock(); }
    if (f.lock && (!f.lock.alive || f.lock.out || f.lock.down || (f.lock.benched))) f.lock = null;
    if (!f.lock && !this.manualUnlock) this.autoLock();
    if (f.lock && f.lock.pos.distanceTo(f.pos) > 16) f.lock = null;
    // movement (keys or stick), relative to the camera when free, to the body when locked
    let mx = (this.bound('right') ? 1 : 0) - (this.bound('left') ? 1 : 0), mz = (this.bound('forward') ? 1 : 0) - (this.bound('back') ? 1 : 0);
    if (T.move.lengthSq() > 0.01) { mx = T.move.x; mz = T.move.y; }
    const sens = profile.settings.sensitivity * (profile.settings.invertY ? -1 : 1);
    const blockKey = this.bound('block') || T.block;
    if (f.lock) {
      f.faceMove = false;
      // facing is automatic; translate camera-relative input into body space
      f.move.set(mx, mz);
      f.sprint = this.bound('sprint') || T.sprint;
      f.setBlock(blockKey);
      // the mouse (or the blade pad) steers the weapon
      if (T.aim) { if (f.blocking && f.shield) f.sgT.copy(T.aim); else f.gT.copy(T.aim); }
      else f.nudge(m.x * 0.005 * profile.settings.sensitivity, -m.y * 0.005 * sens);
      this.camYaw = Math.atan2(-(f.lock.pos.x - f.pos.x), -(f.lock.pos.z - f.pos.z));
    } else {
      this.camYaw -= m.x * 0.0026 * profile.settings.sensitivity + (T.look ? T.look.x * 0.006 : 0);
      this.camPitch = clamp(this.camPitch - m.y * 0.0022 * sens - (T.look ? T.look.y * 0.004 : 0), -1.0, 0.5);
      if (T.look) T.look.set(0, 0);
      const len = Math.hypot(mx, mz);
      if (len > 0.1) {
        const yaw = this.camYaw + Math.atan2(-mx, mz);
        f.wantYaw = yaw; f.faceMove = true; f.move.set(0, Math.min(1, len));
      } else { f.move.set(0, 0); }
      f.sprint = this.bound('block') || this.bound('sprint') || T.sprint;
      f.setBlock(T.block);
      f.aim(0.35, 0.25);
      if (T.aim) f.gT.copy(T.aim);
    }
    // attacks
    if (this.hit('cut') || T.cutTap) { T.cutTap = false; if (T.swipeFrom) { f.cut(T.swipeFrom); T.swipeFrom = null; } else f.cut(); }
    if (this.hit('thrust') || T.thrustTap) { T.thrustTap = false; f.thrust(); }
    if (this.hit('dodge') || T.dodgeTap) { T.dodgeTap = false; f.dodge(mx, mz); }
    if (this.hit('bash') || T.bashTap) { T.bashTap = false; f.bash(); }
    if (this.hit('special') || T.specialTap) { T.specialTap = false; f.special(); }
    if (this.hit('bind') || T.bindTap) { T.bindTap = false; f.bindWound(); }
    if (this.hit('taunt') || T.tauntTap) { T.tauntTap = false; f.taunt(); }
    if (this.hit('view') || T.viewTap) { T.viewTap = false; this.firstPerson = !this.firstPerson; profile.settings.arenaFirstPerson = this.firstPerson; saveProfile(); }
  }
  autoLock() {
    const f = this.player; let best = null, bd = 9;
    const fw = f.fwd(_a);
    for (const o of [...this.fighters, ...this.beasts]) {
      if (o === f || !o.alive || o.out || o.down || o.benched || (o.isBeast ? o.state === 'rise' : !this.areFoes(f, o))) continue;
      _b.subVectors(o.pos, f.pos); _b.y = 0; const d = _b.length();
      const facing = _b.normalize().dot(fw);
      const score = d * (facing > 0.2 ? 1 : 1.8);
      if (score < bd) { bd = score; best = o; }
    }
    if (best && best.pos.distanceTo(f.pos) < 7.5) f.lock = best;
  }
  cycleLock() {
    const f = this.player;
    const list = [...this.fighters, ...this.beasts].filter((o) => o !== f && o.alive && !o.out && !o.down && !o.benched && (o.isBeast ? o.state !== 'rise' : this.areFoes(f, o)) && o.pos.distanceTo(f.pos) < 14)
      .sort((x, y) => x.pos.distanceTo(f.pos) - y.pos.distanceTo(f.pos));
    if (!list.length) { f.lock = null; return; }
    const i = list.indexOf(f.lock);
    if (i === list.length - 1) { f.lock = null; this.manualUnlock = true; this.hud.toast('Free look. Press lock again to target someone.'); return; }
    this.manualUnlock = false;
    f.lock = list[i + 1];
  }
  spectate(dt, m) {
    const alive = this.fighters.filter((f) => this.inEvent(f) && !f.down);
    if (!this.specT || !this.inEvent(this.specT)) this.specT = alive.find((f) => this.duel?.includes(f)) || alive[0] || this.player;
    this.camYaw -= m.x * 0.002; this.camYaw += dt * 0.15;
    const t = this.specT;
    _a.set(Math.sin(this.camYaw) * 6, 3.2, Math.cos(this.camYaw) * 6).add(t.pos);
    this.camPos.lerp(_a, 1 - Math.exp(-3 * dt)); this.camLook.lerp(_b.copy(t.pos).setY(t.pos.y + 1.2), 1 - Math.exp(-4 * dt));
    this.camera.position.copy(this.camPos); this.camera.lookAt(this.camLook);
    this.spectating = true;
  }

  // ---------------- camera ----------------
  updateCamera(dt) {
    const f = this.player, cam = this.camera;
    if (!this.inEvent(f) || f.down) return; // spectate() moved it
    this.spectating = false;
    cam.fov = damp(cam.fov, profile.settings.fov, 6, dt); cam.updateProjectionMatrix();
    const fp = this.firstPerson && f.alive;
    if (f.vis.head) f.vis.head.scale.setScalar(fp ? 0.001 : 1);
    for (const at of f.attachments) at.obj.visible = !fp || at.bone !== f.vis.head;
    // in first person the big shield would hide half the screen: see through it
    if (f.sObj && f.fadedShield !== (fp ? f.sObj : null)) {
      f.fadedShield = fp ? f.sObj : null;
      f.sObj.traverse((o) => { if (o.isMesh) for (const m of [].concat(o.material)) { m.transparent = fp; m.opacity = fp ? 0.35 : 1; m.depthWrite = !fp; m.needsUpdate = true; } });
    }
    if (fp) {
      f.vis.head.getWorldPosition(_a); _a.y += 0.1;
      const fw = f.fwd(_b);
      _a.addScaledVector(fw, 0.12);
      cam.position.copy(_a);
      if (f.lock) { _c.copy(f.lock.isBeast ? f.lock.pos : f.lock.chest(_d)); if (f.lock.isBeast) _c.y += f.lock.height * 0.5; cam.lookAt(_c.lerp(_d.copy(_a).addScaledVector(fw, 3), 0.35)); }
      else { cam.rotation.order = 'YXZ'; cam.rotation.set(this.camPitch, this.camYaw, 0); }
    } else if (f.lock) {
      const L = f.lock, tp = L.isBeast ? _c.copy(L.pos).setY(L.pos.y + L.height * 0.45) : L.chest(_c);
      _d.subVectors(tp, f.pos); _d.y = 0; const dist = _d.length(); _d.normalize();
      const right = _b.set(-_d.z, 0, _d.x);
      const back = 2.7 + Math.min(2.5, dist * 0.25) + (L.isBeast ? L.len * 0.2 : 0);
      _a.copy(f.pos).addScaledVector(_d, -back).addScaledVector(right, 1.3).setY(f.pos.y + 2.2 + (L.isBeast ? L.height * 0.2 : 0));
      this.camPos.lerp(_a, 1 - Math.exp(-7 * dt));
      const look = _a.copy(f.chest(_a)).lerp(tp, 0.72); look.y -= 0.2;
      this.camLook.lerp(look, 1 - Math.exp(-9 * dt));
      cam.position.copy(this.camPos); cam.lookAt(this.camLook);
      this.camPitch = -0.2;
    } else {
      const yaw = this.camYaw, pitch = this.camPitch;
      const off = _a.set(0.75, 0.25, 3.4).applyAxisAngle(_b.set(1, 0, 0), pitch).applyAxisAngle(UP, yaw);
      _c.set(f.pos.x, f.pos.y + 1.65, f.pos.z).add(off);
      this.camPos.lerp(_c, 1 - Math.exp(-12 * dt));
      cam.position.copy(this.camPos);
      cam.rotation.order = 'YXZ'; cam.rotation.set(pitch, yaw, 0);
      this.camLook.copy(f.pos);
    }
    if (cam.position.y < 0.3) cam.position.y = 0.3;
    if (this.shake > 0) { this.shake -= dt; cam.rotation.z += (Math.random() - 0.5) * this.shake * 0.1; cam.position.y += (Math.random() - 0.5) * this.shake * 0.08; }
  }
  idleCamera(dt) {
    const t = this.time * 0.06;
    _a.set(Math.cos(t) * 30, 16, Math.sin(t) * 22);
    this.camPos.lerp(_a, 1 - Math.exp(-1 * dt)); this.camera.position.copy(this.camPos); this.camera.lookAt(0, 1, 0);
    for (const f of this.fighters) if (!f.benched && f.alive) f.animate(dt);
    for (const b of this.beasts) b.mixer.update(dt);
  }

  // ---------------- melee resolution ----------------
  resolveMelee() {
    const all = this.fighters.filter((f) => !f.benched && f.alive);
    for (const att of all) {
      const a = att.act;
      const strikes = [];
      const committed = a && (a.type === 'cut' || a.type === 'thrust') && a.active;
      if (committed) strikes.push({ b: att.blade, w: att.weapon, kind: a.type, power: a.power });
      else if ((!a || a.type === 'recover') && att.blade.speed > 6 && !att.down && att.st > 0) {
        // a free slash: swinging the blade fast with the mouse / stick / blade pad cuts in that direction, harder the faster it moves
        const power = clamp((att.blade.speed - 6) / 9, 0.25, 1.05);
        strikes.push({ b: att.blade, w: att.weapon, kind: 'flick', power });
        att.flickAt = this.time;
  if ((att.flickSound || 0) < this.time) { att.flickSound = this.time + 0.35; this.sound('swing', att); att.spend(att.weapon.cost * 0.35 * power); }
      }
      if (committed && a.double && att.blade2) strikes.push({ b: att.blade2, w: att.off, kind: 'cut', power: a.power * 0.8 });
      for (const st of strikes) {
        const hitSet = committed ? a.hit : (att.flickHit ||= new Map());
        for (const def of all) {
          if (def === att || def.down && st.kind === 'flick') continue;
          if (!this.areFoes(att, def)) continue;
          if (def.pos.distanceTo(att.pos) > st.w.len + 2.2) continue;
          if (committed ? hitSet.has(def) : (hitSet.get(def) || 0) > this.time) continue;
          const r = this.sweep(att, st, def);
          if (r) {
            if (committed) hitSet.add(def); else hitSet.set(def, this.time + 0.5);
            this.applyContact(att, def, st, r);
            break;
          }
        }
        // beasts
        for (const bst of this.beasts) {
          if (!bst.alive || bst.state === 'rise') continue;
          if (committed ? hitSet.has(bst) : (hitSet.get(bst) || 0) > this.time) continue;
          if (bst.pos.distanceTo(att.pos) > st.w.len + bst.len + 1.5) continue;
          let got = null;
          for (let k = 0; k <= 3 && !got; k++) {
            const s = k / 3; _p0.lerpVectors(st.b.pBase, st.b.base, s); _p1.lerpVectors(st.b.pTip, st.b.tip, s);
            got = bst.hitTest(_p0, _p1, _hit);
          }
          if (!got) continue;
          if (committed) hitSet.add(bst); else hitSet.set(bst, this.time + 0.5);
          const base = st.kind === 'thrust' ? st.w.thrust : st.w.cut;
          const dmg = base * st.power * att.stFactor * (st.kind === 'flick' ? 0.85 : 1) * 1.15;
          const got2 = bst.takeHit({ dmg, by: att, push: att.fwd(_a).multiplyScalar(2) });
          att.stats.dmg += got2;
          this.fxBlood(_hit, 6); this.sound('flesh', att);
          this.floater(bst, Math.round(got2), '#fff');
          if (committed && st.kind === 'thrust') { a.phase = 'recover'; a.t = 0; a.active = false; }
        }
      }
    }
  }
  // Sweep the blade from last frame to this frame against shield, blades and body. First contact wins.
  sweep(att, st, def) {
    const b = st.b;
    const hook = st.w.hooks && def.shield;
    for (let k = 0; k <= 4; k++) {
      const s = k / 4;
      _p0.lerpVectors(b.pBase, b.base, s); _p1.lerpVectors(b.pTip, b.tip, s);
      if (def.shield) {
        const sh = def.shield;
        if (hook) { sh.hw *= 0.78; sh.hh *= 0.82; }
        const blocked = segShield(_p0, _p1, sh, _hit);
        if (hook) { sh.hw /= 0.78; sh.hh /= 0.82; }
        if (blocked) return { type: 'shield', point: _hit.clone() };
      }
      for (const db of [def.blade, def.blade2]) {
        if (!db) continue;
        const rad = 0.055 + (def.blocking ? 0.045 : 0) + Math.min(0.05, db.speed * 0.006) + (st.w.wide || 0); // a moving blade covers more
        if (segSegDist(_p0, _p1, db.butt, db.tip, _hit, _d) < rad) return { type: 'parry', point: _hit.clone(), blade: db };
      }
      const zone = def.cap.test(_p0, _p1, (st.w.wide || 0) + 0.01, _hit);
      if (zone) return { type: 'body', zone, point: _hit.clone() };
    }
    return null;
  }
  applyContact(att, def, st, r) {
    const a = att.act, committed = st.kind !== 'flick';
    const isP = att.isPlayer || def.isPlayer;
    const heavy = st.kind === 'thrust' ? st.w.thrust : st.w.cut;
    if (r.type === 'shield') {
      const cost = heavy * st.power * (def.blocking ? 0.85 : 1.4);
      def.spend(cost); def.stats.blocks++; def.favor += 0.6;
      this.fxSpark(r.point, 0xffd9a0); this.sound(st.w.blunt ? 'wood' : 'shield', def);
      if (committed) { att.recoil(0.32); }
      if (def.st < 0) { def.stagger(0.85); this.floater(def, 'Guard broken!', '#ffb347'); att.favor += 2; }
      else if (isP) this.floater(def, 'Blocked', '#cfd8dc');
      if (isP) this.shake = Math.max(this.shake, 0.12);
      return;
    }
    if (r.type === 'parry') {
      const da = def.act;
      const clash = da && (da.type === 'cut' || da.type === 'thrust') && da.active;
      this.fxSpark(r.point, 0xfff4c0, 10); this.sound('clang', def);
      if (clash) { att.recoil(0.4); def.recoil(0.4); this.floater(def, 'Clash!', '#fff'); return; }
      const moving = r.blade.speed > 2.8 || def.blocking;
      if (committed && moving) {
        att.stagger(0.6); def.stats.parries++; def.favor += 3; def.spend(4);
        this.floater(att, 'Parried!', '#7fe0ff'); this.cheerPulse(0.15);
      } else {
        if (committed) att.recoil(0.3);
        def.spend(heavy * st.power * 1.1); def.gV.x += (Math.random() - 0.5) * 8; def.gV.y -= 3;
        if (def.st < 0) def.stagger(0.7);
        if (isP) this.floater(def, 'Deflected', '#cfd8dc');
      }
      if (isP) this.shake = Math.max(this.shake, 0.15);
      return;
    }
    // body hit
    const zm = ZONE_MULT[r.zone] || 1;
    let dmg = heavy * st.power * att.stFactor * zm;
    if (st.kind === 'flick') dmg *= 0.85;
    if (att.dazed > 0) dmg *= 0.8;
    def.lastHitBy = att;
    const push = att.fwd(_a).multiplyScalar(st.w.blunt ? 2.2 : 0.8);
    const got = def.takeHit({ dmg, zone: r.zone, type: st.kind, blunt: st.w.blunt, push, by: att });
    att.stats.dmg += got; att.stats.hits++; if (r.zone === 'head') att.stats.heads++;
    att.favor += 1 + got / 7 + (r.zone === 'head' ? 2 : 0); def.favor -= 0.5;
    if (!st.w.blunt) this.fxBlood(r.point, Math.min(18, 4 + got * 0.6));
    this.sound(st.w.blunt ? 'thud' : 'flesh', def);
    this.floater(def, `${Math.round(got)}${r.zone === 'head' ? ' HEAD' : ''}`, r.zone === 'head' ? '#ff5a4a' : '#ffd0c0');
    if (isP) this.shake = Math.max(this.shake, def.isPlayer ? 0.35 : 0.18);
    this.cheerPulse(0.05 + got / 120);
    if (committed && st.kind === 'thrust') { a.phase = 'recover'; a.t = 0; a.active = false; }
    if (def.isPlayer) this.hud.hurt(got);
  }

  // Shield bash / kick / shield charge: anything in front within range gets knocked back and off balance.
  resolveBash(att, range, power) {
    let did = false;
    const fw = att.fwd(_a);
    for (const def of [...this.fighters, ...this.beasts]) {
      if (def === att || !def.alive || def.benched || def.out) continue;
      if (!def.isBeast && !this.areFoes(att, def)) continue;
      if (def.isBeast && (def.state === 'rise' || def.len > 3)) continue;
      _b.subVectors(def.pos, att.pos); _b.y = 0; const d = _b.length();
      if (d > range + (def.isBeast ? def.len * 0.3 : 0) || _b.normalize().dot(fw) < 0.55) continue;
      did = true;
      const push = _c.copy(fw).multiplyScalar(3.2 * power);
      if (def.isBeast) { def.takeHit({ dmg: 4 * power, by: att, push }); continue; }
      if (def.shield && def.blocking && def.shield.n.dot(_d.copy(fw).negate()) > 0.4) {
        def.spend(18 * power); def.vel.add(push.multiplyScalar(0.6)); this.sound('shield', def);
        if (def.st < 0) def.stagger(0.8);
      } else {
        def.vel.add(push); def.poise -= 45 * power; def.stagger(0.45 + 0.25 * power);
        def.takeHit({ dmg: 3 * power, zone: 'torso', blunt: true, by: att });
        this.sound('thud', def); att.favor += 1.5;
        this.floater(def, 'Off balance!', '#ffb347');
      }
    }
    return did;
  }

  // ---------------- projectiles: nets and thrown spears ----------------
  throwNet(f) {
    const L = f.lock; const dir = L ? _a.subVectors(L.isBeast ? L.pos : L.chest(_b), f.chest(_c)).normalize() : f.fwd(_a);
    const obj = buildMesh('net', 0.75 / Math.max(0.01, AA.build.net?.size.x || 1)); this.scene.add(obj);
    this.projectiles.push({ kind: 'net', owner: f, obj, pos: f.chest(new THREE.Vector3()).addScaledVector(f.fwd(_d), 0.5), vel: dir.clone().multiplyScalar(11).add(_b.set(0, 2.5, 0)), t: 0 });
    this.sound('swing', f);
  }
  throwSpear(f) {
    const L = f.lock; const dir = L ? _a.subVectors(L.isBeast ? _b.copy(L.pos).setY(L.height * 0.5) : L.chest(_b), f.chest(_c)).normalize() : f.fwd(_a);
    const obj = gearInstance('spear', 2.1); this.scene.add(obj);
    this.projectiles.push({ kind: 'spear', owner: f, obj, pos: f.chest(new THREE.Vector3()).add(_b.set(0, 0.3, 0)), vel: dir.clone().multiplyScalar(24).add(_b.set(0, 2.2, 0)), t: 0 });
    this.sound('swing', f);
  }
  updateProjectiles(dt) {
    for (const p of this.projectiles) {
      p.t += dt;
      if (p.stuck) { p.life -= dt; if (p.on && p.on.alive) p.obj.position.copy(p.on.pos).setY(p.on.pos.y + 1.2); if (p.life <= 0) p.dead = true; continue; }
      p.vel.y -= 9.8 * dt;
      _p0.copy(p.pos); p.pos.addScaledVector(p.vel, dt);
      p.obj.position.copy(p.pos);
      if (p.kind === 'spear') { p.obj.quaternion.setFromUnitVectors(UP, _a.copy(p.vel).normalize()); }
      else { p.obj.rotation.y += dt * 9; }
      if (p.pos.y < 0.05 || p.t > 3) { p.dead = true; continue; }
      const targets = [...this.fighters.filter((o) => o !== p.owner && o.alive && !o.benched && !o.out && this.areFoes(p.owner, o)), ...this.beasts.filter((b) => b.alive && b.state !== 'rise')];
      for (const o of targets) {
        if (o.isBeast) {
          if (!o.hitTest(_p0, p.pos, _hit)) continue;
          if (p.kind === 'spear') { const got = o.takeHit({ dmg: 30, by: p.owner }); p.owner.stats.dmg += got; this.fxBlood(_hit, 8); this.floater(o, Math.round(got), '#fff'); }
          else { o.flinch = 2.5; }
          p.dead = true; break;
        }
        if (o.iframes > 0) continue;
        if (o.shield && segShield(_p0, p.pos, o.shield, _hit)) { this.fxSpark(_hit, 0xffe0a0); this.sound('shield', o); o.spend(15); p.dead = true; o.stats.blocks++; break; }
        const zone = o.cap.test(_p0, p.pos, p.kind === 'net' ? 0.35 : 0.04, _hit);
        if (!zone) continue;
        if (p.kind === 'net') {
          const proof = o.def.netProof || 0;
          o.entangle(2.6 * (1 - proof)); this.floater(o, 'Netted!', '#c8f7a0'); p.owner.favor += 3;
          p.stuck = true; p.on = o; p.life = 2.6 * (1 - proof); p.obj.scale.setScalar(1.1 / Math.max(0.01, AA.build.net?.size.x || 1)); p.obj.rotation.set(0, 0, 0);
          this.sound('cloth', o);
        } else {
          o.lastHitBy = p.owner;
          const got = o.takeHit({ dmg: 26 * (ZONE_MULT[zone] || 1), zone, type: 'thrust', by: p.owner, push: _a.copy(p.vel).setY(0).normalize().multiplyScalar(2) });
          p.owner.stats.dmg += got; this.fxBlood(_hit, 10); this.floater(o, Math.round(got), '#ffd0c0'); this.sound('flesh', o);
          p.dead = true;
        }
        break;
      }
    }
    for (const p of this.projectiles) if (p.dead && !p.removed) { p.removed = true; p.obj.removeFromParent(); }
    this.projectiles = this.projectiles.filter((p) => !p.dead);
  }

  // ---------------- downs, deaths, mercy ----------------
  onZeroHp(f, by) {
    if (f.down || !f.alive) return;
    const k = this.ev?.kind;
    if (k === 'munera' && this.duel?.includes(f)) {
      f.down = true; f.hp = Math.max(1, f.hp); f.act = null; f.wounds.length = 0; f.setBlock(false);
      f.fullAnim('Fixing_Kneeling', 1); f.fullT = 1e9;
      const winner = this.duel.find((o) => o !== f);
      this.beginMissio(f, winner);
      return;
    }
    const blunt = k === 'meridiani';
    const spare = f.favor >= (blunt ? 30 : 58) || (f.isPlayer && f.favor >= 50 && Math.random() < 0.5);
    if (spare) {
      f.out = true; f.spared = true; f.hp = 1; f.act = null; f.wounds.length = 0; f.down = true;
      f.fullAnim('Fixing_Kneeling', 1); f.fullT = 1e9;
      this.feed(`${f.name} yields — the crowd spares ${f.isPlayer ? 'you' : 'him'}`);
      this.later(2.5, () => { f.benched = true; f.c.root.visible = false; f.gear.visible = false; f.down = false; });
      if (f.isPlayer) { this.hud.banner('SPARED', 'The crowd liked you. You are carried out alive, and will fight again in the next event.', 3.5); }
    } else this.kill(f, by);
  }
  kill(f, by) {
    if (!f.alive) return;
    f.alive = false; f.hp = 0; f.down = false; f.act = null; f.c.die(); f.diedAt = this.evIndex;
    f.place = null;
    if (by && !by.isBeast && by !== f) { by.stats.kills++; by.favor += 8; }
    this.feed(by ? `${by.isBeast ? 'The ' + by.def.name.toLowerCase() : by.name} ${by.isBeast ? 'killed' : 'slew'} ${f.isPlayer ? 'you' : f.name}` : `${f.name} bled out`);
    this.cheerPulse(0.4); this.sound('death', f);
    if (f.isPlayer) this.playerDied(by);
  }
  onBeastKilled(b, by) {
    if (by && by.stats) { by.stats.beastKills++; by.beastPts = (by.beastPts || 0) + b.def.points; by.favor += b.def.points / 6; }
    this.feed(`${by?.name || 'Someone'} killed the ${b.def.name.toLowerCase()}`);
    this.cheerPulse(0.3); this.sound('beastdeath', b);
  }
  onHit(src, f, got) { if (f.isPlayer) { this.hud.hurt(got); this.shake = 0.3; } this.fxBlood(f.chest(_a), 6); this.sound('flesh', f); this.floater(f, Math.round(got), '#ff8a7a'); }
  onTaunt(f) { f.favor += f.lastTaunt && this.time - f.lastTaunt < 8 ? 0.5 : 4; f.lastTaunt = this.time; this.cheerPulse(0.25); this.sound('crowd', f); }

  // Duel mercy: the beaten fighter kneels and raises a finger; the host reads the crowd.
  beginMissio(loser, winner) {
    this.state = 'missio';
    this.missio = { loser, winner, t: 0, decided: false };
    this.hud.banner('AD DIGITUM', `${loser.isPlayer ? 'You raise' : loser.name + ' raises'} a finger and begs for mercy. The host turns to the crowd...`, 3.2);
    this.cheerBase = 0.9;
  }
  updateMissio(dt) {
    const M = this.missio; M.t += dt;
    const { loser, winner } = M;
    for (const f of this.fighters) if (!f.benched) { f.move.set(0, 0); f.setBlock(false); f.update(dt); f.animate(dt); }
    // camera: the kneeling loser, the winner standing over him, then the host
    if (M.t < 2.6) { _a.copy(loser.pos).add(_b.set(2.4, 1.4, 2.4)); this.camPos.lerp(_a, 1 - Math.exp(-2 * dt)); this.camLook.lerp(_c.copy(loser.pos).setY(1), 1 - Math.exp(-3 * dt)); }
    else { _a.set(0, 3.2, -ARENA.b + 4); this.camPos.lerp(_a, 1 - Math.exp(-2 * dt)); this.camLook.lerp(this.colosseum.hostSeat, 1 - Math.exp(-3 * dt)); }
    this.camera.position.copy(this.camPos); this.camera.lookAt(this.camLook);
    if (!M.decided && M.t > 3.6) {
      M.decided = true;
      const favor = loser.favor + (loser.stats.dmg / 8) + (this.rng() - 0.5) * 20;
      M.spared = favor >= 45;
      this.colosseum.hostPose('Male_Standing_Waving');
      this.hud.thumb(M.spared);
      this.hud.banner(M.spared ? 'MISSIO' : 'IUGULA', M.spared ? `The crowd spares ${loser.isPlayer ? 'you' : loser.name}. ${loser.isPlayer ? 'You leave' : 'He leaves'} the sand alive.` : `The crowd wants blood. ${loser.isPlayer ? 'Your' : loser.name + "'s"} day ends here.`, 3);
      this.cheerPulse(0.6); this.sound(M.spared ? 'crowd' : 'boo', loser);
    }
    if (M.decided && M.t > 6.8) {
      this.colosseum.hostPose('Male_Standing_Hips');
      if (M.spared) { loser.out = true; loser.spared = true; loser.down = false; loser.benched = true; loser.c.root.visible = false; loser.gear.visible = false; }
      else { loser.down = false; this.kill(loser, winner); }
      winner.stats.kills += M.spared ? 0 : 0; winner.duelWins = (winner.duelWins || 0) + 1;
      this.state = 'fight';
      this.duelOver = { winner, loser, spared: M.spared };
      this.cheerBase = 0.4;
      if (loser.isPlayer && M.spared) this.playerOut('spared');
    }
  }
  playerDied() {
    this.hud.banner('YOU HAVE FALLEN', 'Your day in the arena is over. The games go on without you.', 4);
    this.later(4.2, () => this.playerOut('dead'));
  }
  playerOut(why) {
    if (this.overShown) return;
    this.overShown = true;
    // finish the day without the player, quickly, to get the final standings
    this.later(why === 'spared' ? 1 : 0.1, () => { this.finishEventScores(); this.simulateRest(); this.showFinal(); });
  }

  // a coloured ring on the sand under each fighter so the two sides read at a glance
  teamRing(f) {
    if (!f.ring) {
      if (!this.ringGeo) { this.ringGeo = new THREE.RingGeometry(0.42, 0.56, 32); this.ringGeo.rotateX(-Math.PI / 2); }
      f.ring = new THREE.Mesh(this.ringGeo, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.85, depthWrite: false }));
      f.ring.position.y = 0.04; f.ring.renderOrder = 2; f.c.root.add(f.ring);
    }
    f.ring.material.color.set(f.team === 'red' ? 0xe0342a : 0x2f7de0);
    f.ring.visible = !!f.team;
  }

  // ---------------- events ----------------
  startEvent(i) {
    this.hud.$('.ah-standings')?.classList.add('hidden');
    this.evIndex = i; const ev = this.ev = { ...this.schedule[i], t: 0, i };
    this.beasts.forEach((b) => b.dispose()); this.beasts = [];
    this.projectiles.forEach((p) => p.obj.removeFromParent()); this.projectiles = [];
    for (const f of this.fighters) {
      f.statsAt = { ...f.stats, beastPts: f.beastPts || 0 }; f.favorAt = f.favor; f.hpAt = f.hp; f.spared = false;
      if (!f.alive) { f.c.root.visible = false; f.gear.visible = false; f.benched = true; continue; }
      f.out = false; f.down = false; f.benched = false; f.c.root.visible = true; f.gear.visible = true; f.act = null; f.lock = null; f.team = null;
      if (f.ring) f.ring.visible = false;
      f.c.anim.clearFull(); f.fullT = 0;
      if (!f.loadoutHome) f.loadoutHome = [f.weaponId, f.shieldId, f.offId];
      const [w, s, o] = f.loadoutHome; f.setLoadout(w, s, o); f.netGone = false;
      f.st = f.maxSt; f.poise = 100;
    }
    const rng = this.rng, C = this.colosseum;
    C.clearDressing(); C.setBars(C.mainBars, false); C.setBars(C.beastBars, false);
    this.duel = null; this.duelOver = null; this.bracket = null;
    const ins = this.fighters.filter((f) => !f.benched);
    const ring = (list, r, offset = 0) => list.forEach((f, k) => {
      const t = offset + (k / list.length) * Math.PI * 2;
      f.pos.set(Math.cos(t) * ARENA.a * r, 0, Math.sin(t) * ARENA.b * r); f.vel.set(0, 0, 0);
      f.yaw = Math.atan2(f.pos.x, f.pos.z); // face the centre
    });
    if (ev.kind === 'venatio') {
      C.forest(rng); ring(ins, 0.72);
      ev.waves = [
        { at: 4, beasts: ['boar', 'boar', 'wolf', 'wolf', 'wolf'] },
        { at: 38, beasts: ['lion', 'lion', 'wolf', 'wolf', 'boar'] },
        { at: 80, beasts: ['bear', 'lion', 'wolf'] },
      ];
      ev.next = 0; this.beastScale = this.opts.difficulty === 'tiro' ? 0.8 : this.opts.difficulty === 'primus' ? 1.2 : 1;
    } else if (ev.kind === 'meridiani') {
      C.spikeField(rng); ring(ins, 0.62, rng() * 6);
      for (const f of ins) f.setLoadout(f.isPlayer || rng() < 0.5 ? 'fustis' : 'rudis', null, null);
      ev.waves = [{ at: 12, beasts: ['bull'] }]; ev.next = 0;
    } else if (ev.kind === 'proelium' || ev.kind === 'naumachia') {
      if (ev.kind === 'naumachia') C.flood(rng);
      // balance the sides by points, player on the red side
      const sorted = [...ins].sort((x, y) => y.score - x.score);
      const red = [], blue = [];
      for (const f of sorted) ((red.length <= blue.length) ? red : blue).push(f);
      if (!red.includes(this.player) && ins.includes(this.player)) { const sw = red.pop(); blue.splice(blue.indexOf(this.player), 1); red.push(this.player); blue.push(sw); }
      red.forEach((f) => { f.team = 'red'; }); blue.forEach((f) => { f.team = 'blue'; });
      for (const f of ins) this.teamRing(f);
      const place = (list, side) => list.forEach((f, k) => {
        const z = (k - (list.length - 1) / 2) * 2.2;
        const deck = ev.kind === 'naumachia' ? C.platforms[side < 0 ? 0 : 1] : null;
        f.pos.set(deck ? deck.x : side * 13, deck ? deck.top : 0, deck ? clamp(z * 0.8, -6, 6) : z); f.vel.set(0, 0, 0);
        f.yaw = side < 0 ? -Math.PI / 2 : Math.PI / 2;
      });
      place(red, -1); place(blue, 1);
    } else if (ev.kind === 'munera') {
      this.setupDuels();
    }
    for (const f of ins) { f.wantYaw = f.yaw; f.g.set(0.3, 0.2); f.gT.set(0.3, 0.2); }
    this.state = 'fight';
    this.cheerBase = 0.45;
    this.sound('horn');
    if (this.player.alive && !this.player.benched) this.input.lock?.();
  }

  eventLogic(dt) {
    const ev = this.ev, C = this.colosseum;
    // beasts released on a schedule through trapdoors and beast gates
    if (ev.waves && ev.next < ev.waves.length && ev.t >= ev.waves[ev.next].at) {
      const w = ev.waves[ev.next++];
      w.beasts.forEach((type, k) => {
        const big = BEASTS[type].len > 3;
        const td = C.trapdoors[(ev.next * 3 + k) % C.trapdoors.length];
        const pos = big ? new THREE.Vector3(0, 0, 0) : td.pos.clone();
        if (big) { C.openTrap(4); C.openTrap(5); pos.copy(C.trapdoors[4].pos).lerp(C.trapdoors[5].pos, 0.5); }
        else C.openTrap(C.trapdoors.indexOf(td));
        this.later(1.6, () => C.trapdoors.forEach((_, i) => C.openTrap(i, false)));
        const b = new Beast(this, type, pos, Math.random() * 6.28);
        this.beasts.push(b);
        this.fxDust(pos, big ? 3 : 1.2);
      });
      this.feed(w.beasts.includes('bear') ? 'Something huge rises from below...' : w.beasts.includes('bull') ? 'The bull is loose!' : 'More beasts rise from the hypogeum!');
      if (ev.next === ev.waves.length && w.beasts.includes('bear')) this.hud.banner('THE GREAT BEAR', 'Brought from the northern forests. Keep your distance and strike its flanks.', 3);
      this.sound('roar');
      this.cheerPulse(0.5);
    }
    // midday spike traps
    if (C.spikes) for (const s of C.spikes) {
      if (!s.up) { s.hitSet = null; continue; }
      s.hitSet ||= new Set();
      for (const f of this.fighters) {
        if (!this.inEvent(f) || f.down || s.hitSet.has(f)) continue;
        if (Math.hypot(f.pos.x - s.x, f.pos.z - s.z) < 1.05 && f.pos.y < 0.4) {
          s.hitSet.add(f); f.lastHitBy = null;
          const got = f.takeHit({ dmg: 16, zone: 'lleg', type: 'thrust', push: _a.set(f.pos.x - s.x, 0, f.pos.z - s.z).normalize().multiplyScalar(4) });
          this.fxBlood(_b.copy(f.pos).setY(0.4), 8); this.floater(f, `${Math.round(got)} spikes`, '#ff8a7a');
          if (f.isPlayer) { this.hud.hurt(got); this.shake = 0.3; }
          this.cheerPulse(0.15);
        }
      }
    }
    // naval: falling into deep water is slow and saps stamina
    if (ev.kind === 'naumachia') for (const f of this.fighters) if (this.inEvent(f) && this.inWater(f)) f.st = Math.max(0, f.st - 4 * dt);
    // crowd boredom: passive fighters lose favour, aggressive ones gain it
    for (const f of this.fighters) {
      if (!this.inEvent(f)) continue;
      if (f.blocking) f.favor -= 0.25 * dt;
      f.favor = clamp(f.favor - 0.15 * dt * Math.sign(f.favor - 50), 0, 100);
    }
    // duels: after a finished bout, start the next one
    if (ev.kind === 'munera' && this.duelOver) { const d = this.duelOver; this.duelOver = null; this.nextDuel(d); }
    if (ev.kind === 'munera' && this.duel && !this.duelPause && ev.t - this.duelStart > ev.dur) this.timeDecision();
  }

  checkEventEnd() {
    const ev = this.ev; if (!ev || this.endingEvent) return;
    const live = this.fighters.filter((f) => this.inEvent(f));
    let over = false, why = '';
    if (ev.kind === 'venatio') {
      const beastsLeft = this.beasts.some((b) => b.alive) || ev.next < ev.waves.length;
      if (!beastsLeft && ev.t > 10) { over = true; why = 'Every beast lies dead on the sand.'; }
      if (ev.t >= ev.dur) { over = true; why = 'The horn sounds. The hunt is over.'; }
    } else if (ev.kind === 'meridiani') {
      if (ev.t >= ev.dur) { over = true; why = 'Noon has passed. The survivors are pardoned.'; }
      if (live.length <= 2) { over = true; why = 'Only a few condemned remain standing.'; }
    } else if (ev.kind === 'proelium' || ev.kind === 'naumachia') {
      const red = live.filter((f) => f.team === 'red').length, blue = live.filter((f) => f.team === 'blue').length;
      if (!red || !blue) { over = true; why = `${red ? 'Red' : 'Blue'} side holds the field.`; ev.winner = red ? 'red' : 'blue'; }
      if (ev.t >= ev.dur) { over = true; ev.winner = red >= blue ? 'red' : 'blue'; why = `Time. The ${ev.winner} side has more men standing.`; }
    } else if (ev.kind === 'munera') {
      if (this.champ) { over = true; why = `${this.champ.isPlayer ? 'You are' : this.champ.name + ' is'} the champion of the games!`; }
    }
    if (over) this.endEvent(why);
  }
  endEvent(why) {
    this.endingEvent = true;
    this.sound('horn');
    this.hud.banner(this.ev.name.toUpperCase() + ' ENDS', why, 2.6);
    this.cheerPulse(0.6);
    this.later(2.8, () => {
      this.endingEvent = false;
      this.finishEventScores();
      // the medicus patches up everyone who walks off the sand
      for (const f of this.fighters) {
        if (!f.alive) continue;
        f.hp = Math.min(f.maxHp, f.hp + (f.maxHp - f.hp) * (f.spared ? 0.4 : 0.55)); f.wounds.length = 0; f.legHurt = 0; f.armSlow = 1;
      }
      if (this.ev.kind === 'munera') { this.playCutscene(this.victory()); return; }
      this.state = 'standings';
      this.hud.showStandings(this.evIndex, () => this.nextEvent());
    });
  }
  nextEvent() {
    const i = this.evIndex + 1;
    if (i >= this.schedule.length) return this.showFinal();
    this.playCutscene(this.eventIntro(i));
  }
  // Points for the event just ended.
  finishEventScores() {
    if (!this.ev || this.ev.scored) return;
    this.ev.scored = true;
    const ev = this.ev;
    for (const f of this.fighters) {
      if (!f.statsAt) continue;
      if (f.diedAt != null && f.diedAt < this.evIndex) continue;
      const S = f.stats, A = f.statsAt;
      const d = (k) => (S[k] || 0) - (A[k] || 0);
      const alive = f.alive && !(f.diedAt === this.evIndex);
      const p = {
        survival: alive ? (f.spared ? 25 : 100) : 0,
        health: alive ? Math.round((f.hp / f.maxHp) * 40) : 0,
        kills: d('kills') * 40,
        beasts: (f.beastPts || 0) - (A.beastPts || 0),
        damage: Math.round(d('dmg') * 0.45),
        defence: d('parries') * 8 + Math.round(d('blocks') * 1.5),
        crowd: Math.round((f.favor - 50) * 0.5),
        bonus: (ev.winner && f.team === ev.winner ? 40 : 0) + (ev.kind === 'munera' ? (f.duelWins || 0) * 70 + (f === this.champ ? 200 : 0) : 0),
      };
      const total = Object.values(p).reduce((s, v) => s + v, 0);
      f.score += total; f.eventScores[this.evIndex] = { total, ...p };
    }
    this.rank();
  }
  rank() {
    const list = [...this.fighters].sort((a, b) => (b.alive - a.alive) * 0 + b.score - a.score);
    list.forEach((f, i) => { f.rank = i + 1; });
    return list;
  }

  // ---------------- duels ----------------
  setupDuels() {
    const live = this.fighters.filter((f) => f.alive && !f.out).sort((a, b) => b.score - a.score);
    // up to eight survivors by points, always including you if you are still alive, seeded 1 v 8, 4 v 5, 2 v 7, 3 v 6
    let field = live.slice(0, 8);
    if (this.player.alive && !this.player.out && !field.includes(this.player)) field[field.length - 1] = this.player;
    if (this.opts.mode === 'tournament') field = field.sort(() => this.rng() - 0.5);
    for (const f of this.fighters) if (!field.includes(f)) { f.benched = true; f.c.root.visible = false; f.gear.visible = false; }
    const size = field.length > 4 ? 8 : field.length > 2 ? 4 : 2;
    const order = size === 8 ? [0, 7, 3, 4, 1, 6, 2, 5] : size === 4 ? [0, 3, 1, 2] : [0, 1];
    const slots = order.map((k) => field[k] || null);
    this.bracket = { size, rounds: [slots], round: 0, match: 0, names: size === 8 ? ['Quarter-final', 'Semi-final', 'Final'] : size === 4 ? ['Semi-final', 'Final'] : ['Final'] };
    this.playRound();
  }
  // Fight the player's bout live and settle the others off the sand.
  playRound() {
    const B = this.bracket, R = B.rounds[B.round];
    if (R.length === 1) { this.champ = R[0] || this.player; this.duel = null; return; }
    B.rounds[B.round + 1] ||= new Array(R.length / 2).fill(undefined);
    for (let k = 0; k < R.length / 2; k++) {
      if (B.rounds[B.round + 1][k] !== undefined) continue;
      const a = R[2 * k], b = R[2 * k + 1];
      if (!a || !b) { B.rounds[B.round + 1][k] = a || b; if (a || b) this.feed(`${(a || b).name} has a bye`); continue; }
      if (a.isPlayer || b.isPlayer) { B.match = k; this.startDuel(a, b); return; }
      B.rounds[B.round + 1][k] = this.simDuel(a, b);
    }
    // round finished: show the chart, then the next round
    B.round++;
    const next = B.rounds[B.round];
    if (next.length === 1) { this.champ = next[0]; this.duel = null; return; }
    if (this.overShown) return this.playRound();
    this.duel = null; this.duelPause = true; this.state = 'bracket';
    this.hud.showBracket(B, () => { this.duelPause = false; this.state = 'fight'; this.playRound(); });
  }
  nextDuel(last) {
    const B = this.bracket;
    if (last) B.rounds[B.round + 1][B.match] = last.winner;
    this.playRound();
  }
  startDuel(a, b) {
    const B = this.bracket, pair = [a, b];
    this.duel = pair; this.duelStart = this.ev.t;
    for (const f of this.fighters) if (!pair.includes(f) && f.alive) { f.benched = true; f.c.root.visible = false; f.gear.visible = false; }
    for (const f of pair) {
      f.benched = false; f.out = false; f.down = false; f.c.root.visible = true; f.gear.visible = true; f.act = null; f.c.anim.clearFull(); f.fullT = 0;
      f.st = f.maxSt; f.hp = Math.max(f.hp, f.maxHp * (this.opts.mode === 'tournament' ? 1 : 0.55)); f.wounds.length = 0; f.netGone = false;
      f.blocking = false; f.lock = null; f.vel.set(0, 0, 0);
      if (f.loadoutHome) f.setLoadout(...f.loadoutHome);
    }
    a.pos.set(-4, 0, 0); b.pos.set(4, 0, 0); a.yaw = -Math.PI / 2; b.yaw = Math.PI / 2; a.wantYaw = a.yaw; b.wantYaw = b.yaw;
    const foe = pair.find((f) => !f.isPlayer);
    // later rounds bring sharper opponents
    const br = this.brains.get(foe); if (br) br.skill = Math.min(0.98, (br.baseSkill ??= br.skill) + B.round * 0.08);
    this.hud.banner(`${B.names[B.round].toUpperCase()}: YOU vs ${foe.name.toUpperCase()}`, `${foe.name} the ${CLASSES[foe.clsId].name}. ${CLASSES[foe.clsId].blurb}`, 3.4);
    this.sound('horn');
  }
  simDuel(a, b) {
    const power = (f) => (f.hp / f.maxHp) * 1.0 + f.score / 600 + f.favor / 200 + this.rng() * 0.9;
    const [w, l] = power(a) >= power(b) ? [a, b] : [b, a];
    w.hp = Math.max(1, w.hp - w.maxHp * (0.2 + this.rng() * 0.35));
    w.stats.dmg += 60 + this.rng() * 40; l.stats.dmg += 20 + this.rng() * 40; w.duelWins = (w.duelWins || 0) + 1;
    const spared = l.favor + this.rng() * 30 > 55;
    if (spared) { l.out = true; l.spared = true; l.benched = true; }
    else { l.alive = false; l.diedAt = this.evIndex; w.stats.kills++; }
    if (this.opts.mode === 'tournament') w.hp = w.maxHp;
    this.feed(`${w.name} (${CLASSES[w.clsId].name}) beat ${l.name} (${CLASSES[l.clsId].name}) — ${spared ? 'spared' : 'killed'}`);
    return w;
  }
  timeDecision() {
    // too long: the host ends it and the crowd picks a winner by points earned in the bout
    const [a, b] = this.duel; const loser = (a.stats.dmg + a.favor * 2) >= (b.stats.dmg + b.favor * 2) ? b : a;
    loser.down = true; this.beginMissio(loser, this.duel.find((o) => o !== loser));
    this.hud.toast('Time! The host stops the bout.');
  }

  // Finish everything after the player is out, so there is a full ranking.
  simulateRest() {
    for (let i = Math.max(0, this.evIndex + (this.ev?.scored ? 1 : 0)); i < this.schedule.length; i++) {
      const live = this.fighters.filter((f) => f.alive && !f.isPlayer);
      for (const f of live) {
        const ev = this.schedule[i];
        const surv = this.rng() > (ev.kind === 'munera' ? 0.5 : 0.2);
        const pts = (surv ? 100 : 0) + Math.round(this.rng() * 80);
        f.score += pts; f.eventScores[i] = { total: pts, simulated: true };
        if (!surv) { if (this.rng() < 0.5) { f.alive = false; f.diedAt = i; } else { f.out = true; } }
      }
    }
    if (this.bracket && !this.champ) {
      const B = this.bracket; const cur = B.rounds[B.round + 1];
      if (cur && cur[B.match] === undefined) { const R = B.rounds[B.round]; cur[B.match] = R[2 * B.match].isPlayer ? R[2 * B.match + 1] : R[2 * B.match]; }
      this.playRound();
      if (this.champ) this.champ.score += 200;
    }
    const best = this.fighters.filter((f) => f.alive && !f.isPlayer).sort((a, b) => b.score - a.score)[0];
    if (best && !this.champ) { this.champ = best; best.score += 200; }
    this.rank();
  }
  showFinal() {
    this.state = 'final';
    const list = this.rank();
    const me = this.player;
    const place = list.indexOf(me) + 1;
    const champion = this.champ === me;
    const earned = Math.max(0, Math.round(me.score / 4)) + (champion ? 600 : 0);
    profile.shells = (profile.shells || 0) + earned;
    profile.arena = profile.arena || { days: 0, wins: 0, best: 99 };
    profile.arena.days++; if (champion) profile.arena.wins++; profile.arena.best = Math.min(profile.arena.best, place);
    saveProfile();
    this.input.unlock?.();
    this.hud.showFinal({ list, place, champion, earned });
  }

  // ---------------- cutscenes ----------------
  // A cutscene is a list of shots: { dur, cam(t) -> [pos, look], title, text, on(t), letterbox }.
  playCutscene(shots) {
    this.state = 'cutscene'; this.cut = { shots, i: -1, t: 0 };
    this.hud.letterbox(true);
    this.nextShot();
  }
  nextShot() {
    const C = this.cut; C.i++; C.t = 0;
    const s = C.shots[C.i];
    if (!s) { this.hud.letterbox(false); this.hud.caption(null); const done = C.shots.done; this.cut = null; done?.(); return; }
    s.start?.();
    this.hud.caption(s.title, s.text);
  }
  skipCutscene() {
    if (!this.cut) return;
    for (let i = this.cut.i; i < this.cut.shots.length; i++) { const s = this.cut.shots[i]; if (i > this.cut.i) s.start?.(); s.end?.(); }
    this.cut.i = this.cut.shots.length - 1; this.cut.t = 1e9;
  }
  updateCutscene(dt) {
    const C = this.cut; if (!C) return;
    const s = C.shots[C.i];
    C.t += dt;
    const k = Math.min(1, C.t / s.dur);
    s.on?.(k, dt);
    if (s.cam) { const [p, l] = s.cam(k); this.camera.position.copy(p); this.camera.lookAt(l); }
    // everyone on the sand keeps animating (walking in the parade, standing about)
    for (const f of this.fighters) if (!f.benched && f.alive) { if (s.walk) f.update(dt); f.animate(dt); }
    for (const b of this.beasts) b.update(dt);
    if (this.hit('dodge') || this.input.pressedSet.has('Enter') || this.input.pressedSet.has('Escape') || this.hud.touch.skipTap) { this.hud.touch.skipTap = false; this.skipCutscene(); }
    if (C.t >= s.dur) { s.end?.(); this.nextShot(); }
  }
  // Opening parade: exterior crane shot, the column marches in through the great gate, salute to the host.
  pompa() {
    const C = this.colosseum, fs = this.fighters;
    const gate = C.gates.west;
    const v = (x, y, z) => new THREE.Vector3(x, y, z);
    const lerp3 = (a, b, k) => a.clone().lerp(b, k * k * (3 - 2 * k));
    const shots = [
      { dur: 6, title: 'COLOSSEUM', text: 'A day of games, given by your host. Twelve gladiators. One will walk out a champion.',
        start: () => { this.cheerBase = 0.5; this.sound('horn'); fs.forEach((f) => { f.c.root.visible = false; f.gear.visible = false; }); },
        cam: (k) => [lerp3(v(-95, 12, 70), v(-55, 34, 30), k), v(0, 8, 0)] },
      { dur: 7, title: 'POMPA', text: 'The parade. The gladiators march in through the Porta Triumphalis.', walk: true,
        start: () => { this.colosseum.setBars(C.mainBars, true); fs.forEach((f, i) => { f.c.root.visible = true; f.gear.visible = true; const row = Math.floor(i / 2), col = i % 2; f.pos.set(gate.x - 6 - row * 1.7, 0, (col - 0.5) * 1.6); f.yaw = -Math.PI / 2; f.wantYaw = f.yaw; f.lock = null; f.move.set(0, 0.55); f.faceMove = true; }); },
        on: () => { for (const f of fs) { if (f.pos.x > -2 + (Math.floor(fs.indexOf(f) / 2)) * -1.7) f.move.set(0, 0); } },
        cam: (k) => [lerp3(v(-14, 1.6, 7), v(-6, 2.4, 6), k), lerp3(v(-22, 1.2, 0), v(-6, 1.2, 0), k)] },
      { dur: 6, title: 'AVE!', text: 'They turn to the host\'s box and salute. The crowd roars.',
        start: () => { this.colosseum.setBars(C.mainBars, false); fs.forEach((f) => { f.move.set(0, 0); f.yaw = 0; f.wantYaw = 0; f.faceMove = false; f.fullAnim(Math.random() < 0.6 ? 'Interact' : 'Celebration', 1); }); this.colosseum.hostPose('Male_Standing_Waving'); this.cheerPulse(0.8); this.sound('crowd'); },
        end: () => { this.colosseum.hostPose('Male_Standing_Hips'); },
        cam: (k) => [lerp3(v(-4, 1.7, 8), v(3, 3.5, 6), k), lerp3(v(-4, 1.6, -4), C.hostSeat, k)] },
    ];
    this.cut = null;
    const all = [...shots, ...this.eventIntroShots(0)];
    all.done = () => this.startEvent(0);
    return all;
  }
  eventIntro(i) { const s = this.eventIntroShots(i); s.done = () => this.startEvent(i); return s; }
  eventIntroShots(i) {
    const ev = this.schedule[i], C = this.colosseum, v = (x, y, z) => new THREE.Vector3(x, y, z);
    const orbit = (r, h, a0, a1, look = v(0, 1, 0)) => (k) => { const a = a0 + (a1 - a0) * k; return [v(Math.cos(a) * r, h, Math.sin(a) * r * 0.75), look]; };
    const setStage = () => {
      // put the survivors in the gate while the stage is dressed
      for (const f of this.fighters) { f.c.root.visible = false; f.gear.visible = false; }
      this.beasts.forEach((b) => b.dispose()); this.beasts = [];
      if (ev.kind === 'venatio') C.forest(this.rng);
      if (ev.kind === 'meridiani') C.spikeField(this.rng);
      if (ev.kind === 'naumachia') { C.flood(this.rng); C.waterLevel = 0; }
      if (ev.kind === 'proelium' || ev.kind === 'munera') C.clearDressing();
      this.cheerBase = 0.5;
    };
    const shots = [
      { dur: 6.5, title: `${ev.name.toUpperCase()} — ${ev.sub}`, text: ev.text, start: () => { setStage(); this.sound('horn'); },
        on: (k) => { if (ev.kind === 'naumachia') C.waterLevel = 0.55 * Math.min(1, k * 1.4); },
        end: () => { if (ev.kind === 'naumachia') C.waterLevel = 0.55; },
        cam: orbit(34, 13 - 4, -2.2, -1.4) },
    ];
    if (i === 0) shots.push({ dur: 4, title: 'YOUR CONTROLS', text: this.hud.controlsHint(), cam: orbit(20, 6, -1.4, -1.0) });
    return shots;
  }
  victory() {
    const champ = this.champ || this.player, C = this.colosseum, v = (x, y, z) => new THREE.Vector3(x, y, z);
    const shots = [
      { dur: 7, title: champ.isPlayer ? 'VICTOR!' : `${champ.name.toUpperCase()} IS VICTOR`, text: champ.isPlayer ? 'The host presents you the palm branch and the wooden rudis: the champion of the games.' : `${champ.name} the ${CLASSES[champ.clsId].name} takes the palm. You watch from the gate.`,
        start: () => {
          for (const f of this.fighters) { const show = f === champ; f.benched = !show; f.c.root.visible = show; f.gear.visible = show; }
          champ.pos.set(0, 0, -ARENA.b + 4); champ.yaw = 0; champ.act = null; champ.down = false;
          champ.c.anim.playFull('Celebration', { once: false }); champ.fullT = 1e9;
          this.colosseum.hostPose('salute'); this.cheerBase = 1; this.sound('crowd'); this.fxPetals();
        },
        cam: (k) => { const a = -1.2 + k * 1.6; return [v(Math.sin(a) * 4.5, 1.8 + k, -ARENA.b + 4 + Math.cos(a) * 4.5), v(0, 1.3, -ARENA.b + 4)]; } },
    ];
    shots.done = () => { this.colosseum.hostPose('Male_Standing_Hips'); this.showFinal(); };
    return shots;
  }

  // ---------------- effects ----------------
  initFx() {
    const L = new THREE.TextureLoader();
    this.fxTex = { dot: L.load('assets/arena/fx/particle.png'), smoke: L.load('assets/arena/fx/smoke.png') };
    this.sprites = [];
  }
  sprite(tex, color, additive = false) {
    let s = this.sprites.find((x) => !x.visible && x.userData.tex === tex && x.userData.add === additive);
    if (!s) {
      s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending }));
      s.userData.tex = tex; s.userData.add = additive; this.scene.add(s); this.sprites.push(s);
    }
    s.material.color.set(color); s.material.opacity = 1; s.visible = true;
    return s;
  }
  fxBlood(p, n = 8) {
    for (let i = 0; i < n; i++) {
      const s = this.sprite(this.fxTex.dot, 0x8a0b0b); s.position.copy(p); s.scale.setScalar(0.06 + Math.random() * 0.07);
      this.fx.push({ s, v: new THREE.Vector3((Math.random() - 0.5) * 3, Math.random() * 2.5, (Math.random() - 0.5) * 3), life: 0.6 + Math.random() * 0.5, g: 9, ground: true });
    }
  }
  fxSpark(p, color = 0xffe0a0, n = 8) {
    for (let i = 0; i < n; i++) {
      const s = this.sprite(this.fxTex.dot, color, true); s.position.copy(p); s.scale.setScalar(0.05 + Math.random() * 0.05);
      this.fx.push({ s, v: new THREE.Vector3((Math.random() - 0.5) * 6, Math.random() * 4, (Math.random() - 0.5) * 6), life: 0.25 + Math.random() * 0.2, g: 12 });
    }
  }
  fxDust(p, size = 1) {
    for (let i = 0; i < 10; i++) {
      const s = this.sprite(this.fxTex.smoke, 0xc9b38a); s.position.copy(p).add(_a.set((Math.random() - 0.5) * size, 0.2, (Math.random() - 0.5) * size)); s.scale.setScalar(size * (0.8 + Math.random()));
      this.fx.push({ s, v: new THREE.Vector3((Math.random() - 0.5), 1 + Math.random(), (Math.random() - 0.5)), life: 1.5 + Math.random(), g: 0, grow: 1.2, fade: true });
    }
  }
  fxPetals() {
    for (let i = 0; i < 120; i++) {
      const s = this.sprite(this.fxTex.dot, [0xe8344a, 0xf2a0b0, 0xffffff][i % 3]); s.position.set((Math.random() - 0.5) * 14, 7 + Math.random() * 6, -ARENA.b + 4 + (Math.random() - 0.5) * 10);
      s.scale.setScalar(0.08);
      this.fx.push({ s, v: new THREE.Vector3((Math.random() - 0.5) * 0.6, -1 - Math.random(), (Math.random() - 0.5) * 0.6), life: 6 + Math.random() * 3, g: 0, sway: Math.random() * 6 });
    }
  }
  updateFx(dt) {
    for (const f of this.fx) {
      f.life -= dt; f.v.y -= f.g * dt; f.s.position.addScaledVector(f.v, dt);
      if (f.sway != null) f.s.position.x += Math.sin(this.time * 2 + f.sway) * dt * 0.6;
      if (f.grow) f.s.scale.addScalar(f.grow * dt * 0.6);
      if (f.ground && f.s.position.y < 0.02) { f.s.position.y = 0.02; f.v.set(0, 0, 0); f.g = 0; }
      if (f.fade || f.life < 0.3) f.s.material.opacity = Math.max(0, Math.min(1, f.life / (f.fade ? 2 : 0.3)));
      if (f.fade) f.s.material.opacity *= Math.min(1, Math.max(0, (f.s.position.distanceTo(this.camera.position) - 1.5) / 3)) * 0.7; // no dust wall in the lens
      if (f.life <= 0) f.s.visible = false;
    }
    this.fx = this.fx.filter((f) => f.life > 0);
    // timers
    if (this.timers?.length) {
      const due = this.timers.filter((t) => t.at <= this.time); this.timers = this.timers.filter((t) => t.at > this.time);
      for (const t of due) t.fn();
    }
  }
  later(t, fn) { (this.timers ||= []).push({ at: this.time + t, fn }); }
  floater(o, text, color) { this.hud.floater(o, text, color); }
  feed(text) { this.hud.feed(text); }
  toast(text) { this.hud.toast(text); }
  cheerPulse(n) { this.cheer = Math.min(1, this.cheer + n); }
  sound(name, src) {
    let vol = 1;
    if (src && src.pos && this.camera) vol = Math.max(0.15, 1 - src.pos.distanceTo(this.camera.position) / 45);
    this.sfx.play(name, vol);
  }

  pause(on) {
    if (on && (this.state === 'final' || this.state === 'standings' || this.state === 'bracket')) return;
    if (on) { this.prevState = this.state; this.state = 'paused'; this.hud.showPause(true); }
    else if (this.state === 'paused') { this.state = this.prevState; this.hud.showPause(false); if (this.state === 'fight') this.input.lock?.(); }
  }
  resize() { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); }
  dispose() {
    this.hud.dispose(); this.sfx.dispose();
    this.scene.traverse((o) => { if (o.isInstancedMesh) o.dispose?.(); });
  }
}
export { WEAPONS };
void assets;
