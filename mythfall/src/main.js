// Mythfall: you are the Champion on the field, your army follows you, and your god answers when you call.
import { World } from './sim.js';
import { AI } from './ai.js';
import { View, TEAMC, wallTier } from './render.js';
import { loadAll } from './assets.js';
import { MINORS, LEAGUES, LEAGUE_REWARDS, LOOKS , WEATHER, RELICS } from './data.js';
import { UNITS, TRAIN_ORDER, CHAMPS, GODS, POWERS, AGES, MATCH_TIME, BUILDS, BUILD_ORDER, UPGRADES, RES_ICON, JOBS, JOB_NAME, JOB_ICON } from './data.js';
import { MISSIONS, waveTick } from './campaign.js';
import { ICONS, makeIcons } from './icons.js';
import * as P from './profile.js';
import { Net, newCode } from './net.js';
import { snapshot, applySnap, smooth } from './online.js';
import { BIOMES } from './mapgen.js';
import { mapMaker } from './editor.js';
import { seasonScreen, addSeasonXp } from './season.js';
import { clanScreen } from './clans.js';
import { dailyLogin, checkAchievements, achScreen } from './rewards.js';
import { SKINS, ACHIEVEMENTS, BEASTS as BEASTS_V, GOD_MYTHS as GMYTHS_V } from './data.js';
const SKIN_MODELS = new Set(Object.values(SKINS).flat().map(s => s.model));
const mySkin = (champ) => { const id = G.prof.skinOn?.[champ]; const s = (SKINS[champ] || []).find(x => x.id === id); return s ? s.model : null; };
const SEASON_REWARD = (t) => t === 10 ? { text: 'Ember team colour', give: (p) => { if (!p.looks.includes('ember')) p.looks.push('ember'); } } : t === 20 ? { text: 'Frost team colour and 150 💎', give: (p) => { if (!p.looks.includes('frost')) p.looks.push('frost'); p.gems += 150; } } : { text: (20 + t * 4) + ' 💎', give: (p) => { p.gems += 20 + t * 4; } };
import { sfx, unlockAudio, voice as voice0, say, audioSettings, saveAudio, musicMood, vo, announce, stopVoice } from './audio.js';
import { cameraBar, perfTick, perfSlow, rotMove, setView, turn, zoom } from './camera.js';
const $ = (id) => document.getElementById(id);
const G = { me: 0, net: null, role: null, remoteIn: {}, outEv: [], snapT: 0, inT: 0, W: null, ai: null, team: 0, level: 'normal', ranked: false, champ: null, god: null, armed: null, keys: new Set(), joy: { x: 0, z: 0 }, btn: {}, prof: P.load(), stats: null, tame: null, last: 0, acc: 0 };
G.god = G.prof.gods[0]; G.champ = GODS[G.god]?.hero || 'aric';
const icon = (f) => ICONS[f] || (f.startsWith('u_') && UNITS[f.slice(2)]?.pic ? `assets/icons/${UNITS[f.slice(2)].pic}.png` : `assets/icons/${f}.png`);
const unlocked = (T, k) => !UNITS[k]?.minor || (T.minors || []).includes(UNITS[k].minor);
const powerIcon = (k) => `assets/art/power_${k}.${['tide', 'whirl', 'kraken', 'plague', 'shadows', 'eclipse'].includes(k) ? 'png' : 'jpg'}`;
const PLAYABLE = () => Object.keys(GODS).filter(k => !GODS[k].enemyOnly);
const canvas = $('c'); let view;
try { view = new View(canvas); } catch (e) { $('menu').innerHTML = '<p class="tag">This browser could not start 3D graphics. Try Safari or Chrome with hardware acceleration on.</p>'; throw e; }
// camera views: Normal, Close, Top-down, Wide. Z / X turn the camera, V changes the view, right-drag turns it with a mouse.
const VIEWS = [{ name: 'Normal', pitch: 0.95, dist: 22 }, { name: 'Close', pitch: 0.55, dist: 13 }, { name: 'Top-down', pitch: 1.53, dist: 34 }, { name: 'Wide', pitch: 1.05, dist: 38 }];
const CAM = { t: view.camT, view: 0, zoom: [8, 46] }; const camUI = cameraBar($('hud'), VIEWS, CAM, () => view.applyQuality());
// the camera either stays on your champion or roams free so you can look around, plan and build (C switches)
const lockB = document.createElement('button'); lockB.id = 'camLock'; $('camBar').prepend(lockB);
function setCamFree(free) { G.camFree = free; lockB.textContent = free ? '🗺 Free' : '🔒 Hero'; lockB.title = free ? 'Camera roams free: move it with WASD, the stick or by dragging. Press C to go back to your champion.' : 'Camera follows your champion. Press C to look around freely.'; lockB.classList.toggle('on', free); }
function toggleCam() { setCamFree(!G.camFree); toast(G.camFree ? 'Free camera: move it with WASD, the stick or by dragging the map. Press C to go back to your champion.' : 'Camera follows your champion.'); }
lockB.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); toggleCam(); });
const onResize = () => view.resize(); window.addEventListener('resize', onResize); onResize();
$('menu').innerHTML = `<img class="title" src="assets/art/mythfall_title.jpg?v=2" alt="Mythfall"><p class="tag" id="ld">Loading champions, monsters and temples… 0%</p>`;
G.loadPct = 0; G.ready = loadAll(f => { G.loadPct = f; }).then(() => { G.loaded = true; try { makeIcons(view, () => { for (const im of document.querySelectorAll('img')) { const m = /assets\/icons\/([\w]+)\.png$/.exec(im.getAttribute('src') || ''); if (m && ICONS[m[1]]) im.src = ICONS[m[1]]; } }); } catch (e) { console.warn('icons', e); } }); G.ready.catch(e => { try { toast('Could not load the game models: ' + e.message); } catch {} console.error(e); });
menu(); requestAnimationFrame(loop);
// the menu shows straight away and the models keep loading behind it; starting a match before they're ready waits on a small screen with a way back
function whenLoaded(fn, what) {
  if (G.loaded) return fn(); let el = document.getElementById('waitLoad'); if (!el) { el = document.createElement('div'); el.id = 'waitLoad'; document.body.appendChild(el); }
  el.innerHTML = `<div class="wl"><b>Getting the ${what} ready…</b><div class="wlbar"><i></i></div><small id="wlPct"></small><button class="btn small" id="wlBack">Back</button></div>`; el.classList.remove('hidden');
  let off = false; const upd = setInterval(() => { const p = document.getElementById('wlPct'); if (p) p.textContent = Math.round(G.loadPct * 100) + '%'; const i = el.querySelector('i'); if (i) i.style.width = Math.round(G.loadPct * 100) + '%'; }, 150);
  const close = () => { clearInterval(upd); el.classList.add('hidden'); };
  document.getElementById('wlBack').onclick = () => { off = true; close(); };
  G.ready.then(() => { close(); if (!off) fn(); }, () => { close(); });
}


function show(id) { for (const s of ['menu', 'result']) $(s).classList.toggle('hidden', s !== id); $('hud').classList.toggle('hidden', id !== 'hud'); G.screen = id; }
function menu() {
  { const dl = dailyLogin(G.prof); if (dl) { P.save(G.prof); setTimeout(() => toast(`🎁 Daily reward, day ${dl.day} of 7: +${dl.gems} 💎`), 400); } }
  show('menu'); const p = G.prof; const lg = P.league(p.trophies);
  const champCard = (k) => { const d = CHAMPS[k], own = p.champs.includes(k); return `<button class="card ${G.champ === k ? 'on' : ''} ${own ? '' : 'lock'}" data-c="${k}"><img src="${icon('ch_' + k)}" alt=""><b>${d.name}</b><i>${d.title}</i><small>${own ? d.abilityName + ': ' + d.blurb : '🔒 ' + d.gems + ' gems'}</small></button>`; };
  const godCard = (k) => { const d = GODS[k], own = p.gods.includes(k), H = CHAMPS[d.hero]; return `<button class="card ${G.god === k ? 'on' : ''} ${own ? '' : 'lock'}" data-g="${k}"><span class="duo"><img src="${powerIcon(d.powers[0])}" alt=""><img src="${icon('ch_' + d.hero)}" alt=""></span><b>${d.name}</b><i>${d.title}</i><small class="heroLine">Hero: ${H.name}, ${H.abilityName}</small><small>${own ? POWERS[d.powers[0]].name + ', then pick lesser gods: ' + d.minors.map(o => [...new Set(o)].map(m => MINORS[m].name).join(' or ')).join(', then ') : '🔒 ' + d.gems + ' gems'}</small></button>`; };
  $('menu').innerHTML = `<img class="title" src="assets/art/mythfall_title.jpg?v=2" alt="Mythfall">
  <div class="pill">${lg.name} league · ${p.trophies} trophies · 💎 ${p.gems} · Level ${p.level}${p.streak > 1 ? ' · ' + p.streak + ' win streak' : ''}</div>
  <h3>Your god and hero</h3><div class="cards">${PLAYABLE().map(godCard).join('')}</div>
  <div class="seg">${['easy', 'normal', 'hard'].map(l => `<button data-l="${l}" class="${G.level === l ? 'on' : ''}">${l[0].toUpperCase() + l.slice(1)}</button>`).join('')}</div>
  <h3>Map</h3><div class="seg maps">${['random', ...Object.keys(BIOMES)].map(k => `<button data-map="${k}" class="${(G.mapPick?.biome || 'random') === k ? 'on' : ''}">${k === 'random' ? '🎲 Random' : BIOMES[k].name}</button>`).join('')}</div>
  <div class="modes"><button class="btn gold" id="campaign">📜 Campaign<small>${Math.min(p.campaign, MISSIONS.length)}/${MISSIONS.length} missions</small></button><button class="btn" id="ranked">⚔ Battle<small>Ranked vs the computer</small></button><button class="btn" id="quick">🎯 Practice<small>Pick the difficulty, no trophies</small></button><button class="btn" id="online">🌐 Online<small>Play a real person</small></button></div>
  <div class="row"><button class="btn ${P.todaysChallenge(p).won ? '' : 'gold'}" id="challenge">⭐ Daily challenge<small>${P.todaysChallenge(p).won ? 'Won today' : '+100 💎 for a win'}</small></button><button class="btn" id="ladder">🏆 Ladder<small>${lg.name} league</small></button><button class="btn" id="maker">🗺 Map maker<small>${G.mapPick?.edits ? 'Playing: ' + (G.mapPick.name || 'your map') : 'Make your own map'}</small></button></div>
  <div class="row"><button class="btn" id="season">🎟 Season</button><button class="btn" id="ach">🏅 Achievements</button><button class="btn" id="skins">👕 Hero skins</button><button class="btn" id="clans">🛡 Clans</button><button class="btn" id="daily">${p.daily.chest ? 'Daily quests' : '🎁 Daily chest'}</button><button class="btn" id="help">How to play</button></div>
  `;
  $('menu').onclick = (e) => {
    const c = e.target.closest('[data-c]'), g = e.target.closest('[data-g]'), l = e.target.closest('[data-l]'), mp = e.target.closest('[data-map]');
    if (mp) { const k = mp.dataset.map; G.mapPick = k === 'random' ? null : { biome: k }; return menu(); }
    if (c) { const k = c.dataset.c; if (!p.champs.includes(k)) { if (P.unlock(p, 'champ', k)) { sfx('win'); G.champ = k; } else return toast('Not enough gems yet. Win battles and finish daily quests.'); } else G.champ = k; return menu(); }
    if (g) { const k = g.dataset.g; if (!p.gods.includes(k)) { if (P.unlock(p, 'god', k)) { sfx('win'); G.god = k; } else return toast('Not enough gems yet.'); } else G.god = k; G.champ = GODS[G.god].hero; return menu(); }
    if (l) { G.level = l.dataset.l; return menu(); }
    const id = e.target.closest('button')?.id;
    if (id === 'quick' || id === 'ranked') { unlockAudio(); G.ranked = id === 'ranked'; G.mission = null; G.chal = null; start(); }
    if (id === 'online') online(); if (id === 'campaign') campaign();
    if (id === 'ach') { achScreen($('menu'), G.prof, ACHIEVEMENTS, { onBack: () => menu() }); return; }
    if (id === 'skins') { skinsScreen(); return; }
    if (id === 'season') { seasonScreen($('menu'), G.prof, { game: 'mythfall', rewards: SEASON_REWARD, onBack: () => menu(), save: P.save, toast }); return; }
    if (id === 'clans') { clanScreen($('menu'), G.prof, { game: 'mythfall', onBack: () => menu(), save: P.save, toast }); return; }
    if (id === 'maker') { mapMaker($('menu'), { toast, onBack: () => menu(), start: G.mapPick?.edits ? { ...G.mapPick, id: null } : null, onPlay: (m) => { G.mapPick = m; unlockAudio(); G.ranked = false; G.mission = null; G.chal = null; start(); } }); return; }
    if (id === 'daily') daily(); if (id === 'help') help(); if (id === 'ladder') ladder(); if (id === 'challenge') challenge();
  };
}
function campaign() {
  const p = G.prof; p.campGod ||= PLAYABLE().includes(G.god) ? G.god : 'storm'; const cg = (k) => `<button class="card ${p.campGod === k ? 'on' : ''}" data-cg="${k}"><span class="duo"><img src="${powerIcon(GODS[k].powers[0])}" alt=""><img src="${icon('ch_' + GODS[k].hero)}" alt=""></span><b>${GODS[k].name}</b><i>${GODS[k].title}</i></button>`;
  modal(`<h2>📜 The Shattered Crown</h2><p class="small">Four training missions, then nine chapters. Lead Queen Ilsa\u2019s people from the ashes of Olvea to the fall of the Black Temple. The Black King prays to Morrak, the Hollow God.</p><h3>Your god for the campaign</h3><p class="small">The four gods of Thera each blessed a piece of the Crown. Pick the one who walks with you.</p><div class="cards">${PLAYABLE().map(cg).join('')}</div>${MISSIONS.map((m, i) => `<button class="btn mis ${i > p.campaign ? 'lockd' : ''}" data-m="${i}"><b>${i + 1}. ${m.name}</b>${p.campaignDone.includes(i) ? ' ✓' : i > p.campaign ? ' 🔒' : ''}<small>${m.brief}</small></button>`).join('')}`);
  $('modal').querySelectorAll('[data-cg]').forEach(b => b.onclick = () => { p.campGod = b.dataset.cg; P.save?.(p); campaign(); });
  $('modal').querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const i = +b.dataset.m; if (i > p.campaign) return toast('Win the mission before it first.'); $('modal').classList.add('hidden'); unlockAudio(); G.ranked = false; G.mission = i; start(); });
}
// the ladder: each league pays gems and a team look the first time you reach it; owned looks can be worn here
function ladder() { const p = G.prof, lg = P.league(p.trophies);
  modal(`<h2>🏆 Ranked ladder</h2><p>Win ranked battles to climb. You have ${p.trophies} trophies.</p><div class="col">${LEAGUES.map(([t, n]) => { const R = LEAGUE_REWARDS[n], got = p.leagues.includes(n); return `<div class="pill" style="text-align:left${lg.name === n ? ';border-color:#ffd87a' : ''}">${got ? '✓' : '○'} <b>${n}</b> · ${t} trophies${R ? ` · ${R.gems} 💎 and the ${LOOKS[R.look].name} look` : ''}</div>`; }).join('')}</div>
  <h3>Team look</h3><div class="row">${Object.keys(LOOKS).map(k => { const own = p.looks.includes(k); return `<button class="btn small ${p.look === k ? 'gold' : ''}" data-look="${k}" ${own ? '' : 'disabled'} style="border-left:10px solid #${LOOKS[k].color.toString(16).padStart(6, '0')}">${own ? '' : '🔒 '}${LOOKS[k].name}</button>`; }).join('')}</div>`);
  $('modal').querySelectorAll('[data-look]').forEach(b => b.onclick = () => { p.look = b.dataset.look; P.save(p); sfx('click'); ladder(); }); }
// the daily challenge: the same land, rival god and twist for everyone today
function challenge() { const p = G.prof, C = P.todaysChallenge(p);
  modal(`<h2>⭐ Daily challenge</h2><p><b>${BIOMES[C.biome]?.name || C.biome}</b> against <b>${GODS[C.foeGod].name}</b>.</p><p><b>${C.twist.name}:</b> ${C.twist.text}</p><p>${C.won ? 'You already won today. You can play again for fun.' : 'Win it today for 100 💎.'}</p><button class="btn gold" id="cGo">Play the challenge</button>`);
  $('cGo').onclick = () => { $('modal').classList.add('hidden'); unlockAudio(); G.chal = C; G.ranked = false; G.mission = null; start(); }; }
function daily() { const p = G.prof; let got = 0; if (!p.daily.chest) got = P.openChest(p); modal(`<h2>${got ? '🎁 +' + got + ' gems' : 'Daily quests'}</h2>${p.daily.quests.map(q => `<div class="q ${q.done ? 'done' : ''}"><b>${q.name}</b><span>${q.n}/${q.goal}</span><small>${q.done ? 'Done' : '+40 gems'}</small></div>`).join('')}<p class="small">New quests and a new chest every day.</p>`); }
function help() { modal(`<h2>How to play</h2><p><b>Your town.</b> Tap a villager (or press Q for all of them), then pick a job: 🌾 Farm, 🦌 Hunt, 🪵 Chop, 🪙 Mine, 🙏 Pray or 🔨 Build. The buttons at the bottom left send one more villager to a job. Praying at the temple earns ✦ favor for god powers and myth units.</p><p><b>Build.</b> Open 🔨 Build (or press B), pick a building and tap the ground. Houses give room for troops, Farms give endless food, a Storehouse near trees or a mine saves walking, the Barracks trains Hoplites, Slingers, Axemen and Heroes, and the Mage Hall and Beast Den call myth units and the Titan.</p><p><b>Gods.</b> You start with your god’s first power. Each time you rise to a new age, pick one of two lesser gods: each gives a new power and a lasting blessing. No two players share a god in a match.</p><p><b>Water and ships.</b> Build a Dock on a shore. Fishing Boats catch fish from the schools in the water, War Galleys and Siege Ships fight, and a Transport Ship carries troops: pick the ship and some troops, tap ⚓ Load, sail next to land and tap ⛵ Unload. Rivers can be crossed on foot only where the water is shallow.</p><p><b>Maps.</b> Every battle has a new map with one kind of land, from grassland and forest to desert, jungle, tundra and marsh. Pick one on the menu, or leave it random.</p><p><b>Exploring.</b> The map starts dark except around your town. Your units uncover ground as they walk, your buildings keep a small area around them clear, and ground you explored stays dim when nobody is near. Train a 🏃 Scout at your temple: it runs off and explores by itself. Press 🏃 Scout, then tap the map or minimap to send your scouts somewhere.</p><p><b>Building.</b> You can only place buildings on ground you have uncovered. The outline turns red over hidden ground. Walls go down piece by piece: keep tapping along a line, then press ✕. Walls start as wooden palisades; tap any wall to upgrade all of them to Stone Walls, then Fortified Walls. Archer Towers shoot arrows fast and far.</p><p><b>Upgrades.</b> Tap one of your buildings to see what it trains and its upgrades: tools at the temple, farming at farms, bigger baskets and masonry at the storehouse, weapons and armor at the Barracks, magic at the Mage Hall, beasts at the Beast Den, and arrows at the towers.</p><p><b>Camera.</b> Zoom with ＋ and － (or the + and - keys, the mouse wheel, or a pinch on your phone). 🔒 Hero keeps the camera on your champion. Press C (or the 🔒 button) for 🗺 Free camera: move it with WASD, the stick, or by dragging the map, and tap the minimap to jump there. Press C again to go back to your champion.</p><p><b>The bell.</b> Press 🔔 (or H) when raiders come: villagers run inside and your buildings shoot harder. Press it again to send them back to work.</p><p><b>Your hero.</b> Move with WASD or the stick, attack with the mouse or ⚔, dash with Shift or ➤, special with E or ✸. Your army follows you, or switch to Attack or Defend.</p><p><b>Who beats whom:</b> Slingers beat Hoplites, Hoplites beat Axemen, Axemen beat Slingers. Heroes crush myth units, and myth units crush soldiers.</p><p><b>God powers:</b> pick one (1, 2, 3) then tap the ground. <b>Camera:</b> Z and X turn it, V changes the view, the wheel zooms.</p>`); }
function modal(html, noClose) { $('modal').innerHTML = `<div class="box"><button class="mBack" id="mBack" title="Back (Esc)">← Back</button>${html}${noClose ? '' : '<button class="btn" id="mClose">← Back</button>'}</div>`; $('modal').classList.remove('hidden'); const close = () => { $('modal').classList.add('hidden'); window.speechSynthesis?.cancel?.(); }; $('mBack').onclick = close; if ($('mClose')) $('mClose').onclick = close; $('modal').onclick = (e) => { if (e.target === $('modal')) close(); }; }
let toastT; function toast(t) { $('toast').textContent = t; $('toast').classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => $('toast').classList.remove('on'), 2200); }

// ---------- match ----------
function start() {
  if (G.mission != null) G.chal = null;
  const Mi0 = MISSIONS[G.mission]; const myGod = Mi0 ? (G.prof.campGod || G.god) : G.god; const story = Mi0 && G.mission >= 4; const foeChamps = Object.keys(CHAMPS).filter(k => k !== G.champ), foeGods = PLAYABLE().filter(k => k !== myGod);
  G.net?.close(); G.net = null; G.role = null;
  const seed = G.chal ? G.chal.seed : G.mission != null ? 1000 + G.mission * 17 : (Date.now() % 100000) + 1; const Mi = MISSIONS[G.mission];
  if (G.chal) { begin({ seed, map: { biome: G.chal.biome }, champs: [G.champ, 'aric'], gods: [myGod, G.chal.foeGod === myGod ? foeGods[0] : G.chal.foeGod] }, 0); return; }
  begin({ seed, map: Mi ? Mi.map : G.mapPick || null, champs: [G.champ, foeChamps[Math.floor((G.mission ?? Math.random() * 9) % foeChamps.length)]], gods: [myGod, story ? 'hollow' : foeGods[Math.floor((G.mission ?? Math.random() * 9) % foeGods.length)]] }, 0);
}
function begin(cfg, me) {
  setTimeout(() => { if (!G.W) return; announce('start'); if (G.ai && G.mission == null) setTimeout(() => G.W && vo('foe_start', { force: true }), 2200); }, 900);
  G.groups = {}; G.hist = []; G.histT = 0; G.alert = null; setTimeout(renderGroups, 0);
  if (!cfg.skins && !G.net) cfg.skins = me === 0 ? [mySkin(cfg.champs?.[0]), null] : [null, mySkin(cfg.champs?.[1])];
  if (!G.loaded) return whenLoaded(() => begin(cfg, me), 'heroes, villagers and temples');
  const W = new World(cfg); G.W = W; G.me = me; G.cfg = cfg;
  const M = G.net ? null : MISSIONS[G.mission]; G.mstate = {}; G.mdone = false;
  for (const T of W.teams) T.auto = !(T.id === me || (G.net && G.role === 'host')); // people pick their own villagers' jobs; the computer balances its own
  G.ai = G.net ? null : M ? (M.ai ? new AI(W, 1, M.ai, { passive: M.passive }) : null) : new AI(W, 1, G.chal?.twist.id === 'hard' ? 'hard' : G.ranked ? (G.prof.trophies > 600 ? 'hard' : 'normal') : G.level); TEAMC[0] = LOOKS[G.prof.look]?.color || 0x3aa0ff; if (G.chal && !G.net) { const tw = G.chal.twist.id, me2 = W.teams[me], foe = W.teams[1 - me]; if (tw === 'rich') { foe.gold += 300; foe.wood += 300; foe.food += 300; } if (tw === 'lean') { me2.food = Math.floor(me2.food / 2); me2.wood = Math.floor(me2.wood / 2); } if (tw === 'favor') { me2.favor = foe.favor = 120; } } G.armed = null; G.sel = []; view.selIds = new Set(); G.tame = null; G.stats = { shrines: 0 }; G.acc = 0; G.outEv = []; G.remoteIn = {};
  stopPlacing(); closeBld(); G.hudMode = 'train'; G.hudT = 0; G.mmT = 0; view.setWorld(W, me, G.role !== 'watch'); setView(CAM, VIEWS, CAM.view); if (W.teams[me].god !== G.god && !M) setTimeout(() => toast('Your rival chose ' + GODS[G.god].name + ' first, so you pray to ' + GODS[W.teams[me].god].name + ' this match.'), 1200); show('hud'); buildHud(); if (M) { if (M.setup) M.setup(W, me); if (M.bonus) for (const [k, v] of Object.entries(M.bonus)) W.teams[1 - me][k] += v; if (M.bonusMe) for (const [k, v] of Object.entries(M.bonusMe)) W.teams[me][k] += v; briefing(M); feed(M.brief); } else feed(G.net ? 'Online battle! Build up, lead your army and break their temple.' : 'Tap villagers and give them jobs, build a Barracks and Houses (🔨 Build), then break their temple.'); feed('🗺 ' + (BIOMES[W.biome]?.name || 'Map') + (W.hasWater ? ' with ' + ({ river: 'a river', lakes: 'lakes', both: 'a river and lakes' }[W.waterKind] || 'water') : ''));
}
// every player action goes through here: the guest sends it to the host, everyone else runs it
function act(name, ...args) { if (G.role === 'watch') { toast('You are watching this match.'); return null; } if (G.role === 'guest') { G.net.send({ t: 'cmd', c: name, a: args }); return null; } return G.W[name](G.me, ...args); }
const GUEST_CMDS = new Set(['train', 'ageUp', 'setOrder', 'cast', 'tameResult', 'placeBuild', 'shiftWorker', 'assign', 'ringBell', 'scoutGoal', 'research', 'command', 'stop', 'load', 'unload']);
function onNet(m) {
  if (m.t === 'hello' && G.role === 'host' && !G.W) { const cfg = { skins: [mySkin(G.champ), SKIN_MODELS.has(m.skin) ? m.skin : null], seed: (Date.now() % 100000) + 1, map: G.mapPick || null, champs: [G.champ, CHAMPS[m.champ] ? m.champ : 'aric'], gods: [G.god, GODS[m.god] && !GODS[m.god].enemyOnly && m.god !== G.god ? m.god : PLAYABLE().find(k => k !== G.god)] }; G.net.send({ t: 'start', cfg }); G.net.broadcast?.({ t: 'start', cfg: G.cfg || cfg }); $('modal').classList.add('hidden'); G.ranked = true; begin(cfg, 0); }
  else if (m.t === 'start' && G.role === 'guest' && !G.W) { $('modal').classList.add('hidden'); G.ranked = true; begin(m.cfg, 1); }
  else if (m.t === 'start' && G.role === 'watch' && !G.W) { $('modal').classList.add('hidden'); G.ranked = false; begin(m.cfg, 0); toast('👁 Watching. You see the whole map; nothing you tap changes the match.'); }
  else if (m.t === 'in' && G.role === 'host') G.remoteIn = m;
  else if (m.t === 'cmd' && G.role === 'host' && G.W && GUEST_CMDS.has(m.c)) { const err = G.W[m.c](1, ...(Array.isArray(m.a) ? m.a : [])); if (err && typeof err === 'string') G.net.send({ t: 'err', msg: err }); }
  else if (m.t === 'err') toast(String(m.msg).slice(0, 80));
  else if (m.t === 'snap' && (G.role === 'guest' || G.role === 'watch') && G.W) applySnap(G.W, m);
}
function onNetClose() { const n = G.net; G.net = null; const was = G.role; G.role = null; n?.close(); if (G.W && !G.W.over) { toast('Your rival left the battle.'); G.W.over = { winner: G.me, why: 'left' }; endMatch(true); } else if (!G.W && was && G.screen !== 'result') { $('modal').classList.add('hidden'); toast('The connection closed.'); } }
function online() { G.chal = null;
  modal(`<h2>Play online</h2><p class="small">Battle a real player. Your champion and god go with you.</p>
  <button class="btn gold" id="oQuick">Quick match</button><p class="small">Finds anyone else who is looking right now.</p>
  <button class="btn" id="oMake">Make a room for a friend</button>
  <div class="row"><input id="oCode" maxlength="5" placeholder="CODE" autocapitalize="characters"><button class="btn" id="oJoin">Join</button><button class="btn" id="oWatch">👁 Watch</button></div><p class="small">Friends can watch your match live: give them your room code and they tap Watch.</p><p id="oMsg" class="small"></p>`);
  const msg = (t) => { const el = $('oMsg'); if (el) el.textContent = t; };
  const fresh = () => { G.net?.close(); G.net = new Net('mythfall'); G.net.onmsg = onNet; G.net.onclose = onNetClose; G.net.onwatch = (c) => { if (G.W && G.cfg) G.net.sendTo(c, { t: 'start', cfg: G.cfg }); toast('👁 Someone is watching your match.'); }; return G.net; };
  const joined = () => { G.role = G.net.role; if (G.role === 'guest') { G.net.send({ t: 'hello', champ: G.champ, god: G.god, skin: mySkin(G.champ) }); msg('Connected. Starting…'); } };
  $('oQuick').onclick = async () => { unlockAudio(); msg('Looking for a player…'); try { const r = await fresh().quick(() => { G.role = 'host'; msg('Player found! Starting…'); }, () => msg('Waiting for another player… keep this open.')); if (r === 'guest') joined(); } catch (e) { msg(e.message || 'Could not connect.'); } };
  $('oMake').onclick = async () => { unlockAudio(); const code = newCode(); msg('Making room…'); try { await fresh().host(code, () => { G.role = 'host'; msg('Friend joined! Starting…'); }); msg('Room code: ' + code + '. Send it to your friend and keep this open.'); } catch (e) { msg(e.message || 'Could not make a room.'); } };
  $('oWatch').onclick = async () => { unlockAudio(); const code = ($('oCode').value || '').trim().toUpperCase(); if (code.length < 5) return msg('Codes have 5 letters.'); msg('Connecting to ' + code + '…'); try { await fresh().watch(code); G.role = 'watch'; msg('Connected. The match shows once it starts.'); } catch (e) { msg(e.message || 'Could not watch.'); } };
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
  $('eco').innerHTML = JOBS.map(j => `<button data-j="${j}" title="${JOB_NAME[j]}: send one more villager">${JOB_ICON[j]}<b>0</b><small>${JOB_NAME[j]}</small></button>`).join('') + `<button id="bell" title="Ring the town bell">🔔<small>Bell</small></button><button id="scoutBtn" title="Send your scouts to a spot: press, then tap the map or the minimap">🏃<small>Scout</small></button><button id="idleBtn" title="Pick your idle villagers (.)">💤<b>0</b><small>Idle</small></button><button id="boxBtn" title="Drag a box on the map to pick units (or hold Shift and drag)">▭<small>Select</small></button><button id="armyBtn" title="Pick all your soldiers (A)">⚔<small>Army</small></button>`;
  setText($('goal'), G.mission != null ? '🎯' : ''); $('goal').classList.toggle('hidden', G.mission == null);
  G.powKey = W.powersOf(G.me).join(); $('powers').innerHTML = W.powersOf(G.me).map((k, i) => `<button class="pw" data-p="${k}"><img src="${powerIcon(k)}" alt=""><span>${i + 1}</span><i></i></button>`).join('');
  $('orders').innerHTML = [['follow', 'Follow me'], ['attack', 'Attack'], ['defend', 'Defend']].map(([k, n]) => `<button data-o="${k}">${n}</button>`).join('');
  G.champ = G.W?.teams[G.me]?.champKind || G.champ; $('champPic').src = icon('ch_' + G.champ);
}
$('train').onclick = (e) => {
  if (!G.W) return; const tab = e.target.closest('[data-tab]'); if (tab) { G.hudMode = tab.dataset.tab; stopPlacing(); buildHud(); return; }
  const bb = e.target.closest('[data-b]'); if (bb) { const k = bb.dataset.b, T = G.W.teams[G.me]; if (BUILDS[k].age > T.age) return toast('Needs ' + AGES[BUILDS[k].age - 1].name); if (!G.W.canAfford(G.me, BUILDS[k].cost)) return toast(G.W.short(G.me, BUILDS[k].cost)); G.placing = k; G.ghostAt = null; $('placeBar').classList.remove('hidden'); $('placeOk').classList.toggle('hidden', !matchMedia('(pointer:coarse)').matches); $('placeTxt').textContent = 'Place the ' + BUILDS[k].name + ': ' + (matchMedia('(pointer:coarse)').matches ? 'tap the ground, then Place.' : 'click the ground.'); sfx('click'); return; }
  const b = e.target.closest('[data-k]'); if (!b) return; const err = act('train', b.dataset.k); if (err) toast(err); else sfx('click');
};
$('eco').onclick = (e) => { if (!G.W) return; if (e.target.closest('#idleBtn')) return selectIdle(); if (e.target.closest('#armyBtn')) return selectArmy(); if (e.target.closest('#boxBtn')) { G.boxArm = !G.boxArm; $('boxBtn').classList.toggle('on', G.boxArm); if (G.boxArm) toast('Drag a box on the map around the units you want.'); return; } if (e.target.closest('#bell')) { act('ringBell'); sfx('boom'); return; } if (e.target.closest('#scoutBtn')) { if (!G.W.units.some(u => u.team === G.me && u.kind === 'scout' && !u.dead)) { toast('Train a Scout at your temple first. Scouts explore the map by themselves.'); return; } G.scoutArm = !G.scoutArm; $('scoutBtn').classList.toggle('on', G.scoutArm); if (G.scoutArm) toast('Tap the map or the minimap where your scouts should go.'); return; } const b = e.target.closest('[data-j]'); if (!b) return; const err = act('shiftWorker', b.dataset.j); if (err) toast(err); else { toast('One more villager to ' + JOB_NAME[b.dataset.j]); sfx('click'); } };
// tap villagers to pick them, then give them a job
const mineU = (u) => u && u.team === G.me && !u.dead && !u.champ && !u.inside;
const selUnits = () => G.sel.map(id => G.W.units.find(u => u.id === id)).filter(mineU);
$('selBar').onclick = (e) => { const sv = e.target.closest('[data-save]'); if (sv) { const n = +sv.dataset.save; G.groups ||= {}; G.groups[n] = [...G.sel]; toast('Saved as group ' + n + '. Tap ' + n + ' at the top to pick it again.'); renderGroups(); return; }
  const b = e.target.closest('[data-sj]'); if (b) { const vs = selUnits().filter(u => u.kind === 'gatherer').map(u => u.id); const err = act('assign', vs, b.dataset.sj); if (err) toast(err); else { toast(vs.length + (vs.length > 1 ? ' villagers' : ' villager') + ': ' + JOB_NAME[b.dataset.sj]); sfx('click'); voice('ok'); } return; }
  const id = e.target.closest('button')?.id;
  if (id === 'selAll') selectAll(); else if (id === 'selArmy') selectArmy(); else if (id === 'selIdle') selectIdle(); else if (id === 'selLoad') { const us = selUnits(); const tr = us.find(u => UNITS[u.kind]?.carry); const err = tr && act('load', tr.id, us.filter(u => !u.naval).map(u => u.id)); if (err) toast(err); else { toast('They walk to the shore and climb aboard.'); G.sel = [tr.id]; showSel(); } sfx('click'); } else if (id === 'selUnload') { const tr = selUnits().find(u => UNITS[u.kind]?.carry); const err = tr && act('unload', tr.id); toast(err || 'Everyone is ashore.'); sfx('click'); } else if (id === 'selStop') { act('stop', G.sel); toast('They stop and wait here.'); sfx('click'); } else if (id === 'selX') { clearSel(); sfx('click'); }
};
function clearSel() { G.sel = []; view.selIds = new Set(); renderSel(); }
function showSel() { view.selIds = new Set(G.sel); renderSel(); }
function renderSel() {
  const us = G.W ? selUnits() : []; const v = us.filter(u => u.kind === 'gatherer').length, sh = us.filter(u => u.naval).length, m = us.length - v - sh; const tr = us.find(u => UNITS[u.kind]?.carry); const aboard = tr ? G.W.units.filter(x => x.inside === tr.id && !x.dead).length : 0;
  $('selBar').classList.toggle('hidden', !us.length); if (!us.length) { G.selKey = ''; return; }
  const key = v + ':' + m + ':' + sh + ':' + (tr ? tr.id + '/' + aboard : ''); if (key === G.selKey) return; G.selKey = key;
  const who = [v ? v + (v > 1 ? ' villagers' : ' villager') : '', m ? m + (m > 1 ? ' soldiers' : ' soldier') : '', sh ? sh + (sh > 1 ? ' ships' : ' ship') : ''].filter(Boolean).join(' · ');
  $('selBar').innerHTML = `<b id="selN">${who}</b>` + (v ? JOBS.map(j => `<button data-sj="${j}">${JOB_ICON[j]} ${JOB_NAME[j]}</button>`).join('') + `<button data-sj="build">🔨 Build</button>` : '') + (tr ? `<button id="selLoad" title="Put the other picked units on this ship">⚓ Load${aboard ? ' (' + aboard + '/' + UNITS[tr.kind].carry + ')' : ''}</button><button id="selUnload">⛵ Unload</button>` : '') + `<button id="selStop">🛑 Stop</button>${[1, 2, 3].map(n => `<button data-save="${n}" title="Save this group as ${n}">💾${n}</button>`).join('')}<button id="selX" title="Deselect (Esc)">✕ Deselect</button><small class="selTip">${tr ? 'Pick troops too and tap Load. Sail next to land, then Unload.' : sh && !m && !v ? 'Tap the water to sail, or an enemy to attack.' : m ? 'Tap the map to move them, or an enemy to attack.' : 'Tap a tree, rocks, gold or a farm to put them to work, or the ground to walk there.'}</small>`;
}
function selectAll() { G.sel = G.W.units.filter(u => mineU(u) && u.kind === 'gatherer').map(u => u.id); showSel(); }
function selectIdle() { const idle = G.W.units.filter(u => mineU(u) && u.kind === 'gatherer' && u.job === 'idle' && !u.buildId); if (!idle.length) return toast('No idle villagers.'); G.sel = idle.map(u => u.id); showSel(); const c = idle[0]; if (G.camFree) { view.camT.x = c.x; view.camT.z = c.z; } sfx('click'); }
function selectArmy() { G.sel = G.W.units.filter(u => mineU(u) && u.kind !== 'gatherer' && u.kind !== 'scout').map(u => u.id); if (!G.sel.length) return toast('You have no soldiers yet.'); showSel(); sfx('click'); }
// what did a tap on the map land on?
function pickUnit(p, team) { let best = null, bd = 1e9; for (const u of G.W.units) { if (u.dead || u.inside || (team === 'mine' ? (u.team !== G.me || u.champ) : (u.team === G.me))) continue; if (G.fog && u.team !== G.me && !G.fog.isVis(u.x, u.z)) continue; const d = Math.hypot(u.x - p.x, u.z - p.z) - (u.flying || UNITS[u.kind]?.cls === 'titan' ? 0.8 : 0); if (d < 1.3 && d < bd) { bd = d; best = u; } } return best; }
function pickRes(p) { const W = G.W; const near = (list, r) => list.filter(n => W.amountOf(n) > 0).map(n => [n, Math.hypot(n.x - p.x, n.z - p.z)]).filter(([, d]) => d < r).sort((a, b) => a[1] - b[1])[0]?.[0]; let n;
  if ((n = near(W.groves, 1.6))) return ['wood', n]; if ((n = near(W.mines, 3))) return ['gold', n]; if ((n = near(W.quarries, 3))) return ['stone', n]; if ((n = near(W.berries, 2.5))) return ['food', n]; return null; }
// orders for picked units: villagers work what you tap, soldiers walk there or attack it
function orderAt(p) {
  const us = selUnits(); const vs = us.filter(u => u.kind === 'gatherer').map(u => u.id), ms = us.filter(u => u.kind !== 'gatherer').map(u => u.id); if (!us.length) return false;
  const foe = pickUnit(p, 'foe'); const fb = G.W.builds.find(b => !b.dead && b.team !== G.me && Math.hypot(b.x - p.x, b.z - p.z) < b.r + 0.4 && (!G.fog || G.fog.isExp(b.x, b.z)));
  if (ms.length) { const tgt = foe && foe.team !== 2 || foe?.team === 2 ? foe : null; const err = act('command', ms, p.x, p.z, (tgt || fb)?.id || null); if (err) toast(err); else { view.ring(p.x, p.z, tgt || fb ? 0xff5040 : 0x60ff90, 1.6, 0.6); voice(tgt || fb ? 'attack' : 'move'); } }
  if (vs.length) {
    const own = G.W.builds.find(b => !b.dead && b.team === G.me && Math.hypot(b.x - p.x, b.z - p.z) < b.r + 0.4); const r = pickRes(p); let job = null, bid = null;
    if (own && !own.done) { job = 'build'; bid = own.id; } else if (own && BUILDS[own.kind].farm) { job = 'food'; bid = own.id; } else if (own && own.kind === 'temple') job = 'favor'; else if (foe && foe.prey) job = 'hunt'; else if (r) job = r[0];
    const err = act('assign', vs, job || 'move', p.x, p.z, bid); if (err) toast(err); else { view.ring(p.x, p.z, 0xffe060, 1.2, 0.6); if (job) toast(vs.length + (vs.length > 1 ? ' villagers' : ' villager') + ': ' + JOB_NAME[job]); voice('ok'); }
  }
  sfx('click'); return true;
}
// tap one of your buildings to see what it trains and the upgrades you can research there
function pickBuild(p) { let best = null, bd = 1e9; for (const b of G.W.builds) { if (b.dead || b.team !== G.me) continue; const d = Math.hypot(b.x - p.x, b.z - p.z) - b.r; if (d < 0.5 && d < bd) { bd = d; best = b; } } return best; }
function openBld(b) { G.selB = b.id; G.bldT = 0; G.bldHtml = null; $('bldPanel').classList.remove('hidden'); for (const id of ['train', 'queue', 'acts', 'stick']) $(id).classList.add('bp'); renderBld(); sfx('click'); }
function closeBld() { G.selB = null; $('bldPanel').classList.add('hidden'); for (const id of ['train', 'queue', 'acts', 'stick']) $(id).classList.remove('bp'); if (view.selRing) view.selRing.visible = false; }
function renderBld() {
  const W = G.W, b = W && W.builds.find(x => x.id === G.selB); if (!b || b.dead) { closeBld(); return; } const d = BUILDS[b.kind], T = W.teams[G.me]; const bname = b.kind === 'wall' ? (b.gate ? 'Gate' : ['Wooden Wall', 'Stone Wall', 'Fortified Wall'][wallTier(T) - 1]) : d.name;
  if (view.selRing) { view.selRing.visible = true; view.selRing.position.set(b.x, 0.09, b.z); view.selRing.scale.setScalar(b.r + 0.5); }
  const cost = (c) => Object.entries(c).map(([k, v]) => v + RES_ICON[k]).join(' ');
  const ups = Object.entries(UPGRADES).filter(([, U]) => U.b === b.kind);
  const status = !b.done ? 'Being built ' + Math.round((b.prog || 0) * 100) + '%' : b.res ? 'Researching ' + UPGRADES[b.res.id].name + ' ' + Math.round(b.res.t / UPGRADES[b.res.id].time * 100) + '%' : b.queue.length ? 'Training ' + b.queue.map(k => UNITS[k].name).join(', ') : '';
  let h = `<div class="bh"><span>${bname}</span><i style="width:${Math.round(80 * b.hp / b.maxhp)}px"></i><small>${Math.ceil(b.hp)} / ${b.maxhp} ${status ? '· ' + status : ''}</small><button id="bldX">✕</button></div>`;
  if (d.trains) h += `<div class="lbl">Train</div><div class="brow">` + d.trains.filter(k => unlocked(T, k)).map(k => { const u = UNITS[k], lock = u.age > T.age; return `<button class="tb${lock ? ' lock' : ''}${W.canAfford(G.me, u.cost) ? '' : ' poor'}" data-k="${k}"><img src="${icon('u_' + k)}" alt=""><span>${u.name}</span><small>${cost(u.cost)}</small>${lock ? `<em>${AGES[u.age - 1].name}</em>` : ''}</button>`; }).join('') + `</div>`;
  if (ups.length) h += `<div class="lbl">Upgrades</div><div class="brow">` + ups.map(([id, U]) => { const done = T.ups[id], busy = b.res && b.res.id === id, lock = U.age > T.age || (U.need && !T.ups[U.need]);
    return `<button class="tb${done ? ' done' : busy ? ' busy' : lock ? ' lock' : W.canAfford(G.me, U.cost) ? '' : ' poor'}" data-u="${id}" title="${U.blurb}"><img src="${icon(U.icon)}" alt=""><span>${U.name}</span>${done ? '<b>✓ Done</b>' : busy ? `<b>${Math.round(b.res.t / U.time * 100)}%</b>` : `<small>${cost(U.cost)}</small>`}${!done && lock ? `<em>${U.age > T.age ? AGES[U.age - 1].name : 'Needs ' + UPGRADES[U.need].name}</em>` : ''}</button>`; }).join('') + `</div>`;
  if (b.kind === 'wall' && b.team === G.me) h += `<div class="lbl">${b.gate ? 'Gate: opens for your villagers, troops and scouts, and stays shut to enemies.' : 'Turn this piece into a gate. You can have as many gates as you like.'}</div><div class="brow"><button class="tb" data-gate="1"><img src="${icon('b_wall')}" alt=""><span>${b.gate ? 'Make it a wall' : 'Make a gate'}</span><small>free</small></button></div>`;
  if (!d.trains && !ups.length && b.kind !== 'wall') h += `<div class="lbl">${d.blurb || ''}</div>`;
  if (h !== G.bldHtml) { G.bldHtml = h; $('bldPanel').innerHTML = h; }
}
$('bldPanel').addEventListener('pointerdown', e => { e.stopPropagation(); const W = G.W; if (!W) return; if (e.target.closest('#bldX')) { closeBld(); return; }
  const t = e.target.closest('[data-k]'); if (t) { const err = act('train', t.dataset.k); if (err) toast(err); else sfx('click'); G.bldHtml = null; renderBld(); return; }
  if (e.target.closest('[data-gate]')) { const err = act('toggleGate', G.selB); if (err) toast(err); else { sfx('click'); toast(W.builds.find(x => x.id === G.selB)?.gate ? 'Gate made. It opens for your side only.' : 'Back to a solid wall.'); } G.bldHtml = null; renderBld(); return; }
  const u = e.target.closest('[data-u]'); if (u) { const U = UPGRADES[u.dataset.u]; if (W.teams[G.me].ups[u.dataset.u]) { toast(U.name + ': ' + U.blurb); return; } const err = act('research', G.selB, u.dataset.u); if (err) toast(err); else { toast('Researching ' + U.name + ': ' + U.blurb); sfx('coin'); } G.bldHtml = null; renderBld(); } });
function stopPlacing() { G.placing = null; G.ghostAt = null; view.ghost(null); $('placeBar').classList.add('hidden'); }
// buildings go only on ground you have uncovered: the whole footprint must have been seen
function hidden(kind, x, z) { const F = view.fog; if (!F) return false; const r = BUILDS[kind].r; for (let i = 0; i <= 8; i++) { const a = i * Math.PI / 4, rr = i === 8 ? 0 : r; if (!F.isExp(x + Math.cos(a) * rr, z + Math.sin(a) * rr)) return true; } return false; }
function tryPlace(x, z) { if (hidden(G.placing, x, z)) { toast('You can only build on ground you have uncovered. Explore there first.'); sfx('hit'); return false; } const err = act('placeBuild', G.placing, x, z); if (err) { toast(err); sfx('hit'); return false; } sfx('coin'); if (G.placing === 'wall') { toast('Wall piece placed. Tap next to it for the next piece, or ✕ when done.'); return true; } feed('Villagers are on their way to build it.'); stopPlacing(); return true; }
$('placeOk').onclick = () => { if (G.placing && G.ghostAt) tryPlace(G.ghostAt.x, G.ghostAt.z); };
$('placeX').onclick = () => stopPlacing();
// god powers: tap a power then tap the ground, or press a power and drag it straight onto the spot you want; a ring shows the area
const POW_COL = { bolt: 0xbfe0ff, gale: 0xe0f4ff, tempest: 0x8fb0ff, pack: 0x7adf6a, vines: 0x5aa040, stampede: 0xd0a070, mend: 0x80ff90, flare: 0xffa040, rebirth: 0xffe080, tide: 0x7ad8ff, whirl: 0x40c0ff, kraken: 0x3080c0, plague: 0x90c040, shadows: 0x8040c0, eclipse: 0x6030a0 };
let aimDrag = null;
const aimAt = (x, y) => { const p = G.armed && view.pick(x, y); if (!p) { view.hideAim(); return null; } view.showAim(p.x, p.z, POWERS[G.armed]?.r || 2, POW_COL[G.armed] || 0xffffff); return p; };
const castAt = (p) => { const err = act('cast', G.armed, p.x, p.z); if (err) toast(err); else sfx('spell'); G.armed = null; view.hideAim(); };
$('powers').addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-p]'); if (!b) return; e.preventDefault(); const k = b.dataset.p; if (G.armed === k) { G.armed = null; view.hideAim(); return; } armPower(k); if (G.armed === k) aimDrag = { id: e.pointerId, from: 'btn', sx: e.clientX, sy: e.clientY, moved: false }; });
addEventListener('pointermove', (e) => { if (aimDrag && e.pointerId === aimDrag.id) { if (Math.hypot(e.clientX - aimDrag.sx, e.clientY - aimDrag.sy) > 18) aimDrag.moved = true; if (aimDrag.moved || aimDrag.from === 'map') aimDrag.p = aimAt(e.clientX, e.clientY); } else if (G.armed && e.pointerType === 'mouse' && e.target === canvas) aimAt(e.clientX, e.clientY); });
addEventListener('pointerup', (e) => { if (!aimDrag || e.pointerId !== aimDrag.id) return; const d = aimDrag; aimDrag = null; if (!G.armed) return view.hideAim(); if (d.from === 'btn' && !d.moved) { toast(POWERS[G.armed].name + ': drag onto the ground, or tap where to cast'); return; } const p = view.pick(e.clientX, e.clientY) || d.p; if (p && e.target === canvas || (p && d.from === 'map')) castAt(p); else view.hideAim(); });
addEventListener('pointercancel', (e) => { if (aimDrag && e.pointerId === aimDrag.id) { aimDrag = null; view.hideAim(); } });
$('orders').onclick = (e) => { const b = e.target.closest('[data-o]'); if (b) { act('setOrder', b.dataset.o); sfx('click'); } };
$('ageBtn').onclick = () => { const W = G.W; if (!W) return; const T = W.teams[G.me], A = AGES[T.age]; if (!A || T.ageT > 0) return toast(T.ageT > 0 ? 'Already rising to the next age' : 'You are at the top age');
  const opts = [...new Set(GODS[T.god].minors?.[T.age - 1] || [])]; const card = (m) => { const d = MINORS[m], P = POWERS[d.power]; return `<button class="card godPick" data-mg="${m}"><img src="${powerIcon(d.power)}" alt=""><b>${d.name}</b><i>${d.title}</i><small>Power: ${P.name}. ${P.blurb}<br>Blessing: ${d.perkText}</small></button>`; };
  const cost = Object.entries(A.cost).map(([k, v]) => RES_ICON[k] + ' ' + v).join(' · ');
  modal(`<h2>Rise to the ${A.name}</h2><p class="small">Cost: ${cost}. Pick the lesser god who will answer you. You get their power and their blessing when the new age begins.</p><div class="cards">${opts.map(card).join('')}</div>`);
  $('modal').querySelectorAll('[data-mg]').forEach(b => b.onclick = () => { const err = act('ageUp', b.dataset.mg); if (err) { toast(err); return; } $('modal').classList.add('hidden'); sfx('click'); feed('⏳ ' + A.name + ' with ' + MINORS[b.dataset.mg].name + ', ' + MINORS[b.dataset.mg].title); }); };
$('quit').onclick = () => pauseMenu();
function pauseMenu() { if (!G.W || G.screen !== 'hud') return; modal(`<h2>Paused</h2><div class="col"><button class="btn gold" id="pResume">▶ Back to the battle</button><button class="btn" id="pHelp">How to play</button><div class="row">${['sound', 'music', 'voice', 'tts'].map(k => `<button class="btn" data-snd="${k}">${{ sound: '🔊 Sound', music: '🎵 Music', voice: '🗣 Voices', tts: '📖 Read story aloud' }[k]}: ${audioSettings[k] ? 'On' : 'Off'}</button>`).join('')}</div><button class="btn" id="pQuit">🏳 Leave the battle${G.ranked ? '<small>Counts as a loss</small>' : ''}</button></div>`, true); $('pResume').onclick = () => { $('modal').classList.add('hidden'); }; $('pHelp').onclick = () => help(); $('modal').querySelectorAll('[data-snd]').forEach(bt => bt.onclick = () => { const k = bt.dataset.snd; audioSettings[k] = !audioSettings[k]; saveAudio(); pauseMenu(); }); $('pQuit').onclick = () => { $('modal').classList.add('hidden'); endMatch(false); }; }
function armPower(k) { const W = G.W, T = W.teams[G.me], d = POWERS[k]; if (d.age > T.age) return toast('Needs ' + AGES[d.age - 1].name); if ((T.cds[k] || 0) > 0) return toast('Recharging'); if (T.favor < d.favor) return toast('Needs ' + d.favor + ' favor'); G.armed = G.armed === k ? null : k; if (G.armed) toast(d.name + ': tap the ground to cast'); }
function feed(t) { const d = document.createElement('div'); d.textContent = t; $('feed').prepend(d); setTimeout(() => d.remove(), 6000); while ($('feed').children.length > 4) $('feed').lastChild.remove(); }

// input: keyboard, mouse, touch stick and buttons
// Esc (or the back button) undoes one thing at a time: a menu, placing, an armed power, a building panel, then your picked units
function backOut() { if (!$('modal').classList.contains('hidden')) { $('modal').classList.add('hidden'); return; } if (G.placing) { stopPlacing(); return; } if (G.armed || G.scoutArm || G.boxArm) { G.armed = null; G.scoutArm = false; G.boxArm = false; $('scoutBtn')?.classList.remove('on'); $('boxBtn')?.classList.remove('on'); return; } if (G.selB) { closeBld(); return; } if (G.sel.length) { clearSel(); return; } pauseMenu(); }
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (k === 'escape' && G.screen !== 'hud' && !$('modal').classList.contains('hidden')) { $('modal').classList.add('hidden'); return; } G.keys.add(k); if (!G.W || G.screen !== 'hud') return; if (['1', '2', '3'].includes(k)) { const pk = G.W.powersOf(G.me)[+k - 1]; if (pk) armPower(pk); } if (k === 't') tameStart(); if (k === 'escape') backOut(); if (k === '.') selectIdle(); if (k === 'b') { G.hudMode = G.hudMode === 'build' ? 'train' : 'build'; buildHud(); } if (k === 'h') act('ringBell'); if (k === 'q') selectAll(); if (k === ' ') e.preventDefault(); if (k === 'z') camUI.act('l'); if (k === 'x') camUI.act('r'); if (k === 'v') camUI.act('v'); if (k === 'c') toggleCam(); if (k === '=' || k === '+') zoom(CAM, -1); if (k === '-' || k === '_') zoom(CAM, 1); });
addEventListener('keyup', e => G.keys.delete(e.key.toLowerCase()));
let turnDrag = null;
canvas.addEventListener('pointermove', e => { if (turnDrag && e.pointerId === turnDrag.id) { view.camT.yaw -= (e.clientX - turnDrag.x) * 0.008; turnDrag.x = e.clientX; } if (G.placing && e.pointerType === 'mouse') G.ghostAt = view.pick(e.clientX, e.clientY); });
const endTurn = e => { if (turnDrag && e.pointerId === turnDrag.id) turnDrag = null; }; canvas.addEventListener('pointerup', endTurn); canvas.addEventListener('pointercancel', endTurn);
canvas.addEventListener('contextmenu', e => e.preventDefault());
function tapAt(e) {
  if (!G.W || G.screen !== 'hud') return; unlockAudio(); const p = view.pick(e.clientX, e.clientY); if (!p) return;
  if (G.placing) { if (e.pointerType === 'mouse') tryPlace(p.x, p.z); else { G.ghostAt = p; } return; }
  const v = !G.armed && !G.scoutArm ? pickUnit(p, 'mine') : null; if (v && G.lastTap && G.lastTap.kind === v.kind && performance.now() - G.lastTap.t < 380) { G.sel = G.W.units.filter(u => mineU(u) && u.kind === v.kind && !u.inside).map(u => u.id); G.lastTap = null; showSel(); sfx('click'); toast('All ' + G.sel.length + ' ' + (UNITS[v.kind]?.name || CHAMPS[v.kind]?.name || '') + (G.sel.length > 1 ? 's' : '') + ' picked.'); return; } if (v) G.lastTap = { kind: v.kind, t: performance.now() };
  if (v) { const i = G.sel.indexOf(v.id); if (e.shiftKey || G.sel.length && selUnits().every(u => (u.kind === 'gatherer') === (v.kind === 'gatherer'))) { if (i >= 0) G.sel.splice(i, 1); else G.sel.push(v.id); } else G.sel = [v.id]; showSel(); sfx('click'); voice('select', v.kind); return; }
  if (!G.armed && !G.scoutArm && G.sel.length && orderAt(p)) return;
  if (!G.armed && !G.scoutArm) { const bb = pickBuild(p); if (bb) { openBld(bb); return; } }
  if (G.scoutArm) { G.scoutArm = false; $('scoutBtn')?.classList.remove('on'); const err = act('scoutGoal', p.x, p.z); if (err) toast(err); else { toast('Scouts are on their way.'); sfx('click'); view.ring(p.x, p.z, 0xffe060, 2, 0.8); } return; }
  if (G.armed) { if (e.pointerType === 'mouse') castAt(p); else { aimDrag = { id: e.pointerId, from: 'map', sx: e.clientX, sy: e.clientY, moved: true, p }; aimAt(e.clientX, e.clientY); } return; } // on a phone the ring follows your finger and the power lands where you lift it
  if (e.pointerType === 'mouse') { const c = G.W.teams[G.me].champ; if (c && !c.dead) { const dx = p.x - c.x, dz = p.z - c.z, l = Math.hypot(dx, dz) || 1; c.fx = dx / l; c.fz = dz / l; } G.btn.attack = 0.15; }
}
let panDrag = null;
canvas.addEventListener('pointerdown', e => {
  if (pinch) return;
  if (e.pointerType === 'mouse' && (e.button === 2 || e.button === 1)) { turnDrag = { id: e.pointerId, x: e.clientX }; canvas.setPointerCapture(e.pointerId); return; }
  if (!G.W || G.screen !== 'hud') return;
  const box = !G.placing && !G.armed && !G.scoutArm && (G.boxArm || (e.pointerType === 'mouse' && e.button === 0));
  if (box || (G.camFree && !G.placing) || (e.pointerType === 'mouse' && e.button === 1)) { panDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false, box, p: view.pick(e.clientX, e.clientY), e }; canvas.setPointerCapture(e.pointerId); return; }
  tapAt(e);
});
canvas.addEventListener('pointermove', e => { G.mouse = e.pointerType === 'mouse' ? [e.clientX, e.clientY] : null; if (!panDrag || e.pointerId !== panDrag.id) return; if (!panDrag.moved && Math.hypot(e.clientX - panDrag.x, e.clientY - panDrag.y) < 8) return; panDrag.moved = true;
  if (panDrag.box) { const b = $('selBox'), x0 = Math.min(panDrag.x, e.clientX), y0 = Math.min(panDrag.y, e.clientY); b.style.cssText = `display:block;left:${x0}px;top:${y0}px;width:${Math.abs(e.clientX - panDrag.x)}px;height:${Math.abs(e.clientY - panDrag.y)}px`; panDrag.x1 = e.clientX; panDrag.y1 = e.clientY; return; }
  const p = view.pick(e.clientX, e.clientY); if (p && panDrag.p && G.W) { view.camT.x = view.camC.x = Math.max(0, Math.min(G.W.W, view.camT.x + panDrag.p.x - p.x)); view.camT.z = view.camC.z = Math.max(0, Math.min(G.W.H, view.camT.z + panDrag.p.z - p.z)); } });
const endPan = e => { if (!panDrag || e.pointerId !== panDrag.id) return; const d = panDrag; panDrag = null; $('selBox').style.display = 'none'; if (d.box && d.moved && e.type === 'pointerup') return boxSelect(d.x, d.y, d.x1, d.y1, e.shiftKey); if (!d.moved && e.type === 'pointerup') tapAt(d.e); };
// pick every unit of yours inside a dragged box
function boxSelect(x0, y0, x1, y1, add) { const r = canvas.getBoundingClientRect(), v = new view.cam.position.constructor(); const [ax, bx] = [Math.min(x0, x1), Math.max(x0, x1)], [ay, by] = [Math.min(y0, y1), Math.max(y0, y1)]; const got = [];
  for (const u of G.W.units) { if (!mineU(u)) continue; v.set(u.x, 0.6, u.z).project(view.cam); const sx = r.left + (v.x + 1) / 2 * r.width, sy = r.top + (1 - v.y) / 2 * r.height; if (sx >= ax && sx <= bx && sy >= ay && sy <= by) got.push(u); }
  const soldiers = got.filter(u => u.kind !== 'gatherer'); const pick = (soldiers.length && got.length > soldiers.length && !add ? got : got).map(u => u.id);
  G.sel = add ? [...new Set([...G.sel, ...pick])] : pick; G.boxArm = false; $('boxBtn')?.classList.remove('on'); showSel(); if (pick.length) { sfx('click'); voice('select', got[0].kind); } else toast('No units of yours in that box.'); }
canvas.addEventListener('pointerup', endPan); canvas.addEventListener('pointercancel', endPan);
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(CAM, Math.sign(e.deltaY), 1.12); }, { passive: false });
// two fingers on the map: pinch to zoom, twist to turn the camera
const tps = new Map(); let pinch = null;
canvas.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') return; if (e.isPrimary) { tps.clear(); pinch = null; } tps.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (tps.size === 2 && aimDrag && aimDrag.from === 'map') { aimDrag = null; view.hideAim(); } if (tps.size === 2) { panDrag = null; pinch = { d: null, ang: null }; } }, true);
canvas.addEventListener('pointermove', e => { if (!tps.has(e.pointerId)) return; tps.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (!pinch || tps.size !== 2) return; const [a, b] = [...tps.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y), ang = Math.atan2(b.y - a.y, b.x - a.x);
  if (pinch.d) { const [lo, hi] = CAM.zoom; const r = pinch.d / Math.max(10, d); if (pinch.zm) view.camT.dist = Math.max(lo, Math.min(hi, view.camT.dist * r)); else if (Math.abs(Math.log(pinch.zr = (pinch.zr || 1) * r)) > 0.06) pinch.zm = true; } if (pinch.ang != null) { let da = ang - pinch.ang; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2; if (pinch.rot) view.camT.yaw += da; else if (Math.abs(pinch.tw = (pinch.tw || 0) + da) > 0.17) pinch.rot = true; } pinch.d = d; pinch.ang = ang; }, true);
const endTouch = e => { tps.delete(e.pointerId); if (tps.size < 2) pinch = null; }; canvas.addEventListener('pointerup', endTouch, true); canvas.addEventListener('pointercancel', endTouch, true); canvas.addEventListener('lostpointercapture', endTouch, true); window.addEventListener('blur', () => { tps.clear(); pinch = null; });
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

// louder when it happens near where you are looking
const nearVol = (x, z) => { if (x == null) return 1; const d = Math.hypot(x - view.camT.x, z - view.camT.z); return d > 45 ? 0 : Math.min(1, 1.15 - d / 40); };
const POWER_SFX = { bolt: 'zap', tempest: 'zap', gale: 'spell', pack: 'roar', vines: 'spell', stampede: 'slam', mend: 'holy', flare: 'boom', rebirth: 'holy' };
function handleEvents() {
  const W = G.W;
  for (const e of W.events) {
    view.onEvent(e);
    switch (e.type) {
      case 'hit': { if (e.team === G.me && e.by !== G.me && (!G.alert || W.time - G.alert.t > 12)) { const vis = nearVol(e.x, e.z) > 0.3; if (!vis) { G.alert = { x: e.x, z: e.z, t: W.time }; showAlert(); } } const v = nearVol(e.x, e.z); if (v > 0.05) { sfx(e.b ? 'crash' : 'hit', v * (e.b ? 0.5 : 1)); G.fightT = 5; } break; }
      case 'shot': { const v = nearVol(e.x1, e.z1); if (v > 0.05) sfx(e.k === 'arrow' ? 'arrow' : 'shoot', v); break; }
      case 'strike': sfx('zap', nearVol(e.x, e.z) * 0.7 + 0.3); break;
      case 'ability': sfx('slam', nearVol(e.x, e.z)); break;
      case 'dash': sfx('dash', 0.6); break;
      case 'heal': sfx('holy', nearVol(e.x, e.z) * 0.5); break;
      case 'spawn': { const u = W.units.find(x => x.id === e.id); if (u && u.team === G.me && W.time > 1 && !u.champ) { sfx('spawn'); if (UNITS[u.kind]?.cls === 'myth' || u.kind === 'titan') sfx('roar'); } break; }
      case 'idle': if (e.team === G.me && W.time - (G.idleT || -99) > 20) { G.idleT = W.time; voice('idle'); feed('💤 A villager is idle. Press 💤 Idle to find them.'); } break;
      case 'researched': if (e.team === G.me) { sfx('level'); feed('Researched ' + (UPGRADES[e.id]?.name || 'an upgrade') + '.'); } break;
      case 'revive': if (e.team === G.me) sfx('revive'); break;
      case 'shrine': if (e.own === G.me) { G.stats.shrines++; feed('You hold a shrine. Favor flows in.'); sfx('coin'); } else if (e.own === 1 - G.me) feed('The enemy took a shrine.'); break;
      case 'minor': { const d = MINORS[e.m]; if (d) { feed((e.team === G.me ? '✦ ' + d.name + ' blesses you: ' + d.perkText + ' New power: ' : 'The enemy now has ' + d.name + '’s power: ') + POWERS[d.power].name); if (e.team === G.me) toast(d.name + ' answers: ' + POWERS[d.power].name); } break; }
      case 'age': feed(e.team === G.me ? 'You reached the ' + AGES[e.age - 1].name + '!' : 'The enemy reached the ' + AGES[e.age - 1].name + '.'); if (e.team === G.me) { sfx('holy'); announce('age'); } break;
      case 'level': if (e.team === G.me) { const H = CHAMPS[G.W.teams[G.me].champKind]; const up = e.lvl === 4 ? ' II' : e.lvl === 7 ? ' III' : ''; feed('Your hero reached level ' + e.lvl + '.' + (up ? ' ' + H.abilityName + up + ' unlocked: stronger and wider.' : '')); if (up) toast(H.abilityName + up + '!'); sfx('win'); } break;
      case 'death': { const v = nearVol(e.x, e.z); if (v > 0.1) sfx('die', v * 0.8); } if (e.champ) { const mine = W.units.find(u => u.id === e.id)?.team === G.me; feed(mine ? 'Your champion fell. Back soon.' : 'Enemy champion defeated!'); sfx(mine ? 'hit' : 'level'); } break;
      case 'power': sfx(POWER_SFX[e.key] || 'spell', 0.4 + nearVol(e.x, e.z) * 0.6); if (e.team === G.me) vo({ bolt: 'cast_bolt', tempest: 'cast_bolt', flare: 'cast_fire', eclipse: 'cast_curse', plague: 'cast_curse', shadows: 'cast_curse', mend: 'cast_heal', rebirth: 'cast_heal', gale: 'cast_wind', whirl: 'cast_wind', tide: 'cast_water', kraken: 'cast_water' }[e.key] || 'cast_bolt', { force: true }); if (e.team !== G.me) { feed('The enemy god casts ' + POWERS[e.key].name + '!'); say('The enemy calls on ' + POWERS[e.key].name + '!', 'narrator'); } break;
      case 'daynight': feed(e.night ? '🌙 Night falls. Everyone sees less far, and Morrak\'s side hits harder.' : '☀️ Dawn breaks.'); break;
      case 'weather': if (e.k === 'clear') feed('☀️ The skies clear.'); else { const w0 = WEATHER[e.k]; toast(w0.icon + ' ' + w0.name + (w0.text ? ': ' + w0.text : '')); } break;
      case 'relicPick': if (e.team === G.me) { toast('📦 Your hero picked up the ' + RELICS[e.kind].name + '. Carry it to your temple.'); sfx('coin'); } else feed('The enemy hero has a relic.'); break;
      case 'relicDrop': feed('A relic was dropped.'); break;
      case 'relic': if (e.team === G.me) { toast('📦 ' + RELICS[e.kind].name + ' is home: ' + RELICS[e.kind].text); sfx('win'); } else feed('The enemy brought a relic home.'); break;
      case 'wonder': if (e.team === G.me) { toast('🏛 Your Wonder stands! Keep it standing for 3 minutes to win.'); sfx('win'); } else { toast('🏛 The enemy finished a Wonder! Destroy it within 3 minutes or you lose.'); sfx('horn'); announce('hurry'); } break;
      case 'duel': toast('⚡ The gods clash! The two avatars are fighting.'); sfx('horn'); break;
      case 'counter': if (e.team !== G.me) { toast('⚔ The enemy is striking back!'); sfx('horn'); if (G.ai) vo('foe_charge', { force: true }); } break;
      case 'shoreRaid': if (e.team !== G.me) { toast('⚓ Enemy troops are landing on your shore!'); sfx('horn'); G.alertAt = { x: e.x, z: e.z, t: W.time }; } break;
      case 'tamed': if (e.team === G.me) { toast('Tamed! It fights for you now.'); sfx('win'); } else feed('The enemy tamed a wild beast.'); break;
      case 'tameFail': if (e.team === G.me) { toast('It broke free and it is angry!'); sfx('hit'); } break;
      case 'wreck': { sfx('crash'); const b = W.builds.find(x => x.id === e.id); feed(e.kind === 'temple' ? 'A temple falls!' : (b && b.team === G.me ? 'Your ' : 'An enemy ') + (BUILDS[e.kind]?.name || 'building') + ' was destroyed.'); sfx('boom'); break; }
      case 'bell': if (e.team === G.me) feed(e.on ? '🔔 The bell rings! Villagers run inside, and your buildings shoot harder.' : 'All clear. Villagers go back to work.'); break;
      case 'built': if (e.team === G.me) { feed('Your ' + BUILDS[e.kind].name + ' is built.'); sfx('built'); if (e.kind !== 'wall') voice('built'); if (G.hudMode === 'train') buildHud(); } break;
      case 'swing': { const u = W.units.find(x => x.id === e.id); const v = u ? nearVol(u.x, u.z) : 0; if (v > 0.1) sfx('swing', v * 0.7); } break;
      case 'coin': if (e.team === G.me && Math.random() < 0.2) sfx('coin'); break;
      case 'over': { const w0 = G.W; if (w0 && !w0.endQueued) { w0.endQueued = true; setTimeout(() => { if (G.W === w0) endMatch(e.winner === G.me); }, 1800); } break; }
    }
  }
  W.events.length = 0;
}
function setText(el, t) { if (el._t !== t) { el._t = t; el.innerHTML = t; } } // only touch the page when something changed
function updateHud() {
  const W = G.W, T = W.teams[G.me], E = W.teams[1 - G.me];
  if (G.placing) { const a = G.ghostAt; if (a) view.ghost(G.placing, a.x, a.z, !W.spotOk(G.me, G.placing, a.x, a.z) && !hidden(G.placing, a.x, a.z)); else view.ghost(null); }
  G.hudT = (G.hudT || 0) - 1; if (G.hudT > 0) return; G.hudT = 5; // about 12 times a second
  if (G.selB) renderBld();
  { // a horn and a warning when the enemy hits your town or villagers out of sight
    const hurt = W.builds.find(b => b.team === G.me && !b.dead && b.hitT > 0) || W.units.find(u => u.team === G.me && !u.dead && u.hitT > 0 && (u.kind === 'gatherer' || u.champ));
    if (hurt && W.time - (G.alertT || -99) > 25 && W.near(hurt.x, hurt.z, 10).some(v => !v.dead && v.team === 1 - G.me)) { G.alertT = W.time; sfx('horn'); voice('underAttack'); feed('⚠ You are under attack!'); view.ring(hurt.x, hurt.z, 0xff4030, 4, 1.5); G.ping = { x: hurt.x, z: hurt.z, t: 4 }; }
    // chopping and mining you can hear near the camera
    const worker = W.units.find(u => u.team === G.me && !u.dead && u.kind === 'gatherer' && u.node && u.atkAnim > 0.25 && nearVol(u.x, u.z) > 0.5); if (worker && Math.random() < 0.35) sfx(worker.node.wood != null ? 'chop' : worker.node.gold != null || worker.node.stone != null ? 'mine' : 'click', 0.5 * nearVol(worker.x, worker.z));
  }
  setText($('res'), `<span>🪙 ${T.gold | 0}</span><span>🪵 ${T.wood | 0}</span><span>🪨 ${T.stone | 0}</span><span>🌾 ${T.food | 0}</span><span>✦ ${T.favor | 0}</span><span>👥 ${W.pop(G.me)}/${W.popCap(G.me)}</span>`);
  const jobs = { food: 0, hunt: 0, wood: 0, gold: 0, stone: 0, favor: 0 }; let builders = 0; for (const u of W.units) if (u.team === G.me && !u.dead && u.kind === 'gatherer') { if (u.buildId || u.building) builders++; else if (jobs[u.job] != null) jobs[u.job]++; }
  $('bell').classList.toggle('on', !!T.bell); if (G.sel.length) { const n = G.sel.length; G.sel = G.sel.filter(id => mineU(W.units.find(u => u.id === id))); if (G.sel.length !== n) showSel(); } const idleN = W.units.filter(u => u.team === G.me && !u.dead && u.kind === 'gatherer' && u.job === 'idle' && !u.buildId && !u.inside).length; setText($('idleBtn').querySelector('b'), String(idleN)); $('idleBtn').classList.toggle('on', idleN > 0);
  for (const b of $('eco').querySelectorAll('[data-j]')) setText(b.querySelector('b'), String(jobs[b.dataset.j]));
  const next = AGES[T.age]; $('ageBtn').innerHTML = T.ageT > 0 ? `Rising… ${Math.ceil(T.ageT)}s` : next ? `${AGES[T.age - 1].name}<small>Next: ${next.cost.gold}🪙 ${next.cost.favor}✦</small>` : AGES[T.age - 1].name;
  const left = Math.max(0, MATCH_TIME - W.time); $('timer').textContent = (W.isNight?.() ? '🌙 ' : '☀️ ') + (W.weather && W.weather.k !== 'clear' ? WEATHER[W.weather.k].icon + ' ' : '') + Math.floor(left / 60) + ':' + String(Math.floor(left % 60)).padStart(2, '0') + (() => { const wb = W.builds.find(b => b.kind === 'wonder' && !b.dead && b.done); if (!wb) return ''; const l = Math.max(0, 180 - (wb.wt || 0)); return ` · ${wb.team === G.me ? 'Your' : 'Enemy'} Wonder ${Math.floor(l / 60)}:${String(Math.floor(l % 60)).padStart(2, '0')}`; })();
  $('score').innerHTML = `<div><b style="color:#7cc4ff">Your temple</b><i style="width:${T.temple.hp / T.temple.maxhp * 100}%;background:#3aa0ff"></i></div><div><b style="color:#ff8a7a">Enemy temple</b><i style="width:${E.temple.hp / E.temple.maxhp * 100}%;background:#ff4a3a"></i></div>`;
  for (const b of $('train').querySelectorAll('[data-k]')) { const k = b.dataset.k, d = UNITS[k]; const where = W.trainerFor(G.me, k); b.classList.toggle('lock', d.age > T.age || !where); b.style.display = (d.naval && !W.builds.some(x => x.team === G.me && x.kind === 'dock' && !x.dead)) || !unlocked(T, k) ? 'none' : ''; b.classList.toggle('poor', !W.canAfford(G.me, d.cost)); setText(b.querySelector('em'), !where ? 'Needs ' + (Object.values(BUILDS).find(x => x.trains?.includes(k))?.name || '') : d.age > T.age ? AGES[d.age - 1].name : ''); }
  for (const b of $('train').querySelectorAll('[data-b]')) { const d = BUILDS[b.dataset.b]; b.classList.toggle('lock', d.age > T.age); b.classList.toggle('poor', !W.canAfford(G.me, d.cost)); b.classList.toggle('on', G.placing === b.dataset.b); setText(b.querySelector('em'), d.age > T.age ? AGES[d.age - 1].name : ''); }
  const q = []; for (const b of W.builds) if (b.team === G.me && !b.dead && b.queue.length) q.push(...b.queue.map(k => UNITS[k].name)); const building = W.builds.filter(b => b.team === G.me && !b.dead && !b.done).length;
  setText($('queue'), (q.length ? 'Training: ' + q.join(', ') : '') + (building ? (q.length ? ' · ' : '') + 'Building ' + building + (builders ? ' (' + builders + ' villagers)' : ' (waiting for villagers)') : ''));
  if (W.powersOf(G.me).join() !== G.powKey) { G.powKey = W.powersOf(G.me).join(); $('powers').innerHTML = W.powersOf(G.me).map((k, i) => `<button class="pw" data-p="${k}"><img src="${powerIcon(k)}" alt=""><span>${i + 1}</span><i></i></button>`).join(''); }
  for (const b of $('powers').children) { const k = b.dataset.p, d = POWERS[k]; const cd = T.cds[k] || 0; b.classList.toggle('lock', d.age > T.age || T.favor < d.favor); b.classList.toggle('armed', G.armed === k); b.querySelector('i').style.height = (cd / d.cd * 100) + '%'; }
  for (const b of $('orders').children) b.classList.toggle('on', T.order === b.dataset.o);
  const c = T.champ; $('champInfo').innerHTML = c.dead ? `Back in ${Math.ceil(T.champRespawn)}s` : `Lv ${c.lvl} · ${CHAMPS[c.kind].name}<i style="width:${c.hp / c.maxhp * 100}%"></i>`;
  $('bAb').classList.toggle('cd', c.abCd > 0); $('bDash').classList.toggle('cd', c.dashCd > 0);
  const near = W.tryTame(G.me); $('bTame').classList.toggle('glow', !!near && !c.dead);
  G.mmT = (G.mmT || 0) - 1; if (G.mmT <= 0) { G.mmT = 3; minimap(); }
}
function minimap() { const W = G.W, cv = $('mini'), x = cv.getContext('2d'); const ME = '#' + (TEAMC[0] >>> 0).toString(16).padStart(6, '0'); const sx = cv.width / W.W, sz = cv.height / W.H; const F = view.fog; const exp = (o) => !F || F.isExp(o.x, o.z), vis = (o) => !F || F.isVis(o.x, o.z);
  x.fillStyle = '#2d4a22'; x.fillRect(0, 0, cv.width, cv.height);
  if (F) { // ground you haven't explored is black, ground you can't see right now is dim
    const step = 2; for (let zz = 0; zz < W.H; zz += step) for (let xx = 0; xx < W.W; xx += step) { const c = { x: xx + 1, z: zz + 1 }; if (!F.isExp(c.x, c.z)) { x.fillStyle = '#000'; x.fillRect(xx * sx, zz * sz, step * sx + 1, step * sz + 1); } else if (!F.isVis(c.x, c.z)) { x.fillStyle = 'rgba(0,0,0,0.45)'; x.fillRect(xx * sx, zz * sz, step * sx + 1, step * sz + 1); } } }
  for (const m of W.mines) if (m.gold > 0 && exp(m)) { x.fillStyle = '#ffd23a'; x.fillRect(m.x * sx - 2, m.z * sz - 2, 4, 4); }
  for (const s of W.shrines) { const px = s.x * sx, pz = s.z * sz, k = 5 + Math.sin(W.time * 4); x.fillStyle = '#ffd23a'; x.beginPath(); x.moveTo(px, pz - k); x.lineTo(px + k, pz); x.lineTo(px, pz + k); x.lineTo(px - k, pz); x.closePath(); x.fill(); x.lineWidth = 2; x.strokeStyle = s.own < 0 ? '#fff' : s.own === G.me ? ME : '#ff4a3a'; x.stroke(); x.lineWidth = 1; } for (const r of W.relics || []) { if (r.home >= 0) continue; const car = r.carrier != null && W.units.find(u => u.id === r.carrier); if (view.fog && !(car ? car.team === G.me || view.fog.isVis(r.x, r.z) : view.fog.isExp(r.x, r.z))) continue; x.fillStyle = '#bfe7ff'; x.fillRect(r.x * sx - 3, r.z * sz - 3, 6, 6); x.strokeStyle = '#123'; x.strokeRect(r.x * sx - 3, r.z * sz - 3, 6, 6); } // shrines always show as gold diamonds
  for (const b of W.builds) if (!b.dead && (b.team === G.me || exp(b))) { x.fillStyle = b.team !== G.me ? '#ff4a3a' : ME; x.fillRect(b.x * sx - 3, b.z * sz - 3, 6, 6); }
  for (const u of W.units) if (!u.dead && !u.inside && (u.team === G.me || vis(u))) { x.fillStyle = u.team === 2 ? '#bbb' : u.team !== G.me ? '#ff6a5a' : u.kind === 'scout' ? '#ffe060' : '#6ac0ff'; const r = u.champ ? 3 : 1.5; x.fillRect(u.x * sx - r, u.z * sz - r, r * 2, r * 2); }
  const c = view.camC; x.strokeStyle = G.camFree ? '#ffe060' : '#ffffff88'; x.strokeRect((c.x - 12) * sx, (c.z - 9) * sz, 24 * sx, 16 * sz); }
$('mini').addEventListener('pointerdown', e => { const r = e.target.getBoundingClientRect(); const W = G.W; if (!W) return; const x = (e.clientX - r.left) / r.width * W.W, z = (e.clientY - r.top) / r.height * W.H; if (G.armed) { const err = act('cast', G.armed, x, z); if (err) toast(err); else sfx('spell'); G.armed = null; } else if (G.scoutArm) { G.scoutArm = false; $('scoutBtn')?.classList.remove('on'); const err = act('scoutGoal', x, z); toast(err || 'Scouts are on their way.'); } else { setCamFree(true); view.camT.x = x; view.camT.z = z; } });

// mission briefing: the story plays one spoken line at a time, then the goal
function briefing(M) {
  let i = 0; const next = () => { const st = M.story || []; if (i < st.length) { const [who, v, line] = st[i++]; $('brief').innerHTML = `<b>${who}</b><p>${line}</p>`; say(line, v, true); return; } $('briefBox').classList.add('hidden'); };
  modal(`<h2>${G.mission + 1}. ${M.name}</h2><div id="briefBox" class="story"><div id="brief"></div><button class="btn" id="bNext">Next ›</button></div><p class="goalTxt">🎯 ${M.brief}</p><button class="btn gold" id="bGo">Start the mission</button>`, true);
  $('bNext').onclick = next; $('bGo').onclick = () => { stopVoice(); $('modal').classList.add('hidden'); }; next();
}
function missionTick(dt) {
  const W = G.W, M = MISSIONS[G.mission]; if (!M) return;
  const msg = waveTick(W, G.me, dt, G.mstate, M); if (msg) { feed(msg); toast(msg); sfx('horn'); }
  const g = M.goal(W, G.me, G.mstate); setText($('goal'), '🎯 ' + g.text); if (g.say) { const [who, v, line] = g.say; feed(who + ': ' + line); toast(line); say(line, v, true); }
  if (g.fail && !G.mdone) { G.mdone = true; feed('✗ ' + g.fail); say(g.fail, 'narrator', true); W.over = { winner: 1 - G.me, why: 'mission' }; W.emit({ type: 'over', winner: 1 - G.me, why: 'mission' }); return; }
  if (g.done && !G.mdone) { G.mdone = true; if (M.outro) { const [who, v, line] = M.outro; feed(who + ': ' + line); say(line, v, true); } W.over = { winner: G.me, why: 'mission' }; W.emit({ type: 'over', winner: G.me, why: 'mission' }); }
}
function endMatch(won) {
  if (G.role === 'watch') { const W0 = G.W; G.W = null; G.net?.close(); G.net = null; G.role = null; show('result'); $('result').innerHTML = `<h1>Match over</h1><p class="tag">${W0?.over ? (W0.over.winner === 0 ? 'The host won' : 'The guest won') + (W0.over.why === 'wonder' ? ' with a Wonder' : '') + '.' : ''}</p><div class="row"><button class="btn gold" id="rMenu">Menu</button></div>`; $('rMenu').onclick = () => menu(); return; }
  const W = G.W; if (!W) return; const T = W.teams[G.me]; const hadAI = !!G.ai, M0 = G.mission != null; stopVoice(); setTimeout(() => { if (M0) announce(won ? 'mdone' : 'mfail'); else if (won && T.temple && T.temple.hp >= T.temple.maxhp) announce('flawless'); else announce(won ? 'win' : 'lose'); if (hadAI) setTimeout(() => vo(won ? 'foe_lose' : 'foe_win', { force: true }), 1700); }, 250); G.W = null; if (G.net) { setTimeout(() => { G.net?.close(); G.net = null; G.role = null; }, 500); }
  const out = P.finishMatch(G.prof, { won, ranked: G.ranked, challenge: !!G.chal, champ: G.champ, stats: { kills: T.kills, tamed: T.tamed, powersCast: T.powersCast, shrines: G.stats.shrines, age: T.age } });
  const seasonPts = won ? 100 : 40; const seasonUp = addSeasonXp(G.prof, seasonPts, 'mythfall'); const newAch = checkAchievements(G.prof, ACHIEVEMENTS, { won, kills: T.kills, tamed: T.tamed, powersCast: T.powersCast, shrines: G.stats.shrines, age: T.age, relics: T.relicN || 0, why: W.over?.why, avatar: !!T.avatarUsed, ships: W.units.filter(u => u.team === G.me && !u.dead && UNITS[u.kind]?.naval && UNITS[u.kind].atk > 0).length, level: G.level, custom: !!G.cfg?.map?.edits }); P.save(G.prof);
  const mi = G.mission; const mgems = won && mi != null ? P.missionWon(G.prof, mi) : 0;
  show('result'); sfx(won ? 'level' : 'hit');
  const why = W.over?.why; $('result').innerHTML = `<h1>${won ? 'Victory!' : 'Defeat'}</h1><p class="tag">🎟 +${seasonPts} season points${seasonUp ? ' · new season tier!' : ''}</p>${newAch.map(x => `<p class="tag">🏅 ${x.name}: +${x.gems} 💎</p>`).join('')}${why === 'wonder' ? `<p class="tag">${won ? 'Your Wonder stood for 3 minutes.' : 'The enemy Wonder stood for 3 minutes.'}</p>` : ''}<div class="stats"><span>⚔ ${T.kills} defeated</span><span>🐾 ${T.tamed} tamed</span><span>⚡ ${T.powersCast} powers</span><span>⛩ ${G.stats.shrines} shrines</span><span>🏛 ${AGES[T.age - 1].name}</span></div>
  <div class="rew">${G.ranked ? `<b>${out.trophies >= 0 ? '+' : ''}${out.trophies} trophies</b>` : ''}<b>+${out.gems} 💎</b><b>+${out.xp} XP</b>${out.levelUp ? `<b>Level ${out.levelUp}!</b>` : ''}</div>${out.quests.length ? `<p>Quests done: ${out.quests.join(', ')}</p>` : ''}${out.league ? `<p>🏆 You reached the ${out.league.name} league: +${out.league.gems} 💎 and the ${out.league.look} team look.</p>` : ''}${out.challenge ? '<p>⭐ Daily challenge won: +100 💎</p>' : ''}
  ${mi != null ? `<p>${won ? 'Mission complete: ' + MISSIONS[mi].name + (mgems ? ' · +' + mgems + ' 💎' : '') : 'Mission failed. Try again!'}</p>` : ''}
  <div class="row">${mi != null && won && mi + 1 < MISSIONS.length ? '<button class="btn gold" id="next">Next mission</button>' : ''}<button class="btn ${mi != null && won ? '' : 'gold'}" id="again">${mi != null ? 'Play again' : 'Battle again'}</button><button class="btn" id="toMenu">Menu</button></div>`;
  try { drawCharts($('result')); } catch (e) { console.warn('charts', e); }
  $('again').onclick = start; $('toMenu').onclick = menu; if ($('next')) $('next').onclick = () => { G.mission = mi + 1; start(); };
}
setCamFree(false);
if (/[?&]debug\b/.test(location.search)) window.__mf = { G, view, menu }; // for testing effects in a browser
const STEP = 1 / 30;
function loop(now) {
  requestAnimationFrame(loop); const dt = Math.min(0.1, (now - (G.last || now)) / 1000); G.last = now; G.fightT = Math.max(0, (G.fightT || 0) - dt); musicMood(G.W && G.screen === 'hud' && G.fightT > 0 ? 1 : 0); if (G.W && G.screen === 'hud' && !G.W.over) recordHist(G.W, dt); if (G.screen === 'hud' && G.W) { const ch = perfTick(dt), sl = perfSlow(); if (ch || sl !== G.wasSlow) { G.wasSlow = sl; view.applyQuality(); } } const W = G.W;
  if (W && G.screen === 'hud') {
    if (!G.armed && view.aim?.visible) view.hideAim();
    let mx = G.joy.x, mz = G.joy.z; if (G.keys.has('w') || G.keys.has('arrowup')) mz -= 1; if (G.keys.has('s') || G.keys.has('arrowdown')) mz += 1; if (G.keys.has('a') || G.keys.has('arrowleft')) mx -= 1; if (G.keys.has('d') || G.keys.has('arrowright')) mx += 1;
    if (G.camFree && G.mouse && document.hasFocus()) { const [px, py] = G.mouse, E = 14; if (px < E) mx -= 1; if (px > innerWidth - E) mx += 1; if (py < E) mz -= 1; if (py > innerHeight - E) mz += 1; }
    [mx, mz] = rotMove(mx, mz, view.camC.yaw); // moves follow the camera's turn
    if (G.camFree) { const sp = view.camT.dist * 1.1 * dt; view.camT.x = Math.max(0, Math.min(W.W, view.camT.x + mx * sp)); view.camT.z = Math.max(0, Math.min(W.H, view.camT.z + mz * sp)); mx = 0; mz = 0; }
    const atk = G.keys.has(' ') || G.keys.has('j') || G.btn.attack > 0, dash = G.keys.has('shift') || G.btn.dash > 0, ab = G.keys.has('e') || G.btn.ability > 0;
    if (G.role === 'watch') smooth(W, dt);
    else if (G.role === 'guest') { G.inT -= dt; if (G.inT <= 0) { G.inT = 0.05; G.net.send({ t: 'in', mx, mz, attack: atk, dash, ability: ab, fx: W.teams[G.me].champ?.fx, fz: W.teams[G.me].champ?.fz }); } smooth(W, dt); }
    else { G.acc += (G.net || $('modal').classList.contains('hidden')) ? dt : 0; let n = 0; while (G.acc >= STEP && n < 4) { W.controlChamp(G.me, mx, mz, { attack: atk, dash, ability: ab }); if (G.net) { const r = G.remoteIn; const c1 = W.teams[1].champ; if (c1 && !c1.dead && r.fx != null && !(r.mx || r.mz)) { c1.fx = r.fx; c1.fz = r.fz; } W.controlChamp(1, r.mx || 0, r.mz || 0, { attack: r.attack, dash: r.dash, ability: r.ability }); } else G.ai?.update(STEP); W.step(STEP); G.acc -= STEP; n++; }
      if (G.net) { G.outEv.push(...W.events); G.snapT -= dt; if (G.snapT <= 0 || W.over) { G.snapT = 1 / 12; const sn = snapshot(W, G.outEv); G.net.send(sn); if (G.net.watchers?.length) G.net.broadcast(sn); G.outEv = []; } } }
    for (const k of ['dash', 'ability']) if (G.btn[k] > 0) G.btn[k] -= dt; if (G.btn.attack > 0 && G.btn.attack < 50) G.btn.attack -= dt;
    if (G.tame) { G.tame.t += dt; const pos = (Math.sin(G.tame.t * 3.2) + 1) / 2; $('tameMark').style.left = (pos * 100) + '%'; if (G.tame.beast.dead || Math.hypot(G.tame.beast.x - W.teams[G.me].champ.x, G.tame.beast.z - W.teams[G.me].champ.z) > 5) { G.tame = null; $('tame').classList.add('hidden'); } }
    if (G.mission != null && !G.net && !W.over) missionTick(dt);
    handleEvents(); if (G.W) updateHud();
    const c = W.teams[G.me].champ; view.render(dt, G.camFree ? null : !c || c.dead ? W.teams[G.me].home : c);
  } else if (view.W && G.loaded) { view.camT.x += dt * 1.5; if (view.camT.x > view.W.W - 10) view.camT.x = 10; view.render(dt, null); }
  else if (G.screen === 'menu' && G.loaded) { const demo = new World({ seed: 5 }); view.setWorld(demo, 0, false); view.camT.dist = 30; view.camT.z = demo.H / 2; }
}

function skinsScreen() {
  const p = G.prof; p.skins ||= []; p.skinOn ||= {};
  const rows = Object.entries(SKINS).filter(([c]) => CHAMPS[c]).flatMap(([c, list]) => list.map(sk => ({ c, sk })));
  $('menu').innerHTML = `<div class="mm"><div class="row"><button class="btn small" id="skBack">← Back</button><h3 style="margin:0">👕 Hero skins · ${p.gems} 💎</h3></div><p class="tag">A skin dresses your hero in another model. It changes the look only.</p>
    <div class="list">${rows.map(({ c, sk }) => { const own = p.skins.includes(sk.id), on = p.skinOn[c] === sk.id, hero = p.champs.includes(c); return `<div class="ar"><div class="nm">${sk.name}<br><small>${CHAMPS[c].name}${hero ? '' : ' (unlock the hero first)'}</small></div>${on ? `<button class="btn small" data-off="${c}">Wearing · take off</button>` : own ? `<button class="btn small gold" data-on="${sk.id}" data-c="${c}">Wear</button>` : `<button class="btn small" data-buy="${sk.id}" data-c="${c}" ${hero ? '' : 'disabled'}>${sk.gems} 💎</button>`}</div>`; }).join('')}</div></div>`;
  $('skBack').onclick = () => menu();
  $('menu').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const { buy, on, off, c } = b.dataset;
    if (buy) { const sk = SKINS[c].find(x => x.id === buy); if (p.gems < sk.gems) return toast('Not enough gems yet.'); p.gems -= sk.gems; p.skins.push(buy); p.skinOn[c] = buy; P.save(p); sfx('win'); toast(sk.name + ' is yours.'); return skinsScreen(); }
    if (on) { p.skinOn[c] = on; P.save(p); return skinsScreen(); } if (off) { delete p.skinOn[off]; P.save(p); return skinsScreen(); } if (b.id === 'skBack') menu(); };
}

// saved groups: three buttons at the top; tap to pick the group again, tap twice to also jump the camera there
function renderGroups() { let el = document.getElementById('groups'); if (!el) { el = document.createElement('div'); el.id = 'groups'; document.getElementById('hud').appendChild(el);
    el.onpointerdown = (e) => { e.stopPropagation(); const b = e.target.closest('[data-g]'); if (!b) return; const n = +b.dataset.g, ids = (G.groups?.[n] || []).filter(id => G.W?.units.some(u => u.id === id && !u.dead)); if (!ids.length) return toast('Group ' + n + ' is empty. Pick units and tap 💾' + n + '.'); G.groups[n] = ids; G.sel = [...ids]; showSel(); sfx('click');
      if (G.lastGroup === n && performance.now() - G.lastGroupT < 450) { const us = ids.map(id => G.W.units.find(u => u.id === id)); const cx = us.reduce((a, u) => a + u.x, 0) / us.length, cz = us.reduce((a, u) => a + u.z, 0) / us.length; setCamFree(true); if (view.camT) { view.camT.x = cx; view.camT.z = cz; } } G.lastGroup = n; G.lastGroupT = performance.now(); }; }
  const n = (k) => (G.groups?.[k] || []).filter(id => G.W?.units.some(u => u.id === id && !u.dead)).length;
  el.innerHTML = [1, 2, 3].map(k => `<button data-g="${k}" class="${n(k) ? 'on' : ''}">${k}<small>${n(k) || ''}</small></button>`).join(''); }

// under attack somewhere you aren't looking: a button that jumps the camera there
function showAlert() { let b = document.getElementById('mfAlert'); if (!b) { b = document.createElement('button'); b.id = 'mfAlert'; document.getElementById('hud').appendChild(b); b.onpointerdown = (e) => { e.stopPropagation(); const a = G.alert; if (!a) return; setCamFree(true); if (view.camT) { view.camT.x = a.x; view.camT.z = a.z; } b.classList.add('hidden'); }; }
  b.textContent = '⚠ Under attack: tap to look'; b.classList.remove('hidden'); sfx('horn'); announce('attack'); clearTimeout(b._t); b._t = setTimeout(() => b.classList.add('hidden'), 9000); }
// match history for the summary charts
function recordHist(W, dt) { G.histT = (G.histT || 0) - dt; if (G.histT > 0 || !G.hist) return; G.histT = 15; G.hist.push(W.teams.slice(0, 2).map((T, i) => ({ army: W.units.filter(u => u.team === i && !u.dead && u.kind !== 'gatherer' && !u.champ).length, res: Math.round((T.gold || 0) + (T.wood || 0) + (T.food || 0) + (T.stone || 0)), kills: T.kills || 0 }))); }
function drawCharts(el) { const H = G.hist || []; if (H.length < 2) return; const me = G.me, foe = 1 - me;
  el.insertAdjacentHTML('beforeend', `<div class="charts">${['army', 'res', 'kills'].map(k => `<div><b>${{ army: 'Army', res: 'Resources', kills: 'Enemies defeated' }[k]}</b><canvas data-k="${k}" width="300" height="110"></canvas></div>`).join('')}<small><span style="color:#5aa8ff">■</span> You <span style="color:#ff5a4a">■</span> Rival · every 15 seconds</small></div>`);
  for (const cv of el.querySelectorAll('.charts canvas')) { const k = cv.dataset.k, x = cv.getContext('2d'); if (!x || !x.beginPath) continue; const mx = Math.max(1, ...H.map(h => Math.max(h[0][k], h[1][k]))); x.clearRect(0, 0, 300, 110); x.strokeStyle = 'rgba(255,255,255,.15)'; x.beginPath(); x.moveTo(0, 105); x.lineTo(300, 105); x.stroke();
    for (const [t, col] of [[me, '#5aa8ff'], [foe, '#ff5a4a']]) { x.strokeStyle = col; x.lineWidth = 2.5; x.beginPath(); H.forEach((h, i) => { const px = i / (H.length - 1) * 296 + 2, py = 105 - h[t][k] / mx * 98; i ? x.lineTo(px, py) : x.moveTo(px, py); }); x.stroke(); } } }

// units answer in recorded voices: myth units and wild beasts growl, heroes and avatars speak as heroes
function voice(kind, unit) { const u = unit && UNITS[unit]; return voice0(kind, unit, { beast: !!(u && (u.myth || u.titan)) || !!BEASTS_V[unit] || !!GMYTHS_V[unit], hero: !!CHAMPS[unit] || /^avatar_/.test(unit || '') }); }
