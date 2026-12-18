// Arena sounds: Kenney CC0 impact sounds and jingles for steel, shields, hits and fanfares, plus a crowd bed
// made from filtered noise whose roar follows the excitement level (cheering swells, murmurs between bouts).
import { profile } from '../save.js';

const S = 'assets/arena/sfx/', G = 'assets/sfx/';
const FILES = {
  clang: [S + 'impactMetal_heavy_000', S + 'impactMetal_heavy_001', S + 'impactMetal_heavy_002'],
  parry: [S + 'impactMetal_medium_000', S + 'impactMetal_medium_001'],
  shield: [S + 'impactWood_heavy_000', S + 'impactWood_heavy_001', S + 'impactPlate_heavy_000'],
  wood: [S + 'impactWood_heavy_000', S + 'impactWood_heavy_001'],
  thud: [S + 'impactPunch_heavy_000', S + 'impactPunch_heavy_001'],
  flesh: [S + 'impactSoft_heavy_000', S + 'impactSoft_heavy_001', S + 'knifeSlice'],
  swing: [S + 'knifeSlice'],
  step: [S + 'footstep_concrete_000', S + 'footstep_concrete_001', S + 'footstep_concrete_002'],
  horn: [S + 'jingles_HIT00'], fanfare: [S + 'jingles_HIT05'], sting: [S + 'jingles_HIT10'],
  death: [G + 'enemy_destroy'], hurt: [G + 'enemy_hurt'], roar: [G + 'enemy_destroy'], beastdeath: [G + 'enemy_destroy'], bite: [S + 'impactPunch_heavy_001'],
  cloth: [S + 'impactSoft_heavy_001'],
};
const RATE = { roar: 0.45, beastdeath: 0.6, swing: 1.6, bite: 0.8 };

export class ArenaSound {
  constructor() {
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ctx = null; return; }
    const ctx = this.ctx;
    this.master = ctx.createGain(); this.master.gain.value = profile.settings.volume; this.master.connect(ctx.destination);
    this.buf = {};
    const urls = new Set(Object.values(FILES).flat());
    for (const u of urls) fetch(u + '.mp3').then((r) => r.arrayBuffer()).then((a) => ctx.decodeAudioData(a)).then((b) => { this.buf[u] = b; }).catch(() => {});
    // crowd: brown-ish noise through a band-pass, amplitude follows cheer with a slow wobble
    const len = ctx.sampleRate * 4, nb = ctx.createBuffer(1, len, ctx.sampleRate), d = nb.getChannelData(0);
    let last = 0; for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
    const src = ctx.createBufferSource(); src.buffer = nb; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 650; bp.Q.value = 0.6;
    const bp2 = ctx.createBiquadFilter(); bp2.type = 'peaking'; bp2.frequency.value = 1400; bp2.gain.value = 6;
    this.crowdGain = ctx.createGain(); this.crowdGain.gain.value = 0;
    src.connect(bp); bp.connect(bp2); bp2.connect(this.crowdGain); this.crowdGain.connect(this.master);
    this.crowdSrc = src; this.bp = bp;
    this.started = false;
    const resume = () => { if (ctx.state !== 'running') ctx.resume(); if (!this.started) { this.started = true; try { src.start(); } catch (e) { /* already */ } } };
    addEventListener('pointerdown', resume); addEventListener('keydown', resume);
    this._resume = resume; resume();
  }
  update(dt, cheer) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const wob = 0.85 + Math.sin(t * 0.7) * 0.1 + Math.sin(t * 2.3) * 0.05;
    this.crowdGain.gain.setTargetAtTime((0.05 + cheer * 0.32) * wob, t, 0.25);
    this.bp.frequency.setTargetAtTime(450 + cheer * 700, t, 0.4);
    this.master.gain.value = profile.settings.volume;
  }
  play(name, vol = 1) {
    if (!this.ctx) return;
    const list = FILES[name]; if (!list) { if (name === 'crowd' || name === 'boo') return this.swell(name === 'boo'); return; }
    const b = this.buf[list[Math.floor(Math.random() * list.length)]]; if (!b) return;
    const s = this.ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = (RATE[name] || 1) * (0.92 + Math.random() * 0.16);
    const g = this.ctx.createGain(); g.gain.value = vol * (name === 'horn' || name === 'fanfare' ? 0.6 : 0.9);
    s.connect(g); g.connect(this.master); s.start();
  }
  // a roar of approval (or a low groan) on top of the bed
  swell(low) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.crowdGain.gain.cancelScheduledValues(t);
    this.crowdGain.gain.setTargetAtTime(low ? 0.25 : 0.5, t, 0.1);
    this.bp.frequency.setTargetAtTime(low ? 300 : 1100, t, 0.1);
  }
  dispose() {
    if (!this.ctx) return;
    removeEventListener('pointerdown', this._resume); removeEventListener('keydown', this._resume);
    try { this.crowdSrc.stop(); } catch (e) { /* not started */ }
    this.ctx.close();
  }
}
