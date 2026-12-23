import { World } from '../src/sim.js'; import { AI } from '../src/ai.js'; import { UNITS } from '../src/data.js';
for (const [seed, water] of [[21, 'river'], [5, 'lakes'], [9, 'both'], [13, 'none']]) {
  const W = new World({ seed, map: { water } }); const ais = [new AI(W, 0), new AI(W, 1, 'hard')]; const t1 = Date.now(); let i = 0;
  for (; i < 30 * 900 && !W.over; i++) { ais[0].update(1 / 30); ais[1].update(1 / 30); W.step(1 / 30); }
  const cnt = (t) => { const c = {}; for (const u of W.units) if (u.team === t && !u.dead && u.naval) c[u.kind] = (c[u.kind] || 0) + 1; return JSON.stringify(c); };
  console.log(water, W.biome, 'sim', (i / 30) | 0, 's in', ((Date.now() - t1) / 1000).toFixed(1), 's; over', JSON.stringify(W.over), 'docks', W.builds.filter(b => b.kind === 'dock' && !b.dead).length, 'navy0', cnt(0), 'navy1', cnt(1), 'stuck', W.units.filter(u => !u.dead && !u.inside && !W.passable(u.x, u.z, !!u.naval)).length, 'fish left', W.fish.reduce((a, f) => a + f.food, 0) | 0);
}
