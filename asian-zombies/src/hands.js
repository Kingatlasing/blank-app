// What the player holds: a bowl of bullets on the left, chopsticks on the right.
import * as T from 'three';
import { Z } from './assets.js';
const V = (x, y, z) => new T.Vector3(x, y, z), ease = t => t * t * (3 - 2 * t), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const REACH = .178, MAX = 56;
const POSE = { // where the fingers are, and which way the sticks point
  ready: { g: V(.212, -.092, -.50), d: V(-.93, .30, -.22) },
  flick: { g: V(.170, -.055, -.60), d: V(-.42, .16, -.90) },
  over: { g: V(.075, .035, -.47), d: V(-.70, -.55, -.45) },
  dip: { g: V(-.005, -.022, -.47), d: V(-.72, -.62, -.32) },
};
export class Hands {
  constructor(env) {
    this.scene = new T.Scene(); this.scene.environment = env; this.scene.environmentIntensity = .55; this.cam = new T.PerspectiveCamera(52, 1, .02, 10);
    this.scene.add(new T.HemisphereLight(0xaebcf0, 0x5a3a30, .95)); const k = new T.DirectionalLight(0xffd0a0, 1.7); k.position.set(-.6, 1.2, .8); this.scene.add(k); const r = new T.DirectionalLight(0xff5a6a, .9); r.position.set(1, .3, -.6); this.scene.add(r);
    this.root = new T.Group(); this.scene.add(this.root);
    const mk = (n, rough, metal = 0) => { const m = Z.m[n].mat; m.roughness = rough; m.metalness = metal; return new T.Mesh(Z.m[n].geo, m); };
    this.bowl = new T.Group(); const b = mk('bowl', .28); b.scale.setScalar(.152); b.rotation.y = 2.5; this.bowl.add(b); this.root.add(this.bowl);
    const bm = Z.m.bullet.mat; bm.metalness = .55; bm.roughness = .32;
    this.heap = new T.InstancedMesh(Z.m.bullet.geo, bm, MAX); this.heap.frustumCulled = false; this.bowl.add(this.heap); this.pile();
    this.sticks = new T.Group(); this.root.add(this.sticks); this.pair = this.split();
    this.held = new T.Mesh(Z.m.bullet.geo, bm); this.held.scale.setScalar(.034); this.root.add(this.held);
    this.hand = mk('hand', .68); this.stretch(); this.hand.scale.setScalar(.128); this.root.add(this.hand);
    this.t = 1; this.T = .6; this.state = 'ready'; this.loaded = true; this.drop = 0; this.sway = new T.Vector2(); this.bob = 0; this.g = V(0, 0, 0); this.d = V(0, 0, 0); this.shown = -1; this.wobble = 0;
  }
  // Lengthens the forearm so its cut end always stays off screen.
  stretch() { const g = Z.m.hand.geo; if (g.userData.long) return; g.userData.long = 1; const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); if (y > -.35) continue; const e = (y + .35) * 3.2; p.setX(i, p.getX(i) - e * .34); p.setY(i, y + e); } p.needsUpdate = true; g.computeBoundingSphere(); }
  // The model is one mesh with two sticks; cut it down the middle so they can open and pinch.
  split() {
    const src = Z.m.chopsticks, g = src.geo, p = g.attributes.position, ix = g.index.array, L = [], R = [];
    for (let i = 0; i < ix.length; i += 3) (p.getX(ix[i]) + p.getX(ix[i + 1]) + p.getX(ix[i + 2]) < 0 ? L : R).push(ix[i], ix[i + 1], ix[i + 2]);
    src.mat.roughness = .5; src.mat.metalness = 0;
    return [L, R].map((q, i) => { const h = g.clone(); h.setIndex(q); const m = new T.Mesh(h, src.mat), o = new T.Group(); m.scale.set(.10, .132, .11); m.position.y = REACH - .132; m.position.x = (i ? -1 : 1) * .0025; o.add(m); this.sticks.add(o); return o; });
  }
  pile() {
    const o = new T.Object3D(); let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; const list = [];
    for (let i = 0; i < MAX; i++) { const f = Math.sqrt((i + .5) / MAX), a = i * 2.39996; list.push([Math.cos(a) * f * .098, Math.sin(a) * f * .098, f, r(), r()]); }
    // Outer bullets first, so the heap is eaten from the top down.
    list.sort((a, b) => b[2] - a[2]).forEach(([x, z, f, q, w], i) => { o.position.set(x, .054 + (1 - f) * .078 + q * .008, z); o.rotation.set((q - .5) * 1.5 + z * 5, w * 6.3, (w - .5) * 1.5 - x * 5); o.scale.setScalar(.033); o.updateMatrix(); this.heap.setMatrixAt(i, o.matrix); });
    this.heap.instanceMatrix.needsUpdate = true;
  }
  setAmmo(n, cap) { const k = n <= 0 ? 0 : clamp(Math.ceil(n / cap * MAX), 1, MAX); if (k !== this.shown) { this.shown = k; this.heap.count = k; this.heap.visible = k > 0; } }
  get canThrow() { return this.loaded && this.state === 'ready' && this.t >= .9; }
  throwIt(T) { this.state = 'cycle'; this.t = 0; this.T = T; this.loaded = false; }
  fetch(T) { this.state = 'cycle'; this.t = .14; this.T = T; }
  refill() { this.state = 'refill'; this.t = 0; this.T = .95; }
  // events: 'pick' when the sticks close on a bullet, 'full' when the bowl comes back up
  update(dt, { more, look, speed, ground, aspect }, on) {
    const p = this.t; this.t = Math.min(1, this.t + dt / this.T); let pose = POSE.ready, from = POSE.ready, k = 1, open = 0; this.drop = 0;
    if (this.state === 'cycle') {
      const t = this.t; const seg = (a, b) => ease(clamp((t - a) / (b - a), 0, 1));
      if (t < .13) { from = POSE.ready; pose = POSE.flick; k = seg(0, .09); open = k; }
      else if (t < .36) { from = POSE.flick; pose = POSE.over; k = seg(.13, .36); open = 1; }
      else if (!more && !this.loaded) { from = pose = POSE.over; if (t >= 1) this.state = 'empty'; open = 1; }
      else if (t < .5) { from = POSE.over; pose = POSE.dip; k = seg(.36, .5); open = 1 - k; }
      else { if (!this.loaded) { this.loaded = true; on('pick'); } from = POSE.dip; pose = POSE.ready; k = seg(.54, 1); if (t >= 1) this.state = 'ready'; }
    } else if (this.state === 'refill') {
      this.drop = Math.sin(Math.PI * clamp(this.t * 1.05, 0, 1)); if (p < .5 && this.t >= .5) on('full'); if (this.t >= 1) { if (this.loaded) this.state = 'ready'; else this.fetch(this.nextT || .6); }
      if (!this.loaded) { from = pose = POSE.over; open = 1; }
    } else if (this.state === 'empty') { from = pose = POSE.over; open = 1; if (more) this.fetch(this.nextT || .6); }
    this.g.lerpVectors(from.g, pose.g, k); this.d.lerpVectors(from.d, pose.d, k).normalize();
    // The hand swings on an arc instead of a straight line.
    if (this.state === 'cycle' && this.t > .5) this.g.y += Math.sin(k * Math.PI) * .03;
    // The forearm comes in from the lower right while the sticks point where they need to; the wrist splits the difference.
    this.w = .62 + .38 * clamp((aspect - .45) / 1.0, 0, 1); this.g.x *= this.w;
    const d = this.d, A = V(.50, -.62, .60).normalize(), z = V(0, 0, 0).crossVectors(d, A).negate().normalize(), u = V(0, 0, 0).crossVectors(z, A);
    const m = new T.Matrix4().makeBasis(A.clone().multiplyScalar(.33).addScaledVector(u, .944), A.clone().multiplyScalar(-.944).addScaledVector(u, .33), z), q1 = new T.Quaternion().setFromRotationMatrix(m);
    const q0 = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(d, V(0, 0, 0).crossVectors(z, d), z)); this.hand.quaternion.copy(q1.slerp(q0, .3));
    this.hand.position.copy(V(-.02, .60, .10).multiplyScalar(-.128).applyQuaternion(this.hand.quaternion)).add(this.g);
    this.sticks.position.copy(this.g); this.sticks.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(V(0, 0, 0).crossVectors(d, z), d, z));
    this.pair[0].rotation.z = .012 + open * .075; this.pair[1].rotation.z = -.012 - open * .075;
    this.held.visible = this.loaded; if (this.loaded) { this.held.position.copy(this.g).addScaledVector(this.d, REACH - .012); this.held.rotation.set(.12, 0, (this.state === 'cycle' ? (1 - k) * .9 : 0) - .08); }
    // Bowl, walking bob and look sway
    this.bob += dt * speed * 1.75; const w = Math.min(speed / 6, 1) * (ground ? 1 : .2); this.sway.lerp(look, 1 - Math.exp(-dt * 9));
    this.bowl.position.set(-.205 * this.w, -.214 - this.drop * .34, -.53); this.bowl.rotation.set(.42 + this.drop * .5, 0, -.05);
    const narrow = clamp((aspect - .45) / 1.0, 0, 1); this.root.scale.setScalar(1); this.root.position.set(this.sway.x * .5 + Math.cos(this.bob) * .006 * w, -Math.abs(Math.sin(this.bob)) * .010 * w + this.sway.y * .5, 0);
    this.cam.aspect = aspect; this.cam.fov = 74 - narrow * 24; this.cam.updateProjectionMatrix(); this.root.position.z = -(1 - narrow) * .14; this.root.position.y -= (1 - narrow) * .05;
  }
  tip(cam, out) { const p = this.g.clone().addScaledVector(this.d, REACH).add(this.root.position); return out.copy(p).applyMatrix4(cam.matrixWorld); }
}
