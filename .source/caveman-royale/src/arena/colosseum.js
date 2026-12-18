// The amphitheatre: an oval of sand ringed by a podium wall, tiers of seats packed with spectators,
// a three-storey arcade outside, gates, the host's box, trapdoors to the hypogeum, and the
// set dressing for each event (a forest for the hunt, spike traps at midday, a flooded floor with boats).
// Everything is built from CC0 Quaternius kit pieces (arenaAssets.js), instanced so it stays cheap.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { AA } from './arenaAssets.js';
import { assets } from '../assets.js';

export const ARENA = { a: 24, b: 16 }; // sand ellipse semi-axes (x, z) in metres
const ROWS = 16, ROW_D = 0.95, ROW_H = 0.6, PODIUM_H = 4.0;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _e = new THREE.Euler();
const noise = new ImprovedNoise();

// Points spaced evenly along an ellipse. Each has its position, tangent yaw and inward normal.
export function ringPoints(a, b, spacing, phase = 0) {
  const N = 2048, pts = [];
  let prev = null, acc = 0, total = 0;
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
      // outward normal of an ellipse at (x,z) ~ (x/a², z/b²)
      let nx = x / (a * a), nz = z / (b * b); const l = Math.hypot(nx, nz); nx /= l; nz /= l;
      pts.push({ x, z, nx, nz, yaw: Math.atan2(nx, nz), step });
      next += step;
    }
    acc += seg;
  }
  return pts;
}
// Is (x,z) inside an ellipse grown by d metres (approximately)?
export function ellipseK(x, z, a, b) { return (x * x) / (a * a) + (z * z) / (b * b); }

// Instanced copies of a baked kit model. tints: optional fn(partName, i) -> Color for per-instance colour.
function instances(scene, baked, mats, { shadow = true, receive = true, tint = null, matOverride = null } = {}) {
  const out = [];
  for (const p of baked.parts) {
    const material = matOverride ? matOverride(p) : p.material;
    const im = new THREE.InstancedMesh(p.geometry, material, mats.length);
    mats.forEach((m, i) => im.setMatrixAt(i, m));
    if (tint) { for (let i = 0; i < mats.length; i++) { const c = tint(p.name, i); if (c) im.setColorAt(i, c); } }
    im.castShadow = shadow; im.receiveShadow = receive;
    im.computeBoundingSphere();
    scene.add(im); out.push(im);
  }
  return out;
}
// Matrix placing a kit model: model x axis runs along the ring tangent, z faces in/out.
function place(x, y, z, yaw, sx = 1, sy = 1, sz = 1) {
  _e.set(0, yaw, 0); _q.setFromEuler(_e); _s.set(sx, sy, sz); _p.set(x, y, z);
  return new THREE.Matrix4().compose(_p.clone(), _q.clone(), _s.clone());
}

export class Colosseum {
  constructor(scene, quality = 1) {
    this.scene = scene; this.quality = quality;
    this.colliders = []; // {x, z, r}
    this.platforms = []; // walkable boxes (boats): {x, z, yaw, hx, hz, top}
    this.trapdoors = []; this.gates = {}; this.dressing = new THREE.Group(); scene.add(this.dressing);
    this.crowdUniforms = { uTime: { value: 0 }, uCheer: { value: 0.3 } };
    this.water = null; this.waterLevel = -1;
    this.buildSky();
    this.buildFloor();
    this.buildPodium();
    this.buildCavea();
    this.buildFacade();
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

  buildFloor() {
    // sand: an oval disc with gentle colour noise and raked darker patches
    const { a, b } = ARENA;
    const geo = new THREE.CircleGeometry(1, 96, 0, Math.PI * 2);
    geo.rotateX(-Math.PI / 2);
    // densify with rings for vertex colour detail
    const ring = new THREE.RingGeometry(0.0001, 1, 128, 40); ring.rotateX(-Math.PI / 2);
    const pos = ring.attributes.position, col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) * (a + 0.6), z = pos.getZ(i) * (b + 0.6);
      pos.setXYZ(i, x, 0, z);
      const n = noise.noise(x * 0.18, z * 0.18, 1.3) * 0.06 + noise.noise(x * 0.9, z * 0.9, 4.1) * 0.025;
      col.set([0.72 + n, 0.6 + n, 0.42 + n * 0.8], i * 3);
    }
    ring.setAttribute('color', new THREE.BufferAttribute(col, 3));
    ring.computeVertexNormals();
    this.sand = new THREE.Mesh(ring, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 }));
    this.sand.receiveShadow = true; this.scene.add(this.sand);
    geo.dispose();
    // ground outside the amphitheatre
    const g2 = new THREE.PlaneGeometry(1400, 1400); g2.rotateX(-Math.PI / 2);
    const ground = new THREE.Mesh(g2, new THREE.MeshStandardMaterial({ color: 0x7b8a4e, roughness: 1 }));
    ground.position.y = -0.05; ground.receiveShadow = true; this.scene.add(ground);
    // paved ring around the outside
    const pave = new THREE.Mesh(new THREE.RingGeometry(1, 1.25, 96, 1), new THREE.MeshStandardMaterial({ color: 0xa99a7c, roughness: 1 }));
    pave.rotation.x = -Math.PI / 2; pave.scale.set(a + ROWS * ROW_D + 1.5, b + ROWS * ROW_D + 1.5, 1); pave.position.y = -0.02; pave.receiveShadow = true;
    this.scene.add(pave);
  }

  // Wall around the sand, two kit walls high, broken by the two great gates and four beast gates.
  buildPodium() {
    const { a, b } = ARENA, W = AA.build.Wall_Modular, cap = AA.build.WallCover_Modular;
    const wall = [], caps = [];
    const pts = ringPoints(a + 0.85, b + 0.85, 1.9);
    this.podiumGaps = [];
    for (const p of pts) {
      if (this.isGate(p.x, p.z)) continue;
      const sx = p.step / 2 + 0.04;
      for (let k = 0; k < 2; k++) wall.push(place(p.x, k * 2 + 1, p.z, p.yaw, sx, 1, 1));
      caps.push(place(p.x, PODIUM_H + 1.0, p.z, p.yaw, sx, 1, 1.3));
    }
    instances(this.scene, W, wall);
    instances(this.scene, cap, caps);
  }
  isGate(x, z) {
    const { a, b } = ARENA;
    if (Math.abs(z) < 2.4 && Math.abs(x) > a * 0.7) return 'main';
    for (const s of [-1, 1]) for (const k of [-0.5, 0.5]) { if (Math.abs(x - k * a) < 1.3 && Math.sign(z) === s && Math.abs(z) > b * 0.7) return 'beast'; }
    return false;
  }

  // Rows of stone seats rising behind the podium. Two rows are left as walkways with a low wall behind.
  buildCavea() {
    const { a, b } = ARENA, F = AA.build.Floor_Modular, W = AA.build.Wall_Modular;
    const seats = [], walls = []; this.seatRows = [];
    for (let i = 0; i < ROWS; i++) {
      const d = 1.25 + i * ROW_D, top = PODIUM_H + 0.2 + i * ROW_H;
      const pts = ringPoints(a + d, b + d, 1.9, i * 0.37);
      const walk = i === 6 || i === 12;
      for (const p of pts) {
        // block from the top of this row down to the row below
        seats.push(place(p.x, top - ROW_H - 0.25, p.z, p.yaw, p.step / 2 + 0.05, (ROW_H + 0.25) / 0.25, (ROW_D + 0.15) / 2));
        if (walk) for (let k = 0; k < 1; k++) walls.push(place(p.x + p.nx * (ROW_D * 0.5), top + 0.6, p.z + p.nz * (ROW_D * 0.5), p.yaw, p.step / 2 + 0.04, 0.6, 0.8));
      }
      if (!walk) this.seatRows.push({ d, top, a: a + d, b: b + d });
    }
    const stepGeo = new THREE.BoxGeometry(2, 0.25, 2); stepGeo.translate(0, 0.125, 0);
    const stepMat = new THREE.MeshStandardMaterial({ color: 0xb9ab8d, roughness: 0.95 });
    instances(this.scene, { parts: [{ geometry: stepGeo, material: stepMat, name: 'step' }] }, seats, { shadow: false, tint: (n, i) => new THREE.Color(0xffffff).multiplyScalar(0.9 + hash(i) * 0.12) });
    void F;
    instances(this.scene, W, walls, { shadow: false });
    this.caveaTop = PODIUM_H + 0.2 + (ROWS - 1) * ROW_H;
  }

  // Outer arcade: three storeys of arches and an attic wall, with an inner corridor wall behind.
  buildFacade() {
    const { a, b } = ARENA, A = AA.build.Arch, W = AA.build.Wall_Modular, C = AA.build.Column2;
    const D = 1.25 + ROWS * ROW_D + 0.6;
    const arches = [], attic = [], inner = [], cols = [];
    const pts = ringPoints(a + D, b + D, 4.05);
    for (const p of pts) {
      for (let s = 0; s < 3; s++) arches.push(place(p.x, s * 4.0, p.z, p.yaw, (p.step / 4.1) * 1.01, 1, 1));
      for (let k = 0; k < 2; k++) attic.push(place(p.x, 13 + k * 2, p.z, p.yaw, p.step / 2 + 0.03, 1, 1));
    }
    const pin = ringPoints(a + D - 2.2, b + D - 2.2, 1.9);
    for (const p of pin) inner.push(place(p.x, 0, p.z, p.yaw, p.step / 2 + 0.03, 12, 0.5));
    const pc = ringPoints(a + D + 0.55, b + D + 0.55, 4.05, 0.5);
    for (const p of pc) for (let s = 0; s < 3; s++) cols.push(place(p.x, s * 4.0, p.z, p.yaw, 0.5, 0.98, 0.5));
    instances(this.scene, A, arches, { shadow: false });
    instances(this.scene, W, attic, { shadow: false });
    const wallGeo = new THREE.BoxGeometry(2, 1, 0.4); wallGeo.translate(0, 0.5, 0);
    instances(this.scene, { parts: [{ geometry: wallGeo, material: new THREE.MeshStandardMaterial({ color: 0x7d6f58, roughness: 1 }), name: 'inner' }] }, inner, { shadow: false });
    instances(this.scene, C, cols, { shadow: false });
    // the attic's top edge and a floor for the outer corridor
    this.outerD = D;
  }

  // Spectators: posed CC0 characters baked to static meshes and instanced with varied tunic and skin colours.
  // A vertex shader makes them bounce and wave when the crowd is excited.
  buildCrowd() {
    const types = ['Male_Sitting_Cheering', 'Female_Sitting_Cheering', 'Male_Sitting', 'Female_Sitting'].filter((n) => AA.crowd[n]);
    const per = types.map(() => []);
    const density = THREE.MathUtils.clamp(this.quality, 0.15, 1);
    const rng = mulberry(77);
    for (const row of this.seatRows) {
      const pts = ringPoints(row.a + ROW_D * 0.05, row.b + ROW_D * 0.05, 0.72, rng());
      for (const p of pts) {
        if (rng() > density * 0.92) continue;
        if (Math.abs(Math.atan2(p.z, p.x) % (Math.PI / 6)) < 0.035) continue; // aisles
        if (p.z < 0 && Math.abs(p.x) < 4.5 && row.top < PODIUM_H + 3) continue; // host's box
        const ti = Math.floor(rng() * types.length);
        const ry = p.yaw + Math.PI + (rng() - 0.5) * 0.3; // face the sand
        const s = 0.0039 + rng() * 0.0004; // models are ~3.6 m tall after baking; people are ~1.6 m
        per[ti].push(place(p.x, row.top - 0.02, p.z, ry, s / 0.01, s / 0.01, s / 0.01));
      }
    }
    const tunic = [0xe9e2d0, 0xd9cfb6, 0xe9e2d0, 0x9b2d20, 0xb8862b, 0x3b5d8a, 0x4d6b3a, 0x7a4f8a, 0xc9b48a, 0x8c4a2f];
    const skin = [0xe0b48a, 0xc68c5c, 0x9a6440, 0x6e4428, 0xf0c8a0];
    const hair = [0x1a120a, 0x3a2413, 0x6b4a2a, 0x8a8a84, 0x100c08];
    const C = new THREE.Color();
    const pick = (arr, i, salt) => C.setHex(arr[Math.floor(hash(i * 7.13 + salt) * arr.length)]).clone();
    const u = this.crowdUniforms;
    this.crowdMeshes = [];
    types.forEach((n, ti) => {
      if (!per[ti].length) return;
      const meshes = instances(this.scene, AA.crowd[n], per[ti], {
        shadow: false, receive: false,
        tint: (part, i) => /shirt/i.test(part) ? pick(tunic, i + ti * 999, 1) : /pants/i.test(part) ? pick(tunic, i + ti * 999, 1).multiplyScalar(0.8) : /skin/i.test(part) ? pick(skin, i + ti * 999, 2) : /hair/i.test(part) ? pick(hair, i + ti * 999, 3) : null,
        matOverride: (p) => {
          const m = new THREE.MeshLambertMaterial({ color: /shirt|pants|skin|hair/i.test(p.name) ? 0xffffff : p.material.color });
          m.onBeforeCompile = (sh) => {
            sh.uniforms.uTime = u.uTime; sh.uniforms.uCheer = u.uCheer;
            sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime; uniform float uCheer;')
              .replace('#include <begin_vertex>', `#include <begin_vertex>
                float ph = float(gl_InstanceID) * 1.618;
                float beat = abs(sin(uTime * (5.0 + fract(ph) * 3.0) + ph * 6.28));
                float on = step(0.55 - uCheer * 0.5, fract(ph * 3.7));
                transformed.y += beat * on * uCheer * 0.35 * smoothstep(0.0, 1.6, transformed.y);
                transformed.x += sin(uTime * 3.0 + ph) * on * uCheer * 0.25 * smoothstep(2.4, 3.4, transformed.y);`);
          };
          return m;
        },
      });
      this.crowdMeshes.push(...meshes);
    });
  }

  // Host's box on the north side: a raised platform with statues and banners, and the host himself.
  buildHostBox() {
    const { b } = ARENA;
    const z = -(b + 1.6), y = PODIUM_H;
    const ped = AA.build.Pedestal2;
    const m = [];
    for (const x of [-3.2, -1.6, 0, 1.6, 3.2]) m.push(place(x, y - 0.6, z - 0.6, 0, 0.95, 0.45, 1.3));
    instances(this.scene, ped, m);
    instances(this.scene, AA.build.Statue_Horse, [place(-5.4, y, z - 0.6, 0, 0.75, 0.75, 0.75), place(5.4, y, z - 0.6, 0, 0.75, 0.75, 0.75)]);
    instances(this.scene, AA.build.Banner, [place(-2.6, y + 0.4, z - 1.6, 0, 0.9, 0.9, 0.9), place(2.6, y + 0.4, z - 1.6, 0, 0.9, 0.9, 0.9)],
      {});
    // the host: a standing figure in a purple-bordered toga; swapped between poses for the mercy decision
    this.host = new THREE.Group(); this.host.position.set(0, y + 0.42, z - 0.4);
    this.hostPoses = {};
    for (const n of ['Male_Standing_Hips', 'Male_Standing_Waving']) {
      const g = new THREE.Group();
      for (const p of AA.crowd[n]?.parts || []) {
        const col = /shirt/i.test(p.name) ? 0xf1ead8 : /pants/i.test(p.name) ? 0x5b2a6e : /hair/i.test(p.name) ? 0x6f6a62 : p.material.color.getHex();
        const mesh = new THREE.Mesh(p.geometry, new THREE.MeshStandardMaterial({ color: col, roughness: 0.8 }));
        mesh.castShadow = true; g.add(mesh);
      }
      g.scale.setScalar(0.52); g.visible = n === 'Male_Standing_Hips';
      this.host.add(g); this.hostPoses[n] = g;
    }
    this.scene.add(this.host);
    this.hostSeat = new THREE.Vector3(0, y + 1.3, z - 0.4);
  }
  hostPose(name) { for (const [n, g] of Object.entries(this.hostPoses)) g.visible = n === name; }

  // Gates: the two great arched gates at the ends and four barred beast gates on the long sides.
  buildGates() {
    const { a, b } = ARENA;
    const arches = [], bars = [], doors = [];
    for (const s of [-1, 1]) {
      const x = s * (a + 0.85);
      arches.push(place(x, 0, 0, s * Math.PI / 2, 1.15, 1.05, 1));
      arches.push(place(x, 0, 0, s * Math.PI / 2 + Math.PI, 1.15, 1.05, 1));
      this.gates[s < 0 ? 'west' : 'east'] = new THREE.Vector3(x - s * 1.2, 0, 0);
    }
    for (const s of [-1, 1]) for (const k of [-0.5, 0.5]) {
      const x = k * ARENA.a, z = s * Math.sqrt(Math.max(0, 1 - (x * x) / ((a + 0.85) ** 2))) * (b + 0.85);
      bars.push({ x, z, yaw: Math.atan2(0, s) });
    }
    instances(this.scene, AA.build.Arch, arches);
    // portcullis bars that can be raised (separate meshes so they can move)
    this.portcullis = [];
    const mk = (x, z, yaw, w) => {
      const g = new THREE.Group();
      for (const p of AA.build.Arch_bars.parts) { const m = new THREE.Mesh(p.geometry, p.material); m.castShadow = true; g.add(m); }
      g.position.set(x, 0, z); g.rotation.y = yaw; g.scale.set(w, 1.05, 1); this.scene.add(g); this.portcullis.push(g); return g;
    };
    this.mainBars = [mk(-(a + 0.85), 0, Math.PI / 2, 1.35), mk(a + 0.85, 0, -Math.PI / 2, 1.35)];
    this.beastBars = bars.map((q) => mk(q.x, q.z, q.yaw, 0.95));
    this.beastGates = bars.map((q) => new THREE.Vector3(q.x, 0, q.z * 0.92));
    // a doorway frame for each beast gate
    instances(this.scene, AA.build.Wall_Modular, bars.flatMap((q) => [place(q.x - 1.5, 0, q.z, q.yaw, 0.35, 2, 1), place(q.x + 1.5, 0, q.z, q.yaw, 0.35, 2, 1)]));
    const tunnel = new THREE.MeshBasicMaterial({ color: 0x0c0907 });
    for (const q of bars) { const m = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.6, 0.2), tunnel); m.position.set(q.x, 1.8, q.z + Math.sign(q.z) * 1.4); this.scene.add(m); }
    for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.2, 4.2, 4.6), tunnel); m.position.set(s * (a + 4.5), 2.1, 0); this.scene.add(m); }
    void doors;
  }
  setBars(list, open) { for (const g of list) g.userData.open = open; }

  // Hypogeum trapdoors: closed hatches in the sand; beasts and scenery rise through them.
  buildTrapdoors() {
    const { a, b } = ARENA;
    const spots = [[-0.55, -0.45], [0.55, -0.45], [-0.55, 0.45], [0.55, 0.45], [0, -0.62], [0, 0.62], [-0.82, 0], [0.82, 0]];
    for (const [u, v] of spots) {
      const x = u * a, z = v * b;
      const g = new THREE.Group(); g.position.set(x, 0.02, z);
      const closed = new THREE.Group(), open = new THREE.Group();
      for (const p of AA.build.Trapdoor.parts) closed.add(new THREE.Mesh(p.geometry, p.material));
      for (const p of AA.build.Trapdoor_open.parts) open.add(new THREE.Mesh(p.geometry, p.material));
      const hole = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ color: 0x080604 }));
      hole.rotation.x = -Math.PI / 2; hole.position.y = 0.01; open.add(hole);
      open.visible = false; g.add(closed, open); g.scale.setScalar(1.1);
      this.scene.add(g);
      this.trapdoors.push({ pos: new THREE.Vector3(x, 0, z), group: g, closed, open, t: 0 });
    }
  }
  openTrap(i, open = true) { const t = this.trapdoors[i]; if (!t) return; t.closed.visible = !open; t.open.visible = open; }

  // Torches along the podium, banners on its face, and a few amphorae by the gates.
  buildDecor() {
    const { a, b } = ARENA;
    const torches = [], banners = [];
    for (const p of ringPoints(a + 0.85, b + 0.85, 7.5, 0.5)) {
      if (this.isGate(p.x, p.z)) continue;
      torches.push(place(p.x + p.nx * 0.1, PODIUM_H + 0.05, p.z + p.nz * 0.1, p.yaw, 0.8, 0.8, 0.8));
    }
    for (const p of ringPoints(a + 0.62, b + 0.62, 5.2, 0.25)) {
      if (this.isGate(p.x, p.z) || this.isGate(p.x + 2, p.z) || this.isGate(p.x - 2, p.z)) continue;
      banners.push(place(p.x - p.nx * 0.25, PODIUM_H - 0.1, p.z - p.nz * 0.25, p.yaw + Math.PI, 0.7, 0.7, 0.7));
    }
    instances(this.scene, AA.build.Torch, torches, { shadow: false });
    const bannerCols = [0x8e1b1b, 0xc69a2b];
    instances(this.scene, AA.build.Banner_wall, banners, { shadow: false, tint: (n, i) => n === 'Main' ? new THREE.Color(bannerCols[i % 2]).multiplyScalar(1 / 0.27) : null });
    // flickering torch light pool near the host's box
    const fire = new THREE.PointLight(0xffa040, 6, 14, 2); fire.position.set(0, PODIUM_H + 2, -(b + 0.6)); this.scene.add(fire); this.fire = fire;
  }

  // ---------- event set dressing ----------
  clearDressing() {
    this.dressing.clear(); this.colliders.length = 0; this.platforms.length = 0;
    if (this.water) { this.water.visible = false; } this.waterLevel = -1;
    this.spikes = [];
  }

  // Morning hunt: trees and bushes raised through the floor turn the sand into a forest.
  forest(rng) {
    this.clearDressing();
    const kinds = ['CommonTree_1', 'CommonTree_2', 'CommonTree_3', 'Pine_1', 'Pine_2'].filter((k) => assets.nature[k]);
    const bushes = ['Bush_Common', 'Bush_Large'].filter((k) => assets.nature[k]);
    const rocks = ['Rock_Big_1', 'Rock_Medium_1', 'Rock_Medium_2'].filter((k) => assets.nature[k]);
    const put = (name, x, z, s, collR) => {
      const src = assets.nature[name]; if (!src) return;
      const g = new THREE.Group();
      for (const p of src.parts) { const m = new THREE.Mesh(p.geometry, p.material); m.applyMatrix4(p.matrix); m.castShadow = true; m.receiveShadow = true; g.add(m); }
      g.position.set(x, 0, z); g.rotation.y = rng() * 6.28; g.scale.setScalar(s); g.userData.rise = 0;
      this.dressing.add(g);
      if (collR) this.colliders.push({ x, z, r: collR * s });
    };
    for (let i = 0; i < 16; i++) {
      const t = rng() * Math.PI * 2, r = 0.25 + rng() * 0.62;
      const x = Math.cos(t) * r * ARENA.a, z = Math.sin(t) * r * ARENA.b;
      if (Math.abs(z) < 3 && Math.abs(x) > ARENA.a * 0.6) continue;
      put(kinds[Math.floor(rng() * kinds.length)], x, z, 0.55 + rng() * 0.3, 0.7);
    }
    for (let i = 0; i < 18; i++) {
      const t = rng() * Math.PI * 2, r = 0.15 + rng() * 0.75;
      put(bushes[Math.floor(rng() * bushes.length)], Math.cos(t) * r * ARENA.a, Math.sin(t) * r * ARENA.b, 0.8 + rng() * 0.5, 0);
    }
    for (let i = 0; i < 6; i++) {
      const t = rng() * Math.PI * 2, r = 0.3 + rng() * 0.5, x = Math.cos(t) * r * ARENA.a, z = Math.sin(t) * r * ARENA.b;
      put(rocks[Math.floor(rng() * rocks.length)], x, z, 0.6 + rng() * 0.4, 1.0);
    }
  }

  // Midday: spike traps that spring up out of hatches on a rhythm.
  spikeField(rng) {
    this.clearDressing();
    this.spikes = [];
    const src = AA.build.Trap_spikes;
    for (let i = 0; i < 14; i++) {
      const t = rng() * Math.PI * 2, r = 0.15 + rng() * 0.7, x = Math.cos(t) * r * ARENA.a, z = Math.sin(t) * r * ARENA.b;
      const g = new THREE.Group();
      for (const p of src.parts) { const m = new THREE.Mesh(p.geometry, p.material); m.castShadow = true; g.add(m); }
      g.position.set(x, -1.05, z); g.scale.setScalar(1.1); this.dressing.add(g);
      this.spikes.push({ x, z, g, phase: rng() * 6, up: 0, period: 4 + rng() * 3 });
    }
  }

  // Afternoon sea battle: the floor floods and boats become islands of dry footing.
  flood(rng) {
    this.clearDressing();
    if (!this.water) {
      const geo = new THREE.CircleGeometry(1, 96); geo.rotateX(-Math.PI / 2);
      this.water = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x2b6f86, roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.8 }));
      this.water.scale.set(ARENA.a + 0.7, 1, ARENA.b + 0.7); this.water.receiveShadow = true; this.scene.add(this.water);
    }
    this.water.visible = true; this.waterLevel = 0.55; this.water.position.y = 0.55;
    const boats = [
      { n: 'Viking boat', x: -11, z: 0, yaw: Math.PI / 2, len: 9.5 },
      { n: 'Viking boat', x: 11, z: 0, yaw: -Math.PI / 2, len: 9.5 },
      { n: 'Boat', x: 0, z: -9, yaw: 0.3, len: 4.2 },
      { n: 'Boat', x: 0, z: 9, yaw: -0.3, len: 4.2 },
      { n: 'Boat', x: -2, z: 0.5, yaw: 1.4, len: 4.2 },
    ];
    for (const bt of boats) {
      const src = AA.build[bt.n]; if (!src) continue;
      const g = new THREE.Group();
      for (const p of src.parts) { const m = new THREE.Mesh(p.geometry, p.material); m.castShadow = true; m.receiveShadow = true; g.add(m); }
      const sz = src.size, s = bt.len / Math.max(sz.x, sz.z);
      g.scale.setScalar(s);
      const cy = src.box.min.y * s;
      const deck = bt.n === 'Boat' ? 0.62 : 1.05;
      g.position.set(bt.x, 0.2 - cy * 0.15, bt.z); g.rotation.y = bt.yaw;
      this.dressing.add(g);
      const long = sz.z >= sz.x;
      this.platforms.push({ x: bt.x, z: bt.z, yaw: bt.yaw + (long ? 0 : Math.PI / 2), hx: (long ? sz.x : sz.z) * s * 0.36, hz: bt.len * 0.42, top: deck, g });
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
      const want = g.userData.open ? 3.6 : 0;
      g.position.y = THREE.MathUtils.damp(g.position.y, want, 2.2, dt);
    }
    for (const g of this.dressing.children) {
      if (g.userData.rise == null) continue;
      g.userData.rise = Math.min(1, g.userData.rise + dt * 0.5);
      const k = g.userData.rise; g.position.y = -6 * (1 - k * k * (3 - 2 * k));
    }
    if (this.spikes) for (const s of this.spikes) {
      const ph = ((time + s.phase) % s.period) / s.period; // up for the last 25% of the cycle
      const warn = ph > 0.62 && ph < 0.75, up = ph >= 0.75;
      s.up = up ? 1 : 0; s.warn = warn;
      const y = up ? 0 : warn ? -0.75 + Math.sin(time * 40) * 0.04 : -1.05;
      s.g.position.y = THREE.MathUtils.damp(s.g.position.y, y, up ? 30 : 6, dt);
    }
    if (this.water?.visible) this.water.position.y = this.waterLevel + Math.sin(time * 0.8) * 0.03;
  }
}

function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash(x) { const s = Math.sin(x * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
export { mulberry };
