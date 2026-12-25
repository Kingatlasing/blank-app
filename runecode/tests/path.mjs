import { PATH } from '../src/lessons/path.js';
import { judgeGrid } from '../src/grid.js';
let bad = 0;
for (const ch of PATH) for (const L of ch.lessons) {
  const tries = L.maps ? 40 : 1;
  for (let a = 0; a < tries; a++) {
    const lesson = L.maps ? { ...L, maps: () => L.maps(a) } : L;
    const r = judgeGrid(lesson, L.solution);
    if (!r.ok) { bad++; console.log('FAIL', L.id, 'attempt', a, r.show.result, '\n' + r.show.rows.join('\n')); break; }
    const e = judgeGrid(lesson, L.starter || '');
    if (e.ok) { bad++; console.log('STARTER PASSES', L.id); break; }
  }
  if (L.map) console.log(L.id, 'ok\n' + L.map.join('\n')); else console.log(L.id, 'ok (random)');
}
console.log(bad ? bad + ' problems' : 'all good');
