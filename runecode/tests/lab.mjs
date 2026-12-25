import { LAB, judgeLab } from '../src/lessons/lab.js';
let bad = 0, n = 0;
for (const ch of LAB) for (const L of ch.lessons) { n++;
  const r = judgeLab(L, L.solution); if (!r.ok) { bad++; console.log('FAIL', L.id, r.error && r.error.message, JSON.stringify(r.results), r.soft); }
  const s = judgeLab(L, L.starter); if (s.ok) { bad++; console.log('STARTER PASSES', L.id); }
}
// error messages
const L = LAB[0].lessons[5]; const e = judgeLab(L, L.starter); console.log('bug lesson error:', e.error && e.error.message, 'line', e.error && e.error.line);
const loop = judgeLab(LAB[3].lessons[1], 'function sumTo(n){ while(true){} }'); console.log('loop:', JSON.stringify(loop.results));
console.log(n, 'lessons', bad ? bad + ' problems' : 'all good');
