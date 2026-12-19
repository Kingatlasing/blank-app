// Particles (fire, smoke, sparks, blood, poison, snow, ash), fire light sources and burning things.
// Sprites are Kenney particle-pack textures (CC0). Everything is drawn with two big point clouds so a whole
// forest fire costs two draw calls.
import * as THREE from 'three';

const VS = `attribute float size; attribute vec4 col; varying vec4 vCol; uniform float uScale;
  void main(){ vCol = col; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * uScale / max(0.1, -mv.z); gl_Position = projectionMatrix * mv; }`;
const FS = `uniform sampler2D map; varying vec4 vCol;
  void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(vCol.rgb * t.rgb, vCol.a * t.a); if (gl_FragColor.a < 0.01) discard; }`;

class Cloud {
  constructor(scene, tex, cap, additive) {
    this.cap = cap; this.n = 0;
    this.p = new Float32Array(cap * 3); this.v = new Float32Array(cap * 3); this.c = new Float32Array(cap * 4);
    this.s = new Float32Array(cap); this.life = new Float32Array(cap); this.max = new Float32Array(cap);
    this.s0 = new Float32Array(cap); this.s1 = new Float32Array(cap); this.a0 = new Float32Array(cap); this.g = new Float32Array(cap); this.drag = new Float32Array(cap);
    this.rgb = new Float32Array(cap * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('col', new THREE.BufferAttribute(this.c, 4).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('size', new THREE.BufferAttribute(this.s, 1).setUsage(THREE.DynamicDrawUsage));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
    this.mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: tex }, uScale: { value: 400 } }, vertexShader: VS, fragmentShader: FS,
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.pts = new THREE.Points(geo, this.mat); this.pts.frustumCulled = false; this.pts.renderOrder = additive ? 7 : 6;
    scene.add(this.pts); this.geo = geo;
  }
  // o: {x,y,z, vx,vy,vz, life, size, size1, color:[r,g,b], alpha, gravity, drag}
  emit(o) {
    if (this.n >= this.cap) return;
    const i = this.n++;
    this.p[i * 3] = o.x; this.p[i * 3 + 1] = o.y; this.p[i * 3 + 2] = o.z;
    this.v[i * 3] = o.vx || 0; this.v[i * 3 + 1] = o.vy || 0; this.v[i * 3 + 2] = o.vz || 0;
    this.life[i] = this.max[i] = o.life || 1; this.s0[i] = o.size || 0.3; this.s1[i] = o.size1 ?? this.s0[i];
    this.a0[i] = o.alpha ?? 1; this.g[i] = o.gravity || 0; this.drag[i] = o.drag || 0;
    const c = o.color || [1, 1, 1]; this.rgb[i * 3] = c[0]; this.rgb[i * 3 + 1] = c[1]; this.rgb[i * 3 + 2] = c[2];
  }
  update(dt) {
    let i = 0;
    while (i < this.n) {
      this.life[i] -= dt;
      if (this.life[i] <= 0) { this.kill(i); continue; }
      const k = 1 - this.life[i] / this.max[i], d = Math.max(0, 1 - this.drag[i] * dt);
      this.v[i * 3 + 1] -= this.g[i] * dt;
      this.v[i * 3] *= d; this.v[i * 3 + 2] *= d;
      for (let j = 0; j < 3; j++) this.p[i * 3 + j] += this.v[i * 3 + j] * dt;
      this.s[i] = this.s0[i] + (this.s1[i] - this.s0[i]) * k;
      const fade = Math.min(1, k * 6) * (1 - k);
      this.c[i * 4] = this.rgb[i * 3]; this.c[i * 4 + 1] = this.rgb[i * 3 + 1]; this.c[i * 4 + 2] = this.rgb[i * 3 + 2]; this.c[i * 4 + 3] = this.a0[i] * fade * 1.6;
      i++;
    }
    this.geo.setDrawRange(0, this.n);
    this.geo.attributes.position.needsUpdate = this.geo.attributes.col.needsUpdate = this.geo.attributes.size.needsUpdate = true;
  }
  kill(i) {
    const L = --this.n;
    if (i === L) return;
    for (let j = 0; j < 3; j++) { this.p[i * 3 + j] = this.p[L * 3 + j]; this.v[i * 3 + j] = this.v[L * 3 + j]; this.rgb[i * 3 + j] = this.rgb[L * 3 + j]; }
    this.life[i] = this.life[L]; this.max[i] = this.max[L]; this.s0[i] = this.s0[L]; this.s1[i] = this.s1[L]; this.a0[i] = this.a0[L]; this.g[i] = this.g[L]; this.drag[i] = this.drag[L];
  }
  clear() { this.n = 0; this.geo.setDrawRange(0, 0); }
}

const R = Math.random;
// plain radial falloff for flames (a soft round dot, drawn once on a canvas)
export function softDot() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.75)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
let dotTex = null;
// a flickering flame glued to something (the first-person torch): two additive sprites
export function attachedFlame(parent, size = 0.12) {
  dotTex ||= softDot();
  const g = new THREE.Group();
  for (const [c, s, y] of [[0xff7a1a, 1, 0], [0xffd27a, 0.55, 0.02]]) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTex, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    sp.scale.setScalar(size * s); sp.position.y = y; sp.userData.base = size * s; g.add(sp);
  }
  g.userData.flicker = (t) => g.children.forEach((sp, i) => { const k = 1 + Math.sin(t * (17 + i * 6)) * 0.12 + Math.sin(t * 31 + i) * 0.08; sp.scale.set(sp.userData.base * k, sp.userData.base * k * 1.35, 1); });
  parent.add(g); return g;
}
export class FX {
  constructor(scene, biome) {
    const tl = new THREE.TextureLoader();
    const glow = tl.load('assets/fx/particle.png'), smoke = tl.load('assets/fx/smoke.png');
    this.add = new Cloud(scene, softDot(), 2600, true); // flames, sparks, embers
    this.norm = new Cloud(scene, smoke, 2400, false); // smoke, blood, poison, snow, ash
    this.soft = new Cloud(scene, glow, 1800, false);  // blood drops, snowflakes (round, not additive)
    this.biome = biome;
    this.lights = [];
    for (let i = 0; i < 4; i++) { const l = new THREE.PointLight(0xff8a3a, 0, 14, 1.6); l.castShadow = false; scene.add(l); this.lights.push(l); }
    this.sources = []; // things that glow this frame: {x,y,z,power}
    this.t = 0;
  }
  setScale(h, fov) { const s = h / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2)); this.add.mat.uniforms.uScale.value = this.norm.mat.uniforms.uScale.value = this.soft.mat.uniforms.uScale.value = s; }

  // ---- emitters (call every frame with dt; they emit at a rate) ----
  flame(x, y, z, power = 1, dt = 1 / 60) {
    const n = rate(Math.max(power, 0.25) * 34, dt), k = Math.min(1, power * 3.5); // k shrinks tiny flames (first-person torch)
    for (let i = 0; i < n; i++) this.add.emit({ x: x + (R() - 0.5) * 0.5 * power, y: y + R() * 0.2 * k, z: z + (R() - 0.5) * 0.5 * power, vx: (R() - 0.5) * 0.4 * k, vy: (1.4 + R() * 1.6 * power) * k, vz: (R() - 0.5) * 0.4 * k,
      life: 0.45 + R() * 0.45, size: 0.55 * power + 0.2 * k, size1: 0.1 * k, color: R() < 0.3 ? [1, 0.75, 0.25] : [1, 0.38, 0.08], alpha: 0.85 });
    if (R() < power * 8 * dt) this.add.emit({ x, y: y + 0.4, z, vx: (R() - 0.5) * 1.5, vy: 2.5 + R() * 2, vz: (R() - 0.5) * 1.5, life: 1.2, size: 0.06, color: [1, 0.6, 0.2], gravity: -0.5 });
    if (power > 0.15 && R() < power * 7 * dt) this.norm.emit({ x, y: y + 0.8 * power, z, vx: (R() - 0.5) * 0.4, vy: 1 + R(), vz: (R() - 0.5) * 0.4, life: 2.4, size: 0.6 * power, size1: 2.2 * power, color: [0.25, 0.23, 0.22], alpha: 0.35 });
    this.sources.push({ x, y: y + 0.6, z, power });
  }
  blood(x, y, z, n = 6) {
    for (let i = 0; i < n; i++) this.soft.emit({ x, y, z, vx: (R() - 0.5) * 2.2, vy: R() * 2.2, vz: (R() - 0.5) * 2.2, life: 0.5 + R() * 0.4, size: 0.09 + R() * 0.06, color: [0.45, 0.02, 0.02], alpha: 1, gravity: 9 });
  }
  drip(x, y, z, k, dt) { if (R() < k * 6 * dt) this.soft.emit({ x: x + (R() - 0.5) * 0.3, y, z: z + (R() - 0.5) * 0.3, vy: -0.3, life: 0.5, size: 0.07, color: [0.4, 0.01, 0.01], gravity: 9 }); }
  poisonPuff(x, y, z, dt) { if (R() < 5 * dt) this.norm.emit({ x: x + (R() - 0.5) * 0.4, y, z: z + (R() - 0.5) * 0.4, vy: 0.4, life: 1.1, size: 0.25, size1: 0.6, color: [0.35, 0.9, 0.2], alpha: 0.45 }); }
  sparks(x, y, z, n = 10) { for (let i = 0; i < n; i++) this.add.emit({ x, y, z, vx: (R() - 0.5) * 4, vy: R() * 3, vz: (R() - 0.5) * 4, life: 0.3 + R() * 0.3, size: 0.08, color: [1, 0.75, 0.3], gravity: 9 }); }
  dust(x, y, z, n = 6, color = [0.55, 0.5, 0.42]) { for (let i = 0; i < n; i++) this.norm.emit({ x, y, z, vx: (R() - 0.5) * 1.6, vy: R() * 1.2, vz: (R() - 0.5) * 1.6, life: 0.8, size: 0.25, size1: 0.8, color, alpha: 0.45, drag: 2 }); }

  // ---- weather around the camera ----
  weather(cam, dt, wind) {
    const b = this.biome;
    if (b.snow) for (let i = 0; i < rate(260, dt); i++) this.soft.emit({ x: cam.x + (R() - 0.5) * 60, y: cam.y + 6 + R() * 14, z: cam.z + (R() - 0.5) * 60,
      vx: wind.x * 0.6 + (R() - 0.5), vy: -1.6 - R(), vz: wind.z * 0.6 + (R() - 0.5), life: 7, size: 0.07 + R() * 0.05, color: [1, 1, 1], alpha: 0.9 });
    if (b.embers) {
      for (let i = 0; i < rate(60, dt); i++) this.norm.emit({ x: cam.x + (R() - 0.5) * 60, y: cam.y + 4 + R() * 12, z: cam.z + (R() - 0.5) * 60,
        vx: wind.x * 0.5, vy: -0.7, vz: wind.z * 0.5, life: 7, size: 0.12, color: [0.35, 0.33, 0.32], alpha: 0.6 });
      for (let i = 0; i < rate(14, dt); i++) this.add.emit({ x: cam.x + (R() - 0.5) * 50, y: cam.y - 2 + R() * 6, z: cam.z + (R() - 0.5) * 50,
        vx: wind.x * 0.4 + (R() - 0.5), vy: 0.6 + R(), vz: wind.z * 0.4, life: 4, size: 0.06, color: [1, 0.45, 0.1], alpha: 1 });
    }
    if (b.thirst) for (let i = 0; i < rate(10, dt); i++) this.norm.emit({ x: cam.x + (R() - 0.5) * 70, y: cam.y - 1 + R() * 2, z: cam.z + (R() - 0.5) * 70,
      vx: wind.x * 1.5, vy: 0.1, vz: wind.z * 1.5, life: 5, size: 1.2, size1: 3, color: [0.85, 0.72, 0.5], alpha: 0.12 });
  }

  update(dt, camPos) {
    this.t += dt;
    // point the four fire lights at the glowing things nearest the camera
    const src = this.sources.sort((a, b) => dist2(a, camPos) - dist2(b, camPos));
    for (let i = 0; i < this.lights.length; i++) {
      const l = this.lights[i], s = src[i];
      if (s && dist2(s, camPos) < 70 * 70) { l.position.set(s.x, s.y + 0.5, s.z); l.intensity = (6 + Math.sin(this.t * 17 + i * 3) * 1.2 + R() * 0.8) * Math.min(2.5, s.power) * 3; l.distance = 10 + s.power * 6; }
      else l.intensity = 0;
    }
    this.sources.length = 0;
    this.add.update(dt); this.norm.update(dt); this.soft.update(dt);
  }
}
function rate(perSec, dt) { const x = perSec * dt; return Math.floor(x) + (R() < x % 1 ? 1 : 0); }
function dist2(a, b) { return (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2; }
