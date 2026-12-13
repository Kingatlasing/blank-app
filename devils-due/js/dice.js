// Physics dice (cannon-es). Weighted dice really are weighted: the collision box is offset from the centre of mass.
import * as THREE from 'three';
import { dress, propURL } from './models.js';
import * as CANNON from 'cannon-es';
import { dieFaceTexs, metalTex } from './textures.js';
import { Betting } from './betting.js';
import { sfx } from './audio.js';

const FACE_ORDER = [2, 5, 1, 6, 3, 4]; // +x,-x,+y,-y,+z,-z
const FACE_AXIS = { 1: [0, 1, 0], 6: [0, -1, 0], 2: [1, 0, 0], 5: [-1, 0, 0], 3: [0, 0, 1], 4: [0, 0, -1] };
const texCache = {};
function dieMats(style) {
  if (!texCache[style]) { const t = dieFaceTexs(style); texCache[style] = FACE_ORDER.map(f => new THREE.MeshStandardMaterial({ map: t[f], roughness: 0.45, metalness: style === 'gold' ? 0.6 : 0.05, transparent: style === 'glass', opacity: style === 'glass' ? 0.85 : 1 })); }
  return texCache[style].map(m => m.clone());
}

export class DiceTray {
  // parent: THREE group (tray placed in its local space). w,d: inner size; floorY local
  constructor(G, parent, center, w, d, opts = {}) {
    this.G = G; this.parent = parent; this.center = center.clone(); this.w = w; this.d = d; this.size = opts.size || 0.075;
    this.dice = []; this.bodies = [];
    // visuals
    const wallM = new THREE.MeshStandardMaterial({ color: opts.wallColor || 0x3a1a10, roughness: 0.6 });
    const feltM = new THREE.MeshStandardMaterial({ color: opts.felt || 0x5a1410, roughness: 0.95 });
    const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, d), feltM); floor.position.copy(center); floor.position.y -= 0.01; parent.add(floor); floor.receiveShadow = true; this.standins = [];
    const H = 0.14, T = 0.04;
    const walls = [[0, -d / 2 - T / 2, w + T * 2, T], [0, d / 2 + T / 2, w + T * 2, T], [-w / 2 - T / 2, 0, T, d], [w / 2 + T / 2, 0, T, d]];
    for (const [x, z, sx, sz] of walls) { const m = new THREE.Mesh(new THREE.BoxGeometry(sx, H, sz), wallM); m.position.set(center.x + x, center.y + H / 2, center.z + z); parent.add(m); this.standins.push(m); }
    // Meshy dice tray around the play area (the physics walls stay where they are); keep the felt floor so dice read clearly
    dress(parent, this.standins, propURL('dice_tray'), { w: w + 0.16, h: 0.2, d: d + 0.16, x: center.x, y: center.y - 0.04, z: center.z });
    // physics (world space)
    parent.updateMatrixWorld(true);
    const q = new THREE.Quaternion(); parent.getWorldQuaternion(q); this.q = q;
    const add = (lx, ly, lz, hx, hy, hz) => {
      const p = parent.localToWorld(new THREE.Vector3(center.x + lx, center.y + ly, center.z + lz));
      const b = new CANNON.Body({ mass: 0, material: G.physMat.wall }); b.addShape(new CANNON.Box(new CANNON.Vec3(hx, hy, hz)));
      b.position.set(p.x, p.y, p.z); b.quaternion.set(q.x, q.y, q.z, q.w); G.world.addBody(b); return b;
    };
    add(0, -0.05, 0, w / 2 + 0.2, 0.05, d / 2 + 0.2);
    add(0, 0.5, -d / 2 - 0.05, w / 2 + 0.2, 0.6, 0.05); add(0, 0.5, d / 2 + 0.05, w / 2 + 0.2, 0.6, 0.05);
    add(-w / 2 - 0.05, 0.5, 0, 0.05, 0.6, d / 2 + 0.2); add(w / 2 + 0.05, 0.5, 0, 0.05, 0.6, d / 2 + 0.2);
    add(0, 1.1, 0, w / 2 + 0.2, 0.05, d / 2 + 0.2); // lid so nothing escapes
  }
  clear() {
    this.dice.forEach(d => { this.parent.remove(d.mesh); this.G.world.removeBody(d.body); });
    this.dice = [];
  }
  makeDie(style, weightFace, strength = 0.2) {
    const s = this.size, h = s / 2;
    const body = new CANNON.Body({ mass: 0.03, material: this.G.physMat.die, linearDamping: 0.08, angularDamping: 0.08, allowSleep: true, sleepSpeedLimit: 0.08, sleepTimeLimit: 0.3 });
    const off = new CANNON.Vec3(0, 0, 0); const vis = new THREE.Vector3();
    if (weightFace) { const a = FACE_AXIS[weightFace]; const k = s * strength; off.set(a[0] * k, a[1] * k, a[2] * k); vis.set(a[0] * k, a[1] * k, a[2] * k); }
    body.addShape(new CANNON.Box(new CANNON.Vec3(h, h, h)), off);
    const geo = new THREE.BoxGeometry(s, s, s, 2, 2, 2);
    // round the corners a little
    const p = geo.attributes.position; const v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const l = v.length(); if (l > h * 1.4) v.multiplyScalar(0.94); p.setXYZ(i, v.x, v.y, v.z); }
    geo.computeVertexNormals();
    const inner = new THREE.Mesh(geo, dieMats(style)); inner.position.copy(vis); inner.castShadow = true;
    const mesh = new THREE.Group(); mesh.add(inner); this.parent.add(mesh);
    body.addEventListener('collide', e => { const iv = Math.abs(e.contact.getImpactVelocityAlongNormal()); if (iv > 0.6) sfx.dice(); });
    this.G.world.addBody(body);
    return { body, mesh, inner, style, weightFace, value: 0, selected: false };
  }
  // fromSide: -1 throw from local -x toward +x, +1 from +x toward -x
  throwDice(list, fromSide = -1) {
    list.forEach((d, i) => {
      const lp = new THREE.Vector3(this.center.x + fromSide * (this.w / 2 - 0.08), this.center.y + 0.35 + i * 0.05, this.center.z + (i - (list.length - 1) / 2) * 0.09);
      const wp = this.parent.localToWorld(lp);
      d.body.position.set(wp.x, wp.y, wp.z);
      const qq = new CANNON.Quaternion(); qq.setFromEuler(Math.random() * 6, Math.random() * 6, Math.random() * 6); d.body.quaternion.copy(qq);
      const lv = new THREE.Vector3(-fromSide * (2.2 + Math.random() * 1.2), 0.4 + Math.random() * 0.6, (Math.random() - 0.5) * 1.4).applyQuaternion(this.q);
      d.body.velocity.set(lv.x, lv.y, lv.z);
      d.body.angularVelocity.set((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40);
      d.body.wakeUp(); d.value = 0;
    });
    this.settleT = 0; this.rolling = true; this.timeout = 7;
  }
  sync() {
    const inv = this.parent.matrixWorld.clone().invert();
    for (const d of this.dice) {
      const wp = new THREE.Vector3(d.body.position.x, d.body.position.y, d.body.position.z).applyMatrix4(inv);
      d.mesh.position.copy(wp);
      const wq = new THREE.Quaternion(d.body.quaternion.x, d.body.quaternion.y, d.body.quaternion.z, d.body.quaternion.w);
      d.mesh.quaternion.copy(this.q.clone().invert().multiply(wq));
    }
  }
  readFace(d) {
    const q = new THREE.Quaternion(d.body.quaternion.x, d.body.quaternion.y, d.body.quaternion.z, d.body.quaternion.w);
    let best = 1, by = -9;
    for (const [f, a] of Object.entries(FACE_AXIS)) { const v = new THREE.Vector3(...a).applyQuaternion(q); if (v.y > by) { by = v.y; best = +f; } }
    return best;
  }
  update(dt) {
    this.sync();
    if (!this.rolling) return false;
    this.timeout -= dt;
    const still = this.dice.every(d => d.body.sleepState === CANNON.Body.SLEEPING || (d.body.velocity.length() < 0.03 && d.body.angularVelocity.length() < 0.15));
    this.settleT = still ? this.settleT + dt : 0;
    if (this.settleT > 0.45 || this.timeout < 0) {
      // cocked die (leaning on a wall)? nudge it
      const cocked = this.dice.find(d => { const q = new THREE.Quaternion(d.body.quaternion.x, d.body.quaternion.y, d.body.quaternion.z, d.body.quaternion.w); return Math.max(...Object.values(FACE_AXIS).map(a => new THREE.Vector3(...a).applyQuaternion(q).y)) < 0.9; });
      if (cocked && this.timeout > -3) { cocked.body.wakeUp(); cocked.body.velocity.set(0, 1.2, 0); cocked.body.angularVelocity.set(6, 0, 6); this.settleT = 0; return false; }
      this.rolling = false; this.dice.forEach(d => d.value = this.readFace(d)); return true;
    }
    return false;
  }
}

// ------------------------------------------------------------------ casino dice table
const BETS2 = [
  { key: 'under', label: 'UNDER 7', mult: 1, test: (v, s) => s < 7 }, { key: 'seven', label: 'SEVEN', mult: 4, test: (v, s) => s === 7 },
  { key: 'over', label: 'OVER 7', mult: 1, test: (v, s) => s > 7 }, { key: 'doubles', label: 'DOUBLES', mult: 4, test: v => v[0] === v[1], dbl: true },
  { key: 'snake', label: 'SNAKE EYES', mult: 30, test: v => v[0] === 1 && v[1] === 1, dbl: true }, { key: 'box', label: 'BOXCARS', mult: 30, test: v => v[0] === 6 && v[1] === 6, dbl: true },
  { key: 'field', label: 'FIELD 2-3-4-9-10-11-12', mult: 1, test: (v, s) => [2, 3, 4, 9, 10, 11, 12].includes(s), field: true },
];
const BETS3 = [
  { key: 'small', label: 'SMALL 3-10', mult: 1, test: (v, s) => s <= 10 }, { key: 'big', label: 'BIG 11-18', mult: 1, test: (v, s) => s >= 11 },
  { key: 'te', label: 'TEN or ELEVEN', mult: 3, test: (v, s) => s === 10 || s === 11 }, { key: 'pair', label: 'ANY PAIR', mult: 1, test: v => v[0] === v[1] || v[1] === v[2] || v[0] === v[2], dbl: true },
  { key: 'triple', label: 'ANY TRIPLE', mult: 30, test: v => v[0] === v[1] && v[1] === v[2], dbl: true },
  { key: 'hell', label: 'TRIPLE SIX', mult: 150, test: v => v[0] === 6 && v[1] === 6 && v[2] === 6, dbl: true },
];

export class DiceTable {
  constructor(G, pos, rotY) {
    this.G = G; this.name = 'Hellbones'; this.key = 'dice';
    const g = this.group = new THREE.Group(); g.position.copy(pos); g.rotation.y = rotY; G.hell.add(g);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.3, 0.12, 6), new THREE.MeshStandardMaterial({ map: metalTex('#3a3a30'), metalness: 0.4, roughness: 0.7 }));
    top.position.y = 0.84; g.add(top);
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.55, 0.8, 8), new THREE.MeshStandardMaterial({ map: metalTex('#2a2a24'), metalness: 0.5 }));
    pedestal.position.y = 0.4; g.add(pedestal);
    dress(g, [top, pedestal], propURL('card_table'), { w: 2.5, h: 0.86, d: 1.55, z: -0.05 });
    g.updateMatrixWorld(true);
    this.tray = new DiceTray(G, g, new THREE.Vector3(0, 0.92, -0.35), 1.3, 0.55);
    this.view = { pos: new THREE.Vector3(0, 1.95, 1.5), look: new THREE.Vector3(0, 1.08, -0.7) };
    this.playView = { pos: new THREE.Vector3(0, 1.85, 0.45), look: new THREE.Vector3(0, 0.9, -0.36) };
    this.phase = 'bet';
    this.buildFelt();
  }
  betDefs() { return this.G.state.tableMods.die3 ? BETS3 : BETS2; }
  buildFelt() {
    const G = this.G, g = this.group;
    if (this.feltGroup) { g.remove(this.feltGroup); this.feltGroup.children.forEach(c => G.interact.remove(c)); }
    const fg = this.feltGroup = new THREE.Group(); g.add(fg);
    const defs = this.betDefs(); const n = defs.length; const W = 1.7, cellW = W / Math.ceil(n / 2), cellH = 0.2;
    const spots = [];
    defs.forEach((b, i) => {
      const row = i < Math.ceil(n / 2) ? 0 : 1, col = row ? i - Math.ceil(n / 2) : i;
      const cols = row ? n - Math.ceil(n / 2) : Math.ceil(n / 2);
      const x = (col - (cols - 1) / 2) * cellW, z = 0.12 + row * (cellH + 0.03);
      const c = document.createElement('canvas'); c.width = 320; c.height = 112; const cg = c.getContext('2d');
      cg.fillStyle = b.mult >= 30 ? '#6a1410' : '#1d4a26'; cg.fillRect(0, 0, 320, 112);
      cg.strokeStyle = '#efe4c8'; cg.lineWidth = 6; cg.strokeRect(4, 4, 312, 104);
      cg.fillStyle = '#efe4c8'; cg.textAlign = 'center'; cg.font = `700 ${b.label.length > 14 ? 26 : 38}px Oswald, Impact`; cg.fillText(b.label, 160, 52);
      cg.fillStyle = '#ffd34d'; cg.font = '700 28px Oswald'; cg.fillText(`pays ${b.mult}x`, 160, 92);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(cellW * 0.95, cellH), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
      m.rotation.x = -Math.PI / 2; m.position.set(x, 0.905, z); fg.add(m);
      const sp = { key: b.key, pos: new THREE.Vector3(x + cellW * 0.32, 0.905, z), def: b }; spots.push(sp);
      G.interact.add(m, { onClick: () => this.betting.place(b.key), enabled: () => G.activeGame === this && this.phase === 'bet', label: () => `${b.label} · pays ${this.multFor(b)}x · bet ${this.betting.bets[b.key] || 0}`, hover: on => m.material.emissive.setHex(on ? 0x332200 : 0) });
    });
    if (this.betting) this.betting.sweep();
    this.betting = new Betting(G, g, spots, { scale: 0.85 });
    this.ndice = G.state.tableMods.die3 ? 3 : 2;
  }
  multFor(b) { let m = b.mult; if (b.dbl) m += this.G.mods.sum('doublesMult'); return m; }
  enter() {
    this.phase = 'bet'; const G = this.G;
    if ((G.state.tableMods.die3 ? 3 : 2) !== this.ndice) this.buildFelt();
    G.ui.info(`Hellbones: bet on the ${this.ndice} dice, then throw.`); G.ui.chips(true); this.actions();
  }
  actions() {
    const b = this.betting;
    this.G.ui.actions([{ label: 'Undo', fn: () => b.undo() }, { label: 'Clear', fn: () => b.clear() }, { label: 'Repeat', fn: () => b.repeat(), dis: !b.last }, { label: 'Throw', cls: 'go', fn: () => this.roll() }]);
  }
  canLeave() { return this.phase === 'bet' && this.betting.total() === 0; }
  roll() {
    const G = this.G; if (this.phase !== 'bet') return; if (!G.canPlayRound()) return;
    if (this.betting.total() <= 0) { G.ui.toast('Place a bet first'); return; }
    this.betting.commit(); this.phase = 'roll'; G.ui.actions([]); G.ui.chips(false); G.ui.info('The bones fly...'); G.flyTo(this.playView, this, 0.6);
    this.tray.clear();
    const style = G.state.diceStyle || 'bone'; const wf = style === 'blood' ? 6 : style === 'obsidian' ? 1 : 0;
    for (let i = 0; i < this.ndice; i++) this.tray.dice.push(this.tray.makeDie(style, wf, 0.1));
    this.tray.throwDice(this.tray.dice, -1); this.rethrows = this.G.mods.sum('rethrow'); this.luckUsed = false;
  }
  update(dt) {
    if (this.tray.update(dt) && this.phase === 'roll') this.afterRoll();
  }
  afterRoll() {
    const G = this.G;
    // Luck: sometimes the worst die tumbles over once more on its own
    if (!this.luckUsed && G.luck() && Math.random() < G.luck() * 0.07) {
      this.luckUsed = true; const worst = this.tray.dice.reduce((a, b) => (a.value <= b.value ? a : b));
      G.ui.toast('🍀 Luck!', 'A die tumbles again'); this.tray.throwDice([worst], -1); this.tray.rolling = true; return;
    }
    const v = this.tray.dice.map(d => d.value);
    const s = v.reduce((a, b) => a + b, 0);
    if (this.rethrows > 0) {
      this.phase = 'pick';
      G.ui.info(`Rolled ${v.join(' + ')} = ${s}. Knucklebone: tap a die to rethrow it, or Keep.`);
      this.tray.dice.forEach(d => G.interact.add(d.inner, { onClick: () => this.rethrowOne(d), enabled: () => this.phase === 'pick', label: () => 'Rethrow this die', hover: on => d.inner.material.forEach(m => m.emissive.setHex(on ? 0x553300 : 0)) }));
      G.ui.actions([{ label: 'Keep', cls: 'go', fn: () => this.resolve() }]);
      return;
    }
    this.resolve();
  }
  rethrowOne(d) {
    this.rethrows--; this.G.useCharge('bone'); this.tray.dice.forEach(x => this.G.interact.remove(x.inner)); d.inner.material.forEach(m => m.emissive.setHex(0));
    this.phase = 'roll'; this.G.ui.actions([]); this.tray.throwDice([d], -1); this.tray.rolling = true;
  }
  resolve() {
    const G = this.G; this.tray.dice.forEach(x => G.interact.remove(x.inner));
    const v = this.tray.dice.map(d => d.value), s = v.reduce((a, b) => a + b, 0);
    let ret = 0; const lines = [];
    for (const [k, amt] of Object.entries(this.betting.bets)) {
      const b = this.betDefs().find(x => x.key === k); if (!b) continue;
      if (b.test(v, s)) {
        let m = this.multFor(b); if (b.field && (s === 2 || s === 12)) m += 1;
        const profit = Math.round(amt * m * G.roundFactor()); ret += amt + profit; lines.push(`${b.label}: ${amt} × ${m} = +${profit}`);
      }
    }
    G.crtMsg([{ t: v.join(' · '), font: '700 110px Oswald', color: '#e8dcc0' }, { t: '= ' + s, font: '700 70px Oswald', color: '#ffd34d' }], 2.5);
    G.resolveRound({ game: 'Hellbones', bet: this.betting.total(), ret, lines, head: `<b>${v.join(' + ')} = ${s}</b>` });
    this.betting.sweep(); this.phase = 'bet';
  }
}

// ------------------------------------------------------------------ the intro duel
export class Duel {
  constructor(G, parent, center, opts = {}) {
    this.G = G; this.parent = parent;
    this.tray = opts.tray || new DiceTray(G, parent, center, 1.1, 0.75, { felt: 0x2a1a12, wallColor: 0x4a3420, size: 0.085 });
    this.score = [0, 0]; this.round = 1;
  }
  start(onDone) {
    this.onDone = onDone; this.score = [0, 0]; this.round = 1; this.playerTurn();
  }
  info() { return `Round ${this.round}   ·   You ${this.score[0]} - ${this.score[1]} Devil`; }
  playerTurn() {
    const G = this.G; this.tray.clear(); this.phase = 'p-ready';
    G.ui.info(this.info() + '. Your throw.');
    G.ui.actions([{ label: 'Throw the bones', cls: 'go', fn: () => this.pThrow() }]);
  }
  pThrow() {
    const G = this.G; G.ui.actions([]); this.phase = 'p-roll';
    this.tray.clear();
    this.mine = [0, 1, 2].map(() => this.tray.makeDie('bone', 0)); this.tray.dice = [...this.mine];
    this.tray.throwDice(this.mine, 1); this.rethrown = false;
  }
  update(dt) {
    if (!this.tray.update(dt)) return;
    const G = this.G;
    if (this.phase === 'p-roll') {
      const v = this.mine.map(d => d.value), s = v.reduce((a, b) => a + b, 0);
      if (this.rethrown) { this.pTotal = s; this.devilTurn(); return; }
      this.phase = 'p-pick';
      G.ui.info(`${this.info()}. You rolled ${v.join(' + ')} = ${s}. Tap dice to rethrow (once), or Stand.`);
      this.mine.forEach(d => G.interact.add(d.inner, { onClick: () => { d.selected = !d.selected; d.inner.material.forEach(m => m.emissive.setHex(d.selected ? 0x884400 : 0)); this.pickActions(); }, enabled: () => this.phase === 'p-pick', label: () => d.selected ? 'Keep this die' : 'Rethrow this die' }));
      this.pickActions();
    } else if (this.phase === 'd-roll') {
      const v = this.theirs.map(d => d.value), s = v.reduce((a, b) => a + b, 0);
      if (!this.dRethrown) {
        const low = this.theirs.filter(d => d.value <= 2);
        if (low.length && s < 11) { this.dRethrown = true; G.devilSay(['Hm. Not good enough for me.', 'Let me fix that.', 'Again.'][Math.floor(Math.random() * 3)]); this.tray.throwDice(low, -1); return; }
      }
      this.dTotal = s; this.phase = 'cmp'; this.compare();
    }
  }
  pickActions() {
    const n = this.mine.filter(d => d.selected).length;
    this.G.ui.actions([{ label: n ? `Rethrow ${n}` : 'Rethrow', cls: 'teal', dis: !n, fn: () => this.pRethrow() }, { label: 'Stand', cls: 'go', fn: () => { this.clearPick(); this.pTotal = this.mine.reduce((a, d) => a + d.value, 0); this.devilTurn(); } }]);
  }
  clearPick() { this.mine.forEach(d => { this.G.interact.remove(d.inner); d.inner.material.forEach(m => m.emissive.setHex(0)); }); }
  pRethrow() {
    const sel = this.mine.filter(d => d.selected); this.clearPick(); sel.forEach(d => d.selected = false);
    this.rethrown = true; this.phase = 'p-roll'; this.G.ui.actions([]); this.tray.throwDice(sel, 1);
  }
  devilTurn() {
    const G = this.G; this.phase = 'd-wait'; G.ui.actions([]);
    G.ui.info(`${this.info()}. You have ${this.pTotal}. The Devil throws...`);
    setTimeout(() => {
      this.theirs = [0, 1, 2].map(() => this.tray.makeDie('blood', 6, 0.09)); this.tray.dice = [...this.mine, ...this.theirs];
      this.dRethrown = false; this.phase = 'd-roll'; this.tray.throwDice(this.theirs, -1);
    }, 900);
  }
  compare() {
    const G = this.G; const p = this.pTotal, d = this.dTotal;
    let msg;
    if (p > d) { this.score[0]++; msg = `You ${p} vs Devil ${d}. You take the round!`; sfx.win(); G.devilSay(['Beginner\'s luck.', 'Cute.', 'Enjoy it while your heart beats.'][Math.floor(Math.random() * 3)], 'angry'); }
    else if (d > p) { this.score[1]++; msg = `You ${p} vs Devil ${d}. The Devil takes it.`; sfx.laugh(); G.devilSay(['Heh heh heh.', 'Tick tock, sinner.', 'Did you think I lose?'][Math.floor(Math.random() * 3)], 'laugh'); }
    else { msg = `Tie at ${p}. Throw again.`; G.devilSay('A tie? Again.'); }
    G.ui.info(msg + `   ·   You ${this.score[0]} - ${this.score[1]} Devil`);
    if (this.score[0] === 2 || this.score[1] === 2) {
      const won = this.score[0] === 2;
      G.ui.actions([{ label: 'Continue', cls: 'go', fn: () => { G.ui.actions([]); G.ui.info(''); this.tray.clear(); this.onDone(won); } }]);
    } else {
      if (p !== d) this.round++;
      G.ui.actions([{ label: 'Next round', cls: 'go', fn: () => this.playerTurn() }]);
    }
  }
}
