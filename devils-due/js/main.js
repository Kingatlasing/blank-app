import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { buildHell, buildAlley, addTableLight, ALLEY_X } from './world.js';
import { Roulette } from './roulette.js';
import { DiceTable, Duel } from './dice.js';
import { Slots } from './slots.js';
import { Blackjack, Poker } from './cards.js';
import { CHIP_DEF, emojiTex, WHEEL_ORDER } from './textures.js';
import { initAudio, sfx, setMuted, isMuted } from './audio.js';
import { chipMats } from './betting.js';
import { loadArt, drawDevilPanel, trinketIcon, trinketURL, ART } from './art.js';
import * as D from './data.js';

const $ = id => document.getElementById(id);
const G = window.G = { denom: 5, mode: 'title', activeGame: null };

// ---------------------------------------------------------------- renderer / scene
const renderer = new THREE.WebGLRenderer({ canvas: $('c3d'), antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.35;
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = G.scene = new THREE.Scene(); scene.background = new THREE.Color(0x070303);
scene.fog = new THREE.Fog(0x120605, 12, 34);
const camera = G.camera = new THREE.PerspectiveCamera(50, 1, 0.03, 120);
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

// grain overlay
(() => {
  const c = $('grain'), g = c.getContext('2d'); c.width = 256; c.height = 256;
  const id = g.createImageData(256, 256); for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  g.putImageData(id, 0, 0); c.style.width = '100%'; c.style.height = '100%'; c.style.imageRendering = 'pixelated';
})();

// ---------------------------------------------------------------- interaction (tap / hover)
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
function flashTip(it, e) {
  if (!it.label) return; tip.textContent = typeof it.label === 'function' ? it.label() : it.label;
  tip.style.display = 'block'; tip.style.left = Math.min(e.clientX, window.innerWidth - 220) + 'px'; tip.style.top = Math.max(10, e.clientY - 50) + 'px';
  clearTimeout(flashTip.t); flashTip.t = setTimeout(() => tip.style.display = 'none', 1300);
}

// ---------------------------------------------------------------- camera
G.curView = { pos: new THREE.Vector3(0, 6, 11), look: new THREE.Vector3(0, 1, -2) };
const camFrom = { pos: new THREE.Vector3(), look: new THREE.Vector3() }, camTo = { pos: new THREE.Vector3(), look: new THREE.Vector3() };
const camLook = new THREE.Vector3(); G.camT = 1; let camDur = 1;
function portraitAdjust(v) {
  // on tall screens pull back along the view direction so the table fits
  const a = camera.aspect; const out = { pos: v.pos.clone(), look: v.look.clone() };
  if (a < 1) { const dir = out.pos.clone().sub(out.look); dir.multiplyScalar(a < 0.7 ? 1.6 : 1.2); out.pos.copy(out.look).add(dir); }
  return out;
}
function applyCam(v) { if (!v) return; const p = portraitAdjust(v); camera.position.copy(p.pos); camLook.copy(p.look); camera.lookAt(camLook); }
G.flyTo = (view, game, dur = 1.1) => {
  const v = game ? { pos: game.group.localToWorld(view.pos.clone()), look: game.group.localToWorld(view.look.clone()) } : view;
  G.curView = v; const p = portraitAdjust(v);
  camFrom.pos.copy(camera.position); camFrom.look.copy(camLook); camTo.pos.copy(p.pos); camTo.look.copy(p.look); G.camT = 0; camDur = dur;
};
function updateCam(dt) {
  if (G.camT < 1) {
    G.camT = Math.min(1, G.camT + dt / camDur); const e = G.camT < 0.5 ? 4 * G.camT ** 3 : 1 - Math.pow(-2 * G.camT + 2, 3) / 2;
    camera.position.lerpVectors(camFrom.pos, camTo.pos, e); camLook.lerpVectors(camFrom.look, camTo.look, e);
  }
  // gentle idle sway
  const t = performance.now() / 1000, sw = G.mode === 'intro' ? 0.03 : 0.006;
  camera.lookAt(camLook.x + Math.sin(t * 0.5) * sw, camLook.y + Math.sin(t * 0.7) * sw, camLook.z);
}

// ---------------------------------------------------------------- state & modifiers
function freshState() {
  return {
    chips: D.START_CHIPS, tokens: 4, level: 0, contract: 0, night: 0, roundsLeft: 0, paidToday: 0, relaunchUsed: 0,
    mementos: [], memSlots: 5, ownedBalls: ['ivory'], balls: ['ivory'], ballSlots: 1, diceStyle: 'bone', ownedDice: ['bone'],
    tableMods: { gold: [], painted: {}, die3: false, hotReel: 0 }, insuranceUsed: false, haloUsed: false, tonight: null, lastGame: null,
    nightPaid: false, offers: null, rerolls: 0, redealt: false, stats: { won: 0, lost: 0, best: 0, rounds: 0 }, playedThisNight: 0,
  };
}
G.state = freshState();
G.mods = {
  list() { return G.state.mementos.map(id => D.MEMENTOS.find(m => m.id === id)).filter(Boolean); },
  sum(k) { return this.list().reduce((a, m) => a + (m.fx[k] || 0), 0); },
  has(id) { return G.state.mementos.includes(id); },
};
G.betLimit = () => { const base = D.BET_LIMITS[Math.min(G.state.level, D.BET_LIMITS.length - 1)]; return G.mods.list().reduce((a, m) => a * (m.fx.limitMult || 1), base); };
G.equippedBalls = () => G.state.balls.slice(0, G.state.ballSlots);
G.relaunchesLeft = () => 1 + G.mods.sum('relaunch') - G.state.relaunchUsed;
G.useRelaunch = () => { G.state.relaunchUsed++; };
G.roundFactor = () => (1 + G.mods.sum('allMult')) * (G.state.roundsLeft === 1 && G.mods.sum('lastDouble') ? G.mods.sum('lastDouble') : 1);
function contractDef(i = G.state.contract) { return D.CONTRACTS[i]; }
function target() { return contractDef().targets[G.state.night]; }

// ---------------------------------------------------------------- UI
const ui = G.ui = {};
ui.info = t => { $('info').innerHTML = t || ''; };
ui.actions = list => {
  const row = $('actRow'); row.innerHTML = '';
  (list || []).forEach(a => { const b = document.createElement('button'); b.textContent = a.label; if (a.cls) b.className = a.cls; if (a.dis) b.disabled = true; b.onclick = () => { initAudio(); sfx.click(); a.fn(); }; row.appendChild(b); });
  if (G.mode === 'table' && G.activeGame && G.activeGame.canLeave && G.activeGame.canLeave()) {
    const b = document.createElement('button'); b.textContent = '◀ Floor'; b.className = 'sm'; b.onclick = () => { sfx.click(); goHub(); }; row.prepend(b);
  }
};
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
ui.betLine = () => { const g = G.activeGame; if (!g || !g.betting) return; $('betLine').innerHTML = `Bet <b>${g.betting.total()}</b> / limit ${G.betLimit()}`; };
G.onBetChange = () => { ui.betLine(); if (G.activeGame && G.activeGame.actions && G.activeGame.phase === 'bet') G.activeGame.actions(); };
ui.refresh = () => {
  const s = G.state; $('chipsV').textContent = fmt(s.chips); $('tokV').textContent = s.tokens; $('lvV').textContent = s.level + 1;
  if (G.mode === 'hub' || G.mode === 'table' || G.mode === 'coffer') {
    const t = target(); $('tgtV').textContent = `${fmt(s.paidToday)}/${fmt(t)}`; $('tgtM').style.width = Math.min(100, s.paidToday / t * 100) + '%';
    $('dayV').textContent = `${s.night + 1}/${contractDef().days}`; $('rndV').textContent = s.roundsLeft;
    const p = G.cofferPanel; if (p) { const g = p.ctx; g.fillStyle = '#0b1a0e'; g.fillRect(0, 0, 512, 256); g.fillStyle = s.paidToday >= t ? '#ffd34d' : '#7dff8a'; g.textAlign = 'center'; g.font = '700 40px Oswald'; g.fillText(`NIGHT ${s.night + 1} OF ${contractDef().days}  ·  ${s.roundsLeft} ROUNDS`, 256, 60); g.font = '700 84px Oswald'; g.fillText(`${fmt(s.paidToday)} / ${fmt(t)}`, 256, 150); g.font = '700 34px Oswald'; g.fillText(s.paidToday >= t ? 'TITHE PAID' : 'TITHE DUE', 256, 215); g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < 256; y += 4) g.fillRect(0, y, 512, 2); p.tex.needsUpdate = true; }
  }
  ui.betLine();
};
function fmt(n) { n = Math.round(n); return n >= 100000 ? (n / 1000).toFixed(0) + 'K' : n >= 10000 ? (n / 1000).toFixed(1) + 'K' : String(n); }
ui.toast = (t, sub) => { const el = $('toast'); el.innerHTML = t + (sub ? `<small>${sub}</small>` : ''); el.classList.add('on'); clearTimeout(ui.toast.h); ui.toast.h = setTimeout(() => el.classList.remove('on'), 1900); };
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
  $('dlgOpts').innerHTML = '';
  if (l.who === 'devil') { G.crt && (G.crt.talk = Math.min(3, l.text.length * 0.045)); if (G.crt) G.crt.mood = l.mood || 'grin'; if (G.devil && G.devil.visible) devilTalk(l.text.length * 0.045, l.mood); if (Math.random() < 0.3 && /heh|ha|welcome|always/i.test(l.text)) sfx.laugh(); }
  let i = 0; const txt = l.text; el.textContent = '';
  const iv = setInterval(() => { i += 2; el.textContent = txt.slice(0, i); if (i % 4 === 0) sfx.type(); if (i >= txt.length) typing.finish(); }, 22);
  typing = { finish() { clearInterval(iv); el.textContent = txt; typing = null; } };
}
$('dlgBox').addEventListener('click', () => { initAudio(); nextLine(); });
let devilTalkT = 0, devilMood = 'grin';
function devilTalk(sec, mood) { devilTalkT = sec; devilMood = mood || 'grin'; }
G.devilSay = (text, mood = 'grin') => {
  if (G.crt) { G.crt.talk = 1.5; G.crt.mood = mood; }
  if (G.devil && G.devil.visible) devilTalk(1.4, mood);
  const el = $('devilLine'); el.textContent = '“' + text + '”'; el.classList.add('on'); clearTimeout(G.devilSay.h); G.devilSay.h = setTimeout(() => el.classList.remove('on'), 2600);
};
G.crtMsg = (lines, sec = 2) => { if (!G.crt) return; G.crt.msg = lines; clearTimeout(G.crtMsg.h); G.crtMsg.h = setTimeout(() => { G.crt.msg = null; }, sec * 1000); };

// result card
function showResult(r) {
  const net = r.ret - r.bet; const el = $('result');
  el.innerHTML = `<div class="rh">${r.head || ''}</div>${(r.lines || []).map(l => `<div class="rl">${l}</div>`).join('')}<div class="rn ${net > 0 ? 'w' : net < 0 ? 'l' : ''}">${net > 0 ? '+' : ''}${fmt(net)}</div>`;
  el.classList.add('on'); clearTimeout(showResult.h); showResult.h = setTimeout(() => el.classList.remove('on'), 3600);
}
$('result').addEventListener('click', () => $('result').classList.remove('on'));

// ---------------------------------------------------------------- build world
buildHell(G); buildAlley(G);
const facing = p => Math.atan2(0 - p.x, 8 - p.z);
const P = { roulette: new THREE.Vector3(-4.6, 0, -3.2), slots: new THREE.Vector3(4.8, 0, -3.8), dice: new THREE.Vector3(-5.2, 0, 2.2), blackjack: new THREE.Vector3(5.2, 0, 1.8), poker: new THREE.Vector3(0, 0, 0.6) };
G.games = {
  roulette: new Roulette(G, P.roulette, facing(P.roulette)),
  slots: new Slots(G, P.slots, facing(P.slots)),
  dice: new DiceTable(G, P.dice, facing(P.dice)),
  blackjack: new Blackjack(G, P.blackjack, facing(P.blackjack)),
  poker: new Poker(G, P.poker, facing(P.poker)),
};
const GAME_NAMES = { roulette: 'ROULETTE', slots: 'INFERNO SLOTS', dice: 'HELLBONES', blackjack: 'BLACKJACK', poker: "DEVIL'S DRAW" };
G.labels = {};
for (const [k, g] of Object.entries(G.games)) {
  addTableLight(G, P[k].x, P[k].z);
  // hub hit box
  const box = new THREE.Mesh(new THREE.BoxGeometry(k === 'slots' ? 1.4 : 2.8, 2.2, k === 'slots' ? 1.4 : 1.6), new THREE.MeshBasicMaterial({ visible: false }));
  box.position.y = 1; g.group.add(box);
  G.interact.add(box, { onClick: () => enterTable(k), enabled: () => G.mode === 'hub', label: () => tableLabel(k), hover: on => { G.labels[k].material.opacity = on ? 1 : 0.85; } });
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, opacity: 0.85 }));
  sp.position.set(P[k].x, k === 'slots' ? 2.75 : 2.3, P[k].z); sp.scale.set(2.4, 0.6, 1); G.hell.add(sp); sp.userData.canvas = c; G.labels[k] = sp;
}
function tableLabel(k) {
  if (choosing()) return `${GAME_NAMES[k]}: tap to play`;
  return k === G.state.tonight ? `${GAME_NAMES[k]}: tonight's game` : `${GAME_NAMES[k]}: closed tonight`;
}
function drawLabels() {
  for (const [k, sp] of Object.entries(G.labels)) {
    const c = sp.userData.canvas, g = c.getContext('2d'); g.clearRect(0, 0, 512, 128);
    const open = choosing() || k === G.state.tonight;
    g.font = '400 60px "Rubik Dirt", Impact'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = open ? '#ff5a2a' : '#000'; g.shadowBlur = open ? 24 : 0;
    g.fillStyle = open ? '#ffd9a0' : '#5a4a40'; g.fillText(GAME_NAMES[k], 256, 54);
    if (!open) { g.shadowBlur = 0; g.fillStyle = '#8a2a1a'; g.font = '700 30px Oswald'; g.fillText('CLOSED TONIGHT', 256, 104); }
    else if (k === G.state.tonight && !choosing()) { g.shadowBlur = 0; g.fillStyle = '#ffd34d'; g.font = '700 30px Oswald'; g.fillText('▼ TONIGHT ▼', 256, 104); }
    sp.material.map.needsUpdate = true;
  }
}
G.interact.add(G.cofferHit, { onClick: () => openCoffer(), enabled: () => G.mode === 'hub', label: () => `THE COFFER: pay tonight's tithe (${G.state.paidToday}/${target()})` });
G.interact.add(G.pawnHit, { onClick: () => openPawn(), enabled: () => G.mode === 'hub', label: "MAMMON'S PAWN: spend tokens" });
G.interact.add(G.pawnHit2, { onClick: () => openPawn(), enabled: () => G.mode === 'hub', label: "MAMMON'S PAWN: spend tokens" });
G.duel = new Duel(G, G.alley, new THREE.Vector3(0, 0.6, -0.35));

const HUB = { pos: new THREE.Vector3(0, 6.2, 10.2), look: new THREE.Vector3(0, 1.0, -2.0) };
const choosing = () => G.state.contract >= D.CHOOSE_FROM;

// ---------------------------------------------------------------- flow: hub / tables
function goHub() {
  if (G.activeGame && G.activeGame.exit) G.activeGame.exit();
  G.activeGame = null; G.mode = 'hub'; ui.hud(true); ui.chips(false); drawLabels(); Object.values(G.labels).forEach(l => l.visible = true);
  G.flyTo(HUB); ui.refresh(); hubActions();
}
function hubActions() {
  const s = G.state;
  if (s.nightPaid) { ui.info(`Tithe paid. ${s.roundsLeft} rounds left to gamble for profit, or end the night.`); }
  else if (s.roundsLeft <= 0) ui.info(`<b>Out of rounds.</b> Feed the Coffer ${fmt(target() - s.paidToday)} more or burn.`);
  else ui.info(choosing() ? `Pick any table. ${s.roundsLeft} rounds left. Tithe ${fmt(s.paidToday)}/${fmt(target())}.` : `Tonight the Devil chose <b>${GAME_NAMES[s.tonight]}</b>. ${s.roundsLeft} rounds. Tithe ${fmt(s.paidToday)}/${fmt(target())}.`);
  const acts = [];
  if (!choosing() && s.roundsLeft > 0) acts.push({ label: `Play ${GAME_NAMES[s.tonight]}`, cls: 'go', fn: () => enterTable(s.tonight) });
  acts.push({ label: 'Coffer', cls: s.roundsLeft <= 0 && !s.nightPaid ? 'go' : '', fn: openCoffer });
  acts.push({ label: 'Pawn', cls: 'teal', fn: openPawn });
  if (s.nightPaid) acts.push({ label: 'End Night', cls: 'gold', fn: endNight });
  ui.actions(acts);
}
function enterTable(k) {
  const s = G.state;
  if (!choosing() && k !== s.tonight) { ui.toast('Closed tonight', `The Devil picked ${GAME_NAMES[s.tonight]}.`); G.devilSay(`Nuh-uh. Tonight is ${GAME_NAMES[s.tonight].toLowerCase()}.`, 'angry'); return; }
  if (s.roundsLeft <= 0) { ui.toast('No rounds left', s.nightPaid ? 'End the night at the Coffer.' : 'Pay your tithe at the Coffer.'); return; }
  const g = G.games[k]; G.activeGame = g; G.mode = 'table'; s.lastGame = k; Object.values(G.labels).forEach(l => l.visible = false);
  G.flyTo(g.view, g); g.enter(); ui.refresh();
}
G.canPlayRound = () => {
  const s = G.state; if (s.roundsLeft <= 0) { ui.toast('No rounds left tonight'); return false; } return true;
};
G.resolveRound = r => {
  const s = G.state, M = G.mods; s.chips += r.ret; s.roundsLeft--; s.stats.rounds++; s.playedThisNight++;
  const net = r.ret - r.bet; const extra = [];
  if (net < 0) {
    s.stats.lost++;
    if (M.sum('piggy')) { s.chips += M.sum('piggy'); extra.push(`Piggy Bank: +${M.sum('piggy')}`); }
    if (M.sum('halo') && !s.haloUsed) { const ref = Math.round((r.bet - r.ret) * M.sum('halo')); s.chips += ref; s.haloUsed = true; extra.push(`Cracked Halo refund: +${ref}`); }
    sfx.lose(); if (Math.random() < 0.5) G.devilSay(['The house always wins.', 'Delicious.', 'Keep going. Keep going.', 'Mine, mine, mine.'][Math.floor(Math.random() * 4)], 'laugh');
  } else if (net > 0) { s.stats.won++; s.stats.best = Math.max(s.stats.best, net); if (net >= r.bet * 5) { sfx.bigwin(); G.devilSay(['...Lucky.', 'Hm. Enjoy it.', 'That is MY money.'][Math.floor(Math.random() * 3)], 'angry'); } else sfx.win(); chipRain(Math.min(30, 4 + Math.floor(net / Math.max(1, r.bet)) * 3)); }
  showResult({ ...r, lines: [...(r.lines || []), ...extra] });
  ui.refresh();
  setTimeout(afterRound, 600);
};
function afterRound() {
  const s = G.state, g = G.activeGame;
  if (s.roundsLeft > 0) { if (g) g.enter(); return; }
  if (s.nightPaid) { ui.info('Last round done. End the night.'); ui.actions([{ label: 'End Night', cls: 'gold', fn: () => { goHub(); endNight(); } }]); return; }
  ui.info(`Out of rounds. You owe the Coffer ${fmt(target() - s.paidToday)}.`);
  ui.actions([{ label: 'Go to the Coffer', cls: 'go', fn: () => { goHub(); openCoffer(); } }]);
  ui.chips(false);
}

// ---------------------------------------------------------------- coffer (tithe)
function openCoffer() {
  const s = G.state, t = target(), rem = Math.max(0, t - s.paidToday);
  G.mode = 'coffer'; G.flyTo(G.cofferView);
  const cb = 10 + Math.round(G.mods.sum('cashback') * 100);
  const opts = rem > 0 ? [[`Pay ${fmt(Math.min(rem, s.chips))}${s.chips < rem ? ' (all you have)' : ' (exact)'}`, Math.min(rem, s.chips)], ['Pay half', Math.floor(Math.min(rem, s.chips) / 2)]] : [];
  ui.modal(`<h2 class="h">The Coffer</h2>
    <p>Night ${s.night + 1} of ${contractDef().days} · <b>${contractDef().title}</b></p>
    <div class="split"><span>Tithe tonight</span><b class="num" style="font-size:24px;color:#ff8a70">${fmt(s.paidToday)} / ${fmt(t)}</b></div>
    <div class="split"><span>Your chips</span><b class="num" style="font-size:24px;color:var(--gold)">${fmt(s.chips)}</b></div>
    <div class="split"><span>Rounds left</span><b class="num">${s.roundsLeft}</b></div>
    <p style="color:var(--ash);font-size:13px">The Devil kicks back ${cb}% of every payment as chips. Pay early and every unused round earns ${3 + G.mods.sum('leftoverTokens')} tokens.</p>
    <div class="row" style="justify-content:flex-start;margin-top:10px">${opts.map((o, i) => `<button class="${i ? '' : 'go'}" data-pay="${o[1]}" ${o[1] <= 0 ? 'disabled' : ''}>${o[0]}</button>`).join('')}
    ${s.nightPaid ? '<button class="gold" data-end="1">End Night</button>' : ''}<button data-close="1">Back</button></div>`, el => {
    el.querySelectorAll('[data-pay]').forEach(b => b.onclick = () => pay(+b.dataset.pay));
    el.querySelector('[data-close]').onclick = () => { ui.closeModal(); checkDoom(); if (G.mode === 'coffer') goHub(); };
    const e = el.querySelector('[data-end]'); if (e) e.onclick = () => { ui.closeModal(); endNight(); };
  });
}
function pay(amt) {
  const s = G.state; if (amt <= 0) return; s.chips -= amt; s.paidToday += amt;
  const back = Math.round(amt * (0.1 + G.mods.sum('cashback'))); s.chips += back; sfx.chips(); sfx.coin();
  ui.closeModal(); ui.refresh(); ui.toast(`Paid ${fmt(amt)}`, `Kickback +${fmt(back)} chips`);
  if (s.paidToday >= target() && !s.nightPaid) {
    s.nightPaid = true; G.devilSay('Paid in full. For tonight.', 'grin'); ui.refresh();
    if (s.roundsLeft > 0) {
      ui.modal(`<h2 class="h">Tithe paid!</h2><p>You still have <b>${s.roundsLeft}</b> rounds.</p><p>End the night now for <b>+${s.roundsLeft * (3 + G.mods.sum('leftoverTokens'))} tokens</b>, or keep gambling those rounds for chips.</p>
        <div class="row"><button class="gold" data-end>End night (+tokens)</button><button data-keep>Keep gambling</button></div>`, el => {
        el.querySelector('[data-end]').onclick = () => { ui.closeModal(); endNight(); };
        el.querySelector('[data-keep]').onclick = () => { ui.closeModal(); goHub(); };
      });
    } else endNight();
    return;
  }
  setTimeout(() => { if (!checkDoom()) openCoffer(); }, 400);
}
function checkDoom() {
  const s = G.state; if (s.nightPaid || s.roundsLeft > 0) return false;
  if (s.chips >= target() - s.paidToday) return false;
  if (s.chips > 0) return false; // must pay what they have first
  if (G.mods.sum('insurance') && !s.insuranceUsed) {
    s.insuranceUsed = true; s.mementos = s.mementos.filter(m => m !== 'policy'); s.roundsLeft += 2; s.chips += 50;
    ui.toast('Life Insurance pays out!', '+2 rounds, +50 chips. The policy burns up.'); G.devilSay('Insurance?! In HELL?', 'angry'); ui.refresh(); goHub(); return true;
  }
  damned(); return true;
}

function endNight() {
  const s = G.state, M = G.mods, c = contractDef();
  const leftover = Math.max(0, s.roundsLeft); const lt = leftover * (3 + M.sum('leftoverTokens'));
  const interest = Math.round(s.chips * M.sum('interest'));
  const tk = c.reward + lt + M.sum('nightTokens');
  s.tokens += tk; s.chips += interest;
  const lastNight = s.night + 1 >= c.days;
  ui.modal(`<h2 class="h">Night ${s.night + 1} survived</h2>
    <div class="split"><span>Tithe paid</span><b>${fmt(s.paidToday)}</b></div>
    <div class="split"><span>Devil's tip</span><b style="color:#7fd8c8">+${c.reward} tokens</b></div>
    ${lt ? `<div class="split"><span>${leftover} unused rounds</span><b style="color:#7fd8c8">+${lt} tokens</b></div>` : ''}
    ${M.sum('nightTokens') ? `<div class="split"><span>Coin of Charon</span><b style="color:#7fd8c8">+${M.sum('nightTokens')} tokens</b></div>` : ''}
    ${interest ? `<div class="split"><span>Soul Jar interest</span><b style="color:var(--gold)">+${interest} chips</b></div>` : ''}
    <p>${lastNight ? `That was the last night. <b>${c.title}</b> is yours.` : `Next tithe: <b>${fmt(c.targets[s.night + 1])}</b>`}</p>
    <div class="row"><button class="go" data-n>${lastNight ? 'Claim it' : 'Next night'}</button></div>`, el => {
    el.querySelector('[data-n]').onclick = () => { ui.closeModal(); s.night++; if (lastNight) contractComplete(); else fade(true, () => { startNight(); fade(false); }, 500); };
  });
}

function startNight() {
  const s = G.state; s.roundsLeft = D.ROUNDS_PER_DAY + G.mods.sum('extraRounds'); s.paidToday = 0; s.relaunchUsed = 0; s.haloUsed = false; s.nightPaid = false;
  s.rerolls = 0; s.redealt = false; s.playedThisNight = 0; s.offers = rollOffers();
  G.mode = 'hub'; G.scene.fog.color.setHex(0x120605); ui.hud(true);
  if (!choosing()) {
    const keys = Object.keys(G.games).filter(k => k !== s.lastGame || Math.random() < 0.25);
    s.tonight = keys[Math.floor(Math.random() * keys.length)];
  } else s.tonight = null;
  save(); drawLabels(); goHub();
  G.crt.static = 0.6; sfx.doom();
  if (!choosing()) {
    setTimeout(() => {
      G.crtMsg([{ t: 'TONIGHT', font: '700 54px Oswald', color: '#e8dcc0' }, { t: GAME_NAMES[s.tonight], font: '400 70px "Rubik Dirt"', color: '#ff5a2a' }], 3.5);
      G.devilSay(`Night ${s.night + 1}. Tonight you play ${GAME_NAMES[s.tonight].toLowerCase()}. Tithe is ${fmt(target())}.`);
      ui.toast(`Night ${s.night + 1}: ${GAME_NAMES[s.tonight]}`, `Tithe ${fmt(target())} · ${s.roundsLeft} rounds`);
    }, 700);
  } else setTimeout(() => { G.devilSay(`Night ${s.night + 1}. Pick your poison. Tithe is ${fmt(target())}.`); ui.toast(`Night ${s.night + 1}`, `Tithe ${fmt(target())} · ${s.roundsLeft} rounds · any table`); }, 700);
}

// ---------------------------------------------------------------- painted art hookup
const memIdx = id => D.MEMENTOS.findIndex(m => m.id === id);
function memIcon(id, emoji, size = 52) { const u = ART.trinkets && memIdx(id) >= 0 ? trinketURL(memIdx(id), 128) : null; return u ? `<img src="${u}" alt="" style="width:${size}px;height:${size}px;vertical-align:middle">` : emoji; }
loadArt().then(() => {
  if (ART.devil) {
    G.crt.art = (g, mood, mouth, bob, W, H, t) => {
      const shake = mood === 'laugh' ? Math.sin(t * 30) * 3 : 0;
      return drawDevilPanel(g, mood, shake + Math.sin(t * 0.9) * 4, bob * 0.6 - mouth * 5, W, H, 1.02 + mouth * 0.025);
    };
    // replace the 3D head with a painted cutout (head, horns and shoulders) facing the camera
    const d = G.devil.userData; d.oldHead.forEach(m => m.visible = false);
    const c = document.createElement('canvas'); c.width = 512; c.height = 512; const cg = c.getContext('2d');
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const cut = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    cut.position.set(0, 1.78, 0.22); G.devil.add(cut); d.cutout = cut;
    d.setMood = (mood, mouth = 0) => {
      cg.clearRect(0, 0, 512, 512);
      drawDevilPanel(cg, mood, 0, -mouth * 5, 512, 512, 1.0 + mouth * 0.02);
      // black background of the painting -> transparent (luminance key), edges feathered
      const id = cg.getImageData(0, 0, 512, 512), px = id.data;
      for (let y = 0; y < 512; y++) for (let x = 0; x < 512; x++) {
        const i = (y * 512 + x) * 4, l = Math.max(px[i], px[i + 1], px[i + 2]);
        let a = Math.min(1, Math.max(0, (l - 14) / 40));
        const ex = Math.min(x, 511 - x) / 60, ey = (511 - y) / 90; a *= Math.min(1, ex, ey < 1 ? ey : 1);
        px[i + 3] = a * 255;
      }
      cg.putImageData(id, 0, 0); tex.needsUpdate = true;
    };
    d.setMood('grin'); d.idle = true;
  }
  if (ART.trinkets) updateCages();
});

// ---------------------------------------------------------------- the Pawn (market)
function rollOffers() {
  const s = G.state; const pool = D.MEMENTOS.filter(m => !s.mementos.includes(m.id));
  const w = m => ({ c: 10, u: 6, r: 3, l: 1 })[m.r];
  const pickW = (arr, n) => { const out = []; const a = arr.slice(); while (out.length < n && a.length) { const tot = a.reduce((x, m) => x + w(m), 0); let r = Math.random() * tot; let i = 0; for (; i < a.length; i++) { r -= w(a[i]); if (r <= 0) break; } out.push(a.splice(Math.min(i, a.length - 1), 1)[0].id); } return out; };
  const balls = D.BALLS.filter(b => b.price > 0 && !s.ownedBalls.includes(b.id)).sort(() => Math.random() - 0.5).slice(0, 1).map(b => 'ball:' + b.id);
  const dice = D.DICE_STYLES.filter(d => d.price > 0 && !s.ownedDice.includes(d.id)).sort(() => Math.random() - 0.5).slice(0, 1).map(d => 'dice:' + d.id);
  const mods = D.TABLE_MODS.filter(t => !(t.once && s.tableMods['done_' + t.id])).filter(t => !(t.id === 'ballslot' && s.ballSlots >= D.MAX_BALLS) && !(t.id === 'memslot' && s.memSlots >= 8)).sort(() => Math.random() - 0.5).slice(0, 2).map(t => 'mod:' + t.id);
  return [...pickW(pool, 4).map(id => 'mem:' + id), ...balls, ...dice, ...mods];
}
function offerDef(o) {
  const [kind, id] = o.split(':');
  if (kind === 'mem') { const m = D.MEMENTOS.find(x => x.id === id); return { kind, id, name: m.name, icon: m.icon, price: m.price, desc: m.desc, tag: { c: 'common', u: 'uncommon', r: 'rare', l: 'legendary' }[m.r] }; }
  if (kind === 'ball') { const b = D.BALLS.find(x => x.id === id); return { kind, id, name: b.name, icon: b.icon, price: b.price, desc: b.desc + ' (Roulette)', tag: 'trick ball' }; }
  if (kind === 'dice') { const d = D.DICE_STYLES.find(x => x.id === id); return { kind, id, name: d.name, icon: '🎲', price: d.price, desc: d.desc + ' (Hellbones)', tag: 'dice' }; }
  const t = D.TABLE_MODS.find(x => x.id === id); return { kind, id, name: t.name, icon: t.icon, price: t.price, desc: t.desc, tag: 'table trick' };
}
function updateCages() {
  const offers = (G.state.offers || []).filter(o => o.startsWith('mem:')).slice(0, 4);
  G.pawnCages.forEach((sp, i) => { const o = offers[i]; if (o) { const ic = ART.trinkets ? trinketIcon(memIdx(o.split(':')[1]), 256) : null; sp.material.map = ic ? new THREE.CanvasTexture(ic) : emojiTex(offerDef(o).icon); if (ic) sp.material.map.colorSpace = THREE.SRGBColorSpace; sp.material.needsUpdate = true; sp.visible = true; } else sp.visible = false; });
}
function openPawn() {
  const s = G.state; if (!s.offers) s.offers = rollOffers(); updateCages();
  G.mode = 'pawn'; G.flyTo(G.pawnView);
  const lvCost = D.LEVEL_COST[Math.min(s.level, D.LEVEL_COST.length - 1)];
  const rerollCost = 1 + s.rerolls;
  const canRedeal = !choosing() && !s.redealt && s.playedThisNight === 0;
  const card = (o, i) => { const d = offerDef(o); const cant = s.tokens < d.price; return `<div class="card ${cant ? 'cant' : ''}" data-buy="${i}"><span class="price">${d.price}◉</span><div class="ic">${d.kind === 'mem' ? memIcon(d.id, d.icon, 64) : d.icon}</div><div class="t">${d.name}</div><span class="tag2">${d.tag}</span><div class="d">${d.desc}</div></div>`; };
  const mems = G.mods.list();
  ui.modal(`<div class="split"><h2 class="h" style="margin:0">Mammon's Pawn</h2><b class="num" style="color:#7fd8c8;font-size:22px">${s.tokens} ◉ tokens</b></div>
    <p style="color:var(--ash);font-size:13px">"Trinkets that bend luck, sinner. Everything has a price."</p>
    <div class="cards">${s.offers.map(card).join('') || '<p>Sold out.</p>'}</div>
    <h3>Services</h3>
    <div class="row" style="justify-content:flex-start">
      <button class="teal" data-lv ${s.tokens < lvCost || s.level >= D.BET_LIMITS.length - 1 ? 'disabled' : ''}>Level up bet limit → ${fmt(D.BET_LIMITS[Math.min(s.level + 1, D.BET_LIMITS.length - 1)])} (${lvCost}◉)</button>
      <button data-rr ${s.tokens < rerollCost ? 'disabled' : ''}>Reroll stock (${rerollCost}◉)</button>
      ${!choosing() ? `<button class="gold" data-rd ${!canRedeal || s.tokens < 3 ? 'disabled' : ''}>Redeal tonight's game (3◉)</button>` : ''}
    </div>
    <h3>Your mementos (${mems.length}/${s.memSlots})</h3>
    <div class="inv">${mems.map(m => `<span title="${m.desc}">${memIcon(m.id, m.icon, 24)} ${m.name} <a data-sell="${m.id}" style="color:#ff8a70;cursor:pointer">sell ${Math.floor(m.price / 2)}◉</a></span>`).join('') || '<span>none yet</span>'}</div>
    <div class="row" style="margin-top:14px"><button data-close>Leave</button></div>`, el => {
    el.querySelectorAll('[data-buy]').forEach(c => c.onclick = () => buy(+c.dataset.buy));
    el.querySelector('[data-close]').onclick = () => { ui.closeModal(); goHub(); };
    el.querySelector('[data-lv]').onclick = () => { s.tokens -= lvCost; s.level++; sfx.coin(); ui.toast('Bet limit raised', `Now ${fmt(G.betLimit())}`); ui.refresh(); openPawn(); };
    el.querySelector('[data-rr]').onclick = () => { s.tokens -= rerollCost; s.rerolls++; s.offers = rollOffers(); sfx.coin(); openPawn(); };
    const rd = el.querySelector('[data-rd]'); if (rd) rd.onclick = () => {
      s.tokens -= 3; s.redealt = true; const keys = Object.keys(G.games).filter(k => k !== s.tonight); s.tonight = keys[Math.floor(Math.random() * keys.length)];
      drawLabels(); sfx.coin(); ui.closeModal(); G.crt.static = 0.4; setTimeout(() => G.crtMsg([{ t: 'REDEAL', font: '700 50px Oswald', color: '#e8dcc0' }, { t: GAME_NAMES[s.tonight], font: '400 70px "Rubik Dirt"', color: '#ff5a2a' }], 3), 400);
      G.devilSay(`Fine. ${GAME_NAMES[s.tonight].toLowerCase()} it is. Cheater.`, 'angry'); goHub();
    };
    el.querySelectorAll('[data-sell]').forEach(a => a.onclick = ev => { ev.stopPropagation(); const m = D.MEMENTOS.find(x => x.id === a.dataset.sell); s.mementos = s.mementos.filter(x => x !== m.id); s.tokens += Math.floor(m.price / 2); sfx.coin(); openPawn(); });
  });
}
function buy(i) {
  const s = G.state, o = s.offers[i], d = offerDef(o);
  if (s.tokens < d.price) { ui.toast('Not enough tokens'); return; }
  if (d.kind === 'mem') { if (s.mementos.length >= s.memSlots) { ui.toast('No free memento hooks', 'Sell one or buy a Memento Hook.'); return; } s.mementos.push(d.id); }
  else if (d.kind === 'ball') { s.ownedBalls.push(d.id); if (s.balls.length < s.ballSlots) s.balls.push(d.id); else s.balls[s.balls.length - 1] = d.id; }
  else if (d.kind === 'dice') { s.ownedDice.push(d.id); s.diceStyle = d.id; }
  else applyMod(d.id);
  s.tokens -= d.price; s.offers.splice(i, 1); sfx.coin(); ui.toast(`${d.icon} ${d.name}`, 'Acquired'); ui.refresh();
  G.games.slots.drawPaytable(); G.games.poker.drawPay(-1);
  openPawn();
}
function applyMod(id) {
  const s = G.state, tm = s.tableMods;
  if (id === 'gildpocket') { const cand = WHEEL_ORDER.filter(n => !tm.gold.includes(n)); tm.gold.push(cand[Math.floor(Math.random() * cand.length)]); }
  if (id === 'paintred') { tm.painted[37] = 'red'; tm.done_paintred = true; }
  if (id === 'paintblack') { tm.painted[0] = 'black'; tm.done_paintblack = true; }
  if (id === 'ballslot') s.ballSlots = Math.min(D.MAX_BALLS, s.ballSlots + 1);
  if (id === 'memslot') s.memSlots = Math.min(8, s.memSlots + 1);
  if (id === 'die3') { tm.die3 = true; tm.done_die3 = true; }
  if (id === 'reel') tm.hotReel = (tm.hotReel || 0) + 1;
  // auto-fill new ball slots with owned balls
  while (s.balls.length < s.ballSlots) { const spare = s.ownedBalls.find(b => !s.balls.includes(b)) || 'ivory'; s.balls.push(spare); }
  G.games.roulette.refreshTextures();
}

// ---------------------------------------------------------------- bag (inventory / settings)
function openBag() {
  if (G.mode === 'title') return; const s = G.state, c = contractDef();
  const ballsHtml = s.ownedBalls.map(id => { const b = D.BALLS.find(x => x.id === id); const n = s.balls.filter(x => x === id).length; return `<button class="sm ${n ? 'teal' : ''}" data-ball="${id}">${b.icon} ${b.name}${n > 1 ? ' ×' + n : ''}</button>`; }).join(' ');
  ui.modal(`<h2 class="h">${c.title}</h2>
    <p style="color:var(--ash)">Prize: ${c.prize}</p>
    <div class="days">${c.targets.map((t, i) => `${i ? '<i class="dline"></i>' : ''}<div class="dnode ${i < s.night ? 'done' : i === s.night ? 'cur' : ''} ${i === c.days - 1 ? 'end' : ''}" title="${t}">${i + 1}</div>`).join('')}</div>
    <p style="text-align:center;font-size:13px;color:var(--ash)">Tithes: ${c.targets.map(fmt).join(' · ')}</p>
    <h3>Mementos (${s.mementos.length}/${s.memSlots})</h3>
    ${G.mods.list().map(m => `<p>${memIcon(m.id, m.icon, 40)} <b>${m.name}</b>: <span style="color:var(--ash)">${m.desc}</span></p>`).join('') || '<p style="color:var(--ash)">None. Visit the Pawn.</p>'}
    <h3>Roulette balls (${s.ballSlots} slot${s.ballSlots > 1 ? 's' : ''}): ${G.equippedBalls().map(id => D.BALLS.find(b => b.id === id).icon).join(' ')}</h3>
    <div class="row" style="justify-content:flex-start">${ballsHtml}</div><p style="font-size:12px;color:var(--ash)">Tap a ball to put it in the next slot.</p>
    <h3>Dice</h3><div class="row" style="justify-content:flex-start">${s.ownedDice.map(id => `<button class="sm ${s.diceStyle === id ? 'teal' : ''}" data-dice="${id}">${D.DICE_STYLES.find(d => d.id === id).name}</button>`).join(' ')}</div>
    <h3>Bet limit: ${fmt(G.betLimit())} · Relaunches tonight: ${Math.max(0, G.relaunchesLeft())}</h3>
    <div class="row" style="margin-top:12px"><button data-snd>${isMuted() ? 'Sound: off' : 'Sound: on'}</button><button data-title>Quit to title</button><button class="go" data-close>Close</button></div>`, el => {
    el.querySelector('[data-close]').onclick = () => ui.closeModal();
    el.querySelector('[data-snd]').onclick = () => { setMuted(!isMuted()); openBag(); };
    el.querySelector('[data-title]').onclick = () => { ui.closeModal(); toTitle(); };
    el.querySelectorAll('[data-ball]').forEach(b => b.onclick = () => { s.ballCursor = ((s.ballCursor || 0) + 1) % s.ballSlots; s.balls[s.ballCursor % s.ballSlots] = b.dataset.ball; while (s.balls.length > s.ballSlots) s.balls.pop(); openBag(); });
    el.querySelectorAll('[data-dice]').forEach(b => b.onclick = () => { s.diceStyle = b.dataset.dice; openBag(); });
  });
}
$('hudBtn').onclick = () => { initAudio(); sfx.click(); openBag(); };

// ---------------------------------------------------------------- story
function showAlley() { G.alley.visible = true; G.hell.visible = false; scene.fog = new THREE.Fog(0x05070c, 6, 22); scene.background = new THREE.Color(0x030407); }
function showHell() { G.alley.visible = false; G.hell.visible = true; scene.fog = new THREE.Fog(0x120605, 12, 34); scene.background = new THREE.Color(0x070303); }
function startIntro() {
  G.state = freshState(); G.mode = 'intro'; hideTitle(); ui.hud(false); showAlley();
  G.devil.visible = false; G.match.intensity = 0; G.siren.intensity = 0;
  applyCam({ pos: new THREE.Vector3(ALLEY_X + 0.3, 0.3, 2.4), look: new THREE.Vector3(ALLEY_X + 1.2, 3.5, -2.5) }); G.curView = null;
  fade(false, null, 2200); sfx.heartbeat(); const hb = setInterval(() => { if (G.mode !== 'intro') clearInterval(hb); else sfx.heartbeat(); }, 1500);
  const lines = D.INTRO.map((l, i) => {
    if (l.text.startsWith('A match')) return { ...l, fn: () => { G.match.intensity = 6; sfx.fire(); flash(); G.devil.visible = true; G.flyTo({ pos: new THREE.Vector3(ALLEY_X + 0.1, 0.55, 2.0), look: new THREE.Vector3(ALLEY_X, 1.7, -1.4) }, null, 2.2); } };
    if (l.who === 'devil' && i === 5) return { ...l, mood: 'grin' };
    if (l.text.includes('always get paid')) return { ...l, mood: 'laugh' };
    return l;
  });
  setTimeout(() => dialog(lines, () => dialog(D.DUEL_RULES, startDuel)), 1600);
}
function startDuel() {
  G.mode = 'duel'; G.flyTo({ pos: new THREE.Vector3(ALLEY_X, 1.55, 1.3), look: new THREE.Vector3(ALLEY_X, 0.55, -0.4) });
  $('panel').style.display = 'flex'; ui.chips(false);
  G.duel.start(won => {
    G.state.duelWon = won;
    if (won) { sfx.win(); dialog(D.DUEL_WIN.map(l => l.text.startsWith('You wake') ? { ...l, fn: () => fade(true, null, 1200) } : l), goToHell); }
    else { sfx.laugh(); dialog(D.DUEL_LOSE.map(l => l.text.startsWith('You fall') ? { ...l, fn: () => fade(true, null, 1500) } : l), goToHell); }
  });
}
function goToHell() {
  sfx.doom(); fade(true, () => {
    showHell(); G.mode = 'hellIntro'; ui.hud(false); $('panel').style.display = 'none';
    applyCam({ pos: new THREE.Vector3(0, 9, 15), look: new THREE.Vector3(0, 3, -6) });
    G.flyTo({ pos: new THREE.Vector3(0, 3.2, 1.5), look: new THREE.Vector3(0, 3.8, -8.4) }, null, 4);
    G.crt.static = 2.5; flash();
    fade(false, () => setTimeout(() => dialog(D.HELL_DEAL, () => offerContract(0)), 800), 1500);
  }, 1200);
}
function offerContract(i) {
  const c = D.CONTRACTS[i]; G.mode = 'contract'; ui.hud(false);
  G.flyTo({ pos: new THREE.Vector3(0, 3.0, 0.5), look: new THREE.Vector3(0, 3.6, -8.4) }, null, 1.5);
  G.crt.mood = 'grin'; G.crt.talk = 3;
  ui.modal(`<h2 class="h">Contract ${i + 1}: ${c.title}</h2>
    <p style="font-style:italic">"${c.pitch}"</p>
    <div class="days">${c.targets.map((t, k) => `${k ? '<i class="dline"></i>' : ''}<div class="dnode ${k === c.days - 1 ? 'end' : ''}">${k + 1}</div>`).join('')}</div>
    <p style="text-align:center">Nightly tithes: <b>${c.targets.map(fmt).join(' · ')}</b></p>
    <p style="text-align:center;color:var(--ash)">${i < D.CHOOSE_FROM ? 'The Devil picks your game each night.' : '<b style="color:var(--gold)">You pick your game each night.</b>'} Miss one tithe and you burn forever.</p>
    <p style="text-align:center">Prize: <b style="color:var(--gold)">${c.prize}</b></p>
    <div class="row"><button class="go" data-sign style="font-size:18px">Sign in blood</button></div>`, el => {
    el.querySelector('[data-sign]').onclick = () => {
      ui.closeModal(); flash(); sfx.fire(); sfx.laugh();
      G.state.contract = i; G.state.night = 0; startNight();
    };
  });
}
function contractComplete() {
  const s = G.state, i = s.contract; sfx.bigwin(); G.mode = 'story'; ui.hud(false); $('panel').style.display = 'none';
  G.flyTo({ pos: new THREE.Vector3(0, 3.0, 0.5), look: new THREE.Vector3(0, 3.6, -8.4) }, null, 1.5);
  const lines = {
    0: [{ who: 'devil', text: "...Fine. Your soul. Here. Don't spend it all in one place.", mood: 'angry' }, { who: 'you', text: "So I can go?" }, { who: 'devil', text: "Go where? You're dead, genius. A soul with no body. Heh heh." }, { who: 'devil', text: 'But I like you. So I have a better deal.' }],
    1: [{ who: 'devil', text: 'A ticket topside. A heartbeat. Breath in your lungs. Yours, if you want it.', mood: 'angry' }, { who: 'devil', text: '...Or. You stay. You keep beating me. And we see how far this goes.' }],
    2: [{ who: 'devil', text: 'The Ninth Circle bows to you. The traitors are already gossiping.', mood: 'angry' }, { who: 'devil', text: "You know what? I'm bored of small stakes. Let's talk real estate." }],
    3: [{ who: 'devil', text: "The deed. Signed. Hell is technically... yours.", mood: 'angry' }, { who: 'you', text: "Technically?" }, { who: 'devil', text: "You own the house. I'm still the Devil. Unless..." }, { who: 'devil', text: '...unless you want to play for the one thing I have never bet.' }],
  }[i] || [];
  dialog(lines, () => {
    if (i === 1) {
      ui.modal(`<h2 class="h">The Ticket Topside</h2><p>You can take the ticket and wake up alive, with a second chance. Or you can stay in the Brimstone and play for <b>the Ninth Circle, the Deed to Hell, and the Devil's soul</b>.</p>
        <div class="row"><button class="teal" data-leave>Take the ticket (ending)</button><button class="go" data-stay>Stay and gamble</button></div>`, el => {
        el.querySelector('[data-leave]').onclick = () => { ui.closeModal(); ending('alive'); };
        el.querySelector('[data-stay]').onclick = () => { ui.closeModal(); dialog([{ who: 'devil', text: 'Heh. I knew it. You belong here.', mood: 'laugh' }], () => offerContract(2)); };
      });
    } else if (i >= D.CONTRACTS.length - 1) ending('devil');
    else offerContract(i + 1);
  });
}
function ending(kind) {
  G.mode = 'end'; ui.hud(false); $('panel').style.display = 'none'; clearSave();
  const E = {
    alive: ['SECOND CHANCE', 'You gasp awake on Route 9, rain on your face, sirens arriving. You never gamble again. Mostly.', 'But some nights you smell sulfur, and you swear you hear him laughing.'],
    devil: ['THE NEW DEVIL', "He slides the horns across the table. They fit. The old Devil is just a man now, sweeping the Brimstone floor.", 'The deed to Hell, the Devil\'s soul, and every soul in the vault. All yours. The house always wins, and you are the house.'],
  }[kind];
  if (kind === 'devil') { G.crt.mood = 'laugh'; G.crtMsg([{ t: 'YOU WIN', font: '400 90px "Rubik Dirt"', color: '#ffd34d' }], 60); }
  flash(); sfx.bigwin();
  ui.modal(`<h2 class="h" style="font-size:40px;text-align:center">${E[0]}</h2><p>${E[1]}</p><p>${E[2]}</p>
    <p style="color:var(--ash);font-size:13px">Rounds played: ${G.state.stats.rounds} · Biggest win: ${fmt(G.state.stats.best)}</p>
    <div class="row"><button class="go" data-t>Title</button></div>`, el => { el.querySelector('[data-t]').onclick = () => { ui.closeModal(); toTitle(); }; });
}
function damned() {
  G.mode = 'end'; ui.hud(false); $('panel').style.display = 'none'; clearSave();
  sfx.doom(); sfx.laugh(); flash(); G.crt.mood = 'laugh'; G.crt.talk = 4;
  G.flyTo({ pos: new THREE.Vector3(0, 3.0, 0.5), look: new THREE.Vector3(0, 3.6, -8.4) }, null, 1.5);
  const s = G.state, c = contractDef();
  ui.modal(`<h2 class="h" style="font-size:48px;text-align:center">DAMNED</h2>
    <p style="text-align:center">You missed the tithe on night ${s.night + 1} of <b>${c.title}</b>.</p>
    <p style="text-align:center;font-style:italic">"Kindling. Forever. Heh heh heh. ...Unless you'd like to sign another contract?"</p>
    <p style="text-align:center;color:var(--ash);font-size:13px">Rounds played: ${s.stats.rounds} · Biggest win: ${fmt(s.stats.best)}</p>
    <div class="row"><button class="go" data-again>Sign again (Contract 1)</button><button data-t>Title</button></div>`, el => {
    el.querySelector('[data-again]').onclick = () => { ui.closeModal(); G.state = freshState(); resetTables(); offerContract(0); };
    el.querySelector('[data-t]').onclick = () => { ui.closeModal(); toTitle(); };
  });
}
function resetTables() { Object.values(G.games).forEach(g => { if (g.betting) g.betting.sweep(); if (g.clearCards) g.clearCards(); }); G.games.roulette.refreshTextures(); G.games.dice.buildFelt(); }

// ---------------------------------------------------------------- save / title
const SAVE = 'devilsdue.v1';
function save() { try { localStorage.setItem(SAVE, JSON.stringify(G.state)); } catch (e) { } }
function load() { try { const s = localStorage.getItem(SAVE); return s ? JSON.parse(s) : null; } catch (e) { return null; } }
function clearSave() { try { localStorage.removeItem(SAVE); } catch (e) { } }
function hideTitle() { $('title').classList.remove('on'); }
function toTitle() {
  G.mode = 'title'; G.activeGame = null; ui.hud(false); $('dlg').classList.remove('on'); showHell();
  applyCam({ pos: new THREE.Vector3(0, 3.9, -3.2), look: new THREE.Vector3(0, 4.3, -8.4) }); G.curView = null;
  Object.values(G.labels).forEach(l => l.visible = false); G.crt.mood = 'grin';
  const sv = load();
  const b = $('titleBtns'); b.innerHTML = '';
  const add = (t, cls, fn) => { const x = document.createElement('button'); x.textContent = t; if (cls) x.className = cls; x.onclick = () => { initAudio(); sfx.click(); fn(); }; b.appendChild(x); };
  if (sv) add(`Continue (Contract ${sv.contract + 1}, night ${sv.night + 1})`, 'go', () => { G.state = Object.assign(freshState(), sv); resetTables(); hideTitle(); showHell(); applyCam(HUB); startNight(); });
  add('New Game', sv ? '' : 'go', () => { clearSave(); fade(true, () => { resetTables(); startIntro(); }, 700); });
  add('Skip to the casino', 'teal', () => { clearSave(); G.state = freshState(); resetTables(); hideTitle(); goToHell(); });
  $('title').classList.add('on');
}

// ---------------------------------------------------------------- chip rain (physics flourish)
const rainBodies = [];
function chipRain(n) {
  if (!G.hell.visible) return;
  const base = G.activeGame ? G.activeGame.group.localToWorld(new THREE.Vector3(0, 1.6, 0.2)) : new THREE.Vector3(0, 3, 0);
  for (let i = 0; i < n; i++) {
    const v = CHIP_DEF[Math.floor(Math.random() * 5)].v;
    const m = new THREE.Mesh(rainGeo, chipMats(v)); G.scene.add(m);
    const b = new CANNON.Body({ mass: 0.01, material: G.physMat.die, linearDamping: 0.05 });
    b.addShape(new CANNON.Cylinder(0.045, 0.045, 0.012, 10));
    b.position.set(base.x + (Math.random() - 0.5) * 0.6, base.y + Math.random() * 0.8, base.z + (Math.random() - 0.5) * 0.4);
    b.velocity.set((Math.random() - 0.5) * 1.5, Math.random() * 1.5, (Math.random() - 0.5) * 1.5);
    b.angularVelocity.set(Math.random() * 20, Math.random() * 20, Math.random() * 20);
    world.addBody(b); rainBodies.push({ b, m, life: 3.5 });
  }
}
let floorBody = null;
(() => { floorBody = new CANNON.Body({ mass: 0, material: G.physMat.wall }); floorBody.addShape(new CANNON.Plane()); floorBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0); world.addBody(floorBody);
  // table tops so chips bounce on them
  for (const [k, g] of Object.entries(G.games)) { const b = new CANNON.Body({ mass: 0, material: G.physMat.wall }); b.addShape(new CANNON.Box(new CANNON.Vec3(1.1, 0.05, 0.6))); const p = g.group.localToWorld(new THREE.Vector3(0, 0.86, 0)); b.position.set(p.x, p.y, p.z); const q = new THREE.Quaternion(); g.group.getWorldQuaternion(q); b.quaternion.set(q.x, q.y, q.z, q.w); world.addBody(b); }
})();
const rainGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.012, 16);

// ---------------------------------------------------------------- loop
let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = now / 1000;
  world.step(1 / 120, dt, 6);
  for (let i = rainBodies.length - 1; i >= 0; i--) {
    const r = rainBodies[i]; r.life -= dt; r.m.position.copy(r.b.position); r.m.quaternion.copy(r.b.quaternion);
    if (r.life < 0) { world.removeBody(r.b); G.scene.remove(r.m); rainBodies.splice(i, 1); }
  }
  if (G.hell.visible) {
    for (const g of Object.values(G.games)) if (g.update) g.update(dt);
    G.flames.forEach(f => { const k = 0.85 + Math.sin(t * 9 + f.ph) * 0.1 + Math.sin(t * 23 + f.ph) * 0.06; f.fl.scale.set(1, k, 1); f.fl2.scale.set(1, 2 - k, 1); f.l.intensity = 3 + k * 2; f.fl.rotation.y += dt * 2; });
    const p = G.embers.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) + dt * (0.3 + (i % 5) * 0.1); if (y > 7) y = 0; p.setY(i, y); p.setX(i, p.getX(i) + Math.sin(t + i) * dt * 0.1); } p.needsUpdate = true;
    G.crt.update(dt); G.crtLight.intensity = 5 + Math.sin(t * 13) * 0.6 + (G.crt.static > 0 ? Math.random() * 6 : 0);
  }
  if (G.alley.visible) {
    const p = G.rain.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * 9; if (y < 0) y = 9; p.setY(i, y); } p.needsUpdate = true;
    G.streetLight.intensity = Math.random() < 0.02 ? 4 : 30; G.carFire.intensity = 2.5 + Math.sin(t * 17) * 0.8 + Math.random();
    G.siren.intensity = G.mode === 'intro' ? (Math.sin(t * 6) > 0 ? 2 : 0) : 0; G.siren.color.setHex(Math.sin(t * 3) > 0 ? 0xff0000 : 0x2244ff);
    if (G.match.intensity > 0.8) G.match.intensity = 0.8 + (G.match.intensity - 0.8) * 0.97 + Math.random() * 0.2;
    G.duel.update(dt);
    if (G.devil.visible) {
      G.devil.rotation.y = Math.sin(t * 0.7) * 0.08; G.devil.position.y = Math.sin(t * 1.3) * 0.01;
      if (devilTalkT > 0) { devilTalkT -= dt; G.devil.userData.idle = false; if (Math.floor(t * 8) !== G.devil.userData.lastF) { G.devil.userData.lastF = Math.floor(t * 8); G.devil.userData.setMood(devilMood, Math.random()); } }
      else if (!G.devil.userData.idle) { G.devil.userData.idle = true; G.devil.userData.setMood('grin', 0); }
    }
  }
  updateCam(dt);
  renderer.render(scene, camera);
}

// ---------------------------------------------------------------- boot
Object.assign(G, { _enterTable: enterTable, _goHub: goHub, _openCoffer: openCoffer, _openPawn: openPawn, _startNight: startNight, _offerContract: offerContract, _pay: pay, _endNight: endNight });
resize(); toTitle(); ui.refresh();
requestAnimationFrame(t => { last = t; loop(t); });
document.fonts && document.fonts.ready.then(() => { drawLabels(); G.games.roulette.refreshTextures(); });
setTimeout(() => { $('loading').style.display = 'none'; fade(false, null, 1200); }, 300);
