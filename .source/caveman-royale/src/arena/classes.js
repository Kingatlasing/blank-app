// Gladiator types, their kit, and the weapons they carry.
// Gear models are free Meshy community models (CC0), listed in ASSETS.md.

// Weapons. len = model length (m); grip = where the hand holds it, as a fraction from the butt end;
// edge = fraction of the length that is sharp (from the tip); cut/thrust = base damage;
// strike = seconds a committed swing takes; agility = how fast the weapon follows your aim (spring rate);
// twoHand = the off hand also grips the shaft; blunt = no bleeding, more knock-back; low = held underhand at the hip.
export const WEAPONS = {
  gladius: { name: 'Gladius', model: 'gladius', thin: 1, len: 0.78, grip: 0.1, edge: 0.72, cut: 15, thrust: 23, strike: 0.26, agility: 10, cost: 13 },
  sica: { name: 'Sica', model: 'sica', thin: 1, len: 0.76, grip: 0.1, edge: 0.7, cut: 19, thrust: 13, strike: 0.25, agility: 10.5, cost: 13, hooks: true },
  spatha: { name: 'Sword', model: 'gladius', thin: 1, len: 0.84, grip: 0.1, edge: 0.75, cut: 16, thrust: 17, strike: 0.27, agility: 9.5, cost: 13 },
  hasta: { name: 'Spear', model: 'spear', len: 2.1, grip: 0.38, edge: 0.14, cut: 7, thrust: 25, strike: 0.3, agility: 7.5, cost: 12, low: true, reach: 0.5 },
  tridens: { name: 'Trident', model: 'trident', len: 1.95, grip: 0.32, edge: 0.16, cut: 7, thrust: 23, strike: 0.3, agility: 8, cost: 12, low: true, twoHand: true, wide: 0.06 },
  longspear: { name: 'Two-handed spear', model: 'spear', len: 2.3, grip: 0.36, edge: 0.13, cut: 9, thrust: 28, strike: 0.31, agility: 7.2, cost: 13, low: true, twoHand: true, reach: 0.6 },
  pugio: { name: 'Dagger', model: 'pugio', thin: 1, len: 0.42, grip: 0.14, edge: 0.65, cut: 10, thrust: 16, strike: 0.19, agility: 13, cost: 8 },
  rudis: { name: 'Wooden club', model: 'club', thin: 1, len: 0.72, grip: 0.12, edge: 0.6, cut: 11, thrust: 6, strike: 0.27, agility: 9, cost: 12, blunt: true },
  fustis: { name: 'Stick', model: 'club', thin: 0.8, len: 0.62, grip: 0.12, edge: 0.6, cut: 8, thrust: 5, strike: 0.24, agility: 10, cost: 10, blunt: true },
};

// Off hand: shields are rectangles (w x h metres) in front of the forearm.
export const SHIELDS = {
  scutum: { name: 'Scutum', model: 'scutum', w: 0.72, h: 1.0, weight: 1.3 },
  scutumS: { name: 'Scutum', model: 'scutum2', w: 0.66, h: 0.9, weight: 1.15 },
  parmula: { name: 'Parmula', model: 'parmula', w: 0.5, h: 0.5, weight: 0.8 },
  parma: { name: 'Parma', model: 'parma', w: 0.62, h: 0.62, weight: 0.95 },
};

// armor: damage reduction per body zone. special: the E-key move.
export const CLASSES = {
  murmillo: {
    name: 'Murmillo', blurb: 'Heavy infantry. Big scutum, gladius, crested helmet, armoured sword arm. Slow but hard to hurt.',
    weapon: 'gladius', shield: 'scutum', helmet: 'helm_murmillo', hp: 115, speed: 0.9, stamina: 100, regen: 20,
    armor: { head: 0.6, rarm: 0.5, lleg: 0.4 }, special: 'charge', tint: 0x9b2d20, foe: ['thraex', 'hoplomachus'],
  },
  secutor: {
    name: 'Secutor', blurb: 'The chaser. Smooth helmet that nets slide off, scutum and gladius. Built to run down a retiarius.',
    weapon: 'gladius', shield: 'scutumS', helmet: 'helm_secutor', hp: 110, speed: 1.0, stamina: 95, regen: 17,
    armor: { head: 0.7, rarm: 0.5, lleg: 0.35 }, special: 'charge', tint: 0x6d6a66, foe: ['retiarius'], netProof: 0.5,
  },
  thraex: {
    name: 'Thraex', blurb: 'Curved sica that hooks around shields, small square parmula, high greaves. Quick and vicious.',
    weapon: 'sica', shield: 'parmula', helmet: 'helm_murmillo', hp: 100, speed: 1.05, stamina: 105, regen: 22,
    armor: { head: 0.5, lleg: 0.4, rleg: 0.4, rarm: 0.3 }, special: 'feint', tint: 0x7a4f8a, foe: ['murmillo', 'hoplomachus'],
  },
  hoplomachus: {
    name: 'Hoplomachus', blurb: 'Long spear and round parma, like a Greek hoplite. Keeps you at the end of his point.',
    weapon: 'hasta', shield: 'parma', helmet: 'helm_murmillo', hp: 105, speed: 0.98, stamina: 100, regen: 20,
    armor: { head: 0.5, lleg: 0.4, rleg: 0.4 }, special: 'throw', tint: 0x3b5d8a, foe: ['murmillo', 'thraex'],
  },
  retiarius: {
    name: 'Retiarius', blurb: 'The net-fighter. Trident and a weighted net, no helmet, no shield. Fastest on the sand.',
    weapon: 'tridens', shield: null, helmet: null, hp: 95, speed: 1.15, stamina: 120, regen: 26,
    armor: { larm: 0.5 }, special: 'net', tint: 0x4d6b3a, foe: ['secutor'],
  },
  dimachaerus: {
    name: 'Dimachaerus', blurb: 'A sword in each hand and no shield. Parries with one blade, kills with the other.',
    weapon: 'spatha', offhand: 'spatha', shield: null, helmet: 'helm_murmillo', hp: 100, speed: 1.05, stamina: 110, regen: 23,
    armor: { head: 0.5 }, special: 'double', tint: 0xb8862b, foe: ['dimachaerus'],
  },
  provocator: {
    name: 'Provocator', blurb: 'The challenger. Scutum, gladius and a bronze breastplate over the heart.',
    weapon: 'gladius', shield: 'scutumS', helmet: 'helm_secutor', hp: 108, speed: 0.95, stamina: 100, regen: 20,
    armor: { head: 0.6, torso: 0.3, lleg: 0.35 }, special: 'charge', tint: 0x8c4a2f, foe: ['provocator'],
  },
};
export const CLASS_IDS = Object.keys(CLASSES);

// Kits: what you carry into the arena. 'class' keeps the type's own kit; the others swap weapons and the special.
export const KITS = {
  class: { name: 'Type\'s own kit' },
  shield: { name: 'Sword and shield', weapon: 'gladius', shield: 'scutumS', offhand: null, special: 'charge' },
  dual: { name: 'Two swords', weapon: 'spatha', shield: null, offhand: 'spatha', special: 'double' },
  twohand: { name: 'Two-handed spear', weapon: 'longspear', shield: null, offhand: null, special: 'lunge' },
  net: { name: 'Trident and net', weapon: 'tridens', shield: null, offhand: null, special: 'net' },
};
export const KIT_IDS = Object.keys(KITS);
export function resolveKit(cls, kit) {
  const d = CLASSES[cls], k = KITS[kit];
  if (!k || kit === 'class') return { weapon: d.weapon, shield: d.shield, offhand: d.offhand || null, special: d.special };
  return { weapon: k.weapon, shield: k.shield, offhand: k.offhand, special: k.special };
}

export const SPECIALS = {
  lunge: 'Lunge: a long two-handed thrust that drives through a guard',
  charge: 'Shield charge: run shield-first into your foe and knock them off balance',
  feint: 'Feint: start a cut on one side and whip it to the other',
  throw: 'Spear throw: hurl your spear, then fight on with your dagger',
  net: 'Net throw: tangle your foe so they cannot fight back for a moment',
  double: 'Double strike: both swords cut at once',
};

// Beasts for the hunts: Meshy community animals, rigged and animated in Blender (tools/rig/quad.py).
// len = body length in metres; hp; speed; dmg; reach (bite distance); kind sets the behaviour.
// The rigged models face +Z, the game's forward is -Z, hence yaw = PI.
const CLIPS = { run: 'Run', walk: 'Walk', idle: 'Idle', attack: 'Attack', death: 'Death' };
export const BEASTS = {
  wolf: { name: 'Wolf', model: 'wolf', len: 1.5, hp: 45, speed: 7.2, dmg: 9, reach: 1.4, cd: 1.3, tint: null, kind: 'pack', yaw: Math.PI, ...CLIPS, points: 20 },
  boar: { name: 'Boar', model: 'boar', len: 1.4, hp: 60, speed: 6.0, dmg: 13, reach: 1.3, cd: 2.2, tint: null, kind: 'charge', yaw: Math.PI, ...CLIPS, points: 25 },
  bear: { name: 'Bear', model: 'bear', len: 2.3, hp: 150, speed: 6.4, dmg: 24, reach: 1.8, cd: 2.4, tint: null, kind: 'boss', yaw: Math.PI, ...CLIPS, points: 60 },
  lion: { name: 'Lion', model: 'lion', len: 2.4, hp: 110, speed: 7.6, dmg: 20, reach: 1.9, cd: 1.6, tint: null, kind: 'pack', yaw: Math.PI, ...CLIPS, points: 50 },
  bull: { name: 'Cretan bull', model: 'bull', len: 3.0, hp: 260, speed: 6.8, dmg: 28, reach: 2.4, cd: 3.2, tint: null, kind: 'charge', yaw: Math.PI, ...CLIPS, points: 110 },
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
