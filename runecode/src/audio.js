// Sound effects (CC0 packs, same as the other games), played through Web Audio so phones can layer them.
const NAMES = ['click', 'confirm', 'coin', 'coins', 'level', 'hurt', 'cheer', 'lose', 'hit', 'step', 'swing', 'spell', 'holy', 'build', 'shoot', 'die', 'impact', 'boom', 'dash', 'land', 'bigkill', 'revive', 'bell'];
let ctx = null; const buf = {}; let on = true; let list = NAMES;
export function setSound(v) { on = v; }
export function initAudio(names) {
  if (names) list = names;
  const unlock = () => { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); load(); } catch (e) { return; } } if (ctx.state === 'suspended') ctx.resume(); };
  window.addEventListener('pointerdown', unlock, { capture: true }); window.addEventListener('keydown', unlock, { capture: true });
}
function load() { for (const n of list) fetch(`assets/sfx/${n}.mp3`).then(r => r.arrayBuffer()).then(a => ctx.decodeAudioData(a, b => { buf[n] = b; })).catch(() => {}); }
export function sfx(name, vol = 0.7, rate = 1) {
  if (!on || !ctx || !buf[name]) return; try { const s = ctx.createBufferSource(); s.buffer = buf[name]; s.playbackRate.value = rate; const g = ctx.createGain(); g.gain.value = vol; s.connect(g).connect(ctx.destination); s.start(); } catch (e) {}
}
