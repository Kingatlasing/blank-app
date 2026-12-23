import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(process.argv[2]);
const root = doc.getRoot();
console.log('textures', root.listTextures().map(t => [t.getName(), t.getMimeType(), t.getSize()]));
for (const m of root.listMaterials().slice(0, 40)) console.log(m.getName(), m.getBaseColorFactor().map(v=>v.toFixed(2)).join(','), !!m.getBaseColorTexture());
for (const mesh of root.listMeshes()) if (/Floor_Modular/.test(mesh.getName())) for (const p of mesh.listPrimitives()) console.log('floor prim', p.getMaterial()?.getName(), p.listSemantics());
