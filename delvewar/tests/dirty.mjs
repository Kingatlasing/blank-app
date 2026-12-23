import { World } from '../src/sim.js'; import { KeeperAI } from '../src/ai.js'; import { DRAFTABLE } from '../src/data.js';
const W = new World({ seed: 1 }); W.buildMatchMap(); W.phases = [['build',150],['clash',150],['rebuild',45],['final',120]]; W.setPhase('build',150);
const sh = DRAFTABLE.slice().sort(() => W.rand() - 0.5); W.teams[0].draft.push(...sh.slice(0, 6)); W.teams[1].draft.push(...sh.slice(6, 12));
const ais = [new KeeperAI(W, 0, 'normal'), new KeeperAI(W, 1, 'normal')]; const dt = 1 / 30; let t = 0, frames = 0, dirty = 0, simMs = 0;
while (t < 300) { const a = performance.now(); for (const x of ais) x.update(dt); W.step(dt); simMs += performance.now() - a; t += dt; frames++; if (W.mapDirty || W.mapDirtyGold) { dirty++; W.mapDirty = W.mapDirtyGold = false; } }
console.log('frames', frames, 'map rebuild frames', dirty, `(${(100 * dirty / frames).toFixed(0)}%)`, 'sim ms/frame', (simMs / frames).toFixed(2), 'units', W.units.length, 'map', W.W, 'x', W.H);
