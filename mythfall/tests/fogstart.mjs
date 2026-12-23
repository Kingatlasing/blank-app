import { World } from '../src/sim.js'; import { Fog } from '../src/fog.js';
const W = new World({ seed: 7 }); if (W.buildMatchMap) W.buildMatchMap();
const F = new Fog(W, 0); const et = W.builds.find(b => b.team === 1 && b.kind === 'temple'); const tw = W.builds.find(b => b.team === 1 && b.kind === 'tower');
console.log('shrines known:', W.shrines.map(s => F.isExp(s.x, s.z)).join(','), '| enemy temple known:', F.isExp(et.x, et.z), 'seen now:', F.isVis(et.x, et.z), '| enemy tower known:', F.isExp(tw.x, tw.z));
const eu = W.units.filter(u => u.team === 1); console.log('enemy units visible:', eu.filter(u => F.isVis(u.x, u.z)).length, 'of', eu.length);
