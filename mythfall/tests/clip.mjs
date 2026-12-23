import { World } from '../src/sim.js'; import { AI } from '../src/ai.js'; import { BUILDS } from '../src/data.js';
const out = { treeInBuild: 0, nodeOverlap: 0, propInWater: 0, unitInBuild: 0, landInWater: 0, boatOnLand: 0, samples: 0, worst: [] };
for (const seed of [3, 11, 27, 41]) {
  const W = new World({ seed, champs: ['aric', 'brenna'], gods: ['storm', 'sun'] }); const ais = [new AI(W, 0, 'normal'), new AI(W, 1, 'normal')];
  const nodes = [...W.mines.map(n => ['mine', n, 3]), ...W.quarries.map(n => ['quarry', n, 3]), ...W.berries.map(n => ['berries', n, 1.6]), ...W.shrines.map(n => ['shrine', n, 3.6])];
  for (const b of W.builds) for (const g of W.groves) if (Math.hypot(g.x - b.x, g.z - b.z) < b.r + 0.6) { out.treeInBuild++; out.worst.push(`seed ${seed} tree in ${b.kind} at ${g.x.toFixed(1)},${g.z.toFixed(1)}`); }
  for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) { const [ka, a, ra] = nodes[i], [kb, c, rb] = nodes[j]; if (Math.hypot(a.x - c.x, a.z - c.z) < (ra + rb) * 0.7) { out.nodeOverlap++; out.worst.push(`seed ${seed} ${ka} overlaps ${kb}`); } }
  for (const [k, n] of nodes) if (W.wetAt(n.x, n.z)) { out.propInWater++; out.worst.push(`seed ${seed} ${k} in water`); }
  for (const g of W.groves) if (W.wetAt(g.x, g.z)) out.propInWater++;
  for (const b of W.builds) for (const [k, n] of nodes) if (Math.hypot(n.x - b.x, n.z - b.z) < b.r + 1) { out.nodeOverlap++; out.worst.push(`seed ${seed} ${k} under ${b.kind}`); }
  let t = 0; while (!W.over && t < 600) { for (const a of ais) a.update(1 / 30); W.step(1 / 30); W.events.length = 0; t += 1 / 30;
    if (Math.round(t * 30) % 30 === 0) { out.samples++;
      for (const u of W.units) { if (u.dead || u.inside || u.flying) continue; if (u.naval) { if (!W.wetAt(u.x, u.z)) out.boatOnLand++; continue; } if (W.wetAt(u.x, u.z) === 2) out.landInWater++;
        for (const b of W.builds) if (!b.dead && b.kind !== 'wall' && b.kind !== 'farm' && b.kind !== 'dock' && Math.hypot(u.x - b.x, u.z - b.z) < b.r * 0.75) { out.unitInBuild++; if (out.worst.length < 40) out.worst.push(`seed ${seed} t${t | 0} ${u.kind} ${u.job || u.order || ''} inside ${b.kind} d=${Math.hypot(u.x - b.x, u.z - b.z).toFixed(2)} r=${b.r}`); } } } }
  for (const b of W.builds) for (const c of W.builds) if (b.id < c.id && !b.dead && !c.dead && b.kind !== 'wall' && c.kind !== 'wall' && Math.hypot(b.x - c.x, b.z - c.z) < (b.r + c.r) * 0.9) { out.nodeOverlap++; out.worst.push(`seed ${seed} ${b.kind} overlaps ${c.kind}`); }
}
console.log(JSON.stringify({ ...out, worst: undefined })); console.log(out.worst.slice(0, 30).join('\n'));
