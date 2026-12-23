// Saved progress: trophies, leagues, gems, unlocks, daily chest and daily quests.
import { LEAGUES, CHAMPS, GODS, LEAGUE_REWARDS, LOOKS, CHALLENGE_TWISTS } from './data.js';
import { BIOMES } from './mapgen.js';
const KEY = 'mythfall.v2'; // v1 belongs to Mythfall Classic, which keeps its own heroes
const day = () => new Date().toISOString().slice(0, 10);
const QUESTS = [['win', 'Win a match', 1], ['tame', 'Tame wild beasts', 3], ['power', 'Cast god powers', 6], ['shrine', 'Capture shrines', 4], ['kills', 'Defeat enemies', 40], ['age', 'Reach the Age of Myth', 1]];
export function load() {
  let p; try { p = JSON.parse(localStorage.getItem(KEY)); } catch { p = null; }
  if (!p) { let old = null; try { old = JSON.parse(localStorage.getItem('mythfall.v1')); } catch {} if (old) p = { trophies: old.trophies || 0, gems: old.gems || 120, xp: old.xp || 0, level: old.level || 1, wins: old.wins || 0, games: old.games || 0, streak: 0, gods: old.gods || ['storm'], champXp: {}, daily: null }; }
  p ||= { trophies: 0, gems: 120, xp: 0, level: 1, wins: 0, games: 0, streak: 0, champs: Object.keys(CHAMPS).filter(k => CHAMPS[k].start), gods: ['storm'], champXp: {}, daily: null };
  p.champs = (p.champs || []).filter(k => CHAMPS[k]); for (const k of Object.keys(CHAMPS)) if (CHAMPS[k].start && !p.champs.includes(k)) p.champs.push(k); p.campaign ||= 0; p.campaignDone ||= [];
  if (!p.daily || p.daily.day !== day()) { const pick = [...QUESTS].sort(() => Math.random() - 0.5).slice(0, 3); p.daily = { day: day(), chest: false, quests: pick.map(([id, name, goal]) => ({ id, name, goal, n: 0, done: false })) }; }
  p.looks ||= ['azure']; p.look ||= 'azure'; p.leagues ||= ['Clay']; p.challenge ||= { day: '', won: false };
  save(p); return p;
}
export function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch {} }
export const league = (t) => { let L = LEAGUES[0]; for (const l of LEAGUES) if (t >= l[0]) L = l; return { name: L[1], next: LEAGUES.find(l => l[0] > t) }; };
export function openChest(p) { if (p.daily.chest) return 0; const g = 40 + Math.floor(Math.random() * 60); p.daily.chest = true; p.gems += g; save(p); return g; }
export function unlock(p, kind, id) { const cost = kind === 'champ' ? CHAMPS[id].gems : GODS[id].gems; const list = kind === 'champ' ? p.champs : p.gods; if (list.includes(id) || p.gems < cost) return false; p.gems -= cost; list.push(id); save(p); return true; }
// after a match: stats from the world for the player's team
export function finishMatch(p, { won, ranked, stats, champ, challenge }) {
  p.games++; const out = { trophies: 0, gems: 0, xp: 0, quests: [] };
  if (won) { p.wins++; p.streak++; } else p.streak = 0;
  if (ranked) { out.trophies = won ? 28 + Math.min(10, p.streak * 2) : -18; p.trophies = Math.max(0, p.trophies + out.trophies); const L = league(p.trophies).name; if (!p.leagues.includes(L) && LEAGUE_REWARDS[L]) { p.leagues.push(L); const R = LEAGUE_REWARDS[L]; out.gems += R.gems; if (!p.looks.includes(R.look)) p.looks.push(R.look); out.league = { name: L, gems: R.gems, look: LOOKS[R.look].name }; } }
  if (challenge && won && p.challenge.day === day() && !p.challenge.won) { p.challenge.won = true; out.gems += 100; out.challenge = true; }
  out.xp = (won ? 120 : 50) + stats.kills * 2; p.xp += out.xp; while (p.xp >= p.level * 300) { p.xp -= p.level * 300; p.level++; out.gems += 50; out.levelUp = p.level; }
  out.gems += won ? 25 : 8; p.champXp[champ] = (p.champXp[champ] || 0) + out.xp;
  const add = { win: won ? 1 : 0, tame: stats.tamed, power: stats.powersCast, shrine: stats.shrines, kills: stats.kills, age: stats.age >= 3 ? 1 : 0 };
  for (const q of p.daily.quests) { if (q.done) continue; q.n = Math.min(q.goal, q.n + (add[q.id] || 0)); if (q.n >= q.goal) { q.done = true; out.gems += 40; out.quests.push(q.name); } }
  p.gems += out.gems; save(p); return out;
}

// campaign: unlock the next mission and pay gems the first time a mission is won
export function missionWon(p, i) { let gems = 0; if (!p.campaignDone.includes(i)) { p.campaignDone.push(i); gems = 60; p.gems += gems; } p.campaign = Math.max(p.campaign, i + 1); save(p); return gems; }

// today's challenge: worked out from the date, so it is the same for every player
export function todaysChallenge(p) {
  const d = day(); let h = 7; for (const c of d) h = (h * 31 + c.charCodeAt(0)) % 1000003;
  const lands = Object.keys(BIOMES), gods = Object.keys(GODS).filter(k => !GODS[k].enemyOnly);
  if (p && p.challenge.day !== d) { p.challenge = { day: d, won: false }; save(p); }
  return { day: d, seed: 5000 + h % 90000, biome: lands[h % lands.length], foeGod: gods[(h >> 3) % gods.length], twist: CHALLENGE_TWISTS[(h >> 5) % CHALLENGE_TWISTS.length], won: !!p?.challenge.won };
}
