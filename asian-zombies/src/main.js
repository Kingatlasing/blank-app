import * as T from 'three';
import { Z, initLoaders, model, crowd, tex, all } from './assets.js';
import { Crowd } from './crowd.js';
import { MODELS, buildWorld, updateFlow, steer, clearLine, collide, rayWorld, reachable, sprites, HALF, CART } from './world.js';
import { Hands } from './hands.js';
import { Sound } from './sound.js';
import { createInput } from './input.js';

const $ = s => document.querySelector(s), clamp = (v, a, b) => Math.min(b, Math.max(a, v)), rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('az_' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('az_' + k, JSON.stringify(v)); } catch {} } };
const opt = Object.assign({ quality: 'auto', volume: .9, sens: 1, invert: false, assist: true, swear: true }, store.get('opt', {}));

// ---------- renderer ----------
const canvas = $('#c'), R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.5; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.autoClear = false;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(70, 1, .08, 160); cam.rotation.order = 'YXZ'; scene.add(cam);
const top = Math.min(devicePixelRatio || 1, 2.5), floor = top >= 2 ? 1.6 : Math.max(.85, top * .7); let ratio = opt.quality === 'fast' ? floor : top, slow = 0, good = 0;
function size() { const w = innerWidth, h = innerHeight; R.setPixelRatio(ratio); R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w / h < 1 ? 78 : 64; cam.updateProjectionMatrix(); }
addEventListener('resize', size); size();
// Auto quality: gives up a little sharpness only while the phone is really slow, and takes it back when it isn't.
function steady(dt) { if (opt.quality !== 'auto' || dt > .2) return; if (dt > 1 / 50) { slow += dt; good = 0; } else { slow = Math.max(0, slow - dt * .5); good += dt; } if (slow > 1.6 && ratio > floor) { ratio = Math.max(floor, ratio - .25); slow = 0; size(); } else if (good > 14 && ratio < top) { ratio = Math.min(top, ratio + .25); good = 0; size(); } }

const snd = new Sound(); snd.vol = opt.volume;
let input, hands, table, fx;
const crowds = {};

// ---------- zombies ----------
// pace: how fast each walk clip really moves, so feet don't slide.
const PACE = { shamble: .75, walk: 1.35, run: 3.9, lurch: 1.1, drag: .8, reach: 1.2, lope: 2.6, charge: 4.4 };
const KIND = {
  shambler: { hp: 95, v: [.9, 1.5], clip: ['shamble', 'drag', 'reach'], dmg: 11, coin: 4, max: 26 }, worker: { hp: 100, v: [1.2, 1.9], clip: ['walk', 'lurch', 'reach'], dmg: 11, coin: 4, max: 24 },
  nurse: { hp: 85, v: [2, 2.9], clip: ['lope'], dmg: 10, coin: 6, max: 14 }, doctor: { hp: 120, v: [1.3, 2.1], clip: ['walk', 'reach'], dmg: 13, coin: 6, max: 14 },
  skeleton: { hp: 60, v: [2.4, 3.3], clip: ['lope'], dmg: 8, coin: 5, max: 16 }, screamer: { hp: 70, v: [3.8, 4.5], clip: ['run'], dmg: 12, coin: 9, max: 8, cry: 'scream-1' },
  riot: { hp: 170, v: [1.3, 1.8], clip: ['walk'], dmg: 15, coin: 11, max: 8, armor: .5 }, mutant: { hp: 260, v: [1.5, 2.2], clip: ['walk', 'reach'], dmg: 18, coin: 14, max: 8, s: 1.12 },
  brute: { hp: 950, v: [1.7, 2.1], clip: ['walk'], dmg: 32, coin: 60, max: 4, s: 1.5, boss: true, cry: 'roar-1' },
};
const FROM = { shambler: 1, worker: 1, nurse: 2, skeleton: 3, doctor: 3, screamer: 4, riot: 6, mutant: 7 };
const WEIGHT = { shambler: 6, worker: 6, nurse: 4, skeleton: 3, doctor: 3, screamer: 2, riot: 2, mutant: 1.6 };
const zs = []; const LEVEL = { easy: { hp: .75, dmg: .6, n: .8 }, normal: { hp: 1, dmg: 1, n: 1 }, hard: { hp: 1.3, dmg: 1.45, n: 1.3 } };
const GATES = [[0, -50, 7, 4], [0, 50, 7, 4], [-35, 0, 3, 6], [35, 0, 3, 6]];
function spawn(kind) {
  if (!crowds[kind]) kind = pick(['shambler', 'worker']); const k = KIND[kind]; let x, z;
  for (let i = 0; i < 24; i++) { const g = pick(GATES); x = g[0] + rnd(-g[2], g[2]); z = g[1] + rnd(-g[3], g[3]); if (reachable(x, z) && Math.hypot(x - P.x, z - P.z) > 20) break; }
  const lv = LEVEL[G.level], clip = pick(k.clip.filter(c => crowds[kind].has(c))) || 'walk', hp = k.hp * lv.hp * (1 + (G.wave - 1) * .075), s = (k.s || 1) * rnd(.93, 1.06);
  zs.push({ kind, k, x, z, y: 0, yaw: Math.atan2(P.x - x, P.z - z), s, hp, max: hp, v: rnd(...k.v) * (1 + Math.min(G.wave, 15) * .012), move: clip, clip, t: rnd(0, 2), loop: true, mix: 1, pClip: clip, pT: 0, pLoop: true, hit: 0, seed: Math.random(), state: 'walk', cool: 0, say: rnd(0, 5), dir: { x: 0, z: 1 }, think: 0, head: new T.Vector3(), slow: 0, burn: 0 });
  if (k.boss) { note('Brute incoming', 'Aim for the head'); snd.play(k.cry, { v: 1 }); }
}
function play(z, clip, loop, rate = 1) { if (z.clip === clip && loop) { z.rate = rate; return; } z.pClip = z.clip; z.pT = z.t; z.pLoop = z.loop; z.mix = 0; z.clip = clip; z.t = 0; z.loop = loop; z.rate = rate; }
const heard = (x, z) => { const dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz); return { v: 1 / (1 + (d / 7) ** 2), pan: (dx * Math.cos(P.yaw) - dz * Math.sin(P.yaw)) / Math.max(d, 1) * .8 }; };
function moveZombies(dt) {
  for (let i = zs.length - 1; i >= 0; i--) {
    const z = zs[i], c = crowds[z.kind]; z.t += dt * (z.rate || 1); if (z.mix < 1) z.mix = Math.min(1, z.mix + dt * 6); z.hit = Math.max(0, z.hit - dt * 5);
    if (z.state === 'dead') { z.dead += dt; if (z.dead > 5) z.y -= dt * .35; if (z.dead > 7.5) zs.splice(i, 1); continue; }
    if (z.burn > 0) { z.burn -= dt; hurt(z, 28 * dt, false, true); if (Math.random() < dt * 9) puff(z.x + rnd(-.3, .3), rnd(.4, 1.5) * z.s, z.z + rnd(-.3, .3), 0xff7a20, .5, 1); if (z.state === 'dead') continue; }
    const dx = P.x - z.x, dz = P.z - z.z, d = Math.hypot(dx, dz), reach = .95 + .35 * z.s; z.cool -= dt; z.slow = Math.max(0, z.slow - dt); z.say -= dt;
    if (z.say < 0) { z.say = rnd(4, 9); const h = heard(z.x, z.z); snd.play(d < 9 ? ['z_snarl1', 'z_snarl2', 'z_snarl3'] : ['z_moan1', 'z_moan2', 'z_moan3', 'z_moan4', 'z_moan5', 'z_moan6'], { v: h.v * .75, pan: h.pan, rate: z.k.boss ? .7 : 1, vary: .14, gap: .35 }); }
    if (z.state === 'hit') { if (z.t >= z.until) { z.state = 'walk'; z.think = 0; } }
    if (z.state === 'attack') { const len = c.meta.clips[z.clip].dur; if (!z.struck && z.t >= len * .42) { z.struck = true; if (d < reach + .55 && P.y < 1.3) hitPlayer(z.k.dmg, z); } if (z.t >= len * .85) { z.state = 'walk'; z.cool = .25; } }
    if (z.state === 'walk') {
      if (d < reach && z.cool <= 0) { z.state = 'attack'; z.struck = false; play(z, c.has('claw') ? 'claw' : 'attack', false, c.has('claw') ? 1.15 : 1.9); }
      else {
        z.think -= dt; if (z.think < 0) { z.think = rnd(.12, .24); if (d < 14 && clearLine(z.x, z.z, P.x, P.z)) { z.dir.x = dx / d; z.dir.z = dz / d; } else steer(z.x, z.z, z.dir); }
        const v = d < reach * .9 ? 0 : z.v * (z.slow > 0 ? .45 : 1); let mx = z.dir.x * v, mz = z.dir.z * v;
        for (const o of zs) if (o !== z && o.state !== 'dead') { const ax = z.x - o.x, az = z.z - o.z, q = ax * ax + az * az, r = .36 * (z.s + o.s); if (q < r * r && q > 1e-5) { const l = Math.sqrt(q), f = (r - l) * 5; mx += ax / l * f; mz += az / l * f; } }
        const p = { x: z.x + mx * dt, z: z.z + mz * dt }; collide(p, .3 * z.s); z.x = p.x; z.z = p.z; play(z, z.move, true, clamp(z.v * (z.slow > 0 ? .45 : 1) / (PACE[z.move] || 1.3) / z.s, .5, 1.9));
      }
    }
    if (z.state !== 'hit') { const face = d < 6 ? Math.atan2(dx, dz) : Math.atan2(z.dir.x, z.dir.z); let a = face - z.yaw; a = Math.atan2(Math.sin(a), Math.cos(a)); z.yaw += a * Math.min(1, dt * 6); }
    // Keep bodies out of the camera.
    if (d < .62 * z.s && d > .01) { z.x -= dx / d * (.62 * z.s - d); z.z -= dz / d * (.62 * z.s - d); }
  }
}
function hurt(z, dmg, head, quiet) {
  if (z.state === 'dead') return; z.hp -= dmg; if (!quiet) { z.hit = 1; z.slow = .35; }
  if (z.hp <= 0) return kill(z, head);
  if (!quiet && !z.k.boss && dmg > z.max * .3 && z.state !== 'attack') { const c = crowds[z.kind]; if (c.has('lurch')) { z.state = 'hit'; play(z, 'lurch', false, 1.8); z.until = .5; } }
}
function kill(z, head) {
  z.state = 'dead'; z.dead = 0; play(z, 'dead', false, 1.7); G.kills++; if (head) G.heads++; const c = Math.round(z.k.coin * (head ? 1.5 : 1)); G.coins += c; G.score += c * 10;
  const h = heard(z.x, z.z); snd.play(['z_die1', 'z_die2'], { v: h.v * .9, pan: h.pan, rate: z.k.boss ? .65 : 1 });
  const r = Math.random(); if (z.k.boss) { drop('ammobox', z.x, z.z); drop('medkit', z.x + .8, z.z); } else if (r < .13) drop('ammobox', z.x, z.z); else if (r < .18 || (P.hp < 40 && r < .24)) drop('medkit', z.x, z.z);
  if (perks.chili && head) blast(z.x, 1, z.z, 2.6, 60 + 30 * perks.chili, z);
  hud();
}
function blast(x, y, z, r, dmg, except) { for (let i = 0; i < 12; i++) puff(x + rnd(-.6, .6), y + rnd(-.5, .6), z + rnd(-.6, .6), pick([0xff7a20, 0xffb040, 0xff3a10]), rnd(.8, 1.6), 1.4); const h = heard(x, z); snd.play('boom1', { v: h.v * .8, pan: h.pan, gap: .08 }); for (const o of [...zs]) { const d = Math.hypot(o.x - x, o.z - z); if (o !== except && o.state !== 'dead' && d < r) { o.burn = 1.6; hurt(o, dmg * (1 - d / r * .6), false); } } }

// ---------- bullets, particles, pickups ----------
const SHOTS = 28, shots = [], PUFF = 90, puffs = []; let bulletMesh, trailMesh, puffMesh; const O3 = new T.Object3D(), Y = new T.Vector3(0, 1, 0), v1 = new T.Vector3(), v2 = new T.Vector3(), v3 = new T.Vector3();
function buildFx() {
  fx = new T.Group(); scene.add(fx); bulletMesh = new T.InstancedMesh(Z.m.bullet.geo, Z.m.bullet.mat, SHOTS); trailMesh = new T.InstancedMesh(new T.CylinderGeometry(.012, .002, 1, 5, 1, true).translate(0, -.5, 0), new T.MeshBasicMaterial({ color: 0xffd28a, transparent: true, opacity: .75, blending: T.AdditiveBlending, depthWrite: false }), SHOTS);
  const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iP', new T.InstancedBufferAttribute(new Float32Array(PUFF * 4), 4)); g.setAttribute('iC', new T.InstancedBufferAttribute(new Float32Array(PUFF * 4), 4));
  puffMesh = new T.Mesh(g, new T.ShaderMaterial({ uniforms: { m: { value: Z.tex.smoke } }, transparent: true, depthWrite: false, vertexShader: 'attribute vec4 iP,iC; varying vec2 u; varying vec4 c; void main(){ u=position.xy+.5; c=iC; vec4 v=viewMatrix*vec4(iP.xyz,1.); v.xy+=position.xy*iP.w; gl_Position=projectionMatrix*v; }', fragmentShader: 'uniform sampler2D m; varying vec2 u; varying vec4 c; void main(){ vec4 t=texture2D(m,u); float a=max(t.a,0.)*c.a*smoothstep(.5,.2,length(u-.5)); gl_FragColor=vec4(c.rgb,a); }' }));
  bulletMesh.count = trailMesh.count = 0; g.instanceCount = 0; for (const m of [bulletMesh, trailMesh, puffMesh]) { m.frustumCulled = false; fx.add(m); } puffMesh.renderOrder = 6;
}
const col = new T.Color(); function puff(x, y, z, c, s, life, vy = .6) { if (puffs.length >= PUFF) puffs.shift(); col.set(c); puffs.push({ x, y, z, r: col.r, g: col.g, b: col.b, s, life, t: 0, vx: rnd(-.5, .5), vy: rnd(.2, 1) * vy, vz: rnd(-.5, .5) }); }
const blood = (x, y, z, n) => { for (let i = 0; i < n; i++) puff(x + rnd(-.1, .1), y + rnd(-.1, .1), z + rnd(-.1, .1), pick([0x4a0606, 0x6b0a08, 0x2e0404]), rnd(.25, .6), rnd(.35, .6), .4); };
const pickups = [], pickMesh = {}; function drop(kind, x, z) { const p = { x, z }; collide(p, .4); p.x = clamp(p.x, -HALF.x, HALF.x); p.z = clamp(p.z, -HALF.z, HALF.z); pickups.push({ kind, x: p.x, z: p.z, t: 0 }); if (pickups.length > 12) pickups.shift(); }
function buildPickups() { for (const [k, w] of [['ammobox', .55], ['medkit', .5]]) { const m = Z.m[k], im = new T.InstancedMesh(m.geo, m.mat.clone(), 12); im.material.emissive = new T.Color(k === 'medkit' ? 0x501010 : 0x2a3a10); im.count = 0; im.frustumCulled = false; const b = m.box; im.userData = { s: w / (b.max.x - b.min.x), y: -b.min.y, h: (b.max.y - b.min.y) }; scene.add(im); pickMesh[k] = im; } }
function movePickups(dt) {
  const n = { ammobox: 0, medkit: 0 };
  for (let i = pickups.length - 1; i >= 0; i--) { const p = pickups[i]; p.t += dt; if (Math.hypot(p.x - P.x, p.z - P.z) < 1.35) { if (p.kind === 'ammobox') { if (P.reserve >= maxReserve()) continue; P.reserve = Math.min(maxReserve(), P.reserve + 24); toast('+24 bullets'); snd.play('open_001', { v: .7 }); } else { if (P.hp >= P.maxHp) continue; P.hp = Math.min(P.maxHp, P.hp + 35); toast('+35 health'); snd.play('drink-1', { v: .8 }); } pickups.splice(i, 1); hud(); } else if (p.t > 45) pickups.splice(i, 1); }
  for (const p of pickups) { const m = pickMesh[p.kind], u = m.userData; O3.position.set(p.x, u.y * u.s + .16 + Math.sin(p.t * 2.4) * .06, p.z); O3.rotation.set(0, p.t * 1.1, 0); O3.scale.setScalar(u.s); O3.updateMatrix(); m.setMatrixAt(n[p.kind]++, O3.matrix); }
  for (const k in pickMesh) { pickMesh[k].count = n[k]; pickMesh[k].instanceMatrix.needsUpdate = true; }
}
// Closest approach of a flying bullet to a point, along this frame's step.
const near = (o, d, len, x, y, z) => { const t = clamp((x - o.x) * d.x + (y - o.y) * d.y + (z - o.z) * d.z, 0, len), a = o.x + d.x * t - x, b = o.y + d.y * t - y, c = o.z + d.z * t - z; return [Math.sqrt(a * a + b * b + c * c), t]; };
function hitTest(z, o, d, len) {
  crowds[z.kind].headPos(z, z.head); const hr = .19 * z.s, [hd, ht] = near(o, d, len, z.head.x, z.head.y, z.head.z); if (hd < hr) return { t: ht, head: true };
  let best = null; for (const [f, r] of [[.25, .2], [.5, .27], [.75, .31], [.98, .32]]) { const y = z.head.y * f * (f > .9 ? .86 : 1), k = f, [q, t] = near(o, d, len, z.x + (z.head.x - z.x) * k, y, z.z + (z.head.z - z.z) * k); if (q < r * z.s && (!best || t < best.t)) best = { t, head: false }; } return best;
}
const SPEED = 170; // metres a second, so it lands like a gunshot
let quiet = 5; // seconds until the character murmurs to themselves; every throw resets it
function murmur(dt) { if (G.shots > 5 && (quiet -= dt) < 0) { quiet = 7 + Math.random() * 6; snd.shout(opt.swear, true); } }
function fire() {
  const T0 = cycle(); hands.throwIt(T0); P.held = false; G.shots++; P.kick = 1; hands.nextT = T0;
  const n = 1 + perks.double; const from = cam.getWorldPosition(new T.Vector3()), tip = hands.tip(cam, new T.Vector3());
  for (let i = 0; i < n; i++) {
    const a = (i - (n - 1) / 2) * .028, d = new T.Vector3(Math.sin(a) * -1, 0, -Math.cos(a)).applyQuaternion(cam.quaternion).normalize(); if (i === 0 || n > 1) assist(from, d, n > 1 ? .6 : 1);
    if (shots.length < SHOTS) shots.push({ o: from.clone(), d, off: tip.clone().sub(from), t: 0, pierce: perks.pierce, hits: new Set(), wall: rayWorld(from, d, 90) });
  }
  // Every run starts with five ordinary gunshots, then the shouting takes over.
  if (G.shots <= 5) snd.play('gun_pistol2', { v: .5, rate: 1.25 }); else snd.shout(opt.swear); snd.play('whoosh-2', { v: .4, rate: 1.7 }); quiet = 5;
}
// Touch and controller aim gets a small pull toward a zombie already near the crosshair.
function assist(o, d, k) { if (!opt.assist || input.mode === 'mouse') return; let best = .045 * k, to = null; for (const z of zs) { if (z.state === 'dead') continue; crowds[z.kind].headPos(z, z.head); for (const f of [1, .72]) { v1.set(z.head.x, z.head.y * f, z.head.z).sub(o); const l = v1.length(); if (l > 45) continue; const a = v1.normalize().angleTo(d) * (f === 1 ? .8 : 1); if (a < best && rayWorld(o, v1, l) >= l - .3) { best = a; to = v1.clone(); } } } if (to) d.lerp(to, .85).normalize(); }
function moveShots(dt) {
  let n = 0;
  for (let i = shots.length - 1; i >= 0; i--) {
    const s = shots[i]; let step = Math.min(SPEED * dt, s.wall - s.t), end = s.t + step >= s.wall - .001; v1.copy(s.o).addScaledVector(s.d, s.t); let hits = [];
    for (const z of zs) if (z.state !== 'dead' && !s.hits.has(z)) { const h = hitTest(z, v1, s.d, step); if (h) hits.push([h, z]); } hits.sort((a, b) => a[0].t - b[0].t);
    for (const [h, z] of hits) { s.hits.add(z); const p = v2.copy(v1).addScaledVector(s.d, h.t), base = 55 * (1 + .25 * perks.heavy); let dmg = h.head ? base * 2.6 : base * (1 - (z.k.armor || 0)); blood(p.x, p.y, p.z, h.head ? 9 : 5); const w = heard(z.x, z.z); snd.play(h.head ? 'impactPunch_heavy_001' : ['flesh1', 'flesh2'], { v: Math.max(.35, w.v), pan: w.pan }); G.hits++; const alive = z.state !== 'dead'; hurt(z, dmg, h.head); mark(h.head, alive && z.state === 'dead'); if (s.pierce-- <= 0) { end = true; step = h.t; break; } }
    s.t += step; if (end) { if (s.t >= s.wall - .01 && s.wall < 89) { v2.copy(s.o).addScaledVector(s.d, s.t - .05); for (let k = 0; k < 3; k++) puff(v2.x, v2.y, v2.z, 0x8a8078, rnd(.2, .45), .5); } shots.splice(i, 1); continue; }
  }
  for (const s of shots) { const k = Math.exp(-s.t * .22); v1.copy(s.o).addScaledVector(s.d, s.t).addScaledVector(s.off, k); O3.position.copy(v1); O3.quaternion.setFromUnitVectors(Y, s.d); O3.scale.setScalar(.055); O3.updateMatrix(); bulletMesh.setMatrixAt(n, O3.matrix); O3.scale.set(1, Math.min(s.t, 5), 1); O3.updateMatrix(); trailMesh.setMatrixAt(n++, O3.matrix); }
  bulletMesh.count = trailMesh.count = n; bulletMesh.instanceMatrix.needsUpdate = trailMesh.instanceMatrix.needsUpdate = true;
  const a = puffMesh.geometry.attributes; let m = 0; for (let i = puffs.length - 1; i >= 0; i--) { const p = puffs[i]; p.t += dt; if (p.t > p.life) { puffs.splice(i, 1); continue; } p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; } for (const p of puffs) { const k = p.t / p.life; a.iP.array.set([p.x, p.y, p.z, p.s * (.5 + k)], m * 4); a.iC.array.set([p.r, p.g, p.b, (1 - k) * .9], m++ * 4); } puffMesh.geometry.instanceCount = m; a.iP.needsUpdate = a.iC.needsUpdate = true;
}

// ---------- player ----------
const P = { x: 0, y: 0, z: 4, yaw: 0, pitch: 0, vy: 0, hp: 100, maxHp: 100, bowl: 30, reserve: 90, held: true, kick: 0, step: 0, safe: 0, speed: 0 }, look = new T.Vector2();
const perks = {}; const PERKS = {
  quick: { n: 'Quick chopsticks', d: 'Grab and throw 15% faster', i: 'chopsticks', max: 5 }, double: { n: 'Double pinch', d: 'Throw one more bullet each time', i: 'bullet', max: 2 }, big: { n: 'Bigger bowl', d: '12 more bullets in the bowl', i: 'bowl', max: 4 }, heavy: { n: 'Heavy rounds', d: '25% more damage', i: 'ammo', max: 5 },
  pierce: { n: 'Sharp tips', d: 'Bullets pass through one more zombie', i: 'sniper', max: 3 }, chili: { n: 'Chili oil', d: 'Head shots burst into flames', i: 'molotov', max: 3 }, broth: { n: 'Hot broth', d: '25 more health, and heal to full', i: 'medkit', max: 4 }, shoes: { n: 'Running shoes', d: 'Move 10% faster', i: 'boots', max: 3 } };
const cycle = () => .62 * .85 ** perks.quick, bowlMax = () => 30 + 12 * perks.big, maxReserve = () => 150 + 30 * perks.big;
function hitPlayer(d, z) { if (G.mode !== 'play') return; P.hp -= d * LEVEL[G.level].dmg; P.safe = 0; P.hurt = 1; snd.play(['impactPunch_heavy_000', 'impactPunch_heavy_001'], { v: .9 }); let a = Math.atan2(z.x - P.x, z.z - P.z) - P.yaw; const e = $('#dir'); e.style.transform = `rotate(${Math.PI - a}rad)`; e.style.transition = 'none'; e.style.opacity = 1; requestAnimationFrame(() => requestAnimationFrame(() => { e.style.transition = 'opacity .9s'; e.style.opacity = 0; })); hud(); if (P.hp <= 0) { P.hp = 0; finish(false); } }
function refill() { if (hands.state === 'refill' || P.bowl >= bowlMax()) return false; if (P.reserve <= 0) { toast('No bullets left. Go to the noodle stand'); snd.play('error_004', { v: .5, gap: .6 }); return false; } hands.refill(); snd.play('shell_in', { v: .7 }); return true; }
function movePlayer(dt, s) {
  P.yaw += s.lookX * opt.sens; P.pitch = clamp(P.pitch + s.lookY * opt.sens, -1.35, 1.35); look.set(clamp(s.lookX, -.05, .05), clamp(-s.lookY, -.05, .05));
  const v = 4.3 * (s.sprint && s.moveY > .2 ? 1.5 : 1) * (1 + .1 * perks.shoes), sn = Math.sin(P.yaw), c = Math.cos(P.yaw), tx = (s.moveX * c - s.moveY * sn) * v, tz = (-s.moveX * sn - s.moveY * c) * v, k = 1 - Math.exp(-dt * (P.y > 0 ? 3 : 14));
  P.vx = (P.vx || 0) + (tx - (P.vx || 0)) * k; P.vz = (P.vz || 0) + (tz - (P.vz || 0)) * k; const p = { x: P.x + P.vx * dt, z: P.z + P.vz * dt };
  for (const z of zs) if (z.state !== 'dead') { const dx = p.x - z.x, dz = p.z - z.z, d = Math.hypot(dx, dz), r = .5 * z.s; if (d < r && d > .01) { p.x = z.x + dx / d * r; p.z = z.z + dz / d * r; } }
  collide(p, .42); if (Math.abs(p.x) > HALF.road - .4 && Math.abs(p.z) > HALF.cross - .4) { if (Math.abs(p.x) - HALF.road < Math.abs(p.z) - HALF.cross) p.x = Math.sign(p.x) * (HALF.road - .4); else p.z = Math.sign(p.z) * (HALF.cross - .4); } p.x = clamp(p.x, -HALF.x + .2, HALF.x - .2); p.z = clamp(p.z, -HALF.z + .2, HALF.z - .2);
  P.speed = Math.hypot(p.x - P.x, p.z - P.z) / Math.max(dt, .001); P.x = p.x; P.z = p.z;
  if (s.jumpPressed && P.y <= 0) { P.vy = 4.6; P.y = .001; } if (P.y > 0) { P.vy -= 13 * dt; P.y += P.vy * dt; if (P.y <= 0) { P.y = 0; snd.play('step2', { v: .4 }); } }
  P.step += P.speed * dt; if (P.step > 2.1 && P.y <= 0) { P.step = 0; snd.play(['step1', 'step2', 'step3', 'step4'], { v: .28, vary: .1 }); }
  P.safe += dt; if (P.safe > 6 && P.hp < P.maxHp) { P.hp = Math.min(P.maxHp, P.hp + dt * 4); G.dirty = true; }
  if (s.reloadPressed) refill(); const want = s.fire || s.firePressed;
  if (want && G.t > .25) { if (hands.canThrow) { fire(); hud(); } else if (!P.held && P.bowl <= 0 && hands.state !== 'refill' && P.reserve <= 0) refill(); }
  if (P.bowl <= 0 && !hands.loaded && hands.state !== 'refill' && hands.t > .5 && P.reserve > 0) refill();
  const atCart = Math.hypot(P.x - CART.x, P.z - CART.z) < 2.7, dry = P.reserve + P.bowl <= 0 && !hands.loaded, open = !G.cart || dry; const lab = atCart ? open ? 'Refill noodles' : null : null; input.setInteract(lab); $('#use').hidden = !atCart; if (atCart) $('#use').innerHTML = open ? `<b class="k"></b>Refill bullets and health` : 'More noodles next wave';
  if (atCart && open && s.interactPressed) { G.cart = true; P.reserve = maxReserve(); P.hp = Math.min(P.maxHp, P.hp + 40); toast('Bowl stocked up, +40 health'); snd.play('drink-1', { v: .9 }); snd.play('open_001', { v: .6 }); if (P.bowl < bowlMax()) refill(); hud(); }
}
function view(dt) {
  P.kick = Math.max(0, P.kick - dt * 7); P.hurt = Math.max(0, (P.hurt || 0) - dt * 2.2); const bob = P.y > 0 ? 0 : Math.min(P.speed / 6, 1) * .035;
  cam.position.set(P.x, 1.64 + P.y - Math.abs(Math.sin(hands.bob)) * bob, P.z); cam.rotation.set(P.pitch + P.kick * .012 + P.hurt * .02, P.yaw, P.hurt * .025 * Math.sin(P.hurt * 9)); cam.updateMatrixWorld();
  $('#pain').style.opacity = clamp(P.hurt * .8 + (P.hp < 35 && G.mode === 'play' ? .35 + Math.sin(performance.now() / 260) * .12 : 0), 0, 1);
}

// ---------- the run ----------
const G = { mode: 'menu', level: store.get('level', 'normal'), wave: 0, left: 0, coins: 0, kills: 0, heads: 0, score: 0, shots: 0, hits: 0, t: 0, dirty: false, swap: 0, cart: false, won: false };
const WIN = 10; let nextSpawn = 0, rest = 0, menuT = 0;
function start() {
  for (const k in PERKS) perks[k] = 0; zs.length = shots.length = puffs.length = pickups.length = 0; Object.assign(P, { x: 0, y: 0, z: 5, yaw: 0, pitch: 0, vx: 0, vz: 0, vy: 0, maxHp: 100, hp: 100, reserve: 90, bowl: 30, held: true, hurt: 0, safe: 0 }); Object.assign(G, { wave: 0, coins: 0, kills: 0, heads: 0, score: 0, shots: 0, hits: 0, t: 0, won: false, left: 0 });
  hands.state = 'ready'; hands.loaded = true; hands.t = 1; hands.setAmmo(1, 1); show(null); play1(); updateFlow(P.x, P.z); nextWave(); hud();
}
function play1() { G.mode = 'play'; G.swap = performance.now(); G.t = 0; document.body.classList.add('play'); input.setPlaying(true); snd.start(); last = performance.now(); }
function hold(mode) { G.mode = mode; G.swap = performance.now(); document.body.classList.remove('play'); input.setInteract(null); input.setPlaying(false); }
function nextWave() { G.wave++; G.cart = false; const lv = LEVEL[G.level]; G.left = Math.round((5 + G.wave * 2.6) * lv.n); G.bosses = G.wave % 5 === 0 ? Math.min(3, G.wave / 5) : 0; G.total = G.left + G.bosses; nextSpawn = 1.6; rest = 0; note(`Wave ${G.wave}`, G.wave === 1 ? 'Pick a bullet from the bowl. Throw it. Repeat.' : G.wave === WIN ? 'Last wave before dawn' : `${G.total} zombies`); snd.play('maximize_006', { v: .7 }); hud(); }
function runWave(dt) {
  const alive = zs.reduce((n, z) => n + (z.state !== 'dead'), 0); nextSpawn -= dt;
  if (nextSpawn < 0 && alive < Math.min(8 + G.wave * 1.5, 24) && G.left + G.bosses > 0) { if (G.bosses && G.left < G.total * .6) { G.bosses--; spawn('brute'); } else if (G.left > 0) { G.left--; const c = Object.keys(FROM).filter(k => FROM[k] <= G.wave && crowds[k]); let w = c.reduce((a, k) => a + WEIGHT[k], 0) * Math.random(); spawn(c.find(k => (w -= WEIGHT[k]) <= 0) || 'shambler'); } nextSpawn = rnd(.5, 1.5) / (1 + G.wave * .06); }
  if (G.left + G.bosses <= 0 && alive === 0) { rest += dt; if (rest > 1.6) { store.set('best', Math.max(store.get('best', 0), G.wave)); if (G.wave === WIN && !G.won) { G.won = true; finish(true); } else offer(); } }
  if (G.alive !== alive) { G.alive = alive; G.dirty = true; }
}
function offer() {
  hold('perk'); snd.play('confirmation_002', { v: .7 }); const c = Object.keys(PERKS).filter(k => perks[k] < PERKS[k].max), three = []; while (c.length && three.length < 3) three.push(c.splice(Math.random() * c.length | 0, 1)[0]); const box = $('#perks .cards'); box.innerHTML = ''; $('#perks h2').textContent = `Wave ${G.wave} cleared`;
  if (!three.length) { show(null); play1(); return nextWave(); }
  three.forEach((k, i) => { const p = PERKS[k], b = document.createElement('button'); b.className = 'card'; if (!i) b.setAttribute('data-default', ''); b.innerHTML = `<img src="assets/icons/${p.i}.webp" alt=""><span><b>${p.n}</b><small>${p.d}</small><i>${'●'.repeat(perks[k])}${'○'.repeat(p.max - perks[k])}</i></span>`; b.onclick = () => { perks[k]++; if (k === 'broth') { P.maxHp += 25; P.hp = P.maxHp; } if (k === 'big') P.reserve = Math.min(maxReserve(), P.reserve + 30); snd.play('confirmation_001', { v: .7 }); show(null); play1(); nextWave(); }; box.append(b); }); show('#perks');
}
function finish(won) {
  hold(won ? 'won' : 'over'); snd.play(won ? 'confirmation_002' : 'ground_slam-1', { v: .9 }); const best = store.get('score', 0), rec = G.score > best; if (rec) store.set('score', G.score); store.set('best', Math.max(store.get('best', 0), won ? G.wave : G.wave - 1));
  $('#end h2').textContent = won ? 'You made it to dawn' : 'The zombies got you'; $('#end .sum').innerHTML = [['Wave', G.wave], ['Zombies', G.kills], ['Head shots', G.heads], ['Accuracy', G.shots ? Math.min(100, Math.round(G.hits / (G.shots * (1 + perks.double)) * 100)) + '%' : '0%'], [rec ? 'Score, new best' : 'Score', G.score]].map(([a, b]) => `<div><b>${b}</b><span>${a}</span></div>`).join(''); $('#eGo').hidden = !won; $('#eGo').toggleAttribute('data-default', won); $('#eAgain').toggleAttribute('data-default', !won); show('#end');
}
function toMenu() { hold('menu'); zs.length = shots.length = puffs.length = pickups.length = 0; $('#mBest').textContent = store.get('best', 0) ? `Best: wave ${store.get('best', 0)}, score ${store.get('score', 0)}` : ''; show('#menu'); }
function pause() { if (G.mode !== 'play') return; hold('pause'); show('#paused'); }
function resume() { show(null); play1(); }

// ---------- screens and HUD ----------
const stack = []; let open = null;
function show(id) { document.querySelectorAll('.scr').forEach(e => e.hidden = true); open = id ? $(id) : null; if (open) { open.hidden = false; open.scrollTop = 0; } if (!id || id === '#menu' || id === '#paused') stack.length = 0; }
function go(id) { stack.push('#' + open.id); const s = [...stack]; show(id); stack.length = 0; stack.push(...s); }
function back() { const p = stack.pop(); const s = [...stack]; if (p) { show(p); stack.push(...s); } }
let tt; function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 1900); }
let nt; function note(a, b) { const e = $('#note'); e.innerHTML = `<b>${a}</b><span>${b}</span>`; e.classList.add('on'); clearTimeout(nt); nt = setTimeout(() => e.classList.remove('on'), 2600); }
let mt; function mark(head, dead) { const e = $('#mark'); e.className = (head ? 'head ' : '') + (dead ? 'dead ' : '') + 'on'; clearTimeout(mt); mt = setTimeout(() => e.className = '', 130); }
function hud() { $('#hp u').style.width = clamp(P.hp / P.maxHp, 0, 1) * 100 + '%'; $('#hp b').textContent = Math.ceil(P.hp); $('#ammo b').textContent = P.bowl; $('#ammo span').textContent = P.reserve; $('#ammo').classList.toggle('low', P.bowl < 6); $('#wave b').textContent = 'Wave ' + G.wave; $('#wave span').textContent = `${G.left + (G.bosses || 0) + (G.alive || 0)} left`; $('#score').textContent = G.score; hands?.setAmmo(P.bowl, bowlMax()); G.dirty = false; }

function wire() {
  const c = (id, f) => $(id).addEventListener('click', () => { snd.start(); snd.play('click_002', { v: .6 }); f(); });
  c('#mPlay', start); c('#mHow', () => go('#how')); c('#mSet', () => go('#set')); c('#mPad', () => input.openControllerPanel()); c('#mCred', () => go('#cred')); c('#pGo', resume); c('#pHow', () => go('#how')); c('#pSet', () => go('#set')); c('#pPad', () => input.openControllerPanel()); c('#pEnd', () => go('#sure')); c('#sYes', toMenu); c('#eGo', () => { show(null); offer(); }); c('#eAgain', start); c('#eMenu', toMenu);
  document.querySelectorAll('[data-back].bk').forEach(b => b.addEventListener('click', () => { snd.play('click_002', { v: .6 }); back(); }));
  const seg = (id, key, get, set) => { const paint = () => document.querySelectorAll(id + ' button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(get()))); document.querySelectorAll(id + ' button').forEach(b => b.addEventListener('click', () => { set(b.dataset.v); snd.play('click_002', { v: .5 }); paint(); })); paint(); }; const save = () => store.set('opt', opt);
  seg('#lvl', 0, () => G.level, v => { G.level = v; store.set('level', v); }); seg('#oQ', 0, () => opt.quality, v => { opt.quality = v; ratio = v === 'fast' ? floor : top; slow = good = 0; size(); save(); }); seg('#oW', 0, () => opt.swear ? 'on' : 'off', v => { opt.swear = v === 'on'; save(); }); seg('#oA', 0, () => opt.assist ? 'on' : 'off', v => { opt.assist = v === 'on'; save(); }); seg('#oI', 0, () => opt.invert ? 'on' : 'off', v => { opt.invert = v === 'on'; input.setInvertY(opt.invert); save(); });
  const rg = (id, k, f) => { const e = $(id); e.value = opt[k]; e.addEventListener('input', () => { opt[k] = +e.value; f?.(); save(); }); }; rg('#oV', 'volume', () => snd.volume(opt.volume)); rg('#oS', 'sens'); input.setInvertY(opt.invert);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) last = performance.now(); });
}

// ---------- loop ----------
let last = performance.now(), flowT = 0, ready = false;
function step(dt, s) {
  if (G.mode === 'play') { G.t += dt; flowT -= dt; if (flowT < 0) { flowT = .3; updateFlow(P.x, P.z); } movePlayer(dt, s); if (G.mode === 'play') { runWave(dt); moveZombies(dt); murmur(dt); } moveShots(dt); movePickups(dt); }
  else if (G.mode === 'menu') { menuT += dt; P.x = 0; P.z = 4 - Math.sin(menuT * .05) * 3; P.y = 0; P.yaw = Math.sin(menuT * .11) * .22; P.pitch = .02; P.speed = 0; P.hp = 100; look.set(0, 0); }
  hands.update(G.mode === 'play' || G.mode === 'menu' ? dt : 0, { more: P.bowl > 0, look, speed: G.mode === 'play' ? P.speed : 0, ground: P.y <= 0, aspect: cam.aspect }, e => { if (e === 'pick') { P.bowl--; P.held = true; snd.play('click_002', { v: .5, rate: 1.5 }); hud(); } if (e === 'full') { const n = Math.min(bowlMax() - P.bowl, P.reserve); P.bowl += n; P.reserve -= n; snd.play('mag_in', { v: .8 }); hud(); } });
}
function frame(now) {
  requestAnimationFrame(frame); const raw = (now - last) / 1000; last = now; if (!ready) return; const dt = clamp(raw, 0, .05); const s = input.update(dt);
  // Escape and the pause buttons work both ways; the short gap stops one press from doing both.
  if (s.pausePressed && now - G.swap > 350) { if (G.mode === 'play') pause(); else if (G.mode === 'pause' && open?.id === 'paused') resume(); }
  if (G.mode === 'play') steady(raw); step(dt, s);
  if (G.dirty) hud(); for (const k in crowds) crowds[k].begin(); for (const z of zs) crowds[z.kind].add(z); for (const k in crowds) crowds[k].end(); view(dt);
  R.clear(); R.render(scene, cam); if (G.mode !== 'over') { R.clearDepth(); R.render(hands.scene, hands.cam); }
}

// ---------- start up ----------
function addCrowd(k) { const c = crowds[k] = new Crowd(Z.crowd[k], KIND[k].max + 14); scene.add(c.mesh); }
function environment() { // a small neon-lit night sky, only used for reflections
  const s = new T.Scene(), add = (c, i, x, y, z, w, h) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i), side: 2 })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); }; s.background = new T.Color(0x11162a); add(0xffb070, 5, -5, 2, 1, 2.4, 1); add(0xff3a7a, 5, 5, 1.6, -2, 2.4, .8); add(0x3ad8d0, 4, 2, 2.4, 6, 3, .7); add(0xff5a2a, 5, -3, 1.4, -6, 3, .8); add(0xbfd0ff, 3, 0, 7, 0, 4, 4); const g = new T.PMREMGenerator(R), e = g.fromScene(s, .03).texture; g.dispose(); return e;
}
async function boot() {
  $('#load p').textContent = 'Boiling the noodles'; $('#load button').hidden = true; $('#load i').hidden = false;
  try {
    const M = [...MODELS, 'bowl', 'bullet', 'chopsticks', 'hand'], first = ['shambler', 'worker', 'nurse'];
    await all([...M.filter(m => !Z.m[m]).map(m => () => model(m)), ...first.filter(k => !Z.crowd[k]).map(k => () => crowd(k)), ...[['lot', 1], ['lotN', 0, 'lot_n.ktx2'], ['pave', 1], ['paveN', 0, 'pave_n.ktx2'], ['signs', 1, 'signs.webp'], ['smoke', 1, 'smoke.png']].filter(t => !Z.tex[t[0]]).map(t => () => tex(...t))], f => $('#load u').style.width = f * 100 + '%');
    const env = environment(); scene.environment = env; scene.environmentIntensity = .38; ({ table } = buildWorld(scene)); hands = new Hands(env); buildFx(); buildPickups(); first.forEach(addCrowd);
    // A real bowl sits on the stand's counter.
    const b = new T.Mesh(Z.m.bowl.geo, Z.m.bowl.mat); for (const o of [-.75, .05, .8]) { const q = b.clone(); q.scale.setScalar(.17); q.position.set(CART.x - .2, table.top - Z.m.bowl.box.min.y * .17, CART.z + o); q.rotation.y = o * 4; scene.add(q); }
    scene.add(sprites([[CART.x - .2, 2.7, CART.z, 0xffb060, 2.6, .5]]));
    input = createInput({ canvas, parent: document.body, menuRoot: () => open }); wire(); hands.setAmmo(30, 30); size();
    P.yaw = 0; view(0); zs.push(); R.compile(scene, cam); ready = true; last = performance.now(); $('#load').classList.add('gone'); toMenu();
    // The rarer zombies arrive while you play the first waves.
    (async () => { for (const k of ['skeleton', 'doctor', 'brute', 'screamer', 'riot', 'mutant']) try { await crowd(k); addCrowd(k); } catch (e) { console.warn('skipped', k); } G.loaded = true; })();
  } catch (e) { console.error(e); $('#load p').textContent = 'The download stopped. Check your connection.'; $('#load i').hidden = true; $('#load button').hidden = false; }
}
$('#load button').addEventListener('click', boot); canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); location.reload(); });
initLoaders(R); requestAnimationFrame(frame); boot();
if (new URLSearchParams(location.search).has('dev')) window.__az = { snd, opt, step, view, cycle, bowlMax, maxReserve, pickups, P, G, zs, perks, hands: () => hands, spawn, start, pause, offer, finish, cam, R, scene, crowds, drop, get input() { return input; }, get ratio() { return ratio; } };
