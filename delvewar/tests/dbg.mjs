import { World } from '../src/sim.js';
import { KeeperAI } from '../src/ai.js';
import { TILE, DRAFTABLE } from '../src/data.js';
const seed = +(process.argv[2]||2);
const W = new World({ seed }); W.buildMatchMap();
W.phases = [['build',150],['clash',150],['rebuild',45],['final',120]]; W.setPhase('build',150);
const sh = DRAFTABLE.slice().sort(()=>W.rand()-0.5); W.teams[0].draft.push(...sh.slice(0,6)); W.teams[1].draft.push(...sh.slice(6,12));
const ais=[new KeeperAI(W,0), new KeeperAI(W,1)]; const dt=1/30;
for(let t=0;t<200;t+=dt){for(const a of ais)a.update(dt); W.step(dt); W.events.length=0;}
const ch={[TILE.ROCK]:'#',[TILE.HARD]:'X',[TILE.GOLD]:'$',[TILE.GEM]:'*',[TILE.FLOOR]:'.',[TILE.SEAL]:'|',[TILE.HEART]:'H',[TILE.PORTAL]:'P'};
for(let z=0;z<W.H;z++){let s='';for(let x=0;x<W.W;x++){const t=W.tile(x,z);let c=ch[t.t]??'?';if(t.t===TILE.CLAIM)c=t.own?'b':'a';if(t.t===TILE.ROOM)c=t.room[0].toUpperCase();if(t.trap)c='T';const us=W.unitsOnTile(x,z).filter(u=>u.kind!=='imp');if(us.length)c=us[0].team?'2':'1';s+=c;}console.log(s);}
for(const u of W.creatures(0).concat(W.creatures(1))) if(u.mode==='raid'){const i=W.idx(Math.floor(u.x),Math.floor(u.z)); console.log(u.team,u.kind,u.x.toFixed(1),u.z.toFixed(1),'raidf',W.fields.raid[u.team][i]);}
console.log('ai0 corridors',ais[0].corridors.map(p=>p.length), 'ai1', ais[1].corridors.map(p=>p.length));
let m=0; for(const t of W.tiles) if(t.mark[0]) m++; console.log('marked0',m, 'piles', W.tiles.reduce((a,t)=>a+t.pile,0)|0);
for(const u of W.units.filter(u=>u.kind==='imp'&&!u.dead)) console.log('imp',u.team,u.x.toFixed(1),u.z.toFixed(1),u.job&&u.job.kind,u.carry|0);
