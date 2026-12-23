import { _test } from '../src/home.js';
import { TILE } from '../src/data.js';
const P={seed:42,coll:{grubling:{lvl:1,xp:0}},trophies:300};
let W=_test.newHomeWorld(P); W.teams[0].draft=['grubling']; W.phase='free';
for(let z=12;z<=32;z++)for(let x=2;x<=24;x++)W.markDig(0,x,z);
console.log('marks',W.tiles.filter(t=>t.mark[0]).length);
const dt=1/30; for(let t=0;t<5;t+=dt){W.step(dt);}
for(const u of W.units) console.log(u.kind,u.x.toFixed(1),u.z.toFixed(1),JSON.stringify(u.job&&{k:u.job.kind,x:u.job.x,z:u.job.z,p:u.job.path?.length}), u.carry);
const ev={}; for(const e of W.events) ev[e.type]=(ev[e.type]||0)+1; console.log(ev);
