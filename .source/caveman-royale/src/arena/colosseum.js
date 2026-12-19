// The amphitheatre. The building itself is one Meshy community model (a Colosseum reconstruction, CC0), scaled to
// about 100 m across, with the sand laid over its floor. Every prop on top of it is a Meshy model too: gate arches and
// portcullises, trapdoor lids, torches, red drapes, columns, statues, legionary guards, legion standards, the emperor,
// a seated crowd (Meshy citizens, rigged and posed in Blender), and per-event dressing (forest, spike grates, triremes).
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { AA, buildMesh } from './arenaAssets.js';

export const ARENA = { a: 21.2, b: 21.2 }; // sand ellipse semi-axes (x, z) in metres (inside the podium wall)
const WALL = { a: 22, b: 22 }; // where the podium wall stands
const PODIUM_H = 4.5; // podium top above the sand
// The model's floor is cluttered with low ruined walls; the sand sits 1.3 m above it and buries them.
const SHELL_DROP = 0.86, SHELL_SHIFT_X = 0, SHELL_WIDTH = 64.3;
const noise = new ImprovedNoise();
const _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _e = new THREE.Euler();

// Points spaced evenly along an ellipse. Each has its position, tangent yaw and inward normal.
export function ringPoints(a, b, spacing, phase = 0) {
  const N = 2048, pts = [];
  let acc = 0, total = 0;
  const raw = [];
  for (let i = 0; i <= N; i++) { const t = (i / N) * Math.PI * 2; raw.push([Math.cos(t) * a, Math.sin(t) * b]); }
  for (let i = 1; i <= N; i++) total += Math.hypot(raw[i][0] - raw[i - 1][0], raw[i][1] - raw[i - 1][1]);
  const n = Math.max(3, Math.round(total / spacing)), step = total / n;
  let next = phase * step;
  for (let i = 1; i <= N && pts.length < n; i++) {
    const [x0, z0] = raw[i - 1], [x1, z1] = raw[i];
    const seg = Math.hypot(x1 - x0, z1 - z0);
    while (acc + seg >= next && pts.length < n) {
      const k = (next - acc) / seg, x = x0 + (x1 - x0) * k, z = z0 + (z1 - z0) * k;
      let nx = x / (a * a), nz = z / (b * b); const l = Math.hypot(nx, nz); nx /= l; nz /= l;
      pts.push({ x, z, nx, nz, yaw: Math.atan2(nx, nz), step });
      next += step;
    }
    acc += seg;
  }
  return pts;
}
export function ellipseK(x, z, a, b) { return (x * x) / (a * a) + (z * z) / (b * b); }
// z of the podium wall at a given x on the +z side
function wallZ(x) { return WALL.b * Math.sqrt(Math.max(0, 1 - (x * x) / (WALL.a * WALL.a))); }

// Instanced copies of a baked model. tint: optional fn(partName, i) -> Color for per-instance colour.
function instances(parent, baked, mats, { shadow = true, receive = true, tint = null, matOverride = null } = {}) {
  const out = [];
  if (!baked || !mats.length) return out;
  for (const p of baked.parts) {
    const material = matOverride ? matOverride(p) : p.material;
    const im = new THREE.InstancedMesh(p.geometry, material, mats.length);
    mats.forEach((m, i) => im.setMatrixAt(i, m));
    if (tint) { for (let i = 0; i < mats.length; i++) { const c = tint(p.name, i); if (c) im.setColorAt(i, c); } }
    im.castShadow = shadow; im.receiveShadow = receive;
    im.computeBoundingSphere();
    parent.add(im); out.push(im);
  }
  return out;
}
function place(x, y, z, yaw, sx = 1, sy = sx, sz = sx) {
  _e.set(0, yaw, 0); _q.setFromEuler(_e); _s.set(sx, sy, sz); _p.set(x, y, z);
  return new THREE.Matrix4().compose(_p.clone(), _q.clone(), _s.clone());
}
// Scale that makes a baked model `h` metres tall (or long, with axis 'x'/'z').
const fit = (name, h, axis = 'y') => (AA.build[name] ? h / AA.build[name].size[axis] : 1);
// yaw that turns a model's front (+Z) toward the arena centre
const faceCentre = (x, z) => Math.atan2(-x, -z);

export class Colosseum {
  constructor(scene, quality = 1) {
    this.scene = scene; this.quality = quality;
    this.colliders = []; // {x, z, r}
    this.platforms = []; // walkable boxes (boats): {x, z, yaw, hx, hz, top}
    this.trapdoors = []; this.gates = {}; this.dressing = new THREE.Group(); scene.add(this.dressing);
    this.crowdUniforms = { uTime: { value: 0 }, uCheer: { value: 0.3 } };
    this.water = null; this.waterLevel = -1;
    this.rc = new THREE.Raycaster();
    this.buildSky();
    this.buildShell();
    this.buildFloor();
    this.buildCrowd();
    this.buildHostBox();
    this.buildGates();
    this.buildTrapdoors();
    this.buildDecor();
  }

  buildSky() {
    const sky = new Sky(); sky.scale.setScalar(2200);
    const u = sky.material.uniforms;
    u.turbidity.value = 5; u.rayleigh.value = 1.4; u.mieCoefficient.value = 0.004; u.mieDirectionalG.value = 0.8;
    this.sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(48), THREE.MathUtils.degToRad(200));
    u.sunPosition.value.copy(this.sunDir);
    this.scene.add(sky);
    this.scene.fog = new THREE.Fog(0xc9d6de, 140, 900);
    this.scene.add(new THREE.HemisphereLight(0xdcecff, 0x8a7350, 1.15));
    const sun = new THREE.DirectionalLight(0xfff0d0, 2.7);
    sun.castShadow = true; const sm = matchMedia('(pointer: coarse)').matches ? 1024 : 2048; sun.shadow.mapSize.set(sm, sm);
    const sc = sun.shadow.camera; sc.left = -46; sc.right = 46; sc.top = 46; sc.bottom = -46; sc.near = 1; sc.far = 260;
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
    sun.position.copy(this.sunDir).multiplyScalar(130); sun.target.position.set(0, 0, 0);
    this.scene.add(sun, sun.target); this.sun = sun;
  }

  // The Meshy amphitheatre: podium, three tiers of seating and the outer arcades in one model.
  buildShell() {
    const src = AA.build.colosseum;
    const shell = new THREE.Group();
    for (const p of src.parts) { const m = new THREE.Mesh(p.geometry, p.material); m.castShadow = true; m.receiveShadow = true; shell.add(m); }
    const k = SHELL_WIDTH / src.size.x, c = src.box.getCenter(new THREE.Vector3());
    shell.scale.setScalar(k);
    shell.position.set(-c.x * k + SHELL_SHIFT_X, -src.box.min.y * k - SHELL_DROP, -c.z * k);
    this.scene.add(shell); shell.updateMatrixWorld(true);
    this.shell = shell;
    // cut away the ruined low walls and blocks standing on the model's floor (they would poke through the sand)
    for (const m of shell.children) {
      const g = m.geometry, P = g.attributes.position, mw = m.matrixWorld, v = new THREE.Vector3();
      const inside = new Uint8Array(P.count);
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(mw); inside[i] = v.y < 4 && ellipseK(v.x, v.z, WALL.a - 0.35, WALL.b - 0.35) < 1 ? 1 : 0; }
      const idx = g.index ? g.index.array : null, n = idx ? idx.length : P.count, keep = [];
      for (let t = 0; t < n; t += 3) {
        const a0 = idx ? idx[t] : t, a1 = idx ? idx[t + 1] : t + 1, a2 = idx ? idx[t + 2] : t + 2;
        if (!(inside[a0] && inside[a1] && inside[a2])) keep.push(a0, a1, a2);
      }
      m.geometry = g.clone(); m.geometry.setIndex(keep);
    }
    // the arcade under the first tier has open bays; a dark wall behind them stops the sky showing through
    const back = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 3.2, 96, 1, true), new THREE.MeshBasicMaterial({ color: 0x15100b, side: THREE.DoubleSide }));
    back.scale.set(WALL.a + 2.6, 1, WALL.b + 2.6); back.position.y = 1.4; this.scene.add(back);
  }
  // Height of the building's surface under (x, z), for placing props on it.
  heightAt(x, z, from = 40) {
    this.rc.set(_p.set(x, from, z), new THREE.Vector3(0, -1, 0));
    const h = this.rc.intersectObject(this.shell, true)[0];
    return h ? h.point.y : 0;
  }

  buildFloor() {
    const { a, b } = ARENA;
    // sand laid over the model's own floor: an oval with gentle colour noise
    const ring = new THREE.RingGeometry(0.0001, 1, 128, 40); ring.rotateX(-Math.PI / 2);
    const pos = ring.attributes.position, col = new Float32Array(pos.count * 3);
    const ra = WALL.a + 0.8, rb = WALL.b + 0.8;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) * ra, z = pos.getZ(i) * rb;
      pos.setXYZ(i, x, 0, z);
      const n = noise.noise(x * 0.18, z * 0.18, 1.3) * 0.06 + noise.noise(x * 0.9, z * 0.9, 4.1) * 0.025;
      col.set([0.58 + n, 0.47 + n, 0.32 + n * 0.8], i * 3);
    }
    ring.setAttribute('color', new THREE.BufferAttribute(col, 3));
    ring.computeVertexNormals();
    this.sand = new THREE.Mesh(ring, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 }));
    this.sand.receiveShadow = true; this.scene.add(this.sand);
    // ground outside the amphitheatre, level with the building's base
    const g2 = new THREE.PlaneGeometry(1400, 1400); g2.rotateX(-Math.PI / 2);
    const ground = new THREE.Mesh(g2, new THREE.MeshStandardMaterial({ color: 0x7b8a4e, roughness: 1 }));
    ground.position.y = -SHELL_DROP - 0.02; ground.receiveShadow = true; this.scene.add(ground);
    void a; void b;
  }

  // Spectators: Meshy citizens (a man and a woman in togas), auto-rigged and baked into seated, cheering, pointing
  // and waving poses, instanced on spots raycast from the terraces. A vertex shader makes them bounce when excited.
  buildCrowd() {
    const types = ['m_sit', 'f_sit', 'm_cheer', 'f_cheer', 'm_point', 'f_point', 'm_wave', 'f_wave'].filter((n) => AA.crowd[n]);
    const weights = { m_sit: 3, f_sit: 3, m_cheer: 2, f_cheer: 2, m_point: 1, f_point: 1, m_wave: 0.6, f_wave: 0.6 };
    const wsum = types.reduce((s, n) => s + weights[n], 0);
    const per = types.map(() => []);
    const S = AA.seats || [];
    const want = Math.round(1000 * THREE.MathUtils.clamp(this.quality, 0.15, 1));
    const keep = Math.min(1, want / Math.max(1, S.length / 3));
    const rng = mulberry(77);
    for (let i = 0; i < S.length; i += 3) {
      const x = S[i], y = S[i + 1], z = S[i + 2];
      if (rng() > keep) continue;
      if (z < -21 && Math.abs(x) < 8 && y < 6.5) continue; // the emperor's box
      let r = rng() * wsum, ti = 0;
      while (ti < types.length - 1 && (r -= weights[types[ti]]) > 0) ti++;
      const standing = /wave/.test(types[ti]);
      const s = 0.88 + rng() * 0.08; // models are 1.9 units tall; people ~1.7 m
      per[ti].push(place(x, y + (standing ? 0 : 0.5 * s), z, faceCentre(x, z) + (rng() - 0.5) * 0.5, s));
    }
    const tints = [0xffffff, 0xf3e6cf, 0xffffff, 0xe9d3cf, 0xd9e1ee, 0xe4ead6, 0xfff0d8, 0xd8cfc4];
    const u = this.crowdUniforms;
    this.crowdMeshes = [];
    types.forEach((n, ti) => {
      if (!per[ti].length) return;
      const meshes = instances(this.scene, AA.crowd[n], per[ti], {
        shadow: false, receive: false,
        tint: (part, i) => new THREE.Color(tints[Math.floor(hash(i * 7.13 + ti * 31) * tints.length)]),
        matOverride: (p) => {
          const m = new THREE.MeshLambertMaterial({ map: p.material.map, color: 0xffffff, side: THREE.DoubleSide });
          m.onBeforeCompile = (sh) => {
            sh.uniforms.uTime = u.uTime; sh.uniforms.uCheer = u.uCheer;
            sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform float uCheer;')
              .replace('#include <begin_vertex>', `#include <begin_vertex>
                float ph = float(gl_InstanceID) * 1.618;
                float beat = abs(sin(uTime * (5.0 + fract(ph) * 3.0) + ph * 6.28));
                float on = step(0.55 - uCheer * 0.5, fract(ph * 3.7));
                transformed.y += beat * on * uCheer * 0.12;
                transformed.x += sin(uTime * 3.0 + ph) * on * uCheer * 0.08 * smoothstep(0.6, 1.4, transformed.y);`);
          };
          return m;
        },
      });
      this.crowdMeshes.push(...meshes);
    });
  }

  // The emperor's box on the north side of the podium: the emperor (a Meshy Julius Caesar, rigged and posed),
  // legionary guards, legion standards, columns and statues of past emperors.
  buildHostBox() {
    const z = -(WALL.b + 1.9);
    const hb = (x, zz) => this.heightAt(x, zz, PODIUM_H + 2.2); // under the upper tiers: the box sits on the podium
    const y = hb(0, z);
    const m = (name, x, dz, h, yaw = 0) => { const g = buildMesh(name, fit(name, h)); g.position.set(x, hb(x, z + dz), z + dz); g.rotation.y = yaw; this.scene.add(g); return g; };
    m('legionary', -2.3, 0.3, 1.8); m('legionary', 2.3, 0.3, 1.8);
    m('standard', -1.2, -1.1, 2.6); m('standard', 1.2, -1.1, 2.6);
    m('column', -3.6, -0.8, 3.6); m('column', 3.6, -0.8, 3.6); m('column', -6.2, -0.8, 3.6); m('column', 6.2, -0.8, 3.6);
    m('statue', -4.9, -0.6, 2.5); m('statue', 4.9, -0.6, 2.5);
    // the host: swapped between poses (standing, waving to the crowd, saluting the victor)
    this.host = new THREE.Group(); this.host.position.set(0, y, z + 0.2);
    this.hostPoses = {};
    for (const n of ['caesar_stand', 'caesar_wave', 'caesar_salute']) {
      const g = buildMesh(n, fit(n, 1.78));
      g.visible = n === 'caesar_stand';
      this.host.add(g); this.hostPoses[n] = g;
    }
    this.scene.add(this.host);
    this.hostSeat = new THREE.Vector3(0, y + 1.3, z + 0.2);
  }
  hostPose(name) {
    const alias = { Male_Standing_Waving: 'caesar_wave', Male_Standing_Hips: 'caesar_stand', salute: 'caesar_salute' };
    const n = alias[name] || name;
    for (const [k, g] of Object.entries(this.hostPoses)) g.visible = k === n;
  }

  // Gates: a great stone gate with iron bars at each end, four arched beast gates with wooden portcullises.
  buildGates() {
    this.portcullis = [];
    const bars = (name, x, y, z, yaw, h) => {
      const g = buildMesh(name, fit(name, h)); g.position.set(x, y, z); g.rotation.y = yaw; g.userData.base = y;
      this.scene.add(g); this.portcullis.push(g); return g;
    };
    const tunnel = new THREE.MeshBasicMaterial({ color: 0x0b0806 });
    this.mainBars = [];
    for (const s of [-1, 1]) {
      const x = s * WALL.a, yaw = -s * Math.PI / 2;
      const arch = buildMesh('arch', fit('arch', 4.6)); arch.position.set(x - s * 0.1, 0, 0); arch.rotation.y = yaw; this.scene.add(arch);
      const dark = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 3.6), tunnel); dark.position.set(x + s * 1.0, 1.8, 0); dark.rotation.y = yaw; this.scene.add(dark);
      this.mainBars.push(bars('gate', x - s * 0.5, 0, 0, yaw, 3.3));
      this.gates[s < 0 ? 'west' : 'east'] = new THREE.Vector3(x - s * 1.6, 0, 0);
    }
    this.beastBars = []; this.beastGates = [];
    for (const s of [-1, 1]) for (const k of [-0.5, 0.5]) {
      const x = k * ARENA.a, z = s * (wallZ(x) - 0.2), yaw = faceCentre(x, z);
      const arch = buildMesh('arch', fit('arch', 3.3)); arch.position.set(x, 0, z); arch.rotation.y = yaw; this.scene.add(arch);
      const dark = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.6), tunnel); dark.position.set(x, 1.3, z + s * 0.6); dark.rotation.y = yaw; this.scene.add(dark);
      this.beastBars.push(bars('portcullis', x - Math.sin(yaw) * 0.05, 0, z - Math.cos(yaw) * 0.05, yaw, 2.3));
      this.beastGates.push(new THREE.Vector3(x, 0, z * 0.92));
    }
  }
  setBars(list, open) { for (const g of list) g.userData.open = open; }

  // Hypogeum trapdoors: iron-strapped wooden lids in the sand; beasts and scenery rise through them.
  buildTrapdoors() {
    const { a, b } = ARENA;
    const spots = [[-0.55, -0.45], [0.55, -0.45], [-0.55, 0.45], [0.55, 0.45], [0, -0.62], [0, 0.62], [-0.82, 0], [0.82, 0]];
    const s = fit('trapdoor', 1.7, 'x'), th = AA.build.trapdoor.size.y * s;
    for (const [u, v] of spots) {
      const x = u * a, z = v * b;
      const g = new THREE.Group(); g.position.set(x, 0, z);
      const closed = buildMesh('trapdoor', s); closed.position.y = -th * 0.55;
      const open = new THREE.Group();
      const hole = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshBasicMaterial({ color: 0x080604 }));
      hole.rotation.x = -Math.PI / 2; hole.position.y = 0.01; open.add(hole);
      const hinge = new THREE.Group(); hinge.position.set(0, 0, -0.85); hinge.rotation.x = -1.9; open.add(hinge);
      const lid = buildMesh('trapdoor', s); lid.position.set(0, -th * 0.5, 0.85); hinge.add(lid);
      open.visible = false; g.add(closed, open);
      this.scene.add(g);
      this.trapdoors.push({ pos: new THREE.Vector3(x, 0, z), group: g, closed, open, t: 0 });
    }
  }
  openTrap(i, open = true) { const t = this.trapdoors[i]; if (!t) return; t.closed.visible = !open; t.open.visible = open; }

  // Torches and red drapes on the podium face, bronze gladiator statues flanking the great gates.
  buildDecor() {
    const torches = [], drapes = [];
    const nearGate = (x, z) => (Math.abs(z) < 4 && Math.abs(x) > WALL.a * 0.75) || (Math.abs(Math.abs(x) - ARENA.a * 0.5) < 2.4 && Math.abs(z) > WALL.b * 0.6) || (z < 0 && Math.abs(x) < 7.5);
    for (const p of ringPoints(WALL.a - 0.15, WALL.b - 0.15, 8.5, 0.5)) if (!nearGate(p.x, p.z)) torches.push(place(p.x, PODIUM_H - 1.25, p.z, faceCentre(p.x, p.z), fit('torch', 1.0)));
    for (const p of ringPoints(WALL.a - 0.12, WALL.b - 0.12, 8.5, 0)) if (!nearGate(p.x, p.z)) drapes.push(place(p.x, PODIUM_H - 2.0, p.z, faceCentre(p.x, p.z), fit('flag', 2.0, 'x')));
    // drapes under the emperor's box
    for (const x of [-5, -2.5, 0, 2.5, 5]) { const z = -wallZ(x) + 0.12; drapes.push(place(x, PODIUM_H - 2.0, z, faceCentre(x, z), fit('flag', 2.2, 'x'))); }
    instances(this.scene, AA.build.torch, torches, { shadow: false });
    instances(this.scene, AA.build.flag, drapes, { shadow: false });
    for (const s of [-1, 1]) for (const zz of [-3.4, 3.4]) {
      const x = s * (WALL.a + 0.3), g = buildMesh('helm_thraex', fit('helm_thraex', 2.0));
      g.position.set(x, this.heightAt(x + s * 0.8, zz), zz); g.rotation.y = faceCentre(x, zz); this.scene.add(g);
    }
    const fire = new THREE.PointLight(0xffa040, 6, 14, 2); fire.position.set(0, PODIUM_H + 2, -(WALL.b - 0.6)); this.scene.add(fire); this.fire = fire;
  }

  // ---------- event set dressing ----------
  clearDressing() {
    this.dressing.clear(); this.colliders.length = 0; this.platforms.length = 0;
    if (this.water) { this.water.visible = false; } this.waterLevel = -1;
    this.spikes = [];
  }

  // Morning hunt: trees, bushes and rocks raised through the floor turn the sand into a forest
  // (the islands' Meshy nature models). Without them, ruined columns and statues give cover instead.
  forest(rng) {
    this.clearDressing();
    const files = Object.keys(AA.nature);
    const of = (re) => files.filter((f) => re.test(f));
    const trees = of(/^M_(Tree|Palm|Pine)/i), bushes = of(/^M_(Bush|Fern|Plant)/i), rocks = of(/^M_(Rock|Boulder)/i);
    const putNature = (file, x, z, k, collR) => {
      const src = AA.nature[file]; if (!src) return;
      const g = new THREE.Group();
      for (const p of src.parts) { const m = new THREE.Mesh(p.geometry, p.material); m.castShadow = true; m.receiveShadow = true; g.add(m); }
      g.scale.setScalar((src.height / src.size.y) * k);
      g.position.set(x, 0, z); g.rotation.y = rng() * 6.28; g.userData.rise = 0;
      this.dressing.add(g);
      if (collR) this.colliders.push({ x, z, r: collR });
    };
    const putProp = (name, x, z, h, collR, tilt = 0) => {
      const g = buildMesh(name, fit(name, h)); g.position.set(x, 0, z); g.rotation.set(tilt, rng() * 6.28, 0); g.userData.rise = 0; this.dressing.add(g);
      if (collR) this.colliders.push({ x, z, r: collR });
    };
    const spot = (r0, r1) => { const t = rng() * Math.PI * 2, r = r0 + rng() * (r1 - r0); return [Math.cos(t) * r * ARENA.a, Math.sin(t) * r * ARENA.b]; };
    const clear = (x, z) => !(Math.abs(z) < 3 && Math.abs(x) > ARENA.a * 0.6);
    for (let i = 0; i < 18; i++) {
      const [x, z] = spot(0.22, 0.88); if (!clear(x, z)) continue;
      if (trees.length) putNature(trees[Math.floor(rng() * trees.length)], x, z, 0.75 + rng() * 0.35, 0.55);
      else putProp(rng() < 0.75 ? 'column' : 'statue', x, z, 2.6 + rng() * 1.4, 0.45);
    }
    for (let i = 0; i < 22; i++) {
      const [x, z] = spot(0.12, 0.9);
      if (bushes.length) putNature(bushes[Math.floor(rng() * bushes.length)], x, z, 0.8 + rng() * 0.5, 0);
    }
    for (let i = 0; i < 7; i++) {
      const [x, z] = spot(0.3, 0.8); if (!clear(x, z)) continue;
      if (rocks.length) putNature(rocks[Math.floor(rng() * rocks.length)], x, z, 0.7 + rng() * 0.5, 1.0);
      else if (rng() < 0.5) putProp('statue', x, z, 2.4, 0.6);
    }
  }

  // Midday: spiked grates that spring up out of the sand on a rhythm.
  spikeField(rng) {
    this.clearDressing();
    this.spikes = [];
    const k = fit('portcullis', 1.3, 'x');
    for (let i = 0; i < 14; i++) {
      const t = rng() * Math.PI * 2, r = 0.15 + rng() * 0.7, x = Math.cos(t) * r * ARENA.a, z = Math.sin(t) * r * ARENA.b;
      const g = new THREE.Group();
      for (const yaw of [0, Math.PI / 2]) { const p = buildMesh('portcullis', k); p.rotation.set(0, yaw, Math.PI); p.position.y = AA.build.portcullis.size.y * k; g.add(p); }
      g.position.set(x, -1.45, z); this.dressing.add(g);
      this.spikes.push({ x, z, g, phase: rng() * 6, up: 0, period: 4 + rng() * 3 });
    }
  }

  // Afternoon sea battle: the floor floods and triremes become islands of dry footing.
  flood() {
    this.clearDressing();
    if (!this.water) {
      const geo = new THREE.CircleGeometry(1, 96); geo.rotateX(-Math.PI / 2);
      this.water = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x2b6f86, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.8 }));
      this.water.scale.set(WALL.a + 0.6, 1, WALL.b + 0.6); this.water.receiveShadow = true; this.scene.add(this.water);
    }
    this.water.visible = true; this.waterLevel = 0.55; this.water.position.y = 0.55;
    const src = AA.build.trireme; if (!src) return;
    const boats = [
      { x: -8.6, z: 0, yaw: Math.PI / 2, len: 17 },
      { x: 8.6, z: 0, yaw: -Math.PI / 2, len: 17 },
      { x: 0, z: -10.5, yaw: 0.08, len: 11 },
      { x: 0, z: 10.5, yaw: Math.PI - 0.08, len: 11 },
    ];
    const sz = src.size;
    for (const bt of boats) {
      const s = bt.len / sz.x;
      const g = buildMesh('trireme', s);
      g.position.set(bt.x, 0, bt.z); g.rotation.y = bt.yaw;
      this.dressing.add(g);
      // the hull is about a quarter of the model's width (the rest is oars) and its deck 14% up the model
      this.platforms.push({ x: bt.x, z: bt.z, yaw: bt.yaw + Math.PI / 2, hx: sz.z * s * 0.13, hz: bt.len * 0.43, top: sz.y * s * 0.14, g });
    }
  }

  // Ground height at a point (deck of a boat, otherwise the sand) for something currently at height y.
  groundAt(x, z, y = 0) {
    let h = 0;
    for (const p of this.platforms) {
      const dx = x - p.x, dz = z - p.z, c = Math.cos(p.yaw), s = Math.sin(p.yaw);
      const lx = dx * c - dz * s, lz = dx * s + dz * c;
      if (Math.abs(lx) < p.hx && Math.abs(lz) < p.hz && y > p.top - 0.55) h = Math.max(h, p.top);
    }
    return h;
  }
  // Keep a body inside the sand oval and out of trees, rocks and boat hulls.
  collide(pos, r) {
    const { a, b } = ARENA;
    const ka = a - r - 0.2, kb = b - r - 0.2;
    const k = ellipseK(pos.x, pos.z, ka, kb);
    if (k > 1) { const s = 1 / Math.sqrt(k); pos.x *= s; pos.z *= s; }
    for (const c of this.colliders) {
      const dx = pos.x - c.x, dz = pos.z - c.z, d = Math.hypot(dx, dz), m = c.r + r;
      if (d < m && d > 1e-4) { pos.x = c.x + (dx / d) * m; pos.z = c.z + (dz / d) * m; }
    }
    for (const p of this.platforms) {
      if (pos.y > p.top - 0.55) continue;
      const dx = pos.x - p.x, dz = pos.z - p.z, c = Math.cos(p.yaw), s = Math.sin(p.yaw);
      let lx = dx * c - dz * s, lz = dx * s + dz * c;
      const ox = p.hx + r - Math.abs(lx), oz = p.hz + r - Math.abs(lz);
      if (ox > 0 && oz > 0) {
        if (ox < oz) lx = Math.sign(lx) * (p.hx + r); else lz = Math.sign(lz) * (p.hz + r);
        pos.x = p.x + lx * c + lz * s; pos.z = p.z - lx * s + lz * c;
      }
    }
  }

  update(dt, time, cheer) {
    const u = this.crowdUniforms; u.uTime.value = time; u.uCheer.value = THREE.MathUtils.damp(u.uCheer.value, cheer, 2, dt);
    if (this.fire) this.fire.intensity = 5 + Math.sin(time * 13) * 0.8 + Math.sin(time * 7.3) * 0.6;
    for (const g of this.portcullis) {
      const want = (g.userData.base || 0) + (g.userData.open ? 3.4 : 0);
      g.position.y = THREE.MathUtils.damp(g.position.y, want, 2.2, dt);
    }
    for (const g of this.dressing.children) {
      if (g.userData.rise == null) continue;
      g.userData.rise = Math.min(1, g.userData.rise + dt * 0.5);
      const k = g.userData.rise; g.position.y = -7 * (1 - k * k * (3 - 2 * k));
    }
    if (this.spikes) for (const s of this.spikes) {
      const ph = ((time + s.phase) % s.period) / s.period; // up for the last 25% of the cycle
      const warn = ph > 0.62 && ph < 0.75, up = ph >= 0.75;
      s.up = up ? 1 : 0; s.warn = warn;
      const y = up ? 0 : warn ? -1.05 + Math.sin(time * 40) * 0.04 : -1.45;
      s.g.position.y = THREE.MathUtils.damp(s.g.position.y, y, up ? 30 : 6, dt);
    }
    if (this.water?.visible) this.water.position.y = this.waterLevel + Math.sin(time * 0.8) * 0.03;
  }
}

function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(x) { const s = Math.sin(x * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
export { mulberry };
