// Roulette with a real (custom) physics ball: rim track -> cone with diamond deflectors -> rotating frets -> pocket.
import * as THREE from 'three';
import { FELT, feltLayout, drawFelt, drawWheel, WHEEL_ORDER, numLabel, numColor, SPOT_MULT, metalTex } from './textures.js';
import { Betting } from './betting.js';
import { BALLS } from './data.js';
import { sfx, setRoll } from './audio.js';

const N = 38, STEP = Math.PI * 2 / N;
const FW = 1.6, FH = FW * FELT.H / FELT.W;
const WR = 0.42; // real radius scale of the wheel (sim radius 1 => WR metres)
const POCKET_R = 0.655, FRET_IN = 0.5, FRET_OUT = 0.79, DIAMOND_R = 0.865, TRACK_R = 0.93;

function wrapA(a) { a %= Math.PI * 2; return a < 0 ? a + Math.PI * 2 : a; }
function shortest(a) { a = wrapA(a); return a > Math.PI ? a - Math.PI * 2 : a; }
function ySim(r) { if (r >= TRACK_R) return 0.165; if (r >= FRET_OUT) return 0.07 + (r - FRET_OUT) / (TRACK_R - FRET_OUT) * 0.095; return 0.07; }

export class Roulette {
  constructor(G, pos, rotY) {
    this.G = G; this.name = 'Roulette'; this.key = 'roulette';
    const g = this.group = new THREE.Group(); g.position.copy(pos); g.rotation.y = rotY; G.hell.add(g);
    this.buildTable(); this.buildWheel();
    this.balls = []; this.spinning = false; this.phase = 'bet'; this.lastBig = null; this.relaunchUsed = 0;
    this.view = { pos: new THREE.Vector3(0.25, 2.25, 1.55), look: new THREE.Vector3(0.05, 0.85, -0.05) };
    this.wheelView = { pos: new THREE.Vector3(-0.72, 1.75, 0.55), look: new THREE.Vector3(-0.78, 0.9, -0.1) };
  }
  local(v) { return this.group.localToWorld(v.clone()); }
  buildTable() {
    const g = this.group, G = this.G;
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.12, 1.25), new THREE.MeshStandardMaterial({ map: metalTex('#3a3a30'), roughness: 0.7, metalness: 0.4 }));
    top.position.set(-0.05, 0.84, 0); g.add(top); top.receiveShadow = true;
    const rim = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.06, 1.35), new THREE.MeshStandardMaterial({ color: 0x2a1a10, roughness: 0.8 }));
    rim.position.set(-0.05, 0.8, 0); g.add(rim);
    for (const [x, z] of [[-1.25, -0.5], [1.15, -0.5], [-1.25, 0.5], [1.15, 0.5]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 0.8, 8), new THREE.MeshStandardMaterial({ map: metalTex('#2c2b25'), metalness: 0.5, roughness: 0.6 }));
      leg.position.set(x, 0.4, z); g.add(leg);
    }
    // bolts
    const boltM = new THREE.MeshStandardMaterial({ color: 0x8a8670, metalness: 0.8, roughness: 0.3 });
    for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), boltM); b.position.set(-1.35 + i * 0.2, 0.905, 0.6); g.add(b); }
    // felt
    this.spots = feltLayout();
    this.feltCanvas = document.createElement('canvas'); this.feltCanvas.width = FELT.W; this.feltCanvas.height = FELT.H;
    drawFelt(this.feltCanvas, this.spots, G.state.tableMods);
    this.feltTex = new THREE.CanvasTexture(this.feltCanvas); this.feltTex.colorSpace = THREE.SRGBColorSpace; this.feltTex.anisotropy = 8;
    const felt = new THREE.Mesh(new THREE.PlaneGeometry(FW, FH), new THREE.MeshStandardMaterial({ map: this.feltTex, roughness: 0.95 }));
    felt.rotation.x = -Math.PI / 2; felt.position.set(0.42, 0.902, 0.05); g.add(felt); felt.receiveShadow = true;
    this.feltPos = felt.position.clone();
    // invisible hit planes per spot
    const hitM = new THREE.MeshBasicMaterial({ color: 0xffd34d, transparent: true, opacity: 0, depthWrite: false });
    const bspots = [];
    for (const s of this.spots) {
      const [x, y, w, h] = s.rect;
      const cx = this.feltPos.x + ((x + w / 2) / FELT.W - 0.5) * FW, cz = this.feltPos.z + ((y + h / 2) / FELT.H - 0.5) * FH;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w / FELT.W * FW * 0.96, h / FELT.H * FH * 0.96), hitM.clone());
      m.rotation.x = -Math.PI / 2; m.position.set(cx, 0.906, cz); g.add(m);
      s.mesh = m; s.pos = new THREE.Vector3(cx, 0.905, cz); bspots.push(s);
      G.interact.add(m, {
        onClick: () => this.clickSpot(s), enabled: () => this.G.activeGame === this && this.phase === 'bet',
        label: () => this.spotLabel(s), hover: on => { m.material.opacity = on ? 0.22 : 0; },
      });
    }
    this.betting = new Betting(G, g, bspots, { scale: 0.85 });
    // lever
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.18, 0.2), new THREE.MeshStandardMaterial({ map: metalTex('#3b3d33'), metalness: 0.5 }));
    base.position.set(1.2, 0.99, -0.35); g.add(base);
    const lever = this.lever = new THREE.Group(); lever.position.set(1.2, 1.06, -0.35); g.add(lever);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.4), new THREE.MeshStandardMaterial({ color: 0x777766, metalness: 0.9, roughness: 0.3 }));
    shaft.position.y = 0.2; lever.add(shaft);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.16, 12), new THREE.MeshStandardMaterial({ color: 0xc8211a, roughness: 0.35 }));
    knob.position.y = 0.44; lever.add(knob);
    lever.rotation.x = -0.35;
    G.interact.add(knob, { onClick: () => this.spin(), enabled: () => this.G.activeGame === this && this.phase === 'bet', label: () => 'LEVER: pull to spin', hover: on => knob.material.emissive.setHex(on ? 0x553300 : 0) });
    G.interact.add(shaft, { onClick: () => this.spin(), enabled: () => this.G.activeGame === this && this.phase === 'bet', label: () => 'LEVER: pull to spin' });
  }
  buildWheel() {
    const w = this.wheel = new THREE.Group(); w.position.set(-0.78, 0.9, -0.05); w.scale.setScalar(WR); this.group.add(w);
    const prof = [[1.15, -0.05], [1.15, 0.22], [1.08, 0.25], [0.98, 0.2], [TRACK_R, 0.165], [FRET_OUT, 0.07], [0.78, 0.05]].map(p => new THREE.Vector2(p[0], p[1]));
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(prof, 64), new THREE.MeshStandardMaterial({ color: 0x3a2412, roughness: 0.45, metalness: 0.2, side: THREE.DoubleSide }));
    w.add(bowl);
    const diaM = new THREE.MeshStandardMaterial({ color: 0xd8c58a, metalness: 0.9, roughness: 0.25 });
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, d = new THREE.Mesh(new THREE.OctahedronGeometry(0.035), diaM);
      d.scale.set(1.6, 0.5, 0.7); d.position.set(Math.cos(a) * DIAMOND_R, ySim(DIAMOND_R) + 0.012, Math.sin(a) * DIAMOND_R); d.rotation.y = -a; w.add(d);
    }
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
    const turret = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.25, 16), ringM); turret.position.y = 0.18; head.add(turret);
    for (let i = 0; i < 4; i++) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.36), ringM); arm.rotation.z = Math.PI / 2; arm.rotation.y = i * Math.PI / 4; arm.position.y = 0.2; head.add(arm);
    }
    this.phi = 0; this.omega = 0.6;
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
    G.ui.info('Pick a chip below, tap the felt to bet, then pull the lever.');
    G.ui.chips(true); this.actions();
  }
  actions() {
    const G = this.G, b = this.betting;
    G.ui.actions([
      { label: 'Undo', fn: () => b.undo() }, { label: 'Clear', fn: () => b.clear() },
      { label: 'Repeat', fn: () => b.repeat(), dis: !b.last },
      { label: 'Spin', cls: 'go', fn: () => this.spin() },
    ]);
  }
  exit() { }
  canLeave() { return this.phase === 'bet' && this.betting.total() === 0; }
  spin() {
    const G = this.G;
    if (this.phase !== 'bet') return;
    if (!G.canPlayRound()) return;
    if (this.betting.total() <= 0) { G.ui.toast('Place a bet first', 'Tap a chip, then tap the felt.'); return; }
    this.betting.commit(); this.phase = 'spin'; this.relaunchUsedThisRound = false;
    G.ui.actions([]); G.ui.chips(false); G.ui.info('No more bets!');
    sfx.lever(); this.leverAnim = 0.6;
    G.flyTo(this.wheelView, this);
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
      const b = { def, mesh, r: TRACK_R, th: Math.random() * Math.PI * 2, w: -(12.5 + Math.random() * 3.5), vr: 0, state: 'rim', alpha: 0, rho: 0, hop: 0, delay: i * 0.35, done: false, num: null, target: null };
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
          b.vr = 0.25 + Math.random() * (heavy ? 0.25 : 0.65); b.w *= 0.45 + Math.random() * 0.5; b.hop = heavy ? 0.03 : 0.07; sfx.clack();
        }
      }
      if (b.r < FRET_OUT) { b.state = 'pocket'; b.alpha = wrapA(b.th - this.phi); b.rho = b.w - this.omega; b.hop = 0.05; sfx.clack(); }
    } else if (b.state === 'pocket') {
      b.r += (POCKET_R - b.r) * Math.min(1, 6 * dt);
      const fr = heavy ? 2.4 : 1.5;
      b.rho -= Math.sign(b.rho) * (fr + 1.1 * Math.abs(b.rho)) * dt;
      if (b.target !== null && b.target !== undefined && Math.abs(b.rho) < 3.5) {
        const d = shortest(b.target * STEP - b.alpha); b.rho += Math.sign(d) * 1.1 * dt;
      }
      // Luck: a faint pull toward the nearest pocket you have money on
      const L = this.G.luck();
      if (L && this.coveredIdx && this.coveredIdx.length && Math.abs(b.rho) < 3) {
        let best = 9; for (const ix of this.coveredIdx) { const d = shortest(ix * STEP - b.alpha); if (Math.abs(d) < Math.abs(best)) best = d; }
        if (Math.abs(best) < STEP * 4) b.rho += Math.sign(best) * L * 0.12 * dt;
      }
      const prevA = b.alpha; b.alpha = wrapA(b.alpha + b.rho * dt);
      const pu = Math.floor(prevA / STEP - 0.5), nu = Math.floor(b.alpha / STEP - 0.5);
      if (pu !== nu && Math.abs(b.rho) > 0.05) {
        if (Math.abs(b.rho) > (heavy ? 3.2 : 2.3)) { b.rho *= heavy ? 0.6 : 0.72; b.hop = Math.min(0.09, Math.abs(b.rho) * 0.012); }
        else { b.alpha = prevA; b.rho = -b.rho * (heavy ? 0.2 : 0.42); b.hop = 0.02; }
        sfx.clack();
      }
      if (Math.abs(b.rho) < 0.22) {
        b.rho = 0; const idx = Math.round(b.alpha / STEP) % N; const c = idx * STEP;
        b.alpha += shortest(c - b.alpha) * Math.min(1, 5 * dt);
        if (Math.abs(shortest(c - b.alpha)) < 0.004 && b.hop < 0.002) { b.done = true; b.num = WHEEL_ORDER[(idx + N) % N]; sfx.clack(); }
      }
      b.th = b.alpha + this.phi;
    }
    b.hop = Math.max(0, b.hop - dt * 0.35);
    const y = ySim(b.r) + 0.034 + Math.abs(Math.sin(performance.now() * 0.02)) * b.hop;
    b.mesh.position.set(Math.cos(b.th) * b.r, y, Math.sin(b.th) * b.r);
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
    if (lost && G.relaunchesLeft() > 0) {
      G.ui.info(`Landed ${nums.map(numLabel).join(', ')}. ${ret ? 'Partial win ' + ret + '.' : 'You missed.'} Relaunch?`);
      G.ui.actions([
        { label: `Relaunch (${G.relaunchesLeft()})`, cls: 'teal', fn: () => this.relaunch() },
        { label: 'Accept', cls: 'go', fn: () => this.finish() },
      ]);
    } else this.finish();
  }
  relaunch() {
    this.G.useRelaunch(); this.phase = 'spin'; this.G.ui.actions([]); this.G.ui.info('Relaunching...'); sfx.lever();
    this.launch(this.G.equippedBalls());
  }
  finish() {
    const G = this.G, p = this.pending;
    G.resolveRound({ game: 'Roulette', bet: p.betTotal, ret: p.ret, lines: p.lines, head: p.head });
    this.betting.sweep(); this.phase = 'bet';
    G.flyTo(this.view, this);
  }
}
