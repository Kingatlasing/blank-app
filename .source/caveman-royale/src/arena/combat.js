// Geometry for the melee system: blades are line segments, bodies are capsules built from the animated
// skeleton, shields are rectangles. Swings are swept between frames so fast blades cannot tunnel through.
import * as THREE from 'three';

const d1 = new THREE.Vector3(), d2 = new THREE.Vector3(), r = new THREE.Vector3(), c1 = new THREE.Vector3(), c2 = new THREE.Vector3();

// Closest distance between segments p1-q1 and p2-q2. Writes the closest points into out1/out2 when given.
export function segSegDist(p1, q1, p2, q2, out1, out2) {
  d1.subVectors(q1, p1); d2.subVectors(q2, p2); r.subVectors(p1, p2);
  const a = d1.dot(d1), e = d2.dot(d2), f = d2.dot(r);
  let s, t;
  if (a <= 1e-9 && e <= 1e-9) { s = t = 0; }
  else if (a <= 1e-9) { s = 0; t = THREE.MathUtils.clamp(f / e, 0, 1); }
  else {
    const c = d1.dot(r);
    if (e <= 1e-9) { t = 0; s = THREE.MathUtils.clamp(-c / a, 0, 1); }
    else {
      const b = d1.dot(d2), den = a * e - b * b;
      s = den !== 0 ? THREE.MathUtils.clamp((b * f - c * e) / den, 0, 1) : 0;
      t = (b * s + f) / e;
      if (t < 0) { t = 0; s = THREE.MathUtils.clamp(-c / a, 0, 1); }
      else if (t > 1) { t = 1; s = THREE.MathUtils.clamp((b - c) / a, 0, 1); }
    }
  }
  c1.copy(p1).addScaledVector(d1, s); c2.copy(p2).addScaledVector(d2, t);
  if (out1) out1.copy(c1); if (out2) out2.copy(c2);
  return c1.distanceTo(c2);
}

// Segment against a shield rectangle (centre C, unit normal N, unit up U, right R, half sizes hw/hh, thickness th).
const pa = new THREE.Vector3(), pb = new THREE.Vector3(), q = new THREE.Vector3();
export function segShield(p0, p1, sh, out) {
  const da = pa.subVectors(p0, sh.c).dot(sh.n), db = pb.subVectors(p1, sh.c).dot(sh.n);
  let t;
  if ((da > sh.th && db > sh.th) || (da < -sh.th && db < -sh.th)) return false;
  if (Math.abs(da - db) < 1e-6) t = 0.5; else t = THREE.MathUtils.clamp(da / (da - db), 0, 1);
  q.copy(p0).lerp(p1, t).sub(sh.c);
  const x = q.dot(sh.r), y = q.dot(sh.u);
  if (Math.abs(x) <= sh.hw && Math.abs(y) <= sh.hh) { if (out) out.copy(q).add(sh.c); return true; }
  return false;
}

// The body capsules of a humanoid fighter, from bones of the hidden animation skeleton.
export const ZONES = [
  // [zone, boneA, boneB, radius]
  ['head', 'Head', null, 0.14],
  ['torso', 'pelvis', 'neck_01', 0.17],
  ['torso', 'spine_02', 'spine_03', 0.19],
  ['larm', 'upperarm_l', 'lowerarm_l', 0.06], ['larm', 'lowerarm_l', 'hand_l', 0.05],
  ['rarm', 'upperarm_r', 'lowerarm_r', 0.06], ['rarm', 'lowerarm_r', 'hand_r', 0.05],
  ['lleg', 'thigh_l', 'calf_l', 0.085], ['lleg', 'calf_l', 'foot_l', 0.065],
  ['rleg', 'thigh_r', 'calf_r', 0.085], ['rleg', 'calf_r', 'foot_r', 0.065],
];

export class BodyCapsules {
  constructor(model) {
    this.caps = ZONES.map(([zone, a, b, rad]) => ({ zone, a: model.getObjectByName(a), b: b ? model.getObjectByName(b) : null, r: rad, pa: new THREE.Vector3(), pb: new THREE.Vector3() }))
      .filter((c) => c.a);
  }
  update() {
    for (const c of this.caps) {
      c.a.getWorldPosition(c.pa);
      if (c.b) c.b.getWorldPosition(c.pb); else { c.pb.copy(c.pa); c.pa.y += 0.02; c.pb.y += 0.2; }
    }
  }
  // Closest capsule hit by a segment: returns {zone, point} or null.
  test(p0, p1, pad = 0.02, out) {
    let best = null, bestD = 1e9;
    for (const c of this.caps) {
      const d = segSegDist(p0, p1, c.pa, c.pb, c1, c2) - c.r - pad;
      if (d < 0 && d < bestD) { bestD = d; best = c; if (out) out.copy(c1); }
    }
    return best ? best.zone : null;
  }
}

export const ZONE_MULT = { head: 1.7, torso: 1.0, larm: 0.55, rarm: 0.55, lleg: 0.7, rleg: 0.7, body: 1.0 };
export const ZONE_NAME = { head: 'head', torso: 'body', larm: 'shield arm', rarm: 'sword arm', lleg: 'left leg', rleg: 'right leg', body: 'body' };
