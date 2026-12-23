// Delvewar campaign: lessons that teach the whole game, a step at a time, told by Grimble the old imp.
// Each lesson has steps; a step shows what to do, is read out, and ticks off when its check passes.
import { TILE, ROOMS, CREATURES } from './data.js';
const myTiles = (W, t, f) => { let n = 0; for (const x of W.tiles) if (f(x) && x.own === t) n++; return n; };
const roomN = (W, t, r) => W.teams[t].roomCount?.[r] || 0;
const trGold = (W, t) => { let g = 0; for (const x of W.tiles) if (x.t === TILE.ROOM && x.own === t && x.room === 'treasury') g += x.gold || 0; return g; };
const goldLeft = (W) => { let n = 0; for (let z = 0; z < W.H; z++) for (let x = 0; x < 27; x++) if (W.tile(x, z).t === TILE.GOLD) n++; return n; };
const traps = (W, t) => { let n = 0; for (const x of W.tiles) if (x.trap && x.trap.team === t) n++; return n; };
const imps = (W, t) => W.units.filter(u => u.team === t && u.kind === 'imp' && !u.dead).length;
// raiders break in from the far tunnel by the seal and walk your corridors toward the gold, like heroes in Dungeon Keeper
function raid(W, kinds, lvl) { const P = { x: 25, z: 17 }; const ids = []; kinds.forEach((k, i) => { const u = W.spawnCreature(1, k, P.x + 0.5 + (i % 2) * 0.3, P.z + 0.5 + (i % 3) * 0.3, lvl); u.mode = 'raid'; ids.push(u.id); }); W.emit({ type: 'note', team: 0, text: 'Raiders broke in at the far tunnel by the seal!' }); return ids; }
const allDead = (W, ids) => ids.every(id => { const u = W.unitById(id); return !u || u.dead || u.prisoner; });

export const LESSONS = [
  { name: 'Breaking Ground', blurb: 'Digging, gold and imps.', draft: ['gloomfang', 'sporeling'], steps: [
    { say: 'Welcome, keeper. I am Grimble. Your imps dig, claim and carry. Brown earth can be dug. Dark slate is bedrock, and nothing digs it.', do: 'Pick ⛏ Dig and drag over brown blocks to mark 10 of them. Your imps will dig them out.', init: (W, s) => { s.dug = 0; }, check: (W, t, s) => s.dug >= 10, prog: (W, t, s) => `${Math.min(10, s.dug)}/10 dug` },
    { say: 'Blocks with gold ore on top hold gold. Imps dig it out and carry it home.', do: 'Dig out 3 gold blocks.', init: (W, s) => { s.g0 = goldLeft(W); }, check: (W, t, s) => s.g0 - goldLeft(W) >= 3, prog: (W, t, s) => `${Math.max(0, s.g0 - goldLeft(W))}/3 gold blocks` },
    { say: 'More imps dig faster. Buy them with gold.', do: 'Tap ＋ Imp under your gold (or Make an imp in ⛏ Dig) to buy imps, until you have 8.', check: (W, t) => imps(W, t) >= 8, prog: (W, t) => `${imps(W, t)}/8 imps` },
    { say: 'Imps claim every floor tile they reach. Claimed floor is where rooms go.', do: 'Grow your claimed floor to 120 tiles.', check: (W, t) => myTiles(W, t, x => x.t === TILE.CLAIM || x.t === TILE.ROOM) >= 120, prog: (W, t) => `${myTiles(W, t, x => x.t === TILE.CLAIM || x.t === TILE.ROOM)}/120 tiles` },
  ] },
  { name: 'A Place for Gold', blurb: 'Treasuries, and why they need guarding.', draft: ['gloomfang', 'skulker'], steps: [
    { say: 'Gold kept in your Heart is safe but small. A Treasury holds much more, and raiders will come for it.', do: 'Open 🏛 Rooms, pick Treasury and paint at least 9 tiles on your claimed floor.', check: (W, t) => roomN(W, t, 'treasury') >= 9, prog: (W, t) => `${roomN(W, t, 'treasury')}/9 tiles` },
    { say: 'Now dig gold. Your imps carry it straight to the Treasury.', do: 'Fill your Treasury with 400 gold.', check: (W, t) => trGold(W, t) >= 400, prog: (W, t) => `${Math.round(trGold(W, t))}/400 gold` },
    { say: 'A Treasury deep inside the dungeon is harder to rob. Raiders always go for gold first.', do: 'Grow the Treasury to 16 tiles.', check: (W, t) => roomN(W, t, 'treasury') >= 16, prog: (W, t) => `${roomN(W, t, 'treasury')}/16 tiles` },
  ] },
  { name: 'Feed and Rest', blurb: 'Hatcheries, lairs and the portal.', draft: ['gloomfang', 'sporeling', 'mawling'], steps: [
    { say: 'Creatures come through your portal when your dungeon has what they want. Every creature needs a bed.', do: 'Build a Lair of 9 tiles.', check: (W, t) => roomN(W, t, 'lair') >= 9, prog: (W, t) => `${roomN(W, t, 'lair')}/9 tiles` },
    { say: 'And every creature needs to eat. The Hatchery grows chickens. Hungry creatures sulk and fight badly.', do: 'Build a Hatchery of 9 tiles.', check: (W, t) => roomN(W, t, 'hatchery') >= 9, prog: (W, t) => `${roomN(W, t, 'hatchery')}/9 tiles` },
    { say: 'Now wait at the portal. Bigger rooms call bigger creatures.', do: 'Attract 5 creatures through your portal.', check: (W, t) => W.creatures(t).length >= 5, prog: (W, t) => `${W.creatures(t).length}/5 creatures` },
    { say: 'Every creature wants pay from your gold, and a Lair and Hatchery next to each other keep them happy.', do: 'Grow the Hatchery to 16 tiles to call a Mawling.', check: (W, t) => W.creatures(t).some(u => u.kind === 'mawling'), prog: (W, t) => `Hatchery ${roomN(W, t, 'hatchery')}/16` },
  ] },
  { name: 'Teeth in the Dark', blurb: 'Workshops, traps and where to put them.', draft: ['gloomfang', 'sporeling', 'cinderfiend'], steps: [
    { say: 'Traps come from the Workshop. A bigger Workshop unlocks more kinds.', do: 'Build a Workshop of 9 tiles, and a Lair.', check: (W, t) => roomN(W, t, 'workshop') >= 9 && roomN(W, t, 'lair') >= 4, prog: (W, t) => `Workshop ${roomN(W, t, 'workshop')}/9 · Lair ${roomN(W, t, 'lair')}/4` },
    { say: 'Put traps in narrow corridors, on the path raiders must walk to reach your Treasury and your Heart. A trap in a big room is easy to walk around.', do: 'Place 4 traps in the corridors leading in.', check: (W, t) => traps(W, t) >= 4, prog: (W, t) => `${traps(W, t)}/4 traps` },
    { say: 'Here they come! Raiders broke into the far tunnel by the seal, and they will walk your corridors to your gold.', do: 'Kill all 5 raiders. Your Heart must survive.', init: (W, s) => { s.ids = raid(W, ['grubling', 'grubling', 'grubling', 'gloomfang', 'grubling'], 1); }, check: (W, t, s) => allDead(W, s.ids), prog: (W, t, s) => `${s.ids.filter(id => { const u = W.unitById(id); return u && !u.dead && !u.prisoner; }).length} raiders left` },
  ] },
  { name: 'Guard the Hoard', blurb: 'Training, guards and the hand.', draft: ['gloomfang', 'stonehide', 'sporeling'], steps: [
    { say: 'A Training Pit makes your fighters stronger, and calls the big brawlers.', do: 'Build a Training Pit of 9 tiles and a Treasury of 9.', check: (W, t) => roomN(W, t, 'pit') >= 9 && roomN(W, t, 'treasury') >= 9, prog: (W, t) => `Pit ${roomN(W, t, 'pit')}/9 · Treasury ${roomN(W, t, 'treasury')}/9` },
    { say: 'Grow your army. Remember beds and food.', do: 'Have 6 creatures, and 300 gold in the Treasury.', check: (W, t) => W.creatures(t).length >= 6 && trGold(W, t) >= 300, prog: (W, t) => `${W.creatures(t).length}/6 creatures · ${Math.round(trGold(W, t))}/300 gold` },
    { say: 'Open Army and mark creatures as guards. Guards stay home. Use the ✋ hand to pick up a creature and drop it right on top of raiders.', do: 'Stop 8 raiders. Keep at least 200 gold in your Treasury.', init: (W, s) => { s.ids = raid(W, ['gloomfang', 'skulker', 'grubling', 'skulker', 'gloomfang', 'grubling', 'skulker', 'bonelash'], 2); }, check: (W, t, s) => allDead(W, s.ids), fail: (W, t) => trGold(W, t) < 200 && 'The raiders emptied your Treasury.', prog: (W, t, s) => `${s.ids.filter(id => { const u = W.unitById(id); return u && !u.dead && !u.prisoner; }).length} raiders left · ${Math.round(trGold(W, t))} gold` },
  ] },
  { name: 'Strike Back', blurb: 'Raiding, possession and stars.', match: 'easy', steps: [
    { say: 'Now a real rival. In the build round, dig toward the middle and get your rooms ready. When the seal falls, the Clash begins.', do: 'Survive to the Clash with a Treasury, Lair and Hatchery.', check: (W, t) => W.phase === 'clash' && roomN(W, t, 'treasury') > 0 && roomN(W, t, 'lair') > 0 && roomN(W, t, 'hatchery') > 0, prog: (W) => `${W.phase}` },
    { say: 'Open Army and mark some creatures as raiders. Raiders go for enemy rooms and gold. Try Spells, then Possess, to fight as one of them.', do: 'Wreck 50% of the rival dungeon for a star.', check: (W, t) => W.stars(t) >= 1, prog: (W, t) => `${Math.round(W.destruction(1 - t) * 100)}% wrecked` },
  ] },
  { name: 'Total Wipe', blurb: 'Everything together, against a real keeper.', match: 'normal', steps: [
    { say: 'Last lesson, keeper. Everything you know. Win the match with two stars.', do: 'Win with at least ★★.', check: (W, t) => W.phase === 'over' && W.result().winner === t && W.stars(t) >= 2, prog: (W, t) => `${'★'.repeat(W.stars(t))}${'☆'.repeat(3 - W.stars(t))}` },
  ] },
];
