// Drives a Meshy-rigged character (Mixamo-style bone names) from the hidden UAL mannequin skeleton,
// so every animation in the Universal Animation Library also plays on the Meshy cavemen.
// Each frame: targetWorld = sourceWorld * offset, where the offset is measured once with both
// skeletons in their rest poses after the target's limbs are swung to point the same way as the source's.
import * as THREE from 'three';

// target bone <- source bone, with the child joint used to measure each bone's direction
const MAP = [
  // Meshy's spine runs Hips > Spine02 > Spine01 > Spine > neck
  ['Hips', 'pelvis', 'Spine02', 'spine_01'],
  ['Spine02', 'spine_01', 'Spine01', 'spine_02'],
  ['Spine01', 'spine_02', 'Spine', 'spine_03'],
  ['Spine', 'spine_03', 'neck', 'neck_01'],
  ['neck', 'neck_01', 'Head', 'Head'],
  ['Head', 'Head', null, null],
  ['LeftShoulder', 'clavicle_l', 'LeftArm', 'upperarm_l'],
  ['LeftArm', 'upperarm_l', 'LeftForeArm', 'lowerarm_l'],
  ['LeftForeArm', 'lowerarm_l', 'LeftHand', 'hand_l'],
  ['LeftHand', 'hand_l', null, null],
  ['RightShoulder', 'clavicle_r', 'RightArm', 'upperarm_r'],
  ['RightArm', 'upperarm_r', 'RightForeArm', 'lowerarm_r'],
  ['RightForeArm', 'lowerarm_r', 'RightHand', 'hand_r'],
  ['RightHand', 'hand_r', null, null],
  ['LeftUpLeg', 'thigh_l', 'LeftLeg', 'calf_l'],
  ['LeftLeg', 'calf_l', 'LeftFoot', 'foot_l'],
  ['LeftFoot', 'foot_l', 'LeftToeBase', 'ball_l'],
  ['LeftToeBase', 'ball_l', null, null],
  ['RightUpLeg', 'thigh_r', 'RightLeg', 'calf_r'],
  ['RightLeg', 'calf_r', 'RightFoot', 'foot_r'],
  ['RightFoot', 'foot_r', 'RightToeBase', 'ball_r'],
  ['RightToeBase', 'ball_r', null, null],
];

const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _m = new THREE.Matrix4();
const worldQ = (o, out) => o.getWorldQuaternion(out);
const worldP = (o, out) => o.getWorldPosition(out);

// Calibration is the same for every copy of one model, so it is computed once per model and cached.
const calibCache = new WeakMap();

export class Retargeter {
  // srcRoot: UAL model (bones at rest). tgtRoot: Meshy model (bones at rest). Both already in the scene graph
  // under the same parent with matching facing. key: the source asset object for the calibration cache.
  constructor(srcRoot, tgtRoot, key) {
    this.pairs = [];
    for (const [t, s, tc, sc] of MAP) {
      const tb = tgtRoot.getObjectByName(t), sb = srcRoot.getObjectByName(s);
      if (!tb || !sb) continue;
      this.pairs.push({ t: tb, s: sb, tc: tc && tgtRoot.getObjectByName(tc), sc: sc && srcRoot.getObjectByName(sc), off: new THREE.Quaternion() });
    }
    this.root = tgtRoot.parent;
    this.hips = this.pairs[0]?.t; this.pelvis = this.pairs[0]?.s;
    let cal = calibCache.get(key);
    if (!cal) { cal = this.calibrate(srcRoot, tgtRoot); calibCache.set(key, cal); }
    this.pairs.forEach((p, i) => p.off.copy(cal.offs[i]));
    this.restLocal = cal.restLocal.map((q) => q.clone());
    this.pairs.forEach((p, i) => p.t.quaternion.copy(this.restLocal[i]));
    this.hipRatio = cal.hipRatio;
  }

  calibrate(srcRoot, tgtRoot) {
    srcRoot.updateWorldMatrix(true, true); tgtRoot.updateWorldMatrix(true, true);
    // swing each target bone so it points where the source bone points (parents first)
    for (const p of this.pairs) {
      if (!p.tc || !p.sc) continue;
      const sd = worldP(p.sc, _v).sub(worldP(p.s, _v2)).normalize();
      const td = worldP(p.tc, new THREE.Vector3()).sub(worldP(p.t, _v2)).normalize();
      if (sd.lengthSq() < 0.5 || td.lengthSq() < 0.5) continue;
      const swing = new THREE.Quaternion().setFromUnitVectors(td, sd);
      const desired = worldQ(p.t, _q).premultiply(swing);
      const parentQ = worldQ(p.t.parent, _q2);
      p.t.quaternion.copy(parentQ.invert().multiply(desired));
      p.t.updateWorldMatrix(false, true);
    }
    const offs = this.pairs.map((p) => worldQ(p.s, new THREE.Quaternion()).invert().multiply(worldQ(p.t, new THREE.Quaternion())));
    const restLocal = this.pairs.map((p) => p.t.quaternion.clone());
    const rootInv = _m.copy(this.root.matrixWorld).invert();
    const sh = worldP(this.pelvis, new THREE.Vector3()).applyMatrix4(rootInv).y;
    const th = worldP(this.hips, new THREE.Vector3()).applyMatrix4(rootInv).y;
    return { offs, restLocal, hipRatio: sh > 0.01 ? th / sh : 1 };
  }

  // Call after the source mixer has updated (and after any manual bone tweaks).
  update() {
    const srcTop = this.pelvis.parent; srcTop.updateWorldMatrix(true, true);
    this.hips.parent.updateWorldMatrix(true, false);
    // hips position, scaled for the different leg length
    const rootInv = _m.copy(this.root.matrixWorld).invert();
    const p = worldP(this.pelvis, _v).applyMatrix4(rootInv);
    p.multiplyScalar(this.hipRatio);
    p.applyMatrix4(this.root.matrixWorld);
    this.hips.position.copy(this.hips.parent.worldToLocal(p));
    for (const pr of this.pairs) {
      const desired = worldQ(pr.s, _q).multiply(pr.off);
      const parentQ = worldQ(pr.t.parent, _q2);
      pr.t.quaternion.copy(parentQ.invert().multiply(desired));
      pr.t.updateMatrixWorld(true);
    }
  }
}
