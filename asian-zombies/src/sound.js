// Shouted on every throw. The BAD ones can be turned off in Settings.
const SAY = ['v_food1', 'v_food2', 'v_food3', 'v_food4', 'v_food5', 'v_food6', 'v_food7', 'v_food8', 'v_hao1', 'v_hao2', 'v_hao3', 'v_hao4', 'v_hao5', 'v_say1', 'v_say2', 'v_say3', 'v_say4'], BAD = ['v_bad1', 'v_bad2', 'v_bad3', 'v_bad4', 'v_bad5', 'v_bad6', 'v_bad7'];
const N = [...SAY, ...BAD, 'gun_pistol2', 'boom1', 'click_002', 'confirmation_001', 'confirmation_002', 'drink-1', 'error_004', 'flesh1', 'flesh2', 'ground_slam-1', 'handleCoins', 'heartbeat-1', 'impactPunch_heavy_000', 'impactPunch_heavy_001', 'maximize_006', 'open_001', 'roar-1', 'scream-1', 'shell_in', 'mag_in', 'step1', 'step2', 'step3', 'step4', 'whoosh-2', 'z_die1', 'z_die2', 'z_moan1', 'z_moan2', 'z_moan3', 'z_moan4', 'z_moan5', 'z_moan6', 'z_snarl1', 'z_snarl2', 'z_snarl3', 'crickets', 'wind-4', 'thunder-1'];
export class Sound {
  constructor() { this.b = {}; this.vol = 1; this.last = {}; }
  start() {
    if (this.c) { if (this.c.state !== 'running') this.c.resume().catch(() => {}); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; this.c = new C(); this.out = this.c.createGain(); this.out.gain.value = this.vol; const k = this.c.createDynamicsCompressor(); this.out.connect(k).connect(this.c.destination); this.c.resume().catch(() => {});
    for (const n of N) (async () => { for (let i = 0; i < 4; i++) try { const r = await fetch(`assets/sfx/${n}.mp3`); if (!r.ok) throw 0; this.b[n] = await this.c.decodeAudioData(await r.arrayBuffer()); if (n === 'crickets') this.loop(n, .1); if (n === 'wind-4') this.loop(n, .12); return; } catch { await new Promise(r => setTimeout(r, 600 * (i + 1))); } })();
  }
  loop(n, v) { const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = this.b[n]; s.loop = true; g.gain.value = v; s.connect(g).connect(this.out); s.start(); }
  play(n, { v = 1, rate = 1, vary = .06, pan = 0, gap = 0 } = {}) {
    if (Array.isArray(n)) n = n[Math.random() * n.length | 0]; const b = this.b[n]; if (!b || !this.c || this.c.state !== 'running' || v < .01) return; const t = this.c.currentTime; if (gap && t - (this.last[n] || -9) < gap) return; this.last[n] = t;
    const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = b; s.playbackRate.value = rate * (1 + (Math.random() - .5) * 2 * vary); g.gain.value = v; let o = g; if (pan && this.c.createStereoPanner) { const p = this.c.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p); o = p; } s.connect(g); o.connect(this.out); s.start();
  }
  // One loud voice at a time: a new shout turns down the one before it but lets it finish, and every line gets a turn before any repeats.
  shout(swear, soft) {
    if (!this.c || this.c.state !== 'running') return; const has = n => this.b[n] && (swear || !BAD.includes(n));
    let q = (this.bag || []).filter(has); if (!q.length) { q = [...SAY, ...BAD].filter(has); for (let i = q.length; i > 1;) { const j = Math.random() * i-- | 0; [q[i], q[j]] = [q[j], q[i]]; } if (q.length > 1 && q[q.length - 1] === this.said) q.reverse(); }
    const n = q.pop(); this.bag = q; if (!n) return; this.said = n; const t = this.c.currentTime; if (this.voice) { const o = this.voice; o.g.gain.setTargetAtTime(.4, t, .03); }
    const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = this.b[n]; s.playbackRate.value = .95 + Math.random() * .12; g.gain.value = soft ? .5 : .95; if (soft) { const f = this.c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100; s.playbackRate.value *= .9; s.connect(f).connect(g); } else s.connect(g); g.connect(this.out); s.start(); this.voice = { s, g };
  }
  volume(v) { this.vol = v; if (this.out) this.out.gain.value = v; }
}
