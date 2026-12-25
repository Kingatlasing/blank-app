// GRAVEYARD SHIFT: the full game. Three nights of zombie waves, five weapons, a supply shop between waves,
// level-ups with upgrades, bosses, a dash, checkpoints at the start of each night, and an ending at dawn.
import * as THREE from 'three';
import { sfx } from '../../runecode/src/audio.js';

const rand = (a, b) => a + Math.random() * (b - a);
const ARENA = 11.5;
export const NIGHTS = [
  { name: 'The Old Graveyard', theme: 'night', props: ['skull', 'column'], trees: ['deadtree', 'pine', 'boulder'], mix: { grunt: 0.45, zombie: 0.55 }, boss: 'brute' },
  { name: 'The Foggy Crypt', theme: 'dungeon', props: ['column', 'skull', 'column'], trees: ['boulder', 'deadtree', 'pine'], mix: { grunt: 0.3, zombie: 0.35, skeleton: 0.2, ghost: 0.15 }, boss: 'yeti' },
  { name: 'Blood Moon', theme: 'sunset', props: ['skull', 'column', 'skull'], trees: ['deadtree', 'deadtree', 'boulder'], mix: { grunt: 0.3, zombie: 0.25, skeleton: 0.25, ghost: 0.2 }, boss: 'king' },
];
export const WAVES = 8; // per night; wave 4 brings a mini boss, wave 8 the night's boss
const FOES = {
  grunt: { kind: 'grunt', hp: 5, speed: 2.7, armor: 0, xp: 4, coins: 2, dmg: 1 },
  zombie: { kind: 'zombie', hp: 9, speed: 1.8, armor: 0, xp: 6, coins: 3, dmg: 1 },
  skeleton: { kind: 'skeleton', hp: 15, speed: 1.5, armor: 2, xp: 9, coins: 4, dmg: 2 },
  ghost: { kind: 'ghost', hp: 6, speed: 3.2, armor: 0, xp: 7, coins: 4, dmg: 1, float: true },
  brute: { kind: 'orc', hp: 150, speed: 1.35, armor: 2, xp: 70, coins: 60, dmg: 3, scale: 1.75, tint: 0x5a8a3a, boss: 'Grave Brute' },
  yeti: { kind: 'yeti', hp: 260, speed: 1.45, armor: 3, xp: 110, coins: 90, dmg: 3, scale: 1.7, tint: 0x6a7aa8, boss: 'Crypt Yeti' },
  king: { kind: 'orc', hp: 520, speed: 1.25, armor: 4, xp: 250, coins: 200, dmg: 4, scale: 2.3, tint: 0x7a3a9a, boss: 'The Grave King', summons: true },
};
export const WEAPONS = {
  blaster: { name: 'Blaster', model: 'blaster', dmg: 4, delay: 0.42, speed: 18, range: 8, pellets: 1, spread: 0, color: 0xffe066, cost: 0, sound: 'shoot', desc: 'Steady shots' },
  scatter: { name: 'Scatter Gun', model: 'blasterC', dmg: 3, delay: 0.8, speed: 16, range: 6, pellets: 5, spread: 0.55, color: 0xff9a3a, cost: 140, sound: 'shoot', desc: '5 pellets up close' },
  rapid: { name: 'Rapid Blaster', model: 'blasterE', dmg: 2.4, delay: 0.11, speed: 22, range: 8.5, pellets: 1, spread: 0.08, color: 0x6aff9a, cost: 260, sound: 'shoot', desc: 'Very fast fire' },
  rail: { name: 'Rail Rifle', model: 'bigblaster', dmg: 15, delay: 0.85, speed: 34, range: 13, pellets: 1, spread: 0, color: 0x5ad8ff, cost: 420, pierce: true, sound: 'shoot', desc: 'Shoots through the whole line' },
  boom: { name: 'Boom Launcher', model: 'blasterK', dmg: 16, delay: 1.15, speed: 13, range: 9.5, pellets: 1, spread: 0, color: 0xff4a4a, cost: 640, splash: 2.4, sound: 'boom', desc: 'Explodes in a blast' },
};
const UPGRADES = [['power', '💥 Power', '+25% damage'], ['rate', '⚡ Fire rate', 'shoot 15% faster'], ['speed', '👟 Speed', 'run faster'], ['vigor', '❤️ Vigor', '+3 max health, heal 3'], ['magnet', '🧲 Magnet', 'pull loot from farther'], ['crit', '🎯 Crits', '+10% chance of triple damage'], ['dash', '💨 Dash', 'dash comes back sooner']];
export const freshRun = () => ({ night: 0, wave: 1, level: 1, xp: 0, score: 0, coins: 0, hp: 12, maxHp: 12, power: 1, rate: 1, speed: 5, magnet: 1.4, crit: 0.05, dashCd: 3, owned: ['blaster'], weapon: 'blaster', kills: 0 });
const xpNeeded = lvl => 20 + lvl * lvl * 12;

export class Game {
  constructor({ stage, hud, run, onCheckpoint, onEnd, onQuit }) { this.st = stage; this.hud = hud; this.S = { ...run, owned: [...run.owned] }; this.onCheckpoint = onCheckpoint; this.onEnd = onEnd; this.onQuit = onQuit; this.keys = {}; }
  // ----- setup -----
  start() {
    this.tickFn = dt => { try { this.tick(dt); } catch (e) { console.error(e); } }; this.st.updaters.add(this.tickFn);
    this.onKey = e => { this.keys[e.key] = e.type === 'keydown'; if (e.type === 'keydown') { if (e.key === ' ' || e.key === 'Shift') this.dash(); if (e.key === 'q' || e.key === 'e') this.swap(); } };
    addEventListener('keydown', this.onKey); addEventListener('keyup', this.onKey);
    this.startNight();
  }
  stop() { this.st.updaters.delete(this.tickFn); removeEventListener('keydown', this.onKey); removeEventListener('keyup', this.onKey); this.st.input = null; }
  startNight() {
    const st = this.st, N = NIGHTS[this.S.night]; st.newScene(N.theme); st.updaters.add(this.tickFn); // a new scene clears the frame callbacks st.cam.mode = 'fixed'; st.cam.minD = 7; st.cam.maxD = 24; st.ground.position.y = -0.01;
    for (let i = 0; i < 30; i++) { const a = i / 30 * Math.PI * 2; st.add('fence', Math.cos(a) * (ARENA + 1), Math.sin(a) * (ARENA + 1), { rot: -a + Math.PI / 2, scale: 1.3, static: true }); }
    for (let i = 0; i < 16; i++) { const a = rand(0, 6.28), r = rand(3.5, ARENA - 1); const k = N.props[i % N.props.length]; st.add(k, Math.cos(a) * r, Math.sin(a) * r, { static: true, scale: k === 'skull' ? 1.4 : 0.45, rot: rand(0, 6) }); }
    st.add('campfire', 0, 0, { static: true }); st.add('woodfire', 0, 0, { static: true, scale: 0.8 });
    st.decorate(0, 0, ARENA + 3, 30, 44, N.trees, 13 + this.S.night);
    st.frameOn(0, 1.2, 12, { instant: true, yaw: 0, pitch: 1.1, dist: st.w > st.h ? 11 : 12.5 });
    this.me = st.add('soldier', 0, 2, { scale: 1.35 }); this.gun = null; this.equip(this.S.weapon);
    this.pos = { x: 0, z: 2 }; this.zs = []; this.shots = []; this.loot = []; this.fx = []; this.cool = 0; this.hurtT = 0; this.dashT = 0; this.dashCool = 0; this.over = false; this.paused = false; this.hold = false;
    this.buildHud(); this.bindTouch();
    this.banner(`Night ${this.S.night + 1}: ${N.name}`); sfx('bell', 0.7);
    this.checkpoint = { ...this.S, owned: [...this.S.owned] }; this.onCheckpoint && this.onCheckpoint(this.checkpoint);
    this.waveDelay = 2.6; this.queue = []; this.spawnI = 0;
  }
  buildHud() {
    this.hud.innerHTML = `<div class="gbar"></div><div class="gbanner"></div><div class="joy hidden"><i></i></div>
      <div class="pads"><button class="pad" id="swapBtn"></button><button class="pad dash" id="dashBtn">💨<small>Dash</small></button></div>`;
    this.ring = this.hud.querySelector('.joy'); this.hud.querySelector('#dashBtn').onpointerdown = e => { e.stopPropagation(); this.dash(); }; this.hud.querySelector('#swapBtn').onpointerdown = e => { e.stopPropagation(); this.swap(); };
    this.updatePads();
  }
  updatePads() { const w = WEAPONS[this.S.weapon]; const b = this.hud.querySelector('#swapBtn'); if (b) { b.innerHTML = `🔫<small>${w.name}</small>`; b.style.opacity = this.S.owned.length > 1 ? 1 : 0.55; } }
  bindTouch() {
    // one finger drags a joystick from wherever it lands; the camera never turns
    const show = () => { const r = this.ring; if (!this.joy) { r.classList.add('hidden'); return; } const hr = this.hud.getBoundingClientRect(); r.classList.remove('hidden'); r.style.left = (this.joy.x0 - hr.left) + 'px'; r.style.top = (this.joy.y0 - hr.top) + 'px'; let dx = this.joy.x - this.joy.x0, dy = this.joy.y - this.joy.y0; const d = Math.hypot(dx, dy); if (d > 40) { dx *= 40 / d; dy *= 40 / d; } r.firstChild.style.transform = `translate(${dx}px,${dy}px)`; };
    this.joy = null; this.st.input = { down: p => { this.joy = { x0: p.x, y0: p.y, x: p.x, y: p.y }; show(); }, move: p => { if (this.joy) { this.joy.x = p.x; this.joy.y = p.y; show(); } }, up: () => { this.joy = null; show(); }, cancel: () => { this.joy = null; show(); } };
  }
  equip(id) {
    const w = WEAPONS[id]; this.S.weapon = id; if (this.gun) { this.gun.removeFromParent(); this.gun = null; }
    let hand = null; this.me.root.traverse(o => { if (!hand && o.isBone && /(hand|wrist|palm).*(r|right)$|^(r|right).*(hand|wrist)|Fist\.?R|Hand\.R|HandR/i.test(o.name)) hand = o; });
    if (hand) { const g = this.st.add(w.model, 0, 0); this.st.remove(g); const m = g.root; this.me.root.updateMatrixWorld(true); const ws = new THREE.Vector3(); hand.getWorldScale(ws); m.scale.setScalar(0.4 / ws.x); m.rotation.set(0, Math.PI / 2, 0); hand.add(m); this.gun = m; }
    this.updatePads && this.hud.querySelector('#swapBtn') && this.updatePads();
  }
  swap() { if (this.over || this.S.owned.length < 2) return; const i = this.S.owned.indexOf(this.S.weapon); this.equip(this.S.owned[(i + 1) % this.S.owned.length]); sfx('click', 0.6); this.toastBanner(WEAPONS[this.S.weapon].name); }
  dash() { if (this.over || this.paused || this.hold || this.dashCool > 0) return; let mx = 0, mz = 0; if (this.joy) { mx = this.joy.x - this.joy.x0; mz = this.joy.y - this.joy.y0; } if (Math.hypot(mx, mz) < 5) { mx = Math.sin(this.me.root.rotation.y); mz = Math.cos(this.me.root.rotation.y); } const l = Math.hypot(mx, mz) || 1; this.dashV = { x: mx / l * 16, z: mz / l * 16 }; this.dashT = 0.22; this.dashCool = this.S.dashCd; this.hurtT = Math.max(this.hurtT, 0.35); sfx('dash', 0.6); this.me.play('jump', { once: true, then: 'run' }); }
  banner(text) { const b = this.hud.querySelector('.gbanner'); if (!b) return; b.textContent = text; b.classList.remove('show'); void b.offsetWidth; b.classList.add('show'); }
  toastBanner(text) { this.banner(text); }
  panel(html) { this.hud.querySelector('.gpanel')?.remove(); if (!html) return null; const d = document.createElement('div'); d.className = 'gpanel'; d.innerHTML = html; this.hud.appendChild(d); return d; }
  // ----- waves -----
  startWave() {
    const S = this.S, N = NIGHTS[S.night]; const n = Math.min(70, 4 + S.wave * 3 + S.night * 5);
    this.queue = []; const kinds = Object.entries(N.mix);
    for (let i = 0; i < n; i++) { let r = Math.random(), k = kinds[0][0]; for (const [kk, p] of kinds) { if (r < p) { k = kk; break; } r -= p; } this.queue.push(k); }
    if (S.wave === 4) this.queue.splice(Math.floor(n / 2), 0, 'brute');
    if (S.wave === WAVES) this.queue.splice(Math.floor(n / 3), 0, N.boss);
    this.spawnI = 0; this.spawnN = this.queue.length; this.spawnT = 1.2;
    const boss = this.queue.find(k => FOES[k].boss); this.banner(boss ? `Wave ${S.wave}: ${FOES[boss].boss} rises!` : `Wave ${S.wave} of ${WAVES}`); sfx(boss ? 'bigkill' : 'bell', 0.6);
  }
  spawn(type, at) {
    const S = this.S, d = FOES[type]; const a = this.spawnI / Math.max(1, this.spawnN) * Math.PI * 2 + rand(-0.2, 0.2); const p = at || { x: Math.cos(a) * (ARENA - 0.5), z: Math.sin(a) * (ARENA - 0.5) };
    const t = this.st.add(d.kind, p.x, p.z, { y: d.float ? 0 : -1, scale: (d.scale || 1) * 1.3 }); if (d.tint) t.tint(d.tint, 0.55); if (d.float) t.tint(0x9adfff, 0.3).glow(0x5ad8ff, 0.35); t.play('walk');
    const grow = 1 + S.night * 0.5 + (S.wave - 1) * 0.08; const hp = d.hp * (d.boss ? 1 + S.night * 0.35 : grow);
    const z = { t, type, x: p.x, z: p.z, hp, max: hp, rise: d.float ? 1 : 0, hit: 0, summonT: 6, ...d, speed: d.speed * (1 + S.night * 0.08) };
    this.zs.push(z); if (d.boss) { this.boss = z; sfx('bigkill', 0.7); }
  }
  // ----- frame -----
  tick(dt) {
    if (this.over || this.paused || this.hold) return; const S = this.S, st = this.st;
    // movement
    let mx = 0, mz = 0; if (this.joy) { const dx = this.joy.x - this.joy.x0, dy = this.joy.y - this.joy.y0; const d = Math.hypot(dx, dy); if (d > 8) { mx = dx / Math.max(d, 50); mz = dy / Math.max(d, 50); } }
    if (this.keys.ArrowLeft || this.keys.a) mx -= 1; if (this.keys.ArrowRight || this.keys.d) mx += 1; if (this.keys.ArrowUp || this.keys.w) mz -= 1; if (this.keys.ArrowDown || this.keys.s) mz += 1;
    const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    if (this.dashT > 0) { this.dashT -= dt; this.pos.x += this.dashV.x * dt; this.pos.z += this.dashV.z * dt; }
    else if (ml > 0.05) { this.pos.x += mx * S.speed * dt; this.pos.z += mz * S.speed * dt; this.me.play('run'); } else this.me.play(this.target ? 'shoot' : 'idle');
    const r0 = Math.hypot(this.pos.x, this.pos.z); if (r0 > ARENA - 0.6) { this.pos.x *= (ARENA - 0.6) / r0; this.pos.z *= (ARENA - 0.6) / r0; }
    this.me.root.position.set(this.pos.x, 0, this.pos.z); this.dashCool = Math.max(0, this.dashCool - dt);
    { const T = st.cam.target, k = Math.min(1, dt * 4); T.x += (this.pos.x * 0.8 - T.x) * k; T.z += (this.pos.z * 0.8 + 1.2 - T.z) * k; }
    // waves
    if (this.waveDelay > 0) { this.waveDelay -= dt; if (this.waveDelay <= 0) this.startWave(); }
    if (this.spawnI < this.queue.length) { this.spawnT -= dt; if (this.spawnT <= 0) { this.spawn(this.queue[this.spawnI]); this.spawnI++; this.spawnT = Math.max(0.22, 1.0 - S.wave * 0.06 - S.night * 0.12); } }
    // zombies
    for (const z of this.zs) {
      if (z.dying !== undefined) { z.dying += dt; if (z.dying > 1.4) z.t.root.position.y -= dt * 0.8; continue; }
      if (z.rise < 1) { z.rise = Math.min(1, z.rise + dt * 1.2); z.t.root.position.y = -1 + z.rise; if (z.rise < 1) continue; }
      const dx = this.pos.x - z.x, dz = this.pos.z - z.z, d = Math.hypot(dx, dz) || 1;
      let nx = z.x + dx / d * z.speed * dt, nz = z.z + dz / d * z.speed * dt;
      if (!z.float) for (const o of this.zs) if (o !== z && o.dying === undefined && !o.float) { const ex = nx - o.x, ez = nz - o.z, e = Math.hypot(ex, ez), min = (z.boss || o.boss) ? 1.3 : 0.7; if (e > 0 && e < min) { nx += ex / e * (min - e) * 0.5; nz += ez / e * (min - e) * 0.5; } }
      z.x = nx; z.z = nz; z.t.root.position.x = z.x; z.t.root.position.z = z.z; if (z.float) z.t.root.position.y = 0.3 + Math.sin(performance.now() / 300 + z.max) * 0.15;
      z.t.root.rotation.y = Math.atan2(dx, dz); if (z.hit > 0) z.hit -= dt;
      if (z.summons) { z.summonT -= dt; if (z.summonT <= 0) { z.summonT = 7; for (let i = 0; i < 4; i++) { const a = i / 4 * 6.28; this.spawn(i % 2 ? 'ghost' : 'skeleton', { x: z.x + Math.cos(a) * 2, z: z.z + Math.sin(a) * 2 }); } this.banner('The Grave King calls the dead!'); } }
      if (d < (z.boss ? 1.5 : 0.85) && this.hurtT <= 0) { S.hp -= z.dmg; this.hurtT = 0.9; sfx('hurt', 0.7); z.t.play('attack', { once: true, then: 'walk' }); this.me.play('hit', { once: true }); if (S.hp <= 0) return this.lose(); }
    }
    this.hurtT -= dt; this.me.root.visible = !(this.hurtT > 0 && this.dashT <= 0 && Math.floor(this.hurtT * 14) % 2 === 1);
    // aim and fire
    const w = WEAPONS[S.weapon]; let target = null, bd = w.range;
    for (const z of this.zs) if (z.dying === undefined && z.rise >= 1) { const d = Math.hypot(z.x - this.pos.x, z.z - this.pos.z); if (d < bd) { bd = d; target = z; } }
    this.target = target; this.cool -= dt;
    if (target) { const a = Math.atan2(target.x - this.pos.x, target.z - this.pos.z); let dd = a - this.me.root.rotation.y; dd = Math.atan2(Math.sin(dd), Math.cos(dd)); this.me.root.rotation.y += dd * Math.min(1, dt * 15);
      if (this.cool <= 0) { this.cool = w.delay / S.rate; for (let i = 0; i < w.pellets; i++) { const sp = w.pellets > 1 ? (i / (w.pellets - 1) - 0.5) * w.spread : rand(-w.spread, w.spread); const ang = a + sp; const b = st.add(w.splash ? 'meteor' : 'pebble', this.pos.x, this.pos.z, { y: 0.8, scale: w.splash ? 0.9 : w.pierce ? 0.8 : 0.55 }); b.glow(w.color, 1.5); this.shots.push({ t: b, x: this.pos.x, z: this.pos.z, vx: Math.sin(ang) * w.speed, vz: Math.cos(ang) * w.speed, life: w.range / w.speed + 0.1, w, hits: new Set() }); } sfx(w.sound, w.splash ? 0.35 : 0.22); } }
    else if (ml > 0.05) this.me.root.rotation.y = Math.atan2(mx, mz);
    // shots
    for (const b of [...this.shots]) { b.x += b.vx * dt; b.z += b.vz * dt; b.life -= dt; b.t.root.position.set(b.x, 0.8, b.z); let done = b.life <= 0;
      for (const z of this.zs) { if (z.dying !== undefined || z.rise < 1 || b.hits.has(z)) continue; if (Math.hypot(z.x - b.x, z.z - b.z) < (z.boss ? 1.2 : 0.55)) { if (b.w.splash) { this.explode(b.x, b.z, b.w); done = true; break; } this.hitZ(z, b.w.dmg); b.hits.add(z); if (!b.w.pierce) { done = true; break; } } }
      if (done) { if (b.w.splash && b.life <= 0) this.explode(b.x, b.z, b.w); st.remove(b.t); this.shots.splice(this.shots.indexOf(b), 1); } }
    // effects
    for (const f of [...this.fx]) { f.t += dt; f.o.root.scale.setScalar(f.s * (1 + f.t * 6)); f.o.root.position.y = 0.3 + f.t; if (f.t > 0.35) { st.remove(f.o); this.fx.splice(this.fx.indexOf(f), 1); } }
    // loot
    for (const p of [...this.loot]) { p.t.root.rotation.y += dt * 3; p.life -= dt; const d = Math.hypot(p.x - this.pos.x, p.z - this.pos.z); if (d < S.magnet * 2.2 && d > 0.01) { p.x += (this.pos.x - p.x) / d * dt * 9; p.z += (this.pos.z - p.z) / d * dt * 9; p.t.root.position.x = p.x; p.t.root.position.z = p.z; }
      if (d < 0.8) { if (p.kind === 'heart') { S.hp = Math.min(S.maxHp, S.hp + 3); sfx('revive', 0.6); } else { S.coins += p.value; S.score += p.value * 5; sfx('coins', 0.5); } st.remove(p.t); this.loot.splice(this.loot.indexOf(p), 1); } else if (p.life <= 0) { st.remove(p.t); this.loot.splice(this.loot.indexOf(p), 1); } }
    for (const z of [...this.zs]) if (z.dying > 2.4) { st.remove(z.t); this.zs.splice(this.zs.indexOf(z), 1); }
    // wave cleared
    if (this.waveDelay <= 0 && this.spawnI >= this.queue.length && this.queue.length && !this.zs.some(z => z.dying === undefined)) { this.waveCleared(); this.drawBar(); return; }
    if (!this.paused && !this.over && S.xp >= xpNeeded(S.level)) { S.xp -= xpNeeded(S.level); S.level++; this.levelUp(); }
    this.drawBar();
  }
  hitZ(z, base) { const S = this.S; const crit = Math.random() < S.crit; const dmg = Math.max(1, base * S.power * (crit ? 3 : 1) - z.armor); z.hp -= dmg; sfx('hit', 0.35); if (z.hp <= 0) this.kill(z); else if (z.hit <= 0) { z.t.play('hit', { once: true, then: 'walk' }); z.hit = 0.4; } }
  explode(x, z, w) { const o = this.st.add('meteor', x, z, { y: 0.3, scale: 1 }); o.glow(0xff5a2a, 2); this.fx.push({ o, t: 0, s: 1 }); sfx('boom', 0.5); for (const zz of this.zs) if (zz.dying === undefined && zz.rise >= 1 && Math.hypot(zz.x - x, zz.z - z) < w.splash + (zz.boss ? 0.8 : 0)) this.hitZ(zz, w.dmg); }
  kill(z) { const S = this.S; z.dying = 0; z.t.play('die', { once: true }); S.xp += z.xp; S.score += z.boss ? 1000 : z.xp * 3; S.kills++; sfx(z.boss ? 'bigkill' : 'die', 0.5);
    const drop = (kind, value, dx = 0, dz = 0) => { const t = this.st.add(kind, z.x + dx, z.z + dz, { y: 0.4, scale: kind === 'coin' ? 1.4 : 1.2 }); t.glow(kind === 'coin' ? 0xffcc33 : 0xff4466, 0.6); this.loot.push({ t, x: z.x + dx, z: z.z + dz, kind, value, life: 14 }); };
    if (z.boss) { this.boss = null; for (let i = 0; i < 8; i++) drop('coin', Math.round(z.coins / 8), rand(-1.5, 1.5), rand(-1.5, 1.5)); drop('heart', 0, 0.5, 0.5); this.banner(`${z.boss} is down!`); }
    else { drop('coin', z.coins); if (Math.random() < 0.06) drop('heart', 0, 0.4, 0); } }
  waveCleared() {
    const S = this.S; this.queue = []; S.score += 50 * S.wave;
    if (S.wave >= WAVES) { if (S.night >= NIGHTS.length - 1) return this.win(); return this.nightDone(); }
    S.wave++; this.shop(() => { this.waveDelay = 1.6; });
  }
  shop(next) {
    this.paused = true; sfx('confirm', 0.5); const S = this.S;
    const render = () => { const items = [['heal', '❤️ Patch up', 'Heal 6', 25, S.hp >= S.maxHp], ['vigor', '🛡 Tough skin', '+2 max health', 90, false], ...Object.entries(WEAPONS).filter(([id]) => id !== 'blaster').map(([id, w]) => ['gun:' + id, '🔫 ' + w.name, w.desc, w.cost, S.owned.includes(id)])];
      const p = this.panel(`<h2>Supply crate</h2><p>Wave ${S.wave - 1} cleared · 🪙 <b>${S.coins}</b></p><div class="shop">${items.map(([id, n, d, c, off]) => `<button class="btn shopItem" data-id="${id}" ${off || S.coins < c ? 'disabled' : ''}><b>${n}</b><small>${id.startsWith('gun:') && S.owned.includes(id.slice(4)) ? 'Owned' : d} · 🪙 ${c}</small></button>`).join('')}</div><button class="btn gold" id="go">Next wave ›</button>`);
      p.querySelectorAll('.shopItem').forEach(b => b.onclick = () => { const id = b.dataset.id; const it = items.find(i => i[0] === id); if (S.coins < it[3]) return; S.coins -= it[3]; sfx('coins', 0.6);
        if (id === 'heal') S.hp = Math.min(S.maxHp, S.hp + 6); else if (id === 'vigor') { S.maxHp += 2; S.hp += 2; } else { const g = id.slice(4); S.owned.push(g); this.equip(g); this.updatePads(); }
        render(); });
      p.querySelector('#go').onclick = () => { this.panel(''); this.paused = false; next(); }; };
    render();
  }
  levelUp() {
    this.paused = true; sfx('level', 0.7); const pick = UPGRADES.slice().sort(() => Math.random() - 0.5).slice(0, 3); const S = this.S;
    const p = this.panel(`<h2>Level ${S.level}!</h2><p>Pick an upgrade</p><div class="ups">${pick.map(([id, n, d]) => `<button class="btn up" data-id="${id}"><b>${n}</b><small>${d}</small></button>`).join('')}</div>`);
    p.querySelectorAll('.up').forEach(b => b.onclick = () => { const id = b.dataset.id; if (id === 'power') S.power *= 1.25; if (id === 'rate') S.rate *= 1.18; if (id === 'speed') S.speed += 0.8; if (id === 'vigor') { S.maxHp += 3; S.hp = Math.min(S.maxHp, S.hp + 3); } if (id === 'magnet') S.magnet += 0.6; if (id === 'crit') S.crit += 0.1; if (id === 'dash') S.dashCd = Math.max(1, S.dashCd * 0.75); this.panel(''); this.paused = false; sfx('confirm', 0.6); });
  }
  nightDone() {
    this.paused = true; const S = this.S; sfx('holy', 0.7); this.me.play('cheer');
    const p = this.panel(`<h2>Night ${S.night + 1} survived!</h2><p>${NIGHTS[S.night].name} is quiet again.</p><p>Score ${S.score} · Kills ${S.kills} · Level ${S.level}</p><p>Next: <b>Night ${S.night + 2}: ${NIGHTS[S.night + 1].name}</b></p><button class="btn gold" id="go">Into the next night ›</button>`);
    p.querySelector('#go').onclick = () => { this.panel(''); S.night++; S.wave = 1; S.hp = S.maxHp; this.cleanup(); this.startNight(); };
  }
  cleanup() { for (const z of this.zs) this.st.remove(z.t); for (const b of this.shots) this.st.remove(b.t); for (const p of this.loot) this.st.remove(p.t); this.zs = []; this.shots = []; this.loot = []; }
  lose() {
    this.over = true; this.me.play('die', { once: true }); sfx('lose', 0.6); const S = this.S; this.onEnd && this.onEnd(false, S);
    const p = this.panel(`<h2>The dead got you</h2><p>Night ${S.night + 1}, wave ${S.wave}. Score ${S.score}.</p><div class="ups"><button class="btn gold" id="retry">Retry Night ${S.night + 1}</button><button class="btn" id="quit">Quit to title</button></div><p class="tiny">Retrying starts the night again with what you had when it began.</p>`);
    p.querySelector('#retry').onclick = () => { this.panel(''); this.S = { ...this.checkpoint, owned: [...this.checkpoint.owned] }; this.cleanup(); this.startNight(); };
    p.querySelector('#quit').onclick = () => this.onQuit && this.onQuit();
  }
  win() {
    this.over = true; const S = this.S; this.me.play('cheer'); sfx('holy', 0.8); this.st.setSky('sunset'); this.onEnd && this.onEnd(true, S);
    const p = this.panel(`<h2>Dawn breaks!</h2><p>The Grave King is gone and the sun is up. You held the graveyard for three nights.</p><p>Final score <b>${S.score}</b> · Kills ${S.kills} · Level ${S.level}</p><p>Weapons: ${S.owned.map(w => WEAPONS[w].name).join(', ')}</p><div class="ups"><button class="btn gold" id="quit">Back to title</button></div><p class="tiny">Thanks for playing Graveyard Shift.</p>`);
    p.querySelector('#quit').onclick = () => this.onQuit && this.onQuit();
  }
  drawBar() {
    const S = this.S; const b = this.hud.querySelector('.gbar'); if (!b) return; const need = xpNeeded(S.level);
    const html = `<span>🌙 N${S.night + 1} · Wave ${S.wave}/${WAVES}</span><span>❤️ <i class="hpb"><b style="width:${Math.max(0, S.hp / S.maxHp * 100)}%"></b></i> ${Math.max(0, Math.ceil(S.hp))}</span><span>Lv ${S.level} <i class="xpb"><b style="width:${Math.min(100, S.xp / need * 100)}%"></b></i></span><span>🪙 ${S.coins}</span>` + (this.boss ? `<div class="bossbar"><small>${this.boss.boss}</small><i><b style="width:${Math.max(0, this.boss.hp / this.boss.max * 100)}%"></b></i></div>` : '') + (S.night === 0 && S.wave === 1 && this.spawnI < 4 ? '<div class="gnote">Drag anywhere to move. Your gun fires by itself. Tap 💨 to dash.</div>' : '');
    if (b._h !== html) { b.innerHTML = html; b._h = html; }
    const d = this.hud.querySelector('#dashBtn'); if (d) d.style.setProperty('--cd', (this.dashCool / S.dashCd * 100) + '%');
  }
}
