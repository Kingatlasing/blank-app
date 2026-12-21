// Mythfall campaign: seven missions that teach the town, the army and the gods, then a hard final battle.
// Each mission sets up the battle and checks its goal; losing your temple always ends a mission.
import { BUILDS, UNITS } from './data.js';
const mine = (W, t, f) => W.units.filter(u => u.team === t && !u.dead && f(u)).length;
const has = (W, t, k) => W.builds.some(b => b.team === t && !b.dead && b.done && b.kind === k);
export const MISSIONS = [
  { name: 'A New Home', brief: 'Your people have reached the valley. Build a House, a Farm and a Barracks. Open 🔨 Build, pick a building and tap the ground. Your villagers will build it.', ai: null,
    goal: (W, t) => { const need = ['house', 'farm', 'barracks']; const got = need.filter(k => has(W, t, k)); return { text: 'Built ' + got.length + ' of 3: House, Farm, Barracks', done: got.length === 3 }; } },
  { name: 'The Hunt', brief: 'Winter is coming. Tap a villager, then pick Hunt, Chop or Farm. Store 600 food and 400 wood at the same time.', ai: null,
    goal: (W, t) => { const T = W.teams[t]; return { text: `Food ${T.food | 0}/600 · Wood ${T.wood | 0}/400`, done: T.food >= 600 && T.wood >= 400 }; } },
  { name: 'Shield Wall', brief: 'Raiders hide behind two watch towers. Train Hoplites and Slingers at your Barracks and knock both towers down.', ai: 'easy', passive: true,
    goal: (W, t) => { const left = W.builds.filter(b => b.team !== t && b.kind === 'tower' && !b.dead).length; return { text: 'Enemy towers left: ' + left, done: left === 0 }; } },
  { name: 'Voices of the Gods', brief: 'Send villagers to Pray for favor. Hold 3 shrines at once and cast 3 god powers.', ai: 'easy',
    goal: (W, t) => { const held = W.shrines.filter(s => s.own === t).length; const cast = W.teams[t].powersCast; return { text: `Shrines held ${held}/3 · Powers cast ${Math.min(cast, 3)}/3`, done: held >= 3 && cast >= 3 }; } },
  { name: 'The Bell Tolls', brief: 'Raiders will attack in waves for 6 minutes. Ring the 🔔 bell to send villagers inside, build towers, and keep your temple standing.', ai: null, waves: true,
    goal: (W, t) => { const left = Math.max(0, 360 - W.time); return { text: 'Hold out: ' + Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0'), done: left <= 0 }; } },
  { name: 'Age of Legends', brief: 'Gather food, gold and favor, reach the Age of Legends, build a Beast Den and call a Minotaur or a Frost Giant.', ai: 'normal',
    goal: (W, t) => { const T = W.teams[t]; const myth = mine(W, t, u => u.kind === 'minotaur' || u.kind === 'giant'); return { text: (T.age >= 2 ? 'Age of Legends ✓' : 'Reach the Age of Legends') + ' · Minotaur or Frost Giant ' + Math.min(myth, 1) + '/1', done: T.age >= 2 && myth >= 1 }; } },
  { name: 'Fall of the Black Temple', brief: 'The enemy king has gathered his whole army. Build up, call your gods and break his temple.', ai: 'hard',
    goal: (W, t) => { const e = W.teams[1 - t].temple; return { text: 'Enemy temple ' + Math.max(0, Math.round(e.hp / e.maxhp * 100)) + '%', done: e.dead || e.hp <= 0 }; } },
];
// mission 5: a wave of raiders every 50 seconds, bigger each time
export function waveTick(W, t, dt, state) {
  state.next = (state.next ?? 40) - dt; if (state.next > 0 || W.time > 350) return null; state.next = 50; state.n = (state.n || 0) + 1;
  const e = 1 - t, from = W.teams[e].home, to = W.teams[t].temple; const kinds = ['axeman', 'hoplite', 'slinger', state.n >= 3 ? 'minotaur' : 'axeman'];
  for (let i = 0; i < 2 + state.n * 2; i++) W.spawn(e, kinds[i % kinds.length], from.x + (e ? -6 : 6), from.z + (i % 5) - 2, { charge: { x: to.x, z: to.z } });
  return 'Wave ' + state.n + ' is coming!';
}
