import { World } from '/home/claude/mythfall-build/src/sim.js';
const W = new World({ seed: 5, map: { biome: 'meadow', water: 'none' }, champs: ['aric', 'brenna'], gods: ['storm', 'wild'] });
const tp = W.builds.find(b => b.team === 0 && b.kind === 'temple'); const cx = tp.x + 14, cz0 = tp.z - 18; const walls = []; for (let i = 0; i < 14; i++) walls.push(W.addBuild(0, 'wall', cx, cz0 + i * 2.6, true));
const go = (u, x, z, secs) => { let through = 0; let px = u.x; for (let i = 0; i < secs * 30; i++) { W.moveTo(u, x, z, 1 / 30, 0.4); if ((px - cx) * (u.x - cx) <= 0 && u.z > cz0 - 1 && u.z < cz0 + 13 * 2.6 + 1) through++; px = u.x; } return through; };
let a = W.spawn(0, 'hoplite', cx - 6, cz0 + 18); console.log('speed', a.speed, 'path', JSON.stringify(W.findPath(a.x, a.z, cx + 6, cz0 + 18, false, 0))?.slice(0, 200));
let th = go(a, cx + 6, cz0 + 18, 40); console.log('no gate: ended', a.x.toFixed(1), a.z.toFixed(1), 'crossed the wall line inside the wall', th);
W.toggleGate(0, walls[7].id); let p = W.spawn(0, 'hoplite', cx - 6, walls[7].z); th = go(p, cx + 6, walls[7].z, 20); console.log('mine with gate: ended', p.x.toFixed(1), p.z.toFixed(1), 'crossed inside wall', th);
let e = W.spawn(1, 'hoplite', cx - 6, walls[7].z); th = go(e, cx + 6, walls[7].z, 20); console.log('enemy with gate: ended', e.x.toFixed(1), e.z.toFixed(1), 'crossed inside wall', th, 'path', JSON.stringify(W.findPath(cx - 6, walls[7].z, cx + 6, walls[7].z, false, 1))?.slice(0, 160));
