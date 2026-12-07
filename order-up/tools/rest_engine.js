/* ===== Restaurant engine: runs El Fuego, Stuffolini's, Kung Fusion, Chez Haute and the Diner from data decoded
   out of the Android game (recipe_*_defs, ingredient_defs, restaurant scene scripts and kitchen models). ===== */
const RM=(location.hash.match(/^#r-([a-z]+)$/)||[])[1]||null;
let RD=null;const RST={};
const BOARD_TAP=['dice','slice','chop','carve','filet','mash','pestle','stamp','ravioli_cut','shoot','cut','peel'];
const BOARD_SIDE=['grate','spread','toss','mix','roll'];
const kindOf=I=>!I?null:(!I.vessel||I.vessel==='cuttingboard'||I.vessel==='mixing_bowl')?'board':I.vessel==='deep_fryer'?'fryer':I.vessel==='griddle'?'griddle':'burner';
const gestOf=I=>I.prep==='leaf'?'down':BOARD_SIDE.includes(I.prep)?'side':(I.prep==='fold'||I.prep==='dredge')?'swipe':'tap';
const isPass=I=>I&&I.next&&(kindOf(I)==='board'?!(I.n>0):!(I.pt>0));
const nmIng=k=>k.replace(/_(drop|done|part\d|fold|cook|saute|grill|fry|bake|boil|steam|dice|slice|grate|mash|dredge|pour|leaf)\b/g,'').replace(/_/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
function rSave(){SAVE.rest=SAVE.rest||{};return SAVE.rest[RM]=SAVE.rest[RM]||{day:1,unlocked:3,coins:0};}
function rModelFor(item){const I=RD.ing[item.k];const ms=(I.models||[]).filter((v,i,a)=>a.indexOf(v)===i);if(!ms.length)return null;
 const want=item.p>0.88?['burnt','burned']:item.p>0.4?['cooked','done','prepared']:['raw','partial',''];
 for(const w of want){const m=ms.find(x=>w?x.includes(w):true);if(m)return m;}return ms[0];}
function rSetModel(item){const key=rModelFor(item);if(item.cur===key)return;item.cur=key;item.grp.clear();
 if(!key||!T['ing_'+key]){const g=new THREE.Mesh(new THREE.BoxGeometry(.2,.08,.2),new THREE.MeshBasicMaterial({color:0xd9a441}));g.position.y=.04;item.grp.add(g);return;}
 const m=inst('ing_'+key);m.scale.setScalar(1.15);item.grp.add(m);}
function rStation(kind){const opts=kind==='board'?['board']:kind==='fryer'?['fryer']:kind==='griddle'?['griddle1','griddle2']:['burner1','burner2'];return opts.find(s=>RD.stations[s]&&!G.st[s])||null;}
function rNewOrder(){const rs=rSave();const pool=RD.menu.slice(0,Math.min(rs.unlocked,RD.menu.length));const m=pick(pool);
 const o={id:Math.random(),m,items:m.cook.map(k=>({k,state:'todo',g:0,pt:0})),wait:0,P:110+m.cook.length*14,ready:false,table:1+Math.floor(Math.random()*6)};
 G.orders.push(o);if(!G.act)G.act=o;sfx('rest_misc_ticketappear');rHud();return o;}
function rDrop(o,idx){const it=o.items[idx];if(it.state!=='todo')return;let k=it.k;while(isPass(RD.ing[k]))k=RD.ing[k].next;
 const s=rStation(kindOf(RD.ing[k]));if(!s){toast(D.txt.station_occupied||'Station Occupied');sfx('misc_misc_mistake');return;}
 const P=RD.stations[s].pos;const item={k,root:it.k,o,idx,s,p:0,el:0,t:0,n:0,side:0,sc:[],grp:new THREE.Group(),cur:undefined,done:false};
 item.grp.position.set(P[0],P[1]+.02,P[2]);scene.add(item.grp);G.st[s]=item;it.state='cook';rSetModel(item);sfx('rest_fall_patty',.5);rView(s);}
const RNAV=['board','burner2','burner1','fryer','griddle1','griddle2'];
function rView(s){if(!RD.stations[s])return;G.view=s;camTo(RD.stations[s].cam);sfx('misc_misc_mouseover',.4);rHud();}
function rNav(d){const nav=RNAV.filter(s=>RD.stations[s]);let i=nav.indexOf(G.view)+d;i=(i+nav.length)%nav.length;rView(nav[i]);}
function rAdvance(item){const I=RD.ing[item.k];let nx=I.next;while(nx&&isPass(RD.ing[nx])&&RD.ing[nx].next)nx=RD.ing[nx].next;
 if(nx&&RD.ing[nx]&&kindOf(RD.ing[nx])===kindOf(I)&&(kindOf(I)!=='board'||RD.ing[nx].n>0)){item.k=nx;item.n=0;item.p=0;item.side=0;item.cur=undefined;rSetModel(item);sfx('misc_misc_buttonconfirm',.4);return;}
 item.done=true;sfx('misc_misc_buttonconfirm',.5);}
function rScore(item){const I=RD.ing[item.k];
 if(kindOf(I)==='board'){const r=item.t/((I.pt||24)*1.2);return r<=.5?1:r<=.7?.8:r<=.9?.55:.3;}
 const f=item.side?(item.sc[0]+sc(item.p))/2:sc(item.p);return I.auto?Math.max(f,.8):f;}
function rCanPlate(item){const I=RD.ing[item.k];return kindOf(I)==='board'?item.done:item.p>0.3;}
function rPlate(){const item=G.st[G.view];if(!item)return;if(!rCanPlate(item)){toast(D.txt.not_finished||'Not Finished!');sfx('misc_misc_mistake');return;}
 const it=item.o.items[item.idx];it.state='plated';it.g=rScore(item);rRemove(item);sfx('rest_misc_platedown');
 if(item.o.items.every(x=>x.state==='plated')){item.o.ready=true;sfx('rest_misc_poof',.6);}rHud();}
function rTrash(){const item=G.st[G.view];if(!item)return;item.o.items[item.idx].state='todo';rRemove(item);sfx('itemtrash');rHud();}
function rRemove(item){if(item.grp.parent)item.grp.parent.remove(item.grp);delete G.st[item.s];}
function rServe(o){if(!o||!o.ready)return;const g=o.items.reduce((a,x)=>a+x.g,0)/o.items.length;const gi=gradeOf(g);
 const coins=Math.round(o.m.price*6*(0.6+g*0.8)*(o.wait<o.P*0.5?1.2:1));const rs=rSave();rs.coins+=coins;SAVE.coins+=coins;store();
 G.dayStats.served++;G.dayStats.coins+=coins;G.dayStats.grades[gi]++;sfx('rest_misc_bell');sfx('rest_misc_coins',.6);
 toast(GN[gi]+'! +'+coins+' coins · Table '+o.table);rRemoveOrder(o);rCheckEnd();}
function rRemoveOrder(o){G.orders=G.orders.filter(x=>x!==o);for(const s in G.st)if(G.st[s].o===o)rRemove(G.st[s]);if(G.act===o)G.act=G.orders[0]||null;rHud();}
function rHud(){if(G.mode!=='play')return;const rs=rSave();
 $('coinn').textContent=SAVE.coins;$('daypill').textContent=RD.name+' · Day '+rs.day+' · '+(G.left+G.orders.length)+' customers left';
 $('reel').innerHTML=G.orders.map((o,i)=>`<button class="mini ${o===G.act?'on':''} ${o.ready?'ready':''}" data-i="${i}"><span class="mt">${fmt(o.m.name)}</span></button>`).join('');
 [...$('reel').children].forEach(b=>b.onclick=()=>{G.act=G.orders[+b.dataset.i];sfx('rest_misc_ticketzoom',.5);rHud();});
 const o=G.act;$('ticket').hidden=!o;$('happy').hidden=!o;
 if(o){$('tk_pic').hidden=true;$('tk_name').textContent=o.m.name+'  ·  Table '+o.table;
  $('tk_rows').innerHTML=o.items.map((x,i)=>{const cls=x.state==='todo'?'todo':x.state==='cook'?'cook':'done';const I=RD.ing[x.k];
   const ic=x.state==='plated'?I.icon_p:I.icon_u;return `<button class="row ${cls}" data-i="${i}">${ic?`<img src="ui/${ic}.webp" alt="" onerror="this.remove()">`:''}${fmt(nmIng(x.k))}<span class="g">${x.state==='plated'?'✓ '+GN[gradeOf(x.g)]:x.state==='cook'?'cooking':''}</span></button>`;}).join('');
  [...$('tk_rows').children].forEach(b=>b.onclick=()=>rDrop(o,+b.dataset.i));}
 const nav=RNAV.filter(s=>RD.stations[s]);$('navname').textContent=RD.stations[G.view]?RD.stations[G.view].name:'';$('dots').innerHTML=nav.map(s=>`<i class="${s===G.view?'on':G.st[s]?'busy':''}"></i>`).join('');
 $('bellb').hidden=!G.orders.find(x=>x.ready);}
function rFrame(){const item=G.st[G.view],I=item&&RD.ing[item.k];const mb=$('meterbox');
 $('acts').hidden=!item;if(item){$('plateb').classList.toggle('dis',!rCanPlate(item));$('plateb').classList.toggle('glow',rCanPlate(item)&&(kindOf(I)==='board'||(item.p>0.5&&item.p<0.75)));}
 const board=item&&kindOf(I)==='board';mb.hidden=!item;$('meterimg').hidden=!!board;$('needle').hidden=!!board;
 if(item&&!board){const p=Math.min(1,item.p),x=8+p*284;$('needle').style.left=x+'px';$('needle').style.top=(-8+14*Math.pow(2*p-1,2))+'px';
  $('metertxt').textContent=item.p>0.88?'Burnt!':(I.prep||'cook').replace(/^\w/,c=>c.toUpperCase())+(rFlips(I)?(item.side?' · Side 2':' · Side 1'):'');$('pips').innerHTML='';}
 if(board){const n=I.n||1;$('pips').innerHTML=Array.from({length:Math.min(n,12)},(_,i)=>`<i class="${i<item.n?'on':''}"></i>`).join('');$('metertxt').textContent=item.done?(D.txt.done||'Done!'):(I.prep||'').replace(/^\w/,c=>c.toUpperCase());}
 let g=null;if(item&&!item.done){if(board){const ge=gestOf(I);g=ge==='down'?'g_down':ge==='side'?(item.n%2?'g_left':'g_right'):ge==='swipe'?'g_down':'g_tap';}else if(rFlips(I)&&!item.side&&item.p>0.35)g='g_flip';}
 const ge=$('gest');ge.hidden=!g;if(g&&ge.dataset.g!==g){ge.src='ui/'+g+'.webp';ge.dataset.g=g;}
 $('ring').hidden=true;$('ringt').hidden=true;$('pour').hidden=true;
 for(const k in HL)HL[k].forEach(o=>o.visible=false);
 if(item){const hk=RD.stations[G.view].hl;(HL[hk]||[]).forEach(o=>{o.visible=true;o.traverse(c=>{if(c.isMesh)c.material.opacity=.55+.45*Math.sin(performance.now()/220);});});}
 if(G.act&&!$('ticket').hidden){const f=G.act.wait/G.act.P;$('happy').src='ui/'+(f<.3?'happy_super':f<.5?'happy':f<.7?'happy_norm':f<.85?'happy_grumpy':'happy_angry')+'.webp';}}
const rFlips=I=>I&&kindOf(I)==='griddle'&&!I.auto;
let rSz=0,rFr=0;
function rUpdate(dt){G.spawnT-=dt;if(G.left>0&&G.spawnT<=0&&G.orders.length<3){G.left--;rNewOrder();G.spawnT=Math.max(10,24-rSave().day);}
 let gr=0,fr=0;
 for(const s in G.st){const it=G.st[s],I=RD.ing[it.k];it.el+=dt;it.t+=dt;
  if(kindOf(I)!=='board'){const pt=I.pt||20;if(!(I.auto&&it.p>=0.62))it.p+=dt*0.62/pt;if(I.auto&&it.p>0.62)it.p=0.62;
   if(kindOf(I)==='fryer')fr++;else gr++;
   if(it.flipA>0){it.flipA=Math.max(0,it.flipA-dt*2.5);const a=it.flipA;it.grp.rotation.x=Math.PI*a*2*(a>.5?1-a:a);it.grp.position.y=RD.stations[s].pos[1]+.02+Math.sin(Math.PI*a)*.25;}
   rSetModel(it);}}
 if(gr!==rSz){rSz=gr;loop('rest_misc_sizzle',gr>0,.35);}if(fr!==rFr){rFr=fr;loop('rest_fryer_oilfry',fr>0,.35);}
 for(const o of G.orders){o.wait+=dt;if(o.wait>o.P){G.dayStats.lost++;toast('A customer left!');rRemoveOrder(o);break;}}
 rCheckEnd();}
function rCheckEnd(){if(G.mode!=='play'||G.left>0||G.orders.length)return;G.mode='eod';const ds=G.dayStats;$('hud').hidden=true;playMusic('endofday_loop');
 $('eodstats').innerHTML=[['Customers served',ds.served],['Customers lost',ds.lost],['Perfect meals',ds.grades[3]],['Great meals',ds.grades[2]],['Coins earned',ds.coins],['Total coins',SAVE.coins]].map(([a,b])=>`<div class="stat"><span>${a}</span><span>${b}</span></div>`).join('');
 $('eod').hidden=false;camTo(RD.cams.Camera_Intro?'Camera_Intro':'KitchenCam');}
function rStartDay(){const rs=rSave();G.mode='play';G.left=Math.min(4+rs.day,10);G.spawnT=1.5;G.dayStats={served:0,coins:0,lost:0,grades:[0,0,0,0]};
 $('hud').hidden=false;$('day').hidden=true;$('title').hidden=true;playMusic(pick(RD.music));rView('board');rHud();}
function rShowDay(nu){const rs=rSave();G.mode='dayscreen';$('title').hidden=true;$('hud').hidden=true;$('day').hidden=false;$('day_t').textContent=RD.name+' · Day '+rs.day;camTo('KitchenCam');
 $('menugrid').innerHTML=RD.menu.map((m,i)=>`<div class="${i<rs.unlocked?'':'lk'}">${i<rs.unlocked?fmt(m.name):'Locked'}</div>`).join('');
 const u=$('unl');u.hidden=!nu;if(nu){u.innerHTML=`<span>${fmt(D.txt.unlocked||'You Unlocked')}<br>${fmt(RD.menu[rs.unlocked-1].name)}!</span>`;sfx('rest_misc_winner',.6);}playMusic(RD.music[0]);}
function rGesture(dx,dy,small,by){const item=G.st[G.view];if(G.mode!=='play'||G.paused)return;const I=item&&RD.ing[item.k];
 if(Math.abs(dx)>60&&Math.abs(dx)>1.5*Math.abs(dy)&&!(I&&kindOf(I)==='board'&&gestOf(I)==='side'&&by<340)){rNav(dx<0?1:-1);return;}
 if(!item)return;
 if(rFlips(I)&&dy<-40&&!item.side){item.sc[0]=sc(item.p);item.side=1;item.p=0;item.flipA=1;sfx('rest_misc_spatula',.6);return;}
 if(kindOf(I)==='burner'&&!small){sfx('rest_misc_stir',.5);return;}
 if(kindOf(I)!=='board'||item.done)return;const ge=gestOf(I),n=I.n||1;
 const ok=ge==='tap'?small:ge==='down'?dy>40:ge==='side'?Math.abs(dx)>40:!small;if(!ok)return;
 item.n++;sfx(ge==='tap'?'rest_knife_tomatoslice':ge==='down'?'rest_leafing_pull':ge==='side'?'rest_grater_smooth':'rest_misc_platedown',.6);
 if(item.grp.children[0]){const c=item.grp.children[0];c.scale.y*=ge==='side'?.93:1;c.position.y=ge==='tap'?-.01:0;setTimeout(()=>c.position.y=0,90);}
 if(item.n>=n)rAdvance(item);}
async function restBoot(){$('titletag').textContent='Loading restaurant...';
 const r=await fetch('rest/'+RM+'.json');RD=await r.json();D.cams=Object.assign({},D.cams,RD.cams);
 const keys=[RD.kitchen,'utensil_knife_chef'];for(const k in RD.ing)for(const m of RD.ing[k].models||[])if(!keys.includes('ing_'+m))keys.push('ing_'+m);
 let n=0;await pool(keys,PHONE?2:4,async k=>{try{const g=await loadRetry('glb/'+k+'.json');T[k]=g.scene;prep(g.scene);}catch(e){if(k===RD.kitchen)FAILED.push(k);}
  n++;$('loadfill').style.width=(100*n/keys.length)+'%';$('loadtxt').textContent='Loading '+RD.name+'... '+n+'/'+keys.length;});
 if(FAILED.length)showErr('Could not load: '+FAILED.join(', ')+'. Check your connection and reload.');
 kitchen=inst(RD.kitchen);scene.add(kitchen);scene.background=new THREE.Color(0x3a2a20);
 kitchen.traverse(o=>{const nm=o.name||'';const m=nm.match(/'([a-z0-9_]+_highlight)'/);if(m){(HL[m[1]]=HL[m[1]]||[]).push(o);o.visible=false;o.position.y+=0.03;o.renderOrder=5;o.traverse(c=>{if(c.isMesh){c.material.transparent=true;c.material.depthWrite=false;c.material.depthTest=false;}});}});
 camTo(RD.cams.Camera_Intro?'Camera_Intro':'KitchenCam',true);
 $('logo').hidden=false;$('titletag').textContent=RD.name+' · decoded from the original Android game';$('loadbar').hidden=true;$('loadtxt').hidden=true;$('titlebtns').hidden=false;
 $('b_play').textContent='Play '+RD.name;$('b_play').onclick=()=>{sfx('misc_misc_buttonconfirm');rShowDay(false);};
 $('b_tut').textContent='Restaurants';$('b_tut').onclick=()=>{$('restp').hidden=false;};
 $('b_start').onclick=()=>{sfx('misc_misc_buttonconfirm');rStartDay();};
 $('b_next').onclick=()=>{$('eod').hidden=true;const rs=rSave();rs.day++;let nu=false;if(rs.unlocked<RD.menu.length){rs.unlocked++;nu=true;}store();sfx('misc_misc_buttonconfirm');rShowDay(nu);};
 $('plateb').onclick=rPlate;$('trashb').onclick=rTrash;$('navl').onclick=()=>rNav(-1);$('navr').onclick=()=>rNav(1);
 $('bellb').onclick=()=>rServe(G.orders.find(x=>x.ready));
 G.view='board';window.__R={RD,G,rDrop,rPlate,rServe,rGesture,rNav};}
/* restaurant picker (title screen) */
function buildRestPicker(){const p=document.createElement('div');p.id='restp';p.className='panel';p.hidden=true;
 const list=[['','Burger Face','Drive-thru (tutorial restaurant)'],['mexican','El Fuego','Mexican'],['italian',"Stuffolini's",'Italian'],['asian','Kung Fusion','Asian'],['worldclass','Chez Haute','World Class'],['diner','The Diner','Diner']];
 p.innerHTML=`<div class="card"><div class="d" style="font-size:30px">Restaurants</div><div id="restlist">${list.map(([id,n,s])=>`<button class="btn sm rbtn" data-id="${id}">${n}<small>${s}</small></button>`).join('')}</div><button class="btn sm" id="restx">Back</button></div>`;
 document.body.appendChild(p);p.querySelectorAll('.rbtn').forEach(b=>b.onclick=()=>{sfx('misc_misc_buttonconfirm');location.hash=b.dataset.id?'r-'+b.dataset.id:'';location.reload();});
 $('restx').onclick=()=>{p.hidden=true;};}
