import { World } from '../src/sim.js'; import { AI } from '../src/ai.js';
const t0 = Date.now();
for (const seed of [3, 7, 11, 19]) {
  const W = new World({ seed, map: seed === 19 ? { water: 'lakes' } : {} }); const st = (n) => { for (let i = 0; i < 30 * n; i++) W.step(1 / 30); };
  const T = W.teams[0]; Object.assign(T, { food: 9000, wood: 9000, gold: 9000, favor: 900, stone: 900 });
  console.log('seed', seed, W.biome, W.waterKind, 'water', W.hasWater, 'trees', W.groves.length, 'fish', W.fish.length, 'size', W.W, W.H);
  // every villager and soldier must stand on land
  const bad = W.units.filter(u => !W.passable(u.x, u.z, !!u.naval)); if (bad.length) console.log('  units in water/cliff:', bad.map(u => u.kind));
  if (!W.hasWater) { st(20); continue; }
  // find a dock spot near home: shore cells
  let spot = null; for (let r = 6; r < 70 && !spot; r += 1) for (let a = 0; a < 6.28 && !spot; a += 0.2) { const x = T.home.x + Math.cos(a) * r, z = T.home.z + Math.sin(a) * r; if (!W.spotOk(0, 'dock', x, z)) spot = { x, z }; }
  console.log('  dock spot', spot && [spot.x.toFixed(1), spot.z.toFixed(1)]); if (!spot) continue;
  const err = W.placeBuild(0, 'dock', spot.x, spot.z); console.log('  place', err); st(60); const d = W.builds.find(b => b.kind === 'dock'); console.log('  dock done', d?.done, 'water', d?.water);
  T.age = 3; for (const k of ['fishboat', 'fishboat', 'transport', 'galley', 'siegeship', 'shark']) console.log('  train', k, W.train(0, k) || 'ok');
  st(80); const ships = W.units.filter(u => u.team === 0 && u.naval && !u.dead); console.log('  ships', ships.map(u => u.kind + (W.passable(u.x, u.z, true) ? '' : '!LAND')).join(','), 'food', Math.round(T.food));
  const f0 = T.food; st(60); console.log('  fishing food gained', Math.round(T.food - f0), 'carry', ships.filter(s => s.kind === 'fishboat').map(s => s.carry.toFixed(1)));
  // load 4 hoplites onto the transport, sail toward the enemy side, unload
  const tr = ships.find(s => s.kind === 'transport'); const sol = W.units.filter(u => u.team === 0 && u.kind === 'hoplite' && !u.dead).map(u => u.id); for (let i = 0; i < 3; i++) W.train(0, 'hoplite'); st(20);
  const sol2 = W.units.filter(u => u.team === 0 && u.kind === 'hoplite' && !u.dead).map(u => u.id); console.log('  load', W.load(0, tr.id, sol2)); st(40); console.log('  aboard', W.units.filter(u => u.inside === tr.id).length);
  const far = W.nearestOpen(W.W - 40, W.H / 2, true, 60); console.log('  sail to', far); if (far) { W.command(0, [tr.id], far[0], far[1]); st(70); console.log('  ship at', tr.x.toFixed(1), tr.z.toFixed(1), 'unload', W.unload(0, tr.id), 'aboard', W.units.filter(u => u.inside === tr.id).length); }
  const onLand = W.units.filter(u => u.team === 0 && !u.naval && !u.dead && !u.inside).every(u => W.passable(u.x, u.z, false)); console.log('  all land units on land', onLand);
}
// AI vs AI on a water map for a few minutes: nobody stuck in water, and speed
const W = new World({ seed: 21, map: { water: 'river' } }); const ais = [new AI(W, 0), new AI(W, 1)]; const t1 = Date.now(); for (let i = 0; i < 30 * 600 && !W.over; i++) { ais[0].update(1 / 30); ais[1].update(1 / 30); W.step(1 / 30); }
console.log('AI match 600s', ((Date.now() - t1) / 1000).toFixed(1) + 's', 'over', W.over, 'units', W.units.filter(u => !u.dead).length, 'stuck', W.units.filter(u => !u.dead && !u.inside && !W.passable(u.x, u.z, !!u.naval)).length);
console.log('total', ((Date.now() - t0) / 1000).toFixed(1) + 's');
