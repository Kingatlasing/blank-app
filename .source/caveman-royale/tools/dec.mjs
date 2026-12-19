// usage: npm i @gltf-transform/core@4 @gltf-transform/functions@4 @gltf-transform/extensions@4 meshoptimizer sharp ; node dec.mjs in.glb out.glb 6000
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { weld, simplify, textureCompress, prune, dedup, join, flatten } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
const [inp, out, target = '8000'] = process.argv.slice(2);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(inp);
const tris = () => doc.getRoot().listMeshes().reduce((a, m) => a + m.listPrimitives().reduce((b, p) => b + (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3, 0), 0);
const t0 = tris();
await MeshoptSimplifier.ready;
await doc.transform(dedup(), flatten(), join(), weld());
const t1 = tris();
await doc.transform(simplify({ simplifier: MeshoptSimplifier, ratio: Math.min(1, +target / t1), error: 0.02, lockBorder: false }));
for (const m of doc.getRoot().listMaterials()) { m.setMetallicFactor(0); m.setMetallicRoughnessTexture(null); m.setNormalTexture(null); m.setRoughnessFactor(0.9); }
await doc.transform(prune(), textureCompress({ encoder: sharp, targetFormat: 'jpeg', resize: [512, 512] }));
await io.write(out, doc);
console.log(out, t0, '->', tris());
