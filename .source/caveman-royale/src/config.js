// Game data: items, weapons, recipes, harvesting rules, zone phases, skins.

export const MATCH = {
  players: 30,
  islandRadius: 360,
  worldSize: 900,
  waterLevel: 0,
  supplyCrateTimes: [75, 200, 330], // seconds after everyone wakes up
  wakeTime: 6.5, // seconds of the "waking up in the arena" intro
};

// Zone phases: wait (s) then shrink (s) to radius. Gas damage/s outside the circle,
// lava follows behind the gas edge and burns much harder.
export const ZONE_PHASES = [
  { wait: 90, shrink: 60, radius: 240, gas: 1, lava: 6 },
  { wait: 60, shrink: 50, radius: 150, gas: 2, lava: 8 },
  { wait: 50, shrink: 40, radius: 85, gas: 3, lava: 10 },
  { wait: 40, shrink: 35, radius: 40, gas: 5, lava: 14 },
  { wait: 30, shrink: 30, radius: 12, gas: 8, lava: 20 },
  { wait: 20, shrink: 30, radius: 0, gas: 12, lava: 30 },
];
export const LAVA_LAG = 45; // lava edge trails the gas edge by this many metres

// kind: material | weapon | ammo | consumable | armor | clothing | place
// dur = uses before the item breaks (weapons and tools). edge = can be re-sharpened with flint.
// wield = a material you can also swing (sticks). fire = recipe needs flint + rock to strike a spark, or a fire nearby.
export const ITEMS = {
  rock:     { name: 'Rock', kind: 'weapon', stack: 10, icon: '🪨', desc: 'Strike with left click. Aim (right click) then left click to throw. Strike it on flint to make sparks.' },
  stick:    { name: 'Stick', kind: 'material', wield: true, stack: 30, icon: '🥢', desc: 'Building material. Hold it in your hotbar to swing it as a club when you have nothing better.' },
  flint:    { name: 'Flint', kind: 'material', stack: 20, icon: '🔺', desc: 'Sharp stone for blades and tips. Strike it with a rock to start fires. Sharpens blades.' },
  fiber:    { name: 'Grass Fiber', kind: 'material', stack: 40, icon: '🌾', desc: 'Twisted into cord and bandages.' },
  bark:     { name: 'Bark', kind: 'material', stack: 30, icon: '🟫', desc: 'Strip from trees with a knife.' },
  wood:     { name: 'Wood', kind: 'material', stack: 40, icon: '🪵', desc: 'Chop trees with an axe.' },
  stone:    { name: 'Stone', kind: 'material', stack: 40, icon: '⬜', desc: 'Break boulders with a rock, hammer or pickaxe.' },
  nightshade: { name: 'Nightshade', kind: 'material', stack: 20, icon: '🫐', desc: 'Poisonous purple plant. Mash it into poison for darts.' },
  poison:   { name: 'Poison Paste', kind: 'material', stack: 20, icon: '🧪', desc: 'Nightshade mashed with a mushroom. Coats blowgun darts.' },
  mushroom: { name: 'Mushroom', kind: 'consumable', stack: 10, icon: '🍄', desc: 'Eat to heal 12 HP.', heal: 12, useTime: 1.0, healCap: 150 },
  bandage:  { name: 'Bandage', kind: 'consumable', stack: 10, icon: '🩹', desc: 'Stops bleeding and heals 30 HP (up to 140).', heal: 30, useTime: 2.5, healCap: 140, stopsBleed: true },
  cactus:   { name: 'Cactus Flesh', kind: 'consumable', stack: 10, icon: '🌵', desc: 'Juicy. Quenches 25 thirst.', heal: 2, drink: 25, useTime: 1.0, healCap: 150 },
  canteen:  { name: 'Leather Canteen', kind: 'consumable', stack: 1, icon: '🫗', charges: 4, desc: 'Holds 4 drinks (35 thirst each). Refill it at any water (E).', drink: 35, useTime: 1.2, healCap: 999 },
  campfire: { name: 'Campfire', kind: 'place', stack: 3, icon: '🏕️', desc: 'Left click to set it down. Keeps you warm, lights torches and lets you craft fire gear. Burns for 3 minutes.' },
  arrow:    { name: 'Arrow', kind: 'ammo', stack: 30, icon: '➶', desc: 'Ammo for the bow. Makes the target bleed.' },
  firearrow:{ name: 'Fire Arrow', kind: 'ammo', stack: 20, icon: '➶<i class="fl">🔥</i>', desc: 'Sets people and plants on fire. Press reload with the bow to switch arrows.' },
  dart:     { name: 'Dart', kind: 'ammo', stack: 30, icon: '🪡', desc: 'Blowgun ammo. Light damage.' },
  poisondart:{ name: 'Poison Dart', kind: 'ammo', stack: 30, icon: '🪡<i class="fl">☠️</i>', desc: 'Blowgun ammo that poisons: damage over time and slower movement.' },
  pin:      { name: 'Flint Pin', kind: 'ammo', stack: 40, icon: '📍', desc: 'Ammo for the pin gun.' },
  sharpstick:{ name: 'Sharpened Stick', kind: 'weapon', stack: 1, dur: 30, edge: true, icon: '🗡️', desc: 'A stick whittled to a point. Quick stabs that cause bleeding.' },
  knife:    { name: 'Flint Knife', kind: 'weapon', stack: 1, dur: 70, edge: true, icon: '🔪', desc: 'Fast melee that leaves the target bleeding. Strips bark and cuts lots of grass fiber.' },
  club:     { name: 'Wooden Club', kind: 'weapon', stack: 1, dur: 60, icon: '🏏', desc: 'Heavy blunt hits that knock the wind out of people (they attack slower for a moment).' },
  hammer:   { name: 'Stone Hammer', kind: 'weapon', stack: 1, dur: 80, icon: '🔨', desc: 'Blunt and brutal. Stuns on hit and breaks boulders for stone.' },
  axe:      { name: 'Stone Axe', kind: 'weapon', stack: 1, dur: 90, edge: true, icon: '🪓', desc: 'Chops trees into wood and branches. Solid melee, causes bleeding.' },
  pickaxe:  { name: 'Stone Pickaxe', kind: 'weapon', stack: 1, dur: 90, icon: '⛏️', desc: 'Breaks boulders into stone and flint.' },
  spear:    { name: 'Flint Spear', kind: 'weapon', stack: 1, dur: 60, edge: true, icon: '🔱', desc: 'Long reach, causes bleeding. Aim then left click to throw it.' },
  firespear:{ name: 'Fire Spear', kind: 'weapon', stack: 1, dur: 45, edge: true, icon: '🔱<i class="fl">🔥</i>', desc: 'A spear wrapped in burning bark. Sets targets on fire. Throwable.' },
  torch:    { name: 'Torch', kind: 'weapon', stack: 1, dur: 150, burns: true, icon: '🔥', desc: 'Lights the dark, keeps you warm and sets things on fire. Burns out after about 2.5 minutes.' },
  bow:      { name: 'Hunting Bow', kind: 'weapon', stack: 1, dur: 80, icon: '🏹', desc: 'Hold aim, left click to loose an arrow. Reload key switches between arrows and fire arrows.' },
  blowgun:  { name: 'Blowgun', kind: 'weapon', stack: 1, dur: 80, icon: '🎋', desc: 'Silent hollow reed. Fires darts or poison darts. Reload key switches darts.' },
  pingun:   { name: 'Pin Gun', kind: 'weapon', stack: 1, dur: 120, icon: '🎯', desc: 'Primitive spring launcher. Fast flint pins, 6 per load. Uses flint pins.' },
  barkplate:  { name: 'Bark Chest Plate', kind: 'armor', stack: 1, icon: '🛡️', armor: 35, absorb: 0.5, useTime: 1.2, desc: 'Lashed bark plates. 35 armor, soaks half of every hit. Craft it and you put it on.' },
  stoneplate: { name: 'Stone Chest Plate', kind: 'armor', stack: 1, icon: '🪨', armor: 70, absorb: 0.6, useTime: 1.6, desc: 'Flat stones bound in bark. 70 armor, soaks 60% of every hit. Heavy but tough.' },
  cloak:    { name: 'Fur & Fiber Cloak', kind: 'clothing', slot: 'body', stack: 1, icon: '🧥', warmth: 0.35, useTime: 1.5, desc: 'Thick woven cloak. The cold bites about 3 times slower.' },
  hood:     { name: 'Woven Hood', kind: 'clothing', slot: 'head', stack: 1, icon: '🧣', warmth: 0.7, useTime: 1.0, desc: 'Grass and bark hood. Keeps your head warm in the snow.' },
  boots:    { name: 'Bark Boots', kind: 'clothing', slot: 'feet', stack: 1, icon: '🥾', warmth: 0.75, useTime: 1.2, desc: 'Bark wrapped round your feet. Less cold from the snow.' },
  sunhat:   { name: 'Palm Sun Hat', kind: 'clothing', slot: 'head', stack: 1, icon: '👒', shade: 0.45, useTime: 1.0, desc: 'Woven wide-brim hat. The desert sun dries you out half as fast.' },
};

// Ammo each ranged weapon can fire, in order of preference (reload key cycles).
export const AMMO = { bow: ['arrow', 'firearrow'], blowgun: ['poisondart', 'dart'], pingun: ['pin'] };

// Weapon behaviour. dmg = body damage (head x1.6). range in metres for melee.
// bleed = how hard a hit makes the target bleed, burn = seconds on fire, stun = seconds of slowed attacks.
export const WEAPONS = {
  fist:    { melee: true, dmg: 5,  range: 1.8, rate: 0.45, harvest: 'fist', anim: 'Punch_Jab' },
  stick:   { melee: true, dmg: 7,  range: 2.1, rate: 0.5, harvest: 'rock', anim: 'Sword_Attack', stun: 0.15 },
  rock:    { melee: true, dmg: 10, range: 2.0, rate: 0.6, harvest: 'rock', anim: 'Sword_Attack', stun: 0.2, throwable: { dmg: 20, speed: 28, gravity: 14, consume: true } },
  sharpstick: { melee: true, dmg: 11, range: 2.3, rate: 0.45, harvest: 'fist', anim: 'Punch_Cross', bleed: 0.6 },
  knife:   { melee: true, dmg: 13, range: 2.1, rate: 0.4, harvest: 'knife', anim: 'Sword_Attack', bleed: 1 },
  club:    { melee: true, dmg: 17, range: 2.4, rate: 0.8, harvest: 'rock', anim: 'Sword_Attack_Standing', stun: 0.6 },
  hammer:  { melee: true, dmg: 21, range: 2.3, rate: 0.9, harvest: 'hammer', anim: 'Sword_Attack_Standing', stun: 0.9 },
  axe:     { melee: true, dmg: 21, range: 2.4, rate: 0.75, harvest: 'axe', anim: 'Sword_Attack_Standing', bleed: 0.7 },
  pickaxe: { melee: true, dmg: 18, range: 2.4, rate: 0.8, harvest: 'pickaxe', anim: 'Sword_Attack_Standing', bleed: 0.4 },
  spear:   { melee: true, dmg: 24, range: 3.2, rate: 0.85, harvest: 'fist', anim: 'Punch_Cross', bleed: 0.8, throwable: { dmg: 42, speed: 34, gravity: 10, consume: true } },
  firespear: { melee: true, dmg: 22, range: 3.2, rate: 0.85, harvest: 'fist', anim: 'Punch_Cross', burn: 3, throwable: { dmg: 38, speed: 34, gravity: 10, consume: true, burn: 5 } },
  torch:   { melee: true, dmg: 8,  range: 2.2, rate: 0.6, harvest: 'fist', anim: 'Sword_Attack', burn: 3 },
  bow:     { ranged: true, dmg: 32, speed: 70, gravity: 9.8, rate: 0.9, spread: 0.004, harvest: 'fist', anim: 'Pistol_Shoot', zoom: 2.0 },
  blowgun: { ranged: true, dmg: 5, speed: 48, gravity: 6, rate: 0.7, spread: 0.006, harvest: 'fist', anim: 'Pistol_Shoot', zoom: 1.5 },
  pingun:  { ranged: true, dmg: 14, speed: 95, gravity: 4, rate: 0.22, mag: 6, reload: 2.0, spread: 0.012, harvest: 'fist', anim: 'Pistol_Shoot', zoom: 1.6 },
};
// What each kind of ammo adds on hit.
export const AMMO_FX = { arrow: { bleed: 0.8 }, firearrow: { burn: 5, dmgMul: 0.8 }, dart: {}, poisondart: { poison: 9 }, pin: { bleed: 0.3 } };

// Status effects
export const STATUS = {
  maxHp: 150,
  bleedPerHit: 0.45,   // HP/s added per bleeding hit (times the weapon's bleed)
  bleedMax: 1.8,       // slow bleed never gets faster than this
  bleedTimer: 60,      // seconds you have to bandage before you start bleeding out
  bleedOut: 4,         // HP/s once the timer runs out
  burnDps: 5, poisonDps: 2.2, poisonSlow: 0.8,
};

// Harvest rules: node kind -> harvest tool -> yields. Missing entry = this tool does nothing.
// [item, min, max, chance]
const TREE = {
  fist:    { yields: [['stick', 1, 1, 0.5]], dmg: 1, msg: 'Snap off a branch. An axe gets real wood.' },
  rock:    { yields: [['stick', 1, 1, 1]], dmg: 1 },
  knife:   { yields: [['bark', 1, 2, 1], ['fiber', 0, 1, 0.3]], dmg: 1 },
  axe:     { yields: [['wood', 2, 3, 1], ['stick', 1, 2, 0.7]], dmg: 2 },
  pickaxe: { yields: [['stick', 1, 1, 1]], dmg: 1 },
  hammer:  { yields: [['stick', 1, 2, 1]], dmg: 1 },
};
export const HARVEST = {
  tree: TREE,
  palm: { ...TREE, knife: { yields: [['fiber', 2, 3, 1], ['bark', 1, 1, 0.6]], dmg: 1 } },
  deadtree: {
    fist:    { yields: [['stick', 1, 2, 1]], dmg: 1 },
    rock:    { yields: [['stick', 1, 2, 1]], dmg: 1 },
    knife:   { yields: [['bark', 1, 1, 1], ['stick', 1, 1, 1]], dmg: 1 },
    axe:     { yields: [['wood', 1, 2, 1], ['stick', 2, 3, 1]], dmg: 2 },
    pickaxe: { yields: [['stick', 1, 2, 1]], dmg: 1 },
    hammer:  { yields: [['stick', 1, 2, 1]], dmg: 1 },
  },
  boulder: {
    fist:    { yields: [], dmg: 0, msg: 'Too hard. Hit it with a rock, hammer or pickaxe.' },
    rock:    { yields: [['stone', 1, 1, 1], ['flint', 1, 1, 0.25]], dmg: 1 },
    knife:   { yields: [], dmg: 0, msg: 'Your knife would shatter. Use a rock, hammer or pickaxe.' },
    axe:     { yields: [['stone', 1, 1, 0.5]], dmg: 1 },
    hammer:  { yields: [['stone', 2, 3, 1], ['flint', 1, 1, 0.35]], dmg: 2 },
    pickaxe: { yields: [['stone', 2, 4, 1], ['flint', 1, 1, 0.6]], dmg: 2 },
  },
  flintrock: {
    fist:    { yields: [], dmg: 0, msg: 'Knock flint loose with a rock or pickaxe.' },
    rock:    { yields: [['flint', 1, 1, 1]], dmg: 1 },
    knife:   { yields: [], dmg: 0, msg: 'Knock flint loose with a rock or pickaxe.' },
    axe:     { yields: [['flint', 1, 1, 0.5]], dmg: 1 },
    hammer:  { yields: [['flint', 1, 2, 1]], dmg: 2 },
    pickaxe: { yields: [['flint', 2, 3, 1]], dmg: 2 },
  },
  grass: {
    fist:    { yields: [['fiber', 1, 1, 1]], dmg: 1 },
    rock:    { yields: [['fiber', 1, 1, 1]], dmg: 1 },
    knife:   { yields: [['fiber', 2, 3, 1]], dmg: 1 },
    axe:     { yields: [['fiber', 1, 2, 1]], dmg: 1 },
    pickaxe: { yields: [['fiber', 1, 1, 1]], dmg: 1 },
    hammer:  { yields: [['fiber', 1, 1, 1]], dmg: 1 },
  },
  bush: {
    fist:    { yields: [['stick', 1, 1, 0.6], ['fiber', 1, 1, 0.6]], dmg: 1 },
    rock:    { yields: [['stick', 1, 1, 0.6], ['fiber', 1, 1, 0.6]], dmg: 1 },
    knife:   { yields: [['fiber', 2, 2, 1], ['stick', 1, 1, 1]], dmg: 1 },
    axe:     { yields: [['stick', 2, 2, 1]], dmg: 1 },
    pickaxe: { yields: [['stick', 1, 1, 1]], dmg: 1 },
    hammer:  { yields: [['stick', 1, 1, 1]], dmg: 1 },
  },
  cactus: {
    fist:    { yields: [], dmg: 0, hurt: 4, msg: 'Ouch! Spines. Cut it with a knife or axe.' },
    rock:    { yields: [['cactus', 1, 1, 0.5]], dmg: 1 },
    knife:   { yields: [['cactus', 1, 2, 1], ['fiber', 1, 1, 0.5]], dmg: 1 },
    axe:     { yields: [['cactus', 1, 2, 1]], dmg: 2 },
    pickaxe: { yields: [['cactus', 1, 1, 1]], dmg: 1 },
    hammer:  { yields: [['cactus', 1, 1, 0.7]], dmg: 1 },
  },
};
for (const k of Object.keys(HARVEST)) HARVEST[k].fire ||= HARVEST[k].fist;

// Node health in hits (dmg per hit from HARVEST). burnable nodes catch fire from torches and fire arrows.
export const NODE_HP = { tree: 8, palm: 6, deadtree: 5, boulder: 10, flintrock: 4, grass: 2, bush: 3, cactus: 3 };
export const BURNABLE = new Set(['tree', 'palm', 'deadtree', 'grass', 'bush']);

// Ground pickups (press E)
export const PICKUPS = {
  pebble: { item: 'rock', count: 1 },
  flintpebble: { item: 'flint', count: 1 },
  stickpile: { item: 'stick', count: 2 },
  mushroom: { item: 'mushroom', count: 1 },
  nightshade: { item: 'nightshade', count: 2 },
};

// needs = tool items that must be in your inventory (not consumed). needsAny = one of these is enough.
// fire = needs a spark (flint + rock in your bag) or a burning campfire within 5 m.
export const RECIPES = [
  { out: 'sharpstick', count: 1, cost: { stick: 1 }, needsAny: ['knife', 'flint'], time: 1.0 },
  { out: 'knife', count: 1, cost: { flint: 1, stick: 1, fiber: 1 }, needs: [], time: 1.5 },
  { out: 'bandage', count: 2, cost: { fiber: 3 }, needs: [], time: 1.2 },
  { out: 'campfire', count: 1, cost: { stick: 4, wood: 1 }, needs: [], fire: true, time: 2 },
  { out: 'torch', count: 1, cost: { stick: 1, fiber: 2, bark: 1 }, needs: [], fire: true, time: 1.5 },
  { out: 'club', count: 1, cost: { wood: 2, fiber: 1 }, needs: ['knife'], time: 1.5 },
  { out: 'hammer', count: 1, cost: { stone: 2, stick: 2, fiber: 2 }, needs: [], time: 2 },
  { out: 'axe', count: 1, cost: { stone: 2, stick: 2, fiber: 2 }, needs: ['knife'], time: 2 },
  { out: 'spear', count: 1, cost: { sharpstick: 1, flint: 1, fiber: 1 }, needs: ['knife'], time: 2 },
  { out: 'firespear', count: 1, cost: { spear: 1, bark: 1, fiber: 2 }, needs: [], fire: true, time: 1.5 },
  { out: 'pickaxe', count: 1, cost: { stone: 3, flint: 1, wood: 2, fiber: 2 }, needs: ['axe'], time: 2.5 },
  { out: 'bow', count: 1, cost: { wood: 3, fiber: 4, bark: 1 }, needs: ['knife'], time: 2.5 },
  { out: 'arrow', count: 5, cost: { stick: 2, flint: 1 }, needs: ['knife'], time: 1.5 },
  { out: 'firearrow', count: 4, cost: { arrow: 4, fiber: 1, bark: 1 }, needs: [], fire: true, time: 1.5 },
  { out: 'blowgun', count: 1, cost: { stick: 3, bark: 1, fiber: 1 }, needs: ['knife'], time: 2 },
  { out: 'dart', count: 6, cost: { stick: 1, fiber: 1 }, needs: ['knife'], time: 1.2 },
  { out: 'poison', count: 2, cost: { nightshade: 2, mushroom: 1 }, needsAny: ['rock', 'hammer'], time: 1.5 },
  { out: 'poisondart', count: 6, cost: { dart: 6, poison: 1 }, needs: [], time: 1.2 },
  { out: 'pingun', count: 1, cost: { wood: 4, bark: 3, fiber: 3, flint: 2, stone: 2 }, needs: ['axe', 'knife'], time: 3 },
  { out: 'pin', count: 8, cost: { flint: 1, stick: 1 }, needs: ['knife'], time: 1.2 },
  { out: 'canteen', count: 1, cost: { bark: 3, fiber: 3 }, needs: ['knife'], time: 2 },
  { out: 'cloak', count: 1, cost: { fiber: 10, bark: 4 }, needs: ['knife'], time: 3 },
  { out: 'hood', count: 1, cost: { fiber: 5, bark: 2 }, needs: ['knife'], time: 2 },
  { out: 'boots', count: 1, cost: { bark: 3, fiber: 3 }, needs: ['knife'], time: 2 },
  { out: 'sunhat', count: 1, cost: { fiber: 6 }, needs: [], time: 2 },
  { out: 'barkplate', count: 1, cost: { bark: 4, fiber: 4, stick: 2 }, needs: ['knife'], time: 2.5 },
  { out: 'stoneplate', count: 1, cost: { stone: 5, bark: 3, fiber: 5, wood: 2 }, needs: ['axe'], time: 3.5 },
];
for (const r of RECIPES) r.needs ||= [];

// Supply crate loot tables (each crate rolls 3 entries)
export const CRATE_LOOT = [
  [['pingun', 1], ['pin', 24]],
  [['bow', 1], ['arrow', 15]],
  [['bandage', 4]],
  [['hammer', 1], ['bandage', 2]],
  [['blowgun', 1], ['poisondart', 12]],
  [['torch', 1], ['firearrow', 8]],
  [['firespear', 1]],
  [['canteen', 1], ['cloak', 1]],
  [['sunhat', 1], ['hood', 1], ['boots', 1]],
  [['pickaxe', 1]],
  [['spear', 1]],
  [['axe', 1]],
  [['pin', 16]],
  [['arrow', 10]],
  [['stoneplate', 1]],
  [['barkplate', 1], ['bandage', 2]],
];

// Cosmetic skins bought with Shells. Character skins recolour the outfit,
// weapon skins recolour held tools. (Swap in Meshy.ai skin meshes later; see ASSETS.md.)
export const SKINS = {
  character: [
    { id: 'default', name: 'Firestarter', price: 0, main: null, joints: null },
    { id: 'ash', name: 'Ash Walker', price: 300, main: 0x6d6a66, joints: 0x2a2a2a },
    { id: 'moss', name: 'Moss Hunter', price: 400, main: 0x4e6b2e, joints: 0x2b3a19 },
    { id: 'clay', name: 'Red Clay', price: 500, main: 0x9a3f2a, joints: 0x3d1a12 },
    { id: 'tundra', name: 'Tundra Pelt', price: 650, main: 0xd8d6cf, joints: 0x6a7b8c },
    { id: 'night', name: 'Night Stalker', price: 800, main: 0x1d2233, joints: 0x5b2c83 },
    { id: 'idol', name: 'Golden Idol', price: 1500, main: 0xd4a11e, joints: 0x5a3b0b },
  ],
  weapon: [
    { id: 'default', name: 'Natural', price: 0, tint: null },
    { id: 'bone', name: 'Bone White', price: 250, tint: 0xe8e2d0 },
    { id: 'obsidian', name: 'Obsidian', price: 450, tint: 0x24202a },
    { id: 'jade', name: 'Jade', price: 700, tint: 0x3fa37a },
    { id: 'ember', name: 'Ember', price: 1000, tint: 0xd8551c },
  ],
};

export const BOT_NAMES = [
  'Grok', 'Ugga', 'Mammoth_Mike', 'Flintlocke', 'Tusk', 'Boulderdash', 'Ember_Eye', 'Sabretooth', 'Kragg', 'Ooga',
  'Stonefist', 'Ashfall', 'Thunderhide', 'Raptor_Rae', 'Moss', 'Pebbles', 'Brakka', 'Clubber', 'Shard', 'Hearthkin',
  'Ironbark', 'Wild_Wren', 'Tar_Pit', 'Glacier', 'Skullcap', 'Fang', 'Obsidia', 'Dune', 'Spark',
];
