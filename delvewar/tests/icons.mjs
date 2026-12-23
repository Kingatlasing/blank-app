// Render item pictures from the downloaded models (no drawing): one PNG per creature, room, trap and spell.
import * as THREE from 'three'; import fs from 'fs';
import { loadGLB } from './glb.mjs';
import { Canvas, drawObject } from './raster.mjs';
const [lib, kitFile, out] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
const MODEL = (await import('../src/assets.js').catch(() => null))?.MODEL;
const kit = await loadGLB(kitFile); const kroot = kit.scene.getObjectByName('DungeonKit') || kit.scene; const K = {}; for (const c of kroot.children) K[c.name] = c;
const S = 288;
async function shoot(obj, file, view = [0.85, 0.55, 1.75], clip) {
  const holder = new THREE.Group(); holder.add(obj); holder.updateMatrixWorld(true);
  const b = new THREE.Box3().setFromObject(holder, true); const sz = b.getSize(new THREE.Vector3()); const c = b.getCenter(new THREE.Vector3()); const r = sz.length() * 0.5;
  const cam = new THREE.PerspectiveCamera(28, 1, r * 0.01, r * 30); const d = new THREE.Vector3(...view).normalize().multiplyScalar(r / Math.tan(14 * Math.PI / 180));
  cam.position.copy(c).add(d); cam.lookAt(c); cam.updateProjectionMatrix();
  const cv = new Canvas(S, S); drawObject(cv, holder, cam, [0, 0, S, S]); cv.save(file, true);
}
const jobs = [];
// creatures: the model posed mid-way through its idle animation
for (const [kind, [file]] of Object.entries(MODEL)) {
  const g = await loadGLB(`${lib}/${file}.glb`); const clip = g.animations.find(a => /\|Idle$|Flying_Idle$/.test(a.name)) || g.animations[0];
  const mx = new THREE.AnimationMixer(g.scene); if (clip) { mx.clipAction(clip).play(); mx.update(clip.duration * 0.25); }
  await shoot(g.scene, `${out}/c_${kind}.png`, [0.55, 0.35, 1.8]);
}
const kp = (name) => { const o = K[name].clone(true); o.position.set(0, 0, 0); return o; };
const ROOMS = { treasury: 'Coin_Pile', lair: 'Woodfire', hatchery: 'Bucket', pit: 'Sword_WallMount', workshop: 'Table_Big', library: 'Pedestal', prison: 'Arch_bars', decoy: 'Chest' };
const TRAPS = { spike: 'Trap_spikes', tar: 'Bucket', alarm: 'Torch', wooddoor: 'Arch_Door', steeldoor: 'Arch_bars', gas: 'Vase', flame: 'Woodfire', boulder: 'Barrel', freeze: 'Spikes', pit: 'Trapdoor_open', lightning: 'Column', blades: 'Sword_WallMount' };
const MISC = { dig: 'Floor_BricksSeparate', rooms: 'Floor_Modular', traps: 'Trap_spikes', sell: 'Bag_Coins', gold: 'Coin_Pile', chest: 'Chest' };
for (const [k, n] of Object.entries(ROOMS)) await shoot(kp(n), `${out}/r_${k}.png`);
for (const [k, n] of Object.entries(TRAPS)) await shoot(kp(n), `${out}/t_${k}.png`);
for (const [k, n] of Object.entries(MISC)) await shoot(kp(n), `${out}/m_${k}.png`);
// spells: shown by the creature or object that stands for them
const SP = { possess: ['ghost', 'Flying_Idle'], speed: ['fluffy_flyer', 'Fast_Flying'], heal: ['mushroom_imp', 'Yes'] };
for (const [k, [file, cn]] of Object.entries(SP)) { const g = await loadGLB(`${lib}/${file}.glb`); const clip = g.animations.find(a => a.name.endsWith(cn)) || g.animations[0]; const mx = new THREE.AnimationMixer(g.scene); mx.clipAction(clip).play(); mx.update(clip.duration * 0.3); await shoot(g.scene, `${out}/s_${k}.png`, [0.55, 0.35, 1.8]); }
await shoot(kp('Column'), `${out}/s_lightning.png`); await shoot(kp('Floor_BricksSeparate'), `${out}/s_cavein.png`);
console.log('icons', fs.readdirSync(out).length);
