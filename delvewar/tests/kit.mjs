// Convert the Quaternius Modular Dungeon OBJ files into one GLB kit (one node per piece, shared palette materials).
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import * as BGU from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import fs from 'fs';
const dir = process.argv[2], out = process.argv[3];
const pal = JSON.parse(fs.readFileSync(dir + '/palette.json', 'utf8'));
const mats = {};
const mat = (n) => mats[n] ||= Object.assign(new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0 }), { name: n }, (() => { const m = {}; return m; })());
for (const [n, kd] of Object.entries(pal)) { const m = mat(n); m.color.setRGB(kd[0], kd[1], kd[2], THREE.LinearSRGBColorSpace); if (/Metal|Steel|Iron|Gold/.test(n)) { m.metalness = 0.5; m.roughness = 0.5; } if (n === 'Fire') { m.emissive.setRGB(kd[0], kd[1], kd[2], THREE.LinearSRGBColorSpace); m.emissiveIntensity = 1.5; } }
const kit = new THREE.Group(); kit.name = process.argv[4] || 'DungeonKit';
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.obj') && f !== 'Chest_Gold.obj').sort()) {
  const name = f.replace('.obj', ''); const o = new OBJLoader().parse(fs.readFileSync(dir + '/' + f, 'utf8'));
  // gather triangles per material
  const by = {};
  o.traverse(m => { if (!m.isMesh) return; const g = m.geometry; const ms = Array.isArray(m.material) ? m.material : [m.material]; const groups = g.groups.length ? g.groups : [{ start: 0, count: g.attributes.position.count, materialIndex: 0 }];
    for (const gr of groups) { const mn = ms[gr.materialIndex].name; const sub = new THREE.BufferGeometry(); for (const [k, w] of [['position', 3], ['normal', 3], ['uv', 2]]) { const a = g.attributes[k]; if (a) sub.setAttribute(k, new THREE.BufferAttribute(a.array.slice(gr.start * w, (gr.start + gr.count) * w), w)); } (by[mn] ||= []).push(sub); } });
  const node = new THREE.Group(); node.name = name;
  for (const [mn, gs] of Object.entries(by)) { let g = BGU.mergeGeometries(gs); g = BGU.mergeVertices(g, 1e-4); const mesh = new THREE.Mesh(g, mats[mn] || mat(mn)); mesh.name = name + '_' + mn; node.add(mesh); }
  { const b0 = new THREE.Box3().setFromObject(node); const c = b0.getCenter(new THREE.Vector3()); for (const m of node.children) m.geometry.translate(-c.x, -b0.min.y, -c.z); }
  const b = new THREE.Box3().setFromObject(node); console.log(name.padEnd(22), b.min.toArray().map(v => v.toFixed(2)).join(','), '|', b.max.toArray().map(v => v.toFixed(2)).join(','), Object.keys(by).join(' '));
  kit.add(node);
}
globalThis.FileReader ??= class { readAsArrayBuffer(b) { b.arrayBuffer().then(r => { this.result = r; this.onloadend?.(); }); } readAsDataURL(b) { b.arrayBuffer().then(r => { this.result = 'data:application/octet-stream;base64,' + Buffer.from(r).toString('base64'); this.onloadend?.(); }); } };
const glb = await new GLTFExporter().parseAsync(kit, { binary: true });
fs.writeFileSync(out, Buffer.from(glb)); console.log('wrote', out, (fs.statSync(out).size / 1024 | 0) + 'K');
