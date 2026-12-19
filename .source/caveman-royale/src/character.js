// Shared character: animated model (Quaternius UAL mannequin), stance, health, held item.
import * as THREE from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { assets, propInstance } from './assets.js';
import { Inventory } from './inventory.js';
import { WEAPONS, STATUS } from './config.js';
import { Retargeter } from './retarget.js';

const UPPER = /spine|neck|Head|clavicle|arm|hand|thumb|index|middle|ring|pinky/;
const clipCache = new Map();
function subClip(name, part) {
  const key = name + '|' + part;
  if (clipCache.has(key)) return clipCache.get(key);
  const src = assets.clips[name];
  if (!src) { console.warn('missing clip', name); return null; }
  let tracks = src.tracks;
  if (part === 'upper') tracks = tracks.filter((t) => UPPER.test(t.name.split('.')[0]));
  else if (part === 'lower') tracks = tracks.filter((t) => !UPPER.test(t.name.split('.')[0]));
  const c = new THREE.AnimationClip(name + '_' + part, src.duration, tracks);
  clipCache.set(key, c);
  return c;
}

// Locomotion drives the lower body (and the upper body when no upper action is active).
class Animator {
  constructor(root) {
    this.mixer = new THREE.AnimationMixer(root);
    this.actions = new Map();
    this.lowerName = null; this.upperName = null; this.upperOverride = null; this.full = null;
  }
  act(name, part) {
    const k = name + '|' + part;
    if (!this.actions.has(k)) {
      const c = subClip(name, part); if (!c) return null;
      this.actions.set(k, this.mixer.clipAction(c));
    }
    return this.actions.get(k);
  }
  fadeTo(slot, name, part, fade, opts = {}) {
    const prev = this[slot];
    if (prev && prev.name === name && prev.part === part && !opts.restart) return prev.action;
    const a = this.act(name, part); if (!a) return null;
    a.reset(); a.enabled = true; a.setEffectiveTimeScale(opts.speed || 1); a.setEffectiveWeight(1);
    a.setLoop(opts.once ? THREE.LoopOnce : THREE.LoopRepeat); a.clampWhenFinished = !!opts.once;
    a.fadeIn(fade).play();
    if (prev && prev.action !== a) prev.action.fadeOut(fade);
    this[slot] = { name, part, action: a };
    return a;
  }
  setLocomotion(name, speed = 1) {
    if (this.full) return;
    if (this.bodyAction) { this.pendingLower = [name, speed]; return; }
    const a = this.fadeTo('lower', name, 'lower', 0.2);
    if (a) a.setEffectiveTimeScale(speed);
    if (!this.upperOverride) { const u = this.fadeTo('upper', name, 'upper', 0.2); if (u) u.setEffectiveTimeScale(speed); }
  }
  // upper body pose/action. once=true plays then returns to locomotion
  setUpper(name, opts = {}) {
    if (this.full) return;
    if (!name) {
      if (this.upperOverride) { this.upperOverride = null; if (this.lower) this.fadeTo('upper', this.lower.name, 'upper', 0.2); }
      return;
    }
    this.upperOverride = name;
    const a = this.fadeTo('upper', name, 'upper', opts.fade ?? 0.12, opts);
    if (a && opts.once) {
      const dur = a.getClip().duration / (opts.speed || 1);
      this.upperTimer = { name, left: dur * (opts.cut || 0.9) };
    }
  }
  // A whole-body action (kneel to pick up, bandage on one knee): legs and arms both play it, then locomotion resumes.
  bodyActionStart(name, opts = {}) {
    if (this.full) return;
    const a = this.fadeTo('lower', name, 'lower', 0.15, { ...opts, once: true, restart: true }); if (!a) return;
    this.setUpper(name, { ...opts, once: true, restart: true });
    this.bodyAction = { left: a.getClip().duration / (opts.speed || 1) * (opts.cut || 0.92) };
  }
  bodyActionEnd() {
    if (!this.bodyAction) return;
    this.bodyAction = null;
    if (this.upperOverride && this.upperTimer) { this.upperOverride = null; this.upperTimer = null; this.restoreUpper = true; }
    const [n, sp] = this.pendingLower || ['Idle_Loop', 1]; this.lower = null; this.setLocomotion(n, sp);
  }
  playFull(name, opts = {}) {
    this.mixer.stopAllAction(); this.lower = this.upper = null; this.upperOverride = null;
    const a = this.act(name, 'full'); if (!a) return;
    a.reset(); a.setLoop(opts.once ? THREE.LoopOnce : THREE.LoopRepeat); a.clampWhenFinished = true; a.play();
    this.full = name;
  }
  clearFull() { if (this.full) { this.mixer.stopAllAction(); this.full = null; this.lower = this.upper = null; this.bodyAction = null; } }
  update(dt) {
    if (this.bodyAction && (this.bodyAction.left -= dt) <= 0) this.bodyActionEnd();
    if (this.upperTimer) {
      this.upperTimer.left -= dt;
      if (this.upperTimer.left <= 0) { if (this.upperOverride === this.upperTimer.name) { this.upperOverride = null; this.restoreUpper = true; } this.upperTimer = null; }
    }
    if (this.restoreUpper) { this.restoreUpper = false; this.setUpper(this.pendingUpper || null); }
    this.mixer.update(dt);
  }
}

export const STANCE = {
  stand: { height: 1.8, speed: 5.6, eye: 1.62 },
  crouch: { height: 1.2, speed: 2.8, eye: 1.1 },
  prone: { height: 0.5, speed: 1.2, eye: 0.42 },
};

export class Character {
  constructor(scene, name, isPlayer = false, look = -1) {
    this.scene = scene; this.name = name; this.isPlayer = isPlayer;
    this.root = new THREE.Group();
    this.model = SkeletonUtils.clone(assets.character);
    this.model.traverse((o) => {
      if (o.isMesh) {
        o.material = o.material.clone(); o.castShadow = true;
        if (o.material.name === 'M_Main') this.matMain = o.material;
        if (o.material.name === 'M_Joints') this.matJoints = o.material;
      }
    });
    if (!this.matMain) this.model.traverse((o) => { if (o.isMesh && !this.matMain) this.matMain = o.material; });
    // Meshy caveman body: hide the mannequin's skin, keep its skeleton as the animation source.
    const cm = assets.cavemen.length ? assets.cavemen[(look < 0 ? 0 : look) % assets.cavemen.length] : null;
    if (cm) {
      this.model.traverse((o) => { if (o.isMesh) o.visible = false; });
      this.body = SkeletonUtils.clone(cm.scene);
      this.bodyMats = [];
      this.body.traverse((o) => { if (o.isMesh) { o.material = o.material.clone(); o.castShadow = true; o.frustumCulled = false; this.bodyMats.push(o.material); } });
      this.model.add(this.body);
      this.body.updateMatrixWorld(true);
      this.retarget = new Retargeter(this.model, this.body, cm);
      this.bodyFix(cm);
    }
    this.pivot = new THREE.Group(); // pitches the body for skydiving and swimming
    this.pivot.add(this.model); this.root.add(this.pivot);
    this.model.rotation.y = Math.PI; // model faces -Z after this, matching camera forward
    this.hand = this.model.getObjectByName('hand_r');
    this.spine = this.model.getObjectByName('spine_03');
    this.head = this.model.getObjectByName('Head');
    this.anim = new Animator(this.model);
    scene.add(this.root);

    this.pos = this.root.position; this.vel = new THREE.Vector3();
    this.yaw = 0; this.pitch = 0; this.stance = 'stand';
    this.hp = STATUS.maxHp; this.maxHp = STATUS.maxHp; this.alive = true; this.kills = 0;
    this.onGround = false; this.inWater = false; this.air = null; // 'sky' | 'glide' | null
    this.inventory = new Inventory();
    this.held = null; this.heldModel = null; this.cooldown = 0; this.mag = { pingun: 0 };
    this.reloading = 0; this.using = null; // {item, t, total}
    this.aiming = false; this.lastHitBy = null;
    this.armor = 0; this.armorId = null; this.armorModel = null;
    this.sleeping = false; this.gettingUp = 0;
    // survival status: bleeding {rate, timer, out}, burning (s), poisoned (s), stunned (s), warmth & thirst 0-100
    this.bleed = null; this.burning = 0; this.poisoned = 0; this.stunned = 0; this.warmth = 100; this.thirst = 100;
    this.worn = {}; this.ammoPref = {}; // clothing by slot: body / head / feet
  }

  applySkin(sk) { if (sk?.main) this.tint(sk.main, sk.joints); }

  // Passed out on the ground at the start of a match.
  lieDown() {
    this.sleeping = true; this.gettingUp = 0;
    this.anim.playFull('Crawl_Exit', { once: true });
    const a = this.anim.act('Crawl_Exit', 'full');
    if (a) { a.time = 0; a.paused = true; }
    this.anim.update(0);
  }
  // Play the fall backwards: the character pushes up off the ground and stands.
  getUp() {
    const a = this.anim.act('Crawl_Exit', 'full'); if (!a) { this.sleeping = false; return; }
    const speed = 0.7;
    a.paused = false; a.timeScale = speed; a.clampWhenFinished = true;
    this.gettingUp = a.getClip().duration / speed;
  }

  // Wear a chest plate model on the upper spine (only when an armour model is loaded).
  setArmorVisual(id) {
    if (this.armorModel) { this.armorModel.removeFromParent(); this.armorModel = null; }
    const src = id && assets.armor?.[id];
    if (!src || !this.spine) return;
    const m = propInstance(src, 0.62);
    const w = new THREE.Group(); w.add(m);
    m.position.set(0, 0.06, 0.02);
    this.spine.add(w); this.armorModel = w;
  }

  // Undo the mannequin's armature scale so the Meshy body stays in metres and faces the same way.
  bodyFix() {
    const inv = new THREE.Vector3(1, 1, 1).divide(this.model.getWorldScale(new THREE.Vector3()).divide(this.root.getWorldScale(new THREE.Vector3())));
    this.body.scale.multiply(inv);
  }

  tint(main, joints) {
    if (this.bodyMats) { // Meshy bodies keep their painted texture; tint it lightly so players are told apart
      if (main != null) for (const m of this.bodyMats) m.color.set(0xffffff).lerp(new THREE.Color(main), 0.35);
      return;
    }
    if (main != null) this.matMain.color.setHex(main);
    if (joints != null && this.matJoints) this.matJoints.color.setHex(joints);
  }

  get height() { return STANCE[this.stance].height; }
  bodyCenter(out = new THREE.Vector3()) { return out.set(this.pos.x, this.pos.y + this.height * 0.55, this.pos.z); }
  headCenter(out = new THREE.Vector3()) {
    if (this.stance === 'prone') return out.set(this.pos.x - Math.sin(this.yaw) * 0.8, this.pos.y + 0.35, this.pos.z - Math.cos(this.yaw) * 0.8);
    return out.set(this.pos.x, this.pos.y + this.height - 0.15, this.pos.z);
  }

  // Equip an item id (or null for fists). Attaches the weapon model to the right hand.
  equip(id, weaponTint = null) {
    if (this.held === id && this.heldModel) return;
    this.held = id;
    if (this.heldModel) { this.heldModel.removeFromParent(); this.heldModel = null; }
    const m = heldModelFor(id, weaponTint);
    this.handL ||= this.model.getObjectByName('hand_l');
    const h = (id === 'bow' || id === 'torch') && this.handL ? this.handL : this.hand;
    if (m && h) { h.add(m); this.heldModel = m; }
    this.reloading = 0;
  }

  weapon() { return WEAPONS[this.held] || WEAPONS.fist; }

  // Choose the locomotion animation from movement and stance.
  animate(dt, moveLocal, sprinting) {
    const a = this.anim;
    if (!this.alive) { a.update(dt); this.retarget?.update(); return; }
    if (this.sleeping) {
      if (this.gettingUp > 0) { this.gettingUp -= dt; if (this.gettingUp <= 0) { this.sleeping = false; a.clearFull(); a.setLocomotion('Idle_Loop'); a.setUpper('Idle_LookAround_Loop', { once: true }); } }
      a.update(dt); this.retarget?.update(); return;
    }
    a.clearFull();
    this.pivot.rotation.x = 0;
    const speed = Math.hypot(moveLocal.x, moveLocal.z);
    this.moving = speed > 0.1 || !this.onGround || this.inWater;
    if (this.moving && a.bodyAction) a.bodyActionEnd(); // started running: stand up out of the kneel
    let name = 'Idle_Loop', rate = 1;
    if (this.air === 'sky') { name = 'Swim_Fwd_Loop'; this.pivot.rotation.x = -1.2; this.pivot.position.y = 1.0; }
    else if (this.air === 'glide') { name = 'Jump_Loop'; this.pivot.position.y = 0; }
    else if (this.inWater) { name = speed > 0.1 ? 'Swim_Fwd_Loop' : 'Swim_Idle_Loop'; if (speed > 0.1) { this.pivot.rotation.x = -1.1; this.pivot.position.y = 0.9; } }
    else if (!this.onGround) { name = 'Jump_Loop'; }
    else if (this.stance === 'prone') name = speed < 0.1 ? 'Crawl_Idle_Loop' : dirName(moveLocal, 'Crawl_Fwd_Loop', 'Crawl_Bwd_Loop', 'Crawl_Left_Loop', 'Crawl_Right_Loop');
    else if (this.stance === 'crouch') name = speed < 0.1 ? 'Crouch_Idle_Loop' : dirName(moveLocal, 'Crouch_Fwd_Loop', 'Crouch_Bwd_Loop', 'Crouch_Left_Loop', 'Crouch_Right_Loop');
    else if (speed > 0.1) {
      if (sprinting && moveLocal.z < -0.3) name = 'Sprint_Loop';
      else name = dirName(moveLocal, 'Jog_Fwd_Loop', 'Jog_Bwd_Loop', 'Jog_Left_Loop', 'Jog_Right_Loop');
      if (this.aiming) rate = 0.75;
    }
    if (this.air !== 'sky' && !(this.inWater && speed > 0.1)) this.pivot.position.y = 0;
    a.setLocomotion(name, rate);
    // upper body pose
    const noUpper = this.stance === 'prone' || this.inWater || this.air;
    let pose = null;
    if (!noUpper) {
      if (this.aiming && (this.held === 'bow' || this.held === 'pingun')) pose = 'Pistol_Aim_Neutral';
      else if (this.aiming && this.held === 'blowgun') pose = 'Pistol_Aim_Neutral';
      else if (this.aiming && (this.held === 'rock' || this.held === 'spear' || this.held === 'firespear')) pose = 'Spell_Simple_Idle_Loop';
      else if (this.held === 'torch') pose = 'Idle_Torch_Loop';
      else if (this.held && this.held !== 'rock' && this.held !== 'campfire') pose = this.held === 'bow' || this.held === 'pingun' ? 'Pistol_Idle_Loop' : 'Sword_Idle';
    }
    a.pendingUpper = pose;
    if (!a.upperOverride || (a.upperOverride !== pose && isPose(a.upperOverride))) a.setUpper(pose);
    a.update(dt);
    // aim pitch: bend the upper spine toward where the character looks
    if (this.spine && !noUpper) this.spine.rotation.x += THREE.MathUtils.clamp(this.pitch, -0.9, 0.9) * 0.7;
    this.heldModel?.quaternion.identity();
    if (!noUpper && !a.upperTimer) this.armPose();
    this.retarget?.update();
  }

  // Kneeling actions play on the whole body when standing still; on the move the arms do a standing version instead.
  playAction(name, opts) {
    if (this.stance === 'prone' || this.inWater) return;
    if (KNEEL[name]) {
      if (!this.moving && this.stance === 'stand' && this.alive) { this.anim.bodyActionStart(name, opts); return; }
      name = KNEEL[name];
    }
    this.anim.setUpper(name, { once: true, ...opts });
  }

  // Arm poses the animation library lacks, solved with two-bone IK on the animation skeleton after the clips play:
  // drawing a bow (left arm out, right hand at the cheek), a blowgun at the lips, a spear cocked over the shoulder.
  armPose() {
    const id = this.held; if (!id || !this.aiming) return;
    const B = this.ikBones ||= ['upperarm_l', 'lowerarm_l', 'hand_l', 'upperarm_r', 'lowerarm_r', 'hand_r', 'neck_01', 'clavicle_l', 'clavicle_r'].reduce((o, n) => (o[n] = this.model.getObjectByName(n), o), {});
    if (!B.hand_r || !B.neck_01) return;
    this.model.updateMatrixWorld(true);
    const fwd = _f.set(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)), right = _r.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const p = Math.max(-0.8, Math.min(0.8, this.pitch)), aim = _a.copy(fwd).multiplyScalar(Math.cos(p)).setY(Math.sin(p));
    const neck = B.neck_01.getWorldPosition(_n), sh = (n) => B[n].getWorldPosition(new THREE.Vector3());
    if (id === 'bow') {
      const sl = sh('upperarm_l'), sr = sh('upperarm_r');
      ik(B.upperarm_l, B.lowerarm_l, B.hand_l, sl.clone().addScaledVector(aim, 0.62).addScaledVector(right, 0.06), sl.clone().addScaledVector(right, -0.4).add(new THREE.Vector3(0, -0.3, 0)));
      ik(B.upperarm_r, B.lowerarm_r, B.hand_r, neck.clone().addScaledVector(aim, 0.12).addScaledVector(right, 0.07).add(new THREE.Vector3(0, -0.05, 0)), sr.clone().addScaledVector(fwd, -0.5).addScaledVector(right, 0.35).add(new THREE.Vector3(0, 0.05, 0)));
    } else if (id === 'blowgun') {
      const sl = sh('upperarm_l'), sr = sh('upperarm_r');
      ik(B.upperarm_r, B.lowerarm_r, B.hand_r, neck.clone().addScaledVector(aim, 0.2).add(new THREE.Vector3(0, 0.03, 0)), sr.clone().addScaledVector(right, 0.4).add(new THREE.Vector3(0, -0.3, 0)));
      ik(B.upperarm_l, B.lowerarm_l, B.hand_l, neck.clone().addScaledVector(aim, 0.42).add(new THREE.Vector3(0, 0.02, 0)), sl.clone().addScaledVector(right, -0.4).add(new THREE.Vector3(0, -0.3, 0)));
    } else if (id === 'spear' || id === 'firespear' || id === 'rock') {
      const sr = sh('upperarm_r');
      ik(B.upperarm_r, B.lowerarm_r, B.hand_r, sr.clone().addScaledVector(fwd, -0.22).addScaledVector(right, 0.12).add(new THREE.Vector3(0, 0.3, 0)), sr.clone().addScaledVector(right, 0.5).add(new THREE.Vector3(0, -0.1, 0)));
    }
    // point the held thing: bow upright, blowgun and spear along the aim
    if (id === 'bow') this.orientHeld(_up.set(0, 1, 0).addScaledVector(right, -0.15).normalize());
    else if (id === 'blowgun' || id === 'spear' || id === 'firespear') this.orientHeld(aim);
  }
  // Turn the held model so its business end (+Y of the weapon) points along dir (world space).
  orientHeld(dir) {
    const w = this.heldModel; const m = w?.children[0]?.children[0]; if (!m) return;
    const localY = _u1.set(0, 1, 0).applyQuaternion(m.quaternion); // weapon +Y inside the wrapper
    const want = _q1.setFromUnitVectors(localY, dir);
    w.quaternion.copy(w.parent.getWorldQuaternion(_q3).invert().multiply(want));
    w.updateMatrixWorld(true);
  }

  die() {
    this.alive = false; this.hp = 0; this.aiming = false;
    this.pivot.rotation.x = 0; this.pivot.position.y = 0;
    this.anim.playFull(Math.random() < 0.5 ? 'Death01' : 'Death02', { once: true });
  }

  dispose() { this.root.removeFromParent(); }
}

const POSES = new Set(['Pistol_Aim_Neutral', 'Spell_Simple_Idle_Loop', 'Pistol_Idle_Loop', 'Sword_Idle', 'Idle_Torch_Loop']);
// kneeling clip -> what the arms do instead while walking
const KNEEL = { Fixing_Kneeling: 'Idle_Paper', PickUp_Kneeling: 'Interact' };
const _up = new THREE.Vector3(), _f = new THREE.Vector3(), _r = new THREE.Vector3(), _a = new THREE.Vector3(), _n = new THREE.Vector3();
const _A = new THREE.Vector3(), _Bv = new THREE.Vector3(), _C = new THREE.Vector3(), _E = new THREE.Vector3(), _d = new THREE.Vector3(), _pd = new THREE.Vector3();
const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion(), _u1 = new THREE.Vector3(), _u2 = new THREE.Vector3();
// turn bone so the direction from its joint to `childPos` points to `toPos` (world space)
function aimBone(bone, childPos, toPos) {
  const j = bone.getWorldPosition(_u1);
  const from = _u2.copy(childPos).sub(j).normalize(), to = _d.copy(toPos).sub(j).normalize();
  if (from.lengthSq() < 0.5 || to.lengthSq() < 0.5) return;
  const swing = _q1.setFromUnitVectors(from, to);
  const wq = bone.getWorldQuaternion(_q2).premultiply(swing);
  const pq = bone.parent.getWorldQuaternion(_q3).invert();
  bone.quaternion.copy(pq.multiply(wq));
  bone.updateMatrixWorld(true);
}
// two-bone IK: upper (shoulder) -> lower (elbow) -> hand reaches target, elbow bends toward pole
function ik(upper, lower, hand, target, pole) {
  if (!upper || !lower || !hand) return;
  const a = upper.getWorldPosition(_A), b = lower.getWorldPosition(_Bv), c = hand.getWorldPosition(_C);
  const l1 = a.distanceTo(b), l2 = b.distanceTo(c);
  const dir = _d.copy(target).sub(a); let dist = dir.length(); if (dist < 1e-4) return; dir.divideScalar(dist);
  dist = Math.min(dist, (l1 + l2) * 0.999);
  const x = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const pd = _pd.copy(pole).sub(a); pd.addScaledVector(dir, -pd.dot(dir)); if (pd.lengthSq() < 1e-8) return; pd.normalize();
  const elbow = _E.copy(a).addScaledVector(dir, x).addScaledVector(pd, h);
  const tgt = target.clone();
  aimBone(upper, b, elbow);
  lower.updateMatrixWorld(true);
  aimBone(lower, hand.getWorldPosition(new THREE.Vector3()), tgt);
}
function isPose(n) { return POSES.has(n); }
function dirName(m, f, b, l, r) {
  if (Math.abs(m.z) >= Math.abs(m.x)) return m.z < 0 ? f : b;
  return m.x < 0 ? l : r;
}

// Weapon models are upright (+Y = business end). These offsets put the grip in the hand bone.
const HOLD = {
  rock: { src: 'pebble', len: 0.16 },
  knife: { len: 0.42, pos: [0, 0.08, 0.02], rot: [Math.PI / 2, 0, 0] },
  sharpstick: { len: 1.15, pos: [0, 0.08, 0.3], rot: [Math.PI / 2, 0, 0] },
  stick: { len: 0.95, pos: [0, 0.08, 0.25], rot: [Math.PI / 2, 0, 0] },
  club: { len: 0.95, pos: [0, 0.08, 0.3], rot: [Math.PI / 2, 0, 0] },
  hammer: { len: 0.8, pos: [0, 0.08, 0.28], rot: [Math.PI / 2, 0, 0] },
  axe: { len: 0.8, pos: [0, 0.08, 0.28], rot: [Math.PI / 2, 0, 0] },
  pickaxe: { len: 0.8, pos: [0, 0.08, 0.28], rot: [Math.PI / 2, 0, 0] },
  spear: { len: 1.9, pos: [0, 0.08, 0.45], rot: [Math.PI / 2, 0, 0] },
  firespear: { src: 'spear', len: 1.9, pos: [0, 0.08, 0.45], rot: [Math.PI / 2, 0, 0], tint: 0x3a2412, tip: true },
  torch: { len: 0.7, pos: [0, 0.25, 0.05], rot: [0.35, 0, 0], tip: true },
  blowgun: { len: 1.3, pos: [0, 0.05, 0.25], rot: [Math.PI / 2, 0, 0], tint: 0x9bbf6a },
  bow: { len: 1.25, pos: [0, 0.05, 0], rot: [0, 0, 0] },
  pingun: { len: 0.9, pos: [0, 0.05, 0.15], rot: [0, 0, Math.PI / 2] },
  campfire: { len: 0.45, pos: [0, 0.1, 0.1], rot: [0, 0, 0] },
  bandage: null, mushroom: null,
};
export function heldModelFor(id, tint) {
  const h = HOLD[id]; if (!h) return null;
  let m;
  if (h.src === 'pebble') {
    const { parts } = assets.nature.Pebble_Round_1;
    m = new THREE.Group();
    for (const p of parts) { const mesh = new THREE.Mesh(p.geometry, p.material); mesh.applyMatrix4(p.matrix); m.add(mesh); }
    m.scale.setScalar(h.len / 0.45); m.position.set(0, 0.08, 0.02);
    return wrapForBone(m);
  }
  const key = h.src || id;
  const src = assets.meshy[key] || assets.props[key] || assets.weapons[key]; if (!src) return null;
  m = propInstance(src, h.len);
  if (h.tint != null && !assets.meshy[key]) m.traverse((o) => { if (o.isMesh) [].concat(o.material).forEach((mt) => mt.color.lerp(new THREE.Color(h.tint), 0.6)); });
  if (h.tip) { const t = new THREE.Object3D(); const sz = src.userData.size; t.position.y = (sz.y / 2) * 0.92; m.add(t); m.userData.tip = t; }
  if (tint != null) m.traverse((o) => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach((mt) => mt.color.lerp(new THREE.Color(tint), 0.65)); });
  const g = new THREE.Group(); g.add(m);
  m.position.set(...h.pos); m.rotation.set(...h.rot);
  const w = wrapForBone(g); w.userData.tip = m.userData.tip || null;
  return w;
}
// Hand bones in the UAL rig are in centimetre space; undo that scale.
function wrapForBone(obj) { const w = new THREE.Group(); w.add(obj); w.userData.boneWrap = true; return w; }
