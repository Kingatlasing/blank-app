// Delvewar game data: creatures, rooms, traps, spells. Pure data, no rendering,
// so it can be ported to another engine as-is.

export const TILE = {
  ROCK: 0, HARD: 1, GOLD: 2, GEM: 3, FLOOR: 4, CLAIM: 5, ROOM: 6, HEART: 7, PORTAL: 8, SEAL: 9,
};
export const WALKABLE = new Set([TILE.FLOOR, TILE.CLAIM, TILE.ROOM, TILE.HEART, TILE.PORTAL]);
export const DIGGABLE = new Set([TILE.ROCK, TILE.GOLD, TILE.GEM]);

// role: tank | melee | sneak | digger | flyer | caster | healer | ranged | brute | ghost
export const CREATURES = {
  grubling:  { name: 'Grubling',  role: 'melee',  hp: 140, atk: 14, rate: 0.9, range: 1.1, speed: 2.4, armor: 0,  carry: 80,  wage: 10, color: 0x9bbf4a, size: 0.55, needs: [['lair', 1]], blurb: 'A cheap, angry slime that always shows up.' },
  stonehide: { name: 'Stonehide', role: 'tank',   hp: 520, atk: 18, rate: 1.4, range: 1.2, speed: 1.6, armor: 6,  carry: 60,  wage: 30, color: 0x8a8f99, size: 0.85, needs: [['pit', 9]], blurb: 'A huge yeti. Soaks traps for the rest.' },
  skulker:   { name: 'Skulker',   role: 'sneak',  hp: 120, atk: 16, rate: 0.7, range: 1.1, speed: 3.4, armor: 0,  carry: 220, wage: 25, color: 0x5b3f8a, size: 0.5,  needs: [['treasury', 9]], blurb: 'A ninja, hidden until close. Dodges most traps. Steals big.' },
  burrower:  { name: 'Burrower',  role: 'digger', hp: 200, atk: 15, rate: 1.0, range: 1.1, speed: 2.2, armor: 2,  carry: 100, wage: 20, color: 0xa86b3c, size: 0.6,  needs: [['workshop', 4]], blurb: 'A digging crab that tunnels straight through rock.' },
  duskwing:  { name: 'Duskwing',  role: 'flyer',  hp: 90,  atk: 10, rate: 0.6, range: 1.1, speed: 4.2, armor: 0,  carry: 50,  wage: 12, color: 0x3c3c55, size: 0.45, needs: [['lair', 6]], blurb: 'Fast fluffy flyer. Flies over floor traps. Reveals hidden traps.' },
  hexcaster: { name: 'Hexcaster', role: 'caster', hp: 150, atk: 30, rate: 1.6, range: 4.5, speed: 2.0, armor: 0,  carry: 60,  wage: 35, color: 0x3a7bd5, size: 0.6,  needs: [['library', 9]], blurb: 'A blob wizard that hurls hexes at groups.' },
  mirewitch: { name: 'Mirewitch', role: 'healer', hp: 160, atk: 8,  rate: 1.2, range: 4.0, speed: 2.1, armor: 0,  carry: 60,  wage: 35, color: 0x4fa36a, size: 0.6,  needs: [['library', 4], ['hatchery', 4]], blurb: 'A mushroom king that heals nearby allies. Keep it behind the front.' },
  gloomfang: { name: 'Gloomfang', role: 'melee',  hp: 230, atk: 26, rate: 0.8, range: 1.2, speed: 3.2, armor: 1,  carry: 80,  wage: 25, color: 0x2b2b2b, size: 0.7,  needs: [['hatchery', 9]], blurb: 'A fast little dino with savage bites.' },
  bonelash:  { name: 'Bonelash',  role: 'melee',  hp: 200, atk: 20, rate: 1.0, range: 1.6, speed: 2.4, armor: 2,  carry: 80,  wage: 18, color: 0xe8e2c8, size: 0.6,  needs: [['prison', 4]], blurb: 'A flying skull with extra reach.' },
  ogrok:     { name: 'Ogrok',     role: 'brute',  hp: 600, atk: 48, rate: 1.8, range: 1.3, speed: 1.7, armor: 3,  carry: 120, wage: 45, color: 0x7a5a3a, size: 0.95, needs: [['pit', 16]], blurb: 'A huge orc with a spiked club. Flattens doors and imps alike.' },
  cinderfiend:{ name: 'Cinderfiend',role:'melee', hp: 260, atk: 24, rate: 1.0, range: 1.2, speed: 2.5, armor: 1,  carry: 80,  wage: 30, color: 0xe2572b, size: 0.65, needs: [['workshop', 9]], blurb: 'A trident demon. Burns through doors and rooms twice as fast.' },
  wailwraith:{ name: 'Wailwraith',role: 'ghost',  hp: 150, atk: 14, rate: 1.0, range: 1.4, speed: 2.8, armor: 0,  carry: 70,  wage: 28, color: 0xbfe6ff, size: 0.6,  needs: [['prison', 9]], blurb: 'A ghost that drifts through doors. Its wail slows enemies.' },
  mawling:   { name: 'Mawling',   role: 'tank',   hp: 700, atk: 22, rate: 1.5, range: 1.2, speed: 1.5, armor: 2,  carry: 150, wage: 30, color: 0xd98fa0, size: 0.9,  needs: [['hatchery', 16]], blurb: 'A hopping skull that eats from the Hatchery to heal.' },
  sporeling: { name: 'Sporeling', role: 'ranged', hp: 130, atk: 14, rate: 1.1, range: 4.0, speed: 2.2, armor: 0,  carry: 60,  wage: 20, color: 0xb6c94a, size: 0.55, needs: [['lair', 4], ['hatchery', 4]], blurb: 'A little mushroom that spits poison.' },
  shardknight:{ name: 'Shardknight',role:'melee', hp: 380, atk: 28, rate: 1.1, range: 1.3, speed: 2.1, armor: 5,  carry: 90,  wage: 40, color: 0x6fd6d0, size: 0.75, needs: [['pit', 9], ['treasury', 16]], blurb: 'An armored alien brute. Shrugs off spells and hunts casters.' },
  colossus:  { name: 'Abyss Colossus', role: 'brute', hp: 1500, atk: 80, rate: 2.0, range: 1.6, speed: 1.6, armor: 6, carry: 200, wage: 90, color: 0x40102a, size: 1.35, needs: [['pit', 16], ['library', 16]], rare: true, blurb: 'A dragon. One per dungeon. Needs a big Training Pit AND a big Library.' },
};
export const DRAFTABLE = Object.keys(CREATURES).filter(k => k !== 'grubling');

// Pairs that fight each other if they share a lair (E14).
export const RIVALS = [['gloomfang', 'mawling'], ['hexcaster', 'shardknight'], ['skulker', 'bonelash'], ['cinderfiend', 'wailwraith']];

export const ROOMS = {
  treasury: { name: 'Treasury',      cost: 50,  color: 0xc9a227, cap: 400, blurb: 'Stores gold. Raiders steal from it.' },
  lair:     { name: 'Lair',          cost: 40,  color: 0x6b4a8a, blurb: 'Beds for creatures. Basic creatures need it.' },
  hatchery: { name: 'Hatchery',      cost: 60,  color: 0x7a9a3a, blurb: 'Grows food. Hungry creatures sulk.' },
  pit:      { name: 'Training Pit',  cost: 80,  color: 0x9a4a2a, blurb: 'Fighters train here. Attracts big brawlers.' },
  workshop: { name: 'Workshop',      cost: 80,  color: 0x5a6a7a, blurb: 'Unlocks traps and doors. Bigger = more kinds.' },
  library:  { name: 'Library',       cost: 100, color: 0x2a5a9a, blurb: 'Raises mana and attracts casters.' },
  prison:   { name: 'Prison',        cost: 70,  color: 0x4a4a4a, blurb: 'Captures fallen raiders. Turn them or ransom them.' },
  decoy:    { name: 'Decoy Treasury',cost: 30,  color: 0xb8952a, blurb: 'Looks like a treasury. Holds no gold. Trap it.' },
};
export const ROOM_ORDER = ['treasury', 'lair', 'hatchery', 'pit', 'workshop', 'library', 'prison', 'decoy'];
// Room pairs that boost each other when touching (E11).
export const COMBOS = [
  { a: 'library', b: 'lair', text: 'Library + Lair: casters level up faster' },
  { a: 'pit', b: 'hatchery', text: 'Training Pit + Hatchery: fighters heal faster' },
  { a: 'treasury', b: 'prison', text: 'Treasury + Prison: ransoms pay double' },
];

// workshop: tiles of workshop needed to unlock. manual: can be triggered by hand (E5). clash: buildable mid-clash (E6).
export const TRAPS = {
  spike:    { name: 'Spike Floor',    cost: 100, workshop: 1,  dmg: 40,  rearm: 3,  color: 0x999999, clash: true,  blurb: 'Stabs whatever walks over it. Rearms.' },
  tar:      { name: 'Tar Bucket',        cost: 90,  workshop: 1,  dmg: 0,   rearm: 0,  color: 0x222222, clash: true,  blurb: 'Slows raiders to a crawl.' },
  alarm:    { name: 'Alarm Torch',     cost: 60,  workshop: 1,  dmg: 0,   rearm: 8,  color: 0xd4af37, clash: true,  blurb: 'Rings your guards over and reveals sneaks.' },
  wooddoor: { name: 'Wooden Door',    cost: 80,  workshop: 1,  hp: 350,  door: true, color: 0x8a5a2a, clash: true, blurb: 'Raiders must break it down.' },
  gas:      { name: 'Poison Urn',     cost: 160, workshop: 4,  dmg: 12,  rearm: 10, color: 0x7ac943, blurb: 'A choking cloud that keeps hurting.' },
  flame:    { name: 'Fire Pit',      cost: 180, workshop: 4,  dmg: 70,  rearm: 6,  color: 0xff6a1a, manual: true, blurb: 'Tap it at the right moment for a wall of fire.' },
  boulder:  { name: 'Rolling Barrel',        cost: 250, workshop: 6,  dmg: 160, rearm: 0,  color: 0x6a5a4a, manual: true, blurb: 'Tap to roll it down the corridor. One use.' },
  freeze:   { name: 'Frost Spikes',    cost: 150, workshop: 6,  dmg: 10,  rearm: 9,  color: 0x7fdcff, blurb: 'Freezes everything nearby for 3 seconds.' },
  pit:      { name: 'Trapdoor',       cost: 200, workshop: 9,  dmg: 90,  rearm: 0,  color: 0x3a2a1a, blurb: 'Drops a raider into the dark. One use.' },
  lightning:{ name: 'Storm Pillar', cost: 220, workshop: 9,  dmg: 70,  rearm: 7,  color: 0xb88cff, manual: true, blurb: 'Chains lightning through 3 raiders.' },
  blades:   { name: 'Blade Rack',   cost: 200, workshop: 12, dmg: 18,  rearm: 0.4, color: 0xcfcfcf, blurb: 'Spinning blades hurt anything next to it.' },
  lava:     { name: 'Lava Pool',      cost: 230, workshop: 6,  dmg: 28,  rearm: 0,  color: 0xff5a1a, floor: true, blurb: 'Burns raiders who walk through it. Fliers are safe.' },
  water:    { name: 'Flooded Floor',  cost: 120, workshop: 4,  dmg: 0,   rearm: 0,  color: 0x3a90d0, floor: true, clash: true, blurb: 'Raiders wade slowly. Storm Pillars hit them harder.' },
  collapse: { name: 'Weak Ceiling',   cost: 260, workshop: 9,  dmg: 240, rearm: 0,  color: 0x8a7a6a, manual: true, blurb: 'Tap it to bring the roof down. One use: the tile turns back to rock.' },
  steeldoor:{ name: 'Steel Door',     cost: 200, workshop: 6,  hp: 1000, door: true, color: 0x8899aa, blurb: 'Takes a long time to break.' },
};
export const TRAP_ORDER = ['spike', 'tar', 'alarm', 'wooddoor', 'water', 'gas', 'flame', 'boulder', 'freeze', 'lava', 'steeldoor', 'pit', 'lightning', 'collapse', 'blades'];

export const SPELLS = {
  heal:      { name: 'Heal',      mana: 60,  library: 0, blurb: 'Heals your creatures in a small area.' },
  speed:     { name: 'Haste',     mana: 40,  library: 0, blurb: 'One creature moves and hits faster for 15s.' },
  lightning: { name: 'Lightning', mana: 80,  library: 4, blurb: 'Strikes enemies on or near your ground.' },
  cavein:    { name: 'Cave-In',   mana: 100, library: 9, blurb: 'Collapses a tunnel back into rock.' },
  possess:   { name: 'Possess',   mana: 30,  library: 0, blurb: 'Take control of one creature for 25s.' },
};
export const SPELL_ORDER = ['possess', 'heal', 'speed', 'lightning', 'cavein'];

export const IMP_COST = 200;
export const MAX_IMPS = 14;

// Snarky narrator (E16).
export const QUIPS = {
  start: ['Dig, my dark friend. Dig like you mean it.', 'Fresh rock, fresh gold, fresh victims.', 'Your rival is already digging. Rude.'],
  slap: ['A firm slap is a form of love.', 'Motivation, delivered by hand.', 'They work harder when you do that. Funny.'],
  steal: ['Your gold is walking out the door!', 'Somebody is in your treasury!'],
  stole: ['Their gold, your gold. Same thing now.', 'Ka-ching. Crime pays.'],
  heartHit: ['Your Heart is under attack!'],
  grumpy: ['Your creatures are grumbling about pay.', 'Unpaid monsters make poor guards.'],
  rival: ['A brawl in the lair! Some monsters cannot share.'],
  chicken: ['A bucket of slop went missing. It happens.'],
  clash: ['The seal is broken. Go get them.', 'Doors open. Let the screaming begin.'],
  win: ['Evil prevails. Yours, specifically.'],
  lose: ['Even keepers have off days.'],
};

// the Dark Altar lures one boss monster per dungeon, once the altar and its partner room are big enough
ROOMS.altar = { name: 'Dark Altar', cost: 150, color: 0x5a1830, blurb: 'Lures a boss monster: the Lich (with a Library) or the Wyrm (with a Treasury). One boss per dungeon.' };
Object.assign(CREATURES, {
  lich: { name: 'Bone Lich', role: 'caster', hp: 820, atk: 52, rate: 1.6, range: 5.5, speed: 2.0, armor: 3, carry: 80, wage: 70, color: 0x9ad0c0, size: 1.3, needs: [['altar', 9], ['library', 12]], rare: true, boss: true, ranged: true, blurb: 'A boss. Hurls bolts of cold that slow raiders. One per dungeon.' },
  wyrm: { name: 'Hoard Wyrm', role: 'brute', hp: 1300, atk: 64, rate: 1.8, range: 1.8, speed: 1.9, armor: 5, carry: 260, wage: 85, color: 0xc06030, size: 1.6, needs: [['altar', 12], ['treasury', 16]], rare: true, boss: true, blurb: 'A boss. Guards gold jealously and hits like a landslide. One per dungeon.' },
});
ROOM_ORDER.splice(ROOM_ORDER.indexOf('prison'), 0, 'altar');
