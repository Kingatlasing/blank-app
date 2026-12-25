// Progress kept on the phone: XP and level, gems, stars, daily streak, badges, hero skins and saved code.
const KEY = 'runecode.v1';
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const dayNum = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(new Date(y, m - 1, d).getTime() / 86400000); };
export const TITLES = ['Apprentice', 'Rune Reader', 'Spell Scribe', 'Code Adept', 'Loop Weaver', 'Logic Mage', 'Function Sage', 'Array Warden', 'Object Seer', 'Archmage', 'Grand Archmage'];
export const xpFor = lvl => 150 + (lvl - 1) * 120; // XP needed to go from lvl to lvl+1
export const SKINS = [
  { id: 'hero', name: 'Adventurer', cost: 0 }, { id: 'rogue', name: 'Rogue', cost: 60 }, { id: 'ranger', name: 'Ranger', cost: 120 },
  { id: 'worker', name: 'Builder', cost: 180 }, { id: 'pirate', name: 'Pirate', cost: 260 }, { id: 'soldier', name: 'Soldier', cost: 340 }, { id: 'king', name: 'King', cost: 500 },
];
export const BADGES = [
  { id: 'first', name: 'First Spell', desc: 'Finish your first lesson', test: p => p.done >= 1 },
  { id: 'ten', name: 'Ten Down', desc: 'Finish 10 lessons', test: p => p.done >= 10 },
  { id: 'fifty', name: 'Half Century', desc: 'Finish 50 lessons', test: p => p.done >= 50 },
  { id: 'perfect', name: 'Flawless', desc: 'Get 3 stars on a lesson', test: p => Object.values(p.stars).some(s => s >= 3) },
  { id: 'loops', name: 'Loop Weaver', desc: 'Finish the Loop Spells chapter', test: p => p.chapters.includes('p2') },
  { id: 'ifs', name: 'Decider', desc: 'Finish the Choice Spells chapter', test: p => p.chapters.includes('p3') },
  { id: 'funcs', name: 'Spellbinder', desc: 'Finish the Spellbooks chapter', test: p => p.chapters.includes('p5') },
  { id: 'path', name: 'Pathfinder', desc: 'Finish all of Hero Path', test: p => p.chapters.includes('p7') },
  { id: 'lab', name: 'Lab Rat', desc: 'Finish a Code Lab chapter', test: p => p.chapters.some(c => c[0] === 'b') },
  { id: 'artist', name: 'World Painter', desc: 'Finish a Scene Magic chapter', test: p => p.chapters.some(c => c[0] === 'm') },
  { id: 'duel', name: 'Duelist', desc: 'Win a Rune Duel', test: p => Object.keys(p.duels).length >= 1 },
  { id: 'duel5', name: 'Champion', desc: 'Win 5 different duels', test: p => Object.keys(p.duels).length >= 5 },
  { id: 'build', name: 'Game Maker', desc: 'Finish building a game', test: p => p.builds.length >= 1 },
  { id: 'build3', name: 'Studio Boss', desc: 'Finish building 3 games', test: p => p.builds.length >= 3 },
  { id: 'streak3', name: 'On Fire', desc: 'A 3 day streak', test: p => p.best >= 3 },
  { id: 'streak7', name: 'Unstoppable', desc: 'A 7 day streak', test: p => p.best >= 7 },
  { id: 'combo5', name: 'Combo x5', desc: 'Solve 5 lessons in a row on the first try', test: p => p.bestCombo >= 5 },
  { id: 'rich', name: 'Gem Hoard', desc: 'Hold 300 gems', test: p => p.gems >= 300 },
];
const fresh = () => ({ xp: 0, lvl: 1, gems: 20, stars: {}, done: 0, chapters: [], duels: {}, builds: [], code: {}, skin: 'hero', skins: ['hero'], badges: [], streak: 0, best: 0, last: null, dayXp: 0, day: today(), goal: 300, combo: 0, bestCombo: 0, hints: {}, sound: true, speed: 1, seenIntro: {} });
export class Profile {
  constructor() { let d = null; try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} this.d = Object.assign(fresh(), d || {}); this.rollDay(); }
  save() { try { localStorage.setItem(KEY, JSON.stringify(this.d)); } catch (e) {} }
  rollDay() { const t = today(); if (this.d.day !== t) { this.d.day = t; this.d.dayXp = 0; } if (this.d.last && dayNum(t) - dayNum(this.d.last) > 1) this.d.streak = 0; }
  get title() { return TITLES[Math.min(TITLES.length - 1, Math.floor((this.d.lvl - 1) / 2))]; }
  // a lesson finished: returns what was earned, for the reward screen
  finish(id, stars, { firstTry = false, kind = 'lesson' } = {}) {
    const d = this.d; this.rollDay(); const prev = d.stars[id] || 0; const isNew = !prev;
    const better = Math.max(0, stars - prev); d.stars[id] = Math.max(prev, stars);
    if (isNew) d.done++;
    d.combo = firstTry ? d.combo + 1 : 0; d.bestCombo = Math.max(d.bestCombo, d.combo);
    const comboMul = 1 + Math.min(d.combo, 10) * 0.1;
    const xp = Math.round(((isNew ? 60 : 15) + better * 20 + (kind === 'boss' ? 40 : 0)) * comboMul);
    const gems = (isNew ? 5 : 0) + better * 5 + (firstTry && isNew ? 5 : 0);
    const streakBefore = d.streak; const t = today();
    if (d.last !== t) { d.streak = d.last && dayNum(t) - dayNum(d.last) === 1 ? d.streak + 1 : 1; d.last = t; d.best = Math.max(d.best, d.streak); }
    const lv = this.addXp(xp); d.gems += gems; d.dayXp += xp;
    const badges = this.checkBadges(); this.save();
    return { xp, gems, stars, prev, levelUps: lv, combo: d.combo, comboMul, streak: d.streak, streakUp: d.streak > streakBefore, badges };
  }
  addXp(n) { const d = this.d; d.xp += n; let ups = 0; while (d.xp >= xpFor(d.lvl)) { d.xp -= xpFor(d.lvl); d.lvl++; ups++; d.gems += 25; } return ups; }
  chapterDone(id) { if (!this.d.chapters.includes(id)) { this.d.chapters.push(id); this.save(); return true; } return false; }
  checkBadges() { const got = []; for (const b of BADGES) if (!this.d.badges.includes(b.id) && b.test(this.d)) { this.d.badges.push(b.id); got.push(b); this.d.gems += 20; } return got; }
  spend(n) { if (this.d.gems < n) return false; this.d.gems -= n; this.save(); return true; }
}
