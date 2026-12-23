// Loopback test of Delvewar online play: host and guest worlds joined by a JSON link.
import { World } from '../src/sim.js'; import { Sender, applySnap, smooth, GUEST_ACTIONS } from '../src/online.js';
const mk = () => { const W = new World({ seed: 77 }); W.buildMatchMap(); W.phases = [['build', 20], ['clash', 40], ['rebuild', 10], ['final', 30]]; W.setPhase('build', 20); W.teams[0].draft.push('ogrok', 'skulker'); W.teams[1].draft.push('ogrok', 'skulker'); return W; };
const H = mk(), Gw = mk(); const S = new Sender(); const wire = (m) => JSON.parse(JSON.stringify(m)); let bytes = 0, n = 0, out = [], snapT = 0;
const cmds = []; const orig = {}; for (const k of GUEST_ACTIONS) { orig[k] = Gw[k].bind(Gw); Gw[k] = (...a) => { cmds.push(wire({ t: 'cmd', c: k, a })); return orig[k](...a); }; }
// guest marks some rock to dig near its heart and places a treasury
const h1 = Gw.teams[1].heart; let marked = 0; for (let dz = -4; dz <= 4; dz++) for (let dx = -6; dx <= -3; dx++) if (Gw.markDig(1, h1.x + dx, h1.z + dz, true)) marked++;
let t = 0, first = true;
while (t < 100 && H.phase !== 'over') {
  for (const m of cmds.splice(0)) { const a = m.a.slice(); a[0] = 1; H[m.c](...a); }
  H.step(1 / 30); out.push(...H.events); H.events.length = 0;
  snapT -= 1 / 30; if (snapT <= 0) { snapT = 1 / 12; const s = wire(S.snap(H, out)); const len = JSON.stringify(s).length; if (!first) { bytes += len; n++; } else console.log('first snapshot', len, 'bytes'); first = false; out = []; applySnap(Gw, s); Gw.events.length = 0; }
  smooth(Gw, 1 / 30); t += 1 / 30;
}
const same = H.tiles.every((x, i) => x.t === Gw.tiles[i].t && x.own === Gw.tiles[i].own && x.room === Gw.tiles[i].room);
console.log('marked', marked, 'host dug tiles for team1', H.tiles.filter(x => x.t === 3 /*CLAIM?*/).length, 'tiles match', same, 'phase', H.phase, Gw.phase);
console.log('units', H.units.length, Gw.units.length, 'gold', H.goldOf(1), Gw.goldOf(1));
console.log('avg snapshot', Math.round(bytes / n), 'bytes,', Math.round(bytes / n * 12 / 1024), 'KB/s');
