// Simple camera cutscenes: a list of shots, each a smooth move from one camera position to another while
// looking from one point to another, with letterbox bars and a caption. Any key, click or tap skips.
import * as THREE from 'three';

const ease = (k) => k * k * (3 - 2 * k);

export class Cutscene {
  constructor(ui, shots, onDone) {
    this.ui = ui; this.shots = shots; this.onDone = onDone; this.i = 0; this.t = 0; this.done = false;
    this.look = new THREE.Vector3();
    ui.cinema(true);
    this.caption();
    this.skipper = (e) => { if (e.type === 'keydown' && e.repeat) return; if (performance.now() - this.started > 400) this.skip(); };
    this.started = performance.now();
    addEventListener('keydown', this.skipper); addEventListener('pointerdown', this.skipper);
  }
  caption() { const s = this.shots[this.i]; this.ui.cinemaText(s.title || '', s.text || ''); }
  update(dt, cam) {
    if (this.done) return;
    const s = this.shots[this.i];
    this.t += dt;
    const k = ease(Math.min(1, this.t / s.dur));
    cam.position.lerpVectors(s.from, s.to, k);
    this.look.lerpVectors(s.lookFrom, s.lookTo, k);
    cam.lookAt(this.look);
    if (this.t >= s.dur) {
      this.i++; this.t = 0;
      if (this.i >= this.shots.length) this.finish(); else this.caption();
    }
  }
  skip() { if (!this.done) this.finish(); }
  finish() {
    this.done = true;
    removeEventListener('keydown', this.skipper); removeEventListener('pointerdown', this.skipper);
    this.ui.cinema(false);
    this.onDone?.();
  }
}
