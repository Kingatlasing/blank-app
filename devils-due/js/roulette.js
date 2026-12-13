// Roulette with a real (custom) physics ball: rim track -> cone with diamond deflectors -> rotating frets -> pocket.
import * as THREE from 'three';
import { dress, propURL, modelClone, loadModel } from './models.js';
import { FELT, feltLayout, drawFelt, drawWheel, WHEEL_ORDER, numLabel, numColor, SPOT_MULT, metalTex, CHIP_DEF } from './textures.js';
import { Betting, makeChip } from './betting.js';
import { BALLS } from './data.js';
import { sfx, setRoll } from './audio.js';

const N = 38, STEP = Math.PI * 2 / N;
const FW = 1.6, FH = FW * FELT.H / FELT.W;
const WR = 0.42; // real radius scale of the wheel (sim radius 1 => WR metres)
const POCKET_R = 0.655, FRET_IN = 0.5, FRET_OUT = 0.79, DIAMOND_R = 0.9, TRACK_R = 1.03;

function wrapA(a) { a %= Math.PI * 2; return a < 0 ? a + Math.PI * 2 : a; }
function shortest(a) { a = wrapA(a); return a > Math.PI ? a - Math.PI * 2 : a; }
function ySim(r) { if (r >= 0.805) return 0.165 - (TRACK_R - Math.min(r, TRACK_R)) * 0.12; if (r >= FRET_OUT) return 0.07 + (r - FRET_OUT) / (0.805 - FRET_OUT) * 0.08; return 0.07; }
const G_SIM = 9.81 / WR; // gravity in wheel units
const kickUp = h => Math.sqrt(2 * G_SIM * h); // launch speed that lifts the ball h wheel-units

export class Roulette {
  // Trust Your Gut layout: felt nearest you, wheel behind it, a console between them with the bet-limit LED,
  // Level Up button and chip tray; ball tubes and the memento count on the left; relaunch box and lever on the right.
  constructor(G, pos, rotY) {
    this.G = G; this.name = 'Roulette'; this.key = 'roulette';
    const g = this.group = new THREE.Group(); g.position.copy(pos); g.rotation.y = rotY; G.hell.add(g);
    this.buildTable(); this.buildWheel(); this.buildConsole();
    dress(this.group, this.cabinetStand, propURL('roulette_cabinet'), { w: 2.45, h: 0.9, d: 2.55, z: -0.42, rotY: Math.PI / 2 });
    this.fitMeshyWheel();
    this.balls = []; this.spinning = false; this.phase = 'bet'; this.lastBig = null; this.relaunchUsed = 0;
    this.view = { pos: new THREE.Vector3(0, 2.05, 1.5), look: new THREE.Vector3(0, 0.82, -0.35) };
    // straight down over the wheel's centre (slightly tilted toward you) so the whole wheel fits on screen
    this.wheelView = { pos: new THREE.Vector3(0, 2.05, -0.72), look: new THREE.Vector3(0, 0.9, -1.06) };
  }
  local(v) { return this.group.localToWorld(v.clone()); }
  on() { return this.G.activeGame === this && this.phase === 'bet'; }
  buildTable() {
    const g = this.group, G = this.G;
    const metal = new THREE.MeshStandardMaterial({ map: metalTex('#3a3a30'), roughness: 0.7, metalness: 0.4 });
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 2.2), metal); top.position.set(0, 0.84, -0.42); g.add(top); top.receiveShadow = true;
    const rim = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.06, 2.3), new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.8 })); rim.position.set(0, 0.8, -0.42); g.add(rim);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.8, 10), new THREE.MeshStandardMaterial({ map: metalTex('#2c2b25'), metalness: 0.5, roughness: 0.6 })); base.position.set(0, 0.4, -0.42); g.add(base);
    // Meshy roulette cabinet (its wheel hole is on its +x end, so turn it to put the hole at the back by the wheel)
    this.cabinetStand = [top, rim, base];
    const boltM = new THREE.MeshStandardMaterial({ color: 0x8a8670, metalness: 0.8, roughness: 0.3 });
    for (let i = 0; i < 12; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), boltM); b.position.set(-1.12 + i * 0.204, 0.905, 0.66); g.add(b); }
    for (let i = 0; i < 10; i++) { const z = 0.6 - i * 0.2; for (const x of [-1.16, 1.16]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), boltM); b.position.set(x, 0.905, z); g.add(b); } }
    // felt (front)
    this.spots = feltLayout();
    this.feltCanvas = document.createElement('canvas'); this.feltCanvas.width = FELT.W; this.feltCanvas.height = FELT.H;
    drawFelt(this.feltCanvas, this.spots, G.state.tableMods);
    this.feltTex = new THREE.CanvasTexture(this.feltCanvas); this.feltTex.colorSpace = THREE.SRGBColorSpace; this.feltTex.anisotropy = 8;
    const felt = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), new THREE.MeshStandardMaterial({ map: this.feltTex, roughness: 0.95 }));
    felt.rotation.x = -Math.PI / 2; felt.position.set(0, 0.902, 0.26); g.add(felt); felt.receiveShadow = true;
    this.feltPos = felt.position.clone();
    const hitM = new THREE.MeshBasicMaterial({ color: 0xffd34d, transparent: true, opacity: 0, depthWrite: false });
    const bspots = [];
    for (const s of this.spots) {
      const [x, y, w, h] = s.rect;
      const cx = this.feltPos.x + ((x + w / 2) / FELT.W - 0.5) * FW, cz = this.feltPos.z + ((y + h / 2) / FELT.H - 0.5) * FH;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w / FELT.W * FW * (s.inside ? 1 : 0.96), h / FELT.H * FH * (s.inside ? 1 : 0.96)), hitM.clone());
      m.rotation.x = -Math.PI / 2; m.position.set(cx, s.inside ? 0.909 : 0.906, cz); m.renderOrder = s.inside ? 2 : 1; g.add(m);
      s.mesh = m; s.pos = new THREE.Vector3(cx, 0.905, cz); bspots.push(s);
      G.interact.add(m, { onClick: () => this.clickSpot(s), enabled: () => this.on(), label: () => this.spotLabel(s), hover: on => { m.material.opacity = on ? (s.inside ? 0.5 : 0.22) : 0; } });
    }
    this.betting = new Betting(G, g, bspots, { scale: 0.75 });
  }
  buildWheel() {
    const w = this.wheel = new THREE.Group(); w.position.set(0, 0.9, -1.0); w.scale.setScalar(WR); this.group.add(w);
    const prof = [[1.15, -0.05], [1.15, 0.22], [1.08, 0.25], [0.98, 0.2], [TRACK_R, 0.165], [FRET_OUT, 0.07], [0.78, 0.05]].map(p => new THREE.Vector2(p[0], p[1]));
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), new THREE.MeshStandardMaterial({ map: metalTex('#4a4a3c'), color: 0x8a8a7a, roughness: 0.5, metalness: 0.4, side: THREE.DoubleSide }));
    w.add(bowl); const bowlStand = [bowl];
    const ringOut = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.05, 8, 64), new THREE.MeshStandardMaterial({ map: metalTex('#3a3a30'), metalness: 0.6, roughness: 0.5 })); ringOut.rotation.x = Math.PI / 2; ringOut.position.y = 0.22; w.add(ringOut); bowlStand.push(ringOut);
    const boltM = new THREE.MeshStandardMaterial({ color: 0x8a8670, metalness: 0.8, roughness: 0.3 });
    for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2, bb = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), boltM); bb.position.set(Math.cos(a) * 1.16, 0.27, Math.sin(a) * 1.16); w.add(bb); bowlStand.push(bb); }
    const diaM = new THREE.MeshStandardMaterial({ color: 0xd8c58a, metalness: 0.9, roughness: 0.25 });
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, d = new THREE.Mesh(new THREE.OctahedronGeometry(0.035), diaM);
      d.scale.set(1.6, 0.5, 0.7); d.position.set(Math.cos(a) * DIAMOND_R, ySim(DIAMOND_R) + 0.012, Math.sin(a) * DIAMOND_R); d.rotation.y = -a; w.add(d);
    }
    // Meshy wheel: the outer bowl and rim stay still; the game's own numbered ring (which the ball physics uses) spins inside it
    this.bowlStand = bowlStand;
    const head = this.head = new THREE.Group(); w.add(head);
    this.wheelCanvas = document.createElement('canvas'); this.wheelCanvas.width = this.wheelCanvas.height = 1024;
    drawWheel(this.wheelCanvas, this.G.state.tableMods);
    this.wheelTex = new THREE.CanvasTexture(this.wheelCanvas); this.wheelTex.colorSpace = THREE.SRGBColorSpace; this.wheelTex.anisotropy = 8;
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.8, 76), new THREE.MeshStandardMaterial({ map: this.wheelTex, roughness: 0.5, metalness: 0.1 }));
    face.rotation.x = -Math.PI / 2; face.position.y = 0.06; head.add(face);
    const fretM = new THREE.MeshStandardMaterial({ color: 0xd9c690, metalness: 0.9, roughness: 0.25 });
    for (let i = 0; i < N; i++) {
      const a = (i + 0.5) * STEP, len = FRET_OUT - FRET_IN, rm = (FRET_OUT + FRET_IN) / 2;
      const f = new THREE.Mesh(new THREE.BoxGeometry(len, 0.035, 0.012), fretM);
      f.position.set(Math.cos(a) * rm, 0.078, Math.sin(a) * rm); f.rotation.y = -a; head.add(f);
    }
    const ringM = new THREE.MeshStandardMaterial({ color: 0xd9c690, metalness: 0.9, roughness: 0.3 });
    const r1 = new THREE.Mesh(new THREE.TorusGeometry(FRET_IN, 0.012, 6, 64), ringM); r1.rotation.x = Math.PI / 2; r1.position.y = 0.075; head.add(r1);
    // flat centre plate for the result readout (like TYG's glowing centre)
    this.centerC = document.createElement('canvas'); this.centerC.width = this.centerC.height = 256; this.centerT = new THREE.CanvasTexture(this.centerC); this.centerT.colorSpace = THREE.SRGBColorSpace;
    const plate = new THREE.Mesh(new THREE.CircleGeometry(FRET_IN * WR * 0.92, 48), new THREE.MeshBasicMaterial({ map: this.centerT })); plate.rotation.x = -Math.PI / 2; plate.position.set(0, 0.946, -1.0); this.group.add(plate);
    this.plate = plate; this.drawCenter('', '');
    this.phi = 0; this.omega = 0.6;
  }
  // Meshy wheel fitted to the game wheel: its pocket ring (50-71% of its radius) sits exactly over the numbered ring
  // (FRET_IN..FRET_OUT) and its rim top at the ball track height. The rotor part spins with the numbers, the bowl stays still.
  async fitMeshyWheel() {
    const src = await loadModel(propURL('roulette_wheel')); if (!src) return;
    const m = src.clone(true); m.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(m); const c = box.getCenter(new THREE.Vector3()); const sz = box.getSize(new THREE.Vector3());
    const R = Math.max(sz.x, sz.z) / 2, H = sz.y;
    const k = (FRET_OUT / 0.71) / R;                       // model units -> sim units (pocket ring outer edge = FRET_OUT)
    const kh = 0.7 / H, y0 = 0.165 - 0.35 * 0.7;             // rim top (35% of height) at the ball track
    const rotor = new THREE.Group(), bowl = new THREE.Group();
    m.traverse(o => {
      if (!o.isMesh) return; const g = o.geometry.index ? o.geometry : o.geometry; const pos = g.attributes.position; const idx = g.index;
      const wm = o.matrixWorld; const v = new THREE.Vector3(); const tri = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
      const inner = [], outer = []; const nTri = idx ? idx.count / 3 : pos.count / 3;
      for (let t = 0; t < nTri; t++) {
        let cx = 0, cz = 0; for (let j = 0; j < 3; j++) { const vi = idx ? idx.getX(t * 3 + j) : t * 3 + j; v.fromBufferAttribute(pos, vi).applyMatrix4(wm); cx += v.x; cz += v.z; }
        const r = Math.hypot(cx / 3 - c.x, cz / 3 - c.z) / R; const list = r < 0.715 ? inner : outer;
        for (let j = 0; j < 3; j++) list.push(idx ? idx.getX(t * 3 + j) : t * 3 + j);
      }
      for (const [list, grp] of [[inner, rotor], [outer, bowl]]) {
        if (!list.length) continue; const ng = g.clone(); ng.setIndex(list); const mesh = new THREE.Mesh(ng, o.material); mesh.castShadow = true; mesh.receiveShadow = true;
        mesh.applyMatrix4(wm); grp.add(mesh);
      }
    });
    for (const grp of [rotor, bowl]) { grp.scale.set(k, kh, k); grp.position.set(-c.x * k, y0 - box.min.y * kh, -c.z * k); }
    const rotorPivot = new THREE.Group(); rotorPivot.add(rotor); this.head.add(rotorPivot); this.wheel.add(bowl);
    this.bowlStand.forEach(o => o.visible = false);
    if (this.plate) this.plate.visible = false;           // the Meshy turret covers the centre; the result shows in the banner
    this.meshyWheel = { rotor, bowl, k, R, c };
  }
  // camera holds still, centred on the wheel, while the ball is moving; once it stops in a pocket it zooms down onto the ball
  followBall() {
    const G = this.G; const c = this.wheel.getWorldPosition(new THREE.Vector3()); const bp = new THREE.Vector3();
    const view = G.curView;
    setTimeout(() => {
      if (G.curView !== view) return;
      G.camFollow = () => {
        if (G.activeGame !== this || !this.balls.length) return null;
        const b = this.balls[0]; b.mesh.getWorldPosition(bp);
        if (!this.balls.every(x => x.done)) return null; // still moving: don't touch the camera
        return { pos: bp.clone().add(new THREE.Vector3(0, 0.36, 0.1)), look: bp.clone() };
      };
    }, 750);
  }
  drawCenter(a, b, col = '#7dff8a') {
    const g = this.centerC.getContext('2d'); g.fillStyle = '#0d1a0f'; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = '#3a5a3a'; g.lineWidth = 6; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.stroke();
    g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 46px Oswald'; g.fillText(a, 128, 104); g.font = '700 34px Oswald'; g.fillText(b, 128, 158);
    this.centerT.needsUpdate = true;
  }
  buildConsole() {
    const g = this.group, G = this.G;
    const panelM = new THREE.MeshStandardMaterial({ map: metalTex('#3b3d33'), metalness: 0.5, roughness: 0.6 });
    // centre: bet-limit LED + Level Up + chip tray
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.32, 0.16), panelM); box.position.set(0.0, 1.07, -0.3); box.rotation.x = -0.25; g.add(box);
    this.ledC = document.createElement('canvas'); this.ledC.width = 512; this.ledC.height = 220; this.ledT = new THREE.CanvasTexture(this.ledC); this.ledT.colorSpace = THREE.SRGBColorSpace;
    const led = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.23), new THREE.MeshBasicMaterial({ map: this.ledT })); led.position.set(0, 1.08, -0.215); led.rotation.x = -0.25; g.add(led);
    G.interact.add(led, { onClick: () => this.levelUp(), enabled: () => this.on(), label: () => `LEVEL UP: raise the bet limit (${this.levelCost()} tokens)` });
    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.05, 0.14), panelM); tray.position.set(0, 0.93, -0.12); g.add(tray);
    this.trayChips = [];
    // left: ball tubes + counters
    const glass = new THREE.MeshStandardMaterial({ color: 0xbfe0d8, transparent: true, opacity: 0.25, roughness: 0.05 });
    this.tubeBalls = [];
    for (let i = 0; i < 3; i++) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.16, 12, 1, true), glass); t.position.set(-0.9 + i * 0.1, 0.99, -0.2); g.add(t);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 12), panelM); cap.position.set(-0.9 + i * 0.1, 0.92, -0.2); g.add(cap);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.03, 14, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 })); ball.position.set(-0.9 + i * 0.1, 0.97, -0.2); g.add(ball); this.tubeBalls.push(ball);
    }
    this.cntC = document.createElement('canvas'); this.cntC.width = 256; this.cntC.height = 96; this.cntT = new THREE.CanvasTexture(this.cntC); this.cntT.colorSpace = THREE.SRGBColorSpace;
    const cnt = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.11), new THREE.MeshBasicMaterial({ map: this.cntT })); cnt.position.set(-0.8, 1.12, -0.24); cnt.rotation.x = -0.3; g.add(cnt);
    // right: relaunch box
    const rbox = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.16), panelM); rbox.position.set(0.66, 1.0, -0.28); g.add(rbox);
    this.relC = document.createElement('canvas'); this.relC.width = 256; this.relC.height = 128; this.relT = new THREE.CanvasTexture(this.relC); this.relT.colorSpace = THREE.SRGBColorSpace;
    const rp = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.09), new THREE.MeshBasicMaterial({ map: this.relT })); rp.position.set(0.66, 1.05, -0.199); g.add(rp);
    this.relBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.03, 16), new THREE.MeshStandardMaterial({ color: 0xc8211a, roughness: 0.35, emissive: 0x220000 }));
    this.relBtn.rotation.x = Math.PI / 2; this.relBtn.position.set(0.66, 0.955, -0.19); g.add(this.relBtn);
    G.interact.add(this.relBtn, { onClick: () => { if (this.canRelaunch) this.relaunch(); }, enabled: () => this.G.activeGame === this && this.canRelaunch, label: () => `RELAUNCH (${this.G.relaunchesLeft()} left tonight)` });
    // lever
    const lbase = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.18), panelM); lbase.position.set(1.0, 0.98, -0.3); g.add(lbase);
    const lever = this.lever = new THREE.Group(); lever.position.set(1.0, 1.04, -0.3); g.add(lever);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.42), new THREE.MeshStandardMaterial({ color: 0x777766, metalness: 0.9, roughness: 0.3 })); shaft.position.y = 0.21; lever.add(shaft);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.18, 12), new THREE.MeshStandardMaterial({ color: 0xc8211a, roughness: 0.35 })); knob.position.y = 0.46; lever.add(knob);
    lever.rotation.x = -0.3;
    modelClone(propURL('lever'), 0.55, { base: true }).then(o => { if (!o) return; o.position.y = -0.07; lever.add(o); [shaft, knob].forEach(m => { m.material.transparent = true; m.material.opacity = 0; m.material.depthWrite = false; }); });
    [knob, shaft].forEach(m => G.interact.add(m, { onClick: () => this.spin(), enabled: () => this.on(), label: () => 'LEVER: pull to spin', hover: on => knob.material.emissive.setHex(on ? 0x553300 : 0) }));
    this.refreshConsole();
  }
  levelCost() { const L = this.G.state.level; const C = [3, 5, 8, 12, 18, 26, 36, 50, 65, 80, 100]; return C[Math.min(L, C.length - 1)]; }
  levelUp() {
    const G = this.G, s = G.state, c = this.levelCost();
    if (s.tokens < c) { G.ui.toast('Not enough tokens', `Level up costs ${c}.`); return; }
    s.tokens -= c; s.level++; sfx.coin(); G.ui.toast('LEVEL UP', `Bet limit ${G.betLimit()}`); G.ui.refresh(); G.ui.chips(true); this.refreshConsole();
  }
  refreshConsole() {
    const G = this.G, s = G.state;
    if (this.ledC) {
      const g = this.ledC.getContext('2d'); g.fillStyle = '#0b1a0e'; g.fillRect(0, 0, 512, 220); g.fillStyle = '#7dff8a'; g.textAlign = 'left';
      g.font = '700 36px Oswald'; g.fillText('Bet Limit', 24, 52); g.textAlign = 'right'; g.fillText('Lv.' + (s.level + 1), 488, 52);
      g.textAlign = 'center'; g.font = '700 64px Oswald'; g.fillText(`${this.betting ? this.betting.total() : 0} / ${G.betLimit()}`, 256, 130);
      g.font = '700 30px Oswald'; g.fillStyle = s.tokens >= this.levelCost() ? '#ffd34d' : '#3a6a3a'; g.fillText(`LEVEL UP ◉${this.levelCost()}  (tap)`, 256, 195);
      g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < 220; y += 4) g.fillRect(0, y, 512, 2); this.ledT.needsUpdate = true;
    }
    if (this.cntC) {
      const g = this.cntC.getContext('2d'); g.fillStyle = '#0b1a0e'; g.fillRect(0, 0, 256, 96); g.fillStyle = '#7dff8a'; g.textAlign = 'center'; g.font = '700 26px Oswald';
      g.fillText('Balls      Mementos', 128, 34); g.font = '700 32px Oswald'; g.fillText(`${G.equippedBalls ? G.equippedBalls().length : 1}/3        ${s.mementos.length}/${s.memSlots}`, 128, 76); this.cntT.needsUpdate = true;
    }
    if (this.relC) {
      const g = this.relC.getContext('2d'); g.fillStyle = '#1a0806'; g.fillRect(0, 0, 256, 128); g.fillStyle = this.canRelaunch ? '#ff5a3a' : '#7a2a1a'; g.textAlign = 'center';
      g.font = '700 30px Oswald'; g.fillText('RELAUNCH', 128, 46); g.font = '700 50px Oswald'; g.fillText(String(Math.max(0, G.relaunchesLeft ? G.relaunchesLeft() : 1)), 128, 104); this.relT.needsUpdate = true;
    }
    if (this.tubeBalls && G.equippedBalls) {
      const eq = G.equippedBalls(); this.tubeBalls.forEach((b, i) => { const id = eq[i]; b.visible = !!id; if (id) { const d = BALLS.find(x => x.id === id); b.material.color.setHex(d ? d.col : 0xffffff); } });
    }
    this.buildTray();
  }
  buildTray() {
    const G = this.G; if (!G.betLimit) return;
    this.trayChips.forEach(c => { G.interact.remove(c); this.group.remove(c); }); this.trayChips = [];
    const lim = G.betLimit(); const vals = CHIP_DEF.map(c => c.v).filter(v => v <= Math.max(25, lim / 2)).slice(-5);
    vals.forEach((v, i) => {
      const c = makeChip(v, 1.15); c.position.set(-0.22 + i * 0.11, 0.97 + (v === G.denom ? 0.02 : 0), -0.12); c.rotation.x = -0.4; this.group.add(c); this.trayChips.push(c);
      G.interact.add(c, { onClick: () => { G.denom = v; sfx.chip(); G.ui.chips(true); this.buildTray(); }, enabled: () => this.on(), label: () => `Chip ${v}${v === G.denom ? ' (selected)' : ''}` });
    });
  }
  kick() {
    if (this.phase !== 'spin' || this.kicked) return; this.kicked = true; sfx.clack(); sfx.lever();
    this.balls.forEach(b => { if (b.done) return; if (b.state === 'pocket') { b.rho += (Math.random() - 0.5) * 6; b.vy = kickUp(0.08); } else { b.w *= 0.8 + Math.random() * 0.4; b.vr += (Math.random() - 0.3) * 0.6; b.vy = kickUp(0.06); } });
    this.G.devilSay(['Hey! Hands off my table!', 'Kick it again and I kick YOU.', 'Rude.'][Math.floor(Math.random() * 3)], 'angry');
    this.shakeT = 0.4; this.G.ui.actions([]);
  }
  refreshTextures() {
    drawFelt(this.feltCanvas, this.spots, this.G.state.tableMods); this.feltTex.needsUpdate = true;
    drawWheel(this.wheelCanvas, this.G.state.tableMods); this.wheelTex.needsUpdate = true;
  }
  spotLabel(s) {
    const mult = this.spotMult(s);
    return `${s.type === 'straight' ? 'Number ' + s.label : s.label}  ·  pays ${mult}x  ·  bet ${this.betting.bets[s.key] || 0}`;
  }
  covers(s, n) {
    if (s.nums.includes(n)) return true;
    const p = this.G.state.tableMods.painted || {};
    if (p[n]) { if (s.key === p[n]) return true; if (s.key === 'even') return true; }
    return false;
  }
  spotMult(s) {
    const M = this.G.mods; let m = SPOT_MULT[s.type];
    if (s.type === 'straight') m += M.sum('straightMult');
    if (s.type === 'dozen' || s.type === 'column') m += M.sum('dozenMult');
    if (s.key === 'red') m += M.sum('redMult');
    if (s.key === 'black') m += M.sum('blackMult');
    if (s.key === 'even') m += M.sum('evenMult');
    if (s.key === 'odd') m += M.sum('oddMult');
    return m;
  }
  clickSpot(s) { this.betting.place(s.key); }
  enter() {
    const G = this.G; this.phase = 'bet';
    G.ui.info('Pick a chip (tray or below), tap the felt to bet. Tap the lines between numbers for splits, corners and streets. Pull the lever.');
    G.ui.chips(true); this.actions(); this.drawCenter('PLACE', 'BETS');
  }
  actions() {
    const G = this.G, b = this.betting;
    G.ui.actions([
      { label: 'Undo', fn: () => b.undo() }, { label: 'Clear', fn: () => b.clear() },
      { label: 'Repeat', fn: () => b.repeat(), dis: !b.last },
      { label: 'Spin', cls: 'go', fn: () => this.spin() },
    ]);
    this.refreshConsole();
  }
  exit() { }
  canLeave() { return this.phase === 'bet' && this.betting.total() === 0; }
  spin() {
    const G = this.G;
    if (this.phase !== 'bet') return;
    if (!G.canPlayRound()) return;
    if (this.betting.total() <= 0) { G.ui.toast('Place a bet first', 'Tap a chip, then tap the felt.'); return; }
    this.betting.commit(); this.phase = 'spin'; this.relaunchUsedThisRound = false; this.kicked = false; this.canRelaunch = false;
    G.ui.actions([{ label: 'Kick the table', fn: () => this.kick() }]); G.ui.chips(false); G.ui.info('No more bets! (Kick the table once to nudge the ball, if you dare.)');
    this.drawCenter('', '');
    sfx.lever(); this.leverAnim = 0.6;
    G.flyTo(this.wheelView, this, 0.7); this.followBall(); // centred and still for the spin, zooms onto the ball when it stops
    this.coveredIdx = WHEEL_ORDER.map((n, i) => this.anyCover(n) ? i : -1).filter(i => i >= 0);
    this.launch(G.equippedBalls());
  }
  launch(ballIds, keep) {
    if (!keep) { this.balls.forEach(b => this.wheel.remove(b.mesh)); this.balls = []; }
    this.omega = 1.6 + Math.random() * 0.6;
    ballIds.forEach((id, i) => {
      const def = BALLS.find(b => b.id === id) || BALLS[0];
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.034, 18, 12), new THREE.MeshStandardMaterial({ color: def.col, roughness: 0.25, metalness: def.id === 'gold' ? 0.8 : 0.05, emissive: def.id === 'ember' ? 0x551100 : def.id === 'ghost' ? 0x224455 : 0 }));
      mesh.castShadow = true; this.wheel.add(mesh);
      const b = { def, mesh, r: TRACK_R, th: Math.random() * Math.PI * 2, w: -(12.5 + Math.random() * 3.5), vr: 0, state: 'rim', alpha: 0, rho: 0, hop: 0, vy: 0, hz: 0, delay: i * 0.35, done: false, num: null, target: null };
      if (def.magnet) b.target = this.magnetTarget();
      if (def.heavy) b.w *= 0.9;
      this.balls.push(b);
    });
  }
  magnetTarget() {
    let best = null, amt = 0;
    for (const [k, v] of Object.entries(this.betting.bets)) { const s = this.betting.spots[k]; if (s.type === 'straight' && v > amt) { amt = v; best = s.nums[0]; } }
    if (best === null) return null; return WHEEL_ORDER.indexOf(best);
  }
  stepBall(b, dt) {
    if (b.done) return;
    if (b.delay > 0) { b.delay -= dt; b.mesh.visible = false; return; }
    b.mesh.visible = true;
    const heavy = b.def.heavy;
    if (b.state === 'rim') {
      b.w -= Math.sign(b.w) * (0.55 + 0.07 * Math.abs(b.w)) * dt;
      b.th += b.w * dt;
      if (Math.abs(b.w) < 5.2) { b.state = 'fall'; b.vr = -0.1; }
    } else if (b.state === 'fall') {
      b.vr += (-2.6 + b.w * b.w * b.r * 0.06) * dt; b.vr = Math.min(b.vr, 0.6);
      b.w -= Math.sign(b.w) * (0.4 + 0.05 * Math.abs(b.w)) * dt;
      const pr = b.r; b.r += b.vr * dt; b.th += b.w * dt;
      if (b.r > TRACK_R) { b.r = TRACK_R; b.vr = 0; }
      if (pr >= DIAMOND_R && b.r < DIAMOND_R) {
        const near = Math.abs(shortest(b.th - Math.round(b.th / (Math.PI / 4)) * (Math.PI / 4)));
        if (near < 0.1) {
          b.vr = 0.25 + Math.random() * (heavy ? 0.25 : 0.65); b.w *= 0.45 + Math.random() * 0.5; b.vy = Math.max(b.vy || 0, kickUp(heavy ? 0.03 : 0.07)); sfx.clack();
        }
      }
      if (b.r < FRET_OUT) { b.state = 'pocket'; b.alpha = wrapA(b.th - this.phi); b.rho = b.w - this.omega; b.vr = Math.min(b.vr, -0.3); b.vy = Math.max(b.vy || 0, kickUp(0.05)); sfx.clack(); }
    } else if (b.state === 'pocket') {
      // On the spinning rotor, in its own frame: rho = angular speed relative to the rotor, r/vr = radial position/speed.
      // The ball skims the numbered ring, hops over frets when it's fast, rattles off them when it's slow, and settles in a pocket.
      const onSurface = (b.hz || 0) < 0.004;
      const R_IN = FRET_IN + 0.075, R_OUT = FRET_OUT - 0.03;
      if (onSurface) {
        b.rho -= Math.sign(b.rho) * ((heavy ? 0.6 : 0.32) + 0.17 * Math.abs(b.rho)) * dt;   // rolling friction on the pocket floor
        if (Math.abs(b.rho) >= 0.25) { b.vr -= 0.5 * dt; b.vr *= 1 - 1.6 * dt; }             // floor slopes gently toward the centre
      } else b.rho *= 1 - 0.05 * dt;                                                          // airborne: barely any drag
      b.r += b.vr * dt;
      if (b.r < R_IN) { b.r = R_IN; b.vr = Math.abs(b.vr) * 0.45; }
      if (b.r > R_OUT) { b.r = R_OUT; b.vr = -Math.abs(b.vr) * 0.45; }
      if (b.target !== null && b.target !== undefined && Math.abs(b.rho) < 3.5) { const d = shortest(b.target * STEP - b.alpha); b.rho += Math.sign(d) * 1.1 * dt; }
      // Luck: a faint pull toward the nearest pocket you have money on
      const L = this.G.luck();
      if (L && this.coveredIdx && this.coveredIdx.length && Math.abs(b.rho) < 3) {
        let best = 9; for (const ix of this.coveredIdx) { const d = shortest(ix * STEP - b.alpha); if (Math.abs(d) < Math.abs(best)) best = d; }
        if (Math.abs(best) < STEP * 4) b.rho += Math.sign(best) * L * 0.12 * dt;
      }
      const prevA = b.alpha; b.alpha = wrapA(b.alpha + b.rho * dt);
      const pu = Math.floor(prevA / STEP - 0.5), nu = Math.floor(b.alpha / STEP - 0.5);
      if (pu !== nu && (b.hz || 0) < 0.03) {                                                  // reached a fret low enough to hit it
        const sp = Math.abs(b.rho);
        if (sp > (heavy ? 2.0 : 1.25)) {                                                       // fast: clips the fret and flies over it
          b.rho *= heavy ? 0.55 : 0.64; b.vy = Math.max(b.vy || 0, kickUp(Math.min(heavy ? 0.07 : 0.12, sp * 0.026)));
          b.vr += (Math.random() - 0.5) * 0.7 * Math.min(1, sp / 4);
        } else {                                                                              // slow: bounces back off the fret
          b.alpha = prevA; b.rho = -b.rho * (heavy ? 0.3 : 0.58); b.vy = Math.max(b.vy || 0, kickUp(0.015)); b.vr += (Math.random() - 0.5) * 0.25;
        }
        sfx.clack();
      }
      if (Math.abs(b.rho) < 0.25 && onSurface) {                                              // trapped in a pocket: rolls to its middle and stops
        b.rho = 0; const idx = Math.round(b.alpha / STEP) % N; const c = idx * STEP;
        b.alpha += shortest(c - b.alpha) * Math.min(1, 5 * dt); b.vr = 0; b.r += (POCKET_R - b.r) * Math.min(1, 4 * dt);
        if (Math.abs(shortest(c - b.alpha)) < 0.004 && Math.abs(b.r - POCKET_R) < 0.012 && Math.abs(b.vy || 0) < 0.05) { b.done = true; b.num = WHEEL_ORDER[(idx + N) % N]; sfx.clack(); }
      }
      b.th = b.alpha + this.phi;
    }
    // vertical: gravity, bounces off the surface with restitution (heavier balls bounce less)
    b.vy = (b.vy || 0) - G_SIM * dt; b.hz = (b.hz || 0) + b.vy * dt;
    if (b.hz <= 0) { b.hz = 0; if (b.vy < -0.6) { b.vy = -b.vy * (heavy ? 0.25 : 0.45); if (b.vy > 0.9) sfx.clack(); } else b.vy = 0; }
    const y = ySim(b.r) + 0.034 + b.hz;
    const px = b.mesh.position.x, pz = b.mesh.position.z;
    b.mesh.position.set(Math.cos(b.th) * b.r, y, Math.sin(b.th) * b.r);
    // roll the ball by the distance it travelled (axis perpendicular to its motion)
    const dx = b.mesh.position.x - px, dz = b.mesh.position.z - pz, dist = Math.hypot(dx, dz);
    if (dist > 1e-5 && dist < 0.5) b.mesh.rotateOnWorldAxis(new THREE.Vector3(dz, 0, -dx).normalize(), dist / 0.034);
  }
  update(dt) {
    this.omega = Math.max(0.35, this.omega - 0.03 * dt);
    const sub = 6, h = dt / sub;
    for (let i = 0; i < sub; i++) {
      this.phi += this.omega * h;
      for (const b of this.balls) { if (b.done) { b.th = b.alpha + this.phi; } else this.stepBall(b, h); }
    }
    for (const b of this.balls) if (b.done) b.mesh.position.set(Math.cos(b.th) * b.r, ySim(b.r) + 0.034, Math.sin(b.th) * b.r);
    this.head.rotation.y = -this.phi;
    if (this.shakeT > 0) { this.shakeT -= dt; this.group.position.x = Math.sin(this.shakeT * 90) * this.shakeT * 0.03; } else if (this.group.position.x) this.group.position.x = 0;
    if (this.leverAnim > 0) { this.leverAnim -= dt; this.lever.rotation.x = -0.35 + Math.sin((0.6 - this.leverAnim) / 0.6 * Math.PI) * 1.1; }
    if (this.phase === 'spin') {
      const moving = this.balls.filter(b => !b.done && b.delay <= 0);
      setRoll(moving.length ? Math.min(1, moving.reduce((a, b) => a + Math.abs(b.state === 'pocket' ? b.rho * 0.3 : b.w * 0.08), 0)) : 0);
      if (this.balls.length && this.balls.every(b => b.done)) {
        // ghost ball relaunch
        const ghost = this.balls.find(b => b.def.ghost && !b.ghostUsed && !this.anyCover(b.num));
        if (ghost) {
          ghost.ghostUsed = true; ghost.done = false; ghost.state = 'rim'; ghost.r = TRACK_R; ghost.w = -(12 + Math.random() * 3); ghost.th = Math.random() * 6.28; ghost.delay = 0.3;
          this.G.ui.toast('Ghost Ball relaunches!'); return;
        }
        this.phase = 'result'; setRoll(0); this.resultT = 0.9;
      }
    } else if (this.phase === 'result') {
      this.resultT -= dt; if (this.resultT <= 0) { this.phase = 'shown'; this.evaluate(); }
    }
  }
  anyCover(n) { return Object.keys(this.betting.bets).some(k => this.covers(this.betting.spots[k], n)); }
  evaluate() {
    const G = this.G, M = G.mods, bets = this.betting.bets, tm = G.state.tableMods;
    const nums = this.balls.map(b => b.num);
    // knight: biggest bet moved?
    let bigKey = null, bigAmt = 0; for (const [k, v] of Object.entries(bets)) if (v > bigAmt) { bigAmt = v; bigKey = k; }
    const knight = M.sum('knight') && this.lastBig !== null && bigKey !== this.lastBig ? M.sum('knight') : 0;
    let ret = 0, lines = [], bonus = 0;
    for (const [k, amt] of Object.entries(bets)) {
      const s = this.betting.spots[k]; let hits = 0, gold = false;
      this.balls.forEach(b => { if (this.covers(s, b.num)) { hits += b.def.hits || 1; if (tm.gold && tm.gold.includes(b.num)) gold = true; } });
      if (hits) {
        const mult = this.spotMult(s) + knight;
        const profit = Math.round(amt * mult * hits * (gold ? 2 : 1) * G.roundFactor());
        ret += amt + profit; lines.push(`${s.type === 'straight' ? '#' + s.label : s.label}: ${amt} × ${mult}${hits > 1 ? ' × ' + hits + ' hits' : ''}${gold ? ' × 2 gold' : ''} = +${profit}`);
      }
    }
    this.balls.forEach(b => {
      const col = numColor(b.num, tm);
      if (b.def.redBonus && (col === 'red' || (tm.painted || {})[b.num] === 'red')) bonus += b.def.redBonus;
      if (b.def.blackBonus && (col === 'black' || (tm.painted || {})[b.num] === 'black')) bonus += b.def.blackBonus;
    });
    if (bonus) lines.push(`Ball bonus: +${bonus}`);
    this.lastBig = bigKey;
    const betTotal = this.betting.total();
    const head = nums.map(n => `<span class="pill ${numColor(n, tm)}">${numLabel(n)}</span>`).join(' ');
    this.pending = { ret: ret + bonus, betTotal, lines, head };
    G.crtMsg(nums.map(n => ({ t: numLabel(n), color: numColor(n, tm) === 'red' ? '#ff4a3a' : numColor(n, tm) === 'green' ? '#5aff7a' : '#e8dcc0', font: '700 120px Oswald' })).slice(0, 3), 2.5);
    const lost = ret + bonus < betTotal;
    const n0 = nums[0]; this.drawCenter(nums.map(numLabel).join(' · '), ret + bonus > 0 ? '+' + (ret + bonus) : 'MISS', ret + bonus > 0 ? '#7dff8a' : '#ff5a4a');
    if (lost && G.relaunchesLeft() > 0) {
      this.canRelaunch = true; this.refreshConsole();
      G.ui.info(`Landed ${nums.map(numLabel).join(', ')}. ${ret ? 'Partial win ' + ret + '.' : 'You missed.'} Hit the red RELAUNCH button, or accept.`);
      G.ui.actions([
        { label: `Relaunch (${G.relaunchesLeft()})`, cls: 'teal', fn: () => this.relaunch() },
        { label: 'Accept', cls: 'go', fn: () => this.finish() },
      ]);
    } else this.finish();
  }
  relaunch() {
    this.canRelaunch = false; this.kicked = false; this.G.useRelaunch(); this.refreshConsole(); this.phase = 'spin'; this.G.ui.actions([{ label: 'Kick the table', fn: () => this.kick() }]); this.G.ui.info('Relaunching...'); sfx.lever(); this.G.flyTo(this.wheelView, this, 0.5); this.followBall(); this.drawCenter('', '');
    this.launch(this.G.equippedBalls());
  }
  finish() {
    const G = this.G, p = this.pending; this.canRelaunch = false;
    G.resolveRound({ game: 'Roulette', bet: p.betTotal, ret: p.ret, lines: p.lines, head: p.head });
    this.betting.sweep(); this.phase = 'bet';
    G.flyTo(this.view, this);
  }
}
