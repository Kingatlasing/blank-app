// The five Build-a-Classic games. Each one runs on the player's own functions; any function not written yet
// falls back to a "not built yet" stand-in, so the game grows as the lessons do.
import * as THREE from 'three';
import { guardCall, CodeError } from './runner.js';
import { sfx } from './audio.js';

const rand = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, k) => a + (b - a) * k;
const fmt = n => typeof n === 'number' ? (Math.round(n * 10) / 10) : n;

class Base {
  constructor(ctx) { this.ctx = ctx; this.st = ctx.stage; this.hud = ctx.hud; this.fns = ctx.fns || {}; this.G = ctx.G; this.missing = new Set(); this.over = false; this.dead = false; this.keys = {}; }
  call(name, fallback, ...args) {
    const f = this.fns[name]; if (typeof f !== 'function') { this.missing.add(name); return fallback(...args); }
    try { return guardCall(this.G, f, args); } catch (e) { this.fail(e, name); throw e; }
  }
  fail(e, name) { if (this.dead) return; this.dead = true; this.stop(); const msg = e instanceof CodeError ? e.message : String(e && e.message || e); this.ctx.onError && this.ctx.onError(new CodeError(`In ${name}(): ${msg}`, e.line)); }
  bad(name, msg) { this.fail(new CodeError(msg), name); throw new Error('stop'); }
  begin(theme) {
    const st = this.st; st.newScene(theme); st.ground.position.y = -0.01; st.cam.mode = 'fixed'; st.cam.minD = 6; st.cam.maxD = 40;
    this.tickFn = dt => { if (!this.dead) { try { this.tick(dt); } catch (e) { if (!this.dead) this.fail(e, 'the game'); } } }; st.updaters.add(this.tickFn);
    this.onKey = e => { this.keys[e.key] = e.type === 'keydown'; if (e.type === 'keydown') this.key && this.key(e.key); }; window.addEventListener('keydown', this.onKey); window.addEventListener('keyup', this.onKey);
  }
  stop() { if (this.tickFn) this.st.updaters.delete(this.tickFn); window.removeEventListener('keydown', this.onKey); window.removeEventListener('keyup', this.onKey); this.st.input = null; }
  swipe(cb) { let s = null; this.st.input = { down: p => { s = p; }, move: p => { if (!s) return; const dx = p.x - s.x, dy = p.y - s.y; if (Math.hypot(dx, dy) > 28) { cb(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); s = null; } }, up: p => { if (s && this.tap) this.tap(p); s = null; }, cancel: () => { s = null; } }; }
  notBuilt(labels) { const m = [...this.missing].map(n => labels[n]).filter(Boolean); return m.length ? `<div class="gnote">Not built yet: ${m.join(', ')}</div>` : ''; }
  panel(html) { this.hud.querySelector('.gpanel')?.remove(); if (!html) return; const d = document.createElement('div'); d.className = 'gpanel'; d.innerHTML = html; this.hud.appendChild(d); return d; }
  bar(html) { let b = this.hud.querySelector('.gbar'); if (!b) { b = document.createElement('div'); b.className = 'gbar'; this.hud.appendChild(b); } if (b._h !== html) { b.innerHTML = html; b._h = html; } }
  gameOver(title, lines, again) { this.over = true; const p = this.panel(`<h2>${title}</h2>${lines.map(l => `<p>${l}</p>`).join('')}<button class="btn gold again">Play again</button>`); sfx('lose', 0.5); p.querySelector('.again').onclick = () => { this.panel(''); again(); }; }
}

// ---------- 1. Slime Smack ----------
class Smack extends Base {
  start() {
    this.begin('meadow'); const st = this.st; this.holes = [];
    for (let i = 0; i < 9; i++) { const x = (i % 3 - 1) * 2.4, z = (Math.floor(i / 3) - 1) * 2.4; st.add('stonefloor', x, z, { scale: 2.1, static: true }); st.add('trapdoor', x, z, { y: 0.06, scale: 1.3, static: true }); this.holes.push({ x, z, slime: null }); }
    st.decorate(0, 0, 6, 18, 40, ['tree', 'tree2', 'bush', 'pine', 'boulder', 'bush2']);
    st.frameOn(0, 0.6, 8.4, { instant: true, yaw: 0, pitch: 1.05 });
    this.record = this.ctx.save.record || 0; this.tap = p => this.hit(p); this.st.input = { down: p => this.hit(p) };
    this.reset();
  }
  reset() { for (const h of this.holes) if (h.slime) { this.st.remove(h.slime.t); h.slime = null; } this.score = 0; this.t = 0; this.next = 0.8; this.over = false; this.dead = false; }
  tick(dt) {
    for (const h of this.holes) { const s = h.slime; if (!s) continue; s.age += dt; const up = s.age < 0.2 ? s.age / 0.2 : s.age > s.life - 0.25 ? Math.max(0, (s.life - s.age) / 0.25) : 1; s.t.root.position.y = lerp(-0.7, 0.08, up); if (s.dying) { s.dt += dt; s.t.root.scale.setScalar(Math.max(0.01, 1 - s.dt * 2.5)); } if (s.age >= s.life || (s.dying && s.dt > 0.4)) { this.st.remove(s.t); h.slime = null; } }
    if (this.over) return;
    this.t += dt; const left = this.call('timeLeft', () => Infinity, 0, this.t, 30);
    if (typeof left !== 'number' || isNaN(left)) this.bad('timeLeft', `timeLeft should give a number, but gave ${JSON.stringify(left)}`);
    this.next -= dt;
    if (this.next <= 0) {
      const d = this.call('popDelay', () => 1.2, this.score); if (typeof d !== 'number' || !(d > 0)) this.bad('popDelay', `popDelay should give a number above 0, but gave ${JSON.stringify(d)}`); this.next = Math.max(0.2, d);
      const i = this.call('pickHole', () => 4, 9); if (!Number.isInteger(i) || i < 0 || i > 8) this.bad('pickHole', `pickHole(9) gave ${JSON.stringify(i)}; it must be a whole number from 0 to 8.`);
      const h = this.holes[i]; if (!h.slime) { const gold = Math.random() < 0.12; const t = this.st.add(gold ? 'blob' : 'slime', h.x, h.z, { y: -0.7, scale: 1.6 }); if (gold) t.tint(0xffcc33, 0.6).glow(0xffaa00, 0.4); t.root.rotation.y = rand(-0.4, 0.4); h.slime = { t, age: 0, life: Math.max(0.7, this.next * 1.1 + 0.4), gold }; sfx('land', 0.3); }
    }
    if (left <= 0) { const b = this.call('best', (s, r) => r, this.score, this.record); if (typeof b === 'number') { this.record = b; this.ctx.save.record = b; this.ctx.persist(); } this.gameOver("Time's up!", [`Score: <b>${this.score}</b>`, `Best: <b>${this.record}</b>`], () => this.reset()); }
    this.bar(`<span>⭐ ${this.score}</span><span>⏱ ${left === Infinity ? '∞' : Math.ceil(left)}</span><span>🏆 ${this.record}</span>` + this.notBuilt({ addScore: 'scoring', timeLeft: 'the clock', popDelay: 'speed-up', best: 'high score' }));
  }
  hit(p) {
    if (this.over) return; const list = this.holes.filter(h => h.slime && !h.slime.dying).map(h => h.slime.t); const t = this.st.pickThing(p.x, p.y, list); if (!t) return;
    const h = this.holes.find(h => h.slime && h.slime.t === t); const s = h.slime; s.dying = true; s.dt = 0; s.life = s.age + 0.5; t.play('die', { once: true }); sfx(s.gold ? 'coins' : 'hit', 0.7);
    const n = this.call('addScore', sc => sc, this.score, { gold: s.gold }); if (typeof n !== 'number' || isNaN(n)) this.bad('addScore', `addScore should give a number, but gave ${JSON.stringify(n)}`); this.score = n;
  }
}

// ---------- 2. Royal Parade ----------
const N = 12, CELL = 1.1;
class Parade extends Base {
  start() {
    this.begin('meadow'); const st = this.st; const c = (N - 1) / 2 * CELL;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) st.add('stonefloor', x * CELL - c, y * CELL - c, { scale: CELL, static: true, rot: ((x + y) % 2) * Math.PI / 2 });
    for (let i = -1; i <= N; i++) for (const [x, y] of [[i, -1], [i, N], [-1, i], [N, i]]) if ((i + 7) % 2 === 0) st.add('fence', x * CELL - c, y * CELL - c, { scale: 1.1, rot: (y === -1 || y === N) ? 0 : Math.PI / 2, static: true });
    st.decorate(0, 0, N * 0.8 + 2, 26, 50, ['tree', 'tree3', 'windmill', 'bush', 'pine', 'barn', 'tree4']);
    st.frameOn(0, 0.6, N * CELL + 0.6, { instant: true, yaw: 0, pitch: 1.15 });
    this.swipe(d => this.turn(d)); this.reset();
  }
  key(k) { const m = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' }; if (m[k]) this.turn(m[k]); }
  turn(d) { if (this.over) return; const ok = this.call('canTurn', () => true, this.dir, d); if (ok) this.want = d; }
  wp(p) { const c = (N - 1) / 2 * CELL; return { x: p.x * CELL - c, z: p.y * CELL - c }; }
  reset() {
    for (const m of this.models || []) this.st.remove(m); if (this.foodT) this.st.remove(this.foodT);
    this.body = [{ x: 5, y: 6 }, { x: 4, y: 6 }, { x: 3, y: 6 }]; this.dir = 'right'; this.want = 'right'; this.models = []; this.prev = this.body.map(p => ({ ...p })); this.k = 1; this.score = 0; this.over = false; this.dead = false; this.acc = 0;
    this.sync(); this.placeFood();
  }
  sync() { while (this.models.length < this.body.length) { const t = this.st.add(this.models.length === 0 ? 'king' : 'worker', 0, 0, { scale: this.models.length === 0 ? 1.35 : 1.15 }); t.play('walk'); this.models.push(t); } while (this.models.length > this.body.length) this.st.remove(this.models.pop()); }
  placeFood() { const free = []; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!this.body.some(p => p.x === x && p.y === y)) free.push({ x, y }); this.food = free[(Math.random() * free.length) | 0]; if (this.foodT) this.st.remove(this.foodT); const w = this.wp(this.food); this.foodT = this.st.add('crystal', w.x, w.z, { y: 0.15 }); this.foodT.glow(0xffcc55, 0.9); }
  tick(dt) {
    const T = performance.now() / 1000; if (this.foodT) { this.foodT.root.rotation.y += dt * 2; this.foodT.root.position.y = 0.2 + Math.sin(T * 3) * 0.08; }
    if (this.over) return;
    const stepT = this.call('stepTime', () => 0.28, this.body.length); if (typeof stepT !== 'number' || !(stepT > 0)) this.bad('stepTime', `stepTime should give a number above 0, got ${JSON.stringify(stepT)}`);
    this.acc += dt; this.k = Math.min(1, this.acc / stepT);
    for (let i = 0; i < this.models.length; i++) { const a = this.wp(this.prev[i] || this.body[i]), b = this.wp(this.body[i]); const r = this.models[i].root; r.position.x = lerp(a.x, b.x, this.k); r.position.z = lerp(a.z, b.z, this.k); if (a.x !== b.x || a.z !== b.z) { const yaw = Math.atan2(b.x - a.x, b.z - a.z); let d = yaw - r.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); r.rotation.y += d * Math.min(1, dt * 14); } }
    if (this.acc >= stepT) { this.acc = 0; this.step(); }
    this.bar(`<span>👑 Recruits: ${this.score}</span>` + this.notBuilt({ march: 'followers', hitsWall: 'walls', hitsSelf: 'tripping', canTurn: 'no U-turns', stepTime: 'speed-up' }));
  }
  step() {
    this.dir = this.want; const head = this.body[0];
    let nh = this.call('nextHead', h => ({ x: h.x, y: h.y }), { ...head }, this.dir);
    if (!nh || typeof nh.x !== 'number' || typeof nh.y !== 'number') this.bad('nextHead', `nextHead should give an object like { x: 3, y: 4 }, but gave ${JSON.stringify(nh)}`);
    const wall = this.call('hitsWall', (p) => false, nh, N);
    if (!this.fns.hitsWall) nh = { x: Math.max(0, Math.min(N - 1, nh.x)), y: Math.max(0, Math.min(N - 1, nh.y)) };
    if (wall) return this.crash('The king hit the fence!');
    if (this.call('hitsSelf', () => false, nh, this.body.slice(0, -1))) return this.crash('The king tripped over the parade!');
    const grow = nh.x === this.food.x && nh.y === this.food.y;
    this.prev = this.body.map(p => ({ ...p })); this.prev.unshift({ ...this.body[0] });
    const nb = this.call('march', (b, h) => [h], this.body.map(p => ({ ...p })), nh, grow);
    if (!Array.isArray(nb) || !nb.length || nb.some(p => !p || typeof p.x !== 'number')) this.bad('march', `march should give an array of positions, but gave ${JSON.stringify(nb).slice(0, 80)}`);
    this.body = nb; this.prev = this.prev.slice(0, this.body.length); this.sync();
    if (grow) { this.score++; sfx('coin', 0.7); this.placeFood(); }
  }
  crash(why) { sfx('impact', 0.8); this.models[0].play('die', { once: true }); for (const m of this.models.slice(1)) m.play('idle'); this.gameOver('Parade over!', [why, `Recruits: <b>${this.score}</b>`], () => this.reset()); }
}

// ---------- 3. Rock Smash ----------
const HW = 5, TOP = -8, PZ = 6.5;
const LEVELS = [['.ooooooo.', '.ooooooo.', '..ooooo..'], ['ccccccccc', 'o.o.o.o.o', 'ccccccccc', '.ooooooo.'], ['oc.coc.co', 'ooooooooo', 'c.c.c.c.c', 'ooooooooo', 'cccc.cccc']];
class Smash extends Base {
  start() {
    this.begin('dungeon'); const st = this.st;
    for (let z = -9; z <= 8; z += 1) { st.add('floor', -HW - 0.9, z, { static: true }); st.add('floor', HW + 0.9, z, { static: true }); }
    for (let x = -HW; x <= HW; x++) for (let z = -9; z <= 8; z++) st.add('floor', x, z, { static: true, rot: ((x + z) & 1) * Math.PI / 2 });
    for (let z = -9; z <= 8; z += 2) { st.add('column', -HW - 1.1, z, { static: true, scale: 0.6 }); st.add('column', HW + 1.1, z, { static: true, scale: 0.6 }); }
    for (let x = -HW - 1; x <= HW + 1; x += 2) st.add('column', x, TOP - 1.2, { static: true, scale: 0.6 }); st.add('torch', -HW - 1.1, 3, { static: true }); st.add('torch', HW + 1.1, 3, { static: true });
    st.frameOn(0, -0.8, st.w > st.h ? 19 : 14.5, { instant: true, yaw: 0, pitch: st.w > st.h ? 1.15 : 1.3 });
    this.paddle = st.add('log', 0, PZ, { y: 0.25, scale: 2.3 }); this.ball = st.add('meteor', 0, PZ - 0.6, { y: 0.35, scale: 1.3 }); this.ball.glow(0xff7a20, 1.2);
    this.st.input = { down: p => { this.drag(p); if (!this.launched && !this.over) this.launch(); }, move: p => this.drag(p), up: () => {} };
    this.lives = 3; this.level = 0; this.score = 0; this.newLevel();
  }
  drag(p) { if (!p.world || this.over) return; this.px = this.call('clamp', v => v, p.world.x, -HW + 1, HW - 1); }
  key(k) { if (k === ' ' && !this.launched && !this.over) this.launch(); }
  newLevel() {
    for (const b of this.bricks || []) if (b.t) this.st.remove(b.t); this.bricks = []; const L = LEVELS[this.level % LEVELS.length];
    L.forEach((row, r) => [...row].forEach((ch, c) => { if (ch === '.') return; const x = (c - (row.length - 1) / 2) * 1.12, z = TOP + 1.2 + r * 1.0; const t = this.st.add(ch === 'o' ? 'ore' : 'crate', x, z, { scale: ch === 'o' ? 1.15 : 1.3, rot: rand(-0.2, 0.2) }); this.bricks.push({ x, z, hw: 0.52, hd: 0.42, hp: ch === 'c' ? 2 : 1, t }); }));
    this.px = 0; this.resetBall();
  }
  resetBall() { this.launched = false; this.b = { x: this.px || 0, z: PZ - 0.6, vx: 0, vz: 0, r: 0.3 }; }
  launch() { this.launched = true; this.b.vx = rand(-3, 3); this.b.vz = -9; sfx('dash', 0.5); }
  tick(dt) {
    const T = performance.now() / 1000; if (this.over) return;
    if (this.keys.ArrowLeft) this.px = this.call('clamp', v => v, (this.px || 0) - 10 * dt, -HW + 1, HW - 1); if (this.keys.ArrowRight) this.px = this.call('clamp', v => v, (this.px || 0) + 10 * dt, -HW + 1, HW - 1);
    if (typeof this.px !== 'number' || isNaN(this.px)) this.bad('clamp', `clamp should give a number, but gave ${JSON.stringify(this.px)}`);
    this.paddle.root.position.x = lerp(this.paddle.root.position.x, this.px, Math.min(1, dt * 20));
    const b = this.b;
    if (!this.launched) { b.x = this.paddle.root.position.x; } else {
      const steps = 3; for (let i = 0; i < steps; i++) {
        const nb = this.call('moveBall', x => x, b, dt / steps); if (!nb || typeof nb.x !== 'number' || typeof nb.z !== 'number') this.bad('moveBall', `moveBall should give back the ball, but gave ${JSON.stringify(nb)}`); Object.assign(b, nb);
        const wb = this.call('bounceWalls', x => x, b, HW - 0.2, TOP); if (wb && typeof wb.x === 'number') Object.assign(b, wb);
        for (const k of this.bricks) { if (k.hp <= 0) continue; if (this.call('hits', () => false, b, k)) { k.hp--; const ox = (Math.abs(b.x - k.x) - k.hw) / k.hw, oz = (Math.abs(b.z - k.z) - k.hd) / k.hd; if (ox > oz) b.vx = Math.sign(b.x - k.x) * Math.abs(b.vx || 1); else b.vz = Math.sign(b.z - k.z) * Math.abs(b.vz); this.score += 10; sfx(k.hp <= 0 ? 'boom' : 'hit', 0.5); if (k.hp <= 0) { k.dying = 0; } else k.t.tint(0x888888, 0.3); break; } }
        const pad = { x: this.paddle.root.position.x, z: PZ, hw: 1.15, hd: 0.25 };
        if (b.vz > 0 && this.call('hits', (bb, bx) => Math.abs(bb.x - bx.x) < bx.hw + bb.r && Math.abs(bb.z - bx.z) < bx.hd + bb.r, b, pad)) { const pb = this.call('paddleBounce', (bb) => { bb.vz = -Math.abs(bb.vz); return bb; }, b, pad.x); if (pb && typeof pb.vz === 'number') Object.assign(b, pb); const sp = Math.hypot(b.vx, b.vz) || 1; const want = 9 + this.level; b.vx = b.vx / sp * want; b.vz = Math.min(-want * 0.45, b.vz / sp * want); sfx('swing', 0.5); }
      }
      if (b.z > PZ + 2.5 || Math.abs(b.x) > HW + 3 || b.z < TOP - 4) { this.lives--; sfx('hurt', 0.7); if (this.lives <= 0) return this.gameOver('Out of meteors!', [`Score: <b>${this.score}</b>`, `Level ${this.level + 1}`], () => { this.lives = 3; this.level = 0; this.score = 0; this.over = false; this.newLevel(); }); this.resetBall(); }
    }
    this.ball.root.position.set(b.x, 0.35, b.z); this.ball.root.rotation.x += dt * 6;
    for (const k of this.bricks) if (k.dying !== undefined && k.t) { k.dying += dt; k.t.root.position.y += dt * 4; k.t.root.scale.multiplyScalar(0.9); if (k.dying > 0.4) { this.st.remove(k.t); k.t = null; } }
    if (this.call('cleared', () => false, this.bricks.map(k => ({ hp: k.hp })))) { this.level++; sfx('holy', 0.7); this.newLevel(); }
    this.bar(`<span>💥 ${this.score}</span><span>☄️ ${'●'.repeat(Math.max(0, this.lives))}</span><span>Lvl ${this.level + 1}</span>` + (!this.launched ? '<div class="gnote">Tap to launch, drag to move</div>' : '') + this.notBuilt({ moveBall: 'moving meteor', bounceWalls: 'wall bounces', hits: 'rock hits', paddleBounce: 'aiming', cleared: 'next level', clamp: 'paddle limits' }));
  }
}

// ---------- 4. Stag Dash ----------
class Dash extends Base {
  start() {
    this.begin('meadow'); const st = this.st;
    this.road = []; for (let z = 6; z > -70; z -= 2) for (const x of [-2, 0, 2]) this.road.push(st.add('stonefloor', x, z, { scale: 2, static: true }));
    this.side = []; for (let i = 0; i < 26; i++) { const t = st.add(['tree', 'tree2', 'pine', 'tree3', 'bush', 'boulder'][i % 6], (i % 2 ? 1 : -1) * rand(4.5, 9), -i * 3 + 6, { rot: rand(0, 6), scale: rand(0.8, 1.2) }); this.side.push(t); }
    this.stag = st.add('stag', 0, 0); this.stag.root.rotation.y = Math.PI; this.stag.play('run');
    st.frameOn(0, -2.5, 6, { instant: true, yaw: 0, pitch: 0.36, dist: 8, y: 0.6 });
    this.swipe(d => this.move(d)); this.tap = () => this.move('up'); this.reset();
  }
  key(k) { const m = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ' ': 'up', a: 'left', d: 'right', w: 'up' }; if (m[k]) this.move(m[k]); }
  move(d) { if (this.over) return; if (d === 'left' || d === 'right') { const l = this.call('changeLane', l => l, this.s.lane, d === 'left' ? -1 : 1); if (!Number.isInteger(l)) this.bad('changeLane', `changeLane should give a whole lane number, but gave ${JSON.stringify(l)}`); this.s.lane = l; sfx('dash', 0.3); } if (d === 'up' && this.s.y <= 0.01 && this.fns.fall) { this.s.vy = 9.5; this.stag.play('jump', { once: true, then: 'run' }); sfx('dash', 0.5); } }
  reset() { for (const o of this.obs || []) this.st.remove(o.t); this.obs = []; this.s = { lane: 1, y: 0, vy: 0, z: 0 }; this.t = 0; this.dist = 0; this.coins = 0; this.spawnZ = -20; this.over = false; this.dead = false; this.stag.play('run'); this.stag.root.position.set(0, 0, 0); }
  tick(dt) {
    if (this.over) return; this.t += dt;
    const speed = this.call('runSpeed', () => 9, this.t); if (typeof speed !== 'number' || !(speed > 0)) this.bad('runSpeed', `runSpeed should give a number above 0, got ${JSON.stringify(speed)}`);
    const mv = Math.min(speed, 40) * dt; this.dist += mv;
    if (this.fns.fall) { const f = this.call('fall', s => s, { y: this.s.y, vy: this.s.vy }, dt); if (!f || typeof f.y !== 'number') this.bad('fall', `fall should give back { y, vy }, got ${JSON.stringify(f)}`); this.s.y = f.y; this.s.vy = f.vy; }
    const lx = this.call('laneX', () => 0, this.s.lane); if (typeof lx !== 'number') this.bad('laneX', `laneX should give a number, got ${JSON.stringify(lx)}`);
    const r = this.stag.root; r.position.x = lerp(r.position.x, lx, Math.min(1, dt * 12)); r.position.y = this.s.y; this.stag.mixer && (this.stag.cur && (this.stag.cur.timeScale = speed / 10));
    for (const t of [...this.road, ...this.side]) { t.root.position.z += mv; if (t.root.position.z > 8) t.root.position.z -= this.road.includes(t) ? 76 : 78; }
    while (this.spawnZ > -64) { this.spawnZ -= rand(5, 10) * (1 + this.t * 0.01); const lane = (Math.random() * 3) | 0; const kind = Math.random() < 0.3 ? 'coin' : ['stump', 'boulder', 'crate'][(Math.random() * 3) | 0]; const h = { stump: 0.5, boulder: 0.9, crate: 0.75, coin: 0 }[kind]; const t = this.st.add(kind, (lane - 1) * 2, this.spawnZ, { y: kind === 'coin' ? 0.6 : 0, scale: kind === 'coin' ? 1.4 : 1 }); if (kind === 'coin') t.glow(0xffcc33, 0.5); this.obs.push({ t, lane, z: this.spawnZ, h, coin: kind === 'coin' }); }
    this.spawnZ += mv;
    for (const o of this.obs) { o.z += mv; o.t.root.position.z = o.z; if (this.fns.laneX) o.t.root.position.x = this.call('laneX', () => 0, o.lane); if (o.coin) o.t.root.rotation.y += dt * 4; }
    for (const o of [...this.obs]) {
      if (o.coin) { if (o.lane === this.s.lane && Math.abs(o.z) < 0.8 && this.s.y < 1.4) { this.coins++; sfx('coin', 0.6); this.st.remove(o.t); this.obs.splice(this.obs.indexOf(o), 1); } }
      else if (this.call('crashes', () => false, { lane: this.s.lane, z: 0, y: this.s.y }, { lane: o.lane, z: o.z, h: o.h })) { sfx('impact', 0.8); this.stag.play('die', { once: true }); const sc = this.call('score', d => Math.floor(d), this.dist, this.coins); const best = Math.max(this.ctx.save.record || 0, sc); this.ctx.save.record = best; this.ctx.persist(); return this.gameOver('Crash!', [`Score: <b>${sc}</b>`, `Best: <b>${best}</b>`], () => this.reset()); }
      if (o.z > 6) { this.st.remove(o.t); this.obs.splice(this.obs.indexOf(o), 1); }
    }
    const sc = this.call('score', d => Math.floor(d), this.dist, this.coins);
    this.bar(`<span>🏁 ${sc}</span><span>🪙 ${this.coins}</span><span>${fmt(speed)} m/s</span>` + (this.t < 3 ? '<div class="gnote">Swipe to change lanes, swipe up to jump</div>' : '') + this.notBuilt({ laneX: 'lanes', changeLane: 'lane switching', fall: 'jumping', crashes: 'crashes', runSpeed: 'speed-up', score: 'scoring' }));
  }
}

// ---------- 5. Graveyard Shift (original zombie wave survival) ----------
const ARENA = 11.5;
const FOES = { zombie: { hp: 8, speed: 1.7, armor: 0, xp: 6 }, grunt: { hp: 4, speed: 2.6, armor: 0, xp: 4 }, skeleton: { hp: 14, speed: 1.4, armor: 2, xp: 9 }, boss: { kind: 'orc', hp: 120, speed: 1.3, armor: 3, xp: 60, scale: 1.7 } };
class Shift extends Base {
  start() {
    this.begin('night'); const st = this.st;
    for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; st.add('fence', Math.cos(a) * (ARENA + 1), Math.sin(a) * (ARENA + 1), { rot: -a + Math.PI / 2, scale: 1.3, static: true }); }
    for (let i = 0; i < 14; i++) { const a = rand(0, 6.28), r = rand(3, ARENA - 1); st.add(i % 3 ? 'skull' : 'column', Math.cos(a) * r, Math.sin(a) * r, { static: true, scale: i % 3 ? 1.4 : 0.45, rot: rand(0, 6) }); }
    st.add('campfire', 0, 0, { static: true }); st.add('woodfire', 0, 0, { static: true, scale: 0.8 });
    st.decorate(0, 0, ARENA + 3, 30, 40, ['deadtree', 'pine', 'boulder', 'deadtree']);
    st.frameOn(0, 1.5, 12, { instant: true, yaw: 0, pitch: 1.1, dist: 12.5 });
    this.me = st.add('soldier', 0, 2, { scale: 1.35 }); this.attachGun();
    // one finger drags a joystick from wherever it lands; the blaster aims and fires by itself
    this.joy = null; const ring = document.createElement('div'); ring.className = 'joy hidden'; ring.innerHTML = '<i></i>'; this.hud.appendChild(ring); this.ring = ring;
    const show = () => { if (!this.joy) { ring.classList.add('hidden'); return; } const hr = this.hud.getBoundingClientRect(); ring.classList.remove('hidden'); ring.style.left = (this.joy.x0 - hr.left) + 'px'; ring.style.top = (this.joy.y0 - hr.top) + 'px'; let dx = this.joy.x - this.joy.x0, dy = this.joy.y - this.joy.y0; const d = Math.hypot(dx, dy); if (d > 40) { dx *= 40 / d; dy *= 40 / d; } ring.firstChild.style.transform = `translate(${dx}px,${dy}px)`; };
    this.st.input = { down: p => { this.joy = { x0: p.x, y0: p.y, x: p.x, y: p.y }; show(); }, move: p => { if (this.joy) { this.joy.x = p.x; this.joy.y = p.y; show(); } }, up: () => { this.joy = null; show(); }, cancel: () => { this.joy = null; show(); } };
    this.newGame();
  }
  attachGun() { let hand = null; this.me.root.traverse(o => { if (!hand && o.isBone && /(hand|wrist|palm).*(r|right)$|^(r|right).*(hand|wrist)|Fist\.?R|Hand\.R|HandR/i.test(o.name)) hand = o; }); if (!hand) return; const g = this.st.add('blaster', 0, 0); this.st.remove(g); const m = g.root; m.position.set(0, 0, 0); this.me.root.updateMatrixWorld(true); const ws = new THREE.Vector3(); hand.getWorldScale(ws); m.scale.setScalar(0.36 / ws.x); m.rotation.set(0, Math.PI / 2, 0); hand.add(m); }
  newGame() {
    for (const z of this.zs || []) this.st.remove(z.t); for (const b of this.shots || []) this.st.remove(b.t); for (const p of this.loot || []) this.st.remove(p.t);
    const base = { wave: 1, level: 1, xp: 0, score: 0, hp: 10, maxHp: 10, power: 4, speed: 5, fireDelay: 0.45 };
    const r = this.call('newRun', () => base); if (!r || typeof r !== 'object') this.bad('newRun', `newRun should give an object, got ${JSON.stringify(r)}`);
    this.S = { ...base, ...r }; this.zs = []; this.shots = []; this.loot = []; this.pos = { x: 0, z: 2 }; this.cool = 0; this.hurtT = 0; this.over = false; this.dead = false; this.paused = false; this.me.play('idle');
    this.startWave();
  }
  startWave() {
    const S = this.S; const n = Math.max(1, Math.min(60, Math.floor(this.call('waveSize', () => 5, S.wave)))); const boss = this.call('isBossWave', () => false, S.wave);
    this.queue = []; for (let i = 0; i < n; i++) { const roll = Math.random(); this.queue.push(S.wave >= 3 && roll < 0.25 ? 'skeleton' : roll < 0.55 ? 'grunt' : 'zombie'); } if (boss) this.queue.splice(Math.floor(n / 2), 0, 'boss');
    this.spawnI = 0; this.spawnN = this.queue.length; this.spawnT = 1.5; this.banner(boss ? `Wave ${S.wave}: a Grave Brute rises!` : `Wave ${S.wave}`); sfx(boss ? 'bigkill' : 'bell', 0.6);
  }
  banner(text) { let b = this.hud.querySelector('.gbanner'); if (!b) { b = document.createElement('div'); b.className = 'gbanner'; this.hud.appendChild(b); } b.textContent = text; b.classList.remove('show'); void b.offsetWidth; b.classList.add('show'); }
  spawn(type) {
    const def = FOES[type]; const p = this.call('spawnSpot', () => ({ x: 0, z: -ARENA }), this.spawnI, this.spawnN, ARENA - 0.5); if (!p || typeof p.x !== 'number' || typeof p.z !== 'number') this.bad('spawnSpot', `spawnSpot should give { x, z }, got ${JSON.stringify(p)}`);
    const t = this.st.add(def.kind || type, p.x + rand(-0.3, 0.3), p.z + rand(-0.3, 0.3), { y: -1, scale: (def.scale || 1) * 1.3 }); if (type === 'boss') t.tint(0x5a8a3a, 0.55); t.play('walk');
    this.zs.push({ t, type, x: t.root.position.x, z: t.root.position.z, hp: def.hp + this.S.wave * (type === 'boss' ? 10 : 1), max: def.hp, rise: 0, hit: 0, ...def });
  }
  tick(dt) {
    if (this.over || this.paused || this.hold) return; const S = this.S;
    // move with the joystick or keys
    let mx = 0, mz = 0; if (this.joy) { const dx = this.joy.x - this.joy.x0, dy = this.joy.y - this.joy.y0; const d = Math.hypot(dx, dy); if (d > 8) { mx = dx / Math.max(d, 50); mz = dy / Math.max(d, 50); } }
    if (this.keys.ArrowLeft || this.keys.a) mx -= 1; if (this.keys.ArrowRight || this.keys.d) mx += 1; if (this.keys.ArrowUp || this.keys.w) mz -= 1; if (this.keys.ArrowDown || this.keys.s) mz += 1;
    const ml = Math.hypot(mx, mz); if (ml > 1) { mx /= ml; mz /= ml; }
    if (ml > 0.05) { this.pos.x += mx * S.speed * dt; this.pos.z += mz * S.speed * dt; const r = Math.hypot(this.pos.x, this.pos.z); if (r > ARENA - 0.6) { this.pos.x *= (ARENA - 0.6) / r; this.pos.z *= (ARENA - 0.6) / r; } this.me.play('run'); } else this.me.play(this.target ? 'shoot' : 'idle');
    this.me.root.position.set(this.pos.x, 0, this.pos.z);
    { const T = this.st.cam.target, k = Math.min(1, dt * 4); T.x += (this.pos.x * 0.8 - T.x) * k; T.z += (this.pos.z * 0.8 + 1.2 - T.z) * k; } // camera follows you
    // spawn the wave
    if (this.spawnI < this.queue.length) { this.spawnT -= dt; if (this.spawnT <= 0) { this.spawn(this.queue[this.spawnI]); this.spawnI++; this.spawnT = Math.max(0.25, 1.1 - S.wave * 0.06); } }
    // zombies
    for (const z of this.zs) {
      if (z.dying !== undefined) { z.dying += dt; if (z.dying > 1.4) { z.t.root.position.y -= dt * 0.8; } continue; }
      if (z.rise < 1) { z.rise = Math.min(1, z.rise + dt * 1.2); z.t.root.position.y = -1 + z.rise; if (z.rise < 1) continue; }
      const np = this.call('stepToward', p => ({ x: p.x, z: p.z }), { x: z.x, z: z.z }, { ...this.pos }, z.speed, dt); if (!np || typeof np.x !== 'number' || typeof np.z !== 'number' || isNaN(np.x)) this.bad('stepToward', `stepToward should give { x, z }, got ${JSON.stringify(np)}`);
      // zombies push apart a little so they don't stack
      for (const o of this.zs) if (o !== z && o.dying === undefined) { const dx = np.x - o.x, dz = np.z - o.z, d = Math.hypot(dx, dz); if (d > 0 && d < 0.7) { np.x += dx / d * (0.7 - d) * 0.5; np.z += dz / d * (0.7 - d) * 0.5; } }
      z.x = np.x; z.z = np.z; z.t.root.position.x = z.x; z.t.root.position.z = z.z;
      const a = this.call('angleTo', () => null, { x: z.x, z: z.z }, { ...this.pos }); if (typeof a === 'number' && !isNaN(a)) z.t.root.rotation.y = a;
      if (z.hit > 0) z.hit -= dt;
      const d = Math.hypot(z.x - this.pos.x, z.z - this.pos.z);
      if (d < (z.type === 'boss' ? 1.4 : 0.85) && this.hurtT <= 0) { S.hp -= z.type === 'boss' ? 3 : 1; this.hurtT = 0.9; sfx('hurt', 0.7); z.t.play('attack', { once: true, then: 'walk' }); this.me.play('hit', { once: true }); if (S.hp <= 0) return this.end(false); }
    }
    this.hurtT -= dt;
    // aim and fire at the nearest zombie in range
    const live = this.zs.filter(z => z.dying === undefined && z.rise >= 1);
    const near = this.call('nearest', (p, list) => list[0] || null, { ...this.pos }, live.map(z => ({ x: z.x, z: z.z, id: this.zs.indexOf(z) })));
    let target = near && typeof near.id === 'number' ? this.zs[near.id] : null;
    if (target && !this.call('inRange', () => true, { ...this.pos }, { x: target.x, z: target.z }, 8)) target = null;
    this.target = target; this.cool -= dt;
    if (target) { const a = Math.atan2(target.x - this.pos.x, target.z - this.pos.z); let dd = a - this.me.root.rotation.y; dd = Math.atan2(Math.sin(dd), Math.cos(dd)); this.me.root.rotation.y += dd * Math.min(1, dt * 15);
      if (this.cool <= 0) { this.cool = Math.max(0.08, S.fireDelay); const b = this.st.add('pebble', this.pos.x, this.pos.z, { y: 0.75, scale: 0.6 }); b.glow(0xffe066, 1.5); const dx = target.x - this.pos.x, dz = target.z - this.pos.z, l = Math.hypot(dx, dz) || 1; this.shots.push({ t: b, x: this.pos.x, z: this.pos.z, vx: dx / l * 18, vz: dz / l * 18, life: 0.7 }); sfx('shoot', 0.25); } }
    else if (ml > 0.05) this.me.root.rotation.y = Math.atan2(mx, mz);
    // shots
    for (const b of [...this.shots]) { b.x += b.vx * dt; b.z += b.vz * dt; b.life -= dt; b.t.root.position.set(b.x, 0.75, b.z); let hit = null; for (const z of this.zs) if (z.dying === undefined && z.rise >= 1 && Math.hypot(z.x - b.x, z.z - b.z) < (z.type === 'boss' ? 1.1 : 0.55)) { hit = z; break; }
      if (hit) { const dmg = this.call('damage', (p) => p, S.power, hit.armor); if (typeof dmg !== 'number' || isNaN(dmg)) this.bad('damage', `damage should give a number, got ${JSON.stringify(dmg)}`); hit.hp -= dmg; sfx('hit', 0.4); if (hit.hp <= 0) this.kill(hit); else if (hit.hit <= 0) { hit.t.play('hit', { once: true, then: 'walk' }); hit.hit = 0.4; } }
      if (hit || b.life <= 0) { this.st.remove(b.t); this.shots.splice(this.shots.indexOf(b), 1); } }
    // loot
    for (const p of [...this.loot]) { p.t.root.rotation.y += dt * 3; p.life -= dt; if (Math.hypot(p.x - this.pos.x, p.z - this.pos.z) < 0.9) { if (p.kind === 'heart') { S.hp = Math.min(S.maxHp, S.hp + 3); sfx('revive', 0.6); } else { S.score += 25; sfx('coins', 0.6); } this.st.remove(p.t); this.loot.splice(this.loot.indexOf(p), 1); } else if (p.life <= 0) { this.st.remove(p.t); this.loot.splice(this.loot.indexOf(p), 1); } }
    // wave done?
    if (this.spawnI >= this.queue.length && !this.zs.some(z => z.dying === undefined)) { for (const z of this.zs) this.st.remove(z.t); this.zs = []; if (S.wave >= 10) return this.end(true); S.wave++; S.score += 50; this.startWave(); }
    for (const z of [...this.zs]) if (z.dying > 2.4) { this.st.remove(z.t); this.zs.splice(this.zs.indexOf(z), 1); }
    const need = this.call('xpNeeded', () => Infinity, S.level);
    if (typeof need === 'number' && S.xp >= need) { S.xp -= need; S.level++; this.levelUp(); }
    const hpw = Math.max(0, S.hp / S.maxHp * 100);
    this.bar(`<span>🌙 Wave ${S.wave}/10</span><span>❤️ <i class="hpb"><b style="width:${hpw}%"></b></i> ${Math.max(0, Math.ceil(S.hp))}</span><span>Lv ${S.level} <i class="xpb"><b style="width:${typeof need === 'number' && isFinite(need) ? Math.min(100, S.xp / need * 100) : 0}%"></b></i></span><span>⭐ ${S.score}</span>` + (S.wave === 1 && this.spawnI < 3 ? '<div class="gnote">Drag anywhere to move. Your blaster fires by itself.</div>' : '') + this.notBuilt({ angleTo: 'zombies facing you', stepToward: 'zombies chasing', inRange: 'blaster range', nearest: 'smart aim', damage: 'armor', waveSize: 'growing waves', spawnSpot: 'grave ring', isBossWave: 'boss waves', xpNeeded: 'level ups', upgrade: 'upgrades', drops: 'loot', newRun: 'restart stats' }));
  }
  kill(z) { const S = this.S; z.dying = 0; z.t.play('die', { once: true }); S.xp += z.xp; S.score += z.type === 'boss' ? 500 : 10; sfx(z.type === 'boss' ? 'bigkill' : 'die', 0.5);
    if (this.call('drops', () => false, Math.random(), 0)) { const kind = Math.random() < 0.4 ? 'heart' : 'coin'; const t = this.st.add(kind, z.x, z.z, { y: 0.4, scale: kind === 'coin' ? 1.4 : 1.2 }); t.glow(kind === 'coin' ? 0xffcc33 : 0xff4466, 0.6); this.loot.push({ t, x: z.x, z: z.z, kind, life: 12 }); } }
  levelUp() {
    if (!this.fns.upgrade) { sfx('level', 0.6); this.banner(`Level ${this.S.level}!`); return; }
    this.paused = true; sfx('level', 0.7); const all = [['power', '💥 Power', '+3 damage'], ['rate', '⚡ Fire rate', 'shoot 20% faster'], ['speed', '👟 Speed', 'run faster'], ['heal', '❤️ Heal', 'full health']]; const pick = all.sort(() => Math.random() - 0.5).slice(0, 3);
    const p = this.panel(`<h2>Level ${this.S.level}!</h2><p>Pick an upgrade</p><div class="ups">${pick.map(([id, n, d]) => `<button class="btn up" data-id="${id}"><b>${n}</b><small>${d}</small></button>`).join('')}</div>`);
    p.querySelectorAll('.up').forEach(b => b.onclick = () => { const s = this.call('upgrade', x => x, { ...this.S }, b.dataset.id); if (!s || typeof s !== 'object') { this.bad('upgrade', `upgrade should give back the stats object, got ${JSON.stringify(s)}`); return; } this.S = { ...this.S, ...s }; this.panel(''); this.paused = false; sfx('confirm', 0.6); });
  }
  end(win) { this.over = true; this.me.play(win ? 'cheer' : 'die', { once: !win }); const S = this.S; const best = Math.max(this.ctx.save.record || 0, S.score); this.ctx.save.record = best; this.ctx.persist(); if (win) sfx('holy', 0.8);
    const p = this.panel(`<h2>${win ? 'You survived the night!' : 'The horde got you'}</h2><p>${win ? 'All 10 waves cleared.' : `You fell on wave ${S.wave}.`}</p><p>Score: <b>${S.score}</b> · Best: <b>${best}</b> · Level ${S.level}</p><button class="btn gold again">New run</button>`); p.querySelector('.again').onclick = () => { this.panel(''); this.newGame(); }; }
}

export const ENGINES = { smack: Smack, parade: Parade, smash: Smash, dash: Dash, shift: Shift };
