// Bot players. They use the same systems as the player: harvesting with tools,
// crafting recipes, crates, healing, melee, throwing and ranged weapons, and the zone.
import * as THREE from 'three';
import { RECIPES, ITEMS, WEAPONS, HARVEST, MATCH, AMMO } from './config.js';

const MELEE_ORDER = ['firespear', 'spear', 'hammer', 'axe', 'club', 'pickaxe', 'knife', 'torch', 'sharpstick', 'stick', 'rock'];
const WEAK = new Set(['rock', 'stick']);
// What each bot is working toward, in order. Cold islands want a cloak, dry ones a canteen.
const BASE_GOALS = ['knife', 'bandage', 'barkplate', 'axe', 'sharpstick', 'spear', 'bow', 'arrow', 'blowgun', 'dart', 'stoneplate', 'pickaxe', 'pingun', 'pin'];
const STACKED = ['arrow', 'pin', 'bandage', 'dart'];
function goalsFor(biome) {
  const g = [...BASE_GOALS];
  if (biome.cold) g.splice(2, 0, 'cloak', 'hood', 'boots');
  if (biome.thirst) g.splice(2, 0, 'sunhat', 'canteen');
  return g;
}
const armorDone = (c, id) => ITEMS[id].kind === 'armor' && ((c.armor || 0) >= ITEMS[id].armor * 0.6 || (id === 'barkplate' && (c.armor || 0) > 0));

export class BotBrain {
  constructor(c, game, rng) {
    this.c = c; this.game = game; this.rng = rng; c.brain = this;
    this.think = rng() * 0.3; this.goal = null; this.target = null; this.task = null;
    this.aggro = 9 + rng() * 14;         // engage distance
    this.skill = 0.35 + rng() * 0.55;    // aim skill
    this.aggressive = rng() < 0.45;
    this.busy = 0;
    this.jumpAt = 3 + rng() * 26;         // when to leave the drop line
    this.landing = null; this.stuckT = 0; this.lastPos = new THREE.Vector3();
    this.strafe = rng() < 0.5 ? 1 : -1; this.strafeT = 0;
    c.moveLocal = new THREE.Vector3(); c.aimAt = new THREE.Vector3();
    this.goals = goalsFor(game.biome);
  }
  // skip goals we already have (or no longer need)
  skipGoal(id) {
    const c = this.c, inv = c.inventory;
    if (id === 'arrow' && (!inv.has('bow') || inv.count('arrow') > 12)) return true;
    if (id === 'pin' && (!inv.has('pingun') || inv.count('pin') > 16)) return true;
    if (id === 'dart' && (!inv.has('blowgun') || inv.count('dart') + inv.count('poisondart') > 10)) return true;
    if (id === 'bandage' && inv.count('bandage') >= 4) return true;
    if (id === 'sharpstick' && (inv.has('spear') || inv.has('sharpstick'))) return true;
    if (ITEMS[id].kind === 'clothing' && c.worn[ITEMS[id].slot] === id) return true;
    if (!STACKED.includes(id) && inv.has(id)) return true;
    return armorDone(c, id);
  }

  onHurt(by) {
    if (!by || !by.alive || by === this.c) return;
    this.busy = 0;
    if (this.bestMelee() || this.bestRanged()) { this.target = by; this.task = null; }
    else { const away = this.c.pos.clone().sub(by.pos).setY(0).normalize().multiplyScalar(35); this.task = { type: 'move', pos: this.c.pos.clone().add(away), until: this.game.time + 5 }; }
  }

  update(dt) {
    const c = this.c, g = this.game;
    if (!c.alive) { c.moveLocal.set(0, 0, 0); c.aiming = false; return; }
    if (c.sleeping) { c.moveLocal.set(0, 0, 0); return; }
    if (this.landedAt == null) this.landedAt = g.time;
    c.cooldown -= dt;
    if (c.reloading > 0) { c.reloading -= dt; if (c.reloading <= 0) g.finishReload(c); }
    if (c.using) { g.updateUse(c, dt); c.moveLocal.set(0, 0, 0); if (this.target && this.target.alive && this.dist(this.target.pos) < 12) c.using = null; return; }
    if (this.busy > 0 && !this.target) { this.busy -= dt; c.moveLocal.set(0, 0, 0); return; }
    this.think -= dt;
    if (this.think <= 0) { this.think = 0.25 + this.rng() * 0.15; this.decide(); }
    this.act(dt);
    // stuck detection
    this.stuckT += dt;
    if (this.stuckT > 1.5) {
      const moved = this.lastPos.distanceTo(c.pos);
      if (moved < 0.6 && c.moveLocal.lengthSq() > 0) { c.wantJump = true; this.task = null; this.detour = { t: 1.2, dir: this.rng() < 0.5 ? 1 : -1 }; }
      this.lastPos.copy(c.pos); this.stuckT = 0;
    }
  }

  dist(p) { return Math.hypot(p.x - this.c.pos.x, p.z - this.c.pos.z); }

  skydive() {
    const c = this.c, g = this.game;
    if (!this.landing) {
      for (let t = 0; t < 20; t++) {
        const a = this.rng() * Math.PI * 2, r = 30 + this.rng() * 280;
        const x = Math.cos(a) * r, z = Math.sin(a) * r;
        if (g.world.heightAt(x, z) > 2) { this.landing = new THREE.Vector3(x, 0, z); break; }
      }
      this.landing ||= new THREE.Vector3(0, 0, 0);
    }
    this.faceAndMove(this.landing, 1);
  }

  faceAndMove(p, speed = 1, face = null) {
    const c = this.c;
    const dx = p.x - c.pos.x, dz = p.z - c.pos.z, d = Math.hypot(dx, dz);
    let moveYaw = Math.atan2(-dx, -dz);
    if (this.detour) { moveYaw += this.detour.dir * 1.3; }
    const faceYaw = face != null ? face : moveYaw;
    c.yaw = lerpAngle(c.yaw, faceYaw, 0.25);
    if (d < 0.8) { c.moveLocal.set(0, 0, 0); return d; }
    // movement in local space relative to facing
    const rel = moveYaw - c.yaw;
    c.moveLocal.set(-Math.sin(rel), 0, -Math.cos(rel)).multiplyScalar(speed);
    return d;
  }

  bestRanged() {
    const inv = this.c.inventory;
    if (inv.has('pingun') && (inv.has('pin') || this.c.mag.pingun > 0)) return 'pingun';
    if (inv.has('bow') && AMMO.bow.some((a) => inv.has(a))) return 'bow';
    if (inv.has('blowgun') && AMMO.blowgun.some((a) => inv.has(a))) return 'blowgun';
    return null;
  }
  bestMelee() { for (const id of MELEE_ORDER) if (this.c.inventory.has(id)) return id; return null; }
  hold(id) { this.c.equip(id); }

  decide() {
    const c = this.c, g = this.game, z = g.zone;
    this.detour && (this.detour.t -= 0.3) <= 0 && (this.detour = null);
    // craft whatever we can toward our goals
    for (const id of this.goals) {
      const r = RECIPES.find((x) => x.out === id);
      if (this.skipGoal(id)) continue;
      if (g.canCraft(c, r)) { g.craft(c, r); this.busy = r.time * 2.5; c.playAction('Fixing_Kneeling'); break; }
    }
    // wear what we made
    for (let i = 0; i < c.inventory.slots.length; i++) {
      const s = c.inventory.slots[i]; if (!s) continue;
      const d = ITEMS[s.id];
      if ((d.kind === 'armor' && (c.armor || 0) < d.armor) || (d.kind === 'clothing' && !c.worn[d.slot])) { g.startUse(c, i); return; }
    }
    // a cut: bandage before bleeding out (even mid-fight once it gets bad)
    if (c.bleed && (c.bleed.out || !this.target || this.dist(this.target.pos) > 10)) {
      const i = c.inventory.slotOf('bandage'); if (i >= 0) { g.startUse(c, i); return; }
    }
    // thirst and cold
    if (c.thirst < 40) {
      const i = c.inventory.slotOf('canteen');
      if (i >= 0 && c.inventory.slots[i].dur > 0) { g.startUse(c, i); return; }
      if (c.thirst < 25 && !this.target && this.task?.type !== 'drink') { const w = this.findWater(); if (w) { this.task = { type: 'drink', pos: w, until: g.time + 30 }; return; } }
    }
    if (g.biome.cold && c.warmth < 35 && !c.nearFire && c.inventory.has('campfire') && !this.target) { g.placeCampfire(c); this.busy = 6; return; }
    if (g.biome.cold && c.warmth < 30 && !c.inventory.has('campfire')) {
      const r = RECIPES.find((x) => x.out === 'campfire');
      if (g.canCraft(c, r)) { g.craft(c, r); return; }
    }
    // threats
    if (this.target && (!this.target.alive || this.dist(this.target.pos) > this.aggro * 1.8)) this.target = null;
    if (!this.target) {
      let best = null, bd = this.aggro;
      for (const o of g.chars) {
        if (o === c || !o.alive || o.air) continue;
        let d = this.dist(o.pos);
        if (o.stance === 'prone') d *= 2.2; else if (o.stance === 'crouch') d *= 1.4;
        if (d < bd) { bd = d; best = o; }
      }
      // only pick fights when properly armed (or cornered), and not right after landing
      const armed = this.bestRanged() || (this.bestMelee() && !WEAK.has(this.bestMelee()));
      const settled = g.time - (this.landedAt ?? g.time) > (this.aggressive ? 70 : 140);
      if (best && armed && ((settled && (this.aggressive || bd < 8)) || (bd < 2.5 && this.aggressive))) this.target = best;
    }
    // heal when safe
    if (c.hp < 80 && (!this.target || this.dist(this.target.pos) > 20)) {
      const i = c.inventory.slots.findIndex((s) => s && (s.id === 'bandage' && c.hp < 130 || s.id === 'mushroom'));
      if (i >= 0) { g.startUse(c, i); return; }
    }
    // zone pressure
    const dz = Math.hypot(c.pos.x - z.cx, c.pos.z - z.cz);
    const nextR = z.next ? z.next.r : z.r, ncx = z.next ? z.next.cx : z.cx, ncz = z.next ? z.next.cz : z.cz;
    const dNext = Math.hypot(c.pos.x - ncx, c.pos.z - ncz);
    if (dz > z.r - 4 || (z.shrinking && dNext > nextR * 0.8) || (g.zoneClock > (g.zone.phase >= 0 ? 0 : 0) && dNext > nextR + 30 && this.rng() < 0.05)) {
      this.task = { type: 'move', pos: new THREE.Vector3(ncx + (this.rng() - 0.5) * nextR * 0.6, 0, ncz + (this.rng() - 0.5) * nextR * 0.6), until: g.time + 8 };
      if (!this.target || this.dist(this.target.pos) > 10) { this.target = null; return; }
    }
    if (this.target) return;
    // supply crate nearby
    for (const cr of g.crates) if (cr.landed && !cr.opened && this.dist(cr.pos) < 160) { this.task = { type: 'crate', ref: cr }; return; }
    // loot piles nearby
    for (const l of g.loot) if (this.dist(l.pos) < 25) { this.task = { type: 'loot', ref: l }; return; }
    // bodies to search
    for (const o of g.chars) if (!o.alive && o !== c && o.loot?.length && this.dist(o.pos) < 30) { this.task = { type: 'body', ref: o }; return; }
    if (this.task && this.task.type !== 'move' && (this.task.ref?.alive === false)) this.task = null;
    if (this.task && this.task.type === 'move' && g.time > this.task.until) this.task = null;
    if (!this.task) this.task = this.pickGatherTask();
  }

  // Figure out the next material we need and the nearest node that gives it with our tools
  pickGatherTask() {
    const c = this.c, inv = c.inventory, g = this.game;
    const need = {};
    for (const id of this.goals) {
      if (this.skipGoal(id)) continue;
      const r = RECIPES.find((x) => x.out === id);
      for (const [m, n] of Object.entries(r.cost)) {
        if (inv.has(m, n)) continue;
        // an ingredient that is itself crafted (sharpened stick, darts): gather for that instead
        const sub = RECIPES.find((x) => x.out === m);
        if (sub) { for (const [m2, n2] of Object.entries(sub.cost)) if (!inv.has(m2, n2)) need[m2] = Math.max(need[m2] || 0, n2); }
        else need[m] = Math.max(need[m] || 0, n);
      }
      if (r.needsAny && !r.needsAny.some((t) => inv.has(t))) need.flint = Math.max(need.flint || 0, 1);
      if (Object.keys(need).length) break;
    }
    if (g.biome.cold && !inv.has('campfire') && !c.worn.body) { need.stick = Math.max(need.stick || 0, 4); need.wood = Math.max(need.wood || 0, 1); }
    if (!inv.has('rock', 2)) need.rock = 2;
    if (inv.count('bandage') < 2) need.fiber = (need.fiber || 0) + 3;
    const wants = Object.keys(need);
    if (!wants.length) return { type: 'move', pos: this.wanderPoint(), until: g.time + 10 };
    const tool = this.harvestTool();
    const sources = {
      rock: [['pebble', null]], flint: [['flintpebble', null], ['flintrock', 'rock'], ['flintrock', 'pickaxe']],
      stick: [['stickpile', null], ['deadtree', 'fist'], ['bush', 'fist']], fiber: [['grass', 'fist']],
      stone: [['boulder', 'rock'], ['boulder', 'hammer'], ['boulder', 'pickaxe']], wood: [['tree', 'axe'], ['palm', 'axe'], ['deadtree', 'axe']], bark: [['tree', 'knife'], ['palm', 'knife']],
      nightshade: [['nightshade', null]], mushroom: [['mushroom', null]],
    };
    let best = null, bd = 120;
    const list = g.world.near(c.pos.x, c.pos.z, 60);
    for (const want of wants) {
      for (const [kind, needTool] of sources[want] || []) {
        if (needTool && needTool !== 'fist' && !inv.has(needTool)) continue;
        for (const n of list) {
          if (!n.alive || n.kind !== kind) continue;
          const d = this.dist(n.pos); if (d < bd) { bd = d; best = { type: 'gather', ref: n, tool: needTool }; }
        }
      }
    }
    return best || { type: 'move', pos: this.wanderPoint(), until: g.time + 8 };
  }
  // nearest shoreline: walk outward from the island centre until the ground drops under the water
  findWater() {
    const c = this.c, w = this.game.world;
    let best = null, bd = 1e9;
    for (let k = 0; k < 8; k++) {
      const a = k / 8 * Math.PI * 2;
      for (let r = 6; r < 160; r += 6) {
        const x = c.pos.x + Math.cos(a) * r, z = c.pos.z + Math.sin(a) * r;
        if (w.heightAt(x, z) < MATCH.waterLevel - 0.2) { if (r < bd) { bd = r; best = new THREE.Vector3(x - Math.cos(a) * 1.5, 0, z - Math.sin(a) * 1.5); } break; }
      }
    }
    return best;
  }
  harvestTool() { return this.c.inventory.has('pickaxe') ? 'pickaxe' : 'rock'; }

  wanderPoint() {
    const g = this.game, z = g.zone;
    for (let t = 0; t < 10; t++) {
      const a = this.rng() * Math.PI * 2, r = 20 + this.rng() * 50;
      const x = this.c.pos.x + Math.cos(a) * r, zz = this.c.pos.z + Math.sin(a) * r;
      if (g.world.heightAt(x, zz) > 1.5 && Math.hypot(x - z.cx, zz - z.cz) < z.r * 0.9) return new THREE.Vector3(x, 0, zz);
    }
    return new THREE.Vector3(z.cx, 0, z.cz);
  }

  act(dt) {
    const c = this.c, g = this.game;
    c.sprinting = false; c.aiming = false;
    if (this.target) return this.fight(dt);
    if (c.stance !== 'stand') c.stance = 'stand';
    const t = this.task; if (!t) { c.moveLocal.set(0, 0, 0); return; }
    if (t.type === 'move') { const d = this.faceAndMove(t.pos, 1); c.sprinting = d > 25; if (d < 2) this.task = null; return; }
    if (t.type === 'crate') {
      const cr = t.ref; if (cr.opened) { this.task = null; return; }
      const d = this.faceAndMove(cr.pos, 1); c.sprinting = d > 15;
      if (d < 2.5) { c.moveLocal.set(0, 0, 0); t.hold = (t.hold || 0) + dt; if (t.hold > 1.5) { g.openCrate(cr, c); this.task = null; } }
      return;
    }
    if (t.type === 'drink') {
      const d = this.faceAndMove(t.pos, 1); c.sprinting = d > 20;
      if (d < 2.5 || c.inWater) { g.drinkWater(c); this.busy = 1.5; this.task = null; }
      else if (g.time > t.until) this.task = null;
      return;
    }
    if (t.type === 'body') {
      const b = t.ref; if (!b.loot?.length) { this.task = null; return; }
      if (this.faceAndMove(b.pos, 1) < 2) { c.playAction('PickUp_Kneeling', { speed: 1.6 }); g.takeFromBody(c, b); this.busy = 1; this.task = null; }
      return;
    }
    if (t.type === 'loot') {
      const l = t.ref; if (!g.loot.includes(l)) { this.task = null; return; }
      if (this.faceAndMove(l.pos, 1) < 1.8) { g.takeLoot(l, c); this.task = null; }
      return;
    }
    if (t.type === 'gather') {
      const n = t.ref; if (!n.alive) { this.task = null; return; }
      const d = this.faceAndMove(n.pos, 1);
      if (n.pickup) { if (d < 1.6) { g.interact(c, { type: 'pickup', ref: n }); this.task = null; } return; }
      if (d < n.reach + 1.6) {
        c.moveLocal.set(0, 0, 0);
        const tool = t.tool === 'fist' || !t.tool ? (n.kind === 'grass' && c.inventory.has('knife') ? 'knife' : null) : t.tool;
        if (c.held !== tool) this.hold(tool);
        if (n.kind === 'grass') { if (c.cooldown <= 0) { c.cooldown = 0.6; c.playAction('PickUp_Kneeling', { speed: 2.2 }); g.harvest(c, n, tool === 'knife' ? 'knife' : 'fist'); } return; }
        if (c.cooldown <= 0) {
          const w = WEAPONS[tool] || WEAPONS.fist; c.cooldown = w.rate + 0.15;
          c.playAction(w.anim, { speed: 1.5 });
          g.harvest(c, n, w.harvest);
          if (n.hp <= 0 || !n.alive) this.task = null;
        }
      }
    }
  }

  fight(dt) {
    const c = this.c, g = this.game, tg = this.target;
    const d = this.dist(tg.pos);
    const faceYaw = Math.atan2(-(tg.pos.x - c.pos.x), -(tg.pos.z - c.pos.z));
    const ranged = this.bestRanged(), melee = this.bestMelee();
    // aim point with skill-based error and some lead
    const err = (1 - this.skill) * (0.4 + d * 0.035);
    c.aimAt.copy(tg.pos).addScaledVector(tg.vel, d / 70 * this.skill).add(new THREE.Vector3((Math.random() - 0.5) * err * 2, 1.1 + (Math.random() - 0.5) * err * 2, (Math.random() - 0.5) * err * 2));
    const dy = c.aimAt.y - (c.pos.y + 1.5);
    c.pitch = Math.atan2(dy, d);
    this.strafeT -= dt; if (this.strafeT <= 0) { this.strafeT = 0.8 + this.rng() * 1.5; this.strafe *= -1; if (this.rng() < 0.15) c.wantJump = true; }
    if (ranged && d > 7) {
      if (c.held !== ranged) this.hold(ranged);
      c.aiming = true; c.aimTime = (c.aimTime || 0) + dt;
      const want = 18;
      const fwd = d > want + 6 ? 0.8 : d < want - 6 ? -0.7 : 0;
      const rel = 0; c.yaw = lerpAngle(c.yaw, faceYaw, 0.3);
      c.moveLocal.set(this.strafe * 0.7, 0, -fwd);
      if (c.cooldown <= 0 && (c.held !== 'bow' || c.aimTime > 0.5)) { g.fireRanged(c, WEAPONS[ranged]); if (c.held === 'bow') c.aimTime = 0; }
      return;
    }
    c.aimTime = 0;
    if (c.inventory.has('rock', 2) && d > 6 && d < 16 && c.cooldown <= 0 && this.rng() < 0.02) { this.hold('rock'); g.tryThrow(c); return; }
    if (c.held !== melee) this.hold(melee);
    const w = WEAPONS[melee] || WEAPONS.fist;
    if (d > w.range * 0.8) { this.faceAndMove(tg.pos, 1, faceYaw); c.sprinting = d > 6; }
    else { c.yaw = lerpAngle(c.yaw, faceYaw, 0.4); c.moveLocal.set(this.strafe * 0.4, 0, 0); }
    if (d < w.range + 0.3 && c.cooldown <= 0) { g.melee(c, w); c.cooldown += 0.25 + (1 - this.skill) * 0.4; }
    // flee when weak and unarmed
    if (c.hp < 25 && !melee && !ranged) { this.target = null; this.task = { type: 'move', pos: c.pos.clone().add(c.pos.clone().sub(tg.pos).setY(0).normalize().multiplyScalar(30)), until: g.time + 4 }; }
  }
}

function lerpAngle(a, b, t) { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; }
