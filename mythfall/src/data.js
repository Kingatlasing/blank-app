// Mythfall data. Every unit is a downloaded Quaternius model (see assets.js); names and numbers are game design only.
export const MAP = { W: 180, H: 108 };
export const UNITS = {
  // people: villagers and human soldiers (Quaternius human models; weapons are the pack's own sword, greatsword and axe models)
  gatherer: { name: 'Villager', model: 'm_villager-man', h: 1.0, hp: 60, atk: 4, rate: 1.2, range: 0.9, speed: 3.2, armor: 0, cost: { food: 50 }, age: 1, pop: 1, cls: 'villager', blurb: 'Farms, hunts, chops wood, mines gold, prays for favor and builds.' },
  scout: { name: 'Scout', model: 'rogue', h: 1.1, hp: 80, atk: 5, rate: 1.0, range: 1.0, speed: 4.6, armor: 0, sight: 20, cost: { food: 60 }, age: 1, pop: 1, cls: 'scout', blurb: 'Runs across the map by itself and uncovers hidden ground.' },
  hoplite: { name: 'Hoplite', model: 'm_hoplite', weapon: 'sword', h: 1.15, hp: 170, atk: 13, rate: 1.1, range: 1.1, speed: 3.2, armor: 3, cost: { food: 50, gold: 40 }, age: 1, pop: 1, cls: 'inf', blurb: 'Shield-line infantry. Strong against Axemen.' },
  slinger: { name: 'Slinger', model: 'm_slinger', h: 1.1, hp: 90, atk: 11, rate: 1.3, range: 6, speed: 3.3, armor: 0, cost: { food: 40, wood: 40 }, age: 1, pop: 1, cls: 'ranged', ranged: 'stone', blurb: 'Throws stones from range. Strong against Hoplites.' },
  axeman: { name: 'Axeman', model: 'm_axeman', weapon: 'axe', h: 1.25, hp: 140, atk: 16, rate: 1.0, range: 1.1, speed: 4.2, armor: 1, cost: { food: 60, gold: 30 }, age: 1, pop: 1, cls: 'raider', blurb: 'Fast raider. Strong against Slingers and villagers.' },
  hero: { name: 'Hero', model: 'm_king', weapon: 'greatsword', h: 1.3, hp: 450, atk: 30, rate: 1.0, range: 1.3, speed: 3.6, armor: 4, cost: { food: 150, gold: 150 }, age: 2, pop: 2, cls: 'hero', max: 3, blurb: 'A legend in the making. Deals huge damage to myth units.' },
  // ships, built at a Dock (Quaternius Ship Pack models). They only move on water.
  fishboat: { name: 'Fishing Boat', model: 'ship_Boat', h: 0.5, hp: 160, atk: 0, rate: 1, range: 1, speed: 3.6, armor: 0, cost: { wood: 50 }, age: 1, pop: 1, cls: 'ship', naval: true, fisher: true, blurb: 'Catches fish from schools in the water and brings the food back to your Dock.' },
  transport: { name: 'Transport Ship', model: 'ship_BoatWSail', h: 1.9, hp: 420, atk: 0, rate: 1, range: 1, speed: 4.2, armor: 1, cost: { wood: 100 }, age: 1, pop: 1, cls: 'ship', naval: true, carry: 10, blurb: 'Carries up to 10 troops or villagers across water. Load them, sail, then unload.' },
  galley: { name: 'War Galley', model: 'ship_Vikingboat', h: 2.0, hp: 520, atk: 13, rate: 1.2, range: 8, speed: 3.8, armor: 2, cost: { wood: 140, gold: 40 }, age: 1, pop: 2, cls: 'ship', naval: true, ranged: 'arrow', blurb: 'Archers on deck shoot ships, troops and buildings near the water.' },
  siegeship: { name: 'Siege Ship', model: 'ship_Sailship', h: 2.9, hp: 900, atk: 34, rate: 2.6, range: 10, speed: 3.0, armor: 3, cost: { wood: 220, gold: 140 }, age: 2, pop: 3, cls: 'ship', naval: true, ranged: 'stone', siege: 3, blurb: 'Throws heavy stones far. Wrecks buildings near the shore.' },
  // sea monsters, called at a Dock with favor (Quaternius Animated Fish models)
  shark: { name: 'Sea Hound', model: 'shark', h: 0.9, hp: 380, atk: 26, rate: 1.0, range: 1.6, speed: 4.6, armor: 1, cost: { food: 80, gold: 80, favor: 15 }, age: 2, pop: 2, cls: 'myth', myth: true, naval: true, swim: true, blurb: 'A huge shark that hunts ships and fishing boats.' },
  leviathan: { name: 'Leviathan', model: 'whale', h: 2.0, hp: 1800, atk: 55, rate: 1.6, range: 2.6, speed: 3.0, armor: 4, cost: { food: 200, gold: 300, favor: 60 }, age: 3, pop: 5, cls: 'myth', myth: true, naval: true, swim: true, siege: 2, blurb: 'A sea giant that smashes fleets and docks.' },
  // myth units: monsters called by your gods (Quaternius monster models)
  sorcerer: { name: 'Hex Sorcerer', model: 'm_sorcerer', h: 1.1, hp: 130, atk: 18, rate: 1.4, range: 6, speed: 2.8, armor: 0, cost: { food: 40, gold: 70, favor: 8 }, age: 1, pop: 1, cls: 'myth', ranged: 'hex', blurb: 'Myth caster. Hurls hexes from range.' },
  sprite: { name: 'Spore Sprite', model: 'mushroom_imp', h: 0.9, hp: 110, atk: 10, rate: 1.4, range: 5, speed: 2.8, armor: 0, cost: { food: 50, gold: 60, favor: 10 }, age: 1, pop: 1, cls: 'myth', heals: true, blurb: 'Myth healer. Mends the most hurt ally nearby.' },
  minotaur: { name: 'Minotaur', model: 'm_minotaur', h: 1.6, hp: 420, atk: 26, rate: 1.1, range: 1.3, speed: 3.4, armor: 3, cost: { food: 100, gold: 60, favor: 15 }, age: 2, pop: 2, cls: 'myth', blurb: 'Myth brute. Tramples soldiers.' },
  giant: { name: 'Frost Giant', model: 'm_frost-giant', h: 1.9, hp: 700, atk: 30, rate: 1.4, range: 1.4, speed: 2.5, armor: 5, cost: { food: 150, gold: 80, favor: 25 }, age: 2, pop: 3, cls: 'myth', siege: 2, blurb: 'Myth giant. Smashes buildings.' },
  whelp: { name: 'Dragon Whelp', model: 'm_dragon-whelp', h: 1.3, hp: 260, atk: 20, rate: 1.0, range: 4, speed: 4.2, armor: 1, cost: { food: 60, gold: 120, favor: 30 }, age: 2, pop: 2, flying: true, ranged: 'fire', cls: 'myth', blurb: 'Myth flyer. Breathes fire.' },
  dragon: { name: 'Titan Dragon', model: 'm_titan-dragon', h: 3.2, hp: 3200, atk: 80, rate: 1.6, range: 5, speed: 3.0, armor: 6, cost: { food: 300, gold: 500, favor: 150 }, age: 3, pop: 8, flying: true, ranged: 'fire', cls: 'titan', max: 1, siege: 2, blurb: 'The Titan. One at a time. Burns everything.' },
};
export const TRAIN_ORDER = ['gatherer', 'scout', 'hoplite', 'slinger', 'axeman', 'hero', 'sorcerer', 'sprite', 'minotaur', 'giant', 'whelp', 'dragon', 'fishboat', 'transport', 'galley', 'siegeship', 'shark', 'leviathan'];
// Buildings you place. trains: what it trains; drop: villagers bring resources here; pop: room for more troops.
export const BUILDS = {
  temple: { name: 'Temple', hp: 5000, r: 3.2, trains: ['gatherer', 'scout'], drop: true, shoots: 30, garrison: 15 },
  house: { name: 'House', hp: 500, r: 1.7, cost: { wood: 60 }, time: 12, age: 1, pop: 5, max: 12, blurb: 'Room for 5 more troops.' },
  farm: { name: 'Farm', hp: 300, r: 2.0, cost: { wood: 70 }, time: 12, age: 1, farm: true, blurb: 'Endless food for one villager.' },
  store: { name: 'Storehouse', hp: 700, r: 1.7, cost: { wood: 80 }, time: 15, age: 1, drop: true, garrison: 5, blurb: 'Villagers drop gold, wood, stone and food here. Build it near trees, rocks or a gold mine.' },
  barracks: { name: 'Barracks', hp: 1400, r: 2.5, cost: { wood: 150 }, time: 25, age: 1, trains: ['hoplite', 'slinger', 'axeman', 'hero'], blurb: 'Trains Hoplites, Slingers, Axemen and Heroes.' },
  hall: { name: 'Mage Hall', hp: 1200, r: 2.3, cost: { wood: 150, gold: 60 }, time: 28, age: 1, trains: ['sorcerer', 'sprite'], blurb: 'Calls Hex Sorcerers and Spore Sprites.' },
  den: { name: 'Beast Den', hp: 1600, r: 2.6, cost: { wood: 200, gold: 120 }, time: 35, age: 2, trains: ['minotaur', 'giant', 'whelp', 'dragon'], blurb: 'Calls Minotaurs, Frost Giants, dragons and the Titan.' },
  dock: { name: 'Dock', hp: 1500, r: 2.4, cost: { wood: 150 }, time: 25, age: 1, dock: true, drop: true, trains: ['fishboat', 'transport', 'galley', 'siegeship', 'shark', 'leviathan'], blurb: 'Build it on a shore. Makes boats and warships, and calls sea monsters.' },
  wonder: { name: 'Wonder', hp: 6000, r: 3.6, cost: { wood: 1000, food: 1000, gold: 1000, favor: 100 }, time: 120, age: 3, max: 1, blurb: 'A mighty monument to your god. If it stands for 3 minutes once finished, you win.' },
  wall: { name: 'Wall', hp: 500, r: 1.3, cost: { wood: 15 }, time: 5, age: 1, wall: true, blurb: 'A wall piece. Place several in a row to block the way. Tap a wall to make all your walls stronger.' },
  archer: { name: 'Archer Tower', hp: 1000, r: 1.2, cost: { wood: 90, stone: 60 }, time: 22, age: 1, shoots: 16, rate: 0.8, range: 11, arrows: true, garrison: 3, blurb: 'Shoots arrows fast and far at enemies.' },
  tower: { name: 'Watch Tower', hp: 1200, r: 1.2, cost: { wood: 60, stone: 120 }, time: 25, age: 1, shoots: 24, garrison: 5, blurb: 'Shoots enemies that come near.' },
};
export const BUILD_ORDER = ['house', 'farm', 'store', 'barracks', 'hall', 'den', 'dock', 'tower', 'archer', 'wall', 'wonder'];
export const RES = ['gold', 'wood', 'stone', 'food', 'favor'];
export const RES_ICON = { gold: '🪙', wood: '🪵', stone: '🪨', food: '🌾', favor: '✦' };
export const JOBS = ['food', 'hunt', 'wood', 'gold', 'stone', 'favor'];
export const JOB_NAME = { food: 'Farm', hunt: 'Hunt', wood: 'Chop', gold: 'Mine', stone: 'Quarry', favor: 'Pray', build: 'Build', idle: 'Idle' };
export const JOB_ICON = { food: '🌾', hunt: '🦌', wood: '🪵', gold: '🪙', stone: '🪨', favor: '🙏', build: '🔨', idle: '💤' };
// who beats whom (Age of Mythology style): ranged > infantry > raiders > ranged, heroes > myth, myth > people
export const COUNTER = { ship: { ship: 1.2, villager: 1.3 }, ranged: { inf: 1.5 }, inf: { raider: 1.5 }, raider: { ranged: 1.5, villager: 1.5 }, hero: { myth: 2.5, titan: 2.5, beast: 1.5 }, myth: { inf: 1.4, ranged: 1.4, raider: 1.4, villager: 1.4 } };
export const BEASTS = {
  // wild myth creatures that guard camps; hurt one and your hero can tame it
  dino: { name: 'Wild Dino', model: 'dino', h: 1.3, hp: 380, atk: 24, rate: 0.9, range: 1.3, speed: 3.6, armor: 1, cls: 'beast' },
  crab: { name: 'Rock Crab', model: 'm_rock-crab', h: 1.0, hp: 300, atk: 16, rate: 1.0, range: 1.2, speed: 2.6, armor: 4, cls: 'beast' },
  spiky: { name: 'Spike Slime', model: 'slime_spiky', h: 1.1, hp: 260, atk: 18, rate: 1.0, range: 1.2, speed: 2.4, armor: 2, cls: 'beast' },
  bee: { name: 'Armored Bee', model: 'm_armored-bee', h: 1.1, hp: 200, atk: 14, rate: 0.6, range: 1.2, speed: 4.6, armor: 1, flying: true, cls: 'beast' },
  // animals your villagers hunt for food
  deer: { name: 'Deer', model: 'm_doe', h: 1.2, hp: 40, atk: 0, rate: 1, range: 1, speed: 4.2, armor: 0, prey: true, meat: 150, cls: 'prey' },
  stag: { name: 'Stag', model: 'm_stag', h: 1.5, hp: 70, atk: 0, rate: 1, range: 1, speed: 4.0, armor: 0, prey: true, meat: 250, cls: 'prey' },
};
export const CHAMPS = {
  // your hero, who you control yourself
  aric: { name: 'King Aric', title: 'Hero King', model: 'm_fat-king', weapon: 'greatsword', h: 1.6, hp: 950, atk: 40, rate: 0.6, range: 1.8, speed: 5.2, armor: 4, ability: 'slam', abilityName: 'Ground Slam', blurb: 'Slams the ground, stunning enemies.', start: true, cls: 'hero' },
  brenna: { name: 'Brenna', title: 'the Huntress', model: 'hooded_adventurer', weapon: 'sword', h: 1.55, hp: 850, atk: 36, rate: 0.5, range: 1.7, speed: 5.8, armor: 2, ability: 'whirl', abilityName: 'Blade Whirl', blurb: 'Spins and hits everyone around.', start: true, cls: 'hero' },
  tharos: { name: 'Captain Tharos', title: 'the Tidecaller', model: 'pirate', weapon: 'sword', h: 1.55, hp: 900, atk: 37, rate: 0.55, range: 1.7, speed: 5.5, armor: 3, ability: 'surge', abilityName: 'Tidal Surge', blurb: 'A wave knocks enemies back and slows them.', cls: 'hero' },
  vex: { name: 'Vex', title: 'the Hollow Blade', model: 'rogue', weapon: 'greatsword', h: 1.65, hp: 980, atk: 39, rate: 0.6, range: 1.8, speed: 5.3, armor: 3, ability: 'drain', abilityName: 'Soul Drain', blurb: 'Takes life from enemies around and heals.', cls: 'hero', enemyOnly: true },
  doran: { name: 'Doran', title: 'the Wanderer', model: 'm_doran', weapon: 'greatsword', h: 1.6, hp: 1000, atk: 34, rate: 0.6, range: 1.8, speed: 5.2, armor: 4, ability: 'warcry', abilityName: 'War Cry', blurb: 'Rallies the army: faster, harder hits.', gems: 300, cls: 'hero' },
};
export const GODS = {
  storm: { name: 'Vohr', hero: 'aric', title: 'God of Storms', color: 0x6ab8ff, powers: ['bolt', 'gale', 'tempest'], minors: [['aeolos', 'pyros'], ['tarran', 'helion']] },
  wild: { name: 'Sylva', hero: 'brenna', title: 'Goddess of the Wild', color: 0x6adf6a, powers: ['pack', 'vines', 'stampede'], minors: [['ardan', 'lumia'], ['ossra', 'charybd']], gems: 200 },
  sun: { name: 'Solun', hero: 'doran', title: 'God of the Sun', color: 0xffb040, powers: ['mend', 'flare', 'rebirth'], minors: [['pyros', 'aeolos'], ['helion', 'tarran']], gems: 200 },
  sea: { name: 'Nerith', hero: 'tharos', title: 'Goddess of the Sea', color: 0x3ac0d0, powers: ['tide', 'whirl', 'kraken'], minors: [['charybd', 'ardan'], ['leviath', 'ossra']], gems: 200 },
  // the campaign's villain: only the Black King prays to him
  hollow: { name: 'Morrak', hero: 'vex', title: 'the Hollow God', color: 0x9a40d0, powers: ['plague', 'shadows', 'eclipse'], minors: [['umbra', 'umbra'], ['nyx', 'nyx']], enemyOnly: true },
};
// lesser gods, chosen at each new age (like Age of Mythology): each adds one god power and a lasting blessing.
// perk uses the same fields as upgrades: gather (work speed), units + eff (unit stats), shoot (building damage), bhp, carry
export const MINORS = {
  aeolos: { name: 'Aeolos', title: 'Lord of the Winds', power: 'gale', perk: { units: ['scout', 'fishboat', 'transport', 'galley', 'siegeship'], eff: { speed: 1.2 } }, perkText: 'Scouts and ships move 20% faster.' },
  pyros: { name: 'Pyros', title: 'the Forge-Fire', power: 'flare', perk: { units: ['hoplite', 'slinger', 'axeman', 'hero'], eff: { atk: 1.1 } }, perkText: 'Barracks troops hit 10% harder.' },
  ardan: { name: 'Ardan', title: 'Keeper of Roots', power: 'vines', perk: { gather: { wood: 1.2 } }, perkText: 'Villagers chop wood 20% faster.' },
  lumia: { name: 'Lumia', title: 'the Dawn', power: 'mend', perk: { units: ['gatherer'], eff: { hp: 1.3 } }, perkText: 'Villagers get 30% more health.' },
  charybd: { name: 'Charybd', title: 'the Whirling Deep', power: 'whirl', perk: { gather: { fish: 1.3 }, units: ['galley', 'siegeship'], eff: { atk: 1.15 } }, perkText: 'Fishing 30% faster and warships hit 15% harder.' },
  tarran: { name: 'Tarran', title: 'the Storm-King', power: 'tempest', perk: { shoot: { tower: 1.25, archer: 1.25, temple: 1.25 } }, perkText: 'Towers and your temple shoot 25% harder.' },
  helion: { name: 'Helion', title: 'the High Sun', power: 'rebirth', perk: { champ: 1.2 }, perkText: 'Your champion gets 20% more health.' },
  ossra: { name: 'Ossra', title: 'Mother of Beasts', power: 'stampede', perk: { units: ['minotaur', 'giant', 'whelp', 'dragon'], eff: { hp: 1.15 } }, perkText: 'Beast Den units get 15% more health.' },
  leviath: { name: 'Leviath', title: 'Lord of the Abyss', power: 'kraken', perk: { units: ['shark', 'leviathan'], eff: { hp: 1.25, atk: 1.1 } }, perkText: 'Sea monsters are tougher and hit harder.' },
  umbra: { name: 'Umbra', title: 'Lady of Shadows', power: 'shadows', perk: { units: ['minotaur', 'giant'], eff: { atk: 1.15 } }, perkText: 'Brutes and giants hit 15% harder.' },
  nyx: { name: 'Nyx', title: 'the Endless Night', power: 'eclipse', perk: { shoot: { tower: 1.2, temple: 1.2 } }, perkText: 'Towers and the temple shoot 20% harder.' },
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
  tide: { name: 'Tidal Surge', favor: 30, cd: 24, age: 1, r: 4, icon: 'p_tide', blurb: 'A wave knocks enemies back and hurts ships.' },
  whirl: { name: 'Whirlpool', favor: 45, cd: 40, age: 2, r: 4.5, icon: 'p_whirl', blurb: 'Traps and hurts everything in the water, and slows troops on land.' },
  kraken: { name: 'Call the Leviathan', favor: 90, cd: 90, age: 3, r: 1, icon: 'p_kraken', blurb: 'A Leviathan rises in water near the spot and fights for 60 seconds.' },
  plague: { name: 'Black Rot', favor: 30, cd: 24, age: 1, r: 4, blurb: 'A cloud of rot hurts and slows enemies.' },
  shadows: { name: 'Shadow Brutes', favor: 50, cd: 45, age: 2, r: 1, blurb: 'Three brutes of shadow rise and fight for 35 seconds.' },
  eclipse: { name: 'Eclipse', favor: 90, cd: 80, age: 3, r: 6, blurb: 'Darkness stuns enemies and heals the Hollow God\u2019s army.' },
  rebirth: { name: 'Rebirth', favor: 90, cd: 80, age: 3, r: 6, icon: 8, blurb: 'Brings your champion back and heals everyone near.' },
};
export const AGES = [{ name: 'Age of Heroes', pop: 30 }, { name: 'Age of Legends', pop: 50, cost: { food: 400, gold: 250, favor: 30 }, time: 30 }, { name: 'Age of Myth', pop: 70, cost: { food: 700, gold: 600, favor: 80 }, time: 40 }];
export const MATCH_TIME = 15 * 60;
export const LEAGUES = [[0, 'Clay'], [200, 'Bronze'], [500, 'Silver'], [900, 'Gold'], [1400, 'Marble'], [2000, 'Olympian']];
// reaching a league the first time pays gems and unlocks a team look (the colour of your rings, banners and minimap marks)
export const LEAGUE_REWARDS = { Bronze: { gems: 100, look: 'gold' }, Silver: { gems: 150, look: 'emerald' }, Gold: { gems: 250, look: 'violet' }, Marble: { gems: 350, look: 'ivory' }, Olympian: { gems: 500, look: 'teal' } };
export const LOOKS = { azure: { name: 'Azure', color: 0x3aa0ff }, gold: { name: 'Gold', color: 0xffc23a }, emerald: { name: 'Emerald', color: 0x3adf8a }, violet: { name: 'Violet', color: 0xb070ff }, ivory: { name: 'Ivory', color: 0xf0e8d0 }, teal: { name: 'Teal', color: 0x30d0c0 } };
// one challenge a day, the same for everyone: a fixed land, a fixed rival god and a twist
export const CHALLENGE_TWISTS = [
  { id: 'hard', name: 'Hard rival', text: 'The rival plays at Hard.' },
  { id: 'rich', name: 'Rich rival', text: 'The rival starts with 300 more gold, wood and food.' },
  { id: 'lean', name: 'Lean start', text: 'You start with half your food and wood.' },
  { id: 'favor', name: 'Gods awake', text: 'Both sides start with 120 favor.' },
];

// Upgrades, researched at a building: tap the building to see its own. Each one is bought once.
// eff: atk / hp / speed (x multiplier) and armor / range (+) for the units listed in units;
// gather: work speed for a job (farm, hunt, berry, wood, gold, favor); carry: bigger loads;
// shoot: tower and temple damage; bhp: building health for the kinds listed.
const BAR = ['hoplite', 'slinger', 'axeman', 'hero'], MYTHU = ['sorcerer', 'sprite'], BEAST = ['minotaur', 'giant', 'whelp', 'dragon'];
export const UPGRADES = {
  handaxe: { b: 'temple', name: 'Hand Axes', icon: 'i_Sword_big', cost: { food: 100, wood: 50 }, time: 20, age: 1, gather: { wood: 1.25 }, blurb: 'Villagers chop wood 25% faster.' },
  pickaxe: { b: 'temple', name: 'Pickaxes', icon: 'i_Sword_big', cost: { food: 100, wood: 75 }, time: 20, age: 1, gather: { gold: 1.25 }, blurb: 'Villagers mine gold 25% faster.' },
  devotion: { b: 'temple', name: 'Devotion', icon: 'i_Scroll', cost: { food: 120, gold: 60 }, time: 25, age: 1, gather: { favor: 1.4 }, blurb: 'Praying earns 40% more favor.' },
  watch: { b: 'temple', name: 'Temple Guard', icon: 'i_Arrow', cost: { wood: 100, gold: 80 }, time: 25, age: 2, shoot: { temple: 1.4 }, blurb: 'Your temple shoots 40% harder.' },
  plow: { b: 'farm', name: 'Plows', icon: 'i_Sword_big', cost: { food: 50, wood: 100 }, time: 20, age: 1, gather: { farm: 1.25, berry: 1.2 }, blurb: 'Farms and berry bushes give food 25% faster.' },
  irrigation: { b: 'farm', name: 'Irrigation', icon: 'i_Heart', cost: { food: 100, wood: 150, gold: 50 }, time: 30, age: 2, gather: { farm: 1.3 }, blurb: 'Farms give food 30% faster again.' },
  hounds: { b: 'farm', name: 'Hunting Dogs', icon: 'i_Bone', cost: { food: 75, gold: 50 }, time: 20, age: 1, gather: { hunt: 1.4 }, blurb: 'Villagers hunt and butcher 40% faster.' },
  baskets: { b: 'store', name: 'Bigger Baskets', icon: 'i_Scroll', cost: { food: 100, wood: 100 }, time: 25, age: 1, carry: 5, blurb: 'Villagers carry 15 instead of 10, so fewer trips.' },
  masonry: { b: 'store', name: 'Masonry', icon: 'i_Armor_Metal', cost: { wood: 100, stone: 150 }, time: 30, age: 2, bhp: { all: 1.25 }, blurb: 'Every building and wall gets 25% more health.' },
  bronzew: { b: 'barracks', name: 'Bronze Weapons', icon: 'i_Sword_big', cost: { food: 100, gold: 100 }, time: 25, age: 1, units: BAR, eff: { atk: 1.15 }, blurb: 'Hoplites, Slingers, Axemen and Heroes hit 15% harder.' },
  bronzea: { b: 'barracks', name: 'Bronze Armor', icon: 'i_Armor_Metal', cost: { food: 100, gold: 100 }, time: 25, age: 1, units: BAR, eff: { armor: 1, hp: 1.1 }, blurb: '+1 armor and 10% more health for barracks troops.' },
  ironw: { b: 'barracks', name: 'Iron Weapons', icon: 'i_Sword_big', cost: { food: 200, gold: 200 }, time: 35, age: 2, need: 'bronzew', units: BAR, eff: { atk: 1.15 }, blurb: 'Barracks troops hit another 15% harder.' },
  irona: { b: 'barracks', name: 'Iron Armor', icon: 'i_Armor_Metal', cost: { food: 200, gold: 200 }, time: 35, age: 2, need: 'bronzea', units: BAR, eff: { armor: 1, hp: 1.1 }, blurb: 'Another +1 armor and 10% health for barracks troops.' },
  hexes: { b: 'hall', name: 'Deep Hexes', icon: 'i_Scroll', cost: { gold: 150, favor: 10 }, time: 30, age: 1, units: ['sorcerer'], eff: { atk: 1.2, range: 1 }, blurb: 'Hex Sorcerers hit 20% harder and reach further.' },
  bloom: { b: 'hall', name: 'Spore Bloom', icon: 'i_Heart', cost: { gold: 120, favor: 10 }, time: 30, age: 1, units: ['sprite'], eff: { heal: 1.6 }, blurb: 'Spore Sprites heal 60% more.' },
  wards: { b: 'hall', name: 'Arcane Wards', icon: 'i_Armor_Metal', cost: { food: 150, gold: 150 }, time: 30, age: 2, units: MYTHU, eff: { hp: 1.2, armor: 1 }, blurb: 'Mage Hall units get 20% more health and +1 armor.' },
  fury: { b: 'den', name: 'Beast Fury', icon: 'i_Bone', cost: { food: 200, gold: 150, favor: 15 }, time: 35, age: 2, units: BEAST, eff: { atk: 1.15 }, blurb: 'Beast Den units hit 15% harder.' },
  hides: { b: 'den', name: 'Thick Hides', icon: 'i_Armor_Metal', cost: { food: 200, gold: 150, favor: 15 }, time: 35, age: 2, units: BEAST, eff: { hp: 1.2 }, blurb: 'Beast Den units get 20% more health.' },
  stride: { b: 'den', name: 'Swift Stride', icon: 'i_Bone', cost: { food: 150, gold: 100 }, time: 25, age: 2, units: BEAST, eff: { speed: 1.15 }, blurb: 'Beast Den units move 15% faster.' },
  stonewall: { b: 'wall', name: 'Stone Walls', icon: 'b_wall2', cost: { wood: 50, stone: 150 }, time: 25, age: 1, bhp: { wall: 2 }, wall: 2, blurb: 'Every wooden wall is rebuilt in stone, with twice the health.' },
  fortwall: { b: 'wall', name: 'Fortified Walls', icon: 'b_wall3', cost: { stone: 300, gold: 150 }, time: 35, age: 2, need: 'stonewall', bhp: { wall: 1.6 }, wall: 3, blurb: 'Stone walls get towers and banners, with 60% more health again.' },
  arrows: { b: 'archer', name: 'Barbed Arrows', icon: 'i_Arrow', cost: { wood: 100, gold: 100 }, time: 25, age: 1, shoot: { archer: 1.3, tower: 1.3 }, blurb: 'Archer and Watch Towers shoot 30% harder.' },
  stonetw: { b: 'archer', name: 'Stone Towers', icon: 'i_Armor_Metal', cost: { stone: 200, gold: 50 }, time: 25, age: 2, bhp: { archer: 1.4, tower: 1.4 }, blurb: 'Archer and Watch Towers get 40% more health.' },
  nets: { b: 'dock', name: 'Fishing Nets', icon: 'i_Scroll', cost: { food: 80, wood: 120 }, time: 20, age: 1, gather: { fish: 1.4 }, blurb: 'Fishing Boats catch fish 40% faster.' },
  hulls: { b: 'dock', name: 'Oak Hulls', icon: 'i_Armor_Metal', cost: { wood: 200, gold: 100 }, time: 30, age: 1, units: ['fishboat', 'transport', 'galley', 'siegeship'], eff: { hp: 1.25, armor: 1 }, blurb: 'Ships get 25% more health and +1 armor.' },
  rams: { b: 'dock', name: 'Bronze Rams', icon: 'i_Sword_big', cost: { wood: 150, gold: 150 }, time: 30, age: 2, units: ['galley', 'siegeship'], eff: { atk: 1.2, range: 1 }, blurb: 'Warships hit 20% harder and shoot further.' },
  deeps: { b: 'dock', name: 'Call of the Deep', icon: 'i_Bone', cost: { food: 150, gold: 150, favor: 20 }, time: 30, age: 2, units: ['shark', 'leviathan'], eff: { atk: 1.15, hp: 1.15 }, blurb: 'Sea monsters hit 15% harder with 15% more health.' },
  lookout: { b: 'tower', name: 'Lookouts', icon: 'i_Arrow', cost: { wood: 80, gold: 60 }, time: 20, age: 1, shoot: { tower: 1.25 }, blurb: 'Watch Towers shoot 25% harder.' },
};

// one myth unit for each lesser god, trained at the temple once you pick that god at an age up (Age of Mythology style); same downloaded models, scaled to fit
export const GOD_MYTHS = {
  stormwasp: { name: 'Storm Wasp', minor: 'aeolos', pic: 'u_bee', model: 'm_armored-bee', h: 1.0, hp: 170, atk: 14, rate: 0.8, range: 1.2, speed: 5.2, armor: 1, flying: true, cost: { food: 60, gold: 40, favor: 10 }, age: 2, pop: 2, cls: 'myth', blurb: 'Fast flying stinger from Aeolos. Great for raiding villagers.' },
  cinder: { name: 'Cinder Raptor', minor: 'pyros', pic: 'u_dino', model: 'dino', h: 1.4, hp: 300, atk: 24, rate: 0.9, range: 1.2, speed: 4.4, armor: 2, cost: { food: 90, gold: 60, favor: 15 }, age: 2, pop: 2, cls: 'myth', blurb: 'Pyros\' fire-lizard. Quick and fierce against soldiers.' },
  rootback: { name: 'Rootback', minor: 'ardan', pic: 'u_crab', model: 'm_rock-crab', h: 1.3, hp: 620, atk: 18, rate: 1.2, range: 1.3, speed: 2.4, armor: 7, cost: { food: 110, gold: 50, favor: 15 }, age: 2, pop: 3, cls: 'myth', siege: 1.5, blurb: 'Ardan\'s armoured crab. Soaks up arrows and cracks walls.' },
  dawnstag: { name: 'Dawn Stag', minor: 'lumia', pic: 'u_stag', model: 'm_stag', h: 1.5, hp: 260, atk: 12, rate: 1.4, range: 5, speed: 4, armor: 2, heals: true, cost: { food: 80, gold: 70, favor: 15 }, age: 2, pop: 2, cls: 'myth', blurb: 'Lumia\'s white stag. Heals the most hurt ally nearby.' },
  brineooze: { name: 'Brine Ooze', minor: 'charybd', pic: 'u_spiky', model: 'slime_spiky', h: 1.1, hp: 360, atk: 16, rate: 1.0, range: 1.2, speed: 3, armor: 3, cost: { food: 70, gold: 60, favor: 12 }, age: 2, pop: 2, cls: 'myth', blurb: 'Charybd\'s spiked slime. Tough and cheap.' },
  thundergiant: { name: 'Storm Colossus', minor: 'tarran', pic: 'u_giant', model: 'm_ice-troll', h: 2.4, hp: 1100, atk: 42, rate: 1.5, range: 1.6, speed: 2.4, armor: 6, siege: 2.5, cost: { food: 200, gold: 150, favor: 35 }, age: 3, pop: 4, cls: 'myth', blurb: 'Tarran\'s giant. Smashes buildings and walls.' },
  sunhind: { name: 'Sun Hind', minor: 'helion', pic: 'u_deer', model: 'm_doe', h: 1.3, hp: 240, atk: 16, rate: 1.1, range: 6, speed: 4.6, armor: 1, ranged: 'fire', cost: { food: 70, gold: 90, favor: 18 }, age: 3, pop: 2, cls: 'myth', blurb: 'Helion\'s golden deer. Throws sunfire from range.' },
  thunderlizard: { name: 'Thunder Lizard', minor: 'ossra', pic: 'u_dino', model: 'dino', h: 2.1, hp: 900, atk: 36, rate: 1.4, range: 1.6, speed: 3, armor: 5, cost: { food: 180, gold: 120, favor: 30 }, age: 3, pop: 4, cls: 'myth', blurb: 'Ossra\'s great beast. Tramples through a battle line.' },
  abyssal: { name: 'Abyss Crab', minor: 'leviath', pic: 'u_crab', model: 'm_rock-crab', h: 1.9, hp: 980, atk: 30, rate: 1.3, range: 1.5, speed: 2.6, armor: 7, siege: 2, cost: { food: 170, gold: 130, favor: 30 }, age: 3, pop: 4, cls: 'myth', blurb: 'Leviath\'s crab from the deep. Very hard to kill.' },
  shade: { name: 'Shade', minor: 'umbra', pic: 'u_minotaur', model: 'm_orc', h: 1.9, hp: 520, atk: 34, rate: 1.1, range: 1.4, speed: 3.6, armor: 3, cost: { food: 120, gold: 80, favor: 20 }, age: 2, pop: 3, cls: 'myth', blurb: 'Umbra\'s shadow brute. Hits hard and moves fast.' },
  nightwraith: { name: 'Night Wraith', minor: 'nyx', pic: 'u_sorcerer', model: 'm_wraith', h: 1.5, hp: 300, atk: 26, rate: 1.3, range: 7, speed: 3, armor: 1, ranged: 'hex', cost: { food: 80, gold: 110, favor: 22 }, age: 3, pop: 2, cls: 'myth', blurb: 'Nyx\'s night caster. Long-range hexes.' },
};
Object.assign(UNITS, GOD_MYTHS); BUILDS.temple.trains.push(...Object.keys(GOD_MYTHS)); TRAIN_ORDER.push(...Object.keys(GOD_MYTHS));

// relics: carried by your hero to your temple; each one held gives a lasting bonus
export const RELICS = [
  { name: 'Relic of Plenty', text: 'All gathering 10% faster.', gather: { food: 1.1, hunt: 1.1, wood: 1.1, gold: 1.1, stone: 1.1, fish: 1.1 } },
  { name: 'Relic of the Faithful', text: '+0.5 favor every second.', favor: 0.5 },
  { name: 'Relic of Bronze', text: 'Soldiers hit 10% harder.', units: ['hoplite', 'slinger', 'axeman', 'hero'], eff: { atk: 1.1 } },
  { name: 'Relic of Beasts', text: 'Myth units get 15% more health.', myth: 1.15 },
];
export const DAY_LEN = 300; // seconds for one day and night
export const WEATHER = { clear: { name: 'Clear skies', icon: '☀️' }, rain: { name: 'Storm', icon: '🌧️', text: 'Ships move slower.' }, fog: { name: 'Fog', icon: '🌫️', text: 'Everyone sees less far.' }, snow: { name: 'Snowfall', icon: '🌨️', text: 'Everyone walks a little slower.' } };

// more warships: a ram that breaks hulls up close, and a fire ship that sets every enemy ship around it alight
Object.assign(UNITS, {
  ramship: { name: 'Ram Ship', model: 'ship_Vikingboat', h: 1.8, hp: 620, atk: 30, rate: 1.4, range: 1.6, speed: 4.4, armor: 4, cost: { wood: 160, gold: 30 }, age: 2, pop: 2, cls: 'ram', naval: true, blurb: 'Rams enemy ships for heavy damage. Weak against anything on land.' },
  fireship: { name: 'Fire Ship', model: 'ship_Boat', h: 1.25, hp: 300, atk: 14, rate: 1, range: 2.6, speed: 4.8, armor: 0, cost: { wood: 120, gold: 60, favor: 6 }, age: 2, pop: 2, cls: 'fire', naval: true, burns: 2.8, blurb: 'Sets every enemy ship close by on fire. It burns away slowly too.' },
});
BUILDS.dock.trains.splice(4, 0, 'ramship', 'fireship'); TRAIN_ORDER.splice(TRAIN_ORDER.indexOf('siegeship') + 1, 0, 'ramship', 'fireship');
COUNTER.ram = { ship: 2.2, ram: 1.3, fire: 1.6 }; COUNTER.fire = { ship: 1.6, ram: 1.6, fire: 1 }; COUNTER.ship.ram = 1; COUNTER.ship.fire = 1.3;

// god avatars: after 10 minutes, in the Age of Myth, your god can walk the battlefield once as a giant form of its hero; two avatars seek each other out and duel
for (const [g, G] of Object.entries(GODS)) { const H = CHAMPS[G.hero]; if (!H) continue; UNITS['avatar_' + g] = { name: 'Avatar of ' + G.name, model: H.model, weapon: H.weapon, h: 4.2, hp: 4200, atk: 85, rate: 1.5, range: 2.6, speed: 3.3, armor: 7, cost: { gold: 400, favor: 150 }, age: 3, pop: 0, cls: 'avatar', god: g, max: 1, siege: 2, pic: 'ch_' + G.hero, blurb: G.name + ' walks the earth. Seeks out the other god\'s avatar to duel it.' }; BUILDS.temple.trains.push('avatar_' + g); TRAIN_ORDER.push('avatar_' + g); }
COUNTER.avatar = { avatar: 1.4, titan: 1.5, myth: 1.5, inf: 1.3, ranged: 1.3, raider: 1.3 }; COUNTER.hero.avatar = 1.5;
export const AVATAR_TIME = 600;
Object.assign(LOOKS, { ember: { name: 'Ember (season)', color: 0xff6a2a }, frost: { name: 'Frost (season)', color: 0xa8e4ff } });

// hero skins: the same hero in another downloaded model from the same family, bought with gems
export const SKINS = {
  aric: [{ id: 'aric_wanderer', name: 'Aric the Wanderer', model: 'hooded_adventurer', gems: 300 }],
  brenna: [{ id: 'brenna_crowned', name: 'Crowned Brenna', model: 'monarch', gems: 300 }],
  doran: [{ id: 'doran_hood', name: 'Hooded Doran', model: 'hooded_adventurer', gems: 300 }],
  tharos: [{ id: 'tharos_knight', name: 'Sir Tharos', model: 'adventurer', gems: 300 }],
};
export const ACHIEVEMENTS = [
  ['first', 'First victory', 'Win a match.', 30, (s) => s.won],
  ['ten', 'Seasoned general', 'Win 10 matches.', 120, (s, L) => L.won >= 10],
  ['hundred', 'Slayer', 'Defeat 100 enemies in total.', 80, (s, L) => L.kills >= 100],
  ['tamer', 'Beast master', 'Tame 5 wild beasts in total.', 60, (s, L) => L.tamed >= 5],
  ['caster', 'Hand of the gods', 'Cast 25 god powers in total.', 60, (s, L) => L.powersCast >= 25],
  ['myth', 'Age of Myth', 'Reach the Age of Myth in a match.', 50, (s) => s.age >= 3],
  ['shrines', 'Keeper of shrines', 'Hold 3 shrines at once.', 70, (s) => s.shrines >= 3],
  ['relic', 'Relic hunter', 'Bring a relic home.', 50, (s) => s.relics >= 1],
  ['relics', 'Hoarder of wonders', 'Bring 10 relics home in total.', 120, (s, L) => L.relics >= 10],
  ['wonder', 'Monument', 'Win with a Wonder.', 150, (s) => s.won && s.why === 'wonder'],
  ['avatar', 'The gods walk', 'Call your god\'s avatar.', 80, (s) => s.avatar],
  ['admiral', 'Admiral', 'Win a match with 5 or more warships alive.', 80, (s) => s.won && s.ships >= 5],
  ['hard', 'Hard as stone', 'Beat the computer on Hard.', 150, (s) => s.won && s.level === 'hard'],
  ['maker', 'Map maker', 'Win on a map you made.', 60, (s) => s.won && s.custom],
  ['streak', 'Unstoppable', 'Win 5 matches in a row.', 150, (s, L, p) => p.streak >= 5],
];
