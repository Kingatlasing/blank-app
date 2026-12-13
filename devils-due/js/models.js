// Meshy-made 3D models (trinkets, props). Loads once, hands out clones scaled to a target size.
import * as THREE from 'three';
import { GLTFLoader } from '../vendor/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../vendor/addons/libs/meshopt_decoder.module.js';

const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
const cache = {};
export function loadModel(url) {
  if (!cache[url]) cache[url] = new Promise(res => loader.load(url, g => {
    g.scene.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (o.material) { o.material.side = THREE.DoubleSide; o.material.envMapIntensity = 0.5; } } });
    res(g.scene);
  }, undefined, () => res(null)));
  return cache[url];
}
// a clone centred on its middle, scaled so its largest side = size
export async function modelClone(url, size, { base = false } = {}) {
  const src = await loadModel(url); if (!src) return null;
  const m = src.clone(true);
  const box = new THREE.Box3().setFromObject(m); const s = box.getSize(new THREE.Vector3()); const c = box.getCenter(new THREE.Vector3());
  const k = size / Math.max(s.x, s.y, s.z);
  const pivot = new THREE.Group(); m.scale.setScalar(k); m.position.set(-c.x * k, base ? -box.min.y * k : -c.y * k, -c.z * k); pivot.add(m);
  pivot.userData.size = s.clone().multiplyScalar(k);
  return pivot;
}
export const trinketURL3D = id => `art/trinkets/${id}.glb`;
export const propURL = id => `art/props/${id}.glb`;
export const HAS_3D = new Set(['rose', 'tooth', 'mirror', 'finger', 'cat', 'knight', 'dozen', 'watch', 'feather', 'key', 'charon', 'jar', 'amber', 'piggy', 'hourglass', 'policy', 'halo', 'snake', 'bone', 'thumb', 'shovel', 'eye', 'fork', 'flamecharm', 'planchette', 'crown', 'goat', 'ink']);
export const itemURL = id => `art/items/${id}.glb`;
export const ITEM_3D = { luck1: 'luck1', luck2: 'luck2', blood: 'blood', obsidian: 'obsidian', gildpocket: 'gildpocket', paintred: 'paintred', paintblack: 'paintblack', ballslot: 'ballslot', memslot: 'memslot', die3: 'die3', reel: 'reel' };

// Replace code-built stand-in meshes with a Meshy model fitted to a box (w x h x d, base at y). Stand-ins hide once it loads.
export async function dress(parent, standins, url, { w, h, d, x = 0, y = 0, z = 0, rotY = 0 }) {
  const src = await loadModel(url); if (!src) return null;
  const m = src.clone(true); const box = new THREE.Box3().setFromObject(m); const s = box.getSize(new THREE.Vector3()); const c = box.getCenter(new THREE.Vector3());
  const piv = new THREE.Group(); piv.rotation.y = rotY; piv.position.set(x, y, z);
  const sx = w / s.x, sy = h / s.y, sz = d / s.z; m.scale.set(sx, sy, sz); m.position.set(-c.x * sx, -box.min.y * sy, -c.z * sz);
  piv.add(m); parent.add(piv); (standins || []).forEach(o => o && (o.visible = false));
  return piv;
}
