// Mythfall data. Every unit is a downloaded Quaternius model (see assets.js); names and numbers are game design only.
export const MAP = { W: 120, H: 72 };
export const UNITS = {
  // people: villagers and human soldiers (Quaternius human models; weapons are the pack's own sword, greatsword and axe models)
  gatherer: { name: 'Villager', model: 'worker', h: 1.0, hp: 60, atk: 4, rate: 1.2, range: 0.9, speed: 3.2, armor: 0, cost: { food: 50 }, age: 1, pop: 1, cls: 'villager', blurb: 'Farms, hunts, chops wood, mines gold, prays for favor and builds.' },
  hoplite: { name: 'Hoplite', model: 'adventurer', weapon: 'sword', h: 1.15, hp: 170, atk: 13, rate: 1.1, range: 1.1, speed: 3.2, armor: 3, cost: { food: 50, gold: 40 }, age: 1, pop: 1, cls: 'inf', blurb: 'Shield-line infantry. Strong against Axemen.' },
  slinger: { name: 'Slinger', model: 'hooded_adventurer', h: 1.1, hp: 90, atk: 11, rate: 1.3, range: 6, speed: 3.3, armor: 0, cost: { food: 40, wood: 40 }, age: 1, pop: 1, cls: 'ranged', ranged: 'stone', blurb: 'Throws stones from range. Strong against Hoplites.' },
  axeman: { name: 'Axeman', model: 'worker', weapon: 'axe', h: 1.25, hp: 140, atk: 16, rate: 1.0, range: 1.1, speed: 4.2, armor: 1, cost: { food: 60, gold: 30 }, age: 1, pop: 1, cls: 'raider', blurb: 'Fast raider. Strong against Slingers and villagers.' },
  hero: { name: 'Hero', model: 'adventurer', weapon: 'greatsword', h: 1.3, hp: 450, atk: 30, rate: 1.0, range: 1.3, speed: 3.6, armor: 4, cost: { food: 150, gold: 150 }, age: 2, pop: 2, cls: 'hero', max: 3, blurb: 'A legend in the making. Deals huge damage to myth units.' },
  // myth units: monsters called by your gods (Quaternius monster models)
  sorcerer: { name: 'Hex Sorcerer', model: 'blob_wizard', h: 1.1, hp: 130, atk: 18, rate: 1.4, range: 6, speed: 2.8, armor: 0, cost: { food: 40, gold: 70, favor: 8 }, age: 1, pop: 1, cls: 'myth', ranged: 'hex', blurb: 'Myth caster. Hurls hexes from range.' },
  sprite: { name: 'Spore Sprite', model: 'mushroom_imp', h: 0.9, hp: 110, atk: 10, rate: 1.4, range: 5, speed: 2.8, armor: 0, cost: { food: 50, gold: 60, favor: 10 }, age: 1, pop: 1, cls: 'myth', heals: true, blurb: 'Myth healer. Mends the most hurt ally nearby.' },
  minotaur: { name: 'Minotaur', model: 'orc_brute', h: 1.6, hp: 420, atk: 26, rate: 1.1, range: 1.3, speed: 3.4, armor: 3, cost: { food: 100, gold: 60, favor: 15 }, age: 2, pop: 2, cls: 'myth', blurb: 'Myth brute. Tramples soldiers.' },
  giant: { name: 'Frost Giant', model: 'yeti', h: 1.9, hp: 700, atk: 30, rate: 1.4, range: 1.4, speed: 2.5, armor: 5, cost: { food: 150, gold: 80, favor: 25 }, age: 2, pop: 3, cls: 'myth', siege: 2, blurb: 'Myth giant. Smashes buildings.' },
  whelp: { name: 'Dragon Whelp', model: 'dragon_whelp', h: 1.3, hp: 260, atk: 20, rate: 1.0, range: 4, speed: 4.2, armor: 1, cost: { food: 60, gold: 120, favor: 30 }, age: 2, pop: 2, flying: true, ranged: 'fire', cls: 'myth', blurb: 'Myth flyer. Breathes fire.' },
  dragon: { name: 'Titan Dragon', model: 'dragon', h: 3.2, hp: 3200, atk: 80, rate: 1.6, range: 5, speed: 3.0, armor: 6, cost: { food: 300, gold: 500, favor: 150 }, age: 3, pop: 8, flying: true, ranged: 'fire', cls: 'titan', max: 1, siege: 2, blurb: 'The Titan. One at a time. Burns everything.' },
};
export const TRAIN_ORDER = ['gatherer', 'hoplite', 'slinger', 'axeman', 'hero', 'sorcerer', 'sprite', 'minotaur', 'giant', 'whelp', 'dragon'];
// Buildings you place. trains: what it trains; drop: villagers bring resources here; pop: room for more troops.
export const BUILDS = {
  temple: { name: 'Temple', hp: 5000, r: 3.2, trains: ['gatherer'], drop: true, shoots: 30, garrison: 15 },
  house: { name: 'House', hp: 500, r: 1.7, cost: { wood: 60 }, time: 12, age: 1, pop: 5, max: 12, blurb: 'Room for 5 more troops.' },
  farm: { name: 'Farm', hp: 300, r: 2.0, cost: { wood: 70 }, time: 12, age: 1, farm: true, blurb: 'Endless food for one villager.' },
  store: { name: 'Storehouse', hp: 700, r: 1.7, cost: { wood: 80 }, time: 15, age: 1, drop: true, garrison: 5, blurb: 'Villagers drop gold, wood and food here. Build it near trees or a mine.' },
  barracks: { name: 'Barracks', hp: 1400, r: 2.5, cost: { wood: 150 }, time: 25, age: 1, trains: ['hoplite', 'slinger', 'axeman', 'hero'], blurb: 'Trains Hoplites, Slingers, Axemen and Heroes.' },
  hall: { name: 'Mage Hall', hp: 1200, r: 2.3, cost: { wood: 150, gold: 60 }, time: 28, age: 1, trains: ['sorcerer', 'sprite'], blurb: 'Calls Hex Sorcerers and Spore Sprites.' },
  den: { name: 'Beast Den', hp: 1600, r: 2.6, cost: { wood: 200, gold: 120 }, time: 35, age: 2, trains: ['minotaur', 'giant', 'whelp', 'dragon'], blurb: 'Calls Minotaurs, Frost Giants, dragons and the Titan.' },
  tower: { name: 'Watch Tower', hp: 1200, r: 1.2, cost: { wood: 100, gold: 100 }, time: 25, age: 1, shoots: 24, garrison: 5, blurb: 'Shoots enemies that come near.' },
};
export const BUILD_ORDER = ['house', 'farm', 'store', 'barracks', 'hall', 'den', 'tower'];
export const RES = ['gold', 'wood', 'food', 'favor'];
export const RES_ICON = { gold: '🪙', wood: '🪵', food: '🌾', favor: '✦' };
export const JOBS = ['food', 'hunt', 'wood', 'gold', 'favor'];
export const JOB_NAME = { food: 'Farm', hunt: 'Hunt', wood: 'Chop', gold: 'Mine', favor: 'Pray', build: 'Build' };
export const JOB_ICON = { food: '🌾', hunt: '🦌', wood: '🪵', gold: '🪙', favor: '🙏', build: '🔨' };
// who beats whom (Age of Mythology style): ranged > infantry > raiders > ranged, heroes > myth, myth > people
export const COUNTER = { ranged: { inf: 1.5 }, inf: { raider: 1.5 }, raider: { ranged: 1.5, villager: 1.5 }, hero: { myth: 2.5, titan: 2.5, beast: 1.5 }, myth: { inf: 1.4, ranged: 1.4, raider: 1.4, villager: 1.4 } };
export const BEASTS = {
  // wild myth creatures that guard camps; hurt one and your hero can tame it
  dino: { name: 'Wild Dino', model: 'dino', h: 1.3, hp: 380, atk: 24, rate: 0.9, range: 1.3, speed: 3.6, armor: 1, cls: 'beast' },
  crab: { name: 'Rock Crab', model: 'crab', h: 1.0, hp: 300, atk: 16, rate: 1.0, range: 1.2, speed: 2.6, armor: 4, cls: 'beast' },
  spiky: { name: 'Spike Slime', model: 'slime_spiky', h: 1.1, hp: 260, atk: 18, rate: 1.0, range: 1.2, speed: 2.4, armor: 2, cls: 'beast' },
  bee: { name: 'Armored Bee', model: 'armored_bee', h: 1.1, hp: 200, atk: 14, rate: 0.6, range: 1.2, speed: 4.6, armor: 1, flying: true, cls: 'beast' },
  // animals your villagers hunt for food
  deer: { name: 'Deer', model: 'deer', h: 1.2, hp: 40, atk: 0, rate: 1, range: 1, speed: 4.2, armor: 0, prey: true, meat: 150, cls: 'prey' },
  stag: { name: 'Stag', model: 'stag', h: 1.5, hp: 70, atk: 0, rate: 1, range: 1, speed: 4.0, armor: 0, prey: true, meat: 250, cls: 'prey' },
};
export const CHAMPS = {
  // your hero, who you control yourself
  aric: { name: 'King Aric', title: 'Hero King', model: 'monarch', weapon: 'greatsword', h: 1.6, hp: 950, atk: 40, rate: 0.6, range: 1.8, speed: 5.2, armor: 4, ability: 'slam', abilityName: 'Ground Slam', blurb: 'Slams the ground, stunning enemies.', start: true, cls: 'hero' },
  brenna: { name: 'Brenna', title: 'the Huntress', model: 'hooded_adventurer', weapon: 'sword', h: 1.55, hp: 850, atk: 36, rate: 0.5, range: 1.7, speed: 5.8, armor: 2, ability: 'whirl', abilityName: 'Blade Whirl', blurb: 'Spins and hits everyone around.', start: true, cls: 'hero' },
  doran: { name: 'Doran', title: 'the Wanderer', model: 'adventurer', weapon: 'greatsword', h: 1.6, hp: 1000, atk: 34, rate: 0.6, range: 1.8, speed: 5.2, armor: 4, ability: 'warcry', abilityName: 'War Cry', blurb: 'Rallies the army: faster, harder hits.', gems: 300, cls: 'hero' },
};
export const GODS = {
  storm: { name: 'Vohr', title: 'God of Storms', color: 0x6ab8ff, powers: ['bolt', 'gale', 'tempest'] },
  wild: { name: 'Sylva', title: 'Goddess of the Wild', color: 0x6adf6a, powers: ['pack', 'vines', 'stampede'], gems: 200 },
  sun: { name: 'Solun', title: 'God of the Sun', color: 0xffb040, powers: ['mend', 'flare', 'rebirth'], gems: 200 },
};
export const POWERS = {
  bolt: { name: 'Lightning', favor: 25, cd: 18, age: 1, r: 2.5, icon: 0, blurb: 'A bolt hits one spot hard.' },
  gale: { name: 'Gale', favor: 40, cd: 35, age: 2, r: 5, icon: 1, blurb: 'Blows enemies away and slows them.' },
  tempest: { name: 'Tempest', favor: 90, cd: 80, age: 3, r: 6, icon: 2, blurb: 'A storm that strikes again and again.' },
  pack: { name: 'Call the Pack', favor: 30, cd: 30, age: 1, r: 1, icon: 3, blurb: 'Two wild dinos join you for 40 seconds.' },
  vines: { name: 'Vines', favor: 40, cd: 35, age: 2, r: 4.5, icon: 4, blurb: 'Roots enemies in place for 4 seconds.' },
  stampede: { name: 'Stampede', favor: 90, cd: 80, age: 3, r: 1, icon: 5, blurb: 'Six rock crabs charge at the enemy.' },
  mend: { name: 'Healing Light', favor: 25, cd: 22, age: 1, r: 4.5, icon: 6, blurb: 'Heals your units in an area.' },
  flare: { name: 'Sunflare', favor: 45, cd: 35, age: 2, r: 4, icon: 7, blurb: 'Burns enemies and buildings.' },
  rebirth: { name: 'Rebirth', favor: 90, cd: 80, age: 3, r: 6, icon: 8, blurb: 'Brings your champion back and heals everyone near.' },
};
export const AGES = [{ name: 'Age of Heroes', pop: 30 }, { name: 'Age of Legends', pop: 50, cost: { food: 400, gold: 250, favor: 30 }, time: 30 }, { name: 'Age of Myth', pop: 70, cost: { food: 700, gold: 600, favor: 80 }, time: 40 }];
export const MATCH_TIME = 15 * 60;
export const LEAGUES = [[0, 'Clay'], [200, 'Bronze'], [500, 'Silver'], [900, 'Gold'], [1400, 'Marble'], [2000, 'Olympian']];
