// Tiny Web Audio synth: no audio files needed.
let ctx = null, master = null, muted = false, droneNode = null, rollGain = null;
export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.6; master.connect(ctx.destination);
    startDrone(); startRoll();
  } catch (e) { ctx = null; }
}
export function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.6; }
export function isMuted() { return muted; }
function noiseBuf(sec = 1) {
  const b = ctx.createBuffer(1, ctx.sampleRate * sec, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}
let nb = null;
function noise(dur, freq, q, vol, type = 'bandpass') {
  if (!ctx) return;
  nb = nb || noiseBuf(1);
  const s = ctx.createBufferSource(); s.buffer = nb;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
  const g = ctx.createGain(); const t = ctx.currentTime;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
}
function tone(freq, dur, vol = 0.2, type = 'sine', slide = 0, delay = 0) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + delay;
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, freq + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.05);
}
function startDrone() {
  const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
  o1.type = 'sawtooth'; o2.type = 'sawtooth'; o1.frequency.value = 43.65; o2.frequency.value = 43.9;
  f.type = 'lowpass'; f.frequency.value = 180; g.gain.value = 0.05;
  o1.connect(f); o2.connect(f); f.connect(g); g.connect(master); o1.start(); o2.start();
  droneNode = g;
}
function startRoll() {
  nb = nb || noiseBuf(1);
  const s = ctx.createBufferSource(); s.buffer = nb; s.loop = true;
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2200; f.Q.value = 0.8;
  rollGain = ctx.createGain(); rollGain.gain.value = 0;
  s.connect(f); f.connect(rollGain); rollGain.connect(master); s.start();
}
export function setRoll(v) { if (rollGain) rollGain.gain.setTargetAtTime(Math.min(0.25, v * 0.25), ctx.currentTime, 0.05); }
export const sfx = {
  click() { tone(900, 0.05, 0.08, 'square'); },
  chip() { noise(0.06, 3500, 3, 0.35); tone(2400 + Math.random() * 400, 0.04, 0.05, 'triangle'); },
  chips() { for (let i = 0; i < 6; i++) setTimeout(() => sfx.chip(), i * 45 + Math.random() * 30); },
  clack() { noise(0.05, 1800 + Math.random() * 1500, 4, 0.4); },
  dice() { noise(0.04, 900 + Math.random() * 600, 3, 0.5); },
  lever() { tone(120, 0.25, 0.25, 'sawtooth', -60); noise(0.2, 400, 1, 0.3); },
  card() { noise(0.08, 5000, 1.2, 0.25, 'highpass'); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 0.15, 'triangle', 0, i * 0.08)); },
  bigwin() { [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.35, 0.18, 'square', 0, i * 0.07)); },
  lose() { tone(220, 0.5, 0.15, 'sawtooth', -120); },
  laugh() { for (let i = 0; i < 5; i++) { tone(110 - i * 6, 0.16, 0.18, 'sawtooth', -20, i * 0.15); noise(0.12, 600, 2, 0.15); } },
  reel() { tone(300 + Math.random() * 100, 0.03, 0.04, 'square'); },
  stop() { tone(180, 0.08, 0.15, 'square'); noise(0.05, 1200, 2, 0.2); },
  coin() { tone(1800, 0.08, 0.1, 'square'); tone(2400, 0.12, 0.08, 'square', 0, 0.06); },
  doom() { tone(55, 2.2, 0.35, 'sawtooth', -20); tone(82, 2.2, 0.2, 'sawtooth', -30); noise(1.5, 200, 0.7, 0.3); },
  fire() { noise(0.8, 500, 0.5, 0.35, 'lowpass'); },
  heartbeat() { tone(60, 0.12, 0.4, 'sine', -20); tone(55, 0.12, 0.3, 'sine', -20, 0.22); },
  type() { tone(1200 + Math.random() * 300, 0.015, 0.025, 'square'); },
};
