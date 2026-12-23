// How each building is put together from downloaded kit models (Quaternius Modular Ruins, Modular Dungeon,
// Modular Medieval Buildings and Farm Buildings).
// Nothing is drawn: every entry is a kit model placed at [x, y, z], turned by ry and scaled by s. The front faces +z.
// 'FLAG' is the kit's wall flag, coloured for the owner.
const P = (name, x, y, z, ry = 0, s = 1, rz = 0) => ({ name, x, y, z, ry, s, rz });
const floor = (n, size, piece = 'Floor_SquareLarge') => { const out = []; const step = 1.98 * size; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) out.push(P(piece, (i - (n - 1) / 2) * step, 0, (j - (n - 1) / 2) * step, 0, size)); return out; };
export const BUILD_PARTS = {
  house: [
    P('SmallBarn', 0, 0, 0, Math.PI, 0.55), P('FLAG', 0, 1.6, 1.75, 0, 0.5),
    P('Barrel', -1.9, 0, 1.3, 0, 0.55), P('Crate', 1.9, 0, 1.4, 0.4, 0.55),
  ],
  farm: [
    ...[-1.3, 0, 1.3].flatMap(x => [-1.3, 0, 1.3].map(z => P('Bush_Round', x, 0, z, (x + z) * 2, 0.75))),
    P('Fence', 0, 0, -2.05, 0, 0.68), P('Fence', 0, 0, 2.05, 0, 0.68), P('Fence', -2.05, 0, 0, Math.PI / 2, 0.68), P('Fence', 2.05, 0, 0, Math.PI / 2, 0.68),
    P('Bucket', 2.3, 0, 2.3, 0, 1.2), P('FLAG', -2.1, 0.8, -2.1, 0, 0.4),
  ],
  // a wooden pier on a stone landing: logs laid side by side over the water, posts at the end
  dock: [
    P('Floor_SquareLarge', -0.9, 0, -1.0, 0, 1.0), P('Floor_SquareLarge', 0.9, 0, -1.0, 0, 1.0),
    ...[0.1, 0.72, 1.34, 1.96, 2.58, 3.2, 3.82].map(z => P('WoodLog', 0, 0, z, 0, 0.62)),
    P('WoodLog', -1.2, -0.7, 4.0, 0, 0.36, Math.PI / 2), P('WoodLog', 1.2, -0.7, 4.0, 0, 0.36, Math.PI / 2), P('WoodLog', -1.2, -0.7, 1.6, 0, 0.36, Math.PI / 2), P('WoodLog', 1.2, -0.7, 1.6, 0, 0.36, Math.PI / 2),
    P('Crate', -1.3, 0.1, -1.4, 0.3, 0.55), P('Crate', -1.3, 0.55, -1.4, 0.9, 0.45), P('Barrel', -0.4, 0.1, -1.6, 0, 0.55), P('Barrel', 1.4, 0.1, -1.2, 0, 0.55),
    P('Torch', 1.25, 0.35, 3.9, 0, 0.7), P('Torch', -1.25, 0.35, 3.9, 0, 0.7), P('FLAG', 1.6, 0.1, -0.2, -Math.PI / 2, 0.6),
  ],
  store: [
    P('Silo', -0.7, 0, -0.5, 0, 0.36),
    P('Crate', 0.9, 0, -0.9, 0.2, 0.55), P('Crate', 0.9, 0.72, -0.9, 0.9, 0.5), P('Barrel', 1.1, 0, 0.2, 0, 0.55), P('Chest', 0.2, 0, 1.0, 0.3, 0.7),
    P('Cart', -1.0, 0, 1.4, Math.PI / 2, 0.45), P('FLAG', 1.4, 0, 1.3, Math.PI / 4, 0.6),
  ],
  barracks: [
    ...floor(3, 0.8),
    P('TallWallEntrance', -1.15, 0.1, -2.2, 0, 1.1), P('TallWallEntrance', 0.55, 0.1, -2.2, 0, 1.1),
    P('Tower', -2.2, 0.1, -2.2, 0, 0.7), P('Tower', 2.2, 0.1, -2.2, 0, 0.7), P('FLAG', 0, 1.4, -1.95, 0, 0.75),
    P('TargetWithArrows', 1.5, 0.1, 0.6, -0.3, 1.6), P('Dummy', -1.4, 0.1, 0.5, 0.4, 1.2), P('Dummy', -0.4, 0.1, 1.3, -0.2, 1.2),
    P('Woodfire', 0.3, 0.1, -0.7, 0, 0.9), P('Barrel', 2.1, 0.1, 1.9, 0, 0.5),
  ],
  hall: [
    P('Floor_Diamond', 0, 0, 0, 0, 2.2),
    P('PointyTower', 0, 0.1, -0.2, 0, 0.9),
    ...[0, 1, 2, 3, 4, 5].map(i => P('Column_Round', Math.cos(i * Math.PI / 3) * 2.0, 0.1, Math.sin(i * Math.PI / 3) * 2.0, 0, 0.5)),
    P('FLAG', -0.9, 0.3, 0.7, 0, 0.5), P('FLAG', 0.9, 0.3, 0.7, 0, 0.5), P('Torch', -1.2, 0, 2.3, 0, 1.1), P('Torch', 1.2, 0, 2.3, 0, 1.1),
  ],
  den: [
    ...floor(3, 0.85, 'Floor_Modular'),
    P('Tunnel', 0, 0.2, -0.9, 0, 2.6), P('Arch_bars', 0, 0.2, 0.4, 0, 0.75),
    P('Wall_Modular', -2.4, 0.2, -0.6, Math.PI / 2, 0.85), P('Wall_Modular', 2.4, 0.2, -0.6, Math.PI / 2, 0.85),
    P('Skull', -1.4, 0.25, 1.4, 0.6, 1.3), P('Skull', 1.6, 0.25, 1.1, -0.4, 1.2),
    P('Spikes', -2.2, 0, 2.2, 0, 0.45), P('Spikes', 2.2, 0, 2.2, 0, 0.45), P('FLAG', 0, 2.6, -1.0, 0, 0.6),
  ],
  tower: [
    P('WatchTowerWRoof', 0, 0, 0, 0, 1.3), P('FLAG', 0, 1.6, 1.0, 0, 0.9),
  ],
  // walls come in three looks: a wooden palisade of upright logs (survival pack), then stone, then fortified stone with towers
  wall: [-0.96, -0.32, 0.32, 0.96].map((x, i) => P('WoodLog', x + 0.38, 1.32 - (i % 2) * 0.12, 0, 0, 0.7, Math.PI / 2)),
  // a gate: a stone arch with an iron portcullis that drops into the ground to let your own side through
  gate: [P('Arch', 0, 0, 0, 0, 0.62), P('Arch_bars', 0, 0, 0, 0, 0.6)],
  // the Wonder: a raised stone platform with stairs, four great columns, an arch, banners and the stag statue on a pedestal
  wonder: [...[-2.4, 0, 2.4].flatMap(x => [-2.4, 0, 2.4].map(z => P('Floor_SquareLarge', x, 0, z, 0, 1.22))), P('Stairs', 0, 0, 3.9, 0, 1.2), ...[[-3, -3], [3, -3], [-3, 3], [3, 3]].map(([x, z]) => P('Column', x, 0.12, z, 0, 1.25)), P('Arch', 0, 0.12, -2.8, 0, 1.3), P('Pedestal', 0, 0.12, 0, 0, 1.1), P('Statue_Stag', 0, 2.5, 0, 0, 1.1), P('Banner_wall', -3, 2.2, -3.6, 0, 0.9), P('Banner_wall', 3, 2.2, -3.6, 0, 0.9), P('FLAG', -3, 5.2, 3, 0, 1), P('FLAG', 3, 5.2, 3, 0, 1)],
  wall2: [P('Wall_Modular', 0, 0, 0, 0, 1.25), P('WallCover_Modular', 0, 2.5, 0, 0, 1.25)],
  wall3: [P('Wall_Modular', 0, 0, 0, 0, 1.25), P('WallCover_Modular', 0, 2.5, 0, 0, 1.25), P('Column', -1.25, 0, 0, 0, 0.78), P('Column', 1.25, 0, 0, 0, 0.78), P('Banner_wall', 0, 1.1, 0.3, 0, 0.9)],
  archer: [P('Tower', 0, 0, 0, 0, 1.35), P('FLAG', 0, 2.2, 0.64, 0, 0.6), P('Barrel', 1.05, 0, 0.55, 0, 0.45)],
  temple: [
    ...floor(3, 1),
    P('Stairs', 0, 0, 3.6, Math.PI, 1),
    ...[[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6], [-2.6, 0], [2.6, 0]].map(([x, z]) => P('Column_Round', x, 0.1, z, 0, 1)),
    P('Arch_Round', 0, 0.1, -2.6, 0, 1.15), P('Statue_Stag', 0, 0.1, -0.6, 0, 0.7),
    P('FLAG', -1.7, 0.1, -2.75, 0, 1), P('FLAG', 1.7, 0.1, -2.75, 0, 1), P('Torch', -3.3, 0, 3.4, 0, 1.3), P('Torch', 3.3, 0, 3.4, 0, 1.3),
  ],
};
// trees to chop and berry bushes to pick
export const NODE_PARTS = {
  grove: [P('Tree_1', 0, 0, 0, 0, 1.6), P('Tree_3', 1.8, 0, 0.9, 1, 1.5), P('Tree_1', -1.6, 0, 1.2, 2, 1.4), P('Tree_3', 0.4, 0, -1.9, 3, 1.6), P('Tree_1', -1.2, 0, -1.4, 4, 1.3), P('Tree_3', 2.0, 0, -1.5, 5, 1.3)],
  berries: [P('Bush_Large', 0, 0, 0, 0, 1.0), P('Bush_Round', 1.4, 0, 0.6, 1, 1.0), P('Bush_Round', -1.3, 0, 0.8, 2, 0.9), P('Bush_Round', 0.3, 0, -1.4, 3, 1.0), P('Bush_Round', -0.9, 0, -1.0, 4, 0.8)],
};
