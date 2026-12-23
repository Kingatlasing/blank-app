// Minimal software renderer for checking models and animation poses without a GPU.
import * as THREE from 'three';
import { PNG } from 'pngjs';
import fs from 'fs';
export class Canvas {
  constructor(w, h, bg = [205, 210, 220]) { this.w = w; this.h = h; this.c = new Uint8Array(w * h * 3); this.z = new Float32Array(w * h).fill(Infinity); for (let i = 0; i < w * h; i++) this.c.set(bg, i * 3); }
  tri(p, col) { // p: 3 [x,y,z] screen space
    const [a, b, c] = p; const minX = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0]))), maxX = Math.min(this.w - 1, Math.ceil(Math.max(a[0], b[0], c[0])));
    const minY = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1]))), maxY = Math.min(this.h - 1, Math.ceil(Math.max(a[1], b[1], c[1])));
    const area = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (Math.abs(area) < 1e-9) return;
    for (let y = minY; y <= maxY; y++) for (let x = minX; x <= maxX; x++) {
      const px = x + 0.5, py = y + 0.5;
      const w0 = ((b[0] - px) * (c[1] - py) - (b[1] - py) * (c[0] - px)) / area, w1 = ((c[0] - px) * (a[1] - py) - (c[1] - py) * (a[0] - px)) / area, w2 = 1 - w0 - w1;
      if (w0 < 0 || w1 < 0 || w2 < 0) continue; const z = w0 * a[2] + w1 * b[2] + w2 * c[2]; const i = y * this.w + x; if (z >= this.z[i]) continue; this.z[i] = z; this.c[i * 3] = col[0]; this.c[i * 3 + 1] = col[1]; this.c[i * 3 + 2] = col[2];
    }
  }
  line(x0, y0, x1, y1, col) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) | 0; for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / (n || 1)), y = Math.round(y0 + (y1 - y0) * i / (n || 1)); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.c.set(col, (y * this.w + x) * 3); } }
  save(f, alpha = false) { const png = new PNG({ width: this.w, height: this.h }); for (let i = 0; i < this.w * this.h; i++) { png.data[i * 4] = this.c[i * 3]; png.data[i * 4 + 1] = this.c[i * 3 + 1]; png.data[i * 4 + 2] = this.c[i * 3 + 2]; png.data[i * 4 + 3] = alpha && this.z[i] === Infinity ? 0 : 255; } fs.writeFileSync(f, PNG.sync.write(png)); }
}
const L = new THREE.Vector3(-0.5, 0.8, 0.6).normalize();
// draw a SkinnedMesh or Mesh into viewport rect [x,y,w,h] of canvas, with camera
export function drawObject(cv, obj, cam, rect) {
  obj.updateMatrixWorld(true); cam.updateMatrixWorld(true);
  const vp = new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
  obj.traverse(m => {
    if (!m.isMesh || !m.visible) return; const g = m.geometry; const pos = g.attributes.position; const col = g.attributes.color; const n = pos.count;
    if (m.isSkinnedMesh) m.skeleton.update();
    const groups = g.groups.length ? g.groups : [{ start: 0, count: g.index ? g.index.count : n, materialIndex: 0 }];
    const mats = Array.isArray(m.material) ? m.material : [m.material];
    const inst = m.isInstancedMesh ? m.count : 1; const im = new THREE.Matrix4();
    for (let k = 0; k < inst; k++) {
      const mw = m.matrixWorld.clone(); if (m.isInstancedMesh) { m.getMatrixAt(k, im); mw.multiply(im); }
      const idx = g.index ? g.index.array : null; const vcount = idx ? idx.length : n;
      for (const gr of groups) {
        const mat = mats[gr.materialIndex] || mats[0]; const lit = !mat.isMeshBasicMaterial;
        const end = Math.min(gr.start + gr.count, vcount);
        for (let t = gr.start; t + 2 < end + 0; t += 3) {
          const ws = [], ss = []; let cr = 0, cg = 0, cb = 0;
          for (let j = 0; j < 3; j++) {
            const vi = idx ? idx[t + j] : t + j; const v = new THREE.Vector3().fromBufferAttribute(pos, vi);
            if (m.isSkinnedMesh) m.applyBoneTransform(vi, v); v.applyMatrix4(mw); ws.push(v);
            const s = v.clone().applyMatrix4(vp); ss.push([rect[0] + (s.x + 1) / 2 * rect[2], rect[1] + (1 - s.y) / 2 * rect[3], s.z]);
            if (col) { cr += col.getX(vi); cg += col.getY(vi); cb += col.getZ(vi); } else { const c = mat.color; cr += c.r; cg += c.g; cb += c.b; }
          }
          if (ss.some(s => s[2] < -1 || s[2] > 1)) continue;
          let sh = 1; if (lit) { const nrm = new THREE.Vector3().subVectors(ws[1], ws[0]).cross(new THREE.Vector3().subVectors(ws[2], ws[0])).normalize(); const toCam = cam.position.clone().sub(ws[0]); if (nrm.dot(toCam) < 0) nrm.negate(); sh = 0.45 + 0.65 * Math.max(0, nrm.dot(L)); }
          const lin = (x) => Math.min(255, Math.round(Math.pow(Math.min(1, x / 3 * sh), 1 / 2.2) * 255)); // vertex colours are linear
          cv.tri(ss, [lin(cr), lin(cg), lin(cb)]);
        }
      }
    }
  });
}
