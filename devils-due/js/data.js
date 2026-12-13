// Contracts, shop items and story text.

export const START_CHIPS = 150;
export const ROUNDS_PER_DAY = 8; // bets you get each day
export const TOTAL_ROUNDS = 4;   // four deals (rounds) with the Devil, then the final game
export const BET_LIMITS = [250, 600, 1500, 4000, 10000, 25000, 60000, 150000, 400000, 1000000, 2500000, 6000000];
export const LEVEL_COST = [3, 5, 8, 12, 18, 26, 36, 50, 65, 80, 100];

export const CONTRACTS = [
  { id: 'soul', title: 'Your Soul', prize: 'your soul back', days: 5, targets: [100, 220, 400, 650, 1000], reward: 6,
    pitch: "Your soul is in my vault, sinner. I'll sell it back. Pay my nightly tithe for five nights and it's yours again." },
  { id: 'ticket', title: 'A Ticket Topside', prize: 'a ride back to the land of the living', days: 5, targets: [900, 1500, 2300, 3400, 5000], reward: 8,
    pitch: "A soul with no body is a sad little thing. Five more nights, bigger tithes, and I'll put you back in your skin. Breathing. Paid for." },
  { id: 'circle', title: 'The Ninth Circle', prize: 'the keys to the Ninth Circle', days: 6, targets: [3000, 4500, 6500, 9000, 12500, 17000], reward: 10,
    pitch: "You're good. Too good. Stay. Six nights, and I'll hand you the Ninth Circle. And since you've earned a little respect... from now on YOU pick the table each night." },
  { id: 'deed', title: 'The Deed to Hell', prize: 'the deed to Hell itself', days: 6, targets: [12000, 18000, 26000, 37000, 52000, 75000], reward: 12,
    pitch: "The deed. Every brick, every flame, every screaming tenant. Six nights. I keep my soul; you get the real estate." },
  { id: 'satan', title: "The Devil's Soul", prize: 'MY soul', days: 7, targets: [30000, 45000, 65000, 90000, 125000, 170000, 240000], reward: 14,
    pitch: "...My soul. Nobody has ever asked. Seven nights. Win, and you wear the horns. Lose, and you burn in my place forever." },
];
export const CHOOSE_FROM = 2; // demand index from which the player picks the game

// ---------------- The Devil's vault and his random demands ----------------
export const VAULT_START = 20000000;          // the house bank: 20 million. Tithes do NOT refill it (they feed the furnace)
export const VAULT_NERVOUS = [0.6, 0.35, 0.15]; // fractions where the Devil starts sweating
const DEMAND_TITLES = [
  ["Your Mother's Locket", 'the locket you were buried without'], ['A Day Topside', 'one sunrise back among the living'],
  ["Cerberus' Collar", "the hellhound's spiked collar"], ["Judas' Thirty", 'the thirty pieces of silver'],
  ['The Ninth Circle Keys', 'the keys to the Ninth Circle'], ['A Second Heartbeat', 'a heartbeat in a borrowed body'],
  ["The Ferryman's Oar", "Charon's oar and his coin purse"], ["Lilith's Mirror", 'the mirror that shows true luck'],
  ['A Seat at the Table', 'a seat on the infernal council'], ['The Brimstone Shares', "ten percent of the Brimstone's profits"],
  ["Pandora's Box", 'the box nobody should open'], ['Your Name Back', 'your name, scratched off the damned list'],
];
// Random demand: k = how many demands you have already paid off.
export function makeDemand(k, rnd = Math.random) {
  const first = k === 0;
  const pick = DEMAND_TITLES[Math.floor(rnd() * DEMAND_TITLES.length)];
  const nights = first ? 4 : 4 + Math.floor(rnd() * 2); // every deal runs 4-5 days
  const base = first ? 100 : Math.round(150 * Math.pow(2.35, k) * (0.85 + rnd() * 0.3));
  const growth = 1.45 + rnd() * 0.25;
  const nice = v => { const p = Math.pow(10, Math.max(1, Math.floor(Math.log10(v)) - 1)); return Math.round(v / p) * p; };
  const targets = []; for (let i = 0; i < nights; i++) targets.push(nice(base * Math.pow(growth, i)));
  const rewards = ['luck', 'slot', 'level', 'tokens', 'ballslot'];
  return {
    id: 'd' + k, k, title: first ? 'Your Soul' : pick[0], prize: first ? 'your soul, back in your own hands' : pick[1],
    days: nights, targets, reward: 5 + k * 2, bonus: first ? 'luck' : rewards[Math.floor(rnd() * rewards.length)],
    pitch: first ? "Your soul is in my vault, sinner. Want it back? Hit my chip goal and feed my Coffer every day for four days."
      : ["New deal. I'm feeling generous. Don't get used to it.", 'Again? Fine. The price goes up. It always goes up.', "You're bleeding my tables dry. So let's raise the stakes.", 'Here. Something shiny. Pay up, every night, or burn.'][Math.floor(rnd() * 4)],
  };
}
export const BONUS_TEXT = { luck: '+1 permanent Luck', slot: '+1 memento hook', level: 'free bet-limit level', tokens: '+12 tokens', ballslot: '+1 roulette ball slot' };

// ---------------- Perk limits ----------------
// Every memento wears out. t: 'rounds' (rounds played), 'nights', or 'uses' (times it triggers).
export const MEM_LIFE = {
  rose: ['rounds', 12], tooth: ['rounds', 12], mirror: ['rounds', 12], finger: ['rounds', 12], cat: ['rounds', 8], knight: ['rounds', 10],
  dozen: ['rounds', 10], watch: ['nights', 3], feather: ['nights', 3], key: ['nights', 2], charon: ['nights', 4], ink: ['uses', 4],
  jar: ['nights', 3], amber: ['nights', 3], piggy: ['uses', 5], hourglass: ['nights', 3], policy: ['uses', 1], halo: ['uses', 3],
  snake: ['rounds', 10], bone: ['uses', 6], thumb: ['rounds', 8], shovel: ['uses', 4], eye: ['rounds', 6], fork: ['rounds', 10],
  flamecharm: ['rounds', 10], planchette: ['rounds', 10], crown: ['rounds', 8], goat: ['nights', 2],
};
export const lifeText = id => { const l = MEM_LIFE[id]; if (!l) return ''; return `${l[1]} ${l[0] === 'uses' ? (l[1] === 1 ? 'use' : 'uses') : l[0]}`; };
// Luck boosts never wear out. Luck tilts every game a little in your favour (max +5).
export const LUCK_MAX = 5;
export const BOOSTS = [
  { id: 'luck1', name: 'Luck +1', icon: '🍀', price: 6, luck: 1, desc: 'Permanent. Every game leans a little your way.' },
  { id: 'luck2', name: 'Luck +2', icon: '🍀', price: 11, luck: 2, desc: 'Permanent. Every game leans your way.' },
];

// Rarity: c common, u uncommon, r rare, l legendary
export const MEMENTOS = [
  { id: 'rose', name: 'Bleeding Rose', icon: '🌹', r: 'c', price: 3, desc: 'RED bets get +1 multiplier.', fx: { redMult: 1 } },
  { id: 'tooth', name: 'Hellhound Tooth', icon: '🦷', r: 'c', price: 3, desc: 'BLACK bets get +1 multiplier.', fx: { blackMult: 1 } },
  { id: 'mirror', name: 'Cursed Mirror', icon: '🪞', r: 'c', price: 3, desc: 'EVEN bets get +1 multiplier.', fx: { evenMult: 1 } },
  { id: 'finger', name: "Saint's Finger", icon: '☝️', r: 'c', price: 3, desc: 'ODD bets get +1 multiplier.', fx: { oddMult: 1 } },
  { id: 'cat', name: 'Black Cat Skull', icon: '💀', r: 'u', price: 5, desc: 'Straight number bets pay 45x instead of 35x.', fx: { straightMult: 10 } },
  { id: 'knight', name: 'Chess Knight', icon: '♞', r: 'c', price: 2, desc: '+2 multiplier on every roulette bet if your biggest bet moved to a new spot since last spin.', fx: { knight: 2 } },
  { id: 'dozen', name: 'Twelve Apostles', icon: '✝️', r: 'u', price: 4, desc: 'Dozen and Column bets get +1 multiplier.', fx: { dozenMult: 1 } },
  { id: 'watch', name: "Devil's Pocket Watch", icon: '⏱️', r: 'r', price: 8, desc: '+1 round every night.', fx: { extraRounds: 1 } },
  { id: 'feather', name: 'Crow Feather', icon: '🪶', r: 'u', price: 4, desc: '+1 Relaunch every night.', fx: { relaunch: 1 } },
  { id: 'key', name: 'Rusty Key', icon: '🗝️', r: 'u', price: 5, desc: 'Bet limit x2.', fx: { limitMult: 2 } },
  { id: 'charon', name: 'Coin of Charon', icon: '🪙', r: 'c', price: 3, desc: '+2 tokens at the end of each night.', fx: { nightTokens: 2 } },
  { id: 'ink', name: 'Contract Ink', icon: '🖋️', r: 'u', price: 5, desc: 'Cashback on tithe payments goes from 10% to 25%.', fx: { cashback: 0.15 } },
  { id: 'jar', name: 'Soul Jar', icon: '🫙', r: 'u', price: 5, desc: 'Earn 10% interest on your chips at the end of each night.', fx: { interest: 0.1 } },
  { id: 'amber', name: 'Moth in Amber', icon: '🦋', r: 'c', price: 3, desc: 'Leftover rounds pay 5 tokens each instead of 3.', fx: { leftoverTokens: 2 } },
  { id: 'piggy', name: 'Piggy Bank of Sin', icon: '🐷', r: 'c', price: 3, desc: 'Every losing round puts 15 chips back in your pocket.', fx: { piggy: 15 } },
  { id: 'hourglass', name: 'Hourglass of Embers', icon: '⏳', r: 'r', price: 7, desc: 'The last round of every night pays x2.', fx: { lastDouble: 2 } },
  { id: 'policy', name: 'Life Insurance Policy', icon: '📜', r: 'u', price: 5, desc: 'The first time you miss a tithe: +2 rounds and +50 chips. Breaks after use.', fx: { insurance: 1 } },
  { id: 'halo', name: 'Cracked Halo', icon: '😇', r: 'u', price: 4, desc: 'Your first losing round each night refunds half the bet.', fx: { halo: 0.5 } },
  { id: 'snake', name: 'Snake Eyes Charm', icon: '🐍', r: 'c', price: 3, desc: 'Dice: Doubles pay +3 multiplier.', fx: { doublesMult: 3 } },
  { id: 'bone', name: 'Loaded Knucklebone', icon: '🦴', r: 'u', price: 5, desc: 'Dice: one Rethrow per throw (tap a die to rethrow it).', fx: { rethrow: 1 } },
  { id: 'thumb', name: "Gambler's Thumb", icon: '👍', r: 'u', price: 5, desc: 'Blackjack pays 2:1 instead of 3:2.', fx: { bjPay: 0.5 } },
  { id: 'shovel', name: "Gravedigger's Shovel", icon: '⛏️', r: 'c', price: 3, desc: 'Blackjack: when the Devil busts, you win double.', fx: { bustBonus: 1 } },
  { id: 'eye', name: 'Third Eye', icon: '👁️', r: 'r', price: 7, desc: "Blackjack: see the Devil's face-down card. Poker: see your next card.", fx: { thirdEye: 1 } },
  { id: 'fork', name: 'Golden Pitchfork', icon: '🔱', r: 'u', price: 5, desc: 'Slots: Pitchforks are wild.', fx: { forkWild: 1 } },
  { id: 'flamecharm', name: 'Brimstone Coal', icon: '🔥', r: 'c', price: 3, desc: 'Slots: Flame lines pay double.', fx: { flameMult: 2 } },
  { id: 'planchette', name: 'Ouija Planchette', icon: '🔮', r: 'u', price: 5, desc: 'Poker: pairs of Tens also pay.', fx: { tensPay: 1 } },
  { id: 'crown', name: 'Tarnished Crown', icon: '👑', r: 'r', price: 8, desc: 'Poker: every winning hand pays +1x.', fx: { pokerMult: 1 } },
  { id: 'goat', name: 'Goat Skull', icon: '🐐', r: 'l', price: 10, desc: 'All payouts +25%.', fx: { allMult: 0.25 } },
];

export const BALLS = [
  { id: 'ivory', name: 'Ivory Ball', icon: '⚪', price: 0, desc: 'The plain old ball.', col: 0xf2ead8 },
  { id: 'gold', name: 'Gold Ball', icon: '🟡', price: 4, desc: 'Every hit this ball makes counts double.', col: 0xffcc33, hits: 2 },
  { id: 'ember', name: 'Ember Ball', icon: '🟠', price: 4, desc: 'Landing on RED drops +25 chips.', col: 0xff5a1a, redBonus: 25 },
  { id: 'void', name: 'Void Ball', icon: '⚫', price: 4, desc: 'Landing on BLACK drops +25 chips.', col: 0x1a1020, blackBonus: 25 },
  { id: 'ghost', name: 'Ghost Ball', icon: '👻', price: 5, desc: 'If it misses every bet, it relaunches itself once.', col: 0xbfe8ff, ghost: true },
  { id: 'eyeball', name: 'Eyeball', icon: '🧿', price: 6, desc: 'Pulled toward the pocket with your biggest straight bet.', col: 0xffffff, magnet: true },
  { id: 'lead', name: 'Lead Ball', icon: '🩶', price: 3, desc: 'Heavy. Bounces less, lands faster.', col: 0x707a80, heavy: true },
];
export const MAX_BALLS = 3;

export const TABLE_MODS = [
  { id: 'gildpocket', name: 'Gild a Pocket', icon: '✨', price: 4, desc: 'A random number turns gold. Any bet covering it pays double when it hits.' },
  { id: 'paintred', name: 'Paint 00 Red', icon: '🎨', price: 5, desc: 'The 00 pocket counts as RED (and EVEN).', once: true },
  { id: 'paintblack', name: 'Paint 0 Black', icon: '🖌️', price: 5, desc: 'The 0 pocket counts as BLACK (and EVEN).', once: true },
  { id: 'ballslot', name: 'Extra Ball Slot', icon: '➕', price: 6, desc: 'Launch one more ball each spin (up to 3). Buy balls to fill it.' },
  { id: 'memslot', name: 'Memento Hook', icon: '🪝', price: 6, desc: '+1 memento slot (up to 8).' },
  { id: 'die3', name: 'Third Die', icon: '🎲', price: 5, desc: 'Dice table throws 3 dice. Unlocks Triples (30x).', once: true },
  { id: 'reel', name: 'Hot Reel', icon: '🎰', price: 4, desc: 'Slots: one extra 666 on every reel.' },
];

export const DICE_STYLES = [
  { id: 'bone', name: 'Bone Dice', price: 0 },
  { id: 'blood', name: 'Blood Dice', price: 4, desc: 'Weighted toward 6. Great for Over 7.', weight: 6 },
  { id: 'obsidian', name: 'Obsidian Dice', price: 4, desc: 'Weighted toward 1. Great for Under 7.', weight: 1 },
];

// Intro story
export const INTRO = [
  { who: 'narr', text: 'Rain. Sirens far away. The taste of copper.' },
  { who: 'narr', text: "Your car is upside down in a ditch off Route 9. You can't feel your legs." },
  { who: 'you', text: 'Somebody... anybody... help me.' },
  { who: 'you', text: "I'll give anything. Anything. Please." },
  { who: 'narr', text: 'A match strikes in the dark. It smells like sulfur.' },
  { who: 'devil', text: '"Anything" is a big word, friend.' },
  { who: 'devil', text: 'Your heart quits in about four minutes. I can make that... forty years.' },
  { who: 'devil', text: "But I don't give. I gamble. One game of Hellbones, you against me." },
  { who: 'devil', text: "You win: you live. I keep your soul on account. Collect it when you're done with it." },
  { who: 'devil', text: "You lose: you die tonight, and you ride down with me. Either way..." },
  { who: 'devil', text: '...I always get paid.' },
];
export const DUEL_RULES = [
  { who: 'devil', text: 'Hellbones. Three dice each. Highest total takes the round. First to two rounds wins.' },
  { who: 'devil', text: 'After your throw you may rethrow any dice ONCE. Tap the ones you hate, then hit Rethrow.' },
  { who: 'devil', text: "Fair warning: I've been playing this game since before dice had corners." },
];
export const DUEL_WIN = [
  { who: 'devil', text: '...Well. Well, well, well.' },
  { who: 'devil', text: "A deal's a deal. You live. Your soul goes in my vault." },
  { who: 'devil', text: "Enjoy your little life. I'll see you again. Everybody dies, sinner." },
  { who: 'narr', text: 'You wake up in the hospital. The doctors call it a miracle.' },
  { who: 'narr', text: 'Thirty-one years later, your heart finally gives out in your sleep.' },
  { who: 'devil', text: 'Told you. Welcome home.' },
];
export const DUEL_LOSE = [
  { who: 'devil', text: "Ohhh. That's a shame. For you." },
  { who: 'narr', text: 'The sirens get quieter. Then everything does.' },
  { who: 'narr', text: 'You fall for a very, very long time.' },
  { who: 'devil', text: 'Welcome home, sinner.' },
];
export const HELL_DEAL = [
  { who: 'devil', text: 'This is my casino. The Brimstone. Everybody down here owes me something.' },
  { who: 'you', text: 'I want my soul back.' },
  { who: 'devil', text: 'Everybody does! So here is the deal.' },
  { who: 'devil', text: "Every night you get a few rounds at my tables: Roulette, Hellbones dice, the Slots, Blackjack, Devil's Draw poker." },
  { who: 'devil', text: "Every night you feed my Coffer a tithe. Miss one tithe... and you're kindling. Forever." },
  { who: 'devil', text: 'Pay early and I tip you tokens. Spend tokens at the Pawn: trinkets, trick balls, table tricks. Cheat a little. I like that.' },
];
