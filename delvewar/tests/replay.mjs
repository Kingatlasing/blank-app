const store = {}; globalThis.localStorage = { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
globalThis.document = { getElementById: () => ({ classList: { add() {}, remove() {}, toggle() {} }, set innerHTML(v) {}, querySelectorAll: () => [] }), querySelectorAll: () => [] };
globalThis.window = { addEventListener() {}, speechSynthesis: null }; globalThis.addEventListener = () => {};
const H = await import('../src/home.js'); const { applyFrame, loadReplay } = await import('../src/replay.js');
const P = { seed: 42, trophies: 300, coll: { ogrok: { lvl: 2, xp: 0 }, gloomfang: { lvl: 1, xp: 0 } }, log: [], revenge: [], defense: { stopped: 0, killed: 0, lost: 0 }, blueprints: [] };
const W = H._test.newHomeWorld(P); W.teams[0].draft = []; for (let i = 0; i < 4; i++) { const u = W.spawnCreature(0, 'ogrok', 12 + i * 0.5, 22, 2); u.mode = 'guard'; }
const G = { prof: P, W };
const t0 = Date.now();
H._test.playAwayRaid(G, { name: 'Test', size: 5, lvl: 1, seed: 7 }, (r) => {
  console.log('away raid result', JSON.stringify({ ...r, replay: !!r?.replay }), 'in', Date.now() - t0, 'ms');
  const rep = loadReplay(r.replay); console.log('replay frames', rep.frames.length, 'units', rep.kinds.length, 'events', rep.ev.length, 'length', rep.len, 's', 'size', Math.round(JSON.stringify(rep).length / 1024), 'KB');
  const RW = H._test.deserialize(P, rep.snap); RW.units = []; const units = new Map(); for (const t of [0, 5, 20, rep.len]) { applyFrame(RW, rep, t, units); console.log(' t', t, 'units shown', RW.units.length, 'raiders', RW.units.filter(u => u.team === 1 && !u.dead).length); }
});
