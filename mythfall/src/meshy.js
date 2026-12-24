// The Meshy characters and creatures (files starting with m_). Their clips have their own names,
// so this says which clip to use for each thing a unit does, and how fast each one walks.
import * as THREE from 'three';
import { NAT } from './meshyspeed.js';
export const isMeshy = (file) => /^m_/.test(file || '');
const LIST = {
  idle: [/^Idle$/, /_idle(01)?$/], move: [/^Walking$/, /_walk$/, /^Flying$/], run: [/^Running$/, /_run$/, /^Walking$/, /^Flying$/],
  attack: [/^(Attack|Charged_Axe_Chop|Right_Hand_Sword_Slash|Thrust_Slash|Over_Shoulder_Throw|mage_soell_cast|Punch_Combo)$/],
  hit: [/^Hit_Reaction$/], die: [/^Dead$/, /_dead$/], work: [/^Charged_Axe_Chop$/, /^Attack$/],
};
const FLY = [/^Flying$/];
export function meshyClips(animations, flying) {
  const find = (list) => { for (const re of list) { const c = animations.find(a => re.test(a.name)); if (c) return c; } return null; };
  const out = {}; for (const k in LIST) { const c = find(flying && (k === 'idle' || k === 'move' || k === 'run') ? FLY : LIST[k]); if (c) out[k] = c; }
  return out;
}
// Meshy's clips are long and slow for a battle: speed up the one-off ones so a swing fits the unit's attack rate
const MAXT = { attack: 1, hit: 0.5, die: 1.5, work: 1.2 };
export function fitSpeed(actions, rate) { for (const k in MAXT) { const a = actions[k]; if (a) { const max = k === 'attack' ? Math.max(0.45, Math.min(1.1, (rate || 1) * 0.9)) : MAXT[k]; a.timeScale = Math.max(1, a.getClip().duration / max); } } }
// walk and run speed of a model at normal playback, in world units a second, for a unit this tall
export function natural(file, h, flying) { const n = !flying && NAT[file]; return n ? { move: n[0] * h, run: n[1] * h } : null; }
// very wide creatures are made smaller so they fit the space the game gives them
export const SIZE = { 'm_rock-crab': 0.55 };
// models that already hold their own weapon
export const ARMED = new Set(['m_hoplite', 'm_slinger']);
// long attack clips have a slow wind-up: keep only the swing, found by when the hands move fastest
export function cutAttacks(scene, animations) {
  const c = meshyClips(animations).attack; if (!c || c.duration < 1.6) return;
  const hands = []; scene.traverse(o => { if (o.isBone && /^(mixamorig)?(Right|Left)Hand$/.test(o.name)) hands.push(o); }); if (!hands.length) return;
  const m = new THREE.AnimationMixer(scene); m.clipAction(c).play(); const N = Math.round(c.duration * 30), last = hands.map(() => null), p = new THREE.Vector3(); let best = 0, at = 0;
  for (let i = 0; i < N; i++) { m.setTime(i / 30); scene.updateMatrixWorld(true); hands.forEach((h, j) => { h.getWorldPosition(p); if (last[j]) { const d = (last[j].y - p.y) + 0.6 * (p.z - last[j].z); if (d > best) { best = d; at = i; } last[j].copy(p); } else last[j] = p.clone(); }); }
  m.stopAllAction(); m.uncacheRoot(scene);
  animations[animations.indexOf(c)] = THREE.AnimationUtils.subclip(c, c.name, Math.max(0, at - 20), Math.min(N, at + 16), 30);
}
// how far a dead body would float above the ground, so the game can lower it
export function deadGap(scene, animations) {
  const c = meshyClips(animations).die; if (!c) return 0; const m = new THREE.AnimationMixer(scene); m.clipAction(c).play(); m.setTime(c.duration * 0.999); scene.updateMatrixWorld(true);
  const y = new THREE.Box3().setFromObject(scene, true).min.y; m.stopAllAction(); m.uncacheRoot(scene); return Math.max(0, y);
}
// a walk clip that also carries the body forward would drift away from the unit: keep only the up-and-down part
export function stayPut(animations) {
  for (const c of animations) if (/walk|run/i.test(c.name)) for (const t of c.tracks) if (/(Hips|Root|Pelvis)[^.]*\.position$/i.test(t.name)) {
    const v = t.values, n = v.length / 3, d = [0, 1, 2].map(i => v[(n - 1) * 3 + i] - v[i]);
    for (let k = 0; k < n; k++) for (let i = 0; i < 3; i++) v[k * 3 + i] -= d[i] * k / Math.max(1, n - 1);
  }
}
// these games have no surroundings for metal to reflect, so metal parts would come out nearly black: make them mostly matte and a little lighter
export function brighten(scene) { const seen = new Set(); scene.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) if (!seen.has(m)) { seen.add(m); m.metalness = Math.min(m.metalness ?? 0, 0.25); m.roughness = Math.max(m.roughness ?? 1, 0.8); if (m.map) { m.emissive.set(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = 0.22; } } }); }
