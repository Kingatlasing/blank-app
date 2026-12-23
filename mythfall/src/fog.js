// Fog of war, worked out separately for each player. Ground nobody has explored is black; ground you explored
// but can't see right now is dimmed; ground near your units and buildings is clear. Only what you can see shows.
import * as THREE from 'three';
import { BUILDS } from './data.js';
import { defs } from './assets.js';
const M = 40; // black border around the map, in tiles
// The fog darkens the world's own materials by where each pixel sits on the map, so trees, buildings and ground all go dark together.
export const FOW = { fowTex: { value: null }, fowRect: { value: new THREE.Vector4(0, 0, 1, 1) }, fowOn: { value: 0 } };
const patched = new WeakSet();
export function fogMaterial(m) {
  if (!m || patched.has(m) || !(m.isMeshStandardMaterial || m.isMeshLambertMaterial || m.isMeshPhongMaterial)) return; patched.add(m);
  const prev = m.onBeforeCompile; m.onBeforeCompile = (sh, r) => { prev && prev.call(m, sh, r); Object.assign(sh.uniforms, FOW);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vFowW;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 fp = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nfp = instanceMatrix * fp;\n#endif\nvFowW = (modelMatrix * fp).xz; }');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vFowW; uniform sampler2D fowTex; uniform vec4 fowRect; uniform float fowOn;').replace('#include <dithering_fragment>', 'if (fowOn > 0.5) { float fw = texture2D(fowTex, (vFowW - fowRect.xy) / fowRect.zw).a; gl_FragColor.rgb *= 1.0 - fw * 0.93; }\n#include <dithering_fragment>'); };
  const key = m.customProgramCacheKey ? m.customProgramCacheKey.bind(m) : () => ''; m.customProgramCacheKey = () => key() + '|fow'; m.needsUpdate = true;
}
export function fogScene(root) { root.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) fogMaterial(m); }); }
export class Fog {
  constructor(W, team) {
    this.W = W; this.team = team; this.gw = W.W + M * 2; this.gh = W.H + M * 2;
    this.vis = new Uint8Array(this.gw * this.gh); this.exp = new Uint8Array(this.gw * this.gh);
    this.alpha = new Float32Array(this.gw * this.gh).fill(255); this.data = new Uint8Array(this.gw * this.gh * 4);
    this.tex = new THREE.DataTexture(this.data, this.gw, this.gh, THREE.RGBAFormat); this.tex.magFilter = this.tex.minFilter = THREE.LinearFilter; this.tex.flipY = false;
    for (let i = 0; i < this.gw * this.gh; i++) this.data[i * 4 + 3] = 255;
    FOW.fowTex.value = this.tex; FOW.fowRect.value.set(-M, -M, this.gw, this.gh); FOW.fowOn.value = 1;
    const h = W.teams[team].home; this.stamp(h.x, h.z, 16, true); // you start knowing only the ground around your town
    for (const s of W.shrines) this.stamp(s.x, s.z, 4.5, true); // shrines are known from the start
    for (const b of W.builds) if (!b.dead && b.kind === 'temple' && b.team !== team && b.team >= 0 && b.team < 2) this.stamp(b.x, b.z, (BUILDS.temple?.r || 3) + 1, true); // and where each enemy town stands, the temple only: their units stay hidden until you get there
    this.t = 0; this.update(0, true);
  }
  off() { FOW.fowOn.value = 0;
  }
  idx(x, z) { const i = Math.floor(x) + M, j = Math.floor(z) + M; return i < 0 || j < 0 || i >= this.gw || j >= this.gh ? -1 : i + j * this.gw; }
  isVis(x, z) { const i = this.idx(x, z); return i >= 0 && this.vis[i] === 1; }
  isExp(x, z) { const i = this.idx(x, z); return i >= 0 && this.exp[i] === 1; }
  stamp(x, z, r, expOnly = false) {
    const r2 = r * r; for (let j = Math.max(0, Math.floor(z - r) + M); j <= Math.min(this.gh - 1, Math.ceil(z + r) + M); j++) for (let i = Math.max(0, Math.floor(x - r) + M); i <= Math.min(this.gw - 1, Math.ceil(x + r) + M); i++) {
      const dx = i - M + 0.5 - x, dz = j - M + 0.5 - z; if (dx * dx + dz * dz > r2) continue; const k = i + j * this.gw; this.exp[k] = 1; if (!expOnly) this.vis[k] = 1;
    }
  }
  sight(u) { const d = defs[u.kind] || {}; return (d.sight || (u.champ ? 13 : d.cls === 'villager' ? 8 : d.cls === 'titan' ? 14 : 10)) * (this.W.sightMul?.() || 1); }
  update(dt, force = false) {
    this.t -= dt; if (this.t > 0 && !force) return; this.t = 0.2; const W = this.W, me = this.team;
    this.vis.fill(0);
    for (const u of W.units) if (!u.dead && u.team === me && !u.inside) this.stamp(u.x, u.z, this.sight(u));
    for (const b of W.builds) if (!b.dead && b.team === me) this.stamp(b.x, b.z, (BUILDS[b.kind]?.r || 2) + (!b.done ? 1.5 : b.kind === 'temple' ? 5 : b.kind === 'tower' || b.kind === 'archer' ? 5 : 3)); // buildings only uncover a small area right around them
    for (const s of W.shrines) if (s.own === me) this.stamp(s.x, s.z, 7);
    this.dirty = true;
  }
  // ease the overlay toward what you can see, so the edge of the fog moves smoothly
  draw(dt) {
    const k = Math.min(1, dt * 6), a = this.alpha, d = this.data; let changed = false;
    for (let i = 0; i < a.length; i++) { const want = this.vis[i] ? 0 : this.exp[i] ? 150 : 255; if (a[i] !== want) { a[i] += (want - a[i]) * k; if (Math.abs(a[i] - want) < 2) a[i] = want; changed = true; d[i * 4 + 3] = a[i] | 0; } }
    if (changed || this.dirty) { this.tex.needsUpdate = true; this.dirty = false; }
  }
}
