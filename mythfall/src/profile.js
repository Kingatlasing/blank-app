// Saved progress: trophies, leagues, gems, unlocks, daily chest and daily quests.
import { LEAGUES, CHAMPS, GODS } from './data.js';
const KEY = 'mythfall.v1';
const day = () => new Date().toISOString().slice(0, 10);
const QUESTS = [['win', 'Win a match', 1], ['tame', 'Tame wild beasts', 3], ['power', 'Cast god powers', 6], ['shrine', 'Capture shrines', 4], ['kills', 'Defeat enemies', 40], ['age', 'Reach the Age of Myth', 1]];
export function load() {
  let p; try { p = JSON.parse(localStorage.getItem(KEY)); } catch { p = null; }
  p ||= { trophies: 0, gems: 120, xp: 0, level: 1, wins: 0, games: 0, streak: 0, champs: Object.keys(CHAMPS).filter(k => CHAMPS[k].start), gods: ['storm'], champXp: {}, daily: null };
  if (!p.daily || p.daily.day !== day()) { const pick = [...QUESTS].sort(() => Math.random() - 0.5).slice(0, 3); p.daily = { day: day(), chest: false, quests: pick.map(([id, name, goal]) => ({ id, name, goal, n: 0, done: false })) }; }
  save(p); return p;
}
export function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {} }
export const league = (t) => { let L = LEAGUES[0]; for (const l of LEAGUES) if (t >= l[0]) L = l; return { name: L[1], next: LEAGUES.find(l => l[0] > t) }; };
export function openChest(p) { if (p.daily.chest) return 0; const g = 40 + Math.floor(Math.random() * 60); p.daily.chest = true; p.gems += g; save(p); return g; }
export function unlock(p, kind, id) { const cost = kind === 'champ' ? CHAMPS[id].gems : GODS[id].gems; const list = kind === 'champ' ? p.champs : p.gods; if (list.includes(id) || p.gems < cost) return false; p.gems -= cost; list.push(id); save(p); return true; }
// after a match: stats from the world for the player's team
export function finishMatch(p, { won, ranked, stats, champ }) {
  p.games++; const out = { trophies: 0, gems: 0, xp: 0, quests: [] };
  if (won) { p.wins++; p.streak++; } else p.streak = 0;
  if (ranked) { out.trophies = won ? 28 + Math.min(10, p.streak * 2) : -18; p.trophies = Math.max(0, p.trophies + out.trophies); }
  out.xp = (won ? 120 : 50) + stats.kills * 2; p.xp += out.xp; while (p.xp >= p.level * 300) { p.xp -= p.level * 300; p.level++; out.gems += 50; out.levelUp = p.level; }
  out.gems += won ? 25 : 8; p.champXp[champ] = (p.champXp[champ] || 0) + out.xp;
  const add = { win: won ? 1 : 0, tame: stats.tamed, power: stats.powersCast, shrine: stats.shrines, kills: stats.kills, age: stats.age >= 3 ? 1 : 0 };
  for (const q of p.daily.quests) { if (q.done) continue; q.n = Math.min(q.goal, q.n + (add[q.id] || 0)); if (q.n >= q.goal) { q.done = true; out.gems += 40; out.quests.push(q.name); } }
  p.gems += out.gems; save(p); return out;
}
