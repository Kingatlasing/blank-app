// Mythfall campaign: four training missions, then the nine chapters of The Shattered Crown. Each has a story told in spoken lines, a goal with several parts, and ways to lose
// (losing your temple always ends a mission). Goals return { text, done, fail }.
import { BUILDS, UNITS } from './data.js';
const mine = (W, t, f) => W.units.filter(u => u.team === t && !u.dead && f(u)).length;
const count = (W, t, k) => W.builds.filter(b => b.team === t && !b.dead && b.done && b.kind === k).length;
const clock = (s) => Math.floor(Math.max(0, s) / 60) + ':' + String(Math.floor(Math.max(0, s) % 60)).padStart(2, '0');
const tick = (ok) => ok ? '✓' : '·';
const villagers = (W, t) => mine(W, t, u => u.kind === 'gatherer');
const myth = (W, t) => mine(W, t, u => UNITS[u.kind]?.cls === 'myth' || UNITS[u.kind]?.cls === 'titan');
// a timed limit: fail when the clock runs out
const limit = (W, secs) => ({ left: secs - W.time, over: W.time > secs });
// raiders that march on your town: spawn(e, kinds, n) with a charge order
function raid(W, t, kinds, n, from) { const e = 1 - t, f = from || W.teams[e].home, to = W.teams[t].temple; for (let i = 0; i < n; i++) W.spawn(e, kinds[i % kinds.length], f.x + (e ? -6 : 6) + (i % 3), f.z + (i % 5) - 2, { charge: { x: to.x + (i % 3) * 2 - 2, z: to.z } }); }


// guided training: one step at a time, each spoken by a teacher; a step's check moves to the next
function guided(steps) {
  return (W, t, st) => {
    st.i ??= 0; let say = null;
    if (!st.started) { st.started = true; say = steps[0].say; steps[0].init?.(W, t, st); }
    while (st.i < steps.length && steps[st.i].check(W, t, st)) { st.i++; if (st.i < steps.length) { say = steps[st.i].say; steps[st.i].init?.(W, t, st); } else say = null; }
    const cur = steps[st.i];
    return { text: cur ? `Step ${st.i + 1} of ${steps.length} · ${cur.text}${cur.prog ? ' · ' + cur.prog(W, t, st) : ''}` : 'Training complete!', done: st.i >= steps.length, say, fail: cur?.fail?.(W, t, st) };
  };
}
const job = (W, t, j) => mine(W, t, u => u.kind === 'gatherer' && (u.job === j || (j === 'food' && u.job === 'hunt')));
const kind = (W, t, k) => mine(W, t, u => u.kind === k);
const wildLeft = (W) => W.units.filter(u => u.team === 2 && !u.dead && !u.prey).length;
const fished = (W) => (W.fish || []).reduce((n, f) => n + (f.max - f.food), 0);
// a dock for a campaign side, placed on the nearest good shore toward the middle
function giveDock(W, t, x0) { let best = null, bd = 1e9; for (let z = 4; z < W.H - 4; z += 1) for (let x = 4; x < W.W - 4; x += 1) { if (W.wetAt(x, z) !== 0 || !W.dockWater(x, z)) continue; let ok = true; for (let dz = -3; dz <= 3 && ok; dz++) for (let dx = -3; dx <= 3; dx++) if (Math.hypot(dx, dz) <= 2.4 && W.wetAt(x + dx, z + dz) !== 0) { ok = false; break; } if (!ok) continue; const d = Math.abs(x - x0) + Math.abs(z - W.H / 2) * 0.5; if (d < bd) { bd = d; best = { x, z }; } } return best ? W.addBuild(t, 'dock', best.x, best.z, true) : null; }
function ships(W, t, n, kind) { const d = W.builds.find(b => b.team === t && b.kind === 'dock' && !b.dead); if (!d?.water) return; for (let i = 0; i < n; i++) W.spawn(t, kind, d.water.x + (i % 2), d.water.z + (i >> 1)); }
export const MISSIONS = [
  // ---------- Training: the elders teach the young chief ----------
  { name: 'Training: First Light', ai: null, map: { biome: 'meadow', water: 'none', hills: 0.5, seed: 4101 },
    brief: 'Learn to run your town: give villagers jobs, gather every resource, and build Houses, a Farm and a Storehouse.',
    story: [['Old Teodor', 'villager', 'So you are the one the gods chose. Good. A chief who cannot feed a village cannot lead it.'], ['Old Teodor', 'villager', 'I will show you how a town lives. Listen, and do as I say, one thing at a time.']],
    goal: guided([
      { say: ['Old Teodor', 'villager', 'Tap a villager, or drag a box around several, then tap a tree. They will chop wood until you tell them otherwise.'], text: 'Send 2 villagers to chop trees', prog: (W, t) => job(W, t, 'wood') + '/2', check: (W, t) => job(W, t, 'wood') >= 2 },
      { say: ['Old Teodor', 'villager', 'Gold pays for soldiers. Send two villagers to the rocks with yellow ore.'], text: 'Send 2 villagers to mine gold', prog: (W, t) => job(W, t, 'gold') + '/2', check: (W, t) => job(W, t, 'gold') >= 2 },
      { say: ['Old Teodor', 'villager', 'Grey rocks give stone for towers and walls. One villager is enough for now.'], text: 'Send 1 villager to quarry stone', check: (W, t) => job(W, t, 'stone') >= 1 },
      { say: ['Old Teodor', 'villager', 'Nobody works hungry. Pick berries from the bushes, or hunt the deer near town.'], text: 'Put 2 villagers on food (berries or hunting)', prog: (W, t) => job(W, t, 'food') + '/2', check: (W, t) => job(W, t, 'food') >= 2 },
      { say: ['Old Teodor', 'villager', 'A bigger village does more. Train three villagers at your temple.'], text: 'Grow to 10 villagers', prog: (W, t) => villagers(W, t) + '/10', check: (W, t) => villagers(W, t) >= 10 },
      { say: ['Old Teodor', 'villager', 'Each house gives room for five more people. Open Build and place a House near the temple.'], text: 'Build a House', check: (W, t) => count(W, t, 'house') >= 1 },
      { say: ['Old Teodor', 'villager', 'Berries run out, farms do not. Build a Farm, then tap a villager and tap the farm.'], text: 'Build a Farm', check: (W, t) => count(W, t, 'farm') >= 1 },
      { say: ['Old Teodor', 'villager', 'Villagers carry everything home. A Storehouse beside the trees saves them the long walk.'], text: 'Build a Storehouse', check: (W, t) => count(W, t, 'store') >= 1 },
      { say: ['Old Teodor', 'villager', 'Now let them work. Fill our stores, and you are ready for more.'], text: 'Store 500 wood and 400 food', prog: (W, t) => `🪵 ${W.teams[t].wood | 0}/500 · 🌾 ${W.teams[t].food | 0}/400`, check: (W, t) => W.teams[t].wood >= 500 && W.teams[t].food >= 400 },
    ]) },
  { name: 'Training: Shield and Spear', ai: null, map: { biome: 'forest', water: 'none', hills: 0.6, seed: 4202 }, bonusMe: { wood: 300, gold: 200, food: 300 },
    brief: 'Learn to fight: build a Barracks, train an army, clear a beast camp, use your champion\u2019s special attack and protect your villagers from a raid.',
    story: [['General Varro', 'soldier', 'Teodor says you can feed a town. Good. Now I teach you to keep it.'], ['General Varro', 'soldier', 'Soldiers come from the Barracks. Hoplites hold the line, Slingers hit from behind.']],
    goal: guided([
      { say: ['General Varro', 'soldier', 'Open Build and place a Barracks. Villagers will go and build it.'], text: 'Build a Barracks', check: (W, t) => count(W, t, 'barracks') >= 1 },
      { say: ['General Varro', 'soldier', 'Now train four Hoplites and two Slingers. You start with two Hoplites already.'], text: 'Have 6 Hoplites and 2 Slingers', prog: (W, t) => `Hoplites ${kind(W, t, 'hoplite')}/6 · Slingers ${kind(W, t, 'slinger')}/2`, check: (W, t) => kind(W, t, 'hoplite') >= 6 && kind(W, t, 'slinger') >= 2 },
      { say: ['General Varro', 'soldier', 'Tap Army to pick every soldier, then tap a wild beast to attack it. Beast camps are marked on the map.'], text: 'Defeat 2 wild beasts', init: (W, t, st) => { st.wild0 = wildLeft(W); }, prog: (W, t, st) => Math.min(2, st.wild0 - wildLeft(W)) + '/2', check: (W, t, st) => st.wild0 - wildLeft(W) >= 2 },
      { say: ['General Varro', 'soldier', 'Your champion has a special attack. Press Q, or the star button, when enemies are close.'], text: 'Use your champion\u2019s special attack', check: (W, t, st) => (st.ab ||= W.teams[t].champ?.abCd > 0) },
      { say: ['Scout Mira', 'female', 'Raiders from the east! Ring the bell, H or the bell button, so our villagers hide. Then send the army.'], text: 'Ring the bell and beat the raiders', init: (W, t, st) => { st.raid = W.units.length; raid(W, t, ['axeman', 'axeman', 'slinger'], 5); st.raiders = W.units.slice(-5).map(u => u.id); }, prog: (W, t, st) => `Bell ${tick(W.teams[t].bellRung > 0)} · Raiders left ${W.units.filter(u => st.raiders.includes(u.id) && !u.dead).length}`, check: (W, t, st) => W.teams[t].bellRung > 0 && !W.units.some(u => st.raiders.includes(u.id) && !u.dead), fail: (W, t) => (W.teams[t].lostV || 0) > 5 && 'The raiders killed too many villagers.' },
      { say: ['General Varro', 'soldier', 'Well fought. Ring the bell again to send everyone back to work, then build a third Watch Tower.'], text: 'Build a Watch Tower', check: (W, t) => count(W, t, 'tower') >= 3 && !W.teams[t].bell },
    ]) },
  { name: 'Training: Favor of the Gods', ai: null, map: { biome: 'desert', water: 'none', hills: 0.5, seed: 4303 }, bonusMe: { wood: 400, gold: 450, food: 700, favor: 40 },
    brief: 'Learn the gods\u2019 ways: earn favor by praying, take a shrine, cast a power, research an upgrade, reach the next age and call a myth unit.',
    story: [['High Priestess Selene', 'female', 'Strength is not enough. The gods give their power to those who honour them.'], ['High Priestess Selene', 'female', 'I will show you how favor is earned, and how it is spent.']],
    goal: guided([
      { say: ['High Priestess Selene', 'female', 'Villagers who pray at the temple earn favor. Pick three and tap the temple.'], text: 'Send 3 villagers to pray', prog: (W, t) => job(W, t, 'favor') + '/3', check: (W, t) => job(W, t, 'favor') >= 3 },
      { say: ['High Priestess Selene', 'female', 'Shrines stand across the land. Walk your champion and soldiers onto one and stay until it turns your colour.'], text: 'Take a shrine', check: (W, t) => W.shrines.some(s => s.own === t) },
      { say: ['High Priestess Selene', 'female', 'Now call on your god. Tap a power button at the bottom, then tap the ground where it should strike.'], text: 'Cast a god power', check: (W, t) => W.teams[t].powersCast >= 1 },
      { say: ['Old Teodor', 'villager', 'Tap any of your buildings to see its upgrades. The temple can sharpen our axes and pickaxes.'], text: 'Research an upgrade', check: (W, t) => Object.keys(W.teams[t].ups || {}).length >= 1 },
      { say: ['High Priestess Selene', 'female', 'Raise the temple to the Age of Legends. Tap the Age button when you have the food, gold and favor.'], text: 'Reach the Age of Legends', check: (W, t) => W.teams[t].age >= 2 },
      { say: ['High Priestess Selene', 'female', 'Last, build a Mage Hall and call a Hex Sorcerer. Creatures of legend answer to favor.'], text: 'Call a myth unit', check: (W, t) => myth(W, t) >= 1 },
    ]) },
  { name: 'Training: The Shore', ai: null, map: { biome: 'autumn', water: 'lakes', hills: 0.4, seed: 4404 }, bonusMe: { wood: 700, gold: 300, food: 300 },
    brief: 'Learn the water: build a Dock, fish with boats, sink pirate ships with a War Galley and carry troops with a Transport Ship.',
    story: [['Scout Mira', 'female', 'I grew up on the lakes. The water feeds a town as well as any field, and a fleet can go where armies cannot.'], ['Scout Mira', 'female', 'Let me show you how we sail.']],
    goal: guided([
      { say: ['Scout Mira', 'female', 'Open Build and place a Dock right on the shore of the lake near town. Its pier must reach the water.'], text: 'Build a Dock on the lake shore', check: (W, t) => count(W, t, 'dock') >= 1 },
      { say: ['Scout Mira', 'female', 'See the fish in the water? Fishing Boats catch them and bring the food back. Make two at the Dock.'], text: 'Have 2 Fishing Boats', prog: (W, t) => kind(W, t, 'fishboat') + '/2', check: (W, t) => kind(W, t, 'fishboat') >= 2 },
      { say: ['Scout Mira', 'female', 'Let them work. The boats find the schools by themselves.'], text: 'Catch 150 food of fish', init: (W, t, st) => { st.f0 = fished(W); }, prog: (W, t, st) => Math.min(150, fished(W) - st.f0 | 0) + '/150', check: (W, t, st) => fished(W) - st.f0 >= 150 },
      { say: ['Scout Mira', 'female', 'Pirates will come for our boats. Build a War Galley. Its archers shoot ships and anyone near the shore.'], text: 'Build a War Galley', check: (W, t) => kind(W, t, 'galley') >= 1 },
      { say: ['Scout Mira', 'female', 'There they are! Pick the galley and tap the pirate boats to attack.'], text: 'Sink the 2 pirate boats', init: (W, t, st) => { const d = W.builds.find(b => b.team === t && b.kind === 'dock' && !b.dead); const a = d && W.seaArea[W.cellOf(d.water.x, d.water.z)]; let far = null, fd = 0; for (let z = 2; z < W.H - 2; z++) for (let x = 2; x < W.W - 2; x++) { const i = W.cellOf(x, z); if (W.wet[i] === 2 && W.seaArea[i] === a) { const dd = Math.hypot(x - d.water.x, z - d.water.z); if (dd > fd) { fd = dd; far = [x + 0.5, z + 0.5]; } } } st.pir = []; if (far) for (let i = 0; i < 2; i++) { const u = W.spawn(1, 'fishboat', far[0] + i * 0.6, far[1]); u.hp = u.maxhp = 120; st.pir.push(u.id); } },
        prog: (W, t, st) => 'left ' + W.units.filter(u => st.pir.includes(u.id) && !u.dead).length, check: (W, t, st) => !W.units.some(u => st.pir.includes(u.id) && !u.dead) },
      { say: ['Scout Mira', 'female', 'Last lesson. Build a Transport Ship. Pick it with some soldiers, tap Load, then sail next to land and tap Unload.'], text: 'Load troops on a Transport Ship and unload them', check: (W, t) => (W.teams[t].unloads || 0) >= 1 },
    ]) },
  // ---------- The Shattered Crown ----------
  { name: 'Ashes of Olvea', ai: null, limit: 660, map: { biome: 'forest', water: 'river', hills: 0.7, seed: 5101 }, raids: { every: 120, start: 300, kinds: ['axeman', 'slinger'], n: (k) => 2 + k },
    brief: 'Olvea is burned. Lead the survivors into the valley and rebuild: 3 Houses, 2 Farms, a Storehouse, a Barracks and 15 villagers within 11 minutes. The Black King\u2019s riders will follow you.',
    story: [['Narrator', 'narrator', 'For three hundred years the Crown of Thera kept the valley in peace. Then the Black King came.'], ['Narrator', 'narrator', 'In one night his riders burned the city of Olvea, and broke the Crown in four pieces.'], ['Queen Ilsa', 'female', 'Olvea is gone, but its people are not. We build again, here, by the river.'], ['Old Teodor', 'villager', 'The riders will come back. We have little time.']],
    outro: ['Queen Ilsa', 'female', 'A town stands by the river again. Now we must get through the winter.'],
    goal: (W, t) => { const L = limit(W, 660); const p = [count(W, t, 'house') >= 3, count(W, t, 'farm') >= 2, count(W, t, 'store') >= 1, count(W, t, 'barracks') >= 1, villagers(W, t) >= 15];
      return { text: `${clock(L.left)} · Houses ${count(W, t, 'house')}/3 ${tick(p[0])} · Farms ${count(W, t, 'farm')}/2 ${tick(p[1])} · Storehouse ${tick(p[2])} · Barracks ${tick(p[3])} · Villagers ${villagers(W, t)}/15 ${tick(p[4])}`, done: p.every(Boolean), fail: L.over && 'The riders found a town that was not ready.' }; } },
  { name: 'The Long Winter', ai: null, limit: 780, map: { biome: 'snow', water: 'lakes', hills: 0.8, seed: 5202 }, raids: { every: 90, kinds: ['axeman', 'slinger'], n: (k) => 2 + k },
    brief: 'Store 1500 food, 1200 wood, 600 stone and 500 gold at the same time within 13 minutes. Raiders will come for your villagers every 90 seconds. If more than 6 villagers die, the mission is lost.',
    story: [['Narrator', 'narrator', 'Winter fell hard on the northern tundra that year. The lakes froze at the edges and the deer went south.'], ['Old Teodor', 'villager', 'The snow is deep and the stores are empty. We need food, wood, stone and gold, and a lot of it.'], ['Scout Mira', 'female', 'Raiders in the hills! They will hunt our villagers. Train soldiers, or ring the bell when they come.']],
    outro: ['Old Teodor', 'villager', 'The stores are full. We will see the spring.'],
    goal: (W, t) => { const T = W.teams[t], L = limit(W, 780); const v = T.lostV || 0; const p = [T.food >= 1500, T.wood >= 1200, (T.stone || 0) >= 600, T.gold >= 500];
      return { text: `${clock(L.left)} · 🌾 ${T.food | 0}/1500 ${tick(p[0])} · 🪵 ${T.wood | 0}/1200 ${tick(p[1])} · 🪨 ${T.stone | 0}/600 ${tick(p[2])} · 🪙 ${T.gold | 0}/500 ${tick(p[3])} · Villagers lost ${v}/6`, done: p.every(Boolean), fail: (L.over && 'The winter stores ran out.') || (v > 6 && 'Too many villagers were lost.') }; } },
  { name: 'Shield Wall at the Ford', ai: 'normal', limit: 1080, map: { biome: 'meadow', water: 'river', hills: 0.6, seed: 5303 },
    brief: 'The Black King\u2019s raiders hold the far bank behind two Watch Towers. Cross at the fords and destroy both towers and their Barracks within 18 minutes.',
    story: [['Narrator', 'narrator', 'With spring, the raiders returned. They camped across the river, where the shallow fords cross.'], ['General Varro', 'soldier', 'Their towers watch every ford. Hoplites hold the line, slingers break the towers from behind.'], ['General Varro', 'soldier', 'The river can only be crossed where the water is shallow. Find the fords.']],
    outro: ['General Varro', 'soldier', 'The far bank is ours. In their camp we found the first piece of the Crown.'],
    goal: (W, t) => { const e = 1 - t, L = limit(W, 1080); const tw = W.builds.filter(b => b.team === e && b.kind === 'tower' && !b.dead).length, br = W.builds.filter(b => b.team === e && b.kind === 'barracks' && !b.dead).length;
      return { text: `${clock(L.left)} · Enemy towers left ${tw} · Enemy Barracks left ${br}`, done: tw === 0 && br === 0 && W.time > 5, fail: L.over && 'The raiders held their camp.' }; },
    setup: (W, t) => { const e = 1 - t, h = W.teams[e].home, s = e ? -1 : 1; W.addBuild(e, 'barracks', h.x + 8 * s, h.z, true); for (let i = 0; i < 6; i++) W.spawn(e, ['hoplite', 'slinger'][i % 2], h.x + 12 * s, h.z - 3 + i); } },
  { name: 'Voices of the Gods', ai: 'normal', map: { biome: 'desert', water: 'lakes', hills: 0.7, seed: 5404 },
    brief: 'Hold 4 shrines at once for a total of 60 seconds, and cast 5 god powers. Pray at your temple for favor. The enemy wants the shrines too.',
    story: [['Narrator', 'narrator', 'South of the valley lie the desert shrines, older than any king. The second piece of the Crown was hidden there.'], ['High Priestess Selene', 'female', 'The old shrines still listen. Hold them, and the gods will hear only us.'], ['High Priestess Selene', 'female', 'Send villagers to pray for favor, then call down the powers of your god.']],
    outro: ['High Priestess Selene', 'female', 'The shrines sing for us now. The second piece of the Crown is ours.'],
    goal: (W, t, st) => { const held = W.shrines.filter(s => s.own === t).length; st.hold = (st.hold || 0) + (held >= 4 ? 1 / 30 : 0); const cast = W.teams[t].powersCast;
      return { text: `Shrines held ${held}/4 · Held for ${Math.min(60, st.hold | 0)}/60s ${tick(st.hold >= 60)} · Powers cast ${Math.min(cast, 5)}/5 ${tick(cast >= 5)}`, done: st.hold >= 60 && cast >= 5 }; } },
  { name: 'The Wine-Dark Sea', ai: 'normal', map: { biome: 'savanna', water: 'river', hills: 0.5, seed: 5505, wide: true }, bonusMe: { wood: 600, gold: 300 },
    brief: 'The Black King\u2019s fleet rules the great river. Sink 8 of his ships and burn his Docks. Fishing Boats feed your town, War Galleys and Siege Ships fight.',
    story: [['Narrator', 'narrator', 'The third piece of the Crown sailed with the Black King\u2019s fleet, on the great river that splits the valley.'], ['Scout Mira', 'female', 'Our dock is ready on the river. Their galleys are already coming.'], ['Queen Ilsa', 'female', 'Build a fleet. Whoever holds the river holds the valley.']],
    outro: ['Scout Mira', 'female', 'Their fleet is at the bottom of the river, and the third piece is ours.'],
    setup: (W, t) => { const e = 1 - t; giveDock(W, t, t === 0 ? W.W / 2 - 14 : W.W / 2 + 14); giveDock(W, e, e === 0 ? W.W / 2 - 14 : W.W / 2 + 14); ships(W, t, 1, 'galley'); ships(W, e, 3, 'galley'); W.teams[e].navyHunt = true; },
    goal: (W, t, st) => { const e = 1 - t; const dk = W.builds.filter(b => b.team === e && b.kind === 'dock' && !b.dead).length; st.sunk = W.teams[e].shipsLost || 0;
      return { text: `Enemy ships sunk ${Math.min(8, st.sunk)}/8 ${tick(st.sunk >= 8)} · Enemy Docks left ${dk}`, done: st.sunk >= 8 && dk === 0 && W.time > 5 }; } },
  { name: 'The Bell Tolls', ai: null, waves: true, map: { biome: 'taiga', water: 'river', hills: 0.6, seed: 5606 },
    brief: 'Waves of raiders, then beasts, will attack for 10 minutes, each bigger than the last. Ring the 🔔 bell, build walls and towers, and keep your temple standing. Lose no more than 8 villagers.',
    story: [['Narrator', 'narrator', 'Angry at his losses, the Black King sent his whole horde north across the frozen river.'], ['Scout Mira', 'female', 'Drums in the east! A great horde is coming, wave after wave.'], ['General Varro', 'soldier', 'Walls and archer towers will win this. When they break through, ring the bell and get our people inside.']],
    outro: ['General Varro', 'soldier', 'The horde is broken. Now we take the fight to him.'],
    goal: (W, t) => { const left = 600 - W.time, lost = W.teams[t].lostV || 0;
      return { text: `Hold out ${clock(left)} · Villagers lost ${lost}/8`, done: left <= 0, fail: lost > 8 && 'Too many villagers fell.' }; } },
  { name: 'Age of Legends', ai: 'normal', limit: 1200, map: { biome: 'highlands', water: 'lakes', hills: 1, seed: 5707 },
    brief: 'Within 20 minutes: reach the Age of Legends, build a Beast Den, have 3 myth units at once and research 6 upgrades. The enemy will attack you as you grow.',
    story: [['Narrator', 'narrator', 'Three pieces of the Crown, joined again, woke the old powers of the mountains.'], ['High Priestess Selene', 'female', 'Our people are ready for a new age. Gold and favor will raise the temple higher.'], ['Old Teodor', 'villager', 'And with the new age come the beasts of legend. Minotaurs, giants, dragons.']],
    outro: ['High Priestess Selene', 'female', 'The beasts of legend march with us. Only his walls remain.'],
    goal: (W, t) => { const T = W.teams[t], L = limit(W, 1200); const ups = Object.keys(T.ups || {}).length; const p = [T.age >= 2, count(W, t, 'den') >= 1, myth(W, t) >= 3, ups >= 6];
      return { text: `${clock(L.left)} · Age of Legends ${tick(p[0])} · Beast Den ${tick(p[1])} · Myth units ${myth(W, t)}/3 ${tick(p[2])} · Upgrades ${ups}/6 ${tick(p[3])}`, done: p.every(Boolean), fail: L.over && 'The enemy grew stronger first.' }; } },
  { name: 'Walls of Stone', ai: null, map: { biome: 'desert', water: 'none', hills: 0.8, seed: 5808 }, raids: { every: 60, start: 300, kinds: ['axeman', 'hoplite', 'minotaur', 'slinger', 'giant'], n: (k) => 4 + k * 2 },
    brief: 'You have 5 minutes of peace. Research Stone Walls and Fortified Walls, build 3 Archer Towers, then survive 6 minutes of siege until the 11 minute mark.',
    story: [['Narrator', 'narrator', 'The Black King knew the last piece of the Crown was in your hands. He marched with everything he had.'], ['General Varro', 'soldier', 'Five minutes, then the siege begins. Quarry stone, raise the walls, and put archers on every road.'], ['Old Teodor', 'villager', 'Stone comes from the grey rocks. Send villagers to quarry it.']],
    outro: ['Queen Ilsa', 'female', 'The walls held. Now we march on the Black Temple.'],
    goal: (W, t) => { const T = W.teams[t]; const p = [!!T.ups?.stonewall, !!T.ups?.fortwall, count(W, t, 'archer') >= 3, W.time >= 660];
      return { text: `${W.time < 300 ? 'Siege in ' + clock(300 - W.time) : 'Hold until ' + clock(660 - W.time)} · Stone Walls ${tick(p[0])} · Fortified ${tick(p[1])} · Archer Towers ${count(W, t, 'archer')}/3 ${tick(p[2])}`, done: p.every(Boolean), fail: W.time >= 660 && !p.slice(0, 3).every(Boolean) && 'The walls were not ready.' }; } },
  { name: 'Fall of the Black Temple', ai: 'hard', bonus: { gold: 600, wood: 600, food: 600, stone: 300, favor: 60 }, map: { biome: 'snow', water: 'both', hills: 0.9, seed: 5909 },
    brief: 'The Black King has gathered his whole army and fleet, and he starts richer than you. Build up, call your gods and break his temple.',
    story: [['Narrator', 'narrator', 'At the top of the valley, in the snow, stands the Black Temple. The Crown is whole again, and it is time.'], ['The Black King', 'enemy', 'You have come far, little chief. This valley ends at my gates.'], ['Queen Ilsa', 'female', 'Then we break the gates. Everything we built leads to this.']],
    outro: ['Narrator', 'narrator', 'The Black Temple fell, and the Crown of Thera shone again over a valley at peace.'],
    goal: (W, t) => { const e = W.teams[1 - t].temple; return { text: 'Enemy temple ' + Math.max(0, Math.round(e.hp / e.maxhp * 100)) + '%', done: e.dead || e.hp <= 0 }; } },
];
// wave missions: a raid every so often, bigger each time
export function waveTick(W, t, dt, state, M) {
  if (M.waves) { state.next = (state.next ?? 45) - dt; if (state.next > 0 || W.time > 585) return null; state.next = 55; state.n = (state.n || 0) + 1; const n = state.n;
    raid(W, t, ['axeman', 'hoplite', 'slinger', n >= 3 ? 'minotaur' : 'axeman', n >= 5 ? 'giant' : 'slinger', n >= 7 ? 'dragon' : 'hoplite'], 3 + n * 3); return 'Wave ' + n + ' is coming!'; }
  if (M.raids) { const R = M.raids; if (W.time < (R.start || 0)) return null; state.next = (state.next ?? (R.start ? 0 : R.every)) - dt; if (state.next > 0) return null; state.next = R.every; state.n = (state.n || 0) + 1; raid(W, t, R.kinds, R.n(state.n)); return 'Raiders attack! (' + state.n + ')'; }
  return null;
}
