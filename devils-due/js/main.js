import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { buildHell, buildAlley, makeDevil, ALLEY_X, ALLEY_Y } from './world.js';
import { Roulette } from './roulette.js';
import { DiceTable, Duel } from './dice.js';
import { Slots } from './slots.js';
import { Blackjack, Poker } from './cards.js';
import { CHIP_DEF, emojiTex, WHEEL_ORDER } from './textures.js';
import { initAudio, sfx, setMuted, isMuted } from './audio.js';
import { chipMats } from './betting.js';
import { loadArt, drawDevilPanel, trinketIcon, trinketURL, ART } from './art.js';
import { DevilActor, loadDevilAssets } from './devil3d.js';
import { modelClone, trinketURL3D, HAS_3D, propURL, dress, itemURL, ITEM_3D } from './models.js';
import { TUTORIALS } from './tutorials.js';
import * as D from './data.js';

const $ = id => document.getElementById(id);
const G = window.G = { denom: 5, mode: 'title', activeGame: null };
const GAME_NAMES = { roulette: 'ROULETTE', slots: 'INFERNO SLOTS', dice: 'HELLBONES', blackjack: 'BLACKJACK', poker: "DEVIL'S DRAW" };
const AY = ALLEY_Y;

// ---------------------------------------------------------------- renderer / scene
const renderer = new THREE.WebGLRenderer({ canvas: $('c3d'), antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.35;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = G.scene = new THREE.Scene(); scene.background = new THREE.Color(0x070303);
scene.fog = new THREE.Fog(0x120605, 10, 30);
const camera = G.camera = new THREE.PerspectiveCamera(50, 1, 0.03, 160);
function resize() {
  const w = window.innerWidth, h = window.innerHeight; renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.fov = w / h < 0.8 ? 72 : w / h < 1.2 ? 60 : 50; camera.updateProjectionMatrix();
  if (G.camT === undefined || G.camT >= 1) applyCam(G.curView);
}
window.addEventListener('resize', resize);

// physics
const world = G.world = new CANNON.World({ gravity: new CANNON.Vec3(0, -9.82, 0) });
world.allowSleep = true; world.broadphase = new CANNON.SAPBroadphase(world);
G.physMat = { die: new CANNON.Material('die'), wall: new CANNON.Material('wall') };
world.addContactMaterial(new CANNON.ContactMaterial(G.physMat.die, G.physMat.wall, { friction: 0.35, restitution: 0.35 }));
world.addContactMaterial(new CANNON.ContactMaterial(G.physMat.die, G.physMat.die, { friction: 0.3, restitution: 0.4 }));

(() => { // film grain
  const c = $('grain'), g = c.getContext('2d'); c.width = 256; c.height = 256;
  const id = g.createImageData(256, 256); for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  g.putImageData(id, 0, 0); c.style.width = '100%'; c.style.height = '100%'; c.style.imageRendering = 'pixelated';
})();

// ---------------------------------------------------------------- tap / hover
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
const items = [];
G.interact = {
  add(mesh, o) { this.remove(mesh); items.push({ mesh, ...o }); },
  remove(mesh) { const i = items.findIndex(x => x.mesh === mesh); if (i >= 0) items.splice(i, 1); },
};
function visibleChain(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }
function pick(x, y) {
  ndc.set(x / window.innerWidth * 2 - 1, -(y / window.innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera);
  const act = items.filter(it => (!it.enabled || it.enabled()) && visibleChain(it.mesh));
  const hits = ray.intersectObjects(act.map(a => a.mesh), false);
  if (!hits.length) return null; return act.find(a => a.mesh === hits[0].object);
}
let down = null, hovered = null; const tip = document.createElement('div'); tip.id = 'tip'; document.body.appendChild(tip);
const cv = $('c3d');
cv.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; initAudio(); });
cv.addEventListener('pointerup', e => {
  if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y;
  if (dx * dx + dy * dy < 200 && performance.now() - down.t < 700 && !G.uiBlock) { const it = pick(e.clientX, e.clientY); if (it) { it.onClick(); if (e.pointerType !== 'mouse') flashTip(it, e); } }
  else if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5 && !G.uiBlock) swipe(dx < 0 ? 1 : -1);
  down = null;
});
cv.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  const it = G.uiBlock ? null : pick(e.clientX, e.clientY);
  if (hovered && hovered !== it && hovered.hover) hovered.hover(false);
  if (it && it !== hovered && it.hover) it.hover(true);
  hovered = it; cv.style.cursor = it ? 'pointer' : 'default';
  if (it && it.label) { tip.textContent = typeof it.label === 'function' ? it.label() : it.label; tip.style.display = 'block'; tip.style.left = e.clientX + 14 + 'px'; tip.style.top = e.clientY + 14 + 'px'; }
  else tip.style.display = 'none';
});
window.addEventListener('keydown', e => { if (G.uiBlock) return; if (e.key === 'a' || e.key === 'ArrowLeft') swipe(-1); if (e.key === 'd' || e.key === 'ArrowRight') swipe(1); });
function flashTip(it, e) {
  if (!it.label) return; tip.textContent = typeof it.label === 'function' ? it.label() : it.label;
  tip.style.display = 'block'; tip.style.left = Math.min(e.clientX, window.innerWidth - 220) + 'px'; tip.style.top = Math.max(10, e.clientY - 50) + 'px';
  clearTimeout(flashTip.t); flashTip.t = setTimeout(() => tip.style.display = 'none', 1300);
}

// ---------------------------------------------------------------- camera
G.curView = null;
const camFrom = { pos: new THREE.Vector3(), look: new THREE.Vector3() }, camTo = { pos: new THREE.Vector3(), look: new THREE.Vector3() };
const camLook = new THREE.Vector3(); G.camT = 1; let camDur = 1, camEase = 'io';
function portraitAdjust(v) {
  const a = camera.aspect; const out = { pos: v.pos.clone(), look: v.look.clone() };
  if (a < 1) { const dir = out.pos.clone().sub(out.look); dir.multiplyScalar(a < 0.7 ? 1.6 : 1.2); out.pos.copy(out.look).add(dir); }
  return out;
}
function applyCam(v) { if (!v) return; const p = portraitAdjust(v); camera.position.copy(p.pos); camLook.copy(p.look); camera.lookAt(camLook); }
G.flyTo = (view, game, dur = 1.0, ease = 'io') => {
  const v = game ? { pos: game.group.localToWorld(view.pos.clone()), look: game.group.localToWorld(view.look.clone()) } : view;
  G.curView = v; G.camFollow = null; const p = portraitAdjust(v);
  camFrom.pos.copy(camera.position); camFrom.look.copy(camLook); camTo.pos.copy(p.pos); camTo.look.copy(p.look); G.camT = 0; camDur = dur; camEase = ease;
};
function updateCam(dt) {
  if (G.camT < 1) {
    G.camT = Math.min(1, G.camT + dt / camDur); const k = G.camT;
    const e = camEase === 'in' ? k * k * k : k < 0.5 ? 4 * k ** 3 : 1 - Math.pow(-2 * k + 2, 3) / 2;
    camera.position.lerpVectors(camFrom.pos, camTo.pos, e); camLook.lerpVectors(camFrom.look, camTo.look, e);
  }
  if (G.camFollow && G.camT >= 1) { const f = G.camFollow(); if (f) { const k = Math.min(1, dt * 4); camera.position.lerp(f.pos, k); camLook.lerp(f.look, k); } }
  const t = performance.now() / 1000, sw = G.mode === 'intro' ? 0.03 : 0; // no idle sway at the tables: the camera holds still
  camera.lookAt(camLook.x + Math.sin(t * 0.5) * sw, camLook.y + Math.sin(t * 0.7) * sw, camLook.z);
}

// ---------------------------------------------------------------- state
function freshState() {
  return {
    chips: D.START_CHIPS, tokens: 4, level: 0, luck: 0, vault: D.VAULT_START, nervous: 0,
    k: 0, demand: null, night: 0, roundsLeft: 0, paidToday: 0, relaunchUsed: 0,
    mementos: [], memLife: {}, memSlots: 5, ownedBalls: ['ivory'], balls: ['ivory'], ballSlots: 1, diceStyle: 'bone', ownedDice: ['bone'],
    tableMods: { gold: [], painted: {}, die3: false, hotReel: 0 }, haloUsed: false, tonight: 'roulette', lastGame: null,
    nightPaid: false, offers: null, rerolls: 0, redealt: false, stats: { won: 0, lost: 0, best: 0, rounds: 0, demands: 0 }, playedThisNight: 0,
    tutSeen: {}, finalStake: null,
  };
}
G.state = freshState();
G.mods = {
  list() { return G.state.mementos.map(id => D.MEMENTOS.find(m => m.id === id)).filter(Boolean); },
  sum(k) { return this.list().reduce((a, m) => a + (m.fx[k] || 0), 0); },
  has(id) { return G.state.mementos.includes(id); },
};
G.luck = () => G.state.luck || 0;
G.betLimit = () => { const base = D.BET_LIMITS[Math.min(G.state.level, D.BET_LIMITS.length - 1)]; return G.mods.list().reduce((a, m) => a * (m.fx.limitMult || 1), base); };
G.equippedBalls = () => G.state.balls.slice(0, G.state.ballSlots);
G.relaunchesLeft = () => 1 + G.mods.sum('relaunch') - G.state.relaunchUsed;
G.useRelaunch = () => { G.state.relaunchUsed++; };
G.roundFactor = () => (1 + G.mods.sum('allMult')) * (G.state.roundsLeft === 1 && G.mods.sum('lastDouble') ? G.mods.sum('lastDouble') : 1);
const demand = () => G.state.demand;
const target = () => demand() ? demand().targets[G.state.night] : 0;
const choosing = () => G.state.k >= D.CHOOSE_FROM;

// --- perk wear: every memento has a limit (rounds / nights / uses)
function wear(kind, id) {
  const s = G.state; const broke = [];
  for (const m of [...s.mementos]) {
    const L = D.MEM_LIFE[m]; if (!L || L[0] !== kind || (id && id !== m)) continue;
    s.memLife[m] = (s.memLife[m] ?? L[1]) - 1;
    if (s.memLife[m] <= 0) { s.mementos = s.mementos.filter(x => x !== m); delete s.memLife[m]; broke.push(D.MEMENTOS.find(x => x.id === m)); }
  }
  broke.forEach(m => ui.toast(`${m.name} crumbles`, 'Worn out. Buy more on the Wall.'));
  if (broke.length) { G.games.slots.drawPaytable(); G.games.poker.drawPay(-1); refreshRack(); }
}
G.useCharge = id => { if (G.mods.has(id)) wear('uses', id); };

// ---------------------------------------------------------------- UI
const ui = G.ui = {};
ui.info = t => { $('info').innerHTML = t || ''; };
ui.actions = list => {
  const row = $('actRow'); row.innerHTML = '';
  (list || []).forEach(a => { const b = document.createElement('button'); b.textContent = a.label; if (a.cls) b.className = a.cls; if (a.dis) b.disabled = true; b.onclick = () => { initAudio(); sfx.click(); a.fn(); }; row.appendChild(b); });
  navRow();
};
// look left (Wall) / right (Coffer) like turning in your seat
function navRow() {
  const nav = $('navRow'); nav.innerHTML = '';
  const free = G.mode === 'table' ? (!G.activeGame || !G.activeGame.canLeave || G.activeGame.canLeave()) : (G.mode === 'wall' || G.mode === 'coffer');
  if (!free || !['table', 'wall', 'coffer'].includes(G.mode)) { nav.style.display = 'none'; return; }
  nav.style.display = 'flex';
  const mk = (t, fn, on) => { const b = document.createElement('button'); b.className = 'sm' + (on ? ' teal' : ''); b.textContent = t; b.onclick = () => { sfx.click(); fn(); }; nav.appendChild(b); };
  mk('◀ Wall', () => look('wall'), G.mode === 'wall');
  mk('Table', () => look('table'), G.mode === 'table');
  mk('Coffer ▶', () => look('coffer'), G.mode === 'coffer');
  if (G.activeGame && TUTORIALS[G.activeGame.key] && G.mode === 'table') mk('?', () => tutorial(G.activeGame.key, true));
  if (choosing() && G.mode === 'table' && G.state.playedThisNight === 0 && G.activeGame && G.activeGame.canLeave()) mk('Switch table', chooseGame);
}
ui.chips = show => {
  const row = $('chipRow'); row.innerHTML = ''; row.style.display = show ? 'flex' : 'none'; if (!show) { $('betLine').textContent = ''; return; }
  const lim = G.betLimit(); const avail = CHIP_DEF.filter(c => c.v <= Math.max(25, lim / 2));
  if (!avail.find(c => c.v === G.denom)) G.denom = avail[Math.min(2, avail.length - 1)].v;
  avail.slice(-6).forEach(c => {
    const b = document.createElement('button'); b.className = 'chip' + (c.v === G.denom ? ' sel' : ''); b.style.background = c.col; b.style.color = c.edge; b.style.borderColor = c.edge;
    b.textContent = c.v >= 1000 ? c.v / 1000 + 'K' : c.v; b.onclick = () => { G.denom = c.v; sfx.chip(); ui.chips(true); }; row.appendChild(b);
  });
  ui.betLine();
};
ui.betLine = () => { const g = G.activeGame; if (!g || !g.betting || G.mode !== 'table') return; $('betLine').innerHTML = `Bet <b>${g.betting.total()}</b> / limit ${fmt(G.betLimit())}`; };
G.onBetChange = () => { ui.betLine(); if (G.activeGame && G.activeGame.actions && G.activeGame.phase === 'bet') G.activeGame.actions(); };
function fmt(n) { n = Math.round(n); const a = Math.abs(n); return a >= 1e9 ? (n / 1e9).toFixed(2) + 'B' : a >= 1e6 ? (n / 1e6).toFixed(2) + 'M' : a >= 1e5 ? (n / 1e3).toFixed(0) + 'K' : a >= 1e4 ? (n / 1e3).toFixed(1) + 'K' : String(n); }
ui.refresh = () => {
  const s = G.state; $('chipsV').textContent = fmt(s.chips); $('tokV').textContent = s.tokens; $('lvV').textContent = s.level + 1;
  $('luckV').textContent = s.luck ? `🍀${s.luck}` : '';
  if (demand()) {
    const t = target(); $('tgtV').textContent = `${fmt(s.paidToday)}/${fmt(t)}`; $('tgtM').style.width = Math.min(100, s.paidToday / t * 100) + '%';
    $('dayV').textContent = `R${(s.k || 0) + 1} · ${s.night + 1}/${demand().days}`; $('rndV').textContent = s.roundsLeft;
    const p = G.cofferPanel; if (p) { const g = p.ctx; g.fillStyle = '#0b1a0e'; g.fillRect(0, 0, 512, 256); g.fillStyle = s.paidToday >= t ? '#ffd34d' : '#7dff8a'; g.textAlign = 'center'; g.font = '700 38px Oswald'; g.fillText(`DAY ${s.night + 1} OF ${demand().days}  ·  ${s.roundsLeft} BETS`, 256, 60); g.font = '700 80px Oswald'; g.fillText(`${fmt(s.paidToday)} / ${fmt(t)}`, 256, 150); g.font = '700 34px Oswald'; g.fillText(s.paidToday >= t ? 'TITHE PAID' : 'TITHE DUE', 256, 215); g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < 256; y += 4) g.fillRect(0, y, 512, 2); p.tex.needsUpdate = true; }
  }
  const vp = G.vaultPanel; if (vp) { const g = vp.ctx; g.fillStyle = '#1a0805'; g.fillRect(0, 0, 512, 128); const f = Math.max(0, s.vault) / D.VAULT_START; g.fillStyle = f < 0.15 ? '#ff3a22' : f < 0.35 ? '#ff8a2a' : '#ffb02a'; g.textAlign = 'center'; g.font = '700 30px Oswald'; g.fillText("THE DEVIL'S VAULT", 256, 40); g.font = '700 54px Oswald'; g.fillText(Math.max(0, Math.round(s.vault)).toLocaleString('en-US'), 256, 100); vp.tex.needsUpdate = true; }
  ui.betLine();
};
ui.toast = (t, sub) => { const el = $('toast'); el.innerHTML = t + (sub ? `<small>${sub}</small>` : ''); el.classList.add('on'); clearTimeout(ui.toast.h); ui.toast.h = setTimeout(() => el.classList.remove('on'), 2000); };
ui.hud = on => { $('hud').style.display = on ? 'flex' : 'none'; $('panel').style.display = on ? 'flex' : 'none'; };
ui.modal = (html, wire) => { $('modalBody').innerHTML = html; $('modal').classList.add('on'); G.uiBlock = true; if (wire) wire($('modalBody')); };
ui.closeModal = () => { $('modal').classList.remove('on'); G.uiBlock = false; };
function fade(out, cb, ms = 900) { const f = $('fade'); f.style.transition = `opacity ${ms}ms`; f.style.opacity = out ? 1 : 0; if (cb) setTimeout(cb, ms); }
function flash() { const f = $('flash'); f.style.transition = 'none'; f.style.opacity = 1; requestAnimationFrame(() => { f.style.transition = 'opacity 1.2s'; f.style.opacity = 0; }); }

// dialogue
let dlgQ = [], dlgCb = null, typing = null;
function dialog(lines, cb) { dlgQ = lines.slice(); dlgCb = cb; $('dlg').classList.add('on'); G.uiBlock = true; nextLine(); }
function nextLine() {
  if (typing) { typing.finish(); return; }
  const l = dlgQ.shift();
  if (!l) { $('dlg').classList.remove('on'); G.uiBlock = false; const c = dlgCb; dlgCb = null; if (c) c(); return; }
  if (l.fn) { l.fn(); if (!l.text) { nextLine(); return; } }
  const nm = $('dlgName'); nm.className = 'h' + (l.who === 'you' ? ' you' : '');
  nm.textContent = l.who === 'devil' ? 'THE DEVIL' : l.who === 'you' ? 'YOU' : '';
  const el = $('dlgText'); el.style.fontStyle = l.who === 'narr' ? 'italic' : 'normal'; el.style.color = l.who === 'narr' ? '#b8ad98' : '';
  if (l.who === 'devil') { const sec = Math.min(4, l.text.length * 0.05); if (G.crt) { G.crt.talk = sec; G.crt.mood = l.mood || 'grin'; } activeDevil().say(sec, l.mood === 'laugh' ? 'laugh' : l.mood === 'angry' ? 'angry' : 'talk'); if (l.mood === 'laugh') sfx.laugh(); }
  let i = 0; const txt = l.text; el.textContent = '';
  const iv = setInterval(() => { i += 2; el.textContent = txt.slice(0, i); if (i % 4 === 0) sfx.type(); if (i >= txt.length) typing.finish(); }, 22);
  typing = { finish() { clearInterval(iv); el.textContent = txt; typing = null; } };
}
$('dlgBox').addEventListener('click', () => { initAudio(); nextLine(); });
G.devilSay = (text, mood = 'grin') => {
  if (G.crt) { G.crt.talk = 1.5; G.crt.mood = mood; }
  activeDevil().say(1.6, mood === 'laugh' ? 'laugh' : mood === 'angry' ? 'angry' : 'talk');
  const el = $('devilLine'); el.textContent = '“' + text + '”'; el.classList.add('on'); clearTimeout(G.devilSay.h); G.devilSay.h = setTimeout(() => el.classList.remove('on'), 2800);
};
G.crtMsg = (lines, sec = 2) => { if (!G.crt) return; G.crt.msg = lines; clearTimeout(G.crtMsg.h); G.crtMsg.h = setTimeout(() => { G.crt.msg = null; }, sec * 1000); };
function showResult(r) {
  const net = r.ret - r.bet; const el = $('result');
  el.innerHTML = `<div class="rh">${r.head || ''}</div>${(r.lines || []).map(l => `<div class="rl">${l}</div>`).join('')}<div class="rn ${net > 0 ? 'w' : net < 0 ? 'l' : ''}">${net > 0 ? '+' : ''}${fmt(net)}</div>`;
  el.classList.add('on'); clearTimeout(showResult.h); showResult.h = setTimeout(() => el.classList.remove('on'), 3600);
}
$('result').addEventListener('click', () => $('result').classList.remove('on'));

// ---------------------------------------------------------------- build the world
await loadArt(); // generated art first, so every surface uses it
buildHell(G); buildAlley(G);
const ORIGIN = new THREE.Vector3(0, 0, 0);
G.games = {
  roulette: new Roulette(G, ORIGIN, 0), slots: new Slots(G, ORIGIN, 0), dice: new DiceTable(G, ORIGIN, 0),
  blackjack: new Blackjack(G, ORIGIN, 0), poker: new Poker(G, ORIGIN, 0),
};
function showOnly(k) { for (const [n, g] of Object.entries(G.games)) g.group.visible = n === k; }
showOnly('roulette');
G.duel = new Duel(G, G.alley, new THREE.Vector3(0, 0.6, -0.35));
G.finalDuel = new Duel(G, G.hell, null, { tray: G.games.dice.tray });

// the Devil: one in the alley, one dealing in the casino
G.devilAlley = new DevilActor(G.alley, new THREE.Vector3(0, 0, -1.45), makeDevil());
G.devilAlley.root.visible = false;
G.devilHell = new DevilActor(G.hell, G.dealerSpot, makeDevil());
G.devil = G.devilAlley.fallback; // painted-head hookup target (legacy)
const activeDevil = () => (G.alley.visible && !G.hell.visibleOnly && G.mode !== 'table' && G.devilAlley.root.visible && camera.position.y > AY - 5) ? G.devilAlley : G.devilHell;
loadDevilAssets().then(a => { G.devilAlley.useModel(a); G.devilHell.useModel(a); });

G.interact.add(G.cofferHit, { onClick: () => openCoffer(), enabled: () => ['table', 'coffer', 'wall'].includes(G.mode) && (!G.activeGame || G.activeGame.canLeave()), label: () => `THE COFFER: pay today's goal (${fmt(G.state.paidToday)}/${fmt(target())})` });

// ---------------------------------------------------------------- Meshy coffer: body + a hinged lid that opens when you pay
{ const cb = G.cofferHit; const panels = G.coffer.children.filter(c => c !== cb);
  const hinge = G.cofferHinge = new THREE.Group(); hinge.position.set(0, 1.0, -0.5); G.coffer.add(hinge);
  Promise.all([dress(G.coffer, [], propURL('coffer_body'), { w: 1.7, h: 1.0, d: 1.0 }), dress(hinge, [], propURL('coffer_lid'), { w: 1.0, h: 0.42, d: 1.74, z: 0.5, y: -0.02, rotY: Math.PI / 2 })]).then(([b, l]) => {
    if (!b) return; cb.material.transparent = true; cb.material.opacity = 0; cb.material.depthWrite = false;
    panels.forEach(p => { if (p.geometry && p.geometry.parameters && p.geometry.parameters.width === 1.2) p.position.set(0, 1.85, 0.1); });
  });
}
G.openCoffer3D = () => { G.lidT = 2.2; };
// ---------------------------------------------------------------- the trinket wall + bell
const bell = new THREE.Group(); { const m = new THREE.MeshStandardMaterial({ color: 0xd9a531, metalness: 0.9, roughness: 0.25 });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), m); bell.add(dome);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.02, 20), new THREE.MeshStandardMaterial({ color: 0x1a1a1a })); base.position.y = -0.005; bell.add(base);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), m); knob.position.y = 0.115; bell.add(knob);
  bell.position.copy(G.bellSpot.pos); G.bellSpot.parent.add(bell);
  // Meshy bell; the simple dome stays as an invisible click target
  modelClone(propURL('bell'), 0.3, { base: true }).then(o => { if (!o) return; o.position.y = -0.015; bell.add(o); m.transparent = true; m.opacity = 0; m.depthWrite = false; base.visible = false; });
  [dome, knob].forEach(o => G.interact.add(o, { onClick: ringBell, enabled: () => G.mode === 'wall', label: () => `BELL: new stock for ${1 + G.state.rerolls} token${G.state.rerolls ? 's' : ''}`, hover: on => m.emissive.setHex(on ? 0x332200 : 0) }));
}
const servicesPlaque = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#1a0c06'; g.fillRect(0, 0, 512, 256); g.strokeStyle = '#d9a531'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 240);
  g.fillStyle = '#e9b949'; g.textAlign = 'center'; g.font = '700 54px Oswald'; g.fillText('SERVICES', 256, 100); g.font = '600 32px Oswald'; g.fillText('level up · redeal · bag', 256, 170);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.3), new THREE.MeshBasicMaterial({ map: t })); m.position.copy(G.servicesSpot.pos).add(new THREE.Vector3(0, 0.16, 0)); m.rotation.x = -0.5; G.servicesSpot.parent.add(m);
  G.interact.add(m, { onClick: openServices, enabled: () => G.mode === 'wall', label: 'Services: level up your bet limit, redeal today\'s game' });
  return m; })();
const memIdx = id => D.MEMENTOS.findIndex(m => m.id === id);
function memIcon(id, emoji, size = 52) { const u = ART.trinkets && memIdx(id) >= 0 ? trinketURL(memIdx(id), 128) : null; return u ? `<img src="${u}" alt="" style="width:${size}px;height:${size}px;vertical-align:middle">` : emoji; }
function offerDef(o) {
  const [kind, id] = o.split(':');
  if (kind === 'mem') { const m = D.MEMENTOS.find(x => x.id === id); return { kind, id, name: m.name, icon: m.icon, price: m.price, desc: m.desc, tag: { c: 'common', u: 'uncommon', r: 'rare', l: 'legendary' }[m.r], life: D.lifeText(id) }; }
  if (kind === 'boost') { const b = D.BOOSTS.find(x => x.id === id); return { kind, id, name: b.name, icon: b.icon, price: b.price, desc: b.desc, tag: 'boost · permanent', luck: b.luck }; }
  if (kind === 'ball') { const b = D.BALLS.find(x => x.id === id); return { kind, id, name: b.name, icon: b.icon, price: b.price, desc: b.desc + ' (Roulette)', tag: 'trick ball' }; }
  if (kind === 'dice') { const d = D.DICE_STYLES.find(x => x.id === id); return { kind, id, name: d.name, icon: '🎲', price: d.price, desc: d.desc + ' (Hellbones)', tag: 'dice' }; }
  const t = D.TABLE_MODS.find(x => x.id === id); return { kind, id, name: t.name, icon: t.icon, price: t.price, desc: t.desc, tag: 'table trick' };
}
function rollOffers() {
  const s = G.state; const pool = D.MEMENTOS.filter(m => !s.mementos.includes(m.id));
  const w = m => ({ c: 10, u: 6, r: 3, l: 1 })[m.r];
  const pickW = (arr, n) => { const out = []; const a = arr.slice(); while (out.length < n && a.length) { const tot = a.reduce((x, m) => x + w(m), 0); let r = Math.random() * tot; let i = 0; for (; i < a.length; i++) { r -= w(a[i]); if (r <= 0) break; } out.push(a.splice(Math.min(i, a.length - 1), 1)[0].id); } return out; };
  const out = pickW(pool, 5).map(id => 'mem:' + id);
  if (s.luck < D.LUCK_MAX && Math.random() < 0.55) out.push('boost:' + (Math.random() < 0.75 || s.luck >= D.LUCK_MAX - 1 ? 'luck1' : 'luck2'));
  const extras = [
    ...D.BALLS.filter(b => b.price > 0 && !s.ownedBalls.includes(b.id)).map(b => 'ball:' + b.id),
    ...D.DICE_STYLES.filter(d => d.price > 0 && !s.ownedDice.includes(d.id)).map(d => 'dice:' + d.id),
    ...D.TABLE_MODS.filter(t => !(t.once && s.tableMods['done_' + t.id]) && !(t.id === 'ballslot' && s.ballSlots >= D.MAX_BALLS) && !(t.id === 'memslot' && s.memSlots >= 8)).map(t => 'mod:' + t.id),
  ].sort(() => Math.random() - 0.5);
  while (out.length < 8 && extras.length) out.push(extras.pop());
  return out.slice(0, 8);
}
const tagCanvas = (txt, sub) => { const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#e9dcc0'; g.beginPath(); g.moveTo(20, 0); g.lineTo(256, 0); g.lineTo(256, 128); g.lineTo(20, 128); g.lineTo(0, 64); g.fill(); g.fillStyle = '#7a120d'; g.textAlign = 'center'; g.font = '700 58px Oswald'; g.fillText(txt, 138, 64); g.fillStyle = '#3a2618'; g.font = '600 24px Oswald'; g.fillText(sub || '', 138, 104); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const ITEM_IMG = { luck1: 'luck1', luck2: 'luck2', gildpocket: 'gildpocket', paintred: 'paintred', paintblack: 'paintblack', ballslot: 'ballslot', memslot: 'memslot', die3: 'die3', reel: 'reel', blood: 'blood', obsidian: 'obsidian' };
function offerImage(d) { const k = d.kind === 'ball' ? 'ballbox' : ITEM_IMG[d.id]; return k ? `art/src/props/${k}.jpg` : null; }
function buildWall() {
  const s = G.state; if (!s.offers) s.offers = rollOffers();
  G.wallSlots.forEach((slot, i) => {
    if (slot.group) { slot.group.traverse(o => G.interact.remove(o)); G.trinketWall.remove(slot.group); slot.group = null; }
    const o = s.offers[i]; if (!o) return; const d = offerDef(o);
    const g = new THREE.Group(); g.position.copy(slot.pos); G.trinketWall.add(g); slot.group = g;
    // Meshy 3D trinket if we have one; otherwise the ChatGPT-painted item card
    const card = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.6), new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.7 }));
    g.add(card);
    const url3d = d.kind === 'mem' && HAS_3D.has(d.id) ? trinketURL3D(d.id) : d.kind === 'ball' ? itemURL('ballbox') : ITEM_3D[d.id] ? itemURL(ITEM_3D[d.id]) : null;
    if (url3d) {
      card.material.opacity = 0; card.material.depthWrite = false;
      modelClone(url3d, 0.46).then(m => { if (!m || slot.group !== g) return; m.position.z = 0.12; m.userData.spin = true; g.add(m); g.userData.model = m; });
    } else {
      const img = offerImage(d);
      if (img) new THREE.TextureLoader().load(img, t => { t.colorSpace = THREE.SRGBColorSpace; card.material.map = t; card.material.needsUpdate = true; });
      else { const ic = d.kind === 'mem' && ART.trinkets ? trinketIcon(memIdx(d.id), 256) : null; if (ic) { const t = new THREE.CanvasTexture(ic); t.colorSpace = THREE.SRGBColorSpace; card.material.map = t; } }
    }
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.08), new THREE.MeshBasicMaterial({ color: 0xbfa070 })); str.position.y = 0.33; g.add(str);
    const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.16), new THREE.MeshBasicMaterial({ map: tagCanvas(d.price + '◉', d.kind === 'boost' ? 'FOREVER' : d.life ? d.life : d.tag) }));
    tag.position.set(0.24, -0.32, 0.01); tag.rotation.z = -0.15; g.add(tag);
    const sw = Math.random() * 6; g.userData.sw = sw;
    const pick = () => openOffer(i);
    [card, tag].forEach(m => G.interact.add(m, { onClick: pick, enabled: () => G.mode === 'wall', label: () => `${d.name} · ${d.price} tokens${d.life ? ' · lasts ' + d.life : ''}`, hover: on => { card.material.emissive.setHex(on ? 0x332200 : 0); if (g.userData.model) g.userData.model.scale.setScalar(on ? 1.15 : 1); } }));
  });
}
function openOffer(i) {
  const s = G.state, o = s.offers[i]; if (!o) return; const d = offerDef(o); const cant = s.tokens < d.price;
  ui.modal(`<div class="split"><h2 class="h" style="margin:0">${d.kind === 'mem' ? memIcon(d.id, d.icon, 64) : d.icon} ${d.name}</h2><b class="num" style="color:#7fd8c8;font-size:22px">${s.tokens} ◉</b></div>
    <p><span class="tag2">${d.tag}</span> ${d.life ? `<span class="tag2" style="background:#3a1a10;color:#ffb08a">lasts ${d.life}</span>` : ''}</p>
    <p>${d.desc}</p>${d.kind === 'boost' ? `<p style="color:var(--ash)">Your luck: ${s.luck} / ${D.LUCK_MAX}. Luck quietly tilts the ball, the dice, the reels and the cards your way.</p>` : ''}
    <div class="row"><button class="go" data-b ${cant ? 'disabled' : ''}>Buy for ${d.price} tokens</button><button data-x>Back</button></div>`, el => {
    el.querySelector('[data-b]').onclick = () => { ui.closeModal(); buy(i); };
    el.querySelector('[data-x]').onclick = () => ui.closeModal();
  });
}
function buy(i) {
  const s = G.state, o = s.offers[i], d = offerDef(o);
  if (s.tokens < d.price) { ui.toast('Not enough tokens'); return; }
  if (d.kind === 'mem') { if (s.mementos.length >= s.memSlots) { ui.toast('No free memento hooks', 'Wait for one to wear out, or buy a Memento Hook.'); return; } s.mementos.push(d.id); s.memLife[d.id] = D.MEM_LIFE[d.id] ? D.MEM_LIFE[d.id][1] : 99; }
  else if (d.kind === 'boost') { if (s.luck >= D.LUCK_MAX) { ui.toast('Luck maxed out'); return; } s.luck = Math.min(D.LUCK_MAX, s.luck + d.luck); }
  else if (d.kind === 'ball') { s.ownedBalls.push(d.id); if (s.balls.length < s.ballSlots) s.balls.push(d.id); else s.balls[s.balls.length - 1] = d.id; }
  else if (d.kind === 'dice') { s.ownedDice.push(d.id); s.diceStyle = d.id; }
  else applyMod(d.id);
  s.tokens -= d.price; s.offers[i] = null; sfx.coin(); ui.toast(`${d.name}`, d.kind === 'boost' ? `Luck is now ${s.luck}` : 'Acquired'); ui.refresh();
  G.games.slots.drawPaytable(); G.games.poker.drawPay(-1); buildWall(); refreshRack();
  G.devilSay(['A fine choice. For me.', 'Spend, spend, spend.', "That one's cursed. They all are."][Math.floor(Math.random() * 3)]);
}
function ringBell() {
  const s = G.state, cost = 1 + s.rerolls; if (s.tokens < cost) { ui.toast('Not enough tokens', `The bell costs ${cost}.`); return; }
  s.tokens -= cost; s.rerolls++; s.offers = rollOffers(); sfx.coin(); bellRing = 0.6; ui.refresh(); buildWall();
  G.devilSay('Ding ding. Fresh junk.', 'grin');
}
let bellRing = 0;
function applyMod(id) {
  const s = G.state, tm = s.tableMods;
  if (id === 'gildpocket') { const cand = WHEEL_ORDER.filter(n => !tm.gold.includes(n)); tm.gold.push(cand[Math.floor(Math.random() * cand.length)]); }
  if (id === 'paintred') { tm.painted[37] = 'red'; tm.done_paintred = true; }
  if (id === 'paintblack') { tm.painted[0] = 'black'; tm.done_paintblack = true; }
  if (id === 'ballslot') s.ballSlots = Math.min(D.MAX_BALLS, s.ballSlots + 1);
  if (id === 'memslot') s.memSlots = Math.min(8, s.memSlots + 1);
  if (id === 'die3') { tm.die3 = true; tm.done_die3 = true; }
  if (id === 'reel') tm.hotReel = (tm.hotReel || 0) + 1;
  while (s.balls.length < s.ballSlots) { const spare = s.ownedBalls.find(b => !s.balls.includes(b)) || 'ivory'; s.balls.push(spare); }
  G.games.roulette.refreshTextures();
}
// owned mementos hang on a rack over your table (like the Trust Your Gut rack), with how long they have left
const rack = new THREE.Group(); rack.position.set(-1.25, 1.55, -0.45); G.hell.add(rack);
{ const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.0), new THREE.MeshStandardMaterial({ color: 0x777766, metalness: 0.9 })); bar.rotation.z = Math.PI / 2; rack.add(bar); }
function refreshRack() {
  [...rack.children].slice(1).forEach(c => { c.traverse(o => G.interact.remove(o)); rack.remove(c); });
  G.mods.list().forEach((m, i, arr) => {
    const g = new THREE.Group(); g.position.set((i - (arr.length - 1) / 2) * 0.2, -0.14, 0); rack.add(g);
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(0.19, 0.19), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })); g.add(sp);
    if (HAS_3D.has(m.id)) modelClone(trinketURL3D(m.id), 0.17).then(o => { if (o && g.parent) { o.userData.spin = true; g.add(o); } });
    else { const ic = ART.trinkets ? trinketIcon(memIdx(m.id), 128) : null; if (ic) { const t = new THREE.CanvasTexture(ic); t.colorSpace = THREE.SRGBColorSpace; sp.material.map = t; sp.material.opacity = 1; sp.material.needsUpdate = true; } }
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.06), new THREE.MeshBasicMaterial({ color: 0xbfa070 })); str.position.y = 0.11; g.add(str);
    const left = G.state.memLife[m.id] ?? '', L = D.MEM_LIFE[m.id];
    G.interact.add(sp, { onClick: () => ui.toast(m.name, `${m.desc} (${left} ${L ? L[0] : ''} left)`), label: () => `${m.name}: ${G.state.memLife[m.id] ?? ''} ${L ? L[0] : ''} left` });
  });
}

// ---------------------------------------------------------------- looking around + choosing the game
function look(where) {
  if (where === 'wall') { G.mode = 'wall'; G.flyTo(G.wallView); if (!G.state.offers) G.state.offers = rollOffers(); buildWall(); ui.chips(false); ui.info(`Mammon's Wall. Tap a trinket to inspect it. Ring the bell (${1 + G.state.rerolls}◉) for new stock. You have ${G.state.tokens} tokens.`); ui.actions([]); return; }
  if (where === 'coffer') { G.mode = 'coffer'; G.flyTo(G.cofferView); ui.chips(false); openCoffer(); return; }
  backToTable();
}
function swipe(dir) {
  if (!['table', 'wall', 'coffer'].includes(G.mode)) return; if (G.mode === 'table' && G.activeGame && !G.activeGame.canLeave()) return;
  const order = ['wall', 'table', 'coffer']; const i = order.indexOf(G.mode) + dir; if (i < 0 || i > 2) return; look(order[i]);
}
function backToTable() {
  const s = G.state; G.mode = 'table'; const g = G.games[s.tonight]; G.activeGame = g; showOnly(s.tonight);
  G.devilHell.root.position.x = s.tonight === 'slots' ? 1.25 : 0; G.devilHell.root.rotation.y = s.tonight === 'slots' ? -0.35 : 0; G.devilHell.root.position.z = s.tonight === 'roulette' ? -2.1 : -1.7; // stand back from the wheel so his hands don't cover it
  G.flyTo(g.view, g); ui.hud(true); g.enter(); ui.refresh();
  if (s.roundsLeft <= 0 && !s.nightPaid) { ui.info(`<b>Out of bets.</b> Feed the Coffer ${fmt(target() - s.paidToday)} more or burn.`); ui.chips(false); ui.actions([{ label: 'Coffer ▶', cls: 'go', fn: () => look('coffer') }]); }
  else if (s.roundsLeft <= 0 && s.nightPaid) { ui.chips(false); ui.actions([{ label: 'End Day', cls: 'gold', fn: endNight }]); }
  else if (!s.tutSeen[s.tonight]) tutorial(s.tonight);
}
function tutorial(k, force) {
  const s = G.state; s.tutSeen[k] = true; save();
  const lines = [...(!s.tutSeen.basics || force === 'basics' ? TUTORIALS.basics : []), ...TUTORIALS[k]];
  s.tutSeen.basics = true;
  G.flyTo(G.devilView, null, 0.8);
  dialog(lines, () => backToTable());
}
function chooseGame() {
  ui.modal(`<h2 class="h">Pick today's table</h2><p style="color:var(--ash)">You've earned it. The Devil will bring whichever table you want.</p>
    <div class="cards">${Object.keys(GAME_NAMES).map(k => `<div class="card" data-g="${k}"><div class="t">${GAME_NAMES[k]}</div><div class="d">${{ roulette: 'Ball, wheel, 35 to 1.', dice: 'Physics dice. Over, under, doubles.', slots: 'Pull the lever. Three 666 pays 120x.', blackjack: 'Beat the Devil to 21.', poker: 'Jacks or better draw poker.' }[k]}</div></div>`).join('')}</div>`, el => {
    el.querySelectorAll('[data-g]').forEach(c => c.onclick = () => { ui.closeModal(); G.state.tonight = c.dataset.g; G.devilSay(`${GAME_NAMES[c.dataset.g].toLowerCase()}. Bold.`); activeDevil().play('point', { once: true }); backToTable(); });
  });
}

// ---------------------------------------------------------------- rounds
G.canPlayRound = () => { const s = G.state; if (s.roundsLeft <= 0) { ui.toast('No bets left today'); return false; } return true; };
G.resolveRound = r => {
  const s = G.state, M = G.mods; s.chips += r.ret; s.roundsLeft--; s.stats.rounds++; s.playedThisNight++;
  const net = r.ret - r.bet; const extra = [];
  s.vault -= net;
  if (net < 0) {
    s.stats.lost++;
    if (M.sum('piggy')) { s.chips += M.sum('piggy'); extra.push(`Piggy Bank: +${M.sum('piggy')} (${(s.memLife.piggy || 1) - 1} left)`); G.useCharge('piggy'); }
    if (M.sum('halo') && !s.haloUsed) { const ref = Math.round((r.bet - r.ret) * M.sum('halo')); s.chips += ref; s.haloUsed = true; extra.push(`Cracked Halo refund: +${ref}`); G.useCharge('halo'); }
    sfx.lose(); activeDevil().play('laugh', { once: true }); if (Math.random() < 0.5) G.devilSay(['The house always wins.', 'Delicious.', 'Keep going. Keep going.', 'Mine, mine, mine.'][Math.floor(Math.random() * 4)], 'laugh');
  } else if (net > 0) {
    s.stats.won++; s.stats.best = Math.max(s.stats.best, net);
    if (net >= r.bet * 5) { sfx.bigwin(); activeDevil().play('angry', { once: true }); G.devilSay(['...Lucky.', 'Hm. Enjoy it.', 'That is MY money.'][Math.floor(Math.random() * 3)], 'angry'); } else { sfx.win(); activeDevil().play('clap', { once: true }); }
    chipRain(Math.min(30, 4 + Math.floor(net / Math.max(1, r.bet)) * 3));
  }
  wear('rounds');
  showResult({ ...r, lines: [...(r.lines || []), ...extra] });
  checkNerves(); ui.refresh();
  // your bet stays on the table for the next round (taken from your chips again), unless you can't cover it
  const g0 = G.activeGame;
  setTimeout(() => { if (g0 && g0 === G.activeGame && g0.betting && s.roundsLeft > 0 && G.mode === 'table') { const r2 = g0.betting.rebet(); if (r2 === 'short') ui.toast('Bet cleared', "You don't have enough chips to cover the same bet."); } }, 0);
  setTimeout(afterRound, 600);
};
function brokeCheck() {
  const s = G.state, g = G.activeGame; const onTable = g && g.betting ? g.betting.total() : 0;
  if (s.chips + onTable > 0 || s.nightPaid || G.mode !== 'table') return false;
  // out of chips with the goal unpaid: last chances, or burn
  const memo = G.mods.list()[0]; const pawn = memo ? Math.max(30, memo.price * 15) : 0;
  ui.chips(false); ui.actions([]);
  activeDevil().play('laugh'); G.devilSay('Broke already? Oh, this is my favorite part.', 'laugh');
  ui.modal(`<h2 class="h">Out of chips</h2><p>You have nothing left to bet and today's goal of <b>${fmt(target())}</b> isn't met.</p>
    ${memo ? `<p>Pawn your <b>${memo.name}</b> to Mammon for <b>${pawn} chips</b>?</p>` : ''}
    ${s.tokens >= 3 ? `<p>Or beg the Devil for a loan: <b>3 tokens</b> for <b>40 chips</b>.</p>` : ''}
    <div class="row">${memo ? '<button class="go" data-p>Pawn it</button>' : ''}${s.tokens >= 3 ? '<button class="gold" data-l>Beg (3◉)</button>' : ''}<button data-d>Accept your fate</button></div>`, el => {
    const p = el.querySelector('[data-p]'); if (p) p.onclick = () => { ui.closeModal(); s.mementos = s.mementos.filter(m => m !== memo.id); delete s.memLife[memo.id]; s.chips += pawn; refreshRack(); ui.refresh(); G.devilSay('Mammon thanks you.'); afterRound(); };
    const l = el.querySelector('[data-l]'); if (l) l.onclick = () => { ui.closeModal(); s.tokens -= 3; s.chips += 40; ui.refresh(); G.devilSay('A loan. From me. You will regret this.', 'grin'); afterRound(); };
    el.querySelector('[data-d]').onclick = () => { ui.closeModal(); damned(); };
  });
  return true;
}
function afterRound() {
  const s = G.state, g = G.activeGame;
  if (s.vault <= 0 && !s.finalStake) { finalOffer(); return; }
  if (g && G.mode === 'table' && g.view) G.flyTo(g.view, g, 0.8); // pull back out to the betting view
  if (brokeCheck()) return;
  if (s.roundsLeft > 0) { if (g && G.mode === 'table') g.enter(); return; }
  if (s.nightPaid) { ui.info('Last bet done. End the day.'); ui.chips(false); ui.actions([{ label: 'End Day', cls: 'gold', fn: endNight }]); return; }
  ui.info(`Out of bets. You owe the Coffer ${fmt(target() - s.paidToday)}.`); ui.chips(false);
  ui.actions([{ label: 'Coffer ▶', cls: 'go', fn: () => look('coffer') }]);
}
function checkNerves() {
  const s = G.state, f = s.vault / D.VAULT_START;
  const lv = D.VAULT_NERVOUS.filter(x => f < x).length;
  if (lv > s.nervous) {
    s.nervous = lv; G.devilHell.nervous = true;
    const lines = ["...The vault's looking a little light. Coincidence.", 'Heh. Heh. Totally fine. Everything is fine. Keep playing.', "Stop. Winning. I mean... good luck, friend."];
    G.devilSay(lines[lv - 1], 'angry'); activeDevil().play('nervous');
    ui.toast("The Devil is sweating", `His vault: ${fmt(Math.max(0, s.vault))}`);
  }
}

// ---------------------------------------------------------------- the coffer
function openCoffer() {
  const s = G.state, t = target(), rem = Math.max(0, t - s.paidToday);
  if (G.mode !== 'coffer') { G.mode = 'coffer'; G.flyTo(G.cofferView); }
  const cb = 10 + Math.round(G.mods.sum('cashback') * 100);
  const opts = rem > 0 ? [[`Pay ${fmt(Math.min(rem, s.chips))}${s.chips < rem ? ' (all you have)' : ' (exact)'}`, Math.min(rem, s.chips)], ['Pay half', Math.floor(Math.min(rem, s.chips) / 2)]] : [];
  ui.actions([]);
  ui.modal(`<h2 class="h">The Coffer</h2>
    <p>Night ${s.night + 1} of ${demand().days} · <b>${demand().title}</b></p>
    <div class="split"><span>Tithe tonight</span><b class="num" style="font-size:24px;color:#ff8a70">${fmt(s.paidToday)} / ${fmt(t)}</b></div>
    <div class="split"><span>Your chips</span><b class="num" style="font-size:24px;color:var(--gold)">${fmt(s.chips)}</b></div>
    <div class="split"><span>Rounds left</span><b class="num">${s.roundsLeft}</b></div>
    <div class="split"><span>The Devil's vault</span><b class="num" style="color:#ffb02a">${Math.max(0, Math.round(s.vault)).toLocaleString('en-US')}</b></div>
    <p style="color:var(--ash);font-size:13px">Kickback: ${cb}% of every payment comes back as chips. Pay early and every unused round earns ${3 + G.mods.sum('leftoverTokens')} tokens.</p>
    <div class="row" style="justify-content:flex-start;margin-top:10px">${opts.map((o, i) => `<button class="${i ? '' : 'go'}" data-pay="${o[1]}" ${o[1] <= 0 ? 'disabled' : ''}>${o[0]}</button>`).join('')}
    ${s.nightPaid ? '<button class="gold" data-end="1">End Day</button>' : ''}<button data-close="1">Back to the table</button></div>`, el => {
    el.querySelectorAll('[data-pay]').forEach(b => b.onclick = () => pay(+b.dataset.pay));
    el.querySelector('[data-close]').onclick = () => { ui.closeModal(); if (!checkDoom()) backToTable(); };
    const e = el.querySelector('[data-end]'); if (e) e.onclick = () => { ui.closeModal(); endNight(); };
  });
}
function pay(amt) {
  if (G.openCoffer3D) G.openCoffer3D();
  const s = G.state; if (amt <= 0) return; s.chips -= amt; s.paidToday += amt;
  const back = Math.round(amt * (0.1 + G.mods.sum('cashback'))); s.chips += back; sfx.chips(); sfx.coin();
  if (G.mods.sum('cashback')) G.useCharge('ink');
  ui.closeModal(); ui.refresh(); ui.toast(`Paid ${fmt(amt)}`, `Kickback +${fmt(back)} chips`);
  if (s.paidToday >= target() && !s.nightPaid) {
    s.nightPaid = true; G.devilSay('Paid in full. For today.', 'grin'); ui.refresh();
    if (s.roundsLeft > 0) {
      ui.modal(`<h2 class="h">Chip goal paid!</h2><p>You still have <b>${s.roundsLeft}</b> bets.</p><p>End the day now for <b>+${s.roundsLeft * (3 + G.mods.sum('leftoverTokens'))} tokens</b>, or keep gambling those bets and bleed the Devil's vault.</p>
        <div class="row"><button class="gold" data-end>End day (+tokens)</button><button data-keep>Keep gambling</button></div>`, el => {
        el.querySelector('[data-end]').onclick = () => { ui.closeModal(); endNight(); };
        el.querySelector('[data-keep]').onclick = () => { ui.closeModal(); backToTable(); };
      });
    } else endNight();
    return;
  }
  setTimeout(() => { if (!checkDoom()) openCoffer(); }, 400);
}
function checkDoom() {
  const s = G.state; if (s.nightPaid || s.roundsLeft > 0) return false;
  if (s.chips > 0) return false;
  if (G.mods.has('policy')) {
    G.useCharge('policy'); s.roundsLeft += 2; s.chips += 50;
    ui.toast('Life Insurance pays out!', '+2 bets, +50 chips. The policy burns up.'); G.devilSay('Insurance?! In HELL?', 'angry'); ui.refresh(); backToTable(); return true;
  }
  damned(); return true;
}
function endNight() {
  const s = G.state, M = G.mods, c = demand();
  const leftover = Math.max(0, s.roundsLeft); const lt = leftover * (3 + M.sum('leftoverTokens'));
  const interest = Math.round(s.chips * M.sum('interest'));
  const tk = c.reward + lt + M.sum('nightTokens');
  s.tokens += tk; s.chips += interest; wear('nights');
  const lastNight = s.night + 1 >= c.days;
  ui.modal(`<h2 class="h">Day ${s.night + 1} survived</h2>
    <div class="split"><span>Tithe paid</span><b>${fmt(s.paidToday)}</b></div>
    <div class="split"><span>Devil's tip</span><b style="color:#7fd8c8">+${c.reward} tokens</b></div>
    ${lt ? `<div class="split"><span>${leftover} unused bets</span><b style="color:#7fd8c8">+${lt} tokens</b></div>` : ''}
    ${M.sum('nightTokens') ? `<div class="split"><span>Coin of Charon</span><b style="color:#7fd8c8">+${M.sum('nightTokens')} tokens</b></div>` : ''}
    ${interest ? `<div class="split"><span>Soul Jar interest</span><b style="color:var(--gold)">+${fmt(interest)} chips</b></div>` : ''}
    <div class="split"><span>The Devil's vault</span><b style="color:#ffb02a">${Math.max(0, Math.round(s.vault)).toLocaleString('en-US')}</b></div>
    <p>${lastNight ? `That was the last day. <b>${c.title}</b> is yours.` : `Next tithe: <b>${fmt(c.targets[s.night + 1])}</b>`}</p>
    <div class="row"><button class="go" data-n>${lastNight ? 'Claim it' : 'Next day'}</button></div>`, el => {
    el.querySelector('[data-n]').onclick = () => { ui.closeModal(); s.night++; if (lastNight) demandComplete(); else fade(true, () => { startNight(); fade(false); }, 500); };
  });
}
function startNight() {
  const s = G.state; s.roundsLeft = D.ROUNDS_PER_DAY + G.mods.sum('extraRounds'); s.paidToday = 0; s.relaunchUsed = 0; s.haloUsed = false; s.nightPaid = false;
  s.rerolls = 0; s.redealt = false; s.playedThisNight = 0; s.offers = rollOffers();
  G.mode = 'table'; ui.hud(true); refreshRack();
  if (s.k === 0 && s.night === 0) s.tonight = 'roulette'; // your first day in the casino is always roulette
  else if (!choosing()) { const keys = Object.keys(G.games).filter(k => k !== s.lastGame || Math.random() < 0.25); s.tonight = keys[Math.floor(Math.random() * keys.length)]; }
  s.lastGame = s.tonight; save();
  G.crt.static = 0.6; sfx.doom();
  if (!choosing()) {
    backToTable();
    setTimeout(() => {
      G.crtMsg([{ t: 'TODAY', font: '700 54px Oswald', color: '#e8dcc0' }, { t: GAME_NAMES[s.tonight], font: '400 70px "Rubik Dirt"', color: '#ff5a2a' }], 3.5);
      G.devilSay(`Day ${s.night + 1}. Today you play ${GAME_NAMES[s.tonight].toLowerCase()}. Tithe is ${fmt(target())}.`); activeDevil().play('point', { once: true });
      ui.toast(`Day ${s.night + 1}: ${GAME_NAMES[s.tonight]}`, `Chip goal ${fmt(target())} · ${s.roundsLeft} bets`);
    }, 600);
  } else { backToTable(); setTimeout(chooseGame, 500); }
}

// ---------------------------------------------------------------- services (level up / redeal / bag)
function openServices() {
  const s = G.state; const lvCost = D.LEVEL_COST[Math.min(s.level, D.LEVEL_COST.length - 1)];
  const canRedeal = !choosing() && !s.redealt && s.playedThisNight === 0;
  ui.modal(`<div class="split"><h2 class="h" style="margin:0">Services</h2><b class="num" style="color:#7fd8c8;font-size:22px">${s.tokens} ◉</b></div>
    <div class="row" style="justify-content:flex-start;margin-top:10px">
      <button class="teal" data-lv ${s.tokens < lvCost || s.level >= D.BET_LIMITS.length - 1 ? 'disabled' : ''}>Raise bet limit to ${fmt(D.BET_LIMITS[Math.min(s.level + 1, D.BET_LIMITS.length - 1)])} (${lvCost}◉)</button>
      ${!choosing() ? `<button class="gold" data-rd ${!canRedeal || s.tokens < 3 ? 'disabled' : ''}>Redeal today's game (3◉)</button>` : ''}
      <button data-bag>Bag & settings</button><button data-x>Back</button></div>`, el => {
    el.querySelector('[data-x]').onclick = () => ui.closeModal();
    el.querySelector('[data-bag]').onclick = () => { ui.closeModal(); openBag(); };
    el.querySelector('[data-lv]').onclick = () => { s.tokens -= lvCost; s.level++; sfx.coin(); ui.toast('Bet limit raised', `Now ${fmt(G.betLimit())}`); ui.refresh(); openServices(); };
    const rd = el.querySelector('[data-rd]'); if (rd) rd.onclick = () => {
      s.tokens -= 3; s.redealt = true; const keys = Object.keys(G.games).filter(k => k !== s.tonight); s.tonight = keys[Math.floor(Math.random() * keys.length)];
      sfx.coin(); ui.closeModal(); G.crt.static = 0.4; setTimeout(() => G.crtMsg([{ t: 'REDEAL', font: '700 50px Oswald', color: '#e8dcc0' }, { t: GAME_NAMES[s.tonight], font: '400 70px "Rubik Dirt"', color: '#ff5a2a' }], 3), 400);
      G.devilSay(`Fine. ${GAME_NAMES[s.tonight].toLowerCase()} it is. Cheater.`, 'angry'); backToTable();
    };
  });
}
function openBag() {
  if (G.mode === 'title') return; const s = G.state, c = demand();
  const ballsHtml = s.ownedBalls.map(id => { const b = D.BALLS.find(x => x.id === id); const n = s.balls.filter(x => x === id).length; return `<button class="sm ${n ? 'teal' : ''}" data-ball="${id}">${b.icon} ${b.name}${n > 1 ? ' ×' + n : ''}</button>`; }).join(' ');
  ui.modal(`<h2 class="h">${c ? c.title : 'Devil\'s Due'}</h2>
    ${c ? `<p style="color:var(--ash)">Prize: ${c.prize} · bonus: ${D.BONUS_TEXT[c.bonus]}</p>
    <div class="days">${c.targets.map((t, i) => `${i ? '<i class="dline"></i>' : ''}<div class="dnode ${i < s.night ? 'done' : i === s.night ? 'cur' : ''} ${i === c.days - 1 ? 'end' : ''}">${i + 1}</div>`).join('')}</div>
    <p style="text-align:center;font-size:13px;color:var(--ash)">Tithes: ${c.targets.map(fmt).join(' · ')}</p>` : ''}
    <p>Devil's vault: <b style="color:#ffb02a">${Math.max(0, Math.round(s.vault)).toLocaleString('en-US')}</b> · Luck: <b>${s.luck}/${D.LUCK_MAX}</b> · Demands paid: ${s.k}</p>
    <h3>Mementos (${s.mementos.length}/${s.memSlots})</h3>
    ${G.mods.list().map(m => `<p>${memIcon(m.id, m.icon, 40)} <b>${m.name}</b> <span class="tag2">${s.memLife[m.id] ?? ''} ${(D.MEM_LIFE[m.id] || [''])[0]} left</span><br><span style="color:var(--ash)">${m.desc}</span></p>`).join('') || '<p style="color:var(--ash)">None. Visit the Wall.</p>'}
    <h3>Roulette balls (${s.ballSlots} slot${s.ballSlots > 1 ? 's' : ''}): ${G.equippedBalls().map(id => D.BALLS.find(b => b.id === id).icon).join(' ')}</h3>
    <div class="row" style="justify-content:flex-start">${ballsHtml}</div>
    <h3>Dice</h3><div class="row" style="justify-content:flex-start">${s.ownedDice.map(id => `<button class="sm ${s.diceStyle === id ? 'teal' : ''}" data-dice="${id}">${D.DICE_STYLES.find(d => d.id === id).name}</button>`).join(' ')}</div>
    <h3>Bet limit: ${fmt(G.betLimit())} · Relaunches tonight: ${Math.max(0, G.relaunchesLeft())}</h3>
    <div class="row" style="margin-top:12px"><button data-tut>Replay basics</button><button data-snd>${isMuted() ? 'Sound: off' : 'Sound: on'}</button><button data-title>Quit to title</button><button class="go" data-close>Close</button></div>`, el => {
    el.querySelector('[data-close]').onclick = () => ui.closeModal();
    el.querySelector('[data-tut]').onclick = () => { ui.closeModal(); s.tutSeen.basics = false; tutorial(s.tonight, 'basics'); };
    el.querySelector('[data-snd]').onclick = () => { setMuted(!isMuted()); openBag(); };
    el.querySelector('[data-title]').onclick = () => { ui.closeModal(); toTitle(); };
    el.querySelectorAll('[data-ball]').forEach(b => b.onclick = () => { s.ballCursor = ((s.ballCursor || 0) + 1) % s.ballSlots; s.balls[s.ballCursor % s.ballSlots] = b.dataset.ball; while (s.balls.length > s.ballSlots) s.balls.pop(); openBag(); });
    el.querySelectorAll('[data-dice]').forEach(b => b.onclick = () => { s.diceStyle = b.dataset.dice; openBag(); });
  });
}
$('hudBtn').onclick = () => { initAudio(); sfx.click(); openBag(); };

// ---------------------------------------------------------------- story
function showAlley() { G.alley.visible = true; G.devilAlley.root.visible = false; scene.fog = new THREE.Fog(0x05070c, 6, 22); scene.background = new THREE.Color(0x030407); }
function startIntro() {
  G.state = freshState(); G.mode = 'intro'; hideTitle(); ui.hud(false); showAlley(); G.hell.visible = true;
  G.match.intensity = 0; G.siren.intensity = 0;
  applyCam({ pos: new THREE.Vector3(ALLEY_X + 0.3, AY + 0.3, 2.4), look: new THREE.Vector3(ALLEY_X + 1.2, AY + 3.5, -2.5) }); G.curView = null;
  fade(false, null, 2200); sfx.heartbeat(); const hb = setInterval(() => { if (G.mode !== 'intro') clearInterval(hb); else sfx.heartbeat(); }, 1500);
  const lines = D.INTRO.map((l, i) => {
    if (l.text.startsWith('A match')) return { ...l, fn: () => { G.match.intensity = 6; sfx.fire(); flash(); G.devilAlley.root.visible = true; G.devilAlley.play('arise', { then: 'scheme' }); G.flyTo({ pos: new THREE.Vector3(ALLEY_X + 0.1, AY + 0.55, 2.0), look: new THREE.Vector3(ALLEY_X, AY + 1.7, -1.4) }, null, 2.2); } };
    if (l.text.includes('always get paid')) return { ...l, mood: 'laugh' };
    return l;
  });
  setTimeout(() => dialog(lines, () => dialog(D.DUEL_RULES, startDuel)), 1600);
}
function startDuel() {
  G.mode = 'duel'; G.flyTo({ pos: new THREE.Vector3(ALLEY_X, AY + 1.55, 1.3), look: new THREE.Vector3(ALLEY_X, AY + 0.55, -0.4) });
  $('panel').style.display = 'flex'; ui.chips(false);
  G.duel.start(won => {
    G.state.duelWon = won;
    if (won) { sfx.win(); G.devilAlley.play('lose'); dialog(D.DUEL_WIN, fallToHell); }
    else { sfx.laugh(); G.devilAlley.play('laugh'); dialog(D.DUEL_LOSE.filter(l => !l.text.startsWith('Welcome home')), fallToHell); }
  });
}
// one continuous scene: the ground gives way and you fall straight down the shaft into the Brimstone
function fallToHell() {
  G.mode = 'falling'; ui.hud(false); $('panel').style.display = 'none'; sfx.doom(); flash();
  G.devilAlley.root.visible = false; G.hell.visible = true;
  scene.fog = new THREE.Fog(0x120605, 8, 40); scene.background = new THREE.Color(0x0a0303);
  G.flyTo({ pos: new THREE.Vector3(0, AY - 4, 1.5), look: new THREE.Vector3(0, AY - 30, 0) }, null, 1.4, 'in');
  setTimeout(() => G.flyTo({ pos: new THREE.Vector3(0, 9, 1.8), look: new THREE.Vector3(0, 0, -1) }, null, 2.2, 'in'), 1400);
  setTimeout(() => { sfx.fire(); flash(); G.alley.visible = false; G.crt.static = 2; G.flyTo(G.devilView, null, 1.6); }, 3600);
  setTimeout(() => {
    G.mode = 'hellIntro'; G.devilHell.play('bow');
    dialog([{ who: 'devil', text: G.state.duelWon ? 'Told you. Welcome home.' : 'Welcome home, sinner.', mood: 'laugh' }, ...D.HELL_DEAL.map(l => l.text.startsWith('Every night you get') ? { ...l, text: "Every night I bring a table to you: roulette, Hellbones dice, the slots, blackjack or Devil's Draw. Early on, I pick." } : l)], () => offerDemand(0));
  }, 5400);
}
function offerDemand(k) {
  const c = D.makeDemand(k); G.mode = 'contract'; ui.hud(false);
  G.flyTo(G.devilView, null, 1.2); G.crt.mood = 'grin'; G.crt.talk = 3; G.devilHell.play('point', { once: true });
  ui.modal(`<p style="text-align:center;color:var(--gold);letter-spacing:2px;margin:0">ROUND ${k + 1} OF ${D.TOTAL_ROUNDS}</p><h2 class="h">The Devil demands: ${c.title}</h2>
    <p style="font-style:italic">"${c.pitch}"</p>
    <div class="days">${c.targets.map((t, i) => `${i ? '<i class="dline"></i>' : ''}<div class="dnode ${i === c.days - 1 ? 'end' : ''}">${i + 1}</div>`).join('')}</div>
    <p style="text-align:center">${c.days} days. Daily chip goals: <b>${c.targets.map(fmt).join(' · ')}</b></p>
    <p style="text-align:center;color:var(--ash)">${k < D.CHOOSE_FROM ? 'The Devil picks your game each day.' : '<b style="color:var(--gold)">You pick your game each day.</b>'} Miss one tithe and you burn forever.</p>
    <p style="text-align:center">Prize: <b style="color:var(--gold)">${c.prize}</b> + <b>${D.BONUS_TEXT[c.bonus]}</b></p>
    <p style="text-align:center;color:var(--ash);font-size:13px">Every chip you win comes out of the Devil's vault (${Math.max(0, Math.round(G.state.vault)).toLocaleString('en-US')}). Empty it and he has nothing left to bet but himself.</p>
    <div class="row"><button class="go" data-sign style="font-size:18px">Sign in blood</button></div>`, el => {
    el.querySelector('[data-sign]').onclick = () => { ui.closeModal(); flash(); sfx.fire(); G.state.demand = c; G.state.night = 0; startNight(); };
  });
}
function demandComplete() {
  const s = G.state, c = demand(); sfx.bigwin(); G.mode = 'story'; ui.hud(false); $('panel').style.display = 'none';
  G.flyTo(G.devilView, null, 1.2); G.devilHell.play('lose');
  s.k++; s.stats.demands++;
  const b = c.bonus; if (b === 'luck') s.luck = Math.min(D.LUCK_MAX, s.luck + 1); if (b === 'slot') s.memSlots = Math.min(8, s.memSlots + 1); if (b === 'level') s.level = Math.min(D.BET_LIMITS.length - 1, s.level + 1); if (b === 'tokens') s.tokens += 12; if (b === 'ballslot') { applyMod('ballslot'); }
  const lines = [{ who: 'devil', text: `...Fine. ${c.title}. It's yours. And ${D.BONUS_TEXT[b]}.`, mood: 'angry' }];
  if (s.k === 1) lines.push({ who: 'you', text: 'So I can go?' }, { who: 'devil', text: "Go where? You're dead, genius. But my tables like you. So here's another deal." });
  else if (s.k === D.CHOOSE_FROM) lines.push({ who: 'devil', text: "You've earned a little respect. From now on YOU pick the table." });
  else lines.push({ who: 'devil', text: ['Another one. The price goes up.', "Don't get comfortable.", 'You think you can bleed me dry? Cute.'][Math.floor(Math.random() * 3)] });
  if (s.k >= D.TOTAL_ROUNDS) lines.push({ who: 'devil', text: "That was the fourth. ...Fine. FINE. One last game. Everything on the table.", mood: 'angry' });
  dialog(lines, () => { if (s.vault <= 0 || s.k >= D.TOTAL_ROUNDS) finalOffer(); else offerDemand(s.k); });
}
function finalOffer() {
  const s = G.state; s.finalStake = 'pending'; G.mode = 'story'; ui.hud(false); $('panel').style.display = 'none';
  G.flyTo(G.devilView, null, 1.2); G.devilHell.nervous = true; G.devilHell.play('nervous'); sfx.doom();
  G.crtMsg(s.vault <= 0 ? [{ t: 'VAULT', font: '700 60px Oswald', color: '#e8dcc0' }, { t: 'EMPTY', font: '400 90px "Rubik Dirt"', color: '#ff3a22' }] : [{ t: 'FINAL', font: '700 60px Oswald', color: '#e8dcc0' }, { t: 'GAME', font: '400 90px "Rubik Dirt"', color: '#ff3a22' }], 8);
  dialog([
    { who: 'devil', text: "...That's. That's everything. The vault is empty.", mood: 'angry' },
    { who: 'devil', text: 'Nobody has ever... no. No, no. We are not done.' },
    { who: 'devil', text: "I have two things left. My soul. Or the Brimstone itself. Pick one, and we play ONE last game of Hellbones for it." },
    { who: 'devil', text: 'Win, and it is yours. Lose, and you lose everything you took from me. Forever.', mood: 'laugh' },
  ], () => {
    ui.modal(`<h2 class="h">The Devil is broke</h2><p>He puts up his last stake. Choose what you play for in one final game of Hellbones (first to two rounds).</p>
      <div class="row"><button class="go" data-soul>His soul</button><button class="gold" data-casino>The casino</button></div>`, el => {
      el.querySelector('[data-soul]').onclick = () => { ui.closeModal(); finalDuel('soul'); };
      el.querySelector('[data-casino]').onclick = () => { ui.closeModal(); finalDuel('casino'); };
    });
  });
}
function finalDuel(stake) {
  const s = G.state; s.finalStake = stake; G.mode = 'final';
  showOnly('dice'); G.activeGame = null; G.flyTo(G.games.dice.view, G.games.dice); $('panel').style.display = 'flex'; ui.chips(false);
  G.finalDuel.start(won => { if (won) ending(stake); else { dialog([{ who: 'devil', text: 'HA! HA HA HA! The house ALWAYS wins!', mood: 'laugh' }], () => damned(true)); } });
}
function ending(kind) {
  G.mode = 'end'; ui.hud(false); $('panel').style.display = 'none'; clearSave();
  const E = {
    soul: ['THE NEW DEVIL', "He slides the horns across the table. They fit. The old Devil is just a man now, sweeping the Brimstone floor.", 'You own his soul, and with it every soul he ever won. The house always wins, and you are the house.'],
    casino: ['THE HOUSE', 'The deed to the Brimstone has your name on it in fresh blood. The Devil deals at YOUR tables now, for tips.', 'Every sinner who sits down owes you. Forever.'],
  }[kind];
  G.crt.mood = 'angry'; G.crtMsg([{ t: 'YOU WIN', font: '400 90px "Rubik Dirt"', color: '#ffd34d' }], 60); G.flyTo(G.devilView, null, 1.2); G.devilHell.nervous = false; G.devilHell.play(kind === 'soul' ? 'dead' : 'fall');
  flash(); sfx.bigwin();
  ui.modal(`<h2 class="h" style="font-size:40px;text-align:center">${E[0]}</h2><p>${E[1]}</p><p>${E[2]}</p>
    <p style="color:var(--ash);font-size:13px">Demands paid: ${G.state.stats.demands} · Rounds played: ${G.state.stats.rounds} · Biggest win: ${fmt(G.state.stats.best)}</p>
    <div class="row"><button class="go" data-t>Title</button></div>`, el => { el.querySelector('[data-t]').onclick = () => { ui.closeModal(); toTitle(); }; });
}
function damned(final) {
  G.mode = 'end'; ui.hud(false); $('panel').style.display = 'none'; clearSave();
  sfx.doom(); sfx.laugh(); flash(); G.crt.mood = 'laugh'; G.crt.talk = 4; G.devilHell.nervous = false; G.devilHell.play('win', { then: 'threat' });
  G.flyTo(G.devilView, null, 1.2);
  const s = G.state;
  ui.modal(`<h2 class="h" style="font-size:48px;text-align:center">DAMNED</h2>
    <p style="text-align:center">${final ? 'You bet it all on one last game, and lost.' : `You missed the tithe on night ${s.night + 1} of <b>${demand().title}</b>.`}</p>
    <p style="text-align:center;font-style:italic">"Kindling. Forever. Heh heh heh. ...Unless you'd like to sign another contract?"</p>
    <p style="text-align:center;color:var(--ash);font-size:13px">Demands paid: ${s.stats.demands} · Rounds played: ${s.stats.rounds} · Biggest win: ${fmt(s.stats.best)} · Vault left: ${fmt(Math.max(0, s.vault))}</p>
    <div class="row"><button class="go" data-again>Sign again</button><button data-t>Title</button></div>`, el => {
    el.querySelector('[data-again]').onclick = () => { ui.closeModal(); const seen = G.state.tutSeen; G.state = freshState(); G.state.tutSeen = seen; resetTables(); offerDemand(0); };
    el.querySelector('[data-t]').onclick = () => { ui.closeModal(); toTitle(); };
  });
}
function resetTables() { Object.values(G.games).forEach(g => { if (g.betting) g.betting.sweep(); if (g.clearCards) g.clearCards(); }); G.games.roulette.refreshTextures(); G.games.dice.buildFelt(); refreshRack(); }

// ---------------------------------------------------------------- save / title
const SAVE = 'devilsdue.v2';
function save() { try { localStorage.setItem(SAVE, JSON.stringify(G.state)); } catch (e) { } }
function load() { try { const s = localStorage.getItem(SAVE); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
function clearSave() { try { localStorage.removeItem(SAVE); } catch (e) { } }
function hideTitle() { $('title').classList.remove('on'); }
function toTitle() {
  G.mode = 'title'; G.activeGame = null; ui.hud(false); $('dlg').classList.remove('on'); G.alley.visible = false; G.hell.visible = true;
  scene.fog = new THREE.Fog(0x120605, 10, 30); scene.background = new THREE.Color(0x070303);
  applyCam(G.devilView); G.curView = null; G.crt.mood = 'grin';
  const sv = load(); const b = $('titleBtns'); b.innerHTML = '';
  const add = (t, cls, fn) => { const x = document.createElement('button'); x.textContent = t; if (cls) x.className = cls; x.onclick = () => { initAudio(); sfx.click(); fn(); }; b.appendChild(x); };
  if (sv && sv.demand) add(`Continue (${sv.demand.title}, night ${sv.night + 1})`, 'go', () => { G.state = Object.assign(freshState(), sv); resetTables(); hideTitle(); startNight(); });
  add('New Game', sv ? '' : 'go', () => { clearSave(); fade(true, () => { resetTables(); startIntro(); }, 700); });
  add('Skip to the casino', 'teal', () => { clearSave(); G.state = freshState(); resetTables(); hideTitle(); G.mode = 'hellIntro'; G.flyTo(G.devilView, null, 0.6); dialog(D.HELL_DEAL, () => offerDemand(0)); });
  $('title').classList.add('on');
}

// ---------------------------------------------------------------- chip rain
const rainBodies = [], rainGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.012, 16);
function chipRain(n) {
  if (!G.hell.visible) return;
  for (let i = 0; i < n; i++) {
    const v = CHIP_DEF[Math.floor(Math.random() * 5)].v; const m = new THREE.Mesh(rainGeo, chipMats(v)); G.scene.add(m);
    const b = new CANNON.Body({ mass: 0.01, material: G.physMat.die, linearDamping: 0.05 }); b.addShape(new CANNON.Cylinder(0.045, 0.045, 0.012, 10));
    b.position.set((Math.random() - 0.5) * 0.6, 1.6 + Math.random() * 0.8, 0.2 + (Math.random() - 0.5) * 0.4);
    b.velocity.set((Math.random() - 0.5) * 1.5, Math.random() * 1.5, (Math.random() - 0.5) * 1.5);
    b.angularVelocity.set(Math.random() * 20, Math.random() * 20, Math.random() * 20);
    world.addBody(b); rainBodies.push({ b, m, life: 3.5 });
  }
}
(() => { const f = new CANNON.Body({ mass: 0, material: G.physMat.wall }); f.addShape(new CANNON.Plane()); f.quaternion.setFromEuler(-Math.PI / 2, 0, 0); world.addBody(f);
  const t = new CANNON.Body({ mass: 0, material: G.physMat.wall }); t.addShape(new CANNON.Box(new CANNON.Vec3(1.1, 0.05, 0.6))); t.position.set(0, 0.84, 0); world.addBody(t); })();

// ---------------------------------------------------------------- painted art hookup (CRT faces, stand-in Devil heads)
loadArt().then(() => {
  if (ART.devil) {
    G.crt.art = (g, mood, mouth, bob, W, H, t) => { const shake = mood === 'laugh' ? Math.sin(t * 30) * 3 : 0; return drawDevilPanel(g, mood, shake + Math.sin(t * 0.9) * 4, bob * 0.6 - mouth * 5, W, H, 1.02 + mouth * 0.025); };
    for (const actor of [G.devilAlley, G.devilHell]) paintHead(actor);
  }
  refreshRack(); if (G.mode === 'wall') buildWall();
});
function paintHead(actor) {
  const f = actor.fallback; if (!f || !f.userData.oldHead) return; f.userData.oldHead.forEach(m => m.visible = false);
  const c = document.createElement('canvas'); c.width = 512; c.height = 512; const cg = c.getContext('2d', { willReadFrequently: true });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const cut = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })); cut.position.set(0, 1.78, 0.22); f.add(cut);
  const draw = mood => {
    cg.clearRect(0, 0, 512, 512); drawDevilPanel(cg, mood, 0, 0, 512, 512, 1.0);
    const id = cg.getImageData(0, 0, 512, 512), px = id.data;
    for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) { const i = (y * 512 + x) * 4, l = Math.max(px[i], px[i + 1], px[i + 2]); let a = Math.min(1, Math.max(0, (l - 14) / 40)); const ex = Math.min(x, 511 - x) / 60, ey = (511 - y) / 90; a *= Math.min(1, ex, ey < 1 ? ey : 1); px[i + 3] = a * 255; }
    cg.putImageData(id, 0, 0); tex.needsUpdate = true;
  };
  draw('grin'); let last = 'grin';
  const play = actor.play.bind(actor);
  actor.play = (name, o) => { play(name, o); const mood = name === 'laugh' ? 'laugh' : (name === 'angry' || name === 'nervous' || name === 'lose') ? 'angry' : 'grin'; if (mood !== last && !actor.hasModel) { last = mood; draw(mood); } };
}

// ---------------------------------------------------------------- loop
let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = now / 1000;
  world.step(1 / 120, dt, 6);
  for (let i = rainBodies.length - 1; i >= 0; i--) { const r = rainBodies[i]; r.life -= dt; r.m.position.copy(r.b.position); r.m.quaternion.copy(r.b.quaternion); if (r.life < 0) { world.removeBody(r.b); G.scene.remove(r.m); rainBodies.splice(i, 1); } }
  if (G.hell.visible) {
    if (G.activeGame && G.activeGame.update) G.activeGame.update(dt);
    if (G.mode === 'final') G.finalDuel.update(dt);
    for (const g of Object.values(G.games)) if (g !== G.activeGame && g.group.visible && g.update) g.update(dt);
    G.flames.forEach(f => { const k = 0.85 + Math.sin(t * 9 + f.ph) * 0.1 + Math.sin(t * 23 + f.ph) * 0.06; f.fl.scale.set(1, k, 1); f.fl2.scale.set(1, 2 - k, 1); f.l.intensity = 3 + k * 2; f.fl.rotation.y += dt * 2; });
    const p = G.embers.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) + dt * (0.3 + (i % 5) * 0.1); if (y > 60) y = 0; p.setY(i, y); } p.needsUpdate = true;
    G.crt.update(dt); G.crtLight.intensity = 5 + Math.sin(t * 13) * 0.6 + (G.crt.static > 0 ? Math.random() * 6 : 0);
    G.devilHell.update(dt);
    if (G.trinketWall) G.wallSlots.forEach(s => { if (s.group) { s.group.rotation.z = Math.sin(t * 1.3 + s.group.userData.sw) * 0.04; if (s.group.userData.model) s.group.userData.model.rotation.y = Math.sin(t * 0.7 + s.group.userData.sw) * 0.6; } });
    rack.children.forEach(c => c.children.forEach(o => { if (o.userData.spin) o.rotation.y += dt * 0.6; }));
    rack.children.forEach((c, i) => { if (i) c.rotation.z = Math.sin(t * 1.7 + i) * 0.08; });
    if (G.cofferHinge) { if (G.lidT > 0) G.lidT -= dt; const want = G.lidT > 0 ? -1.15 : 0; G.cofferHinge.rotation.x += (want - G.cofferHinge.rotation.x) * Math.min(1, dt * 6); }
    if (bellRing > 0) { bellRing -= dt; bell.rotation.z = Math.sin(bellRing * 60) * bellRing * 0.4; }
  }
  if (G.alley.visible) {
    const p = G.rain.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * 9; if (y < 0) y = 9; p.setY(i, y); } p.needsUpdate = true;
    G.streetLight.intensity = Math.random() < 0.02 ? 4 : 30; G.carFire.intensity = 2.5 + Math.sin(t * 17) * 0.8 + Math.random();
    G.siren.intensity = G.mode === 'intro' ? (Math.sin(t * 6) > 0 ? 2 : 0) : 0; G.siren.color.setHex(Math.sin(t * 3) > 0 ? 0xff0000 : 0x2244ff);
    if (G.match.intensity > 0.8) G.match.intensity = 0.8 + (G.match.intensity - 0.8) * 0.97 + Math.random() * 0.2;
    G.duel.update(dt); G.devilAlley.update(dt);
  }
  updateCam(dt);
  renderer.render(scene, camera);
}

Object.assign(G, { _look: look, _backToTable: backToTable, _openCoffer: openCoffer, _startNight: startNight, _offerDemand: offerDemand, _pay: pay, _endNight: endNight, _finalOffer: finalOffer, _fall: fallToHell, _buildWall: buildWall });
resize(); toTitle(); ui.refresh();
requestAnimationFrame(t => { last = t; loop(t); });
document.fonts && document.fonts.ready.then(() => G.games.roulette.refreshTextures());
setTimeout(() => { $('loading').style.display = 'none'; fade(false, null, 1200); }, 300);
