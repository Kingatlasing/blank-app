// Rattletrap Run — game engine
'use strict';
(() => {
const pl = window.planck;
const V = (x, y) => pl.Vec2(x, y);
const $ = s => document.querySelector(s);
const cv = $('#cv'), ctx = cv.getContext('2d');
let W = 0, H = 0, DPR = 1;

// ---------------- save ----------------
const SAVE_KEY = 'rattletrap-run.v1';
let save = { stars: {}, best: {}, builds: {}, muted: false, sandboxBest: 0 };
try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s) save = Object.assign(save, s); } catch (e) {}
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} }

// ---------------- audio (synthesised) ----------------
const SFX = (() => {
  let ac = null, master = null, eng = null, engGain = null, engFilter = null, rocketGain = null, noiseBuf = null;
  function init() {
    if (ac) return;
    try {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      master = ac.createGain(); master.gain.value = save.muted ? 0 : 0.55; master.connect(ac.destination);
      noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      eng = ac.createOscillator(); eng.type = 'sawtooth'; eng.frequency.value = 50;
      engFilter = ac.createBiquadFilter(); engFilter.type = 'lowpass'; engFilter.frequency.value = 400;
      engGain = ac.createGain(); engGain.gain.value = 0;
      eng.connect(engFilter); engFilter.connect(engGain); engGain.connect(master); eng.start();
      const rn = ac.createBufferSource(); rn.buffer = noiseBuf; rn.loop = true;
      const rf = ac.createBiquadFilter(); rf.type = 'bandpass'; rf.frequency.value = 700; rf.Q.value = 0.6;
      rocketGain = ac.createGain(); rocketGain.gain.value = 0;
      rn.connect(rf); rf.connect(rocketGain); rocketGain.connect(master); rn.start();
    } catch (e) { ac = null; }
  }
  function tone(f, dur, type = 'square', vol = 0.25, slide = 0, delay = 0) {
    if (!ac) return;
    const t = ac.currentTime + delay;
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, f + slide), t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, freq, vol = 0.4, q = 1) {
    if (!ac) return;
    const t = ac.currentTime;
    const s = ac.createBufferSource(); s.buffer = noiseBuf;
    const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = ac.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.02);
  }
  return {
    init,
    setMuted(m) { if (master) master.gain.value = m ? 0 : 0.55; },
    click() { tone(660, 0.06, 'square', 0.12); },
    place() { tone(330, 0.07, 'square', 0.15, 120); noise(0.05, 2000, 0.15); },
    erase() { tone(300, 0.08, 'triangle', 0.18, -150); },
    rotate() { tone(520, 0.05, 'triangle', 0.15, 200); },
    snap(big) { noise(big ? 0.35 : 0.2, big ? 500 : 900, big ? 0.6 : 0.4, 0.8); tone(big ? 90 : 140, 0.15, 'sawtooth', 0.15, -50); },
    thud(v) { noise(0.12, 180, Math.min(0.5, v * 0.05), 1.5); },
    pop() { noise(0.08, 3000, 0.5, 0.5); tone(900, 0.06, 'square', 0.12, -600); },
    gear() { [880, 1175, 1568].forEach((f, i) => tone(f, 0.12, 'square', 0.13, 0, i * 0.07)); },
    win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.18, 'square', 0.14, 0, i * 0.1)); },
    fail() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.25, 'triangle', 0.2, -20, i * 0.16)); },
    sizzle() { noise(0.6, 4000, 0.3, 0.3); },
    engine(level, speed) {
      if (!ac) return;
      const t = ac.currentTime;
      engGain.gain.setTargetAtTime(level * 0.12, t, 0.05);
      eng.frequency.setTargetAtTime(45 + speed * 7, t, 0.08);
      engFilter.frequency.setTargetAtTime(300 + speed * 60, t, 0.1);
    },
    rocket(on) { if (ac) rocketGain.gain.setTargetAtTime(on ? 0.35 : 0, ac.currentTime, 0.04); },
    silence() { if (ac) { engGain.gain.setTargetAtTime(0, ac.currentTime, 0.03); rocketGain.gain.setTargetAtTime(0, ac.currentTime, 0.03); } },
  };
})();

// ---------------- screens ----------------
let screen = 'title';
const SANDBOX = makeSandbox();
let level = null, levelIdx = -1;

function showScreen(name) {
  screen = name;
  for (const id of ['title', 'levels', 'buildUI', 'playUI', 'result']) $('#' + id).classList.toggle('on', id === name || (id === 'buildUI' && name === 'build') || (id === 'playUI' && name === 'play'));
  if (name !== 'play') SFX.silence();
}

function levelUnlocked(i) {
  if (i === 0) return true;
  const prev = LEVELS[i - 1];
  return !!(save.stars[prev.id] && save.stars[prev.id][0]);
}
function totalStars() { let n = 0; for (const k in save.stars) n += save.stars[k].filter(Boolean).length; return n; }

let worldTab = 0;
function renderLevelSelect() {
  const tabs = $('#worldTabs'); tabs.innerHTML = '';
  WORLDS.forEach((w, wi) => {
    const b = document.createElement('button'); b.className = 'tab' + (wi === worldTab ? ' sel' : '');
    const first = LEVELS.findIndex(l => l.world === wi);
    const lock = !levelUnlocked(first);
    b.innerHTML = (lock ? '🔒 ' : '') + w.name;
    b.onclick = () => { SFX.click(); worldTab = wi; renderLevelSelect(); };
    tabs.appendChild(b);
  });
  const grid = $('#levelGrid'); grid.innerHTML = '';
  grid.className = 'theme-' + WORLDS[worldTab].theme;
  LEVELS.forEach((l, i) => {
    if (l.world !== worldTab) return;
    const b = document.createElement('button');
    const un = levelUnlocked(i);
    const st = save.stars[l.id] || [];
    b.className = 'lvl' + (un ? '' : ' locked');
    b.innerHTML = `<span class="num">${un ? l.id : '🔒'}</span><span class="nm">${l.name}</span><span class="st">${[0, 1, 2].map(k => `<i class="${st[k] ? 'on' : ''}">★</i>`).join('')}</span>`;
    if (un) b.onclick = () => { SFX.click(); openBuilder(i); };
    grid.appendChild(b);
  });
  $('#starTotal').textContent = `★ ${totalStars()} / ${LEVELS.length * 3}`;
}

// ---------------- builder ----------------
let grid = [], tool = 'crate', paintMode = null;
function emptyGrid(c, r) { return Array.from({ length: r }, () => Array(c).fill(null)); }

function openBuilder(i) {
  levelIdx = i; level = i === -1 ? SANDBOX : LEVELS[i];
  const { cols, rows } = level.grid;
  const saved = save.builds[level.id];
  grid = emptyGrid(cols, rows);
  if (saved && saved.length === rows && saved[0].length === cols) grid = saved.map(row => row.map(c => c ? { ...c } : null));
  else if (level.preset) grid = level.preset.map(row => row.map(c => c ? { t: c, d: 0 } : null));
  else grid[rows - 1][Math.floor(cols / 2)] = { t: 'pod', d: 0 };
  tool = 'crate';
  $('#bTitle').textContent = (level.sandbox ? '' : level.id + '  ') + level.name;
  $('#bTip').textContent = level.tip || '';
  $('#bGoals').innerHTML = goalsHTML(level);
  buildTray();
  showScreen('build');
}
function goalsHTML(l) {
  if (l.sandbox) return `<span>🏁 Best: ${Math.floor(save.sandboxBest || 0)} m</span>`;
  const st = save.stars[l.id] || [];
  return [`🏁 Reach the flag`, `⚙️ Grab the gear`, star3Text(l.star3)].map((t, i) => `<span class="${st[i] ? 'done' : ''}">★ ${t}</span>`).join('');
}
function star3Text(s) {
  if (s.type === 'time') return `Finish in ${s.v}s`;
  if (s.type === 'intact') return `Nothing breaks`;
  if (s.type === 'parts') return `Use ${s.v} parts or fewer`;
  return '';
}
function used(t) { let n = 0; for (const row of grid) for (const c of row) if (c && c.t === t) n++; return n; }
function left(t) { return (level.parts[t] || 0) - used(t); }
function partCount() { let n = 0; for (const row of grid) for (const c of row) if (c) n++; return n; }

function buildTray() {
  const tray = $('#tray'); tray.innerHTML = '';
  const tools = PART_ORDER.filter(t => level.parts[t]).concat(['erase']);
  for (const t of tools) {
    const b = document.createElement('button'); b.className = 'tool' + (t === tool ? ' sel' : ''); b.dataset.t = t;
    const c = document.createElement('canvas'); c.width = 96; c.height = 96;
    const g = c.getContext('2d');
    g.translate(48, 48); g.scale(56, 56);
    if (t === 'erase') {
      g.strokeStyle = '#ff5a5a'; g.lineWidth = 0.14; g.lineCap = 'round';
      g.beginPath(); g.moveTo(-0.3, -0.3); g.lineTo(0.3, 0.3); g.moveTo(0.3, -0.3); g.lineTo(-0.3, 0.3); g.stroke();
    } else { if (t === 'bigwheel') g.scale(0.66, 0.66); drawPart(g, t, t === 'rocket' || t === 'fan' ? 0 : 0, { time: 0 }); }
    b.appendChild(c);
    const lab = document.createElement('span'); lab.className = 'lab'; lab.textContent = t === 'erase' ? 'Remove' : PARTS[t].name; b.appendChild(lab);
    if (t !== 'erase') { const n = document.createElement('span'); n.className = 'cnt'; b.appendChild(n); }
    b.onclick = () => { SFX.click(); tool = t; refreshTray(); };
    tray.appendChild(b);
  }
  refreshTray();
}
function refreshTray() {
  for (const b of document.querySelectorAll('#tray .tool')) {
    const t = b.dataset.t; b.classList.toggle('sel', t === tool);
    const n = b.querySelector('.cnt');
    if (n) { const l = left(t); n.textContent = level.sandbox ? '∞' : (t === 'pod' ? (l > 0 ? '1' : 'move') : l); b.classList.toggle('empty', !level.sandbox && t !== 'pod' && l <= 0); }
  }
  const info = PARTS[tool];
  $('#bInfo').textContent = tool === 'erase' ? 'Tap or drag over parts to remove them.' : info.desc;
  $('#goBtn').classList.toggle('disabled', used('pod') === 0);
  save.builds[level.id] = grid; persist();
}

function gridLayout() {
  const { cols, rows } = level.grid;
  const top = 118, bottom = H - 150;
  const cs = Math.max(26, Math.min((W - 32) / cols, (bottom - top) / rows, 84));
  const gw = cs * cols, gh = cs * rows;
  return { cs, x: (W - gw) / 2, y: top + Math.max(0, (bottom - top - gh) / 2), cols, rows };
}
function cellAt(px, py) {
  const L = gridLayout();
  const c = Math.floor((px - L.x) / L.cs), r = Math.floor((py - L.y) / L.cs);
  if (c < 0 || r < 0 || c >= L.cols || r >= L.rows) return null;
  return [c, r];
}
function applyTool(c, r, first) {
  const cur = grid[r][c];
  if (tool === 'erase') {
    if (cur) { if (cur.t === 'pod') return; grid[r][c] = null; SFX.erase(); refreshTray(); }
    return;
  }
  if (cur && cur.t === tool) {
    if (first && PARTS[tool].rot) { cur.d = (cur.d + 1) % 4; SFX.rotate(); refreshTray(); }
    return;
  }
  if (cur && cur.t === 'pod') return; // the pod is moved, not overwritten
  if (tool === 'pod') {
    if (!first) return;
    for (const row of grid) for (let k = 0; k < row.length; k++) if (row[k] && row[k].t === 'pod') row[k] = null;
    grid[r][c] = { t: 'pod', d: 0 }; SFX.place(); refreshTray(); return;
  }
  if (!level.sandbox && left(tool) <= 0) { if (first) { toast(`No ${PARTS[tool].name}s left`); } return; }
  grid[r][c] = { t: tool, d: tool === 'rocket' || tool === 'fan' ? 0 : 0 };
  SFX.place(); refreshTray();
}

// which cells end up attached to the pod (same rules as the physics joints)
function attachedCells(g) {
  const rows = g.length, cols = g[0].length;
  let pr = -1, pc = -1;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (g[r][c] && g[r][c].t === 'pod') { pr = r; pc = c; }
  const seen = new Set();
  if (pr < 0) return seen;
  const q = [[pc, pr]]; seen.add(pc + ',' + pr);
  while (q.length) {
    const [c, r] = q.pop();
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nc = c + dc, nr = r + dr;
      if (nc < 0 || nr < 0 || nc >= cols || nr >= rows || !g[nr][nc] || seen.has(nc + ',' + nr)) continue;
      if (!linkKind(g[r][c].t, g[nr][nc].t)) continue;
      seen.add(nc + ',' + nr); q.push([nc, nr]);
    }
  }
  return seen;
}
function linkKind(a, b) {
  const ka = PARTS[a].kind, kb = PARTS[b].kind;
  if (ka === 'frame' && kb === 'frame') return 'weld';
  if ((ka === 'frame' && kb === 'wheel') || (ka === 'wheel' && kb === 'frame')) return 'axle';
  if ((ka === 'balloon') !== (kb === 'balloon')) return 'rope';
  return null;
}

function drawBuilder(t) {
  // blueprint backdrop
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d5f9e'); g.addColorStop(1, '#153f6e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 1;
  for (let x = (t * 6) % 24; x < W; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const L = gridLayout();
  const att = attachedCells(grid);
  // cells
  for (let r = 0; r < L.rows; r++) for (let c = 0; c < L.cols; c++) {
    const x = L.x + c * L.cs, y = L.y + r * L.cs;
    ctx.fillStyle = (r + c) % 2 ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.13)';
    ctx.fillRect(x + 1, y + 1, L.cs - 2, L.cs - 2);
  }
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
  ctx.strokeRect(L.x - 2, L.y - 2, L.cs * L.cols + 4, L.cs * L.rows + 4); ctx.setLineDash([]);
  // ground hint
  ctx.fillStyle = 'rgba(120,220,120,.25)'; ctx.fillRect(L.x - 12, L.y + L.rows * L.cs + 8, L.cols * L.cs + 24, 6);
  // joints preview (bolts)
  for (let r = 0; r < L.rows; r++) for (let c = 0; c < L.cols; c++) {
    const a = grid[r][c]; if (!a) continue;
    for (const [dc, dr] of [[1, 0], [0, 1]]) {
      const b = grid[r + dr] && grid[r + dr][c + dc]; if (!b) continue;
      const k = linkKind(a.t, b.t);
      const x = L.x + (c + 0.5 + dc * 0.5) * L.cs, y = L.y + (r + 0.5 + dr * 0.5) * L.cs;
      if (k === 'rope') {
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(L.x + (c + 0.5) * L.cs, L.y + (r + 0.5) * L.cs); ctx.lineTo(L.x + (c + dc + 0.5) * L.cs, L.y + (r + dr + 0.5) * L.cs); ctx.stroke();
      }
    }
  }
  let ci = 0;
  for (let r = 0; r < L.rows; r++) for (let c = 0; c < L.cols; c++) {
    const p = grid[r][c]; if (!p) continue;
    const cx = L.x + (c + 0.5) * L.cs, cy = L.y + (r + 0.5) * L.cs;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(L.cs, L.cs);
    if (p.t === 'bigwheel') ctx.scale(0.9, 0.9);
    drawPart(ctx, p.t, p.d, { time: t, mood: 'idle', ci: ci, spin: t * 3 });
    if (p.t === 'balloon') ci++;
    ctx.restore();
    if (!att.has(c + ',' + r)) {
      ctx.strokeStyle = '#ff5a5a'; ctx.lineWidth = 3; ctx.setLineDash([5, 4]);
      ctx.strokeRect(cx - L.cs / 2 + 3, cy - L.cs / 2 + 3, L.cs - 6, L.cs - 6); ctx.setLineDash([]);
    }
    if (PARTS[p.t].rot && tool === p.t) {
      ctx.fillStyle = 'rgba(255,211,74,.9)'; ctx.font = `${Math.round(L.cs * 0.28)}px "Lilita One",sans-serif`; ctx.textAlign = 'center';
      ctx.fillText('↻', cx + L.cs * 0.32, cy - L.cs * 0.22);
    }
  }
  // bolts on welds/axles
  for (let r = 0; r < L.rows; r++) for (let c = 0; c < L.cols; c++) {
    const a = grid[r][c]; if (!a) continue;
    for (const [dc, dr] of [[1, 0], [0, 1]]) {
      const b = grid[r + dr] && grid[r + dr][c + dc]; if (!b) continue;
      const k = linkKind(a.t, b.t); if (k !== 'weld') continue;
      const x = L.x + (c + 0.5 + dc * 0.5) * L.cs, y = L.y + (r + 0.5 + dr * 0.5) * L.cs;
      ctx.fillStyle = '#ffd34a'; ctx.strokeStyle = '#7a5a10'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y, Math.max(3, L.cs * 0.06), 0, 7); ctx.fill(); ctx.stroke();
    }
  }
  if (att.size && att.size < partCount()) {
    ctx.fillStyle = '#ffb3b3'; ctx.font = '600 13px Nunito,sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Red-outlined parts aren\'t attached to the pod — they\'ll fall off', W / 2, L.y + L.rows * L.cs + 34);
  }
}

// ---------------- physics play ----------------
let world = null, parts = [], links = [], statics = [], props = [], seesaws = [], gearObj = null;
let pod = null, play = null, particles = [], cam = { x: 0, y: 0, s: 40 }, shake = 0;
const input = { drive: 0, boost: false, fan: false };
const DT = 1 / 60;

function groundAt(x) {
  let best = -99;
  for (const poly of level.ground) for (let i = 0; i < poly.length - 1; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[i + 1];
    if (x >= Math.min(x1, x2) && x <= Math.max(x1, x2) && x2 !== x1) { const y = y1 + (y2 - y1) * (x - x1) / (x2 - x1); if (y > best) best = y; }
  }
  return best;
}

const GROUP = -1; // vehicle parts never collide with each other

function startPlay() {
  if (used('pod') === 0) { toast('Place the Nubbin Pod first!'); return; }
  SFX.init();
  world = pl.World({ gravity: V(0, -10) });
  parts = []; links = []; statics = []; props = []; seesaws = []; particles = []; gearObj = null;
  // terrain
  for (const poly of level.ground) {
    const b = world.createBody();
    b.createFixture(pl.Chain(poly.map(([x, y]) => V(x, y)), false), { friction: 0.9, userData: { k: 'ground' } });
    statics.push(b);
  }
  { // invisible walls at both ends of the course
    const xs = level.ground.flat().map(p => p[0]);
    const b = world.createBody();
    for (const x of [Math.min(...xs), Math.max(...xs)]) b.createFixture(pl.Edge(V(x, -40), V(x, 90)), { friction: 0.5, userData: { k: 'ground' } });
  }
  for (const p of level.platforms || []) {
    const b = world.createBody({ position: V(p.x, p.y) });
    b.createFixture(pl.Box(p.w / 2, p.h / 2), { friction: 0.9, userData: { k: 'ground' } });
    props.push({ kind: 'platform', body: b, w: p.w, h: p.h });
  }
  for (const s of level.spikes || []) {
    const b = world.createBody();
    b.createFixture(pl.Box((s.x2 - s.x1) / 2, 0.22, V((s.x1 + s.x2) / 2, s.y + 0.24), 0), { isSensor: true, userData: { k: 'spike' } });
  }
  for (const l of level.lava || []) {
    const b = world.createBody();
    b.createFixture(pl.Box((l.x2 - l.x1) / 2, 4, V((l.x1 + l.x2) / 2, l.y - 4), 0), { isSensor: true, userData: { k: 'lava' } });
  }
  for (const bx of level.boxes || []) {
    const b = world.createBody({ type: 'dynamic', position: V(bx.x, bx.y) });
    b.createFixture(pl.Box(bx.w / 2 - 0.01, bx.h / 2 - 0.01), { density: 0.7, friction: 0.7, userData: { k: 'box' } });
    props.push({ kind: 'box', body: b, w: bx.w, h: bx.h });
  }
  for (const s of level.seesaws || []) {
    const anchor = world.createBody({ position: V(s.x, s.y - 0.6) });
    anchor.createFixture(pl.Box(0.25, 0.6), { userData: { k: 'ground' } });
    const plank = world.createBody({ type: 'dynamic', position: V(s.x, s.y) });
    plank.createFixture(pl.Box(s.len / 2, 0.18), { density: 1.2, friction: 0.9, userData: { k: 'ground' } });
    world.createJoint(pl.RevoluteJoint({ enableLimit: true, lowerAngle: -0.42, upperAngle: 0.42 }, anchor, plank, V(s.x, s.y)));
    seesaws.push({ plank, anchor, len: s.len });
  }
  if (level.gear) {
    const b = world.createBody({ position: V(level.gear.x, level.gear.y) });
    b.createFixture(pl.Circle(0.5), { isSensor: true, userData: { k: 'gear' } });
    gearObj = { body: b, x: level.gear.x, y: level.gear.y, got: false, t: 0 };
  }

  // vehicle
  const rows = grid.length, cols = grid[0].length;
  const att = attachedCells(grid);
  let minB = 99;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const p = grid[r][c]; if (!p) continue;
    const off = PARTS[p.t].kind === 'wheel' ? PARTS[p.t].r : 0.5;
    minB = Math.min(minB, (rows - 1 - r) - off);
  }
  const ox = level.start.x - (cols - 1) / 2;
  let gy = -99; for (let x = ox - 1; x <= ox + cols; x += 0.25) gy = Math.max(gy, groundAt(x));
  const oy = gy + 0.08 - minB;
  const cellMap = {};
  let ci = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const g = grid[r][c]; if (!g) continue;
    const P = PARTS[g.t];
    const pos = V(ox + c, oy + (rows - 1 - r));
    const body = world.createBody({ type: 'dynamic', position: pos, angularDamping: P.kind === 'balloon' ? 1.5 : 0.02, linearDamping: P.kind === 'balloon' ? 0.4 : 0 });
    const part = { t: g.t, d: g.d, body, P, alive: true, c, r, fuel: P.fuel || 0, ci: P.kind === 'balloon' ? ci++ : 0, links: [], spin: 0, burnt: false, attached: att.has(c + ',' + r) };
    let shape;
    if (P.kind === 'wheel') shape = pl.Circle(P.r);
    else if (P.kind === 'balloon') shape = pl.Circle(0.4);
    else shape = pl.Box(0.48, 0.42);
    body.createFixture(shape, { density: P.density, friction: P.kind === 'wheel' ? 1.6 : 0.6, restitution: P.kind === 'balloon' ? 0.3 : 0.05, filterGroupIndex: GROUP, userData: { k: 'part', part } });
    parts.push(part); cellMap[c + ',' + r] = part;
    if (g.t === 'pod') pod = part;
  }
  // joints between neighbours
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const a = cellMap[c + ',' + r]; if (!a) continue;
    for (const [dc, dr] of [[1, 0], [0, 1]]) {
      const b = cellMap[(c + dc) + ',' + (r + dr)]; if (!b) continue;
      const k = linkKind(a.t, b.t); if (!k) continue;
      const pa = a.body.getPosition(), pb = b.body.getPosition();
      let j, str;
      if (k === 'weld') {
        j = world.createJoint(pl.WeldJoint({ frequencyHz: 0 }, a.body, b.body, V((pa.x + pb.x) / 2, (pa.y + pb.y) / 2)));
        str = Math.min(a.P.str, b.P.str);
      } else if (k === 'axle') {
        const fr = a.P.kind === 'frame' ? a : b, wh = fr === a ? b : a;
        j = world.createJoint(pl.RevoluteJoint({ enableMotor: false, maxMotorTorque: 0 }, fr.body, wh.body, wh.body.getPosition()));
        str = fr.P.str * 0.85;
      } else {
        const bl = a.P.kind === 'balloon' ? a : b, other = bl === a ? b : a;
        const dir = V(bl.body.getPosition().x - other.body.getPosition().x, bl.body.getPosition().y - other.body.getPosition().y);
        const edge = other.P.kind === 'wheel' ? 0 : 0.45;
        j = world.createJoint(pl.RopeJoint({ localAnchorA: V(dir.x * edge, dir.y * edge), localAnchorB: V(-dir.x * 0.38, -dir.y * 0.38), maxLength: 0.55 + (other.P.kind === 'wheel' ? 0.45 : 0) }, other.body, bl.body));
        str = Infinity;
      }
      const link = { j, kind: k, a, b, str, stress: 0, alive: true };
      links.push(link); a.links.push(link); b.links.push(link);
    }
  }
  play = { t: 0, state: 'playing', broken: 0, endT: 0, lastBreak: -9, stuckT: 0, gotGear: false, dirty: true, comps: [], podDead: false, reason: '', impactCD: 0, maxX: pod.body.getPosition().x, popped: false };
  input.drive = 0; input.boost = false; input.fan = false;
  const has = t => parts.some(p => p.t === t);
  $('#ctlBoost').style.display = has('rocket') ? '' : 'none';
  $('#ctlFan').style.display = has('fan') ? '' : 'none';
  $('#ctlPop').style.display = has('balloon') ? '' : 'none';
  $('#ctlFan').classList.remove('on');
  $('#playHint').classList.remove('on');
  const pp = pod.body.getPosition();
  cam.x = pp.x + 4; cam.y = pp.y + 1.5;
  world.on('begin-contact', onContact);
  save.builds[level.id] = grid; persist();
  showScreen('play');
}

const contactQ = [];
function onContact(c) {
  const fa = c.getFixtureA(), fb = c.getFixtureB();
  const ua = fa.getUserData() || {}, ub = fb.getUserData() || {};
  contactQ.push([ua, ub, fa.getBody(), fb.getBody()]);
}
function handleContacts() {
  for (const [ua, ub, ba, bb] of contactQ.splice(0)) {
    for (const [u, o, bu, bo] of [[ua, ub, ba, bb], [ub, ua, bb, ba]]) {
      if (u.k !== 'part' || !u.part.alive) continue;
      const p = u.part;
      if (o.k === 'gear' && gearObj && !gearObj.got) {
        gearObj.got = true; play.gotGear = true; SFX.gear();
        burst(gearObj.x, gearObj.y, 22, ['#ffd23a', '#fff3a6', '#f0b21a'], 6);
        toast('⚙️ Gear grabbed!');
      } else if (o.k === 'spike') {
        if (p === pod) killPod('spike');
        else if (p.P.kind === 'balloon') popBalloon(p);
        else shred(p);
      } else if (o.k === 'lava') {
        if (p === pod) killPod('lava');
        else if (!p.burnt) { p.burnt = true; detach(p); SFX.sizzle(); burst(bu.getPosition().x, bu.getPosition().y, 10, ['#ff7a1a', '#ffd23a', '#444'], 4); }
      } else if (o.k === 'ground' || o.k === 'box') {
        const v = bu.getLinearVelocity(); const sp = Math.hypot(v.x, v.y);
        if (sp > 5 && play.impactCD <= 0) { SFX.thud(sp); play.impactCD = 0.12; const pp = bu.getPosition(); burst(pp.x, pp.y - 0.4, Math.min(12, sp | 0), ['#d8c3a0', '#a88f6a'], 2.5); }
      }
    }
  }
}
function detach(p) {
  for (const l of p.links) if (l.alive) breakLink(l, false);
}
function shred(p) {
  if (p.links.some(l => l.alive)) {
    detach(p); SFX.snap(false);
    const pp = p.body.getPosition(); burst(pp.x, pp.y, 10, ['#c8ced6', '#ffd23a', '#8a5a34'], 5);
  }
}
function popBalloon(p) {
  if (!p.alive) return;
  p.alive = false;
  for (const l of p.links) l.alive = false;
  const pp = p.body.getPosition();
  burst(pp.x, pp.y, 14, [BALLOON_COLORS[p.ci % BALLOON_COLORS.length], '#fff'], 5);
  world.destroyBody(p.body); SFX.pop(); play.dirty = true;
}
function killPod(reason) {
  if (play.state !== 'playing') return;
  play.state = 'failed'; play.reason = reason; play.endT = play.t; play.podDead = true;
  const pp = pod.body.getPosition();
  if (reason === 'spike') { burst(pp.x, pp.y, 26, ['#ff7b4a', '#ffd34a', '#fff'], 7); shake = 0.6; }
  if (reason === 'lava') { burst(pp.x, pp.y, 26, ['#ff7a1a', '#ffd23a', '#333'], 6); SFX.sizzle(); }
  SFX.fail();
}
function breakLink(l, fx = true) {
  if (!l.alive) return;
  l.alive = false;
  try { world.destroyJoint(l.j); } catch (e) {}
  play.dirty = true;
  if (fx) {
    play.broken++; play.lastBreak = play.t;
    const a = l.a.body.getPosition(), b = l.b.body.getPosition();
    const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
    const cols = (l.a.t === 'steel' || l.b.t === 'steel') ? ['#c8ced6', '#ffd23a', '#fff'] : ['#d89a55', '#8a5a34', '#ffd23a'];
    burst(x, y, 14, cols, 6, true);
    SFX.snap(l.str > 500); shake = Math.min(0.5, shake + 0.25);
  } else play.broken++;
}

// connected groups of parts through intact welds and axles; motors drive wheels in their group
function recomputeComps() {
  const seen = new Set(); const comps = [];
  for (const p of parts) {
    if (!p.alive || seen.has(p)) continue;
    const comp = { motors: 0, wheels: [], parts: [] };
    const st = [p]; seen.add(p);
    while (st.length) {
      const q = st.pop(); comp.parts.push(q);
      if (q.t === 'motor') comp.motors++;
      for (const l of q.links) {
        if (!l.alive || l.kind === 'rope') continue;
        const o = l.a === q ? l.b : l.a;
        if (!seen.has(o) && o.alive) { seen.add(o); st.push(o); }
      }
    }
    for (const q of comp.parts) for (const l of q.links) if (l.alive && l.kind === 'axle' && (l.a === q || l.b === q) && q.P.kind === 'wheel' && !comp.wheels.find(w => w.wheel === q)) comp.wheels.push({ wheel: q, link: l });
    comps.push(comp);
  }
  play.comps = comps; play.dirty = false;
}

function stepPhysics() {
  const P = play;
  P.t += DT; P.impactCD -= DT;
  if (P.dirty) recomputeComps();
  const dir = P.state === 'playing' ? input.drive : 0;
  // motors
  let motorLoad = 0, wheelSpeed = 0;
  for (const comp of P.comps) {
    if (!comp.motors || !comp.wheels.length) continue;
    const per = 38 * comp.motors / Math.sqrt(comp.wheels.length);
    const boost = 1 + 0.12 * (Math.min(comp.motors, 4) - 1);
    for (const { wheel, link } of comp.wheels) {
      const j = link.j;
      if (dir) { j.enableMotor(true); j.setMotorSpeed(-dir * wheel.P.speed * boost); j.setMaxMotorTorque(per); motorLoad = 1; }
      else { j.enableMotor(false); }
      wheelSpeed = Math.max(wheelSpeed, Math.abs(wheel.body.getAngularVelocity() * wheel.P.r));
    }
  }
  // rockets, fans, balloons
  let firing = false;
  for (const p of parts) {
    if (!p.alive) continue;
    const b = p.body;
    if (p.t === 'rocket') {
      p.firing = false;
      if (input.boost && P.state !== 'failed' && p.fuel > 0) {
        p.fuel -= DT; p.firing = true; firing = true;
        const a = b.getAngle() + p.d * Math.PI / 2;
        b.applyForceToCenter(V(Math.cos(a) * p.P.thrust, Math.sin(a) * p.P.thrust), true);
        if (Math.random() < 0.7) {
          const pp = b.getPosition();
          particles.push({ x: pp.x - Math.cos(a) * 0.55, y: pp.y - Math.sin(a) * 0.55, vx: -Math.cos(a) * 6 + (Math.random() - 0.5) * 2, vy: -Math.sin(a) * 6 + (Math.random() - 0.5) * 2, life: 0.5, max: 0.5, c: Math.random() < 0.5 ? '#ffae2a' : '#888', s: 0.18, smoke: true });
        }
      }
    } else if (p.t === 'fan') {
      if (input.fan && P.state !== 'failed') {
        p.spin += DT * 30;
        const a = b.getAngle() + p.d * Math.PI / 2;
        b.applyForceToCenter(V(Math.cos(a) * p.P.thrust, Math.sin(a) * p.P.thrust), true);
      }
    } else if (p.t === 'balloon') {
      b.applyForceToCenter(V(0, p.P.lift + 0.3), true);
      const v = b.getLinearVelocity(); b.applyForceToCenter(V(-v.x * 0.6, -v.y * 1.6), true);
    }
  }
  SFX.engine(motorLoad, wheelSpeed); SFX.rocket(firing);
  world.step(DT, 10, 6);
  handleContacts();
  // joint stress — snap overloaded welds and axles
  const inv = 1 / DT;
  for (const l of links) {
    if (!l.alive || l.kind === 'rope') continue;
    let f = l.j.getReactionForce(inv).length();
    if (l.kind === 'weld') f += Math.abs(l.j.getReactionTorque(inv)) * 1.0;
    l.stress = l.stress * 0.5 + f * 0.5;
    if (l.stress > l.str) breakLink(l);
  }
  // win / lose
  const pp = pod.body.getPosition();
  P.maxX = Math.max(P.maxX, pp.x);
  if (P.state === 'playing') {
    if (pp.y < -12) killPod('fall');
    else if (pp.y > 42) killPod('sky');
    else if (!level.sandbox && pp.x >= level.finish && pp.y < groundAt(level.finish) + 9) { P.state = 'won'; P.endT = P.t; SFX.win(); confetti(); }
    else if (level.sandbox && pp.x >= level.finish) { P.state = 'won'; P.endT = P.t; SFX.win(); confetti(); }
    const v = pod.body.getLinearVelocity();
    if (Math.hypot(v.x, v.y) < 0.25 && P.t > 3) P.stuckT += DT; else P.stuckT = 0;
  }
}

// ---------------- particles ----------------
function burst(x, y, n, cols, sp, chunk = false) {
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = sp * (0.3 + Math.random());
    particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v + 2, life: 0.6 + Math.random() * 0.6, max: 1.2, c: cols[i % cols.length], s: chunk ? 0.08 + Math.random() * 0.12 : 0.05 + Math.random() * 0.08, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 20, chunk, grav: true });
  }
}
function confetti() {
  const pp = pod.body.getPosition();
  burst(pp.x, pp.y + 1, 60, ['#ff5a6e', '#ffc93a', '#4fc3ff', '#7ee06a', '#c483ff'], 9, true);
}
function stepParticles(dt) {
  for (const p of particles) {
    p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.grav) p.vy -= 12 * dt;
    if (p.smoke) { p.vx *= 0.94; p.vy *= 0.94; p.vy += 1.5 * dt; p.s += dt * 0.6; }
    if (p.rot !== undefined) p.rot += p.vr * dt;
  }
  particles = particles.filter(p => p.life > 0);
  if (particles.length > 600) particles.splice(0, particles.length - 600);
}

// ---------------- rendering the world ----------------
function hash(n) { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); }

function drawBackground(theme, camx, camy, t) {
  const T = THEMES[theme];
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, T.sky[0]); g.addColorStop(0.6, T.sky[1]); g.addColorStop(1, T.sky[2]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // sun
  ctx.fillStyle = theme === 'canyon' ? 'rgba(255,240,200,.9)' : 'rgba(255,250,220,.85)';
  ctx.beginPath(); ctx.arc(W * 0.78, H * 0.2, Math.min(W, H) * 0.08, 0, 7); ctx.fill();
  // far clouds
  ctx.fillStyle = 'rgba(255,255,255,.7)';
  for (let i = -1; i < 8; i++) {
    const span = W / 5 + 200;
    const x = ((i * span - camx * 6 - t * 8) % (span * 8) + span * 8) % (span * 8) - span;
    const y = H * (0.12 + hash(i + 3) * 0.2);
    cloud(x, y, 30 + hash(i) * 30);
  }
  // hill layers
  const layer = (col, par, amp, base, freq, seed) => {
    ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W + 10; x += 10) {
      const wx = (x + camx * par) / freq;
      const y = H * base - camy * par * 0.3 + Math.sin(wx + seed) * amp + Math.sin(wx * 2.3 + seed * 2) * amp * 0.4;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H); ctx.fill();
  };
  if (theme === 'sky') {
    layer('rgba(255,255,255,.45)', 8, 30, 0.72, 140, 1);
    layer('rgba(255,255,255,.75)', 14, 24, 0.82, 110, 4);
  } else {
    layer(T.far, 8, theme === 'canyon' ? 50 : 34, 0.62, theme === 'canyon' ? 90 : 160, 1);
    layer(T.mid, 15, 26, 0.74, 120, 4);
    if (theme === 'canyon') { // mesas
      ctx.fillStyle = 'rgba(150,70,40,.55)';
      for (let i = 0; i < 6; i++) {
        const span = 380; const x = ((i * span - camx * 10) % (span * 6) + span * 6) % (span * 6) - 200;
        const h = 60 + hash(i) * 70, w = 90 + hash(i + 9) * 120, y = H * 0.66 - camy * 3;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 18, y - h); ctx.lineTo(x + w - 18, y - h); ctx.lineTo(x + w, y); ctx.fill();
      }
    }
  }
}
function cloud(x, y, r) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.arc(x + r * 0.9, y + r * 0.2, r * 0.75, 0, 7); ctx.arc(x - r * 0.9, y + r * 0.25, r * 0.65, 0, 7); ctx.arc(x + r * 0.3, y - r * 0.4, r * 0.7, 0, 7); ctx.fill();
}

function worldTransform() {
  const sx = (Math.random() - 0.5) * shake * 14, sy = (Math.random() - 0.5) * shake * 14;
  ctx.setTransform(DPR * cam.s, 0, 0, -DPR * cam.s, DPR * (W / 2 - cam.x * cam.s + sx), DPR * (H * 0.5 + cam.y * cam.s + sy));
}
function local(body, fn) {
  const p = body.getPosition();
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(body.getAngle()); ctx.scale(1, -1); fn(); ctx.restore();
}

function drawWorld(t) {
  const theme = WORLDS[level.world].theme, T = THEMES[theme];
  drawBackground(theme, cam.x, cam.y, t);
  worldTransform();
  const x0 = cam.x - W / 2 / cam.s - 2, x1 = cam.x + W / 2 / cam.s + 2;
  // background decorations on terrain
  for (let i = Math.floor(x0 / 7); i < x1 / 7; i++) {
    if (hash(i * 3.1) > 0.45) continue;
    const x = i * 7 + hash(i) * 4, y = groundAt(x); if (y < -50) continue;
    ctx.save(); ctx.translate(x, y - 0.05); ctx.scale(1, -1);
    if (T.deco === 'junk') { // tyre stacks / scrap
      for (let k = 0; k < 2 + (hash(i + 1) * 3 | 0); k++) { ctx.fillStyle = 'rgba(45,45,55,.75)'; rr(ctx, -0.5 + (k % 2) * 0.06, -0.34 - k * 0.32, 1, 0.32, 0.14); ctx.fill(); ctx.fillStyle = 'rgba(90,90,100,.6)'; ctx.fillRect(-0.3 + (k % 2) * 0.06, -0.2 - k * 0.32, 0.6, 0.05); }
    } else if (T.deco === 'cactus') {
      ctx.fillStyle = 'rgba(70,120,60,.8)'; const h = 1.2 + hash(i + 2);
      rr(ctx, -0.13, -h, 0.26, h, 0.12); ctx.fill(); rr(ctx, -0.45, -h * 0.7, 0.18, 0.5, 0.08); ctx.fill(); rr(ctx, -0.45, -h * 0.4, 0.4, 0.16, 0.08); ctx.fill();
    } else { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(0, -0.25, 0.25, 0, 7); ctx.arc(0.3, -0.18, 0.2, 0, 7); ctx.fill(); ctx.fillStyle = '#ff8ac0'; ctx.beginPath(); ctx.arc(0.05, -0.45, 0.08, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  // finish flag
  if (!level.sandbox || true) {
    const fx = level.finish, fy = groundAt(fx);
    ctx.fillStyle = '#5a4630'; ctx.fillRect(fx - 0.06, fy, 0.12, 4.2);
    const wave = Math.sin(t * 5) * 0.15;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      ctx.fillStyle = (r + c) % 2 ? '#111' : '#fff';
      ctx.beginPath();
      const xa = fx + 0.06 + c * 0.32, ya = fy + 4.1 - r * 0.32 + Math.sin(t * 5 + c) * 0.06 * c;
      ctx.rect(xa, ya - 0.32, 0.32, 0.32); ctx.fill();
    }
    ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.arc(fx, fy + 4.25, 0.12, 0, 7); ctx.fill();
    ctx.globalAlpha = 0.18; ctx.fillStyle = '#fff'; ctx.fillRect(fx, fy, 0.08, 8); ctx.globalAlpha = 1;
    void wave;
  }
  // lava (behind ground)
  for (const l of level.lava || []) {
    const g = ctx.createLinearGradient(0, l.y, 0, l.y - 8); g.addColorStop(0, '#ffd23a'); g.addColorStop(0.15, '#ff6a1a'); g.addColorStop(1, '#8a1a0a');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(l.x1, l.y - 12);
    for (let x = l.x1; x <= l.x2; x += 0.5) ctx.lineTo(x, l.y + Math.sin(x * 1.3 + t * 2) * 0.12);
    ctx.lineTo(l.x2, l.y - 12); ctx.fill();
    for (let k = 0; k < 6; k++) { const bx = l.x1 + hash(k + Math.floor(t)) * (l.x2 - l.x1), ph = (t + hash(k)) % 1; ctx.fillStyle = `rgba(255,220,80,${1 - ph})`; ctx.beginPath(); ctx.arc(bx, l.y + ph * 0.6, 0.12 * (1 - ph) + 0.03, 0, 7); ctx.fill(); }
  }
  // terrain
  for (const poly of level.ground) {
    ctx.fillStyle = T.ground; ctx.beginPath();
    ctx.moveTo(poly[0][0], -40); for (const [x, y] of poly) ctx.lineTo(x, y); ctx.lineTo(poly[poly.length - 1][0], -40); ctx.closePath(); ctx.fill();
    // strata
    ctx.save(); ctx.clip();
    ctx.fillStyle = T.groundDark;
    for (let k = Math.floor(poly[0][0] / 3); k < poly[poly.length - 1][0] / 3; k++) {
      const x = k * 3 + hash(k) * 2, y = groundAt(x) - 1.2 - hash(k + 5) * 4;
      ctx.beginPath(); ctx.ellipse(x, y, 0.4 + hash(k + 1) * 0.5, 0.2 + hash(k + 2) * 0.2, 0, 0, 7); ctx.fill();
    }
    ctx.restore();
    ctx.strokeStyle = T.topDark; ctx.lineWidth = 0.42; ctx.lineJoin = 'round';
    ctx.beginPath(); poly.forEach(([x, y], i) => i ? ctx.lineTo(x, y - 0.05) : ctx.moveTo(x, y - 0.05)); ctx.stroke();
    ctx.strokeStyle = T.top; ctx.lineWidth = 0.28;
    ctx.beginPath(); poly.forEach(([x, y], i) => i ? ctx.lineTo(x, y + 0.02) : ctx.moveTo(x, y + 0.02)); ctx.stroke();
  }
  // spikes
  for (const s of level.spikes || []) {
    for (let x = s.x1; x < s.x2 - 0.1; x += 0.4) {
      const gy = Math.max(s.y, groundAt(x + 0.2));
      ctx.fillStyle = '#c9d0d8'; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + 0.2, gy + 0.5); ctx.lineTo(x + 0.4, gy); ctx.fill();
      ctx.fillStyle = '#7c8794'; ctx.beginPath(); ctx.moveTo(x + 0.2, gy + 0.5); ctx.lineTo(x + 0.4, gy); ctx.lineTo(x + 0.27, gy); ctx.fill();
    }
  }
  // props
  for (const p of props) {
    local(p.body, () => {
      if (p.kind === 'platform') {
        ctx.fillStyle = T.groundDark; rr(ctx, -p.w / 2, -p.h / 2, p.w, p.h, 0.1); ctx.fill();
        ctx.fillStyle = T.top; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, 0.15);
      } else {
        ctx.save(); ctx.scale(p.w, p.h); ctx.globalAlpha = 1; drawPart(ctx, 'crate', 0, {}); ctx.fillStyle = 'rgba(60,40,80,.28)'; ctx.fillRect(-0.5, -0.5, 1, 1); ctx.restore();
      }
    });
  }
  for (const s of seesaws) {
    local(s.anchor, () => { ctx.fillStyle = '#4a3a2a'; ctx.beginPath(); ctx.moveTo(-0.5, 0.6); ctx.lineTo(0, -0.6); ctx.lineTo(0.5, 0.6); ctx.fill(); });
    local(s.plank, () => {
      ctx.fillStyle = '#7a4d2a'; rr(ctx, -s.len / 2, -0.18, s.len, 0.36, 0.08); ctx.fill();
      ctx.fillStyle = '#c98a4b'; rr(ctx, -s.len / 2 + 0.05, -0.15, s.len - 0.1, 0.22, 0.06); ctx.fill();
      ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.arc(0, 0, 0.12, 0, 7); ctx.fill();
    });
  }
  // gear
  if (gearObj && !gearObj.got) {
    ctx.save(); ctx.translate(gearObj.x, gearObj.y + Math.sin(t * 3) * 0.1); ctx.scale(1, -1);
    ctx.fillStyle = 'rgba(255,230,120,.25)'; ctx.beginPath(); ctx.arc(0, 0, 0.75 + Math.sin(t * 4) * 0.06, 0, 7); ctx.fill();
    drawGear(ctx, t); ctx.restore();
  }
  // balloon strings
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 0.035;
  for (const l of links) {
    if (!l.alive || l.kind !== 'rope') continue;
    const a = l.j.getAnchorA(), b = l.j.getAnchorB();
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo((a.x + b.x) / 2 + 0.1, (a.y + b.y) / 2, b.x, b.y); ctx.stroke();
  }
  // vehicle
  const mood = podMood();
  const v = pod.body.getLinearVelocity();
  const motorOn = input.drive !== 0 && play.state === 'playing';
  for (const p of parts) {
    if (!p.alive) continue;
    if (p === pod && play.podDead && play.reason !== 'fall') continue;
    local(p.body, () => {
      drawPart(ctx, p.t, p.d, { time: t, mood, look: v.x < -1 ? -1 : 1, active: motorOn && p.t === 'motor', firing: p.firing, fuel: p.t === 'rocket' ? Math.max(0, p.fuel / p.P.fuel) : undefined, spin: p.spin, ci: p.ci });
      if (p.burnt) { ctx.fillStyle = 'rgba(20,10,10,.55)'; ctx.fillRect(-0.5, -0.5, 1, 1); }
    });
  }
  // dead pod: Nubbin pops out as a ghostly bounce (keeps it light-hearted)
  if (play.podDead && play.reason !== 'fall') {
    const pp = pod.body.getPosition(), dt = play.t - play.endT;
    ctx.save(); ctx.translate(pp.x, pp.y + dt * 2.2); ctx.scale(1.3, -1.3); ctx.globalAlpha = Math.max(0, 1 - dt / 2);
    drawNubbin(ctx, play.reason === 'lava' ? 'dizzy' : 'scared', t); ctx.restore();
  }
  // particles
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life / (p.max * 0.5)));
    ctx.fillStyle = p.c;
    if (p.chunk) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.s, -p.s * 0.5, p.s * 2, p.s); ctx.restore(); }
    else { ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
function podMood() {
  if (play.state === 'won') return 'happy';
  if (play.state === 'failed') return 'sad';
  if (play.t - play.lastBreak < 1.2) return 'dizzy';
  const v = pod.body.getLinearVelocity();
  if (v.y < -8) return 'scared';
  if (Math.abs(v.x) > 8) return 'whee';
  return 'idle';
}

function updateHUD() {
  const pp = pod.body.getPosition();
  const sx = level.start.x;
  const prog = Math.max(0, Math.min(1, (pp.x - sx) / (level.finish - sx)));
  $('#progFill').style.width = (prog * 100).toFixed(1) + '%';
  $('#progNub').style.left = (prog * 100).toFixed(1) + '%';
  $('#hudTime').textContent = level.sandbox ? `${Math.max(0, Math.floor(play.maxX - sx))} m` : play.t.toFixed(1) + 's';
  $('#hudGear').classList.toggle('got', play.gotGear);
  $('#hudGear').style.display = level.gear ? '' : 'none';
  const rockets = parts.filter(p => p.t === 'rocket' && p.alive);
  const fuel = rockets.length ? rockets.reduce((a, p) => a + Math.max(0, p.fuel), 0) / rockets.reduce((a, p) => a + p.P.fuel, 0) : 0;
  $('#fuelFill').style.height = (fuel * 100) + '%';
  $('#playHint').classList.toggle('on', play.state === 'playing' && play.stuckT > 3.5);
}

// ---------------- results ----------------
function finishRun() {
  const P = play;
  const won = P.state === 'won';
  const r = $('#result'); r.classList.add('on');
  const box = $('#resBox');
  if (level.sandbox) {
    const d = Math.floor(P.maxX - level.start.x);
    const best = Math.max(save.sandboxBest || 0, d); const nb = d > (save.sandboxBest || 0);
    save.sandboxBest = best; persist();
    $('#resTitle').textContent = won ? 'You reached the end!' : 'Run over';
    $('#resStars').innerHTML = `<div class="big">${d} m</div><div class="sub">${nb ? 'New best!' : 'Best: ' + best + ' m'}</div>`;
    $('#resMsg').textContent = won ? 'Nubbin made it all the way. Legend.' : failMsg(P.reason);
    $('#resNext').style.display = 'none';
    box.className = won ? 'win' : 'lose';
    return;
  }
  let stars = [false, false, false];
  if (won) {
    stars[0] = true; stars[1] = P.gotGear;
    const s = level.star3;
    stars[2] = s.type === 'time' ? P.endT <= s.v : s.type === 'intact' ? P.broken === 0 : s.type === 'parts' ? partCount() <= s.v : false;
    const old = save.stars[level.id] || [false, false, false];
    save.stars[level.id] = old.map((v, i) => v || stars[i]);
    const bt = save.best[level.id]; if (!bt || P.endT < bt) save.best[level.id] = +P.endT.toFixed(2);
    persist();
  }
  box.className = won ? 'win' : 'lose';
  $('#resTitle').textContent = won ? ['Made it!', 'Nubbin lives!', 'Flag captured!', 'Nailed it!'][Math.random() * 4 | 0] : 'Oops!';
  const labels = ['Reach the flag', 'Grab the gear', star3Text(level.star3)];
  $('#resStars').innerHTML = labels.map((l, i) => `<div class="rs ${stars[i] ? 'on' : ''}" style="animation-delay:${0.15 + i * 0.25}s"><b>★</b><span>${l}</span></div>`).join('');
  if (won) setTimeout(() => stars.forEach((s, i) => s && setTimeout(() => SFX.gear(), i * 250)), 150);
  $('#resMsg').textContent = won ? `Time ${P.endT.toFixed(1)}s · ${P.broken} broken · ${partCount()} parts` : failMsg(P.reason);
  const hasNext = levelIdx >= 0 && levelIdx < LEVELS.length - 1 && levelUnlocked(levelIdx + 1);
  $('#resNext').style.display = won && hasNext ? '' : 'none';
}
function failMsg(r) {
  return { spike: 'Nubbin hit the spikes. Ouch!', lava: 'Nubbin got toasty in the lava.', fall: 'Nubbin fell into the void.', sky: 'Nubbin floated away into the sky! Pop those balloons sooner.' }[r] || 'Try a new design!';
}

// ---------------- toasts ----------------
let toastT = 0;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); toastT = 1.8; }

// ---------------- title scene ----------------
function drawTitle(t) {
  drawBackground('hills', t * 3, 0, t);
  const s = Math.min(W, H) / 12;
  const gy = H - s * 0.9;
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(0, gy, W, H);
  ctx.fillStyle = '#5bc04a'; ctx.fillRect(0, gy - 4, W, 10);
  ctx.save();
  const lap = W + s * 6, bx = ((t * s * 3.2) % lap) - s * 3;
  const bounce = Math.abs(Math.sin(t * 7)) * 0.05 * s;
  ctx.translate(bx, gy - s * 0.95 - bounce); ctx.scale(s, s);
  // a little buggy
  for (const [c, r, p] of [[-1, 0, 'crate'], [0, 0, 'pod'], [1, 0, 'motor'], [1, -1, 'balloon'], [-1, -1, 'rocket']]) {
    ctx.save(); ctx.translate(c, r); drawPart(ctx, p, 0, { time: t, mood: 'whee', active: true, firing: p === 'rocket' && (t % 3) < 1, ci: 2 }); ctx.restore();
  }
  for (const c of [-1, 1]) { ctx.save(); ctx.translate(c, 0.5); ctx.rotate(t * 6); drawPart(ctx, 'wheel', 0, {}); ctx.restore(); }
  ctx.restore();
}

// ---------------- main loop ----------------
let last = performance.now(), acc = 0, gt = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; gt += dt;
  if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('#toast').classList.remove('on'); }
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (screen === 'title' || screen === 'levels') drawTitle(gt);
  else if (screen === 'build') drawBuilder(gt);
  else if ((screen === 'play' || screen === 'result') && world) {
    if (screen === 'play' && !paused) {
      acc += dt;
      while (acc >= DT) { stepPhysics(); acc -= DT; }
      if (play.state !== 'playing' && play.t - play.endT > (play.state === 'won' ? 1.4 : 1.1) && screen === 'play') { SFX.silence(); showScreen('result'); finishRun(); }
    }
    stepParticles(dt);
    shake = Math.max(0, shake - dt * 1.5);
    // camera
    const pp = pod.body.getPosition(), v = pod.body.getLinearVelocity();
    const targetS = W >= H ? Math.max(20, Math.min(W / 19, H / 10.5, 58)) : Math.max(22, Math.min(W / 12, H / 16, 50));
    cam.s += (targetS - cam.s) * 0.1;
    const k = 1 - Math.pow(0.0015, dt);
    cam.x += (pp.x + Math.max(-4, Math.min(5, v.x * 0.4)) + 2 - cam.x) * k;
    cam.y += (pp.y + 0.5 + Math.max(-3, Math.min(3, v.y * 0.25)) - cam.y) * k;
    drawWorld(gt);
    updateHUD();
  }
  requestAnimationFrame(frame);
}
let paused = false;

// ---------------- input wiring ----------------
function resize() {
  DPR = Math.min(2.5, window.devicePixelRatio || 1);
  W = window.innerWidth; H = window.innerHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  cv.style.width = W + 'px'; cv.style.height = H + 'px';
}
window.addEventListener('resize', resize); resize();

cv.addEventListener('pointerdown', e => {
  SFX.init();
  if (screen !== 'build') return;
  const cell = cellAt(e.clientX, e.clientY); if (!cell) return;
  paintMode = true; cv.setPointerCapture(e.pointerId);
  applyTool(cell[0], cell[1], true);
});
cv.addEventListener('pointermove', e => {
  if (screen !== 'build' || !paintMode) return;
  const cell = cellAt(e.clientX, e.clientY); if (cell) applyTool(cell[0], cell[1], false);
});
const endPaint = () => { paintMode = null; };
cv.addEventListener('pointerup', endPaint); cv.addEventListener('pointercancel', endPaint);

function hold(el, on, off) {
  el.addEventListener('pointerdown', e => { e.preventDefault(); SFX.init(); el.classList.add('on'); on(); el.setPointerCapture(e.pointerId); });
  const up = e => { el.classList.remove('on'); off(); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
}
hold($('#ctlLeft'), () => input.drive = -1, () => { if (input.drive === -1) input.drive = 0; });
hold($('#ctlRight'), () => input.drive = 1, () => { if (input.drive === 1) input.drive = 0; });
hold($('#ctlBoost'), () => input.boost = true, () => input.boost = false);
$('#ctlFan').addEventListener('pointerdown', e => { e.preventDefault(); input.fan = !input.fan; $('#ctlFan').classList.toggle('on', input.fan); SFX.click(); });
$('#ctlPop').addEventListener('pointerdown', e => { e.preventDefault(); popAll(); });
function popAll() { // pops one balloon per tap: the highest one first
  if (!play) return;
  let best = null;
  for (const p of parts) if (p.t === 'balloon' && p.alive && (!best || p.body.getPosition().y > best.body.getPosition().y)) best = p;
  if (best) popBalloon(best);
}

window.addEventListener('keydown', e => {
  if (e.repeat) return;
  const k = e.key.toLowerCase();
  if (screen === 'play') {
    if (k === 'arrowright' || k === 'd') input.drive = 1;
    else if (k === 'arrowleft' || k === 'a') input.drive = -1;
    else if (k === ' ' || k === 'w' || k === 'arrowup') { input.boost = true; e.preventDefault(); }
    else if (k === 'f') { input.fan = !input.fan; $('#ctlFan').classList.toggle('on', input.fan); }
    else if (k === 'p' || k === 's' || k === 'arrowdown') popAll();
    else if (k === 'r') startPlay();
    else if (k === 'escape' || k === 'b') toBuild();
  } else if (screen === 'build') {
    if (k === 'enter' || k === ' ') { e.preventDefault(); startPlay(); }
    const i = parseInt(k); const tools = [...document.querySelectorAll('#tray .tool')];
    if (i >= 1 && i <= tools.length) tools[i - 1].click();
  } else if (screen === 'result' && (k === 'r' || k === 'enter')) startPlay();
});
window.addEventListener('keyup', e => {
  const k = e.key.toLowerCase();
  if ((k === 'arrowright' || k === 'd') && input.drive === 1) input.drive = 0;
  if ((k === 'arrowleft' || k === 'a') && input.drive === -1) input.drive = 0;
  if (k === ' ' || k === 'w' || k === 'arrowup') input.boost = false;
});

function toBuild() { SFX.silence(); world = null; openBuilder(levelIdx); }
const on = (id, fn) => $(id).addEventListener('click', () => { SFX.init(); SFX.click(); fn(); });
on('#playBtn', () => { worldTab = Math.max(0, ...LEVELS.map((l, i) => levelUnlocked(i) ? l.world : 0)); renderLevelSelect(); showScreen('levels'); });
on('#sandboxBtn', () => openBuilder(-1));
on('#lvBack', () => showScreen('title'));
on('#lvSandbox', () => openBuilder(-1));
on('#bBack', () => { if (level.sandbox) showScreen('title'); else { renderLevelSelect(); showScreen('levels'); } });
on('#bClear', () => {
  const { cols, rows } = level.grid; let pr = rows - 1, pc = Math.floor(cols / 2);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (grid[r][c] && grid[r][c].t === 'pod') { pr = r; pc = c; }
  grid = emptyGrid(cols, rows); grid[pr][pc] = { t: 'pod', d: 0 }; refreshTray();
});
on('#goBtn', startPlay);
on('#pBuild', toBuild);
on('#pRetry', startPlay);
on('#resRetry', () => { $('#result').classList.remove('on'); startPlay(); });
on('#resBuild', () => { $('#result').classList.remove('on'); toBuild(); });
on('#resNext', () => { $('#result').classList.remove('on'); openBuilder(levelIdx + 1); });
on('#resMenu', () => { $('#result').classList.remove('on'); world = null; if (level.sandbox) showScreen('title'); else { renderLevelSelect(); showScreen('levels'); } });
function syncMute() { for (const b of document.querySelectorAll('.muteBtn')) b.textContent = save.muted ? '🔇' : '🔊'; }
for (const b of document.querySelectorAll('.muteBtn')) b.addEventListener('click', () => { save.muted = !save.muted; persist(); SFX.init(); SFX.setMuted(save.muted); syncMute(); });
syncMute();
document.addEventListener('gesturestart', e => e.preventDefault());

showScreen('title');
requestAnimationFrame(frame);

// ---------------- test hooks (used for automated playtesting) ----------------
window.RR = {
  LEVELS, open(i) { openBuilder(i); },
  setGrid(g) { grid = g.map(row => row.map(c => c ? (typeof c === 'string' ? { t: c, d: 0 } : { ...c }) : null)); },
  go() { startPlay(); },
  sim(seconds, ctl) {
    const out = { frames: 0 };
    for (let f = 0; f < seconds * 60; f++) {
      if (ctl) { const c = ctl(play.t, pod.body.getPosition(), play); Object.assign(input, c); if (c.pop) popAll(); }
      stepPhysics(); out.frames++;
      if (play.state !== 'playing') break;
    }
    const pp = pod.body.getPosition();
    return { state: play.state, reason: play.reason, t: +play.t.toFixed(2), x: +pp.x.toFixed(2), y: +pp.y.toFixed(2), gear: play.gotGear, broken: play.broken, parts: partCount() };
  },
  get play() { return play; },
  get links() { return links; },
  get parts() { return parts; },
};
})();
