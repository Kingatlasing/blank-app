// Tiny synthesized sound effects (no audio files needed).
let ctx = null, master = null; const last = {};
export function unlockAudio() { if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; } try { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); master.gain.value = 0.35; master.connect(ctx.destination); } catch (e) { ctx = null; } }
function tone(f, d, type = 'square', vol = 0.3, slide = 0, delay = 0) {
  const t = ctx.currentTime + delay; const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, f + slide), t + d);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d); o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.02);
}
function noise(d, vol = 0.3, hp = 400, delay = 0) {
  const t = ctx.currentTime + delay; const len = Math.floor(ctx.sampleRate * d); const b = ctx.createBuffer(1, len, ctx.sampleRate); const a = b.getChannelData(0); for (let i = 0; i < len; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const s = ctx.createBufferSource(); s.buffer = b; const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp; const g = ctx.createGain(); g.gain.value = vol; s.connect(f); f.connect(g); g.connect(master); s.start(t);
}
export function sfx(k) {
  if (!ctx) return; const now = ctx.currentTime; if (last[k] && now - last[k] < 0.05) return; last[k] = now;
  switch (k) {
    case 'click': tone(660, 0.05, 'square', 0.08); break;
    case 'slap': noise(0.12, 0.5, 1200); tone(220, 0.08, 'triangle', 0.2, -100); break;
    case 'grab': tone(300, 0.1, 'sine', 0.2, 200); break;
    case 'drop': noise(0.2, 0.4, 100); tone(120, 0.2, 'sine', 0.3, -60); break;
    case 'coin': tone(990, 0.06, 'square', 0.12); tone(1320, 0.1, 'square', 0.12, 0, 0.06); break;
    case 'hit': noise(0.06, 0.15, 800); break;
    case 'die': tone(200, 0.3, 'sawtooth', 0.12, -150); break;
    case 'build': tone(440, 0.05, 'square', 0.1); tone(550, 0.06, 'square', 0.1, 0, 0.05); break;
    case 'boom': noise(0.5, 0.6, 60); tone(80, 0.4, 'sine', 0.4, -40); break;
    case 'zap': tone(1200, 0.2, 'sawtooth', 0.15, -900); noise(0.15, 0.2, 2000); break;
    case 'spell': tone(520, 0.25, 'sine', 0.2, 400); break;
    case 'trap': noise(0.1, 0.3, 600); tone(300, 0.1, 'square', 0.1, -100); break;
    case 'spawn': tone(180, 0.3, 'triangle', 0.15, 240); break;
    case 'bell': tone(880, 0.6, 'sine', 0.2); tone(1320, 0.5, 'sine', 0.1, 0, 0.02); break;
    case 'horn': tone(150, 0.8, 'sawtooth', 0.2, 20); tone(225, 0.8, 'sawtooth', 0.12); break;
    case 'win': [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.25, 'square', 0.12, 0, i * 0.12)); break;
    case 'lose': [392, 330, 262].forEach((f, i) => tone(f, 0.35, 'triangle', 0.15, 0, i * 0.2)); break;
  }
}
