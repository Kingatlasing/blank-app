// The street: two crossing market streets built from the models copied out of Survive Them.
import * as T from 'three';
import { Z } from './assets.js';
export const HALF = { z: 40, x: 27, road: 8.6, cross: 7.2 };      // where the player may walk
export const CART = { x: -5.6, z: -9.4 };
const solids = [];                                               // {x0,x1,z0,z1,h}
export const GRID = { x0: -42, z0: -64, w: 84, h: 128, cost: null };
const dummy = new T.Object3D();
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export const MODELS = ['bldApartment', 'bldCorner', 'bldCurio', 'bldStore', 'bldTenement', 'vending', 'dumpster', 'crate', 'barrier', 'bags', 'boxes', 'trash', 'bench', 'rust1', 'taxi', 'pole', 'kitchen', 'ftable', 'stool', 'ammobox', 'medkit', 'drum'];

export function buildWorld(scene) {
  const lists = {}; solids.length = 0; seed = 7;
  // Every size comes from the real model box; every model is set down on its own lowest point.
  const put = (name, x, z, { h, w, yaw = 0, y = 0, solid = true, pad = 0 }) => {
    const m = Z.m[name], b = m.box, sx = b.max.x - b.min.x, sy = b.max.y - b.min.y, sz = b.max.z - b.min.z;
    const s = h ? h / sy : w / sx; const cx = (b.min.x + b.max.x) / 2, cz = (b.min.z + b.max.z) / 2, c = Math.cos(yaw), n = Math.sin(yaw);
    dummy.position.set(x - (cx * c + cz * n) * s, y - b.min.y * s, z - (cz * c - cx * n) * s); dummy.rotation.set(0, yaw, 0); dummy.scale.setScalar(s); dummy.updateMatrix();
    (lists[name] ||= []).push(dummy.matrix.clone());
    const ex = (Math.abs(c) * sx + Math.abs(n) * sz) * s / 2 - pad, ez = (Math.abs(n) * sx + Math.abs(c) * sz) * s / 2 - pad;
    if (solid) solids.push({ x0: x - ex, x1: x + ex, z0: z - ez, z1: z + ez, h: y + sy * s });
    return { ex, ez, s, top: y + sy * s };
  };
  const dims = (name, h) => { const b = Z.m[name].box, s = h / (b.max.y - b.min.y); return [(b.max.x - b.min.x) * s, (b.max.z - b.min.z) * s]; };
  const kinds = [['bldCurio', 15], ['bldApartment', 16.5], ['bldTenement', 15.5], ['bldCorner', 16], ['bldStore', 7.5]];
  // side: the wall line; dir: which way the row runs from the junction.
  let k = 0; const signs = [];
  const rowZ = (side, dir, order) => { let z = HALF.cross * dir; for (const i of order) { const [n, h] = kinds[i], [w, d] = dims(n, h); if (Math.abs(z) > 62) break; const cz = z + dir * w / 2; put(n, side * (HALF.road + .15 + d / 2), cz, { h, yaw: side < 0 ? Math.PI / 2 : -Math.PI / 2 }); signs.push({ x: side * HALF.road, z: cz, side, w, h, k: k++ }); z += dir * (w + .05); } };
  rowZ(-1, -1, [0, 4, 1, 2, 3]); rowZ(1, -1, [1, 0, 4, 2, 3]); rowZ(-1, 1, [2, 4, 0, 1, 3]); rowZ(1, 1, [3, 1, 4, 0, 2]);
  const rowX = (side, dir, order) => { let x = HALF.road + 15.5; for (const i of order) { const [n, h] = kinds[i], [w, d] = dims(n, h); put(n, dir * (x + w / 2), side * (HALF.cross + .15 + d / 2), { h, yaw: side < 0 ? 0 : Math.PI }); x += w + .05; } };
  rowX(-1, 1, [2, 0]); rowX(1, 1, [0, 1]); rowX(-1, -1, [3, 1]); rowX(1, -1, [1, 2]);
  for (const [x, z, y] of [[0, -74, 0], [0, 74, Math.PI], [-54, 0, Math.PI / 2], [54, 0, -Math.PI / 2]]) for (const o of [-14, 0, 14]) put(['bldTenement', 'bldApartment', 'bldCorner'][(o + 14) / 14], x + (x ? 0 : o), z + (x ? o : 0), { h: 17, yaw: y, solid: false });

  // Barriers close the player's area; gaps let the zombies squeeze through.
  for (const z of [-HALF.z - .8, HALF.z + .8]) for (const x of [-6.6, -2.2, 2.2, 6.6]) put('barrier', x, z, { w: 2.7 });
  for (const x of [-HALF.x - .8, HALF.x + .8]) for (const z of [-5, -1.6, 1.8, 5.2]) put('barrier', x, z, { w: 2, yaw: Math.PI / 2 });

  // The noodle stand: a field stove full of pots, a counter and stools.
  put('kitchen', CART.x - 1.9, CART.z, { h: 2.3, yaw: Math.PI / 2 });
  const table = put('ftable', CART.x - .2, CART.z, { w: 2.5, yaw: Math.PI / 2 });
  for (const o of [-.8, 0, .8]) put('stool', CART.x + .75, CART.z + o, { h: .72, solid: false });
  const props = [['taxi', 4.9, -19, { w: 4.5, yaw: Math.PI / 2 }], ['rust1', -4.8, 21, { w: 4.4, yaw: -Math.PI / 2 }], ['rust1', 16.5, 4.6, { w: 4.4 }], ['taxi', -18, -4.7, { w: 4.5, yaw: Math.PI }],
    ['vending', 8.05, -11.2, { h: 1.95, yaw: -Math.PI / 2 }], ['vending', 8.05, -12.6, { h: 1.95, yaw: -Math.PI / 2 }], ['vending', -8.05, 13, { h: 1.95, yaw: Math.PI / 2 }],
    ['dumpster', -7.3, -26, { w: 2.4, yaw: Math.PI / 2 }], ['dumpster', 7.3, 27, { w: 2.4, yaw: -Math.PI / 2 }], ['bags', 7.7, 12, { w: 1.3 }], ['bags', -7.7, 33, { w: 1.4 }],
    ['crate', 2.4, 13.5, { w: 1.5 }], ['crate', 2.5, 14.5, { w: 1.5, yaw: Math.PI }], ['crate', -2.8, -30, { w: 1.5, yaw: Math.PI / 2 }], ['boxes', -7.5, -17, { w: 1.5 }], ['boxes', 7.4, -33, { w: 1.6 }], ['boxes', 22, -6.2, { w: 1.5 }],
    ['drum', 3, 30, { h: .95 }], ['drum', 3.8, 30.3, { h: .95 }], ['drum', -13, 6.2, { h: .95 }], ['bench', 7.7, 19.5, { w: 1.9, yaw: -Math.PI / 2 }], ['bench', -7.7, 6.6 + 3.5, { w: 1.9, yaw: Math.PI / 2 }], ['trash', 7.2, 36, { w: 1.7 }], ['trash', -23, 5.9, { w: 1.7 }], ['barrier', 0, 23, { w: 2.6 }], ['barrier', -1, -17.5, { w: 2.6 }]];
  for (const [n, x, z, o] of props) put(n, x, z, o);
  for (const [x, z] of [[-7.2, -13.5], [7.2, -28], [7.2, 9], [-7.2, 28]]) { put('pole', x, z, { h: 8.2, solid: false }); solids.push({ x0: x - .2, x1: x + .2, z0: z - .2, z1: z + .2, h: 8 }); }
  for (const n in lists) { const m = Z.m[n], im = new T.InstancedMesh(m.geo, m.mat, lists[n].length); m.mat.metalness = 0; m.mat.roughness = .82; lists[n].forEach((q, i) => im.setMatrixAt(i, q)); im.castShadow = !/^bld/.test(n) || true; im.receiveShadow = true; im.computeBoundingSphere(); scene.add(im); }

  // Ground
  const flat = (t, w, h, rep, x, z, y, rough, tint) => { const g = new T.PlaneGeometry(w, h).rotateX(-Math.PI / 2), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * w / rep, u.getY(i) * h / rep); const m = new T.Mesh(g, new T.MeshStandardMaterial({ map: Z.tex[t], normalMap: Z.tex[t + 'N'], roughness: rough, color: tint, envMapIntensity: 1.6 })); m.material.onBeforeCompile = q => { // these relief maps keep roughness in blue, so depth is worked out from red and green
      q.fragmentShader = q.fragmentShader.replace('#include <normal_fragment_maps>', T.ShaderChunk.normal_fragment_maps.replace('mapN.xy *= normalScale;', 'mapN.z=sqrt(max(1.-dot(mapN.xy,mapN.xy),.05)); mapN.xy *= normalScale;')); };
    m.position.set(x, y, z); m.receiveShadow = true; if (y) { m.material.polygonOffset = true; m.material.polygonOffsetFactor = -3; m.material.polygonOffsetUnits = -3; } scene.add(m); return m; };
  flat('lot', 160, 160, 6, 0, 0, 0, .44, 0xa2a8b8);
  for (const s of [-1, 1]) for (const d of [-1, 1]) flat('pave', 2.6, 66, 2.6, s * (HALF.road - 1.25), d * (HALF.cross + 33), .03, .55, 0x9a98a0);
  const paint = new T.MeshStandardMaterial({ color: 0xb9b3a2, roughness: .6, transparent: true, opacity: .55, polygonOffset: true, polygonOffsetFactor: -2 });
  const bars = []; for (const d of [-1, 1]) for (let i = -5; i <= 5; i++) bars.push([i * 1.05, d * 8.6]);
  const cw = new T.InstancedMesh(new T.PlaneGeometry(.55, 2.6).rotateX(-Math.PI / 2), paint, bars.length); bars.forEach(([x, z], i) => { dummy.position.set(x, .02, z); dummy.rotation.set(0, 0, 0); dummy.scale.setScalar(1); dummy.updateMatrix(); cw.setMatrixAt(i, dummy.matrix); }); scene.add(cw);

  // Neon shop signs, light bulbs and wires (the only things made here in code: lettering, glows and wires).
  const sm = new T.MeshBasicMaterial({ map: Z.tex.signs, toneMapped: false, side: T.DoubleSide }), uvq = (g, x0, y0, x1, y1) => { const u = g.attributes.uv; for (let i = 0; i < 4; i++) u.setXY(i, u.getX(i) ? x1 : x0, u.getY(i) ? y1 : y0); return g; };
  const glows = [], cols = [0xff4a2e, 0xff2f8e, 0x1fd6c0, 0xffb020], vcols = [0x36e07a, 0xff3b30, 0x35a7ff, 0xffcf33];
  const back = new T.MeshStandardMaterial({ color: 0x15131a, roughness: .6 });
  signs.forEach((s, i) => {
    if (Math.abs(s.z) > 46) return; const h = i % 4, inX = s.x - s.side * .28;
    const g = new T.Mesh(uvq(new T.PlaneGeometry(4.6, 1.15), 0, 1 - (h + 1) / 4, .5, 1 - h / 4), sm); g.rotation.y = -s.side * Math.PI / 2; g.position.set(inX, 4.15, s.z); scene.add(g);
    const p = new T.Mesh(new T.BoxGeometry(.16, 1.2, 4.7), back); p.position.set(inX + s.side * .1, 4.15, s.z); scene.add(p); glows.push([inX - s.side * .4, 4.1, s.z, cols[h], 5]);
    if (s.h > 9) { const v = (i * 3 + 1) % 4, e = s.z + (i % 2 ? 1 : -1) * s.w * .34, q = new T.Mesh(uvq(new T.PlaneGeometry(.95, 3.8), .5 + v / 8, 0, .5 + (v + 1) / 8, 1), sm); q.position.set(s.x - s.side * .72, 7.1, e); scene.add(q); const f = new T.Mesh(new T.BoxGeometry(1, 3.86, .12), back); f.position.copy(q.position); q.position.z += .075; const r = q.clone(); r.rotation.y = Math.PI; r.position.z -= .15; scene.add(f, r); glows.push([q.position.x, 7.1, e, vcols[v], 4]); }
  });
  const wire = [], bulbs = [];
  for (const z of [-34, -26, -18, -10.5, 10.5, 18, 26, 34]) { let last; for (let i = 0; i <= 16; i++) { const t = i / 16, x = (t - .5) * 2 * (HALF.road - .1), y = 6.1 - Math.sin(t * Math.PI) * 1.05; if (last) wire.push(...last, x, y, z); last = [x, y, z]; if (i % 2) bulbs.push([x, y - .12, z, i % 4 === 1 ? 0xff3a24 : 0xffa040]); } }
  for (const x of [-22, -14, 14, 22]) { let last; for (let i = 0; i <= 12; i++) { const t = i / 12, z = (t - .5) * 2 * HALF.cross, y = 5.9 - Math.sin(t * Math.PI) * .9; if (last) wire.push(...last, x, y, z); last = [x, y, z]; if (i % 2) bulbs.push([x, y - .12, z, i % 4 === 1 ? 0xff3a24 : 0xffa040]); } }
  scene.add(new T.LineSegments(new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(wire, 3)), new T.LineBasicMaterial({ color: 0x0b0b0e })));
  scene.add(sprites([...bulbs.map(b => [...b, .75, 1.5]), ...glows.map(g => [...g, .22])]));

  // Lights
  scene.add(new T.HemisphereLight(0x8ea2e0, 0x665260, 2.8));
  const moon = new T.DirectionalLight(0xb4c6ff, 1.9); moon.position.set(-24, 44, 18); moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048); Object.assign(moon.shadow.camera, { left: -48, right: 48, top: 48, bottom: -48, near: 1, far: 110 }); moon.shadow.bias = -.0006; moon.shadow.normalBias = .05; moon.shadow.autoUpdate = false; moon.shadow.needsUpdate = true; scene.add(moon);
  const spots = [[0, 4.6, -10, 0xff8a4a, 40], [0, 4.8, 12, 0xff5a7a, 38], [-3, 4.8, -30, 0x3ad8d0, 42], [3, 4.8, 30, 0xffa040, 48], [18, 4.8, 0, 0xff5a9a, 42], [-18, 4.8, 0, 0x58a8ff, 42]];
  for (const [x, y, z, c, i] of spots) { const l = new T.PointLight(c, i, 24, 1.6); l.position.set(x, y, z); scene.add(l); }
  const stand = new T.PointLight(0xffc27a, 16, 8, 1.8); stand.position.set(CART.x, 2.9, CART.z); scene.add(stand);
  scene.fog = new T.FogExp2(0x24182e, .0125); scene.background = new T.Color(0x141a30);
  const sky = new T.Mesh(new T.SphereGeometry(150, 24, 12), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: { f: { value: scene.fog.color } }, vertexShader: 'varying vec3 d; void main(){ d=normalize(position); vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }', fragmentShader: 'uniform vec3 f; varying vec3 d; float h(vec3 p){ return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5); } void main(){ vec3 n=normalize(d); float y=max(n.y,0.); vec3 c=mix(f,vec3(.0025,.004,.016),smoothstep(.12,.62,y)); vec3 q=n*170.,k=floor(q); float s=step(.9985,h(k))*smoothstep(.2,.5,y)*smoothstep(.5,.1,length(fract(q)-.5)); c+=s*.5; gl_FragColor=vec4(c,1.); #include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'.replace(' #include', '\n#include') })); sky.renderOrder = -5; sky.frustumCulled = false; scene.add(sky);
  buildGrid(); return { table, solids, lists };
}
// Soft light glows, all in one draw call. Each entry: x, y, z, colour, size, strength.
export function sprites(list) {
  const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const p = new Float32Array(list.length * 4), c = new Float32Array(list.length * 3), q = new T.Color(); list.forEach((b, i) => { p.set([b[0], b[1], b[2], b[4]], i * 4); q.set(b[3]).multiplyScalar(b[5]).toArray(c, i * 3); });
  g.setAttribute('iP', new T.InstancedBufferAttribute(p, 4)); g.setAttribute('iC', new T.InstancedBufferAttribute(c, 3));
  const m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'attribute vec4 iP; attribute vec3 iC; varying vec2 u; varying vec3 c; void main(){ u=position.xy*2.; c=iC; vec4 v=viewMatrix*vec4(iP.xyz,1.); c*=exp(-length(v.xyz)*.012); v.xy+=position.xy*iP.w; gl_Position=projectionMatrix*v; }', fragmentShader: 'varying vec2 u; varying vec3 c; void main(){ float d=length(u); if(d>1.)discard; float h=pow(1.-d,2.6)*.55+smoothstep(.2,.1,d)*.9*step(1.,max(c.r,max(c.g,c.b))); gl_FragColor=vec4(c*h,1.); }' }));
  m.frustumCulled = false; m.renderOrder = 4; return m;
}
export { solids };

// ---- walking: a cost grid the zombies follow, rebuilt a few times a second from where the player stands ----
let block; const flow = new Int16Array(GRID.w * GRID.h), queue = new Int32Array(GRID.w * GRID.h);
const cell = (x, z) => { const i = Math.floor(x - GRID.x0), j = Math.floor(z - GRID.z0); return i < 0 || j < 0 || i >= GRID.w || j >= GRID.h ? -1 : j * GRID.w + i; };
function buildGrid() {
  block = new Uint8Array(GRID.w * GRID.h);
  for (let j = 0; j < GRID.h; j++) for (let i = 0; i < GRID.w; i++) { const x = GRID.x0 + i + .5, z = GRID.z0 + j + .5; if (solids.some(s => x > s.x0 - .3 && x < s.x1 + .3 && z > s.z0 - .3 && z < s.z1 + .3) || (Math.abs(x) > HALF.road && Math.abs(z) > HALF.cross)) block[j * GRID.w + i] = 1; }
}
export function updateFlow(x, z) {
  flow.fill(-1); let a = 0, b = 0; const s = cell(x, z); if (s < 0) return; flow[s] = 0; queue[b++] = s;
  while (a < b) { const c = queue[a++], i = c % GRID.w, d = flow[c] + 1; for (const n of [i > 0 ? c - 1 : -1, i < GRID.w - 1 ? c + 1 : -1, c - GRID.w, c + GRID.w]) if (n >= 0 && n < flow.length && flow[n] < 0 && !block[n]) { flow[n] = d; queue[b++] = n; } }
}
export const reachable = (x, z) => { const c = cell(x, z); return c >= 0 && flow[c] > 0; };
export function steer(x, z, out) {
  const c = cell(x, z); if (c < 0) return false; let best = flow[c] < 0 ? 1e9 : flow[c], bx = 0, bz = 0, i0 = c % GRID.w, j0 = (c / GRID.w) | 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const ii = i0 + i, jj = j0 + j; if (ii < 0 || jj < 0 || ii >= GRID.w || jj >= GRID.h) continue; const n = jj * GRID.w + ii, f = flow[n]; if (f < 0 || (i && j && (block[j0 * GRID.w + ii] || block[jj * GRID.w + i0]))) continue; const v = f + (i && j ? .4 : 0); if (v < best) { best = v; bx = GRID.x0 + ii + .5 - x; bz = GRID.z0 + jj + .5 - z; } }
  const n = Math.hypot(bx, bz); if (!n) return false; out.x = bx / n; out.z = bz / n; return true;
}
export function clearLine(x0, z0, x1, z1) { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) * 2); for (let i = 1; i < n; i++) { const c = cell(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n); if (c < 0 || block[c]) return false; } return true; }
// Pushes a round body out of every solid it touches.
export function collide(p, r) { for (let k = 0; k < 2; k++) for (const s of solids) { const nx = Math.max(s.x0, Math.min(p.x, s.x1)), nz = Math.max(s.z0, Math.min(p.z, s.z1)), dx = p.x - nx, dz = p.z - nz, d = dx * dx + dz * dz; if (d >= r * r) continue; if (d > 1e-8) { const q = Math.sqrt(d); p.x = nx + dx / q * r; p.z = nz + dz / q * r; } else { const a = p.x - s.x0, b = s.x1 - p.x, c = p.z - s.z0, e = s.z1 - p.z, m = Math.min(a, b, c, e); if (m === a) p.x = s.x0 - r; else if (m === b) p.x = s.x1 + r; else if (m === c) p.z = s.z0 - r; else p.z = s.z1 + r; } } }
// Distance along a ray to the first wall, prop or the ground.
export function rayWorld(o, d, max) { let t = max; if (d.y < 0) t = Math.min(t, -o.y / d.y); for (const s of solids) { let a = 0, b = t; const f = (p, v, lo, hi) => { if (Math.abs(v) < 1e-7) { if (p < lo || p > hi) b = -1; return; } let q = (lo - p) / v, w = (hi - p) / v; if (q > w) [q, w] = [w, q]; a = Math.max(a, q); b = Math.min(b, w); }; f(o.x, d.x, s.x0, s.x1); f(o.z, d.z, s.z0, s.z1); f(o.y, d.y, 0, s.h); if (a < b && a > 0) t = Math.min(t, a); } return t; }
