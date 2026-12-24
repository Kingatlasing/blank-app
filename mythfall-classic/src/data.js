// Mythfall data. Every unit is a downloaded Quaternius model (see assets.js); names and numbers are game design only.
export const MAP = { W: 120, H: 72 };
export const UNITS = {
  gatherer: { name: 'Gatherer', model: 'm_villager-man', h: 0.9, hp: 60, atk: 4, rate: 1.2, range: 0.9, speed: 3.2, armor: 0, cost: { gold: 50 }, age: 1, pop: 1, blurb: 'Mines gold and carries it home.' },
  brute: { name: 'Orc Brute', model: 'm_orc', h: 1.35, hp: 220, atk: 18, rate: 1.1, range: 1.2, speed: 3.0, armor: 2, cost: { gold: 90 }, age: 1, pop: 1, blurb: 'Sturdy front-line fighter with a great axe.' },
  hexer: { name: 'Hex Wizard', model: 'm_sorcerer', h: 1.1, hp: 120, atk: 16, rate: 1.4, range: 6, speed: 2.8, armor: 0, cost: { gold: 110 }, age: 1, pop: 1, ranged: 'hex', blurb: 'Hurls hexes from range. Keep it behind the Brutes.' },
  ninja: { name: 'Ninja', model: 'ninja_brute', h: 1.2, hp: 150, atk: 22, rate: 0.7, range: 1.2, speed: 4.4, armor: 0, cost: { gold: 120 }, age: 2, pop: 1, bonusVs: 'ranged', blurb: 'Fast blade. Deals double damage to ranged units.' },
  healer: { name: 'Spore Healer', model: 'mushroom_imp', h: 0.9, hp: 110, atk: 10, rate: 1.4, range: 5, speed: 2.8, armor: 0, cost: { gold: 120, favor: 10 }, age: 2, pop: 1, heals: true, blurb: 'Heals the most hurt ally nearby.' },
  yeti: { name: 'Yeti', model: 'm_ice-troll', h: 1.7, hp: 650, atk: 26, rate: 1.4, range: 1.4, speed: 2.5, armor: 5, cost: { gold: 200, favor: 20 }, age: 2, pop: 2, blurb: 'A huge tank that smashes buildings.', siege: 2 },
  whelp: { name: 'Dragon Whelp', model: 'm_dragon-whelp', h: 1.3, hp: 260, atk: 20, rate: 1.0, range: 4, speed: 4.2, armor: 1, cost: { gold: 160, favor: 40 }, age: 2, pop: 2, flying: true, ranged: 'fire', myth: true, blurb: 'Myth unit. Flies and breathes fire.' },
  dragon: { name: 'Elder Dragon', model: 'm_titan-dragon', h: 3.0, hp: 2400, atk: 70, rate: 1.6, range: 5, speed: 3.0, armor: 6, cost: { gold: 600, favor: 150 }, age: 3, pop: 6, flying: true, ranged: 'fire', myth: true, max: 1, siege: 2, blurb: 'Myth titan. One at a time. Burns everything.' },
};
export const TRAIN_ORDER = ['gatherer', 'brute', 'hexer', 'ninja', 'healer', 'yeti', 'whelp', 'dragon'];
export const BEASTS = {
  dino: { name: 'Wild Dino', model: 'dino', h: 1.3, hp: 380, atk: 24, rate: 0.9, range: 1.3, speed: 3.6, armor: 1 },
  crab: { name: 'Rock Crab', model: 'm_rock-crab', h: 1.0, hp: 300, atk: 16, rate: 1.0, range: 1.2, speed: 2.6, armor: 4 },
  spiky: { name: 'Spike Slime', model: 'slime_spiky', h: 1.1, hp: 260, atk: 18, rate: 1.0, range: 1.2, speed: 2.4, armor: 2 },
  bee: { name: 'Armored Bee', model: 'm_armored-bee', h: 1.1, hp: 200, atk: 14, rate: 0.6, range: 1.2, speed: 4.6, armor: 1, flying: true },
};
export const CHAMPS = {
  ignar: { name: 'Ignar', title: 'Trident Demon', model: 'm_trident-demon', h: 1.6, hp: 950, atk: 44, rate: 0.55, range: 1.8, speed: 5.4, armor: 3, ability: 'whirl', abilityName: 'Trident Whirl', blurb: 'Spins and hits everyone around.', start: true },
  zorvax: { name: 'Zorvax', title: 'Star Brute', model: 'alien_big', h: 1.7, hp: 1000, atk: 34, rate: 0.6, range: 1.6, speed: 5.0, armor: 4, ability: 'slam', abilityName: 'Ground Slam', blurb: 'Slams the ground, stunning enemies.', start: true },
  grub: { name: 'Grub King', title: 'Goblin Chief', model: 'm_imp', h: 1.55, hp: 950, atk: 30, rate: 0.5, range: 1.6, speed: 5.4, armor: 3, ability: 'warcry', abilityName: 'War Cry', blurb: 'Rallies the army: faster, harder hits.', gems: 300 },
  sage: { name: 'Spore Sage', title: 'Mushroom King', model: 'm_mirewitch', h: 1.55, hp: 850, atk: 28, rate: 0.6, range: 1.7, speed: 5.0, armor: 2, ability: 'bloom', abilityName: 'Healing Bloom', blurb: 'Heals the army around it.', gems: 300 },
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
export const AGES = [{ name: 'Age of Heroes', pop: 20 }, { name: 'Age of Legends', pop: 32, cost: { gold: 400, favor: 40 }, time: 30 }, { name: 'Age of Myth', pop: 44, cost: { gold: 900, favor: 100 }, time: 40 }];
export const MATCH_TIME = 15 * 60;
export const LEAGUES = [[0, 'Clay'], [200, 'Bronze'], [500, 'Silver'], [900, 'Gold'], [1400, 'Marble'], [2000, 'Olympian']];
