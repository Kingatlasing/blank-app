// A scout explores the map by itself; scoutGoal sends it somewhere first.
import { World } from '../src/sim.js';
const W = new World({ seed: 3 }); const T = W.teams[0];
T.food = 500; console.log('train', W.train(0, 'scout'));
for (let i = 0; i < 30 * 30; i++) W.step(1 / 30);
const s = W.units.find(u => u.kind === 'scout' && u.team === 0); console.log('scout', !!s, s && s.x.toFixed(1), s && s.z.toFixed(1));
console.log('goal', W.scoutGoal(0, 100, 60));
for (let i = 0; i < 30 * 25; i++) W.step(1 / 30);
console.log('after goal', s.x.toFixed(1), s.z.toFixed(1), 'scoutTo', JSON.stringify(T.scoutTo));
for (let i = 0; i < 30 * 120; i++) W.step(1 / 30);
const seen = T.seenCells || []; console.log('cells seen', seen.filter(Boolean).length, 'of', seen.length, 'alive', !s.dead);
