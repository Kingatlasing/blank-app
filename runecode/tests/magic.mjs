import { MAGIC, judgeMagic } from '../src/magic.js';
let bad = 0;
for (const ch of MAGIC) for (const L of ch.lessons) {
  const r = judgeMagic(L, L.solution); if (!r.ok) { bad++; console.log('FAIL', L.id, r.error && r.error.message, JSON.stringify(r.results), r.soft); }
  if (!L.free) { const s = judgeMagic(L, L.starter); if (s.ok) { bad++; console.log('STARTER PASSES', L.id); } }
}
console.log(judgeMagic(MAGIC[0].lessons[0], 'spawn("unicorn", 0, 0)').error.message);
console.log(bad ? bad + ' problems' : 'all good');
