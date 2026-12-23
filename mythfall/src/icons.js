// Unit, hero and building pictures, rendered in the browser from the same downloaded models the game uses
// (textures included), once at load. Falls back to the pre-rendered pictures in assets/icons.
import * as THREE from 'three';
import { Puppet } from './assets.js';
import { UNITS, BEASTS, CHAMPS } from './data.js';
import { BUILD_PARTS } from './buildings.js';
export const ICONS = {};
// made a few at a time between frames, so the menu never freezes while they are drawn
export function makeIcons(view, done) {
  let r; try { r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); } catch (e) { return; }
  const S = 192; r.setPixelRatio(1); r.setSize(S, S, false); r.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene(); scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 2.2)); const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(3, 5, 4); scene.add(sun);
  const cam = new THREE.PerspectiveCamera(28, 1, 0.01, 500);
  const shoot = (name, obj, dir = [0.55, 0.35, 1.8]) => {
    scene.add(obj); obj.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(obj, true); if (b.isEmpty()) { scene.remove(obj); return; }
    const c = b.getCenter(new THREE.Vector3()), rad = b.getSize(new THREE.Vector3()).length() * 0.5;
    cam.position.copy(c).add(new THREE.Vector3(...dir).normalize().multiplyScalar(rad / Math.tan(14 * Math.PI / 180))); cam.near = rad * 0.05; cam.far = rad * 30; cam.lookAt(c); cam.updateProjectionMatrix();
    r.setClearColor(0x000000, 0); r.render(scene, cam); ICONS[name] = r.domElement.toDataURL('image/png'); scene.remove(obj);
  };
  const jobs = [];
  for (const [prefix, list] of [['u_', UNITS], ['u_', BEASTS], ['ch_', CHAMPS]]) for (const k of Object.keys(list)) jobs.push(() => { const p = new Puppet(k); p.update(0.4, 'idle', 1); shoot(prefix + k, p.root); p.dispose(); });
  for (const k of Object.keys(BUILD_PARTS)) jobs.push(() => { const team = view.team; view.team = 0; try { shoot('b_' + k, view.assemble(BUILD_PARTS[k], 0), [0.8, 0.75, 1.4]); } finally { view.team = team; } });
  const next = () => { const t0 = performance.now(); while (jobs.length && performance.now() - t0 < 8) { const j = jobs.shift(); try { j(); } catch (e) { /* keep the file picture */ } }
    if (jobs.length) setTimeout(next, 16); else { r.dispose(); r.forceContextLoss?.(); done?.(); } };
  next();
}
