// Island types. Each match is played on one of these. They change the terrain shape and colours, sky, fog,
// water, which plants and rocks grow, and the survival rules (cold on Frostbite, thirst on Dune Sea).
// Models listed here are loaded by assets.js (nature/*.gltf from the Quaternius megakit, biome/*.glb converted
// from Quaternius / Kenney packs). See ASSETS.md.

// Fallen sticks: the Meshy stick models laid on the ground (a shrunken dead tree if they fail to load)
const STICKS = ['MeshyStick', 'MeshyStick', 'MeshyStickB'];
const MEADOW_TREES = ['CommonTree_1', 'CommonTree_2', 'CommonTree_3', 'CommonTree_1', 'CommonTree_2', 'Pine_1', 'Pine_2', 'Pine_3', 'GiantPine_2', 'TwistedTree_2'];

export const BIOMES = {
  meadow: {
    name: 'Greenwood Isle', short: 'Greenwood', icon: '🌳',
    tag: 'The classic island. Forests, meadows and rocky hills.',
    terrain: { base: 7, rough: 14, hills: 26, shelf: true },
    colors: { sand: [0.78, 0.70, 0.50], grass: [0.30, 0.48, 0.18], rock: [0.42, 0.40, 0.37], high: [0.42, 0.40, 0.37] },
    sky: { turbidity: 6, rayleigh: 1.6, elevation: 55, azimuth: 140 }, fog: [0xa9c4d6, 120, 650],
    hemi: [0xcfe6ff, 0x5a4a32, 1.1], sun: [0xfff1d6, 2.6], water: 0x1f6f8b, exposure: 0.9,
    nodes: {
      tree: [MEADOW_TREES, 680], deadtree: [['DeadTree_1', 'DeadTree_2', 'DeadTree_3'], 18],
      boulder: [['Rock_Big_1', 'Rock_Big_2', 'Rock_Medium_1', 'Rock_Medium_2', 'Rock_Medium_3'], 170],
      flintrock: [['Pebble_Square_1', 'Pebble_Square_2'], 110], grass: [['Grass_Common_Tall', 'Grass_Wispy_Tall'], 520],
      bush: [['Bush_Common', 'Bush_Large', 'Bush_Long_1'], 320], pebble: [['Pebble_Round_1', 'Pebble_Round_2'], 380],
      flintpebble: [['Pebble_Square_1'], 130], stickpile: [STICKS, 260], mushroom: [['Mushroom_Common', 'Mushroom_RedCap'], 140],
      nightshade: [['Flower_7_Group'], 70],
    },
    decor: [['Grass_Common_Short', 'Fern_1', 'Fern_2', 'Flower_3_Group', 'Plant_1', 'Grass_Common_Short'], 2600],
    // Trees grow in woods: most of them stand inside these patches, with open meadows between.
    forests: { patches: 14, radius: [45, 95], share: 0.8 },
  },
  jungle: {
    name: 'Viper Jungle', short: 'Jungle', icon: '🌴',
    tag: 'Dense, steamy and dark under the canopy. Poison plants everywhere. You never see them coming.',
    terrain: { base: 6, rough: 18, hills: 30, shelf: true },
    colors: { sand: [0.70, 0.62, 0.42], grass: [0.17, 0.36, 0.12], rock: [0.33, 0.36, 0.28], high: [0.25, 0.38, 0.18] },
    sky: { turbidity: 9, rayleigh: 2.2, elevation: 62, azimuth: 120 }, fog: [0x8fae8a, 55, 420],
    hemi: [0xd6f0c8, 0x2d3a1d, 1.0], sun: [0xfff4d0, 2.3], water: 0x2c6e5a, exposure: 0.85,
    nodes: {
      tree: [['PalmTree_1', 'PalmTree_2', 'PalmTree_3', 'TallThick_1', 'TallThick_2', 'TallThick_3', 'TallThick_4', 'GiantPine_1', 'CommonTree_2', 'CommonTree_3'], 1000],
      deadtree: [['TwistedTree_1', 'TwistedTree_2', 'TwistedTree_3'], 70],
      boulder: [['Rock_Big_1', 'Rock_Medium_1', 'Rock_Medium_3'], 110],
      flintrock: [['Pebble_Square_1', 'Pebble_Square_2'], 100], grass: [['Grass_Wispy_Tall', 'Grass_Common_Tall'], 700],
      bush: [['Bush_Large', 'Bush_Long_1', 'Bush_Long_2', 'Plant_1_Big', 'Plant_2_Big', 'Plant_7_Big'], 780], pebble: [['Pebble_Round_1', 'Pebble_Round_2'], 320],
      flintpebble: [['Pebble_Square_1'], 120], stickpile: [STICKS, 300], mushroom: [['Mushroom_RedCap', 'Mushroom_Laetiporus', 'Mushroom_Oyster'], 220],
      nightshade: [['Flower_7_Group'], 260],
    },
    decor: [['Fern_1', 'Fern_2', 'Fern_2', 'Plant_2', 'Plant_3', 'Plant_5', 'Plant_6', 'Flower_1_Group', 'Plant_1_Big'], 5200],
    forests: { patches: 26, radius: [55, 115], share: 0.85 },
    palmKind: true,
  },
  winter: {
    name: 'Frostbite Peaks', short: 'Frostbite', icon: '❄️',
    tag: 'Snow, wind and bitter cold. Make a fire, a cloak, hood and boots, or freeze to death.',
    terrain: { base: 9, rough: 18, hills: 40, shelf: true },
    colors: { sand: [0.72, 0.72, 0.70], grass: [0.88, 0.90, 0.94], rock: [0.48, 0.50, 0.55], high: [0.95, 0.96, 0.99] },
    sky: { turbidity: 3, rayleigh: 0.8, elevation: 22, azimuth: 200 }, fog: [0xd7e2ea, 60, 380],
    hemi: [0xe8f2ff, 0x8a96a8, 1.2], sun: [0xe8efff, 2.0], water: 0x4d7d93, exposure: 0.85,
    nodes: {
      tree: [['PineTree_Snow', 'PineTreeTall_Snow', 'treeSnow', 'Pine_1', 'Pine_2', 'Pine_3'], 480], deadtree: [['DeadTree_1', 'DeadTree_2', 'DeadTree_3'], 60],
      boulder: [['Rock_Big_1', 'Rock_Big_2', 'Rock_Medium_1', 'Rock_Medium_2', 'Rock_Medium_3'], 220],
      flintrock: [['Pebble_Square_1', 'Pebble_Square_2'], 120], grass: [['Grass_Wispy_Tall'], 260],
      bush: [['Bush_Common'], 90], pebble: [['Pebble_Round_1', 'Pebble_Round_2'], 380],
      flintpebble: [['Pebble_Square_1'], 130], stickpile: [STICKS, 340], mushroom: [['Mushroom_Common'], 70],
      nightshade: [['Flower_7_Group'], 30],
    },
    decor: [['Pebble_Round_1', 'Grass_Wispy_Tall'], 500],
    tints: { grass: 0xcbbf98, bush: 0x8a9a88, decor: 0xb8b8b0 },
    cold: 0.85, snow: true,
  },
  desert: {
    name: 'Dune Sea', short: 'Dune Sea', icon: '🏜️',
    tag: 'Scorching sun. Stay in the shade, craft a sun hat and a canteen, or die of thirst.',
    terrain: { base: 5, rough: 8, hills: 16, dunes: 3.5, shelf: true },
    colors: { sand: [0.86, 0.74, 0.50], grass: [0.82, 0.66, 0.42], rock: [0.62, 0.45, 0.30], high: [0.70, 0.52, 0.34] },
    sky: { turbidity: 10, rayleigh: 1.0, elevation: 70, azimuth: 160 }, fog: [0xe9d6ae, 160, 760],
    hemi: [0xfff1d8, 0x8a6a40, 1.2], sun: [0xfff0d0, 3.0], water: 0x2a9aa8, exposure: 0.95,
    nodes: {
      tree: [['PalmTree_4', 'PalmTree_5', 'PalmTree_2'], 60], deadtree: [['DeadTree_1', 'DeadTree_2', 'DeadTree_3'], 160],
      boulder: [['Rock_Big_1', 'Rock_Big_2', 'Rock_Medium_1', 'Rock_Medium_2', 'Rock_Medium_3'], 230],
      flintrock: [['Pebble_Square_1', 'Pebble_Square_2'], 140], grass: [['Grass_Wispy_Tall'], 260],
      bush: [['Bush_Common'], 70], pebble: [['Pebble_Round_1', 'Pebble_Round_2'], 380],
      flintpebble: [['Pebble_Square_1'], 140], stickpile: [STICKS, 300], mushroom: [['Mushroom_Common'], 30],
      cactus: [['Cactus_1', 'Cactus_2', 'Cactus_3'], 360], nightshade: [['Flower_7_Group'], 40],
    },
    decor: [['Skull', 'Bones', 'Pebble_Round_2', 'Grass_Wispy_Tall'], 420],
    tints: { grass: 0xc9a86a, bush: 0x9b8f5a, decor: null, boulder: 0xc49a70 },
    thirst: 0.18, hot: 2.6, palmKind: true,
  },
  volcanic: {
    name: 'Ashfall Caldera', short: 'Ashfall', icon: '🌋',
    tag: 'A smoking volcano. Black rock, ash and obsidian. Lots of flint, little cover.',
    terrain: { base: 6, rough: 10, hills: 12, cone: 78, shelf: true },
    colors: { sand: [0.13, 0.12, 0.11], grass: [0.10, 0.09, 0.085], rock: [0.06, 0.055, 0.055], high: [0.045, 0.04, 0.04] },
    sky: { turbidity: 14, rayleigh: 0.4, elevation: 14, azimuth: 250 }, fog: [0x7a5a4c, 70, 460], haze: 0.55,
    hemi: [0xffd9c0, 0x4a362e, 1.15], sun: [0xffc9a0, 2.0], water: 0x23383f, exposure: 0.9,
    nodes: {
      tree: [['TwistedTree_1', 'TwistedTree_2', 'TwistedTree_3'], 140], deadtree: [['DeadTree_1', 'DeadTree_2', 'DeadTree_3'], 260],
      boulder: [['Rock_Big_1', 'Rock_Big_2', 'Rock_Medium_1', 'Rock_Medium_2', 'Rock_Medium_3'], 300],
      flintrock: [['Rock_Medium_2', 'Pebble_Square_2'], 220], grass: [['Grass_Wispy_Tall'], 240],
      bush: [['Bush_Common'], 60], pebble: [['Pebble_Round_1', 'Pebble_Round_2'], 380],
      flintpebble: [['Pebble_Square_1'], 220], stickpile: [STICKS, 300], mushroom: [['Mushroom_Common', 'Mushroom_RedCap'], 90],
      nightshade: [['Flower_7_Group'], 60],
    },
    decor: [['Skull', 'Bones', 'Pebble_Round_1'], 380],
    tints: { tree: 0x9a8058, grass: 0x6b5a48, bush: 0x4a4a3a, boulder: 0x3a3634, flintrock: 0x141218, flintpebble: 0x141218, decor: null },
    embers: true,
  },
};
export const BIOME_IDS = Object.keys(BIOMES);

// Every model any island uses, so the loader can fetch them all once.
export function allNatureModels() {
  const s = new Set(['Pebble_Round_1']);
  for (const b of Object.values(BIOMES)) {
    for (const [list] of Object.values(b.nodes)) list.forEach((n) => s.add(n));
    b.decor[0].forEach((n) => s.add(n));
  }
  return [...s];
}
