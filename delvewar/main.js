var k={ROCK:0,HARD:1,GOLD:2,GEM:3,FLOOR:4,CLAIM:5,ROOM:6,HEART:7,PORTAL:8,SEAL:9},Dl=new Set([k.FLOOR,k.CLAIM,k.ROOM,k.HEART,k.PORTAL]),Ue=new Set([k.ROCK,k.GOLD,k.GEM]),bt={grubling:{name:"Grubling",role:"melee",hp:140,atk:14,rate:.9,range:1.1,speed:2.4,armor:0,carry:80,wage:10,color:10207050,size:.55,needs:[["lair",1]],blurb:"Cheap, angry, always shows up."},stonehide:{name:"Stonehide",role:"tank",hp:520,atk:18,rate:1.4,range:1.2,speed:1.6,armor:6,carry:60,wage:30,color:9080729,size:.85,needs:[["pit",9]],blurb:"A wall with legs. Soaks traps for the rest."},skulker:{name:"Skulker",role:"sneak",hp:120,atk:16,rate:.7,range:1.1,speed:3.4,armor:0,carry:220,wage:25,color:5980042,size:.5,needs:[["treasury",9]],blurb:"Hidden until close. Dodges most traps. Steals big."},burrower:{name:"Burrower",role:"digger",hp:200,atk:15,rate:1,range:1.1,speed:2.2,armor:2,carry:100,wage:20,color:11037500,size:.6,needs:[["workshop",4]],blurb:"Tunnels straight through rock to surprise the enemy."},duskwing:{name:"Duskwing",role:"flyer",hp:90,atk:10,rate:.6,range:1.1,speed:4.2,armor:0,carry:50,wage:12,color:3947605,size:.45,needs:[["lair",6]],blurb:"Fast scout. Flies over floor traps. Reveals hidden traps."},hexcaster:{name:"Hexcaster",role:"caster",hp:150,atk:30,rate:1.6,range:4.5,speed:2,armor:0,carry:60,wage:35,color:3832789,size:.6,needs:[["library",9]],blurb:"Hurls hexes that splash nearby enemies."},mirewitch:{name:"Mirewitch",role:"healer",hp:160,atk:8,rate:1.2,range:4,speed:2.1,armor:0,carry:60,wage:35,color:5219178,size:.6,needs:[["library",4],["hatchery",4]],blurb:"Heals nearby allies. Keep her behind the front."},gloomfang:{name:"Gloomfang",role:"melee",hp:230,atk:26,rate:.8,range:1.2,speed:3.2,armor:1,carry:80,wage:25,color:2829099,size:.7,needs:[["hatchery",9]],blurb:"Fast hunting beast with savage crits."},bonelash:{name:"Bonelash",role:"melee",hp:200,atk:20,rate:1,range:1.6,speed:2.4,armor:2,carry:80,wage:18,color:15262408,size:.6,needs:[["prison",4]],blurb:"Skeleton spearman with extra reach."},ogrok:{name:"Ogrok",role:"brute",hp:600,atk:48,rate:1.8,range:1.3,speed:1.7,armor:3,carry:120,wage:45,color:8018490,size:.95,needs:[["pit",16]],blurb:"Slow, huge, flattens doors and imps alike."},cinderfiend:{name:"Cinderfiend",role:"melee",hp:260,atk:24,rate:1,range:1.2,speed:2.5,armor:1,carry:80,wage:30,color:14833451,size:.65,needs:[["workshop",9]],blurb:"Burns through doors and rooms twice as fast."},wailwraith:{name:"Wailwraith",role:"ghost",hp:150,atk:14,rate:1,range:1.4,speed:2.8,armor:0,carry:70,wage:28,color:12576511,size:.6,needs:[["prison",9]],blurb:"Drifts through doors. Its wail slows enemies."},mawling:{name:"Mawling",role:"tank",hp:700,atk:22,rate:1.5,range:1.2,speed:1.5,armor:2,carry:150,wage:30,color:14258080,size:.9,needs:[["hatchery",16]],blurb:"A stomach with teeth. Eats chickens to heal."},sporeling:{name:"Sporeling",role:"ranged",hp:130,atk:14,rate:1.1,range:4,speed:2.2,armor:0,carry:60,wage:20,color:11979082,size:.55,needs:[["lair",4],["hatchery",4]],blurb:"Spits poison that keeps hurting."},shardknight:{name:"Shardknight",role:"melee",hp:380,atk:28,rate:1.1,range:1.3,speed:2.1,armor:5,carry:90,wage:40,color:7329488,size:.75,needs:[["pit",9],["treasury",16]],blurb:"Crystal armor. Shrugs off spells and hunts casters."},colossus:{name:"Abyss Colossus",role:"brute",hp:1500,atk:80,rate:2,range:1.6,speed:1.6,armor:6,carry:200,wage:90,color:4198442,size:1.35,needs:[["pit",16],["library",16]],rare:!0,blurb:"One per dungeon. Needs a big Training Pit AND a big Library."}},Dn=Object.keys(bt).filter(i=>i!=="grubling"),Ul=[["gloomfang","mawling"],["hexcaster","shardknight"],["skulker","bonelash"],["cinderfiend","wailwraith"]],he={treasury:{name:"Treasury",cost:50,color:13214247,cap:400,blurb:"Stores gold. Raiders steal from it."},lair:{name:"Lair",cost:40,color:7031434,blurb:"Beds for creatures. Basic creatures need it."},hatchery:{name:"Hatchery",cost:60,color:8034874,blurb:"Grows food. Hungry creatures sulk."},pit:{name:"Training Pit",cost:80,color:10111530,blurb:"Fighters train here. Attracts big brawlers."},workshop:{name:"Workshop",cost:80,color:5925498,blurb:"Unlocks traps and doors. Bigger = more kinds."},library:{name:"Library",cost:100,color:2775706,blurb:"Raises mana and attracts casters."},prison:{name:"Prison",cost:70,color:4868682,blurb:"Captures fallen raiders. Turn them or ransom them."},decoy:{name:"Decoy Treasury",cost:30,color:12096810,blurb:"Looks like a treasury. Holds no gold. Trap it."}},Nl=["treasury","lair","hatchery","pit","workshop","library","prison","decoy"],Ol=[{a:"library",b:"lair",text:"Library + Lair: casters level up faster"},{a:"pit",b:"hatchery",text:"Training Pit + Hatchery: fighters heal faster"},{a:"treasury",b:"prison",text:"Treasury + Prison: ransoms pay double"}],Bt={spike:{name:"Spike Floor",cost:100,workshop:1,dmg:40,rearm:3,color:10066329,clash:!0,blurb:"Stabs whatever walks over it. Rearms."},tar:{name:"Tar Pit",cost:90,workshop:1,dmg:0,rearm:0,color:2236962,clash:!0,blurb:"Slows raiders to a crawl."},alarm:{name:"Alarm Bell",cost:60,workshop:1,dmg:0,rearm:8,color:13938487,clash:!0,blurb:"Rings your guards over and reveals sneaks."},wooddoor:{name:"Wooden Door",cost:80,workshop:1,hp:350,door:!0,color:9067050,clash:!0,blurb:"Raiders must break it down."},gas:{name:"Poison Gas",cost:160,workshop:4,dmg:12,rearm:10,color:8046915,blurb:"A choking cloud that keeps hurting."},flame:{name:"Flame Jet",cost:180,workshop:4,dmg:70,rearm:6,color:16738842,manual:!0,blurb:"Tap it at the right moment for a wall of fire."},boulder:{name:"Boulder",cost:250,workshop:6,dmg:160,rearm:0,color:6969930,manual:!0,blurb:"Tap to roll it down the corridor. One use."},freeze:{name:"Freeze Rune",cost:150,workshop:6,dmg:10,rearm:9,color:8379647,blurb:"Freezes everything nearby for 3 seconds."},pit:{name:"Trapdoor",cost:200,workshop:9,dmg:90,rearm:0,color:3811866,blurb:"Drops a raider into the dark. One use."},lightning:{name:"Lightning Rune",cost:220,workshop:9,dmg:70,rearm:7,color:12094719,manual:!0,blurb:"Chains lightning through 3 raiders."},blades:{name:"Bladespinner",cost:200,workshop:12,dmg:18,rearm:.4,color:13619151,blurb:"Spinning blades hurt anything next to it."},steeldoor:{name:"Steel Door",cost:200,workshop:6,hp:1e3,door:!0,color:8952234,blurb:"Takes a long time to break."}},zs=["spike","tar","alarm","wooddoor","gas","flame","boulder","freeze","steeldoor","pit","lightning","blades"],He={heal:{name:"Heal",mana:60,library:0,blurb:"Heals your creatures in a small area."},speed:{name:"Haste",mana:40,library:0,blurb:"One creature moves and hits faster for 15s."},lightning:{name:"Lightning",mana:80,library:4,blurb:"Strikes enemies on or near your ground."},cavein:{name:"Cave-In",mana:100,library:9,blurb:"Collapses a tunnel back into rock."},possess:{name:"Possess",mana:30,library:0,blurb:"Take control of one creature for 25s."}},kl=["possess","heal","speed","lightning","cavein"],aa=200,oa=14,rs={start:["Dig, my dark friend. Dig like you mean it.","Fresh rock, fresh gold, fresh victims.","Your rival is already digging. Rude."],slap:["A firm slap is a form of love.","Motivation, delivered by hand.","They work harder when you do that. Funny."],steal:["Your gold is walking out the door!","Somebody is in your treasury!"],stole:["Their gold, your gold. Same thing now.","Ka-ching. Crime pays."],heartHit:["Your Heart is under attack!"],grumpy:["Your creatures are grumbling about pay.","Unpaid monsters make poor guards."],rival:["A brawl in the lair! Some monsters cannot share."],chicken:["A chicken exploded. It happens."],clash:["The seal is broken. Go get them.","Doors open. Let the screaming begin."],win:["Evil prevails. Yours, specifically."],lose:["Even keepers have off days."]};function as(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Un=[[1,0],[-1,0],[0,1],[0,-1]],Yh=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],Bs=1e9,Fl=260,zl=3200,Bl=120,la=class{constructor(){this.k=[],this.v=[]}push(t,e){let n=this.k,s=this.v,r=n.length;for(n.push(t),s.push(e);r>0;){let a=r-1>>1;if(n[a]<=n[r])break;[n[a],n[r]]=[n[r],n[a]],[s[a],s[r]]=[s[r],s[a]],r=a}}pop(){let t=this.k,e=this.v,n=e[0],s=t.pop(),r=e.pop();if(t.length){t[0]=s,e[0]=r;let a=0;for(;;){let o=2*a+1,l=o+1,c=a;if(o<t.length&&t[o]<t[c]&&(c=o),l<t.length&&t[l]<t[c]&&(c=l),c===a)break;[t[c],t[a]]=[t[a],t[c]],[e[c],e[a]]=[e[a],e[c]],a=c}}return n}get size(){return this.k.length}},Nn=class{constructor(t={}){this.W=t.W||56,this.H=t.H||36,this.rand=as(t.seed||1),this.mode=t.mode||"match",this.tiles=[];for(let e=0;e<this.W*this.H;e++)this.tiles.push({t:k.ROCK,own:-1,room:null,hp:0,gold:0,pile:0,mark:[0,0],trap:null,seen:[0,0],under:k.ROCK,feature:null});this.vis=[new Uint8Array(this.W*this.H),new Uint8Array(this.W*this.H)],this.units=[],this.nextId=1,this.events=[],this.fx=[],this.time=0,this.phase="build",this.phaseLeft=150,this.phases=t.phases||null,this.phaseIdx=0,this.teams=[0,1].map(e=>({id:e,mana:120,heart:null,heartHp:zl,heartMax:zl,heartDead:!1,heartGold:0,portal:null,draft:["grubling"],hand:[],stats:{stolen:0,kills:0,destroyed:0},standing:0,payTimer:60,spawnTimer:6,alarm:null,ai:null,possess:null,combos:[],roomCount:{},revealed:new Set,noSpawn:!1})),this.fieldDirty=!0,this.fieldTimer=0,this.visTimer=0,this.secTimer=0,this.fields={raid:[null,null],home:[null,null],guard:[null,null],dig:[null,null]},this.flags={}}idx(t,e){return e*this.W+t}in(t,e){return t>=0&&e>=0&&t<this.W&&e<this.H}tile(t,e){return this.in(t,e)?this.tiles[e*this.W+t]:null}emit(t){this.events.push(t)}say(t,e){let n=rs[e];n&&this.emit({type:"say",team:t,text:n[Math.floor(this.rand()*n.length)]})}isWalk(t){return Dl.has(t.t)}ownTerritory(t,e){return t.own===e&&(t.t===k.CLAIM||t.t===k.ROOM||t.t===k.HEART||t.t===k.PORTAL)}setTile(t,e,n,s=-1){let r=this.tile(t,e);r&&(r.t=n,r.own=s,n!==k.ROOM&&(r.room=null),this.fieldDirty=!0,this.mapDirty=!0)}mirror(t){return this.W-1-t}buildMatchMap(){let{W:t,H:e}=this,n=this.rand;for(let r=0;r<e;r++)for(let a=0;a<t;a++){let o=this.tile(a,r);o.t=a===0||r===0||a===t-1||r===e-1?k.HARD:k.ROCK}(r=>{for(let a of[0,1])r(a,o=>a===0?o:this.mirror(o))})((r,a)=>{for(let l=14;l<=22;l++)for(let c=3;c<=11;c++)this.setTile(a(c),l,k.CLAIM,r);let o=[[13,10],[14,10],[13,11],[14,11],[12,26],[13,26],[12,27],[13,27],[3,8],[4,8],[3,7],[17,20],[17,21],[22,14],[22,15],[23,22]];for(let[l,c]of o)this.setTile(a(l),c,k.GOLD),this.tile(a(l),c).gold=420;for(let[l,c]of[[9,5],[10,5],[20,11],[20,25],[6,30],[7,30],[24,18]])this.setTile(a(l),c,k.HARD);this.setTile(a(26),17,k.GEM),this.tile(a(26),17).gold=99999;for(let l=18;l<=27;l++)this.setTile(a(l),7,k.FLOOR),this.setTile(a(l),28,k.FLOOR);for(let l=12;l<=23;l++)this.setTile(a(l),18,k.FLOOR);for(let l=16;l<=19;l++)for(let c=24;c<=27;c++)c===26&&l===17||this.setTile(a(c),l,k.FLOOR);this.placeHeart(r,a(7),18),this.setTile(a(4),15,k.PORTAL,r),this.teams[r].portal={x:a(4),z:15},this.teams[r].heartGold=3200});for(let r=1;r<e-1;r++)for(let a of[27,28]){let o=this.tile(a,r);o.under=o.t,o.t=k.SEAL,o.own=-1}for(let r=0;r<5;r++)this.spawnImp(0),this.spawnImp(1);this.mapDirty=!0,this.fieldDirty=!0}placeHeart(t,e,n){for(let s=-1;s<=1;s++)for(let r=-1;r<=1;r++)this.setTile(e+r,n+s,k.HEART,t);this.teams[t].heart={x:e,z:n}}goldOf(t){let e=this.teams[t].heartDead?0:this.teams[t].heartGold;for(let n of this.tiles)n.t===k.ROOM&&n.own===t&&n.room==="treasury"&&(e+=n.gold);return Math.floor(e)}goldCap(t){let e=this.teams[t].heartDead?0:5e3;for(let n of this.tiles)n.t===k.ROOM&&n.own===t&&n.room==="treasury"&&(e+=he.treasury.cap);return e}addGold(t,e){let n=e;for(let s of this.tiles){if(n<=0)break;if(s.t===k.ROOM&&s.own===t&&s.room==="treasury"){let r=he.treasury.cap-s.gold,a=Math.min(r,n);s.gold+=a,n-=a}}if(n>0&&!this.teams[t].heartDead){let s=5e3-this.teams[t].heartGold,r=Math.min(s,n);this.teams[t].heartGold+=r,n-=r}return e-n>0&&(this.mapDirtyGold=!0),e-n}spend(t,e){if(this.goldOf(t)<e)return!1;let n=e,s=this.teams[t],r=Math.min(s.heartGold,n);s.heartGold-=r,n-=r;for(let a of this.tiles){if(n<=0)break;if(a.t===k.ROOM&&a.own===t&&a.room==="treasury"&&a.gold>0){let o=Math.min(a.gold,n);a.gold-=o,n-=o}}return this.mapDirtyGold=!0,!0}recount(){for(let t of this.teams)t.roomCount={};for(let t of this.tiles)if(t.t===k.ROOM&&t.own>=0){let e=this.teams[t.own].roomCount;e[t.room]=(e[t.room]||0)+1}for(let t of this.teams){let e=[];for(let s of Ol)this.roomsTouch(t.id,s.a,s.b)&&e.push(s);let n=t.combos.map(s=>s.text).join();if(t.combos=e,e.map(s=>s.text).join()!==n)for(let s of e)n.includes(s.text)||this.emit({type:"note",team:t.id,text:"Combo: "+s.text})}}roomsTouch(t,e,n){for(let s=0;s<this.H;s++)for(let r=0;r<this.W;r++){let a=this.tile(r,s);if(!(a.t!==k.ROOM||a.own!==t||a.room!==e))for(let[o,l]of Un){let c=this.tile(r+o,s+l);if(c&&c.t===k.ROOM&&c.own===t&&c.room===n)return!0}}return!1}hasCombo(t,e){return this.teams[t].combos.some(n=>n.a===e||n.b===e)}workshopTiles(t){return this.teams[t].roomCount.workshop||0}libraryTiles(t){return this.teams[t].roomCount.library||0}markDig(t,e,n,s=!0){let r=this.tile(e,n);return!r||!Ue.has(r.t)||(t===0?e>=27:e<=28)&&this.mode==="match"?!1:(r.mark[t]=s?1:0,this.mapDirty=!0,!0)}placeRoom(t,e,n,s){let r=this.tile(e,n);if(!r||r.own!==t||r.t!==k.CLAIM&&!(r.t===k.ROOM&&r.room!==s)||r.trap&&Bt[r.trap.type].door)return!1;let a=he[s].cost;return this.spend(t,a)?(r.t===k.ROOM&&r.room==="treasury"&&r.gold>0&&(r.pile+=r.gold,r.gold=0),r.t=k.ROOM,r.room=s,r.hp=Fl,r.maxhp=Fl,r.gold=0,this.mapDirty=!0,this.fieldDirty=!0,this.recountDirty=!0,!0):!1}sellRoom(t,e,n){let s=this.tile(e,n);return!s||s.own!==t||s.t!==k.ROOM?!1:(s.room==="treasury"&&s.gold>0&&(s.pile+=s.gold,s.gold=0),this.addGold(t,Math.floor(he[s.room].cost/2)),s.t=k.CLAIM,s.room=null,this.mapDirty=!0,this.fieldDirty=!0,this.recountDirty=!0,!0)}canTrap(t,e){let n=Bt[e];return!(this.workshopTiles(t)<n.workshop||this.mode==="match"&&(this.phase==="clash"||this.phase==="final")&&!n.clash)}placeTrap(t,e,n,s){let r=this.tile(e,n),a=Bt[s];return!r||r.own!==t||r.trap||!(r.t===k.CLAIM||r.t===k.ROOM&&!a.door)||!this.canTrap(t,s)||this.unitsOnTile(e,n).some(o=>o.team!==t)||!this.spend(t,a.cost)?!1:(r.trap={type:s,team:t,built:0,armed:!1,cd:0,hp:a.hp||Bl,maxhp:a.hp||Bl,dir:this.bestDir(e,n),corridor:this.isCorridor(e,n)},this.mapDirty=!0,this.fieldDirty=!0,!0)}sellTrap(t,e,n){let s=this.tile(e,n);return!s||!s.trap||s.trap.team!==t?!1:(this.addGold(t,Math.floor(Bt[s.trap.type].cost/2)),s.trap=null,this.mapDirty=!0,this.fieldDirty=!0,!0)}bestDir(t,e){let n=[1,0],s=-1;for(let[r,a]of Un){let o=0;for(;o<8;){let l=this.tile(t+r*(o+1),e+a*(o+1));if(!l||!this.isWalk(l))break;o++}o>s&&(s=o,n=[r,a])}return n}isCorridor(t,e){let n=Un.map(([r,a])=>{let o=this.tile(t+r,e+a);return!!(o&&this.isWalk(o))}),s=n.filter(Boolean).length;return s===1||s===2&&(n[0]&&n[1]||n[2]&&n[3])}buyImp(t){let e=this.units.filter(n=>n.team===t&&n.kind==="imp"&&!n.dead).length;return e>=oa||!this.spend(t,aa+e*40)?!1:(this.spawnImp(t),!0)}impPrice(t){let e=this.units.filter(n=>n.team===t&&n.kind==="imp"&&!n.dead).length;return e>=oa?0:aa+e*40}grab(t,e){let n=this.unitById(e),s=this.teams[t];if(!n||n.dead||n.team!==t||n.held||n.prisoner||s.hand.length>=8||n.possessed)return!1;let r=this.tile(Math.floor(n.x),Math.floor(n.z));return!r||!this.ownTerritory(r,t)?!1:(n.held=!0,n.carryDrop(),s.hand.push(n.id),n.path=null,n.job=null,this.emit({type:"grab",team:t,id:n.id}),!0)}drop(t,e,n,s=-1){let r=this.teams[t];if(!r.hand.length)return!1;let a=this.tile(e,n);if(!a||!this.ownTerritory(a,t))return!1;let o=s>=0?r.hand.splice(r.hand.indexOf(s),1)[0]:r.hand.pop(),l=this.unitById(o);if(!l)return!1;l.held=!1,l.x=e+.5+(this.rand()-.5)*.3,l.z=n+.5+(this.rand()-.5)*.3,l.stun=Math.max(l.stun,.35),l.path=null,l.job=null,l.dropT=.4;for(let c of this.units)!c.dead&&!c.held&&c.team!==t&&Ce(c,l)<1.3&&this.damage(c,l.kind==="imp"?4:15,l,"drop");return this.emit({type:"drop",team:t,id:l.id,x:l.x,z:l.z}),!0}slap(t,e){let n=this.unitById(e);if(!n||n.dead||n.team!==t||n.held)return!1;let s=this.tile(Math.floor(n.x),Math.floor(n.z));return!s||!this.ownTerritory(s,t)?!1:(n.slapped=8,n.hp=Math.max(1,n.hp-n.maxhp*.06),n.happy!==void 0&&(n.happy=Math.max(0,n.happy-2)),this.emit({type:"slap",team:t,id:n.id,x:n.x,z:n.z}),this.rand()<.25&&this.say(t,"slap"),!0)}setMode(t,e,n){let s=this.unitById(e);return!s||s.team!==t||s.kind==="imp"?!1:(s.mode=n,s.path=null,!0)}castSpell(t,e,n,s,r){let a=this.teams[t],o=He[e];if(!o||a.heartDead&&e!=="possess"||this.libraryTiles(t)<o.library)return!1;let l=o.mana;if(a.mana<l)return!1;let c=Math.floor(n),h=Math.floor(s),d=this.tile(c,h);if(e==="heal"){if(!d||!this.vis[t][this.idx(c,h)])return!1;let u=0;for(let f of this.units)!f.dead&&!f.held&&f.team===t&&Math.hypot(f.x-n,f.z-s)<2.5&&(f.hp=Math.min(f.maxhp,f.hp+f.maxhp*.45),u++);return a.mana-=l,this.emit({type:"spell",sp:e,team:t,x:n,z:s}),!0}if(e==="speed"){let u=this.unitById(r)||this.nearestUnit(n,s,f=>f.team===t&&!f.held,1.5);return u?(u.haste=15,a.mana-=l,this.emit({type:"spell",sp:e,team:t,x:u.x,z:u.z}),!0):!1}if(e==="lightning"){if(!d||!this.vis[t][this.idx(c,h)])return!1;let u=!1;for(let f=-3;f<=3&&!u;f++)for(let g=-3;g<=3;g++){let x=this.tile(c+g,h+f);if(x&&this.ownTerritory(x,t)){u=!0;break}}if(!u)return this.emit({type:"note",team:t,text:"Lightning only strikes on or near your own ground."}),!1;a.mana-=l;for(let f of this.units)!f.dead&&!f.held&&f.team!==t&&Math.hypot(f.x-n,f.z-s)<1.6&&this.damage(f,95*(f.kind==="shardknight"?.5:1),null,"lightning",t);return this.emit({type:"spell",sp:e,team:t,x:n,z:s}),!0}if(e==="cavein"){if(!d||!this.vis[t][this.idx(c,h)]||!(d.t===k.FLOOR||d.t===k.CLAIM&&!d.trap))return!1;a.mana-=l;for(let u of this.unitsOnTile(c,h))if(this.damage(u,90,null,"cavein",t),!u.dead){let f=this.nearestWalk(c,h);f&&(u.x=f.x+.5,u.z=f.z+.5)}return d.t=k.ROCK,d.own=-1,d.pile=0,this.mapDirty=!0,this.fieldDirty=!0,this.emit({type:"spell",sp:e,team:t,x:c+.5,z:h+.5}),!0}if(e==="possess"){let u=this.unitById(r);return!u||u.dead||u.team!==t||u.kind==="imp"||u.held?!1:(a.possess&&this.unpossess(t),a.mana-=l,u.possessed=25,u.ctrl={mx:0,mz:0,attack:!1,ability:!1},a.possess=u.id,this.emit({type:"possess",team:t,id:u.id}),!0)}return!1}unpossess(t){let e=this.teams[t],n=this.unitById(e.possess);n&&(n.possessed=0,n.ctrl=null,n.path=null),e.possess=null,this.emit({type:"unpossess",team:t})}triggerTrap(t,e,n){let s=this.tile(e,n);return!s||!s.trap||s.trap.team!==t||!s.trap.built||!Bt[s.trap.type].manual||!s.trap.armed?!1:(this.fireTrap(e,n,s,null,!0),!0)}ransom(t,e){let n=this.unitById(e);if(!n||!n.prisoner||n.captor!==t)return!1;let s=150+(n.lvl-1)*60;return this.hasCombo(t,"prison")&&this.roomsTouch(t,"treasury","prison")&&(s*=2),this.addGold(t,s),n.dead=!0,n.removed=!0,this.emit({type:"note",team:t,text:`Ransomed a ${bt[n.kind].name} for ${s} gold.`}),!0}turnPrisoner(t,e){let n=this.unitById(e);return!n||!n.prisoner||n.captor!==t?!1:(n.turning=20,this.emit({type:"note",team:t,text:`Turning the ${bt[n.kind].name}. 20 seconds.`}),!0)}makeUnit(t,e,n,s){let r=e==="imp",a=r?null:bt[e],o={id:this.nextId++,team:t,kind:e,x:n,z:s,fx:1,fz:0,hp:r?70:a.hp,maxhp:r?70:a.hp,lvl:1,xp:0,cd:0,stun:0,slow:0,freeze:0,haste:0,slapped:0,poison:0,carry:0,mode:"guard",happy:80,held:!1,dead:!1,path:null,job:null,abilityCd:0,wailCd:4,anim:0,atkAnim:0,hitT:0,seenBy:[0,0],lastTrapTile:-1,invisible:e==="skulker"};return o.carryDrop=()=>{if(o.carry>0){let l=this.tile(Math.floor(o.x),Math.floor(o.z));l&&(l.pile+=o.carry,this.mapDirty=!0),o.carry=0}},this.units.push(o),o}spawnImp(t){let e=this.teams[t].heart,n=this.makeUnit(t,"imp",e.x+.5+(this.rand()-.5),e.z+.5+(this.rand()-.5));return this.emit({type:"spawn",id:n.id,team:t}),n}spawnCreature(t,e,n,s,r=1){let a=this.teams[t].portal||this.teams[t].heart,o=this.makeUnit(t,e,n??a.x+.5,s??a.z+.5);return r>1&&this.setLevel(o,r),this.emit({type:"spawn",id:o.id,team:t,kind:e}),o}setLevel(t,e){let n=bt[t.kind];if(!n)return;t.lvl=e;let s=1+(e-1)*.12,r=t.hp/t.maxhp;t.maxhp=Math.round(n.hp*s),t.hp=t.maxhp*r}unitById(t){return this.units.find(e=>e.id===t)}unitsOnTile(t,e){return this.units.filter(n=>!n.dead&&!n.held&&Math.floor(n.x)===t&&Math.floor(n.z)===e)}nearestUnit(t,e,n,s=99){let r=null,a=s;for(let o of this.units){if(o.dead||o.held||!n(o))continue;let l=Math.hypot(o.x-t,o.z-e);l<a&&(a=l,r=o)}return r}nearestWalk(t,e){for(let n=1;n<6;n++)for(let s=-n;s<=n;s++)for(let r=-n;r<=n;r++){let a=this.tile(t+r,e+s);if(a&&this.isWalk(a))return{x:t+r,z:e+s}}return null}creatures(t){return this.units.filter(e=>e.team===t&&!e.dead&&e.kind!=="imp"&&!e.prisoner)}stat(t,e){let n=bt[t.kind],s=1+(t.lvl-1)*.12;return n[e]*(e==="atk"?s:1)}damage(t,e,n,s,r){if(t.dead||t.held)return;let a=e;if(t.kind!=="imp"){let o=bt[t.kind].armor;a=Math.max(1,a-o)}t.possessed&&(a*=.8),t.hp-=a,t.hitT=.25,this.emit({type:"hit",id:t.id,x:t.x,z:t.z,amt:Math.round(a),team:t.team}),n&&n.kind!=="imp"&&(n.xp+=a*.05),t.hp<=0&&this.kill(t,n,r??(n?n.team:-1))}kill(t,e,n){t.dead=!0,t.hp=0,t.carryDrop(),t.possessed&&this.unpossess(t.team),n>=0&&n!==t.team&&(this.teams[n].stats.kills++,e&&e.kind!=="imp"&&(e.xp+=25));let s=this.tile(Math.floor(t.x),Math.floor(t.z));if(t.kind!=="imp"&&n>=0&&s&&this.ownTerritory(s,n)&&(this.teams[n].roomCount.prison||0)>this.units.filter(r=>r.prisoner&&r.captor===n&&!r.dead).length&&this.rand()<.45){let r=this.tiles.findIndex(a=>a.t===k.ROOM&&a.own===n&&a.room==="prison");if(r>=0){let a=this.makeUnit(t.team,t.kind,r%this.W+.5,Math.floor(r/this.W)+.5);a.prisoner=!0,a.captor=n,a.hp=a.maxhp*.3,this.setLevel(a,t.lvl),this.emit({type:"note",team:n,text:`Captured a ${bt[t.kind].name}! Turn it or ransom it in the Army panel.`})}}if(this.emit({type:"death",id:t.id,x:t.x,z:t.z,team:t.team,kind:t.kind}),t.team===0||t.team===1){let r=this.teams[t.team],a=r.hand.indexOf(t.id);a>=0&&r.hand.splice(a,1)}}dijkstra(t,e){let n=this.W*this.H,s=new Float32Array(n).fill(Bs),r=new la;for(let a of t)s[a]=0,r.push(0,a);for(;r.size;){let a=r.pop(),o=a%this.W,l=a/this.W|0,c=s[a];for(let[h,d]of Un){let u=o+h,f=l+d;if(!this.in(u,f))continue;let g=f*this.W+u,x=e(this.tiles[g],u,f);if(x<0)continue;let m=c+x;m<s[g]&&(s[g]=m,r.push(m,g))}}return s}doorBlocks(t,e){return t.trap&&Bt[t.trap.type].door&&t.trap.built&&t.trap.team!==e}computeFields(){for(let t of[0,1]){let e=1-t,n=[],s=[];this.tiles.forEach((l,c)=>{(l.t===k.ROOM||l.t===k.HEART)&&l.own===e&&n.push(c),this.ownTerritory(l,t)&&s.push(c)});let r=l=>this.isWalk(l)?this.doorBlocks(l,t)?7:1:-1;this.fields.raid[t]=this.dijkstra(n,r),this.fields.home[t]=this.dijkstra(s,r);let a=this.teams[e].heart,o=a?[this.idx(a.x,a.z)]:n.slice(0,1);this.fields.dig[t]=this.dijkstra(o,(l,c)=>l.t===k.HARD||l.t===k.SEAL?-1:(this.mode==="match"&&(t===0&&c>27),Ue.has(l.t)?3:this.doorBlocks(l,t)?7:1))}this.fieldDirty=!1}computeGuard(){for(let t of[0,1]){let e=[];for(let s of this.units)s.dead||s.held||s.team===t||s.prisoner||!this.canSee(t,s)||!this.tile(Math.floor(s.x),Math.floor(s.z))||(this.mode==="home"||this.nearOwn(t,Math.floor(s.x),Math.floor(s.z),3))&&e.push(this.idx(Math.floor(s.x),Math.floor(s.z)));let n=this.teams[t].alarm;n&&n.t>0&&e.push(this.idx(n.x,n.z)),this.fields.guard[t]=e.length?this.dijkstra(e,s=>this.isWalk(s)&&!this.doorBlocks(s,t)?1:-1):null}}nearOwn(t,e,n,s){for(let r=-s;r<=s;r++)for(let a=-s;a<=s;a++){let o=this.tile(e+a,n+r);if(o&&this.ownTerritory(o,t))return!0}return!1}computeVis(){for(let t of[0,1]){let e=this.vis[t];e.fill(0);let n=(s,r,a)=>{for(let o=-a;o<=a;o++)for(let l=-a;l<=a;l++){if(l*l+o*o>a*a+1)continue;let c=s+l,h=r+o;if(!this.in(c,h))continue;let d=h*this.W+c;e[d]=1,this.tiles[d].seen[t]=1}};for(let s=0;s<this.H;s++)for(let r=0;r<this.W;r++){let a=this.tiles[s*this.W+r];this.ownTerritory(a,t)&&n(r,s,1)}for(let s of this.units)!s.dead&&!s.held&&s.team===t&&!s.prisoner&&n(Math.floor(s.x),Math.floor(s.z),s.kind==="duskwing"?6:s.kind==="imp"?3:4)}}canSee(t,e){return e.team===t?!0:!(!this.vis[t][this.idx(Math.floor(e.x),Math.floor(e.z))]||e.invisible&&!e.revealT&&!this.units.some(s=>!s.dead&&!s.held&&s.team===t&&Ce(s,e)<1.8))}setPhase(t,e){this.phase=t,this.phaseLeft=e;let n=t==="clash"||t==="final"||t==="free"||t==="raid";if(this.mode==="match")for(let s=1;s<this.H-1;s++)for(let r of[27,28]){let a=this.tile(r,s);n&&a.t===k.SEAL?(a.t=a.under,a.own=-1):!n&&a.t!==k.SEAL&&a.t!==k.HARD&&(a.under=this.isWalk(a)?k.FLOOR:Ue.has(a.t)?a.t:k.ROCK,a.t=k.SEAL,a.own=-1,a.room=null,a.trap=null)}if(!n&&this.mode==="match"){for(let s of this.units){if(s.dead||s.held||s.prisoner)continue;if(s.team===0?s.x>=27:s.x<29){s.carry>0&&s.kind!=="imp"&&(this.creditSteal(s.team,s.carry),s.carry=0);let a=this.teams[s.team].heart;s.x=a.x+.5+(this.rand()-.5)*2,s.z=a.z+.5+(this.rand()-.5)*2,s.path=null,s.job=null}s.kind!=="imp"&&(s.mode="guard")}for(let s of this.teams)s.possess&&this.unpossess(s.id)}else this.mode==="match"&&this.say(0,"clash");this.mapDirty=!0,this.fieldDirty=!0,this.emit({type:"phase",phase:t})}creditSteal(t,e){let n=this.addGold(t,e);return this.teams[t].stats.stolen+=e,this.emit({type:"stolen",team:t,amt:e}),this.rand()<.4&&this.say(t,"stole"),n}standingValue(t){let e=0;for(let n of this.tiles)n.own===t&&(n.t===k.ROOM&&n.room!=="decoy"&&(e+=1),n.trap&&n.trap.built&&n.trap.team===t&&(e+=1));return this.teams[t].heartDead||(e+=10),e}destruction(t){let e=this.teams[t],n=e.standing,s=e.stats.destroyed;return s+n>0?s/(s+n):0}stars(t){let e=1-t,n=this.destruction(e);return(n>=.5?1:0)+(this.teams[e].heartDead?1:0)+(n>=.999?1:0)}result(){let t=this.stars(0),e=this.stars(1),n=this.teams[0].stats,s=this.teams[1].stats,r=-1,a="";return t!==e?(r=t>e?0:1,a="stars"):n.stolen!==s.stolen?(r=n.stolen>s.stolen?0:1,a="gold stolen"):n.kills!==s.kills&&(r=n.kills>s.kills?0:1,a="kills"),{winner:r,why:a,stars:[t,e],stolen:[n.stolen,s.stolen],kills:[n.kills,s.kills],pct:[this.destruction(1),this.destruction(0)]}}structureHit(t,e,n,s,r){let a=this.tile(e,n);if(!a)return;let o=r&&(r.kind==="cinderfiend"?2:r.kind==="ogrok"||r.kind==="colossus"?1.5:1),l=s*(o||1);if(a.t===k.HEART){let c=this.teams[t];if(c.heartDead)return;if(c.heartHp-=l,this.rand()<.05&&this.say(t,"heartHit"),this.emit({type:"shit",x:e+.5,z:n+.5,team:t}),c.heartGold>0&&r&&r.carry<bt[r.kind].carry){let h=Math.min(c.heartGold,l*1.5,bt[r.kind].carry-r.carry);c.heartGold-=h,r.carry+=h,this.mapDirtyGold=!0}if(c.heartHp<=0){c.heartDead=!0,c.heartHp=0,this.teams[1-t].stats.destroyed+=0,c.stats.destroyed+=10;for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++){let u=this.tile(c.heart.x+d,c.heart.z+h);u.t=k.FLOOR,u.own=-1}c.heartGold>0&&(this.tile(c.heart.x,c.heart.z).pile+=c.heartGold,c.heartGold=0);for(let h of this.creatures(t))h.happy=Math.max(0,h.happy-30);this.emit({type:"heartDead",team:t,x:c.heart.x+.5,z:c.heart.z+.5}),this.mapDirty=!0,this.fieldDirty=!0}return}if(a.t===k.ROOM&&a.own===t){if(a.hp-=l,this.emit({type:"shit",x:e+.5,z:n+.5,team:t}),a.room==="treasury"&&a.gold>0&&r&&r.carry<bt[r.kind].carry){let c=Math.min(a.gold,l*2,bt[r.kind].carry-r.carry);a.gold-=c,r.carry+=c,this.mapDirtyGold=!0,this.rand()<.08&&this.say(t,"steal")}a.hp<=0&&(a.room!=="decoy"&&(this.teams[t].stats.destroyed+=1),a.room==="treasury"&&a.gold>0&&(a.pile+=a.gold,a.gold=0),a.trap&&(a.trap.built&&(this.teams[t].stats.destroyed+=1),a.trap=null),a.t=k.FLOOR,a.own=-1,a.room=null,this.mapDirty=!0,this.fieldDirty=!0,this.recountDirty=!0,this.emit({type:"wreck",x:e+.5,z:n+.5,team:t}))}}trapHit(t,e,n,s){let r=this.tile(t,e);if(!r||!r.trap)return;let a=s&&s.kind==="cinderfiend"?2:s&&(s.kind==="ogrok"||s.kind==="colossus")?1.5:1;if(r.trap.hp-=n*a,this.emit({type:"shit",x:t+.5,z:e+.5,team:r.trap.team}),r.trap.hp<=0){let o=r.trap.team;r.trap.built&&(this.teams[o].stats.destroyed+=1),r.trap=null,this.mapDirty=!0,this.fieldDirty=!0,this.emit({type:"wreck",x:t+.5,z:e+.5,team:o})}}fireTrap(t,e,n,s,r){let a=n.trap,o=Bt[a.type],l=a.team,c=a.corridor?1.3:1,h=(d,u=t+.5,f=e+.5)=>this.units.filter(g=>!g.dead&&!g.held&&!g.prisoner&&g.team!==l&&Math.hypot(g.x-u,g.z-f)<d);switch(this.teams[1-l].revealed.add(this.idx(t,e)),a.type){case"spike":s&&this.damage(s,o.dmg*c,null,"trap",l);break;case"alarm":this.teams[l].alarm={x:t,z:e,t:12};for(let d of h(4.5))d.revealT=8;this.emit({type:"note",team:l,text:"Alarm! Guards are on their way."});break;case"gas":this.fx.push({kind:"gas",team:l,x:t+.5,z:e+.5,r:1.7,t:6,dmg:o.dmg*c});break;case"flame":{let[d,u]=a.dir;for(let f of this.units){if(f.dead||f.held||f.team===l)continue;let g=f.x-(t+.5),x=f.z-(e+.5),m=g*d+x*u,p=Math.abs(g*u-x*d);m>-.4&&m<3.6&&p<.8&&this.damage(f,o.dmg*c,null,"trap",l)}this.emit({type:"flame",x:t+.5,z:e+.5,dx:d,dz:u});break}case"boulder":{let[d,u]=a.dir;this.fx.push({kind:"boulder",team:l,x:t+.5,z:e+.5,dx:d,dz:u,t:6,hit:new Set,dmg:o.dmg*c}),n.trap=null,this.mapDirty=!0;break}case"freeze":for(let d of h(2.3))d.freeze=3,this.damage(d,o.dmg,null,"trap",l);this.emit({type:"freeze",x:t+.5,z:e+.5});break;case"pit":if(s&&(this.damage(s,o.dmg*c,null,"trap",l),!s.dead)){s.carryDrop();let d=this.teams[s.team].portal||this.teams[s.team].heart;s.x=d.x+.5,s.z=d.z+.5,s.stun=3,s.path=null,this.emit({type:"note",team:l,text:"Trapdoor dropped a raider back to its own side."})}n.trap=null,this.mapDirty=!0,this.fieldDirty=!0;break;case"lightning":{let d={x:t+.5,z:e+.5},u=new Set;for(let f=0;f<3;f++){let g=this.nearestUnit(d.x,d.z,x=>x.team!==l&&!u.has(x.id)&&!x.prisoner,4.5);if(!g)break;u.add(g.id),this.emit({type:"zap",x1:d.x,z1:d.z,x2:g.x,z2:g.z}),this.damage(g,o.dmg*c*(g.kind==="shardknight"?.5:1),null,"trap",l),d=g}break}default:break}n.trap&&(n.trap.armed=!1,n.trap.cd=o.rearm),this.emit({type:"trap",trap:a.type,x:t+.5,z:e+.5,team:l,manual:!!r})}updateTraps(t){for(let e=0;e<this.H;e++)for(let n=0;n<this.W;n++){let s=this.tiles[e*this.W+n],r=s.trap;if(!r||!r.built)continue;let a=Bt[r.type];if(!a.door){if(!r.armed){a.rearm>0&&(r.cd-=t,r.cd<=0&&(r.armed=!0));continue}if(r.type==="blades"){if(r.cd-=t,r.cd<=0){r.cd=a.rearm;for(let o of this.units)!o.dead&&!o.held&&o.team!==r.team&&!o.prisoner&&Math.hypot(o.x-n-.5,o.z-e-.5)<1.25&&this.damage(o,a.dmg,null,"trap",r.team)}continue}if(r.type==="tar"){for(let o of this.unitsOnTile(n,e))o.team!==r.team&&o.kind!=="duskwing"&&(o.slow=Math.max(o.slow,1.2));continue}if(r.type==="flame"||r.type==="boulder"){let[o,l]=r.dir,c=null;for(let h=0;h<=3&&!c;h++)for(let d of this.unitsOnTile(n+o*h,e+l*h))if(d.team!==r.team&&!d.prisoner&&(r.type!=="boulder"||d.kind!=="duskwing")){c=d;break}c&&!this.teams[r.team].manualOnly&&this.fireTrap(n,e,s,c);continue}for(let o of this.unitsOnTile(n,e)){if(o.team===r.team||o.prisoner||o.kind==="duskwing"&&(r.type==="spike"||r.type==="pit"||r.type==="gas"))continue;let l=this.idx(n,e);if(!(o.kind==="skulker"&&(o.lastTrapTile!==l&&(o.lastTrapTile=l,o.dodged=this.rand()<.7?l:-1),o.dodged===l))){this.fireTrap(n,e,s,o);break}}}}for(let e of this.fx){if(e.t-=t,e.kind==="gas")for(let n of this.units)!n.dead&&!n.held&&n.team!==e.team&&n.kind!=="duskwing"&&Math.hypot(n.x-e.x,n.z-e.z)<e.r&&this.damage(n,e.dmg*t,null,"gas",e.team);if(e.kind==="boulder"){let n=e.x+e.dx*5*t,s=e.z+e.dz*5*t,r=this.tile(Math.floor(n),Math.floor(s));if(!r||!this.isWalk(r)){e.t=0,this.emit({type:"boom",x:e.x,z:e.z});continue}e.x=n,e.z=s;for(let a of this.units)!a.dead&&!a.held&&a.team!==e.team&&a.kind!=="duskwing"&&!e.hit.has(a.id)&&Math.hypot(a.x-e.x,a.z-e.z)<.8&&(e.hit.add(a.id),this.damage(a,e.dmg,null,"boulder",e.team),a.stun=Math.max(a.stun,1));r.trap&&Bt[r.trap.type].door&&r.trap.team!==e.team&&(this.trapHit(Math.floor(n),Math.floor(s),400,null),e.t=0)}}this.fx=this.fx.filter(e=>e.t>0);for(let e of this.teams)e.alarm&&(e.alarm.t-=t,e.alarm.t<=0&&(e.alarm=null))}impBFS(t,e=80){let n=this.W,s=this.idx(Math.floor(t.x),Math.floor(t.z)),r=new Int32Array(this.W*this.H).fill(-2),a=new Int16Array(this.W*this.H),o=[s];r[s]=-1;let l=0,c=[];for(;l<o.length;){let h=o[l++];if(c.push(h),a[h]>e)continue;let d=h%n,u=h/n|0;for(let[f,g]of Un){let x=d+f,m=u+g;if(!this.in(x,m))continue;let p=m*n+x;if(r[p]!==-2)continue;let w=this.tiles[p];!this.isWalk(w)||this.doorBlocks(w,t.team)||(r[p]=h,a[p]=a[h]+1,o.push(p))}}return{prev:r,dist:a,order:c}}pathTo(t,e){let n=[];for(;e>=0;)n.push(e),e=t[e];return n.reverse(),n.shift(),n.map(s=>({x:s%this.W,z:s/this.W|0}))}findImpJob(t){let e=t.team,{prev:n,dist:s,order:r}=this.impBFS(t),a=new Map;for(let h of this.units)h.kind==="imp"&&h.job&&h!==t&&!h.dead&&a.set(h.job.key,(a.get(h.job.key)||0)+1);let o=null,l=Bs,c=(h,d)=>{h<l&&(l=h,o=d)};for(let h of r){let d=s[h];if(d*1>l)break;let u=this.tiles[h],f=h%this.W,g=h/this.W|0;if(t.carry>=60||t.carry>0&&u.pile===0&&!1){(u.t===k.ROOM&&u.own===e&&u.room==="treasury"&&u.gold<he.treasury.cap||u.t===k.HEART&&u.own===e&&!this.teams[e].heartDead&&this.teams[e].heartGold<5e3)&&c(d-5,{kind:"deposit",x:f,z:g,key:"dep"+h+Math.random(),dest:h});continue}u.pile>0&&(this.ownTerritory(u,e)||this.nearOwn(e,f,g,3))&&c(d-2,{kind:"pile",x:f,z:g,key:"pile"+h,dest:h}),u.trap&&u.trap.team===e&&!u.trap.built&&(a.get("b"+h)||0)<1&&c(d+1,{kind:"build",x:f,z:g,key:"b"+h,dest:h});for(let[x,m]of Un){let p=this.tile(f+x,g+m);if(!p)continue;let w=this.idx(f+x,g+m);p.mark[e]&&Ue.has(p.t)&&(a.get("d"+w)||0)<2&&c(d+2,{kind:"dig",x:f+x,z:g+m,key:"d"+w,dest:h})}u.t===k.FLOOR&&(a.get("c"+h)||0)<1&&this.adjOwn(f,g,e)&&(this.mode!=="match"||(e===0?f<27:f>28)||this.phase==="clash"||this.phase==="final")&&c(d+1,{kind:"claim",x:f,z:g,key:"c"+h,dest:h}),u.t===k.CLAIM&&u.own===1-e&&this.adjOwn(f,g,e)&&!u.trap&&(a.get("c"+h)||0)<1&&c(d+9,{kind:"convert",x:f,z:g,key:"c"+h,dest:h})}return t.carry>0,o&&(o.path=this.pathTo(n,o.dest),o.work=0),o}adjOwn(t,e,n){for(let[s,r]of Un){let a=this.tile(t+s,e+r);if(a&&this.ownTerritory(a,n))return!0}return!1}updateImp(t,e){if(t.stun>0)return;let n=2.7*(t.slapped>0?1.5:1)*(t.slow>0?.4:1)*(t.haste>0?1.5:1),s=this.nearestUnit(t.x,t.z,l=>l.team!==t.team&&l.kind!=="imp"&&!l.prisoner&&this.canSee(t.team,l),2.2);if(s&&!t.job?.flee){t.job={kind:"flee",flee:!0,t:1.2,key:"flee"+t.id};let l=t.x-s.x,c=t.z-s.z,h=Math.hypot(l,c)||1;t.fleeDir=[l/h,c/h]}if(t.job&&t.job.flee){t.job.t-=e,this.moveFree(t,t.fleeDir[0],t.fleeDir[1],n*1.1,e),t.job.t<=0&&(t.job=null);return}if(t.think=(t.think||0)-e,!t.job){if(t.think>0){this.wander(t,e,n*.5);return}if(t.think=.6+this.rand()*.6,t.job=this.findImpJob(t),!t.job)return}let r=t.job,a=this.tile(r.x,r.z);if(r.kind==="dig"&&(!a.mark[t.team]||!Ue.has(a.t))||r.kind==="claim"&&a.t!==k.FLOOR||r.kind==="pile"&&a.pile<=0||r.kind==="build"&&(!a.trap||a.trap.built)||r.kind==="convert"&&!(a.t===k.CLAIM&&a.own===1-t.team)){t.job=null;return}if(r.path&&r.path.length){this.followPath(t,r.path,n,e)==="blocked"&&(t.job=null);return}t.working=!0;let o=t.slapped>0?2:1;if(r.kind==="dig"){t.face=[r.x+.5-t.x,r.z+.5-t.z],r.work+=e*o,t.anim+=e*12,this.rand()<e*3&&this.emit({type:"dig",x:r.x+.5,z:r.z+.5});let l=a.t===k.GOLD?.9:a.t===k.GEM?1.4:1.5;if(a.t===k.GEM)r.work>=l&&(r.work=0,t.carry+=40,this.emit({type:"coin",x:t.x,z:t.z}),t.carry>=120&&(t.job=null));else if(r.work>=l*(a.t===k.GOLD?2.6:1)){let c=a.t===k.GOLD;a.t=k.FLOOR,a.mark=[0,0],a.own=-1,c&&(a.pile+=a.gold,a.gold=0,this.emit({type:"coin",x:r.x+.5,z:r.z+.5})),this.mapDirty=!0,this.fieldDirty=!0,this.onDug(r.x,r.z,t.team),t.job=null}}else if(r.kind==="claim"||r.kind==="convert")r.work+=e*o,t.anim+=e*8,r.work>=(r.kind==="claim"?.9:2.5)&&(a.t=k.CLAIM,a.own=t.team,this.mapDirty=!0,this.fieldDirty=!0,t.job=null,a.feature&&this.featureHook&&this.featureHook(r.x,r.z,t.team,"claim"));else if(r.kind==="pile"){let l=Math.min(a.pile,200-t.carry);a.pile-=l,t.carry+=l,this.mapDirty=!0,t.job=null}else if(r.kind==="deposit"){let l=this.addGold(t.team,t.carry);t.carry-=l,l>0&&this.emit({type:"coin",x:t.x,z:t.z}),t.job=null,t.carry>0&&(t.think=1.5)}else r.kind==="build"?(r.work+=e*o,t.anim+=e*10,r.work>=2.2&&(a.trap.built=1,a.trap.armed=!0,this.mapDirty=!0,this.fieldDirty=!0,t.job=null,this.emit({type:"built",x:r.x+.5,z:r.z+.5}))):t.job=null}onDug(t,e,n){let s=this.tile(t,e);this.emit({type:"dug",x:t+.5,z:e+.5,team:n}),s.feature&&this.featureHook&&this.featureHook(t,e,n,"dug")}passableFor(t,e,n){let s=this.tile(e,n);return!(!s||!this.isWalk(s)||t.kind!=="wailwraith"&&this.doorBlocks(s,t.team))}moveFree(t,e,n,s,r){let a=Math.hypot(e,n);if(a<1e-4)return;e/=a,n/=a,t.fx=e,t.fz=n,t.anim+=r*s*3;let o=t.x+e*s*r,l=t.z+n*s*r;this.passableFor(t,Math.floor(o),Math.floor(t.z))&&(t.x=o),this.passableFor(t,Math.floor(t.x),Math.floor(l))&&(t.z=l);let c=Math.floor(t.x),h=Math.floor(t.z),d=t.x-c,u=t.z-h,f=.22;d<f&&!this.passableFor(t,c-1,h)&&(t.x=c+f),d>1-f&&!this.passableFor(t,c+1,h)&&(t.x=c+1-f),u<f&&!this.passableFor(t,c,h-1)&&(t.z=h+f),u>1-f&&!this.passableFor(t,c,h+1)&&(t.z=h+1-f)}moveTo(t,e,n,s,r){let a=e-t.x,o=n-t.z,l=Math.hypot(a,o);if(l<.08)return!0;let c=Math.min(s*r,l);return t.fx=a/l,t.fz=o/l,t.x+=t.fx*c,t.z+=t.fz*c,t.anim+=r*s*3,l<=s*r}followPath(t,e,n,s){let r=e[0];return!this.passableFor(t,r.x,r.z)&&!(t.kind==="imp"&&this.isWalk(this.tile(r.x,r.z)))?"blocked":(this.moveTo(t,r.x+.5,r.z+.5,n,s)&&e.shift(),"ok")}stepField(t,e,n,s,r){let a=Math.floor(t.x),o=Math.floor(t.z),l=this.idx(a,o);if(!e||e[l]>=Bs)return"none";if(e[l]===0)return"arrived";let c=null,h=e[l];for(let[u,f]of Yh){let g=a+u,x=o+f,m=this.idx(g,x);if(!this.in(g,x)||u&&f&&(!this.isWalk(this.tile(a+u,o))||!this.isWalk(this.tile(a,o+f))))continue;let p=e[m]+(u&&f?.41:0);p<h-.01&&(h=p,c=[g,x])}if(!c)return"none";let d=this.tile(c[0],c[1]);return t.kind!=="wailwraith"&&this.doorBlocks(d,t.team)?r?{door:c}:"none":(this.moveTo(t,c[0]+.5,c[1]+.5,n,s),"ok")}wander(t,e,n){if(t.wt=(t.wt||0)-e,t.wt<=0||!t.wdest){t.wt=2+this.rand()*3;let s=Math.floor(t.x),r=Math.floor(t.z),a=null;if(t.kind!=="imp"){let o=["lair","pit","hatchery","library"][Math.floor(this.rand()*4)];for(let l=1;l<9&&!a;l++)for(let c=0;c<6;c++){let h=s+Math.round((this.rand()-.5)*2*l),d=r+Math.round((this.rand()-.5)*2*l),u=this.tile(h,d);if(u&&u.t===k.ROOM&&u.own===t.team&&u.room===o){a={x:h,z:d};break}}}if(!a)for(let o=0;o<8;o++){let l=s+Math.round((this.rand()-.5)*6),c=r+Math.round((this.rand()-.5)*6),h=this.tile(l,c);if(h&&this.ownTerritory(h,t.team)&&this.passableFor(t,l,c)){a={x:l,z:c};break}}t.wdest=a?{x:a.x+.2+this.rand()*.6,z:a.z+.2+this.rand()*.6}:null}if(t.wdest){let s=t.wdest.x-t.x,r=t.wdest.z-t.z;Math.hypot(s,r)>.15?this.moveFree(t,s,r,n,e):t.wdest=null}}enemyInRange(t,e){return this.nearestUnit(t.x,t.z,n=>n.team!==t.team&&!n.prisoner&&this.canSee(t.team,n),e)}attackUnit(t,e,n){let s=bt[t.kind];t.cd=s.rate*(t.slapped>0?.7:1)*(t.haste>0?.6:1),t.atkAnim=.3,t.fx=e.x-t.x,t.fz=e.z-t.z;let r=this.stat(t,"atk")*n*(t.happy<30?.75:1)*(t.possessed?1.3:1);if(t.kind==="gloomfang"&&this.rand()<.25&&(r*=2),t.kind==="shardknight"&&(e.kind==="hexcaster"||e.kind==="mirewitch")&&(r*=1.5),t.kind==="ogrok"&&e.kind==="imp"&&(r*=2),s.range>2?this.emit({type:"shot",kind:t.kind,x1:t.x,z1:t.z,x2:e.x,z2:e.z,team:t.team}):this.emit({type:"swing",id:t.id}),this.damage(e,r,t),t.kind==="hexcaster")for(let a of this.units)a!==e&&!a.dead&&!a.held&&a.team!==t.team&&Ce(a,e)<1.3&&this.damage(a,r*.6,t);t.kind==="sporeling"&&(e.poison=3)}healNear(t){let e=bt[t.kind],n=null,s=.85;for(let r of this.units)if(!r.dead&&!r.held&&r.team===t.team&&r.kind!=="imp"&&!r.prisoner&&Ce(r,t)<e.range){let a=r.hp/r.maxhp;a<s&&(s=a,n=r)}return n?(n.hp=Math.min(n.maxhp,n.hp+this.stat(t,"atk")*3),t.cd=e.rate,t.atkAnim=.3,this.emit({type:"heal",x:n.x,z:n.z}),!0):!1}useAbility(t){if(t.abilityCd>0)return!1;let e=t.kind;if(e==="ogrok"||e==="colossus"||e==="stonehide"||e==="mawling"){for(let n of this.units)!n.dead&&!n.held&&n.team!==t.team&&Ce(n,t)<2.2&&(this.damage(n,this.stat(t,"atk")*1.6,t),n.stun=Math.max(n.stun,1));this.emit({type:"pound",x:t.x,z:t.z}),t.abilityCd=6}else if(e==="skulker")t.dash=.5,t.revealT=0,t.abilityCd=6,this.emit({type:"dash",id:t.id});else if(e==="duskwing"){for(let n=-5;n<=5;n++)for(let s=-5;s<=5;s++){let r=Math.floor(t.x)+s,a=Math.floor(t.z)+n,o=this.tile(r,a);o&&o.trap&&o.trap.team!==t.team&&this.teams[t.team].revealed.add(this.idx(r,a))}this.emit({type:"screech",x:t.x,z:t.z}),t.abilityCd=5}else if(e==="mirewitch"){for(let n of this.units)!n.dead&&!n.held&&n.team===t.team&&Ce(n,t)<3&&(n.hp=Math.min(n.maxhp,n.hp+n.maxhp*.3));this.emit({type:"heal",x:t.x,z:t.z,big:!0}),t.abilityCd=8}else if(e==="wailwraith"){for(let n of this.units)!n.dead&&!n.held&&n.team!==t.team&&Ce(n,t)<3&&(n.slow=3);this.emit({type:"wail",x:t.x,z:t.z}),t.abilityCd=5}else{let n=this.enemyInRange(t,bt[t.kind].range+.6);if(n)this.attackUnit(t,n,2.5),t.abilityCd=5;else{let s=this.structNear(t);if(s)this.hitStruct(t,s,2.5),t.abilityCd=5;else return!1}}return!0}structNear(t,e=1.3){let n=Math.floor(t.x),s=Math.floor(t.z),r=null,a=e;for(let o=-1;o<=1;o++)for(let l=-1;l<=1;l++){let c=n+l,h=s+o,d=this.tile(c,h);if(!d||!((d.t===k.ROOM||d.t===k.HEART)&&d.own>=0&&d.own!==t.team||d.trap&&d.trap.team!==t.team&&(d.trap.built||Bt[d.trap.type].door)&&(Bt[d.trap.type].door||this.teams[t.team].revealed.has(this.idx(c,h)))))continue;let f=Math.hypot(c+.5-t.x,h+.5-t.z);f<a&&(a=f,r={x:c,z:h})}return r}hitStruct(t,e,n=1){let s=bt[t.kind];t.cd=s.rate*(t.slapped>0?.7:1),t.atkAnim=.3,t.fx=e.x+.5-t.x,t.fz=e.z+.5-t.z;let r=this.tile(e.x,e.z),a=this.stat(t,"atk")*n*(t.possessed?1.3:1);r.trap&&r.trap.team!==t.team&&r.t!==k.HEART&&(Bt[r.trap.type].door||r.t!==k.ROOM)?this.trapHit(e.x,e.z,a,t):this.structureHit(r.own,e.x,e.z,a,t),this.emit({type:"swing",id:t.id})}updateCreature(t,e){let n=bt[t.kind];if(t.prisoner){t.turning>0&&(t.turning-=e,t.turning<=0&&(t.prisoner=!1,t.team=t.captor,t.hp=t.maxhp*.6,t.mode="guard",this.emit({type:"note",team:t.captor,text:`The ${n.name} now serves you.`})));return}if(t.stun>0||t.freeze>0||t.poison>0&&(t.poison-=e,this.damage(t,5*e,null,"poison"),t.dead))return;t.cd-=e,t.abilityCd-=e;let s=n.speed*(t.slapped>0?1.4:1)*(t.haste>0?1.5:1)*(t.slow>0?.4:1)*(t.happy<30?.85:1)*(t.carry>0?.8:1)*(t.dash>0?3:1);t.dash>0&&(t.dash-=e),t.revealT>0&&(t.revealT-=e);let r=this.tile(Math.floor(t.x),Math.floor(t.z));if(r&&this.ownTerritory(r,t.team)){let h=.01;r.room==="lair"&&(h=.04),r.room==="hatchery"&&t.kind==="mawling"&&(h=.12),r.room==="pit"&&this.roomsTouch(t.team,"pit","hatchery")&&(h=.06),t.hp=Math.min(t.maxhp,t.hp+t.maxhp*h*e),r.room==="pit"&&t.mode==="guard"&&(t.xp+=e*1.2),r.room==="library"&&(t.kind==="hexcaster"||t.kind==="mirewitch")&&(t.xp+=e*(this.roomsTouch(t.team,"library","lair")?2:1))}let a=[0,30,80,160,280];if(t.lvl<5&&t.xp>=a[t.lvl]&&this.mode!=="raidLocked"&&(this.setLevel(t,t.lvl+1),t.hp=Math.min(t.maxhp,t.hp+t.maxhp*.2),this.emit({type:"level",id:t.id,lvl:t.lvl,team:t.team})),t.kind==="wailwraith"&&(t.wailCd-=e,t.wailCd<=0&&this.enemyInRange(t,2.5))){t.wailCd=5;for(let d of this.units)!d.dead&&!d.held&&d.team!==t.team&&Ce(d,t)<2.5&&(d.slow=2);this.emit({type:"wail",x:t.x,z:t.z})}if(t.possessed){this.updatePossessed(t,e,s);return}if(t.kind==="mirewitch"&&t.cd<=0&&this.healNear(t))return;let o=this.enemyInRange(t,n.range+.25);if(o){t.cd<=0&&this.attackUnit(t,o,1),t.fx=o.x-t.x,t.fz=o.z-t.z;return}if(t.abilityCd<=0&&(t.kind==="ogrok"||t.kind==="colossus")&&this.units.filter(h=>!h.dead&&!h.held&&h.team!==t.team&&Ce(h,t)<2).length>=3){this.useAbility(t);return}let l=this.enemyInRange(t,t.mode==="raid"?3.5:5);if(t.mode==="raid"){if(t.carry>=n.carry*.95||t.carry>0&&!this.anyEnemyGold(t.team)){let u=this.stepField(t,this.fields.home[t.team],s,e,!0);if(u==="arrived"?(this.creditSteal(t.team,t.carry),t.carry=0):u&&u.door?this.hitDoorTile(t,u.door):u==="none"&&t.carry>0&&r&&this.ownTerritory(r,t.team)&&(this.creditSteal(t.team,t.carry),t.carry=0),u!=="none")return}if(l){this.moveFree(t,l.x-t.x,l.z-t.z,s,e);return}let h=this.structNear(t);if(h){t.cd<=0&&this.hitStruct(t,h);return}let d=this.stepField(t,this.fields.raid[t.team],s,e,!0);if(d&&d.door){this.hitDoorTile(t,d.door);return}if(d==="none"||d==="arrived"){if(t.kind==="burrower"||t.digger){this.burrow(t,e,s*(t.digger?.7:1));return}this.wander(t,e,s*.4)}return}if(l){this.moveFree(t,l.x-t.x,l.z-t.z,s,e);return}let c=this.fields.guard[t.team];if(c){let h=this.idx(Math.floor(t.x),Math.floor(t.z));if(c[h]<22&&this.stepField(t,c,s,e,!1)==="ok")return}if(r&&!this.ownTerritory(r,t.team)){let h=this.stepField(t,this.fields.home[t.team],s,e,!0);if(h&&h.door&&this.hitDoorTile(t,h.door),h!=="none")return}this.wander(t,e,s*.45)}anyEnemyGold(t){let e=1-t;return!this.teams[e].heartDead&&this.teams[e].heartGold>0?!0:this.tiles.some(n=>n.t===k.ROOM&&n.own===e&&n.room==="treasury"&&n.gold>0)}hitDoorTile(t,[e,n]){if(t.cd>0)return;let s=bt[t.kind];t.cd=s.rate,t.atkAnim=.3,t.fx=e+.5-t.x,t.fz=n+.5-t.z,this.trapHit(e,n,this.stat(t,"atk"),t),this.emit({type:"swing",id:t.id})}burrow(t,e,n){let s=this.fields.dig[t.team],r=Math.floor(t.x),a=Math.floor(t.z);if(!s)return;let o=null,l=s[this.idx(r,a)];for(let[h,d]of Un){let u=r+h,f=a+d;if(!this.in(u,f))continue;let g=s[this.idx(u,f)];g<l&&(l=g,o=[u,f])}if(!o){this.wander(t,e,n*.4);return}let c=this.tile(o[0],o[1]);if(Ue.has(c.t)){t.digT=(t.digT||0)+e,t.fx=o[0]+.5-t.x,t.fz=o[1]+.5-t.z,t.atkAnim=.2,this.rand()<e*3&&this.emit({type:"dig",x:o[0]+.5,z:o[1]+.5}),t.digT>1.1&&(t.digT=0,c.t===k.GOLD&&t.kind==="burrower"?t.carry=Math.min(bt.burrower.carry,t.carry+40):c.t===k.GOLD&&(c.pile+=c.gold),c.t=k.FLOOR,c.own=-1,c.mark=[0,0],this.mapDirty=!0,this.fieldDirty=!0);return}this.moveTo(t,o[0]+.5,o[1]+.5,n,e)}updatePossessed(t,e,n){t.possessed-=e;let s=t.ctrl||{};if(t.possessed<=0){this.unpossess(t.team);return}if((s.mx||s.mz)&&this.moveFree(t,s.mx,s.mz,n*1.15,e),s.ability&&(s.ability=!1,this.useAbility(t)),s.attack&&t.cd<=0){let a=bt[t.kind];if(t.kind==="mirewitch"&&this.healNear(t))return;let o=null,l=Bs;for(let c of this.units){if(c.dead||c.held||c.team===t.team||c.prisoner||!this.canSee(t.team,c))continue;let h=Ce(c,t);if(h>a.range+.6)continue;let d=((c.x-t.x)*t.fx+(c.z-t.z)*t.fz)/(h||1),u=h-d*.8;u<l&&(l=u,o=c)}if(o)this.attackUnit(t,o,1);else{let c=this.structNear(t,1.6);c?this.hitStruct(t,c):(t.cd=.3,t.atkAnim=.3,this.emit({type:"swing",id:t.id}))}}let r=this.tile(Math.floor(t.x),Math.floor(t.z));t.carry>0&&r&&this.ownTerritory(r,t.team)&&(this.creditSteal(t.team,t.carry),t.carry=0)}spawnTick(t,e){let n=this.teams[t];if(n.noSpawn||!n.portal||(n.spawnTimer-=e,n.spawnTimer>0))return;n.spawnTimer=7+this.rand()*3;let s=this.creatures(t),r=n.roomCount.lair||0,a=Math.min(24,3+r);if(s.length>=a)return;let o=n.draft.filter(u=>bt[u].needs.every(([f,g])=>(n.roomCount[f]||0)>=g)&&!(bt[u].rare&&s.some(f=>f.kind===u)));if(!o.length)return;let l=o.map(u=>{let f=s.filter(g=>g.kind===u).length;return(u==="grubling"?.6:1.6)/(1+f*.8)}),c=this.rand()*l.reduce((u,f)=>u+f,0),h=o[0];for(let u=0;u<o.length;u++)if(c-=l[u],c<=0){h=o[u];break}let d=this.spawnCreature(t,h);d.mode="guard",this.emit({type:"note",team:t,text:`A ${bt[h].name} came through your portal.`})}payday(t){let e=this.teams[t],n=this.creatures(t);if(!n.length)return;let s=Math.round(n.reduce((l,c)=>l+bt[c.kind].wage,0)*(this.mode==="match"?.7:1)),r=this.spend(t,s),a=(e.roomCount.hatchery||0)*3,o=(e.roomCount.lair||0)+2;for(let l of n){let c=r?10:-35;n.length>a&&(c-=12),n.length>o&&(c-=8),l.happy=Math.max(0,Math.min(100,l.happy+c))}r?this.emit({type:"note",team:t,text:`Payday: paid ${s} gold in wages.`+(n.length>a?" Some went hungry.":"")}):(this.say(t,"grumpy"),this.emit({type:"note",team:t,text:`Payday: you could not pay ${s} gold. Creatures are grumpy.`}));for(let[l,c]of Ul){let h=n.find(u=>u.kind===l),d=n.find(u=>u.kind===c);h&&d&&this.rand()<.35&&(h.hp*=.85,d.hp*=.85,this.say(t,"rival"))}for(let l of n)l.happy<=0&&this.rand()<.4&&(l.dead=!0,l.removed=!0,this.emit({type:"note",team:t,text:`A ${bt[l.kind].name} quit your dungeon.`}))}step(t){if(this.time+=t,this.recountDirty!==!1&&(this.recount(),this.recountDirty=!1),this.fieldTimer-=t,(this.fieldDirty||this.fieldTimer<=0)&&(this.computeFields(),this.fieldTimer=1),this.visTimer-=t,this.visTimer<=0&&(this.computeVis(),this.computeGuard(),this.visTimer=.3),this.phases&&this.phase!=="over"&&(this.phaseLeft-=t,this.phaseLeft<=0)){this.phaseIdx++;let n=this.phases[this.phaseIdx];n?this.setPhase(n[0],n[1]):(this.phase="over",this.emit({type:"over",result:this.result()}))}for(let n of this.teams)n.heartDead||(n.mana=Math.min(200+this.libraryTiles(n.id)*20,n.mana+t*(2+this.libraryTiles(n.id)*.3))),n.payTimer-=t,n.payTimer<=0&&(n.payTimer=60,n.noSpawn||this.payday(n.id)),this.spawnTick(n.id,t),!n.heartDead&&this.mode==="match"&&this.addGold(n.id,t*6);for(let n of this.units)if(!(n.dead||n.held)){n.hitT-=t,n.atkAnim-=t,n.dropT-=t;for(let s of["stun","slow","freeze","haste","slapped"])n[s]>0&&(n[s]-=t);n.kind==="imp"?this.updateImp(n,t):this.updateCreature(n,t)}let e=this.units.filter(n=>!n.dead&&!n.held&&!n.prisoner);for(let n=0;n<e.length;n++)for(let s=n+1;s<e.length;s++){let r=e[n],a=e[s],o=a.x-r.x,l=a.z-r.z,c=o*o+l*l,h=.42;if(c>h*h||c<1e-6)continue;let d=Math.sqrt(c),u=(h-d)*.5,f=o/d*u,g=l/d*u;!r.possessed&&this.passableFor(r,Math.floor(r.x-f),Math.floor(r.z-g))&&(r.x-=f,r.z-=g),!a.possessed&&this.passableFor(a,Math.floor(a.x+f),Math.floor(a.z+g))&&(a.x+=f,a.z+=g)}if(this.updateTraps(t),this.secTimer-=t,this.secTimer<=0){this.secTimer=.5;for(let n of this.teams)n.standing=this.standingValue(n.id);this.units=this.units.filter(n=>!n.dead||this.time-(n.deadAt??(n.deadAt=this.time))<3),this.mode==="match"&&this.phase!=="over"&&(this.stars(0)===3||this.stars(1)===3)&&(this.phase="over",this.emit({type:"over",result:this.result()}))}}};function Ce(i,t){return Math.hypot(i.x-t.x,i.z-t.z)}var Zh={4:[2,2],6:[3,2],9:[3,3],12:[4,3],16:[4,4]},Hl={easy:{raidFrac:.4,handCd:9,spellCd:8,react:.35,imps:5,traps:.5},normal:{raidFrac:.55,handCd:5,spellCd:5,react:.7,imps:7,traps:1},hard:{raidFrac:.65,handCd:2.5,spellCd:3,react:1,imps:9,traps:1.4}},os=class{constructor(t,e,n="normal"){this.w=t,this.team=e,this.L=Hl[n]||Hl.normal,this.level=n,this.plan=[],this.reserved=new Set,this.corridors=[],this.t=0,this.handT=0,this.spellT=0,this.raidSent=!1,this.lastPhase=null,this.trapT=0,this.tunnelsDone=0}ownHalf(t){return this.w.mode!=="match"?!0:this.team===0?t<=26:t>=29}wishlist(){let t=this.w.teams[this.team],e={treasury:9,lair:9,workshop:9,hatchery:9,library:4};for(let r of t.draft)for(let[a,o]of bt[r].needs)e[a]=Math.max(e[a]||0,o);let n=["treasury","lair","workshop","hatchery","library","pit","prison"],s=[];for(let r of n)e[r]&&s.push([r,Math.min(16,e[r]<=4?4:e[r]<=6?6:e[r]<=9?9:16)]);return this.level!=="easy"&&s.push(["decoy",4]),s}rectOk(t,e,n,s){let r=this.w;for(let a=e;a<e+s;a++)for(let o=t;o<t+n;o++){let l=r.tile(o,a);if(!l||!this.ownHalf(o)||this.reserved.has(r.idx(o,a))||!(Ue.has(l.t)&&l.t!==k.GEM||l.t===k.FLOOR||l.t===k.CLAIM&&l.own===this.team)||o<=1||a<=1||o>=r.W-2||a>=r.H-2)return!1}return!0}touches(t,e,n,s){let r=this.w;for(let a=e-1;a<=e+s;a++)for(let o=t-1;o<=t+n;o++){if(o>=t&&o<t+n&&a>=e&&a<e+s||(o<t||o>=t+n)&&(a<e||a>=e+s))continue;let c=r.tile(o,a);if(c&&(r.ownTerritory(c,this.team)||this.reserved.has(r.idx(o,a))))return!0}return!1}placeRect(t,e){let n=this.w,[s,r]=Zh[e],a=n.teams[this.team].heart,o=null,l=1e9;for(let[c,h]of[[s,r],[r,s]])for(let d=2;d<n.H-2-h;d++)for(let u=2;u<n.W-2-c;u++){if(!this.rectOk(u,d,c,h)||!this.touches(u,d,c,h))continue;let f=0;for(let p=d;p<d+h;p++)for(let w=u;w<u+c;w++)Ue.has(n.tile(w,p).t)&&f++;let g=u+c/2,x=d+h/2,m=Math.hypot(g-a.x,x-a.z)+f*.15+n.rand()*1.5;t==="decoy"&&(m=-Math.hypot(g-a.x,x-a.z)*.5+n.rand()),m<l&&(l=m,o={room:t,x0:u,z0:d,w:c,h})}if(!o)return null;for(let c=o.z0;c<o.z0+o.h;c++)for(let h=o.x0;h<o.x0+o.w;h++)this.reserved.add(n.idx(h,c));return this.plan.push(o),o}planTunnel(t){let e=this.w,n=[];for(let c=0;c<e.W;c++){let h=e.tile(c,t);h&&h.t===k.FLOOR&&this.ownHalf(c)&&n.push(e.idx(c,t))}if(!n.length)return;let s=e.dijkstra(n,(c,h)=>!this.ownHalf(h)||c.t===k.HARD||c.t===k.SEAL||c.t===k.GEM?-1:c.t===k.GOLD?2:Ue.has(c.t)?1:.2),r=-1,a=1e9;if(e.tiles.forEach((c,h)=>{e.ownTerritory(c,this.team)&&s[h]<a&&(a=s[h],r=h)}),r<0)return;let o=[],l=r;for(let c=0;c<80&&s[l]>0;c++){let h=l%e.W,d=l/e.W|0,u=-1,f=s[l];for(let[g,x]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!e.in(h+g,d+x))continue;let m=e.idx(h+g,d+x);s[m]<f&&(f=s[m],u=m)}if(u<0)break;l=u,o.push(l)}for(let c of o){let h=c%e.W,d=c/e.W|0;e.markDig(this.team,h,d),this.reserved.add(c)}this.corridors.push(o)}update(t){let e=this.w;if(e.phase==="over"||(this.t-=t,this.handT-=t,this.spellT-=t,this.trapT-=t,e.phase!==this.lastPhase&&(this.onPhase(e.phase),this.lastPhase=e.phase),this.t>0))return;this.t=.5;let n=e.teams[this.team],s=e.goldOf(this.team);if(!this.plan.length){for(let[l,c]of this.wishlist())this.placeRect(l,c);let o=e.teams[this.team].heart;if(e.tiles.forEach((l,c)=>{let h=c%e.W,d=c/e.W|0;l.t===k.GOLD&&this.ownHalf(h)&&Math.hypot(h-o.x,d-o.z)<13&&e.markDig(this.team,h,d)}),e.mode==="match"){let l=[7,28];this.planTunnel(l[this.team===0?0:1]),this.planTunnel(l[this.team===0?1:0])}}for(let o of this.plan)for(let l=o.z0;l<o.z0+o.h;l++)for(let c=o.x0;c<o.x0+o.w;c++){let h=e.tile(c,l);Ue.has(h.t)&&!h.mark[this.team]&&e.markDig(this.team,c,l)}let r=this.building()?150:400;for(let o of this.plan)for(let l=o.z0;l<o.z0+o.h;l++)for(let c=o.x0;c<o.x0+o.w;c++){let h=e.tile(c,l);h.t===k.CLAIM&&h.own===this.team&&!h.trap&&e.goldOf(this.team)>he[o.room].cost+r&&e.placeRoom(this.team,c,l,o.room)}e.units.filter(o=>o.team===this.team&&o.kind==="imp"&&!o.dead).length<this.L.imps&&s>e.impPrice(this.team)+(this.building()?150:400)&&e.buyImp(this.team),this.trapT<=0&&s>450&&(this.trapT=3/this.L.traps,this.placeTraps()),(e.phase==="clash"||e.phase==="final"||e.mode!=="match")&&this.fight()}building(){return this.w.phase==="build"||this.w.phase==="rebuild"}placeTraps(){let t=this.w,e=[];for(let c of this.corridors)c.forEach((h,d)=>{let u=t.tiles[h];u.t===k.CLAIM&&u.own===this.team&&!u.trap&&e.push({i:h,k:d,door:d===c.length-3||d===c.length-2})});let n=this.plan.find(c=>c.room==="decoy");if(n)for(let c=n.z0;c<n.z0+n.h;c++)for(let h=n.x0;h<n.x0+n.w;h++){let d=t.tile(h,c);d.t===k.ROOM&&!d.trap&&e.push({i:t.idx(h,c),k:0,door:!1,decoy:!0})}if(!e.length)return;let s=e[Math.floor(t.rand()*e.length)],r=s.i%t.W,a=s.i/t.W|0,l=(s.door?["steeldoor","wooddoor"]:s.decoy?["gas","spike","freeze","blades","lightning"]:["spike","flame","boulder","gas","freeze","lightning","pit","tar","alarm","blades"]).filter(c=>t.canTrap(this.team,c)&&t.goldOf(this.team)>Bt[c].cost+200);l.length&&t.placeTrap(this.team,r,a,l[Math.floor(t.rand()*l.length)])}onPhase(t){let e=this.w;(t==="clash"||t==="final")&&(this.raidSent=!1,this.raidAt=e.time+(t==="final"?6:14)+e.rand()*6)}fight(){let t=this.w,e=t.teams[this.team],n=t.creatures(this.team).filter(r=>!r.held);if(!this.raidSent&&t.time>=(this.raidAt||0)&&t.mode==="match"){this.raidSent=!0;let r=n.slice().sort((o,l)=>l.maxhp*bt[l.kind].atk-o.maxhp*bt[o.kind].atk),a=Math.max(1,Math.round(r.length*this.L.raidFrac));r.forEach((o,l)=>{l===0&&r.length>2||l<=a&&t.setMode(this.team,o.id,"raid")}),e.hand.length}for(let r of n)r.mode==="raid"&&r.hp<r.maxhp*.22&&t.rand()<this.L.react*.5&&t.setMode(this.team,r.id,"guard");t.mode==="match"&&t.time>(this.raidAt||0)+50&&n.filter(r=>r.mode==="raid").length<2&&n.length>3&&t.rand()<.05&&(this.raidSent=!1,this.raidAt=t.time+5);let s=t.units.filter(r=>!r.dead&&!r.held&&r.team!==this.team&&r.kind!=="imp"&&!r.prisoner&&t.canSee(this.team,r)&&t.nearOwn(this.team,Math.floor(r.x),Math.floor(r.z),1));if(s.length&&this.handT<=0){this.handT=this.L.handCd;let r=s[Math.floor(t.rand()*s.length)],a=n.filter(o=>o.mode==="guard"&&!t.enemyInRange(o,3)&&t.ownTerritory(t.tile(Math.floor(o.x),Math.floor(o.z)),this.team)).sort((o,l)=>Ce(l,r)-Ce(o,r));if(a.length&&Ce(a[0],r)>4&&t.grab(this.team,a[0].id)){let o=this.dropSpot(r);o?t.drop(this.team,o.x,o.z):t.drop(this.team,Math.floor(a[0].x),Math.floor(a[0].z))}}if(this.spellT<=0&&s.length){this.spellT=this.L.spellCd;let r=null,a=0;for(let o of s){let l=s.filter(c=>Ce(o,c)<1.6).length;l>a&&(a=l,r=o)}if(r&&(a>=2||r.hp<120)&&e.mana>=80)t.castSpell(this.team,"lightning",r.x,r.z);else{let o=n.filter(l=>l.hp<l.maxhp*.5&&t.ownTerritory(t.tile(Math.floor(l.x),Math.floor(l.z)),this.team));o.length&&e.mana>=60&&t.castSpell(this.team,"heal",o[0].x,o[0].z)}}if(t.rand()<this.L.react)for(let r=0;r<t.tiles.length;r++){let a=t.tiles[r];if(!a.trap||a.trap.team!==this.team||!a.trap.built||!a.trap.armed||!Bt[a.trap.type].manual)continue;let o=r%t.W,l=r/t.W|0;if(a.trap.type==="lightning"){s.some(u=>Math.hypot(u.x-o-.5,u.z-l-.5)<3)&&t.triggerTrap(this.team,o,l);continue}let[c,h]=a.trap.dir,d=0;for(let u=1;u<=4;u++)d+=t.unitsOnTile(o+c*u,l+h*u).filter(f=>f.team!==this.team).length;d>=1&&t.triggerTrap(this.team,o,l)}}dropSpot(t){let e=this.w;for(let n=0;n<3;n++)for(let s=-n;s<=n;s++)for(let r=-n;r<=n;r++){let a=Math.floor(t.x)+r,o=Math.floor(t.z)+s,l=e.tile(a,o);if(l&&e.ownTerritory(l,this.team))return{x:a,z:o}}return null}};function Vl(i,t,e,n={}){let s=new os(i,t,n.level||"normal"),r=i.teams[t];for(let[h,d]of s.wishlist())s.placeRect(h,d);for(let h of s.plan)for(let d=h.z0;d<h.z0+h.h;d++)for(let u=h.x0;u<h.x0+h.w;u++){let f=i.tile(u,d);f.t=k.CLAIM,f.own=t,f.mark=[0,0],f.gold=0}let a=r.heart;for(let h of s.plan){let d=h.x0,u=h.z0;for(;d!==a.x||u!==a.z;){let f=i.tile(d,u);f.t!==k.HEART&&f.t!==k.PORTAL&&f.t!==k.ROOM&&(f.t===k.CLAIM&&f.own===t||(f.t=k.CLAIM,f.own=t)),d!==a.x&&(i.rand()<.5||u===a.z)?d+=Math.sign(a.x-d):u+=Math.sign(a.z-u)}}i.teams[t].heartGold=Math.max(i.teams[t].heartGold,e+4e3);for(let h of s.plan)for(let d=h.z0;d<h.z0+h.h;d++)for(let u=h.x0;u<h.x0+h.w;u++)i.placeRoom(t,u,d,h.room);i.recount();let o=[];i.tiles.forEach((h,d)=>{h.t===k.CLAIM&&h.own===t&&o.push(d)}),s.corridors=[o],i.teams[t].heartGold=99999;let l=n.traps??8;for(let h=0;h<l*3&&l>0;h++){let d=i.tiles.filter(u=>u.trap).length;s.placeTraps(),i.tiles.filter(u=>u.trap).length>d&&l--}for(let h of i.tiles)h.trap&&h.trap.team===t&&(h.trap.built=1,h.trap.armed=!0);i.teams[t].heartGold=0;let c=n.loot??e;return i.addGold(t,c),i.mapDirty=!0,i.fieldDirty=!0,s}var ol="170";var Jh=0,Gl=1,Kh=2;var jc=1,jh=2,wn=3,Xn=0,Fe=1,sn=2,Gn=0,Ui=1,Wl=2,Xl=3,$l=4,Qh=5,ai=100,td=101,ed=102,nd=103,id=104,sd=200,rd=201,ad=202,od=203,Va=204,Ga=205,ld=206,cd=207,hd=208,dd=209,ud=210,fd=211,pd=212,md=213,gd=214,Wa=0,Xa=1,$a=2,Fi=3,qa=4,Ya=5,Za=6,Ja=7,ll=0,xd=1,_d=2,Wn=0,yd=1,vd=2,Md=3,bd=4,Sd=5,wd=6,Td=7;var Qc=300,zi=301,Bi=302,Ka=303,ja=304,Wr=306,Qa=1e3,ci=1001,to=1002,We=1003,Ed=1004;var Hs=1005;var hn=1006,ca=1007;var hi=1008;var Rn=1009,th=1010,eh=1011,vs=1012,cl=1013,di=1014,dn=1015,Cs=1016,hl=1017,dl=1018,Hi=1020,nh=35902,ih=1021,sh=1022,rn=1023,rh=1024,ah=1025,Ni=1026,Vi=1027,ul=1028,fl=1029,oh=1030,pl=1031;var ml=1033,ur=33776,fr=33777,pr=33778,mr=33779,eo=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37808,co=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,xo=37816,_o=37817,yo=37818,vo=37819,Mo=37820,bo=37821,gr=36492,So=36494,wo=36495,lh=36283,To=36284,Eo=36285,Ao=36286;var xr=2300,Ro=2301,ha=2302,ql=2400,Yl=2401,Zl=2402;var Ad=3200,Rd=3201;var ch=0,Cd=1,Vn="",Oe="srgb",$i="srgb-linear",Xr="linear",te="srgb";var _i=7680;var Jl=519,Id=512,Pd=513,Ld=514,hh=515,Dd=516,Ud=517,Nd=518,Od=519,Kl=35044,dh=35048;var jl="300 es",En=2e3,_r=2001,$n=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var da=Math.PI/180,Co=180/Math.PI;function Is(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ee[i&255]+Ee[i>>8&255]+Ee[i>>16&255]+Ee[i>>24&255]+"-"+Ee[t&255]+Ee[t>>8&255]+"-"+Ee[t>>16&15|64]+Ee[t>>24&255]+"-"+Ee[e&63|128]+Ee[e>>8&255]+"-"+Ee[e>>16&255]+Ee[e>>24&255]+Ee[n&255]+Ee[n>>8&255]+Ee[n>>16&255]+Ee[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function kd(i,t){return(i%t+t)%t}function ua(i,t,e){return(1-e)*i+e*t}function ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],w=s[1],v=s[4],M=s[7],O=s[2],A=s[5],R=s[8];return r[0]=a*x+o*w+l*O,r[3]=a*m+o*v+l*A,r[6]=a*p+o*M+l*R,r[1]=c*x+h*w+d*O,r[4]=c*m+h*v+d*A,r[7]=c*p+h*M+d*R,r[2]=u*x+f*w+g*O,r[5]=u*m+f*v+g*A,r[8]=u*p+f*M+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=u*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},fa=new Dt;function uh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fd(){let i=yr("canvas");return i.style.display="block",i}var Ql={};function xs(i){i in Ql||(Ql[i]=!0,console.warn(i))}function zd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Bd(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Yt={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===te&&(i.r=An(i.r),i.g=An(i.g),i.b=An(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===te&&(i.r=Oi(i.r),i.g=Oi(i.g),i.b=Oi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Vn?Xr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function An(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var tc=[.64,.33,.3,.6,.15,.06],ec=[.2126,.7152,.0722],nc=[.3127,.329],ic=new Dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new Dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[$i]:{primaries:tc,whitePoint:nc,transfer:Xr,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:ec,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:tc,whitePoint:nc,transfer:te,toXYZ:ic,fromXYZ:sc,luminanceCoefficients:ec,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}});var yi,Io=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{yi===void 0&&(yi=yr("canvas")),yi.width=t.width,yi.height=t.height;let n=yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=yr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=An(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(An(e[n]/255)*255):e[n]=An(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vd=0,vr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=Is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(pa(s[a].image)):r.push(pa(s[a]))}else r=pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Io.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gd=0,$e=class i extends $n{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ci,s=ci,r=hn,a=hi,o=rn,l=Rn,c=i.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Is(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qa:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qa:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=Qc;$e.DEFAULT_ANISOTROPY=1;var ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(f+1)/2,O=(p+1)/2,A=(h+u)/4,R=(d+x)/4,I=(g+m)/4;return v>M&&v>O?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=A/n,r=R/n):M>O?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=I/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=R/r,s=I/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-x)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends $n{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $e(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new vr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mr=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lo=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=x;return}if(d!==x||l!==u||c!==f||h!==g){let m=1-o,p=l*u+c*f+h*g+d*x,w=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let O=Math.sqrt(v),A=Math.atan2(O,p*w);m=Math.sin(m*A)/O,o=Math.sin(o*A)/O}let M=o*w;if(l=l*m+u*M,c=c*m+f*M,h=h*m+g*M,d=d*m+x*M,m===1-o){let O=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=O,c*=O,h*=O,d*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ma.copy(this).projectOnVector(t),this.sub(ma)}reflect(t){return this.sub(ma.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ma=new L,rc=new un,In=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vs.copy(n.boundingBox)),Vs.applyMatrix4(t.matrixWorld),this.union(Vs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),Gs.subVectors(this.max,cs),vi.subVectors(t.a,cs),Mi.subVectors(t.b,cs),bi.subVectors(t.c,cs),On.subVectors(Mi,vi),kn.subVectors(bi,Mi),Qn.subVectors(vi,bi);let e=[0,-On.z,On.y,0,-kn.z,kn.y,0,-Qn.z,Qn.y,On.z,0,-On.x,kn.z,0,-kn.x,Qn.z,0,-Qn.x,-On.y,On.x,0,-kn.y,kn.x,0,-Qn.y,Qn.x,0];return!ga(e,vi,Mi,bi,Gs)||(e=[1,0,0,0,1,0,0,0,1],!ga(e,vi,Mi,bi,Gs))?!1:(Ws.crossVectors(On,kn),e=[Ws.x,Ws.y,Ws.z],ga(e,vi,Mi,bi,Gs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yn=[new L,new L,new L,new L,new L,new L,new L,new L],tn=new L,Vs=new In,vi=new L,Mi=new L,bi=new L,On=new L,kn=new L,Qn=new L,cs=new L,Gs=new L,Ws=new L,ti=new L;function ga(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ti.fromArray(i,r);let o=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),l=t.dot(ti),c=e.dot(ti),h=n.dot(ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wd=new In,hs=new L,xa=new L,qn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);let e=hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(xa)),this.expandByPoint(hs.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vn=new L,_a=new L,Xs=new L,Fn=new L,ya=new L,$s=new L,va=new L,Ms=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_a.copy(t).add(e).multiplyScalar(.5),Xs.copy(e).sub(t).normalize(),Fn.copy(this.origin).sub(_a);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Xs),o=Fn.dot(this.direction),l=-Fn.dot(Xs),c=Fn.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_a).addScaledVector(Xs,u),f}intersectSphere(t,e){vn.subVectors(t.center,this.origin);let n=vn.dot(this.direction),s=vn.dot(vn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,n,s,r){ya.subVectors(e,t),$s.subVectors(n,t),va.crossVectors(ya,$s);let a=this.direction.dot(va),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,t);let l=o*this.direction.dot($s.crossVectors(Fn,$s));if(l<0)return null;let c=o*this.direction.dot(ya.cross(Fn));if(c<0||l+c>a)return null;let h=-o*Fn.dot(va);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),a=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,x=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xd,t,$d)}lookAt(t,e,n){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),zn.crossVectors(n,Ve),zn.lengthSq()===0&&(Math.abs(n.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),zn.crossVectors(n,Ve)),zn.normalize(),qs.crossVectors(Ve,zn),s[0]=zn.x,s[4]=qs.x,s[8]=Ve.x,s[1]=zn.y,s[5]=qs.y,s[9]=Ve.y,s[2]=zn.z,s[6]=qs.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],w=n[3],v=n[7],M=n[11],O=n[15],A=s[0],R=s[4],I=s[8],S=s[12],y=s[1],C=s[5],V=s[9],z=s[13],X=s[2],K=s[6],$=s[10],et=s[14],W=s[3],rt=s[7],ut=s[11],St=s[15];return r[0]=a*A+o*y+l*X+c*W,r[4]=a*R+o*C+l*K+c*rt,r[8]=a*I+o*V+l*$+c*ut,r[12]=a*S+o*z+l*et+c*St,r[1]=h*A+d*y+u*X+f*W,r[5]=h*R+d*C+u*K+f*rt,r[9]=h*I+d*V+u*$+f*ut,r[13]=h*S+d*z+u*et+f*St,r[2]=g*A+x*y+m*X+p*W,r[6]=g*R+x*C+m*K+p*rt,r[10]=g*I+x*V+m*$+p*ut,r[14]=g*S+x*z+m*et+p*St,r[3]=w*A+v*y+M*X+O*W,r[7]=w*R+v*C+M*K+O*rt,r[11]=w*I+v*V+M*$+O*ut,r[15]=w*S+v*z+M*et+O*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*d-s*c*d-r*o*u+n*c*u+s*o*f-n*l*f)+x*(+e*l*f-e*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+e*c*d-e*o*f-r*a*d+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*d+e*o*u+s*a*d-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],w=d*m*c-x*u*c+x*l*f-o*m*f-d*l*p+o*u*p,v=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,M=h*x*c-g*d*c+g*o*f-a*x*f-h*o*p+a*d*p,O=g*d*l-h*x*l-g*o*u+a*x*u+h*o*m-a*d*m,A=e*w+n*v+s*M+r*O;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return t[0]=w*R,t[1]=(x*u*r-d*m*r-x*s*f+n*m*f+d*s*p-n*u*p)*R,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*R,t[3]=(d*l*r-o*u*r-d*s*c+n*u*c+o*s*f-n*l*f)*R,t[4]=v*R,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*R,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*f+e*l*f)*R,t[8]=M*R,t[9]=(g*d*r-h*x*r-g*n*f+e*x*f+h*n*p-e*d*p)*R,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*R,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*f-e*o*f)*R,t[12]=O*R,t[13]=(h*x*s-g*d*s+g*n*u-e*x*u-h*n*m+e*d*m)*R,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*R,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*u+e*o*u)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,x=a*h,m=a*d,p=o*d,w=l*c,v=l*h,M=l*d,O=n.x,A=n.y,R=n.z;return s[0]=(1-(x+p))*O,s[1]=(f+M)*O,s[2]=(g-v)*O,s[3]=0,s[4]=(f-M)*A,s[5]=(1-(u+p))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+v)*R,s[9]=(m-w)*R,s[10]=(1-(u+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Si.set(s[0],s[1],s[2]).length(),a=Si.set(s[4],s[5],s[6]).length(),o=Si.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],en.copy(this);let c=1/r,h=1/a,d=1/o;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=d,en.elements[9]*=d,en.elements[10]*=d,e.setFromRotationMatrix(en),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=En){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),f,g;if(o===En)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===_r)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=En){let l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),u=(e+t)*c,f=(n+s)*h,g,x;if(o===En)g=(a+r)*d,x=-2*d;else if(o===_r)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Si=new L,en=new Qt,Xd=new L(0,0,0),$d=new L(1,1,1),zn=new L,qs=new L,Ve=new L,ac=new Qt,oc=new un,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oc.setFromEuler(this),this.setFromQuaternion(oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qd=0,lc=new L,wi=new un,Mn=new Qt,Ys=new L,ds=new L,Yd=new L,Zd=new un,cc=new L(1,0,0),hc=new L(0,1,0),dc=new L(0,0,1),uc={type:"added"},Jd={type:"removed"},Ti={type:"childadded",child:null},Ma={type:"childremoved",child:null},Se=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=Is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new fn,n=new un,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Dt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.multiply(wi),this}rotateOnWorldAxis(t,e){return wi.setFromAxisAngle(t,e),this.quaternion.premultiply(wi),this}rotateX(t){return this.rotateOnAxis(cc,t)}rotateY(t){return this.rotateOnAxis(hc,t)}rotateZ(t){return this.rotateOnAxis(dc,t)}translateOnAxis(t,e){return lc.copy(t).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cc,t)}translateY(t){return this.translateOnAxis(hc,t)}translateZ(t){return this.translateOnAxis(dc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(ds,Ys,this.up):Mn.lookAt(Ys,ds,this.up),this.quaternion.setFromRotationMatrix(Mn),s&&(Mn.extractRotation(s.matrixWorld),wi.setFromRotationMatrix(Mn),this.quaternion.premultiply(wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jd),Ma.child=t,this.dispatchEvent(Ma),Ma.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,t,Yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,Zd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Se.DEFAULT_UP=new L(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=new L,bn=new L,ba=new L,Sn=new L,Ei=new L,Ai=new L,fc=new L,Sa=new L,wa=new L,Ta=new L,Ea=new ee,Aa=new ee,Ra=new ee,oi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),bn.subVectors(n,e),ba.subVectors(t,e);let a=nn.dot(nn),o=nn.dot(bn),l=nn.dot(ba),c=bn.dot(bn),h=bn.dot(ba),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Sn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sn.x),l.addScaledVector(a,Sn.y),l.addScaledVector(o,Sn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ea.setScalar(0),Aa.setScalar(0),Ra.setScalar(0),Ea.fromBufferAttribute(t,e),Aa.fromBufferAttribute(t,n),Ra.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ea,r.x),a.addScaledVector(Aa,r.y),a.addScaledVector(Ra,r.z),a}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),bn.subVectors(t,e),nn.cross(bn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),nn.cross(bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ei.subVectors(s,n),Ai.subVectors(r,n),Sa.subVectors(t,n);let l=Ei.dot(Sa),c=Ai.dot(Sa);if(l<=0&&c<=0)return e.copy(n);wa.subVectors(t,s);let h=Ei.dot(wa),d=Ai.dot(wa);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Ei,a);Ta.subVectors(t,r);let f=Ei.dot(Ta),g=Ai.dot(Ta);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ai,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return fc.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(fc,o);let p=1/(m+x+u);return a=x*p,o=u*p,e.copy(n).addScaledVector(Ei,a).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Zs={h:0,s:0,l:0};function Ca(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Yt.workingColorSpace){if(t=kd(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ca(a,r,t+1/3),this.g=Ca(a,r,t),this.b=Ca(a,r,t-1/3)}return Yt.toWorkingColorSpace(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){let n=fh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return Yt.fromWorkingColorSpace(Ae.copy(this),t),Math.round(ke(Ae.r*255,0,255))*65536+Math.round(ke(Ae.g*255,0,255))*256+Math.round(ke(Ae.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(Ae.copy(this),e);let n=Ae.r,s=Ae.g,r=Ae.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(Ae.copy(this),e),t.r=Ae.r,t.g=Ae.g,t.b=Ae.b,t}getStyle(t=Oe){Yt.fromWorkingColorSpace(Ae.copy(this),t);let e=Ae.r,n=Ae.g,s=Ae.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bn),this.setHSL(Bn.h+t,Bn.s+e,Bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bn),t.getHSL(Zs);let n=ua(Bn.h,Zs.h,e),s=ua(Bn.s,Zs.s,e),r=ua(Bn.l,Zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ae=new Ot;Ot.NAMES=fh;var Kd=0,Yn=class extends $n{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Is(),this.name="",this.blending=Ui,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Ga,this.blendEquation=ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Va&&(n.blendSrc=this.blendSrc),this.blendDst!==Ga&&(n.blendDst=this.blendDst),this.blendEquation!==ai&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Le=class extends Yn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xe=new L,Js=new kt,Xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Js.fromBufferAttribute(this,e),Js.applyMatrix3(t),this.setXY(e,Js.x,Js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kl&&(t.usage=this.usage),t}};var br=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Sr=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var me=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},jd=0,Je=new Qt,Ia=new Se,Ri=new L,Ge=new In,us=new In,be=new L,ze=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?Sr:br)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Dt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new me(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ge.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,Ge.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,Ge.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(Ge.min),this.boundingBox.expandByPoint(Ge.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ge.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];us.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(Ge.min,us.min),Ge.expandByPoint(be),be.addVectors(Ge.max,us.max),Ge.expandByPoint(be)):(Ge.expandByPoint(us.min),Ge.expandByPoint(us.max))}Ge.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)be.fromBufferAttribute(o,c),l&&(Ri.fromBufferAttribute(t,c),be.add(Ri)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;let c=new L,h=new L,d=new L,u=new kt,f=new kt,g=new kt,x=new L,m=new L;function p(I,S,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,y),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[I].add(x),o[S].add(x),o[y].add(x),l[I].add(m),l[S].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let I=0,S=w.length;I<S;++I){let y=w[I],C=y.start,V=y.count;for(let z=C,X=C+V;z<X;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new L,M=new L,O=new L,A=new L;function R(I){O.fromBufferAttribute(s,I),A.copy(O);let S=o[I];v.copy(S),v.sub(O.multiplyScalar(O.dot(S))).normalize(),M.crossVectors(A,S);let C=M.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,C)}for(let I=0,S=w.length;I<S;++I){let y=w[I],C=y.start,V=y.count;for(let z=C,X=C+V;z<X;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new Xe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pc=new Qt,ei=new Ms,Ks=new qn,mc=new L,js=new L,Qs=new L,tr=new L,Pa=new L,er=new L,gc=new L,nr=new L,Xt=class extends Se{constructor(t=new ze,e=new Le){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){er.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Pa.fromBufferAttribute(d,t),a?er.addScaledVector(Pa,h):er.addScaledVector(Pa.sub(e),h))}e.add(er)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),ei.copy(t.ray).recast(t.near),!(Ks.containsPoint(ei.origin)===!1&&(ei.intersectSphere(Ks,mc)===null||ei.origin.distanceToSquared(mc)>(t.far-t.near)**2))&&(pc.copy(r).invert(),ei.copy(t.ray).applyMatrix4(pc),!(n.boundingBox!==null&&ei.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ei)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=w,O=v;M<O;M+=3){let A=o.getX(M),R=o.getX(M+1),I=o.getX(M+2);s=ir(this,p,t,n,c,h,d,A,R,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);s=ir(this,a,t,n,c,h,d,w,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=a[m.materialIndex],w=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=w,O=v;M<O;M+=3){let A=M,R=M+1,I=M+2;s=ir(this,p,t,n,c,h,d,A,R,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let w=m,v=m+1,M=m+2;s=ir(this,a,t,n,c,h,d,w,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Qd(i,t,e,n,s,r,a,o){let l;if(t.side===Fe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Xn,o),l===null)return null;nr.copy(o),nr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(nr);return c<e.near||c>e.far?null:{distance:c,point:nr.clone(),object:i}}function ir(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,js),i.getVertexPosition(l,Qs),i.getVertexPosition(c,tr);let h=Qd(i,t,e,n,js,Qs,tr,gc);if(h){let d=new L;oi.getBarycoord(gc,js,Qs,tr,d),s&&(h.uv=oi.getInterpolatedAttribute(s,o,l,c,d,new kt)),r&&(h.uv1=oi.getInterpolatedAttribute(r,o,l,c,d,new kt)),a&&(h.normal=oi.getInterpolatedAttribute(a,o,l,c,d,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new L,materialIndex:0};oi.getNormal(js,Qs,tr,u.normal),h.face=u,h.barycoord=d}return h}var pn=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(d,2));function g(x,m,p,w,v,M,O,A,R,I,S){let y=M/R,C=O/I,V=M/2,z=O/2,X=A/2,K=R+1,$=I+1,et=0,W=0,rt=new L;for(let ut=0;ut<$;ut++){let St=ut*C-z;for(let Ft=0;Ft<K;Ft++){let ne=Ft*y-V;rt[x]=ne*w,rt[m]=St*v,rt[p]=X,c.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[p]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push(Ft/R),d.push(1-ut/I),et+=1}}for(let ut=0;ut<I;ut++)for(let St=0;St<R;St++){let Ft=u+St+K*ut,ne=u+St+K*(ut+1),Y=u+(St+1)+K*(ut+1),nt=u+(St+1)+K*ut;l.push(Ft,ne,nt),l.push(ne,Y,nt),W+=6}o.addGroup(f,W,S),f+=W,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ie(i){let t={};for(let e=0;e<i.length;e++){let n=Gi(i[e]);for(let s in n)t[s]=n[s]}return t}function tu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var eu={clone:Gi,merge:Ie},nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Yn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nu,this.fragmentShader=iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=tu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},wr=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=En}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Hn=new L,xc=new kt,_c=new kt,Re=class extends wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z),Hn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hn.x,Hn.y).multiplyScalar(-t/Hn.z)}getViewSize(t,e){return this.getViewBounds(t,xc,_c),e.subVectors(_c,xc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(da*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ci=-90,Ii=1,Do=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Ci,Ii,t,e);s.layers=this.layers,this.add(s);let r=new Re(Ci,Ii,t,e);r.layers=this.layers,this.add(r);let a=new Re(Ci,Ii,t,e);a.layers=this.layers,this.add(a);let o=new Re(Ci,Ii,t,e);o.layers=this.layers,this.add(o);let l=new Re(Ci,Ii,t,e);l.layers=this.layers,this.add(l);let c=new Re(Ci,Ii,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Tr=class extends $e{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:zi,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uo=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new pn(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Gn});r.uniforms.tEquirect.value=e;let a=new Xt(s,r),o=e.minFilter;return e.minFilter===hi&&(e.minFilter=hn),new Do(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},La=new L,su=new L,ru=new Dt,Tn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=La.subVectors(n,e).cross(su.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(La),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ru.getNormalMatrix(t),s=this.coplanarPoint(La).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ni=new qn,sr=new L,Ss=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],w=s[13],v=s[14],M=s[15];if(n[0].setComponents(l-r,u-c,m-f,M-p).normalize(),n[1].setComponents(l+r,u+c,m+f,M+p).normalize(),n[2].setComponents(l+a,u+h,m+g,M+w).normalize(),n[3].setComponents(l-a,u-h,m-g,M-w).normalize(),n[4].setComponents(l-o,u-d,m-x,M-v).normalize(),e===En)n[5].setComponents(l+o,u+d,m+x,M+v).normalize();else if(e===_r)n[5].setComponents(o,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ni)}intersectsSprite(t){return ni.center.set(0,0,0),ni.radius=.7071067811865476,ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(ni)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(sr.x=s.normal.x>0?t.max.x:t.min.x,sr.y=s.normal.y>0?t.max.y:t.min.y,sr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function au(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ui=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let w=p*u-a;for(let v=0;v<c;v++){let M=v*d-r;g.push(M,-w,0),x.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let v=w+c*p,M=w+c*(p+1),O=w+1+c*(p+1),A=w+1+c*p;f.push(v,M,A),f.push(M,O,A)}this.setIndex(f),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ou=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fu=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mu=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,gu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yu=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,vu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Mu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Iu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Pu=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Lu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Du=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ou=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ku="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Bu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Vu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Wu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$u=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Zu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ju=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ku=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ju=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Qu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ef=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,af=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,of=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ff=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,xf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_f=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,If=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Of=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ff=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Wf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$f=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Zf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ep=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,np=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,up=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,bp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ep=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ap=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ip=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Lp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Up=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Np=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Op=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,kp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Nt={alphahash_fragment:ou,alphahash_pars_fragment:lu,alphamap_fragment:cu,alphamap_pars_fragment:hu,alphatest_fragment:du,alphatest_pars_fragment:uu,aomap_fragment:fu,aomap_pars_fragment:pu,batching_pars_vertex:mu,batching_vertex:gu,begin_vertex:xu,beginnormal_vertex:_u,bsdfs:yu,iridescence_fragment:vu,bumpmap_pars_fragment:Mu,clipping_planes_fragment:bu,clipping_planes_pars_fragment:Su,clipping_planes_pars_vertex:wu,clipping_planes_vertex:Tu,color_fragment:Eu,color_pars_fragment:Au,color_pars_vertex:Ru,color_vertex:Cu,common:Iu,cube_uv_reflection_fragment:Pu,defaultnormal_vertex:Lu,displacementmap_pars_vertex:Du,displacementmap_vertex:Uu,emissivemap_fragment:Nu,emissivemap_pars_fragment:Ou,colorspace_fragment:ku,colorspace_pars_fragment:Fu,envmap_fragment:zu,envmap_common_pars_fragment:Bu,envmap_pars_fragment:Hu,envmap_pars_vertex:Vu,envmap_physical_pars_fragment:Qu,envmap_vertex:Gu,fog_vertex:Wu,fog_pars_vertex:Xu,fog_fragment:$u,fog_pars_fragment:qu,gradientmap_pars_fragment:Yu,lightmap_pars_fragment:Zu,lights_lambert_fragment:Ju,lights_lambert_pars_fragment:Ku,lights_pars_begin:ju,lights_toon_fragment:tf,lights_toon_pars_fragment:ef,lights_phong_fragment:nf,lights_phong_pars_fragment:sf,lights_physical_fragment:rf,lights_physical_pars_fragment:af,lights_fragment_begin:of,lights_fragment_maps:lf,lights_fragment_end:cf,logdepthbuf_fragment:hf,logdepthbuf_pars_fragment:df,logdepthbuf_pars_vertex:uf,logdepthbuf_vertex:ff,map_fragment:pf,map_pars_fragment:mf,map_particle_fragment:gf,map_particle_pars_fragment:xf,metalnessmap_fragment:_f,metalnessmap_pars_fragment:yf,morphinstance_vertex:vf,morphcolor_vertex:Mf,morphnormal_vertex:bf,morphtarget_pars_vertex:Sf,morphtarget_vertex:wf,normal_fragment_begin:Tf,normal_fragment_maps:Ef,normal_pars_fragment:Af,normal_pars_vertex:Rf,normal_vertex:Cf,normalmap_pars_fragment:If,clearcoat_normal_fragment_begin:Pf,clearcoat_normal_fragment_maps:Lf,clearcoat_pars_fragment:Df,iridescence_pars_fragment:Uf,opaque_fragment:Nf,packing:Of,premultiplied_alpha_fragment:kf,project_vertex:Ff,dithering_fragment:zf,dithering_pars_fragment:Bf,roughnessmap_fragment:Hf,roughnessmap_pars_fragment:Vf,shadowmap_pars_fragment:Gf,shadowmap_pars_vertex:Wf,shadowmap_vertex:Xf,shadowmask_pars_fragment:$f,skinbase_vertex:qf,skinning_pars_vertex:Yf,skinning_vertex:Zf,skinnormal_vertex:Jf,specularmap_fragment:Kf,specularmap_pars_fragment:jf,tonemapping_fragment:Qf,tonemapping_pars_fragment:tp,transmission_fragment:ep,transmission_pars_fragment:np,uv_pars_fragment:ip,uv_pars_vertex:sp,uv_vertex:rp,worldpos_vertex:ap,background_vert:op,background_frag:lp,backgroundCube_vert:cp,backgroundCube_frag:hp,cube_vert:dp,cube_frag:up,depth_vert:fp,depth_frag:pp,distanceRGBA_vert:mp,distanceRGBA_frag:gp,equirect_vert:xp,equirect_frag:_p,linedashed_vert:yp,linedashed_frag:vp,meshbasic_vert:Mp,meshbasic_frag:bp,meshlambert_vert:Sp,meshlambert_frag:wp,meshmatcap_vert:Tp,meshmatcap_frag:Ep,meshnormal_vert:Ap,meshnormal_frag:Rp,meshphong_vert:Cp,meshphong_frag:Ip,meshphysical_vert:Pp,meshphysical_frag:Lp,meshtoon_vert:Dp,meshtoon_frag:Up,points_vert:Np,points_frag:Op,shadow_vert:kp,shadow_frag:Fp,sprite_vert:zp,sprite_frag:Bp},it={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Dt}},envmap:{envMap:{value:null},envMapRotation:{value:new Dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Dt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0},uvTransform:{value:new Dt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Dt},alphaMap:{value:null},alphaMapTransform:{value:new Dt},alphaTest:{value:0}}},cn={basic:{uniforms:Ie([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:Ie([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:Ie([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:Ie([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:Ie([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:Ie([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:Ie([it.points,it.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:Ie([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:Ie([it.common,it.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:Ie([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:Ie([it.sprite,it.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Dt}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distanceRGBA:{uniforms:Ie([it.common,it.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distanceRGBA_vert,fragmentShader:Nt.distanceRGBA_frag},shadow:{uniforms:Ie([it.lights,it.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};cn.physical={uniforms:Ie([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Dt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Dt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Dt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Dt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Dt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Dt}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var rr={r:0,b:0,g:0},ii=new fn,Hp=new Qt;function Vp(i,t,e,n,s,r,a){let o=new Ot(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(w){let v=w.isScene===!0?w.background:null;return v&&v.isTexture&&(v=(w.backgroundBlurriness>0?e:t).get(v)),v}function x(w){let v=!1,M=g(w);M===null?p(o,l):M&&M.isColor&&(p(M,1),v=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===Wr)?(h===void 0&&(h=new Xt(new pn(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Gi(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ii.copy(v.backgroundRotation),ii.x*=-1,ii.y*=-1,ii.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hp.makeRotationFromEuler(ii)),h.material.toneMapped=Yt.getTransfer(M.colorSpace)!==te,(d!==M||u!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,f=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Xt(new ui(2,2),new mn({name:"BackgroundMaterial",uniforms:Gi(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Yt.getTransfer(M.colorSpace)!==te,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,v){w.getRGB(rr,ph(i)),n.buffers.color.setClear(rr.r,rr.g,rr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(o,l)},render:x,addToRenderList:m}}function Gp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(y,C,V,z,X){let K=!1,$=d(z,V,C);r!==$&&(r=$,c(r.object)),K=f(y,z,V,X),K&&g(y,z,V,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(y,C,V,z),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,C,V){let z=V.wireframe===!0,X=n[y.id];X===void 0&&(X={},n[y.id]=X);let K=X[C.id];K===void 0&&(K={},X[C.id]=K);let $=K[z];return $===void 0&&($=u(l()),K[z]=$),$}function u(y){let C=[],V=[],z=[];for(let X=0;X<e;X++)C[X]=0,V[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:V,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,C,V,z){let X=r.attributes,K=C.attributes,$=0,et=V.getAttributes();for(let W in et)if(et[W].location>=0){let ut=X[W],St=K[W];if(St===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(St=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(St=y.instanceColor)),ut===void 0||ut.attribute!==St||St&&ut.data!==St.data)return!0;$++}return r.attributesNum!==$||r.index!==z}function g(y,C,V,z){let X={},K=C.attributes,$=0,et=V.getAttributes();for(let W in et)if(et[W].location>=0){let ut=K[W];ut===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(ut=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(ut=y.instanceColor));let St={};St.attribute=ut,ut&&ut.data&&(St.data=ut.data),X[W]=St,$++}r.attributes=X,r.attributesNum=$,r.index=z}function x(){let y=r.newAttributes;for(let C=0,V=y.length;C<V;C++)y[C]=0}function m(y){p(y,0)}function p(y,C){let V=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;V[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),X[y]!==C&&(i.vertexAttribDivisor(y,C),X[y]=C)}function w(){let y=r.newAttributes,C=r.enabledAttributes;for(let V=0,z=C.length;V<z;V++)C[V]!==y[V]&&(i.disableVertexAttribArray(V),C[V]=0)}function v(y,C,V,z,X,K,$){$===!0?i.vertexAttribIPointer(y,C,V,X,K):i.vertexAttribPointer(y,C,V,z,X,K)}function M(y,C,V,z){x();let X=z.attributes,K=V.getAttributes(),$=C.defaultAttributeValues;for(let et in K){let W=K[et];if(W.location>=0){let rt=X[et];if(rt===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){let ut=rt.normalized,St=rt.itemSize,Ft=t.get(rt);if(Ft===void 0)continue;let ne=Ft.buffer,Y=Ft.type,nt=Ft.bytesPerElement,yt=Y===i.INT||Y===i.UNSIGNED_INT||rt.gpuType===cl;if(rt.isInterleavedBufferAttribute){let at=rt.data,At=at.stride,It=rt.offset;if(at.isInstancedInterleavedBuffer){for(let zt=0;zt<W.locationSize;zt++)p(W.location+zt,at.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let zt=0;zt<W.locationSize;zt++)m(W.location+zt);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let zt=0;zt<W.locationSize;zt++)v(W.location+zt,St/W.locationSize,Y,ut,At*nt,(It+St/W.locationSize*zt)*nt,yt)}else{if(rt.isInstancedBufferAttribute){for(let at=0;at<W.locationSize;at++)p(W.location+at,rt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let at=0;at<W.locationSize;at++)m(W.location+at);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let at=0;at<W.locationSize;at++)v(W.location+at,St/W.locationSize,Y,ut,St*nt,St/W.locationSize*at*nt,yt)}}else if($!==void 0){let ut=$[et];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(W.location,ut);break;case 3:i.vertexAttrib3fv(W.location,ut);break;case 4:i.vertexAttrib4fv(W.location,ut);break;default:i.vertexAttrib1fv(W.location,ut)}}}}w()}function O(){I();for(let y in n){let C=n[y];for(let V in C){let z=C[V];for(let X in z)h(z[X].object),delete z[X];delete C[V]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let V in C){let z=C[V];for(let X in z)h(z[X].object),delete z[X];delete C[V]}delete n[y.id]}function R(y){for(let C in n){let V=n[C];if(V[y.id]===void 0)continue;let z=V[y.id];for(let X in z)h(z[X].object),delete z[X];delete V[y.id]}}function I(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:S,dispose:O,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:w}}function Wp(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Xp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==rn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Rn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==dn&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:w,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:O,maxSamples:A}}function $p(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Tn,o=new Dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,v=w*4,M=p.clippingState||null;l.value=M,M=h(g,u,v,f);for(let O=0;O!==v;++O)M[O]=e[O];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=f;v!==x;++v,M+=4)a.copy(d[v]).applyMatrix4(w,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function qp(i){let t=new WeakMap;function e(a,o){return o===Ka?a.mapping=zi:o===ja&&(a.mapping=Bi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ka||o===ja)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Uo(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Er=class extends wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Di=4,yc=[.125,.215,.35,.446,.526,.582],li=20,Da=new Er,vc=new Ot,Ua=null,Na=0,Oa=0,ka=!1,ri=(1+Math.sqrt(5))/2,Pi=1/ri,Mc=[new L(-ri,Pi,0),new L(ri,Pi,0),new L(-Pi,0,ri),new L(Pi,0,ri),new L(0,ri,-Pi),new L(0,ri,Pi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ar=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ua,Na,Oa),this._renderer.xr.enabled=ka,t.scissorTest=!1,ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zi||t.mapping===Bi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ua=this._renderer.getRenderTarget(),Na=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:Cs,format:rn,colorSpace:$i,depthBuffer:!1},s=bc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yp(r)),this._blurMaterial=Zp(r,t,e)}return s}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,Da)}_sceneToCubeUV(t,e,n,s){let o=new Re(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(vc),h.toneMapping=Wn,h.autoClear=!1;let f=new Le({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new Xt(new pn,f),x=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,x=!0):(f.color.copy(vc),x=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;ar(s,w*v,p>2?v:0,v,v),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===zi||t.mapping===Bi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ar(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Da)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Mc[(s-r-1)%Mc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Xt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*li-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):li;m>li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);let p=[],w=0;for(let R=0;R<li;++R){let I=R/x,S=Math.exp(-I*I/2);p.push(S),R===0?w+=S:R<m&&(w+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let M=this._sizeLods[s],O=3*M*(s>v-Di?s-v+Di:0),A=4*(this._cubeSize-M);ar(e,O,A,3*M,2*M),l.setRenderTarget(e),l.render(d,Da)}};function Yp(i){let t=[],e=[],n=[],s=i,r=i-Di+1+yc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Di?l=yc[a-i+Di-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,x=3,m=2,p=1,w=new Float32Array(x*g*f),v=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,I=A>2?0:-1,S=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];w.set(S,x*g*A),v.set(u,m*g*A);let y=[A,A,A,A,A,A];M.set(y,p*g*A)}let O=new ze;O.setAttribute("position",new Xe(w,x)),O.setAttribute("uv",new Xe(v,m)),O.setAttribute("faceIndex",new Xe(M,p)),t.push(O),s>Di&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bc(i,t,e){let n=new Cn(i,t,e);return n.texture.mapping=Wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ar(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Zp(i,t,e){let n=new Float32Array(li),s=new L(0,1,0);return new mn({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function Sc(){return new mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function wc(){return new mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function gl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ka||l===ja,h=l===zi||l===Bi;if(c||h){let d=t.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new Ar(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ar(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Kp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&xs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function jp(i,t,e,n){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)t.update(u[g],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(f!==null){let w=f.array;x=f.version;for(let v=0,M=w.length;v<M;v+=3){let O=w[v+0],A=w[v+1],R=w[v+2];u.push(O,A,A,R,R,O)}}else if(g!==void 0){let w=g.array;x=g.version;for(let v=0,M=w.length/3-1;v<M;v+=3){let O=v+0,A=v+1,R=v+2;u.push(O,A,A,R,R,O)}}else return;let m=new(uh(u)?Sr:br)(u,1);m.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Qp(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*a,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,x,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*x[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function tm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function em(i,t,e){let n=new WeakMap,s=new ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let S=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,O=1;M>t.maxTextureSize&&(O=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let A=new Float32Array(M*O*4*d),R=new Mr(A,M,O,d);R.type=dn,R.needsUpdate=!0;let I=v*4;for(let y=0;y<d;y++){let C=m[y],V=p[y],z=w[y],X=M*O*4*y;for(let K=0;K<C.count;K++){let $=K*I;f===!0&&(s.fromBufferAttribute(C,K),A[X+$+0]=s.x,A[X+$+1]=s.y,A[X+$+2]=s.z,A[X+$+3]=0),g===!0&&(s.fromBufferAttribute(V,K),A[X+$+4]=s.x,A[X+$+5]=s.y,A[X+$+6]=s.z,A[X+$+7]=0),x===!0&&(s.fromBufferAttribute(z,K),A[X+$+8]=s.x,A[X+$+9]=s.y,A[X+$+10]=s.z,A[X+$+11]=z.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new kt(M,O)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function nm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Rr=class extends $e{constructor(t,e,n,s,r,a,o,l,c,h=Ni){if(h!==Ni&&h!==Vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ni&&(n=di),n===void 0&&h===Vi&&(n=Hi),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:We,this.minFilter=l!==void 0?l:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gh=new $e,Tc=new Rr(1,1),xh=new Mr,_h=new Lo,yh=new Tr,Ec=[],Ac=[],Rc=new Float32Array(16),Cc=new Float32Array(9),Ic=new Float32Array(4);function qi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ec[s];if(r===void 0&&(r=new Float32Array(s),Ec[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ye(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $r(i,t){let e=Ac[t];e===void 0&&(e=new Int32Array(t),Ac[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function im(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ye(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(ye(e,n))return;Ic.set(n),i.uniformMatrix2fv(this.addr,!1,Ic),ve(e,n)}}function lm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(ye(e,n))return;Cc.set(n),i.uniformMatrix3fv(this.addr,!1,Cc),ve(e,n)}}function cm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ye(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(ye(e,n))return;Rc.set(n),i.uniformMatrix4fv(this.addr,!1,Rc),ve(e,n)}}function hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ye(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ye(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ye(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function _m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Tc.compareFunction=hh,r=Tc):r=gh,e.setTexture2D(t||r,s)}function ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||_h,s)}function vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||yh,s)}function Mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xh,s)}function bm(i){switch(i){case 5126:return im;case 35664:return sm;case 35665:return rm;case 35666:return am;case 35674:return om;case 35675:return lm;case 35676:return cm;case 5124:case 35670:return hm;case 35667:case 35671:return dm;case 35668:case 35672:return um;case 35669:case 35673:return fm;case 5125:return pm;case 36294:return mm;case 36295:return gm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return _m;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return Mm}}function Sm(i,t){i.uniform1fv(this.addr,t)}function wm(i,t){let e=qi(t,this.size,2);i.uniform2fv(this.addr,e)}function Tm(i,t){let e=qi(t,this.size,3);i.uniform3fv(this.addr,e)}function Em(i,t){let e=qi(t,this.size,4);i.uniform4fv(this.addr,e)}function Am(i,t){let e=qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Rm(i,t){let e=qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Cm(i,t){let e=qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Im(i,t){i.uniform1iv(this.addr,t)}function Pm(i,t){i.uniform2iv(this.addr,t)}function Lm(i,t){i.uniform3iv(this.addr,t)}function Dm(i,t){i.uniform4iv(this.addr,t)}function Um(i,t){i.uniform1uiv(this.addr,t)}function Nm(i,t){i.uniform2uiv(this.addr,t)}function Om(i,t){i.uniform3uiv(this.addr,t)}function km(i,t){i.uniform4uiv(this.addr,t)}function Fm(i,t,e){let n=this.cache,s=t.length,r=$r(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||gh,r[a])}function zm(i,t,e){let n=this.cache,s=t.length,r=$r(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_h,r[a])}function Bm(i,t,e){let n=this.cache,s=t.length,r=$r(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||yh,r[a])}function Hm(i,t,e){let n=this.cache,s=t.length,r=$r(e,s);ye(n,r)||(i.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xh,r[a])}function Vm(i){switch(i){case 5126:return Sm;case 35664:return wm;case 35665:return Tm;case 35666:return Em;case 35674:return Am;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Im;case 35667:case 35671:return Pm;case 35668:case 35672:return Lm;case 35669:case 35673:return Dm;case 5125:return Um;case 36294:return Nm;case 36295:return Om;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return zm;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return Hm}}var No=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=bm(e.type)}},Oo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vm(e.type)}},ko=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Fa=/(\w+)(\])?(\[|\.)?/g;function Pc(i,t){i.seq.push(t),i.map[t.id]=t}function Gm(i,t,e){let n=i.name,s=n.length;for(Fa.lastIndex=0;;){let r=Fa.exec(n),a=Fa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Pc(e,c===void 0?new No(o,i,t):new Oo(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ko(o),Pc(e,d)),e=d}}}var ki=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Gm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Wm=37297,Xm=0;function $m(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Dc=new Dt;function qm(i){Yt._getMatrix(Dc,Yt.workingColorSpace,i);let t=`mat3( ${Dc.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uc(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+$m(i.getShaderSource(t),a)}else return s}function Ym(i,t){let e=qm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zm(i,t){let e;switch(t){case yd:e="Linear";break;case vd:e="Reinhard";break;case Md:e="Cineon";break;case bd:e="ACESFilmic";break;case wd:e="AgX";break;case Td:e="Neutral";break;case Sd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var or=new L;function Jm(){Yt.getLuminanceCoefficients(or);let i=or.x.toFixed(4),t=or.y.toFixed(4),e=or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_s).join(`
`)}function jm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _s(i){return i!==""}function Nc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Oc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fo(i){return i.replace(t0,n0)}var e0=new Map;function n0(i,t){let e=Nt[t];if(e===void 0){let n=e0.get(t);if(n!==void 0)e=Nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fo(e)}var i0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kc(i){return i.replace(i0,s0)}function s0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Fc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function r0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(t="SHADOWMAP_TYPE_VSM"),t}function a0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case Bi:t="ENVMAP_TYPE_CUBE";break;case Wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function o0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bi:t="ENVMAP_MODE_REFRACTION";break}return t}function l0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ll:t="ENVMAP_BLENDING_MULTIPLY";break;case xd:t="ENVMAP_BLENDING_MIX";break;case _d:t="ENVMAP_BLENDING_ADD";break}return t}function c0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function h0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=r0(e),c=a0(e),h=o0(e),d=l0(e),u=c0(e),f=Km(e),g=jm(r),x=s.createProgram(),m,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(_s).join(`
`),p.length>0&&(p+=`
`)):(m=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_s).join(`
`),p=[Fc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?Nt.tonemapping_pars_fragment:"",e.toneMapping!==Wn?Zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,Ym("linearToOutputTexel",e.outputColorSpace),Jm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_s).join(`
`)),a=Fo(a),a=Nc(a,e),a=Oc(a,e),o=Fo(o),o=Nc(o,e),o=Oc(o,e),a=kc(a),o=kc(o),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=w+m+a,M=w+p+o,O=Lc(s,s.VERTEX_SHADER,v),A=Lc(s,s.FRAGMENT_SHADER,M);s.attachShader(x,O),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(O).trim(),X=s.getShaderInfoLog(A).trim(),K=!0,$=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,O,A);else{let et=Uc(s,O,"vertex"),W=Uc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+et+`
`+W)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||X==="")&&($=!1);$&&(C.diagnostics={runnable:K,programLog:V,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(O),s.deleteShader(A),I=new ki(s,x),S=Qm(s,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,Wm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xm++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=A,this}var d0=0,zo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bo(t),e.set(t,n)),n}},Bo=class{constructor(t){this.id=d0++,this.code=t,this.usedTimes=0}};function u0(i,t,e,n,s,r,a){let o=new bs,l=new zo,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,C,V,z){let X=V.fog,K=z.geometry,$=S.isMeshStandardMaterial?V.environment:null,et=(S.isMeshStandardMaterial?e:t).get(S.envMap||$),W=et&&et.mapping===Wr?et.image.height:null,rt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,St=ut!==void 0?ut.length:0,Ft=0;K.morphAttributes.position!==void 0&&(Ft=1),K.morphAttributes.normal!==void 0&&(Ft=2),K.morphAttributes.color!==void 0&&(Ft=3);let ne,Y,nt,yt;if(rt){let jt=cn[rt];ne=jt.vertexShader,Y=jt.fragmentShader}else ne=S.vertexShader,Y=S.fragmentShader,l.update(S),nt=l.getVertexShaderID(S),yt=l.getFragmentShaderID(S);let at=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),It=z.isInstancedMesh===!0,zt=z.isBatchedMesh===!0,ue=!!S.map,$t=!!S.matcap,ge=!!et,N=!!S.aoMap,Ye=!!S.lightMap,Vt=!!S.bumpMap,Gt=!!S.normalMap,Tt=!!S.displacementMap,oe=!!S.emissiveMap,wt=!!S.metalnessMap,T=!!S.roughnessMap,_=S.anisotropy>0,F=S.clearcoat>0,Z=S.dispersion>0,j=S.iridescence>0,q=S.sheen>0,vt=S.transmission>0,ot=_&&!!S.anisotropyMap,ft=F&&!!S.clearcoatMap,qt=F&&!!S.clearcoatNormalMap,Q=F&&!!S.clearcoatRoughnessMap,pt=j&&!!S.iridescenceMap,Et=j&&!!S.iridescenceThicknessMap,Rt=q&&!!S.sheenColorMap,mt=q&&!!S.sheenRoughnessMap,Wt=!!S.specularMap,Ut=!!S.specularColorMap,se=!!S.specularIntensityMap,P=vt&&!!S.transmissionMap,st=vt&&!!S.thicknessMap,G=!!S.gradientMap,J=!!S.alphaMap,ht=S.alphaTest>0,lt=!!S.alphaHash,Pt=!!S.extensions,pe=Wn;S.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(pe=i.toneMapping);let Te={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:ne,fragmentShader:Y,defines:S.defines,customVertexShaderID:nt,customFragmentShaderID:yt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:zt,batchingColor:zt&&z._colorsTexture!==null,instancing:It,instancingColor:It&&z.instanceColor!==null,instancingMorph:It&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:$i,alphaToCoverage:!!S.alphaToCoverage,map:ue,matcap:$t,envMap:ge,envMapMode:ge&&et.mapping,envMapCubeUVHeight:W,aoMap:N,lightMap:Ye,bumpMap:Vt,normalMap:Gt,displacementMap:u&&Tt,emissiveMap:oe,normalMapObjectSpace:Gt&&S.normalMapType===Cd,normalMapTangentSpace:Gt&&S.normalMapType===ch,metalnessMap:wt,roughnessMap:T,anisotropy:_,anisotropyMap:ot,clearcoat:F,clearcoatMap:ft,clearcoatNormalMap:qt,clearcoatRoughnessMap:Q,dispersion:Z,iridescence:j,iridescenceMap:pt,iridescenceThicknessMap:Et,sheen:q,sheenColorMap:Rt,sheenRoughnessMap:mt,specularMap:Wt,specularColorMap:Ut,specularIntensityMap:se,transmission:vt,transmissionMap:P,thicknessMap:st,gradientMap:G,opaque:S.transparent===!1&&S.blending===Ui&&S.alphaToCoverage===!1,alphaMap:J,alphaTest:ht,alphaHash:lt,combine:S.combine,mapUv:ue&&x(S.map.channel),aoMapUv:N&&x(S.aoMap.channel),lightMapUv:Ye&&x(S.lightMap.channel),bumpMapUv:Vt&&x(S.bumpMap.channel),normalMapUv:Gt&&x(S.normalMap.channel),displacementMapUv:Tt&&x(S.displacementMap.channel),emissiveMapUv:oe&&x(S.emissiveMap.channel),metalnessMapUv:wt&&x(S.metalnessMap.channel),roughnessMapUv:T&&x(S.roughnessMap.channel),anisotropyMapUv:ot&&x(S.anisotropyMap.channel),clearcoatMapUv:ft&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:qt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:mt&&x(S.sheenRoughnessMap.channel),specularMapUv:Wt&&x(S.specularMap.channel),specularColorMapUv:Ut&&x(S.specularColorMap.channel),specularIntensityMapUv:se&&x(S.specularIntensityMap.channel),transmissionMapUv:P&&x(S.transmissionMap.channel),thicknessMapUv:st&&x(S.thicknessMap.channel),alphaMapUv:J&&x(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Gt||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(ue||J),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:At,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:ue&&S.map.isVideoTexture===!0&&Yt.getTransfer(S.map.colorSpace)===te,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(S.emissiveMap.colorSpace)===te,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===sn,flipSided:S.side===Fe,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Pt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&S.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(w(y,S),v(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function w(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function v(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){let y=g[S.type],C;if(y){let V=cn[y];C=eu.clone(V.uniforms)}else C=S.uniforms;return C}function O(S,y){let C;for(let V=0,z=h.length;V<z;V++){let X=h[V];if(X.cacheKey===y){C=X,++C.usedTimes;break}}return C===void 0&&(C=new h0(i,y,S,r),h.push(C)),C}function A(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function R(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:O,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:I}}function f0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function p0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,u,f,g,x,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function o(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,g,x,m){let p=a(d,u,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||p0),n.length>1&&n.sort(u||zc),s.length>1&&s.sort(u||zc)}function h(){for(let d=t,u=i.length;d<u;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function m0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bc,i.set(n,[a])):s>=r.length?(a=new Bc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function g0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ot};break;case"SpotLight":e={position:new L,direction:new L,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function x0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var _0=0;function y0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function v0(i){let t=new g0,e=x0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let s=new L,r=new Qt,a=new Qt;function o(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,w=0,v=0,M=0,O=0,A=0,R=0;c.sort(y0);for(let S=0,y=c.length;S<y;S++){let C=c[S],V=C.color,z=C.intensity,X=C.distance,K=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=V.r*z,d+=V.g*z,u+=V.b*z;else if(C.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(C.sh.coefficients[$],z);R++}else if(C.isDirectionalLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let et=C.shadow,W=e.get(C);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=C.shadow.matrix,w++}n.directional[f]=$,f++}else if(C.isSpotLight){let $=t.get(C);$.position.setFromMatrixPosition(C.matrixWorld),$.color.copy(V).multiplyScalar(z),$.distance=X,$.coneCos=Math.cos(C.angle),$.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),$.decay=C.decay,n.spot[x]=$;let et=C.shadow;if(C.map&&(n.spotLightMap[O]=C.map,O++,et.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=et.matrix,C.castShadow){let W=e.get(C);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=K,M++}x++}else if(C.isRectAreaLight){let $=t.get(C);$.color.copy(V).multiplyScalar(z),$.halfWidth.set(C.width*.5,0,0),$.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=$,m++}else if(C.isPointLight){let $=t.get(C);if($.color.copy(C.color).multiplyScalar(C.intensity),$.distance=C.distance,$.decay=C.decay,C.castShadow){let et=C.shadow,W=e.get(C);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,W.shadowCameraNear=et.camera.near,W.shadowCameraFar=et.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=$,g++}else if(C.isHemisphereLight){let $=t.get(C);$.skyColor.copy(C.color).multiplyScalar(z),$.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[p]=$,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==w||I.numPointShadows!==v||I.numSpotShadows!==M||I.numSpotMaps!==O||I.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=M+O-A,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,I.directionalLength=f,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=w,I.numPointShadows=v,I.numSpotShadows=M,I.numSpotMaps=O,I.numLightProbes=R,n.version=_0++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){let v=c[p];if(v.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(v.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let M=n.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let M=n.point[u];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),u++}else if(v.isHemisphereLight){let M=n.hemi[x];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Hc(i){let t=new v0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function M0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Hc(i),t.set(s,[o])):r>=a.length?(o=new Hc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ho=class extends Yn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,S0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function w0(i,t,e){let n=new Ss,s=new kt,r=new kt,a=new ee,o=new Ho({depthPacking:Rd}),l=new Vo,c={},h=e.maxTextureSize,d={[Xn]:Fe,[Fe]:Xn,[sn]:sn},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:b0,fragmentShader:S0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new ze;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Xt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jc;let p=this.type;this.render=function(A,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Gn),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let z=p!==wn&&this.type===wn,X=p===wn&&this.type!==wn;for(let K=0,$=A.length;K<$;K++){let et=A[K],W=et.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let rt=W.getFrameExtents();if(s.multiply(rt),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,W.mapSize.y=r.y)),W.map===null||z===!0||X===!0){let St=this.type!==wn?{minFilter:We,magFilter:We}:{};W.map!==null&&W.map.dispose(),W.map=new Cn(s.x,s.y,St),W.map.texture.name=et.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let ut=W.getViewportCount();for(let St=0;St<ut;St++){let Ft=W.getViewport(St);a.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),V.viewport(a),W.updateMatrices(et,St),n=W.getFrustum(),M(R,I,W.camera,et,this.type)}W.isPointLightShadow!==!0&&this.type===wn&&w(W,I),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,C)};function w(A,R){let I=t.update(x);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Cn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,I,u,x,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,I,f,x,null)}function v(A,R,I,S){let y=null,C=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)y=C;else if(y=I.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let V=y.uuid,z=R.uuid,X=c[V];X===void 0&&(X={},c[V]=X);let K=X[z];K===void 0&&(K=y.clone(),X[z]=K,R.addEventListener("dispose",O)),y=K}if(y.visible=R.visible,y.wireframe=R.wireframe,S===wn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:d[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let V=i.properties.get(y);V.light=I}return y}function M(A,R,I,S,y){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===wn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let z=t.update(A),X=A.material;if(Array.isArray(X)){let K=z.groups;for(let $=0,et=K.length;$<et;$++){let W=K[$],rt=X[W.materialIndex];if(rt&&rt.visible){let ut=v(A,rt,S,y);A.onBeforeShadow(i,A,R,I,z,ut,W),i.renderBufferDirect(I,null,z,ut,A,W),A.onAfterShadow(i,A,R,I,z,ut,W)}}}else if(X.visible){let K=v(A,X,S,y);A.onBeforeShadow(i,A,R,I,z,K,null),i.renderBufferDirect(I,null,z,K,A,null),A.onAfterShadow(i,A,R,I,z,K,null)}}let V=A.children;for(let z=0,X=V.length;z<X;z++)M(V[z],R,I,S,y)}function O(A){A.target.removeEventListener("dispose",O);for(let I in c){let S=c[I],y=A.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var T0={[Wa]:Xa,[$a]:Za,[qa]:Ja,[Fi]:Ya,[Xa]:Wa,[Za]:$a,[Ja]:qa,[Ya]:Fi};function E0(i,t){function e(){let P=!1,st=new ee,G=null,J=new ee(0,0,0,0);return{setMask:function(ht){G!==ht&&!P&&(i.colorMask(ht,ht,ht,ht),G=ht)},setLocked:function(ht){P=ht},setClear:function(ht,lt,Pt,pe,Te){Te===!0&&(ht*=pe,lt*=pe,Pt*=pe),st.set(ht,lt,Pt,pe),J.equals(st)===!1&&(i.clearColor(ht,lt,Pt,pe),J.copy(st))},reset:function(){P=!1,G=null,J.set(-1,0,0,0)}}}function n(){let P=!1,st=!1,G=null,J=null,ht=null;return{setReversed:function(lt){if(st!==lt){let Pt=t.get("EXT_clip_control");st?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);let pe=ht;ht=null,this.setClear(pe)}st=lt},getReversed:function(){return st},setTest:function(lt){lt?at(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(lt){G!==lt&&!P&&(i.depthMask(lt),G=lt)},setFunc:function(lt){if(st&&(lt=T0[lt]),J!==lt){switch(lt){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Fi:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=lt}},setLocked:function(lt){P=lt},setClear:function(lt){ht!==lt&&(st&&(lt=1-lt),i.clearDepth(lt),ht=lt)},reset:function(){P=!1,G=null,J=null,ht=null,st=!1}}}function s(){let P=!1,st=null,G=null,J=null,ht=null,lt=null,Pt=null,pe=null,Te=null;return{setTest:function(jt){P||(jt?at(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(jt){st!==jt&&!P&&(i.stencilMask(jt),st=jt)},setFunc:function(jt,je,xn){(G!==jt||J!==je||ht!==xn)&&(i.stencilFunc(jt,je,xn),G=jt,J=je,ht=xn)},setOp:function(jt,je,xn){(lt!==jt||Pt!==je||pe!==xn)&&(i.stencilOp(jt,je,xn),lt=jt,Pt=je,pe=xn)},setLocked:function(jt){P=jt},setClear:function(jt){Te!==jt&&(i.clearStencil(jt),Te=jt)},reset:function(){P=!1,st=null,G=null,J=null,ht=null,lt=null,Pt=null,pe=null,Te=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,v=null,M=null,O=null,A=null,R=new Ot(0,0,0),I=0,S=!1,y=null,C=null,V=null,z=null,X=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,et=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=et>=2);let rt=null,ut={},St=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),ne=new ee().fromArray(St),Y=new ee().fromArray(Ft);function nt(P,st,G,J){let ht=new Uint8Array(4),lt=i.createTexture();i.bindTexture(P,lt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<G;Pt++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(st+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return lt}let yt={};yt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),yt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),yt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(Fi),Vt(!1),Gt(Gl),at(i.CULL_FACE),N(Gn);function at(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function At(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function It(P,st){return d[P]!==st?(i.bindFramebuffer(P,st),d[P]=st,P===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=st),P===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=st),!0):!1}function zt(P,st){let G=f,J=!1;if(P){G=u.get(st),G===void 0&&(G=[],u.set(st,G));let ht=P.textures;if(G.length!==ht.length||G[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Pt=ht.length;lt<Pt;lt++)G[lt]=i.COLOR_ATTACHMENT0+lt;G.length=ht.length,J=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,J=!0);J&&i.drawBuffers(G)}function ue(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let $t={[ai]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[ed]:i.FUNC_REVERSE_SUBTRACT};$t[nd]=i.MIN,$t[id]=i.MAX;let ge={[sd]:i.ZERO,[rd]:i.ONE,[ad]:i.SRC_COLOR,[Va]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[hd]:i.DST_COLOR,[ld]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[Ga]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[pd]:i.ONE_MINUS_CONSTANT_COLOR,[md]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function N(P,st,G,J,ht,lt,Pt,pe,Te,jt){if(P===Gn){x===!0&&(At(i.BLEND),x=!1);return}if(x===!1&&(at(i.BLEND),x=!0),P!==Qh){if(P!==m||jt!==S){if((p!==ai||M!==ai)&&(i.blendEquation(i.FUNC_ADD),p=ai,M=ai),jt)switch(P){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}w=null,v=null,O=null,A=null,R.set(0,0,0),I=0,m=P,S=jt}return}ht=ht||st,lt=lt||G,Pt=Pt||J,(st!==p||ht!==M)&&(i.blendEquationSeparate($t[st],$t[ht]),p=st,M=ht),(G!==w||J!==v||lt!==O||Pt!==A)&&(i.blendFuncSeparate(ge[G],ge[J],ge[lt],ge[Pt]),w=G,v=J,O=lt,A=Pt),(pe.equals(R)===!1||Te!==I)&&(i.blendColor(pe.r,pe.g,pe.b,Te),R.copy(pe),I=Te),m=P,S=!1}function Ye(P,st){P.side===sn?At(i.CULL_FACE):at(i.CULL_FACE);let G=P.side===Fe;st&&(G=!G),Vt(G),P.blending===Ui&&P.transparent===!1?N(Gn):N(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let J=P.stencilWrite;o.setTest(J),J&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),oe(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(P){y!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),y=P)}function Gt(P){P!==Jh?(at(i.CULL_FACE),P!==C&&(P===Gl?i.cullFace(i.BACK):P===Kh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),C=P}function Tt(P){P!==V&&($&&i.lineWidth(P),V=P)}function oe(P,st,G){P?(at(i.POLYGON_OFFSET_FILL),(z!==st||X!==G)&&(i.polygonOffset(st,G),z=st,X=G)):At(i.POLYGON_OFFSET_FILL)}function wt(P){P?at(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function T(P){P===void 0&&(P=i.TEXTURE0+K-1),rt!==P&&(i.activeTexture(P),rt=P)}function _(P,st,G){G===void 0&&(rt===null?G=i.TEXTURE0+K-1:G=rt);let J=ut[G];J===void 0&&(J={type:void 0,texture:void 0},ut[G]=J),(J.type!==P||J.texture!==st)&&(rt!==G&&(i.activeTexture(G),rt=G),i.bindTexture(P,st||yt[P]),J.type=P,J.texture=st)}function F(){let P=ut[rt];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function qt(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pt(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Et(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Rt(P){ne.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ne.copy(P))}function mt(P){Y.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Y.copy(P))}function Wt(P,st){let G=c.get(st);G===void 0&&(G=new WeakMap,c.set(st,G));let J=G.get(P);J===void 0&&(J=i.getUniformBlockIndex(st,P.name),G.set(P,J))}function Ut(P,st){let J=c.get(st).get(P);l.get(st)!==J&&(i.uniformBlockBinding(st,J,P.__bindingPointIndex),l.set(st,J))}function se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,ut={},d={},u=new WeakMap,f=[],g=null,x=!1,m=null,p=null,w=null,v=null,M=null,O=null,A=null,R=new Ot(0,0,0),I=0,S=!1,y=null,C=null,V=null,z=null,X=null,ne.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:At,bindFramebuffer:It,drawBuffers:zt,useProgram:ue,setBlending:N,setMaterial:Ye,setFlipSided:Vt,setCullFace:Gt,setLineWidth:Tt,setPolygonOffset:oe,setScissorTest:wt,activeTexture:T,bindTexture:_,unbindTexture:F,compressedTexImage2D:Z,compressedTexImage3D:j,texImage2D:pt,texImage3D:Et,updateUBOMapping:Wt,uniformBlockBinding:Ut,texStorage2D:qt,texStorage3D:Q,texSubImage2D:q,texSubImage3D:vt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ft,scissor:Rt,viewport:mt,reset:se}}function Vc(i,t,e,n){let s=A0(n);switch(e){case ih:return i*t;case rh:return i*t;case ah:return i*t*2;case ul:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case oh:return i*t*2/s.components*s.byteLength;case pl:return i*t*2/s.components*s.byteLength;case sh:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case ml:return i*t*4/s.components*s.byteLength;case ur:case fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(t,8)/4;case eo:case io:return Math.max(i,8)*Math.max(t,8)/2;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case gr:case So:case wo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lh:case To:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Eo:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A0(i){switch(i){case Rn:case th:return{byteLength:1,components:1};case vs:case eh:case Cs:return{byteLength:2,components:1};case hl:case dl:return{byteLength:2,components:4};case di:case cl:case dn:return{byteLength:4,components:1};case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function R0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return f?new OffscreenCanvas(T,_):yr("canvas")}function x(T,_,F){let Z=1,j=wt(T);if((j.width>F||j.height>F)&&(Z=F/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let q=Math.floor(Z*j.width),vt=Math.floor(Z*j.height);d===void 0&&(d=g(q,vt));let ot=_?g(q,vt):d;return ot.width=q,ot.height=vt,ot.getContext("2d").drawImage(T,0,0,q,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+vt+")."),ot}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){i.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(T,_,F,Z,j=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=_;if(_===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),_===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),_===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),_===i.RGBA){let vt=j?Xr:Yt.getTransfer(Z);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=vt===te?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(T,_){let F;return T?_===null||_===di||_===Hi?F=i.DEPTH24_STENCIL8:_===dn?F=i.DEPTH32F_STENCIL8:_===vs&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===di||_===Hi?F=i.DEPTH_COMPONENT24:_===dn?F=i.DEPTH_COMPONENT32F:_===vs&&(F=i.DEPTH_COMPONENT16),F}function O(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==We&&T.minFilter!==hn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function A(T){let _=T.target;_.removeEventListener("dispose",A),I(_),_.isVideoTexture&&h.delete(_)}function R(T){let _=T.target;_.removeEventListener("dispose",R),y(_)}function I(T){let _=n.get(T);if(_.__webglInit===void 0)return;let F=T.source,Z=u.get(F);if(Z){let j=Z[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(T),Object.keys(Z).length===0&&u.delete(F)}n.remove(T)}function S(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let F=T.source,Z=u.get(F);delete Z[_.__cacheKey],a.memory.textures--}function y(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(_.__webglFramebuffer[Z]))for(let j=0;j<_.__webglFramebuffer[Z].length;j++)i.deleteFramebuffer(_.__webglFramebuffer[Z][j]);else i.deleteFramebuffer(_.__webglFramebuffer[Z]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[Z])}else{if(Array.isArray(_.__webglFramebuffer))for(let Z=0;Z<_.__webglFramebuffer.length;Z++)i.deleteFramebuffer(_.__webglFramebuffer[Z]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let Z=0;Z<_.__webglColorRenderbuffer.length;Z++)_.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[Z]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let F=T.textures;for(let Z=0,j=F.length;Z<j;Z++){let q=n.get(F[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(F[Z])}n.remove(T)}let C=0;function V(){C=0}function z(){let T=C;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),C+=1,T}function X(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function K(T,_){let F=n.get(T);if(T.isVideoTexture&&Tt(T),T.isRenderTargetTexture===!1&&T.version>0&&F.__version!==T.version){let Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,T,_);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function $(T,_){let F=n.get(T);if(T.version>0&&F.__version!==T.version){Y(F,T,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function et(T,_){let F=n.get(T);if(T.version>0&&F.__version!==T.version){Y(F,T,_);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function W(T,_){let F=n.get(T);if(T.version>0&&F.__version!==T.version){nt(F,T,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}let rt={[Qa]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},ut={[We]:i.NEAREST,[Ed]:i.NEAREST_MIPMAP_NEAREST,[Hs]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[ca]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},St={[Id]:i.NEVER,[Od]:i.ALWAYS,[Pd]:i.LESS,[hh]:i.LEQUAL,[Ld]:i.EQUAL,[Nd]:i.GEQUAL,[Dd]:i.GREATER,[Ud]:i.NOTEQUAL};function Ft(T,_){if(_.type===dn&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===hn||_.magFilter===ca||_.magFilter===Hs||_.magFilter===hi||_.minFilter===hn||_.minFilter===ca||_.minFilter===Hs||_.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,rt[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,rt[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,rt[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ut[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ut[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,St[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===We||_.minFilter!==Hs&&_.minFilter!==hi||_.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ne(T,_){let F=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",A));let Z=_.source,j=u.get(Z);j===void 0&&(j={},u.set(Z,j));let q=X(_);if(q!==T.__cacheKey){j[q]===void 0&&(j[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[q].usedTimes++;let vt=j[T.__cacheKey];vt!==void 0&&(j[T.__cacheKey].usedTimes--,vt.usedTimes===0&&S(_)),T.__cacheKey=q,T.__webglTexture=j[q].texture}return F}function Y(T,_,F){let Z=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(Z=i.TEXTURE_3D);let j=ne(T,_),q=_.source;e.bindTexture(Z,T.__webglTexture,i.TEXTURE0+F);let vt=n.get(q);if(q.version!==vt.__version||j===!0){e.activeTexture(i.TEXTURE0+F);let ot=Yt.getPrimaries(Yt.workingColorSpace),ft=_.colorSpace===Vn?null:Yt.getPrimaries(_.colorSpace),qt=_.colorSpace===Vn||ot===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt);let Q=x(_.image,!1,s.maxTextureSize);Q=oe(_,Q);let pt=r.convert(_.format,_.colorSpace),Et=r.convert(_.type),Rt=v(_.internalFormat,pt,Et,_.colorSpace,_.isVideoTexture);Ft(Z,_);let mt,Wt=_.mipmaps,Ut=_.isVideoTexture!==!0,se=vt.__version===void 0||j===!0,P=q.dataReady,st=O(_,Q);if(_.isDepthTexture)Rt=M(_.format===Vi,_.type),se&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,Rt,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,Rt,Q.width,Q.height,0,pt,Et,null));else if(_.isDataTexture)if(Wt.length>0){Ut&&se&&e.texStorage2D(i.TEXTURE_2D,st,Rt,Wt[0].width,Wt[0].height);for(let G=0,J=Wt.length;G<J;G++)mt=Wt[G],Ut?P&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,pt,Et,mt.data):e.texImage2D(i.TEXTURE_2D,G,Rt,mt.width,mt.height,0,pt,Et,mt.data);_.generateMipmaps=!1}else Ut?(se&&e.texStorage2D(i.TEXTURE_2D,st,Rt,Q.width,Q.height),P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,pt,Et,Q.data)):e.texImage2D(i.TEXTURE_2D,0,Rt,Q.width,Q.height,0,pt,Et,Q.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ut&&se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,Rt,Wt[0].width,Wt[0].height,Q.depth);for(let G=0,J=Wt.length;G<J;G++)if(mt=Wt[G],_.format!==rn)if(pt!==null)if(Ut){if(P)if(_.layerUpdates.size>0){let ht=Vc(mt.width,mt.height,_.format,_.type);for(let lt of _.layerUpdates){let Pt=mt.data.subarray(lt*ht/mt.data.BYTES_PER_ELEMENT,(lt+1)*ht/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,lt,mt.width,mt.height,1,pt,Pt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,mt.width,mt.height,Q.depth,pt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Rt,mt.width,mt.height,Q.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?P&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,mt.width,mt.height,Q.depth,pt,Et,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,Rt,mt.width,mt.height,Q.depth,0,pt,Et,mt.data)}else{Ut&&se&&e.texStorage2D(i.TEXTURE_2D,st,Rt,Wt[0].width,Wt[0].height);for(let G=0,J=Wt.length;G<J;G++)mt=Wt[G],_.format!==rn?pt!==null?Ut?P&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,G,Rt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?P&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,pt,Et,mt.data):e.texImage2D(i.TEXTURE_2D,G,Rt,mt.width,mt.height,0,pt,Et,mt.data)}else if(_.isDataArrayTexture)if(Ut){if(se&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,Rt,Q.width,Q.height,Q.depth),P)if(_.layerUpdates.size>0){let G=Vc(Q.width,Q.height,_.format,_.type);for(let J of _.layerUpdates){let ht=Q.data.subarray(J*G/Q.data.BYTES_PER_ELEMENT,(J+1)*G/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,Q.width,Q.height,1,pt,Et,ht)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,Et,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,Q.width,Q.height,Q.depth,0,pt,Et,Q.data);else if(_.isData3DTexture)Ut?(se&&e.texStorage3D(i.TEXTURE_3D,st,Rt,Q.width,Q.height,Q.depth),P&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,Et,Q.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,Q.width,Q.height,Q.depth,0,pt,Et,Q.data);else if(_.isFramebufferTexture){if(se)if(Ut)e.texStorage2D(i.TEXTURE_2D,st,Rt,Q.width,Q.height);else{let G=Q.width,J=Q.height;for(let ht=0;ht<st;ht++)e.texImage2D(i.TEXTURE_2D,ht,Rt,G,J,0,pt,Et,null),G>>=1,J>>=1}}else if(Wt.length>0){if(Ut&&se){let G=wt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,st,Rt,G.width,G.height)}for(let G=0,J=Wt.length;G<J;G++)mt=Wt[G],Ut?P&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,pt,Et,mt):e.texImage2D(i.TEXTURE_2D,G,Rt,pt,Et,mt);_.generateMipmaps=!1}else if(Ut){if(se){let G=wt(Q);e.texStorage2D(i.TEXTURE_2D,st,Rt,G.width,G.height)}P&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Et,Q)}else e.texImage2D(i.TEXTURE_2D,0,Rt,pt,Et,Q);m(_)&&p(Z),vt.__version=q.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function nt(T,_,F){if(_.image.length!==6)return;let Z=ne(T,_),j=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+F);let q=n.get(j);if(j.version!==q.__version||Z===!0){e.activeTexture(i.TEXTURE0+F);let vt=Yt.getPrimaries(Yt.workingColorSpace),ot=_.colorSpace===Vn?null:Yt.getPrimaries(_.colorSpace),ft=_.colorSpace===Vn||vt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let qt=_.isCompressedTexture||_.image[0].isCompressedTexture,Q=_.image[0]&&_.image[0].isDataTexture,pt=[];for(let J=0;J<6;J++)!qt&&!Q?pt[J]=x(_.image[J],!0,s.maxCubemapSize):pt[J]=Q?_.image[J].image:_.image[J],pt[J]=oe(_,pt[J]);let Et=pt[0],Rt=r.convert(_.format,_.colorSpace),mt=r.convert(_.type),Wt=v(_.internalFormat,Rt,mt,_.colorSpace),Ut=_.isVideoTexture!==!0,se=q.__version===void 0||Z===!0,P=j.dataReady,st=O(_,Et);Ft(i.TEXTURE_CUBE_MAP,_);let G;if(qt){Ut&&se&&e.texStorage2D(i.TEXTURE_CUBE_MAP,st,Wt,Et.width,Et.height);for(let J=0;J<6;J++){G=pt[J].mipmaps;for(let ht=0;ht<G.length;ht++){let lt=G[ht];_.format!==rn?Rt!==null?Ut?P&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht,0,0,lt.width,lt.height,Rt,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht,Wt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht,0,0,lt.width,lt.height,Rt,mt,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht,Wt,lt.width,lt.height,0,Rt,mt,lt.data)}}}else{if(G=_.mipmaps,Ut&&se){G.length>0&&st++;let J=wt(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,st,Wt,J.width,J.height)}for(let J=0;J<6;J++)if(Q){Ut?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pt[J].width,pt[J].height,Rt,mt,pt[J].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Wt,pt[J].width,pt[J].height,0,Rt,mt,pt[J].data);for(let ht=0;ht<G.length;ht++){let Pt=G[ht].image[J].image;Ut?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht+1,0,0,Pt.width,Pt.height,Rt,mt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht+1,Wt,Pt.width,Pt.height,0,Rt,mt,Pt.data)}}else{Ut?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Rt,mt,pt[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Wt,Rt,mt,pt[J]);for(let ht=0;ht<G.length;ht++){let lt=G[ht];Ut?P&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht+1,0,0,Rt,mt,lt.image[J]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,ht+1,Wt,Rt,mt,lt.image[J])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),q.__version=j.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function yt(T,_,F,Z,j,q){let vt=r.convert(F.format,F.colorSpace),ot=r.convert(F.type),ft=v(F.internalFormat,vt,ot,F.colorSpace),qt=n.get(_),Q=n.get(F);if(Q.__renderTarget=_,!qt.__hasExternalTextures){let pt=Math.max(1,_.width>>q),Et=Math.max(1,_.height>>q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,q,ft,pt,Et,_.depth,0,vt,ot,null):e.texImage2D(j,q,ft,pt,Et,0,vt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Gt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,j,Q.__webglTexture,0,Vt(_)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,j,Q.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(T,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let Z=_.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,q=M(_.stencilBuffer,j),vt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Vt(_);Gt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,q,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,q,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,q,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,T)}else{let Z=_.textures;for(let j=0;j<Z.length;j++){let q=Z[j],vt=r.convert(q.format,q.colorSpace),ot=r.convert(q.type),ft=v(q.internalFormat,vt,ot,q.colorSpace),qt=Vt(_);F&&Gt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,qt,ft,_.width,_.height):Gt(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,qt,ft,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ft,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(_.depthTexture);Z.__renderTarget=_,(!Z.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),K(_.depthTexture,0);let j=Z.__webglTexture,q=Vt(_);if(_.depthTexture.format===Ni)Gt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(_.depthTexture.format===Vi)Gt(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function It(T){let _=n.get(T),F=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let Z=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),Z){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=Z}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");At(_.__webglFramebuffer,T)}else if(F){_.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[Z]),_.__webglDepthbuffer[Z]===void 0)_.__webglDepthbuffer[Z]=i.createRenderbuffer(),at(_.__webglDepthbuffer[Z],T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=_.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),at(_.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(T,_,F){let Z=n.get(T);_!==void 0&&yt(Z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&It(T)}function ue(T){let _=T.texture,F=n.get(T),Z=n.get(_);T.addEventListener("dispose",R);let j=T.textures,q=T.isWebGLCubeRenderTarget===!0,vt=j.length>1;if(vt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=_.version,a.memory.textures++),q){F.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer[ot]=[];for(let ft=0;ft<_.mipmaps.length;ft++)F.__webglFramebuffer[ot][ft]=i.createFramebuffer()}else F.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){F.__webglFramebuffer=[];for(let ot=0;ot<_.mipmaps.length;ot++)F.__webglFramebuffer[ot]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(vt)for(let ot=0,ft=j.length;ot<ft;ot++){let qt=n.get(j[ot]);qt.__webglTexture===void 0&&(qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Gt(T)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ot=0;ot<j.length;ot++){let ft=j[ot];F.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ot]);let qt=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),pt=v(ft.internalFormat,qt,Q,ft.colorSpace,T.isXRRenderTarget===!0),Et=Vt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,pt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,F.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),at(F.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ft(i.TEXTURE_CUBE_MAP,_);for(let ot=0;ot<6;ot++)if(_.mipmaps&&_.mipmaps.length>0)for(let ft=0;ft<_.mipmaps.length;ft++)yt(F.__webglFramebuffer[ot][ft],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft);else yt(F.__webglFramebuffer[ot],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);m(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let ot=0,ft=j.length;ot<ft;ot++){let qt=j[ot],Q=n.get(qt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Ft(i.TEXTURE_2D,qt),yt(F.__webglFramebuffer,T,qt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),m(qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ot=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Z.__webglTexture),Ft(ot,_),_.mipmaps&&_.mipmaps.length>0)for(let ft=0;ft<_.mipmaps.length;ft++)yt(F.__webglFramebuffer[ft],T,_,i.COLOR_ATTACHMENT0,ot,ft);else yt(F.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,ot,0);m(_)&&p(ot),e.unbindTexture()}T.depthBuffer&&It(T)}function $t(T){let _=T.textures;for(let F=0,Z=_.length;F<Z;F++){let j=_[F];if(m(j)){let q=w(T),vt=n.get(j).__webglTexture;e.bindTexture(q,vt),p(q),e.unbindTexture()}}}let ge=[],N=[];function Ye(T){if(T.samples>0){if(Gt(T)===!1){let _=T.textures,F=T.width,Z=T.height,j=i.COLOR_BUFFER_BIT,q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(T),ot=_.length>1;if(ot)for(let ft=0;ft<_.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let ft=0;ft<_.length;ft++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[ft]);let qt=n.get(_[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,F,Z,0,0,F,Z,j,i.NEAREST),l===!0&&(ge.length=0,N.length=0,ge.push(i.COLOR_ATTACHMENT0+ft),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ge.push(q),N.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,N)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<_.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,vt.__webglColorRenderbuffer[ft]);let qt=n.get(_[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Vt(T){return Math.min(s.maxSamples,T.samples)}function Gt(T){let _=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Tt(T){let _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function oe(T,_){let F=T.colorSpace,Z=T.format,j=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||F!==$i&&F!==Vn&&(Yt.getTransfer(F)===te?(Z!==rn||j!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),_}function wt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=K,this.setTexture2DArray=$,this.setTexture3D=et,this.setTextureCube=W,this.rebindTextures=zt,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Gt}function C0(i,t){function e(n,s=Vn){let r,a=Yt.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===cl)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===Cs)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===rn)return i.RGBA;if(n===rh)return i.LUMINANCE;if(n===ah)return i.LUMINANCE_ALPHA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===oh)return i.RG;if(n===pl)return i.RG_INTEGER;if(n===ml)return i.RGBA_INTEGER;if(n===ur||n===fr||n===pr||n===mr)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eo||n===no||n===io||n===so)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ao)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===yo||n===vo||n===Mo||n===bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===co)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gr||n===So||n===wo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===gr)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lh||n===To||n===Eo||n===Ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Go=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Pe=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},I0={type:"move"},ys=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(I0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},P0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:P0,fragmentShader:L0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new ui(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xo=class extends $n{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=new Wo,m=e.getContextAttributes(),p=null,w=null,v=[],M=[],O=new kt,A=null,R=new Re;R.viewport=new ee;let I=new Re;I.viewport=new ee;let S=[R,I],y=new Go,C=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=v[Y];return nt===void 0&&(nt=new ys,v[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=v[Y];return nt===void 0&&(nt=new ys,v[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=v[Y];return nt===void 0&&(nt=new ys,v[Y]=nt),nt.getHandSpace()};function z(Y){let nt=M.indexOf(Y.inputSource);if(nt===-1)return;let yt=v[nt];yt!==void 0&&(yt.update(Y.inputSource,Y.frame,c||a),yt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",K);for(let Y=0;Y<v.length;Y++){let nt=M[Y];nt!==null&&(M[Y]=null,v[Y].disconnect(nt))}C=null,V=null,x.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,w=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",X),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(O),s.renderState.layers===void 0){let nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Cn(f.framebufferWidth,f.framebufferHeight,{format:rn,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,yt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?Vi:Ni,yt=m.stencil?Hi:di);let At={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(At),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new Cn(u.textureWidth,u.textureHeight,{format:rn,type:Rn,depthTexture:new Rr(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(Y){for(let nt=0;nt<Y.removed.length;nt++){let yt=Y.removed[nt],at=M.indexOf(yt);at>=0&&(M[at]=null,v[at].disconnect(yt))}for(let nt=0;nt<Y.added.length;nt++){let yt=Y.added[nt],at=M.indexOf(yt);if(at===-1){for(let It=0;It<v.length;It++)if(It>=M.length){M.push(yt),at=It;break}else if(M[It]===null){M[It]=yt,at=It;break}if(at===-1)break}let At=v[at];At&&At.connect(yt)}}let $=new L,et=new L;function W(Y,nt,yt){$.setFromMatrixPosition(nt.matrixWorld),et.setFromMatrixPosition(yt.matrixWorld);let at=$.distanceTo(et),At=nt.projectionMatrix.elements,It=yt.projectionMatrix.elements,zt=At[14]/(At[10]-1),ue=At[14]/(At[10]+1),$t=(At[9]+1)/At[5],ge=(At[9]-1)/At[5],N=(At[8]-1)/At[0],Ye=(It[8]+1)/It[0],Vt=zt*N,Gt=zt*Ye,Tt=at/(-N+Ye),oe=Tt*-N;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(oe),Y.translateZ(Tt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let wt=zt+Tt,T=ue+Tt,_=Vt-oe,F=Gt+(at-oe),Z=$t*ue/T*wt,j=ge*ue/T*wt;Y.projectionMatrix.makePerspective(_,F,Z,j,wt,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function rt(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let nt=Y.near,yt=Y.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(yt=x.depthFar)),y.near=I.near=R.near=nt,y.far=I.far=R.far=yt,(C!==y.near||V!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,V=y.far),R.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,y.layers.mask=R.layers.mask|I.layers.mask;let at=Y.parent,At=y.cameras;rt(y,at);for(let It=0;It<At.length;It++)rt(At[It],at);At.length===2?W(y,R,I):y.projectionMatrix.copy(R.projectionMatrix),ut(Y,y,at)};function ut(Y,nt,yt){yt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(yt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Co*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let St=null;function Ft(Y,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let at=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,at=!0);for(let It=0;It<yt.length;It++){let zt=yt[It],ue=null;if(f!==null)ue=f.getViewport(zt);else{let ge=d.getViewSubImage(u,zt);ue=ge.viewport,It===0&&(t.setRenderTargetTextures(w,ge.colorTexture,u.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(w))}let $t=S[It];$t===void 0&&($t=new Re,$t.layers.enable(It),$t.viewport=new ee,S[It]=$t),$t.matrix.fromArray(zt.transform.matrix),$t.matrix.decompose($t.position,$t.quaternion,$t.scale),$t.projectionMatrix.fromArray(zt.projectionMatrix),$t.projectionMatrixInverse.copy($t.projectionMatrix).invert(),$t.viewport.set(ue.x,ue.y,ue.width,ue.height),It===0&&(y.matrix.copy($t.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),at===!0&&y.cameras.push($t)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){let It=d.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&x.init(t,It,s.renderState)}}for(let yt=0;yt<v.length;yt++){let at=M[yt],At=v[yt];at!==null&&At!==void 0&&At.update(at,nt,c||a)}St&&St(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}let ne=new mh;ne.setAnimationLoop(Ft),this.setAnimationLoop=function(Y){St=Y},this.dispose=function(){}}},si=new fn,D0=new Qt;function U0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ph(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),v=w.envMap,M=w.envMapRotation;v&&(m.envMap.value=v,si.copy(M),si.x*=-1,si.y*=-1,si.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),m.envMapRotation.value.setFromMatrix4(D0.makeRotationFromEuler(si)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function N0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,v){let M=v.program;n.uniformBlockBinding(w,M)}function c(w,v){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));let O=v.program;n.updateUBOMapping(w,O);let A=t.render.frame;r[w.id]!==A&&(u(w),r[w.id]=A)}function h(w){let v=d();w.__bindingPointIndex=v;let M=i.createBuffer(),O=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,O,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,M),M}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let v=s[w.id],M=w.uniforms,O=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let A=0,R=M.length;A<R;A++){let I=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,y=I.length;S<y;S++){let C=I[S];if(f(C,A,S,O)===!0){let V=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],X=0;for(let K=0;K<z.length;K++){let $=z[K],et=x($);typeof $=="number"||typeof $=="boolean"?(C.__data[0]=$,i.bufferSubData(i.UNIFORM_BUFFER,V+X,C.__data)):$.isMatrix3?(C.__data[0]=$.elements[0],C.__data[1]=$.elements[1],C.__data[2]=$.elements[2],C.__data[3]=0,C.__data[4]=$.elements[3],C.__data[5]=$.elements[4],C.__data[6]=$.elements[5],C.__data[7]=0,C.__data[8]=$.elements[6],C.__data[9]=$.elements[7],C.__data[10]=$.elements[8],C.__data[11]=0):($.toArray(C.__data,X),X+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,v,M,O){let A=w.value,R=v+"_"+M;if(O[R]===void 0)return typeof A=="number"||typeof A=="boolean"?O[R]=A:O[R]=A.clone(),!0;{let I=O[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return O[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(w){let v=w.uniforms,M=0,O=16;for(let R=0,I=v.length;R<I;R++){let S=Array.isArray(v[R])?v[R]:[v[R]];for(let y=0,C=S.length;y<C;y++){let V=S[y],z=Array.isArray(V.value)?V.value:[V.value];for(let X=0,K=z.length;X<K;X++){let $=z[X],et=x($),W=M%O,rt=W%et.boundary,ut=W+rt;M+=rt,ut!==0&&O-ut<et.storage&&(M+=O-ut),V.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=M,M+=et.storage}}}let A=M%O;return A>0&&(M+=O-A),w.__size=M,w.__cache={},this}function x(w){let v={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(v.boundary=4,v.storage=4):w.isVector2?(v.boundary=8,v.storage=8):w.isVector3||w.isColor?(v.boundary=16,v.storage=12):w.isVector4?(v.boundary=16,v.storage=16):w.isMatrix3?(v.boundary=48,v.storage=48):w.isMatrix4?(v.boundary=64,v.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),v}function m(w){let v=w.target;v.removeEventListener("dispose",m);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Cr=class{constructor(t={}){let{canvas:e=Fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,w=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Oe,this.toneMapping=Wn,this.toneMappingExposure=1;let M=this,O=!1,A=0,R=0,I=null,S=-1,y=null,C=new ee,V=new ee,z=null,X=new Ot(0),K=0,$=e.width,et=e.height,W=1,rt=null,ut=null,St=new ee(0,0,$,et),Ft=new ee(0,0,$,et),ne=!1,Y=new Ss,nt=!1,yt=!1,at=new Qt,At=new Qt,It=new L,zt=new ee,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$t=!1;function ge(){return I===null?W:1}let N=n;function Ye(b,D){return e.getContext(b,D)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ol}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",lt,!1),N===null){let D="webgl2";if(N=Ye(D,b),N===null)throw Ye(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Vt,Gt,Tt,oe,wt,T,_,F,Z,j,q,vt,ot,ft,qt,Q,pt,Et,Rt,mt,Wt,Ut,se,P;function st(){Vt=new Kp(N),Vt.init(),Ut=new C0(N,Vt),Gt=new Xp(N,Vt,t,Ut),Tt=new E0(N,Vt),Gt.reverseDepthBuffer&&u&&Tt.buffers.depth.setReversed(!0),oe=new tm(N),wt=new f0,T=new R0(N,Vt,Tt,wt,Gt,Ut,oe),_=new qp(M),F=new Jp(M),Z=new au(N),se=new Gp(N,Z),j=new jp(N,Z,oe,se),q=new nm(N,j,Z,oe),Rt=new em(N,Gt,T),Q=new $p(wt),vt=new u0(M,_,F,Vt,Gt,se,Q),ot=new U0(M,wt),ft=new m0,qt=new M0(Vt),Et=new Vp(M,_,F,Tt,q,f,l),pt=new w0(M,q,Gt),P=new N0(N,oe,Gt,Tt),mt=new Wp(N,Vt,oe),Wt=new Qp(N,Vt,oe),oe.programs=vt.programs,M.capabilities=Gt,M.extensions=Vt,M.properties=wt,M.renderLists=ft,M.shadowMap=pt,M.state=Tt,M.info=oe}st();let G=new Xo(M,N);this.xr=G,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=Vt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Vt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize($,et,!1))},this.getSize=function(b){return b.set($,et)},this.setSize=function(b,D,B=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=b,et=D,e.width=Math.floor(b*W),e.height=Math.floor(D*W),B===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set($*W,et*W).floor()},this.setDrawingBufferSize=function(b,D,B){$=b,et=D,W=B,e.width=Math.floor(b*B),e.height=Math.floor(D*B),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(C)},this.getViewport=function(b){return b.copy(St)},this.setViewport=function(b,D,B,H){b.isVector4?St.set(b.x,b.y,b.z,b.w):St.set(b,D,B,H),Tt.viewport(C.copy(St).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Ft)},this.setScissor=function(b,D,B,H){b.isVector4?Ft.set(b.x,b.y,b.z,b.w):Ft.set(b,D,B,H),Tt.scissor(V.copy(Ft).multiplyScalar(W).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(b){Tt.setScissorTest(ne=b)},this.setOpaqueSort=function(b){rt=b},this.setTransparentSort=function(b){ut=b},this.getClearColor=function(b){return b.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(b=!0,D=!0,B=!0){let H=0;if(b){let U=!1;if(I!==null){let tt=I.texture.format;U=tt===ml||tt===pl||tt===fl}if(U){let tt=I.texture.type,ct=tt===Rn||tt===di||tt===vs||tt===Hi||tt===hl||tt===dl,gt=Et.getClearColor(),xt=Et.getClearAlpha(),Ct=gt.r,Lt=gt.g,_t=gt.b;ct?(g[0]=Ct,g[1]=Lt,g[2]=_t,g[3]=xt,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Ct,x[1]=Lt,x[2]=_t,x[3]=xt,N.clearBufferiv(N.COLOR,0,x))}else H|=N.COLOR_BUFFER_BIT}D&&(H|=N.DEPTH_BUFFER_BIT),B&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ft.dispose(),qt.dispose(),wt.dispose(),_.dispose(),F.dispose(),q.dispose(),se.dispose(),P.dispose(),vt.dispose(),G.dispose(),G.removeEventListener("sessionstart",Tl),G.removeEventListener("sessionend",El),jn.stop()};function J(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let b=oe.autoReset,D=pt.enabled,B=pt.autoUpdate,H=pt.needsUpdate,U=pt.type;st(),oe.autoReset=b,pt.enabled=D,pt.autoUpdate=B,pt.needsUpdate=H,pt.type=U}function lt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Pt(b){let D=b.target;D.removeEventListener("dispose",Pt),pe(D)}function pe(b){Te(b),wt.remove(b)}function Te(b){let D=wt.get(b).programs;D!==void 0&&(D.forEach(function(B){vt.releaseProgram(B)}),b.isShaderMaterial&&vt.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,B,H,U,tt){D===null&&(D=ue);let ct=U.isMesh&&U.matrixWorld.determinant()<0,gt=Xh(b,D,B,H,U);Tt.setMaterial(H,ct);let xt=B.index,Ct=1;if(H.wireframe===!0){if(xt=j.getWireframeAttribute(B),xt===void 0)return;Ct=2}let Lt=B.drawRange,_t=B.attributes.position,Zt=Lt.start*Ct,re=(Lt.start+Lt.count)*Ct;tt!==null&&(Zt=Math.max(Zt,tt.start*Ct),re=Math.min(re,(tt.start+tt.count)*Ct)),xt!==null?(Zt=Math.max(Zt,0),re=Math.min(re,xt.count)):_t!=null&&(Zt=Math.max(Zt,0),re=Math.min(re,_t.count));let le=re-Zt;if(le<0||le===1/0)return;se.setup(U,H,gt,B,xt);let De,Jt=mt;if(xt!==null&&(De=Z.get(xt),Jt=Wt,Jt.setIndex(De)),U.isMesh)H.wireframe===!0?(Tt.setLineWidth(H.wireframeLinewidth*ge()),Jt.setMode(N.LINES)):Jt.setMode(N.TRIANGLES);else if(U.isLine){let Mt=H.linewidth;Mt===void 0&&(Mt=1),Tt.setLineWidth(Mt*ge()),U.isLineSegments?Jt.setMode(N.LINES):U.isLineLoop?Jt.setMode(N.LINE_LOOP):Jt.setMode(N.LINE_STRIP)}else U.isPoints?Jt.setMode(N.POINTS):U.isSprite&&Jt.setMode(N.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Jt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Mt=U._multiDrawStarts,_n=U._multiDrawCounts,Kt=U._multiDrawCount,Qe=xt?Z.get(xt).bytesPerElement:1,xi=wt.get(H).currentProgram.getUniforms();for(let Be=0;Be<Kt;Be++)xi.setValue(N,"_gl_DrawID",Be),Jt.render(Mt[Be]/Qe,_n[Be])}else if(U.isInstancedMesh)Jt.renderInstances(Zt,le,U.count);else if(B.isInstancedBufferGeometry){let Mt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,_n=Math.min(B.instanceCount,Mt);Jt.renderInstances(Zt,le,_n)}else Jt.render(Zt,le)};function jt(b,D,B){b.transparent===!0&&b.side===sn&&b.forceSinglePass===!1?(b.side=Fe,b.needsUpdate=!0,Fs(b,D,B),b.side=Xn,b.needsUpdate=!0,Fs(b,D,B),b.side=sn):Fs(b,D,B)}this.compile=function(b,D,B=null){B===null&&(B=b),p=qt.get(B),p.init(D),v.push(p),B.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),b!==B&&b.traverseVisible(function(U){U.isLight&&U.layers.test(D.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let H=new Set;return b.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let tt=U.material;if(tt)if(Array.isArray(tt))for(let ct=0;ct<tt.length;ct++){let gt=tt[ct];jt(gt,B,U),H.add(gt)}else jt(tt,B,U),H.add(tt)}),v.pop(),p=null,H},this.compileAsync=function(b,D,B=null){let H=this.compile(b,D,B);return new Promise(U=>{function tt(){if(H.forEach(function(ct){wt.get(ct).currentProgram.isReady()&&H.delete(ct)}),H.size===0){U(b);return}setTimeout(tt,10)}Vt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let je=null;function xn(b){je&&je(b)}function Tl(){jn.stop()}function El(){jn.start()}let jn=new mh;jn.setAnimationLoop(xn),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(b){je=b,G.setAnimationLoop(b),b===null?jn.stop():jn.start()},G.addEventListener("sessionstart",Tl),G.addEventListener("sessionend",El),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,D,I),p=qt.get(b,v.length),p.init(D),v.push(p),At.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(At),yt=this.localClippingEnabled,nt=Q.init(this.clippingPlanes,yt),m=ft.get(b,w.length),m.init(),w.push(m),G.enabled===!0&&G.isPresenting===!0){let tt=M.xr.getDepthSensingMesh();tt!==null&&ra(tt,D,-1/0,M.sortObjects)}ra(b,D,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(rt,ut),$t=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,$t&&Et.addToRenderList(m,b),this.info.render.frame++,nt===!0&&Q.beginShadows();let B=p.state.shadowsArray;pt.render(B,b,D),nt===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,U=m.transmissive;if(p.setupLights(),D.isArrayCamera){let tt=D.cameras;if(U.length>0)for(let ct=0,gt=tt.length;ct<gt;ct++){let xt=tt[ct];Rl(H,U,b,xt)}$t&&Et.render(b);for(let ct=0,gt=tt.length;ct<gt;ct++){let xt=tt[ct];Al(m,b,xt,xt.viewport)}}else U.length>0&&Rl(H,U,b,D),$t&&Et.render(b),Al(m,b,D);I!==null&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(M,b,D),se.resetDefaultState(),S=-1,y=null,v.pop(),v.length>0?(p=v[v.length-1],nt===!0&&Q.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function ra(b,D,B,H){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){H&&zt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(At);let ct=q.update(b),gt=b.material;gt.visible&&m.push(b,ct,gt,B,zt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){let ct=q.update(b),gt=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),zt.copy(b.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),zt.copy(ct.boundingSphere.center)),zt.applyMatrix4(b.matrixWorld).applyMatrix4(At)),Array.isArray(gt)){let xt=ct.groups;for(let Ct=0,Lt=xt.length;Ct<Lt;Ct++){let _t=xt[Ct],Zt=gt[_t.materialIndex];Zt&&Zt.visible&&m.push(b,ct,Zt,B,zt.z,_t)}}else gt.visible&&m.push(b,ct,gt,B,zt.z,null)}}let tt=b.children;for(let ct=0,gt=tt.length;ct<gt;ct++)ra(tt[ct],D,B,H)}function Al(b,D,B,H){let U=b.opaque,tt=b.transmissive,ct=b.transparent;p.setupLightsView(B),nt===!0&&Q.setGlobalState(M.clippingPlanes,B),H&&Tt.viewport(C.copy(H)),U.length>0&&ks(U,D,B),tt.length>0&&ks(tt,D,B),ct.length>0&&ks(ct,D,B),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Rl(b,D,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Cn(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?Cs:Rn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let tt=p.state.transmissionRenderTarget[H.id],ct=H.viewport||C;tt.setSize(ct.z,ct.w);let gt=M.getRenderTarget();M.setRenderTarget(tt),M.getClearColor(X),K=M.getClearAlpha(),K<1&&M.setClearColor(16777215,.5),M.clear(),$t&&Et.render(B);let xt=M.toneMapping;M.toneMapping=Wn;let Ct=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),nt===!0&&Q.setGlobalState(M.clippingPlanes,H),ks(b,B,H),T.updateMultisampleRenderTarget(tt),T.updateRenderTargetMipmap(tt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let _t=0,Zt=D.length;_t<Zt;_t++){let re=D[_t],le=re.object,De=re.geometry,Jt=re.material,Mt=re.group;if(Jt.side===sn&&le.layers.test(H.layers)){let _n=Jt.side;Jt.side=Fe,Jt.needsUpdate=!0,Cl(le,B,H,De,Jt,Mt),Jt.side=_n,Jt.needsUpdate=!0,Lt=!0}}Lt===!0&&(T.updateMultisampleRenderTarget(tt),T.updateRenderTargetMipmap(tt))}M.setRenderTarget(gt),M.setClearColor(X,K),Ct!==void 0&&(H.viewport=Ct),M.toneMapping=xt}function ks(b,D,B){let H=D.isScene===!0?D.overrideMaterial:null;for(let U=0,tt=b.length;U<tt;U++){let ct=b[U],gt=ct.object,xt=ct.geometry,Ct=H===null?ct.material:H,Lt=ct.group;gt.layers.test(B.layers)&&Cl(gt,D,B,xt,Ct,Lt)}}function Cl(b,D,B,H,U,tt){b.onBeforeRender(M,D,B,H,U,tt),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),U.onBeforeRender(M,D,B,H,b,tt),U.transparent===!0&&U.side===sn&&U.forceSinglePass===!1?(U.side=Fe,U.needsUpdate=!0,M.renderBufferDirect(B,D,H,U,b,tt),U.side=Xn,U.needsUpdate=!0,M.renderBufferDirect(B,D,H,U,b,tt),U.side=sn):M.renderBufferDirect(B,D,H,U,b,tt),b.onAfterRender(M,D,B,H,U,tt)}function Fs(b,D,B){D.isScene!==!0&&(D=ue);let H=wt.get(b),U=p.state.lights,tt=p.state.shadowsArray,ct=U.state.version,gt=vt.getParameters(b,U.state,tt,D,B),xt=vt.getProgramCacheKey(gt),Ct=H.programs;H.environment=b.isMeshStandardMaterial?D.environment:null,H.fog=D.fog,H.envMap=(b.isMeshStandardMaterial?F:_).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Ct===void 0&&(b.addEventListener("dispose",Pt),Ct=new Map,H.programs=Ct);let Lt=Ct.get(xt);if(Lt!==void 0){if(H.currentProgram===Lt&&H.lightsStateVersion===ct)return Pl(b,gt),Lt}else gt.uniforms=vt.getUniforms(b),b.onBeforeCompile(gt,M),Lt=vt.acquireProgram(gt,xt),Ct.set(xt,Lt),H.uniforms=gt.uniforms;let _t=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(_t.clippingPlanes=Q.uniform),Pl(b,gt),H.needsLights=qh(b),H.lightsStateVersion=ct,H.needsLights&&(_t.ambientLightColor.value=U.state.ambient,_t.lightProbe.value=U.state.probe,_t.directionalLights.value=U.state.directional,_t.directionalLightShadows.value=U.state.directionalShadow,_t.spotLights.value=U.state.spot,_t.spotLightShadows.value=U.state.spotShadow,_t.rectAreaLights.value=U.state.rectArea,_t.ltc_1.value=U.state.rectAreaLTC1,_t.ltc_2.value=U.state.rectAreaLTC2,_t.pointLights.value=U.state.point,_t.pointLightShadows.value=U.state.pointShadow,_t.hemisphereLights.value=U.state.hemi,_t.directionalShadowMap.value=U.state.directionalShadowMap,_t.directionalShadowMatrix.value=U.state.directionalShadowMatrix,_t.spotShadowMap.value=U.state.spotShadowMap,_t.spotLightMatrix.value=U.state.spotLightMatrix,_t.spotLightMap.value=U.state.spotLightMap,_t.pointShadowMap.value=U.state.pointShadowMap,_t.pointShadowMatrix.value=U.state.pointShadowMatrix),H.currentProgram=Lt,H.uniformsList=null,Lt}function Il(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=ki.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function Pl(b,D){let B=wt.get(b);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Xh(b,D,B,H,U){D.isScene!==!0&&(D=ue),T.resetTextureUnits();let tt=D.fog,ct=H.isMeshStandardMaterial?D.environment:null,gt=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:$i,xt=(H.isMeshStandardMaterial?F:_).get(H.envMap||ct),Ct=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Lt=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),_t=!!B.morphAttributes.position,Zt=!!B.morphAttributes.normal,re=!!B.morphAttributes.color,le=Wn;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(le=M.toneMapping);let De=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Jt=De!==void 0?De.length:0,Mt=wt.get(H),_n=p.state.lights;if(nt===!0&&(yt===!0||b!==y)){let Ze=b===y&&H.id===S;Q.setState(H,b,Ze)}let Kt=!1;H.version===Mt.__version?(Mt.needsLights&&Mt.lightsStateVersion!==_n.state.version||Mt.outputColorSpace!==gt||U.isBatchedMesh&&Mt.batching===!1||!U.isBatchedMesh&&Mt.batching===!0||U.isBatchedMesh&&Mt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Mt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Mt.instancing===!1||!U.isInstancedMesh&&Mt.instancing===!0||U.isSkinnedMesh&&Mt.skinning===!1||!U.isSkinnedMesh&&Mt.skinning===!0||U.isInstancedMesh&&Mt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Mt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Mt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Mt.instancingMorph===!1&&U.morphTexture!==null||Mt.envMap!==xt||H.fog===!0&&Mt.fog!==tt||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==Q.numPlanes||Mt.numIntersection!==Q.numIntersection)||Mt.vertexAlphas!==Ct||Mt.vertexTangents!==Lt||Mt.morphTargets!==_t||Mt.morphNormals!==Zt||Mt.morphColors!==re||Mt.toneMapping!==le||Mt.morphTargetsCount!==Jt)&&(Kt=!0):(Kt=!0,Mt.__version=H.version);let Qe=Mt.currentProgram;Kt===!0&&(Qe=Fs(H,D,U));let xi=!1,Be=!1,is=!1,ce=Qe.getUniforms(),ln=Mt.uniforms;if(Tt.useProgram(Qe.program)&&(xi=!0,Be=!0,is=!0),H.id!==S&&(S=H.id,Be=!0),xi||y!==b){Tt.buffers.depth.getReversed()?(at.copy(b.projectionMatrix),Bd(at),Hd(at),ce.setValue(N,"projectionMatrix",at)):ce.setValue(N,"projectionMatrix",b.projectionMatrix),ce.setValue(N,"viewMatrix",b.matrixWorldInverse);let Pn=ce.map.cameraPosition;Pn!==void 0&&Pn.setValue(N,It.setFromMatrixPosition(b.matrixWorld)),Gt.logarithmicDepthBuffer&&ce.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ce.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Be=!0,is=!0)}if(U.isSkinnedMesh){ce.setOptional(N,U,"bindMatrix"),ce.setOptional(N,U,"bindMatrixInverse");let Ze=U.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),ce.setValue(N,"boneTexture",Ze.boneTexture,T))}U.isBatchedMesh&&(ce.setOptional(N,U,"batchingTexture"),ce.setValue(N,"batchingTexture",U._matricesTexture,T),ce.setOptional(N,U,"batchingIdTexture"),ce.setValue(N,"batchingIdTexture",U._indirectTexture,T),ce.setOptional(N,U,"batchingColorTexture"),U._colorsTexture!==null&&ce.setValue(N,"batchingColorTexture",U._colorsTexture,T));let ss=B.morphAttributes;if((ss.position!==void 0||ss.normal!==void 0||ss.color!==void 0)&&Rt.update(U,B,Qe),(Be||Mt.receiveShadow!==U.receiveShadow)&&(Mt.receiveShadow=U.receiveShadow,ce.setValue(N,"receiveShadow",U.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(ln.envMap.value=xt,ln.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&D.environment!==null&&(ln.envMapIntensity.value=D.environmentIntensity),Be&&(ce.setValue(N,"toneMappingExposure",M.toneMappingExposure),Mt.needsLights&&$h(ln,is),tt&&H.fog===!0&&ot.refreshFogUniforms(ln,tt),ot.refreshMaterialUniforms(ln,H,W,et,p.state.transmissionRenderTarget[b.id]),ki.upload(N,Il(Mt),ln,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ki.upload(N,Il(Mt),ln,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ce.setValue(N,"center",U.center),ce.setValue(N,"modelViewMatrix",U.modelViewMatrix),ce.setValue(N,"normalMatrix",U.normalMatrix),ce.setValue(N,"modelMatrix",U.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Ze=H.uniformsGroups;for(let Pn=0,Ln=Ze.length;Pn<Ln;Pn++){let Ll=Ze[Pn];P.update(Ll,Qe),P.bind(Ll,Qe)}}return Qe}function $h(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function qh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,D,B){wt.get(b.texture).__webglTexture=D,wt.get(b.depthTexture).__webglTexture=B;let H=wt.get(b);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){let B=wt.get(b);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,B=0){I=b,A=D,R=B;let H=!0,U=null,tt=!1,ct=!1;if(b){let xt=wt.get(b);if(xt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(N.FRAMEBUFFER,null),H=!1;else if(xt.__webglFramebuffer===void 0)T.setupRenderTarget(b);else if(xt.__hasExternalTextures)T.rebindTextures(b,wt.get(b.texture).__webglTexture,wt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let _t=b.depthTexture;if(xt.__boundDepthTexture!==_t){if(_t!==null&&wt.has(_t)&&(b.width!==_t.image.width||b.height!==_t.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(b)}}let Ct=b.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ct=!0);let Lt=wt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Lt[D])?U=Lt[D][B]:U=Lt[D],tt=!0):b.samples>0&&T.useMultisampledRTT(b)===!1?U=wt.get(b).__webglMultisampledFramebuffer:Array.isArray(Lt)?U=Lt[B]:U=Lt,C.copy(b.viewport),V.copy(b.scissor),z=b.scissorTest}else C.copy(St).multiplyScalar(W).floor(),V.copy(Ft).multiplyScalar(W).floor(),z=ne;if(Tt.bindFramebuffer(N.FRAMEBUFFER,U)&&H&&Tt.drawBuffers(b,U),Tt.viewport(C),Tt.scissor(V),Tt.setScissorTest(z),tt){let xt=wt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,xt.__webglTexture,B)}else if(ct){let xt=wt.get(b.texture),Ct=D||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.__webglTexture,B||0,Ct)}S=-1},this.readRenderTargetPixels=function(b,D,B,H,U,tt,ct){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){Tt.bindFramebuffer(N.FRAMEBUFFER,gt);try{let xt=b.texture,Ct=xt.format,Lt=xt.type;if(!Gt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-H&&B>=0&&B<=b.height-U&&N.readPixels(D,B,H,U,Ut.convert(Ct),Ut.convert(Lt),tt)}finally{let xt=I!==null?wt.get(I).__webglFramebuffer:null;Tt.bindFramebuffer(N.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(b,D,B,H,U,tt,ct){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ct!==void 0&&(gt=gt[ct]),gt){let xt=b.texture,Ct=xt.format,Lt=xt.type;if(!Gt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-H&&B>=0&&B<=b.height-U){Tt.bindFramebuffer(N.FRAMEBUFFER,gt);let _t=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.bufferData(N.PIXEL_PACK_BUFFER,tt.byteLength,N.STREAM_READ),N.readPixels(D,B,H,U,Ut.convert(Ct),Ut.convert(Lt),0);let Zt=I!==null?wt.get(I).__webglFramebuffer:null;Tt.bindFramebuffer(N.FRAMEBUFFER,Zt);let re=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await zd(N,re,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,_t),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,tt),N.deleteBuffer(_t),N.deleteSync(re),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,B=0){b.isTexture!==!0&&(xs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);let H=Math.pow(2,-B),U=Math.floor(b.image.width*H),tt=Math.floor(b.image.height*H),ct=D!==null?D.x:0,gt=D!==null?D.y:0;T.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,B,0,0,ct,gt,U,tt),Tt.unbindTexture()},this.copyTextureToTexture=function(b,D,B=null,H=null,U=0){b.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1],D=arguments[2],U=arguments[3]||0,B=null);let tt,ct,gt,xt,Ct,Lt,_t,Zt,re,le=b.isCompressedTexture?b.mipmaps[U]:b.image;B!==null?(tt=B.max.x-B.min.x,ct=B.max.y-B.min.y,gt=B.isBox3?B.max.z-B.min.z:1,xt=B.min.x,Ct=B.min.y,Lt=B.isBox3?B.min.z:0):(tt=le.width,ct=le.height,gt=le.depth||1,xt=0,Ct=0,Lt=0),H!==null?(_t=H.x,Zt=H.y,re=H.z):(_t=0,Zt=0,re=0);let De=Ut.convert(D.format),Jt=Ut.convert(D.type),Mt;D.isData3DTexture?(T.setTexture3D(D,0),Mt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(T.setTexture2DArray(D,0),Mt=N.TEXTURE_2D_ARRAY):(T.setTexture2D(D,0),Mt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let _n=N.getParameter(N.UNPACK_ROW_LENGTH),Kt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Qe=N.getParameter(N.UNPACK_SKIP_PIXELS),xi=N.getParameter(N.UNPACK_SKIP_ROWS),Be=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,le.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,le.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ct),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Lt);let is=b.isDataArrayTexture||b.isData3DTexture,ce=D.isDataArrayTexture||D.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let ln=wt.get(b),ss=wt.get(D),Ze=wt.get(ln.__renderTarget),Pn=wt.get(ss.__renderTarget);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,Ze.__webglFramebuffer),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer);for(let Ln=0;Ln<gt;Ln++)is&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(b).__webglTexture,U,Lt+Ln),b.isDepthTexture?(ce&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,wt.get(D).__webglTexture,U,re+Ln),N.blitFramebuffer(xt,Ct,tt,ct,_t,Zt,tt,ct,N.DEPTH_BUFFER_BIT,N.NEAREST)):ce?N.copyTexSubImage3D(Mt,U,_t,Zt,re+Ln,xt,Ct,tt,ct):N.copyTexSubImage2D(Mt,U,_t,Zt,re+Ln,xt,Ct,tt,ct);Tt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ce?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Mt,U,_t,Zt,re,tt,ct,gt,De,Jt,le.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Mt,U,_t,Zt,re,tt,ct,gt,De,le.data):N.texSubImage3D(Mt,U,_t,Zt,re,tt,ct,gt,De,Jt,le):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,U,_t,Zt,tt,ct,De,Jt,le.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,U,_t,Zt,le.width,le.height,De,le.data):N.texSubImage2D(N.TEXTURE_2D,U,_t,Zt,tt,ct,De,Jt,le);N.pixelStorei(N.UNPACK_ROW_LENGTH,_n),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,xi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Be),U===0&&D.generateMipmaps&&N.generateMipmap(Mt),Tt.unbindTexture()},this.copyTextureToTexture3D=function(b,D,B=null,H=null,U=0){return b.isTexture!==!0&&(xs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,b=arguments[2],D=arguments[3],U=arguments[4]||0),xs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,D,B,H,U)},this.initRenderTarget=function(b){wt.get(b).__webglFramebuffer===void 0&&T.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?T.setTextureCube(b,0):b.isData3DTexture?T.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?T.setTexture2DArray(b,0):T.setTexture2D(b,0),Tt.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,Tt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Ir=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pr=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var $o=class extends $e{constructor(t=null,e=1,n=1,s,r,a,o,l,c=We,h=We,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lr=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Li=new Qt,Gc=new Qt,lr=[],Wc=new In,O0=new Qt,fs=new Xt,ps=new qn,Dr=class extends Xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,O0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new In),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),Wc.copy(t.boundingBox).applyMatrix4(Li),this.boundingBox.union(Wc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Li),ps.copy(t.boundingSphere).applyMatrix4(Li),this.boundingSphere.union(ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ps.copy(this.boundingSphere),ps.applyMatrix4(n),t.ray.intersectsSphere(ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Li),Gc.multiplyMatrices(n,Li),fs.matrixWorld=Gc,fs.raycast(t,lr);for(let a=0,o=lr.length;a<o;a++){let l=lr[a];l.instanceId=r,l.object=this,e.push(l)}lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new $o(new Float32Array(s*this.count),s,this.count,ul,dn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ws=class extends Yn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ur=new L,Nr=new L,Xc=new Qt,ms=new Ms,cr=new qn,za=new L,$c=new L,Or=class extends Se{constructor(t=new ze,e=new ws){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ur.fromBufferAttribute(e,s-1),Nr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ur.distanceTo(Nr);t.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,t.ray.intersectsSphere(cr)===!1)return;Xc.copy(s).invert(),ms.copy(t.ray).applyMatrix4(Xc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=h.getX(x),w=h.getX(x+1),v=hr(this,t,ms,l,p,w);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(f),p=hr(this,t,ms,l,x,m);p&&e.push(p)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){let p=hr(this,t,ms,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=hr(this,t,ms,l,g-1,f);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hr(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Ur.fromBufferAttribute(a,s),Nr.fromBufferAttribute(a,r),e.distanceSqToSegment(Ur,Nr,za,$c)>n)return;za.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(za);if(!(l<t.near||l>t.far))return{distance:l,point:$c.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Ts=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,x=[],m=n/2,p=0;w(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new me(d,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(f,2));function w(){let M=new L,O=new L,A=0,R=(e-t)/n;for(let I=0;I<=r;I++){let S=[],y=I/r,C=y*(e-t)+t;for(let V=0;V<=s;V++){let z=V/s,X=z*l+o,K=Math.sin(X),$=Math.cos(X);O.x=C*K,O.y=-y*n+m,O.z=C*$,d.push(O.x,O.y,O.z),M.set(K,R,$).normalize(),u.push(M.x,M.y,M.z),f.push(z,1-y),S.push(g++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){let y=x[S][I],C=x[S+1][I],V=x[S+1][I+1],z=x[S][I+1];(t>0||S!==0)&&(h.push(y,C,z),A+=3),(e>0||S!==r-1)&&(h.push(C,V,z),A+=3)}c.addGroup(p,A,0),p+=A}function v(M){let O=g,A=new kt,R=new L,I=0,S=M===!0?t:e,y=M===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;let C=g;for(let V=0;V<=s;V++){let X=V/s*l+o,K=Math.cos(X),$=Math.sin(X);R.x=S*$,R.y=m*y,R.z=S*K,d.push(R.x,R.y,R.z),u.push(0,y,0),A.x=K*.5+.5,A.y=$*.5*y+.5,f.push(A.x,A.y),g++}for(let V=0;V<s;V++){let z=O+V,X=C+V;M===!0?h.push(X,X+1,z):h.push(X+1,X,z),I+=3}c.addGroup(p,I,M===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kr=class i extends Ts{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qo=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(r.slice(),3)),this.setAttribute("uv",new me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let v=new L,M=new L,O=new L;for(let A=0;A<e.length;A+=3)f(e[A+0],v),f(e[A+1],M),f(e[A+2],O),l(v,M,O,w)}function l(w,v,M,O){let A=O+1,R=[];for(let I=0;I<=A;I++){R[I]=[];let S=w.clone().lerp(M,I/A),y=v.clone().lerp(M,I/A),C=A-I;for(let V=0;V<=C;V++)V===0&&I===A?R[I][V]=S:R[I][V]=S.clone().lerp(y,V/C)}for(let I=0;I<A;I++)for(let S=0;S<2*(A-I)-1;S++){let y=Math.floor(S/2);S%2===0?(u(R[I][y+1]),u(R[I+1][y]),u(R[I][y])):(u(R[I][y+1]),u(R[I+1][y+1]),u(R[I+1][y]))}}function c(w){let v=new L;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(w),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let w=new L;for(let v=0;v<r.length;v+=3){w.x=r[v+0],w.y=r[v+1],w.z=r[v+2];let M=m(w)/2/Math.PI+.5,O=p(w)/Math.PI+.5;a.push(M,1-O)}g(),d()}function d(){for(let w=0;w<a.length;w+=6){let v=a[w+0],M=a[w+2],O=a[w+4],A=Math.max(v,M,O),R=Math.min(v,M,O);A>.9&&R<.1&&(v<.2&&(a[w+0]+=1),M<.2&&(a[w+2]+=1),O<.2&&(a[w+4]+=1))}}function u(w){r.push(w.x,w.y,w.z)}function f(w,v){let M=w*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function g(){let w=new L,v=new L,M=new L,O=new L,A=new kt,R=new kt,I=new kt;for(let S=0,y=0;S<r.length;S+=9,y+=6){w.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),A.set(a[y+0],a[y+1]),R.set(a[y+2],a[y+3]),I.set(a[y+4],a[y+5]),O.copy(w).add(v).add(M).divideScalar(3);let C=m(O);x(A,y+0,w,C),x(R,y+2,v,C),x(I,y+4,M,C)}}function x(w,v,M,O){O<0&&w.x===1&&(a[v]=w.x-1),M.x===0&&M.z===0&&(a[v]=O/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Wi=class i extends qo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Es=class i extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new L,g=new kt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let w=p+m,v=w,M=w+n+1,O=w+n+2,A=w+1;o.push(v,M,A),o.push(M,O,A)}}this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Fr=class i extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,d=new L,u=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let x=g/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(x),d.y=(t+e*Math.cos(m))*Math.sin(x),d.z=e*Math.sin(m),o.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,w=(s+1)*f+g;a.push(x,m,w),a.push(m,p,w)}this.setIndex(a),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fi=class extends Yn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function dr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function k0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ql,endingEnd:ql}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yl:r=t,o=2*e-n;break;case Zl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Yl:a=t,l=2*n-e;break;case Zl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,w=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,M=f*m-f*x;for(let O=0;O!==o;++O)r[O]=p*a[h+O]+w*a[c+O]+v*a[l+O]+M*a[d+O];return r}},Zo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Jo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=dr(e,this.TimeBufferType),this.values=dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:dr(t.times,Array),values:dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case Ro:e=this.InterpolantFactoryMethodLinear;break;case ha:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return ha}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&k0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=Ro;var pi=class extends an{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="bool";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=xr;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends an{};Ko.prototype.ValueTypeName="color";var jo=class extends an{};jo.prototype.ValueTypeName="number";var Qo=class extends Xi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)un.slerpFlat(r,0,a,c-o,a,c,l);return r}},zr=class extends an{InterpolantFactoryMethodLinear(t){return new Qo(this.times,this.values,this.getValueSize(),t)}};zr.prototype.ValueTypeName="quaternion";zr.prototype.InterpolantFactoryMethodSmooth=void 0;var mi=class extends an{constructor(t,e,n){super(t,e,n)}};mi.prototype.ValueTypeName="string";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=xr;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends an{};tl.prototype.ValueTypeName="vector";var el=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},F0=new el,nl=class{constructor(t){this.manager=t!==void 0?t:F0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var As=class extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Br=class extends As{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ba=new Qt,qc=new L,Yc=new L,Hr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(qc),Yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yc),e.updateMatrixWorld(),Ba.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ba),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ba)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Zc=new Qt,gs=new L,Ha=new L,il=class extends Hr{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(gs),Ha.copy(n.position),Ha.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ha),n.updateMatrixWorld(),s.makeTranslation(-gs.x,-gs.y,-gs.z),Zc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc)}},Rs=class extends As{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new il}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},sl=class extends Hr{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends As{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new sl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var xl="\\[\\]\\.:\\/",z0=new RegExp("["+xl+"]","g"),_l="[^"+xl+"]",B0="[^"+xl.replace("\\.","")+"]",H0=/((?:WC+[\/:])*)/.source.replace("WC",_l),V0=/(WCOD+)?/.source.replace("WCOD",B0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_l),W0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_l),X0=new RegExp("^"+H0+V0+G0+W0+"$"),$0=["material","materials","bones","map"],rl=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(t){let e=X0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=rl;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yg=new Float32Array(1);var Jc=new Qt,Gr=class{constructor(t,e,n=0,s=1/0){this.ray=new Ms(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jc),this}intersectObject(t,e=!0,n=[]){return al(t,this,n,e),n.sort(Kc),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)al(t[s],this,n,e);return n.sort(Kc),n}};function Kc(i,t){return i.distance-t.distance}function al(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)al(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ol}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ol);var Ps=[3842303,16730682],gi=1.3,fe=i=>new Ot(i),qr=class{constructor(t){this.canvas=t,this.r=new Cr({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.r.outputColorSpace=Oe,this.scene=new Pr,this.scene.background=fe(460042),this.scene.fog=new Ir(460042,26,60),this.cam=new Re(42,1,.1,200),this.camT={x:8,z:18,dist:22,pitch:.95,yaw:0},this.camCur={...this.camT},this.scene.add(new Br(12101887,2759184,.9));let e=new Vr(16769712,1.4);e.position.set(-10,30,14),this.scene.add(e),this.team=0,this.units=new Map,this.fxObjs=[],this.parts=[],this.labels=[],this.geo={box:new pn(1,1,1),sph:new Wi(.5,1),sphLo:new Wi(.5,0),cyl:new Ts(.5,.5,1,8),cone:new kr(.5,1,6),ring:new Es(.34,.44,16).rotateX(-Math.PI/2),plane:new ui(1,1),tor:new Fr(.6,.12,6,16).rotateX(Math.PI/2)},this.mats=new Map,this.buildStatic()}mat(t,e={}){let n=t+JSON.stringify(e);return this.mats.has(n)||this.mats.set(n,new fi({color:t,...e})),this.mats.get(n)}resize(){let t=this.canvas.clientWidth,e=this.canvas.clientHeight;this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix()}buildStatic(){this.mapGroup=new Pe,this.scene.add(this.mapGroup),this.hover=new Xt(new ui(1,1).rotateX(-Math.PI/2),new Le({color:16777215,transparent:!0,opacity:.18,depthWrite:!1})),this.hover.position.y=.08,this.scene.add(this.hover),this.rect=this.hover.clone(),this.rect.material=new Le({color:16765498,transparent:!0,opacity:.22,depthWrite:!1}),this.rect.visible=!1,this.scene.add(this.rect);let t=new Pe,e=this.mat(13213951,{emissive:2755136}),n=new Xt(this.geo.box,e);n.scale.set(.5,.16,.55),t.add(n);for(let r=0;r<4;r++){let a=new Xt(this.geo.cone,this.mat(1708064));a.scale.set(.09,.35,.09),a.position.set(-.18+r*.12,-.05,.38),a.rotation.x=Math.PI/2+.5,t.add(a)}let s=new Xt(this.geo.cone,this.mat(1708064));s.scale.set(.1,.3,.1),s.position.set(.32,-.05,.05),s.rotation.z=-1.2,t.add(s),t.position.y=1.6,this.hand=t,this.scene.add(t),this.light=new Rs(16751168,30,9,1.6),this.light.position.y=2.5,this.scene.add(this.light)}setWorld(t,e){if(this.W=t,this.team=e,this.inst)for(let l of Object.values(this.inst))this.mapGroup.remove(l),l.dispose();for(let l of this.trapObjs||[])this.scene.remove(l);for(let[,l]of this.units)this.scene.remove(l.g);this.units.clear(),this.trapObjs=[];let n=t.W*t.H,s=(l,c,h)=>{let d=new Dr(l,c,h);return d.instanceMatrix.setUsage(dh),d.count=0,this.mapGroup.add(d),d},r=new pn(1,gi,1);r.translate(0,gi/2,0);let a=new pn(.98,.1,.98);a.translate(0,0,0),this.inst={rock:s(r,new fi({color:16777215}),n),floor:s(a,new fi({color:16777215}),n),seal:s(r,new Le({color:16719936,transparent:!0,opacity:.35,depthWrite:!1}),t.H*2),gold:s(this.geo.cyl,this.mat(16763955,{emissive:3810304}),n),prop:s(this.geo.box,new fi({color:16777215}),n*2),mark:s(new pn(1.02,.04,1.02),new Le({color:16752688,transparent:!0,opacity:.55,depthWrite:!1}),n)},this.hearts=t.teams.map((l,c)=>{if(!l.heart)return null;let h=new Pe,d=new Xt(new Wi(.9,1),this.mat(Ps[c],{emissive:Ps[c],emissiveIntensity:.6}));d.position.y=1.4,h.add(d);let u=new Xt(this.geo.cyl,this.mat(2760752));u.scale.set(1.6,.5,1.6),u.position.y=.3,h.add(u);for(let g=0;g<4;g++){let x=new Xt(this.geo.box,this.mat(3811904));x.scale.set(.3,2.2,.3),x.position.set(g<2?-1.2:1.2,1.1,g%2?-1.2:1.2),h.add(x)}h.position.set(l.heart.x+.5,0,l.heart.z+.5);let f=new Rs(Ps[c],25,8,1.5);return f.position.y=2,h.add(f),this.scene.add(h),h.userData.orb=d,h}),this.portals=t.teams.map(l=>{if(!l.portal)return null;let c=new Xt(this.geo.tor,this.mat(11553535,{emissive:7348416}));return c.position.set(l.portal.x+.5,.5,l.portal.z+.5),c.scale.set(.7,.7,.7),this.scene.add(c),c}),this.mapStamp=-1,this.refreshMap(!0);let o=t.teams[e].heart||{x:t.W/2,z:t.H/2};this.camT.x=o.x+.5,this.camT.z=o.z+.5,Object.assign(this.camCur,this.camT)}tileColor(t,e,n,s){let r=this.W,a,l=.9+((e*73856093^n*19349663)&255)/255*.2;switch(t.t){case k.FLOOR:a=fe(4864556);break;case k.CLAIM:a=fe(t.own===this.team?3030876:6041134),(e+n)%2&&a.multiplyScalar(.85);break;case k.ROOM:a=fe(he[t.room].color).multiplyScalar(.55),(e+n)%2&&a.multiplyScalar(.85),t.room==="decoy"&&t.own!==this.team&&(a=fe(he.treasury.color).multiplyScalar(.55));break;case k.HEART:a=fe(1709088);break;case k.PORTAL:a=fe(3807834);break;default:a=fe(3815994)}return a.multiplyScalar(l),s||a.multiplyScalar(.5),a}refreshMap(t){let e=this.W;if(!e||!t&&!e.mapDirty&&!e.mapDirtyGold&&this.visStamp===this.visAge)return;e.mapDirty=!1,e.mapDirtyGold=!1,this.visStamp=this.visAge;let n=this.inst,s=new Qt,r=new un,a=new L,o=new L,l=0,c=0,h=0,d=0,u=0,f=0,g=e.vis[this.team],x=this.team,m=(p,w,v,M,O,A,R,I,S,y=0)=>{r.setFromAxisAngle(Se.DEFAULT_UP,y),o.set(v,M,O),a.set(A,R,I),s.compose(o,r,a),p.setMatrixAt(w,s),S&&p.setColorAt(w,S)};for(let p=0;p<e.H;p++)for(let w=0;w<e.W;w++){let v=e.tiles[p*e.W+w],M=v.seen[x]||e.mode==="sandbox",O=g[p*e.W+w]||v.own===x,A=(w*73856093^p*19349663)&255,R=.85+A/255*.25;if(!M){m(n.rock,l++,w+.5,0,p+.5,1,1+A%7*.02,1,fe(2367530).multiplyScalar(R)),v.mark[x]&&m(n.mark,f++,w+.5,gi+.04,p+.5,1,1,1);continue}if(v.t===k.SEAL){m(n.seal,h++,w+.5,0,p+.5,1,1.1,1),m(n.floor,c++,w+.5,0,p+.5,1,1,1,fe(3149848));continue}if(v.t===k.ROCK||v.t===k.HARD||v.t===k.GOLD||v.t===k.GEM){let I=v.t===k.HARD?fe(1381404):v.t===k.GOLD?fe(9073696):v.t===k.GEM?fe(6957728):fe(4865590);if(I.multiplyScalar(R*(O?1:.55)),m(n.rock,l++,w+.5,0,p+.5,1,(v.t===k.HARD?1.15:1)+A%5*.02,1,I),v.t===k.GOLD||v.t===k.GEM)for(let S=0;S<2;S++)m(n.gold,d++,w+.25+(A>>S&1)*.5,gi+.02,p+.3+S*.4,.22,.12,.22,v.t===k.GEM?fe(13660415):null);v.mark[x]&&m(n.mark,f++,w+.5,gi+.04,p+.5,1,1,1);continue}if(m(n.floor,c++,w+.5,0,p+.5,1,1,1,this.tileColor(v,w,p,O)),v.pile>0&&m(n.gold,d++,w+.5,.1,p+.5,.25+Math.min(.35,v.pile/800),.12+Math.min(.3,v.pile/1500),.25+Math.min(.35,v.pile/800)),v.t===k.ROOM){let I=v.room==="decoy"&&v.own!==x,S=I?"treasury":v.room,y=v.maxhp?v.hp/v.maxhp:1,C=fe(he[S].color);if(S==="treasury"){let V=v.room==="decoy"?220:v.gold;(V>0||I)&&m(n.gold,d++,w+.5,.1,p+.5,.55,.15+V/1e3,.55)}else S==="lair"?m(n.prop,u++,w+.5,.12,p+.5,.7,.1,.45,fe(9071264).multiplyScalar(y*.5+.5),A):S==="hatchery"?(w+p)%2===0&&m(n.prop,u++,w+.5+Math.sin(e.time+A)*.2,.2,p+.5,.22,.22,.28,fe(15921888)):S==="pit"?(w*3+p)%3===0&&m(n.prop,u++,w+.5,.5,p+.5,.14,.9,.14,fe(9067066)):S==="workshop"?(w+p)%2===0&&m(n.prop,u++,w+.5,.25,p+.5,.4,.3,.25,fe(6978186)):S==="library"?p%2===0&&m(n.prop,u++,w+.5,.55,p+.5,.8,1,.25,fe(5913130)):S==="prison"&&m(n.prop,u++,w+.5,.45,p+.1,.9,.8,.06,fe(5592405));y<.99&&m(n.prop,u++,w+.5,.06,p+.5,.9*(1-y),.02,.9*(1-y),fe(0))}}for(let[p,w]of[[n.rock,l],[n.floor,c],[n.seal,h],[n.gold,d],[n.prop,u],[n.mark,f]])p.count=w,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0);this.refreshTraps(),this.hearts.forEach((p,w)=>{p&&(p.visible=!e.teams[w].heartDead&&(w===x||e.tile(e.teams[w].heart.x,e.teams[w].heart.z).seen[x]))})}refreshTraps(){for(let n of this.trapObjs)this.scene.remove(n);this.trapObjs=[];let t=this.W,e=this.team;for(let n=0;n<t.tiles.length;n++){let s=t.tiles[n];if(!s.trap)continue;let r=n%t.W,a=n/t.W|0,o=s.trap.team===e,l=Bt[s.trap.type];if(!o&&!(l.door&&s.seen[e])&&!t.teams[e].revealed.has(n))continue;let c=this.trapMesh(s.trap.type,s.trap);if(c.position.set(r+.5,0,a+.5),s.trap.built||c.traverse(h=>{h.material&&(h.material=h.material.clone(),h.material.transparent=!0,h.material.opacity=.4)}),l.door){let[h]=t.bestDir(r,a);c.rotation.y=h?Math.PI/2:0}if(!o){let h=new Xt(this.geo.ring,this.mat(16724016));h.position.y=.06,c.add(h)}this.scene.add(c),this.trapObjs.push(c)}}trapMesh(t,e){let n=new Pe,s=Bt[t],r=(o,l)=>this.mat(o,l),a=(o,l,c,h,d,u=0,f=0,g=0,x)=>{let m=new Xt(o,r(l,x));return m.scale.set(c,h,d),m.position.set(f,u,g),n.add(m),m};switch(t){case"spike":for(let o=0;o<4;o++)a(this.geo.cone,12303291,.14,.35,.14,.2,(o%2-.5)*.4,((o>>1)-.5)*.4);break;case"tar":a(this.geo.cyl,1118481,.85,.03,.85,.07);break;case"alarm":a(this.geo.cyl,3811866,.08,.9,.08,.45),a(this.geo.cone,13938487,.35,.3,.35,.95);break;case"wooddoor":a(this.geo.box,9067050,1,1.3,.2,.65),a(this.geo.box,3811866,1.02,.1,.22,1);break;case"steeldoor":a(this.geo.box,8952234,1,1.35,.25,.67),a(this.geo.box,4478310,.2,1.36,.27,.67);break;case"gas":a(this.geo.cyl,2767402,.4,.15,.4,.08),a(this.geo.sphLo,8046915,.25,.25,.25,.25,0,0,{emissive:2775568});break;case"flame":{let o=a(this.geo.cyl,5583650,.35,.5,.35,.25);a(this.geo.cone,16738842,.22,.3,.22,.6,0,0,{emissive:8396800});let[l,c]=e.dir;o.position.x-=l*.2,o.position.z-=c*.2;break}case"boulder":a(this.geo.sphLo,6969930,.8,.8,.8,.45);break;case"freeze":a(this.geo.cyl,8379647,.7,.04,.7,.07,0,0,{emissive:2121856});break;case"pit":a(this.geo.box,3811866,.85,.05,.85,.07),a(this.geo.box,1708554,.05,.06,.85,.08);break;case"lightning":a(this.geo.cyl,12094719,.6,.04,.6,.07,0,0,{emissive:4202656}),a(this.geo.cone,12094719,.2,.5,.2,.35,0,0,{emissive:4202656});break;case"blades":{let o=a(this.geo.box,13619151,.9,.04,.12,.25);a(this.geo.cyl,6710886,.1,.3,.1,.12),n.userData.spin=o;break}}return n}unitMesh(t){let e=new Pe,n=new Pe;e.add(n);let s=t.kind==="imp",r=s?null:bt[t.kind],a=s?.42:r.size,o=s?13652026:r.color,l=(v,M)=>this.mat(v,M),c=(v,M,O,A,R,I,S,y,C,V=n)=>{let z=new Xt(v,l(M,C));return z.scale.set(O,A,R),z.position.set(I,S,y),V.add(z),z},h=a,d={imp:()=>{c(this.geo.sph,o,.42,.5,.38,0,.3,0),c(this.geo.sph,o,.36,.32,.34,0,.66,.04),c(this.geo.cone,o,.1,.25,.1,-.17,.82,0).rotation.z=.8,c(this.geo.cone,o,.1,.25,.1,.17,.82,0).rotation.z=-.8;let v=c(this.geo.box,7829367,.05,.05,.45,.24,.45,.18);v.rotation.x=.6},stonehide:()=>{c(this.geo.box,o,.9,.75,.75,0,.45,0),c(this.geo.box,6975353,.5,.4,.45,0,.95,.15),c(this.geo.box,o,.25,.55,.25,-.55,.35,.1),c(this.geo.box,o,.25,.55,.25,.55,.35,.1)},skulker:()=>{c(this.geo.cone,o,.5,.75,.5,0,.38,0),c(this.geo.sph,2759232,.35,.35,.35,0,.82,.02),c(this.geo.box,14540253,.04,.04,.35,.22,.4,.22)},burrower:()=>{c(this.geo.sph,o,.6,.45,.75,0,.3,0),c(this.geo.cone,14535850,.2,.3,.2,0,.32,.45).rotation.x=Math.PI/2,c(this.geo.box,6965802,.15,.08,.3,-.32,.12,.25),c(this.geo.box,6965802,.15,.08,.3,.32,.12,.25)},duskwing:()=>{c(this.geo.sph,o,.3,.3,.35,0,.9,0);let v=c(this.geo.box,2368570,.6,.04,.3,-.38,.95,0),M=c(this.geo.box,2368570,.6,.04,.3,.38,.95,0);e.userData.wings=[v,M]},hexcaster:()=>{c(this.geo.cone,o,.55,.9,.55,0,.45,0),c(this.geo.sph,14731424,.3,.3,.3,0,.98,0),c(this.geo.cone,1718906,.38,.45,.38,0,1.25,0),c(this.geo.sphLo,8438015,.14,.14,.14,.32,.7,.2,{emissive:3174655})},mirewitch:()=>{c(this.geo.cone,o,.6,.85,.6,0,.42,0),c(this.geo.sph,9089136,.3,.3,.3,0,.95,0),c(this.geo.cyl,5913114,.05,1.1,.05,.32,.55,.1),c(this.geo.sphLo,9502608,.14,.14,.14,.32,1.12,.1,{emissive:3186736})},gloomfang:()=>{c(this.geo.box,o,.5,.45,.9,0,.42,0),c(this.geo.box,o,.42,.38,.42,0,.6,.55),c(this.geo.cone,15658734,.06,.15,.06,-.1,.42,.75).rotation.x=Math.PI,c(this.geo.cone,15658734,.06,.15,.06,.1,.42,.75).rotation.x=Math.PI;for(let[v,M]of[[-.2,-.3],[.2,-.3],[-.2,.3],[.2,.3]])c(this.geo.box,o,.12,.3,.12,v,.15,M)},bonelash:()=>{c(this.geo.box,o,.35,.55,.25,0,.55,0),c(this.geo.sph,o,.3,.32,.3,0,1,0),c(this.geo.cyl,8018490,.04,1.6,.04,.28,.7,.2).rotation.x=.4,c(this.geo.cone,13421772,.08,.2,.08,.28,1.4,.5).rotation.x=.4,c(this.geo.box,o,.1,.4,.1,-.1,.18,0),c(this.geo.box,o,.1,.4,.1,.1,.18,0)},ogrok:()=>{c(this.geo.sph,o,1,.95,.85,0,.6,0),c(this.geo.sph,9071178,.45,.4,.4,0,1.12,.2),c(this.geo.cyl,4864554,.12,.9,.12,.58,.5,.25).rotation.x=.5,c(this.geo.sph,4864554,.3,.3,.3,.58,.85,.55)},cinderfiend:()=>{c(this.geo.sph,o,.55,.7,.5,0,.5,0,{emissive:8396800}),c(this.geo.cone,16756784,.35,.5,.35,0,1,0,{emissive:12607488}),c(this.geo.cone,4198416,.08,.25,.08,-.15,.85,.1),c(this.geo.cone,4198416,.08,.25,.08,.15,.85,.1)},wailwraith:()=>{c(this.geo.cone,o,.55,1,.55,0,.75,0,{transparent:!0,opacity:.7,emissive:3170464}).rotation.x=Math.PI,c(this.geo.sph,16777215,.35,.38,.35,0,1.3,0,{transparent:!0,opacity:.8})},mawling:()=>{c(this.geo.sph,o,1,.8,1,0,.5,0),c(this.geo.box,6953514,.6,.12,.1,0,.45,.48);for(let v=0;v<5;v++)c(this.geo.cone,16777215,.06,.12,.06,-.24+v*.12,.55,.48).rotation.x=Math.PI},sporeling:()=>{c(this.geo.cyl,15261888,.25,.5,.25,0,.25,0),c(this.geo.sph,o,.75,.45,.75,0,.62,0);for(let v=0;v<3;v++)c(this.geo.sphLo,16777215,.1,.1,.1,Math.cos(v*2)*.22,.78,Math.sin(v*2)*.22)},shardknight:()=>{c(this.geo.box,o,.55,.65,.4,0,.6,0,{emissive:2121824}),c(this.geo.box,4892320,.35,.35,.35,0,1.1,0),c(this.geo.cone,o,.12,.4,.12,0,1.45,0,{emissive:2121824}),c(this.geo.box,14680063,.06,.9,.06,.38,.6,.2,{emissive:4227200}),c(this.geo.box,o,.4,.55,.06,-.36,.55,.15)},colossus:()=>{c(this.geo.sph,o,1.2,1.4,1,0,.9,0,{emissive:2097168}),c(this.geo.sph,6299706,.55,.5,.5,0,1.75,.2),c(this.geo.cone,1706512,.15,.6,.15,-.3,2.1,.1).rotation.z=.4,c(this.geo.cone,1706512,.15,.6,.15,.3,2.1,.1).rotation.z=-.4,c(this.geo.sphLo,16719936,.1,.1,.1,-.12,1.8,.45,{emissive:16711712}),c(this.geo.sphLo,16719936,.1,.1,.1,.12,1.8,.45,{emissive:16711712})},grubling:()=>{c(this.geo.sph,o,.55,.5,.6,0,.3,0),c(this.geo.sph,o,.38,.32,.36,0,.62,.15),c(this.geo.box,3359761,.3,.06,.08,0,.6,.33)}};if((d[t.kind]||d.grubling)(),!["hexcaster","mirewitch","colossus","wailwraith","mawling","sporeling"].includes(t.kind)){let v=t.kind==="imp"?.7:t.kind==="stonehide"?1:t.kind==="ogrok"?1.15:t.kind==="gloomfang"?.68:t.kind==="duskwing"?.95:t.kind==="burrower"?.42:t.kind==="skulker"?.85:t.kind==="shardknight"?1.12:t.kind==="grubling"?.66:1.02,M=t.kind==="gloomfang"?.76:t.kind==="burrower"?.36:t.kind==="grubling"?.33:t.kind==="ogrok"?.4:.17;c(this.geo.sphLo,16772710,.08,.08,.08,-.08,v,M,{emissive:16755200}),c(this.geo.sphLo,16772710,.08,.08,.08,.08,v,M,{emissive:16755200})}n.scale.setScalar(s?.9:h/.6*.9);let u=new Xt(this.geo.ring,new Le({color:Ps[t.team],transparent:!0,opacity:.85}));u.position.y=.07,u.scale.setScalar(s?.8:Math.max(1,h*1.6)),e.add(u);let f=new Pe,g=new Xt(this.geo.plane,new Le({color:0,depthTest:!1,transparent:!0,opacity:.7}));g.scale.set(.8,.1,1),f.add(g);let x=new Xt(this.geo.plane,new Le({color:Ps[t.team],depthTest:!1}));x.scale.set(.78,.07,1),x.position.z=.001,f.add(x),f.renderOrder=10,g.renderOrder=10,x.renderOrder=11,f.position.y=s?1.1:.6+h*1.6,e.add(f);let m=c(this.geo.sph,13934624,.25,.25,.25,0,.6,-.3,{emissive:3811840},e);m.visible=!1;let p=c(this.geo.cone,16724016,.12,.2,.12,0,f.position.y+.25,0,{emissive:8392720},e);p.rotation.x=Math.PI,p.visible=!1;let w=new Pe;return e.add(w),e.userData={...e.userData,body:n,ring:u,bar:f,fg:x,sack:m,flag:p,lvl:w,lvlShown:1},e}syncUnits(t){let e=this.W,n=this.team,s=new Set;for(let r of e.units){let a=this.units.get(r.id);r.prisoner,a||(a={g:this.unitMesh(r),team:r.team},this.units.set(r.id,a),this.scene.add(a.g)),a.team!==r.team&&(this.scene.remove(a.g),a.g=this.unitMesh(r),a.team=r.team,this.scene.add(a.g)),s.add(r.id);let o=a.g,l=o.userData,c=!r.held&&!r.removed&&(r.team===n||e.canSee(n,r)||r.dead);if(o.visible=c,!c)continue;o.position.set(r.x,0,r.z);let h=Math.atan2(r.fx||0,r.fz||1);o.rotation.y=Y0(o.rotation.y,h,Math.min(1,t*12));let d=Math.abs(Math.sin(r.anim*1.6))*.08;if(l.body.position.y=d+(r.kind==="duskwing"?Math.sin(e.time*6+r.id)*.1:0),l.body.rotation.x=r.atkAnim>0?Math.sin(r.atkAnim/.3*Math.PI)*.5:0,l.wings){let m=Math.sin(e.time*18+r.id)*.6;l.wings[0].rotation.z=m,l.wings[1].rotation.z=-m}if(r.dead){l.body.rotation.z=Math.min(Math.PI/2,l.deadT=(l.deadT||0)+t*4),o.position.y=-Math.max(0,(l.deadT-1.6)*.3),l.bar.visible=!1,l.ring.visible=!1;continue}let u=r.dropT>0?1-r.dropT:1;l.body.scale.y=(l.baseSY??(l.baseSY=l.body.scale.y))*(.75+.25*u);let f=Math.max(0,r.hp/r.maxhp);l.fg.scale.x=.78*f,l.fg.position.x=-.39*(1-f),l.bar.quaternion.copy(this.cam.quaternion),l.bar.visible=f<.999||r.possessed>0,l.sack.visible=r.carry>0,l.flag.visible=r.mode==="raid"&&r.team===n;let g=r.freeze>0?8446207:r.hitT>0?16777215:r.slapped>0?16752800:null;g!==l.tint&&(l.tint=g,l.body.traverse(m=>{m.isMesh&&(m.userData.baseMat||(m.userData.baseMat=m.material),m.material=g?this.mat(g,{emissive:g,emissiveIntensity:.5}):m.userData.baseMat)}));let x=r.invisible&&r.team===n&&!g;if(x!==l.ghost&&(l.ghost=x,l.body.traverse(m=>{m.isMesh&&(m.userData.baseMat||(m.userData.baseMat=m.material),x?(m.userData.ghostMat||(m.userData.ghostMat=m.userData.baseMat.clone(),m.userData.ghostMat.transparent=!0,m.userData.ghostMat.opacity=.45),m.material=m.userData.ghostMat):m.material=m.userData.baseMat)})),l.ring.material.opacity=r.possessed>0?1:.85,l.ring.scale.setScalar((r.kind==="imp"?.8:Math.max(1,(bt[r.kind]?.size||.5)*1.6))*(r.possessed>0?1.4+Math.sin(e.time*8)*.1:1)),r.prisoner&&(l.body.rotation.z=.3,l.ring.material.color.set(8947848)),l.lvlShown!==r.lvl&&r.kind!=="imp"){for(l.lvlShown=r.lvl;l.lvl.children.length;)l.lvl.remove(l.lvl.children[0]);for(let m=1;m<r.lvl;m++){let p=new Xt(this.geo.sphLo,this.mat(16765498,{emissive:8413184}));p.scale.setScalar(.1),p.position.set((m-r.lvl/2)*.14,l.bar.position.y+.12,0),l.lvl.add(p)}}l.lvl.quaternion.copy(o.quaternion).invert().multiply(this.cam.quaternion)}for(let[r,a]of this.units)s.has(r)||(this.scene.remove(a.g),this.units.delete(r))}part(t,e,n,s,r=6,a=2,o=.6,l=.08,c=2){for(let h=0;h<r;h++){let d=this.parts.find(u=>u.life<=0);if(!d){if(this.parts.length>400)return;d={m:new Xt(this.geo.sphLo,new Le({color:s,transparent:!0})),life:0},this.parts.push(d),this.scene.add(d.m)}d.m.material.color.set(s),d.m.visible=!0,d.m.position.set(t,e,n),d.m.scale.setScalar(l),d.life=o*(.6+Math.random()*.6),d.max=d.life,d.v=[(Math.random()-.5)*a,Math.random()*c,(Math.random()-.5)*a]}}beam(t,e,n,s,r,a=.8,o=.2){let l=new ze().setFromPoints([new L(t,a,e),new L((t+n)/2+(Math.random()-.5)*.4,a+.3,(e+s)/2),new L(n,a,s)]),c=new Or(l,new ws({color:r}));this.scene.add(c),this.fxObjs.push({o:c,life:o})}shot(t,e,n,s,r){let a=new Xt(this.geo.sphLo,new Le({color:r}));a.scale.setScalar(.22),this.scene.add(a),this.fxObjs.push({o:a,life:.25,max:.25,from:[t,e],to:[n,s]})}ringFx(t,e,n,s=2,r=.5){let a=new Xt(new Es(.8,1,24).rotateX(-Math.PI/2),new Le({color:n,transparent:!0,side:sn}));a.position.set(t,.15,e),this.scene.add(a),this.fxObjs.push({o:a,life:r,max:r,grow:s})}onEvent(t){let e=this.W,n=this.team,s=(r,a)=>e.vis[n][e.idx(Math.floor(r),Math.floor(a))];switch(t.type){case"dig":this.part(t.x,.9,t.z,8022618,3,2,.5,.07);break;case"coin":this.part(t.x,.6,t.z,16765498,4,1.5,.6,.07);break;case"hit":s(t.x,t.z)&&this.part(t.x,.7,t.z,16728128,3,2,.35,.06);break;case"shit":this.part(t.x,.4,t.z,10127994,2,2,.4,.07);break;case"wreck":this.part(t.x,.4,t.z,6969930,12,3,.8,.12,3);break;case"death":s(t.x,t.z)&&this.part(t.x,.5,t.z,5246992,10,2.5,.8,.1);break;case"slap":this.part(t.x,1,t.z,16777215,8,3,.4,.07),this.ringFx(t.x,t.z,16777215,1,.3);break;case"drop":this.ringFx(t.x,t.z,13213951,1.5,.4),this.part(t.x,.2,t.z,9075306,10,3,.5,.08,1);break;case"shot":(s(t.x1,t.z1)||s(t.x2,t.z2))&&this.shot(t.x1,t.z1,t.x2,t.z2,t.kind==="hexcaster"?6332671:t.kind==="sporeling"?11984970:16777215);break;case"heal":this.part(t.x,.8,t.z,6356864,t.big?20:6,1.5,.8,.08);break;case"spell":if(t.sp==="lightning"){for(let r=0;r<3;r++)this.beam(t.x+(Math.random()-.5),t.z+(Math.random()-.5),t.x,t.z,12624127,6,.3);this.ringFx(t.x,t.z,12624127,1.8,.4)}else t.sp==="heal"?this.ringFx(t.x,t.z,6356864,2.5,.6):t.sp==="cavein"?this.part(t.x,1.5,t.z,6969930,30,2,1,.15,.5):this.ringFx(t.x,t.z,16777056,1,.5);break;case"zap":this.beam(t.x1,t.z1,t.x2,t.z2,12624127,.8,.25);break;case"flame":for(let r=0;r<24;r++)this.part(t.x+t.dx*Math.random()*3.5,.5,t.z+t.dz*Math.random()*3.5,Math.random()<.5?16742944:16764992,1,1,.6,.15,2);break;case"freeze":this.ringFx(t.x,t.z,8446207,2.3,.6),this.part(t.x,.5,t.z,12644607,16,3,.6,.08);break;case"boom":this.part(t.x,.6,t.z,6969930,16,3,.8,.14);break;case"pound":this.ringFx(t.x,t.z,16752704,2.2,.4),this.part(t.x,.2,t.z,9075306,14,4,.5,.1,1);break;case"wail":this.ringFx(t.x,t.z,12576511,2.5,.5);break;case"screech":this.ringFx(t.x,t.z,16777215,5,.6);break;case"built":this.part(t.x,.5,t.z,16777215,8,2,.5,.06);break;case"level":{let r=e.unitById(t.id);r&&this.part(r.x,1,r.z,16765498,14,1.5,.9,.08,3);break}case"heartDead":this.part(t.x,1.4,t.z,16777215,60,6,1.5,.18,6),this.ringFx(t.x,t.z,16777215,6,1);break;case"trap":t.trap==="spike"&&this.part(t.x,.3,t.z,14540253,6,1,.3,.06,3),t.trap==="alarm"&&this.ringFx(t.x,t.z,16765498,4.5,.8),t.trap==="pit"&&this.part(t.x,.2,t.z,0,12,1,.6,.1,1),(t.team===n||s(t.x,t.z))&&(this.refreshTrapsSoon=!0);break;case"possess":this.ringFx(e.unitById(t.id)?.x||0,e.unitById(t.id)?.z||0,13213951,2,.6);break}}render(t,e){let n=this.W;if(!n)return;this.visAge=Math.floor(n.time/.3),this.refreshMap(!1),this.refreshTrapsSoon&&(this.refreshTrapsSoon=!1,this.refreshTraps()),this.syncUnits(t),this.worldFx=this.worldFx||[];for(let o of this.worldFx)this.scene.remove(o);this.worldFx=[];for(let o of n.fx)if(n.vis[this.team][n.idx(Math.floor(o.x),Math.floor(o.z))]){if(o.kind==="gas"){let l=new Xt(this.geo.sph,this.mat(8046915,{transparent:!0,opacity:.35*Math.min(1,o.t),depthWrite:!1}));l.scale.set(o.r*2,.9,o.r*2),l.position.set(o.x,.4,o.z),this.scene.add(l),this.worldFx.push(l)}if(o.kind==="boulder"){let l=new Xt(this.geo.sphLo,this.mat(6969930));l.scale.setScalar(.85),l.position.set(o.x,.45,o.z),l.rotation.set(n.time*8*o.dz,0,-n.time*8*o.dx),this.scene.add(l),this.worldFx.push(l)}}for(let o of this.parts)if(!(o.life<=0)){if(o.life-=t,o.life<=0){o.m.visible=!1;continue}o.v[1]-=t*6,o.m.position.x+=o.v[0]*t,o.m.position.y=Math.max(.05,o.m.position.y+o.v[1]*t),o.m.position.z+=o.v[2]*t,o.m.material.opacity=Math.min(1,o.life/o.max*1.5)}for(let o of this.fxObjs){if(o.life-=t,o.from){let l=1-o.life/o.max;o.o.position.set(o.from[0]+(o.to[0]-o.from[0])*l,.8+Math.sin(l*Math.PI)*.6,o.from[1]+(o.to[1]-o.from[1])*l)}if(o.grow){let l=1-o.life/o.max;o.o.scale.setScalar(.2+o.grow*l),o.o.material.opacity=1-l}o.life<=0&&(this.scene.remove(o.o),o.o.geometry?.dispose?.())}this.fxObjs=this.fxObjs.filter(o=>o.life>0),this.hearts.forEach((o,l)=>{if(o&&o.visible){let c=n.teams[l];o.userData.orb.rotation.y+=t;let h=1+Math.sin(n.time*3)*.05*(1+(1-c.heartHp/c.heartMax)*3);o.userData.orb.scale.setScalar(h)}}),this.portals.forEach(o=>{o&&(o.rotation.y+=t*2)});for(let o of this.trapObjs)o.userData.spin&&(o.userData.spin.rotation.y+=t*12);let s=this.camCur,r=this.camT,a=Math.min(1,t*8);if(e){let o=e,l=3.2,c=2.6,h=o.fx||0,d=o.fz||1,u=Math.hypot(h,d)||1;this.ptarget=this.ptarget||{x:o.x,z:o.z,fx:h,fz:d},this.ptarget.fx+=(h/u-this.ptarget.fx)*Math.min(1,t*3),this.ptarget.fz+=(d/u-this.ptarget.fz)*Math.min(1,t*3);let f=o.x-this.ptarget.fx*l,g=o.z-this.ptarget.fz*l;this.cam.position.lerp(new L(f,c,g),Math.min(1,t*6)),this.cam.lookAt(o.x+this.ptarget.fx*2,.8,o.z+this.ptarget.fz*2),r.x=o.x,r.z=o.z,Object.assign(s,r),this.scene.fog.near=6,this.scene.fog.far=22}else{this.ptarget=null;for(let o of["x","z","dist","pitch"])s[o]+=(r[o]-s[o])*a;this.cam.position.set(s.x,Math.sin(s.pitch)*s.dist,s.z+Math.cos(s.pitch)*s.dist),this.cam.lookAt(s.x,0,s.z),this.scene.fog.near=s.dist+4,this.scene.fog.far=s.dist+34}this.light.position.set(s.x,3,s.z),this.r.render(this.scene,this.cam)}pick(t,e){let n=this.canvas.getBoundingClientRect(),s=new kt((t-n.left)/n.width*2-1,-((e-n.top)/n.height)*2+1),r=new Gr;r.setFromCamera(s,this.cam);let a=r.ray.origin,o=r.ray.direction;for(let l of[gi,.05]){if(Math.abs(o.y)<1e-4)continue;let c=(l-a.y)/o.y;if(c<0)continue;let h=a.x+o.x*c,d=a.z+o.z*c,u=this.W.tile(Math.floor(h),Math.floor(d));if(!u)continue;let f=!this.W.isWalk(u)||!u.seen[this.team];if(!(l===gi&&!f))return{x:h,z:d,tx:Math.floor(h),tz:Math.floor(d)}}return null}project(t,e,n){let s=new L(t,e,n).project(this.cam),r=this.canvas.getBoundingClientRect();return{x:(s.x+1)/2*r.width+r.left,y:(1-s.y)/2*r.height+r.top,behind:s.z>1}}};function Y0(i,t,e){let n=t-i;for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return i+n*e}var Me=null,Ls=null,yl={};function Ds(){if(Me){Me.state==="suspended"&&Me.resume();return}try{Me=new(window.AudioContext||window.webkitAudioContext),Ls=Me.createGain(),Ls.gain.value=.35,Ls.connect(Me.destination)}catch{Me=null}}function _e(i,t,e="square",n=.3,s=0,r=0){let a=Me.currentTime+r,o=Me.createOscillator(),l=Me.createGain();o.type=e,o.frequency.setValueAtTime(i,a),s&&o.frequency.exponentialRampToValueAtTime(Math.max(20,i+s),a+t),l.gain.setValueAtTime(n,a),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l),l.connect(Ls),o.start(a),o.stop(a+t+.02)}function Yi(i,t=.3,e=400,n=0){let s=Me.currentTime+n,r=Math.floor(Me.sampleRate*i),a=Me.createBuffer(1,r,Me.sampleRate),o=a.getChannelData(0);for(let d=0;d<r;d++)o[d]=(Math.random()*2-1)*(1-d/r);let l=Me.createBufferSource();l.buffer=a;let c=Me.createBiquadFilter();c.type="highpass",c.frequency.value=e;let h=Me.createGain();h.gain.value=t,l.connect(c),c.connect(h),h.connect(Ls),l.start(s)}function Ht(i){if(!Me)return;let t=Me.currentTime;if(!(yl[i]&&t-yl[i]<.05))switch(yl[i]=t,i){case"click":_e(660,.05,"square",.08);break;case"slap":Yi(.12,.5,1200),_e(220,.08,"triangle",.2,-100);break;case"grab":_e(300,.1,"sine",.2,200);break;case"drop":Yi(.2,.4,100),_e(120,.2,"sine",.3,-60);break;case"coin":_e(990,.06,"square",.12),_e(1320,.1,"square",.12,0,.06);break;case"hit":Yi(.06,.15,800);break;case"die":_e(200,.3,"sawtooth",.12,-150);break;case"build":_e(440,.05,"square",.1),_e(550,.06,"square",.1,0,.05);break;case"boom":Yi(.5,.6,60),_e(80,.4,"sine",.4,-40);break;case"zap":_e(1200,.2,"sawtooth",.15,-900),Yi(.15,.2,2e3);break;case"spell":_e(520,.25,"sine",.2,400);break;case"trap":Yi(.1,.3,600),_e(300,.1,"square",.1,-100);break;case"spawn":_e(180,.3,"triangle",.15,240);break;case"bell":_e(880,.6,"sine",.2),_e(1320,.5,"sine",.1,0,.02);break;case"horn":_e(150,.8,"sawtooth",.2,20),_e(225,.8,"sawtooth",.12);break;case"win":[523,659,784,1046].forEach((e,n)=>_e(e,.25,"square",.12,0,n*.12));break;case"lose":[392,330,262].forEach((e,n)=>_e(e,.35,"triangle",.15,0,n*.2));break}}var vh="delvewar.v1",Yr=[[0,"Dirt"],[200,"Copper"],[500,"Iron"],[900,"Obsidian"],[1400,"Brimstone"],[2e3,"Hellfire"]],Zi=["Grimtusk","Mortessa","Vexmoor","Old Bilge","Sablethorn","Duke Murk","Ashgrin","Nettlebone","Gorvane","Lady Cinder","Skarn","Moldwick","Rotmaw","Hexley","Brannoch","Quillgut"],vl=["The Low Halls","Rust Crown","Ninth Pit","Gloam Syndicate","Ember Court"],Z0=["spike","tar","alarm","wooddoor"],Ml=()=>new Date().toISOString().slice(0,10),gn=()=>{let i=new Date,t=new Date(i.getFullYear(),0,1);return i.getFullYear()+"-w"+Math.ceil(((i-t)/864e5+t.getDay()+1)/7)};function Jr(i){let t=Yr[0];for(let n of Yr)i>=n[0]&&(t=n);let e=Yr.indexOf(t);return{name:t[1],next:Yr[e+1]?.[0]}}function Mh(){let i=null;try{i=JSON.parse(localStorage.getItem(vh))}catch{i=null}if(!i||i.v!==1){let e=Math.random,n=Dn.filter(s=>!bt[s].rare).sort(()=>e()-.5).slice(0,2);i={v:1,seed:e()*1e9|0,trophies:0,best:0,gems:20,streak:0,wins:0,losses:0,season:new Date().toISOString().slice(0,7),coll:Object.fromEntries(["grubling",...n].map(s=>[s,{xp:0,lvl:1}])),blueprints:Z0.slice(),home:null,lastSeen:Date.now(),shieldUntil:0,defense:{stopped:0,lost:0,killed:0},log:[],revenge:[],daily:{day:Ml(),wins:0,claimed:!1},week:{id:gn(),best:0},guild:null,pendingGold:0,seen:{}}}let t=new Date().toISOString().slice(0,7);return i.season!==t&&(i.season=t,i.trophies>1e3&&(i.trophies=Math.round(1e3+(i.trophies-1e3)/2))),i.daily.day!==Ml()&&(i.daily={day:Ml(),wins:0,claimed:!1}),i.week.id!==gn()&&(i.week={id:gn(),best:0}),i}function Ji(i){try{localStorage.setItem(vh,JSON.stringify(i))}catch{}}function bh(i,t,e){if(!bt[t])return;let n=i.coll[t]||(i.coll[t]={xp:0,lvl:1});n.xp+=e;let s=[0,60,180,400,800];for(;n.lvl<5&&n.xp>=s[n.lvl];)n.lvl++}function Kr(i,t=Math.random){let e=Dn.filter(s=>!i.coll[s]),n=zs.filter(s=>!i.blueprints.includes(s));if(e.length&&(t()<.5||!n.length)){let s=e[Math.floor(t()*e.length)];return i.coll[s]={xp:0,lvl:1},`New creature for your home dungeon: ${bt[s].name}`}if(n.length){let s=n[Math.floor(t()*n.length)];return i.blueprints.push(s),`New trap blueprint: ${Bt[s].name}`}return i.gems+=25,"+25 gems"}function Sh(i,t,e,n){let s=t.winner===0,r=[],a=s?30+t.stars[0]*5:t.winner<0?0:-15-(3-t.stars[0])*3;e&&(a=Math.round(a*1.5)),s?(i.streak++,i.wins++,i.streak>=2&&(a+=Math.min(15,i.streak*3),r.push(`\u{1F525} ${i.streak} win streak bonus`))):t.winner===1&&(i.streak=0,i.losses++),i.trophies=Math.max(0,i.trophies+a),i.best=Math.max(i.best,i.trophies),r.unshift(`${a>=0?"+":""}${a} trophies \xB7 ${Jr(i.trophies).name} league`);let o=s?10+t.stars[0]*3:3;i.gems+=o,r.push(`+${o} gems`);let l=Math.round(t.stolen[0]*.5+(s?400:100));i.pendingGold+=l,r.push(`+${l} gold sent to your home Treasury`);for(let c of n.units)c.team===0&&c.kind!=="imp"&&bh(i,c.kind,Math.round(c.xp*.6+10));return r.push("Creatures you used gained experience at home"),s&&Math.random()<.6&&r.push("\u{1F5DD} "+Kr(i)),Ji(i),{lines:r}}function bl(i){let t=new Nn({W:64,H:44,seed:i.seed,mode:"home"}),e=as(i.seed);for(let o=0;o<t.H;o++)for(let l=0;l<t.W;l++){let c=t.tile(l,o);c.t=l===0||o===0||l===t.W-1||o===t.H-1?k.HARD:k.ROCK}for(let o=18;o<=26;o++)for(let l=6;l<=14;l++)t.setTile(l,o,k.CLAIM,0);t.placeHeart(0,10,22),t.setTile(7,19,k.PORTAL,0),t.teams[0].portal={x:7,z:19},t.setTile(61,22,k.PORTAL,1),t.teams[1].portal={x:61,z:22},t.teams[1].heart={x:61,z:22},t.teams[1].noSpawn=!0;for(let o=32;o<=60;o++)t.setTile(o,22,k.FLOOR),e()<.3&&t.setTile(o,21,k.FLOOR);let n=(o,l,c)=>{for(let h=-c;h<=c;h++)for(let d=-c;d<=c;d++){let u=t.tile(o+d,l+h);if(!u||u.t!==k.ROCK||u.feature)return!1}return!0},s=o=>{for(let l=0;l<200;l++){let c=3+Math.floor(e()*(t.W-6)),h=3+Math.floor(e()*(t.H-6));if(!(Math.abs(c-10)<8&&Math.abs(h-22)<7)&&!(Math.abs(h-22)<2&&c>30)&&n(c,h,o))return{x:c,z:h}}return null};for(let o=0;o<16;o++){let l=s(1);if(l)for(let c=0;c<3+e()*3;c++){let h=t.tile(l.x+Math.round(e()*2-1),l.z+Math.round(e()*2-1));h&&h.t===k.ROCK&&(h.t=k.GOLD,h.gold=500)}}for(let o=0;o<3;o++){let l=s(1);if(l){let c=t.tile(l.x,l.z);c.t=k.GEM,c.gold=1e9}}for(let o=0;o<10;o++){let l=s(1);l&&(t.tile(l.x,l.z).t=k.HARD)}let r=["library","pit","workshop","hatchery","treasury"];for(let o=0;o<4;o++){let l=s(2);if(!l)continue;let c=r[Math.floor(e()*r.length)];for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++)t.tile(l.x+d,l.z+h).feature="lost:"+c}let a=Dn.filter(o=>!bt[o].rare);for(let o=0;o<5;o++){let l=s(1);l&&(t.tile(l.x,l.z).feature="monster:"+a[Math.floor(e()*a.length)])}for(let o=0;o<3;o++){let l=s(1);l&&(t.tile(l.x,l.z).feature="tomb")}for(let o=0;o<6;o++)t.spawnImp(0);return t.teams[0].heartGold=4e3,t}function wh(i){let t=i.tiles.map(n=>[n.t,n.own,n.room||0,Math.round(n.gold),Math.round(n.pile),n.mark[0],n.trap?[n.trap.type,n.trap.built?1:0]:0,n.seen[0],n.feature||0]),e=i.units.filter(n=>n.team===0&&!n.dead&&!n.prisoner).map(n=>[n.kind,+n.x.toFixed(2),+n.z.toFixed(2),n.lvl,Math.round(n.xp),Math.round(n.hp),Math.round(n.happy)]);return{tiles:t,units:e,heartGold:Math.round(i.teams[0].heartGold),mana:Math.round(i.teams[0].mana),time:Date.now()}}function J0(i,t){let e=bl(i);e.units=e.units.filter(n=>!1),t.tiles.forEach((n,s)=>{let r=e.tiles[s];[r.t,r.own]=n,r.room=n[2]||null,r.gold=n[3],r.pile=n[4],r.mark=[n[5],0],r.trap=n[6]?{type:n[6][0],team:0,built:n[6][1],armed:!!n[6][1],cd:0,hp:Bt[n[6][0]].hp||120,maxhp:Bt[n[6][0]].hp||120,dir:[1,0],corridor:!1}:null,r.seen=[n[7],0],r.feature=n[8]||null,r.t===k.ROOM&&(r.hp=260,r.maxhp=260)});for(let n=0;n<e.tiles.length;n++){let s=e.tiles[n];if(s.trap){let r=n%e.W,a=n/e.W|0;s.trap.dir=e.bestDir(r,a),s.trap.corridor=e.isCorridor(r,a)}}for(let[n,s,r,a,o,l,c]of t.units){let h=n==="imp"?e.makeUnit(0,"imp",s,r):e.spawnCreature(0,n,s,r,a);h.xp=o,h.hp=Math.min(h.maxhp,l),c!==void 0&&(h.happy=c)}return e.teams[0].heartGold=t.heartGold,e.teams[0].mana=t.mana||100,e.mapDirty=!0,e.fieldDirty=!0,e.recount(),e}function jr(i,t){let e=i.prof,n;try{n=e.home?J0(e,e.home):bl(e)}catch(r){console.warn(r),n=bl(e)}n.teams[0].draft=Object.keys(e.coll),n.teams[1].draft=[],n.phase="free",n.phases=null,n.featureHook=(r,a,o,l)=>Q0(i,t,r,a,o,l),i.mode="home",i.team=0,i.ais=[],i.apiRef=t,window.__delveG=i,i.home={raidT:200+Math.random()*120,saveT:10,incoming:null,kind:"raid",heroNext:!1},n.mapDirty=!0,n.recount(),n.computeVis(),e.pendingGold>0&&(n.addGold(0,e.pendingGold),e.pendingGold=0),n.spawnLevel=r=>e.coll[r]?.lvl||1,t.beginWorld(n);let s=j0(i,n);s?setTimeout(()=>Zn(s.html,[["OK",null]].concat(s.revenge?[["Revenge raid",()=>Ch(i,t,s.revenge)]]:[])),300):t.note("Welcome home. Dig into the dark to find gold, lost rooms, sleeping monsters and hero tombs."),Ki(i)}function Th(i,t){if(i.mode==="raid"){confirm("Retreat now? You keep the stars and gold you already have.")&&Zr(i,t,i.W.result(),!0);return}Ki(i),t.showMenu()}function Ki(i){i.mode!=="home"||!i.W||(i.prof.home=wh(i.W),i.prof.lastSeen=Date.now(),Ji(i.prof))}typeof window<"u"&&window.addEventListener("beforeunload",()=>{try{let i=window.__delveG;i&&Ki(i)}catch{}});function K0(i){let t=0;for(let e of i.tiles)e.trap&&e.trap.team===0&&e.trap.built&&(t+=Bt[e.trap.type].cost/40);for(let e of i.creatures(0))t+=e.maxhp*bt[e.kind].atk/2500*(1+(e.lvl-1)*.2);return t}function j0(i,t){let e=i.prof,n=Date.now()-(e.lastSeen||Date.now());if(n<5*6e4)return null;let s=Math.min(8,n/36e5),r=[],a=t.tiles.filter(u=>u.t===k.GEM&&u.seen[0]).length,o=Math.round(s*(300+a*400)),l=t.addGold(0,o);l&&r.push(`While you were away your imps gathered ${l} gold.`);let c=null,h=Date.now()<e.shieldUntil?0:Math.min(3,Math.floor(s/1.2+Math.random())),d=K0(t);for(let u=0;u<h;u++){let f=Zi[Math.floor(Math.random()*Zi.length)],g=6+e.trophies/60+Math.random()*14,x=d/g,m=x>1.4?0:x>.9?Math.random()<.5?0:1:x>.5?1+(Math.random()<.4?1:0):2+(Math.random()<.3?1:0),p=m?Math.min(t.goldOf(0),Math.round((t.goldOf(0)*.12+150)*m)):0;p&&t.spend(0,p);let w=m?-8*m:10;if(e.trophies=Math.max(0,e.trophies+w),m?(e.defense.lost++,e.shieldUntil=Date.now()+4*36e5,c={name:f,trophies:Math.max(0,e.trophies+Math.round((Math.random()-.4)*80)),seed:Math.random()*1e9|0},e.revenge.unshift(c),e.revenge=e.revenge.slice(0,5)):(e.defense.stopped++,e.defense.killed+=3+Math.floor(Math.random()*4)),e.log.unshift({t:Date.now(),who:f,stars:m,gold:p,won:!m}),e.log=e.log.slice(0,20),r.push(m?`${f} raided you: ${"\u2605".repeat(m)}, took ${p} gold (${w} trophies). Shield on for 4 hours.`:`${f} raided you and your traps won (+10 trophies).`),m)break}return r.length?{html:`<h3 style="margin-top:0">While you were away</h3>${r.map(u=>`<p>${u}</p>`).join("")}`,revenge:c}:null}function Q0(i,t,e,n,s,r){let a=i.W,o=i.prof,l=a.tile(e,n),c=l.feature;if(!(!c||s!==0)){if(c.startsWith("lost:")&&r==="claim"){let h=c.slice(5);l.feature=null,l.t=k.ROOM,l.room=h,l.own=0,l.hp=260,l.maxhp=260,a.mapDirty=!0,a.recountDirty=!0,(!i.home.lostMsg||a.time-i.home.lostMsg>5)&&(t.note(`You uncovered a lost ${he[h].name}! Free rooms.`),Ht("win"),i.home.lostMsg=a.time)}if(c.startsWith("monster:")&&r==="dug"){let h=c.slice(8);l.feature=null;let d=1+Math.floor(o.trophies/400),u=a.spawnCreature(0,h,e+.5,n+.5,Math.min(4,d));u.mode="guard",o.coll[h]||(o.coll[h]={xp:0,lvl:1}),a.teams[0].draft=Object.keys(o.coll),t.note(`A sleeping ${bt[h].name} woke up and joined you!`),Ht("spawn")}if(c==="tomb"&&r==="dug"){l.feature=null;let h=["shardknight","bonelash","wailwraith","hexcaster"];for(let u=0;u<3;u++){let f=a.spawnCreature(1,h[Math.floor(Math.random()*h.length)],e+.5,n+.5,1+Math.floor(o.trophies/500));f.mode="raid",f.digger=!0}l.pile+=600,o.gems+=15;let d=Kr(o);t.note(`You cracked a hero tomb! Its guardians are awake. Loot: 600 gold, 15 gems. ${d}`),Ht("horn")}}}function Eh(i,t,e){if(i.mode==="home"){let n=i.home,s=i.W,r=i.prof;n.saveT-=e,n.saveT<=0&&(n.saveT=15,Ki(i),window.__delveG=i);for(let a of s.units)if(a.team===0&&a.kind!=="imp"&&!a.lvlSet){a.lvlSet=!0;let o=s.spawnLevel?.(a.kind)||1;a.lvl<o&&s.setLevel(a,o)}if(n.incoming){n.incoming.t-=e;let a=s.units.filter(o=>o.team===1&&!o.dead&&o.kind!=="imp"&&!o.prisoner);if(!a.length||n.incoming.t<=0){let o=!a.length,l=n.incoming;n.incoming=null;let c=Math.round(s.teams[1].stats.stolen-l.stolen0);if(o){let h=300+l.size*80;s.addGold(0,h),r.defense.stopped++,r.defense.killed+=l.size,r.trophies+=l.hero?0:12,l.hero&&(r.gems+=20),t.note(l.hero?`You beat the heroes! +20 gems, +${h} gold.`:`You stopped ${l.name}'s raid! +12 trophies, +${h} gold.`),Ht("win"),l.hero&&t.note("\u{1F5DD} "+Kr(r))}else{for(let h of a)h.dead=!0,h.removed=!0;r.trophies=Math.max(0,r.trophies-8),t.note(`${l.name} got away with ${c} gold.`),r.revenge.unshift({name:l.name,trophies:r.trophies+20,seed:Math.random()*1e9|0}),r.revenge=r.revenge.slice(0,5)}r.log.unshift({t:Date.now(),who:l.name,stars:o?0:1,gold:o?0:c,won:o,live:!0}),r.log=r.log.slice(0,20),Ki(i)}return}if(Date.now()<r.shieldUntil)return;if(n.raidT-=e,n.raidT<=0){n.raidT=240+Math.random()*180;let a=n.heroNext;n.heroNext=!n.heroNext;let o=Math.min(9,3+Math.floor(r.trophies/250)+Math.floor(Math.random()*2)),l=a?["shardknight","bonelash","hexcaster","mirewitch","wailwraith"]:Dn.filter(d=>!bt[d].rare),c=a?"A hero party":Zi[Math.floor(Math.random()*Zi.length)];for(let d=0;d<o;d++){let u=s.spawnCreature(1,l[Math.floor(Math.random()*l.length)],60.5-Math.random(),22.5+(Math.random()-.5),1+Math.floor(r.trophies/450));u.mode="raid",u.digger=!0}n.incoming={name:c,size:o,t:150,hero:a,stolen0:s.teams[1].stats.stolen},t.note(`\u26A0 ${c} is raiding your dungeon live! Grab, drop, slap and possess to defend.`),Ht("horn");let h=s.teams[1].portal;t.G.view.camT.x=Math.max(h.x-14,12),t.G.view.camT.z=h.z}}if(i.mode==="raid"&&i.raid){let n=i.W;!(n.creatures(0).filter(r=>!r.dead).length+n.teams[0].hand.length)&&n.phase!=="over"&&!i.raid.ending&&(i.raid.ending=!0,setTimeout(()=>Zr(i,t,n.result(),!1),1200)),n.stars(0)===3&&!i.raid.ending&&(i.raid.ending=!0,setTimeout(()=>Zr(i,t,n.result(),!1),1500))}}function Ah(i,t){let e=i.W,n=i.prof,s=e.teams[0],r=Jr(n.trophies),a=document.getElementById("phase");if(document.getElementById("ready").classList.add("hidden"),i.mode==="home"){let o=Date.now()<n.shieldUntil?` \xB7 \u{1F6E1} ${Math.ceil((n.shieldUntil-Date.now())/6e4)}m`:"";a.innerHTML=`My Dungeon<small>${r.name} \xB7 ${n.trophies}\u{1F3C6} \xB7 ${n.gems}\u{1F48E}${o}</small>`;let l=i.home.incoming;document.getElementById("score").innerHTML=l?`<div class="sr" style="color:var(--red)">\u26A0 ${l.name}</div><div class="sr"><span>Raiders left</span><span>${e.units.filter(c=>c.team===1&&!c.dead&&c.kind!=="imp").length}</span></div><div class="sr"><span>Time</span><span>${Math.ceil(l.t)}s</span></div>`:`<div class="row" style="gap:4px;justify-content:flex-end"><button class="btn small" id="hRaid">\u2694 Raid</button><button class="btn small" id="hLog">\u{1F4DC}</button><button class="btn small" id="hChest">\u{1F381}</button><button class="btn small" id="hGuild">\u{1F3F0}</button></div><div class="sr" style="margin-top:4px"><span>Defenses held</span><span>${n.defense.stopped} \xB7 \u2620${n.defense.killed}</span></div>`,l||(document.getElementById("hRaid").onclick=()=>Ch(i,t),document.getElementById("hLog").onclick=()=>tg(i),document.getElementById("hChest").onclick=()=>eg(i),document.getElementById("hGuild").onclick=()=>Rh(i))}else if(i.mode==="raid"){a.innerHTML=`Raid: ${i.raid.opp.name} ${Math.floor(e.phaseLeft/60)}:${String(Math.ceil(e.phaseLeft)%60).padStart(2,"0")}<small>Drop your army on your camp, then send them in</small>`;let o=e.stars(0);document.getElementById("score").innerHTML=`<div class="sr"><span>Stars</span><span class="stars">${"\u2605".repeat(o)}${"\u2606".repeat(3-o)}</span></div><div class="sr"><span>Wrecked</span><span>${Math.round(e.destruction(1)*100)}%</span></div><div class="sr"><span>Gold stolen</span><span>${Math.round(s.stats.stolen)}</span></div><div class="sr"><span>Kills</span><span>${s.stats.kills}</span></div>`}}function Zn(i,t){let e=document.getElementById("modal");return e.classList.remove("hidden"),e.innerHTML=`<div class="card">${i}<div class="row" style="margin-top:10px">${t.map((n,s)=>`<button class="btn small ${s===0?"":"gold"}" data-i="${s}">${n[0]}</button>`).join("")}</div></div>`,e.onclick=n=>{let s=n.target.closest("button[data-i]");if(!s){n.target===e&&e.classList.add("hidden");return}e.classList.add("hidden");let r=t[+s.dataset.i][1];r&&r()},e}function tg(i){let t=i.prof;Zn(`<h3 style="margin-top:0">Defense log</h3><p>Raids stopped: ${t.defense.stopped} \xB7 Raiders killed: ${t.defense.killed} \xB7 Raids lost: ${t.defense.lost}</p>${t.log.length?t.log.map(e=>`<div class="opp"><div>${e.who}${e.live?" (live)":""}<small>${new Date(e.t).toLocaleString()}</small></div><div>${e.won?"\u{1F6E1} held":"\u2605".repeat(e.stars)+" \xB7 -"+e.gold+"\u{1F4B0}"}</div></div>`).join(""):"<p>No raids yet.</p>"}
    ${t.revenge.length?"<h3>Revenge</h3>"+t.revenge.map((e,n)=>`<div class="opp"><div>${e.name}<small>${e.trophies} trophies</small></div><button class="btn small gold" data-rv="${n}">Revenge</button></div>`).join(""):""}`,[["Close",null]]),document.querySelectorAll("[data-rv]").forEach(e=>e.onclick=()=>{let n=t.revenge.splice(+e.dataset.rv,1)[0];document.getElementById("modal").classList.add("hidden"),Ih(i,i.apiRef,{...n,revenge:!0})})}function eg(i){let t=i.prof,e=t.daily.wins>=3&&!t.daily.claimed;Zn(`<h3 style="margin-top:0">Daily raid chest</h3><p>Win 3 raids today to open it: ${Math.min(3,t.daily.wins)}/3</p><div class="stars3">${"\u{1F7EA}".repeat(Math.min(3,t.daily.wins))}${"\u2B1B".repeat(Math.max(0,3-t.daily.wins))}</div>`,e?[["Later",null],["Open chest",()=>{t.daily.claimed=!0,t.gems+=40,i.W.addGold(0,1500);let n=Kr(t);Ji(t),Zn(`<h3>Chest opened!</h3><p>+40 gems \xB7 +1500 gold<br>\u{1F5DD} ${n}</p>`,[["Nice",null]]),Ht("win")}]]:[["OK",null]])}function Rh(i){let t=i.prof;if(!t.guild){Zn(`<h3 style="margin-top:0">Join a guild</h3><p>Guild members' raid stars add up in the weekend guild war.</p>${vl.map((a,o)=>`<div class="opp"><div>${a}<small>${12+o*3} members</small></div><button class="btn small gold" data-g="${o}">Join</button></div>`).join("")}`,[["Close",null]]),document.querySelectorAll("[data-g]").forEach(a=>a.onclick=()=>{t.guild={name:vl[+a.dataset.g],war:{id:gn(),stars:0}},Ji(t),document.getElementById("modal").classList.add("hidden"),Rh(i)});return}t.guild.war.id!==gn()&&(t.guild.war={id:gn(),stars:0});let e=as(gn().split("").reduce((a,o)=>a+o.charCodeAt(0),0)),n=t.guild.war.stars+Math.round(40+e()*60),s=Math.round(60+e()*70),r=vl.filter(a=>a!==t.guild.name)[Math.floor(e()*4)];Zn(`<h3 style="margin-top:0">${t.guild.name}</h3><p>Guild war this week vs <b>${r}</b></p><div class="opp"><div>${t.guild.name}<small>your stars: ${t.guild.war.stars}</small></div><div class="stars">${n}\u2605</div></div><div class="opp"><div>${r}</div><div class="stars">${s}\u2605</div></div><p style="font-size:13px;color:var(--dim)">Other members are simulated until online play arrives. Your raid stars count for real.</p>`,[["Close",null],["Leave guild",()=>{t.guild=null,Ji(t)}]])}function ng(i){let t=[];for(let n=0;n<3;n++){let s=Math.max(0,i.trophies+Math.round((Math.random()-.5)*300));t.push({name:Zi[Math.floor(Math.random()*Zi.length)],trophies:s,seed:Math.random()*1e9|0})}let e=gn();return t.push({name:"Dungeon of the Week",trophies:1200,seed:e.split("").reduce((n,s)=>n*31+s.charCodeAt(0),7)>>>0,weekly:!0}),t}function Ch(i,t,e){i.apiRef=t;let n=i.prof,s=(e?[{...e,revenge:!0}]:[]).concat(ng(n)),r=i.W.creatures(0).filter(a=>!a.dead);if(!r.length){Zn('<h3 style="margin-top:0">No army yet</h3><p>Build rooms so creatures come through your portal, then raid.</p>',[["OK",null]]);return}Zn(`<h3 style="margin-top:0">Pick a dungeon to raid</h3><p style="font-size:13px">You bring up to 12 of your ${r.length} creatures. They come home afterwards, wounded or not.</p>${s.map((a,o)=>`<div class="opp"><div>${a.revenge?"\u2694 Revenge: ":""}${a.name}<small>${a.weekly?`Same dungeon for everyone this week \xB7 your best ${n.week.best?n.week.best+"s to 3 stars":"none yet"}`:a.trophies+" trophies \xB7 loot about "+(800+a.trophies*2)}</small></div><button class="btn small gold" data-o="${o}">Raid</button></div>`).join("")}`,[["Cancel",null]]),document.querySelectorAll("[data-o]").forEach(a=>a.onclick=()=>{document.getElementById("modal").classList.add("hidden"),Ih(i,t,s[+a.dataset.o])})}function Ih(i,t,e){Ki(i);let n=i.prof,s=i.W,r=s.creatures(0).filter(f=>!f.dead).sort((f,g)=>g.lvl-f.lvl||g.maxhp-f.maxhp).slice(0,12).map(f=>({kind:f.kind,lvl:f.lvl,xp:f.xp,id:f.id})),a=new Nn({W:46,H:30,seed:e.seed,mode:"raid"}),o=as(e.seed);for(let f=0;f<a.H;f++)for(let g=0;g<a.W;g++){let x=a.tile(g,f);x.t=g===0||f===0||g===a.W-1||f===a.H-1?k.HARD:k.ROCK}for(let f=11;f<=19;f++)for(let g=2;g<=7;g++)a.setTile(g,f,k.CLAIM,0);a.placeHeart(0,4,15),a.teams[0].noSpawn=!0,a.teams[0].portal={x:6,z:15};for(let f of[15,8+Math.floor(o()*3),20+Math.floor(o()*3)])for(let g=8;g<=28;g++)a.setTile(g,f,k.FLOOR);for(let f=8;f<=22;f++)a.setTile(28,f,k.FLOOR);for(let f=12;f<=18;f++)for(let g=33;g<=41;g++)a.setTile(g,f,k.CLAIM,1);a.placeHeart(1,38,15),a.teams[1].portal={x:34,z:13},a.setTile(34,13,k.PORTAL,1),a.teams[1].noSpawn=!0;for(let f=29;f<=32;f++)a.setTile(f,15,k.FLOOR);let l=e.weekly||e.trophies>900?"hard":e.trophies>300?"normal":"easy",c=Dn.slice().sort(()=>o()-.5).slice(0,5);a.teams[1].draft=["grubling",...c];let h=Vl(a,1,0,{level:l,traps:Math.round(5+e.trophies/150),loot:800+e.trophies*2});a.teams[1].heartGold+=300+e.trophies;let d=Math.round(4+e.trophies/200+o()*3),u=a.teams[1].draft;for(let f=0;f<Math.min(14,d);f++){let g=a.teams[1].heart,x=a.spawnCreature(1,u[Math.floor(o()*u.length)],g.x+.5+(o()-.5)*4,g.z+.5+(o()-.5)*4,1+Math.floor(e.trophies/500));x.mode="guard"}for(let f=0;f<3;f++)a.spawnImp(1);for(let f of r){let g=a.spawnCreature(0,f.kind,3.5+Math.random()*3,12.5+Math.random()*6,f.lvl);g.xp=f.xp,g.homeId=f.id,g.mode="raid"}a.computeVis(),a.recount();for(let f of a.creatures(0).slice(0,4))f.mode="raid",a.grab(0,f.id);for(let f of a.tiles)f.seen[0]=1;a.phases=[["raid",180]],a.setPhase("raid",180),i.mode="raid",i.team=0,i.ais=[h],h.raidSent=!0,i.raid={opp:e,home:s,army:r,start:Date.now()},t.beginWorld(a),i.view.camT.x=14,i.view.camT.z=15,t.note(`Raiding ${e.name}. Your army marches in. Drop the four in your hand, possess a brute, fire your spells. 3 minutes.`),Ht("horn")}function Ph(i,t,e){i.mode==="raid"&&!i.raid.ending&&(i.raid.ending=!0,Zr(i,t,e,!1))}function Zr(i,t,e,n){let s=i.prof,r=i.W,a=i.raid;if(!a||a.done)return;a.done=!0;let o=r.stars(0),l=Math.round(r.teams[0].stats.stolen+r.creatures(0).reduce((m,p)=>m+(p.carry||0)*0,0)),c=r.teams[0].stats.kills,h=o?8+o*7+Math.max(0,Math.round((a.opp.trophies-s.trophies)/20)):-6;s.trophies=Math.max(0,s.trophies+h),s.best=Math.max(s.best,s.trophies);let d=l+o*150;s.pendingGold+=d;let u=[`${h>=0?"+":""}${h} trophies`,`+${d} gold to your Treasury`];if(o&&(s.daily.wins++,s.guild&&(s.guild.war.id!==gn()&&(s.guild.war={id:gn(),stars:0}),s.guild.war.stars+=o,u.push(`+${o}\u2605 for ${s.guild.name}`))),a.opp.weekly&&o===3){let m=Math.round((Date.now()-a.start)/1e3);(!s.week.best||m<s.week.best)&&(s.week.best=m,u.push(`New best on the Dungeon of the Week: ${m}s`))}s.daily.wins===3&&!s.daily.claimed&&u.push("\u{1F381} Daily raid chest is ready to open");let f=new Map;for(let m of r.units)m.team===0&&m.homeId&&f.set(m.homeId,m);for(let m of a.home.units){let p=f.get(m.id);p&&(m.xp=p.xp,p.lvl>m.lvl&&a.home.setLevel(m,p.lvl),m.hp=p.dead?m.maxhp*.3:Math.max(m.maxhp*.3,p.hp),bh(s,m.kind,Math.round(p.xp*.3)))}s.home=wh(a.home),Ji(s);let g="\u2605".repeat(o)+"\u2606".repeat(3-o);i.mode="home",i.raid=null,t.show("result");let x=document.getElementById("result");x.innerHTML=`<div class="big" style="color:${o?"var(--gold)":"var(--red)"}">${o?"Raid won":n?"Retreated":"Raid failed"}</div><div class="stars3">${g}</div><div class="card" style="text-align:center">${Math.round(r.destruction(1)*100)}% wrecked \xB7 ${l} gold stolen \xB7 ${c} kills<br>${u.join("<br>")}</div><div class="row"><button class="btn gold" id="rHome2">Back to my dungeon</button></div>`,document.getElementById("rHome2").onclick=()=>jr(i,t),Ht(o?"win":"lose")}var dt=i=>document.getElementById(i),ta=i=>"#"+i.toString(16).padStart(6,"0"),sg=i=>(i=Math.max(0,Math.ceil(i)),Math.floor(i/60)+":"+String(i%60).padStart(2,"0")),Uh={build:"Build",clash:"Clash",rebuild:"Rebuild",final:"Final Clash",over:"Match over",free:"Your dungeon",raid:"Raid"},rg={build:"Dig, build rooms and traps. The seal opens when the timer ends.",clash:"Attack and defend at once. Send raiders from the Army panel.",rebuild:"Everyone is home. Repair and add traps.",final:"Last clash. Stars, then gold stolen, then kills decide it."},E={W:null,view:null,ais:[],team:0,tool:"hand",sub:null,screen:"menu",level:"normal",ranked:!1,series:null,acc:0,last:0,paused:!1,mode:"match",handSel:-1,feed:[],hudT:0,prof:null},on=dt("c");E.view=new qr(on);var Nh=()=>E.view.resize();window.addEventListener("resize",Nh);Nh();E.prof=Mh();es();requestAnimationFrame(Wh);function ts(i){for(let t of["menu","draft","result","help"])dt(t).classList.toggle("hidden",t!==i);dt("hud").classList.toggle("hidden",i!=="hud"),E.screen=i}function es(){ts("menu"),E.W=null;let i=E.prof,t=Jr(i.trophies);dt("menu").innerHTML=`
    <div class="logo">DELVEWAR</div>
    <div class="tag">Dig a dungeon, trap it, raise monsters, then raid your rival while they raid you. Three stars for a total wipe.</div>
    <div class="pill">${t.name} league \xB7 ${i.trophies} trophies \xB7 ${"\u2605".repeat(Math.min(3,i.streak))} ${i.streak>1?i.streak+" win streak":""}</div>
    <div class="seg" id="lvl">${["easy","normal","hard"].map(e=>`<button data-l="${e}" class="${E.level===e?"on":""}">${e[0].toUpperCase()+e.slice(1)}</button>`).join("")}</div>
    <button class="btn gold" id="mQuick">Quick Match vs AI</button>
    <button class="btn" id="mRanked">Ranked: best of 3</button>
    <button class="btn" id="mHome">My Dungeon (home base and raids)</button>
    <button class="btn" id="mHelp">How to play</button>
    <div class="tag" style="font-size:13px">Online play against people comes next. For now your rival is a keeper AI.</div>`,dt("lvl").onclick=e=>{let n=e.target.closest("button");n&&(E.level=n.dataset.l,es())},dt("mQuick").onclick=()=>{Ds(),E.ranked=!1,E.series=null,ea()},dt("mRanked").onclick=()=>{Ds(),E.ranked=!0,E.series={wins:[0,0],game:1},ea()},dt("mHome").onclick=()=>{Ds(),jr(E,ns)},dt("mHelp").onclick=ag}function ag(){ts("help"),dt("help").innerHTML=`<div class="card"><div class="logo" style="font-size:34px">How to play</div>
  <h3>A match</h3>Draft 6 creature types, then 4 rounds: <b>Build</b> (2:30), <b>Clash</b> (2:30), <b>Rebuild</b> (0:45), <b>Final Clash</b> (2:00). A glowing seal splits the map until each Clash.
  <h3>Your dungeon</h3><b>Dig</b>: drag over rock, your imps dig it out and claim the floor. Gold veins drop gold your imps carry to the Treasury. <b>Rooms</b>: paint them on claimed floor. Each room attracts certain creatures through your portal. <b>Traps</b> need a Workshop; bigger Workshops unlock more traps.
  <h3>Your hand</h3>Tap your creature to <b>grab</b> it (only on your own ground), tap your floor to <b>drop</b> it. Dropping on enemies hurts them. Double-tap to <b>slap</b>: faster for 8 seconds, a little damage. Tap a Flame Jet, Boulder or Lightning Rune to fire it yourself.
  <h3>Send or save</h3>Open <b>Army</b> to mark creatures as raiders or guards. Raiders head for enemy rooms and treasure. Anything you send is not home to defend. Gold your raiders carry only counts once they get it home.
  <h3>Possess</h3>Spells \u2192 Possess, then tap a creature to play it yourself for 25 seconds with a damage boost. WASD or the joystick to move, click or HIT to attack, POWER for its special move.
  <h3>Scoring</h3>\u2605 for 50% of the enemy dungeon destroyed, \u2605 for their Heart, \u2605 for 100%. Ties go to gold stolen, then kills.
  <h3>Keys</h3>1 Hand \xB7 2 Dig \xB7 3 Rooms \xB7 4 Traps \xB7 5 Spells \xB7 Tab Army \xB7 WASD or arrows to pan \xB7 wheel to zoom \xB7 Space Ready \xB7 Esc cancel</div>
  <button class="btn" id="hBack">Back</button>`,dt("hBack").onclick=es}function ea(){ts("draft");let i=Dn.slice(),t={bans:[null,null],picks:[[],[]],step:0},e=["b0","b1","p0","p1","p1","p0","p0","p1","p1","p0","p0","p1","p1","p0"],n=()=>new Set([...t.bans.filter(Boolean),...t.picks[0],...t.picks[1]]),s=o=>{let l=i.filter(h=>!n().has(h)),c=h=>{let d=bt[h],u=d.needs.reduce((f,[,g])=>f+g,0);return d.hp*d.atk/1e3+(d.rare?6:0)-u*.2+Math.random()*3};return l.sort((h,d)=>c(d)-c(h)),o?l[0]:l[Math.floor(Math.random()*Math.min(3,l.length))]},r=()=>{let o=e[t.step],l=n(),c=o?o==="b0"?"Ban 1 creature your rival cannot have":o==="b1"?"Rival is banning\u2026":o==="p0"?`Pick a creature (${t.picks[0].length}/6)`:"Rival is picking\u2026":"Draft done!";dt("draft").innerHTML=`<div class="logo" style="font-size:34px">Creature draft</div><div id="draftMsg">${c}</div>
      <div class="tag" style="font-size:13px">Grublings always come. Each pick needs certain rooms before it will join you.</div>
      <div class="grid">${i.map(h=>{let d=bt[h];return`<button class="cr ${t.bans.includes(h)?"ban":t.picks[0].includes(h)?"mine":t.picks[1].includes(h)?"theirs":""}" data-k="${h}"><span class="sw" style="background:${ta(d.color)}"></span><b>${d.name}</b><i>${d.role} \xB7 ${d.hp} hp \xB7 ${d.atk} dmg</i><i>${d.blurb}</i><div class="need">Needs: ${d.needs.map(([f,g])=>`${he[f].name} ${g}`).join(", ")}</div></button>`}).join("")}</div>
      <div class="row"><button class="btn small" id="dAuto">Auto-pick for me</button><button class="btn small" id="dBack">Back</button></div>`,dt("draft").querySelector(".grid").onclick=h=>{let d=h.target.closest(".cr");if(!d)return;let u=d.dataset.k,f=e[t.step];if(!n().has(u)){if(f==="b0")t.bans[0]=u,t.step++;else if(f==="p0")t.picks[0].push(u),t.step++;else return;Ht("click"),a()}},dt("dAuto").onclick=()=>{for(;e[t.step];){let h=e[t.step],d=s(h[0]==="b");h[0]==="b"?t.bans[+h[1]]=d:t.picks[+h[1]].push(d),t.step++}r(),setTimeout(()=>Lh(t.picks),400)},dt("dBack").onclick=es},a=()=>{r();let o=e[t.step];if(!o){setTimeout(()=>Lh(t.picks),600);return}o.endsWith("1")&&setTimeout(()=>{let l=s(o[0]==="b");o[0]==="b"?t.bans[1]=l:t.picks[1].push(l),t.step++,a()},450)};a()}function Lh(i){let t=new Nn({seed:Math.random()*1e9|0});t.buildMatchMap(),t.phases=[["build",150],["clash",150],["rebuild",45],["final",120]],t.setPhase("build",150),t.teams[0].draft.push(...i[0]),t.teams[1].draft.push(...i[1]),E.mode="match",E.team=0,E.ais=[new os(t,1,E.level)],Oh(t),t.say(0,"start"),ie("Dig toward the middle lane. Build a Treasury, a Lair, and the rooms your picks need.")}function Oh(i){E.W=i,E.view.setWorld(i,E.team),E.tool="hand",E.sub=null,E.feed=[],dt("feed").innerHTML="",E.handSel=-1,ts("hud"),kh(),dt("army").classList.add("hidden"),E.acc=0,i.events.length=0}var ns={beginWorld:Oh,showMenu:es,note:ie,show:ts,G:E},wl=[["hand","\u270B","Hand"],["dig","\u26CF","Dig"],["rooms","\u25A6","Rooms"],["traps","\u2699","Traps"],["spells","\u2726","Spells"],["army","\u2694","Army"]];function kh(){let i=E.mode==="raid"?wl.filter(t=>["hand","spells","army"].includes(t[0])):wl;dt("bar").innerHTML=i.map(([t,e,n])=>`<button class="tool ${E.tool===t?"on":""}" data-t="${t}"><span>${e}</span>${n}</button>`).join("")+(E.mode!=="match"?`<button class="tool" data-t="leave"><span>\u23CF</span>${E.mode==="raid"?"Retreat":"Menu"}</button>`:'<button class="tool" data-t="menu"><span>\u2630</span>Menu</button>'),dt("bar").onclick=t=>{let e=t.target.closest(".tool");e&&Ns(e.dataset.t)}}function Ns(i){if(Ht("click"),i==="menu"){confirm("Leave this match? It counts as a loss.")&&Gh(!0);return}if(i==="leave"){Th(E,ns);return}if(i==="army"){dt("army").classList.toggle("hidden"),Os();return}E.tool=i,E.sub=i==="rooms"?E.sub&&he[E.sub]?E.sub:"treasury":i==="traps"?E.sub&&Bt[E.sub]?E.sub:"spike":i==="spells"?E.sub&&He[E.sub]?E.sub:"possess":null,kh(),na()}function na(){let i=E.W,t=E.team,e=dt("sub");if(!["rooms","traps","spells"].includes(E.tool)){e.classList.add("hidden"),ia(E.tool==="dig"?"Drag over rock to mark it for digging. Drag again to unmark.":"Tap your creature to grab, tap your floor to drop, double-tap to slap. Tap a Flame Jet, Boulder or Lightning Rune to fire it.");return}e.classList.remove("hidden");let n="";E.tool==="rooms"&&(n=Nl.map(r=>`<button class="chip ${E.sub===r?"on":""}" data-k="${r}">${he[r].name}<small>${he[r].cost}/tile</small></button>`).join("")+`<button class="chip ${E.sub==="sellroom"?"on":""}" data-k="sellroom">Sell<small>half back</small></button>`),E.tool==="traps"&&(n=zs.map(r=>{let a=i.canTrap(t,r);return`<button class="chip ${E.sub===r?"on":""} ${a?"":"lock"}" data-k="${r}">${Bt[r].name}<small>${a?Bt[r].cost:"Workshop "+Bt[r].workshop}</small></button>`}).join("")+`<button class="chip ${E.sub==="selltrap"?"on":""}" data-k="selltrap">Sell<small>half back</small></button><button class="chip" data-k="imp">Buy imp<small>${i.impPrice(t)||"max"}</small></button>`),E.tool==="spells"&&(n=kl.map(r=>{let a=i.libraryTiles(t)>=He[r].library;return`<button class="chip ${E.sub===r?"on":""} ${a?"":"lock"}" data-k="${r}">${He[r].name}<small>${a?He[r].mana+" mana":"Library "+He[r].library}</small></button>`}).join("")),e.innerHTML=n,e.onclick=r=>{let a=r.target.closest(".chip");if(a){if(a.dataset.k==="imp"){i.buyImp(t)?(Ht("coin"),ie("New imp ready to dig.")):ie("Not enough gold for an imp."),na();return}E.sub=a.dataset.k,Ht("click"),na()}};let s=he[E.sub]||Bt[E.sub]||He[E.sub];ia(s?s.blurb+(Bt[E.sub]?.manual?" You can fire it by hand.":""):E.sub==="sellroom"?"Tap a room tile to sell it.":"Tap a trap or door to sell it.")}var Qr=0;function ia(i){let t=dt("tip");t.textContent=i,t.classList.remove("hidden"),Qr=5}function Os(){let i=dt("army");if(i.classList.contains("hidden")||!E.W)return;let t=E.W,e=E.team,n=t.creatures(e).filter(o=>!o.dead).sort((o,l)=>(o.mode===l.mode?0:o.mode==="raid"?-1:1)||l.maxhp-o.maxhp),s=t.units.filter(o=>o.prisoner&&o.captor===e&&!o.dead),r=E.mode==="raid"||t.phase==="clash"||t.phase==="final"||E.mode==="home";i.innerHTML=`<div class="row" style="justify-content:space-between"><b>Army \xB7 ${n.length}</b><button class="btn small" id="aClose">Close</button></div>
    <div class="row"><button class="btn small" id="aSend">Send all</button><button class="btn small" id="aHalf">Send half</button><button class="btn small" id="aRecall">Recall all</button></div>
    ${r?"":'<div class="tag" style="font-size:12px">Raiders leave when the seal opens.</div>'}
    <div class="list">${n.map(o=>{let l=bt[o.kind],c=o.happy<30?"\u{1F620}":o.happy<60?"\u{1F610}":"\u{1F642}";return`<div class="ar"><span class="dot" style="background:${ta(l.color)}"></span><div class="nm">${l.name} <small>Lv ${o.lvl} \xB7 ${c}${o.held?" \xB7 in hand":""}${o.carry?" \xB7 carrying "+Math.round(o.carry):""}</small><div class="hp"><div style="width:${Math.round(o.hp/o.maxhp*100)}%"></div></div></div><button data-id="${o.id}" data-a="look">\u{1F441}</button><button data-id="${o.id}" data-a="mode" class="${o.mode==="raid"?"raid":""}">${o.mode==="raid"?"Raider":"Guard"}</button></div>`}).join("")}
    ${s.length?"<b>Prisoners</b>"+s.map(o=>`<div class="ar"><span class="dot" style="background:${ta(bt[o.kind].color)}"></span><div class="nm">${bt[o.kind].name}<small>${o.turning>0?"turning\u2026 "+Math.ceil(o.turning)+"s":"Lv "+o.lvl}</small></div><button data-id="${o.id}" data-a="turn">Turn</button><button data-id="${o.id}" data-a="ransom">Ransom</button></div>`).join(""):""}</div>`,dt("aClose").onclick=()=>i.classList.add("hidden");let a=(o,l)=>{let c=n.filter(d=>!d.held),h=Math.ceil(c.length*o);c.sort((d,u)=>u.maxhp*bt[u.kind].atk-d.maxhp*bt[d.kind].atk).forEach((d,u)=>t.setMode(e,d.id,u<h?l:l==="raid"?d.mode:l)),Ht("click"),Os()};dt("aSend").onclick=()=>a(1,"raid"),dt("aHalf").onclick=()=>{n.forEach(o=>t.setMode(e,o.id,"guard")),a(.5,"raid")},dt("aRecall").onclick=()=>a(1,"guard"),i.querySelector(".list").onclick=o=>{let l=o.target.closest("button");if(!l)return;let c=+l.dataset.id,h=t.unitById(c);l.dataset.a==="mode"&&h&&t.setMode(e,c,h.mode==="raid"?"guard":"raid"),l.dataset.a==="look"&&h&&(E.view.camT.x=h.x,E.view.camT.z=h.z),l.dataset.a==="turn"&&t.turnPrisoner(e,c),l.dataset.a==="ransom"&&(t.ransom(e,c),Ht("coin")),Ht("click"),Os()}}function ie(i,t){let e=document.createElement("div");for(e.textContent=i,t&&(e.className="say"),dt("feed").prepend(e),setTimeout(()=>{e.style.opacity=0,setTimeout(()=>e.remove(),700)},5e3);dt("feed").children.length>5;)dt("feed").lastChild.remove()}var Jn=new Map,ae=null,ji={t:0,id:-1},we=new Set;on.addEventListener("pointerdown",i=>{if(!E.W)return;if(on.setPointerCapture(i.pointerId),Ds(),Jn.set(i.pointerId,{x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY,t:performance.now(),btn:i.button}),Jn.size===2){ae={kind:"pinch"};return}let t=(E.tool==="dig"||E.tool==="rooms")&&i.button===0&&!qe(),e=E.view.pick(i.clientX,i.clientY);ae={kind:t&&e?"paint":"pan",start:e,cur:e,moved:!1,cam:{x:E.view.camT.x,z:E.view.camT.z},btn:i.button}});on.addEventListener("pointermove",i=>{if(!E.W)return;let t=Jn.get(i.pointerId),e=E.view.pick(i.clientX,i.clientY);if(e&&(E.view.hover.position.x=e.tx+.5,E.view.hover.position.z=e.tz+.5,E.view.hand.position.x=e.x,E.view.hand.position.z=e.z),!t)return;let n=i.clientX-t.x,s=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,Math.hypot(t.x-t.sx,t.y-t.sy)>8&&ae&&(ae.moved=!0),!!ae){if(ae.kind==="pinch"&&Jn.size===2){let[r,a]=[...Jn.values()],o=Math.hypot(r.x-a.x,r.y-a.y);ae.d&&(E.view.camT.dist=Qi(E.view.camT.dist*ae.d/o,8,40)),ae.d=o;let l=E.view.camT.dist/600;E.view.camT.x-=n*l*.5,E.view.camT.z-=s*l*.5,Dh();return}if(ae.kind==="pan"&&!qe()){let r=E.view.camT.dist/Math.max(400,on.clientHeight*.9)*1.3;E.view.camT.x-=n*r,E.view.camT.z-=s*r,Dh()}ae.kind==="paint"&&e&&(ae.cur=e,og(ae.start,e))}});var Fh=i=>{if(!E.W)return;let t=Jn.get(i.pointerId);if(Jn.delete(i.pointerId),!ae||!t)return;if(ae.kind==="pinch"){Jn.size===0&&(ae=null);return}let e=E.view.pick(i.clientX,i.clientY);ae.kind==="paint"?(E.view.rect.visible=!1,ae.start&&(ae.cur||e)&&zh(ae.start,ae.cur||e)):!ae.moved&&e&&ae.btn===0&&!qe()?lg(e,i):!ae.moved&&ae.btn===2&&e&&E.W.teams[E.team].hand.length&&Bh(e),ae=null};on.addEventListener("pointerup",Fh);on.addEventListener("pointercancel",Fh);on.addEventListener("contextmenu",i=>i.preventDefault());on.addEventListener("wheel",i=>{i.preventDefault(),E.view.camT.dist=Qi(E.view.camT.dist*(1+Math.sign(i.deltaY)*.12),8,40)},{passive:!1});window.addEventListener("keydown",i=>{if(!E.W||E.screen!=="hud")return;we.add(i.key.toLowerCase());let t=i.key.toLowerCase();if(qe()){t==="escape"&&E.W.unpossess(E.team),(t===" "||t==="j")&&(Kn().attack=!0),(t==="shift"||t==="k"||t==="q")&&(Kn().ability=!0);return}t>="1"&&t<="5"&&Ns(wl[+t-1][0]),t==="tab"&&(i.preventDefault(),Ns("army")),t===" "&&(i.preventDefault(),dt("ready").click()),t==="escape"&&Ns("hand")});window.addEventListener("keyup",i=>{we.delete(i.key.toLowerCase()),qe()&&(i.key===" "||i.key.toLowerCase()==="j")&&(Kn().attack=!1)});on.addEventListener("mousedown",i=>{qe()&&i.button===0&&(Kn().attack=!0)});on.addEventListener("mouseup",()=>{qe()&&(Kn().attack=!1)});var Qi=(i,t,e)=>Math.max(t,Math.min(e,i));function Dh(){let i=E.W;E.view.camT.x=Qi(E.view.camT.x,0,i.W),E.view.camT.z=Qi(E.view.camT.z,0,i.H+4)}function og(i,t){let e=E.view.rect,n=Math.min(i.tx,t.tx),s=Math.max(i.tx,t.tx),r=Math.min(i.tz,t.tz),a=Math.max(i.tz,t.tz);e.visible=!0,e.scale.set(s-n+1,1,a-r+1),e.position.set((n+s+1)/2,E.tool==="dig"?1.36:.1,(r+a+1)/2)}function zh(i,t){let e=E.W,n=E.team,s=Math.min(i.tx,t.tx),r=Math.max(i.tx,t.tx),a=Math.min(i.tz,t.tz),o=Math.max(i.tz,t.tz);if((r-s+1)*(o-a+1)>220){ie("That area is too big. Drag a smaller box.");return}let l=0,c=0;if(E.tool==="dig"){let h=e.tile(i.tx,i.tz),d=!(h&&h.mark[n]);for(let u=a;u<=o;u++)for(let f=s;f<=r;f++){let g=e.tile(f,u);!g||!Ue.has(g.t)||!(g.seen[n]||e.mode==="home")||(e.markDig(n,f,u,d)?l++:c++)}l&&Ht("click"),!l&&c&&ie("You cannot dig past the seal."),e.mapDirty=!0;return}if(E.tool==="rooms"){let h=0;for(let d=a;d<=o;d++)for(let u=s;u<=r;u++){if(E.sub==="sellroom"){e.sellRoom(n,u,d)&&l++;continue}let f=e.tile(u,d);!f||f.own!==n||f.t!==k.CLAIM||(e.placeRoom(n,u,d,E.sub)?(l++,h+=he[E.sub].cost):c++)}l&&(Ht("build"),E.view.refreshMap(!0)),c&&!l?ie(`Not enough gold. ${he[E.sub]?.name||"Rooms"} cost ${he[E.sub]?.cost} per tile.`):l||ie("Rooms go on your claimed floor (the blue tiles).")}}function Sl(i,t){return E.W.nearestUnit(i.x,i.z,e=>t(e)&&E.W.canSee(E.team,e),.75)}function lg(i,t){let e=E.W,n=E.team,s=e.tile(i.tx,i.tz);if(E.tool==="hand"){let r=performance.now(),a=Sl(i,l=>l.team===n&&!l.prisoner);if(a&&ji.id===a.id&&r-ji.t<380){e.slap(n,a.id)?Ht("slap"):ie("You can only slap on your own ground."),ji={t:0,id:-1};return}if(s&&s.trap&&s.trap.team===n&&Bt[s.trap.type].manual&&s.trap.built)if(e.triggerTrap(n,i.tx,i.tz)){Ht("boom");return}else{ie("That trap is still rearming.");return}if(a){ji={t:r,id:a.id},setTimeout(()=>{ji.id!==a.id||ji.t!==r||(e.grab(n,a.id)?(Ht("grab"),sa()):ie("You can only grab creatures standing on your own ground."))},300);return}if(e.teams[n].hand.length){Bh(i);return}let o=Sl(i,l=>l.team!==n);if(o){ia(`${o.kind==="imp"?"Imp":bt[o.kind].name} (enemy) \xB7 ${Math.round(o.hp)} hp`);return}s&&s.t===k.ROOM&&ia(`${he[s.room].name}${s.own===n?"":" (enemy)"} \xB7 ${Math.round(s.hp)} hp${s.room==="treasury"&&s.own===n?" \xB7 "+Math.round(s.gold)+" gold":""}`);return}if(E.tool==="rooms"){zh(i,i);return}if(E.tool==="traps"){if(E.sub==="selltrap"){e.sellTrap(n,i.tx,i.tz)&&Ht("coin");return}if(!e.canTrap(n,E.sub)){ie(e.workshopTiles(n)<Bt[E.sub].workshop?`${Bt[E.sub].name} needs a Workshop of ${Bt[E.sub].workshop} tiles.`:"Only cheap traps and doors can be built during a clash.");return}e.placeTrap(n,i.tx,i.tz,E.sub)?(Ht("build"),E.view.refreshTraps()):ie(s&&s.own===n?s.trap?"There is already a trap there.":`Not enough gold (${Bt[E.sub].cost}).`:"Traps go on your own claimed floor.");return}if(E.tool==="spells"){let r=E.sub;if(e.libraryTiles(n)<He[r].library){ie(`${He[r].name} needs a Library of ${He[r].library} tiles.`);return}if(e.teams[n].mana<He[r].mana){ie("Not enough mana.");return}let a;if(r==="possess"||r==="speed"){let o=Sl(i,l=>l.team===n&&l.kind!=="imp"&&!l.prisoner);if(!o){ie("Tap one of your creatures.");return}a=e.castSpell(n,r,i.x,i.z,o.id),a&&r==="possess"&&Ns("hand")}else a=e.castSpell(n,r,i.x,i.z);a?Ht(r==="lightning"?"zap":"spell"):r==="cavein"&&ie("Cave-In works on open tunnel floor you can see.")}}function Bh(i){let t=E.W,e=E.team,n=t.teams[e],s=E.handSel>=0&&n.hand.includes(E.handSel)?E.handSel:-1;t.drop(e,i.tx,i.tz,s)?(Ht("drop"),E.handSel=-1,sa()):ie("Drop creatures on your own ground.")}function sa(){let i=E.W;if(!i)return;let t=i.teams[E.team];dt("handTray").innerHTML=t.hand.map(e=>{let n=i.unitById(e);if(!n)return"";let s=n.kind==="imp"?13652026:bt[n.kind].color;return`<button data-id="${e}" class="${E.handSel===e?"sel":""}" style="background:${ta(s)}">${n.kind==="imp"?"Imp":bt[n.kind].name.slice(0,5)}</button>`}).join(""),dt("handTray").onclick=e=>{let n=e.target.closest("button");n&&(E.handSel=+n.dataset.id,sa())}}var qe=()=>E.W&&E.W.teams[E.team].possess?E.W.unitById(E.W.teams[E.team].possess):null,Kn=()=>qe()?.ctrl||{},Ke=null;dt("joy").addEventListener("pointerdown",i=>{Ke={id:i.pointerId,cx:i.clientX,cy:i.clientY},dt("joy").setPointerCapture(i.pointerId)});dt("joy").addEventListener("pointermove",i=>{if(!Ke||i.pointerId!==Ke.id)return;let t=Qi(i.clientX-Ke.cx,-50,50),e=Qi(i.clientY-Ke.cy,-50,50);Ke.dx=t/50,Ke.dy=e/50,dt("joy").firstChild.style.transform=`translate(${t}px,${e}px)`});var Hh=()=>{Ke=null,dt("joy").firstChild.style.transform=""};dt("joy").addEventListener("pointerup",Hh);dt("joy").addEventListener("pointercancel",Hh);var Vh=(i,t)=>{let e=dt(i);e.addEventListener("pointerdown",n=>{n.preventDefault(),Kn()[t]=!0}),e.addEventListener("pointerup",()=>{t==="attack"&&(Kn()[t]=!1)}),e.addEventListener("pointercancel",()=>{Kn()[t]=!1})};Vh("pAtk","attack");Vh("pAb","ability");dt("pExit").onclick=()=>E.W.unpossess(E.team);function cg(){let i=qe();if(dt("poss").classList.toggle("hidden",!i),dt("bar").classList.toggle("hidden",!!i),dt("sub").classList.toggle("hidden",!!i||!["rooms","traps","spells"].includes(E.tool)),!i)return;let t=i.ctrl,e=E.view.cam,n=0,s=0;(we.has("w")||we.has("arrowup"))&&(s-=1),(we.has("s")||we.has("arrowdown"))&&(s+=1),(we.has("a")||we.has("arrowleft"))&&(n-=1),(we.has("d")||we.has("arrowright"))&&(n+=1),Ke&&Ke.dx!==void 0&&(n=Ke.dx,s=Ke.dy);let r={x:i.x-e.position.x,z:i.z-e.position.z},a=Math.hypot(r.x,r.z)||1;r.x/=a,r.z/=a;let o={x:-r.z,z:r.x};t.mx=r.x*-s+o.x*n,t.mz=r.z*-s+o.z*n,dt("pInfo").textContent=`${bt[i.kind].name} \xB7 ${Math.round(i.hp)} hp \xB7 ${Math.ceil(i.possessed)}s`,dt("pAb").style.opacity=i.abilityCd>0?.4:1}function hg(i){let t=E.W,e=E.team,n=t.teams[e];if(E.hudT-=i,E.hudT>0)return;E.hudT=.2;let s=t.units.filter(a=>a.team===e&&a.kind==="imp"&&!a.dead).length,r=t.creatures(e).length;if(dt("res").innerHTML=`<div class="pill">\u{1F4B0} ${t.goldOf(e)} <span style="color:var(--dim);font-size:11px">/ ${t.goldCap(e)}</span></div><div class="pill">\u{1F52E} ${Math.floor(n.mana)}</div><div class="pill">\u{1F479} ${r} \xB7 imps ${s}</div>`,E.mode==="match"){dt("phase").innerHTML=`${Uh[t.phase]||t.phase} ${sg(t.phaseLeft)}<small>${E.ranked?`Ranked game ${E.series.game} \xB7 ${E.series.wins[0]}-${E.series.wins[1]}`:"Round "+(t.phaseIdx+1)+" of 4"}</small>`,dt("ready").classList.toggle("hidden",!(t.phase==="build"||t.phase==="rebuild"));let a=o=>"\u2605".repeat(t.stars(o))+"\u2606".repeat(3-t.stars(o));dt("score").innerHTML=`<div class="sr"><span style="color:var(--blue)">You</span><span class="stars">${a(0)}</span></div><div class="sr"><span>${Math.round(t.destruction(1)*100)}% wrecked</span><span>\u{1F4B0}${Math.round(n.stats.stolen)} \u2620${n.stats.kills}</span></div><div class="sr" style="margin-top:3px"><span style="color:var(--red)">Rival</span><span class="stars">${a(1)}</span></div><div class="sr"><span>${Math.round(t.destruction(0)*100)}% wrecked</span><span>\u{1F4B0}${Math.round(t.teams[1].stats.stolen)} \u2620${t.teams[1].stats.kills}</span></div>`}else Ah(E,ns);dt("army").classList.contains("hidden")||Os(),sa(),dg(),Qr>0&&(Qr-=.2,Qr<=0&&dt("tip").classList.add("hidden"))}dt("ready").onclick=()=>{let i=E.W;!i||E.mode!=="match"||(i.phase==="build"||i.phase==="rebuild")&&(i.phaseLeft=Math.min(i.phaseLeft,3),ie("Ready! The rival keeper is ready too."),Ht("click"))};function dg(){let i=E.W,t=dt("mini");if(!t||t.offsetParent===null)return;let e=t.getContext("2d"),n=t.width/i.W,s=t.height/i.H,r=E.team;e.fillStyle="#000",e.fillRect(0,0,t.width,t.height);for(let o=0;o<i.H;o++)for(let l=0;l<i.W;l++){let c=i.tiles[o*i.W+l];if(!c.seen[r])continue;let h=null;c.t===k.SEAL?h="#702030":c.t===k.GOLD?h="#806a20":i.isWalk(c)?h=c.own===r?"#2a5a9a":c.own>=0?"#9a2a2a":"#4a3a2c":c.mark[r]&&(h="#a06020"),h&&(e.fillStyle=h,e.fillRect(l*n,o*s,n+.5,s+.5))}for(let o of i.units)o.dead||o.held||!i.canSee(r,o)||(e.fillStyle=o.team===r?"#9fd0ff":"#ff8080",e.fillRect(o.x*n-1,o.z*s-1,2.5,2.5));let a=E.view.camCur;e.strokeStyle="#fff",e.strokeRect((a.x-a.dist*.6)*n,(a.z-a.dist*.45)*s,a.dist*1.2*n,a.dist*.8*s)}dt("mini").addEventListener("pointerdown",i=>{let t=dt("mini").getBoundingClientRect();E.view.camT.x=(i.clientX-t.left)/t.width*E.W.W,E.view.camT.z=(i.clientY-t.top)/t.height*E.W.H});function ug(){let i=E.W,t=E.team;for(let e of i.events)switch(E.view.onEvent(e),e.type){case"note":e.team===t&&ie(e.text);break;case"say":(e.team===t||e.team===void 0)&&ie(e.text,!0);break;case"phase":ie(`${Uh[e.phase]||e.phase}: ${rg[e.phase]||""}`),Ht(e.phase==="clash"||e.phase==="final"?"horn":"bell"),na(),Os();break;case"over":E.mode==="match"?setTimeout(()=>Gh(!1),1200):Ph(E,ns,e.result);break;case"hit":i.vis[t][i.idx(Math.floor(e.x),Math.floor(e.z))]&&Math.random()<.3&&Ht("hit");break;case"death":i.vis[t][i.idx(Math.floor(e.x),Math.floor(e.z))]&&Ht("die");break;case"stolen":e.team===t?(Ht("coin"),ie(`Your raiders brought home ${Math.round(e.amt)} gold!`)):ie(`The rival stole ${Math.round(e.amt)} of your gold.`);break;case"heartDead":ie(e.team===t?"Your Heart was destroyed!":"You destroyed the rival Heart! \u2605"),Ht("boom");break;case"level":if(e.team===t){let n=i.unitById(e.id);n&&ie(`${bt[n.kind].name} reached level ${e.lvl}.`)}break;case"trap":e.team===t&&Ht(e.trap==="boulder"?"boom":e.trap==="lightning"?"zap":"trap");break;case"spawn":e.team===t&&e.kind&&Ht("spawn");break;case"possess":e.team===t&&(ie("You are inside the creature. Move, hit, use its power. 25 seconds."),dt("army").classList.add("hidden"));break;case"unpossess":e.team===t&&E.view.refreshMap(!0);break}i.events.length=0}function Gh(i){let t=E.W;if(!t||E.screen!=="hud"||E.mode!=="match")return;let e=t.result();i&&(e.winner=1,e.why="you left");let n=e.winner===0,s=E.prof,r=Sh(s,e,E.ranked,t);E.ranked&&E.series&&e.winner>=0&&E.series.wins[e.winner]++;let a=E.ranked&&E.series&&(E.series.wins[0]>=2||E.series.wins[1]>=2);ts("result"),Ht(n?"win":"lose");let o=l=>"\u2605".repeat(l)+"\u2606".repeat(3-l);dt("result").innerHTML=`<div class="big" style="color:${n?"var(--gold)":e.winner<0?"#ddd":"var(--red)"}">${n?"Victory":e.winner<0?"Draw":"Defeat"}</div>
    <div class="tag">${e.winner<0?"Dead even.":(n?"You won on ":"Rival won on ")+e.why+"."} ${n?rs.win[0]:rs.lose[0]}</div>
    <div class="card"><table><tr><th></th><th>You</th><th>Rival</th></tr>
    <tr><td>Stars</td><td class="stars3">${o(e.stars[0])}</td><td class="stars3">${o(e.stars[1])}</td></tr>
    <tr><td>Dungeon wrecked</td><td>${Math.round(e.pct[0]*100)}%</td><td>${Math.round(e.pct[1]*100)}%</td></tr>
    <tr><td>Gold stolen</td><td>${Math.round(e.stolen[0])}</td><td>${Math.round(e.stolen[1])}</td></tr>
    <tr><td>Kills</td><td>${e.kills[0]}</td><td>${e.kills[1]}</td></tr></table></div>
    <div class="card" style="text-align:center">${r.lines.join("<br>")}</div>
    ${E.ranked?`<div class="pill">Series ${E.series.wins[0]} - ${E.series.wins[1]}${a?E.series.wins[0]>E.series.wins[1]?" \xB7 You win the series!":" \xB7 Rival wins the series":""}</div>`:""}
    <div class="row">${E.ranked&&!a?'<button class="btn gold" id="rNext">Next game</button>':'<button class="btn gold" id="rAgain">Play again</button>'}<button class="btn" id="rHome">My Dungeon</button><button class="btn" id="rMenu">Menu</button></div>`,dt("rNext")&&(dt("rNext").onclick=()=>{E.series.game++,ea()}),dt("rAgain")&&(dt("rAgain").onclick=()=>{E.ranked&&(E.series={wins:[0,0],game:1}),ea()}),dt("rHome").onclick=()=>jr(E,ns),dt("rMenu").onclick=es,E.W=null}var Us=1/30;function Wh(i){requestAnimationFrame(Wh);let t=Math.min(.1,(i-(E.last||i))/1e3);E.last=i;let e=E.W;if(e&&E.screen==="hud"){if(!qe()){let s=E.view.camT.dist*.9*t;(we.has("w")||we.has("arrowup"))&&(E.view.camT.z-=s),(we.has("s")||we.has("arrowdown"))&&(E.view.camT.z+=s),(we.has("a")||we.has("arrowleft"))&&(E.view.camT.x-=s),(we.has("d")||we.has("arrowright"))&&(E.view.camT.x+=s)}cg(),E.acc+=t;let n=0;for(;E.acc>=Us&&n<5;){for(let s of E.ais)s.update(Us);E.mode!=="match"&&Eh(E,ns,Us),e.step(Us),E.acc-=Us,n++}E.W&&(ug(),hg(t)),E.view.hand.visible=!qe(),E.view.hand.position.y=1.6+Math.sin(i/300)*.08+(e.teams[E.team].hand.length?.3:0),E.view.hover.visible=!qe(),E.view.render(t,qe())}else if(E.view.W&&E.screen!=="hud")E.view.camT.x+=t*.6,E.view.camT.x>E.view.W.W-6&&(E.view.camT.x=6),E.view.render(t,null);else if(!E.view.W){let n=new Nn({seed:7});n.buildMatchMap(),n.computeVis();for(let s of n.tiles)s.seen[0]=1;E.view.setWorld(n,0),E.view.camT.dist=30}}export{E as G,Oh as beginWorld,ie as note,es as showMenu};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
