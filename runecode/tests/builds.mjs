import { BUILDS } from '../src/lessons/builds.js';
import { judgeLab } from '../src/lessons/lab.js';
let bad = 0;
for (const B of BUILDS) { let code = '';
  B.steps.forEach((s, i) => {
    const before = code + s.code; const r0 = judgeLab(s, before); if (r0.ok) { bad++; console.log('STARTER PASSES', s.id); }
    code += s.solution + '\n'; const r = judgeLab(s, code); if (!r.ok) { bad++; console.log('FAIL', s.id, r.error && r.error.message, JSON.stringify(r.results)); }
  });
  console.log(B.id, B.steps.length, 'steps');
}
console.log(bad ? bad + ' problems' : 'all good');
