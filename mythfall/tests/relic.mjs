import { World } from '../src/sim.js'; import { AI } from '../src/ai.js';
let ok = 0, tot = 0; for (let seed = 1; seed <= 20; seed++) { const W = new World({ seed, champs: ['aric', 'brenna'], gods: ['storm', 'wild'] }); tot++; if (W.relics.length >= 2) ok++; }
console.log('maps with relics', ok, 'of', tot);
const W = new World({ seed: 4, champs: ['aric', 'brenna'], gods: ['storm', 'wild'] }); const r = W.relics[0]; const c = W.teams[0].champ; console.log('relics', W.relics.length, 'weather', W.weather.k);
c.x = r.x; c.z = r.z; W.step(1 / 30); console.log('picked:', r.carrier === c.id);
const tp = W.teams[0].temple; const g0 = W.teams[0].mod.gather.gold || 1; c.x = tp.x + tp.r + 1; c.z = tp.z; W.step(1 / 30); console.log('home:', r.home, 'gold gather x', ((W.teams[0].mod.gather.gold || 1) / g0).toFixed(2), 'relicN', W.teams[0].relicN);
let nights = 0, wx = {}; for (let i = 0; i < 30 * 900; i++) { W.step(1 / 30); for (const e of W.events) { if (e.type === 'daynight' && e.night) nights++; if (e.type === 'weather') wx[e.k] = (wx[e.k] || 0) + 1; } W.events.length = 0; if (W.over) break; }
console.log('nights in 15 min', nights, 'weather changes', JSON.stringify(wx));
const W2 = new World({ seed: 6, champs: ['aric', 'brenna'], gods: ['storm', 'wild'] }); const T = W2.teams[0]; T.age = 3; Object.assign(T, { wood: 5000, food: 5000, gold: 5000, favor: 200 }); const tp2 = T.temple;
let placed = null; for (let a = 0; a < 6.28 && !placed; a += 0.3) for (const d of [12, 15, 18, 21]) { const x = tp2.x + Math.cos(a) * d, z = tp2.z + Math.sin(a) * d; if (!W2.spotOk(0, 'wonder', x, z)) { placed = W2.addBuild(0, 'wonder', x, z, true); break; } }
console.log('wonder placed', !!placed); let t = 0; while (!W2.over && t < 200) { W2.step(1 / 10); t += 0.1; } console.log('over', JSON.stringify(W2.over), 'after', t.toFixed(0), 's');
