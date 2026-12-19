// Boot, menus and the frame loop.
import * as THREE from 'three';
import { loadAll } from './assets.js';
import { Game } from './game.js';
import { UI } from './ui.js';
import { Input } from './input.js';
import { profile, saveProfile } from './save.js';
import * as audio from './audio.js';
import { initTouch, touchLikely } from './touch.js';
import { DEFAULT_BINDS, normalizeBinds } from './controls.js';
import { BIOME_IDS } from './biomes.js';

// which island the next match uses: the menu choice, or a random one
function pickIsland() {
  const q = new URLSearchParams(location.search).get('island');
  if (q && BIOME_IDS.includes(q)) return q;
  const c = profile.settings.island;
  return BIOME_IDS.includes(c) ? c : BIOME_IDS[Math.floor(Math.random() * BIOME_IDS.length)];
}
function makeGame() { game = new Game(renderer, ui, input, pickIsland()); ui.buildMapImage(game.world); resize(); }

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.9;
renderer.shadowMap.enabled = profile.settings.shadows; renderer.shadowMap.type = THREE.PCFShadowMap;
const ui = new UI();
const input = new Input(canvas);
let game = null;
let arena = null; // Colosseum mode (src/arena), runs instead of the island match while open
window.__cr = { get game() { return game; }, get arena() { return arena; }, ui, input, profile, renderer };

function resize() {
  const s = profile.settings.renderScale;
  renderer.setPixelRatio(Math.min(devicePixelRatio, touchLikely() ? 1.25 : 1.5) * s); // keep the frame rate up on high-DPI screens
  renderer.setSize(innerWidth, innerHeight, false);
  if (game) { game.camera.aspect = innerWidth / innerHeight; game.camera.updateProjectionMatrix(); }
  arena?.resize();
}
addEventListener('resize', resize); resize();

// ---------- boot ----------
(async () => {
  ui.show('loading');
  await loadAll((p, url) => ui.setLoading(p * 0.9, 'Loading ' + url.split('/').pop()));
  ui.setLoading(0.95, 'Shaping the island...');
  await new Promise((r) => setTimeout(r, 30));
  makeGame();
  ui.setLoading(1, 'Ready');
  audio.initAudio().catch(() => {});
  goMenu();
  requestAnimationFrame(loop);
  window.__ready = true;
  // ?mode=colosseum (the arcade's Colosseum card) skips the island menu and opens the Colosseum straight away
  if (new URLSearchParams(location.search).get('mode') === 'colosseum') openArena();
})();

function goMenu() {
  ui.showHUD(false); ui.open = null; ui.show('menu'); ui.refreshMenu(); input.unlock();
}

function newMatch() {
  // a fresh island each match (the menu island is reused for the first one)
  if (game.player) makeGame();
  resize();
  ui.hideAllPanels(); document.getElementById('menu').classList.add('hidden');
  ui.open = null;
  game.startMatch();
  audio.resumeAudio();
  if (!ambience) ambience = audio.play('ambience', { loop: true, volume: 0.35 });
  input.lock();
}
let ambience = null;

// ---------- menu buttons ----------
document.querySelectorAll('[data-go]').forEach((b) => b.addEventListener('click', () => {
  audio.resumeAudio(); audio.play('ui', { volume: 0.5 });
  const go = b.dataset.go;
  if (go === 'play') return newMatch();
  if (go === 'arena') return openArena();
  if (go === 'menu') return goMenu();
  ui.show(go);
  if (go === 'locker') ui.refreshLocker();
  if (go === 'settings') { settingsReturn = 'menu'; bindSettings(); }
}));
let settingsReturn = 'menu';
document.querySelector('#settings [data-back]').addEventListener('click', () => {
  if (settingsReturn === 'pause') { document.getElementById('settings').classList.add('hidden'); document.getElementById('pause').classList.remove('hidden'); ui.open = 'pause'; }
  else goMenu();
});
document.querySelector('#howto .x').addEventListener('click', (e) => {
  if (game && game.state !== 'menu' && ui.open === 'howto') { e.stopImmediatePropagation(); document.getElementById('howto').classList.add('hidden'); document.getElementById('pause').classList.remove('hidden'); ui.open = 'pause'; }
}, true);
document.querySelectorAll('[data-pause]').forEach((b) => b.addEventListener('click', () => {
  const a = b.dataset.pause; audio.play('ui', { volume: 0.5 });
  if (a === 'resume') ui.closePanel(input);
  if (a === 'camera' && game?.player) { game.toggleView(); refreshCameraLabel(); }
  if (a === 'settings') { document.getElementById('pause').classList.add('hidden'); document.getElementById('settings').classList.remove('hidden'); ui.open = 'settings'; settingsReturn = 'pause'; bindSettings(); }
  if (a === 'howto') { document.getElementById('pause').classList.add('hidden'); document.getElementById('howto').classList.remove('hidden'); ui.open = 'howto'; }
  if (a === 'quit') { document.getElementById('pause').classList.add('hidden'); leaveMatch(); }
}));
document.querySelectorAll('[data-res]').forEach((b) => b.addEventListener('click', () => {
  document.getElementById('results').classList.add('hidden'); ui.open = null;
  if (b.dataset.res === 'again') newMatch(); else leaveMatch();
}));
document.querySelector('[data-close-inv]').addEventListener('click', () => ui.closePanel(input));
document.getElementById('clicktoplay').addEventListener('click', () => { document.getElementById('clicktoplay').classList.add('hidden'); input.lock(); });

// picking another island on the menu rebuilds the island behind the menu
ui.onIsland = () => { if (game && game.state === 'menu') makeGame(); };
function refreshCameraLabel() {
  document.getElementById('camtoggle').textContent = (game ? game.firstPerson : profile.settings.camera === 'first') ? 'CAMERA: 1ST PERSON' : 'CAMERA: 3RD PERSON';
}
ui.refreshCameraLabel = refreshCameraLabel;
document.querySelector('[data-close-loot]').addEventListener('click', () => ui.closePanel(input));
document.getElementById('loot').addEventListener('pointerdown', (e) => { if (e.target.id === 'loot') ui.closePanel(input); });

// ---------- Colosseum ----------
async function openArena() {
  document.getElementById('menu').classList.add('hidden');
  ui.show(null);
  const { openColosseum } = await import('./arena/index.js');
  openColosseum({ renderer, input, onStart: (a) => { arena = a; resize(); }, onExit: () => { arena = null; goMenu(); } });
}

function leaveMatch() {
  if (game.cutscene) { game.cutscene.onDone = null; game.cutscene.skip(); }
  game.state = 'menu'; ui.showHUD(false);
  makeGame();
  goMenu();
}

function bindSettings() {
  document.querySelectorAll('[data-set]').forEach((el) => {
    const k = el.dataset.set;
    const show = () => { const sp = el.nextElementSibling; if (sp && sp.tagName === 'SPAN' && el.type === 'range') sp.textContent = (+profile.settings[k]).toFixed(k === 'fov' ? 0 : 2); };
    if (el.type === 'checkbox') el.checked = !!profile.settings[k]; else el.value = profile.settings[k];
    show();
    el.oninput = el.onchange = () => {
      profile.settings[k] = el.type === 'checkbox' ? el.checked : el.tagName === 'SELECT' ? el.value : +el.value; show(); saveProfile();
      if (k === 'volume') audio.setVolume(profile.settings.volume);
      if (k === 'renderScale') resize();
      if (k === 'shadows') { renderer.shadowMap.enabled = el.checked; game?.scene.traverse((o) => { if (o.material) [].concat(o.material).forEach((m) => { m.needsUpdate = true; }); }); }
      if (k === 'fov' && game) { game.camera.fov = profile.settings.fov; game.camera.updateProjectionMatrix(); }
      if (k.startsWith('touch') || k === 'leftFire') touch.layout();
      if (k === 'aimMode' && game) game.aimLatch = false;
      if (k === 'camera' && game && game.firstPerson !== (el.value === 'first')) { game.toggleView(); refreshCameraLabel(); }
      if (k === 'sprintMode' && game) game.sprintLatch = false;
    };
  });
  ui.renderBinds(input, keysChanged);
  showTab(touch.enabled ? 'touchset' : 'general');
}
function keysChanged() { ui.renderHowtoKeys(); if (game?.player) ui.refreshInventory(game); }
function showTab(t) {
  document.querySelectorAll('#settings [data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === t));
  document.querySelectorAll('#settings [data-pane]').forEach((p) => p.classList.toggle('hidden', p.dataset.pane !== t));
  input.capture = null;
}
document.querySelectorAll('#settings [data-tab]').forEach((b) => b.addEventListener('click', () => { showTab(b.dataset.tab); if (b.dataset.tab === 'keys') ui.renderBinds(input, keysChanged); }));
document.getElementById('bindreset').addEventListener('click', () => {
  profile.binds = normalizeBinds(DEFAULT_BINDS); saveProfile(); input.rebuild(); ui.renderBinds(input, keysChanged); keysChanged(); ui.toast('Keys reset to default');
});
document.getElementById('editlayout').addEventListener('click', () => {
  const s = document.getElementById('settings'); s.classList.add('hidden');
  const hudWasHidden = document.getElementById('hud').classList.contains('hidden');
  document.body.classList.add('touch-editing');
  touch.openEditor(() => { s.classList.remove('hidden'); document.body.classList.remove('touch-editing'); bindSettings(); showTab('touchset'); if (hudWasHidden) { /* nothing */ } });
});

// ---------- global keys (bindable actions) ----------
const wheelAction = { weapon: 'weaponWheel', craft: 'craftWheel' };
input.onKey = (e) => {
  if (!game || game.state === 'menu') return;
  const inMatch = game.state === 'play' || game.state === 'wake', A = e.actions || [];
  if (ui.wheelOpen) {
    if (e.code === 'Escape') ui.closeWheel(game, false);
    else if (ui.wheelSticky && (A.includes('fire') || A.includes(wheelAction[ui.wheelOpen]))) {
      ui.closeWheel(game, true);
      input.keys.delete(e.code); input.pressedSet.delete(e.code); // that click picked a slice; don't also swing
    }
    return;
  }
  if (ui.open === 'loot' && (A.includes('bag') || A.includes('interact'))) { ui.closePanel(input); return; }
  if (A.includes('bag') && inMatch && game.player.alive) { ui.toggleInventory(game, input); audio.play('ui', { volume: 0.4 }); }
  if (A.includes('map') && inMatch) ui.toggleMap(game, input);
  if (inMatch && !ui.open && !e.repeat && game.player.alive && game.player.air !== 'bus') {
    if (A.includes('weaponWheel')) ui.openWheel('weapon', game, input.locked ? 'key' : 'mouse');
    else if (A.includes('craftWheel')) ui.openWheel('craft', game, input.locked ? 'key' : 'mouse');
  }
  if (e.code === 'Escape') {
    if (ui.open === 'inv' || ui.open === 'map' || ui.open === 'pause' || ui.open === 'loot') ui.closePanel(input);
    else if (input.noLock && !ui.open && inMatch) openPause(); // no pointer lock to lose, so Esc pauses directly
  }
};
input.onKeyUp = (e) => {
  if (!game || !ui.wheelOpen || ui.wheelSticky || ui.wheelHow === 'touch') return;
  if (!(e.actions || []).includes(wheelAction[ui.wheelOpen])) return;
  // quick tap with nothing chosen: keep it open and let the player click a slice
  if (performance.now() - ui.wheelOpenedAt < 280 && ui.wheelSel < 0) ui.makeWheelSticky();
  else ui.closeWheel(game, true);
};
// Quick exits while fighting: right click anywhere closes a wheel, the bag or the map; clicking the world
// outside the bag panel closes it; clicking the dark area around the pause menu resumes.
addEventListener('mousedown', (e) => {
  if (!game || e.button !== 2) return;
  if (ui.wheelOpen) ui.closeWheel(game, false);
  else if ((ui.open === 'inv' && !e.target.closest?.('#inv .slot')) || ui.open === 'map') ui.closePanel(input);
}, true);
document.getElementById('bigmap').addEventListener('pointerdown', () => { if (ui.open === 'map') ui.closePanel(input); });
document.getElementById('pause').addEventListener('pointerdown', (e) => { if (e.target.id === 'pause') ui.closePanel(input); });
function openPause() {
  if (!game || ui.open) return;
  if (ui.wheelOpen) ui.closeWheel(game, false);
  ui.open = 'pause'; document.getElementById('pause').classList.remove('hidden'); refreshCameraLabel();
}
const touch = initTouch({ input, ui, getGame: () => game, openPause });
ui.renderHowtoKeys();
input.onLockChange = (locked) => {
  if (!game || game.state === 'menu') return;
  if (!locked && !ui.open && (game.state === 'play' || game.state === 'wake' || game.state === 'dead')) {
    if (ui.wheelOpen) ui.closeWheel(game, false);
    ui.open = 'pause'; document.getElementById('pause').classList.remove('hidden'); refreshCameraLabel();
  }
};
input.onLockError = () => { if (input.noLock) return; if (game && game.state !== 'menu' && !ui.open) document.getElementById('clicktoplay').classList.remove('hidden'); };
canvas.addEventListener('click', () => {
  if (!game || game.state === 'menu') return;
  if (ui.open === 'inv' || ui.open === 'map' || ui.open === 'loot') { ui.closePanel(input); return; }
  if (!ui.open) input.lock();
});

// ---------- loop ----------
let last = performance.now();
function loop(now) {
  requestAnimationFrame(loop);
  if (window.__noloop) return;
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (arena) { input.inMatch = true; arena.update(dt); input.endFrame(); renderer.render(arena.scene, arena.camera); return; }
  if (!game) return;
  input.inMatch = game.state === 'play' || game.state === 'wake';
  // walk away from a body and its loot window closes
  if (ui.open === 'loot' && (!ui.lootBody || !game.player?.alive || ui.lootBody.pos.distanceTo(game.player.pos) > 4)) ui.closePanel(input);
  if (ui.wheelOpen) { const m = input.consumeMouse(); if (!ui.wheelSticky || input.locked) ui.wheelMouse(m.x, m.y); }
  const paused = ui.open === 'pause' || ui.open === 'settings' || ui.open === 'howto';
  if (!paused) game.update(dt);
  input.endFrame();
  renderer.render(game.scene, game.camera);
}
window.__step = (n = 1, dt = 1 / 30) => { for (let i = 0; i < n; i++) { game.update(dt); input.endFrame(); } renderer.render(game.scene, game.camera); };
