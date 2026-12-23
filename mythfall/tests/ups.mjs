// Upgrades: research at the right building, effects apply; walls sit side by side; archer towers shoot.
import { World } from '../src/sim.js';
import { AI } from '../src/ai.js';
const W = new World({ seed: 4 }); const T = W.teams[0]; Object.assign(T, { food: 5000, wood: 5000, gold: 5000, favor: 500 });
const tm = T.temple; console.log('handaxe at temple', W.research(0, tm.id, 'handaxe'), 'again', W.research(0, tm.id, 'pickaxe'));
const h = T.home; const s = h.x < W.W / 2 ? 1 : -1;
const bar = W.addBuild(0, 'barracks', h.x + 12 * s, h.z + 8, true); console.log('bronze at temple ->', W.research(0, tm.id, 'bronzew'));
console.log('bronze at barracks', W.research(0, bar.id, 'bronzew')); const hop = W.spawn(0, 'hoplite', h.x + 5 * s, h.z); const a0 = W.stat(hop, 'atk');
for (let i = 0; i < 30 * 40; i++) W.step(1 / 30);
console.log('ups', Object.keys(T.ups).join(','), 'hoplite atk', a0.toFixed(1), '->', W.stat(hop, 'atk').toFixed(1), 'wood mul', W.gMul(0, 'wood'));
console.log('iron needs bronze armor?', W.research(0, bar.id, 'irona'));
let p = 0; for (let k = 0; k < 4; k++) { const e = W.placeBuild(0, 'wall', h.x + 14 * s, h.z - 12 + k * 2.3); if (!e) p++; else console.log('wall err', e); } console.log('walls placed', p);
const ar = W.addBuild(0, 'archer', h.x + 16 * s, h.z, true); const foe = W.spawn(1, 'hoplite', ar.x + 6 * s, ar.z); foe.hp = 1000; foe.maxhp = 1000;
const ev = []; for (let i = 0; i < 30 * 3; i++) { W.step(1 / 30); ev.push(...W.events.filter(e => e.type === 'shot' && e.k === 'arrow')); }
console.log('arrows shot in 3s', ev.length, 'foe hp', Math.round(foe.hp));
