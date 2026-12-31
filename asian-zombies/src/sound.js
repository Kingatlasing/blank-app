const N = ['boom1', 'click_002', 'confirmation_001', 'confirmation_002', 'drink-1', 'error_004', 'flesh1', 'flesh2', 'ground_slam-1', 'gun_pistol2', 'gun_sniper', 'handleCoins', 'heartbeat-1', 'impactPunch_heavy_000', 'impactPunch_heavy_001', 'maximize_006', 'open_001', 'roar-1', 'scream-1', 'shell_in', 'mag_in', 'step1', 'step2', 'step3', 'step4', 'whoosh-2', 'z_die1', 'z_die2', 'z_moan1', 'z_moan2', 'z_moan3', 'z_moan4', 'z_moan5', 'z_moan6', 'z_snarl1', 'z_snarl2', 'z_snarl3', 'crickets', 'wind-4', 'thunder-1'];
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
  volume(v) { this.vol = v; if (this.out) this.out.gain.value = v; }
}
