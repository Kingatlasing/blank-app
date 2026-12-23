import { World } from '../src/sim.js'; import { AI } from '../src/ai.js';
const W = new World({ seed: 21, map: { water: 'river' } }); const ais = [new AI(W, 0), new AI(W, 1)];
let paths = 0, pathMs = 0, los = 0; const fp = W.findPath.bind(W), lo = W.lineOK.bind(W);
W.findPath = (...a) => { const t = performance.now(); const r = fp(...a); pathMs += performance.now() - t; paths++; return r; }; W.lineOK = (...a) => { los++; return lo(...a); };
const t1 = Date.now(); for (let i = 0; i < 30 * 300 && !W.over; i++) { ais[0].update(1 / 30); ais[1].update(1 / 30); W.step(1 / 30); }
console.log('300s in', (Date.now() - t1) / 1000, 's; paths', paths, 'pathMs', pathMs.toFixed(0), 'los', los);
const stuck = W.units.filter(u => !u.dead && !u.inside && !W.passable(u.x, u.z, !!u.naval)); console.log(stuck.map(u => [u.kind, u.team, u.x.toFixed(1), u.z.toFixed(1), W.wetAt(u.x, u.z)]));
const W2 = new World({ seed: 21, map: { water: 'none' } }); const a2 = [new AI(W2, 0), new AI(W2, 1)]; const t2 = Date.now(); for (let i = 0; i < 30 * 300 && !W2.over; i++) { a2[0].update(1 / 30); a2[1].update(1 / 30); W2.step(1 / 30); } console.log('dry 300s in', (Date.now() - t2) / 1000);
