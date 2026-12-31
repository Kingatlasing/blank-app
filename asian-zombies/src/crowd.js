// Draws every zombie of one kind in a single call. Poses come from the baked animation tables copied from Survive Them.
import * as T from 'three';
const half = T.DataUtils.fromHalfFloat;
const HEAD = `
attribute vec4 skinIndex, skinWeight, iPos, iA, iC; attribute vec3 iB; uniform highp sampler2D uBones; varying float vHit, vSd;
mat4 bAt(float f,float b){ int x=int(b)*3,y=int(f); return mat4(texelFetch(uBones,ivec2(x,y),0),texelFetch(uBones,ivec2(x+1,y),0),texelFetch(uBones,ivec2(x+2,y),0),vec4(0.,0.,0.,1.)); }
mat4 skF(float f){ return bAt(f,skinIndex.x)*skinWeight.x+bAt(f,skinIndex.y)*skinWeight.y+bAt(f,skinIndex.z)*skinWeight.z+bAt(f,skinIndex.w)*skinWeight.w; }
mat4 crowdM(){ mat4 a=skF(iA.x)*(1.-iA.z)+skF(iA.y)*iA.z; if(iA.w<.999){ mat4 b=skF(iB.x)*(1.-iB.z)+skF(iB.y)*iB.z; a=a*iA.w+b*(1.-iA.w); } return a; }
vec3 yaw(vec3 p,float a){ float s=sin(a),c=cos(a); return vec3(p.x*c+p.z*s,p.y,p.z*c-p.x*s); }`;
export class Crowd {
  constructor({ mesh, bin, meta }, max) {
    this.meta = meta; this.max = max; this.n = 0; this.bin = new Uint16Array(bin);
    const t = new T.DataTexture(this.bin, meta.bones * 3, meta.frames, T.RGBAFormat, T.HalfFloatType); t.needsUpdate = true;
    const g = new T.InstancedBufferGeometry(); g.index = mesh.geometry.index;
    for (const k of ['position', 'normal', 'uv', 'skinIndex', 'skinWeight']) g.setAttribute(k, mesh.geometry.attributes[k]);
    this.at = {};
    for (const [k, s] of [['iPos', 4], ['iA', 4], ['iB', 3], ['iC', 4]]) { const a = new T.InstancedBufferAttribute(new Float32Array(max * s), s); a.setUsage(T.DynamicDrawUsage); g.setAttribute(k, a); this.at[k] = a; }
    const m = new T.MeshStandardMaterial({ map: mesh.material.map, normalMap: mesh.material.normalMap, roughness: .72, metalness: 0 });
    m.onBeforeCompile = s => {
      s.uniforms.uBones = { value: t };
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + HEAD)
        .replace('#include <beginnormal_vertex>', 'mat4 cM=crowdM(); vec3 objectNormal=yaw((vec4(normal,0.)*cM).xyz,iPos.w);')
        .replace('#include <begin_vertex>', 'vec3 transformed=yaw((vec4(position,1.)*cM).xyz*iC.w,iPos.w)+iPos.xyz; vHit=iC.x; vSd=iC.y;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHit,vSd;')
        .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb*=mix(vec3(1.),vec3(.75+.5*fract(vSd*7.),.8+.35*fract(vSd*13.),.75+.4*fract(vSd*23.)),.6);')
        .replace('#include <opaque_fragment>', 'float rim=pow(1.-max(dot(normalize(normal),normalize(vViewPosition)),0.),3.); outgoingLight+=diffuseColor.rgb*vec3(.20,.21,.26)+vec3(.16,.19,.30)*rim*.32+vec3(.9,.25,.12)*vHit*(.25+rim); \n#include <opaque_fragment>');
    };
    this.mesh = new T.Mesh(g, m); this.mesh.frustumCulled = false; g.instanceCount = 0;
    this.head = this.findHead(mesh);
  }
  // Averages the vertices that belong to the head bone, so head shots use the real head.
  findHead(mesh) {
    const g = mesh.geometry, P = g.attributes.position, I = g.attributes.skinIndex, W = g.attributes.skinWeight;
    const b = mesh.skeleton.bones.findIndex(o => /head$/i.test(o.name)); let n = 0, x = 0, y = 0, z = 0;
    for (let i = 0; i < P.count; i++) for (let k = 0; k < 4; k++) if (I.getComponent(i, k) === b && W.getComponent(i, k) > .7) { x += P.getX(i); y += P.getY(i); z += P.getZ(i); n++; }
    return n ? { b, p: [x / n, y / n, z / n] } : null;
  }
  headPos(z, out) {
    const h = this.head; if (!h) return out.set(z.x, 1.6 * z.s, z.z);
    const f = Math.round(this.frame(z.clip, z.t, z.loop)[0]), o = (f * this.meta.bones * 3 + h.b * 3) * 4, d = this.bin, r = [0, 0, 0];
    for (let i = 0; i < 3; i++) { const q = o + i * 4; r[i] = (half(d[q]) * h.p[0] + half(d[q + 1]) * h.p[1] + half(d[q + 2]) * h.p[2] + half(d[q + 3])) * z.s; }
    const s = Math.sin(z.yaw), c = Math.cos(z.yaw); return out.set(z.x + r[0] * c + r[2] * s, r[1] + z.y, z.z + r[2] * c - r[0] * s);
  }
  frame(name, t, loop) {
    const c = this.meta.clips[name]; let r = t * this.meta.fps;
    if (loop) { r = ((r % c.n) + c.n) % c.n; const e = Math.floor(r); return [c.start + e, c.start + (e + 1) % c.n, r - e]; }
    r = Math.min(Math.max(r, 0), c.n - 1.001); const e = Math.floor(r); return [c.start + e, c.start + e + 1, r - e];
  }
  has(c) { return !!this.meta.clips[c]; }
  begin() { this.n = 0; }
  add(z) {
    if (this.n >= this.max) return; const i = this.n++, a = this.at;
    a.iPos.array.set([z.x, z.y, z.z, z.yaw], i * 4);
    const f = this.frame(z.clip, z.t, z.loop); a.iA.array.set([f[0], f[1], f[2], z.mix], i * 4);
    if (z.mix < .999) a.iB.array.set(this.frame(z.pClip, z.pT, z.pLoop), i * 3);
    a.iC.array.set([z.hit, z.seed, 0, z.s], i * 4);
  }
  end() { this.mesh.geometry.instanceCount = this.n; this.mesh.visible = this.n > 0; if (this.n) for (const k in this.at) this.at[k].needsUpdate = true; }
}
