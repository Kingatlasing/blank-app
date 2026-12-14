// Rattletrap Run — all art is drawn in code.
'use strict';

const BALLOON_COLORS = ['#ff5a6e', '#ffc93a', '#4fc3ff', '#7ee06a', '#c483ff', '#ff9a3a'];

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}

// Nubbin: a round little mole pilot with goggles and a red scarf. Drawn centred, unit size ~0.6.
// mood: 'idle' | 'whee' | 'scared' | 'dizzy' | 'happy' | 'sad'
function drawNubbin(ctx, mood, t, look = 1) {
  const bob = Math.sin(t * 6) * 0.012;
  ctx.save();
  ctx.translate(0, bob);
  // scarf tail flapping
  ctx.fillStyle = '#e8343c';
  ctx.beginPath();
  const flap = Math.sin(t * 14) * 0.05 * (mood === 'whee' || mood === 'scared' ? 1.6 : 0.6);
  ctx.moveTo(-0.12 * look, 0.17); ctx.quadraticCurveTo(-0.32 * look, 0.12 + flap, -0.42 * look, 0.2 + flap);
  ctx.lineTo(-0.36 * look, 0.26 + flap); ctx.quadraticCurveTo(-0.26 * look, 0.24, -0.1 * look, 0.24); ctx.fill();
  // body/head (one round shape)
  const g = ctx.createRadialGradient(-0.07, -0.1, 0.04, 0, 0, 0.3);
  g.addColorStop(0, '#b98457'); g.addColorStop(1, '#7a4d2e');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(0, 0, 0.27, 0.25, 0, 0, Math.PI * 2); ctx.fill();
  // ears
  ctx.fillStyle = '#6a4027';
  ctx.beginPath(); ctx.arc(-0.2, -0.17, 0.065, 0, Math.PI * 2); ctx.arc(0.2, -0.17, 0.065, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e6a58c';
  ctx.beginPath(); ctx.arc(-0.2, -0.17, 0.032, 0, Math.PI * 2); ctx.arc(0.2, -0.17, 0.032, 0, Math.PI * 2); ctx.fill();
  // muzzle
  ctx.fillStyle = '#f0d2b0';
  ctx.beginPath(); ctx.ellipse(0.05 * look, 0.08, 0.14, 0.1, 0, 0, Math.PI * 2); ctx.fill();
  // nose
  ctx.fillStyle = '#ff7d93';
  ctx.beginPath(); ctx.ellipse(0.08 * look, 0.035, 0.05, 0.035, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.7)';
  ctx.beginPath(); ctx.arc(0.065 * look, 0.022, 0.012, 0, Math.PI * 2); ctx.fill();
  // eyes
  const ex = [-0.08, 0.12].map(v => v * look), ey = -0.05;
  ctx.fillStyle = '#1d1420'; ctx.strokeStyle = '#1d1420'; ctx.lineWidth = 0.025; ctx.lineCap = 'round';
  for (const x of ex) {
    if (mood === 'happy') { ctx.beginPath(); ctx.arc(x, ey + 0.015, 0.035, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    else if (mood === 'dizzy') {
      ctx.beginPath(); ctx.moveTo(x - 0.03, ey - 0.03); ctx.lineTo(x + 0.03, ey + 0.03);
      ctx.moveTo(x + 0.03, ey - 0.03); ctx.lineTo(x - 0.03, ey + 0.03); ctx.stroke();
    } else if (mood === 'sad') { ctx.beginPath(); ctx.arc(x, ey + 0.04, 0.03, Math.PI * 1.15, Math.PI * 1.85, false); ctx.stroke(); ctx.beginPath(); ctx.arc(x, ey + 0.005, 0.018, 0, Math.PI * 2); ctx.fill(); }
    else {
      const r = mood === 'scared' ? 0.045 : 0.032;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, ey, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1d1420'; ctx.beginPath(); ctx.arc(x + 0.008 * look, ey, r * 0.55, 0, Math.PI * 2); ctx.fill();
    }
  }
  // goggles pushed up on forehead (or down over eyes when whee)
  const gy = mood === 'whee' ? ey : -0.15;
  ctx.strokeStyle = '#3a2a22'; ctx.lineWidth = 0.03;
  ctx.beginPath(); ctx.moveTo(-0.26, gy); ctx.lineTo(0.26, gy); ctx.stroke();
  for (const x of ex) {
    ctx.fillStyle = mood === 'whee' ? 'rgba(120,220,255,.55)' : '#9fe3ff';
    ctx.strokeStyle = '#c9862a'; ctx.lineWidth = 0.022;
    ctx.beginPath(); ctx.arc(x, gy, 0.055, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.arc(x - 0.018, gy - 0.018, 0.014, 0, Math.PI * 2); ctx.fill();
  }
  // mouth
  ctx.strokeStyle = '#3a1d18'; ctx.fillStyle = '#5a1f26'; ctx.lineWidth = 0.02;
  const mx = 0.06 * look, my = 0.12;
  ctx.beginPath();
  if (mood === 'happy' || mood === 'whee') { ctx.arc(mx, my - 0.005, 0.05, 0.1, Math.PI - 0.1); ctx.closePath(); ctx.fill(); }
  else if (mood === 'scared') { ctx.ellipse(mx, my + 0.01, 0.03, 0.04, 0, 0, Math.PI * 2); ctx.fill(); }
  else if (mood === 'sad') { ctx.arc(mx, my + 0.05, 0.04, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); }
  else if (mood === 'dizzy') { ctx.moveTo(mx - 0.04, my); ctx.quadraticCurveTo(mx - 0.02, my - 0.02, mx, my); ctx.quadraticCurveTo(mx + 0.02, my + 0.02, mx + 0.04, my); ctx.stroke(); }
  else { ctx.arc(mx, my - 0.02, 0.035, 0.3, Math.PI - 0.3); ctx.stroke(); }
  // scarf wrap
  ctx.fillStyle = '#e8343c';
  rr(ctx, -0.2, 0.17, 0.4, 0.08, 0.04); ctx.fill();
  ctx.fillStyle = '#ffd34a'; ctx.fillRect(-0.12, 0.19, 0.04, 0.04); ctx.fillRect(0.04, 0.19, 0.04, 0.04);
  ctx.restore();
}

// All parts drawn in a unit cell centred at 0,0, y pointing down.
function drawPart(ctx, t, d, o = {}) {
  if (typeof SPR !== 'undefined' && drawPartSprite(ctx, t, d, o)) return;
  const time = o.time || 0;
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  switch (t) {
    case 'crate': {
      ctx.fillStyle = '#6b3f1e'; rr(ctx, -0.49, -0.49, 0.98, 0.98, 0.06); ctx.fill();
      ctx.fillStyle = '#d89a55'; rr(ctx, -0.43, -0.43, 0.86, 0.86, 0.04); ctx.fill();
      ctx.strokeStyle = '#a8692f'; ctx.lineWidth = 0.035;
      for (const y of [-0.15, 0.14]) { ctx.beginPath(); ctx.moveTo(-0.43, y); ctx.lineTo(0.43, y); ctx.stroke(); }
      ctx.fillStyle = '#b97a3c';
      ctx.save(); ctx.rotate(Math.PI / 4); ctx.fillRect(-0.55, -0.07, 1.1, 0.14); ctx.restore();
      ctx.strokeStyle = '#6b3f1e'; ctx.lineWidth = 0.05; rr(ctx, -0.43, -0.43, 0.86, 0.86, 0.04); ctx.stroke();
      ctx.fillStyle = '#4a4a52';
      for (const [x, y] of [[-0.36, -0.36], [0.36, -0.36], [-0.36, 0.36], [0.36, 0.36]]) { ctx.beginPath(); ctx.arc(x, y, 0.035, 0, 7); ctx.fill(); }
      break;
    }
    case 'steel': {
      const g = ctx.createLinearGradient(0, -0.5, 0, 0.5); g.addColorStop(0, '#b8c6d2'); g.addColorStop(1, '#6a7886');
      ctx.fillStyle = '#2f3842'; rr(ctx, -0.49, -0.49, 0.98, 0.98, 0.05); ctx.fill();
      ctx.fillStyle = g; rr(ctx, -0.44, -0.44, 0.88, 0.88, 0.04); ctx.fill();
      ctx.strokeStyle = '#4e5b68'; ctx.lineWidth = 0.06;
      ctx.beginPath(); ctx.moveTo(-0.38, -0.38); ctx.lineTo(0.38, 0.38); ctx.moveTo(0.38, -0.38); ctx.lineTo(-0.38, 0.38); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-0.4, -0.4, 0.8, 0.07);
      ctx.fillStyle = '#e6edf3';
      for (const [x, y] of [[-0.34, -0.34], [0.34, -0.34], [-0.34, 0.34], [0.34, 0.34], [0, 0]]) { ctx.beginPath(); ctx.arc(x, y, 0.045, 0, 7); ctx.fill(); }
      break;
    }
    case 'pod': {
      // cockpit shell
      ctx.fillStyle = '#7a1e14'; rr(ctx, -0.49, -0.12, 0.98, 0.61, 0.12); ctx.fill();
      const g = ctx.createLinearGradient(0, -0.1, 0, 0.5); g.addColorStop(0, '#ff7b4a'); g.addColorStop(1, '#d83d24');
      ctx.fillStyle = g; rr(ctx, -0.44, -0.07, 0.88, 0.51, 0.09); ctx.fill();
      // glass bubble
      ctx.save();
      ctx.beginPath(); ctx.ellipse(0, -0.08, 0.42, 0.42, 0, Math.PI, 0); ctx.closePath(); ctx.clip();
      ctx.fillStyle = 'rgba(170,230,255,.35)'; ctx.fillRect(-0.5, -0.55, 1, 0.5);
      ctx.translate(0, -0.16); ctx.scale(0.95, 0.95);
      if (!o.empty) drawNubbin(ctx, o.mood || 'idle', time, o.look || 1);
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 0.04;
      ctx.beginPath(); ctx.ellipse(0, -0.08, 0.42, 0.42, 0, Math.PI * 1.15, Math.PI * 1.45); ctx.stroke();
      ctx.strokeStyle = '#7a1e14'; ctx.lineWidth = 0.05;
      ctx.beginPath(); ctx.ellipse(0, -0.08, 0.42, 0.42, 0, Math.PI, 0); ctx.stroke();
      // trim + number
      ctx.fillStyle = '#ffd34a'; ctx.fillRect(-0.44, 0.05, 0.88, 0.07);
      ctx.fillStyle = '#fff4dc'; ctx.beginPath(); ctx.arc(0, 0.28, 0.11, 0, 7); ctx.fill();
      ctx.fillStyle = '#d83d24'; ctx.beginPath(); ctx.moveTo(0, 0.2); ctx.lineTo(0.04, 0.26); ctx.lineTo(0.1, 0.27); ctx.lineTo(0.055, 0.31); ctx.lineTo(0.065, 0.37); ctx.lineTo(0, 0.34); ctx.lineTo(-0.065, 0.37); ctx.lineTo(-0.055, 0.31); ctx.lineTo(-0.1, 0.27); ctx.lineTo(-0.04, 0.26); ctx.closePath(); ctx.fill();
      break;
    }
    case 'motor': {
      const on = o.active;
      const sh = on ? Math.sin(time * 60) * 0.015 : 0;
      ctx.fillStyle = '#20232a'; rr(ctx, -0.49, -0.49, 0.98, 0.98, 0.08); ctx.fill();
      ctx.fillStyle = '#3d424d'; rr(ctx, -0.43, -0.43, 0.86, 0.86, 0.06); ctx.fill();
      // cylinders
      ctx.save(); ctx.translate(sh, 0);
      for (const x of [-0.2, 0.2]) {
        const py = on ? Math.sin(time * 40 + x * 10) * 0.06 : 0;
        ctx.fillStyle = '#9aa3ad'; rr(ctx, x - 0.12, -0.4 + py, 0.24, 0.2, 0.04); ctx.fill();
        ctx.fillStyle = '#c7ced6'; ctx.fillRect(x - 0.14, -0.42 + py, 0.28, 0.05);
      }
      ctx.restore();
      // block + gauge
      ctx.fillStyle = '#e8b53a'; rr(ctx, -0.36, -0.16, 0.72, 0.5, 0.07); ctx.fill();
      ctx.fillStyle = '#5c4210'; ctx.beginPath(); ctx.moveTo(0.04, -0.08); ctx.lineTo(-0.1, 0.11); ctx.lineTo(0, 0.11); ctx.lineTo(-0.04, 0.27); ctx.lineTo(0.11, 0.06); ctx.lineTo(0.01, 0.06); ctx.closePath(); ctx.fill();
      ctx.fillStyle = on ? '#ff6a3a' : '#7a2a1a'; ctx.beginPath(); ctx.arc(0.33, 0.37, 0.05, 0, 7); ctx.fill();
      break;
    }
    case 'wheel': case 'bigwheel': {
      const big = t === 'bigwheel';
      const r = big ? 0.72 : 0.56;
      ctx.fillStyle = '#1e1f26'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
      if (big) {
        ctx.strokeStyle = '#3b3d48'; ctx.lineWidth = 0.05;
        for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82); ctx.lineTo(Math.cos(a) * r * 0.98, Math.sin(a) * r * 0.98); ctx.stroke(); }
      }
      ctx.fillStyle = big ? '#ffb02e' : '#d5dde4'; ctx.beginPath(); ctx.arc(0, 0, r * 0.62, 0, 7); ctx.fill();
      ctx.fillStyle = big ? '#d68412' : '#9ea9b3'; ctx.beginPath(); ctx.arc(0, 0, r * 0.5, 0, 7); ctx.fill();
      ctx.strokeStyle = big ? '#fff0c8' : '#eef2f5'; ctx.lineWidth = big ? 0.08 : 0.06;
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5); ctx.stroke(); }
      ctx.fillStyle = '#3a3d47'; ctx.beginPath(); ctx.arc(0, 0, r * 0.17, 0, 7); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r * 0.06, 0, 7); ctx.fill();
      break;
    }
    case 'rocket': {
      ctx.save(); ctx.rotate(-d * Math.PI / 2);
      if (o.firing) {
        const f = 0.35 + Math.random() * 0.25;
        const g = ctx.createLinearGradient(-0.4, 0, -0.4 - f, 0); g.addColorStop(0, '#fff6a0'); g.addColorStop(0.4, '#ffae2a'); g.addColorStop(1, 'rgba(255,60,30,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-0.38, -0.15); ctx.quadraticCurveTo(-0.4 - f, 0, -0.38, 0.15); ctx.fill();
      }
      ctx.fillStyle = '#2b2d36'; ctx.fillRect(-0.47, -0.14, 0.14, 0.28);
      const g = ctx.createLinearGradient(0, -0.22, 0, 0.22); g.addColorStop(0, '#f4f6fa'); g.addColorStop(1, '#a8b2c0');
      ctx.fillStyle = g; ctx.beginPath();
      ctx.moveTo(-0.36, -0.2); ctx.lineTo(0.18, -0.2); ctx.quadraticCurveTo(0.47, -0.12, 0.49, 0); ctx.quadraticCurveTo(0.47, 0.12, 0.18, 0.2); ctx.lineTo(-0.36, 0.2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#3d4350'; ctx.lineWidth = 0.035; ctx.stroke();
      ctx.fillStyle = '#e8343c';
      ctx.beginPath(); ctx.moveTo(-0.36, -0.2); ctx.lineTo(-0.47, -0.42); ctx.lineTo(-0.12, -0.2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-0.36, 0.2); ctx.lineTo(-0.47, 0.42); ctx.lineTo(-0.12, 0.2); ctx.fill();
      ctx.fillStyle = '#e8343c'; ctx.beginPath(); ctx.moveTo(0.3, -0.17); ctx.quadraticCurveTo(0.47, -0.1, 0.49, 0); ctx.quadraticCurveTo(0.47, 0.1, 0.3, 0.17); ctx.fill();
      ctx.fillStyle = '#4fc3ff'; ctx.beginPath(); ctx.arc(0.06, 0, 0.08, 0, 7); ctx.fill();
      ctx.strokeStyle = '#3d4350'; ctx.lineWidth = 0.03; ctx.stroke();
      if (o.fuel !== undefined) { ctx.fillStyle = '#2b2d36'; ctx.fillRect(-0.3, 0.24, 0.5, 0.06); ctx.fillStyle = '#7ee06a'; ctx.fillRect(-0.3, 0.24, 0.5 * o.fuel, 0.06); }
      ctx.restore();
      break;
    }
    case 'fan': {
      ctx.fillStyle = '#1f5d6b'; rr(ctx, -0.49, -0.49, 0.98, 0.98, 0.1); ctx.fill();
      ctx.fillStyle = '#3aa6b9'; rr(ctx, -0.43, -0.43, 0.86, 0.86, 0.08); ctx.fill();
      ctx.fillStyle = '#16343c'; ctx.beginPath(); ctx.arc(0, 0, 0.36, 0, 7); ctx.fill();
      ctx.save(); ctx.rotate(o.spin || 0);
      ctx.fillStyle = '#e8f7fa';
      for (let i = 0; i < 4; i++) { ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.ellipse(0.16, 0, 0.16, 0.07, 0.3, 0, 7); ctx.fill(); }
      ctx.restore();
      ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.arc(0, 0, 0.06, 0, 7); ctx.fill();
      // direction arrow tab
      ctx.save(); ctx.rotate(-d * Math.PI / 2);
      ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.moveTo(0.49, 0); ctx.lineTo(0.36, -0.12); ctx.lineTo(0.36, 0.12); ctx.fill();
      ctx.restore();
      break;
    }
    case 'balloon': {
      const c = BALLOON_COLORS[(o.ci || 0) % BALLOON_COLORS.length];
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.ellipse(0, -0.04, 0.38, 0.43, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-0.06, 0.38); ctx.lineTo(0.06, 0.38); ctx.lineTo(0, 0.46); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.ellipse(-0.14, -0.2, 0.08, 0.13, -0.5, 0, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 0.03; ctx.beginPath(); ctx.ellipse(0, -0.04, 0.38, 0.43, 0, 0, 7); ctx.stroke();
      break;
    }
  }
}

// Gear collectible (the "golden cog")
function drawGear(ctx, t) {
  ctx.save(); ctx.rotate(t * 1.5);
  ctx.fillStyle = '#b8780a';
  ctx.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * Math.PI * 2, r = i % 2 ? 0.34 : 0.45;
    const a2 = (i + 1) / 16 * Math.PI * 2;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.lineTo(Math.cos(a2) * r, Math.sin(a2) * r);
  }
  ctx.closePath(); ctx.fill();
  const g = ctx.createRadialGradient(-0.1, -0.1, 0.02, 0, 0, 0.38); g.addColorStop(0, '#fff3a6'); g.addColorStop(1, '#f0b21a');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 0.33, 0, 7); ctx.fill();
  ctx.fillStyle = '#b8780a'; ctx.beginPath(); ctx.arc(0, 0, 0.12, 0, 7); ctx.fill();
  ctx.restore();
}

function drawStar(ctx, x, y, r, filled) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
    ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fillStyle = filled ? '#ffd23a' : 'rgba(0,0,0,.25)'; ctx.fill();
  ctx.lineWidth = r * 0.14; ctx.strokeStyle = filled ? '#a86a00' : 'rgba(255,255,255,.35)'; ctx.stroke();
}

const THEMES = {
  hills: {
    sky: ['#7fd3ff', '#d4f1ff', '#fff2cf'], far: '#9fd49a', mid: '#6db85f', ground: '#8a5a34', groundDark: '#5f3c22', top: '#5bc04a', topDark: '#3c8f30',
    deco: 'junk',
  },
  canyon: {
    sky: ['#ff9a5a', '#ffc98a', '#ffe7bf'], far: '#d98a5a', mid: '#b8643a', ground: '#b5573a', groundDark: '#7d3623', top: '#e89a5a', topDark: '#b8643a',
    deco: 'cactus',
  },
  sky: {
    sky: ['#4a6bff', '#8fb1ff', '#ffd7f0'], far: 'rgba(255,255,255,.75)', mid: 'rgba(255,255,255,.95)', ground: '#8f7bd6', groundDark: '#5d4aa8', top: '#aef0c0', topDark: '#5fc98a',
    deco: 'cloud',
  },
  mine: {
    sky: ['#1b1420', '#2a1f2a', '#3a2a26'], far: '#2a2026', mid: '#3a2c28', ground: '#5a4232', groundDark: '#3a2a20', top: '#8a6a4a', topDark: '#4a3424',
    deco: 'beam', ceil: '#3e2e24',
  },
};

// ---------------- generated sprites ----------------
// Part art was generated in Canva (side-profile sprite sheets) and cut out into assets/.
const SPR = {};
const SPRITE_NAMES = ['crate', 'steel', 'tnt', 'wheel', 'bigwheel', 'caster', 'motor', 'engine', 'v8',
  'fan', 'propeller', 'rotor', 'bellows', 'bottle', 'rocket', 'balloon', 'sandbag', 'suction',
  'umbrella', 'umbrella_closed', 'spring', 'wing', 'tail', 'glove', 'gearbox', 'clamp', 'lamp',
  'pod', 'starcrate', 'hubcap', 'boulder', 'rubble', 'nub_idle', 'nub_whee', 'nub_scared', 'nub_sad'];
// world backdrops (Canva-generated, wide 2:1 jpgs)
const BG = {};
for (const t of ['hills', 'canyon', 'sky', 'mine']) { const im = new Image(); im.onload = () => { BG[t] = im; }; im.src = 'assets/bg_' + t + '.jpg'; }
function loadSprites(done) {
  let left = SPRITE_NAMES.length;
  for (const n of SPRITE_NAMES) {
    const im = new Image();
    im.onload = () => { SPR[n] = im; if (--left === 0 && done) done(); };
    im.onerror = () => { if (--left === 0 && done) done(); };
    im.src = 'assets/' + n + '.png';
  }
}
// draw a sprite so its longest side spans `size` units, centred
function spr(ctx, name, size, dx = 0, dy = 0) {
  const im = SPR[name]; if (!im) return false;
  const k = size / Math.max(im.width, im.height);
  ctx.drawImage(im, dx - im.width * k / 2, dy - im.height * k / 2, im.width * k, im.height * k);
  return true;
}
// sprite-based part drawing; falls back to the hand-drawn art when an image is missing
const SPRITE_SIZE = { crate: 1.02, steel: 1.02, tnt: 1.02, motor: 1.0, engine: 1.04, v8: 1.08, gearbox: 1.0, clamp: 0.98, lamp: 1.0,
  fan: 1.0, propeller: 1.25, bellows: 1.05, bottle: 1.05, rocket: 1.1, glove: 1.05, spring: 1.0, wing: 1.15, tail: 1.0,
  umbrella: 1.35, balloon: 1.05, sandbag: 0.9, rotor: 1.7 };
function drawPartSprite(ctx, t, d, o = {}) {
  const P = PARTS[t] || {};
  if (t === 'pod') {
    if (!SPR.pod) return false;
    const mood = o.mood || 'idle';
    const nub = mood === 'happy' || mood === 'whee' ? 'nub_whee' : mood === 'scared' || mood === 'dizzy' ? 'nub_scared' : mood === 'sad' ? 'nub_sad' : 'nub_idle';
    const ok = spr(ctx, 'pod', 1.06, 0, 0.0);
    if (ok && !o.empty) {
      ctx.save(); ctx.beginPath(); ctx.rect(-0.5, -0.8, 1, 0.83); ctx.clip();
      if ((o.look || 1) < 0) ctx.scale(-1, 1);
      spr(ctx, nub, 0.62, -0.02, -0.12 + Math.sin((o.time || 0) * 6) * 0.015);
      ctx.restore();
      ctx.fillStyle = 'rgba(190,235,255,.18)'; ctx.beginPath(); ctx.ellipse(0, -0.05, 0.44, 0.42, 0, Math.PI, 0); ctx.fill();
    }
    return ok;
  }
  if (P.kind === 'wheel') {
    if (t === 'caster') return spr(ctx, 'caster', 1.05, 0, -0.28);
    return spr(ctx, t, P.r * 2.08);
  }
  if (t === 'umbrella') return spr(ctx, o.open ? 'umbrella' : 'umbrella_closed', o.open ? 1.5 : 1.15, 0, o.open ? -0.2 : -0.05);
  if (t === 'rotor') { ctx.save(); ctx.translate(0, 0.05); if (o.spin) ctx.scale(Math.cos(o.spin * 3) * 0.6 + 0.4 * Math.sign(Math.cos(o.spin * 3) || 1), 1); const ok = spr(ctx, 'rotor', 1.7); ctx.restore(); return ok; }
  if (P.rot) {
    ctx.save(); ctx.rotate(-d * Math.PI / 2);
    if (t === 'rocket' && o.firing) flame(ctx, -0.5, 0.18);
    if (t === 'bottle' && o.firing) foam(ctx);
    if (t === 'glove' && o.punch > 0) ctx.translate(Math.sin(Math.min(1, o.punch / 0.25) * Math.PI) * 0.55, 0);
    let ok;
    if (t === 'propeller' && o.spin) { ctx.save(); ctx.translate(0.18, 0); ctx.scale(1, Math.cos(o.spin * 2)); ctx.translate(-0.18, 0); ok = spr(ctx, 'propeller', 1.25); ctx.restore(); }
    else ok = spr(ctx, t, SPRITE_SIZE[t] || 1);
    if (t === 'rocket' && o.fuel !== undefined && ok) { ctx.fillStyle = '#2b2d36'; ctx.fillRect(-0.3, 0.3, 0.5, 0.07); ctx.fillStyle = '#7ee06a'; ctx.fillRect(-0.3, 0.3, 0.5 * o.fuel, 0.07); }
    if (t === 'bottle' && o.used && ok) { ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(-0.45, -0.2, 0.9, 0.4); }
    ctx.restore();
    return ok;
  }
  return spr(ctx, t, SPRITE_SIZE[t] || 1);
}
function flame(ctx, x, h) {
  const f = 0.35 + Math.random() * 0.3;
  const g = ctx.createLinearGradient(x, 0, x - f, 0); g.addColorStop(0, '#fff6a0'); g.addColorStop(0.4, '#ffae2a'); g.addColorStop(1, 'rgba(255,60,30,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x + 0.02, -h); ctx.quadraticCurveTo(x - f, 0, x + 0.02, h); ctx.fill();
}
function foam(ctx) {
  ctx.fillStyle = 'rgba(240,255,230,.9)';
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-0.55 - Math.random() * 0.5, (Math.random() - 0.5) * 0.3, 0.06 + Math.random() * 0.08, 0, 7); ctx.fill(); }
}
