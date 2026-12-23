import { _test } from '../src/home.js';
import { instantBuild } from '../src/ai.js';
import { World } from '../src/sim.js';
import { TILE, DRAFTABLE } from '../src/data.js';
const P={seed:42,coll:{grubling:{lvl:1,xp:0},gloomfang:{lvl:2,xp:0}},trophies:300};
let W=_test.newHomeWorld(P); W.teams[0].draft=Object.keys(P.coll); W.phase='free';
W.featureHook=(x,z,t,how)=>console.log('feature',W.tile(x,z).feature,how);
// dig a big box around start
for(let z=12;z<=32;z++)for(let x=2;x<=24;x++)W.markDig(0,x,z);
let hooks=0; const dt=1/30;
for(let t=0;t<240;t+=dt){W.step(dt);W.events.length=0;}
console.log('gold',W.goldOf(0),'claimed',W.tiles.filter(t=>t.own===0).length,'imps',W.units.filter(u=>u.kind==='imp').length);
// put rooms
let n=0; for(let z=0;z<W.H;z++)for(let x=0;x<W.W;x++){const t=W.tile(x,z); if(t.t===TILE.CLAIM&&t.own===0&&!(x>=6&&x<=14&&z>=18&&z<=26)) { if(W.placeRoom(0,x,z,['lair','treasury','hatchery'][n%3])) n++; if(n>=27) break; } }
for(let t=0;t<120;t+=dt){W.step(dt);W.events.length=0;}
console.log('rooms',JSON.stringify(W.teams[0].roomCount),'creatures',W.creatures(0).map(u=>u.kind+u.lvl).join(','));
// live raid with diggers
for(let i=0;i<4;i++){const u=W.spawnCreature(1,'grubling',60.5,22.5,1);u.mode='raid';u.digger=true;}
for(let t=0;t<150;t+=dt){W.step(dt);W.events.length=0;}
console.log('raiders left',W.units.filter(u=>u.team===1&&!u.dead).map(u=>u.x.toFixed(0)+','+u.z.toFixed(0)).join(' '),'stolen',W.teams[1].stats.stolen|0);
const S=_test.serialize(W); const W2=_test.deserialize(P,S); console.log('reload units',W2.units.length,'vs',W.units.filter(u=>u.team===0&&!u.dead).length,'gold',W2.goldOf(0),W.goldOf(0));
// raid world
const R=new World({W:46,H:30,seed:5,mode:'raid'});
for (let z = 0; z < R.H; z++) for (let x = 0; x < R.W; x++) { const t = R.tile(x, z); t.t = (x === 0 || z === 0 || x === R.W - 1 || z === R.H - 1) ? TILE.HARD : TILE.ROCK; }
for (let z = 11; z <= 19; z++) for (let x = 2; x <= 7; x++) R.setTile(x, z, TILE.CLAIM, 0);
R.placeHeart(0,4,15); for(let x=8;x<=32;x++)R.setTile(x,15,TILE.FLOOR);
for (let z = 12; z <= 18; z++) for (let x = 33; x <= 41; x++) R.setTile(x, z, TILE.CLAIM, 1);
R.placeHeart(1,38,15); R.teams[1].draft=['grubling',...DRAFTABLE.slice(0,5)]; R.teams[0].noSpawn=R.teams[1].noSpawn=true;
const ai=instantBuild(R,1,0,{traps:8,loot:1200}); console.log('raid base rooms',JSON.stringify(R.teams[1].roomCount),'traps',R.tiles.filter(t=>t.trap).length,'gold',R.goldOf(1));
for(let i=0;i<8;i++){const u=R.spawnCreature(0,'ogrok',5,15,2);u.mode='raid';}
for(let i=0;i<5;i++){const u=R.spawnCreature(1,'grubling',38,15);}
R.phases=[['raid',180]]; R.setPhase('raid',180); ai.raidSent=true;
for(let t=0;t<180;t+=dt){ai.update(dt);R.step(dt);R.events.length=0;}
console.log('raid stars',R.stars(0),'pct',R.destruction(1).toFixed(2),'stolen',R.teams[0].stats.stolen|0,'kills',R.teams[0].stats.kills, 'alive',R.creatures(0).length);
