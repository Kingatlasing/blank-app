// GRAVEYARD SHIFT: an original top-down zombie wave shooter. Three nights, five weapons, upgrades, bosses, and dawn at the end.
// Shares Runecode's model loader, renderer and sounds; the game itself is in game.js.
import { loadAll } from '../../runecode/src/assets.js';
import { Stage } from '../../runecode/src/stage.js';
import { initAudio, sfx, setSound } from '../../runecode/src/audio.js';
import { Game, NIGHTS, WAVES, WEAPONS, freshRun } from './game.js';

const $ = s => document.querySelector(s);
const KINDS = ['soldier', 'zombie', 'grunt', 'skeleton', 'ghost', 'orc', 'yeti', 'blaster', 'blasterC', 'blasterE', 'bigblaster', 'blasterK', 'pebble', 'meteor', 'coin', 'heart', 'fence', 'campfire', 'pine', 'boulder', 'skull', 'column', 'woodfire', 'deadtree'];
const SFX = ['bell', 'bigkill', 'hurt', 'shoot', 'hit', 'die', 'coins', 'revive', 'level', 'confirm', 'holy', 'lose', 'click', 'dash', 'boom'];
const KEY = 'graveyardshift.v2'; let save = {}; try { save = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(save)); } catch (e) {} };

let stage, game = null;
async function boot() {
  initAudio(SFX); setSound(save.sound !== false);
  try { stage = new Stage($('#stageHost')); } catch (e) { $('#load small').textContent = 'This device could not start 3D graphics.'; return; }
  await loadAll(p => { $('#load .bar b').style.width = Math.round(p * 100) + '%'; }, KINDS, ['dungeon_kit', 'items_kit', 'desert_kit']);
  $('#load').classList.add('hidden'); title();
  if (new URLSearchParams(location.search).has('debug')) window.__gs = { stage, start, title, get game() { return game; }, save };
}
function backdrop() {
  stage.newScene('night'); stage.cam.mode = 'fixed'; stage.input = null; stage.ground.position.y = -0.01;
  for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; stage.add('fence', Math.cos(a) * 8, Math.sin(a) * 8, { rot: -a + Math.PI / 2, scale: 1.3, static: true }); }
  stage.add('campfire', 0, 0, { static: true }); stage.add('woodfire', 0, 0, { static: true, scale: 0.8 });
  const me = stage.add('soldier', 0, 1.2, { scale: 1.35 }); me.play('idle'); me.root.rotation.y = Math.PI;
  [['zombie', -2.5, -2], ['grunt', 2.2, -2.6], ['skeleton', 0.4, -3.6], ['ghost', 3.4, -0.6], ['grunt', -3.6, -0.4]].forEach(([k, x, z]) => { const t = stage.add(k, x, z, { scale: 1.3, y: k === 'ghost' ? 0.3 : 0 }); t.root.rotation.y = Math.atan2(-x, 1.2 - z); t.play('walk'); });
  const boss = stage.add('orc', -1.5, -6.5, { scale: 2.3 }); boss.tint(0x7a3a9a, 0.55); boss.play('idle'); boss.root.rotation.y = 0.3;
  for (const [k, x, z, s] of [['skull', -1.5, -5, 1.4], ['column', 2.8, -5.2, 0.45], ['skull', 4.6, -3, 1.4], ['column', -4.8, -2.8, 0.45]]) stage.add(k, x, z, { static: true, scale: s });
  stage.decorate(0, 0, 10, 30, 40, ['deadtree', 'pine', 'boulder', 'deadtree']);
  stage.frameOn(0, -1.5, 7, { instant: true, yaw: 0.25, pitch: 0.48, dist: 11, y: 1 });
  let t = 0; stage.updaters.add(dt => { t += dt; stage.cam.yaw = 0.25 + Math.sin(t * 0.15) * 0.35; if (Math.random() < dt * 0.4) me.play('shoot', { once: true, then: 'idle' }); if (Math.random() < dt * 0.2) boss.play('cheer', { once: true, then: 'idle' }); });
}
function title() {
  stopGame(); document.body.className = 'menu'; backdrop(); const cp = save.checkpoint;
  $('#screen').innerHTML = `<a class="arcade" href="../index.html">‹ Arcade</a><div class="logo">GRAVEYARD<br>SHIFT</div><p class="sub">The dead rise at midnight. Hold the graveyard for three nights, ${WAVES} waves each, until dawn. Earn coins, buy weapons, level up and put down the bosses.</p>
  ${cp ? `<button class="btn gold big" id="cont">Continue: Night ${cp.night + 1}</button><small class="best">${NIGHTS[cp.night].name} · Level ${cp.level} · 🪙 ${cp.coins} · ${cp.owned.length} weapon${cp.owned.length > 1 ? 's' : ''}</small>` : ''}
  <button class="btn ${cp ? '' : 'gold big'}" id="play">${cp ? 'New game' : 'Start the night'}</button>
  <p class="best">Best score: <b>${save.record || 0}</b>${save.wins ? ` · Dawns reached: <b>${save.wins}</b>` : ''}</p>
  <div class="how"><b>How to play</b><br>Drag anywhere to move: a ring shows your stick. Your gun aims and fires at the nearest zombie by itself. Tap 💨 to dash out of trouble, and 🔫 to switch guns.<br>Zombies drop coins. After each wave, spend them in the supply crate on health and new guns: ${Object.values(WEAPONS).slice(1).map(w => w.name).join(', ')}.<br>Level up to pick upgrades. Wave 4 brings a Grave Brute, and every night ends with a boss. If you fall, retry the night from where it began.<br>Pinch with two fingers to zoom. Keyboard: WASD or arrows, Space to dash, Q to switch guns.</div>
  <button class="btn" id="snd">Sound: ${save.sound !== false ? 'On' : 'Off'}</button>`;
  $('#play').onclick = () => { sfx('confirm', 0.6); save.checkpoint = null; persist(); start(freshRun()); };
  if (cp) $('#cont').onclick = () => { sfx('confirm', 0.6); start({ ...cp, owned: [...cp.owned] }); };
  $('#snd').onclick = () => { save.sound = save.sound === false; setSound(save.sound); persist(); title(); };
}
function start(run) {
  stopGame(); document.body.className = 'game';
  game = new Game({ stage, hud: $('#hud'), run,
    onCheckpoint: cp => { save.checkpoint = { ...cp, owned: [...cp.owned] }; persist(); },
    onEnd: (won, S) => { save.record = Math.max(save.record || 0, S.score); if (won) { save.wins = (save.wins || 0) + 1; save.checkpoint = null; } persist(); },
    onQuit: () => title() });
  game.start();
}
function stopGame() { if (game) { game.stop(); game = null; } $('#hud').innerHTML = ''; if (stage) stage.input = null; }
$('#pause').onclick = () => {
  if (!game) return; sfx('click', 0.5); if (game.over) { title(); return; } if (game.paused || game.hold) return; // a choice is already on screen
  game.hold = true; const S = game.S; const p = game.panel(`<h2>Paused</h2><p>Night ${S.night + 1}, wave ${S.wave} of ${WAVES} · Score ${S.score}</p><div class="ups"><button class="btn gold" id="res">Resume</button><button class="btn" id="rst">Restart this night</button><button class="btn" id="quit">Save and quit to title</button></div>`);
  p.querySelector('#res').onclick = () => { game.panel(''); game.hold = false; };
  p.querySelector('#rst').onclick = () => { const cp = game.checkpoint; start({ ...cp, owned: [...cp.owned] }); };
  p.querySelector('#quit').onclick = () => title();
};
boot();
