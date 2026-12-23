// Pictures of every unit, hero and building, rendered from their downloaded models (no drawing).
import * as THREE from 'three'; import { loadGLB } from './glb.mjs'; import { Canvas, drawObject } from './raster.mjs';
import { UNITS, BEASTS, CHAMPS } from '../src/data.js'; import { BUILD_PARTS } from '../src/buildings.js';
const D = '/home/claude/blank-app/mythfall/assets/models', out = '/home/claude/blank-app/mythfall/assets/icons'; const S = 288;
const shoot = (name, holder, dir = [0.55, 0.35, 1.8]) => { holder.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(holder, true); const c = b.getCenter(new THREE.Vector3()); const r = b.getSize(new THREE.Vector3()).length() * 0.5; const cam = new THREE.PerspectiveCamera(28, 1, r * 0.01, r * 30); cam.position.copy(c).add(new THREE.Vector3(...dir).normalize().multiplyScalar(r / Math.tan(14 * Math.PI / 180))); cam.lookAt(c); cam.updateProjectionMatrix(); const cv = new Canvas(S, S); drawObject(cv, holder, cam, [0, 0, S, S]); cv.save(`${out}/${name}.png`, true); };
const only = process.argv[2] ? process.argv[2].split(',') : null;
for (const [name, d] of [...Object.entries(UNITS).map(([k, d]) => ['u_' + k, d]), ...Object.entries(BEASTS).map(([k, d]) => ['u_' + k, d]), ...Object.entries(CHAMPS).map(([k, d]) => ['ch_' + k, d])]) {
  if (only && !only.includes(name)) continue;
  const g = await loadGLB(`${D}/${d.model}.glb`); const want = d.weapon ? /Idle_Sword$/ : /(\||^)(Idle|Man_Idle|Flying_Idle)$/; const clip = g.animations.find(a => want.test(a.name)) || g.animations.find(a => /Idle/.test(a.name)) || g.animations[0]; const mx = new THREE.AnimationMixer(g.scene); if (clip) { mx.clipAction(clip).play(); mx.update(clip.duration * 0.25); }
  g.scene.updateMatrixWorld(true);
  if (d.weapon) { const w = await loadGLB(`${D}/${d.weapon}.glb`); let hand = null; g.scene.traverse(o => { if (!hand && o.isBone && /WristR$|PalmR$/.test(o.name)) hand = o; }); const hb = new THREE.Box3().setFromObject(g.scene, true); const H = hb.max.y - hb.min.y; const wsz = new THREE.Box3().setFromObject(w.scene).getSize(new THREE.Vector3()); const L = Math.max(wsz.x, wsz.y, wsz.z); const ws = new THREE.Vector3(); hand.getWorldScale(ws); const frac = d.weapon === 'greatsword' ? 0.55 : d.weapon === 'axe' ? 0.33 : 0.45; w.scene.scale.setScalar(frac * H / L / ws.x); hand.add(w.scene); }
  const holder = new THREE.Group(); holder.add(g.scene); shoot(name, holder); console.log(name);
}
// buildings: kit pieces put together exactly as in the game
const kit = {}; for (const k of ['ruins_kit', 'dungeon_kit', 'medieval_kit', 'items_kit']) { const g = await loadGLB(`${D}/${k}.glb`); const root = g.scene.children.length === 1 ? g.scene.children[0] : g.scene; for (const c of [...root.children]) kit[c.name] = c; }
for (const [k, parts] of Object.entries(BUILD_PARTS)) {
  if (only && !only.includes('b_' + k)) continue; const holder = new THREE.Group();
  for (const p of parts) { const src = kit[p.name === 'FLAG' ? 'Flag_Wall' : p.name]; if (!src) { console.log('missing', p.name); continue; } const m = src.clone(true); m.position.set(p.x, p.y, p.z); m.rotation.set(0, p.ry, p.rz || 0); m.scale.setScalar(p.s); holder.add(m); }
  shoot('b_' + k, holder, [0.8, 0.75, 1.4]); console.log('b_' + k);
}

// upgrade pictures: the downloaded RPG item models (sword, armor, scroll, heart, bone, arrow)
for (const n of ['Sword_big', 'Armor_Metal', 'Scroll', 'Heart', 'Bone', 'Arrow']) { if (only && !only.includes('i_' + n)) continue; const src = kit[n]; if (!src) { console.log('missing', n); continue; } const m = src.clone(true); m.position.set(0, 0, 0); const holder = new THREE.Group(); holder.add(m); if (n === 'Sword_big' || n === 'Arrow') m.rotation.z = -0.75; shoot('i_' + n, holder, [0.3, 0.5, 1.8]); console.log('i_' + n); }
