// "Inferno 666" slot machine: three physical reels with a pull lever.
import * as THREE from 'three';
import { SLOT_SYMS, drawSlotSymbol, metalTex, neonTex } from './textures.js';
import { dress, propURL, modelClone } from './models.js';
import { Betting } from './betting.js';
import { sfx } from './audio.js';

const NS = SLOT_SYMS.length;
const BASE_W = { '666': 1, fork: 2, flame: 3, skull: 3, bell: 4, coin: 5 };
const PAY3 = { '666': 120, fork: 35, flame: 18, skull: 12, bell: 9, coin: 6 };

function stripTexture() {
  const c = document.createElement('canvas'); c.width = 256 * NS; c.height = 256; const g = c.getContext('2d');
  for (let i = 0; i < NS; i++) {
    g.fillStyle = i % 2 ? '#e9dfc4' : '#ddd0ae'; g.fillRect(i * 256, 0, 256, 256);
    g.save(); g.translate(i * 256 + 128, 128); g.rotate(Math.PI / 2); drawSlotSymbol(g, SLOT_SYMS[i], 0, 0, 246); g.restore();
    g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(i * 256, 0, 3, 256);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export class Slots {
  constructor(G, pos, rotY) {
    this.G = G; this.name = 'Inferno Slots'; this.key = 'slots';
    const g = this.group = new THREE.Group(); g.position.copy(pos); g.rotation.y = rotY; G.hell.add(g);
    const bodyM = new THREE.MeshStandardMaterial({ map: metalTex('#5a1410'), metalness: 0.5, roughness: 0.5 });
    const trimM = new THREE.MeshStandardMaterial({ color: 0xd9a531, metalness: 0.9, roughness: 0.3 });
    // hollow cabinet: lower box, top box, side pillars and a back panel, leaving a recess for the reels
    const stand = []; // code stand-ins, hidden once the Meshy cabinet loads
    for (const [w, h, d, x, y, z] of [[1.0, 1.0, 0.7, 0, 0.5, 0], [1.0, 0.2, 0.7, 0, 1.6, 0], [0.09, 0.5, 0.7, -0.455, 1.25, 0], [0.09, 0.5, 0.7, 0.455, 1.25, 0], [1.0, 0.5, 0.06, 0, 1.25, -0.32]]) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bodyM); m.position.set(x, y, z); g.add(m); stand.push(m);
    }
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.7, 24, 1, false, 0, Math.PI), bodyM); top.rotation.z = Math.PI / 2; top.rotation.y = Math.PI / 2; top.position.set(0, 1.7, 0); g.add(top); stand.push(top);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.24), new THREE.MeshBasicMaterial({ map: neonTex('INFERNO 666', '#ff5a2a'), transparent: true }));
    sign.position.set(0, 1.92, 0.36); g.add(sign);
    // window
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.46, 0.02), new THREE.MeshStandardMaterial({ color: 0x110505 }));
    win.position.set(0, 1.25, 0.0); g.add(win);
    for (const [x, y, w, h] of [[0, 1.49, 0.9, 0.04], [0, 1.01, 0.9, 0.04], [-0.43, 1.25, 0.04, 0.52], [0.43, 1.25, 0.04, 0.52]]) {
      const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), trimM); f.position.set(x, y, 0.37); g.add(f); stand.push(f);
    }
    // dark bezel around the window so the reels look recessed
    const bez = new THREE.Shape(); bez.moveTo(-0.5, 0.95); bez.lineTo(0.5, 0.95); bez.lineTo(0.5, 1.55); bez.lineTo(-0.5, 1.55); bez.lineTo(-0.5, 0.95);
    const hole = new THREE.Path(); hole.moveTo(-0.41, 1.03); hole.lineTo(-0.41, 1.47); hole.lineTo(0.41, 1.47); hole.lineTo(0.41, 1.03); hole.lineTo(-0.41, 1.03); bez.holes.push(hole);
    const bezel = new THREE.Mesh(new THREE.ShapeGeometry(bez), bodyM); bezel.position.z = 0.352; g.add(bezel); stand.push(bezel);
    const reelLight = new THREE.PointLight(0xffe2b0, 1.1, 1.2); reelLight.position.set(0, 1.45, 0.6); g.add(reelLight);
    this.reels = []; const tex = stripTexture();
    for (let i = 0; i < 3; i++) {
      const pivot = new THREE.Group(); pivot.position.set((i - 1) * 0.26, 1.25, 0.12); pivot.rotation.z = Math.PI / 2; g.add(pivot);
      const reel = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.24, 48, 1, true), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, side: THREE.DoubleSide, emissive: 0x0c0906, emissiveMap: tex }));
      pivot.add(reel);
      // Meshy reel drum (brass end caps) spins with the strip; drum axis is its z, the strip's axis is its y
      modelClone(propURL('reel_drum'), 0.5).then(o => { if (!o) return; const sz = o.userData.size; const k = 0.43 / Math.max(sz.x, sz.y); o.scale.set(k, k, 0.3 / sz.z); o.rotation.x = Math.PI / 2; reel.add(o); });
      this.reels.push({ mesh: reel, beta: this.betaFor(Math.floor(Math.random() * NS)), target: 0, speed: 0, stopAt: 0, state: 'idle', sym: 0 });
    }
    this.reels.forEach(r => r.mesh.rotation.y = r.beta);
    // payline + glass
    const line = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.008), new THREE.MeshBasicMaterial({ color: 0xff3a22 })); line.position.set(0, 1.25, 0.37); g.add(line);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.42), new THREE.MeshStandardMaterial({ color: 0x220a06, transparent: true, opacity: 0.18, roughness: 0.05, metalness: 0.5 }));
    glass.position.set(0, 1.25, 0.37); g.add(glass);
    // ledge + coin tray (bet spot)
    const ledge = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.06, 0.35), trimM); ledge.position.set(0, 0.88, 0.5); g.add(ledge);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.01, 24), new THREE.MeshStandardMaterial({ color: 0x1d4a26, roughness: 0.9 }));
    pad.position.set(-0.25, 0.915, 0.52); g.add(pad);
    this.betting = new Betting(G, g, [{ key: 'line', pos: new THREE.Vector3(-0.25, 0.915, 0.52) }], { scale: 1.2 });
    G.interact.add(pad, { onClick: () => this.betting.place('line'), enabled: () => G.activeGame === this && this.phase === 'bet', label: () => `BET: ${this.betting.total()} (tap to add chip)`, hover: on => pad.material.emissive.setHex(on ? 0x223300 : 0) });
    // paytable plate
    const pc = document.createElement('canvas'); pc.width = 512; pc.height = 300; this.payCanvas = pc;
    this.payTex = new THREE.CanvasTexture(pc); this.payTex.colorSpace = THREE.SRGBColorSpace;
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 0.5), new THREE.MeshBasicMaterial({ map: this.payTex }));
    plate.position.set(0, 0.6, 0.355); g.add(plate); this.drawPaytable();
    // lever
    const lv = this.lever = new THREE.Group(); lv.position.set(0.56, 1.1, 0.1); g.add(lv);
    const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5), trimM); sh.position.y = 0.25; lv.add(sh);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshStandardMaterial({ color: 0xc8211a, roughness: 0.3 })); ball.position.y = 0.52; lv.add(ball);
    modelClone(propURL('lever'), 0.62, { base: true }).then(o => { if (!o) return; o.position.y = -0.08; lv.add(o); sh.material = sh.material.clone(); [sh, ball].forEach(m => { m.material.transparent = true; m.material.opacity = 0; m.material.depthWrite = false; }); });
    [sh, ball].forEach(m => G.interact.add(m, { onClick: () => this.spin(), enabled: () => G.activeGame === this && this.phase === 'bet', label: () => 'LEVER: pull to spin', hover: on => ball.material.emissive.setHex(on ? 0x553300 : 0) }));
    // Meshy cabinet with an empty window: sized so the window sits around the reels
    dress(g, stand, propURL('slot_cabinet'), { w: 1.25, h: 2.55, d: 0.85, z: -0.05 }).then(o => { if (o) { win.visible = true; } });
    this.view = { pos: new THREE.Vector3(0, 1.55, 1.75), look: new THREE.Vector3(0, 1.08, 0.2) };
    this.playView = { pos: new THREE.Vector3(0, 1.3, 1.15), look: new THREE.Vector3(0, 1.25, 0.1) };
    this.phase = 'bet';
  }
  betaFor(k) { return -Math.PI * 2 * (k + 0.5) / NS; }
  weights() {
    const w = { ...BASE_W }; w['666'] += this.G.state.tableMods.hotReel || 0; return w;
  }
  pick() {
    const w = this.weights(); const tot = Object.values(w).reduce((a, b) => a + b, 0); let r = Math.random() * tot;
    for (const s of SLOT_SYMS) { r -= w[s]; if (r <= 0) return SLOT_SYMS.indexOf(s); } return NS - 1;
  }
  drawPaytable() {
    const g = this.payCanvas.getContext('2d'); g.fillStyle = '#120806'; g.fillRect(0, 0, 512, 300);
    g.strokeStyle = '#d9a531'; g.lineWidth = 4; g.strokeRect(4, 4, 504, 292);
    const fm = this.G.mods ? this.G.mods.sum('flameMult') : 0;
    const rows = [['666', PAY3['666']], ['fork', PAY3.fork], ['flame', PAY3.flame * (fm || 1)], ['skull', PAY3.skull], ['bell', PAY3.bell], ['coin', PAY3.coin]];
    rows.forEach(([s, p], i) => {
      const x = i < 3 ? 20 : 266, y = 30 + (i % 3) * 80;
      for (let k = 0; k < 3; k++) drawSlotSymbol(g, s, x + 30 + k * 50, y + 30, 50);
      g.fillStyle = '#ffd34d'; g.font = '700 34px Oswald'; g.textAlign = 'left'; g.fillText(p + 'x', x + 180, y + 42);
    });
    g.fillStyle = '#efe4c8'; g.font = '600 20px Oswald'; g.textAlign = 'center';
    g.fillText('2 coins anywhere: 3x' + (this.G.mods && this.G.mods.sum('forkWild') ? '   ·   🔱 WILD' : ''), 256, 286);
    this.payTex.needsUpdate = true;
  }
  enter() { this.phase = 'bet'; this.drawPaytable(); const G = this.G; G.ui.info('Tap the green pad to bet, then pull the lever.'); G.ui.chips(true); this.actions(); }
  actions() { const b = this.betting; this.G.ui.actions([{ label: 'Undo', fn: () => b.undo() }, { label: 'Clear', fn: () => b.clear() }, { label: 'Repeat', fn: () => b.repeat(), dis: !b.last }, { label: 'Spin', cls: 'go', fn: () => this.spin() }]); }
  canLeave() { return this.phase === 'bet' && this.betting.total() === 0; }
  spin() {
    const G = this.G; if (this.phase !== 'bet') return; if (!G.canPlayRound()) return;
    if (this.betting.total() <= 0) { G.ui.toast('Bet first', 'Tap the green pad.'); return; }
    this.betting.commit(); this.phase = 'spin'; G.ui.actions([]); G.ui.chips(false); G.ui.info('Spinning...'); G.flyTo(this.playView, this, 0.6); sfx.lever(); this.leverT = 0.5;
    this.result = [this.pick(), this.pick(), this.pick()];
    // Luck: a losing line sometimes gets a second roll
    const L = G.luck(); const isWin = r => { const a = r.map(i => SLOT_SYMS[i]); return (a[0] === a[1] && a[1] === a[2]) || a.filter(x => x === 'coin').length >= 2; };
    if (L && !isWin(this.result) && Math.random() < L * 0.06) this.result = [this.pick(), this.pick(), this.pick()];
    this.reels.forEach((r, i) => {
      r.state = 'spin'; r.speed = 18 + i * 1.5; r.stopAt = 1.0 + i * 0.55; r.sym = this.result[i];
    });
    this.t = 0;
  }
  update(dt) {
    if (this.leverT > 0) { this.leverT -= dt; this.lever.rotation.x = Math.sin((0.5 - this.leverT) / 0.5 * Math.PI) * 0.9; }
    if (this.phase !== 'spin') return; this.t += dt;
    let allDone = true;
    this.reels.forEach(r => {
      if (r.state === 'spin') {
        r.beta -= r.speed * dt; if (Math.random() < 0.3) sfx.reel();
        if (this.t >= r.stopAt) {
          r.state = 'stop';
          const base = this.betaFor(r.sym); const k = Math.ceil((r.beta - base) / (Math.PI * 2)); r.target = base + (k - 1) * Math.PI * 2;
          if (r.target > r.beta) r.target -= Math.PI * 2;
        }
      }
      if (r.state === 'stop') {
        const d = r.target - r.beta; r.beta += Math.max(d * 8 * dt, d) ; // ease (d negative)
        if (Math.abs(d) < 0.002) { r.beta = r.target - 0.06; r.state = 'bounce'; r.bt = 0.15; sfx.stop(); }
      }
      if (r.state === 'bounce') { r.bt -= dt; r.beta += (r.target - r.beta) * Math.min(1, 14 * dt); if (r.bt <= 0) { r.beta = r.target; r.state = 'idle'; } }
      if (r.state !== 'idle') allDone = false;
      r.mesh.rotation.y = r.beta;
    });
    if (allDone) { this.phase = 'done'; this.evaluate(); }
  }
  evaluate() {
    const G = this.G, M = G.mods; const s = this.result.map(i => SLOT_SYMS[i]); const bet = this.betting.total();
    const wild = M.sum('forkWild') > 0;
    let mult = 0, why = '';
    const nonWild = wild ? s.filter(x => x !== 'fork') : s;
    const allSame = nonWild.length === 0 || nonWild.every(x => x === nonWild[0]);
    if (allSame) {
      const sym = nonWild.length ? nonWild[0] : 'fork'; mult = PAY3[sym]; why = `Three ${sym.toUpperCase()}`;
      if (sym === 'flame' && M.sum('flameMult')) mult *= M.sum('flameMult');
    } else {
      const coins = s.filter(x => x === 'coin').length;
      if (coins >= 2) { mult = 3; why = 'Two coins'; }
    }
    const ret = Math.round(bet * mult * (mult ? G.roundFactor() : 1));
    if (mult >= 30) sfx.bigwin();
    G.crtMsg([{ t: s.map(x => x === '666' ? '666' : x.toUpperCase()).join(' '), font: '700 54px Oswald', color: '#ffd34d' }], 2.5);
    G.resolveRound({ game: 'Slots', bet, ret, lines: mult ? [`${why}: ${bet} × ${mult} = ${ret}`] : [], head: s.map(x => `<span class="pill">${x === '666' ? '666' : x}</span>`).join(' ') });
    this.betting.sweep(); this.phase = 'bet';
  }
}
