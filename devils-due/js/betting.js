// Shared chip-betting helper: tracks bets per spot and draws 3D chip stacks on the felt.
import * as THREE from 'three';
import { chipTex, chipEdgeTex, CHIP_DEF } from './textures.js';
import { sfx } from './audio.js';

const chipGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.012, 24);
const matCache = {};
export function chipMats(v) {
  if (matCache[v]) return matCache[v];
  const top = new THREE.MeshStandardMaterial({ map: chipTex(v), roughness: 0.5, metalness: 0.05 });
  const edge = new THREE.MeshStandardMaterial({ map: chipEdgeTex(v), roughness: 0.6 });
  return (matCache[v] = [edge, top, top]);
}
export function makeChip(v, scale = 1) {
  const m = new THREE.Mesh(chipGeo, chipMats(v)); m.scale.setScalar(scale); m.castShadow = true; return m;
}
export function decompose(amount, maxDenom = 5000) {
  const out = []; let a = Math.floor(amount);
  const ds = CHIP_DEF.map(d => d.v).filter(v => v <= maxDenom).sort((x, y) => y - x);
  for (const d of ds) { while (a >= d && out.length < 24) { out.push(d); a -= d; } }
  return out;
}

export class Betting {
  // spots: [{key, pos: Vector3 (local to parent), ...}]
  constructor(G, parent, spots, opts = {}) {
    this.G = G; this.parent = parent; this.spots = {}; spots.forEach(s => this.spots[s.key] = s);
    this.bets = {}; this.stacks = {}; this.history = []; this.last = null; this.scale = opts.scale || 1; this.locked = false;
  }
  total() { return Object.values(this.bets).reduce((a, b) => a + b, 0); }
  place(key, amount) {
    if (this.locked || !this.spots[key]) return false;
    const G = this.G; amount = amount || G.denom;
    const lim = G.betLimit();
    if (this.total() + amount > lim) { amount = lim - this.total(); if (amount <= 0) { G.ui.toast('Bet limit reached', `Lv ${G.state.level + 1} limit is ${lim}. Level up at the Pawn.`); return false; } }
    if (amount > G.state.chips) { amount = G.state.chips; if (amount <= 0) { G.ui.toast('No chips left'); return false; } }
    G.state.chips -= amount; this.bets[key] = (this.bets[key] || 0) + amount; this.history.push([key, amount]);
    this.redraw(key); sfx.chip(); G.ui.refresh(); G.onBetChange && G.onBetChange();
    return true;
  }
  undo() {
    if (this.locked) return; const h = this.history.pop(); if (!h) return;
    const [key, amt] = h; this.bets[key] -= amt; if (this.bets[key] <= 0) delete this.bets[key];
    this.G.state.chips += amt; this.redraw(key); sfx.chip(); this.G.ui.refresh(); this.G.onBetChange && this.G.onBetChange();
  }
  clear() {
    if (this.locked) return;
    for (const k of Object.keys(this.bets)) { this.G.state.chips += this.bets[k]; delete this.bets[k]; this.redraw(k); }
    this.history = []; sfx.chips(); this.G.ui.refresh(); this.G.onBetChange && this.G.onBetChange();
  }
  repeat() {
    if (this.locked || !this.last || this.total() > 0) return; // bet already back on the table
    for (const [k, v] of Object.entries(this.last)) this.place(k, v);
  }
  allIn(key) {
    const room = Math.min(this.G.betLimit() - this.total(), this.G.state.chips);
    if (room > 0) this.place(key, room);
  }
  commit() { this.last = { ...this.bets }; this.locked = true; }
  // put the last bet back on the table after a round (chips come out of your stack again). 'short' if you can't cover it.
  rebet() {
    if (this.locked || !this.last || this.total() > 0) return 'none';
    const need = Object.values(this.last).reduce((a, b) => a + b, 0); if (need <= 0) return 'none';
    if (need > this.G.state.chips || need > this.G.betLimit()) return 'short';
    for (const [k, v] of Object.entries(this.last)) { if (!this.spots[k]) continue; this.G.state.chips -= v; this.bets[k] = v; this.history.push([k, v]); this.redraw(k); }
    this.G.ui.refresh(); this.G.onBetChange && this.G.onBetChange(); return 'ok';
  }
  // remove all chips (after a resolve). Cash handled by caller.
  sweep() {
    for (const k of Object.keys(this.stacks)) { this.stacks[k].forEach(m => this.parent.remove(m)); }
    this.stacks = {}; this.bets = {}; this.history = []; this.locked = false;
  }
  redraw(key) {
    (this.stacks[key] || []).forEach(m => this.parent.remove(m));
    const amt = this.bets[key] || 0; const sp = this.spots[key]; const list = [];
    if (amt > 0 && sp) {
      decompose(amt).forEach((v, i) => {
        const m = makeChip(v, this.scale);
        m.position.copy(sp.pos); m.position.y += (0.007 + i * 0.012) * this.scale;
        m.position.x += (Math.random() - 0.5) * 0.004; m.position.z += (Math.random() - 0.5) * 0.004;
        m.rotation.y = Math.random() * 6;
        this.parent.add(m); list.push(m);
      });
    }
    this.stacks[key] = list;
  }
}
