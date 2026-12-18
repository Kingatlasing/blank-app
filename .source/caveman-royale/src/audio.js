// Small sound manager around Kenney CC0 sound effects.
import { profile } from './save.js';
const FILES = {
  jump: 'jump_a', land: 'land', step: 'walking', hit: 'enemy_hurt', kill: 'enemy_destroy', swap: 'weapon_change',
  coin: 'coin', chop: 'break', fall: 'fall', ui: 'toggle', craft: 'placement-a', deplete: 'removal-a', ambience: 'ambience',
};
let ctx, master; const buffers = {};
export async function initAudio() {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  master = ctx.createGain(); master.connect(ctx.destination); setVolume(profile.settings.volume);
  await Promise.all(Object.entries(FILES).map(async ([k, f]) => {
    try { const r = await fetch(`assets/sfx/${f}.mp3`); buffers[k] = await ctx.decodeAudioData(await r.arrayBuffer()); } catch (e) { console.warn('sfx', f, e); }
  }));
}
export function setVolume(v) { if (master) master.gain.value = v; }
export function resumeAudio() { if (ctx && ctx.state !== 'running') ctx.resume(); }
// play(name, {volume, rate, pos, listener}) - optional distance attenuation
export function play(name, opts = {}) {
  if (!ctx || !buffers[name]) return null;
  const src = ctx.createBufferSource(); src.buffer = buffers[name];
  src.playbackRate.value = opts.rate ?? (0.92 + Math.random() * 0.16);
  const g = ctx.createGain(); let vol = opts.volume ?? 1;
  if (opts.pos && opts.listener) { const d = opts.pos.distanceTo(opts.listener); vol *= Math.max(0, 1 - d / 60); if (vol <= 0.01) return null; }
  g.gain.value = vol; src.loop = !!opts.loop; src.connect(g); g.connect(master); src.start();
  return { src, gain: g };
}
