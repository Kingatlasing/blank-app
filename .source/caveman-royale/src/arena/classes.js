// Gladiator types, their kit, and the weapons they carry.
// Gear models are CC0 Quaternius stand-ins; the Meshy slots are listed in ASSETS.md (trident, net, scutum, galea).

// Weapons. len = model length (m); grip = where the hand holds it, as a fraction from the butt end;
// edge = fraction of the length that is sharp (from the tip); cut/thrust = base damage;
// strike = seconds a committed swing takes; agility = how fast the weapon follows your aim (spring rate);
// twoHand = the off hand also grips the shaft; blunt = no bleeding, more knock-back; low = held underhand at the hip.
export const WEAPONS = {
  gladius: { name: 'Gladius', model: 'K_ShortSword', len: 0.78, grip: 0.1, edge: 0.72, cut: 15, thrust: 23, strike: 0.26, agility: 10, cost: 13 },
  sica: { name: 'Sica', model: 'Sword_2', len: 0.76, grip: 0.1, edge: 0.7, cut: 19, thrust: 13, strike: 0.25, agility: 10.5, cost: 13, hooks: true },
  spatha: { name: 'Sword', model: 'Sword', len: 0.84, grip: 0.1, edge: 0.75, cut: 16, thrust: 17, strike: 0.27, agility: 9.5, cost: 13 },
  hasta: { name: 'Spear', model: 'Spear', len: 2.1, grip: 0.38, edge: 0.14, cut: 7, thrust: 25, strike: 0.3, agility: 7.5, cost: 12, low: true, reach: 0.5 },
  tridens: { name: 'Trident', model: 'Spear', len: 1.95, grip: 0.32, edge: 0.16, cut: 7, thrust: 23, strike: 0.3, agility: 8, cost: 12, low: true, twoHand: true, wide: 0.06 },
  pugio: { name: 'Dagger', model: 'Dagger_2', len: 0.42, grip: 0.14, edge: 0.65, cut: 10, thrust: 16, strike: 0.19, agility: 13, cost: 8 },
  rudis: { name: 'Wooden club', model: 'K_Club', len: 0.72, grip: 0.12, edge: 0.6, cut: 11, thrust: 6, strike: 0.27, agility: 9, cost: 12, blunt: true },
  fustis: { name: 'Stick', model: 'K_Club', len: 0.62, grip: 0.12, edge: 0.6, cut: 8, thrust: 5, strike: 0.24, agility: 10, cost: 10, blunt: true },
};

// Off hand: shields are rectangles (w x h metres) in front of the forearm.
export const SHIELDS = {
  scutum: { name: 'Scutum', model: 'Shield_Heater_2', w: 0.72, h: 1.0, weight: 1.3 },
  scutumS: { name: 'Scutum', model: 'Shield_Heater', w: 0.66, h: 0.9, weight: 1.15 },
  parmula: { name: 'Parmula', model: 'Shield_Round_2', w: 0.5, h: 0.5, weight: 0.8 },
  parma: { name: 'Parma', model: 'Shield_Round', w: 0.62, h: 0.62, weight: 0.95 },
};

// armor: damage reduction per body zone. special: the E-key move.
export const CLASSES = {
  murmillo: {
    name: 'Murmillo', blurb: 'Heavy infantry. Big scutum, gladius, crested helmet, armoured sword arm. Slow but hard to hurt.',
    weapon: 'gladius', shield: 'scutum', helmet: 'K_Helmet2', hp: 115, speed: 0.9, stamina: 100, regen: 20,
    armor: { head: 0.6, rarm: 0.5, lleg: 0.4 }, special: 'charge', tint: 0x9b2d20, foe: ['thraex', 'hoplomachus'],
  },
  secutor: {
    name: 'Secutor', blurb: 'The chaser. Smooth helmet that nets slide off, scutum and gladius. Built to run down a retiarius.',
    weapon: 'gladius', shield: 'scutumS', helmet: 'K_Helmet3', hp: 110, speed: 1.0, stamina: 95, regen: 17,
    armor: { head: 0.7, rarm: 0.5, lleg: 0.35 }, special: 'charge', tint: 0x6d6a66, foe: ['retiarius'], netProof: 0.5,
  },
  thraex: {
    name: 'Thraex', blurb: 'Curved sica that hooks around shields, small square parmula, high greaves. Quick and vicious.',
    weapon: 'sica', shield: 'parmula', helmet: 'K_Helmet1', hp: 100, speed: 1.05, stamina: 105, regen: 22,
    armor: { head: 0.5, lleg: 0.4, rleg: 0.4, rarm: 0.3 }, special: 'feint', tint: 0x7a4f8a, foe: ['murmillo', 'hoplomachus'],
  },
  hoplomachus: {
    name: 'Hoplomachus', blurb: 'Long spear and round parma, like a Greek hoplite. Keeps you at the end of his point.',
    weapon: 'hasta', shield: 'parma', helmet: 'K_Helmet1', hp: 105, speed: 0.98, stamina: 100, regen: 20,
    armor: { head: 0.5, lleg: 0.4, rleg: 0.4 }, special: 'throw', tint: 0x3b5d8a, foe: ['murmillo', 'thraex'],
  },
  retiarius: {
    name: 'Retiarius', blurb: 'The net-fighter. Trident and a weighted net, no helmet, no shield. Fastest on the sand.',
    weapon: 'tridens', shield: null, helmet: null, shoulder: true, hp: 95, speed: 1.15, stamina: 120, regen: 26,
    armor: { larm: 0.5 }, special: 'net', tint: 0x4d6b3a, foe: ['secutor'],
  },
  dimachaerus: {
    name: 'Dimachaerus', blurb: 'A sword in each hand and no shield. Parries with one blade, kills with the other.',
    weapon: 'spatha', offhand: 'spatha', shield: null, helmet: 'K_Helmet1', hp: 100, speed: 1.05, stamina: 110, regen: 23,
    armor: { head: 0.5 }, special: 'double', tint: 0xb8862b, foe: ['dimachaerus'],
  },
  provocator: {
    name: 'Provocator', blurb: 'The challenger. Scutum, gladius and a bronze breastplate over the heart.',
    weapon: 'gladius', shield: 'scutumS', helmet: 'K_Helmet3', hp: 108, speed: 0.95, stamina: 100, regen: 20,
    armor: { head: 0.6, torso: 0.3, lleg: 0.35 }, special: 'charge', tint: 0x8c4a2f, foe: ['provocator'],
  },
};
export const CLASS_IDS = Object.keys(CLASSES);

export const SPECIALS = {
  charge: 'Shield charge: run shield-first into your foe and knock them off balance',
  feint: 'Feint: start a cut on one side and whip it to the other',
  throw: 'Spear throw: hurl your spear, then fight on with your dagger',
  net: 'Net throw: tangle your foe so they cannot fight back for a moment',
  double: 'Double strike: both swords cut at once',
};

// Beasts for the hunts (Quaternius CC0 animals and dinosaurs; lions and bears are Meshy slots).
// len = body length in metres; hp; speed; dmg; reach (bite distance); kind sets the behaviour.
export const BEASTS = {
  wolf: { name: 'Wolf', model: 'Wolf', len: 1.5, hp: 45, speed: 7.2, dmg: 9, reach: 1.4, cd: 1.3, tint: 0x8a8580, kind: 'pack', yaw: -Math.PI / 2, run: 'Walking', runRate: 2.2, idle: 'Idle', points: 20 },
  boar: { name: 'Boar', model: 'Pig', len: 1.35, hp: 60, speed: 6.0, dmg: 13, reach: 1.3, cd: 2.2, tint: 0x4a3426, kind: 'charge', yaw: 0, run: 'Jump', runRate: 1.6, idle: 'Idle', points: 25 },
  aurochs: { name: 'Aurochs', model: 'Cow', len: 2.6, hp: 130, speed: 6.5, dmg: 22, reach: 1.9, cd: 3.0, tint: 0x2c2420, kind: 'charge', yaw: 0, run: 'Run', walk: 'Walk', idle: 'Idle', death: 'Death', points: 45 },
  raptor: { name: 'Raptor', model: 'Velociraptor', len: 2.1, hp: 55, speed: 8.0, dmg: 11, reach: 1.6, cd: 1.1, tint: null, kind: 'pack', yaw: 0, run: 'Run', walk: 'Walk', idle: 'Idle', attack: 'Attack', death: 'Death', points: 30 },
  trex: { name: 'Tyrant lizard', model: 'Trex', len: 8.0, hp: 420, speed: 6.2, dmg: 34, reach: 3.4, cd: 2.4, tint: null, kind: 'boss', yaw: 0, run: 'Run', walk: 'Walk', idle: 'Idle', attack: 'Attack', death: 'Death', points: 150 },
  bull: { name: 'Cretan horned beast', model: 'Triceratops', len: 5.5, hp: 300, speed: 6.8, dmg: 28, reach: 2.8, cd: 3.2, tint: null, kind: 'charge', yaw: 0, run: 'Run', walk: 'Walk', idle: 'Idle', attack: 'Attack', death: 'Death', points: 110 },
};

// Names for the familia gladiatoria.
export const NAMES = ['Spiculus', 'Flamma', 'Priscus', 'Verus', 'Carpophorus', 'Crixus', 'Tetraites', 'Marcus Attilius', 'Hermes', 'Triumphus',
  'Celadus', 'Petraites', 'Asteropaeus', 'Columbus', 'Calamus', 'Felix', 'Urbicus', 'Nasica', 'Raecius', 'Amandus'];

// Difficulty: how quickly AI reads your attacks and how often it chooses well.
export const DIFFICULTY = {
  tiro: { name: 'Tiro (recruit)', react: 0.42, skill: 0.45, aggro: 0.7, dmgTaken: 0.8 },
  veteranus: { name: 'Veteranus', react: 0.3, skill: 0.65, aggro: 0.85, dmgTaken: 1 },
  primus: { name: 'Primus palus (champion)', react: 0.2, skill: 0.85, aggro: 1, dmgTaken: 1.15 },
};
