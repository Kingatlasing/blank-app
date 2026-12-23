import { World } from '../src/sim.js';
const W = new World({ seed: 4 }); W.teams[0].auto = false; const st = (n) => { for (let i = 0; i < 30 * n; i++) W.step(1 / 30); };
const vs = () => W.units.filter(u => u.team === 0 && u.kind === 'gatherer' && !u.dead);
const ids = vs().map(u => u.id);
console.log('assign hunt', W.assign(0, ids.slice(0, 2), 'hunt'), 'pray', W.assign(0, ids.slice(2, 3), 'favor'), 'wood', W.shiftWorker(0, 'wood'));
const T = W.teams[0]; const f0 = T.favor, food0 = T.food;
st(60); console.log('jobs', vs().map(u => u.job).join(','), 'favor +', (T.favor - f0).toFixed(1), 'food', T.food | 0, 'deer dead', W.units.filter(u => u.prey && u.dead).length, 'meat left', W.units.filter(u => u.prey && u.dead).map(u => u.meat).join(','));
console.log('bell', W.ringBell(0)); st(15); console.log('inside', vs().filter(u => u.inside).length, '/', vs().length);
W.ringBell(0); st(3); console.log('after bell inside', vs().filter(u => u.inside).length, 'jobs', vs().map(u => u.job).join(','));
