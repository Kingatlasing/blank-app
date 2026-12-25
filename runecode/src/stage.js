// One renderer shared by every lesson: sky, light, shadows, a camera you can pan, pinch-zoom and twist.
import * as THREE from 'three';
import { Thing } from './assets.js';

export class Stage {
  constructor(host) {
    this.host = host;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace; this.renderer.toneMapping = THREE.ACESFilmicToneMapping; this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true; this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.canvas = this.renderer.domElement; this.canvas.className = 'stage'; host.appendChild(this.canvas);
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 400);
    this.cam = { target: new THREE.Vector3(), dist: 12, yaw: 0.6, pitch: 0.9, minD: 4, maxD: 40, mode: 'orbit' };
    this.camGoal = null; this.things = []; this.updaters = new Set(); this.quality = { dpr: Math.min(window.devicePixelRatio || 1, 3), auto: true, slow: 0 };
    this.newScene('meadow');
    this.clock = new THREE.Clock(); this.running = true; this.visible = true;
    this.raycaster = new THREE.Raycaster(); this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.input = null; // games can take over touches: { down(p), move(p), up(p) } with p = {x,y,nx,ny,world}
    this.bindTouch(); new ResizeObserver(() => this.resize()).observe(host); this.resize();
    const loop = () => { requestAnimationFrame(loop); this.frame(); }; requestAnimationFrame(loop);
  }
  newScene(theme = 'meadow') {
    if (this.scene) for (const t of this.things) t.dispose();
    this.things = []; this.updaters.clear();
    const T = THEMES[theme] || THEMES.meadow; this.theme = theme;
    const s = new THREE.Scene(); s.background = new THREE.Color(T.sky); s.fog = new THREE.Fog(T.sky, T.fog[0], T.fog[1]);
    const hemi = new THREE.HemisphereLight(T.skyLight, T.groundLight, T.hemi); s.add(hemi);
    const sun = new THREE.DirectionalLight(T.sun, T.sunI); sun.position.set(8, 14, 6); sun.castShadow = true;
    const sc = sun.shadow.camera; sc.left = sc.bottom = -14; sc.right = sc.top = 14; sc.near = 1; sc.far = 50; sun.shadow.mapSize.set(1536, 1536); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
    s.add(sun); s.add(sun.target); this.sun = sun;
    const ground = new THREE.Mesh(new THREE.CircleGeometry(160, 48), new THREE.MeshStandardMaterial({ color: T.ground, roughness: 1 }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.02; ground.receiveShadow = true; s.add(ground); this.ground = ground;
    this.scene = s; return s;
  }
  setSky(theme) { const T = THEMES[theme]; if (!T) return false; this.scene.background.set(T.sky); this.scene.fog.color.set(T.sky); this.ground.material.color.set(T.ground); this.sun.color.set(T.sun); this.sun.intensity = T.sunI; return true; }
  add(kind, x = 0, z = 0, opt = {}) {
    const t = new Thing(kind); t.root.position.set(x, opt.y || 0, z); if (opt.rot != null) t.root.rotation.y = opt.rot; if (opt.scale) t.root.scale.setScalar(opt.scale);
    this.scene.add(t.root); if (!opt.static) this.things.push(t); else t.static = true;
    return t;
  }
  remove(t) { const i = this.things.indexOf(t); if (i >= 0) this.things.splice(i, 1); t.dispose(); }
  // scatter trees, bushes and rocks around an area so lessons sit in a living place
  decorate(cx, cz, rIn, rOut, n, kinds, seed = 7, y = 0) {
    let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) { const a = rnd() * Math.PI * 2, r = rIn + rnd() * (rOut - rIn); const k = kinds[(rnd() * kinds.length) | 0]; this.add(k, cx + Math.cos(a) * r, cz + Math.sin(a) * r, { y, rot: rnd() * 6.28, scale: 0.8 + rnd() * 0.5, static: true }); }
  }
  frameOn(cx, cz, size, opts = {}) {
    this.resize(); const fov = this.camera.fov * Math.PI / 180, aspect = this.w / this.h; const fitH = size / 2 / Math.tan(fov / 2); const fit = Math.max(fitH, fitH / Math.min(1, aspect)) * 0.9;
    this.camGoal = { target: new THREE.Vector3(cx, opts.y || 0, cz), dist: THREE.MathUtils.clamp(opts.dist || fit + 1.5, this.cam.minD, this.cam.maxD), yaw: opts.yaw ?? 0.55, pitch: opts.pitch ?? 0.92 };
    if (opts.instant) { Object.assign(this.cam, { dist: this.camGoal.dist, yaw: this.camGoal.yaw, pitch: this.camGoal.pitch }); this.cam.target.copy(this.camGoal.target); this.camGoal = null; }
    this.sun.position.set(cx + 8, 14, cz + 6); this.sun.target.position.set(cx, 0, cz);
  }
  resize() { const r = this.host.getBoundingClientRect(); this.w = Math.max(1, r.width); this.h = Math.max(1, r.height); this.renderer.setPixelRatio(this.quality.dpr); this.renderer.setSize(this.w, this.h, false); this.camera.aspect = this.w / this.h; this.camera.updateProjectionMatrix(); }
  frame() {
    const dt = Math.min(0.05, this.clock.getDelta()); if (!this.visible || this.w < 2) return;
    // auto quality: stays sharp, only steps down a little while frames are slow
    if (this.quality.auto) { if (dt > 0.034) this.quality.slow++; else this.quality.slow = Math.max(0, this.quality.slow - 0.5); const top = Math.min(window.devicePixelRatio || 1, 3), floor = Math.min(top, 2);
      if (this.quality.slow > 90 && this.quality.dpr > floor) { this.quality.dpr = Math.max(floor, this.quality.dpr - 0.25); this.quality.slow = 0; this.resize(); } }
    for (const u of [...this.updaters]) { try { u(dt); } catch (e) { console.error(e); this.updaters.delete(u); if (this.onError) this.onError(e); } }
    for (const t of this.things) t.update(dt);
    const c = this.cam; if (this.camGoal) { const g = this.camGoal, k = 1 - Math.exp(-dt * 5); c.target.lerp(g.target, k); c.dist += (g.dist - c.dist) * k; c.yaw += (g.yaw - c.yaw) * k; c.pitch += (g.pitch - c.pitch) * k; if (Math.abs(g.dist - c.dist) < 0.01 && c.target.distanceTo(g.target) < 0.01) this.camGoal = null; }
    const cp = Math.cos(c.pitch); this.camera.position.set(c.target.x + Math.sin(c.yaw) * cp * c.dist, c.target.y + Math.sin(c.pitch) * c.dist, c.target.z + Math.cos(c.yaw) * cp * c.dist); this.camera.lookAt(c.target);
    this.renderer.render(this.scene, this.camera);
  }
  toWorld(clientX, clientY) { const r = this.canvas.getBoundingClientRect(); const v = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1); this.raycaster.setFromCamera(v, this.camera); const p = new THREE.Vector3(); return this.raycaster.ray.intersectPlane(this.groundPlane, p) ? p : null; }
  pickThing(clientX, clientY, list) { const r = this.canvas.getBoundingClientRect(); const v = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1); this.raycaster.setFromCamera(v, this.camera); const hits = this.raycaster.intersectObjects(list.map(t => t.root), true); if (!hits.length) return null; let o = hits[0].object; while (o) { const t = list.find(t => t.root === o); if (t) return t; o = o.parent; } return null; }
  // touch: one finger pans (or goes to the game), two fingers pinch to zoom and twist to turn, only while pinching
  bindTouch() {
    const el = this.canvas; const pts = new Map(); let pinch = null, pan = null;
    const P = e => ({ x: e.clientX, y: e.clientY, world: this.toWorld(e.clientX, e.clientY), id: e.pointerId });
    el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 2) { pan = null; if (this.input && this.input.cancel) this.input.cancel(); const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), ang: Math.atan2(b.y - a.y, b.x - a.x), dist: this.cam.dist, yaw: this.cam.yaw }; return; }
      if (this.input) { this.input.down && this.input.down(P(e)); return; }
      if (this.cam.mode === 'orbit') pan = { x: e.clientX, y: e.clientY, t: this.cam.target.clone(), right: e.button === 2 }; });
    el.addEventListener('pointermove', e => { if (!pts.has(e.pointerId)) { if (this.input && this.input.hover) this.input.hover(P(e)); return; } pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch && pts.size >= 2) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y), ang = Math.atan2(b.y - a.y, b.x - a.x); this.camGoal = null;
        this.cam.dist = THREE.MathUtils.clamp(pinch.dist * pinch.d / Math.max(20, d), this.cam.minD, this.cam.maxD);
        if (this.cam.mode === 'orbit') { let da = ang - pinch.ang; da = Math.atan2(Math.sin(da), Math.cos(da)); if (Math.abs(da) > 0.06) this.cam.yaw = pinch.yaw - (da - Math.sign(da) * 0.06); } return; }
      if (this.input) { this.input.move && this.input.move(P(e)); return; }
      if (pan) { this.camGoal = null; if (pan.right) { this.cam.yaw -= e.movementX * 0.01; this.cam.pitch = THREE.MathUtils.clamp(this.cam.pitch + e.movementY * 0.01, 0.35, 1.45); return; }
        const k = this.cam.dist / this.h * 1.1; const dx = (e.clientX - pan.x) * k, dy = (e.clientY - pan.y) * k; const s = Math.sin(this.cam.yaw), c = Math.cos(this.cam.yaw);
        this.cam.target.set(pan.t.x - dx * c - dy * s, pan.t.y, pan.t.z + dx * s - dy * c); } });
    const end = e => { const had = pts.has(e.pointerId); pts.delete(e.pointerId); if (pts.size < 2) pinch = null; if (pts.size === 0) pan = null;
      // lifting one finger of a pinch never leaves the camera stuck: the other finger starts fresh
      if (pts.size === 1 && had && !this.input && this.cam.mode === 'orbit') { const [p] = [...pts.values()]; pan = { x: p.x, y: p.y, t: this.cam.target.clone() }; }
      if (had && this.input && this.input.up && pts.size === 0) this.input.up(P(e)); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('lostpointercapture', end);
    el.addEventListener('contextmenu', e => e.preventDefault());
    el.addEventListener('wheel', e => { e.preventDefault(); this.camGoal = null; this.cam.dist = THREE.MathUtils.clamp(this.cam.dist * (1 + Math.sign(e.deltaY) * 0.1), this.cam.minD, this.cam.maxD); }, { passive: false });
  }
  zoom(f) { this.camGoal = null; this.cam.dist = THREE.MathUtils.clamp(this.cam.dist * f, this.cam.minD, this.cam.maxD); }
}

export const THEMES = {
  meadow: { sky: 0x9fd4f5, fog: [30, 90], skyLight: 0xdff2ff, groundLight: 0x4a6a2a, hemi: 1.15, sun: 0xfff1d6, sunI: 2.2, ground: 0x6aa84a },
  dungeon: { sky: 0x231c33, fog: [18, 55], skyLight: 0xb0a0e0, groundLight: 0x4a3a2a, hemi: 1.35, sun: 0xffd2a0, sunI: 2.5, ground: 0x2c2620 },
  desert: { sky: 0xf2d6a2, fog: [30, 95], skyLight: 0xfff3dd, groundLight: 0x8a6a3a, hemi: 1.1, sun: 0xffe2b0, sunI: 2.4, ground: 0xd8b878 },
  night: { sky: 0x182447, fog: [26, 80], skyLight: 0x9ab0f0, groundLight: 0x2a3a2a, hemi: 1.2, sun: 0xcad6ff, sunI: 2.0, ground: 0x34503a },
  sunset: { sky: 0xf39a6b, fog: [28, 90], skyLight: 0xffd0b0, groundLight: 0x5a3a2a, hemi: 1.0, sun: 0xffb07a, sunI: 2.1, ground: 0x7a8a4a },
  snow: { sky: 0xcfe3f2, fog: [26, 85], skyLight: 0xffffff, groundLight: 0x8aa0b8, hemi: 1.2, sun: 0xfff6ea, sunI: 2.0, ground: 0xe8f0f6 },
  arcade: { sky: 0x22183a, fog: [30, 90], skyLight: 0xb0a0ff, groundLight: 0x302040, hemi: 1.0, sun: 0xfff0e0, sunI: 2.0, ground: 0x3a3352 },
};
