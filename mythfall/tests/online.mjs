// Loopback test of online play: a host world and a guest world joined by an in-memory link (JSON round trip).
import { World } from '../src/sim.js'; import { snapshot, applySnap, smooth } from '../src/online.js';
const cfg = { seed: 42, champs: ['aric', 'brenna'], gods: ['storm', 'sun'] };
const H = new World(cfg), Gw = new World(cfg); const wire = (m) => JSON.parse(JSON.stringify(m)); let bytes = 0, snaps = 0;
let guestIn = {}; const cmds = [];
const guestAct = (c, ...a) => cmds.push(wire({ t: 'cmd', c, a }));
let t = 0, snapT = 0, out = [];
// guest: train two brutes, order attack, cast a power later, walk the champion right
guestAct('placeBuild', 'barracks', 101, 37); guestAct('shiftWorker', 'wood'); guestAct('assign', H.units.filter(u => u.team === 1 && u.kind === 'gatherer').slice(0, 2).map(u => u.id), 'favor'); guestAct('setOrder', 'follow');
const GUEST = new Set(['train', 'ageUp', 'setOrder', 'cast', 'tameResult', 'placeBuild', 'shiftWorker', 'assign', 'ringBell']); H.teams[1].auto = false;
while (t < 90) {
  for (const m of cmds.splice(0)) if (GUEST.has(m.c)) { const err = H[m.c](1, ...m.a); if (err) console.log('host refused', m.c, err); }
  if (t > 50 && t < 50.04) { guestAct('train', 'hoplite'); guestAct('train', 'slinger'); }
  if (t > 30 && t < 30.04) { H.teams[1].favor = 100; guestAct('cast', 'mend', H.teams[1].champ.x, H.teams[1].champ.z); }
  guestIn = wire({ mx: -1, mz: 0.3, attack: t > 20 });
  H.controlChamp(0, 0, 0, {}); H.controlChamp(1, guestIn.mx, guestIn.mz, guestIn); H.step(1 / 30); out.push(...H.events); H.events.length = 0;
  snapT -= 1 / 30; if (snapT <= 0) { snapT = 1 / 15; const s = wire(snapshot(H, out)); bytes += JSON.stringify(s).length; snaps++; out = []; applySnap(Gw, s); Gw.events.length = 0; }
  smooth(Gw, 1 / 30); t += 1 / 30;
}
const hc = H.teams[1].champ, gc = Gw.teams[1].champ;
console.log('host champ', hc.x.toFixed(2), hc.z.toFixed(2), 'guest sees', gc.x.toFixed(2), gc.z.toFixed(2));
console.log('units host', H.units.length, 'guest', Gw.units.length, 'same ids', H.units.every(u => Gw.units.some(v => v.id === u.id)));
console.log('guest gold', Gw.teams[1].gold, 'host gold', Math.floor(H.teams[1].gold), 'troops trained', H.units.filter(u => u.team === 1 && (u.kind === 'hoplite' || u.kind === 'slinger')).length, 'favor', Math.floor(Gw.teams[1].favor), Math.floor(H.teams[1].favor), 'powers cast', H.teams[1].powersCast);
console.log('guest sees builds', Gw.builds.map(b => b.kind + (b.done ? '' : '?')).join(' '), 'wood', Gw.teams[1].wood, 'host wood', Math.floor(H.teams[1].wood), 'split', JSON.stringify(Gw.teams[1].split));
console.log('avg snapshot', Math.round(bytes / snaps), 'bytes,', Math.round(bytes / snaps * 15 / 1024), 'KB/s');
