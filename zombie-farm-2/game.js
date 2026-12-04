(function(){
'use strict';
/* =========================================================
   Zombie Farm 2 — web port. Core: assets, data, save, economy
   ========================================================= */
const D=window.ZF;
const $=id=>document.getElementById(id);
const cv=$('c'),ctx=cv.getContext('2d');
let W=0,H=0,DPR=1;
function resize(){DPR=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);}
addEventListener('resize',resize);resize();
const rnd=(a,b)=>a+Math.random()*(b-a), pick=a=>a[Math.floor(Math.random()*a.length)], clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function wpick(list,key='frequency'){let t=0;for(const e of list)t+=+e[key]||0;let r=Math.random()*t;for(const e of list){r-=+e[key]||0;if(r<=0)return e}return list[0]}
const fmt=n=>Math.floor(n).toLocaleString();
function fmtTime(s){s=Math.max(0,Math.ceil(s));if(s<60)return s+'s';if(s<3600)return Math.floor(s/60)+'m'+(s%60?' '+(s%60)+'s':'');const h=Math.floor(s/3600),m=Math.floor(s%3600/60);if(h<24)return h+'h'+(m?' '+m+'m':'');return Math.floor(h/24)+'d '+(h%24)+'h'}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pt=s=>String(s).match(/-?[\d.]+/g).map(Number);

/* ---------- lazy images ---------- */
const IMG={};
let imgRefreshT=0;function imgLoaded(){if(imgRefreshT)return;imgRefreshT=setTimeout(()=>{imgRefreshT=0;if(typeof refreshModal==='function')refreshModal();if(typeof updateSeedbar==='function')updateSeedbar()},250)}
const PK=window.ZFPK||{idx:{},packs:[]},PKU={},PKL={};
function pkLoad(p){return PKL[p]||(PKL[p]=fetch('pk/'+PK.packs[p]).then(r=>r.text()).then(t=>{const bin=atob(t.trim()),buf=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)buf[i]=bin.charCodeAt(i);for(const n in PK.idx){const e=PK.idx[n];if(e[0]===p)PKU[n]=URL.createObjectURL(new Blob([buf.subarray(e[1],e[1]+e[2])],{type:/\.jpe?g$/.test(n)?'image/jpeg':'image/png'}))}}).catch(()=>{}))}
function iu(n){if(!n)return'';const e=PK.idx[n];if(!e)return'img/'+n;if(PKU[n])return PKU[n];pkLoad(e[0]).then(imgLoaded);return'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'}
function setSrc(i,n){const e=PK.idx[n];if(!e){i.src='img/'+n;return}if(PKU[n]){i.src=PKU[n];return}pkLoad(e[0]).then(()=>{i.src=PKU[n]||('img/'+n)})}
function img(n){if(!n)return null;let i=IMG[n];if(!i){i=IMG[n]=new Image();i.onload=imgLoaded;setSrc(i,n)}return i.complete&&i.naturalWidth?i:null}
function preload(list,cb,prog){let n=0;if(!list.length)return cb();for(const f of list){const i=IMG[f]||(IMG[f]=new Image());const done=()=>{n++;prog&&prog(n/list.length);if(n===list.length)cb()};if(i.complete&&i.naturalWidth){done();continue}i.addEventListener('load',done,{once:true});i.addEventListener('error',done,{once:true});if(!i.src&&!i._p){i._p=1;setSrc(i,f)}}}
function fr(atlas,name){const a=D.atlases[atlas];return a&&a.f[name]?{im:img(a.img),f:a.f[name],src:a.img}:null}
// draw atlas frame, anchor (ax,ay) = fraction of SOURCE size (ay from top)
function drawFrame(c,atlas,name,x,y,ax,ay,s=1,alpha=1,flip=false){const F=fr(atlas,name);if(!F||!F.im)return false;drawF(c,F,x,y,ax,ay,s,alpha,flip);return true}
function drawF(c,F,x,y,ax,ay,s=1,alpha=1,flip=false){const [fx,fy,w,h,ox,oy,sw,sh,rot]=F.f;
  c.save();c.globalAlpha*=alpha;c.translate(x,y);if(flip)c.scale(-1,1);
  const left=-ax*sw*s+((sw-w)/2+ox)*s, top=-ay*sh*s+((sh-h)/2-oy)*s;
  if(rot){c.translate(left+w*s/2,top+h*s/2);c.rotate(-Math.PI/2);c.drawImage(F.im,fx,fy,h,w,-h*s/2,-w*s/2,h*s,w*s)}
  else c.drawImage(F.im,fx,fy,w,h,left,top,w*s,h*s);
  c.restore()}
const urlCache={};
function frameURL(atlas,name){const k=atlas+'|'+name;if(urlCache[k])return urlCache[k];const F=fr(atlas,name);if(!F||!F.im)return '';const cc=document.createElement('canvas');cc.width=F.f[6];cc.height=F.f[7];drawF(cc.getContext('2d'),F,0,0,0,0);return urlCache[k]=cc.toDataURL()}
const guiURL=n=>frameURL('GUI.plist',n);

/* ---------- audio ---------- */
let muted=false,musicOff=false;try{muted=localStorage.getItem('zf2mute')==='1';musicOff=localStorage.getItem('zf2music')==='1'}catch(e){}
const SND={};function sfx(n,v=.6){if(muted||!n)return;try{let a=SND[n];if(!a){a=SND[n]=new Audio('snd/'+n)}const b=a.cloneNode();b.volume=v;b.play().catch(()=>{})}catch(e){}}
let bgm=null,bgmName='';function music(n){if(bgmName===n&&bgm)return;bgmName=n;if(bgm){bgm.pause();bgm=null}if(!n||muted||musicOff)return;bgm=new Audio('snd/'+n);bgm.loop=true;bgm.volume=.35;bgm.play().catch(()=>{})}

/* ---------- data indexes ---------- */
const MISC=D.misc;
const CROPS=D.crops, ZOMB=D.zombies, DECOR=D.decor, STAGES=D.stages, UNITS=D.units, PETS=D.pets;
const CROPBY={};for(const c of CROPS)if(!CROPBY[c.name]||CROPBY[c.name].seasonal)CROPBY[c.name]=c;
const ZBY={};for(const z of ZOMB)if(!ZBY[z.name]||ZBY[z.name].hidden)ZBY[z.name]=z;
const ZBYUNIT={};for(const z of ZOMB)if(!ZBYUNIT[z.unit]||ZBYUNIT[z.unit].hidden)ZBYUNIT[z.unit]=z;
const DECBY={};for(const d of DECOR)if(!DECBY[d.name]||DECBY[d.name].hidden)DECBY[d.name]=d;
for(const k in D.lootdecor)if(!DECBY[k])DECBY[k]=D.lootdecor[k];
const PETBY=Object.fromEntries(PETS.map(p=>[p.name,p])),PETKEY=Object.fromEntries(PETS.map(p=>[p.key,p]));
const BOOSTDEF=Object.fromEntries(MISC.boosts.map(b=>[b.name,b]));
const LEVELS=MISC.levels;
// mutation index (MutationCollection uses these 0..15) -> crop name
const MUTS=['Tomatoes','Onions','Carrots','Turnips','Potatoes','Coffee','Celery','Broccoli','Garlic','Cauliflower','LimaBeans','VenusFlytrap','DragonFruit','Unused','Eyebiscus','Heartichoke'];
const MUTNAME={Tomatoes:'Tomato',Onions:'Onion',Carrots:'Carrot',Turnips:'Turnip',Potatoes:'Potato',Coffee:'Coffee',Celery:'Celery',Broccoli:'Broccoli',Garlic:'Garlic',Cauliflower:'Cauli',LimaBeans:'Bean',VenusFlytrap:'Flytrap',DragonFruit:'Dragon',Eyebiscus:'Eyebiscus',Heartichoke:'Heartichoke'};
const MUTBONUS={Tomatoes:['str',1],Onions:['con',1],Carrots:['dex',1],Turnips:['str',2],Potatoes:['con',2],Coffee:['dex',2],Celery:['str',3],Broccoli:['con',3],Garlic:['str',3],Cauliflower:['con',3],LimaBeans:['con',3],VenusFlytrap:['con',4],DragonFruit:['str',4],Eyebiscus:['str',4],Heartichoke:['con',4]};

/* ---------- save ---------- */
const SAVEKEY='zf2save2';
function freshSave(){return{v:2,gold:500,brains:5,xp:0,size:30,objs:[],army:[],maus:[],boosts:{'Insta-Grow':1,'Insta-Harvest':1},storage:{},pets:[],petOut:null,pen:[],stageLv:{},stageCD:{},stageWins:{},uid:1,seed:'Carrots',tut:0,flags:{},head:1,heads:[0,1,2,3,4,5],climate:1,climates:[1],quests:{active:[],done:[],prog:{}},stats:{},daily:{day:-1,streak:0},farmer:{x:15,y:15},mutSeen:{},coll:[],photos:0,dye:null}}
let S;
function load(){try{S=JSON.parse(localStorage.getItem(SAVEKEY))}catch(e){}
  if(!S||S.v!==2){let old=null;try{old=JSON.parse(localStorage.getItem('zf2save'))}catch(e){}S=freshSave();if(old&&old.v===1)migrate(old);else starterFarm()}
  const f=freshSave();for(const k in f)if(S[k]===undefined)S[k]=f[k];
  if(!S.mv){S.mv=1;const fix=z=>{if(z&&z.mut)z.mut=z.mut.map(i=>i===13?14:i===14?15:i)};[...S.army,...(S.maus||[])].forEach(fix);for(const o of S.objs)if(o.zmut)o.zmut=o.zmut.map(i=>i===13?14:i===14?15:i)}}
function migrate(o){S.gold=o.gold;S.brains=o.brains;S.size=o.size||30;S.objs=o.objs||[];S.uid=o.uid||1000;S.army=(o.army||[]).map(z=>({id:z.id,name:z.name}));S.boosts=o.boosts||{};S.storage=o.storage||{};S.stageLv=o.stageLv||{};let xp=o.xp||0;for(let L=1;L<(o.level||1);L++)xp+=Math.round(15*Math.pow(L,1.6));S.xp=xp;for(const p of S.objs)if(p.t==='plot'&&!p.crop&&!p.zomb)p.st='plowed'}
let saveT=0;function save(){saveT=0;try{localStorage.setItem(SAVEKEY,JSON.stringify(S))}catch(e){}}
function dirty(){if(!saveT)saveT=setTimeout(save,1500)}
function starterFarm(){const now=Date.now();const cx=11,cy=11;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){const o={id:S.uid++,t:'plot',x:cx+i*2,y:cy+j*2,w:2,h:2,st:'plowed'};
    if(i<2){o.crop='Carrots';o.t0=now-(i==0?900e3:200e3);o.dur=900e3;o.st='planted'}S.objs.push(o)}
  S.objs.push({id:S.uid++,t:'plot',x:cx+6,y:cy,w:2,h:2,st:'planted',zomb:'Zombie',t0:now-600e3,dur:600e3});
  S.objs.push({id:S.uid++,t:'plot',x:cx+6,y:cy+2,w:2,h:2,st:'planted',zomb:'Girl Zombie',t0:now-300e3,dur:600e3});
  for(const [n,x,y] of [['Oak Tree',cx-3,cy+1],['Cypress Tree',cx-2,cy+5],['Haystack',cx+9,cy+4]]){const d=DECBY[n];if(d)S.objs.push({id:S.uid++,t:'decor',name:n,x,y,w:d.tw,h:d.th})}
  S.army.push(mkZombie('Zombie'),mkZombie('Headless Zombie'),mkZombie('Girl Zombie'));
  S.farmer={x:cx+3,y:cy+7}}
function mkZombie(name,mut){const z={id:S.uid++,name};if(mut&&mut.length)z.mut=[...new Set(mut)].sort((a,b)=>a-b);const nm=MISC.names;const cls=zClass(name);const L=cls==='Girl'?nm.female:cls==='Large'?nm.large:cls==='Small'?nm.small:nm.male;if(L&&L.length)z.nick=pick(L);return z}

/* ---------- levels / xp ---------- */
function levelOf(xp){let L=1;for(let i=1;i<LEVELS.length;i++)if(xp>=LEVELS[i])L=i+1;if(xp>=LEVELS[LEVELS.length-1]){L=LEVELS.length+Math.floor((xp-LEVELS[LEVELS.length-1])/25000)}return L}
function levelStart(L){return L<=LEVELS.length?LEVELS[L-1]:LEVELS[LEVELS.length-1]+(L-LEVELS.length)*25000}
let LEVEL=1;
function addXP(n,x,y){if(!n)return;const before=levelOf(S.xp);S.xp+=Math.round(n);if(x!=null)floatText('+'+Math.round(n)+' XP',x,y-14,'#9fe0ff');const after=levelOf(S.xp);LEVEL=after;if(after>before)for(let L=before+1;L<=after;L++)levelUp(L);hud()}

/* ---------- flags & bonuses ---------- */
const hasFlag=f=>!!S.flags[f];
const ownItem=n=>S.objs.some(o=>o.t==='decor'&&o.name===n);
const headDef=()=>D.farmer.heads.find(h=>h.headID===S.head)||D.farmer.heads[0];
function headBonus(kind){const h=headDef();const t=((h.info||'')+' '+(h.info2||'')).toLowerCase();
  if(kind==='gold')return /more gold/.test(t)?.1:0;if(kind==='zgrow')return /grow time/.test(t)?.25:0;if(kind==='life')return /life/.test(t)?.1:0;if(kind==='str')return /strength/.test(t)?.1:0;if(kind==='inv')return /invasion/.test(t)?.25:0;return 0}
const armyMax=()=>16+(ownItem('Zombie Monolith')?4:0);
const mausMax=()=>S.objs.some(o=>o.t==='decor'&&/^Mausoleum/.test(o.name))?(16+(ownItem('Zombie Monolith')?4:0)):0;
function storageMax(){const sheds=["Shabby Shed","Fine Shed","Wood Hut","Bone Hut","Happy Shack","Monster Shack","Abandoned Barn","McDonnell's Barn"];let n=8;sheds.forEach((s,i)=>{if(hasFlag(DECBY[s]&&DECBY[s].pflag))n=16+i*8});return n}
const plowCost=()=>ownItem('Plowing Monolith')?0:10;
const fastFarm=()=>ownItem('Speed Monolith');
const combineMins=()=>ownItem('Clay Monolith')?15:60;
const invasionWait=()=>2*3600e3*(1-headBonus('inv'));
const MIN_INVADE=8;

/* ---------- misc helpers ---------- */
let toastT=0;function toast(html,ms=2400){let t=$('toastEl');if(!t){t=document.createElement('div');t.id='toastEl';t.className='toast';document.body.appendChild(t)}t.innerHTML=html;t.style.opacity=1;clearTimeout(toastT);toastT=setTimeout(()=>t.style.opacity=0,ms)}
const floats=[];function floatText(txt,x,y,col='#fff'){floats.push({txt,x,y,col,t:0})}
const goldI=()=>guiURL('topbar_money_icon.png'),brainI=()=>guiURL('topbar_brain_icon.png');
function canPay(cost,brains){return brains?S.brains>=cost:S.gold>=cost}
function pay(cost,brains){if(!canPay(cost,brains)){toast('Not enough '+(brains?'brains':'gold')+'!');sfx('bonk.wav');return false}if(brains)S.brains-=cost;else S.gold-=cost;hud();return true}
function itemIcon(name){const d=DECBY[name];if(d)return decorIcon(d);const b=BOOSTDEF[name];if(b&&b.spriteSheet)returniu(b.spriteSheet);const z=ZBY[name];if(z)return zombiePortrait(name);const p=PETBY[name];if(p)return petIcon(p);return guiURL('topbar_money_icon.png')}
function grant(name,qty=1){// give a named reward (decor, boost, pet, zombie, gold)
  let m;if((m=String(name).match(/^(\d+) Gold$/))){S.gold+=+m[1]*qty;return`+${m[1]} gold`}
  if(BOOSTDEF[name]||name==='Concentration'){S.boosts[name]=(S.boosts[name]||0)+qty;return name}
  if(PETBY[name]){if(!S.pets.includes(PETBY[name].key))S.pets.push(PETBY[name].key);return name+' (pet)'}
  if(ZBY[name]){for(let i=0;i<qty;i++){if(S.army.length<armyMax())S.army.push(mkZombie(name));else if(S.maus.length<mausMax())S.maus.push(mkZombie(name));else S.storage['zombie:'+name]=(S.storage['zombie:'+name]||0)+1}return name}
  if(DECBY[name]){S.storage[name]=(S.storage[name]||0)+qty;return name+' (in Storage)'}
  S.gold+=200*qty;return'+200 gold'}

/* =========================================================
   RIGS: modular zombies, special zombies, farmer, pets
   ========================================================= */
const HEADTAGS=new Set(['kActorPartTagEyeL','kActorPartTagEyeR','kActorPartTagJaw','kActorPartTagUpperTeeth','kActorPartTagLowerTeeth','kActorPartTagScar','kActorPartTagFeatures','kActorPartTagFeatures2','kActorPartTagFeatures3','kActorPartTagJawFeature']);
const ROLE_OF_TAG={kActorPartTagFootF:'footF',kActorPartTagFootB:'footB',kActorPartTagArmF:'armF',kActorPartTagArmB:'armB',kActorPartTagJaw:'jaw',kActorPartTagLowerTeeth:'jaw',kActorPartTagJawFeature:'jaw',kActorPartTagHead:'head',kActorPartTagBody:'body',kActorPartTagButt:'body'};
const tintCache={};
function partCanvas(rig,key,color,scale=1){const R=D.rigs[rig],p=R.p[key];const ck=rig+'|'+key+'|'+(color||'');if(tintCache[ck])return tintCache[ck];const src=img(R.img);if(!src)return null;
  const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(p.width));c.height=Math.max(1,Math.ceil(p.height));const g=c.getContext('2d');
  g.drawImage(src,p.x,p.y,p.width,p.height,0,0,p.width,p.height);
  if(color){g.globalCompositeOperation='multiply';g.fillStyle=`rgb(${color})`;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(src,p.x,p.y,p.width,p.height,0,0,p.width,p.height)}
  return tintCache[ck]=c}
function roleOf(k){const l=k.toLowerCase();
  if(/foot|leg|wheel|shoe|boot/.test(l))return /(_b|footb|leg_?b|back|pngb|shoe_b|boot_b)/.test(l)?'footB':'footF';
  if(/arm|fist|pitchfork|claw|hand/.test(l))return /(armb|back|pngb|arm_b|_b\.)/.test(l)?'armB':'armF';
  if(/jaw|mouth/.test(l))return 'jaw';
  if(/head|face|hair|feature|eye|teeth|scar|hat|mustache|beard|ear|brow|collar|mask|shades/.test(l))return 'head';
  return 'body'}
/* items: [{k, rel:'head'|'root', role, tint}] ; pose {walk, moving, atk, dead, sleep} */
function drawParts(c,rig,items,headKey,x,y,s,flip,pose,tint,extra,extraOpts={}){
  const R=D.rigs[rig];if(!R||!img(R.img))return;const PR=k=>D.rigs[k]||R;const hrig=extraOpts.headRig?D.rigs[extraOpts.headRig]:R;const hk=headKey&&hrig.p[headKey]?hrig.p[headKey]:(headKey&&R.p[headKey]?R.p[headKey]:null);
  const ph=pose.walk||0,atk=pose.atk||0,moving=pose.moving;const sw=Math.sin(ph),bob=moving?Math.abs(Math.sin(ph))*2:Math.sin(ph*.5)*.6;
  const pp=it=>PR(it.rig||rig).p[it.k];const sorted=items.filter(it=>pp(it)&&img(PR(it.rig||rig).img)).sort((a,b)=>(+pp(a).z||0)-(+pp(b).z||0));
  c.save();c.translate(x,y);c.scale(flip?-s:s,s);
  if(pose.dead){c.globalAlpha*=Math.max(0,1-pose.dead);c.rotate(Math.min(1,pose.dead)*1.2);}
  if(pose.sleep){c.rotate(-1.35);c.translate(-10,10)}
  const lunge=-Math.sin(atk*Math.PI)*6;
  const xf={},T=[];
  for(const it of sorted){const p=pp(it);let ox=+p.offsetX||0,oy=+p.offsetY||0,rot=+p.rotation||0;
    if(it.parent){T.push({it,p,ox,oy,rot});continue}
    const rel=it.rel==='head'&&hk&&it.k!==headKey;if(rel){ox+=+hk.offsetX;oy+=+hk.offsetY}
    switch(rel?'head':it.role){
      case 'footF':if(moving){ox+=sw*5;oy+=Math.max(0,Math.cos(ph))*3}break;
      case 'footB':if(moving){ox-=sw*5;oy+=Math.max(0,-Math.cos(ph))*3}break;
      case 'armF':oy+=bob;rot+=moving?sw*18:Math.sin(ph*.5)*4;rot+=-Math.sin(atk*Math.PI)*70;ox+=lunge;break;
      case 'armB':oy+=bob;rot-=moving?sw*18:0;break;
      case 'jaw':oy+=bob-Math.sin(atk*Math.PI)*4;ox+=lunge*.8;break;
      case 'head':oy+=bob;ox+=lunge*.8;break;
      default:oy+=bob*.6;ox+=lunge*.3}
    if(rel&&(it.role==='jaw'))oy-=Math.sin(atk*Math.PI)*4;
    xf[it.k]={x:ox,y:oy,r:rot};T.push({it,p,ox,oy,rot})}
  for(const t of T){const {it,p}=t;const im=partCanvas(it.rig||rig,it.k,it.tint?tint:null);if(!im)continue;c.save();
    if(it.parent&&xf[it.parent]){const pa=xf[it.parent];c.translate(pa.x,-pa.y);c.rotate(pa.r*Math.PI/180);c.translate(t.ox,-t.oy);if(t.rot)c.rotate(t.rot*Math.PI/180)}
    else{c.translate(t.ox,-t.oy);if(t.rot)c.rotate(t.rot*Math.PI/180)}
    if(it.sc)c.scale(it.sc,it.sc);c.drawImage(im,-p.pivotX*p.width,-(1-p.pivotY)*p.height);c.restore()}
  if(extra)extra(c,ph);
  c.restore()}

/* ---- zombie classes & compositions ---- */
function zDef(name){return ZBY[name]||ZBY['Zombie']}
function zUnit(name){return zDef(name).unit}
function zClass(name){const u=zUnit(name);if(u.startsWith('special:')){const sp=ZBY[name];const st=sp&&sp.stats;return /Girl/.test(JSON.stringify(sp.assets||''))?'Girl':'Regular'}const m=u.match(/ZombieActor(Regular|Girl|Headless|Large|Small|Garden)/);return m?m[1]:'Regular'}
function zTier(name){const d=zDef(name);if(d.stats)return d.stats.tier||5;const m=d.unit.match(/Tier(\d)/);return m?+m[1]:1}
const COMP=(D.extra&&D.extra.comp)||{};// filled from decompiled actor classes where available
function zombieComp(def,mutList){
  if(def.rig){const base={Body:['defaultBody'],ArmF:['defaultArmF'],ArmB:['defaultArmB'],FootF:['defaultFootF'],FootB:['defaultFootB'],Head:['defaultHead'],EyeL:['defaultEyeL'],EyeR:['defaultEyeR'],Jaw:['defaultJaw'],UpperTeeth:['defaultUpperTeeth'],LowerTeeth:['defaultLowerTeeth'],Scar:['defaultScar']};
    const st=JSON.stringify(def.assets);if(/Headless/.test(def.baseUnit||'')||def.name==='Bombie'){for(const k of ['Head','EyeL','EyeR','Jaw','UpperTeeth','LowerTeeth','Scar'])delete base[k]}
    if(def.name==='Granny Zombie'||def.name==='Medusa Zombie'||def.name==='Forest Zombie'||def.name==='Diva Zombie'||def.name==='Madame Zombie')base.Body=['girlBody'];
    const slots={};for(const k in base)slots[k]=base[k].map(x=>({k:x,rig:'zombie'}));const seen={};
    for(const a of def.assets){const tag=a.tag.replace('kActorPartTag','');if(!seen[tag]){slots[tag]=[];seen[tag]=1}slots[tag].push({k:a.k,rig:def.rig,tint:a.tint})}
    for(const a of (def.hide||[])){delete slots[a]}
    const items=[];let headKey=null,headRig=null;
    for(const tag in slots)for(const it of slots[tag]){const full='kActorPartTag'+tag;const role=ROLE_OF_TAG[full]||roleOf(it.k);items.push({k:it.k,rig:it.rig,rel:HEADTAGS.has(full)?'head':'root',role,tint:it.rig==='zombie'?/default(Head|Arm|Foot|Jaw|Scar)/.test(it.k):it.tint});if(tag==='Head'){headKey=it.k;headRig=it.rig}}
    return{rig:def.rig,items,headKey:headKey||'defaultHead',headRig:headRig||'zombie',scale:1,flame:0}}
  const unit=def.unit;
  const s={body:'defaultBody',armF:'defaultArmF',armB:'defaultArmB',footF:'defaultFootF',footB:'defaultFootB',head:'defaultHead',eyeL:'defaultEyeL',eyeR:'defaultEyeR',jaw:'defaultJaw',tU:'defaultUpperTeeth',tL:'defaultLowerTeeth',scar:'defaultScar'};
  const ex=[];let scale=1,flame=0;
  const m=unit.match(/ZombieActor(Regular|Girl|Headless|Large|Small|Garden)(\d?)Tier(\d)(\w*)/)||[];const cls=m[1],variant=m[2]||'',tier=+m[3],mut=m[4]||'';
  const noFace=()=>{delete s.eyeL;delete s.eyeR};
  const C=COMP[unit]||COMP[unit.replace(/Tier\d.*/,'Tier'+tier)]||COMP['ZombieActor'+cls+variant]||COMP['ZombieActor'+cls];
  if(C&&C.tags){const TK={0:'body',1:'head',2:'armF',3:'armB',4:'footF',7:'footB',13:'eyeL',14:'eyeR',15:'jaw',20:'scar',21:'tU',24:'tL'};for(const k in s)delete s[k];for(const t in C.tags){if(TK[t])s[TK[t]]=C.tags[t];else ex.push(C.tags[t])}scale=C.scale||1;flame=C.flame||0}
  else if(C){Object.assign(s,C.slots||{});for(const k of C.remove||[])delete s[k];ex.push(...(C.extra||[]));if(C.scale)scale=C.scale;if(C.flame)flame=C.flame}
  else{
  if(cls==='Regular'&&!mut&&!variant){if(tier===2)ex.push('cyborgFeature');if(tier===3){ex.push('robotFeature');noFace()}if(tier===4){ex.push('robocopFeature');s.jaw='robocopJaw';noFace()}if(tier===5){s.body='zombotronBody';ex.push('zombotronFeature');noFace()}}
  if(cls==='Regular'&&variant==='2'){s.head='pumpkinHead';ex.push('pumpkinHatFeature');s.footF='pumpkinFootF';s.footB='pumpkinFootB'}
  if(cls==='Regular'&&variant==='3'){s.body='reindeerBody';ex.push('reindeerFeature')}
  if(cls==='Girl'){s.body='girlBody';if(tier===1)ex.push('femaleFeature');if(tier===2)ex.push('beautyFeature');if(tier===3){s.body='amazonBody';ex.push('amazonFeature')}if(tier===4)ex.push('locksFeature');if(tier===5){s.body='bellydancerBody';ex.push('bellydancerFeature')}}
  if(cls==='Headless'){for(const k of ['head','eyeL','eyeR','jaw','tU','tL','scar'])delete s[k];if(tier===2)flame=1;if(tier===3)flame=2;if(tier===4){ex.push('partyCollar');s.armF='excitedArmF';s.armB='excitedArmB'}if(tier===5&&variant!=='2')s.head='skullHead';if(variant==='2'){ex.push('diverHelmet');s.armB='diverArmB';s.footF='diverFootF';s.footB='diverFootB'}}
  if(cls==='Large'){scale=1.25;if(tier===1)s.jaw='bruteJaw';if(tier===2){s.jaw='bruteJaw';ex.push('browFeature')}if(tier===3){s.jaw='barbarianJaw';ex.push('eyeBrowFeature','mustache')}if(tier===4){s.jaw='barbarianJaw';ex.push('barbarianHair')}if(tier===5&&!variant){s.jaw='vikingJaw';ex.push('vikingHatFeature','vikingMustacheFeature')}if(variant==='2')ex.push('scarecrowHatFeature');if(variant==='3'){ex.push('santaHatFeature','santaBeard');s.body='santaBody';s.footF='santaFootF';s.footB='santaFootB'}}
  if(cls==='Small'){scale=.78;if(tier===2)ex.push('gnomeFeature');if(tier===3)ex.push('goblinEarFeature');if(tier===4)ex.push('impFeature');if(tier===5)ex.push('leprachaunHatFeature','leprachaunEarFeature')}
  if(cls==='Garden'){if(/Cupid/.test(unit))ex.push('cupidWings','cupidFeature');else{if(tier===1)ex.push('scarecrowHatFeature');if(tier===2)ex.push('nerdFeature');if(tier===3)ex.push(/Green/.test(unit)?'greenSunflowerFeature':'sunflowerFeature');if(tier===4)ex.push('beeFeature','beeButt');if(tier===5)ex.push('butterflyWings','butterflyFeature')}}
  }
  const MUT={Tomatoes:{head:'tomatoHead'},Onions:{head:'onionHead'},Carrots:{x:'carrotHat'},Turnips:{armF:'turnipArm'},Potatoes:{head:'potatoHead'},Coffee:{head:'coffeeHead'},Celery:{armF:'celeryArm'},Broccoli:{x:'broccoliHat'},Garlic:{head:'garlicHead'},Cauliflower:{x:'cauliflowerHat'},LimaBeans:{body:'limaBeanBody'},VenusFlytrap:{x:'flytrapCollar'},DragonFruit:{armF:'dragonArm'},Eyebiscus:{x:'eyebiscusHat'},Heartichoke:{body:'heartichokeBody'}};
  const muts=[...(mut?[mut]:[]),...(mutList||[]).map(i=>MUTS[i])];
  for(const mm of muts){const o=MUT[mm];if(!o)continue;for(const k in o){if(k==='x')ex.push(o[k]);else if(k==='head'&&!s.head)continue;else s[k]=o[k]}}
  const R=D.rigs.zombie.p;
  const relHead=k=>/Eye|Jaw|Teeth|Scar|Feature|mustache|beard|carrotHat|broccoliHat|cauliflowerHat|santaHat|santaBeard|diverHelmet/.test(k)&&!/collar/i.test(k);
  const TINT=new Set(['defaultHead','defaultArmF','defaultArmB','defaultFootF','defaultFootB','defaultJaw','excitedArmF','excitedArmB','mutationArm','defaultScar']);
  const items=[...new Set([...Object.values(s),...ex])].filter(k=>R[k]).map(k=>({k,rel:relHead(k)?'head':'root',role:/Jaw|LowerTeeth/.test(k)?'jaw':roleOf(k),tint:TINT.has(k)}));
  return{rig:'zombie',items,headKey:s.head||'defaultHead',scale,flame}}
const compCache={};
function zComp(z){const name=typeof z==='string'?z:z.name;const mut=typeof z==='string'?null:z.mut;const k=name+'|'+(mut||[]).join(',');return compCache[k]||(compCache[k]=zombieComp(zDef(name),mut))}
function zColor(z){if(z&&z.dye)return z.dye;const d=zDef(typeof z==='string'?z:z.name);return d.color.join(',')}
function drawZombie(c,z,x,y,s,flip,pose){const cp=zComp(z);drawParts(c,cp.rig,cp.items,cp.headKey,x,y,s*cp.scale,flip,pose,zColor(z),cp.flame?(g,ph)=>flameFx(g,cp.flame):null,{headRig:cp.headRig})}
function flameFx(c,lvl){const t=performance.now()/120;for(let i=0;i<7;i++){const a=(i/7)*Math.PI*2+t;c.fillStyle=i%2?'rgba(255,200,40,.85)':'rgba(255,90,20,.8)';c.beginPath();c.arc(4+Math.cos(a)*5*lvl,-40-Math.abs(Math.sin(t+i))*10*lvl,4+lvl*2,0,7);c.fill()}}
const portraitCache={};
function zombiePortrait(z){const name=typeof z==='string'?z:z.name;const k=name+'|'+((z&&z.mut)||[]).join(',')+'|'+((z&&z.dye)||'');if(portraitCache[k])return portraitCache[k];const cp=zComp(z);if(!img(D.rigs[cp.rig].img)||!img('ZombieSheet.png'))return'';const c=document.createElement('canvas');c.width=110;c.height=110;const g=c.getContext('2d');drawZombie(g,z,58,98,1.1/Math.max(1,cp.scale*.9),true,{walk:0});return portraitCache[k]=c.toDataURL()}
function zStats(z){const d=zDef(z.name);const st=d.stats||UNITS[d.unit]||UNITS.ZombieActorRegularTier1;let str=+st.str,con=+st.con,dex=+st.dex,focus=st.focus==null?50:+st.focus;
  const mm=(d.info||'').match(/\+(\d) (power|damage|attack|life|speed)/);if(mm&&d.sub==='mutation'){const v=+mm[1];if(/power|damage|attack/.test(mm[2]))str+=v;if(mm[2]==='life')con+=v;if(mm[2]==='speed')dex+=v*.5}
  for(const i of z.mut||[]){const b=MUTBONUS[MUTS[i]];if(!b)continue;if(b[0]==='str')str+=b[1];if(b[0]==='con')con+=b[1];if(b[0]==='dex')dex+=b[1]*.5}
  str*=1+headBonus('str');con*=1+headBonus('life');if(d.brains||d.sub==='special')focus=100;
  return{str,con,dex,focus,tier:zTier(z.name)}}

/* ---- farmer ---- */
function farmerItems(){const dct=D.farmer.dict[String(S.head)]||D.farmer.dict['0'];const R=D.farmer.rig;
  return dct.attachments.filter(a=>!a.lightAttachment||isNight()).map(a=>({k:a.key,tag:a.attachmentID,tool:a.toolAttachment,light:a.lightAttachment,sc:a.scale||1}))}
function drawFarmer(c,x,y,s,flip,pose,toolOn){const R=D.farmer.rig;const items=farmerItems();
  const sorted=items.filter(it=>R[it.k]&&(!it.tool||toolOn)).sort((a,b)=>(R[a.k].z||0)-(R[b.k].z||0));
  const ph=pose.walk||0,moving=pose.moving,sw=Math.sin(ph),bob=moving?Math.abs(sw)*2:Math.sin(ph*.5)*.6,work=pose.work||0;
  c.save();c.translate(x,y);c.scale(flip?-s:s,s);
  for(const it of sorted){const p=R[it.k];const F=fr('playerSpriteSheet.plist',it.k);if(!F||!F.im)continue;let ox=p.offsetX,oy=p.offsetY,rot=0;const tag=it.tag;
    if(tag==='kActorPartTagFootF'&&moving){ox+=sw*4;oy+=Math.max(0,Math.cos(ph))*3}
    if(tag==='kActorPartTagFootB'&&moving){ox-=sw*4;oy+=Math.max(0,-Math.cos(ph))*3}
    if(tag==='kActorPartTagArmF'){oy+=bob;rot=moving?sw*20:0;rot+=Math.sin(work*Math.PI*2)*35}
    if(tag==='kActorPartTagArmB'||tag==='kActorPartTagArmBm'){oy+=bob;rot=moving?-sw*20:0;rot-=Math.sin(work*Math.PI*2)*25}
    if(tag==='kActorPartTagHead'||tag==='kActorPartTagBody')oy+=bob;
    const [fx,fy,w,h,o2x,o2y,sw2,sh2]=F.f;
    c.save();c.translate(ox,-oy);if(rot)c.rotate(rot*Math.PI/180);c.scale(it.sc,it.sc);drawF(c,F,0,0,p.pivotX,1-p.pivotY,1);c.restore()}
  c.restore()}
/* ---- pets ---- */
function petFrame(p,state,t){const st=(p.states&&p.states[state])||[{name:Object.keys(p.anims)[0]}];const an=p.anims[st[0].name]||Object.values(p.anims)[0];const fr2=an.animationFrames;const sp=an.animationSpeed||.12;return fr2[Math.floor(t/sp)%fr2.length]}
function drawPet(c,p,x,y,s,flip,state,t){const f=petFrame(p,state,t);drawFrame(c,p.atlas,f,x,y,.5,1,s*(p.scale||1)*.6,1,!flip)}
function petIcon(p){return frameURL(p.atlas,p.frame)}

/* =========================================================
   FARM
   ========================================================= */
const TW=48,TH=24;
let cam={x:0,y:360,z:1.4};
let tool='multi',ghost=null,placing=null,moving=null,hoverT=null;
let scene='title';
const t2w=(x,y)=>[(x-y)*TW/2,(x+y)*TH/2];
function w2t(wx,wy){return[(wx/(TW/2)+wy/(TH/2))/2,(wy/(TH/2)-wx/(TW/2))/2]}
const s2w=(sx,sy)=>[(sx-W/2)/cam.z+cam.x,(sy-H/2)/cam.z+cam.y];
const isNight=()=>{const h=new Date().getHours();return h>=20||h<6};
function nightAmt(){const d=new Date();const h=d.getHours()+d.getMinutes()/60;if(h>=21||h<5)return .45;if(h>=19)return (h-19)/2*.45;if(h<7)return (7-h)/2*.45;return 0}

/* ---- ground ---- */
let groundC=null,groundKey='';
function buildGround(){const N=S.size,gid=S.climate||1;groundKey=N+'|'+gid;const tex=img('tex0000.png');if(!tex){groundC=null;groundKey='';return}
  groundC=document.createElement('canvas');groundC.width=N*TW+4;groundC.height=N*TH+4;const g=groundC.getContext('2d');
  const row=Math.floor((gid-1)/5);let seed=7;const r=()=>(seed=seed*16807%2147483647)/2147483647;
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const [wx,wy]=t2w(x,y);const col=r()<.75?0:Math.floor(r()*5);g.drawImage(tex,col*48,row*24,48,24,wx+N*TW/2-TW/2+2,wy+2,48.6,24.6)}}

/* ---- occupancy ---- */
function occupied(x,y,w,h,ignore){if(x<0||y<0||x+w>S.size||y+h>S.size)return true;for(const o of S.objs){if(o===ignore)continue;if(x<o.x+o.w&&x+w>o.x&&y<o.y+o.h&&y+h>o.y)return true}return false}
function objAt(tx,ty){let best=null;for(const o of S.objs)if(tx>=o.x&&tx<o.x+o.w&&ty>=o.y&&ty<o.y+o.h){if(!best||o.x+o.y>best.x+best.y)best=o}return best}

/* ---- plots ---- */
function fertBonus(){let f=0;for(const z of S.army){const d=zDef(z.name);if(/Garden/.test(d.unit))f+=.03*zTier(z.name)}return Math.min(.4,f)}
function plotState(o,now=Date.now()){if(o.st!=='planted')return o.st||'plowed';const p=(now-o.t0)/o.dur;if(p<1)return p<.5?'growing':'growing2';return'ready'}
function cropValue(o,now=Date.now()){const c=CROPBY[o.crop];if(!c)return 0;const fresh=now<o.t0+o.dur*4||o.fresh||c.fresh;let v=fresh?c.price*1.1:c.price*.5;if(o.fert)v*=2;v*=1+headBonus('gold');return Math.round(v)}
function drawPlot(c,o,now){const [cx]=t2w(o.x+1,o.y+1);const by=t2w(o.x+2,o.y+2)[1]+1;const st=plotState(o,now);const s=.5;
  const soil={plowed:'plowed_dirt.png',unplowed:'unplowed_dirt.png',hole:'hole.png'}[st];
  if(soil){drawFrame(c,'Soil.plist',soil,cx,by,.5,1,s);return}
  if(o.zomb){const p=Math.min(1,(now-o.t0)/o.dur);const k=p>=1?4:p<.33?1:p<.66?2:3;drawFrame(c,'Crops2.plist','zombiegrowtile_stage'+k+'.png',cx,by,.5,1,s);return}
  const cr=CROPBY[o.crop];if(!cr)return;
  if(st==='growing'){drawFrame(c,'Soil.plist','planted_dirt.png',cx,by,.5,1,s);return}
  const atl=fr('Crops1.plist',cr.frame+'_stage1.png')?'Crops1.plist':'Crops2.plist';
  drawFrame(c,atl,cr.frame+(st==='ready'?'_stage2.png':'_stage1.png'),cx,by,.5,1,s);
  if(st==='ready'&&now>o.t0+o.dur*4&&!cr.fresh&&!o.fresh){c.save();c.globalAlpha=.25;c.fillStyle='#5a3a10';c.beginPath();const [ax,ay]=t2w(o.x+1,o.y+1);c.ellipse(ax,ay,24,12,0,0,7);c.fill();c.restore()}}

/* ---- decor ---- */
function decorDraw(c,d,cx,by,alpha=1,s=1,center=false,flip=false,t=0){
  const py=center?1:1-(+d.py||0);
  let frame=d.frame;if(d.anim&&Array.isArray(d.anim)&&d.anim.length)frame=d.anim[Math.floor(t/.15)%d.anim.length];
  if(d.atlas){const F=fr(d.atlas,frame)||fr(d.atlas,d.frame);if(!F||!F.im)return;const ax=center?.5:(-(+d.px||0)-24/F.f[6]);if(flip){c.save();c.translate(cx,0);c.scale(-1,1);drawF(c,F,0,by,ax,py,s,alpha);c.restore()}else drawF(c,F,cx,by,ax,py,s,alpha)}
  else if(d.img){const im=img(d.img);if(!im)return;const r=d.rect||[0,0,im.width,im.height];const ax=center?.5:(-(+d.px||0)-24/r[2]);c.save();c.globalAlpha*=alpha;if(flip){c.translate(cx,0);c.scale(-1,1);c.translate(-cx,0)}c.drawImage(im,r[0],r[1],r[2],r[3],cx-ax*r[2]*s,by-py*r[3]*s,r[2]*s,r[3]*s);c.restore()}}
function decorAt(c,d,x,y,w,h,alpha,flip,t){const cx=t2w(x+w-.5,y+h-.5)[0],by=t2w(x+w,y+h)[1];decorDraw(c,d,cx,by,alpha,1,false,flip,t)}
function decorIcon(d){if(!d)return'';if(d.icon)returniu(d.icon);if(d.atlas)return frameURL(d.atlas,d.frame);if(d.img){const im=img(d.img);if(!d.rect||!im)returniu(d.img);const c=document.createElement('canvas');c.width=d.rect[2];c.height=d.rect[3];c.getContext('2d').drawImage(im,...d.rect,0,0,d.rect[2],d.rect[3]);return c.toDataURL()}return''}
function diamond(c,x,y,w,h,fill,stroke){const p=[t2w(x,y),t2w(x+w,y),t2w(x+w,y+h),t2w(x,y+h)];c.beginPath();c.moveTo(...p[0]);for(const q of p.slice(1))c.lineTo(...q);c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=1.5/cam.z;c.stroke()}}

/* ---- farmer & actions ---- */
const F={x:15,y:15,tx:15,ty:15,ph:0,moving:false,flip:false,work:0,queue:[],cur:null};
function queueAction(o,kind){if(o.busy)return;o.busy=kind;F.queue.push({o,kind});if(fastFarm()){while(F.queue.length)doAction(F.queue.shift());}}
function doAction(a){const o=a.o;o.busy=null;if(!S.objs.includes(o)&&a.kind!=='newplot')return;const now=Date.now();const [cx,cy]=t2w(o.x+1,o.y+1);
  if(a.kind==='plow'){o.st='plowed';delete o.crop;delete o.zomb;sfx('plowing.wav',.5);addXP(1,cx,cy);stat('plowed',1);qEvent('kSoilPlowedNotification','',1);if(a.isNew)qEvent('kNewSoilPlowedNotification','',1)}
  if(a.kind==='plant'){o.st='planted';o.t0=now;sfx('harvestPlant.wav',.5);qEvent('kCropPlantedNotification',o.crop||o.zomb,1)}
  if(a.kind==='harvest')harvestNow(o,now);
  dirty()}
function farmerTarget(o){return[o.x+o.w+.3,o.y+o.h/2]}
function updateFarmer(dt){F.ph+=dt*(F.moving?9:2);if(F.cur){F.work+=dt*2.2;if(F.work>=1){doAction(F.cur);F.cur=null;F.work=0}return}
  if(!F.cur&&F.queue.length){const a=F.queue[0];const [tx,ty]=farmerTarget(a.o);const dx=tx-F.x,dy=ty-F.y,d=Math.hypot(dx,dy);
    if(d<.08){F.cur=F.queue.shift();F.moving=false;F.work=0;return}
    const sp=Math.min(d,6*dt);F.x+=dx/d*sp;F.y+=dy/d*sp;F.moving=true;const wdx=dx-dy;if(Math.abs(wdx)>.01)F.flip=wdx>0;return}
  F.moving=false}

/* ---- zombies & pets on the farm ---- */
const FU={list:[],pets:[]};
function farmUnits(){const L=FU.list;const ids=new Set(S.army.map(z=>z.id));
  for(let i=L.length-1;i>=0;i--)if(!ids.has(L[i].id))L.splice(i,1);
  for(const z of S.army)if(!L.find(u=>u.id===z.id)){const sp=freeSpot();L.push({id:z.id,z,x:sp[0],y:sp[1],tx:sp[0],ty:sp[1],ph:Math.random()*6,wait:rnd(0,3),flip:false})}
  for(const u of L)u.z=S.army.find(z=>z.id===u.id)||u.z;
  return L}
function petUnits(){const want=[...(S.petOut?[{key:S.petOut,follow:true}]:[]),...(S.pen||[]).filter(k=>k!==S.petOut).map(k=>({key:k,follow:false}))];
  const L=FU.pets;for(let i=L.length-1;i>=0;i--)if(!want.find(w=>w.key===L[i].key&&w.follow===L[i].follow))L.splice(i,1);
  for(const w of want)if(!L.find(u=>u.key===w.key)&&PETKEY[w.key]){const sp=w.follow?[F.x+.5,F.y+.5]:freeSpot();L.push({key:w.key,p:PETKEY[w.key],follow:w.follow,x:sp[0],y:sp[1],tx:sp[0],ty:sp[1],t:Math.random()*5,wait:0,flip:false})}
  return L}
function freeSpot(){for(let i=0;i<60;i++){const x=rnd(1,S.size-1),y=rnd(1,S.size-1);if(!objAt(Math.floor(x),Math.floor(y)))return[x,y]}return[S.size/2,S.size/2]}
function patchObj(){return S.objs.find(o=>o.t==='decor'&&o.name==='Zombie Patch'&&!o.awake)}
function updateFarmUnits(dt){const patch=patchObj();
  for(const u of farmUnits()){
    if(patch&&!u.awakeT){const px=patch.x+.5+(u.id%3)*1.1,py=patch.y+.6+(Math.floor(u.id/3)%3)*1.1;if(Math.hypot(px-u.x,py-u.y)<.1){u.sleep=true;u.moving=false;u.ph+=dt;continue}u.tx=px;u.ty=py;u.wait=0}
    else u.sleep=false;
    if(u.awakeT)u.awakeT=Math.max(0,u.awakeT-dt);
    if(u.wait>0){u.wait-=dt;u.moving=false;u.ph+=dt*2;continue}
    const dx=u.tx-u.x,dy=u.ty-u.y,d=Math.hypot(dx,dy);if(d<.05){u.wait=rnd(1.5,5);if(!patch){const sp=freeSpot();if(Math.hypot(sp[0]-u.x,sp[1]-u.y)<8){u.tx=sp[0];u.ty=sp[1]}else{u.tx=clamp(u.x+rnd(-4,4),.5,S.size-.5);u.ty=clamp(u.y+rnd(-4,4),.5,S.size-.5)}}continue}
    const sp=.9*dt;const nx=u.x+dx/d*Math.min(sp,d),ny=u.y+dy/d*Math.min(sp,d);
    const ob=objAt(Math.floor(nx),Math.floor(ny));if(ob&&!(patch&&ob===patch)){u.tx=u.x;u.ty=u.y;u.wait=.5;continue}
    u.x=nx;u.y=ny;u.moving=true;u.ph+=dt*9;const wdx=(dx-dy);if(Math.abs(wdx)>.01)u.flip=wdx>0}
  for(const p of petUnits()){p.t+=dt;if(p.follow){p.tx=F.x+.7;p.ty=F.y+.7}else if(p.wait>0){p.wait-=dt;p.moving=false;continue}
    const dx=p.tx-p.x,dy=p.ty-p.y,d=Math.hypot(dx,dy);if(d<.15){p.moving=false;if(!p.follow){p.wait=rnd(2,6);const sp=freeSpot();p.tx=clamp(p.x+rnd(-5,5),.5,S.size-.5);p.ty=clamp(p.y+rnd(-5,5),.5,S.size-.5)}continue}
    const sp=Math.min(d,(p.follow?Math.max(1.5,d*1.5):1)*(p.p.speed||1.5)*dt);p.x+=dx/d*sp;p.y+=dy/d*sp;p.moving=true;const wdx=dx-dy;if(Math.abs(wdx)>.01)p.flip=wdx>0}}

/* ---- render ---- */
let farmT=0;
function renderFarm(now,dt){farmT+=dt;
  if(!groundC||groundKey!==S.size+'|'+S.climate)buildGround();
  ctx.setTransform(DPR,0,0,DPR,0,0);
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#7fd0ff');g.addColorStop(.55,'#c9efff');g.addColorStop(.56,'#5d9e2c');g.addColorStop(1,'#3f7a1e');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.setTransform(DPR*cam.z,0,0,DPR*cam.z,DPR*(W/2-cam.x*cam.z),DPR*(H/2-cam.y*cam.z));
  const N=S.size;
  for(let i=-3;i<=3;i++)drawFrame(ctx,'backgroundSpriteSheet.plist','ZF2bg_backHills.png',i*430,-40,.5,1,1.44);
  for(let i=-3;i<=3;i++)drawFrame(ctx,'backgroundSpriteSheet.plist','zf2bg_frontHills.png',i*420+200,10,.5,1,1.1);
  for(let i=-4;i<=4;i++)drawFrame(ctx,'backgroundSpriteSheet.plist',i%2?'zf2bg_bigBush.png':'zf2bg_Tree.png',i*170+60,14,.5,1,.8);
  const cl=(now/40000)%1;for(let i=0;i<5;i++)drawFrame(ctx,'backgroundSpriteSheet.plist',i%2?'zf2bg_bigCloud.png':'zf2bg_smallCloud.png',((i*520+cl*2600)%2600)-1300,-260-i*30,.5,1,.6);
  ctx.fillStyle=['#4e8f26','#4e8f26','#c9b27a','#e8eef2','#8c8c8c','#6b5a3a','#8a8a96'][Math.floor(((S.climate||1)-1)/5)]||'#4e8f26';ctx.fillRect(-4000,8,8000,4000);
  if(groundC)ctx.drawImage(groundC,-N*TW/2-2,-2);
  ctx.strokeStyle='rgba(60,35,10,.5)';ctx.lineWidth=3;diamond(ctx,0,0,N,N,null,null);ctx.stroke();
  ghost=null;
  if(hoverT&&(tool==='plow'||tool==='place'||(tool==='move'&&moving))){const [w,h]=tool==='plow'?[2,2]:tool==='place'?[placing.tw,placing.th]:[moving.w,moving.h];const x=Math.round(hoverT[0]-w/2),y=Math.round(hoverT[1]-h/2);
    const on=objAt(Math.floor(hoverT[0]),Math.floor(hoverT[1]));
    if(tool==='plow'&&on&&on.t==='plot'){diamond(ctx,on.x,on.y,on.w,on.h,null,'#fff8a0')}
    else{const bad=occupied(x,y,w,h,moving);diamond(ctx,x,y,w,h,bad?'rgba(255,40,40,.35)':'rgba(120,255,80,.35)','#fff');ghost={x,y,w,h,bad}}}
  else if(hoverT){const o=objAt(Math.floor(hoverT[0]),Math.floor(hoverT[1]));if(o)diamond(ctx,o.x,o.y,o.w,o.h,null,tool==='remove'?'#ff6040':'#fff8a0')}
  const objs=S.objs.slice().sort((a,b)=>(a.x+a.y+a.w+a.h)-(b.x+b.y+b.w+b.h));
  for(const o of objs)if(o.t==='plot')drawPlot(ctx,o,now);
  const L=[];for(const o of objs)if(o.t==='decor')L.push({d:o.x+o.y+o.w+o.h-.01,o});
  for(const u of farmUnits())L.push({d:u.x+u.y+.4,u});
  for(const p of petUnits())L.push({d:p.x+p.y+.35,p});
  L.push({d:F.x+F.y+.45,f:1});
  for(const o of objs)if(o.t==='plot'&&o.st==='planted'&&plotState(o,now)!=='growing')L.push({d:o.x+o.y+o.w+o.h-.5,pl:o});
  L.sort((a,b)=>a.d-b.d);
  for(const it of L){
    if(it.o){const o=it.o,d=DECBY[o.name];if(!d)continue;decorAt(ctx,d,o.x,o.y,o.w,o.h,moving===o?.5:1,o.flip,farmT);if(o.name==='Zombie Pot'&&o.combine)potBadge(o,now)}
    else if(it.u){const u=it.u;const [wx,wy]=t2w(u.x,u.y);ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(wx,wy,12,5,0,0,7);ctx.fill();drawZombie(ctx,u.z,wx,wy+2,.62,u.flip,{walk:u.ph,moving:u.moving,sleep:u.sleep});if(u.sleep&&Math.sin(farmT*2+u.id)>.3){ctx.font='10px Coop';ctx.fillStyle='#fff';ctx.fillText('z',wx+8,wy-30-((farmT*8+u.id)%10))}}
    else if(it.p){const p=it.p;const [wx,wy]=t2w(p.x,p.y);ctx.fillStyle='rgba(0,0,0,.15)';ctx.beginPath();ctx.ellipse(wx,wy,9,4,0,0,7);ctx.fill();drawPet(ctx,p.p,wx,wy+2,1,p.flip,p.moving?'move':'idle',p.t)}
    else if(it.f){const [wx,wy]=t2w(F.x,F.y);ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(wx,wy,11,5,0,0,7);ctx.fill();drawFarmer(ctx,wx,wy+2,.8,F.flip,{walk:F.ph,moving:F.moving,work:F.cur?F.work:0},!!F.cur&&F.cur.kind==='plow')}
    else if(it.pl)drawPlotTall(ctx,it.pl,now)}
  // queued markers
  for(const a of F.queue){const [cx,cy]=t2w(a.o.x+1,a.o.y+1);ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.arc(cx,cy-6,4,0,7);ctx.fill()}
  if(tool==='place'&&ghost)decorAt(ctx,placing,ghost.x,ghost.y,ghost.w,ghost.h,.6,false,farmT);
  if(tool==='move'&&moving&&ghost){const d=DECBY[moving.name];if(d)decorAt(ctx,d,ghost.x,ghost.y,ghost.w,ghost.h,.6,moving.flip,farmT)}
  if(hoverT){const o=objAt(Math.floor(hoverT[0]),Math.floor(hoverT[1]));if(o)hoverLabel(o,now)}
  drawFloats(dt);
  const na=nightAmt();if(na>0){ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle=`rgba(10,20,60,${na})`;ctx.fillRect(0,0,W,H);const [fx,fy]=t2w(F.x,F.y);const sx=(fx-cam.x)*cam.z+W/2,sy=(fy-cam.y)*cam.z+H/2;const gr=ctx.createRadialGradient(sx,sy-20*cam.z,0,sx,sy-20*cam.z,110*cam.z);gr.addColorStop(0,`rgba(255,220,140,${na*.8})`);gr.addColorStop(1,'rgba(255,220,140,0)');ctx.globalCompositeOperation='lighter';ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over'}
  if(flashT>0){ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle=`rgba(255,255,255,${flashT})`;ctx.fillRect(0,0,W,H);flashT=Math.max(0,flashT-dt*2)}}
let flashT=0;
function drawPlotTall(c,o,now){}
function potBadge(o,now){const [cx,cy]=t2w(o.x+o.w/2,o.y+o.h/2);const left=(o.combine.t0+o.combine.dur-now)/1000;label(ctx,left>0?fmtTime(left):'Ready!',cx,cy-60)}
function hoverLabel(o,now){const [cx,cy]=t2w(o.x+o.w/2,o.y+o.h/2);let t='';
  if(o.t==='plot'){const st=plotState(o,now);if(o.st==='planted'){const left=(o.t0+o.dur-now)/1000;t=(o.crop||o.zomb)+(left>0?' — '+fmtTime(left):' — ready!');if(o.crop&&left<=0){const c=CROPBY[o.crop];t+=(now<o.t0+o.dur*4||c.fresh||o.fresh)?' (fresh)':' (stale)'}}else t={plowed:'Plowed soil',unplowed:'Needs plowing',hole:'Needs plowing'}[st]||''}
  else if(o.t==='decor')t=o.name+(o.name==='Zombie Pot'?(o.combine?'':' — tap to combine'):/^Mausoleum/.test(o.name)?' — tap to open':o.name==='Pet Pen'?' — tap to pick pets':o.name==='Zombie Patch'?' — tap to wake zombies':o.name==='Zombie Camera'?' — tap to take a photo':'');
  if(t)label(ctx,t,cx,cy-34)}
function label(c,t,x,y){c.save();const f=14/cam.z*1.2;c.font=`${f}px Coop,Arial`;c.textAlign='center';const w=c.measureText(t).width+12/cam.z;c.fillStyle='rgba(30,15,4,.85)';c.fillRect(x-w/2,y-f,w,f*1.3);c.fillStyle='#fff';c.fillText(t,x,y);c.restore()}
function drawFloats(dt){for(let i=floats.length-1;i>=0;i--){const f=floats[i];f.t+=dt;if(f.t>1.4){floats.splice(i,1);continue}
  ctx.save();ctx.globalAlpha=1-Math.max(0,f.t-.9)/.5;ctx.font=(16/Math.max(1,cam.z*.8))+'px Coop,Arial';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.strokeText(f.txt,f.x,f.y-f.t*30);ctx.fillStyle=f.col;ctx.fillText(f.txt,f.x,f.y-f.t*30);ctx.restore()}}

/* ---- tapping ---- */
function farmTap(sx,sy){const [wx,wy]=s2w(sx,sy);const [tx,ty]=w2t(wx,wy);const now=Date.now();
  // tap units first
  if(tool==='multi'){for(const u of farmUnits()){const [ux,uy]=t2w(u.x,u.y);if(Math.abs(ux-wx)<12&&wy<uy+4&&wy>uy-48){if(u.sleep){u.awakeT=60;u.sleep=false;sfx('brainRegular.wav',.5)}else showZombieInfo(u.z);return}}}
  const o=objAt(Math.floor(tx),Math.floor(ty));
  if(tool==='place'){if(!ghost||ghost.bad){sfx('bonk.wav');return}placeDecor(ghost);return}
  if(tool==='move'){if(!moving){if(o&&o.t==='decor'){moving=o;sfx('menuClick.wav')}else if(o)toast('Only decorations can be moved');return}if(ghost&&!ghost.bad){moving.x=ghost.x;moving.y=ghost.y;moving=null;sfx('stamp.wav');dirty()}else sfx('bonk.wav');return}
  if(tool==='rotate'){if(o&&o.t==='decor'){o.flip=!o.flip;sfx('menuClick.wav');dirty()}return}
  if(tool==='remove'){if(!o)return;sellObj(o);return}
  if(tool==='plow'){
    if(o&&o.t==='plot'){if(o.st==='unplowed'||o.st==='hole')plowPlot(o);else toast('Already plowed');return}
    if(o)return;const x=Math.round(tx-1),y=Math.round(ty-1);if(occupied(x,y,2,2)){sfx('bonk.wav');return}
    if(!pay(plowCost(),false))return;const p={id:S.uid++,t:'plot',x,y,w:2,h:2,st:'unplowed'};S.objs.push(p);if(plowCost()){const [cx,cy]=t2w(x+1,y+1);floatText('-'+plowCost()+' gold',cx,cy-20,'#ffd36b')}queueAction(p,'plow');F.queue[F.queue.length-1]&&(F.queue[F.queue.length-1].isNew=true);dirty();return}
  if(!o){if(tool==='multi'||tool==='plant')toast('Pick the Plow tool to plow new soil');return}// only the Plow tool makes plots
  if(o.t==='plot'){const st=plotState(o,now);
    if(st==='ready'){if(o.zomb&&S.army.length>=armyMax()){toast('Yer zombie army is full ('+armyMax()+')! Store some in a Mausoleum or sell some.');sfx('bonk.wav');return}queueAction(o,'harvest');return}
    if(st==='unplowed'||st==='hole'){toast('Pick the Plow tool to plow this soil');return}
    if(st==='plowed'){plant(o);return}
    const left=(o.t0+o.dur-now)/1000;toast((o.crop||o.zomb)+' ready in '+fmtTime(left));return}
  if(o.t==='decor')useDecor(o)}
function plowPlot(o){if(o.busy)return;if(!pay(plowCost(),false))return;if(plowCost()){const [cx,cy]=t2w(o.x+1,o.y+1);floatText('-'+plowCost()+' gold',cx,cy-20,'#ffd36b')}queueAction(o,'plow')}
function plant(o){if(o.busy)return;const sd=S.seed;const isZ=!!ZBY[sd];const def=isZ?ZBY[sd]:CROPBY[sd];if(!def){openMarket('Crops');return}
  if(!def.brains&&def.level>LEVEL){toast('Reach level '+def.level+' to plant '+sd);return}
  if(!pay(def.cost,isZ&&def.brains)){if(!isZ)openMarket('Crops');return}
  let dur=def.grow*1000;
  if(isZ){o.zomb=sd;delete o.crop;dur*=1-headBonus('zgrow');if(def.sub==='mutation'&&ownItem('Mutant Monolith'))dur*=.5;if(S.dye&&hasDye(S.dye))o.dye=S.dye;else delete o.dye}
  else{o.crop=sd;delete o.zomb;dur*=1-fertBonus();if(fertBonus()>0)o.fert=true}
  o.dur=dur;o.t0=Date.now();delete o.fresh;qEvent('kItemBoughtNotification',sd,1);
  const [cx,cy]=t2w(o.x+1,o.y+1);floatText('-'+def.cost+(isZ&&def.brains?' brains':' gold'),cx,cy-10,'#ffd36b');queueAction(o,'plant');hud();dirty()}
function harvestNow(o,now){const [cx,cy]=t2w(o.x+1,o.y+1);
  if(o.zomb){if(S.army.length>=armyMax()){toast('Army full!');return}const z=ZBY[o.zomb];const nz=mkZombie(o.zomb);if(o.dye)nz.dye=o.dye;S.army.push(nz);const nm=o.zomb;delete o.zomb;delete o.dye;o.st='hole';sfx(brainSnd(z.unit));floatText('+1 '+nm,cx,cy-20,'#a8ff6b');addXP(z.xp||1,cx,cy);qEvent('kCropHarvestedZombieNotification',nm,1);stat('zombies',1);noteMutation(nz);hud();dirty();return}
  const c=CROPBY[o.crop];const val=cropValue(o,now);const nm=o.crop;delete o.crop;delete o.fert;delete o.fresh;o.st='unplowed';S.gold+=val;sfx('harvest.wav',.5);floatText('+'+val+' gold',cx,cy-20,'#ffe36b');addXP(c.xp||1,cx,cy);qEvent('kCropHarvestedNotification',nm,1);stat('harvested',1);hud();dirty()}
function brainSnd(unit){if(/Girl/.test(unit))return'brainGirl.wav';if(/Large/.test(unit))return'brainLarge.wav';if(/Small/.test(unit))return'brainSmall.wav';if(/Garden/.test(unit))return'brainGarden.wav';if(/Regular\w*Tier[345]/.test(unit))return'brainRobot.wav';return'brainRegular.wav'}
function sellObj(o){const [cx,cy]=t2w(o.x+o.w/2,o.y+o.h/2);
  if(o.t==='decor'){const d=DECBY[o.name];if(o.name==='Zombie Pot'&&o.combine){toast('The pot is busy combining zombies');return}if(/^Mausoleum/.test(o.name)&&S.maus.length){toast('Empty the Mausoleum first');return}
    if(Object.values(S.storage).reduce((a,b)=>a+b,0)<storageMax()){S.storage[o.name]=(S.storage[o.name]||0)+1;toast(o.name+' moved to storage')}else{const g=Math.floor((d&&!d.brains?d.cost:0)*.1);S.gold+=g;toast('Storage full — sold '+o.name+(g?' for '+g+' gold':''))}}
  if(o.t==='plot'&&o.busy){F.queue=F.queue.filter(a=>a.o!==o)}
  S.objs.splice(S.objs.indexOf(o),1);sfx('delete.wav');hud();dirty()}
function placeDecor(gh){const d=placing;const fromStore=placing._store;
  if(!fromStore){if(!pay(d.cost,d.brains))return;if(d.pflag!=null)S.flags[d.pflag]=1}
  else{S.storage[d.name]--;if(S.storage[d.name]<=0)delete S.storage[d.name]}
  S.objs.push({id:S.uid++,t:'decor',name:d.name,x:gh.x,y:gh.y,w:d.tw,h:d.th});sfx('stamp.wav');const [cx,cy]=t2w(gh.x,gh.y);if(d.xp&&!fromStore)addXP(d.xp,cx,cy);if(!fromStore)qEvent('kItemBoughtNotification',d.name,1);hud();dirty();
  if(d.isUniqueFunctionalItem||(fromStore&&!S.storage[d.name])||(!fromStore&&!canPay(d.cost,d.brains)))setTool('multi')}
function useDecor(o){
  if(o.name==='Zombie Pot')return openPot(o);
  if(/^Mausoleum/.test(o.name))return openMausoleum();
  if(o.name==='Pet Pen')return openPen();
  if(o.name==='Zombie Patch'){for(const u of farmUnits())if(u.sleep){u.awakeT=120;u.sleep=false}o.awake=!o.awake;sfx('brainRegular.wav',.5);toast(o.awake?'Zombies woke up! Tap the patch again to send them to sleep.':'Zombies are heading to the patch for a nap');dirty();return}
  if(o.name==='Zombie Camera'){const last=S.lastPhoto||0;flashT=1;sfx('cameraClick.wav');qEvent('kPhotoTakenNotification','',1);S.photos=(S.photos||0)+1;if(Date.now()-last>3600e3){const g=10*LEVEL+50;S.gold+=g;S.lastPhoto=Date.now();toast('Say brains! +'+g+' gold for a lovely farm photo');hud()}else toast('Click! Come back in a while for another paid photo');dirty();return}
  if(/Shed|Hut|Shack|Barn/.test(o.name)&&DECBY[o.name]&&DECBY[o.name].modular)return openStorage()}
function noteMutation(z){if(!z.mut||!z.mut.length)return;const k=z.mut.join(',');MISC.mutColl.forEach((c,i)=>{if(c.slice().sort((a,b)=>a-b).join(',')===k&&!S.coll.includes(i)){S.coll.push(i);toast('New mutation collected! ('+S.coll.length+'/'+MISC.mutColl.length+')')}})}
const DYES={'Blue Grave':['Blue','120,170,255'],'Red Grave':['Red','255,120,110'],'Silver Grave':['Silver','215,215,225']};
const hasDye=c=>Object.entries(DYES).some(([g,[n,col]])=>col===c&&ownItem(g));
function stat(k,n){S.stats[k]=(S.stats[k]||0)+n}

/* =========================================================
   UI: HUD, toolbar, menus, quests, rewards
   ========================================================= */
function hud(){LEVEL=levelOf(S.xp);$('gold').textContent=fmt(S.gold);$('brains').textContent=fmt(S.brains);$('lvl').textContent=LEVEL;const a=levelStart(LEVEL),b=levelStart(LEVEL+1);$('xpf').style.width=clamp((S.xp-a)/(b-a)*100,0,100)+'%';$('xpt').textContent=fmt(S.xp-a)+'/'+fmt(b-a);$('army').textContent=S.army.length+'/'+armyMax();questBadge()}
const TOOLS=[['multi','button_multitool.png','Multi'],['plow','button_plow.png','Plow'],['plant','button_plant.png','Plant'],['move','button_move.png','Move'],['rotate','button_rotate.png','Rotate'],['remove','button_sell.png','Sell'],['storage','button_storage.png','Storage'],['army','button_mausoleum.png','Zombies'],['market','button_market.png','Market']];
function buildTools(){const T=$('tools');T.innerHTML='';for(const [id,ic,lab] of TOOLS){const b=document.createElement('div');b.className='tb';b.id='tb_'+id;b.innerHTML=`<img src="${guiURL(ic)}" alt=""><span>${lab}</span>`;b.onclick=()=>toolClick(id);T.appendChild(b)}
  const iv=document.createElement('div');iv.className='tb invade';iv.innerHTML=`<img src="img/Icon_Quest_Invasion.png" alt="" style="width:34px;height:34px">&nbsp;Invade`;iv.onclick=()=>openInvade();T.appendChild(iv);setTool('multi')}
function toolClick(id){sfx('menuClick.wav',.4);if(id==='market')return openMarket();if(id==='army')return openArmy();if(id==='storage')return openStorage();if(id==='plant'&&tool==='plant')return openMarket(ZBY[S.seed]?'Zombies':'Crops');setTool(id)}
const TOOLHELP={multi:'Multi tool: harvest, plant on plowed soil, re-plow old soil',plow:'Plow tool: tap grass to plow a new plot (10 gold)',plant:'Plant tool: tap plowed soil to plant',move:'Move tool: tap a decoration, then where it should go',rotate:'Rotate tool: tap a decoration to flip it',remove:'Sell tool: tap something to remove it (decorations go to storage)'};
function setTool(t){tool=t;moving=null;if(t!=='place')placing=null;document.querySelectorAll('.tools .tb').forEach(b=>b.classList.toggle('on',b.id==='tb_'+t||(t==='place'&&b.id==='tb_storage')));if(TOOLHELP[t]&&scene==='farm')toast(TOOLHELP[t],1600);updateSeedbar()}
function updateSeedbar(){const sb=$('seedbar');if(scene!=='farm'){sb.style.display='none';return}
  if(tool==='place'&&placing){sb.style.display='flex';$('seedImg').src=decorIcon(placing);$('seedName').textContent='Placing: '+placing.name;$('seedInfo').textContent='Tap the farm to place · Esc or Multi to stop';sb.onclick=null;return}
  const sd=S.seed;const z=ZBY[sd],c=CROPBY[sd];if((!z&&!c)||['move','remove','rotate'].includes(tool)){sb.style.display='none';return}sb.style.display='flex';
  $('seedImg').src=z?zombiePortrait({name:sd,dye:S.dye}):iu(c.icon);$('seedName').textContent='Seed: '+sd;$('seedInfo').innerHTML=(z?(z.brains?z.cost+' brains':z.cost+' gold'):c.cost+' gold → '+Math.round(c.price*1.1))+' · '+fmtTime(z?z.grow:c.grow*(1-fertBonus()))+' · <u>change</u>';sb.onclick=()=>openMarket(z?(z.sub==='mutation'?'Mutants':z.brains?'Premium':'Zombies'):'Crops')}

/* ---- modal ---- */
let modalCtx=null;
function modal(title,tabs,cur,render){$('mTitle').textContent=title;const T=$('mTabs');T.innerHTML='';modalCtx={title,tabs,cur,render};
  for(const t of tabs){const e=document.createElement('div');e.className='tab'+(t[0]===cur?' on':'');e.innerHTML=(t[1]?`<img src="${t[1]}" alt="">`:'')+esc(t[0]);e.onclick=()=>{sfx('menuClick.wav',.4);modal(title,tabs,t[0],render)};T.appendChild(e)}
  T.style.display=tabs.length?'flex':'none';const B=$('mBody');B.innerHTML='';B.scrollTop=0;render(cur,B);$('modal').classList.add('show');document.body.classList.add('mopen')}
function refreshModal(){if(modalCtx&&$('modal').classList.contains('show')){const st=$('mBody').scrollTop;modal(modalCtx.title,modalCtx.tabs,modalCtx.cur,modalCtx.render);$('mBody').scrollTop=st}}
function closeModal(){$('modal').classList.remove('show');document.body.classList.remove('mopen');modalCtx=null}
function card(B,{icon,name,info,cost,brains,lock,onclick,badge}){const e=document.createElement('div');e.className='card'+(lock?' locked':'');
  e.innerHTML=`<div class="ic">${icon?`<img src="${icon}" alt="">`:''}</div><b>${esc(name)}</b><small>${info||''}</small>${cost!=null?`<div class="cost"><img src="${brains?brainI():goldI()}" alt="">${fmt(cost)}</div>`:''}${lock?`<div class="lock">${esc(lock)}</div>`:''}${badge?`<div class="badge2">${esc(badge)}</div>`:''}`;
  if(!lock&&onclick)e.onclick=onclick;B.appendChild(e);return e}
function tip(B,html,first){B.insertAdjacentHTML(first?'afterbegin':'beforeend','<div class="tip">'+html+'</div>')}

/* ---- market ---- */
function openMarket(tab='Crops'){sfx('menuOpen.wav',.4);const MI=n=>frameURL('MarketMenuAssets.plist',n);
  modal('Market',[['Crops',MI('icon_market_crops.png')],['Zombies',MI('icon_market_zombie.png')],['Mutants',MI('icon_market_special.png')],['Premium',brainI()],['Decor',MI('icon_market_decor.png')],['Trees',MI('icon_market_trees.png')],['Special',null],['Seasonal',null],['Pets',null],['Farmer',null],['Ground',null],['Farm Size',MI('icon_market_farmsize.png')],['Boosts',MI('icon_market_boost.png')],['Packs',null],['Gold',MI('icon_market_brainsgold.png')]],tab,(t,B)=>{
  if(t==='Crops')for(const c of CROPS.slice().sort((a,b)=>a.level-b.level))card(B,{icon:iu(c.icon),name:c.name,info:`Sells ${Math.round(c.price*1.1)} · ${fmtTime(c.grow*(1-fertBonus()))}${c.fresh?' · stays fresh':''}`,cost:c.cost,lock:c.level>LEVEL?'Level '+c.level:null,onclick:()=>{S.seed=c.name;setTool('plant');closeModal();toast('Tap plowed soil to plant '+c.name)}});
  if(t==='Zombies'||t==='Mutants'||t==='Premium'){
    const list=ZOMB.filter(z=>!/ZombieActorRegularCrazy|ZombieActorGardenCupid/.test(z.unit)&&(t==='Mutants'?z.sub==='mutation':t==='Premium'?(z.brains&&z.sub!=='mutation'):(!z.brains&&z.sub!=='mutation'))).filter((z,i,a)=>a.findIndex(q=>q.name===z.name)===i);
    for(const z of list.sort((a,b)=>a.level-b.level||a.cost-b.cost)){const st=zStats({name:z.name});card(B,{icon:zombiePortrait({name:z.name,dye:S.dye}),name:z.name,info:`${esc(z.info||'')} · ${fmtTime(z.grow)}<br>STR ${+st.str.toFixed(1)} · LIFE ${+st.con.toFixed(1)} · SPD ${+st.dex.toFixed(1)}`,cost:z.cost,brains:z.brains,lock:!z.brains&&z.level>LEVEL?'Level '+z.level:null,onclick:()=>{S.seed=z.name;setTool('plant');closeModal();toast('Tap plowed soil to plant a '+z.name)}})}
    const dyes=Object.entries(DYES).filter(([g])=>ownItem(g));if(dyes.length&&t!=='Premium'){const row=document.createElement('div');row.className='tip';row.innerHTML='Zombie colour: '+[['Normal',null],...dyes.map(([g,[n,c]])=>[n,c])].map(([n,c])=>`<button class="btn sm${S.dye===c?'':' ghost'}" data-c="${c||''}">${n}</button>`).join(' ');row.querySelectorAll('button').forEach(b=>b.onclick=()=>{S.dye=b.dataset.c||null;dirty();refreshModal()});B.prepend(row)}
    if(t==='Mutants')tip(B,'Mutants get a bonus from their crop. Combine them with other zombies in a Zombie Pot to stack mutations.',true)}
  if(t==='Decor'||t==='Trees'||t==='Seasonal'){const list=DECOR.filter(d=>!d.isUniqueFunctionalItem&&d.name!=='Pet Pen'&&(t==='Trees'?d.tree&&!d.hidden:t==='Decor'?!d.tree&&!d.hidden&&d.sub!=='special':d.hidden&&d.sub!=='special')).filter((d,i,a)=>a.findIndex(q=>q.name===d.name)===i);
    for(const d of list.sort((a,b)=>(a.brains-b.brains)||(a.level-b.level)||(a.cost-b.cost)))decorCard(B,d)}
  if(t==='Special'){for(const d of DECOR.filter(d=>(d.isUniqueFunctionalItem||d.sub==='special'||d.name==='Pet Pen')).filter((d,i,a)=>a.findIndex(q=>q.name===d.name)===i)){const owned=d.pflag!=null&&hasFlag(d.pflag)&&ownItem(d.name)||(d.isUniqueFunctionalItem&&ownItem(d.name));const needs=d.flagNeeded!=null&&!hasFlag(d.flagNeeded);decorCard(B,d,owned?'Owned':needs?'Buy the one before first':null)}}
  if(t==='Pets'){for(const p of PETS.filter(p=>p.cost>0||p.name==='Mr. Wiggles')){const own=S.pets.includes(p.key);card(B,{icon:petIcon(p),name:p.name,info:esc(p.info.slice(0,90)),cost:p.cost,brains:p.brains,lock:own?'Owned':null,onclick:()=>{if(!pay(p.cost,p.brains))return;S.pets.push(p.key);if(!S.petOut)S.petOut=p.key;sfx('buy.wav');qEvent('kItemBoughtNotification',p.name,1);dirty();refreshModal();toast(p.name+' is following you around!')}})}tip(B,'A pet follows yer farmer. Build a Pet Pen (Special tab) to let up to 5 pets roam.')}
  if(t==='Farmer'){for(const h of D.farmer.heads){const own=S.heads.includes(h.headID);const dct=D.farmer.dict[String(h.headID)];const hk=dct&&dct.attachments.find(a=>a.attachmentID==='kActorPartTagHead');card(B,{icon:hk?frameURL('playerSpriteSheet.plist',hk.key):'',name:h.name,info:esc([h.info,h.info2].filter(Boolean).join(' ')),cost:own?null:h.cost,brains:h.brainsNeeded,lock:S.head===h.headID?'Wearing':null,onclick:()=>{if(!own){if(!pay(h.cost,h.brainsNeeded))return;S.heads.push(h.headID)}S.head=h.headID;sfx('stamp.wav');dirty();refreshModal()}})}}
  if(t==='Ground'){for(const c of MISC.climates){const own=S.climates.includes(c.climateGID);card(B,{icon:iu(c.spriteSheet),name:c.name,info:esc(c.info2||''),cost:own?null:c.cost,brains:c.brainsNeeded,lock:S.climate===c.climateGID?'In use':null,onclick:()=>{if(!own){if(!pay(c.cost,c.brainsNeeded))return;S.climates.push(c.climateGID)}S.climate=c.climateGID;groundKey='';sfx('stamp.wav');dirty();refreshModal()}})}}
  if(t==='Farm Size'){const seen=new Set();for(const m of MISC.mapsize){const own=S.size>=m.mapSize;const prevOK=S.size>=m.mapSize-10;card(B,{icon:'img/stex0019.png',name:m.name,info:own?'Owned':m.mapSize+'×'+m.mapSize+' tiles',cost:m.cost,brains:m.brainsNeeded,lock:own?'Owned':LEVEL<m.level?'Level '+m.level:!prevOK?'Buy the smaller farm first':null,onclick:()=>{if(!pay(m.cost,m.brainsNeeded))return;expand(m.mapSize)}})}}
  if(t==='Boosts')for(const b of MISC.boosts.filter(b=>!b.dontShowInMarket)){const vc=b.name==='Invasion Voucher';card(B,{icon:iu(b.spriteSheet),name:b.name,info:esc((b.info||'')+' '+(b.info2||''))+'<br>You have '+(S.boosts[b.name]||0),cost:+b.cost,brains:!!b.brainsNeeded,onclick:()=>{if(!pay(+b.cost,!!b.brainsNeeded))return;S.boosts[b.name]=(S.boosts[b.name]||0)+1;sfx('buy.wav');qEvent('kItemBoughtNotification',b.name,1);hud();dirty();refreshModal()}})}
  if(t==='Packs')for(const p of MISC.packs){const mystery=p.items&&p.items.some(i=>i.frequency);card(B,{icon:p.spriteSheet?iu(p.spriteSheet):'',name:p.name,info:esc(mystery?(p.info||'Mystery item!'):(p.items||[]).map(i=>i.name).join(', ')),cost:p.cost,brains:p.brainsNeeded,onclick:()=>{if(!pay(p.cost,p.brainsNeeded))return;let got=[];if(mystery){const it=wpick(p.items);got.push(grant(it.name))}else for(const it of p.items||[])got.push(grant(it.name));sfx('earn.wav');toast((mystery?'Mystery box: ':'Pack opened: ')+got.join(', '),4000);hud();dirty();refreshModal()}})}
  if(t==='Gold'){for(const g of MISC.brainGold)card(B,{icon:iu(g.spriteSheet),name:g.name,info:'Trade brains for gold',cost:+g.cost,brains:true,onclick:()=>{if(!pay(+g.cost,true))return;S.gold+=g.amount;sfx('earn.wav');hud();dirty()}});tip(B,'Brains are rare: earn them from daily rewards, quests, level-ups and invasions.')}
  hud()})}
function decorCard(B,d,lockOverride){card(B,{icon:decorIcon(d),name:d.name,info:esc(d.info&&d.isUniqueFunctionalItem?d.info:`${d.tw}×${d.th}${d.xp?' · +'+d.xp+' XP':''}`),cost:d.cost,brains:d.brains,lock:lockOverride||(!d.brains&&d.level>LEVEL?'Level '+d.level:null),onclick:()=>{if(!canPay(d.cost,d.brains)){toast('Not enough '+(d.brains?'brains':'gold'));return}placing=d;setTool('place');closeModal();toast('Tap the farm to place '+d.name)}})}
function expand(sz){const d=(sz-S.size)/2|0;for(const o of S.objs){o.x+=d;o.y+=d}S.size=sz;F.x+=d;F.y+=d;for(const u of FU.list){u.x+=d;u.y+=d;u.tx+=d;u.ty+=d}for(const p of FU.pets){p.x+=d;p.y+=d;p.tx+=d;p.ty+=d}groundKey='';sfx('stamp.wav');toast('Yer farm is now '+sz+'×'+sz+'!');hud();dirty();closeModal()}

/* ---- storage ---- */
function openStorage(tab='Decor'){const used=Object.entries(S.storage).filter(([n])=>!n.startsWith('zombie:')).reduce((a,[n,c])=>a+c,0);
  modal('Storage  '+used+'/'+storageMax(),[['Decor'],['Boosts'],['Pets'],['Zombies']],tab,(t,B)=>{
  if(t==='Decor'){const items=Object.entries(S.storage).filter(([n,c])=>c>0&&DECBY[n]);if(!items.length)tip(B,'Nothing here yet. Invasion loot and sold decorations go to storage. Bigger sheds (Market → Special) hold more.');
    for(const [n,c] of items){const d=DECBY[n];card(B,{icon:decorIcon(d),name:n,info:'×'+c+' · tap to place',onclick:()=>{placing=Object.assign({},d,{_store:true});setTool('place');closeModal()}})}}
  if(t==='Boosts'){for(const n of ['Insta-Grow','Insta-Harvest','Insta-Plow','Refresher','Concentration','Golden Dice','Invasion Voucher']){const b=BOOSTDEF[n]||{};const c=S.boosts[n]||0;card(B,{icon:b.spriteSheet?iu(b.spriteSheet):'',name:n,info:esc((b.info||'')+' '+(b.info2||''))+'<br><b>You have '+c+'</b>',lock:c?null:'None left',onclick:()=>useBoost(n)})}}
  if(t==='Pets'){if(!S.pets.length)tip(B,'No pets yet — find them in Market → Pets.');for(const k of S.pets){const p=PETKEY[k];if(!p)continue;card(B,{icon:petIcon(p),name:p.name,info:S.petOut===k?'Following you':'Tap to have it follow you',badge:S.petOut===k?'★':null,onclick:()=>{S.petOut=S.petOut===k?null:k;dirty();refreshModal()}})}}
  if(t==='Zombies'){const zs=Object.entries(S.storage).filter(([n,c])=>n.startsWith('zombie:')&&c>0);if(!zs.length)tip(B,'Zombies you win when yer army is full wait here.');for(const [n,c] of zs){const nm=n.slice(7);card(B,{icon:zombiePortrait(nm),name:nm,info:'×'+c+' · tap to add to army',onclick:()=>{if(S.army.length>=armyMax())return toast('Army full');S.army.push(mkZombie(nm));S.storage[n]--;if(!S.storage[n])delete S.storage[n];hud();dirty();refreshModal()}})}}})}
function useBoost(n){const now=Date.now();let k=0;
  if(n==='Insta-Grow'){for(const o of S.objs)if(o.t==='plot'&&o.st==='planted'&&now-o.t0<o.dur&&k<10){o.t0=now-o.dur;k++}}
  if(n==='Insta-Harvest'){for(const o of S.objs)if(o.t==='plot'&&plotState(o,now)==='ready'){if(o.zomb&&S.army.length>=armyMax())continue;harvestNow(o,now);k++}}
  if(n==='Insta-Plow'){for(const o of S.objs)if(o.t==='plot'&&(o.st==='unplowed'||o.st==='hole')){o.st='plowed';k++}}
  if(n==='Refresher'){for(const o of S.objs)if(o.t==='plot'&&o.crop&&o.st==='planted'){o.fresh=true;k++}}
  if(n==='Concentration'||n==='Golden Dice'){toast(n+' is used automatically on yer next invasion');return}
  if(n==='Invasion Voucher'){S.stageCD={};k=1}
  if(!k){toast('Nothing to use that on right now');return}S.boosts[n]--;sfx('resurrect.wav');toast(n+' used ('+k+')');hud();dirty();closeModal()}

/* ---- army / mausoleum / pot / pen ---- */
function zCard(B,z,opts={}){const st=zStats(z);const mut=(z.mut||[]).map(i=>MUTNAME[MUTS[i]]).filter(Boolean);return card(B,{icon:zombiePortrait(z),name:(z.nick?z.nick+' the ':'')+z.name,info:`${mut.length?'<b>'+esc(mut.join(' + '))+'</b><br>':''}STR ${+st.str.toFixed(1)} · LIFE ${+st.con.toFixed(1)} · SPD ${+st.dex.toFixed(1)} · Focus ${st.focus}%${opts.extra||''}`,badge:opts.badge,onclick:opts.onclick})}
function sellValue(z){const d=zDef(z.name);return Math.max(10,Math.round((d.brains?500:d.cost)*.5*(1+(z.mut||[]).length*.5)))}
function openArmy(){sfx('menuOpen.wav',.4);modal('Zombies  '+S.army.length+'/'+armyMax(),[['Army'],['Collection'],['Abilities']],'Army',(t,B)=>{if(t==='Abilities')abilList(B);
  if(t==='Army'){if(!S.army.length)tip(B,'No zombies yet. Buy zombie seeds in the Market and plant them!');for(const z of S.army)zCard(B,z,{onclick:()=>showZombieInfo(z)});tip(B,'Tap a zombie to see it, store it in a Mausoleum or sell it. Garden zombies fertilize crops so they sell for double.',true)}
  if(t==='Collection'){tip(B,'Mutations collected: '+S.coll.length+'/'+MISC.mutColl.length+'. Combine zombies in a Zombie Pot to stack mutations.',true);MISC.mutColl.forEach((c,i)=>{const has=S.coll.includes(i);const z={name:'Zombie',mut:c};card(B,{icon:has?zombiePortrait(z):'',name:c.map(j=>MUTNAME[MUTS[j]]).join(' + '),info:has?'Collected':'Not yet',lock:has?null:'?'})})}})}
function showZombieInfo(z){const st=zStats(z);const mut=(z.mut||[]).map(i=>MUTNAME[MUTS[i]]).filter(Boolean);
  modal((z.nick?z.nick+' the ':'')+z.name,[],null,(t,B)=>{const e=document.createElement('div');e.className='zinfo';
    e.innerHTML=`<img src="${zombiePortrait(z)}" alt="" style="width:150px;height:150px"><div><p>${mut.length?'Mutations: <b>'+esc(mut.join(', '))+'</b><br>':''}Strength ${+st.str.toFixed(1)}<br>Life ${+st.con.toFixed(1)}<br>Speed ${+st.dex.toFixed(1)}<br>Focus ${st.focus}%<br>Tier ${st.tier}</p></div>`;B.appendChild(e);
    const row=document.createElement('div');row.className='tip';
    const inArmy=S.army.includes(z);
    if(inArmy&&mausMax())row.insertAdjacentHTML('beforeend',`<button class="btn" id="zToM">Store in Mausoleum</button> `);
    if(!inArmy&&S.maus.includes(z))row.insertAdjacentHTML('beforeend',`<button class="btn" id="zToA">Send to farm</button> `);
    row.insertAdjacentHTML('beforeend',`<button class="btn red" id="zSell">Sell for ${sellValue(z)} gold</button>`);B.appendChild(row);
    const tm=$('zToM');if(tm)tm.onclick=()=>{if(S.maus.length>=mausMax())return toast('Mausoleum is full');S.army.splice(S.army.indexOf(z),1);S.maus.push(z);toast('Zombie placed in Mausoleum');hud();dirty();closeModal()};
    const ta=$('zToA');if(ta)ta.onclick=()=>{if(S.army.length>=armyMax())return toast('Army is full');S.maus.splice(S.maus.indexOf(z),1);S.army.push(z);hud();dirty();openMausoleum()};
    $('zSell').onclick=()=>{if(!confirmTwice('sell'+z.id,'Tap again to sell '+z.name))return;const v=sellValue(z);for(const L of [S.army,S.maus]){const i=L.indexOf(z);if(i>=0)L.splice(i,1)}S.gold+=v;sfx('earn.wav');toast('Sold for '+v+' gold');hud();dirty();closeModal()}})}
let armed=null;function confirmTwice(k,msg){if(armed===k){armed=null;return true}armed=k;toast(msg);setTimeout(()=>{if(armed===k)armed=null},4000);return false}
function openMausoleum(){modal('Mausoleum  '+S.maus.length+'/'+mausMax(),[],null,(t,B)=>{if(!mausMax()){tip(B,'Buy a Mausoleum from Market → Special to store extra zombies.');return}
  const row=document.createElement('div');row.className='tip';row.innerHTML='<button class="btn" id="swapAll">Swap all zombies</button> Zombies in here are safe and don\'t fight.';B.appendChild(row);
  $('swapAll').onclick=()=>{const a=S.army,m=S.maus;if(m.length>armyMax()||a.length>mausMax())return toast("Yer tryin' to move too many zombies!");S.army=m;S.maus=a;hud();dirty();openMausoleum()};
  for(const z of S.maus)zCard(B,z,{onclick:()=>showZombieInfo(z)});
  tip(B,'<b>On the farm:</b> tap a zombie to store it.');for(const z of S.army)zCard(B,z,{onclick:()=>{if(S.maus.length>=mausMax())return toast('Mausoleum is full');S.army.splice(S.army.indexOf(z),1);S.maus.push(z);hud();dirty();openMausoleum()}})})}
function openPen(){modal('Pet Pen',[],null,(t,B)=>{if(!S.pets.length)tip(B,'You have no pets yet. Buy some in Market → Pets.');tip(B,'Pick up to 5 pets to roam yer farm.',true);
  for(const k of S.pets){const p=PETKEY[k];if(!p)continue;const on=S.pen.includes(k);card(B,{icon:petIcon(p),name:p.name,info:on?'Roaming':'In the pen',badge:on?'✓':null,onclick:()=>{if(on)S.pen=S.pen.filter(x=>x!==k);else{if(S.pen.length>=5)return toast('Only 5 pets at once');S.pen.push(k)}dirty();openPen()}})}})}
function openPot(o){const now=Date.now();
  if(o.combine){const c=o.combine;const left=(c.t0+c.dur-now)/1000;if(left>0){toast('Combining… ready in '+fmtTime(left));return}
    if(S.army.length>=armyMax())return toast('Army full! Make room before opening the pot.');const r=c.result;const z=mkZombie(r.name,r.mut);if(r.dye)z.dye=r.dye;S.army.push(z);o.combine=null;sfx('resurrect.wav');qEvent('kCombinerHarvestedNotification',r.name,1);noteMutation(z);addXP(10);
    modal('COMBINED!',[],null,(t,B)=>{zCard(B,z);tip(B,'Yer new zombie has joined the army!')});hud();dirty();return}
  const sel=[];
  const draw=()=>modal('Zombie Pot',[],null,(t,B)=>{tip(B,`Pick two zombies to combine (takes ${combineMins()} minutes). Zombies of the same type can become a stronger tier, and mutations carry over.`,true);
    if(sel.length===2){const r=combineResult(sel[0],sel[1]);if(r.err){tip(B,'<b>'+esc(r.err)+'</b>')}else{const row=document.createElement('div');row.className='tip';row.innerHTML=`Result: <b>${esc(r.preview)}</b> <button class="btn" id="goCombine">Combine!</button>`;B.appendChild(row);$('goCombine').onclick=()=>{for(const z of sel)S.army.splice(S.army.indexOf(z),1);o.combine={t0:Date.now(),dur:combineMins()*60e3,result:rollCombine(r)};qEvent('kCombinerCombinedNotification',sel.map(z=>z.name).sort().join(' '),1);sfx('stamp.wav');hud();dirty();closeModal();toast('The pot is bubbling…')}}}
    for(const z of S.army)zCard(B,z,{badge:sel.includes(z)?'✓':null,onclick:()=>{const i=sel.indexOf(z);if(i>=0)sel.splice(i,1);else{if(sel.length>=2)sel.shift();sel.push(z)}draw()}})});
  draw()}
const TIERNAMES={};for(const z of ZOMB){const m=z.unit.match(/^ZombieActor(Regular|Girl|Headless|Large|Small|Garden)Tier(\d)$/);if(m&&!z.hidden||m&&!TIERNAMES[m[1]+m[2]])TIERNAMES[m[1]+m[2]]=z.name}
function combineResult(a,b){const da=zDef(a.name),db=zDef(b.name);if(/Crazy/.test(da.unit+db.unit))return{err:"You can't combine a Crazy Zombie!"};if(da.dontCombine||db.dontCombine)return{err:'Special zombies cannot be combined'};
  // rules ported from ZFZombieCombiner in the original binary
  const ca=zClass(a.name),cb=zClass(b.name),ta=zTier(a.name),tb=zTier(b.name);
  const ma=mutIdx(da).length>0,mb=mutIdx(db).length>0;
  let cls;if(ma&&!mb)cls=cb;else if(mb&&!ma)cls=ca;else if(ta===tb)cls=Math.random()<.5?ca:cb;else cls=ta>tb?ca:cb;
  let bits=0;for(const i of [...(a.mut||[]),...(b.mut||[]),...mutIdx(da),...mutIdx(db)])bits|=1<<i;
  for(const g of [0x2133,0x1048,0x4284,0x8400,0x800]){let m=bits&g;if(m&(m-1)){let hi=1<<(31-Math.clz32(m));bits=(bits&~g)|hi}}
  const mut=[];for(let i=0;i<16;i++)if(bits&(1<<i))mut.push(i);
  return{cls,ta,tb,mut,dye:a.dye||b.dye,preview:(mut.length?mut.map(i=>MUTNAME[MUTS[i]]).join('-')+' ':'')+cls+' zombie (tier '+Math.max(ta,tb)+'+)'}}
function rollCombine(r){let tier;if(Math.random()<.01)tier=5;else{const d=Math.abs(r.ta-r.tb);const p=(r.ta===4&&r.tb===4)?.11:Math.max(0,.1-.02*d);tier=Math.max(r.ta,r.tb)+(Math.random()<p?1:0)}
  tier=Math.min(5,tier);let name=TIERNAMES[r.cls+tier];for(let t=tier;!name&&t>0;t--)name=TIERNAMES[r.cls+t];return{name:name||'Zombie',mut:r.mut,dye:r.dye}}
function mutIdx(d){if(d.sub!=='mutation')return[];const m=d.unit.match(/Tier\d([A-Z]\w+)$/);if(!m)return[];const i=MUTS.indexOf(m[1]);return i>=0?[i]:[]}

/* ---- quests ---- */
function questById(id){return MISC.quests.find(q=>q.questID===id)}
function refreshQuests(){const Q=S.quests;for(const q of MISC.quests){if(Q.done.includes(q.questID)||Q.active.includes(q.questID))continue;if((q.levelRequired||0)>LEVEL)continue;if(q.prerequisiteQuest>0&&!Q.done.includes(q.prerequisiteQuest))continue;if(q.epicEvent)continue;if(q.requirements.some(r=>/Social|kStageActorDefeated/.test(r.notificationID)))continue;if(Q.active.filter(id=>!questById(id)||!questById(id).epicEvent).length>=6)break;Q.active.push(q.questID);toast('New quest: '+q.title,2500)}questBadge()}
function qEvent(id,obj,n,bossId){const Q=S.quests;let changed=false;for(const qid of Q.active){const q=questById(qid);if(!q)continue;if(q.epicEvent&&bossId!=null&&Math.floor(qid/1000)!==bossId)continue;if(q.epicEvent&&bossId==null&&/Epic/.test(id))continue;q.requirements.forEach((r,i)=>{if(r.notificationID!==id)return;const want=String(r.notificationObject||'');if(want&&want!=='Plow'&&want!==String(obj))return;const k=qid+':'+i;const v=Math.min(r.countTotal,(Q.prog[k]||0)+n);if(v!==Q.prog[k]){Q.prog[k]=v;changed=true}})}
  if(changed){for(const qid of Q.active.slice()){const q=questById(qid);if(q.requirements.every((r,i)=>(Q.prog[qid+':'+i]||0)>=r.countTotal))completeQuest(q)}questBadge();dirty()}}
function completeQuest(q){const Q=S.quests;Q.active=Q.active.filter(x=>x!==q.questID);Q.done.push(q.questID);let rew='';for(const nq of MISC.quests)if(nq.epicEvent&&nq.prerequisiteQuest===q.questID&&!Q.active.includes(nq.questID))Q.active.push(nq.questID);
  if(q.rewardType===0){addXP(q.rewardValue);rew='+'+q.rewardValue+' XP'}
  else if(q.rewardType===1){S.gold+=q.rewardValue;rew='+'+q.rewardValue+' gold'}
  else if(q.rewardType===2){S.brains+=q.rewardValue;rew='+'+q.rewardValue+' brains'}
  else if(q.rewardType===3||q.rewardType===5){rew=grant(q.rewardItem)}
  sfx('earn.wav');toast(`<div style="font-size:20px">${esc(q.messageComplete||'Quest complete!')}</div>Reward: ${esc(rew)}`,4500);hud();setTimeout(refreshQuests,1500)}
function questBadge(){const b=$('qBadge');if(!b||!S)return;const n=S.quests.active.length;b.textContent=n;b.style.display=n?'block':'none'}
function openQuests(){const Q=S.quests;modal('Quests',[],null,(t,B)=>{if(!Q.active.length)tip(B,'No quests right now — level up for more!');
  for(const qid of Q.active){const q=questById(qid);if(!q)continue;const e=document.createElement('div');e.className='stage';
    const reqs=q.requirements.map((r,i)=>`<div>${esc(r.text)} — <b>${Q.prog[qid+':'+i]||0}/${r.countTotal}</b></div>`).join('');
    const rew=q.rewardType===0?q.rewardValue+' XP':q.rewardType===1?q.rewardValue+' gold':q.rewardType===2?q.rewardValue+' brains':esc(q.rewardItem||'');
    e.innerHTML=`<img src="${esc(iu(q.sprite))}" alt="" style="width:64px;height:64px;object-fit:contain"><div class="sinfo"><b>${esc(q.title)}</b>${reqs}<i>${esc(q.tip||'')}</i><br>Reward: ${rew}</div>`;B.appendChild(e)}
  tip(B,'Completed: '+Q.done.length)})}

/* ---- daily reward / level up ---- */
function checkDaily(){const day=Math.floor((Date.now()-new Date().getTimezoneOffset()*60e3)/864e5);const d=S.daily;if(d.day===day)return;d.streak=(d.day===day-1)?Math.min(d.streak+1,MISC.daily.length):1;d.day=day;const r=MISC.daily[d.streak-1];
  if(r.rewardType===1)S.gold+=r.rewardValue;else S.brains+=r.rewardValue;
  let weekly='';if(d.streak===MISC.daily.length&&MISC.weekly[0]){S.boosts[MISC.weekly[0].rewardItem]=(S.boosts[MISC.weekly[0].rewardItem]||0)+1;weekly='<br>Weekly bonus: '+esc(MISC.weekly[0].rewardItem)}
  modal('Daily Reward',[],null,(t,B)=>{MISC.daily.forEach((x,i)=>{const F2=fr('DailyReward.plist',x.rewardImage);card(B,{icon:F2?frameURL('DailyReward.plist',x.rewardImage):(x.rewardType===1?goldI():brainI()),name:'Day '+(i+1),info:x.rewardType===1?x.rewardValue+' gold':x.rewardValue+' brains',badge:i===d.streak-1?'TODAY':i<d.streak-1?'✓':null})});tip(B,'Come back every day for bigger rewards!'+weekly)});sfx('earn.wav');hud();dirty()}
function levelUp(L){S.brains+=1;sfx('rooster.wav');
  const unlocked=[...CROPS.filter(c=>c.level===L&&!c.seasonal).map(c=>c.name),...ZOMB.filter(z=>z.level===L&&!z.brains&&!z.hidden).map(z=>z.name),...STAGES.filter(s=>s.level===L&&!s.hide).map(s=>s.name)];
  setTimeout(()=>{modal('Level '+L+'!',[],null,(t,B)=>{tip(B,'<b>+1 brain!</b>'+(unlocked.length?' New stuff unlocked:':''),true);for(const n of unlocked){card(B,{icon:CROPBY[n]?iu(CROPBY[n].icon):ZBY[n]?zombiePortrait(n):'',name:n,info:''})}});refreshQuests()},400)}
function openOptions(){modal('Options',[],null,(t,B)=>{B.insertAdjacentHTML('beforeend',`<div class="tip"><button class="btn" id="oSfx">${muted?'Turn sound on':'Turn sound off'}</button> <button class="btn" id="oMus">${musicOff?'Music on':'Music off'}</button> <button class="btn" id="oQuest">Quests</button> <button class="btn" id="oFull">Full screen</button></div><div class="tip">Farm size ${S.size}×${S.size} · ${S.stats.plowed||0} plots plowed · ${S.stats.harvested||0} crops harvested · ${S.stats.zombies||0} zombies raised · ${Object.values(S.stageWins).reduce((a,b)=>a+b,0)} invasions won</div><div class="tip"><button class="btn red" id="oReset">Start a new farm</button></div>`);
  $('oSfx').onclick=()=>{muted=!muted;try{localStorage.setItem('zf2mute',muted?'1':'0')}catch(e){}if(muted&&bgm){bgm.pause();bgm=null}else{const n=bgmName;bgmName='';music(n)}openOptions()};
  $('oMus').onclick=()=>{musicOff=!musicOff;try{localStorage.setItem('zf2music',musicOff?'1':'0')}catch(e){}if(musicOff&&bgm){bgm.pause();bgm=null}else{const n=bgmName;bgmName='';music(n)}openOptions()};
  $('oQuest').onclick=openQuests;$('oFull').onclick=()=>{try{document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}};
  $('oReset').onclick=()=>{if(!confirmTwice('reset','Tap again to wipe this farm and start over'))return;S=freshSave();starterFarm();save();location.reload()}})}

/* =========================================================
   INVASIONS
   ========================================================= */
let B=null;const BW=480,BH=320;let battleHover=null;
const ATK=MISC.attacks;
const EXTRA_EN=(D.extra&&D.extra.enemies)||{};
const stageKind=s=>({1:'farm',2:'city',3:'pirate',4:'ninja',5:'robot',6:'alien',7:'beach',8:'circus',9:'vg',10:'tree',11:'valentine'})[s.ID]||'farm';
const STAGE_MUSIC={farm:'farmStageBGM.mp3',city:'fightBGM.mp3',pirate:'pirateStageBGM.mp3',ninja:'ninjaStageBGM.mp3',robot:'robotStageBGM.mp3',alien:'alienStageBGM.mp3',vg:'fightBGM.mp3',beach:'fightBGM.mp3',circus:'fightBGM.mp3',tree:'fightBGM.mp3',valentine:'fightBGM.mp3'};
function stageUnlocked(s){return LEVEL>=(+s.level||0)}

/* ---------- enemy visuals ---------- */
function rigParts(rig,pred){const R=D.rigs[rig];return R?Object.keys(R.p).filter(pred):[]}
function enemyVis(key){
  if(EXTRA_EN[key])return EXTRA_EN[key];
  if(/^FarmStage/.test(key)){const m={FarmStageActorFarmhand:['farmHandBody.png','farmHandHead.png','farmHandArmF.png','footF.png','footB.png','pitchfork.png'],FarmStageActorLumberjack:['lumberjackBody.png','lumberjackHead.png','lumberjackArmF.png','lumberjackArmB.png','lumberjackFistF.png','lumberjackFootF.png','lumberjackFootB.png'],FarmStageActorBoss:['oldMcDonnellBody.png','oldMcDonnellHead.png','oldMcDonnellArmF.png','oldMcDonnellArmB.png','footF.png','footB.png']};return{type:'rig',rig:'farm',parts:m[key],scale:/Boss/.test(key)?1.15:.85}}
  if(/^AlienStage/.test(key)){const pre=/Boss/.test(key)?'boss':'minion';return{type:'rig',rig:'alien',parts:rigParts('alien',n=>n.startsWith(pre)),scale:/Boss/.test(key)?1.2:.9}}
  if(/^RobotStage/.test(key)){const pre=/BroBot/.test(key)?'broBot':/JunkBot/.test(key)?'junkBot':/BrainBot/.test(key)?'brainBot':'giantBot';return pre==='giantBot'?{type:'rig',rig:'robotEl',parts:rigParts('robotEl',n=>n.startsWith('giantBot')),scale:1}:{type:'rig',rig:'robot',parts:rigParts('robot',n=>n.startsWith(pre)),scale:.8}}
  if(/^VideoGameStage/.test(key)){const nm=/Ghost/.test(key)?'ghost':/Knight/.test(key)?'knight':/Monster/.test(key)?'monster':/Boss/.test(key)?'zedzox':'zombie';const at=nm==='zedzox'?'VideoGameBoss':'VideoGame'+nm[0].toUpperCase()+nm.slice(1);return{type:'vg',atlas:at+'.plist',pre:nm,scale:nm==='zedzox'?1.2:.85}}
  return{type:'none'}}
function drawEnemy(c,u,x,y,pose){const v=u.vis;
  if(v.type==='rig')drawParts(c,v.rig,v.items||v.parts.map(k=>({k,rel:'root',role:roleOf(k)})),null,x,y,v.scale*(u.scaleMul||1),!!v.flip,pose,null);
  else if(v.type==='vg'){const atk=pose.atk>0;const f=v.pre+'_'+(atk?'attack':'idle')+'_fr0'+(Math.floor(atk?pose.atk*4:pose.walk*1.2)%(atk?4:3))+'.png';c.save();if(pose.dead)c.globalAlpha=Math.max(0,1-pose.dead);drawFrame(c,v.atlas,f,x,y+2,.5,1,v.scale);c.restore()}
  else if(v.type==='skel')drawSkel(c,v,x,y,pose,u.scaleMul||1);
  else if(v.type==='epic')drawEpic(c,u,x,y,pose);
  else if(v.type==='frames'){const list=pose.atk>0&&v.attack?v.attack:pose.moving&&v.walk?v.walk:v.idle;const i=Math.floor((pose.atk>0?pose.atk*list.length:pose.walk*(v.speed||1)))%list.length;c.save();if(pose.dead)c.globalAlpha=Math.max(0,1-pose.dead);drawFrame(c,v.atlas,list[i],x,y,.5,1,(v.scale||1)*(u.scaleMul||1),1,v.flip);c.restore()}
  else if(v.type==='img'){const im=img(v.img);if(im){c.save();if(pose.dead)c.globalAlpha=Math.max(0,1-pose.dead);const s=(v.scale||1);c.drawImage(im,x-im.width*s/2,y-im.height*s+(v.dy||0),im.width*s,im.height*s);c.restore()}}
  else{c.fillStyle='#844';c.fillRect(x-12,y-50,24,50)}}
/* skeleton rigs (Beach/Circus/TreeWorld/Valentines): every part's source canvas is centred on frameOffset;
   'a' is the joint pixel (from top-left) it rotates around; bones chain children to parents */
function drawFrameBox(c,F,left,top,flip){const [fx,fy,w,h,ox,oy,sw,sh,rot]=F.f;c.save();if(flip){c.translate(left+sw/2,0);c.scale(-1,1);c.translate(-(left+sw/2),0)}
  const l=left+(sw-w)/2+ox,t=top+(sh-h)/2-oy;if(rot){c.translate(l+w/2,t+h/2);c.rotate(-Math.PI/2);c.drawImage(F.im,fx,fy,h,w,-h/2,-w/2,h,w)}else c.drawImage(F.im,fx,fy,w,h,l,t,w,h);c.restore()}
function skelAngle(tag,pose){const ph=pose.walk||0,atk=pose.atk||0,mv=pose.moving,sw=Math.sin(ph);
  switch(tag){case 2:return (mv?sw*15:Math.sin(ph*.5)*3)-Math.sin(atk*Math.PI)*55;case 3:return mv?-sw*15:0;case 8:return -Math.sin(atk*Math.PI)*30;case 4:return mv?sw*18:0;case 7:return mv?-sw*18:0;case 1:return Math.sin(ph*.7)*3+Math.sin(atk*Math.PI)*-6;case 10:return Math.sin(ph*1.3)*6;default:return 0}}
function drawSkel(c,v,x,y,pose,sm){const parts=v.parts;const byF={};for(const p of parts)byF[p.f]=p;const parent={};for(const [pa,ch] of v.bones||[])parent[ch]=pa;
  const ph=pose.walk||0,bob=pose.moving?Math.abs(Math.sin(ph))*2:0;
  const st={},busy={};const solve=p=>{if(st[p.f])return st[p.f];if(busy[p.f])return null;busy[p.f]=1;const F=fr(v.atlas,p.f);if(!F)return null;const sw=F.f[6],sh=F.f[7];const a=p.a||[sw/2,sh/2];
    let cx=v.fo[0]+p.off[0],cy=v.fo[1]+p.off[1]+bob;let px=cx+(a[0]-sw/2),py=cy+(sh/2-a[1]);let ang=skelAngle(p.tag,pose);
    const pa=parent[p.f]&&parent[p.f]!==p.f&&byF[parent[p.f]]?solve(byF[parent[p.f]]):null;
    if(pa&&pa.ang){const r=-pa.ang*Math.PI/180;const dx=px-pa.px,dy=py-pa.py;px=pa.px+dx*Math.cos(r)-dy*Math.sin(r);py=pa.py+dx*Math.sin(r)+dy*Math.cos(r);ang+=pa.ang}
    return st[p.f]={F,sw,sh,a,px,py,ang}};
  c.save();c.translate(x,y);const s=(v.scale||1)*sm;c.scale(v.flip?-s:s,s);if(pose.dead){c.globalAlpha*=Math.max(0,1-pose.dead);c.rotate(Math.min(1,pose.dead)*1.1)}
  if(pose.atk>0)c.translate(-Math.sin(pose.atk*Math.PI)*6,0);
  for(const p of parts.slice().sort((a,b)=>(a.z||0)-(b.z||0))){const q=solve(p);if(!q||!q.F.im)continue;c.save();c.translate(q.px,-q.py);if(q.ang)c.rotate(q.ang*Math.PI/180);drawFrameBox(c,q.F,-q.a[0],-q.a[1],p.flip);c.restore()}
  c.restore()}

/* ---------- invasion menu ---------- */
function openInvade(){LEVEL=levelOf(S.xp);sfx('menuOpen.wav',.4);modal('Invasions',[],null,(t,B2)=>{const now=Date.now();
  if(S.army.length<MIN_INVADE)tip(B2,`You need at least ${MIN_INVADE} zombies to invade (you have ${S.army.length}). Up to 16 fight at once.`,true);
  for(const s of STAGES){const lvl=+s.level||0,lock=LEVEL<lvl;const sl=S.stageLv[s.ID]||0;const cd=(S.stageCD[s.ID]||0)-now;const bg=s.levelAssets[0].sprite;
    const e=document.createElement('div');e.className='stage';e.style.opacity=lock?.6:1;
    e.innerHTML=`<img class="sb" src="${esc(iu(bg))}" alt=""><img src="${esc(iu(s.bossHeadPortrait))}" alt="" style="height:58px"><div class="sinfo"><b>${esc(s.name)}</b>Boss: ${esc(s.bossName)} · Recommended level ${esc(s.reccomendedLevel)} · ${esc(s.xp)} XP<br><span class="stars">${'★'.repeat(Math.min(sl,6))}${'☆'.repeat(Math.max(0,6-sl))}</span> Difficulty ${sl+1} · Won ${S.stageWins[s.ID]||0}×<br>${esc(String(s.introText||'').replace(/\\n|\n/g,' ').slice(0,220))}</div>`;
    const btn=document.createElement('button');btn.className='btn red';
    if(lock){btn.textContent='Level '+lvl;btn.disabled=true}
    else if(cd>0){btn.textContent=S.boosts['Invasion Voucher']?'Use Voucher':'Wait '+fmtTime(cd/1000);btn.disabled=!S.boosts['Invasion Voucher'];btn.onclick=()=>{S.boosts['Invasion Voucher']--;S.stageCD[s.ID]=0;dirty();openInvade()}}
    else{btn.textContent='Invade!';btn.disabled=S.army.length<MIN_INVADE;btn.onclick=()=>{closeModal();preloadStage(s,()=>startBattle(s))}}
    e.appendChild(btn);B2.appendChild(e)}
  epicSection(B2)})}
function preloadStage(s,cb){const kind=stageKind(s);const L=new Set(s.levelAssets.map(a=>a.sprite));L.add('ZombieSheet.png');
  for(const z of S.army.slice(0,16)){const d=zDef(z.name);if(d.rig)L.add(D.rigs[d.rig].img)}
  const keys=[...(s.enemies||[]).map(e=>e.enemy),s.boss,...((s.stageSettings||[]).flatMap(x=>[...(x.enemyKeys||[]),...(x.enemies||[]).map(e=>e.enemy),x.bossKey]))].filter(Boolean);
  for(const k of keys){const v=enemyVis(k);if(v.rig)L.add(D.rigs[v.rig].img);if(v.atlas&&D.atlases[v.atlas])L.add(D.atlases[v.atlas].img);if(v.img)L.add(v.img);const st=UNITS[k];if(st&&st.bossActions)for(const a of st.bossActions)if(a.sprite)L.add(a.sprite)}
  for(const a of s.stageActors||[])if(a.spriteFile)L.add(a.spriteFile);
  for(const k in s.obstacleActors||{}){const o=s.obstacleActors[k];if(o.animationSheet)L.add(o.animationSheet)}
  toast('Loading '+esc(s.name)+'…',1500);preload([...L].filter(Boolean),cb)}

/* ---------- start ---------- */
function startBattle(stage){const kind=stageKind(stage);const lv=S.stageLv[stage.ID]||0;let cfg={kind};
  const SS=stage.stageSettings;
  if(SS&&SS.length){const ss=SS[Math.min(SS.length>1?lv+1:0,SS.length-1)];cfg.list=ss.enemyKeys?ss.enemyKeys.slice():[];if(!ss.enemyKeys){const pop=(ss.population||8)+(SS.length>1?0:lv*2);for(let i=0;i<pop;i++)cfg.list.push(wpick(ss.enemies).enemy)}
    cfg.boss=ss.bossKey||SS.find(x=>x.bossKey)?.bossKey||stage.boss;cfg.throwSpeed=ss.throwSpeed||stage.throwSpeed||2;cfg.noThrow=!!ss.throwingDisabled;cfg.hpMul=SS.length>1?1:1+lv*.25;cfg.noActors=!!ss.stageActorsDisabled}
  else{const pop=(stage.population||6)+lv*2;cfg.list=[];for(let i=0;i<pop;i++)cfg.list.push(wpick(stage.enemies).enemy);cfg.boss=stage.boss;cfg.throwSpeed=Math.max(.6,stage.throwSpeed||2);cfg.hpMul=1+lv*.25;
    if(stage.randomBoss){cfg.boss=pick(stage.enemies).enemy;cfg.list=cfg.list.slice(0,Math.max(1,stage.population||2))}}
  if(stage.initialSpawnClass&&!/Obstacle/.test(stage.initialSpawnClass))cfg.list.unshift(stage.initialSpawnClass);
  const conc=(S.boosts.Concentration||0)>0;if(conc)S.boosts.Concentration--;
  const dice=(S.boosts['Golden Dice']||0)>0;if(dice)S.boosts['Golden Dice']--;
  B={stage,kind,lv,cfg,t:0,zs:[],es:[],proj:[],fx:[],drops:[],actors:[],obst:[],queue:S.army.slice(0,16),spawnT:0,eSpawnT:1.5,gold:0,over:null,boss:null,dice,conc,dead:[],grabbed:[],obstT:stage.obstacleSpawnTimer||0,hits:0};
  scene='battle';closeModal();$('tools').style.display='none';$('hud').style.display='none';$('seedbar').style.display='none';$('battlebar').style.display='flex';$('retreat').textContent='Retreat';
  music(STAGE_MUSIC[kind]);sfx('charge.wav');
  const bp=stage.bossPosition?pt(stage.bossPosition):null;
  if(cfg.boss){B.boss=mkEnemy(cfg.boss,true);B.boss.x=bp?bp[0]:(kind==='farm'?445:440);B.boss.y=bp?bp[1]:22;B.boss.home=bp;B.boss.state='wait';B.es.push(B.boss)}
  if(!cfg.noActors)for(const a of stage.stageActors||[])B.actors.push(mkActor(a));
  if(stage.initialSpawnClass&&/Obstacle/.test(stage.initialSpawnClass))spawnObstacle();
  renderAbilities()}
function mkEnemy(key,isBoss){const st=UNITS[key]||UNITS.genericStageActor;const hpm=B.cfg.hpMul||1;const hp=st.con*10*hpm;const ep=B.stage.enemyPosition?pt(B.stage.enemyPosition):null;
  const sp=B.stage.enemySpawnPosition?pt(B.stage.enemySpawnPosition):[585,20];
  return{key,boss:isBoss,vis:enemyVis(key),hp,max:hp,str:+st.str,dex:+st.dex||1,x:sp[0]+rnd(0,30),y:clamp(sp[1]+rnd(-6,22),2,60),holdX:ep?ep[0]+rnd(-20,20):null,ph:Math.random()*6,atkT:rnd(.5,1.5),atk:0,state:'walk',hurt:0,attacks:st.attacks||[{name:'ZombieBite',frequency:1}],actions:st.bossActions||null,throwT:rnd(2,4),gold:!!st.standardGoldLoot,stun:0}}
function mkBZombie(z){const st=zStats(z);const hp=st.con*10;return{z,name:z.name,hp,max:hp,str:st.str,dex:st.dex,focus:B.conc?100:st.focus,x:-30-rnd(0,20),y:rnd(8,46),ph:Math.random()*6,atkT:.4,atk:0,state:'walk',hurt:0,attacks:(zDef(z.name).stats?null:null)||(UNITS[zDef(z.name).unit]||{}).attacks||[{name:'ZombieBite',frequency:1}],stun:0}}
function mkActor(a){const pts=String(a.pointSet||'').split(':').filter(Boolean).map(pt);const sp=pt(a.spawnPoint||'{580,25}');return{a,x:sp[0],y:sp[1],pts,pi:0,wait:+String(a.spawnState||'').split('_')[1]||rnd(2,6),speed:(+a.walkingSpeed||2)*30,img:a.spriteFile,grab:a.collisionAction==='grabZombie',carrying:null}}
function spawnObstacle(){const st=B.stage;const ob=st.obstacleActors||{};const key=Object.keys(ob)[0];if(!key)return;const o=ob[key];const ep=st.enemyPosition?pt(st.enemyPosition):[420,5];
  B.obst.push({key,o,x:ep[0]-60-rnd(0,120),y:ep[1]+rnd(0,20),hp:100,max:100,t:0,hurt:0})}

/* ---------- update ---------- */
function nearest(u,list,maxd=1e9){let b=null,bd=maxd;for(const e of list){if(e.state==='dead'||e.state==='wait'||e.state==='grabbed')continue;const d=Math.abs(e.x-u.x);if(d<bd){bd=d;b=e}}return[b,bd]}
function attackDef(u){const a=wpick(u.attacks);return Object.assign({damageTiming:.75,sfxTiming:.75},ATK[a.name]||{},{name:a.name})}
function updateBattle(dt){const b=B;if(!b)return;b.t+=dt;if(b.over){b.overT+=dt;return}
  if(b.kind==='epic'){const bo=b.boss;bo.enter=Math.min(1,(bo.enter||0)+dt/((b.epic.enterAnimation&&b.epic.enterAnimation.duration)||1));b.timeLeft-=dt;if(b.timeLeft<=0&&bo.hp>0){bo.fleeing=1;epicState(b.epic).hp=Math.max(1,bo.hp);endBattle(false);return}if(bo.enter<1)return}
  abilTick(dt);b.spawnT-=dt;if(b.queue.length&&b.spawnT<=0){b.zs.push(abilSpawn(mkBZombie(b.queue.shift())));b.spawnT=.7}
  b.eSpawnT-=dt;const alive=b.es.filter(e=>!e.boss&&e.state!=='dead').length;if(b.cfg.list.length&&b.eSpawnT<=0&&alive<5){b.es.push(mkEnemy(b.cfg.list.shift(),false));b.eSpawnT=rnd(1.6,3)}
  if(b.boss&&!b.cfg.list.length&&!alive&&b.boss.state==='wait'){b.boss.state='walk';if(b.boss.home)b.boss.drop=1;toast(esc(b.stage.bossName)+' is coming!',1500);sfx('charge.wav')}
  if(!b.boss&&!b.cfg.list.length&&!alive&&b.t>3)endBattle(true);
  // obstacles
  if(b.stage.obstacleSpawnTimer&&!b.over){b.obstT-=dt;if(b.obstT<=0&&b.obst.filter(o=>o.hp>0).length<(b.stage.obstacleLimit||1)){spawnObstacle();b.obstT=b.stage.obstacleSpawnTimer}}
  // throwers
  for(const th of b.es){if(!th.actions||th.state==='dead'||th.state==='grabbed'||b.cfg.noThrow)continue;if(!th.boss&&!th.actions)continue;th.throwT-=dt;if(th.throwT>0)continue;
    th.throwT=(th.boss?b.cfg.throwSpeed:4)*rnd(.9,1.3)+(th.boss?1:2);const tz=b.zs.filter(z=>z.state!=='dead'&&z.state!=='grabbed');if(!tz.length)continue;const a=wpick(th.actions);const tgt=pick(tz);
    const dmgMul=b.stage.throwModifierDamage?b.stage.throwModifierDamage*10:1;
    if(a.name==='throw'&&a.sprite){b.proj.push({img:a.sprite,size:a.spriteSize||40,dmg:(+a.damage||0)*dmgMul,heal:+a.damage===0,x0:th.x-10,y0:th.y+(th.home?0:60),tx:tgt.x,ty:tgt.y+20,t:0,dur:1.6,tgt});sfx('throw.wav',.5)}
    else if(a.name==='summonBoss'){if(b.es.filter(e=>!e.boss&&e.state!=='dead').length<4)b.es.push(Object.assign(mkEnemy((b.stage.enemies||[{enemy:'AlienStageActorMinion'}])[0].enemy,false),{x:th.x,y:20}));sfx('teleport.wav',.5)}
    else if(a.name==='turnZombie'){tgt.state='dead';tgt.dead=0;tgt.turned=1;b.es.push(Object.assign(mkEnemy('VideoGameStageZombieActor',false),{x:tgt.x,y:tgt.y,hp:200,max:200}));b.fx.push({t:0,x:tgt.x,y:tgt.y,kind:'zap',from:[th.x,th.y+40],col:'200,80,255'});sfx('teleport.wav',.6);floatB('Turned!',tgt.x,tgt.y+80,'#d58cff')}
    else if(a.hp){th.hp=Math.min(th.max,th.hp+(+a.hp)*10);floatB('+'+a.hp*10,th.x,th.y+90,'#7f7')}
    else{const dm=(th.str||5)*8;tgt.hp-=dm;tgt.hurt=.3;b.fx.push({t:0,x:tgt.x,y:tgt.y,kind:'zap',from:[th.x,th.y+60],col:b.kind==='vg'?'255,140,40':'120,255,120'});sfx(b.kind==='alien'?'alienLaser.wav':'thud.wav',.5);floatB('-'+Math.round(dm),tgt.x,tgt.y+70,'#ff8060')}}
  for(let i=b.proj.length-1;i>=0;i--){const p=b.proj[i];p.t+=dt;if(p.t>=p.dur){b.proj.splice(i,1);const z=p.tgt.state!=='dead'?p.tgt:nearest({x:p.tx},b.zs)[0];if(z&&Math.abs(z.x-p.tx)<40){if(p.heal){}else{p.dmg=abilDefend(z,p.dmg);z.hp-=p.dmg;z.hurt=.3;b.hits++;floatB('-'+Math.round(p.dmg),z.x,z.y+70,'#ff8060');sfx('splat.wav',.5)}}else sfx('thud.wav',.3)}}
  // stage actors
  for(const a of b.actors){if(a.wait>0){a.wait-=dt;continue}const tgt=a.pts[a.pi%a.pts.length]||[-100,25];const dx=tgt[0]-a.x;if(Math.abs(dx)<4){a.pi++;a.wait=rnd(4,9);if(a.carrying){a.carrying=null}a.x=tgt[0];continue}a.x+=Math.sign(dx)*a.speed*dt;
    if(a.grab&&!a.carrying&&dx<0){for(const z of b.zs)if(z.state==='walk'&&Math.abs(z.x-a.x)<20&&Math.random()<.02){z.state='grabbed';a.carrying=z;b.grabbed.push(z);sfx('flail.wav');floatB('Grabbed!',z.x,z.y+80,'#ffd36b');break}}
    if(a.carrying){a.carrying.x=a.x;a.carrying.y=a.y+10}}
  // obstacles block zombies
  for(const o of b.obst){o.t+=dt;o.hurt=Math.max(0,o.hurt-dt)}
  // zombies
  for(const z of b.zs){if(z.state==='dead'){z.dead=(z.dead||0)+dt;continue}if(z.state==='grabbed')continue;z.hurt=Math.max(0,z.hurt-dt);
    if(z.hp<=0){z.state='dead';z.dead=0;b.dead.push(z);sfx('poof.wav',.5);continue}
    if(z.stun>0){z.stun-=dt;continue}
    if(z.distract>0){z.distract-=dt;z.ph+=dt*2;z.moving=false;continue}
    const ob=b.obst.find(o=>o.hp>0&&o.x>z.x&&o.x-z.x<30);
    const [e,d]=nearest(z,b.es);const reach=34+(e&&e.boss?14:0);
    if(ob){z.moving=false;z.atkT-=dt;if(z.atkT<=0){z.atkT=2.4/Math.sqrt(z.dex);z.atk=.001;z.cur=attackDef(z);z.target=ob}}
    else if(e&&d<reach&&e.x>z.x-10){z.moving=false;z.atkT-=dt*abilSpeed(z);if(z.atkT<=0){z.atkT=2.4/Math.sqrt(z.dex);z.atk=.001;z.cur=attackDef(z);z.target=e}}
    else{if(z.focus<100&&Math.random()<dt*.03*(100-z.focus)/50){z.distract=rnd(1,2);continue}const zap=b.stage.zombieAttackPosition?pt(b.stage.zombieAttackPosition)[0]:600;if(z.x<zap||!e){z.x+=(18+z.dex*5)*dt*abilSpeed(z)*((z.cur&&z.cur.speedMultiplier)||1);z.moving=true;z.ph+=dt*(6+z.dex)}else z.moving=false}
    if(z.atk>0){const cur=z.cur||{};z.atk+=dt*2.6*(cur.speedMultiplier||1)/2+dt*1.3;if(z.atk>=(cur.damageTiming||.75)&&!z.hit){z.hit=1;const tgt=z.target;let dm=Math.round(z.str*10*rnd(.8,1.2)*(cur.damageMultiplier||1)*abilAtkMul(z));
        if(cur.zombieAOE){for(const e2 of b.es)if(e2.state!=='dead'&&e2.state!=='wait'&&Math.abs(e2.x-z.x)<80&&(cur.hitBoss||!e2.boss)){e2.hp-=dm;e2.hurt=.3;if(cur.stun)e2.stun=+cur.stunTimer||2;floatB(dm,e2.x,e2.y+70,'#fff')}b.fx.push({t:0,x:z.x,y:z.y,kind:'boom'});z.hp=0}
        else if(tgt&&tgt.hp>0&&Math.abs(tgt.x-z.x)<70){if(tgt.str!=null)dm+=abilOnHit(z,tgt,dm);tgt.hp-=dm;tgt.hurt=.25;floatB(dm,tgt.x,tgt.y+70,'#fff');if(cur.knockBack&&!tgt.boss)tgt.x+=20}
        sfx(cur.sfxID||pick(['bite.wav','punch.wav']),.45)}if(z.atk>=1){z.atk=0;z.hit=0}}}
  // enemies
  for(const e of b.es){if(e.state==='dead'){e.dead=(e.dead||0)+dt;continue}e.hurt=Math.max(0,e.hurt-dt);
    if(e.hp<=0){e.state='dead';e.dead=0;sfx('poof.wav',.5);if(e.gold||e.boss)dropGold(e);if(e.boss)endBattle(true);continue}
    if(e.state==='wait'){e.ph+=dt*2;continue}
    if(e.stun>0){e.stun-=dt;continue}
    if(e.drop){e.y=Math.max(22,e.y-160*dt);if(e.y<=22)e.drop=0;continue}
    const [z,d]=nearest(e,b.zs);const reach=e.boss?46:34;
    if(z&&d<reach){e.moving=false;e.atkT-=dt;if(e.atkT<=0){e.atkT=2.6/Math.sqrt(e.dex);e.atk=.001;e.cur=attackDef(e)}}
    else if(e.holdX!=null&&e.x<=e.holdX){e.moving=false;e.ph+=dt*2}
    else if(e.x>(e.boss?60:-20)){e.x-=(e.boss?22:26)*dt;e.moving=true;e.ph+=dt*6}
    if(e.atk>0){const cur=e.cur||{};e.atk+=dt*2.6;if(e.atk>=(cur.damageTiming||.75)&&!e.hit){e.hit=1;const [z2,d2]=nearest(e,b.zs);if(z2&&d2<70){const dm=abilDefend(z2,Math.round(e.str*10*rnd(.8,1.2)*(cur.damageMultiplier||1)));z2.hp-=dm;z2.hurt=.25;b.hits++;floatB('-'+dm,z2.x,z2.y+70,'#ff8060');if(cur.knockBack)z2.x-=20;if(cur.stun)z2.stun=+cur.stunTimer||1.5;sfx(cur.sfxID||'punch.wav',.45)}}if(e.atk>=1){e.atk=0;e.hit=0}}}
  // drops auto-collect
  for(let i=b.drops.length-1;i>=0;i--){const d=b.drops[i];d.t+=dt;if(d.t>4){collectDrop(i)}}
  if(!b.queue.length&&b.zs.length&&b.zs.every(z=>z.state==='dead'||z.state==='grabbed'))endBattle(false);
  const nz=b.zs.filter(z=>z.state!=='dead'&&z.state!=='grabbed').length+b.queue.length,ne=b.es.filter(e=>e.state!=='dead').length+b.cfg.list.length;
  $('bInfo').innerHTML=(b.kind==='epic'?`⏱ ${Math.ceil(b.timeLeft)}s · Boss ${fmt(Math.max(0,b.boss.hp))}/${fmt(b.boss.max)} · `:'')+`<img src="${esc(iu(b.stage.bossHeadPortrait))}" alt="" style="height:30px"> ${esc(b.stage.bossName)} · Zombies ${nz} · Enemies ${ne} · <img src="${goldI()}" alt="" style="height:20px">${b.gold}`}
function recLv(){return (+(B.stage.reccomendedLevel||B.stage.recommendedLevel||5))+(B.lv||0)}
// gold & brain loot ported from ZFInvasionLoot in the original binary
function dropGold(e){const coef=MISC.params.goldDistributionLevelCoefficient||2.3;const pop=(B.cfg.list||[]).length+1;
  const base=Math.max(1,Math.round(recLv()*100*coef/pop));
  if(!e.boss){B.drops.push({x:e.x,y:e.y+20,vy:60,g:base,t:0,kind:'gold'});return}
  const p=MISC.params.brainDropRateInvasion;const d=Math.min(10,Math.abs(recLv()-LEVEL))/10;let r=Math.random()*100,amt=0;
  if(p)for(let i=p.brainAmountIncrements.length-1;i>0;i--){const ch=p.brainDropChancesUpperLimit[i]+(p.brainDropChancesLowerLimit[i]-p.brainDropChancesUpperLimit[i])*d;if(r<ch){amt=p.brainAmountIncrements[i];break}r-=ch}
  if(amt)B.drops.push({x:e.x+10,y:e.y+20,vy:70,t:0,kind:'brain',n:amt});else B.drops.push({x:e.x,y:e.y+20,vy:60,g:base*3,t:0,kind:'gold'})}
function collectDrop(i){const d=B.drops[i];B.drops.splice(i,1);if(d.kind==='gold'){B.gold+=d.g;floatB('+'+d.g,d.x,d.y+30,'#ffe36b');sfx('earn.wav',.25)}else{const n=d.n||1;S.brains+=n;floatB('+'+n+' brain'+(n>1?'s':'')+'!',d.x,d.y+30,'#ff9fd0');sfx('brainRegular.wav',.6)}}
const bfloats=[];function floatB(t,x,y,col){bfloats.push({txt:String(t),x,y,col,t:0})}
function endBattle(win){const b=B;if(!b||b.over)return;b.over=win?'win':'lose';b.overT=0;b.reward=null;for(let i=b.drops.length-1;i>=0;i--)collectDrop(i);
  const st=b.stage;
  if(b.kind==='epic')return endEpic(win);
  if(win){music('winBGM.mp3');const lv=b.lv;let loot=st.loot[Math.min(lv,st.loot.length-1)]||[];if(b.dice)loot=st.loot[Math.min(lv+1,st.loot.length-1)]||loot;const item=loot.length?pick(loot):'Bonus Gold';
    let msg='';if(item==='Bonus Gold'){const g=200*(lv+1);b.gold+=g;msg=`Bonus Gold: +${g}`}else msg=grant(item);
    if(st.reward)b.gold+=+st.reward;
    S.gold+=b.gold;S.stageLv[st.ID]=Math.min(6,lv+1);S.stageWins[st.ID]=(S.stageWins[st.ID]||0)+1;if(+st.ID>=1&&+st.ID<=4){const ab=unlockAbility(+st.ID);if(ab)setTimeout(()=>toast(`<img src="${iu(ab.ic)}" alt="" style="width:48px;vertical-align:middle"> Unlocked a new ${esc(ab.z)} ability: <b>${esc(ab.n)}</b>!`,5000),1800)}const xp=Math.round((+st.xp||100)*(1+lv*.1));addXP(xp);b.reward={item,msg,xp};
    qEvent('kInvasionSuccessfulNotification',st.name,1);qEvent('kLootItemWonNotification',item,1);if(!b.hits)qEvent('kInvasionPerfectGameNotification',st.name,1);sfx('earn.wav')}
  else{music('loseBGM.mp3');S.gold+=b.gold}
  S.stageCD[st.ID]=Date.now()+invasionWait()*(win?1:.5);
  dirty();hud()}
function leaveBattle(){const b=B;B=null;scene='farm';$('tools').style.display='flex';$('hud').style.display='flex';$('battlebar').style.display='none';updateSeedbar();music('dayFarmBGM.mp3');hud();
  if(b&&b.dead.length)openRevive(b.dead.map(z=>z.z))}
$('retreat').onclick=()=>{if(!B)return;if(B.over){leaveBattle();return}endBattle(false)};
function openRevive(list){list=list.filter(z=>S.army.includes(z));if(!list.length)return;const cost=z=>Math.max(1,zStats(z).tier);
  const draw=()=>modal('Fallen Zombies',[],null,(t,B2)=>{tip(B2,'These zombies fell in battle. Revive them with brains, or let them rest in peace.',true);
    for(const z of list.slice())zCard(B2,z,{extra:`<br><b>Revive: ${cost(z)} brain${cost(z)>1?'s':''}</b>`,onclick:()=>{if(!pay(cost(z),true))return;list.splice(list.indexOf(z),1);sfx('resurrect.wav');dirty();list.length?draw():closeModal()}});
    const row=document.createElement('div');row.className='tip';row.innerHTML='<button class="btn red" id="rip">Let them rest (they leave yer army)</button>';B2.appendChild(row);
    $('rip').onclick=()=>{for(const z of list){const i=S.army.indexOf(z);if(i>=0)S.army.splice(i,1)}list.length=0;hud();dirty();closeModal()}});draw()}

/* ---------- render ---------- */
function bScale(){return Math.min(W/BW,H/BH)}
function renderBattle(dt){const b=B;const s=bScale();const ox=(W-BW*s)/2,oy=(H-BH*s)/2;
  ctx.setTransform(DPR,0,0,DPR,0,0);ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
  ctx.setTransform(DPR*s,0,0,DPR*s,DPR*ox,DPR*oy);ctx.save();ctx.beginPath();ctx.rect(0,0,BW,BH);ctx.clip();
  const assets=b.stage.levelAssets.slice().sort((a,c)=>(+a.z)-(+c.z));
  const drawAsset=a=>{const im=img(a.sprite);if(!im)return;const [ax,ay]=pt(a.anchor),[px,py]=pt(a.position);let x=px-ax*im.width;const y=BH-py-(1-ay)*im.height;if(a.isScrolling){x=((x+b.t*(+a.speed||0))%im.width)}ctx.drawImage(im,x,y);if(a.isScrolling)ctx.drawImage(im,x+im.width,y)};
  for(const a of assets)if(+a.z<5)drawAsset(a);
  for(const a of b.actors){const im=img(a.img);if(im&&a.img.endsWith('.png')&&!/CircusStage\.png|animatedBackground/.test(a.img)){ctx.save();if(a.pts.length&&a.pts[a.pi%a.pts.length][0]>a.x){ctx.translate(a.x,0);ctx.scale(-1,1);ctx.translate(-a.x,0)}ctx.drawImage(im,a.x-im.width/2,BH-a.y-im.height);ctx.restore()}}
  for(const a of assets)if(+a.z>=5&&+a.z<50)drawAsset(a);
  for(const o of b.obst){if(o.hp<=0)continue;const fl=o.o.animationFrames;drawFrame(ctx,o.o.animationFrameList,fl[Math.floor(o.t/(o.o.animationSpeed||.15))%fl.length],o.x,BH-o.y,.5,1,.8)}
  const units=[...b.zs.map(u=>({u,z:true})),...b.es.map(u=>({u,z:false}))].sort((p,q)=>q.u.y-p.u.y);
  for(const {u,z} of units){const sx=u.x,sy=BH-u.y;if(u.state==='dead'&&u.dead>1)continue;if(u.state==='grabbed'&&!b.actors.some(a=>a.carrying===u))continue;
    if(!(u.home&&u.state==='wait')){ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(sx,BH-Math.min(u.y,60),18,5,0,0,7);ctx.fill()}
    const pose={walk:u.ph,moving:u.moving,atk:u.atk,dead:u.state==='dead'?u.dead:0};
    ctx.save();if(u.hurt>0)ctx.filter='brightness(1.8)';
    if(z){drawZombie(ctx,u.z,sx,sy,.9,true,pose);if(u.distract>0){ctx.font='18px Coop';ctx.fillStyle='#fff';ctx.fillText('?',sx-4,sy-80)}}
    else drawEnemy(ctx,u,sx,sy,pose);
    ctx.restore();
    if(u.stun>0){ctx.font='14px Coop';ctx.fillStyle='#ffe36b';ctx.fillText('✦',sx-6,sy-90)}
    if(u.state!=='dead'&&u.state!=='wait'&&u.state!=='grabbed'){const w=u.boss?60:32;const hy=sy-(u.boss?150:95);ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(sx-w/2,hy,w,5);ctx.fillStyle=z?'#7be04a':'#e04a3a';ctx.fillRect(sx-w/2,hy,w*Math.max(0,u.hp/u.max),5)}}
  for(const o of b.obst){if(o.hp<=0)continue;const sy=BH-o.y;ctx.fillStyle='rgba(0,0,0,.6)';ctx.fillRect(o.x-16,sy-70,32,4);ctx.fillStyle='#e0a23a';ctx.fillRect(o.x-16,sy-70,32*o.hp/o.max,4)}
  for(const a of assets)if(+a.z>=50)drawAsset(a);
  for(const d of b.drops){const yy=BH-d.y;const bob=Math.sin(d.t*6)*3;if(d.kind==='gold'){const g=img('gold.png');if(g)ctx.drawImage(g,d.x-9,yy-18+bob,18,18);else{ctx.fillStyle='#ffd23a';ctx.beginPath();ctx.arc(d.x,yy-9+bob,8,0,7);ctx.fill()}}else{const g=img('icon_brain.png');if(g)ctx.drawImage(g,d.x-12,yy-24+bob,24,24)}}
  for(const p of b.proj){const k=p.t/p.dur;const x=p.x0+(p.tx-p.x0)*k,y=(p.y0+(p.ty-p.y0)*k)+Math.sin(k*Math.PI)*90;p.sx=x;p.sy=BH-y;const im=img(p.img);if(im){const sz=p.size*.8;ctx.save();ctx.translate(p.sx,p.sy);ctx.rotate(p.t*8);ctx.drawImage(im,-sz/2,-sz/2,sz,sz);ctx.restore()}
    ctx.strokeStyle='rgba(255,255,120,'+(.5+.5*Math.sin(b.t*20))+')';ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.sx,p.sy,p.size*.5,0,7);ctx.stroke()}
  for(let i=b.fx.length-1;i>=0;i--){const f=b.fx[i];f.t+=dt;if(f.t>.5){b.fx.splice(i,1);continue}
    if(f.kind==='zap'){ctx.strokeStyle=`rgba(${f.col||'120,255,120'},${1-f.t/.5})`;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(f.from[0],BH-f.from[1]);ctx.lineTo(f.x,BH-f.y-30);ctx.stroke()}
    if(f.kind==='boom'){ctx.fillStyle=`rgba(255,${140+f.t*200|0},40,${1-f.t*2})`;ctx.beginPath();ctx.arc(f.x,BH-f.y-30,20+f.t*120,0,7);ctx.fill()}}
  for(let i=bfloats.length-1;i>=0;i--){const f=bfloats[i];f.t+=dt;if(f.t>1){bfloats.splice(i,1);continue}ctx.globalAlpha=1-f.t;ctx.font='14px Coop,Arial';ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.strokeText(f.txt,f.x,BH-f.y-f.t*25);ctx.fillStyle=f.col;ctx.fillText(f.txt,f.x,BH-f.y-f.t*25);ctx.globalAlpha=1}
  if(b.t<2.5){ctx.globalAlpha=Math.min(1,(2.5-b.t));ctx.font='30px Coop';ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='#000';ctx.strokeText('INVADE!',BW/2,120);ctx.fillStyle='#ffe36b';ctx.fillText('INVADE!',BW/2,120);ctx.font='13px Coop';ctx.strokeText('Tap thrown objects and dropped gold!',BW/2,145);ctx.fillStyle='#fff';ctx.fillText('Tap thrown objects and dropped gold!',BW/2,145);ctx.globalAlpha=1}
  if(b.over){const k=Math.min(1,b.overT*2);ctx.fillStyle='rgba(0,0,0,'+.55*k+')';ctx.fillRect(0,0,BW,BH);ctx.globalAlpha=k;
    if(b.over==='win'){const im=img('sunburst_rays.png');if(im){ctx.save();ctx.translate(BW/2,120);ctx.rotate(b.overT*.3);ctx.globalAlpha=k*.5;ctx.drawImage(im,-150,-150,300,300);ctx.restore();ctx.globalAlpha=k}}
    ctx.textAlign='center';ctx.font='34px Coop';ctx.lineWidth=6;ctx.strokeStyle='#000';const T=b.over==='win'?'VICTORY!':'DEFEATED';ctx.strokeText(T,BW/2,90);ctx.fillStyle=b.over==='win'?'#ffe36b':'#ff6a50';ctx.fillText(T,BW/2,90);
    ctx.font='13px Arial';ctx.fillStyle='#fff';wrap(ctx,String(b.over==='win'?b.stage.invasionSuccessText||'':b.stage.invasionFailedText||'').replace(/\\n/g,' '),BW/2,116,400,16);
    ctx.font='16px Coop';if(b.over==='win'){ctx.fillText('+'+b.gold+' gold   +'+b.reward.xp+' XP',BW/2,190);ctx.fillText('Loot: '+b.reward.msg,BW/2,214)}else ctx.fillText('+'+b.gold+' gold',BW/2,190);
    if(b.dead.length){ctx.font='13px Coop';ctx.fillStyle='#ffb0a0';ctx.fillText(b.dead.length+' zombie'+(b.dead.length>1?'s':'')+' fell — you can revive them on the farm',BW/2,236)}
    if(b.reward&&DECBY[b.reward.item])decorDraw(ctx,DECBY[b.reward.item],BW/2,296,1,.7,true);
    ctx.font='13px Coop';ctx.fillStyle='#ddd';ctx.fillText('Tap to return to yer farm',BW/2,306);ctx.globalAlpha=1;$('retreat').textContent='Back to farm'}
  ctx.restore()}
function wrap(c,t,x,y,mw,lh){const ws=t.split(' ');let line='';for(const w of ws){if(c.measureText(line+w).width>mw){c.fillText(line,x,y);y+=lh;line=''}line+=w+' '}c.fillText(line,x,y)}
function battleTap(sx,sy){const b=B;if(!b)return;if(b.over){if(b.overT>.6)leaveBattle();return}const s=bScale();const ox=(W-BW*s)/2,oy=(H-BH*s)/2;const x=(sx-ox)/s,y=(sy-oy)/s;
  for(let i=b.proj.length-1;i>=0;i--){const p=b.proj[i];if(p.sx!=null&&Math.hypot(p.sx-x,p.sy-y)<p.size*.6+14){b.proj.splice(i,1);sfx('block.wav',.6);floatB('Blocked!',p.sx,BH-p.sy,'#fff');return}}
  for(let i=b.drops.length-1;i>=0;i--){const d=b.drops[i];if(Math.hypot(d.x-x,(BH-d.y-10)-y)<22){collectDrop(i);return}}
  for(const o of b.obst){if(o.hp>0&&Math.abs(o.x-x)<25&&Math.abs(BH-o.y-30-y)<35){o.hp-=20;o.hurt=.2;sfx('bonk.wav',.5);return}}}

/* =========================================================
   EPIC BOSSES (Dr. Groundhog, Loco Locust, Foul Owl, Skunkarella)
   ========================================================= */
const EPICS=MISC.epic||[];
const EPIC_TIME=(MISC.params.epicBossFightTimeBeforeFleeing||30)+15;
function epicState(e){S.epic=S.epic||{};const k=e.epicBossID;if(!S.epic[k])S.epic[k]={lv:1,hp:null,cd:0};return S.epic[k]}
function epicMaxHP(e,lv){const H=MISC.epicHP||{};const mul=(H.LevelMultiplier||[1])[Math.min(lv-1,(H.LevelMultiplier||[1]).length-1)]||1;return Math.round((H.BaseHP||2000)*mul*(1+Math.floor((lv-1)/20)*.5))}
function epicSection(B2){if(!EPICS.length)return;tip(B2,'<b>Epic Bosses</b> — damage you deal stays until the boss is beaten. Each win makes the boss stronger and earns rare loot.');
  const now=Date.now();
  for(const e of EPICS){const st=epicState(e);const max=epicMaxHP(e,st.lv);const hp=st.hp==null?max:st.hp;const cd=st.cd-now;const row=document.createElement('div');row.className='stage';
    row.innerHTML=`<img class="sb" src="${esc(iu(e.levelAssets[0].sprite))}" alt=""><img src="${esc(iu(e.bossHeadPortrait))}" alt="" style="height:58px"><div class="sinfo"><b>${esc(e.name)} — Level ${st.lv}</b>Health ${fmt(hp)}/${fmt(max)}<div class="xpbar" style="width:160px"><div style="width:${hp/max*100}%;background:linear-gradient(#ff7a5a,#b0200a)"></div></div>Prize at level 5: ${esc(e.epicPrizeName||'')} · ${esc(e.xp)} XP per win</div>`;
    const btn=document.createElement('button');btn.className='btn red';
    if(cd>0){btn.textContent='Back in '+fmtTime(cd/1000);btn.disabled=true}else{btn.textContent='Fight!';btn.disabled=!S.army.length;btn.onclick=()=>{closeModal();const L=new Set(e.levelAssets.map(a=>a.sprite));L.add(e.bossSpriteSheeetImage);L.add('ZombieSheet.png');for(const z of S.army.slice(0,16)){const d=zDef(z.name);if(d.rig)L.add(D.rigs[d.rig].img)}toast('Loading '+esc(e.name)+'…',1200);preload([...L],()=>startEpic(e))}}
    row.appendChild(btn);B2.appendChild(row)}}
function startEpic(e){const st=epicState(e);const max=epicMaxHP(e,st.lv);if(st.hp==null)st.hp=max;
  const qbase=e.epicBossID*1000;for(const id of e.startingQuestIDs||[]){if(!S.quests.active.includes(id)&&!S.quests.done.includes(id))S.quests.active.push(id)}
  const stage={ID:'epic'+e.epicBossID,name:e.name,bossName:e.bossName,bossHeadPortrait:e.bossHeadPortrait,levelAssets:e.levelAssets,invasionSuccessText:e.invasionSuccessText,invasionFailedText:e.invasionFailedText,xp:e.xp,loot:e.loot,enemySpawnPosition:e.enemySpawnPosition,zombieAttackPosition:e.zombieAttackPosition};
  B={stage,kind:'epic',epic:e,lv:st.lv,cfg:{list:[],hpMul:1},t:0,zs:[],es:[],proj:[],fx:[],drops:[],actors:[],obst:[],queue:S.army.slice(0,16),spawnT:0,eSpawnT:99,gold:0,over:null,boss:null,dead:[],grabbed:[],hits:0,timeLeft:EPIC_TIME,conc:true};
  const ep=pt(e.enemyPosition||'{290,40}');const U=e.UnitStats||{str:2,dex:2,attacks:[{name:'EpicBossAttack',frequency:1}]};
  B.boss={key:'epic',boss:true,epicFrames:e,vis:{type:'epic'},hp:st.hp,max,str:+U.str*(1+st.lv*.15),dex:+U.dex,x:ep[0]+20,y:ep[1],holdX:ep[0]+20,ph:0,atkT:2,atk:0,state:'walk',hurt:0,attacks:U.attacks,actions:null,gold:false,stun:0,enter:0};
  B.es.push(B.boss);scene='battle';closeModal();$('tools').style.display='none';$('hud').style.display='none';$('seedbar').style.display='none';$('battlebar').style.display='flex';$('retreat').textContent='Retreat';music('epicEventBGM.mp3');sfx('charge.wav')}
function drawEpic(c,u,x,y,pose){const e=u.epicFrames;const atl=e.bossSpriteSheeetData;let anim=e.idleAnimation;
  if(u.enter<1)anim=e.enterAnimation||anim;else if(pose.dead)anim=e.defeatAnimation||anim;else if(u.fleeing)anim=e.escapeAnimation||anim;else if(pose.atk>0)anim=e.attackAnimation||anim;
  const fl=anim.frames;const t=u.enter<1?u.enter:pose.dead?Math.min(.999,pose.dead):pose.atk>0?pose.atk:(pose.walk*.25)%1;const f=fl[Math.min(fl.length-1,Math.floor(t*fl.length))];
  const off=e.frameOffset?pt(e.frameOffset):[0,0];drawFrame(c,atl,f,x+off[0],y+off[1]*.25,.5,1,1)}
function endEpic(win){const b=B,e=b.epic,st=epicState(e);
  if(win){music('winBGM.mp3');const lv=st.lv;const tiers=e.loot||[];const tier=tiers[Math.min(Math.floor((lv-1)/5),tiers.length-1)]||[];const item=tier.length?pick(tier):'Bonus Gold';let msg=item==='Bonus Gold'?'+'+(500*lv)+' gold':grant(item);if(item==='Bonus Gold')S.gold+=500*lv;
    b.gold+=+e.reward||0;S.gold+=b.gold;const xp=+e.xp||1000;addXP(xp);b.reward={item,msg,xp};
    qEvent('kEpicStageEnemyDefeatedNotification',String(lv),1,e.epicBossID);qEvent('kEpicBossEpicItemWonNotification',item,1,e.epicBossID);
    st.lv++;st.hp=null;st.cd=Date.now()+(+(MISC.params.epicBossEscapeTime)||20)*60e3;sfx('earn.wav')}
  else{music('loseBGM.mp3');S.gold+=b.gold;st.cd=Date.now()+5*60e3}
  dirty();hud()}

/* =========================================================
   ZOMBIE ABILITIES — ported from ZFActorAbility (tags 0x12–0x2a)
   Unlocked one at a time by winning invasions; tier = enemy tier.
   ========================================================= */
const ABIL=[
 {t:0x12,z:'Zombie',tier:1,n:'All-Rounder',d:'+5% to all stats',ic:'ability_buffAllStats.png',k:'pass',str:.05,con:.05,dex:.05},
 {t:0x13,z:'Girl Zombie',tier:1,n:'Quick Claws',d:'Attacks 10% faster',ic:'ability_attackSpeedBuff.png',k:'pass',dex:.1},
 {t:0x14,z:'ZomBumpkin',tier:1,n:'Heavy Hitter',d:'Hits 10% harder',ic:'ability_powerBuff.png',k:'pass',str:.1},
 {t:0x15,z:'Headless Zombie',tier:1,n:'Tough Hide',d:'10% more life',ic:'ability_hitPointsBuff.png',k:'pass',con:.1},
 {t:0x16,z:'Zyborg',tier:2,n:'Chivalry',d:'Girl zombies nearby hit harder',ic:'ability_chivalry.png',k:'aura'},
 {t:0x17,z:'ZomBeauty',tier:2,n:'Grace',d:'Regular zombies nearby hit harder',ic:'ability_grace.png',k:'aura'},
 {t:0x18,z:'Kindlehead',tier:2,n:'Protect',d:'Zombies nearby take less damage',ic:'ability_protect.png',k:'aura'},
 {t:0x19,z:'ZomBotanist',tier:2,n:'Fortitude',d:'Headless zombies in the army are tougher',ic:'ability_tankHitPointsBuff.png',k:'aura'},
 {t:0x1e,z:'ZomBruiser',tier:2,n:'Mini Buddy',d:'Calls a little zombie buddy to help',ic:'ability_attachMini.png',k:'act',cd:999,once:1},
 {t:0x1d,z:'Flower Zombie',tier:3,n:'Resurrect',d:'Bring one fallen zombie back to life',ic:'ability_ressurect.png',k:'act',cd:999,once:1},
 {t:0x1f,z:'ZomBrute',tier:3,n:'Bash',d:'A huge hit that stuns the target',ic:'ability_bash.png',k:'act',cd:14},
 {t:0x21,z:'Zombot',tier:3,n:'Laser',d:'Fires a laser through every minion ahead',ic:'ability_laserBeam.png',k:'act',cd:18},
 {t:0x23,z:'ZomGoblin',tier:3,n:'Explode',d:'Blows up, stunning and hurting minions around it',ic:'ability_explode.png',k:'act',cd:999,once:1},
 {t:0x25,z:'Flamehead',tier:3,n:'Turbo',d:'Runs and attacks twice as fast for a while',ic:'ability_turboSpeed.png',k:'act',cd:20},
 {t:0x27,z:'Amazombie',tier:3,n:'Stunning Blow',d:'Hits sometimes stun the enemy',ic:'ability_stun.png',k:'pass'},
 {t:0x20,z:'Zombarian',tier:4,n:'Smash',d:'Smashes everything around, boss included',ic:'ability_bashV2.png',k:'act',cd:16},
 {t:0x22,z:'Robo Zombie',tier:4,n:'ZomBeam',d:'A laser that hurts the boss too',ic:'ability_zomBeam.png',k:'act',cd:18},
 {t:0x24,z:'Imp Zombie',tier:4,n:'Big Boom',d:'Explodes, hurting everything including the boss',ic:'ability_explodeV2.png',k:'act',cd:999,once:1},
 {t:0x26,z:'Party Zombie',tier:4,n:'Block',d:'Blocks the next few hits',ic:'ability_block.png',k:'act',cd:22},
 {t:0x28,z:'Zombielocks',tier:4,n:'Double Strike',d:'Sometimes hits twice',ic:'ability_doubleStrike.png',k:'pass'},
 {t:0x29,z:'Garden Zombie',tier:1,n:'Heal',d:'Heals the most hurt zombie',ic:'ability_heal.png',k:'act',cd:15},
 {t:0x2a,z:'Zombee',tier:4,n:'Heal All',d:'Heals every zombie on the field',ic:'ability_healAOE.png',k:'act',cd:25},
];
const ABBY={};for(const a of ABIL)ABBY[a.t]=a;
function abilOwned(){return (S.abil||[]).map(t=>ABBY[t]).filter(Boolean)}
// a zombie "has" an ability if it is that type (mutant versions of it count too)
function zHas(z,a){if(z.name===a.z)return true;const d=zDef(z.name);if(d.sub!=='mutation')return false;return TIERNAMES&&TIERNAMES[zClass(z.name)+zTier(z.name)]===a.z}
function zAbils(z){return abilOwned().filter(a=>zHas(z,a))}
function unlockAbility(tier){S.abil=S.abil||[];const locked=ABIL.filter(a=>a.tier===tier&&!S.abil.includes(a.t));if(!locked.length)return null;const a=pick(locked);S.abil.push(a.t);dirty();return a}
/* battle hooks */
function abilSpawn(bz){bz.ab=zAbils(bz.z);for(const a of bz.ab){if(a.str)bz.str*=1+a.str;if(a.dex)bz.dex*=1+a.dex;if(a.con){bz.max*=1+a.con;bz.hp=bz.max}}
  if(zClass(bz.name)==='Headless'&&B.zs.concat(B.queue.map(z=>({z,ab:zAbils(z)}))).some(o=>(o.ab||[]).some(a=>a.t===0x19))){bz.max*=1.25;bz.hp=bz.max}return bz}
function auraNear(z,t){return B.zs.some(o=>o!==z&&o.state!=='dead'&&o.state!=='grabbed'&&(o.ab||[]).some(a=>a.t===t)&&Math.abs(o.x-z.x)<120)}
function abilAtkMul(z){let m=1;const c=zClass(z.name);if(c==='Girl'&&auraNear(z,0x16))m*=1.2;if(c==='Regular'&&auraNear(z,0x17))m*=1.2;if(z.turbo>0)m*=1.2;return m}
function abilOnHit(z,tgt,dm){let extra=0;for(const a of z.ab||[]){if(a.t===0x28&&Math.random()<.25){extra+=dm;floatB('Double!',tgt.x,tgt.y+95,'#ffd36b')}if(a.t===0x27&&!tgt.boss&&Math.random()<.2){tgt.stun=1.5;floatB('Stunned!',tgt.x,tgt.y+95,'#9fd0ff')}}return extra}
function abilDefend(z,dm){if(z.block>0){z.block--;floatB('Blocked!',z.x,z.y+90,'#9fd0ff');sfx('block.wav',.5);return 0}if(auraNear(z,0x18)||(z.ab||[]).some(a=>a.t===0x18))dm*=.75;return Math.round(dm)}
function abilSpeed(z){return z.turbo>0?2:1}
function abilTick(dt){for(const z of B.zs){if(z.turbo>0)z.turbo-=dt}for(const k in B.abCD)B.abCD[k]=Math.max(0,B.abCD[k]-dt);B.abT=(B.abT||0)-dt;if(B.abT<=0){B.abT=.4;renderAbilities()}}
function abilUser(a){return B.zs.find(z=>z.state!=='dead'&&z.state!=='grabbed'&&(z.ab||[]).includes(a))}
function liveEnemies(boss){return B.es.filter(e=>e.state!=='dead'&&e.state!=='wait'&&(boss||!e.boss))}
function useAbility(t){const a=ABBY[t];if(!B||B.over||B.abCD[t]>0||(B.abUsed[t]&&a.once))return;const z=abilUser(a);if(!z)return;
  B.abCD[t]=a.cd;B.abUsed[t]=1;floatB(a.n+'!',z.x,z.y+110,'#fff');const dmg=m=>Math.round(z.str*10*m);
  const hit=(e,m,stun)=>{const d=dmg(m);e.hp-=d;e.hurt=.3;floatB(d,e.x,e.y+70,'#fff');if(stun&&!e.boss)e.stun=stun};
  switch(t){
  case 0x1e:{const mini=mkBZombie({name:'Zombie',id:-1});mini.x=z.x;mini.mini=1;mini.max=mini.hp=Math.round(mini.max*.6);mini.ab=[];B.zs.push(mini);sfx('resurrect.wav',.5);break}
  case 0x1d:{const d=B.dead.filter(o=>!o.turned&&o.z.id!==-1).pop();if(!d){floatB('Nobody to revive',z.x,z.y+90,'#ccc');B.abUsed[t]=0;B.abCD[t]=0;return}B.dead.splice(B.dead.indexOf(d),1);d.state='walk';d.hp=Math.round(d.max*.6);d.dead=0;sfx('resurrect.wav');B.fx.push({t:0,x:d.x,y:d.y,kind:'boom'});break}
  case 0x1f:{const [e]=nearest(z,B.es,120);if(e){hit(e,3,2.5);sfx('punch.wav')}break}
  case 0x20:{for(const e of liveEnemies(true))if(Math.abs(e.x-z.x)<110){hit(e,2.2,1.5);if(!e.boss)e.x+=24}B.fx.push({t:0,x:z.x,y:z.y,kind:'boom'});sfx('thud.wav');break}
  case 0x21:case 0x22:{for(const e of liveEnemies(t===0x22))if(e.x>z.x)hit(e,t===0x22?3:2.5);B.fx.push({t:0,x:BW,y:z.y,kind:'zap',from:[z.x+10,z.y+50],col:'255,60,60'});sfx('alienLaser.wav');break}
  case 0x23:case 0x24:{for(const e of liveEnemies(t===0x24))if(Math.abs(e.x-z.x)<120)hit(e,t===0x24?6:5,2.5);B.fx.push({t:0,x:z.x,y:z.y,kind:'boom'});z.hp=0;sfx('explosion.wav');break}
  case 0x25:z.turbo=7;sfx('charge.wav',.5);break;
  case 0x26:z.block=3;break;
  case 0x29:{const w=B.zs.filter(o=>o.state!=='dead'&&o.state!=='grabbed').sort((p,q)=>p.hp/p.max-q.hp/q.max)[0];if(w){const h=Math.round(w.max*.4);w.hp=Math.min(w.max,w.hp+h);floatB('+'+h,w.x,w.y+80,'#7f7')}sfx('resurrect.wav',.4);break}
  case 0x2a:for(const w of B.zs)if(w.state!=='dead'&&w.state!=='grabbed'){const h=Math.round(w.max*.3);w.hp=Math.min(w.max,w.hp+h);floatB('+'+h,w.x,w.y+80,'#7f7')}sfx('resurrect.wav',.5);break}
  renderAbilities()}
function renderAbilities(){const el=$('abil');if(!el)return;if(!B||B.over){el.innerHTML='';return}B.abCD=B.abCD||{};B.abUsed=B.abUsed||{};
  const acts=abilOwned().filter(a=>a.k==='act'&&(B.zs.some(z=>(z.ab||[]).includes(a))||B.queue.some(z=>zHas(z,a))));
  const key=acts.map(a=>a.t).join(',');if(el.dataset.k!==key){el.dataset.k=key;el.innerHTML=acts.map(a=>`<button class="ab" data-t="${a.t}" title="${esc(a.n+': '+a.d)}"><img src="${iu(a.ic)}" alt=""><span class="cd"></span></button>`).join('');
    for(const b of el.querySelectorAll('.ab'))b.onclick=ev=>{ev.stopPropagation();useAbility(+b.dataset.t)}}
  for(const b of el.querySelectorAll('.ab')){const a=ABBY[+b.dataset.t];const im=b.querySelector('img'),u=iu(a.ic);if(im.getAttribute('src')!==u)im.src=u;const ready=!!abilUser(a)&&!(B.abCD[a.t]>0)&&!(a.once&&B.abUsed[a.t]);b.disabled=!ready;b.querySelector('.cd').textContent=B.abCD[a.t]>0&&!a.once?Math.ceil(B.abCD[a.t]):(a.once&&B.abUsed[a.t]?'✓':'')}}
function abilList(Bx){tip(Bx,'Win invasions to unlock abilities. Old McDonnell gives tier 1 abilities, the City tier 2, Pirates tier 3 and Ninjas tier 4. Active abilities show up as buttons during a fight.',true);
  for(const a of ABIL){const has=(S.abil||[]).includes(a.t);card(Bx,{icon:iu(a.ic),name:a.n+' — '+a.z,info:(has?'':'Locked · ')+a.d+(a.k==='act'?' (tap in battle)':a.k==='aura'?' (nearby)':' (always on)')+' · tier '+a.tier,lock:has?null:'?'})}}

/* =========================================================
   INPUT, LOOP, BOOT
   ========================================================= */
const ptrs=new Map();let drag=null,pinch=null;
cv.addEventListener('pointerdown',e=>{try{cv.setPointerCapture(e.pointerId)}catch(_){}ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:cam.z};drag=null}else drag={x:e.clientX,y:e.clientY,cx:cam.x,cy:cam.y,moved:false,touch:e.pointerType==='touch'}});
cv.addEventListener('pointermove',e=>{if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(scene==='farm'){const [wx,wy]=s2w(e.clientX,e.clientY);hoverT=w2t(wx,wy)}
  if(scene==='battle')battleHover&&battleHover(e.clientX,e.clientY);
  if(pinch&&ptrs.size===2){const [a,b]=[...ptrs.values()];cam.z=clamp(pinch.z*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d,.5,3.5);return}
  if(drag&&scene==='farm'){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>8)drag.moved=true;if(drag.moved){cam.x=drag.cx-dx/cam.z;cam.y=drag.cy-dy/cam.z;clampCam()}}});
function up(e){ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(drag&&!drag.moved&&ptrs.size===0){if(scene==='farm'){if(drag.touch){const [wx,wy]=s2w(e.clientX,e.clientY);hoverT=w2t(wx,wy)}farmTap(e.clientX,e.clientY)}else if(scene==='battle')battleTap(e.clientX,e.clientY)}if(ptrs.size===0)drag=null}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{ptrs.delete(e.pointerId);drag=null;pinch=null});
cv.addEventListener('pointerleave',()=>{if(!ptrs.size)hoverT=null});
cv.addEventListener('wheel',e=>{if(scene!=='farm')return;e.preventDefault();const [wx,wy]=s2w(e.clientX,e.clientY);cam.z=clamp(cam.z*Math.exp(-e.deltaY*.0015),.5,3.5);const [wx2,wy2]=s2w(e.clientX,e.clientY);cam.x+=wx-wx2;cam.y+=wy-wy2;clampCam()},{passive:false});
function clampCam(){const N=S.size;cam.x=clamp(cam.x,-N*TW/2,N*TW/2);cam.y=clamp(cam.y,-100,N*TH+40)}
addEventListener('keydown',e=>{if(e.key==='Escape'){closeModal();setTool('multi')}});
$('mClose').onclick=()=>{sfx('menuClose.wav',.4);closeModal()};$('modal').onclick=e=>{if(e.target.id==='modal')closeModal()};
$('bQuest').onclick=()=>{sfx('menuOpen.wav',.4);openQuests()};$('bOpt').onclick=()=>{sfx('menuOpen.wav',.4);openOptions()};

let last=performance.now(),tick=0;
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;
  try{
  if(scene==='farm'){updateFarmer(dt);updateFarmUnits(dt);renderFarm(Date.now(),dt);tick+=dt;if(tick>1){tick=0;if(modalCtx&&/Zombie Pot/.test(modalCtx.title)){} }}
  else if(scene==='battle'&&B){updateBattle(dt);renderBattle(dt)}
  }catch(err){console.error(err)}
  requestAnimationFrame(frame)}
addEventListener('beforeunload',()=>{if(S)save()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&S)save()});
setInterval(()=>{if(S)save()},15000);
/* boot */
$('title').style.backgroundImage='url(img/titlescreen_ZF2_IPHONE5.png)';$('tLogo').src='img/titlescreen_LOGO_ZF2_IPHONE5.png';
load();LEVEL=levelOf(S.xp);F.x=S.farmer.x||15;F.y=S.farmer.y||15;
const ESSENTIAL=['GUI.png','Soil.png','Crops1.png','Crops2.png','ZombieSheet.png','tex0000.png','backgroundSpriteSheet.png','playerSpriteSheet.png','MarketMenuAssets.png','titlescreen_ZF2_IPHONE5.png','titlescreen_LOGO_ZF2_IPHONE5.png','Icon_Quest_Invasion.png','DailyReward.png','MutationIcons.png'];
preload(ESSENTIAL,()=>{
  // warm the rest in the background
  const decorSheets=new Set();for(const o of S.objs)if(o.t==='decor'){const d=DECBY[o.name];if(d)decorSheets.add(d.atlas?D.atlases[d.atlas].img:d.img)}
  for(const p of [...S.pets,...S.pen])if(PETKEY[p])decorSheets.add(D.atlases[PETKEY[p].atlas].img);
  for(const z of [...S.army])if(zDef(z.name).rig)decorSheets.add(D.rigs[zDef(z.name).rig].img);
  preload([...decorSheets].filter(Boolean),()=>{});
  $('tGo').textContent='Tap to Play';$('iGold').src=goldI();$('iBrain').src=brainI();$('iLvl').src=guiURL('topbar_level_icon.png');$('iZomb').src=guiURL('topbar_zombie_icon.png');$('mClose').src=guiURL('button_close.png');$('iQuest').src=guiURL('questjournal.png');$('iOpt').src=guiURL('button_menu.png');
  buildTools();hud();
  $('title').onclick=()=>{$('title').style.display='none';scene='farm';cam.x=t2w(F.x,F.y)[0];cam.y=t2w(F.x,F.y)[1]-40;cam.z=W>900?1.7:1.3;music('dayFarmBGM.mp3');
    refreshQuests();checkDaily();
    if(!S.tut){S.tut=1;dirty();setTimeout(()=>toast('Welcome to yer farm! Tap ready crops to harvest. Use the Plow tool to make new plots, then grow zombies to invade Old McDonnell!',7000),800)}};
  requestAnimationFrame(frame)},p=>{$('tLoad').textContent=Math.round(p*100)+'%'});
setInterval(()=>{if(S){S.farmer={x:F.x,y:F.y}}},2000);
window.zombiePortraitTest=n=>zombiePortrait({name:n});window.__zf={tileToScreen:(x,y)=>{const [wx,wy]=t2w(x,y);return[(wx-cam.x)*cam.z+W/2,(wy-cam.y)*cam.z+H/2]},openPot,openMausoleum,useBoost,grant,setTool,get S(){return S},get B(){return B},startBattle:(...a)=>startBattle(...a),STAGES,setScene:s=>scene=s,F};


})();
