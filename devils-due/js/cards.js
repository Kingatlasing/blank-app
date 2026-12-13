// Card tables: Blackjack vs the Devil, and Devil's Draw (jacks-or-better draw poker).
import * as THREE from 'three';
import { cardTex, cardBackTex, metalTex } from './textures.js';
import { dress, propURL } from './models.js';
import { Betting } from './betting.js';
import { sfx } from './audio.js';

const CW = 0.11, CH = 0.21;
const RANKS = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'], SUITS = ['♠', '♥', '♦', '♣'];
export const cardName = c => RANKS[c.r] + SUITS[c.s];

function makeShoe(decks) { const d = []; for (let k = 0; k < decks; k++) for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) d.push({ r, s }); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; }

class CardMesh {
  constructor(card, parent) {
    this.card = card; this.g = new THREE.Group();
    const geo = new THREE.PlaneGeometry(CW, CH);
    const f = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: cardTex(card.r, card.s), roughness: 0.6 }));
    f.rotation.x = -Math.PI / 2; f.position.y = 0.0006; this.g.add(f); this.front = f;
    const b = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: cardBackTex(), roughness: 0.6 }));
    b.rotation.x = Math.PI / 2; b.position.y = -0.0006; this.g.add(b);
    f.castShadow = true; parent.add(this.g); this.parent = parent; this.anim = null;
  }
  // move from current to target over dur; faceUp end state
  to(pos, faceUp, dur = 0.45, delay = 0, rotY = 0) {
    this.anim = { from: this.g.position.clone(), to: pos.clone(), fz: this.g.rotation.z, tz: faceUp ? 0 : Math.PI, fy: this.g.rotation.y, ty: rotY, t: -delay, dur, snd: false };
  }
  update(dt) {
    const a = this.anim; if (!a) return true;
    a.t += dt; if (a.t < 0) return false;
    if (!a.snd) { a.snd = true; sfx.card(); }
    const k = Math.min(1, a.t / a.dur), e = 1 - Math.pow(1 - k, 3);
    this.g.position.lerpVectors(a.from, a.to, e); this.g.position.y += Math.sin(k * Math.PI) * 0.08;
    this.g.rotation.z = a.fz + (a.tz - a.fz) * e; this.g.rotation.y = a.fy + (a.ty - a.fy) * e;
    if (k >= 1) { this.anim = null; return true; }
    return false;
  }
  dispose() { this.parent.remove(this.g); }
}

function feltTable(G, parent, title, lines, color = '#1d4a26') {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 600; const g = c.getContext('2d');
  const gr = g.createRadialGradient(512, 80, 50, 512, 300, 700); gr.addColorStop(0, color); gr.addColorStop(1, '#0c2412');
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 600);
  g.strokeStyle = '#d9b562'; g.lineWidth = 5; g.beginPath(); g.arc(512, -200, 640, 0.2 * Math.PI, 0.8 * Math.PI); g.stroke();
  g.fillStyle = '#e9d39a'; g.textAlign = 'center'; g.font = '400 54px "Rubik Dirt", Impact'; g.fillText(title, 512, 300);
  g.font = '600 28px Oswald'; lines.forEach((l, i) => g.fillText(l, 512, 350 + i * 36));
  g.strokeStyle = '#e9d39a'; g.lineWidth = 4; g.beginPath(); g.arc(512, 500, 60, 0, 7); g.stroke();
  g.font = '700 26px Oswald'; g.fillText('BET', 512, 508);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.1, 1.3), new THREE.MeshStandardMaterial({ map: metalTex('#2e2a22'), metalness: 0.4, roughness: 0.7 }));
  top.position.y = 0.84; parent.add(top); const parts = [top];
  const felt = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 1.17), new THREE.MeshStandardMaterial({ map: t, roughness: 0.95 }));
  felt.rotation.x = -Math.PI / 2; felt.position.y = 0.892; parent.add(felt); felt.receiveShadow = true;
  const pad = new THREE.Mesh(new THREE.CircleGeometry(0.12, 24), new THREE.MeshBasicMaterial({ color: 0xffd34d, transparent: true, opacity: 0, depthWrite: false }));
  pad.rotation.x = -Math.PI / 2; pad.position.set(0, 0.895, (500 / 600 - 0.5) * 1.17); parent.add(pad);
  for (const [x, z] of [[-0.95, -0.5], [0.95, -0.5], [-0.95, 0.5], [0.95, 0.5]]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.8, 8), new THREE.MeshStandardMaterial({ color: 0x241a12 })); leg.position.set(x, 0.4, z); parent.add(leg); parts.push(leg);
  }
  const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.28), new THREE.MeshStandardMaterial({ color: 0x2a0c08, roughness: 0.5 }));
  shoe.position.set(0.78, 0.95, -0.38); shoe.rotation.x = -0.2; parent.add(shoe);
  // Meshy card table under the felt
  dress(parent, parts, propURL('card_table'), { w: 2.45, h: 0.885, d: 1.5, z: -0.05 });
  return { pad, padPos: pad.position.clone() };
}

class CardGame {
  constructor(G, pos, rotY) {
    this.G = G; const g = this.group = new THREE.Group(); g.position.copy(pos); g.rotation.y = rotY; G.hell.add(g);
    this.cards = []; this.phase = 'bet'; this.shoe = makeShoe(6);
    this.shoePos = new THREE.Vector3(0.78, 1.0, -0.38);
    this.view = { pos: new THREE.Vector3(0, 1.72, 1.35), look: new THREE.Vector3(0, 1.12, -0.8) };
    // close-up over the felt while a hand is in play, so you can read every card
    this.playView = { pos: new THREE.Vector3(0, 1.42, 0.55), look: new THREE.Vector3(0, 0.88, -0.1) };
  }
  draw() { if (this.shoe.length < 60) { this.shoe = makeShoe(6); this.G.ui.toast('The Devil shuffles the shoe'); } return this.shoe.pop(); }
  deal(card, pos, faceUp, delay = 0) {
    const m = new CardMesh(card, this.group); m.g.position.copy(this.shoePos); m.g.rotation.z = Math.PI; m.to(pos, faceUp, 0.45, delay); this.cards.push(m); return m;
  }
  clearCards() { this.cards.forEach(c => c.dispose()); this.cards = []; }
  busy() { return this.cards.some(c => c.anim); }
  update(dt) { this.cards.forEach(c => c.update(dt)); if (this.waitAnim && !this.busy()) { const f = this.waitAnim; this.waitAnim = null; f(); } }
  after(f) { this.waitAnim = f; }
  canLeave() { return this.phase === 'bet' && this.betting.total() === 0; }
}

// ------------------------------------------------------------------ Blackjack
export function handValue(cards) {
  let t = 0, aces = 0; for (const c of cards) { const v = c.r === 1 ? 11 : Math.min(10, c.r); t += v; if (c.r === 1) aces++; }
  while (t > 21 && aces) { t -= 10; aces--; } return { total: t, soft: aces > 0 };
}
export class Blackjack extends CardGame {
  constructor(G, pos, rotY) {
    super(G, pos, rotY); this.name = 'Blackjack'; this.key = 'blackjack';
    const { pad, padPos } = feltTable(G, this.group, 'BLACKJACK', ['PAYS 3 TO 2', 'THE DEVIL STANDS ON ALL 17s'], '#5a1410');
    this.betting = new Betting(G, this.group, [{ key: 'bet', pos: padPos }], { scale: 1.1 });
    G.interact.add(pad, { onClick: () => this.betting.place('bet'), enabled: () => G.activeGame === this && this.phase === 'bet', label: () => `BET: ${this.betting.total()} (tap to add chip)`, hover: on => pad.material.opacity = on ? 0.2 : 0 });
  }
  enter() { this.phase = 'bet'; this.G.ui.info('Tap the BET circle with a chip, then Deal. Beat the Devil without going over 21.'); this.G.ui.chips(true); this.actions(); }
  actions() { const b = this.betting; this.G.ui.actions([{ label: 'Undo', fn: () => b.undo() }, { label: 'Clear', fn: () => b.clear() }, { label: 'Repeat', fn: () => b.repeat(), dis: !b.last }, { label: 'Deal', cls: 'go', fn: () => this.start() }]); }
  pPos(i) { return new THREE.Vector3(-0.1 + i * 0.075, 0.9 + i * 0.001, 0.12); }
  dPos(i) { return new THREE.Vector3(-0.1 + i * 0.13, 0.9, -0.32); }
  start() {
    const G = this.G; if (this.phase !== 'bet') return; if (!G.canPlayRound()) return;
    if (this.betting.total() <= 0) { G.ui.toast('Bet first'); return; }
    this.betting.commit(); this.phase = 'deal'; G.ui.actions([]); G.ui.chips(false); this.clearCards(); G.flyTo(this.playView, this, 0.7);
    this.p = [this.draw(), this.draw()]; this.d = [this.draw(), this.draw()]; this.doubled = false;
    this.pm = [this.deal(this.p[0], this.pPos(0), true, 0)]; this.dm = [this.deal(this.d[0], this.dPos(0), true, 0.25)];
    this.pm.push(this.deal(this.p[1], this.pPos(1), true, 0.5)); this.dm.push(this.deal(this.d[1], this.dPos(1), false, 0.75));
    this.after(() => {
      if (G.mods.sum('thirdEye')) { this.dm[1].to(this.dPos(1).add(new THREE.Vector3(0, 0.03, 0.03)), false, 0.2); G.ui.toast('Third Eye', `The Devil's hole card is ${cardName(this.d[1])}`); }
      const pv = handValue(this.p).total, dv = handValue(this.d).total;
      if (pv === 21 || dv === 21) { this.reveal(() => this.settle()); return; }
      this.playerTurn();
    });
  }
  playerTurn() {
    const G = this.G; this.phase = 'player'; const v = handValue(this.p);
    G.ui.info(`You: ${v.soft && v.total < 21 ? 'soft ' : ''}${v.total}   ·   Devil shows ${cardName(this.d[0])}`);
    const canDouble = this.p.length === 2 && G.state.chips >= this.betting.total();
    G.ui.actions([{ label: 'Hit', cls: 'teal', fn: () => this.hit() }, { label: 'Stand', cls: 'go', fn: () => this.stand() }, { label: 'Double', dis: !canDouble, fn: () => this.double() }]);
  }
  hit() {
    const G = this.G; G.ui.actions([]); let c = this.draw();
    // Luck: a busting card sometimes slips back into the shoe
    if (G.luck() && handValue([...this.p, c]).total > 21 && Math.random() < G.luck() * 0.06) { G.ui.toast('🍀 Luck!', 'The Devil fumbles the card'); c = this.draw(); }
    this.p.push(c); this.pm.push(this.deal(c, this.pPos(this.p.length - 1), true));
    this.after(() => { const v = handValue(this.p).total; if (v > 21) { G.ui.info(`Bust with ${v}.`); this.reveal(() => this.settle()); } else if (v === 21) this.stand(); else this.playerTurn(); });
  }
  double() {
    const G = this.G, amt = this.betting.total(); G.state.chips -= amt; this.betting.bets.bet += amt; this.betting.redraw('bet'); G.ui.refresh(); sfx.chips();
    this.doubled = true; G.ui.actions([]); const c = this.draw(); this.p.push(c); this.pm.push(this.deal(c, this.pPos(this.p.length - 1), true, 0, Math.PI / 2));
    this.after(() => { const v = handValue(this.p).total; this.reveal(() => v > 21 ? this.settle() : this.dealerPlay()); });
  }
  stand() { this.G.ui.actions([]); this.reveal(() => this.dealerPlay()); }
  reveal(cb) { this.dm[1].to(this.dPos(1), true, 0.35); this.after(cb); }
  dealerPlay() {
    const G = this.G; this.phase = 'dealer';
    const step = () => {
      const v = handValue(this.d).total; G.ui.info(`Devil has ${v}...`);
      if (v < 17) { const c = this.draw(); this.d.push(c); this.dm.push(this.deal(c, this.dPos(this.d.length - 1), true, 0.35)); this.after(step); }
      else this.settle();
    };
    step();
  }
  settle() {
    const G = this.G, bet = this.betting.total();
    const pv = handValue(this.p).total, dv = handValue(this.d).total;
    const pbj = pv === 21 && this.p.length === 2, dbj = dv === 21 && this.d.length === 2;
    let ret = 0, why;
    const f = G.roundFactor();
    if (pv > 21) { why = `Bust (${pv})`; G.devilSay('Greedy. I like it.', 'laugh'); }
    else if (pbj && !dbj) { const m = 1.5 + G.mods.sum('bjPay'); ret = bet + Math.round(bet * m * f); why = `BLACKJACK pays ${m}:1`; G.devilSay('Tch.', 'angry'); }
    else if (dbj && !pbj) { why = 'The Devil has Blackjack'; G.devilSay('Twenty-one. Naturally.', 'laugh'); }
    else if (dv > 21) { if (G.mods.sum('bustBonus')) G.useCharge('shovel'); ret = bet + Math.round(bet * f) + (G.mods.sum('bustBonus') ? bet : 0); why = `Devil busts (${dv})${G.mods.sum('bustBonus') ? ' + Shovel bonus' : ''}`; G.devilSay('Hmph.', 'angry'); }
    else if (pv > dv) { ret = bet + Math.round(bet * f); why = `${pv} beats ${dv}`; }
    else if (pv === dv) { ret = bet; why = `Push at ${pv}`; }
    else { why = `${dv} beats ${pv}`; G.devilSay(['Mine.', 'The house thanks you.'][Math.floor(Math.random() * 2)], 'grin'); }
    G.resolveRound({ game: 'Blackjack', bet, ret, lines: [why], head: `<b>You ${pv}</b> vs <b>Devil ${dv}</b>` });
    this.betting.sweep(); this.phase = 'bet';
    setTimeout(() => { if (this.phase === 'bet' && this.G.activeGame !== this) this.clearCards(); }, 100);
  }
}

// ------------------------------------------------------------------ Devil's Draw (Jacks or Better)
const PAYS = [['Royal Flush', 250], ['Straight Flush', 50], ['Four of a Kind', 25], ['Full House', 9], ['Flush', 6], ['Straight', 4], ['Three of a Kind', 3], ['Two Pair', 2], ['Jacks or Better', 1]];
export function rankHand(cards, tens) {
  const rs = cards.map(c => c.r === 1 ? 14 : c.r).sort((a, b) => a - b);
  const flush = cards.every(c => c.s === cards[0].s);
  const uniq = [...new Set(rs)];
  let straight = uniq.length === 5 && (rs[4] - rs[0] === 4 || rs.join() === '2,3,4,5,14');
  const counts = {}; rs.forEach(r => counts[r] = (counts[r] || 0) + 1);
  const cv = Object.values(counts).sort((a, b) => b - a);
  if (straight && flush && rs[0] === 10) return 0;
  if (straight && flush) return 1;
  if (cv[0] === 4) return 2;
  if (cv[0] === 3 && cv[1] === 2) return 3;
  if (flush) return 4;
  if (straight) return 5;
  if (cv[0] === 3) return 6;
  if (cv[0] === 2 && cv[1] === 2) return 7;
  if (cv[0] === 2) { const pr = +Object.keys(counts).find(k => counts[k] === 2); if (pr >= (tens ? 10 : 11)) return 8; }
  return -1;
}
export class Poker extends CardGame {
  constructor(G, pos, rotY) {
    super(G, pos, rotY); this.name = "Devil's Draw"; this.key = 'poker';
    const { pad, padPos } = feltTable(G, this.group, "DEVIL'S DRAW", ['JACKS OR BETTER', 'HOLD WHAT YOU LOVE, BURN THE REST']);
    this.betting = new Betting(G, this.group, [{ key: 'bet', pos: padPos }], { scale: 1.1 });
    G.interact.add(pad, { onClick: () => this.betting.place('bet'), enabled: () => G.activeGame === this && this.phase === 'bet', label: () => `BET: ${this.betting.total()} (tap to add chip)`, hover: on => pad.material.opacity = on ? 0.2 : 0 });
    // paytable board
    const c = document.createElement('canvas'); c.width = 512; c.height = 400; this.payC = c; this.payT = new THREE.CanvasTexture(c); this.payT.colorSpace = THREE.SRGBColorSpace;
    const board = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.55), new THREE.MeshBasicMaterial({ map: this.payT }));
    board.position.set(0, 1.35, -0.62); board.rotation.x = -0.15; this.group.add(board);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.6, 0.03), new THREE.MeshStandardMaterial({ map: metalTex('#2b2b24') })); post.position.set(0, 1.35, -0.64); post.rotation.x = -0.15; this.group.add(post);
    this.drawPay(-1);
  }
  drawPay(hi) {
    const g = this.payC.getContext('2d'); g.fillStyle = '#0b1a0e'; g.fillRect(0, 0, 512, 400);
    const pm = this.G.mods ? this.G.mods.sum('pokerMult') : 0;
    PAYS.forEach(([n, p], i) => {
      if (i === 8 && this.G.mods && this.G.mods.sum('tensPay')) n = 'Tens or Better';
      g.fillStyle = i === hi ? '#ffd34d' : '#7dff8a'; g.font = '700 32px Oswald'; g.textAlign = 'left'; g.fillText(n.toUpperCase(), 24, 42 + i * 42);
      g.textAlign = 'right'; g.fillText((p + pm) + 'x', 488, 42 + i * 42);
    });
    g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < 400; y += 4) g.fillRect(0, y, 512, 2);
    this.payT.needsUpdate = true;
  }
  pos(i, held) { return new THREE.Vector3(-0.3 + i * 0.15, 0.9 + (held ? 0.012 : 0), 0.0 - (held ? 0.04 : 0)); }
  enter() { this.phase = 'bet'; this.drawPay(-1); this.G.ui.info('Bet on the circle, Deal, tap cards to HOLD, then Draw.'); this.G.ui.chips(true); this.actions(); }
  actions() { const b = this.betting; this.G.ui.actions([{ label: 'Undo', fn: () => b.undo() }, { label: 'Clear', fn: () => b.clear() }, { label: 'Repeat', fn: () => b.repeat(), dis: !b.last }, { label: 'Deal', cls: 'go', fn: () => this.start() }]); }
  start() {
    const G = this.G; if (this.phase !== 'bet') return; if (!G.canPlayRound()) return;
    if (this.betting.total() <= 0) { G.ui.toast('Bet first'); return; }
    this.betting.commit(); this.phase = 'deal'; G.ui.actions([]); G.ui.chips(false); this.clearCards(); G.flyTo(this.playView, this, 0.7); this.drawPay(-1);
    this.shoe = makeShoe(1); this.hand = []; this.held = [false, false, false, false, false]; this.hm = [];
    for (let i = 0; i < 5; i++) { const c = this.draw1(); this.hand.push(c); this.hm.push(this.deal(c, this.pos(i), true, i * 0.12)); }
    this.after(() => this.holdPhase());
  }
  draw1() { return this.shoe.pop(); }
  holdPhase() {
    const G = this.G; this.phase = 'hold';
    const r = rankHand(this.hand, G.mods.sum('tensPay')); this.drawPay(r);
    G.ui.info(`${r >= 0 ? 'You have ' + PAYS[r][0] + '. ' : ''}Tap cards to HOLD, then Draw.`);
    this.hm.forEach((m, i) => G.interact.add(m.front, { onClick: () => this.toggle(i), enabled: () => this.phase === 'hold', label: () => this.held[i] ? 'HELD (tap to release)' : 'Tap to HOLD', hover: on => m.front.material.emissive.setHex(on ? 0x222200 : 0) }));
    if (G.mods.sum('thirdEye')) { const nx = this.shoe[this.shoe.length - 1]; this.peek = new CardMesh(nx, this.group); this.peek.g.position.set(0.55, 0.9, 0.12); this.peek.g.scale.setScalar(0.7); G.ui.toast('Third Eye', `Next card: ${cardName(nx)}`); }
    G.ui.actions([{ label: 'Draw', cls: 'go', fn: () => this.drawCards() }]);
  }
  toggle(i) { this.held[i] = !this.held[i]; this.hm[i].to(this.pos(i, this.held[i]), true, 0.12); this.hm[i].front.material.color.setHex(this.held[i] ? 0xfff2a0 : 0xffffff); sfx.click(); }
  drawCards() {
    const G = this.G; this.phase = 'draw'; G.ui.actions([]);
    this.hm.forEach(m => G.interact.remove(m.front)); if (this.peek) { this.peek.dispose(); this.peek = null; }
    this.hand.forEach((c, i) => {
      if (this.held[i]) return;
      this.hm[i].to(new THREE.Vector3(0.9, 0.9, -0.4), false, 0.25);
      const n = this.draw1(); this.hand[i] = n; const old = this.hm[i];
      setTimeout(() => old.dispose(), 300);
      this.hm[i] = this.deal(n, this.pos(i, true), true, 0.3 + i * 0.1);
      this.cards.push(old);
    });
    this.after(() => this.settle());
  }
  settle() {
    const G = this.G, bet = this.betting.total();
    let r = rankHand(this.hand, G.mods.sum('tensPay'));
    // Luck: a dead hand sometimes gets its burned cards dealt again
    if (r < 0 && G.luck() && !this.luckUsed && Math.random() < G.luck() * 0.07) {
      this.luckUsed = true; G.ui.toast('🍀 Luck!', 'The Devil misdeals'); this.drawCards(); return;
    }
    this.luckUsed = false; this.drawPay(r);
    let ret = 0, lines = [];
    if (r >= 0) { const m = PAYS[r][1] + G.mods.sum('pokerMult'); ret = Math.round(bet * m * G.roundFactor()); lines.push(`${PAYS[r][0]}: ${bet} × ${m} = ${ret}`); if (r <= 2) G.devilSay('...How.', 'angry'); }
    else G.devilSay('Nothing. Like your future.', 'laugh');
    G.resolveRound({ game: "Devil's Draw", bet, ret, lines, head: this.hand.map(c => `<span class="pill ${c.s === 1 || c.s === 2 ? 'red' : 'black'}">${cardName(c)}</span>`).join(' ') });
    this.betting.sweep(); this.phase = 'bet';
  }
}
