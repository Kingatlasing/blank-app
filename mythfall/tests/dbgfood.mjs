import { World } from '../src/sim.js'; import { AI } from '../src/ai.js';
const W = new World({ seed: 3 }); const ais = [new AI(W, 0), new AI(W, 1)];
for (let i = 0; i < 30 * 600; i++) { for (const a of ais) a.update(1 / 30); W.step(1 / 30); W.events.length = 0; }
const T = W.teams[0]; console.log('food', T.food | 0, 'split', JSON.stringify(T.split));
for (const u of W.units.filter(u => u.team === 0 && u.kind === 'gatherer' && !u.dead)) console.log(u.id, u.job, u.buildId || '', u.fleeT > 0 ? 'flee' : '', u.node ? (u.node.isBuild ? 'farm' + u.node.id + ' w' + u.node.worker : JSON.stringify(u.node).slice(0, 40)) : 'nonode', 'carry', u.carry, u.carryType, 'pos', u.x | 0, u.z | 0);
console.log(W.builds.filter(b => b.team === 0 && b.kind === 'farm').map(b => b.id + (b.done ? '' : '?') + ' w' + b.worker).join(' '));
