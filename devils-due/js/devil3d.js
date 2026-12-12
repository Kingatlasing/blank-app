// The Devil as an animated 3D character.
// Loads art/devil/manifest.json -> { "model": "devil.glb", "clips": { "idle": "idle.glb", "talk": "talk.glb", ... } }
// Clips made on the same Meshy rig are shared across files. Until the model exists, a stand-in is used.
import * as THREE from 'three';
import { GLTFLoader } from '../vendor/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from '../vendor/addons/utils/SkeletonUtils.js';

const loader = new GLTFLoader();
const loadGLB = url => new Promise(res => loader.load(url, g => res(g), undefined, () => res(null)));
let shared = null; // { scene, clips: {name: AnimationClip} }

export async function loadDevilAssets(base = 'art/devil/') {
  let man = null;
  try { const r = await fetch(base + 'manifest.json', { cache: 'no-cache' }); if (r.ok) man = await r.json(); } catch (e) { }
  if (!man) return null;
  const main = await loadGLB(base + man.model); if (!main) return null;
  const clips = {};
  (main.animations || []).forEach((c, i) => { clips[i === 0 && !man.mainClip ? 'idle' : c.name.toLowerCase()] = c; });
  if (man.mainClip && main.animations[0]) clips[man.mainClip] = main.animations[0];
  for (const [name, file] of Object.entries(man.clips || {})) {
    const g = await loadGLB(base + file); if (g && g.animations && g.animations[0]) clips[name] = g.animations[0];
  }
  shared = { scene: main.scene, clips, height: man.height || 1.9 };
  return shared;
}

export class DevilActor {
  // fallback: a THREE.Object3D used when there is no 3D model yet
  constructor(parent, pos, fallback) {
    this.root = new THREE.Group(); this.root.position.copy(pos); parent.add(this.root);
    this.fallback = fallback; if (fallback) this.root.add(fallback);
    this.mixer = null; this.actions = {}; this.current = null; this.t = 0; this.mood = 'idle'; this.moodT = 0;
    this.light = new THREE.PointLight(0xff3a1a, 2.2, 4, 2); this.light.position.set(0, 1.9, 0.8); this.root.add(this.light);
  }
  get hasModel() { return !!this.mixer; }
  useModel(assets) {
    if (!assets) return;
    const model = SkeletonUtils.clone(assets.scene);
    // scale to a set height, feet on the floor
    const box = new THREE.Box3().setFromObject(model); const h = box.max.y - box.min.y || 1;
    const s = assets.height / h; model.scale.setScalar(s); model.position.y = -box.min.y * s;
    model.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material) o.material.envMapIntensity = 0.6; } });
    if (this.fallback) this.root.remove(this.fallback);
    this.model = model; this.root.add(model);
    this.mixer = new THREE.AnimationMixer(model);
    for (const [name, clip] of Object.entries(assets.clips)) this.actions[name] = this.mixer.clipAction(clip);
    this.play('idle');
  }
  // name: idle | talk | laugh | angry | nervous | point | clap | win | lose ...
  play(name, { once = false, fade = 0.3, then = 'idle' } = {}) {
    this.mood = name; this.moodT = 0;
    if (!this.mixer) return;
    const a = this.actions[name] || this.actions[ALIAS[name]] || this.actions.idle; if (!a || a === this.current) return;
    a.reset(); a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity); a.clampWhenFinished = once;
    if (this.current) this.current.crossFadeTo(a, fade, false); a.play();
    this.current = a;
    if (once) { const dur = a.getClip().duration; clearTimeout(this._t); this._t = setTimeout(() => { if (this.current === a) this.play(then); }, Math.max(0.3, dur - fade) * 1000); }
  }
  say(seconds, mood = 'talk') { this.play(mood === 'grin' ? 'talk' : mood, { once: false }); clearTimeout(this._s); this._s = setTimeout(() => this.play(this.nervous ? 'nervous' : 'idle'), seconds * 1000); }
  update(dt, cam) {
    this.t += dt; this.moodT += dt;
    if (this.mixer) { this.mixer.update(dt); return; }
    // stand-in: procedural idle / talk / laugh / anger / nerves
    const f = this.fallback; if (!f) return; const t = this.t, m = this.mood;
    f.position.y = Math.sin(t * 1.6) * 0.012; f.rotation.set(0, Math.sin(t * 0.6) * 0.08, 0);
    if (m === 'talk') { f.rotation.x = Math.sin(t * 9) * 0.02; f.rotation.y += Math.sin(t * 3) * 0.06; }
    if (m === 'laugh') { f.rotation.x = -0.12 + Math.sin(t * 26) * 0.03; f.position.y += Math.abs(Math.sin(t * 13)) * 0.03; }
    if (m === 'angry') { f.rotation.x = 0.15; f.position.z = Math.min(0.12, this.moodT * 0.4); } else f.position.z *= 0.9;
    if (m === 'nervous') { f.position.x = Math.sin(t * 40) * 0.006; f.rotation.z = Math.sin(t * 2.5) * 0.05; } else f.position.x = 0;
  }
}
const ALIAS = { grin: 'talk', win: 'laugh', lose: 'angry', shuffle: 'idle', deal: 'point' };
