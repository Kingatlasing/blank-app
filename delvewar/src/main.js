// Delvewar: screens, input, HUD and the game loop.
import { World } from './sim.js';
import { KeeperAI } from './ai.js';
import { View } from './render.js';
import { TILE, DIGGABLE, CREATURES, DRAFTABLE, ROOMS, ROOM_ORDER, TRAPS, TRAP_ORDER, SPELLS, SPELL_ORDER, QUIPS } from './data.js';
import * as Home from './home.js';
import { seasonScreen, addSeasonXp } from './season.js';
import { clanScreen } from './clans.js';
import { dailyLogin, checkAchievements, achScreen } from './rewards.js';
export const ACHIEVEMENTS = [
  ['first', 'First victory', 'Win a battle.', 30, (s) => s.won],
  ['ten', 'Dungeon lord', 'Win 10 battles.', 120, (s, L) => L.won >= 10],
  ['kills', 'Hero bane', 'Defeat 100 enemies in total.', 80, (s, L) => L.kills >= 100],
  ['thief', 'Gold thief', 'Steal 1,000 gold in total.', 80, (s, L) => L.stolen >= 1000],
  ['raid3', 'Three stars', 'Get 3 stars in a raid.', 100, (s) => s.stars >= 3],
  ['raids', 'Raider', 'Win 10 raids in total.', 100, (s, L) => L.raidWon >= 10],
  ['night', 'First light', 'Survive a Hero Night.', 60, (s, L, p) => (p.night || 1) >= 2],
  ['night5', 'Long night', 'Survive 5 Hero Nights.', 150, (s, L, p) => (p.night || 1) >= 6],
  ['boss', 'Called from the dark', 'Lure a boss to your dungeon.', 100, (s) => s.boss],
  ['lessons', 'Apprentice keeper', 'Finish every lesson.', 80, (s, L, p) => (p.lessons || 0) >= 7],
  ['clean', 'Untouched', 'Win a battle without any gold stolen from you.', 90, (s) => s.won && s.lost === 0],
  ['streak', 'Unstoppable', 'Win 5 battles in a row.', 150, (s, L, p) => (p.streak || 0) >= 5],
];

const SEASON_REWARD = (t) => t % 5 === 0 ? { text: (60 + t * 6) + ' 💎 and ' + (300 + t * 40) + ' gold for your home dungeon', give: (p) => { p.gems += 60 + t * 6; p.pendingGold = (p.pendingGold || 0) + 300 + t * 40; } } : { text: (15 + t * 3) + ' 💎', give: (p) => { p.gems += 15 + t * 3; } };
import { sfx, unlockAudio, say, voice, audioSettings, saveAudio , musicMood, vo, announce, stopVoice } from './audio.js';
// which recorded voice a creature uses, by its role
const VROLE = { tank: 'brute', brute: 'brute', digger: 'brute', caster: 'caster', healer: 'caster', ghost: 'caster', melee: 'fighter', sneak: 'fighter', ranged: 'fighter', flyer: 'fighter' };
const roleOf = (k) => k === 'imp' ? 'imp' : CREATURES[k]?.boss ? 'boss' : VROLE[CREATURES[k]?.role] || 'fighter';
const RV = { start: 'rv_start', clash: 'rv_clash', stole: 'rv_stole', heartHit: 'rv_hurt', steal: 'rv_hurt', win: 'rv_win', lose: 'rv_lose' };
import { LESSONS } from './lessons.js';
import { loadAll } from './assets.js';
import { Net, newCode } from './net.js';
import { Sender, applySnap, smooth, GUEST_ACTIONS } from './online.js';
import { cameraBar, perfTick, perfSlow, rotMove, setView, zoom } from './camera.js';

const $ = (id) => document.getElementById(id);
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
const fmt = (s) => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const PHASE_NAMES = { build: 'Build', clash: 'Clash', rebuild: 'Rebuild', final: 'Final Clash', over: 'Match over', free: 'Your dungeon', raid: 'Raid' };
const PHASE_TIPS = { build: 'Dig, build rooms and traps. The seal opens when the timer ends.', clash: 'Attack and defend at once. Send raiders from the Army panel.', rebuild: 'Everyone is home. Repair and add traps.', final: 'Last clash. Stars, then gold stolen, then kills decide it.' };

export const G = {
  W: null, view: null, ais: [], team: 0, tool: 'hand', sub: null, screen: 'menu', level: 'normal', ranked: false, series: null,
  acc: 0, last: 0, paused: false, net: null, role: null, outEv: [], snapT: 0, inT: 0, remoteCtrl: {}, readies: [0, 0], oppDraft: null, myDraft: null, mode: 'match', handSel: -1, feed: [], hudT: 0, prof: null,
};

// ---------- boot ----------
const canvas = $('c');
G.prof = Home.loadProfile();
try { G.view = new View(canvas); } catch (e) { document.body.insertAdjacentHTML('beforeend', '<div class="screen" style="z-index:99"><div class="logo">DELVEWAR</div><p class="tag">This browser could not start 3D graphics (WebGL 2). Try Safari or Chrome with hardware acceleration on.</p></div>'); throw e; }
// camera views: Normal, Close, Top-down, Wide. Z / X turn the camera, V changes the view, right-drag or a two-finger twist turns it (the map turns the way your fingers turn).
const VIEWS = [{ name: 'Normal', pitch: 0.95, dist: 22 }, { name: 'Close', pitch: 0.6, dist: 12 }, { name: 'Top-down', pitch: 1.53, dist: 30 }, { name: 'Wide', pitch: 1.1, dist: 36 }];
const CAM = { t: G.view.camT, view: 0, zoom: [8, 40] }; const camUI = cameraBar($('hud'), VIEWS, CAM, () => G.view.applyQuality());
const onResize = () => G.view.resize(); window.addEventListener('resize', onResize); onResize();
$('menu').innerHTML = '<img class="title" src="assets/art/delvewar_title.jpg?v=2" alt="Delvewar"><div class="tag" id="loadTxt">Loading monsters and dungeon pieces… 0%</div>';
G.loadPct = 0; G.ready = loadAll(f => { G.loadPct = f; }).then(() => { G.loaded = true; });
G.ready.catch(e => { note('Could not load the game models: ' + e.message); console.error(e); });
showMenu(); requestAnimationFrame(loop);
// the menu shows straight away and the models keep loading behind it; starting a match before they're ready waits on a small screen with a way back
function whenLoaded(fn, what) {
  if (G.loaded) return fn(); let el = document.getElementById('waitLoad'); if (!el) { el = document.createElement('div'); el.id = 'waitLoad'; document.body.appendChild(el); }
  el.innerHTML = `<div class="wl"><b>Getting the ${what} ready…</b><div class="wlbar"><i></i></div><small id="wlPct"></small><button class="btn small" id="wlBack">Back</button></div>`; el.classList.remove('hidden');
  let off = false; const upd = setInterval(() => { const p = document.getElementById('wlPct'); if (p) p.textContent = Math.round(G.loadPct * 100) + '%'; const i = el.querySelector('i'); if (i) i.style.width = Math.round(G.loadPct * 100) + '%'; }, 150);
  const close = () => { clearInterval(upd); el.classList.add('hidden'); };
  document.getElementById('wlBack').onclick = () => { off = true; close(); };
  G.ready.then(() => { close(); if (!off) fn(); }, () => { close(); });
}


function show(id) { const was = G.screen; for (const s of ['menu', 'draft', 'result', 'help']) $(s).classList.toggle('hidden', s !== id); $('hud').classList.toggle('hidden', id !== 'hud'); G.screen = id; if (was === 'hud' && id !== 'hud') { for (const s of ['modal', 'army', 'confirm', 'poss']) $(s)?.classList.add('hidden'); G.pend = null; } } // leaving the match screen closes every overlay, so none can be left on top

// ---------- menu ----------
export function showMenu() {
  { const dl = dailyLogin(G.prof); if (dl) { Home.saveProfile(G.prof); setTimeout(() => note(`🎁 Daily reward, day ${dl.day} of 7: +${dl.gems} 💎`), 500); } }
  show('menu'); G.W = null; G.les = null; $('lesson')?.classList.add('hidden');
  const P = G.prof; const lg = Home.league(P.trophies);
  $('menu').innerHTML = `
    <img class="title" src="assets/art/delvewar_title.jpg?v=2" alt="Delvewar">
    <div class="tag">Dig a dungeon, trap it, raise monsters, then raid your rival while they raid you. Three stars for a total wipe.</div>
    <div class="pill">${lg.name} league · ${P.trophies} trophies · ${'★'.repeat(Math.min(3, P.streak))} ${P.streak > 1 ? P.streak + ' win streak' : ''}</div>
    <div class="seg" id="lvl">${['easy', 'normal', 'hard'].map(l => `<button data-l="${l}" class="${G.level === l ? 'on' : ''}">${l[0].toUpperCase() + l.slice(1)}</button>`).join('')}</div>
    <button class="btn gold" id="mCamp">📜 Campaign<small style="display:block;font-size:12px;opacity:.8">Learn to play, ${Math.min(G.prof.lessons || 0, LESSONS.length)}/${LESSONS.length} lessons</small></button>
    <button class="btn gold" id="mOnline">⚔ Play online</button>
    <button class="btn" id="mQuick">Quick Match vs AI</button>
    <button class="btn" id="mRanked">Ranked: best of 3</button>
    <button class="btn" id="mHome">My Dungeon (home base and raids)</button>
    <button class="btn" id="mHelp">How to play</button><button class="btn small" id="mSeason">🎟 Season</button><button class="btn small" id="mAch">🏅 Achievements</button><button class="btn small" id="mClans">🛡 Clans</button>
    <div class="tag" style="font-size:13px">Online: battle a real keeper with a quick match or a room code for a friend.</div>`;
  $('mOnline').onclick = () => { unlockAudio(); onlineMenu(); };
  $('lvl').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; G.level = b.dataset.l; showMenu(); };
  $('mQuick').onclick = () => { unlockAudio(); G.ranked = false; G.series = null; startDraft(); };
  $('mRanked').onclick = () => { unlockAudio(); G.ranked = true; G.series = { wins: [0, 0], game: 1 }; startDraft(); };
  $('mAch').onclick = () => achScreen($('menu'), G.prof, ACHIEVEMENTS, { onBack: showMenu });
  $('mSeason').onclick = () => seasonScreen($('menu'), G.prof, { game: 'delvewar', rewards: SEASON_REWARD, onBack: showMenu, save: Home.saveProfile, toast: note });
  $('mClans').onclick = () => clanScreen($('menu'), G.prof, { game: 'delvewar', onBack: showMenu, save: Home.saveProfile, toast: note });
  $('mHome').onclick = () => { unlockAudio(); whenLoaded(() => Home.enterHome(G, api), 'monsters and dungeon pieces'); };
  $('mHelp').onclick = showHelp;
  $('mCamp').onclick = () => { unlockAudio(); lessonMenu(); };
}
// ---------- campaign: lessons that teach the game a step at a time ----------
function lessonMenu() {
  show('help'); const done = G.prof.lessons || 0;
  $('help').innerHTML = `<div class="card"><div class="logo" style="font-size:30px">📜 Campaign</div><div class="tag">Grimble the old imp teaches you everything, one lesson at a time.</div>${LESSONS.map((L, i) => `<button class="btn ${i <= done ? '' : 'lockd'}" data-les="${i}" style="display:block;width:100%;text-align:left;margin:6px 0"><b>${i + 1}. ${L.name}</b>${i < done ? ' ✓' : i > done ? ' 🔒' : ''}<small style="display:block;opacity:.8">${L.blurb}</small></button>`).join('')}</div><button class="btn" id="hBack">← Back</button>`;
  $('hBack').onclick = showMenu;
  $('help').querySelectorAll('[data-les]').forEach(b => b.onclick = () => { const i = +b.dataset.les; if (i > done) return note('Finish the lesson before it first.'); startLesson(i); });
}
function startLesson(i) {
  if (!G.loaded) return whenLoaded(() => startLesson(i), 'monsters and dungeon pieces');
  const L = LESSONS[i]; const W = new World({ seed: 500 + i * 31 }); W.buildMatchMap();
  if (L.match) { W.phases = [['build', 150], ['clash', 150], ['rebuild', 45], ['final', 120]]; W.setPhase('build', 150); } else { W.phases = [['build', 5400]]; W.setPhase('build', 5400); }
  W.teams[0].draft.push(...(L.draft || ['gloomfang', 'sporeling', 'skulker', 'stonehide', 'hexcaster', 'mawling'])); W.teams[1].draft.push('gloomfang', 'sporeling', 'skulker', 'stonehide', 'hexcaster', 'mawling');
  G.mode = 'match'; G.ranked = false; G.series = null; G.team = 0; G.ais = L.match ? [new KeeperAI(W, 1, L.match)] : []; G.readies = [0, 0]; G.outEv = []; G.remoteCtrl = {};
  G.les = { i, step: -1, s: {}, done: false };
  beginWorld(W); $('ready').classList.toggle('hidden', !L.match); nextStep();
}
function nextStep() { const Ls = G.les, L = LESSONS[Ls.i]; Ls.step++; const st = L.steps[Ls.step]; if (!st) return lessonOver(true); st.init?.(G.W, Ls.s); say(st.say, 'villager', true); note('Grimble: ' + st.say, true); renderLesson(); }
function renderLesson() { const Ls = G.les; if (!Ls) { $('lesson')?.classList.add('hidden'); return; } const L = LESSONS[Ls.i]; let el = $('lesson'); if (!el) { el = document.createElement('div'); el.id = 'lesson'; $('hud').appendChild(el); el.onclick = (e) => { if (e.target.closest('#lSay')) say(L.steps[G.les.step]?.say, 'villager', true); }; }
  el.classList.remove('hidden'); el.innerHTML = `<b>${Ls.i + 1}. ${L.name}</b>` + L.steps.map((st, k) => `<div class="ls ${k < Ls.step ? 'ok' : k === Ls.step ? 'now' : ''}">${k < Ls.step ? '✓' : k === Ls.step ? '➤' : '·'} ${k <= Ls.step ? st.do : '…'}${k === Ls.step && st.prog ? `<small>${st.prog(G.W, 0, Ls.s)}</small>` : ''}</div>`).join('') + `<button id="lSay" title="Hear it again">🗣</button>`; }
function lessonTick() { const Ls = G.les; if (!Ls || Ls.done || !G.W) return; const L = LESSONS[Ls.i], st = L.steps[Ls.step]; if (!st) return; const W = G.W;
  if (W.teams[0].heartDead) return lessonOver(false, 'Your Heart was destroyed.'); const f = st.fail?.(W, 0, Ls.s); if (f) return lessonOver(false, f);
  if (st.check(W, 0, Ls.s)) { sfx('level'); nextStep(); return; } Ls.t = (Ls.t || 0) + 1; if (Ls.t % 6 === 0) renderLesson(); }
function lessonOver(won, why) {
  const Ls = G.les; if (!Ls || Ls.done) return; Ls.done = true; const L = LESSONS[Ls.i];
  if (won) { G.prof.lessons = Math.max(G.prof.lessons || 0, Ls.i + 1); Home.saveProfile?.(G.prof); }
  sfx(won ? 'win' : 'lose'); stopVoice(); announce(won ? 'mdone' : 'mfail');
  setTimeout(() => { show('result'); $('result').innerHTML = `<div class="big" style="color:${won ? 'var(--gold)' : 'var(--red)'}">${won ? 'Lesson complete' : 'Lesson failed'}</div><div class="tag">${Ls.i + 1}. ${L.name}${why ? ' · ' + why : ''}</div><div class="row">${won && LESSONS[Ls.i + 1] ? '<button class="btn gold" id="lNext">Next lesson</button>' : ''}<button class="btn ${won ? '' : 'gold'}" id="lAgain">${won ? 'Play again' : 'Try again'}</button><button class="btn" id="lList">Lessons</button><button class="btn" id="lMenu">Menu</button></div>`;
    if ($('lNext')) $('lNext').onclick = () => startLesson(Ls.i + 1); $('lAgain').onclick = () => startLesson(Ls.i); $('lList').onclick = lessonMenu; $('lMenu').onclick = showMenu; G.les = null; G.W = null; }, won ? 1500 : 1200);
}
function showHelp() {
  show('help');
  $('help').innerHTML = `<div class="card"><div class="logo" style="font-size:34px">How to play</div>
  <h3>A match</h3>Draft 6 creature types, then 4 rounds: <b>Build</b> (2:30), <b>Clash</b> (2:30), <b>Rebuild</b> (0:45), <b>Final Clash</b> (2:00). A glowing seal splits the map until each Clash.
  <h3>Your dungeon</h3><b>Dig</b>: drag over rock, your imps dig it out and claim the floor. Gold veins drop gold your imps carry to the Treasury. <b>Rooms</b>: paint them on claimed floor. Each room attracts certain creatures through your portal. <b>Traps</b> need a Workshop; bigger Workshops unlock more traps.
  <h3>Your hand</h3>Tap your creature to <b>grab</b> it (only on your own ground), tap your floor to <b>drop</b> it. Dropping on enemies hurts them. Double-tap to <b>slap</b>: faster for 8 seconds, a little damage. Tap a Fire Pit, Rolling Barrel or Storm Pillar to fire it yourself.
  <h3>Send or save</h3>Open <b>Army</b> to mark creatures as raiders or guards. Raiders head for enemy rooms and treasure. Anything you send is not home to defend. Gold your raiders carry only counts once they get it home.
  <h3>Possess</h3>Spells → Possess, then tap a creature to play it yourself for 25 seconds with a damage boost. WASD or the joystick to move, click or HIT to attack, POWER for its special move.
  <h3>Scoring</h3>★ for 50% of the enemy dungeon destroyed, ★ for their Heart, ★ for 100%. Ties go to gold stolen, then kills.
  <h3>Keys</h3>1 Hand · 2 Dig · 3 Rooms · 4 Traps · 5 Spells · Tab Army · WASD or arrows to pan · wheel, pinch, + / - or the ＋ － buttons to zoom · Z / X or right-drag to turn the camera · V to change view (Normal, Close, Top-down, Wide) · Space Ready · Esc cancel</div>
  <button class="btn" id="hBack">Back</button>`;
  $('hBack').onclick = showMenu;
}

// ---------- draft ----------
function startDraft() {
  show('draft');
  // each draft has its own id: timers left over from a draft you backed out of, or a double tap, can never move this one along or start two matches
  const id = G.draftId = (G.draftId || 0) + 1; const live = () => G.draftId === id && G.screen === 'draft';
  const pool = DRAFTABLE.slice(); const st = { bans: [null, null], picks: [[], []], step: 0, started: false };
  const finish = (delay) => { if (st.started) return; st.started = true; setTimeout(() => { if (!live()) return; G.net ? draftDone(st) : startMatch(st.picks); }, delay); };
  const order = G.net ? ['b0', 'p0', 'p0', 'p0', 'p0', 'p0', 'p0'] : ['b0', 'b1', 'p0', 'p1', 'p1', 'p0', 'p0', 'p1', 'p1', 'p0', 'p0', 'p1', 'p1', 'p0'];
  const taken = () => new Set([...st.bans.filter(Boolean), ...st.picks[0], ...st.picks[1]]);
  const aiChoose = (ban) => {
    const free = pool.filter(k => !taken().has(k));
    const score = (k) => { const d = CREATURES[k]; const cost = d.needs.reduce((a, [, n]) => a + n, 0); return (d.hp * d.atk) / 1000 + (d.rare ? 6 : 0) - cost * 0.2 + Math.random() * 3; };
    free.sort((a, b) => score(b) - score(a)); return ban ? free[0] : free[Math.floor(Math.random() * Math.min(3, free.length))];
  };
  const render = () => {
    const cur = order[st.step]; const T = taken();
    const msg = !cur ? 'Draft done!' : cur === 'b0' ? 'Ban 1 creature your rival cannot have' : cur === 'b1' ? 'Rival is banning…' : cur === 'p0' ? `Pick a creature (${st.picks[0].length}/6)` : 'Rival is picking…';
    $('draft').innerHTML = `<div class="logo" style="font-size:34px">Creature draft</div><div id="draftMsg">${msg}</div>
      <div class="tag" style="font-size:13px">Grublings always come. Each pick needs certain rooms before it will join you.</div>
      <div class="grid">${pool.map(k => { const d = CREATURES[k]; const cls = st.bans.includes(k) ? 'ban' : st.picks[0].includes(k) ? 'mine' : st.picks[1].includes(k) ? 'theirs' : '';
        return `<button class="cr ${cls}" data-k="${k}"><img class="ic" src="assets/icons/c_${k}.png" alt=""><b>${d.name}</b><i>${d.role} · ${d.hp} hp · ${d.atk} dmg</i><i>${d.blurb}</i><div class="need">Needs: ${d.needs.map(([r, n]) => `${ROOMS[r].name} ${n}`).join(', ')}</div></button>`; }).join('')}</div>
      <div class="row"><button class="btn small" id="dAuto">Auto-pick for me</button><button class="btn small" id="dBack">Back</button></div>`;
    $('draft').querySelector('.grid').onclick = (e) => { const b = e.target.closest('.cr'); if (!b) return; const k = b.dataset.k; const c = order[st.step]; if (taken().has(k) || st.started || !live()) return;
      if (c === 'b0') { st.bans[0] = k; st.step++; } else if (c === 'p0') { st.picks[0].push(k); st.step++; } else return; sfx('click'); advance(); };
    $('dAuto').onclick = () => { if (st.started || !live()) return; while (order[st.step]) { const c = order[st.step]; const k = aiChoose(c[0] === 'b'); if (c[0] === 'b') st.bans[+c[1]] = k; else st.picks[+c[1]].push(k); st.step++; } render(); finish(400); };
    $('dBack').onclick = () => { G.draftId++; if (G.net) { G.net.close(); G.net = null; G.role = null; } showMenu(); };
  };
  const advance = () => { if (!live()) return; render(); const c = order[st.step]; if (!c) { finish(600); return; } if (c.endsWith('1')) setTimeout(() => { if (!live() || order[st.step] !== c) return; const k = aiChoose(c[0] === 'b'); if (c[0] === 'b') st.bans[1] = k; else st.picks[1].push(k); st.step++; advance(); }, 450); };
  advance();
}

// ---------- match ----------
function startMatch(picks, online) {
  if (!G.loaded) return whenLoaded(() => startMatch(picks, online), 'monsters and dungeon pieces');
  G.les = null;
  const W = new World({ seed: online ? online.seed : (Math.random() * 1e9) | 0 });
  W.buildMatchMap();
  W.phases = [['build', 150], ['clash', 150], ['rebuild', 45], ['final', 120]]; W.setPhase('build', 150);
  W.teams[0].draft.push(...picks[0]); W.teams[1].draft.push(...picks[1]);
  // home creature levels show as looks only (match play stays fair)
  G.mode = 'match'; G.team = online ? online.me : 0; G.ais = online ? [] : [new KeeperAI(W, 1, G.level)]; G.readies = [0, 0]; G.outEv = []; G.sender = new Sender(); G.remoteCtrl = {};
  if (G.role === 'guest') wrapGuest(W);
  if (G.role === 'watch') { for (const k of GUEST_ACTIONS) W[k] = () => false; $('ready').classList.add('hidden'); }
  beginWorld(W);
  setTimeout(() => { if (G.W !== W) return; announce('start'); if (!online) setTimeout(() => G.W === W && vo('rv_start', { force: true }), 2000); }, 800);
  if (!online) W.say(0, 'start'); note('Dig toward the middle lane. Build a Treasury, a Lair, and the rooms your picks need.');
}
export function beginWorld(W) {
  G.W = W; G.view.setWorld(W, G.team); setView(CAM, VIEWS, CAM.view); G.tool = 'hand'; G.sub = null; G.feed = []; $('feed').innerHTML = ''; G.handSel = -1;
  show('hud'); buildBar(); $('army').classList.add('hidden'); G.acc = 0; W.events.length = 0;
}
const api = { beginWorld, showMenu, note, show, G, achieve: (st) => { const got = checkAchievements(G.prof, ACHIEVEMENTS, st); for (const x of got) note(`🏅 ${x.name}: +${x.gems} 💎`); } };
if (/[?&]debug/.test(location.search)) window.__dw = { G, TILE };

// ---------- toolbar ----------
const TOOLS = [['hand', '✋', 'Hand'], ['dig', 'img:m_dig', 'Dig'], ['rooms', 'img:m_rooms', 'Rooms'], ['traps', 'img:t_spike', 'Traps'], ['spells', 'img:s_possess', 'Spells'], ['army', 'img:c_ogrok', 'Army']];
function buildBar() {
  const tools = G.role === 'watch' ? TOOLS.filter(t => t[0] === 'hand' || t[0] === 'menu') : G.mode === 'replay' ? TOOLS.filter(t => t[0] === 'hand') : G.mode === 'raid' ? TOOLS.filter(t => ['hand', 'spells', 'army'].includes(t[0])) : TOOLS;
  $('bar').innerHTML = tools.map(([k, i, n]) => `<button class="tool ${G.tool === k ? 'on' : ''}" data-t="${k}">${i.startsWith('img:') ? `<img src="assets/icons/${i.slice(4)}.png" alt="">` : `<span>${i}</span>`}${n}</button>`).join('') + (G.mode !== 'match' ? `<button class="tool" data-t="leave"><span>⏏</span>${G.mode === 'raid' ? 'Retreat' : 'Menu'}</button>` : `<button class="tool" data-t="menu"><span>☰</span>Menu</button>`);
  $('bar').onclick = (e) => { const b = e.target.closest('.tool'); if (!b) return; setTool(b.dataset.t); };
}
function setTool(t) {
  sfx('click');
  if (t === 'menu' && G.role === 'watch') { G.net?.close(); G.net = null; G.role = null; G.W = null; showMenu(); return; }
  if (t === 'menu') { if (G.les) { Home.modal('<h3 style="margin-top:0">Leave this lesson?</h3><p>You can start it again from the Campaign.</p>' + sndRow(), [['Stay', null], ['Leave', () => { G.les = null; G.W = null; showMenu(); }]]); return; } if (G.mode === 'replay') { G.rp = null; Home.enterHome(G, api); return; } Home.modal('<h3 style="margin-top:0">Leave this match?</h3><p>It counts as a loss.</p>' + sndRow(), [['Stay', null], ['Leave', () => finishMatch(true)]]); return; }
  if (t === 'leave') { Home.leave(G, api); return; }
  if (t === 'army') { $('army').classList.toggle('hidden'); renderArmy(); return; }
  cancelPend(); G.tool = t; G.sub = t === 'dig' ? 'mark' : t === 'rooms' ? (G.sub && ROOMS[G.sub] ? G.sub : 'treasury') : t === 'traps' ? (G.sub && TRAPS[G.sub] ? G.sub : 'spike') : t === 'spells' ? (G.sub && SPELLS[G.sub] ? G.sub : 'possess') : null;
  buildBar(); buildSub();
}
function buildSub() {
  const W = G.W, tm = G.team; const el = $('sub'); if (!W) { el.classList.add('hidden'); return; }
  if (G.tool === 'dig') { el.classList.remove('hidden'); const nm = W.markedCount ? W.markedCount(tm) : countMarks();
    el.innerHTML = `<button class="chip ${G.sub !== 'unmark' ? 'on' : ''}" data-k="mark"><img src="assets/icons/m_dig.png" alt="">Mark<small>blocks to dig</small></button><button class="chip ${G.sub === 'unmark' ? 'on' : ''}" data-k="unmark">✖ Unmark<small>drag over marks</small></button><button class="chip" data-k="clearmarks">Clear all<small>${nm} marked</small></button><button class="chip" data-k="imp"><img src="assets/icons/c_imp.png" alt="">Make an imp<small>${W.impPrice(tm) ? '💰' + W.impPrice(tm) : 'max'}</small></button>`;
    el.onclick = (e) => { const b = e.target.closest('.chip'); if (!b) return; const k = b.dataset.k; if (k === 'imp') { buyImp(); buildSub(); return; } if (k === 'clearmarks') { clearMarks(); buildSub(); return; } G.sub = k; sfx('click'); buildSub(); };
    tip(G.sub === 'unmark' ? (TOUCH ? 'Drag one finger over blue marked blocks to unmark them. ' : 'Drag over blue marked blocks to unmark them. ') + 'Pick Mark to go back to marking.' : (TOUCH ? 'Drag one finger over brown earth to mark it for digging. Move the map with two fingers. ' : 'Drag over brown earth to mark it for digging. ') + 'Marked blocks turn blue. Drag over blue blocks to take the marks off. Bright gold blocks hold gold. Dark slate is bedrock.'); return; }
  if (!['rooms', 'traps', 'spells'].includes(G.tool)) { el.classList.add('hidden'); tip(G.tool === 'dig' ? 'Drag over brown earth to mark it for digging. Gold ore blocks hold gold. Dark slate is bedrock and cannot be dug. Drag again to unmark.' : 'Tap your creature to grab, tap your floor to drop, double-tap to slap. Tap a Fire Pit, Rolling Barrel or Storm Pillar to fire it.'); return; }
  el.classList.remove('hidden'); let html = '';
  if (G.tool === 'rooms') html = ROOM_ORDER.map(k => `<button class="chip ${G.sub === k ? 'on' : ''}" data-k="${k}"><img src="assets/icons/r_${k}.png" alt="">${ROOMS[k].name}<small>${ROOMS[k].cost}/tile</small></button>`).join('') + `<button class="chip ${G.sub === 'sellroom' ? 'on' : ''}" data-k="sellroom">✖ Sell<small>half back</small></button>`;
  if (G.tool === 'traps') html = TRAP_ORDER.map(k => { const ok = W.canTrap(tm, k); return `<button class="chip ${G.sub === k ? 'on' : ''} ${ok ? '' : 'lock'}" data-k="${k}"><img src="assets/icons/t_${k}.png" alt="">${TRAPS[k].name}<small>${ok ? TRAPS[k].cost : 'Workshop ' + TRAPS[k].workshop}</small></button>`; }).join('') + `<button class="chip ${G.sub === 'selltrap' ? 'on' : ''}" data-k="selltrap">✖ Sell<small>half back</small></button>` + `<button class="chip" data-k="imp">Buy imp<small>${W.impPrice(tm) || 'max'}</small></button>`;
  if (G.tool === 'spells') html = SPELL_ORDER.map(k => { const ok = W.libraryTiles(tm) >= SPELLS[k].library; return `<button class="chip ${G.sub === k ? 'on' : ''} ${ok ? '' : 'lock'}" data-k="${k}"><img src="assets/icons/s_${k}.png" alt="">${SPELLS[k].name}<small>${ok ? SPELLS[k].mana + ' mana' : 'Library ' + SPELLS[k].library}</small></button>`; }).join('');
  el.innerHTML = html;
  el.onclick = (e) => { const b = e.target.closest('.chip'); if (!b) return; if (b.dataset.k === 'imp') { buyImp(); buildSub(); return; } G.sub = b.dataset.k; sfx('click'); buildSub(); if (G.pend) showPend(); };
  const d = ROOMS[G.sub] || TRAPS[G.sub] || SPELLS[G.sub]; tip(d ? d.blurb + (TRAPS[G.sub]?.manual ? ' You can fire it by hand.' : '') + (TOUCH && G.tool === 'rooms' ? ' Drag one finger over your blue floor to place it. Move the map with two fingers.' : '') : G.sub === 'sellroom' ? 'Tap a room tile to sell it.' : 'Tap a trap or door to sell it.');
}
const TOUCH = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
function buyImp() { const W = G.W, tm = G.team; if (!W) return; const p = W.impPrice(tm); if (!p) return note('You have the most imps you can have.'); if (W.buyImp(tm)) { sfx('coin'); note('A new imp is ready to dig.'); } else note('An imp costs ' + p + ' gold.'); }
$('impBtn').onclick = (e) => { e.stopPropagation(); buyImp(); };
let tipT = 0; function tip(t) { const el = $('tip'); el.textContent = t; el.classList.remove('hidden'); tipT = 5; }

// ---------- army panel ----------
function renderArmy() {
  const el = $('army'); if (el.classList.contains('hidden') || !G.W) return;
  const W = G.W, tm = G.team; const cr = W.creatures(tm).filter(u => !u.dead).sort((a, b) => (a.mode === b.mode ? 0 : a.mode === 'raid' ? -1 : 1) || b.maxhp - a.maxhp);
  const pris = W.units.filter(u => u.prisoner && u.captor === tm && !u.dead);
  const canRaid = G.mode === 'raid' || W.phase === 'clash' || W.phase === 'final' || G.mode === 'home';
  el.innerHTML = `<div class="row" style="justify-content:space-between"><b>Army · ${cr.length}</b><button class="btn small" id="aClose">Close</button></div>
    <div class="row"><button class="btn small" id="aSend">Send all</button><button class="btn small" id="aHalf">Send half</button><button class="btn small" id="aRecall">Recall all</button></div>
    ${canRaid ? '' : '<div class="tag" style="font-size:12px">Raiders leave when the seal opens.</div>'}
    <div class="list">${cr.map(u => { const d = CREATURES[u.kind]; const mood = u.happy < 30 ? '😠' : u.happy < 60 ? '😐' : '🙂'; return `<div class="ar"><img class="dot" src="assets/icons/c_${u.kind}.png" alt=""><div class="nm">${d.name} <small>Lv ${u.lvl} · ${mood}${u.held ? ' · in hand' : ''}${u.carry ? ' · carrying ' + Math.round(u.carry) : ''}</small><div class="hp"><div style="width:${Math.round(u.hp / u.maxhp * 100)}%"></div></div></div><button data-id="${u.id}" data-a="look">👁</button><button data-id="${u.id}" data-a="mode" class="${u.mode === 'raid' ? 'raid' : u.post === 'heart' ? 'heart' : ''}">${u.mode === 'raid' ? 'Raider' : u.post === 'heart' ? '❤ Heart' : 'Guard'}</button></div>`; }).join('')}
    ${pris.length ? '<b>Prisoners</b>' + pris.map(u => `<div class="ar"><img class="dot" src="assets/icons/c_${u.kind}.png" alt=""><div class="nm">${CREATURES[u.kind].name}<small>${u.turning > 0 ? 'turning… ' + Math.ceil(u.turning) + 's' : 'Lv ' + u.lvl}</small></div><button data-id="${u.id}" data-a="turn">Turn</button><button data-id="${u.id}" data-a="ransom">Ransom</button></div>`).join('') : ''}</div>`;
  $('aClose').onclick = () => el.classList.add('hidden');
  const setAll = (frac, mode) => { const list = cr.filter(u => !u.held); const n = Math.ceil(list.length * frac); list.sort((a, b) => b.maxhp * CREATURES[b.kind].atk - a.maxhp * CREATURES[a.kind].atk).forEach((u, i) => W.setMode(tm, u.id, i < n ? mode : (mode === 'raid' ? u.mode : mode))); sfx('click'); renderArmy(); };
  $('aSend').onclick = () => setAll(1, 'raid'); $('aHalf').onclick = () => { cr.forEach(u => W.setMode(tm, u.id, 'guard')); setAll(0.5, 'raid'); }; $('aRecall').onclick = () => setAll(1, 'guard');
  el.querySelector('.list').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; const id = +b.dataset.id; const u = W.unitById(id);
    if (b.dataset.a === 'mode' && u) W.setMode(tm, id, u.mode === 'raid' ? 'heart' : u.post === 'heart' ? 'guard' : 'raid'); /* tap cycles Guard, Raider, Heart guard */
    if (b.dataset.a === 'look' && u) { G.view.camT.x = u.x; G.view.camT.z = u.z; }
    if (b.dataset.a === 'turn') W.turnPrisoner(tm, id); if (b.dataset.a === 'ransom') { W.ransom(tm, id); sfx('coin'); }
    sfx('click'); renderArmy(); };
}

// ---------- notifications ----------
export function note(text, say) {
  const el = document.createElement('div'); el.textContent = text; if (say) el.className = 'say';
  $('feed').prepend(el); setTimeout(() => { el.style.opacity = 0; setTimeout(() => el.remove(), 700); }, 5000);
  while ($('feed').children.length > 5) $('feed').lastChild.remove();
}

// ---------- input ----------
const ptrs = new Map(); let drag = null; let lastTap = { t: 0, id: -1 }; const keys = new Set();
canvas.addEventListener('pointerdown', (e) => {
  if (!G.W) return; canvas.setPointerCapture(e.pointerId); unlockAudio();
  if (e.isPrimary || (e.pointerType === 'touch' && ptrs.size && [...ptrs.values()].every(q => performance.now() - q.seen > 1500))) { ptrs.clear(); drag = null; } // a fresh gesture: forget fingers whose lift was missed
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), seen: performance.now(), btn: e.button, type: e.pointerType });
  if (ptrs.size >= 2) { if (G.view.rect) G.view.rect.visible = false; if (drag && drag.kind === 'paint') G.view.showSel(G.pend ? selCells(G.pend.a, G.pend.b) : []); drag = { kind: 'pinch' }; return; }
  const paint = (G.tool === 'dig' || G.tool === 'rooms') && e.button === 0 && !possessed();
  const p = G.view.pick(e.clientX, e.clientY);
  drag = { kind: paint && p ? 'paint' : (e.pointerType === 'mouse' && (e.button === 2 || e.button === 1)) ? 'turn' : 'pan', start: p, cur: p, moved: false, cam: { x: G.view.camT.x, z: G.view.camT.z }, btn: e.button };
  if (drag.kind === 'paint' && G.tool === 'dig') { const t0 = G.W.tile(p.tx, p.tz); drag.off = G.sub === 'unmark' || !!(t0 && t0.mark[G.team]); G.digOff = drag.off; G.view.showSel(selCells(p, p)); }
  if (drag.kind === 'paint' && G.tool === 'rooms') G.view.showSel(selCells(p, p));
});
canvas.addEventListener('pointermove', (e) => {
  if (!G.W) return; const pt = ptrs.get(e.pointerId);
  const p = G.view.pick(e.clientX, e.clientY); if (p) { G.view.hover.position.x = p.tx + 0.5; G.view.hover.position.z = p.tz + 0.5; G.view.hand.position.x = p.x; G.view.hand.position.z = p.z; }
  if (!pt) return; const dx = e.clientX - pt.x, dy = e.clientY - pt.y; pt.x = e.clientX; pt.y = e.clientY; pt.seen = performance.now();
  if (Math.hypot(pt.x - pt.sx, pt.y - pt.sy) > 8 && drag) drag.moved = true;
  if (!drag) return;
  if (drag.kind === 'pinch' && ptrs.size === 2) {
    const [a, b] = [...ptrs.values()]; const d = Math.max(20, Math.hypot(a.x - b.x, a.y - b.y)); if (drag.d) { const r = drag.d / d; if (drag.zm) G.view.camT.dist = clamp(G.view.camT.dist * r, 8, 40); else if (Math.abs(Math.log(drag.zr = (drag.zr || 1) * r)) > 0.06) drag.zm = true; } drag.d = d;
    const ang = Math.atan2(b.y - a.y, b.x - a.x); if (drag.ang != null) { let da = ang - drag.ang; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2; if (drag.rot) G.view.camT.yaw += da; else if (Math.abs(drag.tw = (drag.tw || 0) + da) > 0.17) drag.rot = true; } drag.ang = ang; // only a real two-finger twist turns the camera, the same way the fingers turn
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; if (drag.mx != null) { const s = G.view.camT.dist / Math.max(400, canvas.clientHeight * 0.9) * 1.3; const [wx, wz] = rotMove(mx - drag.mx, my - drag.my, G.view.camCur.yaw); G.view.camT.x -= wx * s; G.view.camT.z -= wz * s; clampCam(); } drag.mx = mx; drag.my = my; return;
  }
  if (drag.kind === 'turn') { G.view.camT.yaw -= dx * 0.008; return; }
  if (drag.kind === 'pan' && !possessed()) { const s = G.view.camT.dist / Math.max(400, canvas.clientHeight * 0.9) * 1.3; const [wx, wz] = rotMove(dx, dy, G.view.camCur.yaw); G.view.camT.x -= wx * s; G.view.camT.z -= wz * s; clampCam(); }
  if (drag.kind === 'paint' && p) { drag.cur = p; G.view.showSel(selCells(drag.start, p)); }
});
const endPtr = (e) => {
  if (!G.W) return; const pt = ptrs.get(e.pointerId); ptrs.delete(e.pointerId);
  if (!drag || !pt) { return; }
  if (drag.kind === 'pinch') { if (ptrs.size === 1) { drag = { kind: 'pan', moved: true, btn: -1 }; } else if (ptrs.size === 0) drag = null; return; }
  const p = G.view.pick(e.clientX, e.clientY);
  if (drag.kind === 'paint') { G.view.rect.visible = false; if (drag.start && (drag.cur || p)) { if (G.tool === 'rooms') setPend(drag.start, drag.cur || p); else { applyRect(drag.start, drag.cur || p); G.view.showSel([]); buildSub(); } } }
  else if (!drag.moved && p && drag.btn === 0 && !possessed()) tapAt(p, e);
  else if (drag.kind === 'turn' && drag.moved) { /* turned the camera */ }
  else if (!drag.moved && drag.btn === 2 && p) { /* right click: drop */ if (G.W.teams[G.team].hand.length) doDrop(p); }
  drag = null;
};
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr); canvas.addEventListener('lostpointercapture', (e) => { if (ptrs.has(e.pointerId)) endPtr(e); });
window.addEventListener('blur', () => { ptrs.clear(); drag = null; });
canvas.addEventListener('contextmenu', e => e.preventDefault());
canvas.addEventListener('wheel', (e) => { e.preventDefault(); G.view.camT.dist = clamp(G.view.camT.dist * (1 + Math.sign(e.deltaY) * 0.12), 8, 40); }, { passive: false });
window.addEventListener('keydown', (e) => {
  if (!G.W || G.screen !== 'hud') return; keys.add(e.key.toLowerCase());
  const k = e.key.toLowerCase();
  if (possessed()) { if (k === 'escape') G.W.unpossess(G.team); if (k === ' ' || k === 'j') posCtrl().attack = true; if (k === 'shift' || k === 'k' || k === 'q') posCtrl().ability = true; return; }
  if (k >= '1' && k <= '5') setTool(TOOLS[+k - 1][0]);
  if (k === '=' || k === '+') zoom(CAM, -1); if (k === '-' || k === '_') zoom(CAM, 1);
  if (k === 'tab') { e.preventDefault(); setTool('army'); }
  if (k === ' ') { e.preventDefault(); $('ready').click(); }
  if (k === 'escape') { if (G.pend) cancelPend(); else setTool('hand'); }
  if (k === 'enter' && G.pend) $('cfOk').click();
  if (k === 'z') camUI.act('l'); if (k === 'x') camUI.act('r'); if (k === 'v') camUI.act('v');
});
window.addEventListener('keyup', (e) => { keys.delete(e.key.toLowerCase()); if (possessed() && (e.key === ' ' || e.key.toLowerCase() === 'j')) posCtrl().attack = false; });
canvas.addEventListener('mousedown', (e) => { if (possessed() && e.button === 0) posCtrl().attack = true; });
canvas.addEventListener('mouseup', () => { if (possessed()) posCtrl().attack = false; });
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function clampCam() { const W = G.W; G.view.camT.x = clamp(G.view.camT.x, 0, W.W); G.view.camT.z = clamp(G.view.camT.z, 0, W.H + 4); }
function showRect(a, b) { const r = G.view.rect; const x0 = Math.min(a.tx, b.tx), x1 = Math.max(a.tx, b.tx), z0 = Math.min(a.tz, b.tz), z1 = Math.max(a.tz, b.tz); r.visible = true; r.scale.set(x1 - x0 + 1, 1, z1 - z0 + 1); r.position.set((x0 + x1 + 1) / 2, G.tool === 'dig' ? 1.36 : 0.1, (z0 + z1 + 1) / 2); }
const box = (a, b) => [Math.min(a.tx, b.tx), Math.max(a.tx, b.tx), Math.min(a.tz, b.tz), Math.max(a.tz, b.tz)];
// which tiles a drag would touch, and the colour each shows: blue mark, red unmark or sell, green build, dim red where a room can't go
function selCells(a, b) {
  const W = G.W, tm = G.team; const [x0, x1, z0, z1] = box(a, b); const out = []; if ((x1 - x0 + 1) * (z1 - z0 + 1) > 400) return out;
  for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) { const t = W.tile(x, z); if (!t) continue;
    if (G.tool === 'dig') { if (!DIGGABLE.has(t.t) || !(t.seen[tm] || W.mode === 'home')) continue; if (G.digOff) { if (t.mark[tm]) out.push([x, z, 1.53, 0xff4a4a]); } else out.push([x, z, 1.53, 0x4fc8ff]); continue; }
    if (G.tool === 'rooms') { if (DIGGABLE.has(t.t) || t.t === TILE.HARD) continue; if (G.sub === 'sellroom') { if (t.own === tm && t.t === TILE.ROOM) out.push([x, z, 0.1, 0xff4a4a]); continue; }
      out.push([x, z, 0.1, t.own === tm && t.t === TILE.CLAIM ? 0x5dff8a : 0x7a2a2a]); } }
  return out;
}
function countMarks() { const W = G.W, tm = G.team; let n = 0; for (let z = 0; z < W.H; z++) for (let x = 0; x < W.W; x++) if (W.tile(x, z)?.mark[tm]) n++; return n; }
function clearMarks() { const W = G.W, tm = G.team; let n = 0; for (let z = 0; z < W.H; z++) for (let x = 0; x < W.W; x++) if (W.tile(x, z)?.mark[tm] && W.markDig(tm, x, z, false)) n++; G.view.refreshMap(true); if (n) { sfx('click'); note(`Took the marks off ${n} blocks.`); } }
// rooms: a drag or tap picks tiles first (highlighted), then Build places them or Cancel lets them go
function setPend(a, b) { G.pend = { a, b }; showPend(); }
function showPend() {
  const W = G.W, tm = G.team; if (!G.pend) return; const cells = selCells(G.pend.a, G.pend.b); G.view.showSel(cells);
  const sell = G.sub === 'sellroom'; const ok = cells.filter(c => c[3] === (sell ? 0xff4a4a : 0x5dff8a)).length; const R = ROOMS[G.sub];
  if (!ok) { cancelPend(); note(sell ? 'Pick tiles of one of your rooms to sell.' : 'Rooms go on your claimed floor (the blue tiles).'); return; }
  $('cfTxt').innerHTML = sell ? `Sell ${ok} room tile${ok > 1 ? 's' : ''}` : `${R.name} on ${ok} tile${ok > 1 ? 's' : ''} · 💰${ok * R.cost}${ok * R.cost > W.goldOf(tm) ? ' (not enough gold)' : ''}`;
  $('cfOk').textContent = sell ? '✔ Sell' : '✔ Build'; $('confirm').classList.remove('hidden');
}
function cancelPend() { G.pend = null; if (G.view) G.view.showSel([]); const c = $('confirm'); if (c) c.classList.add('hidden'); }
$('cfOk').onclick = () => { if (!G.pend) return; const { a, b } = G.pend; cancelPend(); applyRect(a, b); buildSub(); };
$('cfNo').onclick = () => { cancelPend(); sfx('click'); };
function applyRect(a, b) {
  const W = G.W, tm = G.team; const x0 = Math.min(a.tx, b.tx), x1 = Math.max(a.tx, b.tx), z0 = Math.min(a.tz, b.tz), z1 = Math.max(a.tz, b.tz);
  if ((x1 - x0 + 1) * (z1 - z0 + 1) > 220) { note('That area is too big. Drag a smaller box.'); return; }
  let n = 0, fail = 0;
  if (G.tool === 'dig') {
    const on = !G.digOff;
    for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) { const t = W.tile(x, z); if (!t || !DIGGABLE.has(t.t) || !(t.seen[tm] || W.mode === 'home')) continue; if (W.markDig(tm, x, z, on)) n++; else fail++; }
    if (n) sfx('click'); if (!n && fail) note('You cannot dig past the seal.'); G.view.refreshMap(true); return;
  }
  if (G.tool === 'rooms') {
    let gold = 0; for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) { if (G.sub === 'sellroom') { if (W.sellRoom(tm, x, z)) n++; continue; } const t = W.tile(x, z); if (!t || t.own !== tm || t.t !== TILE.CLAIM) continue; if (W.placeRoom(tm, x, z, G.sub)) { n++; gold += ROOMS[G.sub].cost; } else fail++; }
    if (n) { sfx('build'); G.view.refreshMap(true); } if (fail && !n) note(`Not enough gold. ${ROOMS[G.sub]?.name || 'Rooms'} cost ${ROOMS[G.sub]?.cost} per tile.`); else if (!n) note('Rooms go on your claimed floor (the blue tiles).');
  }
}
function unitAt(p, pred) { return G.W.nearestUnit(p.x, p.z, u => pred(u) && G.W.canSee(G.team, u), 0.75); }
function tapAt(p, e) {
  if (G.mode === 'replay') return;
  const W = G.W, tm = G.team; const t = W.tile(p.tx, p.tz);
  if (G.tool === 'hand') {
    const now = performance.now();
    const mine = unitAt(p, u => u.team === tm && !u.prisoner);
    if (mine && lastTap.id === mine.id && now - lastTap.t < 380) { if (W.slap(tm, mine.id)) sfx('slap'); else note('You can only slap on your own ground.'); lastTap = { t: 0, id: -1 }; return; }
    if (t && t.trap && t.trap.team === tm && TRAPS[t.trap.type].manual && t.trap.built) { if (W.triggerTrap(tm, p.tx, p.tz)) { sfx('boom'); return; } else { note('That trap is still rearming.'); return; } }
    if (mine) { lastTap = { t: now, id: mine.id };
      setTimeout(() => { if (lastTap.id !== mine.id || lastTap.t !== now) return; if (W.grab(tm, mine.id)) { sfx('grab'); voice('select', roleOf(mine.kind)); renderHand(); } else note('You can only grab creatures standing on your own ground.'); }, 300); return; }
    if (W.teams[tm].hand.length) { doDrop(p); return; }
    const foe = unitAt(p, u => u.team !== tm); if (foe) { tip(`${foe.kind === 'imp' ? 'Imp' : CREATURES[foe.kind].name} (enemy) · ${Math.round(foe.hp)} hp`); return; }
    if (t && t.t === TILE.ROOM) tip(`${ROOMS[t.room].name}${t.own === tm ? '' : ' (enemy)'} · ${Math.round(t.hp)} hp${t.room === 'treasury' && t.own === tm ? ' · ' + Math.round(t.gold) + ' gold' : ''}`);
    return;
  }
  if (G.tool === 'rooms') { setPend(p, p); return; }
  if (G.tool === 'traps') {
    if (G.sub === 'selltrap') { if (W.sellTrap(tm, p.tx, p.tz)) sfx('coin'); return; }
    if (!W.canTrap(tm, G.sub)) { note(W.workshopTiles(tm) < TRAPS[G.sub].workshop ? `${TRAPS[G.sub].name} needs a Workshop of ${TRAPS[G.sub].workshop} tiles.` : 'Only cheap traps and doors can be built during a clash.'); return; }
    if (W.placeTrap(tm, p.tx, p.tz, G.sub)) { sfx('build'); G.view.refreshTraps(); } else note(t && t.own === tm ? (t.trap ? 'There is already a trap there.' : `Not enough gold (${TRAPS[G.sub].cost}).`) : 'Traps go on your own claimed floor.');
    return;
  }
  if (G.tool === 'spells') {
    const sp = G.sub; if (W.libraryTiles(tm) < SPELLS[sp].library) { note(`${SPELLS[sp].name} needs a Library of ${SPELLS[sp].library} tiles.`); return; }
    if (W.teams[tm].mana < SPELLS[sp].mana) { note('Not enough mana.'); return; }
    let ok;
    if (sp === 'possess' || sp === 'speed') { const u = unitAt(p, u => u.team === tm && u.kind !== 'imp' && !u.prisoner); if (!u) { note('Tap one of your creatures.'); return; } ok = W.castSpell(tm, sp, p.x, p.z, u.id); if (ok && sp === 'possess') { setTool('hand'); } }
    else ok = W.castSpell(tm, sp, p.x, p.z);
    if (ok) sfx(sp === 'lightning' ? 'zap' : 'spell'); else if (sp === 'cavein') note('Cave-In works on open tunnel floor you can see.');
  }
}
function doDrop(p) { const W = G.W, tm = G.team; const T = W.teams[tm]; const id = G.handSel >= 0 && T.hand.includes(G.handSel) ? G.handSel : -1; if (W.drop(tm, p.tx, p.tz, id)) { sfx('drop'); G.handSel = -1; renderHand(); } else note('Drop creatures on your own ground.'); }
function renderHand() {
  const W = G.W; if (!W) return; const T = W.teams[G.team];
  $('handTray').innerHTML = T.hand.map(id => { const u = W.unitById(id); if (!u) return ''; const c = u.kind === 'imp' ? 0xd0503a : CREATURES[u.kind].color; return `<button data-id="${id}" class="${G.handSel === id ? 'sel' : ''}" ><img src="assets/icons/c_${u.kind}.png" alt="">${u.kind === 'imp' ? 'Imp' : CREATURES[u.kind].name.slice(0, 5)}</button>`; }).join('');
  $('handTray').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; G.handSel = +b.dataset.id; renderHand(); };
}

// ---------- possession ----------
const possessed = () => G.W && G.W.teams[G.team].possess ? G.W.unitById(G.W.teams[G.team].possess) : null;
const posCtrl = () => possessed()?.ctrl || {};
let joy = null;
$('joy').addEventListener('pointerdown', (e) => { joy = { id: e.pointerId, cx: e.clientX, cy: e.clientY }; $('joy').setPointerCapture(e.pointerId); });
$('joy').addEventListener('pointermove', (e) => { if (!joy || e.pointerId !== joy.id) return; const dx = clamp(e.clientX - joy.cx, -50, 50), dy = clamp(e.clientY - joy.cy, -50, 50); joy.dx = dx / 50; joy.dy = dy / 50; $('joy').firstChild.style.transform = `translate(${dx}px,${dy}px)`; });
const joyEnd = () => { joy = null; $('joy').firstChild.style.transform = ''; }; $('joy').addEventListener('pointerup', joyEnd); $('joy').addEventListener('pointercancel', joyEnd);
const hold = (id, k) => { const b = $(id); b.addEventListener('pointerdown', (e) => { e.preventDefault(); posCtrl()[k] = true; }); b.addEventListener('pointerup', () => { if (k === 'attack') posCtrl()[k] = false; }); b.addEventListener('pointercancel', () => { posCtrl()[k] = false; }); };
hold('pAtk', 'attack'); hold('pAb', 'ability'); $('pExit').onclick = () => G.W.unpossess(G.team);
function updatePossess() {
  const u = possessed(); $('poss').classList.toggle('hidden', !u); $('bar').classList.toggle('hidden', !!u); $('sub').classList.toggle('hidden', !!u || !['dig', 'rooms', 'traps', 'spells'].includes(G.tool));
  if (!u) return; const c = u.ctrl; const cam = G.view.cam;
  // camera-relative movement
  let fx = 0, fz = 0; if (keys.has('w') || keys.has('arrowup')) fz -= 1; if (keys.has('s') || keys.has('arrowdown')) fz += 1; if (keys.has('a') || keys.has('arrowleft')) fx -= 1; if (keys.has('d') || keys.has('arrowright')) fx += 1;
  if (joy && joy.dx !== undefined) { fx = joy.dx; fz = joy.dy; }
  const fwd = { x: u.x - cam.position.x, z: u.z - cam.position.z }; const l = Math.hypot(fwd.x, fwd.z) || 1; fwd.x /= l; fwd.z /= l; const right = { x: -fwd.z, z: fwd.x };
  c.mx = fwd.x * -fz + right.x * fx; c.mz = fwd.z * -fz + right.z * fx;
  $('pInfo').textContent = `${CREATURES[u.kind].name} · ${Math.round(u.hp)} hp · ${Math.ceil(u.possessed)}s`;
  $('pAb').style.opacity = u.abilityCd > 0 ? 0.4 : 1;
}

// ---------- HUD ----------
function updateHud(dt) {
  const W = G.W; const tm = G.team; const T = W.teams[tm];
  G.hudT -= dt; if (G.hudT > 0) return; G.hudT = 0.2;
  const imps = W.units.filter(u => u.team === tm && u.kind === 'imp' && !u.dead).length; const cr = W.creatures(tm).length;
  const ip = W.impPrice(tm); $('impBtn').innerHTML = ip ? `＋ Imp<small>💰${ip}</small>` : 'Imps full'; $('impBtn').classList.toggle('poor', !ip || W.goldOf(tm) < ip); $('impBtn').classList.toggle('hidden', G.mode === 'raid');
  $('resP').innerHTML = `<div class="pill">💰 ${W.goldOf(tm)} <span style="color:var(--dim);font-size:11px">/ ${W.goldCap(tm)}</span></div><div class="pill">🔮 ${Math.floor(T.mana)}</div><div class="pill">👹 ${cr} · imps ${imps}</div>${cr && T.payTimer != null && !T.noSpawn ? `<div class="pill" title="Pay day: wages for your creatures">🪙 Pay in ${Math.ceil(T.payTimer)}s · ${W.wagesOf ? W.wagesOf(tm) : ''}</div>` : ''}`;
  if (G.mode === 'match') {
    $('phase').innerHTML = G.les && !LESSONS[G.les.i].match ? `Lesson ${G.les.i + 1}<small>${LESSONS[G.les.i].name}</small>` : `${PHASE_NAMES[W.phase] || W.phase} ${fmt(W.phaseLeft)}<small>${G.ranked ? `Ranked game ${G.series.game} · ${G.series.wins[0]}-${G.series.wins[1]}` : 'Round ' + (W.phaseIdx + 1) + ' of 4'}</small>`;
    $('ready').classList.toggle('hidden', !(W.phase === 'build' || W.phase === 'rebuild') || !!(G.les && !LESSONS[G.les.i].match));
    const st = (a) => '★'.repeat(W.stars(a)) + '☆'.repeat(3 - W.stars(a)); const op = 1 - tm;
    $('score').innerHTML = `<div class="sr"><span style="color:var(--blue)">You</span><span class="stars">${st(tm)}</span></div><div class="sr"><span>${Math.round(W.destruction(op) * 100)}% wrecked</span><span>💰${Math.round(T.stats.stolen)} ☠${T.stats.kills}</span></div><div class="sr" style="margin-top:3px"><span style="color:var(--red)">Rival</span><span class="stars">${st(op)}</span></div><div class="sr"><span>${Math.round(W.destruction(tm) * 100)}% wrecked</span><span>💰${Math.round(W.teams[op].stats.stolen)} ☠${W.teams[op].stats.kills}</span></div>`;
  } else if (G.mode === 'replay') Home.replayHud(G, api); else Home.hud(G, api);
  if (!$('army').classList.contains('hidden')) renderArmy();
  renderHand(); drawMini();
  if (tipT > 0) { tipT -= 0.2; if (tipT <= 0) $('tip').classList.add('hidden'); }
}
$('ready').onclick = () => { const W = G.W; if (!W || G.mode !== 'match') return; if (G.net && (W.phase === 'build' || W.phase === 'rebuild')) { if (G.role === 'guest') G.net.send({ t: 'ready' }); else readyUp(0); note('Ready! Waiting for your rival.'); sfx('click'); return; } if (W.phase === 'build' || W.phase === 'rebuild') { W.phaseLeft = Math.min(W.phaseLeft, 3); note('Ready! The rival keeper is ready too.'); sfx('click'); } };
function drawMini() {
  const W = G.W, c = $('mini'); if (!c || c.offsetParent === null) return; const g = c.getContext('2d'); const sx = c.width / W.W, sz = c.height / W.H; const tm = G.team;
  g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
  for (let z = 0; z < W.H; z++) for (let x = 0; x < W.W; x++) { const t = W.tiles[z * W.W + x]; if (!t.seen[tm]) continue; let col = null;
    if (t.t === TILE.SEAL) col = '#702030'; else if (t.t === TILE.GOLD) col = '#806a20'; else if (W.isWalk(t)) col = t.own === tm ? '#2a5a9a' : t.own >= 0 ? '#9a2a2a' : '#4a3a2c'; else if (t.mark[tm]) col = '#a06020';
    if (col) { g.fillStyle = col; g.fillRect(x * sx, z * sz, sx + 0.5, sz + 0.5); } }
  for (const u of W.units) { if (u.dead || u.held || !W.canSee(tm, u)) continue; g.fillStyle = u.team === tm ? '#9fd0ff' : '#ff8080'; g.fillRect(u.x * sx - 1, u.z * sz - 1, 2.5, 2.5); }
  const v = G.view.camCur; g.strokeStyle = '#fff'; g.strokeRect((v.x - v.dist * 0.6) * sx, (v.z - v.dist * 0.45) * sz, v.dist * 1.2 * sx, v.dist * 0.8 * sz);
}
$('mini').addEventListener('pointerdown', (e) => { const r = $('mini').getBoundingClientRect(); G.view.camT.x = (e.clientX - r.left) / r.width * G.W.W; G.view.camT.z = (e.clientY - r.top) / r.height * G.W.H; });

// ---------- events ----------
function updateAlert() { const b = $('alertBtn'); const A = G.alert; const on = !!(A && G.screen === 'hud' && performance.now() - A.t < 8000); b.classList.toggle('hidden', !on); if (on && b.textContent !== A.text) b.textContent = A.text; }
$('alertBtn').onclick = () => { const A = G.alert; if (!A) return; G.view.camT.x = A.x; G.view.camT.z = A.z + 2; sfx('click'); };
function handleEvents() {
  const W = G.W; const tm = G.team;
  for (const e of W.events) {
    G.view.onEvent(e);
    switch (e.type) {
      case 'note': if (e.team === tm) note(e.text); break;
      case 'slap': if (e.team === tm) { const u = G.W.unitById?.(e.id); voice('slap', u ? roleOf(u.kind) : 'fighter'); } break;
      case 'counter': if (e.team !== tm) { tip('⚔ Your rival is striking back!'); vo('rv_counter', { force: true }); } break;
      case 'boss': if (e.team === tm) { sfx('win'); api.achieve({ boss: true }); } break;
      case 'say': if (e.team === tm || e.team === undefined) { note(e.text, true); if (e.kind === 'heartHit' || e.kind === 'steal') announce('attack'); } else if (G.ais.length && RV[e.kind]) vo(RV[e.kind], { force: e.kind === 'heartHit' }); break;
      case 'phase': note(`${PHASE_NAMES[e.phase] || e.phase}: ${PHASE_TIPS[e.phase] || ''}`); sfx(e.phase === 'clash' || e.phase === 'final' ? 'horn' : 'bell'); if (e.phase === 'clash') announce('clash'); else if (e.phase === 'final') announce('final'); buildSub(); renderArmy(); break;
      case 'dug': if (e.team === tm && G.les) G.les.s.dug = (G.les.s.dug || 0) + 1; break;
      case 'over': if (W.endQueued) break; W.endQueued = true; if (G.les) { const l0 = G.les; setTimeout(() => { if (G.les === l0 && !l0.done) lessonOver(false, 'The match ended before the lesson goal.'); }, 400); } else if (G.mode === 'match') setTimeout(() => { if (G.W === W) finishMatch(false, e.result); }, 1200); else Home.onOver(G, api, e.result); break;
      case 'hit': if (W.vis[tm][W.idx(Math.floor(e.x), Math.floor(e.z))]) { G.fightT = 5; if (Math.random() < 0.3) sfx('hit'); } if (e.team === tm && G.mode !== 'raid' && W.unitById(e.id)?.kind !== undefined) { const src = W.tile(Math.floor(e.x), Math.floor(e.z)); const now = performance.now(); if (src && src.own === tm && (!G.attackAt || now - G.attackAt > 15000)) { G.attackAt = now; sfx('horn'); note('⚠ Your dungeon is under attack! Tap the alert to look.'); } if (src && src.own === tm) G.alert = { x: e.x, z: e.z, t: now, kind: 'attack', text: '⚠ Under attack' }; } break;
      case 'death': if (W.vis[tm][W.idx(Math.floor(e.x), Math.floor(e.z))]) sfx('die'); break;
      case 'stolen': if (e.team === tm) { sfx('coin'); note(`Your raiders brought home ${Math.round(e.amt)} gold!`); } else note(`The rival stole ${Math.round(e.amt)} of your gold.`); break;
      case 'heartDead': note(e.team === tm ? 'Your Heart was destroyed!' : 'You destroyed the rival Heart! ★'); sfx('boom'); break;
      case 'level': if (e.team === tm) { const u = W.unitById(e.id); if (u) note(`${CREATURES[u.kind].name} reached level ${e.lvl}.`); } break;
      case 'trap': if (e.team === tm) { sfx(e.trap === 'boulder' || e.trap === 'collapse' ? 'boom' : e.trap === 'lightning' ? 'zap' : 'trap'); G.alert = { x: e.x, z: e.z, t: performance.now(), kind: 'trap', text: '📷 ' + TRAPS[e.trap].name + ' fired' }; } break;
      case 'spawn': if (e.team === tm && e.kind) sfx('spawn'); break;
      case 'possess': if (e.team === tm) { note('You are inside the creature. Move, hit, use its power. 25 seconds.'); $('army').classList.add('hidden'); } break;
      case 'unpossess': if (e.team === tm) G.view.refreshMap(true); break;
    }
  }
  W.events.length = 0;
}

// ---------- results ----------
function finishMatch(quit, given) {
  if (G.role === 'watch' && G.W) { const r = given || G.W.result(); G.W = null; G.net?.close(); G.net = null; G.role = null; show('result'); $('result').innerHTML = `<div class="logo" style="font-size:34px">Match over</div><p class="tag">${r?.winner === 0 ? 'The host won' : 'The guest won'}${r?.why ? ' (' + r.why + ')' : ''}.</p><div class="row"><button class="btn" id="rMenu">Menu</button></div>`; $('rMenu').onclick = showMenu; return; }
  const W = G.W; if (!W || G.screen !== 'hud' || G.mode !== 'match') return;
  const me = G.team; let r = given ? JSON.parse(JSON.stringify(given)) : W.result(); if (quit) { r.winner = 1 - me; r.why = 'you left'; }
  { const won = r.winner === me, ai = G.ais.length > 0, flaw = won && W.teams[me].heartHp >= W.teams[me].heartMax; stopVoice(); setTimeout(() => { announce(r.winner < 0 ? 'time' : flaw ? 'flawless' : won ? 'win' : 'lose'); if (ai && r.winner >= 0) setTimeout(() => vo(won ? 'rv_lose' : 'rv_win', { force: true }), 1700); }, 250); }
  if (G.net && quit) G.net.send({ t: 'quit' });
  if (me === 1) { r = { ...r, winner: r.winner < 0 ? r.winner : 1 - r.winner, stars: [r.stars[1], r.stars[0]], pct: [r.pct[1], r.pct[0]], stolen: [r.stolen[1], r.stolen[0]], kills: [r.kills[1], r.kills[0]] }; }
  if (G.net) { const n = G.net; setTimeout(() => n.close(), 600); G.net = null; G.role = null; G.ranked = true; G.series = G.series || { wins: [0, 0], game: 1 }; }
  const won = r.winner === 0; const P = G.prof;
  const reward = Home.matchRewards(P, r, G.ranked, W);
  if (G.ranked && G.series) { if (r.winner >= 0) G.series.wins[r.winner]++; }
  const seriesDone = G.ranked && G.series && (G.series.wins[0] >= 2 || G.series.wins[1] >= 2);
  show('result'); sfx(won ? 'win' : 'lose'); const seasonPts = won ? 100 : 40; addSeasonXp(G.prof, seasonPts, 'delvewar'); const me0 = G.team; const newAch = checkAchievements(G.prof, ACHIEVEMENTS, { won, kills: r.kills?.[me0] || 0, stolen: r.stolen?.[me0] || 0, lost: r.stolen?.[1 - me0] || 0, boss: G.W ? G.W.creatures(me0).some(c => CREATURES[c.kind]?.boss) : false }); Home.saveProfile(G.prof);
  const st = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
  $('result').innerHTML = `<div class="big" style="color:${won ? 'var(--gold)' : r.winner < 0 ? '#ddd' : 'var(--red)'}">${won ? 'Victory' : r.winner < 0 ? 'Draw' : 'Defeat'}</div><div class="tag">🎟 +${seasonPts} season points</div>${newAch.map(x => `<div class="tag">🏅 ${x.name}: +${x.gems} 💎</div>`).join('')}
    <div class="tag">${r.winner < 0 ? 'Dead even.' : (won ? 'You won on ' : 'Rival won on ') + r.why + '.'} ${won ? QUIPS.win[0] : QUIPS.lose[0]}</div>
    <div class="card"><table><tr><th></th><th>You</th><th>Rival</th></tr>
    <tr><td>Stars</td><td class="stars3">${st(r.stars[0])}</td><td class="stars3">${st(r.stars[1])}</td></tr>
    <tr><td>Dungeon wrecked</td><td>${Math.round(r.pct[0] * 100)}%</td><td>${Math.round(r.pct[1] * 100)}%</td></tr>
    <tr><td>Gold stolen</td><td>${Math.round(r.stolen[0])}</td><td>${Math.round(r.stolen[1])}</td></tr>
    <tr><td>Kills</td><td>${r.kills[0]}</td><td>${r.kills[1]}</td></tr></table></div>
    <div class="card" style="text-align:center">${reward.lines.join('<br>')}</div>
    ${G.ranked ? `<div class="pill">Series ${G.series.wins[0]} - ${G.series.wins[1]}${seriesDone ? (G.series.wins[0] > G.series.wins[1] ? ' · You win the series!' : ' · Rival wins the series') : ''}</div>` : ''}
    <div class="row">${G.ranked && !seriesDone ? '<button class="btn gold" id="rNext">Next game</button>' : '<button class="btn gold" id="rAgain">Play again</button>'}<button class="btn" id="rHome">My Dungeon</button><button class="btn" id="rMenu">Menu</button></div>`;
  if ($('rNext')) $('rNext').onclick = () => { G.series.game++; startDraft(); };
  if ($('rAgain')) $('rAgain').onclick = () => { if (G.ranked) G.series = { wins: [0, 0], game: 1 }; startDraft(); };
  $('rHome').onclick = () => Home.enterHome(G, api); $('rMenu').onclick = showMenu;
  G.W = null;
}

// ---------- loop ----------
const STEP = 1 / 30;
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.1, (now - (G.last || now)) / 1000); G.last = now; updateAlert(); G.fightT = Math.max(0, (G.fightT || 0) - dt); musicMood(G.W && G.screen === 'hud' && G.fightT > 0 ? 1 : 0); if (G.screen === 'hud' && G.W) { const ch = perfTick(dt), sl = perfSlow(); if (ch || sl !== G.wasSlow) { G.wasSlow = sl; G.view.applyQuality(); } }
  const W = G.W;
  if (W && G.screen === 'hud') {
    // keyboard pan
    if (!possessed()) { const s = G.view.camT.dist * 0.9 * dt; let px = 0, pz = 0; if (keys.has('w') || keys.has('arrowup')) pz -= 1; if (keys.has('s') || keys.has('arrowdown')) pz += 1; if (keys.has('a') || keys.has('arrowleft')) px -= 1; if (keys.has('d') || keys.has('arrowright')) px += 1; if (px || pz) { const [wx, wz] = rotMove(px, pz, G.view.camCur.yaw); G.view.camT.x += wx * s; G.view.camT.z += wz * s; clampCam(); } }
    updatePossess();
    G.acc += dt; let n = 0;
    if (G.role === 'watch') smooth(W, dt);
    else if (G.role === 'guest') { G.inT -= dt; if (G.inT <= 0) { G.inT = 0.05; const pu = possessed(); G.net.send({ t: 'in', ctrl: pu ? pu.ctrl || {} : null }); } smooth(W, dt); }
    else if (G.mode === 'replay') { Home.replayTick(G, api, dt); G.acc = 0; }
    else { while (G.acc >= STEP && n < 5) { for (const a of G.ais) a.update(STEP); if (G.mode !== 'match') Home.tick(G, api, STEP); if (G.net) { const pu = W.unitById(W.teams[1].possess); if (pu) pu.ctrl = { ...G.remoteCtrl }; } W.step(STEP); G.acc -= STEP; n++; }
      if (G.net) { G.outEv.push(...W.events); G.snapT -= dt; if (G.snapT <= 0 || W.phase === 'over') { G.snapT = 1 / 12; G.net.send(G.sender.snap(W, G.outEv)); if (G.net.watchers?.length) { G.wSend ||= new Map(); for (const c of G.net.watchers) { if (!G.wSend.has(c)) G.wSend.set(c, new Sender()); G.net.sendTo(c, G.wSend.get(c).snap(W, G.outEv)); } } G.outEv = []; } } }
    if (G.W) { handleEvents(); lessonTick(); updateHud(dt); }
    G.view.hand.visible = !possessed(); G.view.hand.position.y = 1.6 + Math.sin(now / 300) * 0.08 + (W.teams[G.team].hand.length ? 0.3 : 0);
    G.view.hover.visible = !possessed();
    G.view.render(dt, possessed());
  } else if (G.view.W && G.screen !== 'hud' && G.loaded) {
    // slow fly-over behind menus
    G.view.camT.x += dt * 0.6; if (G.view.camT.x > G.view.W.W - 6) G.view.camT.x = 6; G.view.render(dt, null);
  } else if (!G.view.W && G.loaded) { const demo = new World({ seed: 7 }); demo.buildMatchMap(); demo.computeVis(); for (const t of demo.tiles) t.seen[0] = 1; G.view.setWorld(demo, 0); G.view.camT.dist = 30; }
}

// ---------- online ----------
function wrapGuest(W) { // the guest runs each action on its own copy for instant feedback and asks the host to do it for real
  for (const name of GUEST_ACTIONS) { const orig = W[name].bind(W); W[name] = (...a) => { G.net?.send({ t: 'cmd', c: name, a }); return orig(...a); }; }
}
function readyUp(team) { const W = G.W; if (!W) return; G.readies[team] = 1; if (G.readies[0] && G.readies[1] && (W.phase === 'build' || W.phase === 'rebuild')) { W.phaseLeft = Math.min(W.phaseLeft, 3); G.readies = [0, 0]; } }
function draftDone(st) { G.myDraft = { ban: st.bans[0], picks: st.picks[0] }; $('draft').innerHTML = '<div class="logo" style="font-size:30px">Waiting for your rival to draft…</div>'; if (G.role === 'guest') G.net.send({ t: 'draft', ...G.myDraft }); else tryStartOnline(); }
function fill(picks, banned, other) { const free = DRAFTABLE.filter(k => !banned.includes(k)); const out = picks.filter(k => !banned.includes(k) && DRAFTABLE.includes(k)).slice(0, 6); while (out.length < 6) { const k = free[Math.floor(Math.random() * free.length)]; if (!out.includes(k)) out.push(k); } return out; }
function tryStartOnline() {
  if (!G.myDraft || !G.oppDraft) return;
  const p0 = fill(G.myDraft.picks, [G.oppDraft.ban]), p1 = fill(G.oppDraft.picks || [], [G.myDraft.ban]); const seed = (Math.random() * 1e9) | 0;
  G.net.send({ t: 'start', seed, picks: [p0, p1] }); G.onlineStart = { t: 'start', seed, picks: [p0, p1] }; G.wSend = new Map(); G.net.broadcast(G.onlineStart); G.myDraft = G.oppDraft = null; startMatch([p0, p1], { seed, me: 0 }); note('Online battle! Dig toward the middle lane.');
}
function onNet(m) {
  const W = G.W;
  if (m.t === 'hello' && G.role === 'host') { G.net.send({ t: 'draftNow' }); $('modal').classList.add('hidden'); G.ranked = true; startDraft(); }
  else if (m.t === 'draftNow' && G.role === 'guest') { $('modal').classList.add('hidden'); G.ranked = true; startDraft(); }
  else if (m.t === 'draft' && G.role === 'host') { G.oppDraft = { ban: String(m.ban), picks: Array.isArray(m.picks) ? m.picks.map(String) : [] }; tryStartOnline(); }
  else if (m.t === 'start' && G.role === 'watch' && !G.W) { $('modal').classList.add('hidden'); startMatch(m.picks, { seed: m.seed, me: 0 }); note('👁 Watching. Nothing you tap changes the match.'); }
  else if (m.t === 'start' && G.role === 'guest') { G.myDraft = null; startMatch(m.picks, { seed: m.seed, me: 1 }); note('Online battle! Dig toward the middle lane.'); }
  else if (m.t === 'in' && G.role === 'host') G.remoteCtrl = m.ctrl && typeof m.ctrl === 'object' ? m.ctrl : {};
  else if (m.t === 'cmd' && G.role === 'host' && W && GUEST_ACTIONS.includes(m.c)) { const a = Array.isArray(m.a) ? m.a.slice() : []; a[0] = 1; try { W[m.c](...a); } catch (e) { console.warn(e); } }
  else if (m.t === 'ready' && G.role === 'host') readyUp(1);
  else if (m.t === 'quit') { if (G.W && G.screen === 'hud') { const r = G.W.result(); finishMatch(false, { ...r, winner: G.team, why: 'your rival left' }); } }
  else if (m.t === 'snap' && (G.role === 'guest' || G.role === 'watch') && W) applySnap(W, m);
}
function onNetClose() { const was = G.role; G.net = null; G.role = null; if (G.W && G.screen === 'hud' && G.mode === 'match') { note('Your rival left the battle.'); const r = G.W.result(); finishMatch(false, { ...r, winner: G.team, why: 'your rival left' }); } else if (was && G.screen !== 'result') { $('modal').classList.add('hidden'); showMenu(); } }
function onlineMenu() {
  const m = $('modal'); m.classList.remove('hidden');
  m.innerHTML = `<div class="card"><div class="logo" style="font-size:30px">Play online</div><div class="tag">Battle a real keeper. You both draft, then dig, trap and raid at the same time.</div>
  <button class="btn gold" id="oQuick">Quick match</button><div class="tag" style="font-size:12px">Finds anyone else who is looking right now.</div>
  <button class="btn" id="oMake">Make a room for a friend</button>
  <div class="row"><input id="oCode" maxlength="5" placeholder="CODE" autocapitalize="characters" style="width:110px;font-size:18px;text-align:center;border-radius:10px;border:2px solid #5a3a7a;background:#1a1026;color:#fff;padding:8px"><button class="btn small" id="oJoin">Join</button><button class="btn small" id="oWatch">👁 Watch</button></div>
  <div class="tag" id="oMsg"></div><button class="btn small" id="oClose">Close</button></div>`;
  m.onclick = null; const msg = (t) => { const el = $('oMsg'); if (el) el.textContent = t; };
  const fresh = () => { G.net?.close(); G.net = new Net('delvewar'); G.net.onmsg = onNet; G.net.onclose = onNetClose; G.net.onwatch = (c) => { if (G.W && G.onlineStart) G.net.sendTo(c, G.onlineStart); note('👁 Someone is watching your match.'); }; return G.net; };
  const joined = () => { G.role = G.net.role; if (G.role === 'guest') { G.net.send({ t: 'hello' }); msg('Connected. Starting the draft…'); } };
  $('oClose').onclick = () => { G.net?.close(); G.net = null; G.role = null; m.classList.add('hidden'); };
  $('oQuick').onclick = async () => { msg('Looking for a keeper…'); try { const r = await fresh().quick(() => { G.role = 'host'; msg('Keeper found!'); }, () => msg('Waiting for another keeper… keep this open.')); if (r === 'guest') joined(); } catch (e) { msg(e.message || 'Could not connect.'); } };
  $('oMake').onclick = async () => { const code = newCode(); msg('Making room…'); try { await fresh().host(code, () => { G.role = 'host'; msg('Friend joined!'); }); msg('Room code: ' + code + '. Send it to your friend and keep this open.'); } catch (e) { msg(e.message || 'Could not make a room.'); } };
  $('oWatch').onclick = async () => { const code = ($('oCode').value || '').trim().toUpperCase(); if (code.length < 5) return msg('Codes have 5 letters.'); msg('Connecting to ' + code + '…'); try { await fresh().watch(code); G.role = 'watch'; msg('Connected. The match shows once it starts.'); } catch (e) { msg(e.message || 'Could not watch.'); } };
  $('oJoin').onclick = async () => { const code = ($('oCode').value || '').trim().toUpperCase(); if (code.length < 5) return msg('Codes have 5 letters.'); msg('Joining ' + code + '…'); try { await fresh().join(code); joined(); } catch (e) { msg(e.message || 'Could not join.'); } };
}

// sound switches inside the menu popup: sound, music, recorded voices, and reading story text aloud with the device's voice
function sndRow() { setTimeout(sndHook, 0); return `<div class="row snd" style="flex-wrap:wrap;gap:6px;margin-top:8px">${['sound', 'music', 'voice', 'tts'].map(k => `<button class="btn small" data-snd="${k}">${{ sound: '🔊 Sound', music: '🎵 Music', voice: '🗣 Voices', tts: '📖 Read aloud' }[k]}: ${audioSettings[k] ? 'On' : 'Off'}</button>`).join('')}</div>`; }
function sndHook() { document.querySelectorAll('#modal [data-snd]').forEach(b => b.onclick = (e) => { e.stopPropagation(); const k = b.dataset.snd; audioSettings[k] = !audioSettings[k]; saveAudio(); b.textContent = b.textContent.replace(/: (On|Off)$/, ': ' + (audioSettings[k] ? 'On' : 'Off')); }); }
