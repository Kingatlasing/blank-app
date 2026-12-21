// Mythfall: you are the Champion on the field, your army follows you, and your god answers when you call.
import { World } from './sim.js';
import { AI } from './ai.js';
import { View, TEAMC } from './render.js';
import { loadAll } from './assets.js';
import { UNITS, TRAIN_ORDER, CHAMPS, GODS, POWERS, AGES, MATCH_TIME, BUILDS, BUILD_ORDER, RES_ICON, JOBS, JOB_NAME, JOB_ICON } from './data.js';
import { MISSIONS, waveTick } from './campaign.js';
import { ICONS, makeIcons } from './icons.js';
import * as P from './profile.js';
import { Net, newCode } from './net.js';
import { snapshot, applySnap, smooth } from './online.js';
import { sfx, unlockAudio } from './audio.js';
import { cameraBar, rotMove, setView, turn } from './camera.js';
const $ = (id) => document.getElementById(id);
const G = { me: 0, net: null, role: null, remoteIn: {}, outEv: [], snapT: 0, inT: 0, W: null, ai: null, team: 0, level: 'normal', ranked: false, champ: null, god: null, armed: null, keys: new Set(), joy: { x: 0, z: 0 }, btn: {}, prof: P.load(), stats: null, tame: null, last: 0, acc: 0 };
G.champ = G.prof.champs[0]; G.god = G.prof.gods[0];
const icon = (f) => ICONS[f] || `assets/icons/${f}.png`;
const powerIcon = (k) => `assets/art/power_${k}.jpg`;
const canvas = $('c'); let view;
try { view = new View(canvas); } catch (e) { $('menu').innerHTML = '<p class="tag">This browser could not start 3D graphics. Try Safari or Chrome with hardware acceleration on.</p>'; throw e; }
// camera views: Normal, Close, Top-down, Wide. Z / X turn the camera, V changes the view, right-drag turns it with a mouse.
const VIEWS = [{ name: 'Normal', pitch: 0.95, dist: 22 }, { name: 'Close', pitch: 0.55, dist: 13 }, { name: 'Top-down', pitch: 1.53, dist: 34 }, { name: 'Wide', pitch: 1.05, dist: 38 }];
const CAM = { t: view.camT, view: 0 }; const camUI = cameraBar($('hud'), VIEWS, CAM, () => view.applyQuality());
const onResize = () => view.resize(); window.addEventListener('resize', onResize); onResize();
$('menu').innerHTML = `<img class="title" src="assets/art/mythfall_title.jpg" alt="Mythfall"><p class="tag" id="ld">Loading champions, monsters and temples… 0%</p>`;
loadAll(f => { const el = $('ld'); if (el) el.textContent = 'Loading heroes, villagers, myth units and temples… ' + Math.round(f * 100) + '%'; }).then(() => { try { makeIcons(view); } catch (e) { console.warn('icons', e); } menu(); requestAnimationFrame(loop); }).catch(e => { $('menu').innerHTML = '<p class="tag">Could not load the game models: ' + e.message + '</p>'; });

function show(id) { for (const s of ['menu', 'result']) $(s).classList.toggle('hidden', s !== id); $('hud').classList.toggle('hidden', id !== 'hud'); G.screen = id; }
function menu() {
  show('menu'); const p = G.prof; const lg = P.league(p.trophies);
  const champCard = (k) => { const d = CHAMPS[k], own = p.champs.includes(k); return `<button class="card ${G.champ === k ? 'on' : ''} ${own ? '' : 'lock'}" data-c="${k}"><img src="${icon('ch_' + k)}" alt=""><b>${d.name}</b><i>${d.title}</i><small>${own ? d.abilityName + ': ' + d.blurb : '🔒 ' + d.gems + ' gems'}</small></button>`; };
  const godCard = (k) => { const d = GODS[k], own = p.gods.includes(k); return `<button class="card ${G.god === k ? 'on' : ''} ${own ? '' : 'lock'}" data-g="${k}"><img src="${powerIcon(d.powers[0])}" alt=""><b>${d.name}</b><i>${d.title}</i><small>${own ? d.powers.map(x => POWERS[x].name).join(' · ') : '🔒 ' + d.gems + ' gems'}</small></button>`; };
  $('menu').innerHTML = `<img class="title" src="assets/art/mythfall_title.jpg" alt="Mythfall">
  <div class="pill">${lg.name} league · ${p.trophies} trophies · 💎 ${p.gems} · Level ${p.level}${p.streak > 1 ? ' · ' + p.streak + ' win streak' : ''}</div>
  <h3>Your champion</h3><div class="cards">${Object.keys(CHAMPS).map(champCard).join('')}</div>
  <h3>Your god</h3><div class="cards">${Object.keys(GODS).map(godCard).join('')}</div>
  <div class="seg">${['easy', 'normal', 'hard'].map(l => `<button data-l="${l}" class="${G.level === l ? 'on' : ''}">${l[0].toUpperCase() + l.slice(1)}</button>`).join('')}</div>
  <div class="modes"><button class="btn gold" id="campaign">📜 Campaign<small>${Math.min(p.campaign, MISSIONS.length)}/${MISSIONS.length} missions</small></button><button class="btn" id="ranked">⚔ Battle<small>Ranked vs the computer</small></button><button class="btn" id="quick">🎯 Practice<small>Pick the difficulty, no trophies</small></button><button class="btn" id="online">🌐 Online<small>Play a real person</small></button></div>
  <div class="row"><button class="btn" id="daily">${p.daily.chest ? 'Daily quests' : '🎁 Daily chest'}</button><button class="btn" id="help">How to play</button></div>
  `;
  $('menu').onclick = (e) => {
    const c = e.target.closest('[data-c]'), g = e.target.closest('[data-g]'), l = e.target.closest('[data-l]');
    if (c) { const k = c.dataset.c; if (!p.champs.includes(k)) { if (P.unlock(p, 'champ', k)) { sfx('win'); G.champ = k; } else return toast('Not enough gems yet. Win battles and finish daily quests.'); } else G.champ = k; return menu(); }
    if (g) { const k = g.dataset.g; if (!p.gods.includes(k)) { if (P.unlock(p, 'god', k)) { sfx('win'); G.god = k; } else return toast('Not enough gems yet.'); } else G.god = k; return menu(); }
    if (l) { G.level = l.dataset.l; return menu(); }
    const id = e.target.closest('button')?.id;
    if (id === 'quick' || id === 'ranked') { unlockAudio(); G.ranked = id === 'ranked'; G.mission = null; start(); }
    if (id === 'online') online(); if (id === 'campaign') campaign();
    if (id === 'daily') daily(); if (id === 'help') help();
  };
}
function campaign() {
  const p = G.prof; modal(`<h2>📜 Campaign</h2><p class="small">Lead your people from a few huts to the fall of the Black Temple. Your hero and god go with you.</p>${MISSIONS.map((m, i) => `<button class="btn mis ${i > p.campaign ? 'lockd' : ''}" data-m="${i}"><b>${i + 1}. ${m.name}</b>${p.campaignDone.includes(i) ? ' ✓' : i > p.campaign ? ' 🔒' : ''}<small>${m.brief}</small></button>`).join('')}`);
  $('modal').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const i = +b.dataset.m; if (i > p.campaign) return toast('Win the mission before it first.'); $('modal').classList.add('hidden'); unlockAudio(); G.ranked = false; G.mission = i; start(); });
}
function daily() { const p = G.prof; let got = 0; if (!p.daily.chest) got = P.openChest(p); modal(`<h2>${got ? '🎁 +' + got + ' gems' : 'Daily quests'}</h2>${p.daily.quests.map(q => `<div class="q ${q.done ? 'done' : ''}"><b>${q.name}</b><span>${q.n}/${q.goal}</span><small>${q.done ? 'Done' : '+40 gems'}</small></div>`).join('')}<p class="small">New quests and a new chest every day.</p>`); }
function help() { modal(`<h2>How to play</h2><p><b>Your town.</b> Tap a villager (or press Q for all of them), then pick a job: 🌾 Farm, 🦌 Hunt, 🪵 Chop, 🪙 Mine, 🙏 Pray or 🔨 Build. The buttons at the bottom left send one more villager to a job. Praying at the temple earns ✦ favor for god powers and myth units.</p><p><b>Build.</b> Open 🔨 Build (or press B), pick a building and tap the ground. Houses give room for troops, Farms give endless food, a Storehouse near trees or a mine saves walking, the Barracks trains Hoplites, Slingers, Axemen and Heroes, and the Mage Hall and Beast Den call myth units and the Titan.</p><p><b>The bell.</b> Press 🔔 (or H) when raiders come: villagers run inside and your buildings shoot harder. Press it again to send them back to work.</p><p><b>Your hero.</b> Move with WASD or the stick, attack with the mouse or ⚔, dash with Shift or ➤, special with E or ✸. Your army follows you, or switch to Attack or Defend.</p><p><b>Who beats whom:</b> Slingers beat Hoplites, Hoplites beat Axemen, Axemen beat Slingers. Heroes crush myth units, and myth units crush soldiers.</p><p><b>God powers:</b> pick one (1, 2, 3) then tap the ground. <b>Camera:</b> Z and X turn it, V changes the view, the wheel zooms.</p>`); }
function modal(html) { $('modal').innerHTML = `<div class="box">${html}<button class="btn" id="mClose">Close</button></div>`; $('modal').classList.remove('hidden'); $('mClose').onclick = () => { $('modal').classList.add('hidden'); if (G.screen === 'menu') menu(); }; }
let toastT; function toast(t) { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 2200); }

// ---------- match ----------
function start() {
  const foeChamps = Object.keys(CHAMPS).filter(k => k !== G.champ), foeGods = Object.keys(GODS);
  G.net?.close(); G.net = null; G.role = null;
  const seed = G.mission != null ? 1000 + G.mission * 17 : (Date.now() % 100000) + 1;
  begin({ seed, champs: [G.champ, foeChamps[Math.floor((G.mission ?? Math.random() * 9) % foeChamps.length)]], gods: [G.god, foeGods[Math.floor((G.mission ?? Math.random() * 9) % foeGods.length)]] }, 0);
}
function begin(cfg, me) {
  const W = new World(cfg); G.W = W; G.me = me; G.cfg = cfg;
  const M = G.net ? null : MISSIONS[G.mission]; G.mstate = {}; G.mdone = false;
  for (const T of W.teams) T.auto = !(T.id === me || (G.net && G.role === 'host')); // people pick their own villagers' jobs; the computer balances its own
  G.ai = G.net ? null : M ? (M.ai ? new AI(W, 1, M.ai, { passive: M.passive }) : null) : new AI(W, 1, G.ranked ? (G.prof.trophies > 600 ? 'hard' : 'normal') : G.level); G.armed = null; G.sel = []; view.selIds = new Set(); G.tame = null; G.stats = { shrines: 0 }; G.acc = 0; G.outEv = []; G.remoteIn = {};
  stopPlacing(); G.hudMode = 'train'; G.hudT = 0; G.mmT = 0; view.setWorld(W, me); setView(CAM, VIEWS, CAM.view); show('hud'); buildHud(); if (M) { modal(`<h2>${G.mission + 1}. ${M.name}</h2><p>${M.brief}</p>`); feed(M.brief); } else feed(G.net ? 'Online battle! Build up, lead your army and break their temple.' : 'Tap villagers and give them jobs, build a Barracks and Houses (🔨 Build), then break their temple.');
}
// every player action goes through here: the guest sends it to the host, everyone else runs it
function act(name, ...args) { if (G.role === 'guest') { G.net.send({ t: 'cmd', c: name, a: args }); return null; } return G.W[name](G.me, ...args); }
const GUEST_CMDS = new Set(['train', 'ageUp', 'setOrder', 'cast', 'tameResult', 'placeBuild', 'shiftWorker', 'assign', 'ringBell']);
function onNet(m) {
  if (m.t === 'hello' && G.role === 'host' && !G.W) { const cfg = { seed: (Date.now() % 100000) + 1, champs: [G.champ, CHAMPS[m.champ] ? m.champ : 'aric'], gods: [G.god, GODS[m.god] ? m.god : 'storm'] }; G.net.send({ t: 'start', cfg }); $('modal').classList.add('hidden'); G.ranked = true; begin(cfg, 0); }
  else if (m.t === 'start' && G.role === 'guest' && !G.W) { $('modal').classList.add('hidden'); G.ranked = true; begin(m.cfg, 1); }
  else if (m.t === 'in' && G.role === 'host') G.remoteIn = m;
  else if (m.t === 'cmd' && G.role === 'host' && G.W && GUEST_CMDS.has(m.c)) { const err = G.W[m.c](1, ...(Array.isArray(m.a) ? m.a : [])); if (err && typeof err === 'string') G.net.send({ t: 'err', msg: err }); }
  else if (m.t === 'err') toast(String(m.msg).slice(0, 80));
  else if (m.t === 'snap' && G.role === 'guest' && G.W) applySnap(G.W, m);
}
function onNetClose() { const n = G.net; G.net = null; const was = G.role; G.role = null; n?.close(); if (G.W && !G.W.over) { toast('Your rival left the battle.'); G.W.over = { winner: G.me, why: 'left' }; endMatch(true); } else if (!G.W && was && G.screen !== 'result') { $('modal').classList.add('hidden'); toast('The connection closed.'); } }
function online() {
  modal(`<h2>Play online</h2><p class="small">Battle a real player. Your champion and god go with you.</p>
  <button class="btn gold" id="oQuick">Quick match</button><p class="small">Finds anyone else who is looking right now.</p>
  <button class="btn" id="oMake">Make a room for a friend</button>
  <div class="row"><input id="oCode" maxlength="5" placeholder="CODE" autocapitalize="characters"><button class="btn" id="oJoin">Join</button></div><p id="oMsg" class="small"></p>`);
  const msg = (t) => { const el = $('oMsg'); if (el) el.textContent = t; };
  const fresh = () => { G.net?.close(); G.net = new Net('mythfall'); G.net.onmsg = onNet; G.net.onclose = onNetClose; return G.net; };
  const joined = () => { G.role = G.net.role; if (G.role === 'guest') { G.net.send({ t: 'hello', champ: G.champ, god: G.god }); msg('Connected. Starting…'); } };
  $('oQuick').onclick = async () => { unlockAudio(); msg('Looking for a player…'); try { const r = await fresh().quick(() => { G.role = 'host'; msg('Player found! Starting…'); }, () => msg('Waiting for another player… keep this open.')); if (r === 'guest') joined(); } catch (e) { msg(e.message || 'Could not connect.'); } };
  $('oMake').onclick = async () => { unlockAudio(); const code = newCode(); msg('Making room…'); try { await fresh().host(code, () => { G.role = 'host'; msg('Friend joined! Starting…'); }); msg('Room code: ' + code + '. Send it to your friend and keep this open.'); } catch (e) { msg(e.message || 'Could not make a room.'); } };
  $('oJoin').onclick = async () => { unlockAudio(); const code = ($('oCode').value || '').trim().toUpperCase(); if (code.length < 5) return msg('Codes have 5 letters.'); msg('Joining ' + code + '…'); try { await fresh().join(code); joined(); } catch (e) { msg(e.message || 'Could not join.'); } };
}
const costTxt = (c) => Object.entries(c || {}).map(([k, v]) => v + RES_ICON[k]).join(' ');
function buildHud() {
  const W = G.W, T = W.teams[G.me];
  G.hudMode ||= 'train';
  const tabs = `<button class="tb tab ${G.hudMode === 'train' ? 'on' : ''}" data-tab="train"><b>⚔</b><span>Train</span></button><button class="tb tab ${G.hudMode === 'build' ? 'on' : ''}" data-tab="build"><b>🔨</b><span>Build</span></button>`;
  $('train').innerHTML = tabs + (G.hudMode === 'train'
    ? TRAIN_ORDER.map(k => `<button class="tb" data-k="${k}"><img src="${icon('u_' + k)}" alt=""><span>${UNITS[k].name}</span><small>${costTxt(UNITS[k].cost)}</small><em></em></button>`).join('')
    : BUILD_ORDER.map(k => `<button class="tb" data-b="${k}"><img src="${icon('b_' + k)}" alt=""><span>${BUILDS[k].name}</span><small>${costTxt(BUILDS[k].cost)}</small><em></em></button>`).join(''));
  $('eco').innerHTML = JOBS.map(j => `<button data-j="${j}" title="${JOB_NAME[j]}: send one more villager">${JOB_ICON[j]}<b>0</b><small>${JOB_NAME[j]}</small></button>`).join('') + `<button id="bell" title="Ring the town bell">🔔<small>Bell</small></button>`;
  setText($('goal'), G.mission != null ? '🎯' : ''); $('goal').classList.toggle('hidden', G.mission == null);
  $('powers').innerHTML = GODS[T.god].powers.map((k, i) => `<button class="pw" data-p="${k}"><img src="${powerIcon(k)}" alt=""><span>${i + 1}</span><i></i></button>`).join('');
  $('orders').innerHTML = [['follow', 'Follow me'], ['attack', 'Attack'], ['defend', 'Defend']].map(([k, n]) => `<button data-o="${k}">${n}</button>`).join('');
  $('champPic').src = icon('ch_' + G.champ);
}
$('train').onclick = (e) => {
  if (!G.W) return; const tab = e.target.closest('[data-tab]'); if (tab) { G.hudMode = tab.dataset.tab; stopPlacing(); buildHud(); return; }
  const bb = e.target.closest('[data-b]'); if (bb) { const k = bb.dataset.b, T = G.W.teams[G.me]; if (BUILDS[k].age > T.age) return toast('Needs ' + AGES[BUILDS[k].age - 1].name); if (!G.W.canAfford(G.me, BUILDS[k].cost)) return toast(G.W.short(G.me, BUILDS[k].cost)); G.placing = k; G.ghostAt = null; $('placeBar').classList.remove('hidden'); $('placeOk').classList.toggle('hidden', !matchMedia('(pointer:coarse)').matches); $('placeTxt').textContent = 'Place the ' + BUILDS[k].name + ': ' + (matchMedia('(pointer:coarse)').matches ? 'tap the ground, then Place.' : 'click the ground.'); sfx('click'); return; }
  const b = e.target.closest('[data-k]'); if (!b) return; const err = act('train', b.dataset.k); if (err) toast(err); else sfx('click');
};
$('eco').onclick = (e) => { if (!G.W) return; if (e.target.closest('#bell')) { act('ringBell'); sfx('boom'); return; } const b = e.target.closest('[data-j]'); if (!b) return; const err = act('shiftWorker', b.dataset.j); if (err) toast(err); else { toast('One more villager to ' + JOB_NAME[b.dataset.j]); sfx('click'); } };
// tap villagers to pick them, then give them a job
$('selBar').onclick = (e) => { const b = e.target.closest('[data-sj]'); if (b) { const err = act('assign', G.sel, b.dataset.sj); if (err) toast(err); else { toast(G.sel.length + (G.sel.length > 1 ? ' villagers' : ' villager') + ': ' + JOB_NAME[b.dataset.sj]); sfx('click'); } clearSel(); return; } if (e.target.closest('#selAll')) { selectAll(); return; } if (e.target.closest('#selX')) clearSel(); };
function clearSel() { G.sel = []; view.selIds = new Set(); $('selBar').classList.add('hidden'); }
function showSel() { view.selIds = new Set(G.sel); $('selBar').classList.toggle('hidden', !G.sel.length); setText($('selN'), G.sel.length + (G.sel.length > 1 ? ' villagers' : ' villager')); }
function selectAll() { G.sel = G.W.units.filter(u => u.team === G.me && !u.dead && u.kind === 'gatherer' && !u.inside).map(u => u.id); showSel(); }
function pickVillager(p) { const W = G.W; let best = null, bd = 1.3; for (const u of W.units) { if (u.team !== G.me || u.dead || u.kind !== 'gatherer' || u.inside) continue; const d = Math.hypot(u.x - p.x, u.z - p.z); if (d < bd) { bd = d; best = u; } } return best; }
function stopPlacing() { G.placing = null; G.ghostAt = null; view.ghost(null); $('placeBar').classList.add('hidden'); }
function tryPlace(x, z) { const err = act('placeBuild', G.placing, x, z); if (err) { toast(err); sfx('hit'); return false; } sfx('coin'); feed('Villagers are on their way to build it.'); stopPlacing(); return true; }
$('placeOk').onclick = () => { if (G.placing && G.ghostAt) tryPlace(G.ghostAt.x, G.ghostAt.z); };
$('placeX').onclick = () => stopPlacing();
$('powers').onclick = (e) => { const b = e.target.closest('[data-p]'); if (b) armPower(b.dataset.p); };
$('orders').onclick = (e) => { const b = e.target.closest('[data-o]'); if (b) { act('setOrder', b.dataset.o); sfx('click'); } };
$('ageBtn').onclick = () => { const err = act('ageUp'); if (err) toast(err); else sfx('click'); };
$('quit').onclick = () => { if (confirm('Leave this battle? It counts as a loss.')) endMatch(false); };
function armPower(k) { const W = G.W, T = W.teams[G.me], d = POWERS[k]; if (d.age > T.age) return toast('Needs ' + AGES[d.age - 1].name); if ((T.cds[k] || 0) > 0) return toast('Recharging'); if (T.favor < d.favor) return toast('Needs ' + d.favor + ' favor'); G.armed = G.armed === k ? null : k; if (G.armed) toast(d.name + ': tap the ground to cast'); }
function feed(t) { const d = document.createElement('div'); d.textContent = t; $('feed').prepend(d); setTimeout(() => d.remove(), 6000); while ($('feed').children.length > 4) $('feed').lastChild.remove(); }

// input: keyboard, mouse, touch stick and buttons
addEventListener('keydown', e => { const k = e.key.toLowerCase(); G.keys.add(k); if (!G.W || G.screen !== 'hud') return; if (['1', '2', '3'].includes(k)) armPower(GODS[G.W.teams[G.me].god].powers[+k - 1]); if (k === 't') tameStart(); if (k === 'escape') { G.armed = null; stopPlacing(); } if (k === 'b') { G.hudMode = G.hudMode === 'build' ? 'train' : 'build'; buildHud(); } if (k === 'h') act('ringBell'); if (k === 'q') selectAll(); if (k === ' ') e.preventDefault(); if (k === 'z') camUI.act('l'); if (k === 'x') camUI.act('r'); if (k === 'v') camUI.act('v'); });
addEventListener('keyup', e => G.keys.delete(e.key.toLowerCase()));
let turnDrag = null;
canvas.addEventListener('pointermove', e => { if (turnDrag && e.pointerId === turnDrag.id) { view.camT.yaw -= (e.clientX - turnDrag.x) * 0.008; turnDrag.x = e.clientX; } if (G.placing && e.pointerType === 'mouse') G.ghostAt = view.pick(e.clientX, e.clientY); });
const endTurn = e => { if (turnDrag && e.pointerId === turnDrag.id) turnDrag = null; }; canvas.addEventListener('pointerup', endTurn); canvas.addEventListener('pointercancel', endTurn);
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse' && (e.button === 2 || e.button === 1)) { turnDrag = { id: e.pointerId, x: e.clientX }; canvas.setPointerCapture(e.pointerId); return; }
  if (!G.W || G.screen !== 'hud') return; unlockAudio(); const p = view.pick(e.clientX, e.clientY); if (!p) return;
  if (G.placing) { if (e.pointerType === 'mouse') tryPlace(p.x, p.z); else { G.ghostAt = p; } return; }
  const v = pickVillager(p); if (v) { const i = G.sel.indexOf(v.id); if (i >= 0) G.sel.splice(i, 1); else G.sel.push(v.id); showSel(); sfx('click'); return; }
  if (G.armed) { const err = act('cast', G.armed, p.x, p.z); if (err) toast(err); else sfx('spell'); G.armed = null; return; }
  if (e.pointerType === 'mouse') { const c = G.W.teams[G.me].champ; if (c && !c.dead) { const dx = p.x - c.x, dz = p.z - c.z, l = Math.hypot(dx, dz) || 1; c.fx = dx / l; c.fz = dz / l; } G.btn.attack = 0.15; }
});
canvas.addEventListener('wheel', e => { view.camT.dist = Math.max(12, Math.min(40, view.camT.dist + e.deltaY * 0.02)); }, { passive: true });
const stick = $('stick'), knob = $('knob'); let sid = null, sc = null;
stick.addEventListener('pointerdown', e => { sid = e.pointerId; const r = stick.getBoundingClientRect(); sc = [r.left + r.width / 2, r.top + r.height / 2]; stick.setPointerCapture(sid); moveStick(e); });
stick.addEventListener('pointermove', e => { if (e.pointerId === sid) moveStick(e); });
const endStick = e => { if (e.pointerId !== sid) return; sid = null; G.joy = { x: 0, z: 0 }; knob.style.transform = ''; };
stick.addEventListener('pointerup', endStick); stick.addEventListener('pointercancel', endStick);
function moveStick(e) { let dx = e.clientX - sc[0], dz = e.clientY - sc[1]; const l = Math.hypot(dx, dz), m = 50; if (l > m) { dx *= m / l; dz *= m / l; } knob.style.transform = `translate(${dx}px,${dz}px)`; G.joy = { x: dx / m, z: dz / m }; }
for (const [id, k] of [['bAtk', 'attack'], ['bDash', 'dash'], ['bAb', 'ability']]) { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); G.btn[k] = k === 'attack' ? 99 : 0.15; }); b.addEventListener('pointerup', () => { if (k === 'attack') G.btn.attack = 0; }); b.addEventListener('pointerleave', () => { if (k === 'attack') G.btn.attack = 0; }); }
$('bTame').onclick = () => tameStart();

// taming: stop the marker in the gold zone
function tameStart() { const W = G.W; if (G.tame) return tameStop(); const b = W.tryTame(G.me); if (!b) return toast('Stand next to a wild beast to tame it. Hurt it first for a better chance.'); G.tame = { beast: b, t: 0 }; $('tame').classList.remove('hidden'); $('tameName').textContent = W.statsOf(b.kind).name; }
function tameStop() { const T = G.tame; if (!T) return; const pos = (Math.sin(T.t * 3.2) + 1) / 2; const q = Math.max(0, 1 - Math.abs(pos - 0.5) * 4); act('tameResult', T.beast.id, q); G.tame = null; $('tame').classList.add('hidden'); }
$('tame').onclick = tameStop;

function handleEvents() {
  const W = G.W;
  for (const e of W.events) {
    view.onEvent(e);
    switch (e.type) {
      case 'shrine': if (e.own === G.me) { G.stats.shrines++; feed('You hold a shrine. Favor flows in.'); sfx('coin'); } else if (e.own === 1 - G.me) feed('The enemy took a shrine.'); break;
      case 'age': feed(e.team === G.me ? 'You reached the ' + AGES[e.age - 1].name + '!' : 'The enemy reached the ' + AGES[e.age - 1].name + '.'); if (e.team === G.me) sfx('win'); break;
      case 'level': if (e.team === G.me) { feed('Your champion reached level ' + e.lvl + '.'); sfx('win'); } break;
      case 'death': if (e.champ) { const mine = W.units.find(u => u.id === e.id)?.team === G.me; feed(mine ? 'Your champion fell. Back soon.' : 'Enemy champion defeated!'); sfx(mine ? 'hit' : 'level'); } break;
      case 'power': if (e.team !== G.me) feed('The enemy god casts ' + POWERS[e.key].name + '!'); break;
      case 'tamed': if (e.team === G.me) { toast('Tamed! It fights for you now.'); sfx('win'); } else feed('The enemy tamed a wild beast.'); break;
      case 'tameFail': if (e.team === G.me) { toast('It broke free and it is angry!'); sfx('hit'); } break;
      case 'wreck': { const b = W.builds.find(x => x.id === e.id); feed(e.kind === 'temple' ? 'A temple falls!' : (b && b.team === G.me ? 'Your ' : 'An enemy ') + (BUILDS[e.kind]?.name || 'building') + ' was destroyed.'); sfx('boom'); break; }
      case 'bell': if (e.team === G.me) feed(e.on ? '🔔 The bell rings! Villagers run inside, and your buildings shoot harder.' : 'All clear. Villagers go back to work.'); break;
      case 'built': if (e.team === G.me) { feed('Your ' + BUILDS[e.kind].name + ' is built.'); sfx('level'); if (G.hudMode === 'train') buildHud(); } break;
      case 'swing': if (W.units.find(u => u.id === e.id)?.team === G.me && e.hit) sfx('hit'); break;
      case 'coin': if (e.team === G.me && Math.random() < 0.2) sfx('coin'); break;
      case 'over': setTimeout(() => endMatch(e.winner === G.me), 1800); break;
    }
  }
  W.events.length = 0;
}
function setText(el, t) { if (el._t !== t) { el._t = t; el.innerHTML = t; } } // only touch the page when something changed
function updateHud() {
  const W = G.W, T = W.teams[G.me], E = W.teams[1 - G.me];
  if (G.placing) { const a = G.ghostAt; if (a) view.ghost(G.placing, a.x, a.z, !W.spotOk(G.me, G.placing, a.x, a.z)); else view.ghost(null); }
  G.hudT = (G.hudT || 0) - 1; if (G.hudT > 0) return; G.hudT = 5; // about 12 times a second
  setText($('res'), `<span>🪙 ${T.gold | 0}</span><span>🪵 ${T.wood | 0}</span><span>🌾 ${T.food | 0}</span><span>✦ ${T.favor | 0}</span><span>👥 ${W.pop(G.me)}/${W.popCap(G.me)}</span>`);
  const jobs = { food: 0, hunt: 0, wood: 0, gold: 0, favor: 0 }; let builders = 0; for (const u of W.units) if (u.team === G.me && !u.dead && u.kind === 'gatherer') { if (u.buildId || u.building) builders++; else if (jobs[u.job] != null) jobs[u.job]++; }
  $('bell').classList.toggle('on', !!T.bell); if (G.sel.length) { G.sel = G.sel.filter(id => W.units.some(u => u.id === id && !u.dead)); if (!G.sel.length) clearSel(); }
  for (const b of $('eco').querySelectorAll('[data-j]')) setText(b.querySelector('b'), String(jobs[b.dataset.j]));
  const next = AGES[T.age]; $('ageBtn').innerHTML = T.ageT > 0 ? `Rising… ${Math.ceil(T.ageT)}s` : next ? `${AGES[T.age - 1].name}<small>Next: ${next.cost.gold}🪙 ${next.cost.favor}✦</small>` : AGES[T.age - 1].name;
  const left = Math.max(0, MATCH_TIME - W.time); $('timer').textContent = Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0');
  $('score').innerHTML = `<div><b style="color:#7cc4ff">Your temple</b><i style="width:${T.temple.hp / T.temple.maxhp * 100}%;background:#3aa0ff"></i></div><div><b style="color:#ff8a7a">Enemy temple</b><i style="width:${E.temple.hp / E.temple.maxhp * 100}%;background:#ff4a3a"></i></div>`;
  for (const b of $('train').querySelectorAll('[data-k]')) { const k = b.dataset.k, d = UNITS[k]; const where = W.trainerFor(G.me, k); b.classList.toggle('lock', d.age > T.age || !where); b.classList.toggle('poor', !W.canAfford(G.me, d.cost)); setText(b.querySelector('em'), !where ? 'Needs ' + (Object.values(BUILDS).find(x => x.trains?.includes(k))?.name || '') : d.age > T.age ? AGES[d.age - 1].name : ''); }
  for (const b of $('train').querySelectorAll('[data-b]')) { const d = BUILDS[b.dataset.b]; b.classList.toggle('lock', d.age > T.age); b.classList.toggle('poor', !W.canAfford(G.me, d.cost)); b.classList.toggle('on', G.placing === b.dataset.b); setText(b.querySelector('em'), d.age > T.age ? AGES[d.age - 1].name : ''); }
  const q = []; for (const b of W.builds) if (b.team === G.me && !b.dead && b.queue.length) q.push(...b.queue.map(k => UNITS[k].name)); const building = W.builds.filter(b => b.team === G.me && !b.dead && !b.done).length;
  setText($('queue'), (q.length ? 'Training: ' + q.join(', ') : '') + (building ? (q.length ? ' · ' : '') + 'Building ' + building + (builders ? ' (' + builders + ' villagers)' : ' (waiting for villagers)') : ''));
  for (const b of $('powers').children) { const k = b.dataset.p, d = POWERS[k]; const cd = T.cds[k] || 0; b.classList.toggle('lock', d.age > T.age || T.favor < d.favor); b.classList.toggle('armed', G.armed === k); b.querySelector('i').style.height = (cd / d.cd * 100) + '%'; }
  for (const b of $('orders').children) b.classList.toggle('on', T.order === b.dataset.o);
  const c = T.champ; $('champInfo').innerHTML = c.dead ? `Back in ${Math.ceil(T.champRespawn)}s` : `Lv ${c.lvl} · ${CHAMPS[c.kind].name}<i style="width:${c.hp / c.maxhp * 100}%"></i>`;
  $('bAb').classList.toggle('cd', c.abCd > 0); $('bDash').classList.toggle('cd', c.dashCd > 0);
  const near = W.tryTame(G.me); $('bTame').classList.toggle('glow', !!near && !c.dead);
  G.mmT = (G.mmT || 0) - 1; if (G.mmT <= 0) { G.mmT = 3; minimap(); }
}
function minimap() { const W = G.W, cv = $('mini'), x = cv.getContext('2d'); const sx = cv.width / W.W, sz = cv.height / W.H; x.fillStyle = '#2d4a22'; x.fillRect(0, 0, cv.width, cv.height); for (const m of W.mines) if (m.gold > 0) { x.fillStyle = '#ffd23a'; x.fillRect(m.x * sx - 2, m.z * sz - 2, 4, 4); } for (const s of W.shrines) { x.strokeStyle = s.own < 0 ? '#fff' : s.own === G.me ? '#3aa0ff' : '#ff4a3a'; x.beginPath(); x.arc(s.x * sx, s.z * sz, 4, 0, 7); x.stroke(); } for (const b of W.builds) if (!b.dead) { x.fillStyle = b.team !== G.me ? '#ff4a3a' : '#3aa0ff'; x.fillRect(b.x * sx - 3, b.z * sz - 3, 6, 6); } for (const u of W.units) if (!u.dead) { x.fillStyle = u.team === 2 ? '#bbb' : u.team !== G.me ? '#ff6a5a' : '#6ac0ff'; const r = u.champ ? 3 : 1.5; x.fillRect(u.x * sx - r, u.z * sz - r, r * 2, r * 2); } const c = view.camC; x.strokeStyle = '#ffffff88'; x.strokeRect((c.x - 12) * sx, (c.z - 9) * sz, 24 * sx, 16 * sz); }
$('mini').addEventListener('pointerdown', e => { const r = e.target.getBoundingClientRect(); const W = G.W; if (!W) return; const x = (e.clientX - r.left) / r.width * W.W, z = (e.clientY - r.top) / r.height * W.H; if (G.armed) { const err = act('cast', G.armed, x, z); if (err) toast(err); else sfx('spell'); G.armed = null; } else toast('Your champion leads from the front. The camera follows you.'); });

function missionTick(dt) {
  const W = G.W, M = MISSIONS[G.mission]; if (!M) return;
  if (M.waves) { const msg = waveTick(W, G.me, dt, G.mstate); if (msg) { feed(msg); toast(msg); sfx('boom'); } }
  const g = M.goal(W, G.me); setText($('goal'), '🎯 ' + g.text);
  if (g.done && !G.mdone) { G.mdone = true; W.over = { winner: G.me, why: 'mission' }; W.emit({ type: 'over', winner: G.me, why: 'mission' }); }
}
function endMatch(won) {
  const W = G.W; if (!W) return; const T = W.teams[G.me]; G.W = null; if (G.net) { setTimeout(() => { G.net?.close(); G.net = null; G.role = null; }, 500); }
  const out = P.finishMatch(G.prof, { won, ranked: G.ranked, champ: G.champ, stats: { kills: T.kills, tamed: T.tamed, powersCast: T.powersCast, shrines: G.stats.shrines, age: T.age } });
  const mi = G.mission; const mgems = won && mi != null ? P.missionWon(G.prof, mi) : 0;
  show('result'); sfx(won ? 'level' : 'hit');
  $('result').innerHTML = `<h1>${won ? 'Victory!' : 'Defeat'}</h1><div class="stats"><span>⚔ ${T.kills} defeated</span><span>🐾 ${T.tamed} tamed</span><span>⚡ ${T.powersCast} powers</span><span>⛩ ${G.stats.shrines} shrines</span><span>🏛 ${AGES[T.age - 1].name}</span></div>
  <div class="rew">${G.ranked ? `<b>${out.trophies >= 0 ? '+' : ''}${out.trophies} trophies</b>` : ''}<b>+${out.gems} 💎</b><b>+${out.xp} XP</b>${out.levelUp ? `<b>Level ${out.levelUp}!</b>` : ''}</div>${out.quests.length ? `<p>Quests done: ${out.quests.join(', ')}</p>` : ''}
  ${mi != null ? `<p>${won ? 'Mission complete: ' + MISSIONS[mi].name + (mgems ? ' · +' + mgems + ' 💎' : '') : 'Mission failed. Try again!'}</p>` : ''}
  <div class="row">${mi != null && won && mi + 1 < MISSIONS.length ? '<button class="btn gold" id="next">Next mission</button>' : ''}<button class="btn ${mi != null && won ? '' : 'gold'}" id="again">${mi != null ? 'Play again' : 'Battle again'}</button><button class="btn" id="toMenu">Menu</button></div>`;
  $('again').onclick = start; $('toMenu').onclick = menu; if ($('next')) $('next').onclick = () => { G.mission = mi + 1; start(); };
}
const STEP = 1 / 30;
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(0.1, (now - (G.last || now)) / 1000); G.last = now; const W = G.W;
  if (W && G.screen === 'hud') {
    let mx = G.joy.x, mz = G.joy.z; if (G.keys.has('w') || G.keys.has('arrowup')) mz -= 1; if (G.keys.has('s') || G.keys.has('arrowdown')) mz += 1; if (G.keys.has('a') || G.keys.has('arrowleft')) mx -= 1; if (G.keys.has('d') || G.keys.has('arrowright')) mx += 1;
    [mx, mz] = rotMove(mx, mz, view.camC.yaw); // moves follow the camera's turn
    const atk = G.keys.has(' ') || G.keys.has('j') || G.btn.attack > 0, dash = G.keys.has('shift') || G.btn.dash > 0, ab = G.keys.has('e') || G.btn.ability > 0;
    if (G.role === 'guest') { G.inT -= dt; if (G.inT <= 0) { G.inT = 0.05; G.net.send({ t: 'in', mx, mz, attack: atk, dash, ability: ab, fx: W.teams[G.me].champ?.fx, fz: W.teams[G.me].champ?.fz }); } smooth(W, dt); }
    else { G.acc += dt; let n = 0; while (G.acc >= STEP && n < 4) { W.controlChamp(G.me, mx, mz, { attack: atk, dash, ability: ab }); if (G.net) { const r = G.remoteIn; const c1 = W.teams[1].champ; if (c1 && !c1.dead && r.fx != null && !(r.mx || r.mz)) { c1.fx = r.fx; c1.fz = r.fz; } W.controlChamp(1, r.mx || 0, r.mz || 0, { attack: r.attack, dash: r.dash, ability: r.ability }); } else G.ai?.update(STEP); W.step(STEP); G.acc -= STEP; n++; }
      if (G.net) { G.outEv.push(...W.events); G.snapT -= dt; if (G.snapT <= 0 || W.over) { G.snapT = 1 / 12; G.net.send(snapshot(W, G.outEv)); G.outEv = []; } } }
    for (const k of ['dash', 'ability']) if (G.btn[k] > 0) G.btn[k] -= dt; if (G.btn.attack > 0 && G.btn.attack < 50) G.btn.attack -= dt;
    if (G.tame) { G.tame.t += dt; const pos = (Math.sin(G.tame.t * 3.2) + 1) / 2; $('tameMark').style.left = (pos * 100) + '%'; if (G.tame.beast.dead || Math.hypot(G.tame.beast.x - W.teams[G.me].champ.x, G.tame.beast.z - W.teams[G.me].champ.z) > 5) { G.tame = null; $('tame').classList.add('hidden'); } }
    if (G.mission != null && !G.net && !W.over) missionTick(dt);
    handleEvents(); if (G.W) updateHud();
    const c = W.teams[G.me].champ; view.render(dt, !c || c.dead ? W.teams[G.me].home : c);
  } else if (view.W) { view.camT.x += dt * 1.5; if (view.camT.x > view.W.W - 10) view.camT.x = 10; view.render(dt, null); }
  else if (G.screen === 'menu') { const demo = new World({ seed: 5 }); view.setWorld(demo, 0); view.camT.dist = 30; view.camT.z = demo.H / 2; }
}
