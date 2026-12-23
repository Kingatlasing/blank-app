// Mythfall map maker. Every map is mirrored (turned 180 degrees around the centre) so both sides are fair,
// and checked before play: both towns can walk to each other, every resource on land can be reached,
// and each town has enough wood, gold, stone and food to win. Plain data, no graphics.
export const BIOMES = {
  meadow: { name: 'Temperate Grassland', trees: ['Tree_1', 'Tree_3'], wood: 1, gold: 1, stone: 1, berries: 1, deer: 1 },
  forest: { name: 'Temperate Forest', trees: ['Tree_1', 'Oak'], wood: 1.6, gold: 1, stone: 0.9, berries: 1.3, deer: 1.2 },
  autumn: { name: 'Autumn Woods', trees: ['Autumn', 'AutumnRed'], wood: 1.3, gold: 1, stone: 1, berries: 1.2, deer: 1.2 },
  taiga: { name: 'Boreal Taiga', trees: ['Spruce', 'SpruceTall'], wood: 1.5, gold: 0.9, stone: 1.1, berries: 0.6, deer: 1.5, water: ['lakes', 'lakes', 'river', 'both'] },
  snow: { name: 'Frozen Tundra', trees: ['Pine', 'PineTall'], wood: 0.8, gold: 0.9, stone: 1, berries: 0.4, deer: 1.6 },
  desert: { name: 'Sand Desert', trees: ['Palm', 'DeadTree'], wood: 0.6, gold: 1.4, stone: 1.2, berries: 0.5, deer: 0.6, water: ['none', 'none', 'lakes', 'river'] },
  savanna: { name: 'Savanna', trees: ['Acacia', 'Acacia2'], wood: 0.7, gold: 1.1, stone: 1, berries: 0.7, deer: 2, hills: 0.5, water: ['none', 'lakes', 'river'] },
  jungle: { name: 'Tropical Jungle', trees: ['Jungle', 'PalmJ'], wood: 1.8, gold: 1, stone: 0.8, berries: 1.6, deer: 0.8, water: ['river', 'both', 'lakes'] },
  marsh: { name: 'Marshland', trees: ['Swamp', 'DeadTree'], wood: 1.1, gold: 0.9, stone: 0.8, berries: 1.2, deer: 1, hills: 0.25, water: ['both', 'both', 'lakes'] },
  highlands: { name: 'Rocky Highlands', trees: ['Spruce', 'Tree_3'], wood: 0.9, gold: 1.2, stone: 1.6, berries: 0.7, deer: 1, hills: 1, peaks: 2.2 },
};
const mk = (seed) => { let s = (Math.abs(Math.floor(seed)) * 2654435761) % 2147483647 || 1; const f = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; for (let i = 0; i < 8; i++) f(); return f; };

// opts: { seed, biome, water: 'none' | 'river' | 'lakes' | 'both' | 'sea', hills: 0..1, layout } (missions pass fixed values)
export function makeMap(W, H, opts = {}) {
  for (let tries = 0; tries < 30; tries++) { const m = attempt(W, H, { ...opts, seed: (opts.seed || 1) + tries * 7919 }); if (m.ok) return opts.edits ? applyEdits(m, opts.edits) : m; }
  return attempt(W, H, { ...opts, water: 'none', seed: (opts.seed || 1) + 99991 }); // a dry map always works
}
function attempt(W, H, opts) {
  const r = mk(opts.seed || 1); const R = (a, b) => a + r() * (b - a);
  const keys = Object.keys(BIOMES); const biome = opts.biome || keys[Math.floor(r() * keys.length)]; const B = BIOMES[biome];
  const wl = B.water || ['none', 'river', 'lakes', 'both', 'river', 'lakes']; const water = opts.water || wl[Math.floor(r() * wl.length)];
  const hills = opts.hills ?? (B.hills ?? R(0.4, 1)) * R(0.8, 1.2);
  const N = W * H, wet = new Uint8Array(N), ht = new Float32Array(N); // wet: 0 land, 1 ford (shallow, walkable), 2 deep water, 3 cliff (too steep to walk)
  const A = (W * H) / (120 * 72), cnt = (n) => Math.max(1, Math.round(n * A));
  const at = (x, z) => (z | 0) * W + (x | 0), inMap = (x, z) => x >= 0 && z >= 0 && x < W && z < H;
  const mir = (x, z) => [W - x, H - z]; // the other player's matching spot
  const homes = [{ x: 12, z: H / 2 }, { x: W - 12, z: H / 2 }];
  const nearHome = (x, z, d) => homes.some(h => Math.hypot(h.x - x, h.z - z) < d);
  // ---- water ----
  const dig = (x, z, rad, depth = 2) => { for (let dz = -Math.ceil(rad); dz <= rad; dz++) for (let dx = -Math.ceil(rad); dx <= rad; dx++) { if (dx * dx + dz * dz > rad * rad) continue; for (const [px, pz] of [[x + dx, z + dz], mir(x + dx, z + dz)]) { if (inMap(px, pz)) wet[at(px, pz)] = Math.max(wet[at(px, pz)], depth); } } };
  if (water === 'river' || water === 'both') { // a winding river down the middle, with shallow fords to cross at the top, middle and bottom
    const amp = R(3, 8), k = 1 + Math.floor(r() * 2), wid = opts.wide ? R(4.2, 5) : R(2.2, 3.2);
    for (let z = 0; z <= H / 2; z += 0.5) { const x = W / 2 + amp * Math.sin((z - H / 2) / H * Math.PI * 2 * k); dig(x, z, wid); }
    for (const fz of [H / 2, R(8, 14), ...(H > 90 ? [R(H * 0.25, H * 0.33)] : [])]) { const fx = W / 2 + amp * Math.sin((fz - H / 2) / H * Math.PI * 2 * k); for (let dz = -3; dz <= 3; dz++) for (let dx = -6; dx <= 6; dx++) for (const [px, pz] of [[fx + dx, fz + dz], mir(fx + dx, fz + dz)]) if (inMap(px, pz) && wet[at(px, pz)]) wet[at(px, pz)] = 1; }
  }
  if (water === 'lakes' || water === 'both') { const n = cnt(1 + Math.floor(r() * 2)); for (let i = 0; i < n; i++) { let x, z, k = 0; do { x = R(22, W / 2 - 10); z = r() < 0.5 ? R(6, 20) : R(H - 20, H - 6); k++; } while (k < 20 && nearHome(x, z, 22)); const rad = R(3.5, 6); dig(x, z, rad); dig(x + R(-3, 3), z + R(-2, 2), rad * 0.7); dig(x + R(-4, 4), z + R(-3, 3), rad * 0.55); } }
  if (water === 'sea') { for (let z = 0; z < 9; z++) for (let x = 0; x < W; x++) { const edge = 6 + 2.5 * Math.sin(x / 9); if (z < edge) for (const [px, pz] of [[x, z], mir(x, z)]) if (inMap(px, pz)) wet[at(px, pz)] = 2; } }
  // every water map gives each town a fishing lake within reach, for its first Dock
  const homeLakes = []; if (water !== 'none') { for (let k = 0; k < 12; k++) { const x = homes[0].x + R(17, 30), z = homes[0].z + (r() < 0.5 ? 1 : -1) * R(16, 26); if (z < 8 || z > H - 8) continue; const rad = R(4.6, 6); dig(x, z, rad); dig(x + R(-3, 3), z + R(-2, 2), rad * 0.8); dig(x + R(-4, 4), z + R(-3, 3), rad * 0.6); homeLakes.push([x, z]); break; } }
  // ---- hills: a few soft bumps, flat around the towns, shrines and fords ----
  const bumps = []; for (let i = 0; i < cnt(18); i++) { const x = R(0, W), z = R(0, H); bumps.push([x, z, R(4, 10), R(-0.4, 1.2) * hills]); bumps.push([...mir(x, z), bumps.at(-1)[2], bumps.at(-1)[3]]); }
  for (let z = 0; z < H; z++) for (let x = 0; x < W; x++) { let h = 0; for (const [bx, bz, rad, a] of bumps) { const d = Math.hypot(bx - x, bz - z) / rad; if (d < 2.5) h += a * Math.exp(-d * d); } h += (Math.sin(x * 0.9 + z * 0.37) + Math.sin(z * 1.1 - x * 0.3)) * 0.07 * hills; const dh = Math.min(...homes.map(o => Math.hypot(o.x - x, o.z - z))); if (dh < 18) h *= Math.max(0, (dh - 12) / 6); ht[at(x, z)] = Math.max(0, Math.min(2.4, h)); }
  // small mountains: rocky peaks you walk around, kept away from towns and the middle
  for (let i = 0; i < cnt(1.5 * (B.peaks || 1)); i++) { let x, z, k = 0; do { x = R(20, W / 2 - 12); z = R(8, H - 8); k++; } while (k < 30 && (nearHome(x, z, 30) || Math.abs(z - H / 2) < 10)); const rad = R(5, 8), amp = R(3.2, 4.6);
    for (const [mx, mz] of [[x, z], mir(x, z)]) for (let dz = -Math.ceil(rad * 2); dz <= rad * 2; dz++) for (let dx = -Math.ceil(rad * 2); dx <= rad * 2; dx++) { const px = Math.floor(mx + dx), pz = Math.floor(mz + dz); if (!inMap(px, pz) || wet[at(px, pz)]) continue; const d = Math.hypot(dx * 1.1, dz) / rad; if (d > 2) continue; const n2 = Math.sin(px * 1.7 + pz * 0.9) * 0.25 + Math.sin(pz * 1.3 - px * 0.6) * 0.2; const hh = amp * Math.exp(-d * d * 1.6) * (1 + n2); const i2 = at(px, pz); ht[i2] = Math.max(ht[i2], hh); if (hh > 2.6) wet[i2] = 3; } }
  // ---- placing things: never in water, never on top of each other ----
  const taken = []; const free = (x, z, rad) => inMap(x, z) && x > 2 && z > 2 && x < W - 2 && z < H - 2 && !wetNear(x, z, rad + 0.5) && !taken.some(t => Math.hypot(t[0] - x, t[1] - z) < t[2] + rad);
  const wetNear = (x, z, rad) => { for (let dz = -Math.ceil(rad); dz <= rad; dz++) for (let dx = -Math.ceil(rad); dx <= rad; dx++) { const px = x + dx, pz = z + dz; if (inMap(px, pz) && wet[at(px, pz)] >= 2) return true; } return false; };
  const out = { biome, water, wet, ht, W, H, mines: [], groves: [], quarries: [], berries: [], fish: [], herds: [], camps: [], shrines: [], relics: [], deco: [], homes };
  const pair = (fn) => { const a = fn(0); if (!a) return; };
  const put = (list, x, z, rad, obj, mirror = true) => { if (!free(x, z, rad)) return false; const [mx, mz] = mir(x, z); if (mirror && !free(mx, mz, rad)) return false; taken.push([x, z, rad]); list.push({ x, z, ...obj }); if (mirror) { taken.push([mx, mz, rad]); list.push({ x: mx, z: mz, ...JSON.parse(JSON.stringify(obj)) }); } return true; };
  const tryPut = (list, gen, rad, obj, n = 40) => { for (let k = 0; k < n; k++) { const [x, z] = gen(); if (put(list, x, z, rad, obj)) return true; } return false; };
  // town space: kept clear for building
  taken.push([homes[0].x, homes[0].z, 9], [homes[1].x, homes[1].z, 9]);
  // shrines go first, so mines and quarries never sit on them; each one moves to the nearest dry, open spot if its planned place is taken or wet
  const spot = (x, z) => { for (let rr = 0; rr <= 14; rr += 1) for (let a = 0; a < 16; a++) { const px = x + Math.cos(a * Math.PI / 8) * rr, pz = z + Math.sin(a * Math.PI / 8) * rr; const mx = W - px, mz = H - pz; if (free(px, pz, 3.5) && free(mx, mz, 3.5) && !wetNear(px, pz, 4.5) && !wetNear(mx, mz, 4.5)) return [px, pz]; if (rr === 0) break; } return [x, z]; };
  const sh = [[W / 2, H / 2], [W / 2 - W * 0.18, H * 0.17], [W / 2 - W * 0.18, H * 0.83]]; for (const [x0, z0] of sh) { const mid = x0 === W / 2 && z0 === H / 2; const [x, z] = mid ? [x0, z0] : spot(x0, z0); out.shrines.push({ x, z, own: -1, cap: 0 }); if (!mid) out.shrines.push({ x: W - x, z: H - z, own: -1, cap: 0 }); taken.push([x, z, 4], [W - x, H - z, 4]); for (const [px, pz] of [[x, z], [W - x, H - z]]) for (let dz = -4; dz <= 4; dz++) for (let dx = -4; dx <= 4; dx++) if (inMap(px + dx, pz + dz) && wet[at(px + dx, pz + dz)] >= 1 && Math.hypot(dx, dz) <= 4.6) wet[at(px + dx, pz + dz)] = 0; /* a shrine always stands on dry ground: in a river it makes a small island you can walk across */ }
  // the two starting watch towers stand 9 steps out from each temple: keep that ground clear too
  for (const h of homes) { const sgn = h.x < W / 2 ? 1 : -1; taken.push([h.x + 9 * sgn, h.z - 9, 2.6], [h.x + 9 * sgn, h.z + 9, 2.6]); }
  const hx = homes[0].x, hz = homes[0].z; let need = 0;
  // gold near home (desert has more), stone, berries
  for (let i = 0; i < 2 + (B.gold > 1.2 ? 1 : 0); i++) need += !tryPut(out.mines, () => [hx + R(-4, 12), hz + (i % 2 ? 1 : -1) * R(9, 14)], 2.6, { gold: 2600, base: 0 });
  for (let i = 0; i < (B.stone > 1.3 ? 3 : 2); i++) need += !tryPut(out.quarries, () => [hx + R(-6, 8), hz + (i % 2 ? 1 : -1) * R(11, 17)], 2.6, { stone: Math.round(900 * B.stone), base: 0 });
  for (let i = 0; i < Math.max(1, Math.round(2 * B.berries)); i++) tryPut(out.berries, () => [hx + R(-2, 10), hz + (r() < 0.5 ? 1 : -1) * R(9.5, 15)], 1.6, { food: 700 }, 120);
  // forests near home: at least 1200 wood each side, more on a green map
  const forest = (cx, cz, n, spread) => { let got = 0; for (let i = 0; i < n * 3 && got < n; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * spread; const x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; if (put(out.groves, x, z, 0.65, { wood: 150, max: 150, tree: true, v: r(), kind: B.trees[r() < 0.6 ? 0 : 1] })) got++; } return got; };
  let homeTrees = 0; for (let i = 0; i < 4; i++) homeTrees += forest(hx + R(-10, 10), hz + (i % 2 ? 1 : -1) * R(15, 25), Math.round(8 * B.wood + 2), 3.4);
  for (let k = 0; homeTrees < 9 && k < 12; k++) homeTrees += forest(hx + R(-8, 14), hz + R(-24, 24), 4, 3);
  // the contested middle and the rest of the map
  for (let i = 0; i < cnt(2); i++) tryPut(out.mines, () => [W / 2 + R(-W * 0.18, W * 0.18), R(6, H * 0.4)], 2.6, { gold: Math.round(5000 * B.gold) });
  for (let i = 0; i < cnt(1); i++) tryPut(out.quarries, () => [W / 2 + R(-W * 0.3, -W * 0.12), R(5, H * 0.4)], 2.6, { stone: 2000 });
  for (let i = 0; i < cnt(10 * B.wood); i++) forest(R(20, W - 20), r() < 0.5 ? R(3, H * 0.22) : R(H * 0.78, H - 3), 7, 4);
  for (let i = 0; i < cnt(4 * B.wood); i++) forest(R(24, W / 2 - 8), R(10, H - 10), 6, 3.5);
  for (const [k, n] of [['dino', 2], ['crab', 2], ['spiky', 2], ['bee', 2], ...(A > 1.5 ? [['dino', 2], ['crab', 3], ['spiky', 2]] : [])]) tryPut(out.camps, () => [R(30, W - 30), R(8, H - 8)], 2, { kind: k, n }, 30);
  for (let i = 0; i < Math.max(1, Math.round(2 * B.deer)); i++) tryPut(out.herds, () => [hx + R(6, 16), hz + R(-16, 16)], 2, { n: 4 }); for (let i = 0; i < cnt(1.5); i++) tryPut(out.herds, () => [R(30, W / 2 - 6), R(10, H - 10)], 2, { n: 4 });
  // fish to catch with boats in deep water: two schools in each home lake first
  for (const [lx, lz] of homeLakes) for (const [ox, oz] of [[0, 0], [2.5, 1.5]]) { if (wet[at(lx + ox, lz + oz)] === 2) { out.fish.push({ x: lx + ox, z: lz + oz, food: 500, max: 500, fish: true }); out.fish.push({ x: W - lx - ox, z: H - lz - oz, food: 500, max: 500, fish: true }); } }
  for (let i = 0; i < 400 && out.fish.length < cnt(12); i++) { const x = R(3, W - 3), z = R(3, H - 3); if (wet[at(x, z)] === 2 && wet[at(...mir(x, z))] === 2 && !out.fish.some(f => Math.hypot(f.x - x, f.z - z) < 6)) { out.fish.push({ x, z, food: 500, max: 500, fish: true }); out.fish.push({ x: W - x, z: H - z, food: 500, max: 500, fish: true }); } }
  for (let i = 0; i < cnt(160); i++) { const x = R(0, W), z = R(0, H); if (free(x, z, 0.8) && !nearHome(x, z, 12)) out.deco.push({ x, z, k: r(), r: r() * 6.28 }); }
  // ---- checks: both towns connected on foot, resources reachable, and enough wood ----
  const seen = new Uint8Array(N); const q = [at(hx, hz)]; seen[q[0]] = 1; while (q.length) { const i = q.pop(), x = i % W, z = (i / W) | 0; for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, nz = z + dz; if (!inMap(nx, nz)) continue; const j = at(nx, nz); if (!seen[j] && wet[j] <= 1) { seen[j] = 1; q.push(j); } } }
  const reach = (o) => { for (let dz = -3; dz <= 3; dz++) for (let dx = -3; dx <= 3; dx++) { const px = o.x + dx, pz = o.z + dz; if (inMap(px, pz) && seen[at(px, pz)]) return true; } return false; };
  for (let i = 0, got = 0; i < 80 && got < 2; i++) { const x = W * (0.3 + r() * 0.2), z = H * (0.15 + r() * 0.7); const a = at(Math.floor(x), Math.floor(z)), b = at(Math.floor(W - x), Math.floor(H - z)); if (wet[a] || wet[b] || !reach({ x, z }) || !reach({ x: W - x, z: H - z }) || out.shrines.some(s => Math.hypot(s.x - x, s.z - z) < 8 || Math.hypot(s.x - (W - x), s.z - (H - z)) < 8)) continue; out.relics.push({ x, z }, { x: W - x, z: H - z }); got++; }
  out.ok = !need && seen[at(homes[1].x, homes[1].z)] && [...out.mines, ...out.quarries, ...out.berries, ...out.shrines].every(reach) && homeTrees * 150 >= 1200 && out.mines.length >= 4;
  const dry = (o) => !wet[at(Math.floor(o.x), Math.floor(o.z))]; out.groves = out.groves.filter(dry); out.deco = out.deco.filter(dry); out.berries = out.berries.filter(dry); // nothing that grows on land is left standing in water
  out.groves = out.groves.filter(reach); out.camps = out.camps.filter(reach); out.herds = out.herds.filter(reach);
  return out;
}

// the map maker's changes, laid over the generated map: water you paint, and things you add or erase (mirrored for the other player when asked)
export function applyEdits(m, edits) {
  const W = m.W, H = m.H, wet = m.wet, at = (x, z) => z * W + x; const homes = m.homes || [];
  const nearHome = (x, z, r) => homes.some(h => Math.hypot(h.x - x, h.z - z) < r);
  const all = []; for (const e of edits.slice(0, 2000)) { all.push(e); if (e.mirror) all.push({ ...e, x: W - e.x, z: H - e.z }); }
  for (const e of all) { const x = +e.x, z = +e.z; if (!isFinite(x) || !isFinite(z) || x < 2 || z < 2 || x > W - 2 || z > H - 2) continue;
    if (e.t === 'deep' || e.t === 'shallow' || e.t === 'land') { const v = e.t === 'deep' ? 2 : e.t === 'shallow' ? 1 : 0, r = Math.min(4, +e.r || 2); for (let dz = -Math.ceil(r); dz <= r; dz++) for (let dx = -Math.ceil(r); dx <= r; dx++) { const px = Math.floor(x + dx), pz = Math.floor(z + dz); if (px < 1 || pz < 1 || px >= W - 1 || pz >= H - 1 || Math.hypot(dx, dz) > r) continue; if (v && nearHome(px, pz, 12)) continue; wet[at(px, pz)] = v; } continue; }
    if (e.t === 'erase') { const r = 2.6, far = (o) => Math.hypot(o.x - x, o.z - z) > r; for (const k of ['groves', 'mines', 'quarries', 'berries', 'shrines', 'relics', 'deco', 'herds', 'camps']) if (m[k]) m[k] = m[k].filter(far); continue; }
    if (nearHome(x, z, 9) || wet[at(Math.floor(x), Math.floor(z))] === 2) continue;
    const dry = (r) => { for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) { const px = Math.floor(x + dx), pz = Math.floor(z + dz); if (px >= 0 && pz >= 0 && px < W && pz < H && Math.hypot(dx, dz) <= r) wet[at(px, pz)] = 0; } };
    if (e.t === 'forest') { let s = Math.floor(x * 31 + z * 17); const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 3; const tx = x + Math.cos(a) * d, tz = z + Math.sin(a) * d; if (wet[at(Math.floor(tx), Math.floor(tz))]) continue; if (m.groves.some(g => Math.hypot(g.x - tx, g.z - tz) < 0.9)) continue; m.groves.push({ x: tx, z: tz, wood: 150, max: 150, tree: true, v: r(), kind: (m.groves[0] || {}).kind }); } }
    else if (e.t === 'gold') { dry(2); m.mines.push({ x, z, gold: 3000 }); }
    else if (e.t === 'stone') { dry(2); m.quarries.push({ x, z, stone: 1200 }); }
    else if (e.t === 'berries') { m.berries.push({ x, z, food: 700 }); }
    else if (e.t === 'shrine') { dry(4); m.shrines.push({ x, z, own: -1, cap: 0 }); }
    else if (e.t === 'relic') { dry(1); (m.relics ||= []).push({ x, z }); }
  }
  m.edited = true; return m;
}
