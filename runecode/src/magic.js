// SCENE MAGIC: code that builds and animates a 3D world. The world is plain data (so it can be checked without graphics);
// the view mirrors it with real models every frame.
import { compile, CodeError, friendlyRuntime, guardCall, lint, analyse } from './runner.js';
import { SPAWNABLE, kindOf } from './assets.js';

export class World {
  constructor() { this.things = []; this.frameFns = []; this.tapFns = []; this.time = 0; this.out = []; this.skyName = null; this.G = null; this.error = null; }
  api() {
    const W = this;
    const spawn = (kind, x = 0, z = 0) => {
      if (typeof kind !== 'string' || !SPAWNABLE.includes(kind)) throw new CodeError(`I don't know how to spawn ${JSON.stringify(kind)}. Try one of: ${SPAWNABLE.slice(0, 14).join(', ')}...`, W.G && W.G.l);
      if (typeof x !== 'number' || typeof z !== 'number' || !isFinite(x) || !isFinite(z)) throw new CodeError('spawn needs numbers for x and z, like spawn("tree", 2, -3)', W.G && W.G.l);
      if (W.things.length >= 400) throw new CodeError('That\'s a lot of things! The world holds up to 400.', W.G && W.G.l);
      const t = { kind, x, y: 0, z, turn: 0, size: 1, anim: 'idle', speech: null, gone: false, id: W.things.length,
        play(name) { t.anim = String(name); return t; }, say(text) { t.speech = String(text).slice(0, 40); t.speechT = 2.5; return t; },
        remove() { t.gone = true; }, forward(d) { const a = t.turn * Math.PI / 180; t.x += Math.sin(a) * d; t.z += Math.cos(a) * d; return t; },
        distanceTo(o) { return Math.hypot(o.x - t.x, o.z - t.z); }, turnToward(o) { t.turn = Math.atan2(o.x - t.x, o.z - t.z) * 180 / Math.PI; return t; } };
      W.things.push(t); return t;
    };
    const log = (...a) => W.out.push(a.map(v => typeof v === 'string' ? v : (typeof v === 'number' ? +v.toFixed(3) : JSON.stringify(v))).join(' '));
    return {
      spawn, onFrame: f => { if (typeof f !== 'function') throw new CodeError('onFrame needs a function, like onFrame((dt, time) => { ... })', W.G && W.G.l); W.frameFns.push(f); },
      onTap: f => { if (typeof f !== 'function') throw new CodeError('onTap needs a function, like onTap((x, z) => { ... })', W.G && W.G.l); W.tapFns.push(f); },
      random: (a = 0, b = 1) => a + Math.random() * (b - a), sky: name => { W.skyName = String(name); }, console: { log, info: log, warn: log, error: log }, print: log,
      get things() { return W.things.filter(t => !t.gone); },
    };
  }
  run(code) {
    const api = this.api(); const names = ['spawn', 'onFrame', 'onTap', 'random', 'sky', 'console', 'print'];
    const c = compile(code, names); if (c.error) { this.error = c.error; return this; } const l = lint(c.ast); if (l) { this.error = l; return this; }
    this.G = c.G; this.ast = c.ast;
    try { c.run([api.spawn, api.onFrame, api.onTap, api.random, api.sky, api.console, api.print]); }
    catch (e) { this.error = e instanceof CodeError ? e : new CodeError(friendlyRuntime(e), c.G.l); }
    return this;
  }
  step(dt) { if (this.error) return; this.time += dt; for (const t of this.things) if (t.speechT > 0) t.speechT -= dt; for (const f of this.frameFns) { try { guardCall(this.G, f, [dt, this.time]); } catch (e) { this.error = e instanceof CodeError ? e : new CodeError(friendlyRuntime(e), this.G.l); return; } } }
  tap(x, z) { if (this.error) return; for (const f of this.tapFns) { try { guardCall(this.G, f, [x, z]); } catch (e) { this.error = e instanceof CodeError ? e : new CodeError(friendlyRuntime(e), this.G.l); return; } } }
  live() { return this.things.filter(t => !t.gone); }
  of(kind) { return this.live().filter(t => t.kind === kind); }
}

const near = (a, b, e = 0.35) => Math.abs(a - b) <= e;
const ex = (title, text, example) => ({ title, text, example });
const sample = (W, secs) => { const snaps = []; for (let f = 1; f <= Math.round(secs * 60); f++) { W.step(1 / 60); if (f % 15 === 0) snaps.push(W.live().map(o => ({ kind: o.kind, x: o.x, y: o.y, z: o.z, turn: o.turn, anim: o.anim }))); if (W.error) break; } return snaps; };

export const MAGIC = [
  { id: 'm1', title: 'World Builder', blurb: 'spawn, loops, positions', lessons: [
    { id: 'm1.1', title: 'Let There Be Trees', concept: ex('spawn', '<code>spawn(kind, x, z)</code> puts a model into the world and gives it back. <b>x</b> moves it left/right, <b>z</b> moves it toward/away from you. The middle of the world is 0, 0.<br><br>Tap the ground to see the x and z of any spot.', 'spawn("tree", 0, 0);\nspawn("deer", 2, 1);'),
      goal: 'Spawn a tree at 0, 0 and a deer at 3, 2.', starter: 'spawn("tree", 0, 0);\n', solution: 'spawn("tree", 0, 0);\nspawn("deer", 3, 2);', tests: [['A tree at 0, 0', W => W.of('tree').some(t => near(t.x, 0) && near(t.z, 0))], ['A deer at 3, 2', W => W.of('deer').some(t => near(t.x, 3) && near(t.z, 2))]], hints: ['Copy the first line and change it.', 'spawn("deer", 3, 2);', ''] },
    { id: 'm1.2', title: 'Tree Line', concept: ex('Loops place many things', 'Use the loop counter to change the position each time. <code>i * 2</code> spaces them 2 apart.', 'for (let i = 0; i < 5; i++) {\n  spawn("tree", i * 2, 0);\n}'),
      goal: 'Plant 8 trees in a row along z = 0, spaced 2 apart, starting at x = -7.', starter: 'for (let i = 0; i < 8; i++) {\n  \n}\n', solution: 'for (let i = 0; i < 8; i++) {\n  spawn("tree", -7 + i * 2, 0);\n}', tests: [['8 trees', W => W.of('tree').length === 8], ['All on z = 0', W => W.of('tree').every(t => near(t.z, 0))], ['From x = -7 to 7, 2 apart', W => { const xs = W.of('tree').map(t => t.x).sort((a, b) => a - b); return xs.length === 8 && xs.every((x, i) => near(x, -7 + i * 2, 0.05)); }]], needs: [['ForStatement', 'Use a for loop.']], hints: ['x should be -7, -5, -3 ... 7.', 'That is -7 + i * 2.', 'spawn("tree", -7 + i * 2, 0);'] },
    { id: 'm1.3', title: 'Crystal Garden', concept: ex('Nested loops make grids', 'A loop inside a loop covers rows AND columns.', 'for (let row = 0; row < 3; row++) {\n  for (let col = 0; col < 3; col++) {\n    spawn("crystal", col * 2, row * 2);\n  }\n}'),
      goal: 'Make a 4 by 4 grid of crystals, 2 apart, from -3 to 3 on both x and z.', starter: '', solution: 'for (let r = 0; r < 4; r++) {\n  for (let c = 0; c < 4; c++) {\n    spawn("crystal", -3 + c * 2, -3 + r * 2);\n  }\n}', tests: [['16 crystals', W => W.of('crystal').length === 16], ['A neat 4 x 4 grid from -3 to 3', W => { const s = new Set(W.of('crystal').map(t => Math.round(t.x) + ',' + Math.round(t.z))); for (const a of [-3, -1, 1, 3]) for (const b of [-3, -1, 1, 3]) if (!s.has(a + ',' + b)) return false; return true; }]], hints: ['Two loops, both counting 0 to 3.', 'Position is -3 + counter * 2.', ''] },
    { id: 'm1.4', title: 'Wild Forest', concept: ex('Random numbers', '<code>random(a, b)</code> gives a random number between a and b. Every run is different!', 'spawn("tree", random(-10, 10), random(-10, 10));'),
      goal: 'Scatter 30 trees at random spots between -10 and 10.', starter: '', solution: 'for (let i = 0; i < 30; i++) {\n  spawn("tree", random(-10, 10), random(-10, 10));\n}', tests: [['30 trees', W => W.of('tree').length === 30], ['Spread out between -10 and 10', W => { const t = W.of('tree'); return t.length > 1 && t.every(o => Math.abs(o.x) <= 10.01 && Math.abs(o.z) <= 10.01) && (Math.max(...t.map(o => o.x)) - Math.min(...t.map(o => o.x))) > 8; }]], needs: [['call:random', 'Use random().']], hints: ['Loop 30 times.', 'Use random(-10, 10) for both x and z.', ''] },
    { id: 'm1.5', title: 'Growing Gems', concept: ex('Properties', 'spawn gives back the thing. Store it in a variable to change its <b>size</b>, <b>turn</b> (degrees) or <b>y</b> (height).', 'const c = spawn("crystal", 0, 0);\nc.size = 2;\nc.turn = 45;'),
      goal: 'Make a row of 6 crystals (x = 0, 2, 4...) that each get bigger: size 0.5, 1, 1.5, 2, 2.5, 3.', starter: 'for (let i = 0; i < 6; i++) {\n  const c = spawn("crystal", i * 2, 0);\n  \n}\n', solution: 'for (let i = 0; i < 6; i++) {\n  const c = spawn("crystal", i * 2, 0);\n  c.size = 0.5 + i * 0.5;\n}', tests: [['6 crystals', W => W.of('crystal').length === 6], ['Sizes 0.5, 1 ... 3', W => { const c = W.of('crystal').sort((a, b) => a.x - b.x); return c.length === 6 && c.every((o, i) => near(o.size, 0.5 + i * 0.5, 0.01)); }]], hints: ['Set c.size inside the loop.', 'size = 0.5 + i * 0.5', ''] },
    { id: 'm1.6', title: 'Stone Circle', concept: ex('Circles with Math', 'Points on a circle use <code>Math.cos</code> and <code>Math.sin</code>. For angle a (in radians) and radius r: x = cos(a) × r, z = sin(a) × r. A full circle is <code>Math.PI * 2</code>.', 'const a = Math.PI / 2;\nspawn("rock", Math.cos(a) * 5, Math.sin(a) * 5);'),
      goal: 'Place 12 boulders in a circle of radius 5 around the middle.', starter: 'for (let i = 0; i < 12; i++) {\n  const a = i / 12 * Math.PI * 2;\n  \n}\n', solution: 'for (let i = 0; i < 12; i++) {\n  const a = i / 12 * Math.PI * 2;\n  spawn("boulder", Math.cos(a) * 5, Math.sin(a) * 5);\n}', tests: [['12 boulders', W => W.of('boulder').length === 12], ['All 5 away from the middle', W => W.of('boulder').every(t => near(Math.hypot(t.x, t.z), 5, 0.2))], ['Spread all the way round', W => { const b = W.of('boulder'); const qs = new Set(b.map(t => (t.x >= 0 ? 1 : 0) + (t.z >= 0 ? 2 : 0))); return qs.size === 4; }]], hints: ['Use the angle a from the starter.', 'x = Math.cos(a) * 5, z = Math.sin(a) * 5', 'spawn("boulder", Math.cos(a) * 5, Math.sin(a) * 5);'] },
  ] },
  { id: 'm2', title: 'Living World', blurb: 'animation and taps', lessons: [
    { id: 'm2.1', title: 'Deer Walk', concept: ex('onFrame', '<code>onFrame</code> runs your function every frame (about 60 times a second). <b>dt</b> is the seconds since the last frame, so <code>x += 2 * dt</code> means "2 tiles per second".', 'const d = spawn("deer", 0, -6);\nd.play("walk");\nonFrame((dt, time) => {\n  d.z += 2 * dt;\n});'),
      goal: 'Make a deer walk forward (z goes up) at 2 tiles per second, playing its "walk" animation.', starter: 'const deer = spawn("deer", 0, -6);\n\nonFrame((dt, time) => {\n  \n});\n', solution: 'const deer = spawn("deer", 0, -6);\ndeer.play("walk");\nonFrame((dt, time) => {\n  deer.z += 2 * dt;\n});', simSecs: 3, tests: [['The deer moves about 6 tiles in 3 seconds', (W, S) => { const d = S[S.length - 1].find(o => o.kind === 'deer'); return d && near(d.z, 0, 0.6); }], ['It plays "walk"', (W) => W.of('deer').some(d => d.anim === 'walk')]], hints: ['Inside onFrame: deer.z += 2 * dt;', 'Call deer.play("walk"); once, outside onFrame.', ''] },
    { id: 'm2.2', title: 'Spinning Crystal', concept: ex('Changing turn', '<b>turn</b> is in degrees: 360 is all the way round.', 'onFrame((dt) => {\n  c.turn += 90 * dt;\n});'),
      goal: 'Spin a crystal at 180 degrees per second.', starter: 'const c = spawn("crystal", 0, 0);\nc.size = 3;\n', solution: 'const c = spawn("crystal", 0, 0);\nc.size = 3;\nonFrame((dt) => {\n  c.turn += 180 * dt;\n});', simSecs: 2, tests: [['Turns about 360 degrees in 2 seconds', (W, S) => { const c = S[S.length - 1].find(o => o.kind === 'crystal'); return c && near(c.turn, 360, 25); }]], needs: [['call:onFrame', 'Use onFrame.']], hints: ['Add an onFrame.', 'c.turn += 180 * dt;', ''] },
    { id: 'm2.3', title: 'Orbit', concept: ex('Time in a circle', 'Use <b>time</b> (seconds since start) as the angle: the thing goes round and round.', 'onFrame((dt, time) => {\n  gem.x = Math.cos(time) * 3;\n  gem.z = Math.sin(time) * 3;\n});'),
      goal: 'Make a bee orbit the tower at radius 4.', starter: 'spawn("tower", 0, 0);\nconst bee = spawn("bee", 4, 0);\n', solution: 'spawn("tower", 0, 0);\nconst bee = spawn("bee", 4, 0);\nonFrame((dt, time) => {\n  bee.x = Math.cos(time) * 4;\n  bee.z = Math.sin(time) * 4;\n});', simSecs: 4, tests: [['Always 4 from the tower', (W, S) => S.every(s => { const b = s.find(o => o.kind === 'bee'); return b && near(Math.hypot(b.x, b.z), 4, 0.15); })], ['Goes round', (W, S) => { const qs = new Set(S.map(s => { const b = s.find(o => o.kind === 'bee'); return (b.x >= 0 ? 1 : 0) + (b.z >= 0 ? 2 : 0); })); return qs.size >= 3; }]], hints: ['Set bee.x and bee.z each frame.', 'Use Math.cos(time) * 4 and Math.sin(time) * 4.', ''] },
    { id: 'm2.4', title: 'Bouncy Slime', concept: ex('Up and down', '<b>y</b> is height. <code>Math.abs(Math.sin(t))</code> goes 0 → 1 → 0 again and again, like a bounce.', 'slime.y = Math.abs(Math.sin(time * 3)) * 2;'),
      goal: 'Make the slime bounce between the ground and height 2.', starter: 'const slime = spawn("slime", 0, 0);\nslime.size = 2;\n', solution: 'const slime = spawn("slime", 0, 0);\nslime.size = 2;\nonFrame((dt, time) => {\n  slime.y = Math.abs(Math.sin(time * 3)) * 2;\n});', simSecs: 3, tests: [['Goes up near 2', (W, S) => Math.max(...S.map(s => s[0].y)) > 1.7], ['Comes back down to the ground', (W, S) => Math.min(...S.map(s => s[0].y)) < 0.3], ['Never below the ground', (W, S) => Math.min(...S.map(s => s[0].y)) >= -0.01]], hints: ['Change slime.y inside onFrame.', 'Math.abs(Math.sin(time * 3)) * 2', ''] },
    { id: 'm2.5', title: 'Dragon Chase', concept: ex('Moving toward something', 'To chase, face the target and step forward. <code>a.turnToward(b)</code> turns a to face b, and <code>a.forward(d)</code> moves it d tiles the way it faces. <code>a.distanceTo(b)</code> measures the gap.', 'dragon.turnToward(deer);\ndragon.forward(3 * dt);'),
      goal: 'The deer runs in a circle. Make the dragon chase it at 3 tiles per second.', starter: 'const deer = spawn("deer", 6, 0);\ndeer.play("run");\nconst dragon = spawn("dragon", -8, -8);\nonFrame((dt, time) => {\n  deer.x = Math.cos(time * 0.5) * 6;\n  deer.z = Math.sin(time * 0.5) * 6;\n  deer.turn = -time * 0.5 * 57.3;\n  \n});\n', solution: 'const deer = spawn("deer", 6, 0);\ndeer.play("run");\nconst dragon = spawn("dragon", -8, -8);\nonFrame((dt, time) => {\n  deer.x = Math.cos(time * 0.5) * 6;\n  deer.z = Math.sin(time * 0.5) * 6;\n  deer.turn = -time * 0.5 * 57.3;\n  dragon.turnToward(deer);\n  dragon.forward(3 * dt);\n});', simSecs: 6, tests: [['The dragon gets close to the deer', (W, S) => { const s = S[S.length - 1]; const d = s.find(o => o.kind === 'dragon'), e = s.find(o => o.kind === 'deer'); return Math.hypot(d.x - e.x, d.z - e.z) < 5; }], ['The dragon keeps moving', (W, S) => { const a = S[0].find(o => o.kind === 'dragon'), b = S[S.length - 1].find(o => o.kind === 'dragon'); return Math.hypot(a.x - b.x, a.z - b.z) > 6; }]], hints: ['Inside onFrame, after the deer moves.', 'dragon.turnToward(deer);', 'dragon.forward(3 * dt);'] },
    { id: 'm2.6', title: 'Tap to Plant', concept: ex('Events', '<code>onTap</code> runs your function whenever you tap the ground, with the x and z of the tap. Code that waits for something to happen is called an <b>event handler</b>.', 'onTap((x, z) => {\n  spawn("tree", x, z);\n});'),
      goal: 'Plant a pine wherever the ground is tapped. (The check taps 3 times.)', starter: 'onTap((x, z) => {\n  \n});\n', solution: 'onTap((x, z) => {\n  spawn("pine", x, z);\n});', taps: [[1, 2], [-3, 0], [4, -4]], tests: [['A pine at each tap', W => [[1, 2], [-3, 0], [4, -4]].every(([x, z]) => W.of('pine').some(t => near(t.x, x) && near(t.z, z)))]], hints: ['spawn a "pine" inside the function.', 'Use the x and z it gives you.', 'spawn("pine", x, z);'] },
    { id: 'm2.7', title: 'Playground', free: true, concept: ex('Free play', 'No rules here: build anything! Try <code>sky("night")</code>, <code>sky("sunset")</code>, <code>sky("snow")</code> or <code>sky("desert")</code>. Things you can spawn: ' + SPAWNABLE.join(', ') + '. Animations to try with play(): walk, run, attack, jump, dance, cheer, die.', 'sky("sunset");\nfor (let i = 0; i < 20; i++) {\n  const d = spawn("deer", random(-8, 8), random(-8, 8));\n  d.play("run");\n}'),
      goal: 'Build anything you like. Run it to finish.', starter: 'sky("sunset");\n', solution: 'sky("night");\nspawn("campfire", 0, 0);', tests: [], hints: ['Try a loop of random monsters.', 'Use onFrame to animate them.', 'Use onTap to add things where you tap.'] },
  ] },
];
for (const ch of MAGIC) for (const L of ch.lessons) L.kind = 'magic';

export function judgeMagic(L, code) {
  const W = new World().run(code); if (W.error) return { error: W.error, world: W, results: [] };
  let snaps = []; if (L.simSecs) snaps = sample(W, L.simSecs); if (L.taps) for (const [x, z] of L.taps) W.tap(x, z);
  if (W.error) return { error: W.error, world: W, results: [] };
  const results = L.tests.map(([label, f]) => { let ok = false; try { ok = !!f(W, snaps); } catch (e) { ok = false; } return { ok, label }; });
  let soft = null; if (results.every(r => r.ok) && L.needs) { const a = analyse(W.ast); for (const [need, msg] of L.needs) if (!(Array.isArray(need) ? need.some(n => a.used.has(n)) : a.used.has(need))) { soft = msg; break; } }
  return { world: W, results, ok: results.every(r => r.ok) && !soft, soft, out: W.out };
}
export { kindOf };
