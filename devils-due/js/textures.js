// Procedural textures drawn on canvases: grime, felt, wheel, chips, cards, dice, the Devil's CRT face.
import * as THREE from 'three';
import { ART, sheetCanvas, cellCanvas } from './art.js';

export const RED_NUMS = new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]);
// American wheel order. 37 stands for "00".
export const WHEEL_ORDER = [0,28,9,26,30,11,7,20,32,17,5,22,34,15,3,24,36,13,1,37,27,10,25,29,12,8,19,31,18,6,21,33,16,4,23,35,14,2];
export const numLabel = n => n === 37 ? '00' : String(n);
export const numColor = (n, mods) => {
  if (mods && mods.painted && mods.painted[n]) return mods.painted[n];
  if (n === 0 || n === 37) return 'green';
  return RED_NUMS.has(n) ? 'red' : 'black';
};

function cv(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, rep) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
let seed = 1337;
function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }

function grime(g, w, h, amt, dark = '0,0,0') {
  for (let i = 0; i < amt; i++) {
    const x = rnd() * w, y = rnd() * h, r = 2 + rnd() * 30;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, `rgba(${dark},${0.05 + rnd() * 0.15})`); gr.addColorStop(1, `rgba(${dark},0)`);
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
  const id = g.getImageData(0, 0, w, h), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const n = (rnd() - 0.5) * 22; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(id, 0, 0);
}

function sheetT(i, rep, tint) {
  const c = sheetCanvas(i); if (!c) return null;
  let src = c; if (tint) { src = cv(512, 512); const g = src.getContext('2d'); g.drawImage(c, 0, 0); g.globalCompositeOperation = 'multiply'; g.fillStyle = tint; g.fillRect(0, 0, 512, 512); }
  return tex(src, rep);
}
export function brickTex() {
  const st = sheetT(0, [3, 1.5]); if (st) return st;
  const c = cv(512, 512), g = c.getContext('2d');
  g.fillStyle = '#1a0f0c'; g.fillRect(0, 0, 512, 512);
  const bh = 32, bw = 64;
  for (let row = 0; row < 16; row++) {
    for (let col = -1; col < 9; col++) {
      const x = col * bw + (row % 2 ? bw / 2 : 0), y = row * bh;
      const v = 40 + rnd() * 30;
      g.fillStyle = `rgb(${v + 25},${v * 0.55},${v * 0.42})`;
      g.fillRect(x + 3, y + 3, bw - 6, bh - 6);
    }
  }
  grime(g, 512, 512, 260, '10,4,2');
  return tex(c, [3, 1.5]);
}
export function metalTex(base = '#3b3d33', rust = true) {
  const st = sheetT(rust ? 1 : 2); if (st) return st;
  const c = cv(256, 256), g = c.getContext('2d');
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  grime(g, 256, 256, 120, rust ? '70,30,10' : '0,0,0');
  return tex(c);
}
export function floorTex() {
  const st = sheetT(3, [6, 6]); if (st) return st;
  const c = cv(512, 512), g = c.getContext('2d');
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) {
    const v = 18 + rnd() * 16;
    g.fillStyle = (x + y) % 2 ? `rgb(${v},${v * 0.9},${v * 0.8})` : `rgb(${v + 12},${v * 0.75},${v * 0.6})`;
    g.fillRect(x * 64, y * 64, 64, 64);
  }
  grime(g, 512, 512, 300, '0,0,0');
  return tex(c, [6, 6]);
}
export function wetGroundTex() {
  const st = sheetT(3, [4, 4], '#3a4a5a'); if (st) return st;
  const c = cv(512, 512), g = c.getContext('2d');
  g.fillStyle = '#0d0e10'; g.fillRect(0, 0, 512, 512);
  grime(g, 512, 512, 200, '0,0,0');
  for (let i = 0; i < 40; i++) {
    g.fillStyle = `rgba(120,140,170,${0.04 + rnd() * 0.06})`;
    g.beginPath(); g.ellipse(rnd() * 512, rnd() * 512, 10 + rnd() * 50, 4 + rnd() * 14, 0, 0, 7); g.fill();
  }
  return tex(c, [4, 4]);
}

// ---------- Roulette felt ----------
// Layout in felt UV space: canvas 1200x520. Returns spots with rects for hit planes.
export const FELT = { W: 1200, H: 520 };
export function feltLayout() {
  const spots = [];
  const x0 = 120, y0 = 30, cw = 74, ch = 92; // number grid 12 x 3
  spots.push({ key: 'n0', type: 'straight', nums: [0], label: '0', rect: [30, y0 + ch * 1.5, 90, ch * 1.5] });
  spots.push({ key: 'n37', type: 'straight', nums: [37], label: '00', rect: [30, y0, 90, ch * 1.5] });
  for (let col = 0; col < 12; col++) for (let row = 0; row < 3; row++) {
    const n = col * 3 + (3 - row);
    spots.push({ key: 'n' + n, type: 'straight', nums: [n], label: String(n), rect: [x0 + col * cw, y0 + row * ch, cw, ch] });
  }
  for (let row = 0; row < 3; row++) {
    const nums = []; for (let k = 1; k <= 36; k++) if ((k - (3 - row)) % 3 === 0) nums.push(k);
    spots.push({ key: 'col' + row, type: 'column', nums, label: '2:1', rect: [x0 + 12 * cw, y0 + row * ch, 90, ch] });
  }
  const yD = y0 + 3 * ch;
  for (let d = 0; d < 3; d++) {
    const nums = []; for (let k = d * 12 + 1; k <= d * 12 + 12; k++) nums.push(k);
    spots.push({ key: 'doz' + d, type: 'dozen', nums, label: ['1st 12', '2nd 12', '3rd 12'][d], rect: [x0 + d * cw * 4, yD, cw * 4, 80] });
  }
  const yO = yD + 80, ow = cw * 2;
  const all = []; for (let k = 1; k <= 36; k++) all.push(k);
  const outs = [
    ['low', '1-18', all.filter(n => n <= 18)], ['even', 'EVEN', all.filter(n => n % 2 === 0)],
    ['red', 'RED', all.filter(n => RED_NUMS.has(n))], ['black', 'BLACK', all.filter(n => !RED_NUMS.has(n))],
    ['odd', 'ODD', all.filter(n => n % 2 === 1)], ['high', '19-36', all.filter(n => n >= 19)],
  ];
  outs.forEach((o, i) => spots.push({ key: o[0], type: 'outside', nums: o[2], label: o[1], rect: [x0 + i * ow, yO, ow, 80] }));
  // inside bets (invisible hot-spots on the lines between numbers), like Trust Your Gut
  const N = (c, r) => c * 3 + (3 - r), T = 22;
  const ins = (key, type, nums, cx, cy, w, h, label) => spots.push({ key, type, nums, label, rect: [cx - w / 2, cy - h / 2, w, h], inside: true });
  for (let c = 0; c < 12; c++) for (let r = 0; r < 3; r++) {
    if (c < 11) ins(`sh${c}_${r}`, 'split', [N(c, r), N(c + 1, r)], x0 + (c + 1) * cw, y0 + r * ch + ch / 2, T, ch * 0.55, `Split ${N(c, r)}/${N(c + 1, r)}`);
    if (r < 2) ins(`sv${c}_${r}`, 'split', [N(c, r), N(c, r + 1)], x0 + c * cw + cw / 2, y0 + (r + 1) * ch, cw * 0.55, T, `Split ${N(c, r)}/${N(c, r + 1)}`);
    if (c < 11 && r < 2) ins(`co${c}_${r}`, 'corner', [N(c, r), N(c + 1, r), N(c, r + 1), N(c + 1, r + 1)], x0 + (c + 1) * cw, y0 + (r + 1) * ch, T, T, `Corner ${N(c, r + 1)}-${N(c + 1, r)}`);
  }
  for (let c = 0; c < 12; c++) {
    ins(`st${c}`, 'street', [3 * c + 1, 3 * c + 2, 3 * c + 3], x0 + c * cw + cw / 2, y0 + 3 * ch, cw * 0.55, T, `Street ${3 * c + 1}-${3 * c + 3}`);
    if (c < 11) ins(`sl${c}`, 'sixline', [3 * c + 1, 3 * c + 2, 3 * c + 3, 3 * c + 4, 3 * c + 5, 3 * c + 6], x0 + (c + 1) * cw, y0 + 3 * ch, T, T, `Six Line ${3 * c + 1}-${3 * c + 6}`);
  }
  ins('top', 'topline', [0, 37, 1, 2, 3], x0, y0 + 3 * ch, T, T, 'Top Line 0-00-1-2-3');
  ins('z00', 'split', [0, 37], 75, y0 + ch * 1.5, 50, T, 'Split 0/00');
  return spots;
}
export const SPOT_MULT = { straight: 35, split: 17, street: 11, corner: 8, topline: 6, sixline: 5, column: 2, dozen: 2, outside: 1 };

export function drawFelt(c, spots, mods) {
  const g = c.getContext('2d'); const { W, H } = FELT;
  const fc = sheetCanvas(4, 512);
  if (fc) { for (let x = 0; x < W; x += 512) for (let y = 0; y < H; y += 512) g.drawImage(fc, x, y); }
  else { const fg = g.createLinearGradient(0, 0, 0, H); fg.addColorStop(0, '#1f5a2c'); fg.addColorStop(1, '#14401f'); g.fillStyle = fg; g.fillRect(0, 0, W, H); }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const s of spots) {
    if (s.inside) continue;
    const [x, y, w, h] = s.rect;
    let fill = null;
    if (s.type === 'straight') {
      const n = s.nums[0]; const col = numColor(n, mods);
      fill = col === 'red' ? '#b8231b' : col === 'black' ? '#151515' : col === 'gold' ? '#c9962a' : col === 'ember' ? '#e0581c' : '#2d8a35';
    } else if (s.key === 'red') fill = '#b8231b';
    else if (s.key === 'black') fill = '#151515';
    if (fill) { g.fillStyle = fill; g.fillRect(x + 4, y + 4, w - 8, h - 8); }
    g.strokeStyle = 'rgba(240,230,200,.55)'; g.lineWidth = 3; g.strokeRect(x + 1.5, y + 1.5, w - 3, h - 3);
    const gold = mods && mods.gold && s.type === 'straight' && mods.gold.includes(s.nums[0]);
    if (gold) { g.strokeStyle = '#ffd34d'; g.lineWidth = 6; g.strokeRect(x + 6, y + 6, w - 12, h - 12); }
    g.fillStyle = gold ? '#ffe28a' : '#f1e6c8';
    g.font = `700 ${s.type === 'straight' ? 36 : 30}px Oswald, Impact, sans-serif`;
    g.save(); g.translate(x + w / 2, y + h / 2);
    if (s.type === 'straight' && s.nums[0] !== 0 && s.nums[0] !== 37) g.rotate(-Math.PI / 2);
    g.fillText(s.label, 0, 2); g.restore();
  }
  const id = g.getImageData(0, 0, W, H), d = id.data;
  for (let i = 0; i < d.length; i += 4) { const n = (Math.random() - 0.5) * 14; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(id, 0, 0);
}

// ---------- Roulette wheel face ----------
export function drawWheel(c, mods) {
  const g = c.getContext('2d'), S = c.width, cx = S / 2, R = S / 2;
  g.clearRect(0, 0, S, S);
  const N = 38, step = Math.PI * 2 / N;
  // pocket ring
  for (let i = 0; i < N; i++) {
    const n = WHEEL_ORDER[i], a0 = i * step - step / 2, a1 = a0 + step;
    const col = numColor(n, mods);
    const gold = mods && mods.gold && mods.gold.includes(n);
    g.fillStyle = gold ? '#d9a531' : col === 'red' ? '#b01e17' : col === 'black' ? '#141414' : col === 'ember' ? '#e0581c' : '#25883a';
    g.beginPath(); g.moveTo(cx, cx); g.arc(cx, cx, R * 0.98, a0, a1); g.closePath(); g.fill();
    g.save(); g.translate(cx, cx); g.rotate(i * step + Math.PI / 2);
    g.fillStyle = '#f3ead2'; g.font = `700 ${S * 0.032}px Oswald, Impact, sans-serif`; g.textAlign = 'center';
    g.fillText(numLabel(n), 0, -R * 0.87); g.restore();
  }
  // inner cone
  const gr = g.createRadialGradient(cx, cx, 0, cx, cx, R * 0.62);
  gr.addColorStop(0, '#6b4a1e'); gr.addColorStop(0.5, '#3a240e'); gr.addColorStop(1, '#22160a');
  g.fillStyle = gr; g.beginPath(); g.arc(cx, cx, R * 0.62, 0, 7); g.fill();
  g.strokeStyle = '#c9a25a'; g.lineWidth = S * 0.006;
  for (let i = 0; i < 8; i++) { g.save(); g.translate(cx, cx); g.rotate(i * Math.PI / 4); g.beginPath(); g.moveTo(0, R * 0.1); g.lineTo(0, R * 0.6); g.stroke(); g.restore(); }
  g.beginPath(); g.arc(cx, cx, R * 0.62, 0, 7); g.stroke();
  g.beginPath(); g.arc(cx, cx, R * 0.8, 0, 7); g.stroke();
  // pentagram hub
  g.strokeStyle = '#ff4a2a'; g.lineWidth = S * 0.005; g.beginPath();
  for (let i = 0; i <= 5; i++) { const a = -Math.PI / 2 + i * 4 * Math.PI / 5; const x = cx + Math.cos(a) * R * 0.2, y = cx + Math.sin(a) * R * 0.2; i ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke();
}

// ---------- Chips ----------
export const CHIP_DEF = [
  { v: 1, col: '#d9d4c7', edge: '#7c776c' }, { v: 5, col: '#b3261e', edge: '#f1e6c8' }, { v: 10, col: '#24357a', edge: '#e9e1c8' },
  { v: 25, col: '#2f8a3a', edge: '#e9e1c8' }, { v: 100, col: '#151515', edge: '#e9b949' }, { v: 500, col: '#6b2a8a', edge: '#f1e6c8' },
  { v: 1000, col: '#d9a531', edge: '#3a1a08' }, { v: 5000, col: '#ff6a2a', edge: '#1a0806' },
];
const chipTexCache = {};
export function chipTex(v) {
  if (chipTexCache[v]) return chipTexCache[v];
  const d = CHIP_DEF.find(x => x.v === v) || CHIP_DEF[0];
  const idx = CHIP_DEF.indexOf(d);
  if (ART.chips) { // generated chip face + the value in the middle
    const c = cellCanvas(ART.chips, 4, 2, idx, 256, 256, 0.06), g = c.getContext('2d');
    g.fillStyle = d.edge; g.font = '700 70px Oswald, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 6; g.fillText(v >= 1000 ? v / 1000 + 'K' : v, 128, 134);
    return (chipTexCache[v] = tex(c));
  }
  const c = cv(128, 128), g = c.getContext('2d');
  g.fillStyle = d.col; g.beginPath(); g.arc(64, 64, 64, 0, 7); g.fill();
  g.fillStyle = d.edge;
  for (let i = 0; i < 8; i++) { g.save(); g.translate(64, 64); g.rotate(i * Math.PI / 4); g.fillRect(-8, -64, 16, 18); g.restore(); }
  g.strokeStyle = d.edge; g.lineWidth = 4; g.setLineDash([6, 6]); g.beginPath(); g.arc(64, 64, 40, 0, 7); g.stroke(); g.setLineDash([]);
  g.fillStyle = d.edge; g.font = '700 34px Oswald, Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(v >= 1000 ? v / 1000 + 'K' : v, 64, 66);
  return (chipTexCache[v] = tex(c));
}
export function chipEdgeTex(v) {
  const d = CHIP_DEF.find(x => x.v === v) || CHIP_DEF[0];
  if (ART.chips) { const src = cellCanvas(ART.chips, 4, 2, CHIP_DEF.indexOf(d), 256, 256, 0.06); const c = cv(256, 24); c.getContext('2d').drawImage(src, 0, 12, 256, 22, 0, 0, 256, 24); return tex(c); }
  const c = cv(128, 16), g = c.getContext('2d');
  g.fillStyle = d.col; g.fillRect(0, 0, 128, 16);
  g.fillStyle = d.edge; for (let i = 0; i < 8; i++) g.fillRect(i * 16 + 4, 0, 8, 16);
  return tex(c);
}

// ---------- Cards ----------
const SUITS = ['♠', '♥', '♦', '♣'];
const cardCache = {};
// generated card sheet (3 x 2): 0 back, 1 blank face, 2 jack, 3 queen, 4 king, 5 ace emblem
export const CARD_PX = { W: 256, H: 490 };
function cardBase(cell) {
  const { W, H } = CARD_PX, c = cv(W, H), g = c.getContext('2d');
  g.save(); roundRect(g, 0, 0, W, H, 18); g.clip();
  const im = ART.cards;
  if (im) { const cw = im.width / 3, ch = im.height / 2, ix = cw * 0.025, iy = ch * 0.012; g.drawImage(im, (cell % 3) * cw + ix, Math.floor(cell / 3) * ch + iy, cw - 2 * ix, ch - 2 * iy, 0, 0, W, H); }
  else { g.fillStyle = cell ? '#efe4c8' : '#5a0f0b'; g.fillRect(0, 0, W, H); }
  g.restore();
  return [c, g];
}
function pip(g, txt, x, y, size, col) {
  g.font = `700 ${size}px Oswald, Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.lineWidth = size * 0.16; g.strokeStyle = 'rgba(239,228,200,.85)'; g.strokeText(txt, x, y); g.fillStyle = col; g.fillText(txt, x, y);
}
export function cardTex(rank, suit) {
  const k = rank + '' + suit;
  if (cardCache[k]) return cardCache[k];
  const cell = rank === 1 ? 5 : rank === 11 ? 2 : rank === 12 ? 3 : rank === 13 ? 4 : 1;
  const [c, g] = cardBase(cell), { W, H } = CARD_PX;
  const col = (suit === 1 || suit === 2) ? '#a8231b' : '#1b1512';
  const R = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'][rank - 1];
  // corner indices (both ends)
  for (const flip of [0, 1]) {
    g.save(); if (flip) { g.translate(W, H); g.rotate(Math.PI); }
    pip(g, R, 36, 44, 50, col); g.font = '40px serif'; g.textAlign = 'center'; g.fillStyle = col; g.fillText(SUITS[suit], 36, 90);
    g.restore();
  }
  if (rank >= 2 && rank <= 10) {
    // classic pip layout on the blank parchment
    const L = { 2: [[.5, .2], [.5, .8]], 3: [[.5, .2], [.5, .5], [.5, .8]], 4: [[.3, .2], [.7, .2], [.3, .8], [.7, .8]], 5: [[.3, .2], [.7, .2], [.5, .5], [.3, .8], [.7, .8]],
      6: [[.3, .2], [.7, .2], [.3, .5], [.7, .5], [.3, .8], [.7, .8]], 7: [[.3, .2], [.7, .2], [.5, .35], [.3, .5], [.7, .5], [.3, .8], [.7, .8]],
      8: [[.3, .2], [.7, .2], [.5, .35], [.3, .5], [.7, .5], [.5, .65], [.3, .8], [.7, .8]], 9: [[.3, .2], [.7, .2], [.3, .4], [.7, .4], [.5, .5], [.3, .6], [.7, .6], [.3, .8], [.7, .8]],
      10: [[.3, .2], [.7, .2], [.5, .3], [.3, .4], [.7, .4], [.3, .6], [.7, .6], [.5, .7], [.3, .8], [.7, .8]] }[rank];
    g.font = '58px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col;
    for (const [x, y] of L) { g.save(); g.translate(x * W, (0.12 + y * 0.76) * H); if (y > 0.55) g.rotate(Math.PI); g.fillText(SUITS[suit], 0, 0); g.restore(); }
  } else if (rank === 1) { g.font = '72px serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = col; g.fillText(SUITS[suit], W / 2, H * 0.86); }
  return (cardCache[k] = tex(c));
}
export function cardBackTex() {
  if (cardCache.back) return cardCache.back;
  const [c] = cardBase(0);
  return (cardCache.back = tex(c));
}
function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

// ---------- Dice ----------
export function dieFaceTexs(style = 'bone') {
  const pal = {
    bone: ['#e8dcc0', '#2a1a12'], blood: ['#8a1410', '#f1e6c8'], obsidian: ['#141016', '#ff6a2a'], gold: ['#d9a531', '#2a1206'], glass: ['#9fd8d0', '#0b2a28'],
  }[style] || ['#e8dcc0', '#2a1a12'];
  const pips = { 1: [[.5, .5]], 2: [[.25, .25], [.75, .75]], 3: [[.25, .25], [.5, .5], [.75, .75]], 4: [[.25, .25], [.75, .25], [.25, .75], [.75, .75]], 5: [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]], 6: [[.25, .22], [.75, .22], [.25, .5], [.75, .5], [.25, .78], [.75, .78]] };
  const out = {};
  for (let f = 1; f <= 6; f++) {
    const c = cv(128, 128), g = c.getContext('2d');
    g.fillStyle = pal[0]; roundRect(g, 0, 0, 128, 128, 18); g.fill();
    grimeLite(g, 128);
    g.fillStyle = pal[1];
    for (const [x, y] of pips[f]) { g.beginPath(); g.arc(x * 128, y * 128, f === 1 ? 16 : 12, 0, 7); g.fill(); }
    if (f === 1 && style !== 'glass') { g.fillStyle = style === 'bone' ? '#a8231b' : pal[1]; g.beginPath(); g.arc(64, 64, 16, 0, 7); g.fill(); }
    out[f] = tex(c);
  }
  return out;
}
function grimeLite(g, s) { for (let i = 0; i < 30; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.08})`; g.beginPath(); g.arc(Math.random() * s, Math.random() * s, Math.random() * 10, 0, 7); g.fill(); } }

// ---------- Slot reel strip ----------
export const SLOT_SYMS = ['666', 'fork', 'flame', 'skull', 'bell', 'coin'];
// generated slot sheet (4 x 2): 0 flaming skull, 1 pitchfork, 2 horns, 3 goat coin, 4 fire seven, 5 black cat, 6 hourglass, 7 apple
export const SLOT_CELL = { '666': 4, fork: 1, flame: 2, skull: 0, bell: 6, coin: 3 };
export function drawSlotSymbol(g, sym, x, y, s) {
  const im = ART.slots;
  if (im && SLOT_CELL[sym] != null) {
    const i = SLOT_CELL[sym], cw = im.width / 4, ch = im.height / 2, ins = 0.02;
    g.drawImage(im, (i % 4) * cw + cw * ins, Math.floor(i / 4) * ch + ch * ins, cw * (1 - 2 * ins), ch * (1 - 2 * ins), x - s / 2, y - s / 2, s, s);
    return;
  }
  return drawSlotSymbolOld(g, sym, x, y, s);
}
function drawSlotSymbolOld(g, sym, x, y, s) {
  g.save(); g.translate(x, y); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (sym === '666') { g.fillStyle = '#ff3a22'; g.font = `700 ${s * 0.5}px "Rubik Dirt", Impact`; g.fillText('666', 0, 4); }
  else if (sym === 'fork') {
    g.strokeStyle = '#ffb02a'; g.lineWidth = s * 0.07; g.lineCap = 'round';
    g.beginPath(); g.moveTo(0, s * 0.38); g.lineTo(0, -s * 0.18); g.stroke();
    g.beginPath(); g.moveTo(-s * 0.2, -s * 0.38); g.lineTo(-s * 0.2, -s * 0.12); g.quadraticCurveTo(-s * 0.2, 0, 0, -s * 0.02); g.quadraticCurveTo(s * 0.2, 0, s * 0.2, -s * 0.12); g.lineTo(s * 0.2, -s * 0.38); g.stroke();
    g.beginPath(); g.moveTo(0, -s * 0.18); g.lineTo(0, -s * 0.4); g.stroke();
  } else if (sym === 'flame') {
    const gr = g.createLinearGradient(0, s * 0.35, 0, -s * 0.4); gr.addColorStop(0, '#ffdf5a'); gr.addColorStop(0.5, '#ff7a1a'); gr.addColorStop(1, '#c0180c');
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, s * 0.38);
    g.bezierCurveTo(-s * 0.35, s * 0.3, -s * 0.3, -s * 0.05, -s * 0.08, -s * 0.4);
    g.bezierCurveTo(-s * 0.02, -s * 0.15, s * 0.1, -s * 0.2, s * 0.12, -s * 0.32);
    g.bezierCurveTo(s * 0.38, -s * 0.05, s * 0.32, s * 0.3, 0, s * 0.38); g.fill();
  } else if (sym === 'skull') {
    g.fillStyle = '#efe4c8'; g.beginPath(); g.arc(0, -s * 0.06, s * 0.28, 0, 7); g.fill(); g.fillRect(-s * 0.15, s * 0.12, s * 0.3, s * 0.18);
    g.fillStyle = '#1a0e0a'; g.beginPath(); g.arc(-s * 0.11, -s * 0.06, s * 0.08, 0, 7); g.arc(s * 0.11, -s * 0.06, s * 0.08, 0, 7); g.fill();
    g.fillRect(-s * 0.1, s * 0.18, s * 0.04, s * 0.12); g.fillRect(s * 0.06, s * 0.18, s * 0.04, s * 0.12); g.fillRect(-s * 0.02, s * 0.18, s * 0.04, s * 0.12);
  } else if (sym === 'bell') {
    g.fillStyle = '#e9b949'; g.beginPath(); g.moveTo(-s * 0.3, s * 0.22); g.quadraticCurveTo(-s * 0.22, -s * 0.38, 0, -s * 0.36); g.quadraticCurveTo(s * 0.22, -s * 0.38, s * 0.3, s * 0.22); g.closePath(); g.fill();
    g.fillStyle = '#a06a10'; g.beginPath(); g.arc(0, s * 0.27, s * 0.08, 0, 7); g.fill();
  } else if (sym === 'coin') {
    g.fillStyle = '#d9a531'; g.beginPath(); g.arc(0, 0, s * 0.3, 0, 7); g.fill();
    g.strokeStyle = '#7a4a0a'; g.lineWidth = s * 0.04; g.beginPath(); g.arc(0, 0, s * 0.22, 0, 7); g.stroke();
    g.fillStyle = '#7a4a0a'; g.font = `700 ${s * 0.3}px Oswald`; g.fillText('S', 0, 2);
  }
  g.restore();
}
export function slotStripTex() {
  const n = SLOT_SYMS.length, c = cv(256, 256 * n), g = c.getContext('2d');
  for (let i = 0; i < n; i++) {
    g.fillStyle = i % 2 ? '#e9dfc4' : '#dfd3b4'; g.fillRect(0, i * 256, 256, 256);
    drawSlotSymbol(g, SLOT_SYMS[i], 128, i * 256 + 128, 220);
  }
  const t = tex(c); t.wrapT = THREE.RepeatWrapping; return t;
}

// ---------- Text panels / signs ----------
export function textTex(lines, opt = {}) {
  const w = opt.w || 512, h = opt.h || 256, c = cv(w, h), g = c.getContext('2d');
  g.fillStyle = opt.bg || '#0b1a0e'; g.fillRect(0, 0, w, h);
  g.fillStyle = opt.color || '#7dff8a'; g.textAlign = 'center'; g.textBaseline = 'middle';
  const lh = h / (lines.length + 0.6);
  lines.forEach((l, i) => { g.font = (opt.font || '700 48px Oswald, Impact') ; g.fillText(l, w / 2, lh * (i + 0.8)); });
  if (opt.scan !== false) { g.fillStyle = 'rgba(0,0,0,.25)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 2); }
  return { tex: tex(c), canvas: c, ctx: g };
}
export function neonTex(text, color = '#ff3a22') {
  const c = cv(1024, 256), g = c.getContext('2d');
  g.clearRect(0, 0, 1024, 256);
  g.font = '400 150px "Rubik Dirt", Impact'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = color; g.shadowBlur = 40; g.fillStyle = color; g.fillText(text, 512, 135);
  g.shadowBlur = 10; g.fillStyle = '#ffe2d0'; g.fillText(text, 512, 135);
  return tex(c);
}
export function emojiTex(emo, size = 128) {
  const c = cv(size, size), g = c.getContext('2d');
  g.font = `${size * 0.78}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(emo, size / 2, size / 2 + size * 0.05);
  return tex(c);
}

// ---------- The Devil's face (for the CRT and the card back) ----------
export function drawDevilHead(g, x, y, s, mood = 'grin', mouth = 0, flat = false) {
  g.save(); g.translate(x, y);
  // horns
  g.fillStyle = flat ? '#e9b949' : '#2a0c08';
  for (const sx of [-1, 1]) {
    g.beginPath(); g.moveTo(sx * s * 0.45, -s * 0.55); g.quadraticCurveTo(sx * s * 1.05, -s * 0.9, sx * s * 0.82, -s * 1.45);
    g.quadraticCurveTo(sx * s * 0.78, -s * 0.95, sx * s * 0.2, -s * 0.78); g.closePath(); g.fill();
  }
  // face
  const gr = g.createRadialGradient(-s * 0.2, -s * 0.3, s * 0.1, 0, 0, s * 1.05);
  gr.addColorStop(0, flat ? '#e9b949' : '#e2402a'); gr.addColorStop(1, flat ? '#a87a20' : '#6e0e08');
  g.fillStyle = gr;
  g.beginPath(); g.moveTo(0, s * 1.05);
  g.bezierCurveTo(-s * 0.55, s * 0.95, -s * 0.85, s * 0.2, -s * 0.78, -s * 0.35);
  g.bezierCurveTo(-s * 0.7, -s * 0.9, s * 0.7, -s * 0.9, s * 0.78, -s * 0.35);
  g.bezierCurveTo(s * 0.85, s * 0.2, s * 0.55, s * 0.95, 0, s * 1.05); g.fill();
  if (flat) { g.restore(); return; }
  // brows
  g.strokeStyle = '#1a0402'; g.lineWidth = s * 0.09; g.lineCap = 'round';
  const bt = mood === 'angry' ? 0.2 : mood === 'laugh' ? -0.05 : 0.08;
  for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(sx * s * 0.12, -s * (0.32 - bt)); g.lineTo(sx * s * 0.55, -s * (0.45 + bt)); g.stroke(); }
  // eyes
  for (const sx of [-1, 1]) {
    g.fillStyle = '#ffd34d'; g.beginPath(); g.ellipse(sx * s * 0.32, -s * 0.18, s * 0.16, mood === 'laugh' ? s * 0.05 : s * 0.11, sx * 0.25, 0, 7); g.fill();
    g.fillStyle = '#100'; g.beginPath(); g.ellipse(sx * s * 0.32, -s * 0.18, s * 0.035, mood === 'laugh' ? s * 0.03 : s * 0.09, 0, 0, 7); g.fill();
  }
  // nose
  g.fillStyle = '#7a1008'; g.beginPath(); g.moveTo(0, -s * 0.05); g.lineTo(-s * 0.09, s * 0.2); g.lineTo(s * 0.09, s * 0.2); g.fill();
  // goatee
  g.fillStyle = '#1a0402'; g.beginPath(); g.moveTo(-s * 0.18, s * 0.72); g.quadraticCurveTo(0, s * 1.4, s * 0.18, s * 0.72); g.fill();
  // mouth
  const open = mood === 'laugh' ? 0.25 + mouth * 0.15 : mouth * 0.22;
  g.fillStyle = '#1a0402';
  g.beginPath(); g.moveTo(-s * 0.5, s * 0.36);
  g.quadraticCurveTo(0, s * (0.52 + open * 1.2), s * 0.5, s * 0.36);
  g.quadraticCurveTo(0, s * (0.6 + open * 2.2), -s * 0.5, s * 0.36); g.fill();
  if (mood !== 'angry') { // teeth
    g.fillStyle = '#f3ead2';
    for (let i = -3; i <= 3; i++) { const tx = i * s * 0.12; g.beginPath(); g.moveTo(tx - s * 0.05, s * (0.4 + Math.abs(i) * -0.01)); g.lineTo(tx + s * 0.05, s * (0.4 + Math.abs(i) * -0.01)); g.lineTo(tx, s * (0.5 + open * 0.3)); g.fill(); }
  }
  g.restore();
}

export class CRT {
  constructor(w = 512, h = 384) {
    this.c = cv(w, h); this.g = this.c.getContext('2d'); this.tex = tex(this.c);
    this.mood = 'grin'; this.talk = 0; this.static = 0; this.msg = null; this.t = 0;
  }
  update(dt) {
    this.t += dt; const { g, c } = this, W = c.width, H = c.height;
    const gr = g.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, W * 0.7);
    gr.addColorStop(0, '#3a0a06'); gr.addColorStop(1, '#0a0202');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    if (this.static > 0) {
      this.static -= dt;
      const id = g.getImageData(0, 0, W, H), d = id.data;
      for (let i = 0; i < d.length; i += 4) { const v = Math.random() * 255; d[i] = v; d[i + 1] = v * 0.9; d[i + 2] = v * 0.85; }
      g.putImageData(id, 0, 0);
    } else if (this.msg) {
      g.fillStyle = '#ff8a5a'; g.textAlign = 'center'; g.textBaseline = 'middle';
      this.msg.forEach((l, i) => { g.font = l.font || '700 54px Oswald, Impact'; g.fillStyle = l.color || '#ff8a5a'; g.fillText(l.t, W / 2, H / 2 + (i - (this.msg.length - 1) / 2) * 70); });
    } else {
      const mouth = this.talk > 0 ? (Math.sin(this.t * 22) * 0.5 + 0.5) : 0;
      if (this.talk > 0) this.talk -= dt;
      const bob = Math.sin(this.t * 1.7) * 4;
      const painted = this.art && this.art(g, this.mood, mouth, bob, W, H, this.t);
      if (!painted) {
        drawDevilHead(g, W / 2 + Math.sin(this.t * 0.9) * 6, H * 0.6 + bob, H * 0.3, this.mood, mouth);
        g.fillStyle = '#0d0505'; g.beginPath(); g.moveTo(W * 0.2, H); g.lineTo(W * 0.38, H * 0.9); g.lineTo(W * 0.5, H * 0.98); g.lineTo(W * 0.62, H * 0.9); g.lineTo(W * 0.8, H); g.fill();
      }
    }
    // scanlines + roll bar
    g.fillStyle = 'rgba(0,0,0,.28)'; for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1);
    const ry = (this.t * 60) % (H + 80) - 40; g.fillStyle = 'rgba(255,120,80,.06)'; g.fillRect(0, ry, W, 40);
    this.tex.needsUpdate = true;
  }
}
