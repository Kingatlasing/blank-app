// Checks every unit's animations: which clip plays for each state, feet on the ground,
// sliding (walk speed vs. how fast the feet move), facing, and the final death pose.
// Also renders a strip of frames per unit so the poses can be looked at.
// node test/animcheck.mjs [sheet.png] [speeds.json]
import * as THREE from 'three';
import { loadGLB } from './glb.mjs';
import { Canvas, drawObject } from './raster.mjs';
import { UNITS, BEASTS, CHAMPS } from '../src/data.js';
import { pickClips, bare } from '../src/anim.js';
import fs from 'fs';
const D = '/home/claude/blank-app/mythfall/assets/models';
const kinds = [...Object.entries(UNITS), ...Object.entries(BEASTS), ...Object.entries(CHAMPS)];
const sheetOut = process.argv[2] || '/tmp/anims.png', speedOut = process.argv[3];
const CELL = 104, COLS = ['idle', 'move@0', 'move@.25', 'move@.5', 'move@.75', 'attack@.3', 'attack@.6', 'work@.5', 'pray@.5', 'die@1'];
const cv = new Canvas(CELL * COLS.length + 120, CELL * kinds.length, [40, 44, 52]);
const speeds = {}; const report = [];
let row = 0;
for (const [kind, d] of kinds) {
  const g = await loadGLB(`${D}/${d.model}.glb`); const scene = g.scene;
  const clips = pickClips(g.animations, d);
  const mixer = new THREE.AnimationMixer(scene);
  const bones = []; scene.traverse(o => { if (o.isBone) bones.push(o); });
  const feet = bones.filter(b => /foot|toe/i.test(b.name) && !/end|_end|toes?_?end/i.test(b.name));
  const hips = bones.find(b => /hips|pelvis|root|body$/i.test(b.name)) || bones[0];
  const pose = (clip, t) => { mixer.stopAllAction(); if (clip) { const a = mixer.clipAction(clip); a.reset(); a.play(); mixer.setTime(t); } scene.updateMatrixWorld(true); };
  const wp = (o) => o.getWorldPosition(new THREE.Vector3());
  const lowest = () => Math.min(...bones.map(b => wp(b).y));
  // scale as the game does: model height from the idle pose
  pose(clips.idle, 0.01); const b0 = new THREE.Box3().setFromObject(scene, true); const H = b0.max.y - Math.min(0, b0.min.y); const s = d.h / H; const restLow = lowest();
  const notes = [];
  for (const st of ['idle', 'move', 'run', 'attack', 'hit', 'die']) if (!clips[st]) notes.push(`no ${st} clip`);
  if (d.cls === 'villager') for (const st of ['work', 'pray']) if (!clips[st]) notes.push(`no ${st} clip`);
  // walking: feet, sliding and facing
  for (const st of ['move', 'run']) {
    const c = clips[st]; if (!c) continue; const T = c.duration; const N = 48; let low = Infinity, high = -Infinity;
    const h0 = (pose(c, 0), wp(hips)); const h1 = (pose(c, T - 1e-3), wp(hips)); const drift = Math.hypot(h1.x - h0.x, h1.z - h0.z) * s;
    let range = 0, dir = 0;
    if (feet.length >= 2) {
      const tr = feet.map(() => []);
      for (let i = 0; i < N; i++) { pose(c, T * i / N); const hp = wp(hips); feet.forEach((f, j) => { const p = wp(f); tr[j].push({ z: p.z - hp.z, x: p.x - hp.x, y: p.y }); }); low = Math.min(low, lowest()); high = Math.max(high, lowest()); }
      for (const t of tr) { const zs = t.map(p => p.z); range = Math.max(range, Math.max(...zs) - Math.min(...zs)); // when this foot is lowest (on the ground) it should move backwards
        let k = 0; for (let i = 1; i < N; i++) if (t[i].y < t[k].y) k = i; const nx = (k + 2) % N, pv = (k - 2 + N) % N; dir += t[nx].z - t[pv].z; }
    } else { for (let i = 0; i < N; i++) { pose(c, T * i / N); low = Math.min(low, lowest()); } }
    const natural = range > 0 ? (2 * range / T) * s : 0; // world units per second the feet carry the body at timeScale 1
    speeds[kind] = speeds[kind] || {}; speeds[kind][st] = +natural.toFixed(2);
    if (drift > 0.25 * d.h) notes.push(`${st} drifts ${drift.toFixed(2)}m per loop`);
    if (feet.length >= 2 && dir > 0) notes.push(`${st} feet move forward on the ground (faces backwards?)`);
    const unitSpeed = d.speed || 3; const ts = natural ? unitSpeed / natural : 0;
    if (natural && (ts < 0.5 || ts > 2.2)) notes.push(`${st} needs timeScale ${ts.toFixed(2)} to match speed ${unitSpeed}`);
  }
  // death: lies on the ground, doesn't sink
  if (clips.die) { pose(clips.die, clips.die.duration - 1e-3); const lo = (lowest() - restLow) * s; if (lo < -0.15 * d.h) notes.push(`death pose sinks ${(-lo).toFixed(2)}m`); }
  report.push(`${kind.padEnd(10)} ${d.model.padEnd(18)} ${['idle', 'move', 'run', 'attack', 'hit', 'die', 'work', 'pray'].map(k => k + '=' + (clips[k] ? bare(clips[k].name) : '-')).join(' ')}${notes.length ? '\n    ! ' + notes.join('; ') : ''}`);
  // frames
  COLS.forEach((col, i) => {
    const [st, f] = col.split('@'); const c = clips[st]; if (!c && st !== 'idle') return; pose(c || clips.idle, f ? c.duration * Math.min(0.999, +f) : 0.01);
    const cam = new THREE.PerspectiveCamera(30, 1, 0.01, 100); const r = H * 0.62; cam.position.set(r * 2.2, H * 0.55 + r * 0.9, r * 3.0); cam.lookAt(0, H * 0.45, 0); cam.updateProjectionMatrix();
    drawObject(cv, scene, cam, [120 + i * CELL, row * CELL, CELL, CELL]);
  });
  row++;
}
cv.save(sheetOut);
console.log(report.join('\n'));
if (speedOut) fs.writeFileSync(speedOut, JSON.stringify(speeds));
