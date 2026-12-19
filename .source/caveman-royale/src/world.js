// Island terrain, water, sky, resource nodes (instanced), colliders and the lava/gas zone visuals.
import * as THREE from 'three';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { assets } from './assets.js';
import { MATCH, NODE_HP, PICKUPS } from './config.js';
import { BIOMES } from './biomes.js';

const noise = new ImprovedNoise();
let SEED = 0, T = BIOMES.meadow.terrain;
export function setSeed(s, biome = 'meadow') { SEED = s; T = (BIOMES[biome] || BIOMES.meadow).terrain; }

export function rawHeight(x, z) {
  const r = Math.hypot(x, z) / MATCH.islandRadius;
  const o = SEED * 13.37;
  let n = 0, amp = 1, f = 1 / 140;
  for (let i = 0; i < 5; i++) { n += noise.noise(x * f + o, z * f - o, 0.5 + i * 7) * amp; amp *= 0.5; f *= 2; }
  const hills = Math.max(0, noise.noise(x / 90 + o, z / 90, 3.3)) * T.hills;
  let h = T.base + n * T.rough + hills;
  if (T.dunes) h += Math.sin(x * 0.045 + noise.noise(x / 60, z / 60, 5) * 3) * T.dunes + Math.sin(z * 0.03 + x * 0.01) * T.dunes * 0.6;
  if (T.cone) { const k = Math.max(0, 1 - r / 0.4); h += Math.pow(k, 1.6) * T.cone; if (r < 0.075) h -= (1 - r / 0.075) * 22; }
  const shore = THREE.MathUtils.smoothstep(r, 0.72, 1.0);
  h = h * (1 - shore) + (-6) * shore;
  // gentle beach shelf
  if (h > -1 && h < 2.2) h = h * 0.7 + 0.4;
  return h;
}

export class World {
  constructor(scene, biome = 'meadow') {
    this.scene = scene; this.biomeId = biome; this.biome = BIOMES[biome] || BIOMES.meadow;
    this.size = MATCH.worldSize;
    this.seg = 225;
    this.nodes = []; // harvestable & pickup nodes
    this.grid = new Map(); // spatial hash for nodes (cell 8m)
    this.zone = { cx: 0, cz: 0, r: 420, lavaR: 470 };
    this.time = 0;
  }

  build(rng) {
    this.rng = rng;
    this.buildTerrain();
    this.buildWater();
    this.buildSky();
    this.buildZoneVisuals();
    this.scatter();
  }

  // ---------- terrain ----------
  buildTerrain() {
    const { size, seg } = this;
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    this.heights = new Float32Array((seg + 1) * (seg + 1));
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = rawHeight(x, z);
      pos.setY(i, h);
      this.heights[i] = h;
    }
    geo.computeVertexNormals();
    const nrm = geo.attributes.normal;
    for (let i = 0; i < pos.count; i++) {
      const h = pos.getY(i), slope = 1 - nrm.getY(i);
      const C = this.biome.colors;
      const pick = h < 1.6 ? C.sand : slope > 0.28 ? C.rock : h > 34 ? C.high : C.grass;
      const v = noise.noise(pos.getX(i) * 0.05, pos.getZ(i) * 0.05, 9) * 0.06 * Math.min(1, pick[1] * 3);
      c.setRGB(pick[0] + v, pick[1] + v * (pick === C.grass ? 1.5 : 1), pick[2] + v);
      colors.set([c.r, c.g, c.b], i * 3);
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0 });
    // Lava creeps across the ground outside lavaR; drawn in the terrain shader.
    this.lavaUniforms = { uZone: { value: new THREE.Vector3(0, 0, 9999) }, uTime: { value: 0 } };
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uZone = this.lavaUniforms.uZone; sh.uniforms.uTime = this.lavaUniforms.uTime;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWPos = (modelMatrix * vec4(transformed,1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vWPos; uniform vec3 uZone; uniform float uTime;
        float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
        float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y);}`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        float dz = length(vWPos.xz - uZone.xy) - uZone.z;
        float lava = smoothstep(-2.0, 3.0, dz + vn(vWPos.xz*0.15)*6.0);
        if (lava > 0.0) {
          float n = vn(vWPos.xz*0.35 + vec2(uTime*0.25, uTime*0.1)) * 0.6 + vn(vWPos.xz*1.3 - uTime*0.3) * 0.4;
          vec3 crust = vec3(0.05,0.025,0.02);
          vec3 glow = mix(vec3(0.9,0.12,0.01), vec3(1.0,0.45,0.05), n);
          float cracks = 1.0 - smoothstep(0.0, 0.07, abs(n - 0.5));
          float pool = smoothstep(0.72, 0.85, n);
          diffuseColor.rgb = mix(diffuseColor.rgb, crust, lava);
          totalEmissiveRadiance += glow * (0.06 + cracks * 1.1 + pool * 0.9) * lava;
          roughnessFactor = mix(roughnessFactor, 1.0, lava);
          float edge = 1.0 - smoothstep(0.0, 3.0, abs(dz));
          totalEmissiveRadiance += vec3(1.0,0.3,0.03) * edge * 1.2;
        }`);
    };
    this.terrain = new THREE.Mesh(geo, mat);
    this.terrain.receiveShadow = true;
    this.scene.add(this.terrain);
  }

  heightAt(x, z) {
    const { size, seg } = this;
    const gx = (x + size / 2) / size * seg, gz = (z + size / 2) / size * seg;
    if (gx < 0 || gz < 0 || gx >= seg || gz >= seg) return -6;
    const ix = Math.floor(gx), iz = Math.floor(gz), fx = gx - ix, fz = gz - iz;
    const w = seg + 1, H = this.heights;
    const a = H[iz * w + ix], b = H[iz * w + ix + 1], c = H[(iz + 1) * w + ix], d = H[(iz + 1) * w + ix + 1];
    // match PlaneGeometry triangulation (a,c,b) and (c,d,b)
    if (fx + fz <= 1) return a + (b - a) * fx + (c - a) * fz;
    return d + (c - d) * (1 - fx) + (b - d) * (1 - fz);
  }

  normalAt(x, z) {
    const e = 1.0;
    return new THREE.Vector3(this.heightAt(x - e, z) - this.heightAt(x + e, z), 2 * e, this.heightAt(x, z - e) - this.heightAt(x, z + e)).normalize();
  }

  // ---------- water & sky ----------
  buildWater() {
    const geo = new THREE.PlaneGeometry(4000, 4000, 1, 1); geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshStandardMaterial({ color: this.biome.water, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.82 });
    this.water = new THREE.Mesh(geo, mat); this.water.position.y = MATCH.waterLevel; this.water.receiveShadow = true;
    this.scene.add(this.water);
  }

  buildSky() {
    const sky = new Sky(); sky.scale.setScalar(5000);
    const u = sky.material.uniforms;
    const B = this.biome;
    u.turbidity.value = B.sky.turbidity; u.rayleigh.value = B.sky.rayleigh; u.mieCoefficient.value = 0.005; u.mieDirectionalG.value = 0.8;
    this.sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - B.sky.elevation), THREE.MathUtils.degToRad(B.sky.azimuth));
    u.sunPosition.value.copy(this.sunDir);
    this.scene.add(sky); this.sky = sky;
    this.scene.fog = new THREE.Fog(B.fog[0], B.fog[1], B.fog[2]);
    // haze dome: fades the fog colour up into the sky so the far sea has no hard edge (and ash islands get a smoky sky)
    const haze = new THREE.Mesh(new THREE.SphereGeometry(2400, 32, 16), new THREE.ShaderMaterial({
      side: THREE.BackSide, transparent: true, depthWrite: false, fog: false,
      uniforms: { col: { value: new THREE.Color(B.fog[0]) }, top: { value: B.haze ?? 0.12 } },
      vertexShader: 'varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: 'uniform vec3 col; uniform float top; varying vec3 vP;\nvoid main(){ float a = 1.0 - smoothstep(-0.02, top, vP.y); gl_FragColor = vec4(col, a);\n#include <colorspace_fragment>\n}',
    }));
    haze.renderOrder = -1; haze.frustumCulled = false; this.scene.add(haze); this.haze = haze;
    const hemi = new THREE.HemisphereLight(B.hemi[0], B.hemi[1], B.hemi[2]);
    this.scene.add(hemi);
    const sun = new THREE.DirectionalLight(B.sun[0], B.sun[1]);
    sun.castShadow = true; const sm = matchMedia('(pointer: coarse)').matches ? 1024 : 2048; sun.shadow.mapSize.set(sm, sm);
    const sc = sun.shadow.camera; sc.left = -60; sc.right = 60; sc.top = 60; sc.bottom = -60; sc.near = 1; sc.far = 400;
    sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.04;
    this.scene.add(sun, sun.target); this.sun = sun;
  }

  followSun(p) {
    this.haze.position.set(p.x, 0, p.z);
    const step = 2; const x = Math.round(p.x / step) * step, z = Math.round(p.z / step) * step;
    this.sun.target.position.set(x, p.y, z);
    this.sun.position.copy(this.sun.target.position).addScaledVector(this.sunDir, 200);
  }

  // ---------- zone ----------
  buildZoneVisuals() {
    const geo = new THREE.CylinderGeometry(1, 1, 260, 96, 1, true);
    const mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uTime: { value: 0 } },
      vertexShader: 'varying vec2 vUv; varying vec3 vP; void main(){vUv=uv; vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
      fragmentShader: `varying vec2 vUv; varying vec3 vP; uniform float uTime;
        void main(){ float w = sin(vUv.x*400.0 + uTime*1.5 + vP.y*0.05)*0.5+0.5; float fade = smoothstep(1.0,0.0,vUv.y);
          gl_FragColor = vec4(mix(vec3(0.35,0.75,0.25), vec3(0.55,0.95,0.35), w), (0.16*fade+0.04)*(0.6+0.4*w)); }`,
    });
    this.gasWall = new THREE.Mesh(geo, mat); this.gasWall.position.y = 100; this.gasWall.renderOrder = 5;
    this.scene.add(this.gasWall);
  }

  updateZone(dt, zone) {
    this.time += dt;
    this.zone = zone;
    this.lavaUniforms.uZone.value.set(zone.cx, zone.cz, zone.lavaR);
    this.lavaUniforms.uTime.value = this.time;
    this.gasWall.position.x = zone.cx; this.gasWall.position.z = zone.cz;
    this.gasWall.scale.set(Math.max(zone.r, 0.1), 1, Math.max(zone.r, 0.1));
    this.gasWall.visible = zone.r < 400;
    this.gasWall.material.uniforms.uTime.value = this.time;
  }

  // ---------- resource nodes ----------
  randLand(minH = 1.8, maxSlope = 0.35) {
    for (let t = 0; t < 50; t++) {
      const a = this.rng() * Math.PI * 2, r = Math.sqrt(this.rng()) * MATCH.islandRadius * 0.95;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      const h = this.heightAt(x, z);
      if (h < minH) continue;
      if (1 - this.normalAt(x, z).y > maxSlope) continue;
      return new THREE.Vector3(x, h, z);
    }
    return null;
  }

  scatter() {
    const B = this.biome, N = B.nodes;
    // kind -> scale range, collider radius factor
    const SHAPE = {
      tree: [[0.9, 1.4], 0.12], palm: [[0.85, 1.2], 0.08], deadtree: [[0.7, 1.0], 0.1], boulder: [[0.7, 1.3], 0.38], flintrock: [[2.2, 3.0], 0.3],
      grass: [[0.8, 1.2], 0], bush: [[0.8, 1.2], 0], pebble: [[1.6, 2.2], 0], flintpebble: [[1.4, 1.8], 0], stickpile: [[0.09, 0.12], 0],
      mushroom: [[0.9, 1.3], 0], cactus: [[1.0, 1.5], 0.3], nightshade: [[0.9, 1.2], 0],
    };
    const plan = Object.entries(N).map(([kind, [, count]]) => [kind, count]);
    // Woods: trees, bushes and ground cover crowd into patches so the island has real forests, not a thin sprinkle.
    const F = B.forests, patches = [];
    if (F) for (let i = 0; i < F.patches; i++) {
      const c = this.randLand(2.0, 0.4); if (c) patches.push({ c, r: F.radius[0] + this.rng() * (F.radius[1] - F.radius[0]) });
    }
    const inWoods = (share, minH, maxSlope) => {
      if (!patches.length || this.rng() > share) return this.randLand(minH, maxSlope);
      for (let t = 0; t < 20; t++) {
        const pt = patches[Math.floor(this.rng() * patches.length)];
        const a = this.rng() * Math.PI * 2, r = Math.sqrt(this.rng()) * pt.r;
        const x = pt.c.x + Math.cos(a) * r, z = pt.c.z + Math.sin(a) * r, h = this.heightAt(x, z);
        if (h < minH || 1 - this.normalAt(x, z).y > maxSlope) continue;
        return new THREE.Vector3(x, h, z);
      }
      return this.randLand(minH, maxSlope);
    };
    this.forestPatches = patches;
    const WOODY = new Set(['tree', 'bush', 'mushroom', 'stickpile']);
    const tints = B.tints || {};    const byVariant = new Map();
    for (const [baseKind, count] of plan) {
      let variants = N[baseKind][0].filter((v) => assets.nature[v]);
      if (!variants.length && baseKind === 'stickpile' && assets.nature.DeadTree_3) variants = ['DeadTree_3'];
      if (!variants.length) continue;
      for (let i = 0; i < count; i++) {
        const p = WOODY.has(baseKind) && F ? inWoods(baseKind === 'tree' ? F.share : F.share * 0.7, 1.8, 0.35)
          : this.randLand(baseKind === 'boulder' ? 1.0 : 1.8, baseKind === 'boulder' ? 0.6 : 0.35);
        if (!p) continue;
        const variant = variants[Math.floor(this.rng() * variants.length)];
        const kind = baseKind === 'tree' && /^PalmTree/.test(variant) ? 'palm' : baseKind;
        const [[s0, s1], colF] = /^Meshy/.test(variant) ? [[0.85, 1.25], 0] : SHAPE[kind];
        const scale = s0 + this.rng() * (s1 - s0);
        const box = assets.nature[variant].box;
        const ext = Math.max(box.max.x - box.min.x, box.max.z - box.min.z) * scale;
        const node = {
          id: this.nodes.length, kind, variant, pos: p, rotY: this.rng() * Math.PI * 2, scale,
          hp: NODE_HP[kind] ?? 1, alive: true, pickup: !!PICKUPS[kind],
          radius: colF ? Math.max(0.35, ext * colF) : 0,
          reach: Math.max(0.6, ext * (kind === 'tree' || kind === 'palm' || kind === 'deadtree' ? 0.15 : 0.45)),
          height: (box.max.y - box.min.y) * scale,
        };
        if (kind === 'flintrock') node.tint = 0x3b3f4a;
        if (kind === 'flintpebble') node.tint = 0x2e323c;
        if (kind === 'nightshade') node.tint = 0x5b2a86;
        if (tints[kind] !== undefined) node.tint = tints[kind];
        this.nodes.push(node); this.addToGrid(node);
        if (!byVariant.has(variant + '|' + (node.tint || ''))) byVariant.set(variant + '|' + (node.tint || ''), []);
        byVariant.get(variant + '|' + (node.tint || '')).push(node);
      }
    }
    // decorative ground cover (not interactive)
    const decor = [];
    const [dAll, dCount] = B.decor; const dList = dAll.filter((v) => assets.nature[v]);
    for (let i = 0; i < dCount; i++) {
      const p = F ? inWoods(F.share * 0.6, 2.0, 0.3) : this.randLand(2.0, 0.3); if (!p || !dList.length) continue;
      const variant = dList[Math.floor(this.rng() * dList.length)];
      decor.push({ variant, pos: p, rotY: this.rng() * 6.28, scale: /^Fern/.test(variant) ? 0.25 + this.rng() * 0.15 : /Pebble/.test(variant) ? 1.5 + this.rng() : 0.8 + this.rng() * 0.6 });
    }
    const decoBy = new Map(); decor.forEach((d) => { if (!decoBy.has(d.variant)) decoBy.set(d.variant, []); decoBy.get(d.variant).push(d); });
    for (const [variant, list] of decoBy) this.makeInstances(variant, list, tints.decor && !/Skull|Bones/.test(variant) ? tints.decor : null, false);
    for (const [key, list] of byVariant) {
      const [variant, tint] = key.split('|');
      this.makeInstances(variant, list, tint ? +tint : null, true);
    }
  }

  // Instances are split into map tiles so the camera and the sun's shadow camera only draw nearby tiles,
  // and small ground clutter is skipped entirely past a short distance.
  makeInstances(variant, list, tint, interactive) {
    const TILE = 120;
    const small = !/Tree|Pine|Rock_Big|Rock_Medium|Bush|Cactus|TallThick|treeSnow|Plant_\d_Big/.test(variant);
    const tiles = new Map();
    for (const n of list) {
      const k = Math.floor(n.pos.x / TILE) + ',' + Math.floor(n.pos.z / TILE);
      if (!tiles.has(k)) tiles.set(k, []);
      tiles.get(k).push(n);
    }
    for (const tileList of tiles.values()) this.makeTileInstances(variant, tileList, tint, interactive, small);
  }

  makeTileInstances(variant, list, tint, interactive, small) {
    const { parts } = assets.nature[variant];
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    this.tintCache ||= new Map();
    const meshes = parts.map((part) => {
      let mat = part.material;
      if (tint) {
        const key = mat.uuid + '|' + tint;
        if (!this.tintCache.has(key)) { const c = mat.clone(); c.color = new THREE.Color(tint); this.tintCache.set(key, c); }
        mat = this.tintCache.get(key);
      }
      const im = new THREE.InstancedMesh(part.geometry, mat, list.length);
      im.castShadow = !small; im.receiveShadow = !small;
      list.forEach((n, i) => {
        q.setFromAxisAngle(up, n.rotY); s.setScalar(n.scale);
        m.compose(n.pos.clone().setY(n.pos.y - 0.05), q, s).multiply(part.matrix);
        im.setMatrixAt(i, m);
      });
      im.computeBoundingSphere();
      this.scene.add(im);
      if (small) (this.smallMeshes ||= []).push(im);
      return { im, part };
    });
    if (interactive) list.forEach((n, i) => { n.instances = meshes; n.index = i; });
  }

  // Hide small clutter tiles that are far from the camera (called once a frame, cheap).
  cull(camPos) {
    if (!this.smallMeshes) return;
    const far = this.clutterDistance || 110;
    for (const im of this.smallMeshes) {
      const bs = im.boundingSphere;
      im.visible = Math.hypot(bs.center.x - camPos.x, bs.center.z - camPos.z) - bs.radius < far;
    }
  }

  // Shake a node a little when hit, or hide it when depleted
  setNodeMatrix(n, extraScale = 1, tilt = 0) {
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3();
    q.setFromEuler(new THREE.Euler(tilt, n.rotY, tilt * 0.5)); s.setScalar(n.scale * extraScale);
    for (const { im, part } of n.instances) {
      m.compose(n.pos.clone().setY(n.pos.y - 0.05), q, s).multiply(part.matrix);
      im.setMatrixAt(n.index, m); im.instanceMatrix.needsUpdate = true;
    }
  }
  hideNode(n) {
    n.alive = false; this.removeFromGrid(n);
    const z = new THREE.Matrix4().makeScale(0, 0, 0);
    for (const { im } of n.instances) { im.setMatrixAt(n.index, z); im.instanceMatrix.needsUpdate = true; }
  }
  wobble(n) { n.wobble = 0.3; (this.wobbling ||= new Set()).add(n); }
  updateNodes(dt) {
    if (!this.wobbling) return;
    for (const n of this.wobbling) {
      n.wobble -= dt;
      if (!n.alive) { this.wobbling.delete(n); continue; }
      if (n.wobble <= 0) { this.setNodeMatrix(n); this.wobbling.delete(n); continue; }
      const k = n.wobble / 0.3;
      this.setNodeMatrix(n, 1 - 0.04 * k, Math.sin(n.wobble * 60) * 0.04 * k);
    }
  }

  // ---------- spatial hash ----------
  key(x, z) { return `${Math.floor(x / 8)},${Math.floor(z / 8)}`; }
  addToGrid(n) { const k = this.key(n.pos.x, n.pos.z); if (!this.grid.has(k)) this.grid.set(k, []); this.grid.get(k).push(n); }
  removeFromGrid(n) { const a = this.grid.get(this.key(n.pos.x, n.pos.z)); if (a) { const i = a.indexOf(n); if (i >= 0) a.splice(i, 1); } }
  near(x, z, r, out = []) {
    out.length = 0; const c = Math.ceil(r / 8);
    const cx = Math.floor(x / 8), cz = Math.floor(z / 8);
    for (let i = -c; i <= c; i++) for (let j = -c; j <= c; j++) {
      const a = this.grid.get(`${cx + i},${cz + j}`); if (!a) continue;
      for (const n of a) if (Math.hypot(n.pos.x - x, n.pos.z - z) <= r + n.reach) out.push(n);
    }
    return out;
  }

  // Push a character circle (radius cr) out of solid nodes
  collide(p, cr) {
    const list = this.near(p.x, p.z, 4, this._tmp || (this._tmp = []));
    for (const n of list) {
      if (!n.radius || !n.alive) continue;
      if (p.y > n.pos.y + n.height * 0.9) continue;
      const dx = p.x - n.pos.x, dz = p.z - n.pos.z, d = Math.hypot(dx, dz), min = n.radius + cr;
      if (d < min && d > 1e-4) { p.x = n.pos.x + dx / d * min; p.z = n.pos.z + dz / d * min; }
    }
    const R = MATCH.worldSize / 2 - 5;
    p.x = THREE.MathUtils.clamp(p.x, -R, R); p.z = THREE.MathUtils.clamp(p.z, -R, R);
  }

  // Does a segment hit a solid node? returns node or null (for projectiles)
  segmentHitsNode(a, b) {
    const list = this.near(b.x, b.z, 3, this._tmp2 || (this._tmp2 = []));
    for (const n of list) {
      if (!n.radius || !n.alive) continue;
      if (b.y > n.pos.y + n.height * 0.85 || b.y < n.pos.y - 1) continue;
      if (Math.hypot(b.x - n.pos.x, b.z - n.pos.z) < n.radius) return n;
    }
    return null;
  }
}
