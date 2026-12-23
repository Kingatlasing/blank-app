import { World } from '../src/sim.js';
const W = new World({ seed: 4 }); const T = W.teams[0]; Object.assign(T, { food: 5000, wood: 5000, gold: 5000, favor: 500 }); const h = T.home, s = h.x < W.W / 2 ? 1 : -1;
const w1 = W.addBuild(0, 'wall', h.x + 12 * s, h.z + 12, true); console.log('wood wall hp', w1.maxhp);
console.log('fort before stone:', W.research(0, w1.id, 'fortwall')); console.log('stone:', W.research(0, w1.id, 'stonewall'));
for (let i = 0; i < 30 * 26; i++) W.step(1 / 30); console.log('after stone hp', w1.maxhp, 'tier', T.mod.wall);
const w2 = W.addBuild(0, 'wall', h.x + 12 * s, h.z + 14.3, true); console.log('new wall hp', w2.maxhp);
T.age = 2; console.log('fort:', W.research(0, w1.id, 'fortwall')); for (let i = 0; i < 30 * 36; i++) W.step(1 / 30); console.log('after fort hp', w1.maxhp, w2.maxhp, 'tier', T.mod.wall);
