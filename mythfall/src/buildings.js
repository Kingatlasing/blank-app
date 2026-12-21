// How each building is put together from downloaded kit pieces (Quaternius Modular Ruins and Modular Dungeon).
// Nothing is drawn: every entry is a kit model placed at [x, y, z], turned by ry and scaled by s. The front faces +z.
// 'FLAG' is the kit's wall flag, coloured for the owner.
const P = (name, x, y, z, ry = 0, s = 1) => ({ name, x, y, z, ry, s });
const floor = (n, size, piece = 'Floor_SquareLarge') => { const out = []; const step = 1.98 * size; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) out.push(P(piece, (i - (n - 1) / 2) * step, 0, (j - (n - 1) / 2) * step, 0, size)); return out; };
export const BUILD_PARTS = {
  house: [
    ...floor(2, 0.85),
    P('Wall', -0.85, 0.08, -1.55, 0, 0.85), P('Wall', 0.85, 0.08, -1.55, 0, 0.85),
    P('Wall', -1.55, 0.08, -0.85, Math.PI / 2, 0.85), P('Wall', -1.55, 0.08, 0.85, Math.PI / 2, 0.85),
    P('Wall', 1.55, 0.08, -0.85, Math.PI / 2, 0.85), P('Wall_Broken', 1.55, 0.08, 0.85, Math.PI / 2, 0.85),
    P('Arch_Round', 0, 0.08, 1.55, 0, 0.5), P('FLAG', 0, 0.5, -1.38, 0, 0.6),
    P('Barrel', -2.1, 0, 1.2, 0, 0.6), P('Crate', 2.1, 0, 1.4, 0.4, 0.6),
  ],
  farm: [
    ...[-1.3, 0, 1.3].flatMap(x => [-1.3, 0, 1.3].map(z => P('Bush_Round', x, 0, z, (x + z) * 2, 0.75))),
    P('Column_Round_Short', -2.1, 0, -2.1, 0, 0.45), P('Column_Round_Short', 2.1, 0, -2.1, 0, 0.45), P('Column_Round_Short', -2.1, 0, 2.1, 0, 0.45), P('Column_Round_Short', 2.1, 0, 2.1, 0, 0.45),
    P('Bucket', 2.3, 0, 0.3, 0, 1.2), P('FLAG', -2.1, 0.8, -2.1, 0, 0.4),
  ],
  store: [
    ...floor(2, 0.8),
    P('Crate', -0.8, 0.1, -0.8, 0.2, 0.55), P('Crate', -0.8, 0.82, -0.8, 0.9, 0.5), P('Crate', 0.2, 0.1, -1.0, 0, 0.55),
    P('Barrel', 0.9, 0.1, -0.2, 0, 0.55), P('Barrel', 0.9, 0.1, 0.6, 0, 0.55), P('Chest', -0.6, 0.1, 0.7, 0.3, 0.7),
    P('Cart', 2.5, 0, 0.2, Math.PI / 2, 0.5), P('FLAG', -1.5, 0.1, -1.5, Math.PI / 4, 0.6),
  ],
  barracks: [
    ...floor(3, 0.8),
    P('Wall_Modular', -1.6, 0.1, -2.35, 0, 0.8), P('Wall_Modular', 0, 0.1, -2.35, 0, 0.8), P('Wall_Modular', 1.6, 0.1, -2.35, 0, 0.8),
    P('Sword_WallMount', -1.6, 1.0, -2.1, 0, 0.9), P('Sword_WallMount', 1.6, 1.0, -2.1, 0, 0.9), P('FLAG', 0, 0.6, -2.08, 0, 0.75),
    P('Column', -2.3, 0.1, 2.3, 0, 0.45), P('Column', 2.3, 0.1, 2.3, 0, 0.45),
    P('Table_Big', 1.0, 0.1, 0.4, 0, 0.55), P('Woodfire', -1.0, 0.1, 0.6, 0, 0.9), P('Barrel', -2.0, 0.1, -1.2, 0, 0.5),
  ],
  hall: [
    P('Floor_Diamond', 0, 0, 0, 0, 2.2),
    ...[0, 1, 2, 3, 4, 5].map(i => P('Column_Round', Math.cos(i * Math.PI / 3) * 2.0, 0.1, Math.sin(i * Math.PI / 3) * 2.0, 0, 0.62)),
    P('Pedestal', 0, 0.1, 0, 0, 0.55), P('Vase', 0, 1.3, 0, 0, 2.2), P('Arch_Round', 0, 0.1, -2.3, 0, 0.75),
    P('FLAG', -0.9, 0.3, -2.2, 0, 0.5), P('FLAG', 0.9, 0.3, -2.2, 0, 0.5), P('Torch', -1.2, 0, 2.3, 0, 1.1), P('Torch', 1.2, 0, 2.3, 0, 1.1),
  ],
  den: [
    ...floor(3, 0.85, 'Floor_Modular').map(p => ({ ...p, s: p.s })),
    P('Arch', 0, 0.2, -1.6, 0, 0.8), P('Arch_bars', 0, 0.2, -1.9, 0, 0.75),
    P('Wall_Modular', -2.4, 0.2, -0.6, Math.PI / 2, 0.85), P('Wall_Modular', 2.4, 0.2, -0.6, Math.PI / 2, 0.85),
    P('Skull', -1.4, 0.25, 1.2, 0.6, 1.3), P('Skull', 1.6, 0.25, 0.8, -0.4, 1.2), P('Floor_BricksSeparate', 0.6, 0.2, 1.6, 0.5, 1),
    P('Spikes', -2.2, 0, 2.2, 0, 0.45), P('Spikes', 2.2, 0, 2.2, 0, 0.45), P('FLAG', 0, 2.0, -1.2, 0, 0.6),
  ],
  tower: [
    P('Column_Round', 0, 0, 0, 0, 1.1), P('Floor_SquareLarge', 0, 4.4, 0, 0, 0.8), P('Torch', 0, 4.5, 0, 0, 1.4), P('FLAG', 0, 1.4, 0.4, 0, 1),
  ],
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
