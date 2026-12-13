// The Devil as an animated 3D character (Meshy model + Meshy animations).
// art/devil/manifest.json -> { "model": "devil.glb", "height": 1.9, "moods": { "talk": ["Talk_with_Hands_Open", ...], ... } }
import * as THREE from 'three';
import { GLTFLoader } from '../vendor/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../vendor/addons/libs/meshopt_decoder.module.js';
import * as SkeletonUtils from '../vendor/addons/utils/SkeletonUtils.js';

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const loadGLB = url => new Promise(res => loader.load(url, g => res(g), undefined, e => { console.warn('devil model', e); res(null); }));
let shared = null;

export async function loadDevilAssets(base = 'art/devil/') {
  let man = null;
  try { const r = await fetch(base + 'manifest.json', { cache: 'no-cache' }); if (r.ok) man = await r.json(); } catch (e) { }
  if (!man) return null;
  const main = await loadGLB(base + man.model); if (!main) return null;
  const clips = {}; (main.animations || []).forEach(c => clips[c.name] = c);
  shared = { scene: main.scene, clips, moods: man.moods || {}, height: man.height || 1.9, nativeHeight: man.nativeHeight || 1.9 };
  return shared;
}

export class DevilActor {
  constructor(parent, pos, fallback) {
    this.root = new THREE.Group(); this.root.position.copy(pos); parent.add(this.root);
    this.fallback = fallback; // only shown if the 3D model fails to load
    this.mixer = null; this.actions = {}; this.current = null; this.t = 0; this.mood = 'idle'; this.moodT = 0; this.nervous = false; this.nextFidget = 6;
    this.light = new THREE.PointLight(0xff5a2a, 5, 5, 2); this.light.position.set(0.3, 2.0, 1.0); this.root.add(this.light);
    this.rim = new THREE.PointLight(0xffb070, 3, 3, 2); this.rim.position.set(-0.6, 2.2, -0.7); this.root.add(this.rim);
    this.fill = new THREE.PointLight(0xfff0e0, 1.4, 4, 2); this.fill.position.set(0, 1.2, 1.4); this.root.add(this.fill);
  }
  showFallback() { if (this.fallback && !this.mixer && !this.fallback.parent) this.root.add(this.fallback); }
  get hasModel() { return !!this.mixer; }
  useModel(assets) {
    if (!assets) { this.showFallback(); return; }
    const model = SkeletonUtils.clone(assets.scene);
    // Meshy rigs come out at a known height (set in the rig step), so scale from that instead of measuring a skinned bind pose
    const s = assets.height / (assets.nativeHeight || 1.9); model.scale.setScalar(s); model.position.y = 0;
    model.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; o.frustumCulled = false; if (o.material) o.material.envMapIntensity = 0.6; } });
    if (this.fallback && this.fallback.parent) this.root.remove(this.fallback);
    this.model = model; this.root.add(model);
    this.mixer = new THREE.AnimationMixer(model); this.moods = assets.moods;
    for (const [name, clip] of Object.entries(assets.clips)) this.actions[name] = this.mixer.clipAction(clip);
    this.play(this.nervous ? 'nervous' : 'idle');
  }
  clipFor(name) {
    const list = this.moods[name] || this.moods[ALIAS[name]] || this.moods.idle || [];
    const ok = list.filter(n => this.actions[n]); if (!ok.length) return null;
    return this.actions[ok[Math.floor(Math.random() * ok.length)]];
  }
  // name: idle | talk | laugh | angry | lose | nervous | point | bow | arise | threat | win | shrug | fall | dead ...
  // once: play one time then go back to `then` (null = hold the last pose)
  play(name, { once, fade = 0.35, then } = {}) {
    if (once === undefined) once = ONCE.has(name);
    if (then === undefined) then = HOLD.has(name) ? null : 'idle';
    this.mood = name; this.moodT = 0;
    if (!this.mixer) return;
    const a = this.clipFor(name); if (!a) return;
    if (a === this.current && !once) return;
    a.reset(); a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity); a.clampWhenFinished = true; a.setEffectiveWeight(1);
    if (this.current && this.current !== a) a.crossFadeFrom(this.current, fade, false);
    a.play(); this.current = a;
    clearTimeout(this._t);
    if (once && then) { const dur = a.getClip().duration; this._t = setTimeout(() => { if (this.current === a) this.play(then === 'idle' && this.nervous ? 'nervous' : then); }, Math.max(0.3, dur - fade) * 1000); }
  }
  say(seconds, mood = 'talk') {
    const m = mood === 'grin' ? 'talk' : mood;
    this.play(m, m === 'talk' || m === 'angry' ? { once: false } : {});
    clearTimeout(this._s); this._s = setTimeout(() => { if (this.mood === m) this.play(this.nervous ? 'nervous' : 'idle'); }, seconds * 1000);
  }
  update(dt) {
    this.t += dt; this.moodT += dt;
    if (this.mixer) {
      this.mixer.update(dt);
      // little idle fidgets so he never stands frozen
      if (this.mood === 'idle' && this.moodT > this.nextFidget) { this.nextFidget = 7 + Math.random() * 8; this.play(Math.random() < 0.6 ? 'scheme' : 'shrug', { once: true, then: 'idle' }); }
      return;
    }
    const f = this.fallback; if (!f || !f.parent) return; const t = this.t, m = this.mood;
    f.position.y = Math.sin(t * 1.6) * 0.012; f.rotation.set(0, Math.sin(t * 0.6) * 0.08, 0);
    if (m === 'talk') { f.rotation.x = Math.sin(t * 9) * 0.02; }
    if (m === 'laugh') { f.position.y += Math.abs(Math.sin(t * 13)) * 0.03; }
  }
}
const ALIAS = { grin: 'talk', clap: 'win', shuffle: 'idle', deal: 'point' };
const ONCE = new Set(['laugh', 'lose', 'point', 'bow', 'arise', 'threat', 'win', 'shrug', 'fall', 'dead', 'clap', 'scheme', 'wag', 'rage']);
const HOLD = new Set(['fall', 'dead']);
