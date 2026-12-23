import { World } from '../src/sim.js';
import { KeeperAI } from '../src/ai.js';
import { TILE, DRAFTABLE } from '../src/data.js';
const seed = +(process.argv[2]||1);
const W = new World({ seed });
W.buildMatchMap();
W.phases = [['build',150],['clash',150],['rebuild',45],['final',120]]; W.setPhase('build',150);
const shuffled = DRAFTABLE.slice().sort(()=>W.rand()-0.5);
W.teams[0].draft.push(...shuffled.slice(0,6)); W.teams[1].draft.push(...shuffled.slice(6,12));
const ais=[new KeeperAI(W,0,'normal'), new KeeperAI(W,1,'normal')];
let over=null; W.events.length=0;
const dt=1/30; let t=0; const ev={};
while(t<480 && !over){ for(const a of ais)a.update(dt); W.step(dt); t+=dt;
  for(const e of W.events){ ev[e.type]=(ev[e.type]||0)+1; if(e.type==='over') over=e.result; if(e.type==='phase') { const s=(tm)=>`gold ${W.goldOf(tm)} cr ${W.creatures(tm).length} imps ${W.units.filter(u=>u.kind==='imp'&&u.team===tm&&!u.dead).length} rooms ${JSON.stringify(W.teams[tm].roomCount)} traps ${W.tiles.filter(x=>x.trap&&x.trap.team===tm).length}`; console.log('t',t.toFixed(0),'->',e.phase,'\n  A',s(0),'\n  B',s(1)); } }
  W.events.length=0; }
console.log('result',JSON.stringify(over||W.result()));
console.log('events',JSON.stringify(ev));
console.log('raiders',W.creatures(0).filter(u=>u.mode==='raid').length, W.creatures(1).filter(u=>u.mode==='raid').length, 'destroyed', W.teams[0].stats.destroyed, W.teams[1].stats.destroyed, 'heart',W.teams[0].heartHp|0,W.teams[1].heartHp|0);
