import { World } from '../src/sim.js'; import { AI } from '../src/ai.js'; import { MISSIONS, waveTick } from '../src/campaign.js';
for (const [i, M] of MISSIONS.entries()) {
  const W = new World({ seed: 1000 + i * 17, map: M.map }); const t = 0; W.teams[0].auto = false; if (M.setup) M.setup(W, t); if (M.bonusMe) for (const [k, v] of Object.entries(M.bonusMe)) W.teams[t][k] += v;
  const ai = M.ai ? new AI(W, 1, M.ai) : null; const st = {}; let g, says = 0;
  try { for (let k = 0; k < 30 * 120; k++) { ai?.update(1 / 30); W.step(1 / 30); waveTick(W, t, 1 / 30, st, M); g = M.goal(W, t, st); if (g.say) says++; } } catch (e) { console.log('ERR', M.name, e.stack.split('\n').slice(0, 3).join(' | ')); continue; }
  console.log(String(i + 1).padStart(2), M.name.padEnd(30), W.biome.padEnd(9), W.waterKind.padEnd(6), 'docks', W.builds.filter(b => b.kind === 'dock').length, '|', g.text.slice(0, 90), g.fail ? 'FAIL:' + g.fail : '', 'says', says);
}
