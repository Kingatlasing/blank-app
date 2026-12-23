// shrink GLB files for the web: quantize and meshopt-compress geometry and animations; keeps names, rigs and animations
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { quantize, meshopt, prune, dedup } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import fs from 'fs';
await MeshoptEncoder.ready; await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
for (const f of process.argv.slice(2)) {
  const before = fs.statSync(f).size; const doc = await io.read(f);
  if (doc.getRoot().listExtensionsUsed().some(e => e.extensionName === 'EXT_meshopt_compression')) { console.log('skip (already packed)', f); continue; }
  await doc.transform(dedup(), prune({ keepLeaves: true, keepAttributes: true }), quantize(), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
  const out = await io.writeBinary(doc); fs.writeFileSync(f, out); console.log(f.split('/').pop().padEnd(22), Math.round(before / 1024), '->', Math.round(out.length / 1024), 'KB');
}
