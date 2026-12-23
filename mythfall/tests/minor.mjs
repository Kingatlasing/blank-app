import { World } from '../src/sim.js'; import { AI } from '../src/ai.js';
const W = new World({ seed: 5, gods: ['sea', 'hollow'] }); const T = W.teams[0]; Object.assign(T, { food: 9000, gold: 9000, favor: 900 });
console.log('powers', W.powersOf(0)); console.log(W.ageUp(0, 'ardan')); for (let i = 0; i < 30 * 35; i++) W.step(1 / 30); console.log('age', T.age, 'minors', T.minors, 'powers', W.powersOf(0), 'wood gather', T.mod.gather.wood);
console.log(W.ageUp(0, 'leviath')); for (let i = 0; i < 30 * 65; i++) W.step(1 / 30); console.log('age', T.age, 'powers', W.powersOf(0), W.cast(0, 'vines', T.home.x + 10, T.home.z));
const W2 = new World({ seed: 7, gods: ['storm', 'hollow'] }); const a = [new AI(W2, 0, 'hard'), new AI(W2, 1, 'hard')]; for (let i = 0; i < 30 * 900 && !W2.over; i++) { a[0].update(1 / 30); a[1].update(1 / 30); W2.step(1 / 30); } console.log('AI ages', W2.teams.map(t => [t.age, t.minors, t.powersCast]));
