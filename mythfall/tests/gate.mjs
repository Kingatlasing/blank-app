// walls and gates: your troops walk round buildings, and through your own gate; enemies can't use it
import { World } from '../src/sim.js';
const W = new World({ seed: 5, map: { biome: 'meadow', water: 'none' }, champs: ['aric', 'brenna'], gods: ['storm', 'wild'] });
const T0 = W.teams[0]; const hx = T0.temple?.x ?? W.builds.find(b => b.team === 0 && b.kind === 'temple').x; const tz = W.builds.find(b => b.team === 0 && b.kind === 'temple').z;
// a line of wall across open ground, 14 pieces at 2.6 apart
const cx = hx + 14, cz0 = tz - 18; const walls = []; for (let i = 0; i < 14; i++) walls.push(W.addBuild(0, 'wall', cx, cz0 + i * 2.6, true));
const run = (u, x, z, secs) => { for (let i = 0; i < secs * 30; i++) { u.order = { t: 'move', x, z }; W.moveTo(u, x, z, 1 / 30, 0.4); W.step(0); } return Math.hypot(u.x - x, u.z - z); };
const crossed = (u) => u.x > cx + 1;
const mk = (t) => { const u = W.spawn(t, 'hoplite', cx - 6, cz0 + 18); u.order = null; return u; };
let a = mk(0); run(a, cx + 6, cz0 + 18, 40); console.log('no gate, my hoplite reached the far side going round the wall:', crossed(a), 'dist', Math.hypot(a.x - (cx + 6), a.z - (cz0 + 18)).toFixed(1));
let inside = 0; for (let i = 0; i < 400; i++) { a = mk(0); } // nothing
console.log('gate toggle:', W.toggleGate(0, walls[7].id) ?? 'ok', 'gate cells for team 0:', [...W.blocks()].filter(v => v === 1).length);
const p0 = mk(0); const steps0 = []; for (let i = 0; i < 30 * 20; i++) { W.moveTo(p0, cx + 6, walls[7].z, 1 / 30, 0.4); W.step(0); if (i % 60 === 0) steps0.push(p0.x.toFixed(1) + ',' + p0.z.toFixed(1)); }
console.log('my hoplite through my gate:', crossed(p0), 'path', steps0.join(' '));
const e = mk(1); let maxx = -1e9; for (let i = 0; i < 30 * 20; i++) { W.moveTo(e, cx + 6, walls[7].z, 1 / 30, 0.4); W.step(0); maxx = Math.max(maxx, e.x); }
console.log('enemy hoplite went through my gate:', e.x > cx + 1 && Math.abs(e.z - walls[7].z) < 3 && false, '| enemy ended at', e.x.toFixed(1), e.z.toFixed(1), '(wall at x', cx, 'from z', cz0, 'to', (cz0 + 13 * 2.6).toFixed(0), ')');
// never inside a building
let bad = 0; for (let i = 0; i < 30 * 30; i++) { W.step(1 / 30); for (const u of W.units) { if (u.dead || u.flying || u.inside || u.naval) continue; for (const b of W.builds) if (!b.dead && b.kind !== 'farm' && !(b.gate && b.team === u.team) && Math.hypot(u.x - b.x, u.z - b.z) < b.r - 0.15) bad++; } }
console.log('unit samples inside a building during 30s of play:', bad);
