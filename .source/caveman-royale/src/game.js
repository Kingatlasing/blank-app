// Match logic: drop-in, player control, camera, combat, projectiles, zone, crates, loot, bots.
import * as THREE from 'three';
import { World, setSeed } from './world.js';
import { Character, STANCE, heldModelFor } from './character.js';
import { BotBrain } from './bots.js';
import { assets, propInstance } from './assets.js';
import { MATCH, ZONE_PHASES, LAVA_LAG, ITEMS, WEAPONS, HARVEST, PICKUPS, RECIPES, CRATE_LOOT, SKINS, BOT_NAMES, AMMO, AMMO_FX, STATUS, BURNABLE } from './config.js';
import { BIOMES, BIOME_IDS } from './biomes.js';
import { FX, attachedFlame } from './fx.js';
import { Cutscene } from './cutscene.js';
import { profile, saveProfile } from './save.js';
import * as audio from './audio.js';
import { HOTBAR } from './inventory.js';

// drag per projectile type (1/s): light pins and arrows feel the wind more than a heavy spear or rock
const DRAG = { arrow: 0.09, firearrow: 0.1, pin: 0.13, dart: 0.16, poisondart: 0.16, spear: 0.035, firespear: 0.035, rock: 0.05 };
// long tools point their business end away from the camera in first person
const FP_FLIP = new Set(['hammer', 'axe', 'pickaxe', 'spear', 'firespear', 'sharpstick', 'club', 'stick', 'blowgun']);
const DOT = new Set(['bleed', 'fire', 'poison', 'cold', 'thirst']);
const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);

function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rint = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));

export class Game {
  constructor(renderer, ui, input, biome = 'meadow') {
    this.renderer = renderer; this.ui = ui; this.input = input;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(profile.settings.fov, innerWidth / innerHeight, 0.05, 3000);
    this.scene.add(this.camera);
    this.viewmodel = new THREE.Group(); this.camera.add(this.viewmodel);
    this.projectiles = []; this.loot = []; this.crates = []; this.chars = []; this.bots = []; this.fx = [];
    this.state = 'menu'; this.time = 0; this.matchTime = 0; this.firstPerson = profile.settings.camera === 'first';
    this.seed = Math.floor(Math.random() * 1e9);
    if (!BIOMES[biome]) biome = BIOME_IDS[Math.floor(Math.random() * BIOME_IDS.length)];
    this.biomeId = biome; this.biome = BIOMES[biome];
    setSeed(this.seed % 1000, biome);
    this.rng = mulberry(this.seed);
    this.world = new World(this.scene, biome);
    this.world.build(this.rng);
    renderer.toneMappingExposure = this.biome.exposure ?? 0.9;
    this.fx = new FX(this.scene, this.biome);
    this.fires = []; this.burningNodes = [];
    this.zone = { cx: 0, cz: 0, r: 420, lavaR: 900, phase: -1, next: null, label: '' };
    this.world.updateZone(0, this.zone);
    this.shake = 0; this.camYaw = 0; this.camPitch = -0.2;
    this.wind = new THREE.Vector3();
  }

  // ---------------- match setup ----------------
  startMatch() {
    const rng = this.rng;
    // The player gets a random Meshy caveman each match (?look=N picks one, for testing).
    const qLook = new URLSearchParams(location.search).get('look');
    const look = qLook !== null ? Number(qLook) : Math.floor(rng() * 1000);
    this.player = new Character(this.scene, 'You', true, look);
    const sk = SKINS.character.find((s) => s.id === profile.equipped.character);
    this.player.applySkin(sk);
    this.weaponTint = SKINS.weapon.find((s) => s.id === profile.equipped.weapon)?.tint ?? null;
    this.chars.push(this.player);
    const names = [...BOT_NAMES].sort(() => rng() - 0.5);
    const palette = [0x8a5a2b, 0x6d6a66, 0x4e6b2e, 0x9a3f2a, 0x37506b, 0x7a6b3a, 0x5b3d5e, 0xa07a50, 0x2f4f4f, 0x804020];
    for (let i = 0; i < MATCH.players - 1; i++) {
      const c = new Character(this.scene, names[i % names.length], false, i);
      c.tint(palette[i % palette.length], palette[(i * 3 + 2) % palette.length]);
      this.chars.push(c);
      const brain = new BotBrain(c, this, rng);
      this.bots.push(brain);
    }
    // Everyone wakes up face down somewhere on the island, dumped here for the crowd's entertainment.
    const spots = [];
    for (const c of this.chars) {
      let p = null;
      for (let t = 0; t < 80 && !p; t++) {
        const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * MATCH.islandRadius * 0.82;
        const x = Math.cos(a) * r, z = Math.sin(a) * r, h = this.world.heightAt(x, z);
        if (h < 2.2 || 1 - this.world.normalAt(x, z).y > 0.3) continue;
        if (spots.some((q) => Math.hypot(q.x - x, q.z - z) < (t < 60 ? 38 : 18))) continue;
        p = new THREE.Vector3(x, h, z);
      }
      p ||= new THREE.Vector3((rng() - 0.5) * 100, 0, (rng() - 0.5) * 100);
      p.y = this.world.heightAt(p.x, p.z);
      spots.push(p);
      c.pos.copy(p); c.air = null; c.onGround = true; c.root.visible = true;
      c.yaw = rng() * Math.PI * 2;
      c.lieDown();
      c.wakeAt = c.isPlayer ? MATCH.wakeTime * 0.55 : MATCH.wakeTime * (0.3 + rng() * 0.5);
      if (c.brain) c.brain.landedAt = MATCH.wakeTime;
    }
    this.camYaw = this.player.yaw; this.camPitch = -0.15;
    this.player.inventory.onChange = () => {
      const id = this.player.inventory.activeItem();
      const want = holdable(id) ? id : null;
      if (want !== this.player.held) this.onPlayerEquip();
      this.ui.refreshInventory(this);
    };
    this.player.craftQueue = [];
    this.wakeT = 0;
    if (profile.settings.cutscenes && !new URLSearchParams(location.search).has('nocut')) this.startIntro();
    else this.state = 'wake';
    // each match has its own wind: arrows, pins, spears and rocks drift with it
    const wa = rng() * Math.PI * 2, ws = 1 + rng() * 4.5;
    this.wind = new THREE.Vector3(Math.cos(wa) * ws, 0, Math.sin(wa) * ws);
    if (this.state === 'wake') this.beginWake(); else this.ui.showHUD(false);
    this.ui.refreshInventory(this);
    this.pendingCrates = [...MATCH.supplyCrateTimes];
    this.cratesDropped = 0;
    this.results = null;
    this.onPlayerEquip();
  }

  beginWake() {
    this.state = 'wake'; this.wakeT = 0;
    this.ui.showHUD(true);
    this.ui.wakeIntro(MATCH.wakeTime);
    audio.play('fall', { volume: 0.35, rate: 0.6 });
  }

  // ---------------- cutscenes ----------------
  startIntro() {
    this.state = 'intro';
    const p = this.player.pos, b = this.biome;
    const a0 = this.rng() * Math.PI * 2;
    const bot = this.chars[1 + Math.floor(this.rng() * (this.chars.length - 1))].pos;
    const ring = (a, r, h) => new THREE.Vector3(Math.cos(a) * r, h, Math.sin(a) * r);
    const v = (x, y, z) => new THREE.Vector3(x, y, z);
    this.cutscene = new Cutscene(this.ui, [
      { dur: 5, from: ring(a0, 380, 170), to: ring(a0 + 0.55, 300, 120), lookFrom: v(0, 10, 0), lookTo: v(0, 5, 0), title: b.name, text: b.tag },
      { dur: 4.2, from: bot.clone().add(v(10, 6, 10)), to: bot.clone().add(v(4, 2.2, 3)), lookFrom: bot.clone(), lookTo: bot.clone().add(v(0, 0.3, 0)), text: 'Thirty survivors. Dumped here for the crowd.' },
      { dur: 4, from: p.clone().add(v(-9, 9, 7)), to: p.clone().add(v(-1.5, 1.6, 1.2)), lookFrom: p.clone(), lookTo: p.clone().add(v(0, 0.3, 0)), text: 'Wake up. Only one walks off this island.' },
    ], () => { this.cutscene = null; this.beginWake(); });
    audio.play('fall', { volume: 0.25, rate: 0.5 });
  }
  skipCutscene() { this.cutscene?.skip(); }

  aliveCount() { return this.chars.filter((c) => c.alive).length; }

  later(t, fn) { (this.timers ||= []).push({ at: this.time + t, fn }); }
  runTimers() {
    if (!this.timers?.length) return;
    const due = this.timers.filter((t) => t.at <= this.time);
    if (!due.length) return;
    this.timers = this.timers.filter((t) => t.at > this.time);
    for (const t of due) t.fn();
  }

  // ---------------- main update ----------------
  update(dt) {
    this.time += dt;
    this.runTimers();
    if (this.state === 'menu') { this.menuCamera(dt); this.updateWorldFx(dt); return; }
    if (this.state === 'intro') {
      this.cutscene.update(dt, this.camera);
      this.world.followSun(this.camera.position); this.world.updateZone(dt, this.zone);
      this.animateChars(dt); this.updateWorldFx(dt);
      return;
    }
    if (this.state === 'wake' || this.state === 'play' || this.state === 'dead' || this.state === 'over') {
      this.matchTime += dt;
      this.updateWake(dt);
      this.updateZone(dt);
      this.updateCrates(dt);
      if (this.player.alive && this.state !== 'over') this.updatePlayer(dt);
      for (const b of this.bots) b.update(dt);
      for (const c of this.chars) this.physics(c, dt);
      this.updateProjectiles(dt);
      this.updateStatus(dt);
      this.updateFires(dt);
      this.world.updateNodes(dt);
      this.updateCamera(dt);
      this.world.cull(this.camera.position);
      this.animateChars(dt);
      this.checkEnd();
      this.updateWorldFx(dt);
      this.ui.updateHUD(this, dt);
    }
  }
  updateWorldFx(dt) {
    this.fx.setScale(innerHeight * Math.min(devicePixelRatio, 1.5) * (profile.settings.renderScale || 1), this.camera.fov);
    this.fx.weather(this.camera.position, dt, this.wind);
    this.fx.update(dt, this.camera.position);
  }

  menuCamera(dt) {
    const t = this.time * 0.05 + 0.6;
    this.camera.position.set(Math.cos(t) * 260, 110, Math.sin(t) * 260);
    this.camera.lookAt(0, 10, 0);
    this.world.followSun(new THREE.Vector3(0, 0, 0));
    this.world.updateZone(dt, this.zone);
  }

  // ---------------- wake-up intro ----------------
  get waking() { return this.state === 'wake'; }
  updateWake(dt) {
    if (this.state !== 'wake' && !this.chars.some((c) => c.sleeping && c.alive)) return;
    this.wakeT += dt;
    for (const c of this.chars) if (c.sleeping && !c.gettingUp && this.wakeT >= c.wakeAt) c.getUp();
    if (this.state === 'wake' && this.wakeT >= MATCH.wakeTime) {
      this.state = 'play';
      this.ui.announce('SURVIVE. The crowd is watching.', 3.5);
      audio.play('kill', { volume: 0.5, rate: 0.6 });
      this.later(3.8, () => this.ui.toast('Grab rocks, sticks, flint and grass. Quick craft (B) works while you run.', 6));
    }
  }

  // ---------------- zone ----------------
  updateZone(dt) {
    const z = this.zone;
    if (this.state === 'wake') { this.world.updateZone(dt, z); return; }
    if (!this.zoneStarted) { this.zoneStarted = true; this.zoneStart(0); }
    this.zoneClock += dt;
    const ph = ZONE_PHASES[z.phase];
    if (ph) {
      if (this.zoneClock < ph.wait) { z.label = `Lava and gas move in ${fmt(ph.wait - this.zoneClock)}`; z.shrinking = false; }
      else {
        const k = Math.min(1, (this.zoneClock - ph.wait) / ph.shrink);
        z.r = THREE.MathUtils.lerp(z.from.r, ph.radius, k);
        z.cx = THREE.MathUtils.lerp(z.from.cx, z.next.cx, k);
        z.cz = THREE.MathUtils.lerp(z.from.cz, z.next.cz, k);
        z.label = `Zone closing ${fmt(ph.shrink * (1 - k))}`; z.shrinking = true;
        if (k >= 1) { if (z.phase + 1 < ZONE_PHASES.length) { this.zoneStart(z.phase + 1); } else z.label = 'Final zone'; }
      }
      z.gas = ph.gas; z.lavaD = ph.lava;
    }
    // lava trails the gas edge and never retreats
    if (z.shrinking) z.lavaActive = true;
    const lavaTarget = z.r + LAVA_LAG;
    if (z.lavaActive) z.lavaR = Math.min(z.lavaR, Math.max(lavaTarget, z.lavaR - dt * 8));
    if (z.r <= 0.5) z.lavaR = Math.max(0, z.lavaR - dt * 3);
    this.world.updateZone(dt, z);
    // damage
    for (const c of this.chars) {
      if (!c.alive || c.air) continue;
      const d = Math.hypot(c.pos.x - z.cx, c.pos.z - z.cz);
      c.inGas = d > z.r; c.inLava = d > z.lavaR;
      if (c.inLava) this.damage(c, z.lavaD * dt, null, false, 'lava');
      else if (c.inGas) this.damage(c, z.gas * dt, null, false, 'gas');
    }
  }
  zoneStart(i) {
    const z = this.zone, ph = ZONE_PHASES[i];
    z.phase = i; this.zoneClock = 0;
    z.from = { r: z.r, cx: z.cx, cz: z.cz };
    const maxOff = Math.max(0, z.r - ph.radius) * 0.85;
    let nx, nz;
    for (let t = 0; t < 30; t++) {
      const a = this.rng() * Math.PI * 2, d = Math.sqrt(this.rng()) * maxOff;
      nx = z.cx + Math.cos(a) * d; nz = z.cz + Math.sin(a) * d;
      if (this.world.heightAt(nx, nz) > 2) break;
    }
    z.next = { cx: nx, cz: nz, r: ph.radius };
    if (i > 0) this.ui.announce(`The zone is moving. ${fmt(ph.wait)} until it closes in.`, 4);
  }

  // ---------------- crates ----------------
  updateCrates(dt) {
    if (this.state === 'wake') return;
    const t = this.zoneTotal = (this.zoneTotal || 0) + dt;
    if (this.pendingCrates.length && t >= this.pendingCrates[0]) {
      this.pendingCrates.shift(); this.spawnCrate();
    }
    for (const c of this.crates) {
      if (c.landed) { c.beam.material.opacity = c.opened ? Math.max(0, c.beam.material.opacity - dt * 0.3) : 0.35 + Math.sin(this.time * 3) * 0.1; continue; }
      c.obj.position.y -= dt * 9;
      c.obj.rotation.y += dt * 0.4;
      if (c.obj.position.y <= c.ground) { c.obj.position.y = c.ground; c.landed = true; audio.play('land', { pos: c.obj.position, listener: this.camera.position }); }
    }
  }
  spawnCrate() {
    const z = this.zone; let p;
    for (let t = 0; t < 40; t++) {
      const a = this.rng() * Math.PI * 2, d = Math.sqrt(this.rng()) * Math.max(10, z.r * 0.7);
      const x = z.cx + Math.cos(a) * d, zz = z.cz + Math.sin(a) * d, h = this.world.heightAt(x, zz);
      if (h > 2) { p = new THREE.Vector3(x, h, zz); break; }
    }
    if (!p) p = new THREE.Vector3(z.cx, Math.max(2, this.world.heightAt(z.cx, z.cz)), z.cz);
    const obj = propInstance(assets.chest, 1.4);
    const holder = new THREE.Group(); holder.add(obj); obj.position.y = 0.45;
    holder.position.set(p.x, 140, p.z);
    this.scene.add(holder);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 300, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.4, depthWrite: false }));
    beam.position.set(p.x, p.y + 150, p.z); this.scene.add(beam);
    const loot = [];
    const picks = [...CRATE_LOOT].sort(() => this.rng() - 0.5).slice(0, 3);
    picks.forEach((entry) => entry.forEach(([id, n]) => loot.push([id, n])));
    const crate = { obj: holder, beam, ground: p.y, landed: false, opened: false, loot, pos: holder.position, id: this.crates.length };
    this.crates.push(crate);
    this.cratesDropped++;
    this.ui.announce(`Supply crate ${this.cratesDropped} of 3 is falling. Look for the orange beam.`, 4);
    audio.play('coin', { volume: 0.7 });
  }
  openCrate(c, who) {
    if (c.opened || !c.landed) return;
    c.opened = true;
    for (const [id, n] of c.loot) { const left = who.inventory.add(id, n); if (left > 0) this.dropLoot(c.pos, [[id, left]]); }
    if (who.isPlayer) { this.cratesOpened = (this.cratesOpened || 0) + 1; this.ui.toast(`Crate: ${c.loot.map(([id, n]) => `${ITEMS[id].name}${n > 1 ? ' x' + n : ''}`).join(', ')}`); audio.play('coin'); }
    c.obj.children[0].rotation.z = 0.2;
  }

  // ---------------- loot piles ----------------
  dropLoot(pos, items) {
    if (!items.length) return;
    const obj = assets.crate.clone(true); obj.scale.setScalar(0.5);
    const h = this.world.heightAt(pos.x, pos.z);
    obj.position.set(pos.x + (Math.random() - 0.5), Math.max(h, MATCH.waterLevel), pos.z + (Math.random() - 0.5));
    obj.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    this.scene.add(obj);
    this.loot.push({ obj, pos: obj.position, items });
  }
  takeLoot(l, who) {
    const rest = [];
    for (const [id, n, dur] of l.items) { const left = who.inventory.add(id, n, dur); if (left > 0) rest.push([id, left, dur]); }
    if (who.isPlayer) { this.ui.toast('Picked up ' + l.items.map(([id, n]) => `${ITEMS[id].name}${n > 1 ? ' x' + n : ''}`).join(', ')); audio.play('coin', { volume: 0.5 }); }
    l.items = rest;
    if (!rest.length) { l.obj.removeFromParent(); this.loot.splice(this.loot.indexOf(l), 1); }
    else if (who.isPlayer) this.ui.toast('Bag full. Some items were left behind.');
  }

  // ---------------- player ----------------
  updatePlayer(dt) {
    const p = this.player, inp = this.input, uiOpen = this.ui.isBlocking(), st = profile.settings;
    const wheel = this.ui.wheelOpen;
    // look (touch has its own sensitivity, applied in touch.js; aiming uses the ADS multiplier)
    const look = inp.consumeMouse();
    const sens = 0.0022 * st.sensitivity * (p.aiming ? (inp.touchActive ? st.touchAdsSens : st.adsSens) : 1);
    if (!uiOpen && !wheel) {
      this.camYaw -= look.x * sens;
      this.camPitch -= look.y * sens * (st.invertY ? -1 : 1);
      this.camPitch = THREE.MathUtils.clamp(this.camPitch, -1.45, 1.3);
    }
    this.updateCraftQueue(p, dt);
    if (p.sleeping) { p.moveLocal = new THREE.Vector3(); return; }
    const act = !uiOpen && !wheel;
    // the bag, map and wheels are see-through: you can keep running while they're open
    const canMove = !this.ui.blocksMovement();
    // stance & camera toggles
    if (act) {
      if (inp.pressed('view')) this.toggleView();
      if (st.crouchMode === 'hold' && !inp.touchActive) {
        if (inp.down('crouch') && p.stance === 'stand') this.setStance(p, 'crouch');
        else if (!inp.down('crouch') && p.stance === 'crouch') this.setStance(p, 'stand');
      } else if (inp.pressed('crouch')) this.setStance(p, p.stance === 'crouch' ? 'stand' : 'crouch');
      if (inp.pressed('prone')) this.setStance(p, p.stance === 'prone' ? 'stand' : 'prone');
      for (let i = 0; i < HOTBAR; i++) if (inp.pressed('slot' + (i + 1))) this.selectSlot(i);
      if (inp.pressed('lastWeapon') && this.prevSlot != null) this.selectSlot(this.prevSlot);
      if (inp.wheel && st.scrollSlots) { const d = (inp.wheel > 0) !== st.invertScroll ? 1 : HOTBAR - 1; this.selectSlot((p.inventory.active + d) % HOTBAR); }
      if (inp.pressed('reload')) this.reload(p);
      if (inp.pressed('heal')) this.quickHeal(p);
      if (inp.pressed('throw')) this.tryThrow(p, true);
    }
    inp.wheel = 0;
    // movement intent in local space (x right, z back)
    const move = new THREE.Vector3();
    if (canMove) {
      if (inp.down('forward')) move.z -= 1; if (inp.down('back')) move.z += 1;
      if (inp.down('left')) move.x -= 1; if (inp.down('right')) move.x += 1;
      if (inp.stick) { move.x += inp.stick.x; move.z += inp.stick.y; } // touch move stick
    }
    if (move.lengthSq() > 0) move.normalize();
    p.moveLocal = move;
    // sprint: hold, toggle (stays on until you stop running forward) or always; touch has a sprint lock on the stick
    if (act && st.sprintMode === 'toggle' && inp.pressed('sprint')) this.sprintLatch = !this.sprintLatch;
    if (move.z >= -0.3) this.sprintLatch = false;
    const wantSprint = canMove && inp.down('sprint') || this.sprintLatch || inp.sprintLock || (st.sprintMode === 'auto' && !inp.touchActive);
    // aim: hold or toggle (toggle turns off when you swap items, sprint or open a menu)
    if (act && st.aimMode === 'toggle' && inp.pressed('aim')) this.aimLatch = !this.aimLatch;
    if (uiOpen || p.inWater || (p.air && p.air !== 'ground')) this.aimLatch = false;
    const aimHeld = act && (st.aimMode === 'toggle' ? (this.aimLatch || inp.virt.has('aim')) : inp.down('aim'));
    const w = p.weapon();
    p.aiming = aimHeld && !p.air && !p.inWater && (p.stance !== 'prone' || !!w.ranged);
    p.sprinting = canMove && wantSprint && move.z < -0.3 && p.stance !== 'prone' && !p.aiming && p.stamina > 1;
    if (p.sprinting) this.aimLatch = false;
    // freezing or heatstroke wears you out: stamina comes back slower and sprinting drains it faster
    const worn = (B0 => (B0.cold && p.warmth < 25) || (B0.hot && p.baking && p.thirst < 45))(this.biome);
    p.stamina = Math.min(worn ? 60 : 100, (p.stamina ?? 100) + (p.sprinting ? (worn ? -28 : -18) : (worn ? 5 : 12)) * dt);
    if (p.sprinting && p.stance === 'crouch') p.stance = 'stand';
    p.yaw = this.camYaw; p.pitch = this.camPitch;
    p.wantJump = canMove && inp.pressed('jump');
    if (p.aiming) p.aimTime = (p.aimTime || 0) + dt; else p.aimTime = 0;
    p.cooldown -= dt;
    if (p.using) this.updateUse(p, dt);
    if (act && !p.air && inp.down('fire')) this.primaryAction(p, inp.pressed('fire'));
    if (p.reloading > 0) { p.reloading -= dt; if (p.reloading <= 0) this.finishReload(p); }
    // interact
    this.interactTarget = this.findInteract(p);
    if (act && this.interactTarget) {
      const it = this.interactTarget;
      if (it.type === 'crate') {
        if (inp.down('interact')) { p.crateHold = (p.crateHold || 0) + dt; if (p.crateHold >= 1.5) { this.openCrate(it.ref, p); p.crateHold = 0; } }
        else p.crateHold = 0;
      } else if (inp.pressed('interact')) this.interact(p, it);
    } else p.crateHold = 0;
  }

  toggleView() {
    this.firstPerson = !this.firstPerson;
    profile.settings.camera = this.firstPerson ? 'first' : 'third'; saveProfile(); this.ui.refreshCameraLabel?.();
    this.onPlayerEquip();
    this.ui.toast(this.firstPerson ? 'First person view' : 'Third person view');
  }

  setStance(c, s) {
    if (c.air || c.inWater) return;
    if (c.stance === s) return;
    c.stance = s;
    if (c.isPlayer) audio.play('step', { volume: 0.4 });
  }

  selectSlot(i) {
    const p = this.player; if (p.inventory.active === i) return;
    this.prevSlot = p.inventory.active; this.aimLatch = false;
    p.inventory.active = i; p.using = null;
    audio.play('swap', { volume: 0.5 });
    this.onPlayerEquip(); this.ui.refreshInventory(this);
  }
  onPlayerEquip() {
    const p = this.player; if (!p) return;
    const id = p.inventory.activeItem();
    const def = id && ITEMS[id];
    const holdId = holdable(id) ? id : null;
    p.equip(holdId, this.weaponTint);
    // first-person viewmodel
    this.viewmodel.clear(); this.vmTip = null; this.vmFlame = null;
    if (holdId) {
      const vm = heldModelFor(holdId, this.weaponTint);
      if (vm) { this.vmTip = vm.userData.tip; this.vmFlame = (holdId === 'torch' || holdId === 'firespear') && this.vmTip ? attachedFlame(this.vmTip, holdId === 'torch' ? 0.5 : 0.3) : null; vm.scale.multiplyScalar(0.6); vm.position.set(0.28, -0.32, -0.55); vm.rotation.set(-0.2, 0.15, 0); if (FP_FLIP.has(holdId)) { vm.rotation.set(-0.35 - Math.PI * 0.62, 0.25, 0); vm.position.set(0.3, -0.42, -0.45); } if (holdId === 'bow') vm.rotation.set(0, 0.2, 0.15); if (holdId === 'pingun') vm.rotation.set(0, Math.PI / 2, 0); vm.userData.base = { x: vm.position.x, y: vm.position.y, z: vm.position.z, rx: vm.rotation.x }; this.viewmodel.add(vm); }
    }
    this.viewmodel.visible = this.firstPerson;
    p.model.visible = !this.firstPerson;
  }

  // Aim point: where the screen centre points in the world
  aimPoint(out = new THREE.Vector3()) {
    const dir = this.camera.getWorldDirection(tmpV2);
    const o = this.camera.position;
    // characters
    let best = 400; const hit = new THREE.Vector3();
    for (const c of this.chars) {
      if (c === this.player || !c.alive) continue;
      const cc = c.bodyCenter(hit);
      const t = tmpV.copy(cc).sub(o).dot(dir); if (t < 0 || t > best) continue;
      const d = tmpV.copy(o).addScaledVector(dir, t).distanceTo(cc);
      if (d < 0.6) best = t;
    }
    // terrain march
    for (let t = 1; t < best; t += 1.5) {
      tmpV.copy(o).addScaledVector(dir, t);
      if (tmpV.y < this.world.heightAt(tmpV.x, tmpV.z)) { best = t; break; }
    }
    return out.copy(o).addScaledVector(dir, best);
  }

  primaryAction(p, justPressed) {
    const id = p.inventory.activeItem(), def = id && ITEMS[id];
    if (def && (def.kind === 'consumable' || def.kind === 'armor' || def.kind === 'clothing')) { if (justPressed) this.startUse(p, p.inventory.active); return; }
    if (def && def.kind === 'place') { if (justPressed) this.placeCampfire(p); return; }
    if (p.using) return;
    const w = p.weapon();
    if (p.cooldown > 0) return;
    if (w.ranged) { if (justPressed || p.held === 'pingun') this.fireRanged(p, w); return; }
    if (w.throwable && p.aiming) { if (justPressed) this.tryThrow(p); return; }
    this.melee(p, w);
  }

  // ---------------- consumables ----------------
  startUse(c, slot) {
    const s = c.inventory.slots[slot]; if (!s) return;
    const def = ITEMS[s.id];
    if (def.kind === 'armor' || def.kind === 'clothing') {
      if (def.kind === 'armor' && c.armor >= def.armor) { if (c.isPlayer) this.ui.toast('You already wear armor that good.'); return; }
      if (def.kind === 'clothing' && c.worn[def.slot] === s.id) { if (c.isPlayer) this.ui.toast(`You already wear a ${def.name}.`); return; }
      c.using = { item: s.id, slot, t: 0, total: def.useTime };
      c.playAction('Interact', { speed: 0.8 });
      return;
    }
    if (s.id === 'canteen' && !(s.dur > 0)) { if (c.isPlayer) this.ui.toast('Your canteen is empty. Refill it at the water (E).'); return; }
    const bleeding = def.stopsBleed && c.bleed;
    if (!bleeding && def.drink && c.thirst >= 98) { if (c.isPlayer) this.ui.toast('You are not thirsty.'); return; }
    if (!bleeding && !def.drink && c.hp >= def.healCap) { if (c.isPlayer) this.ui.toast(`Can't heal above ${def.healCap} with that.`); return; }
    c.using = { item: s.id, slot, t: 0, total: def.useTime };
    c.playAction(s.id === 'bandage' ? 'Fixing_Kneeling' : 'Drink', { speed: s.id === 'bandage' ? 1.0 : 1.2 });
  }
  quickHeal(c) {
    const inv = c.inventory;
    const i = inv.slots.findIndex((s) => s && s.id === 'bandage');
    const j = inv.slots.findIndex((s) => s && s.id === 'mushroom');
    const k = i >= 0 && (c.hp < 140 || c.bleed) ? i : j;
    if (k >= 0) this.startUse(c, k); else if (c.isPlayer) this.ui.toast(c.bleed ? 'You are bleeding! Craft bandages from 3 grass fiber.' : 'No bandages. Craft them from grass fiber.');
  }
  updateUse(c, dt) {
    const u = c.using; u.t += dt;
    if (c.isPlayer && this.ui) this.ui.setUseProgress(u.t / u.total, ITEMS[u.item].name);
    if (u.t >= u.total) {
      const def = ITEMS[u.item];
      if (u.item === 'canteen') { const sl = c.inventory.slots[u.slot]?.id === 'canteen' ? c.inventory.slots[u.slot] : c.inventory.slots[c.inventory.slotOf('canteen')]; if (sl) { sl.dur = Math.max(0, (sl.dur || 0) - 1); c.inventory.changed(); } }
      else if (c.inventory.slots[u.slot]?.id === u.item) c.inventory.removeSlot(u.slot); else c.inventory.remove(u.item);
      if (def.kind === 'armor') this.wearArmor(c, u.item);
      else if (def.kind === 'clothing') this.wearClothing(c, u.item);
      else {
        if (def.heal) c.hp = Math.max(c.hp, Math.min(def.healCap, c.hp + def.heal));
        if (def.drink) c.thirst = Math.min(100, c.thirst + def.drink);
        if (def.stopsBleed && c.bleed) { c.bleed = null; if (c.isPlayer) this.ui.toast('Bleeding stopped.'); }
      }
      c.using = null;
      if (c.isPlayer) { this.ui.setUseProgress(0); this.onPlayerEquip(); }
    }
  }
  wearClothing(c, id) {
    const def = ITEMS[id], old = c.worn[def.slot];
    if (old && old !== id) { const left = c.inventory.add(old, 1); if (left) this.dropLoot(c.pos, [[old, 1]]); }
    c.worn[def.slot] = id;
    if (c.isPlayer) { this.ui.toast(`Wearing ${def.name}. ${def.desc.split('. ').slice(1).join('. ') || ''}`); audio.play('swap', { rate: 0.6 }); }
  }
  // how much of the cold gets through your clothes (1 = naked), and how much desert sun
  coldFactor(c) { let k = 1; for (const id of Object.values(c.worn)) k *= ITEMS[id].warmth ?? 1; return k; }
  sunFactor(c) { let k = 1; for (const id of Object.values(c.worn)) k *= ITEMS[id].shade ?? 1; return k; }
  // shade: standing next to a tree, palm, big rock or cactus (checked a few times a second)
  inShade(c) {
    for (const n of this.world.near(c.pos.x, c.pos.z, 4)) {
      if (!n.alive) continue;
      const r = n.kind === 'tree' || n.kind === 'palm' ? 3.2 : n.kind === 'boulder' ? 2.6 : n.kind === 'deadtree' || n.kind === 'cactus' ? 1.4 : 0;
      if (r && Math.hypot(n.pos.x - c.pos.x, n.pos.z - c.pos.z) < r) return true;
    }
    return false;
  }

  // Use up a tool. n can be fractional (torches burn down every frame).
  wear(c, id, n = 1) {
    const def = ITEMS[id]; if (!def?.dur) return;
    const i = c.inventory.slotOf(id); if (i < 0) return;
    const sl = c.inventory.slots[i];
    const before = Math.ceil(sl.dur);
    sl.dur -= n;
    if (sl.dur <= 0) {
      c.inventory.removeSlot(i);
      if (c.isPlayer) { this.ui.toast(`Your ${def.name} ${def.burns ? 'burned out' : 'broke'}!`); audio.play('deplete'); this.onPlayerEquip(); }
      else c.equip(c.inventory.has(id) ? id : null);
    } else if (Math.ceil(sl.dur) !== before && c.isPlayer) this.ui.refreshInventory(this);
  }
  // Re-sharpen an edged tool with a piece of flint (needs a knife or another flint to work it).
  sharpen(c, slot) {
    const sl = c.inventory.slots[slot], def = sl && ITEMS[sl.id];
    if (!def?.edge || sl.dur >= def.dur) return false;
    if (!c.inventory.has('flint')) { if (c.isPlayer) this.ui.toast('You need a piece of flint to sharpen it.'); return false; }
    c.inventory.remove('flint', 1);
    sl.dur = Math.min(def.dur, sl.dur + def.dur * 0.6);
    c.inventory.changed();
    if (c.isPlayer) { this.ui.toast(`Sharpened your ${def.name}.`); audio.play('chop', { rate: 1.6, volume: 0.6 }); c.playAction('Fixing_Kneeling', { speed: 1.5 }); }
    return true;
  }

  // ---------------- fire ----------------
  hasFire(c) {
    if (c.inventory.has('flint') && c.inventory.has('rock')) return true;
    if (c.held === 'torch') return true;
    return this.fires.some((f) => f.life > 0 && Math.hypot(f.pos.x - c.pos.x, f.pos.z - c.pos.z) < 5);
  }
  placeCampfire(c) {
    const fwd = tmpV.set(-Math.sin(c.yaw), 0, -Math.cos(c.yaw));
    const x = c.pos.x + fwd.x * 1.6, z = c.pos.z + fwd.z * 1.6, h = this.world.heightAt(x, z);
    if (h < MATCH.waterLevel + 0.1) { if (c.isPlayer) this.ui.toast("Can't light a fire in water."); return false; }
    const i = c.inventory.slotOf('campfire'); if (i < 0) return false;
    c.inventory.removeSlot(i);
    const src = assets.meshy.campfire || assets.props.campfire;
    const obj = propInstance(src, assets.meshy.campfire ? 1.3 : 1.0);
    const box = new THREE.Box3().setFromObject(obj);
    obj.position.set(x, h - box.min.y - 0.02, z); obj.rotation.y = Math.random() * 6.28;
    this.scene.add(obj);
    this.fires.push({ pos: new THREE.Vector3(x, h, z), life: 180, obj, power: 1 });
    this.fx.sparks(x, h + 0.3, z, 20);
    if (c.isPlayer) { this.ui.toast('You strike flint on stone. The fire catches.'); audio.play('craft'); c.playAction('Interact', { speed: 1.5 }); this.onPlayerEquip(); }
    return true;
  }
  igniteNode(node) {
    if (!node?.alive || !BURNABLE.has(node.kind) || node.burning || this.burningNodes.length > 45) return;
    node.burning = true;
    const big = node.kind === 'tree' || node.kind === 'palm' || node.kind === 'deadtree';
    this.burningNodes.push({ node, t: big ? 9 + Math.random() * 4 : 3 + Math.random() * 2, big, spread: 1 });
  }
  updateFires(dt) {
    const cam = this.camera.position;
    for (let i = this.fires.length - 1; i >= 0; i--) {
      const f = this.fires[i]; f.life -= dt;
      if (f.life > 0) { if (f.pos.distanceToSquared(cam) < 140 * 140) this.fx.flame(f.pos.x, f.pos.y + 0.1, f.pos.z, f.life < 15 ? 0.5 : 1, dt); }
      else if (f.life < -20) { f.obj.removeFromParent(); this.fires.splice(i, 1); }
    }
    for (let i = this.burningNodes.length - 1; i >= 0; i--) {
      const b = this.burningNodes[i], n = b.node; b.t -= dt;
      const hgt = b.big ? n.height * 0.45 : 0.2;
      if (n.pos.distanceToSquared(cam) < 160 * 160) {
        this.fx.flame(n.pos.x, n.pos.y + hgt, n.pos.z, b.big ? 1.8 : 0.7, dt);
        if (b.big) this.fx.flame(n.pos.x + (Math.random() - 0.5) * 2, n.pos.y + hgt * 1.5, n.pos.z + (Math.random() - 0.5) * 2, 1.2, dt);
      }
      // fire spreads to nearby plants
      b.spread -= dt;
      if (b.spread <= 0) {
        b.spread = 1;
        for (const o of this.world.near(n.pos.x, n.pos.z, b.big ? 4.5 : 3)) if (o !== n && Math.random() < 0.22) this.igniteNode(o);
        for (const c of this.chars) if (c.alive && Math.hypot(c.pos.x - n.pos.x, c.pos.z - n.pos.z) < n.reach + 0.9) c.burning = Math.max(c.burning, 2.5);
      }
      if (b.t <= 0) { n.burning = false; this.world.hideNode(n); this.burningNodes.splice(i, 1); }
    }
  }

  // ---------------- survival status (bleeding, burning, poison, cold, thirst) ----------------
  updateStatus(dt) {
    const B = this.biome, cam = this.camera.position;
    for (const c of this.chars) {
      if (!c.alive || c.sleeping || this.state === 'over') continue;
      const near = c.pos.distanceToSquared(cam) < 70 * 70;
      const bot = !c.isPlayer;
      if (c.bleed) {
        const b = c.bleed;
        b.timer -= dt;
        if (b.timer <= 0 && !b.out) { b.out = true; b.rate = STATUS.bleedOut; if (c.isPlayer) { this.ui.announce('YOU ARE BLEEDING OUT! Bandage now (H).', 4); audio.play('hit', { rate: 0.5 }); } }
        this.damage(c, b.rate * dt, null, false, 'bleed');
        if (near) this.fx.drip(c.pos.x, c.pos.y + 0.9, c.pos.z, b.out ? 3 : 1, dt);
      }
      if (c.burning > 0) {
        c.burning -= dt;
        if (c.inWater) c.burning = 0;
        this.damage(c, STATUS.burnDps * dt, null, false, 'fire');
        if (near) this.fx.flame(c.pos.x, c.pos.y + 0.5, c.pos.z, 0.6, dt);
      }
      if (c.poisoned > 0) { c.poisoned -= dt; this.damage(c, STATUS.poisonDps * dt, null, false, 'poison'); if (near) this.fx.poisonPuff(c.pos.x, c.pos.y + 1.6, c.pos.z, dt); }
      if (c.stunned > 0) { c.stunned -= dt; c.cooldown = Math.max(c.cooldown, 0.05); }
      if (!c.alive) continue;
      // warmth: fires and torches warm you, the cloak slows the chill
      const warmSrc = this.fires.some((f) => f.life > 0 && Math.hypot(f.pos.x - c.pos.x, f.pos.z - c.pos.z) < 6) || this.burningNodes.some((b) => Math.hypot(b.node.pos.x - c.pos.x, b.node.pos.z - c.pos.z) < 7);
      c.nearFire = warmSrc;
      if (B.cold) {
        if (warmSrc) c.warmth = Math.min(100, c.warmth + 14 * dt);
        else {
          let loss = B.cold * this.coldFactor(c) * (bot ? 0.5 : 1) + (c.inWater ? 2 : 0);
          if (c.held === 'torch') loss -= 0.45;
          c.warmth = THREE.MathUtils.clamp(c.warmth - loss * dt, 0, 100);
        }
        if (c.warmth <= 0) this.damage(c, 2.8 * dt, null, false, 'cold');
        else if (c.warmth < 15) this.damage(c, 0.6 * dt, null, false, 'cold');
        if (c.isPlayer && c.warmth < 25 && !this.coldWarned) { this.coldWarned = true; this.ui.announce('You are freezing! Light a campfire, or craft a cloak, hood and boots.', 4); }
        if (c.warmth > 50) this.coldWarned = false;
      }
      // desert sun: out in the open you dry out fast; shade, water or a sun hat slow it right down
      let sun = 1;
      if (B.hot) {
        if ((c.shadeT = (c.shadeT || 0) - dt) <= 0) { c.shadeT = 0.4 + Math.random() * 0.2; c.shaded = this.inShade(c); }
        sun = c.inWater ? 0.25 : c.shaded ? 0.35 : B.hot * this.sunFactor(c);
        c.baking = !c.inWater && !c.shaded;
      }
      const thirstRate = (B.thirst || 0.035) * sun * (bot ? 0.5 : 1) * (c.sprinting ? 1.5 : 1);
      c.thirst = Math.max(0, c.thirst - thirstRate * dt);
      if (c.thirst <= 0) this.damage(c, (B.hot ? 2.4 : 1.2) * dt, null, false, 'thirst');
      else if (B.hot && c.baking && c.thirst < 20) this.damage(c, 0.6 * dt, null, false, 'thirst'); // heatstroke
      if (c.isPlayer && c.thirst < 25 && !this.thirstWarned) { this.thirstWarned = true; this.ui.announce(B.hot ? 'You are dying of thirst! Get into the shade, drink at the shore or use a canteen.' : 'You are dying of thirst! Drink at the shore or use a canteen.', 4); }
      if (c.thirst > 50) this.thirstWarned = false;
      // torches burn down and give light
      if (c.held === 'torch') {
        this.wear(c, 'torch', dt);
      }
      // torches and fire spears burn at the tip (smaller up close in first person)
      if ((c.held === 'torch' || c.held === 'firespear') && near) {
        const fp = c.isPlayer && this.firstPerson;
        if (fp) { this.vmFlame?.userData.flicker(this.time); if (this.vmTip) { this.vmTip.getWorldPosition(tmpV); this.fx.sources.push({ x: tmpV.x, y: tmpV.y, z: tmpV.z, power: 0.4 }); } continue; }
        const tip = c.heldModel?.userData.tip;
        if (tip) { tip.getWorldPosition(tmpV); this.fx.flame(tmpV.x, tmpV.y - 0.03, tmpV.z, (fp ? 0.12 : 0.4) * (c.held === 'firespear' ? 0.6 : 1), dt); }
      }
    }
  }

  // ---------------- combat ----------------
  melee(c, w) {
    c.cooldown = w.rate * (c.stunned > 0 ? 1.8 : 1);
    // fists alternate jab and cross; heavy tools chop overhead; spears thrust
    const anim = w.anim === 'Punch_Jab' ? ((c.punchAlt = !c.punchAlt) ? 'Punch_Jab' : 'Punch_Cross') : w.anim;
    c.playAction(anim, { speed: anim === 'Sword_Attack' ? 1.6 : anim === 'Sword_Attack_Standing' ? 1.5 : 1.4 });
    if (c.isPlayer) this.vmSwing = 0.25;
    const fwd = tmpV.set(-Math.sin(c.yaw), 0, -Math.cos(c.yaw));
    const held = c.held;
    // hit characters first
    let target = null, bestD = w.range + 0.5;
    for (const o of this.chars) {
      if (o === c || !o.alive || o.air) continue;
      const to = tmpV2.subVectors(o.pos, c.pos); const dy = Math.abs(to.y); to.y = 0;
      const d = to.length(); if (d > bestD || dy > 2) continue;
      if (d > 0.6 && to.normalize().dot(fwd) < 0.55) continue;
      target = o; bestD = d;
    }
    if (target) {
      this.later(0.15, () => {
        if (!target.alive || !c.alive) return;
        const headshot = c.isPlayer ? this.camPitch > 0.05 && target.stance === 'stand' && Math.random() < 0.35 : false;
        this.damage(target, w.dmg, c, headshot, null, { bleed: w.bleed, burn: w.burn, stun: w.stun });
        if (held && held !== 'rock') this.wear(c, held, 1);
      });
      return;
    }
    // then harvest a node
    const node = this.findNodeInFront(c, w.range);
    if (node) this.later(0.18, () => {
      if (w.burn && BURNABLE.has(node.kind)) { this.igniteNode(node); if (c.isPlayer && node.burning) this.ui.toast('It catches fire!'); }
      const ok = this.harvest(c, node, w.harvest);
      if (ok && held && held !== 'rock' && held !== 'torch') this.wear(c, held, 1);
    });
  }

  findNodeInFront(c, range) {
    const fwd = tmpV.set(-Math.sin(c.yaw), 0, -Math.cos(c.yaw));
    const list = this.world.near(c.pos.x, c.pos.z, range + 1);
    let best = null, bestD = 1e9;
    for (const n of list) {
      if (!n.alive || n.pickup) continue;
      const to = tmpV2.set(n.pos.x - c.pos.x, 0, n.pos.z - c.pos.z);
      const d = to.length() - n.reach;
      if (d > range) continue;
      if (to.length() > 0.8 && to.normalize().dot(fwd) < 0.4) continue;
      if (d < bestD) { bestD = d; best = n; }
    }
    return best;
  }

  harvest(c, node, tool) {
    if (!node.alive || !c.alive) return false;
    const rule = HARVEST[node.kind]?.[tool] || HARVEST[node.kind]?.fist;
    if (!rule || rule.dmg === 0) {
      if (rule?.hurt) this.damage(c, rule.hurt, null, false, 'cactus');
      if (c.isPlayer && rule?.msg) this.ui.toast(rule.msg);
      return false;
    }
    const got = [];
    for (const [id, a, b, chance] of rule.yields) {
      if (Math.random() > chance) continue;
      const n = rint(Math.random, a, b); if (n <= 0) continue;
      const left = c.inventory.add(id, n); if (n - left > 0) got.push([id, n - left]);
    }
    node.hp -= rule.dmg;
    this.world.wobble(node);
    if (node.pos.distanceToSquared(this.camera.position) < 40 * 40) {
      if (node.kind === 'boulder' || node.kind === 'flintrock') this.fx.sparks(node.pos.x, node.pos.y + 0.6, node.pos.z, 5);
      else this.fx.dust(node.pos.x, node.pos.y + 0.8, node.pos.z, 4, node.kind === 'cactus' ? [0.4, 0.6, 0.3] : [0.5, 0.42, 0.3]);
    }
    if (c.isPlayer) {
      audio.play('chop', { volume: 0.6 });
      if (got.length) this.ui.popup(got.map(([id, n]) => `+${n} ${ITEMS[id].name}`).join('  '));
      else if (rule.msg) this.ui.toast(rule.msg);
    }
    if (node.hp <= 0) { node.burning = false; this.world.hideNode(node); if (c.isPlayer) audio.play('deplete', { volume: 0.7 }); }
    return true;
  }

  // Which ammo a ranged weapon will fire (the player's pick if they have it, else the first they have).
  ammoFor(c, wid) {
    const list = AMMO[wid] || [];
    const pref = c.ammoPref[wid];
    if (pref && c.inventory.has(pref)) return pref;
    return list.find((a) => c.inventory.has(a)) || pref || list[0];
  }
  cycleAmmo(c) {
    const list = (AMMO[c.held] || []).filter((a) => c.inventory.has(a));
    if (list.length < 2) { if (c.isPlayer) this.ui.toast(list.length ? `Only ${ITEMS[list[0]].name}s left.` : 'No ammo.'); return; }
    const cur = this.ammoFor(c, c.held), next = list[(list.indexOf(cur) + 1) % list.length];
    c.ammoPref[c.held] = next;
    if (c.isPlayer) { this.ui.toast(`Loaded ${ITEMS[next].name}s`); audio.play('swap', { volume: 0.5 }); }
  }

  fireRanged(c, w) {
    if (c.reloading > 0) return;
    const wid = c.held;
    let ammoId;
    if (wid === 'pingun') {
      ammoId = 'pin';
      if (c.mag.pingun <= 0) { this.reload(c); return; }
      c.mag.pingun--;
    } else {
      ammoId = this.ammoFor(c, wid);
      if (!c.inventory.has(ammoId)) { if (c.isPlayer) this.ui.toast(`No ${(AMMO[wid] || []).map((a) => ITEMS[a].name + 's').join(' or ')}. Craft more in the bag.`); c.cooldown = 0.4; return; }
      c.inventory.remove(ammoId, 1);
    }
    c.cooldown = w.rate;
    if (wid === 'pingun') c.playAction('Pistol_Shoot', { speed: 1.5 }); // bow and blowgun keep their IK aim pose
    let dmg = w.dmg, spread = w.spread;
    if (wid === 'bow') { const draw = Math.min(1, (c.aimTime || 0) / 0.6); dmg *= 0.45 + 0.55 * draw; spread *= c.aiming ? 1 : 6; }
    else spread *= c.aiming ? 1 : 3;
    if (c.stance !== 'stand') spread *= 0.7;
    dmg *= AMMO_FX[ammoId]?.dmgMul ?? 1;
    const origin = c.isPlayer ? this.muzzle(c) : c.bodyCenter(new THREE.Vector3()).add(new THREE.Vector3(0, 0.35, 0));
    const target = c.isPlayer ? this.aimPoint() : c.aimAt;
    const dir = target.clone().sub(origin).normalize();
    dir.x += (Math.random() - 0.5) * spread * 2; dir.y += (Math.random() - 0.5) * spread * 2; dir.z += (Math.random() - 0.5) * spread * 2;
    dir.normalize();
    this.spawnProjectile(c, ammoId, origin, dir.multiplyScalar(w.speed), w.gravity, dmg, AMMO_FX[ammoId]);
    this.wear(c, wid, 1);
    if (c.isPlayer) { this.shake = 0.05; this.vmKick = 0.12; this.ui.refreshInventory(this); }
    audio.play('swap', { volume: (c.isPlayer ? 0.5 : 0.35) * (wid === 'blowgun' ? 0.4 : 1), rate: wid === 'pingun' ? 1.8 : wid === 'blowgun' ? 2.4 : 0.7, pos: origin, listener: this.camera.position });
    if (wid === 'pingun' && c.mag.pingun <= 0) this.reload(c);
  }

  muzzle(c) {
    if (this.firstPerson) return this.camera.position.clone().add(tmpV.set(0.15, -0.15, 0).applyQuaternion(this.camera.quaternion));
    return c.bodyCenter(new THREE.Vector3()).add(new THREE.Vector3(0, 0.45, 0)).add(tmpV.set(0.35, 0, -0.4).applyAxisAngle(UP, c.yaw));
  }

  reload(c) {
    if (c.held === 'bow' || c.held === 'blowgun') { this.cycleAmmo(c); return; }
    if (c.held !== 'pingun' || c.reloading > 0) return;
    if (c.mag.pingun >= WEAPONS.pingun.mag) return;
    if (!c.inventory.has('pin')) { if (c.isPlayer) this.ui.toast('No flint pins. Craft them in the bag (Tab).'); return; }
    c.reloading = WEAPONS.pingun.reload;
    c.playAction('Pistol_Reload', { speed: 1.2 });
    if (c.isPlayer) this.ui.toast('Reloading...');
  }
  finishReload(c) {
    const need = WEAPONS.pingun.mag - c.mag.pingun, n = Math.min(need, c.inventory.count('pin'));
    c.inventory.remove('pin', n); c.mag.pingun += n;
    if (c.isPlayer) this.ui.refreshInventory(this);
  }

  tryThrow(c, quick = false) {
    const id = c.held; const w = WEAPONS[id];
    if (!w?.throwable || c.cooldown > 0) { if (quick && c.isPlayer) this.ui.toast('Hold a rock or spear to throw it.'); return; }
    c.cooldown = 0.7;
    c.playAction('Spell_Simple_Shoot', { speed: 1.4 });
    const origin = c.isPlayer ? this.muzzle(c) : c.bodyCenter(new THREE.Vector3()).add(new THREE.Vector3(0, 0.5, 0));
    const target = c.isPlayer ? this.aimPoint() : c.aimAt;
    const t = w.throwable;
    const dist = origin.distanceTo(target);
    const dir = target.clone().sub(origin).normalize();
    dir.y += Math.min(0.35, dist * t.gravity / (t.speed * t.speed) * 0.5); dir.normalize();
    const slot = c.inventory.slotOf(id), dur = c.inventory.slots[slot]?.dur;
    this.spawnProjectile(c, id, origin, dir.multiplyScalar(t.speed), t.gravity, t.dmg, { bleed: w.bleed, burn: t.burn, stun: id === 'rock' ? 0.4 : 0 }, dur);
    if (t.consume) {
      if (slot >= 0) c.inventory.removeSlot(slot);
      if (c.isPlayer) this.onPlayerEquip(); else c.equip(c.inventory.has(id) ? id : null);
    }
  }

  spawnProjectile(owner, type, pos, vel, gravity, dmg, fx = {}, dur) {
    let mesh;
    if (type === 'rock') mesh = heldModelFor('rock');
    else if (type === 'spear' || type === 'firespear') { mesh = propInstance(assets.weapons.spear, 1.9); if (type === 'firespear') mesh.traverse((o) => { if (o.isMesh) o.material.color.multiplyScalar(0.5); }); }
    else if ((type === 'dart' || type === 'poisondart') && assets.meshy.dart) mesh = propInstance(assets.meshy.dart, 0.3);
    else { mesh = propInstance(assets.weapons.arrow, type === 'pin' ? 0.35 : type.includes('dart') ? 0.28 : 0.85); if (type === 'poisondart') mesh.traverse((o) => { if (o.isMesh) o.material.color.lerp(new THREE.Color(0x6bd13a), 0.6); }); }
    const g = new THREE.Group(); g.add(mesh);
    if (type === 'spear' || type === 'firespear') mesh.rotation.x = -Math.PI / 2; // spear model is +Y up; point it along -Z
    else if (type.includes('dart') && assets.meshy.dart) mesh.rotation.x = -Math.PI / 2;
    else if (type !== 'rock') mesh.rotation.y = Math.PI / 2; // arrow model points +X
    g.position.copy(pos); this.scene.add(g);
    this.projectiles.push({ owner, type, pos: g.position, vel, gravity, dmg, fx: fx || {}, dur, obj: g, life: 6, stuck: 0, drag: DRAG[type] ?? 0.02, speed0: vel.length(), fire: !!fx?.burn });
  }

  updateProjectiles(dt) {
    const prev = new THREE.Vector3(), c1 = new THREE.Vector3(), h1 = new THREE.Vector3();
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.life -= dt;
      if (pr.stuck) {
        pr.stuck -= dt;
        if (pr.fire && pr.stuck > 5) this.fx.flame(pr.pos.x, pr.pos.y, pr.pos.z, 0.25, dt);
        if (pr.stuck <= 0 || pr.life <= 0) { pr.obj.removeFromParent(); this.projectiles.splice(i, 1); }
        continue;
      }
      prev.copy(pr.pos);
      pr.vel.y -= pr.gravity * dt;
      // air drag pulls the projectile toward the wind's velocity (so it slows down and drifts with the wind)
      const k = Math.min(1, pr.drag * dt);
      pr.vel.x += (this.wind.x - pr.vel.x) * k; pr.vel.z += (this.wind.z - pr.vel.z) * k; pr.vel.y -= pr.vel.y * k * 0.5;
      pr.pos.addScaledVector(pr.vel, dt);
      pr.obj.lookAt(tmpV.copy(pr.pos).add(pr.vel));
      if (pr.fire) this.fx.flame(pr.pos.x, pr.pos.y, pr.pos.z, 0.22, dt);
      // characters (segment vs sphere)
      let hit = null, head = false;
      for (const c of this.chars) {
        if (c === pr.owner || !c.alive || c.sleeping) continue;
        const hc = c.headCenter(h1), bc = c.bodyCenter(c1);
        if (segSphere(prev, pr.pos, hc, 0.25)) { hit = c; head = true; break; }
        if (segSphere(prev, pr.pos, bc, c.stance === 'prone' ? 0.5 : 0.55)) { hit = c; break; }
        if (c.stance !== 'prone' && segSphere(prev, pr.pos, tmpV.set(c.pos.x, c.pos.y + 0.45, c.pos.z), 0.35)) { hit = c; break; }
      }
      const isSpear = pr.type === 'spear' || pr.type === 'firespear';
      if (hit) {
        const slow = Math.max(0.6, Math.min(1, pr.vel.length() / Math.max(1, pr.speed0) + 0.2));
        this.damage(hit, pr.dmg * (head ? 1.6 : 1) * slow, pr.owner, head, null, pr.fx);
        if (isSpear) this.dropLoot(pr.pos, [['spear', 1, pr.dur]]);
        pr.obj.removeFromParent(); this.projectiles.splice(i, 1); continue;
      }
      const ground = this.world.heightAt(pr.pos.x, pr.pos.z);
      const node = this.world.segmentHitsNode(prev, pr.pos);
      if (pr.pos.y <= ground || node || pr.pos.y < MATCH.waterLevel - 0.5 || pr.life <= 0) {
        if (isSpear && pr.pos.y > MATCH.waterLevel - 0.3) this.dropLoot(pr.pos, [['spear', 1, pr.dur]]);
        if (pr.type === 'rock' && pr.pos.y > MATCH.waterLevel && pr.owner?.isPlayer) this.dropLoot(pr.pos, [['rock', 1]]);
        if (node && pr.owner?.isPlayer && pr.type === 'rock') this.harvest(pr.owner, node, 'rock');
        if (pr.fire && pr.pos.y > MATCH.waterLevel) {
          if (node) this.igniteNode(node);
          else for (const n of this.world.near(pr.pos.x, pr.pos.z, 1.8)) { this.igniteNode(n); break; }
        }
        if (pr.type === 'rock' || isSpear) { pr.obj.removeFromParent(); this.projectiles.splice(i, 1); }
        else { pr.stuck = 8; pr.pos.copy(prev); }
      }
    }
  }

  // cause = lava | gas | fall | bleed | fire | poison | cold | thirst | cactus (damage over time and the world).
  // fx = what a weapon hit does besides damage: { bleed, burn, poison, stun }
  damage(c, amount, by, headshot = false, cause = null, fx = null) {
    if (!c.alive || amount <= 0 || c.sleeping) return;
    const raw = amount;
    // Chest plates soak part of every weapon hit until they break (not the lava, gas or bleeding).
    if (c.armor > 0 && by && !cause) {
      const def = ITEMS[c.armorId], soak = Math.min(c.armor, amount * (def?.absorb ?? 0.5));
      c.armor -= soak; amount -= soak;
      if (c.armor <= 0.5) { c.armor = 0; c.setArmorVisual(null); c.armorId = null; if (c.isPlayer) { this.ui.toast('Your chest plate broke!'); audio.play('deplete'); } }
    }
    c.hp -= amount;
    if (by) { c.lastHitBy = by; c.lastHitTime = this.time; }
    const hit = by && !cause;
    if (hit && fx) {
      const k = amount / raw; // armor also stops some of the bleeding
      if (fx.bleed) {
        const add = STATUS.bleedPerHit * fx.bleed * k;
        if (!c.bleed) { c.bleed = { rate: add, timer: STATUS.bleedTimer, out: false }; if (c.isPlayer) this.ui.toast('You are bleeding! Bandage it before the timer runs out (H).', 4); }
        else if (!c.bleed.out) { c.bleed.rate = Math.min(STATUS.bleedMax, c.bleed.rate + add); c.bleed.timer = Math.max(5, c.bleed.timer - 4); }
      }
      if (fx.burn) { c.burning = Math.max(c.burning, fx.burn); if (c.isPlayer) this.ui.toast('You are on fire! Jump in water or wait it out.'); }
      if (fx.poison) { c.poisoned = Math.min(20, c.poisoned + fx.poison); if (c.isPlayer) this.ui.toast('Poisoned!'); }
      if (fx.stun) { c.stunned = Math.max(c.stunned, fx.stun); }
    }
    if (hit && c.pos.distanceToSquared(this.camera.position) < 60 * 60) { const bc = c.bodyCenter(tmpV); this.fx.blood(bc.x, bc.y + (headshot ? 0.6 : 0.1), bc.z, fx?.bleed ? 10 : 5); }
    if (by && by.isPlayer && !cause) { this.ui.hitmarker(headshot, Math.round(amount)); audio.play('hit', { volume: 0.6, rate: headshot ? 1.4 : 1 }); }
    if (c.isPlayer && hit && amount >= 1) { this.ui.damageFlash(by.pos, this.camYaw, c.pos); audio.play('hit', { volume: 0.8, rate: 0.7 }); }
    if (c.isPlayer && !by && amount >= 1 && cause) this.ui.damageFlash(null);
    if (hit && !c.isPlayer) { c.playAction(headshot ? 'Hit_Head' : 'Hit_Chest', { speed: 1.5 }); c.brain?.onHurt(by); }
    if (c.isPlayer && hit) c.playAction('Hit_Chest', { speed: 1.6 });
    if (hit || cause === 'fall') c.using = null;
    if (c.hp <= 0) {
      const window = DOT.has(cause) ? 60 : 8;
      const credit = cause ? (c.lastHitBy && this.time - (c.lastHitTime || 0) < window ? c.lastHitBy : null) : by;
      this.kill(c, credit, cause);
    }
  }

  kill(c, by, cause) {
    c.die();
    c.bleed = null; c.burning = 0; c.poisoned = 0;
    const place = this.aliveCount() + 1;
    c.place = place;
    if (by && by !== c) by.kills++;
    const HOW = { lava: 'melted in the lava', gas: 'choked in the gas', bleed: 'bled out', fire: 'burned to death', poison: 'was poisoned', cold: 'froze to death', thirst: 'died of thirst', fall: 'fell to their death' };
    this.ui.feed(by && by !== c ? `${by.name} eliminated ${c.name}${cause ? ' (' + cause + ')' : ''}` : `${c.name} ${HOW[cause] || 'was taken out'}`, by?.isPlayer || c.isPlayer);
    if (by?.isPlayer) { audio.play('kill', { volume: 0.8 }); this.ui.toast(`Eliminated ${c.name}. Search the body (E) for loot.`); }
    // everything stays on the body: walk up and search it
    const items = c.inventory.entries();
    if (c.mag.pingun > 0) items.push(['pin', c.mag.pingun]);
    if (c.armorId && c.armor > ITEMS[c.armorId].armor * 0.5) items.push([c.armorId, 1]);
    for (const id of Object.values(c.worn)) items.push([id, 1]);
    c.armor = 0; c.armorId = null; c.setArmorVisual(null); c.worn = {};
    if (c.craftQueue?.length) { for (const j of c.craftQueue) for (const [id, n] of Object.entries(j.r.cost)) items.push([id, n]); c.craftQueue.length = 0; if (c.isPlayer) this.ui.setCraftProgress(0); }
    c.inventory.slots.fill(null);
    c.equip(null);
    c.loot = items;
    if (c.isPlayer) {
      this.state = 'dead'; this.spectate = by && by !== c ? by : null; this.deathTime = this.time;
      this.ui.showDeath(by && by !== c ? by.name : null, cause, place);
    }
  }
  // Take one entry (or everything) from a body or loot pile. Returns true if anything moved.
  takeFromBody(who, body, idx = -1) {
    const items = body.loot; if (!items?.length) return false;
    const picks = idx >= 0 ? [idx] : items.map((_, i) => i);
    const got = [];
    for (const i of picks.sort((a, b) => b - a)) {
      const [id, n, dur] = items[i];
      const left = who.inventory.add(id, n, dur);
      if (left < n) got.push([id, n - left]);
      if (left > 0) items[i] = [id, left, dur]; else items.splice(i, 1);
    }
    if (who.isPlayer) {
      if (got.length) { this.ui.toast('Took ' + got.map(([id, n]) => `${ITEMS[id].name}${n > 1 ? ' x' + n : ''}`).join(', ')); audio.play('coin', { volume: 0.5 }); this.onPlayerEquip(); }
      else this.ui.toast('Bag full.');
    }
    return got.length > 0;
  }

  // ---------------- interaction ----------------
  findInteract(c) {
    const fwd = tmpV.set(-Math.sin(c.yaw), 0, -Math.cos(c.yaw));
    let best = null, bestScore = 1e9;
    const consider = (type, ref, pos, range, label) => {
      const to = tmpV2.set(pos.x - c.pos.x, 0, pos.z - c.pos.z); const d = to.length();
      if (d > range || Math.abs(pos.y - c.pos.y) > 2.5) return;
      const facing = d < 0.5 ? 1 : to.normalize().dot(fwd);
      if (facing < 0.2) return;
      const score = d * (2 - facing);
      if (score < bestScore) { bestScore = score; best = { type, ref, label }; }
    };
    for (const n of this.world.near(c.pos.x, c.pos.z, 2.6)) {
      if (!n.alive) continue;
      if (n.pickup) consider('pickup', n, n.pos, 2.4, `Pick up ${ITEMS[PICKUPS[n.kind].item].name}`);
      else if (n.kind === 'grass') consider('grass', n, n.pos, 2.0, 'Pull grass (fiber)');
    }
    for (const l of this.loot) consider('loot', l, l.pos, 2.6, `Take loot (${l.items.length} item${l.items.length > 1 ? 's' : ''})`);
    for (const o of this.chars) if (!o.alive && o !== c && o.loot?.length) consider('body', o, o.pos, 2.6, `Search ${o.name}'s body (${o.loot.length})`);
    for (const cr of this.crates) if (cr.landed && !cr.opened) consider('crate', cr, cr.pos, 3.2, 'Hold E to open supply crate');
    if (!best) {
      // water at your feet or just ahead: drink and fill the canteen
      const wx = c.pos.x + fwd.x * 1.5, wz = c.pos.z + fwd.z * 1.5;
      if (this.world.heightAt(wx, wz) < MATCH.waterLevel - 0.15 || c.inWater) {
        const can = c.inventory.slots[c.inventory.slotOf('canteen')];
        best = { type: 'water', ref: null, label: can && can.dur < ITEMS.canteen.charges ? 'Drink and fill canteen' : 'Drink water' };
      }
    }
    return best;
  }
  interact(c, it) {
    if (it.type === 'pickup') {
      const n = it.ref, def = PICKUPS[n.kind];
      const left = c.inventory.add(def.item, def.count);
      if (left === def.count) { if (c.isPlayer) this.ui.toast('Bag full'); return; }
      this.world.hideNode(n);
      if (c.isPlayer) { this.ui.popup(`+${def.count} ${ITEMS[def.item].name}`); audio.play('step', { volume: 0.6, rate: 1.5 }); c.playAction('PickUp_Kneeling', { speed: 2.2 }); this.onPlayerEquip(); }
    } else if (it.type === 'grass') {
      this.harvest(c, it.ref, c.weapon().harvest === 'knife' ? 'knife' : 'fist');
      if (c.isPlayer) c.playAction('PickUp_Kneeling', { speed: 2.2 });
    } else if (it.type === 'loot') { this.takeLoot(it.ref, c); if (c.isPlayer) this.onPlayerEquip(); }
    else if (it.type === 'body') { if (c.isPlayer) this.ui.openLoot(this, it.ref); else this.takeFromBody(c, it.ref); }
    else if (it.type === 'crate') this.openCrate(it.ref, c);
    else if (it.type === 'water') this.drinkWater(c);
  }
  drinkWater(c) {
    c.thirst = Math.min(100, c.thirst + 40);
    const i = c.inventory.slotOf('canteen');
    if (i >= 0) { c.inventory.slots[i].dur = ITEMS.canteen.charges; c.inventory.changed(); }
    c.playAction('PickUp_Kneeling', { speed: 1.6 });
    if (c.isPlayer) { this.ui.toast(i >= 0 ? 'You drink deep and fill your canteen.' : 'You drink deep. A canteen would let you carry water.'); audio.play('step', { rate: 0.6 }); }
  }

  // ---------------- crafting ----------------
  // why a recipe can't be made right now (null = it can)
  craftBlock(c, r) {
    const inv = c.inventory;
    const miss = r.needs.filter((t) => !inv.has(t));
    if (miss.length) return { tools: miss };
    if (r.needsAny && !r.needsAny.some((t) => inv.has(t))) return { tools: [r.needsAny.join(' or ')] };
    if (r.fire && !this.hasFire(c)) return { fire: true };
    for (const [id, n] of Object.entries(r.cost)) if (!inv.has(id, n)) return { mats: true };
    return null;
  }
  canCraft(c, r) { return !this.craftBlock(c, r); }
  // Instant craft (bots). Players queue crafts and keep moving while they finish.
  craft(c, r) {
    if (!this.canCraft(c, r)) return false;
    for (const [id, n] of Object.entries(r.cost)) c.inventory.remove(id, n);
    this.giveCrafted(c, r);
    return true;
  }
  giveCrafted(c, r) {
    const def = ITEMS[r.out];
    if (def.kind === 'armor' && (c.armor || 0) < def.armor) { this.wearArmor(c, r.out); }
    else if (def.kind === 'clothing' && !c.worn[def.slot]) this.wearClothing(c, r.out);
    else { const left = c.inventory.add(r.out, r.count); if (left > 0) this.dropLoot(c.pos, [[r.out, left]]); }
    if (c.isPlayer) { audio.play('craft'); this.ui.toast(`Crafted ${def.name}${r.count > 1 ? ' x' + r.count : ''}`); this.onPlayerEquip(); }
  }
  queueCraft(c, r) {
    if (!this.canCraft(c, r)) return false;
    if (c.craftQueue.length >= 5) { this.ui.toast('Crafting queue is full.'); return false; }
    for (const [id, n] of Object.entries(r.cost)) c.inventory.remove(id, n); // reserve the materials now
    c.craftQueue.push({ r, t: 0 });
    audio.play('ui', { volume: 0.5 });
    return true;
  }
  updateCraftQueue(c, dt) {
    const q = c.craftQueue; if (!q?.length) { this.ui.setCraftProgress(0); return; }
    const job = q[0]; job.t += dt;
    this.ui.setCraftProgress(job.t / job.r.time, ITEMS[job.r.out].name, q.length - 1);
    if (job.t >= job.r.time) { q.shift(); this.giveCrafted(c, job.r); }
  }
  wearArmor(c, id) {
    if (c.armorId && c.armor > ITEMS[c.armorId].armor * 0.5) { const left = c.inventory.add(c.armorId, 1); if (left) this.dropLoot(c.pos, [[c.armorId, 1]]); }
    c.armorId = id; c.armor = ITEMS[id].armor; c.setArmorVisual(id);
    if (c.isPlayer) { this.ui.toast(`Wearing ${ITEMS[id].name} (${ITEMS[id].armor} armor)`); audio.play('swap', { rate: 0.6 }); }
  }

  // ---------------- physics ----------------
  physics(c, dt) {
    if (!c.alive) { const h = this.world.heightAt(c.pos.x, c.pos.z); c.pos.y = Math.max(h, MATCH.waterLevel - 1.2); return; }
    if (c.air === 'bus') return;
    const ground = this.world.heightAt(c.pos.x, c.pos.z);
    const move = c.moveLocal || tmpV.set(0, 0, 0);
    const wish = tmpV2.set(move.x, 0, move.z).applyAxisAngle(UP, c.yaw);
    if (c.air === 'sky') {
      c.vel.y = Math.max(c.vel.y - 20 * dt, -38);
      const hs = 16; c.vel.x = THREE.MathUtils.damp(c.vel.x, wish.x * hs, 2, dt); c.vel.z = THREE.MathUtils.damp(c.vel.z, wish.z * hs, 2, dt);
      if (c.pos.y - Math.max(ground, 0) < 55 || (c.isPlayer && c.wantJump && c.pos.y - ground < 110)) { c.air = 'glide'; if (c.isPlayer) this.ui.toast('Leaf glider open'); }
    } else if (c.air === 'glide') {
      c.vel.y = THREE.MathUtils.damp(c.vel.y, -7, 3, dt);
      const hs = 11; c.vel.x = THREE.MathUtils.damp(c.vel.x, wish.x * hs, 2, dt); c.vel.z = THREE.MathUtils.damp(c.vel.z, wish.z * hs, 2, dt);
    } else {
      // ground / water
      const depth = MATCH.waterLevel - ground;
      c.inWater = depth > 1.3 && c.pos.y < MATCH.waterLevel - 0.6;
      if (c.inWater && c.stance !== 'stand') c.stance = 'stand';
      let speed = STANCE[c.stance].speed;
      if (c.sprinting) speed = 8.2;
      if (c.aiming) speed *= 0.6;
      if (c.using) speed *= 0.35;
      if (c.poisoned > 0) speed *= 0.8;
      if (c.stunned > 0) speed *= 0.6;
      if (c.bleed?.out) speed *= 0.85;
      if (c.inWater) speed = 3;
      if (move.z > 0.1) speed *= 0.8;
      c.vel.x = THREE.MathUtils.damp(c.vel.x, wish.x * speed, c.onGround || c.inWater ? 12 : 2, dt);
      c.vel.z = THREE.MathUtils.damp(c.vel.z, wish.z * speed, c.onGround || c.inWater ? 12 : 2, dt);
      if (c.inWater) { c.vel.y = THREE.MathUtils.damp(c.vel.y, (MATCH.waterLevel - 1.25 - c.pos.y) * 3, 6, dt); }
      else {
        c.vel.y -= 24 * dt;
        if (c.wantJump && c.onGround) {
          if (c.stance !== 'stand') c.stance = 'stand';
          else { c.vel.y = 8; c.onGround = false; c.playAction?.('Jump_Start'); if (c.isPlayer) audio.play('jump', { volume: 0.4 }); }
        }
      }
    }
    c.wantJump = false;
    c.pos.addScaledVector(c.vel, dt);
    this.world.collide(c.pos, 0.4);
    const g2 = this.world.heightAt(c.pos.x, c.pos.z);
    if (c.pos.y <= g2) {
      if (c.air && c.isPlayer) { audio.play('land', { volume: 0.6 }); this.ui.toast('Gather rocks, sticks, flint and grass. Open your bag with Tab to craft.', 5); }
      if (!c.onGround && c.vel.y < -14 && !c.air) this.damage(c, (-c.vel.y - 14) * 4, null, false, 'fall');
      if (!c.onGround && c.isPlayer && c.vel.y < -6) audio.play('land', { volume: 0.4 });
      c.pos.y = g2; c.vel.y = Math.max(0, c.vel.y); c.onGround = true; c.air = null;
    } else c.onGround = c.pos.y - g2 < 0.05;
  }

  // ---------------- camera ----------------
  updateCamera(dt) {
    const p = this.player, cam = this.camera;
    if (this.state === 'over' && this.results?.win && this.victoryT != null) {
      // victory cutscene: slow orbit around the champion
      this.victoryT += dt;
      const a = p.yaw + Math.PI + this.victoryT * 0.35, r = 5.5 - Math.min(2, this.victoryT * 0.4);
      cam.position.set(p.pos.x + Math.sin(a) * r, p.pos.y + 1.8 + Math.sin(this.victoryT * 0.5) * 0.4, p.pos.z + Math.cos(a) * r);
      cam.lookAt(p.pos.x, p.pos.y + 1.1, p.pos.z);
      p.model.visible = true; this.viewmodel.visible = false;
      this.world.followSun(p.pos);
      return;
    }
    let target = p;
    if (this.state === 'dead') {
      if (this.spectate && this.spectate.alive && !this.spectate.air) target = this.spectate;
      else if (this.spectate) { this.spectate = this.chars.find((c) => c.alive && !c.isPlayer) || null; target = this.spectate || p; }
    }
    if (p.sleeping && this.state === 'wake') {
      // Eyes open on the sky, then the view tips down as you sit up and get to your feet.
      const k = Math.min(1, this.wakeT / MATCH.wakeTime);
      const up = THREE.MathUtils.smoothstep(k, 0.5, 1.0), tilt = THREE.MathUtils.smoothstep(k, 0.25, 0.95);
      const yaw = this.camYaw = p.yaw;
      const fwd = tmpV2.set(-Math.sin(yaw), 0, -Math.cos(yaw));
      cam.position.set(p.pos.x, p.pos.y + THREE.MathUtils.lerp(0.35, 1.55, up), p.pos.z).addScaledVector(fwd, THREE.MathUtils.lerp(-0.9, 0, up));
      cam.rotation.order = 'YXZ'; cam.rotation.set(THREE.MathUtils.lerp(1.15, -0.12, tilt), yaw, Math.sin(this.wakeT * 1.3) * 0.08 * (1 - up));
      this.camPitch = cam.rotation.x;
      cam.fov = profile.settings.fov; cam.updateProjectionMatrix();
      p.model.visible = false; this.viewmodel.visible = false;
      this.world.followSun(p.pos);
      return;
    }
    const fp = this.firstPerson && target === p && p.alive && !p.air;
    const w = p.weapon();
    const zoom = p.aiming ? (w.zoom || 1.25) : 1;
    const baseFov = profile.settings.fov;
    cam.fov = THREE.MathUtils.damp(cam.fov, baseFov / zoom, 14, dt); cam.updateProjectionMatrix();
    const eye = STANCE[target.stance].eye;
    const head = tmpV.set(target.pos.x, target.pos.y + eye, target.pos.z);
    const yaw = target === p ? this.camYaw : target.yaw, pitch = target === p ? this.camPitch : -0.25;
    if (fp) {
      cam.position.copy(head);
      if (p.inWater) cam.position.y = Math.max(cam.position.y, MATCH.waterLevel + 0.2);
    } else {
      const aimK = p.aiming && target === p ? 1 : 0;
      this.camAim = THREE.MathUtils.damp(this.camAim || 0, aimK, 12, dt);
      const back = (target.air ? 7 : 3.2) - this.camAim * 1.3, side = 0.65 + this.camAim * 0.3;
      const off = tmpV2.set(side, 0.35, back).applyAxisAngle(new THREE.Vector3(1, 0, 0), pitch).applyAxisAngle(UP, yaw);
      cam.position.copy(head).add(off);
      const gh = this.world.heightAt(cam.position.x, cam.position.z) + 0.4;
      if (cam.position.y < gh) cam.position.y = gh;
    }
    cam.rotation.set(0, 0, 0, 'YXZ'); cam.rotation.order = 'YXZ';
    cam.rotation.y = yaw; cam.rotation.x = pitch;
    if (this.shake > 0) { this.shake -= dt; cam.rotation.x += (Math.random() - 0.5) * this.shake * 0.2; }
    this.viewmodel.visible = fp && !!p.held;
    p.model.visible = !fp;
    // viewmodel sway / swing / aim-down-sights
    if (this.viewmodel.children[0]) {
      const vm = this.viewmodel.children[0];
      this.vmSwing = Math.max(0, (this.vmSwing || 0) - dt); this.vmKick = Math.max(0, (this.vmKick || 0) - dt);
      const ads = p.aiming && (p.held === 'bow' || p.held === 'pingun');
      const t = this.time, moving = p.moveLocal && p.moveLocal.lengthSq() > 0;
      const bob = moving ? Math.sin(t * 9) * 0.015 : Math.sin(t * 2) * 0.004;
      const B = vm.userData.base || { x: 0.28, y: -0.32, z: -0.55, rx: -0.2 };
      vm.position.x = THREE.MathUtils.damp(vm.position.x, ads ? 0.0 : B.x, 14, dt);
      vm.position.y = THREE.MathUtils.damp(vm.position.y, (ads ? -0.12 : B.y) + bob, 14, dt);
      vm.position.z = B.z + this.vmKick * 0.6;
      vm.rotation.x = B.rx - Math.sin(Math.min(1, this.vmSwing / 0.25) * Math.PI) * 1.1;
    }
    this.world.followSun(target.pos);
    this.listener = cam.position;
  }

  animateChars(dt) {
    const cam = this.camera, camPos = cam.position;
    cam.updateMatrixWorld();
    this._frustum ||= new THREE.Frustum(); this._pm ||= new THREE.Matrix4(); this._sph ||= new THREE.Sphere(new THREE.Vector3(), 1.6);
    this._frustum.setFromProjectionMatrix(this._pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    for (const c of this.chars) {
      if (!c.root.visible) continue;
      c.root.rotation.y = c.yaw;
      if (c.isPlayer) { c.animate(dt, c.moveLocal || tmpV.set(0, 0, 0), c.sprinting); continue; }
      // skinned characters are expensive: skip the ones off screen, and animate far ones less often
      this._sph.center.set(c.pos.x, c.pos.y + 0.9, c.pos.z);
      const onScreen = this._frustum.intersectsSphere(this._sph);
      c.model.visible = onScreen;
      const d = c.pos.distanceTo(camPos);
      const step = !onScreen ? 0.5 : d > 140 ? 0.2 : d > 60 ? 0.066 : 0;
      c.animSkip = (c.animSkip || 0) + dt;
      if (c.animSkip < step) continue;
      const adt = c.animSkip; c.animSkip = 0;
      c.animate(adt, c.moveLocal || tmpV.set(0, 0, 0), c.sprinting);
    }
  }


  checkEnd() {
    if (this.state === 'over') return;
    const alive = this.aliveCount();
    if (this.player.alive && alive === 1) { this.finish(1); return; }
    if (this.state === 'dead' && this.time - this.deathTime > 3 && !this.resultsShown) { this.resultsShown = true; this.finish(this.player.place); }
  }

  finish(place) {
    if (this.results) return;
    const p = this.player;
    const win = place === 1;
    const earned = Math.max(0, (MATCH.players + 1 - place) * 10) + p.kills * 50 + (win ? 500 : 0) + (this.cratesOpened || 0) * 25;
    this.results = { place, kills: p.kills, earned, win, time: this.matchTime };
    profile.shells += earned; profile.stats.matches++; profile.stats.kills += p.kills;
    if (win) profile.stats.wins++; profile.stats.bestPlace = Math.min(profile.stats.bestPlace, place);
    saveProfile();
    if (win) {
      this.state = 'over'; p.anim.playFull('Dance_Loop'); p.aiming = false;
      if (profile.settings.cutscenes) { this.victoryT = 0; this.ui.cinema(true); this.ui.cinemaText('CHAMPION', `Last one standing on ${this.biome.name}. The crowd goes wild.`); this.ui.showHUD(false); }
    }
    this.ui.showResults(this.results, win && profile.settings.cutscenes ? 6000 : null);
  }
}

const _ab = new THREE.Vector3(), _ac = new THREE.Vector3();
function segSphere(a, b, c, r) {
  const ab = _ab.subVectors(b, a), ac = _ac.subVectors(c, a);
  const t = THREE.MathUtils.clamp(ac.dot(ab) / Math.max(1e-6, ab.lengthSq()), 0, 1);
  return ac.addScaledVector(ab, -t).length() < r;
}
export function fmt(s) { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

function holdable(id) { const d = id && ITEMS[id]; return !!d && (d.kind === 'weapon' || d.kind === 'place' || !!d.wield); }
