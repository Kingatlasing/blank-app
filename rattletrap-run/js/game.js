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
let save = { stars: {}, best: {}, builds: {}, muted: false, sandboxBest: {}, hubcaps: {}, sbCrates: {} };
try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s) save = Object.assign(save, s); } catch (e) {}
if (typeof save.sandboxBest !== 'object') save.sandboxBest = {};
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
    hubcap() { [660, 880, 1320, 1760].forEach((f, i) => tone(f, 0.14, 'triangle', 0.16, 0, i * 0.06)); },
    win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, 0.18, 'square', 0.14, 0, i * 0.1)); },
    fail() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.25, 'triangle', 0.2, -20, i * 0.16)); },
    sizzle() { noise(0.6, 4000, 0.3, 0.3); },
    boom() { noise(0.9, 120, 0.9, 0.6); tone(60, 0.5, 'sawtooth', 0.3, -30); },
    fizz() { noise(0.55, 5000, 0.35, 0.4); },
    puff() { noise(0.18, 900, 0.35, 0.7); },
    punch() { noise(0.08, 400, 0.5, 2); tone(180, 0.08, 'square', 0.2, -80); },
    clunk() { tone(220, 0.08, 'square', 0.18, -60); noise(0.06, 1500, 0.2); },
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
function hubcapCount() { return Object.keys(save.hubcaps).filter(k => save.hubcaps[k]).length; }
function sandboxUnlocked(i) { return i === 0 || hubcapCount() >= HUBCAPS_NEEDED; }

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
  $('#worldBlurb').textContent = WORLDS[worldTab].blurb;
  const grid = $('#levelGrid'); grid.innerHTML = '';
  grid.className = 'theme-' + WORLDS[worldTab].theme;
  LEVELS.forEach((l, i) => {
    if (l.world !== worldTab) return;
    const b = document.createElement('button');
    const un = levelUnlocked(i);
    const st = save.stars[l.id] || [];
    b.className = 'lvl' + (un ? '' : ' locked');
    b.innerHTML = `<span class="num">${un ? l.id : '🔒'}</span><span class="nm">${l.name}</span><span class="st">${[0, 1, 2].map(k => `<i class="${st[k] ? 'on' : ''}">★</i>`).join('')}</span>${l.hubcap ? `<span class="hc ${save.hubcaps[l.id] ? 'on' : ''}"></span>` : ''}`;
    if (un) b.onclick = () => { SFX.click(); openBuilder(i); };
    grid.appendChild(b);
  });
  $('#starTotal').innerHTML = `★ ${totalStars()} / ${LEVELS.length * 3} &nbsp; <span class="hcTot"></span> ${hubcapCount()} / ${HUBCAPS_NEEDED}`;
  const sb = $('#sbRow'); sb.innerHTML = '';
  SANDBOXES.forEach((s, i) => {
    const b = document.createElement('button'); const un = sandboxUnlocked(i);
    b.className = 'btn alt sb' + (un ? '' : ' disabled');
    const got = (save.sbCrates[s.id] || []).length;
    b.innerHTML = un ? `🔧 ${s.name} <small>★ ${got}/${s.crates.length}</small>` : `🔒 ${s.name} <small>find all ${HUBCAPS_NEEDED} hubcaps</small>`;
    if (un) b.onclick = () => { SFX.click(); openBuilder(-1 - i); };
    sb.appendChild(b);
  });
}

// ---------------- builder ----------------
let grid = [], tool = 'crate', paintMode = null;
function emptyGrid(c, r) { return Array.from({ length: r }, () => Array(c).fill(null)); }
function levelFor(i) { return i < 0 ? SANDBOXES[-1 - i] : LEVELS[i]; }

function openBuilder(i) {
  levelIdx = i; level = levelFor(i);
  const { cols, rows } = level.grid;
  const saved = save.builds[level.id];
  grid = emptyGrid(cols, rows);
  if (saved && saved.length === rows && saved[0].length === cols) grid = saved.map(row => row.map(c => c && PARTS[c.t] ? { ...c } : null));
  else if (level.preset) grid = level.preset.map(row => row.map(c => c ? { t: c, d: 0 } : null));
  else grid[rows - 1][Math.floor(cols / 2)] = { t: 'pod', d: 0 };
  tool = 'crate';
  $('#bTitle').textContent = (level.sandbox ? '' : level.id + '  ') + level.name;
  $('#bTip').textContent = level.tip || '';
  $('#bGoals').innerHTML = goalsHTML(level);
  $('#bMech').style.display = level.blueprint ? '' : 'none';
  buildTray();
  showScreen('build');
}
function goalsHTML(l) {
  if (l.sandbox) {
    const got = (save.sbCrates[l.id] || []).length;
    return `<span>🏁 Best: ${Math.floor(save.sandboxBest[l.id] || 0)} m</span><span class="${got === l.crates.length ? 'done' : ''}">★ Star crates ${got}/${l.crates.length}</span>`;
  }
  const st = save.stars[l.id] || [];
  const n = (l.crates || []).length;
  return [`🏁 Reach the flag`, n > 1 ? `📦 Grab all ${n} star crates` : `📦 Grab the star crate`, star3Text(l.star3)].map((t, i) => `<span class="${st[i] ? 'done' : ''}">★ ${t}</span>`).join('');
}
function star3Text(s) {
  if (s.type === 'time') return `Finish in ${s.v}s`;
  if (s.type === 'intact') return `Nothing breaks`;
  if (s.type === 'parts') return `Use ${s.v} parts or fewer`;
  if (s.type === 'without') return `Win without a ${PARTS[s.v].name}`;
  return '';
}
function used(t) { let n = 0; for (const row of grid) for (const c of row) if (c && c.t === t) n++; return n; }
function left(t) { return (level.parts[t] || 0) - used(t); }
function partCount() { let n = 0; for (const row of grid) for (const c of row) if (c) n++; return n; }

function toolIcon(t) {
  const c = document.createElement('canvas'); c.width = 96; c.height = 96;
  const g = c.getContext('2d');
  g.translate(48, 48); g.scale(60, 60);
  if (t === 'erase') {
    g.strokeStyle = '#ff5a5a'; g.lineWidth = 0.14; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-0.3, -0.3); g.lineTo(0.3, 0.3); g.moveTo(0.3, -0.3); g.lineTo(-0.3, 0.3); g.stroke();
  } else {
    const P = PARTS[t];
    const k = P.kind === 'wheel' ? 0.95 / (P.r * 2.08) : t === 'rotor' ? 0.6 : t === 'umbrella' ? 0.7 : 0.92;
    g.scale(k, k); drawPart(g, t, 0, { time: 0, open: true, ci: 0 });
  }
  return c;
}
function buildTray() {
  const tray = $('#tray'); tray.innerHTML = '';
  const tools = PART_ORDER.filter(t => level.parts[t]).concat(['erase']);
  for (const t of tools) {
    const b = document.createElement('button'); b.className = 'tool' + (t === tool ? ' sel' : ''); b.dataset.t = t;
    b.appendChild(toolIcon(t));
    const lab = document.createElement('span'); lab.className = 'lab'; lab.textContent = t === 'erase' ? 'Remove' : PARTS[t].name; b.appendChild(lab);
    if (t !== 'erase') { const n = document.createElement('span'); n.className = 'cnt'; b.appendChild(n); }
    b.onclick = () => { SFX.click(); tool = t; refreshTray(); };
    tray.appendChild(b);
  }
  // icons need the sprites; redraw once they arrive
  if (!spritesReady) whenSprites(() => { if (screen === 'build') buildTray(); });
  refreshTray();
}
function refreshTray() {
  for (const b of document.querySelectorAll('#tray .tool')) {
    const t = b.dataset.t; b.classList.toggle('sel', t === tool);
    const n = b.querySelector('.cnt');
    if (n) { const l = left(t); n.textContent = level.sandbox ? '∞' : (t === 'pod' ? (l > 0 ? '1' : 'move') : l); b.classList.toggle('empty', !level.sandbox && t !== 'pod' && l <= 0); }
  }
  const info = PARTS[tool];
  $('#bInfo').textContent = tool === 'erase' ? 'Tap or drag over parts to remove them.' : info.name + ': ' + info.desc;
  $('#goBtn').classList.toggle('disabled', used('pod') === 0);
  const power = grid.flat().reduce((a, c) => a + (c && PARTS[c.t].power || 0), 0);
  const powered = grid.flat().filter(c => c && PARTS[c.t].powered).length;
  $('#bPower').textContent = power ? `⚡ ${power} power → ${powered} powered part${powered === 1 ? '' : 's'}` : (powered ? '⚡ No engine — powered parts won\'t run' : '');
  save.builds[level.id] = grid; persist();
}

function gridLayout() {
  const { cols, rows } = level.grid;
  const top = W < 600 ? 150 : 124, bottom = H - 158;
  const cs = Math.max(24, Math.min((W - 32) / cols, (bottom - top) / rows, 84));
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
  grid[r][c] = { t: tool, d: 0 };
  SFX.place(); refreshTray();
}

// how two neighbouring parts join (mirrors the physics joints)
function isRigid(k) { return k === 'frame' || k === 'spring'; }
function isHanging(k) { return k === 'balloon' || k === 'sandbag'; }
function linkKind(a, b) {
  const ka = PARTS[a].kind, kb = PARTS[b].kind;
  if (isRigid(ka) && isRigid(kb)) return (ka === 'spring' || kb === 'spring') ? 'spring' : 'weld';
  if ((isRigid(ka) && kb === 'wheel') || (ka === 'wheel' && isRigid(kb))) return 'axle';
  if (isHanging(ka) !== isHanging(kb)) return 'rope';
  return null;
}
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

function drawBuilder(t) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d5f9e'); g.addColorStop(1, '#153f6e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 1;
  for (let x = (t * 6) % 24; x < W; x += 24) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
  for (let y = 0; y < H; y += 24) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  const L = gridLayout();
  const att = attachedCells(grid);
  for (let r = 0; r < L.rows; r++) for (let c = 0; c < L.cols; c++) {
    const x = L.x + c * L.cs, y = L.y + r * L.cs;
    ctx.fillStyle = (r + c) % 2 ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.13)';
    ctx.fillRect(x + 1, y + 1, L.cs - 2, L.cs - 2);
  }
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
  ctx.strokeRect(L.x - 2, L.y - 2, L.cs * L.cols + 4, L.cs * L.rows + 4); ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(120,220,120,.25)'; ctx.fillRect(L.x - 12, L.y + L.rows * L.cs + 8, L.cols * L.cs + 24, 6);
  // ropes
  for (let r = 0; r < L.rows; r++) for (let c = 0; c < L.cols; c++) {
    const a = grid[r][c]; if (!a) continue;
    for (const [dc, dr] of [[1, 0], [0, 1]]) {
      const b = grid[r + dr] && grid[r + dr][c + dc]; if (!b) continue;
      if (linkKind(a.t, b.t) === 'rope') {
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
    if (p.t === 'bigwheel') ctx.scale(0.75, 0.75);
    if (p.t === 'rotor') ctx.scale(0.62, 0.62);
    drawPart(ctx, p.t, p.d, { time: t, mood: 'idle', ci: ci, open: true });
    if (p.t === 'balloon') ci++;
    ctx.restore();
    if (!att.has(c + ',' + r)) {
      ctx.strokeStyle = '#ff5a5a'; ctx.lineWidth = 3; ctx.setLineDash([5, 4]);
      ctx.strokeRect(cx - L.cs / 2 + 3, cy - L.cs / 2 + 3, L.cs - 6, L.cs - 6); ctx.setLineDash([]);
    }
    if (PARTS[p.t].rot && tool === p.t) {
      ctx.fillStyle = 'rgba(255,211,74,.95)'; ctx.font = `${Math.round(L.cs * 0.3)}px "Lilita One",sans-serif`; ctx.textAlign = 'center';
      ctx.fillText('↻', cx + L.cs * 0.32, cy - L.cs * 0.2);
    }
  }
  for (let r = 0; r < L.rows; r++) for (let c = 0; c < L.cols; c++) {
    const a = grid[r][c]; if (!a) continue;
    for (const [dc, dr] of [[1, 0], [0, 1]]) {
      const b = grid[r + dr] && grid[r + dr][c + dc]; if (!b) continue;
      const k = linkKind(a.t, b.t); if (k !== 'weld' && k !== 'spring') continue;
      const x = L.x + (c + 0.5 + dc * 0.5) * L.cs, y = L.y + (r + 0.5 + dr * 0.5) * L.cs;
      ctx.fillStyle = k === 'spring' ? '#7ee06a' : '#ffd34a'; ctx.strokeStyle = '#7a5a10'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(x, y, Math.max(3, L.cs * 0.06), 0, 7); ctx.fill(); ctx.stroke();
    }
  }
  if (att.size && att.size < partCount()) {
    ctx.fillStyle = '#ffb3b3'; ctx.font = '600 13px Nunito,sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Red-outlined parts aren\'t attached to the pod — they\'ll fall off', W / 2, L.y + L.rows * L.cs + 34);
  }
}

// ---------------- physics play ----------------
let world = null, parts = [], links = [], props = [], seesaws = [], pickups = [];
let pod = null, play = null, particles = [], cam = { x: 0, y: 0, s: 40 }, shake = 0;
const input = { drive: 0, boost: false, brolly: false, gearDir: 1, engine: false };
const DT = 1 / 60;
const GROUP = -1; // vehicle parts never collide with each other

function groundAt(x) {
  let best = -99;
  for (const poly of level.ground) for (let i = 0; i < poly.length - 1; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[i + 1];
    if (x >= Math.min(x1, x2) && x <= Math.max(x1, x2) && x2 !== x1) { const y = y1 + (y2 - y1) * (x - x1) / (x2 - x1); if (y > best) best = y; }
  }
  return best;
}
const finishDir = () => level.finish < level.start.x ? -1 : 1;
const has = t => parts.some(p => p.t === t && p.alive);

function startPlay() {
  if (used('pod') === 0) { toast('Place the Nubbin Pod first!'); return; }
  SFX.init();
  world = pl.World({ gravity: V(0, -10) });
  parts = []; links = []; props = []; seesaws = []; particles = []; pickups = [];
  const groundFix = { friction: 0.9, userData: { k: 'ground' } };
  for (const poly of level.ground) world.createBody().createFixture(pl.Chain(poly.map(([x, y]) => V(x, y)), false), groundFix);
  for (const poly of level.ceilings || []) world.createBody().createFixture(pl.Chain(poly.map(([x, y]) => V(x, y)), false), groundFix);
  { // invisible walls at both ends of the course
    const xs = level.ground.flat().map(p => p[0]);
    const b = world.createBody();
    for (const x of [Math.min(...xs), Math.max(...xs)]) b.createFixture(pl.Edge(V(x, -40), V(x, 90)), { friction: 0.5, userData: { k: 'ground' } });
  }
  for (const p of level.platforms || []) {
    const b = world.createBody({ position: V(p.x, p.y) });
    b.createFixture(pl.Box(p.w / 2, p.h / 2), groundFix);
    props.push({ kind: 'platform', body: b, w: p.w, h: p.h });
  }
  for (const s of level.spikes || []) world.createBody().createFixture(pl.Box((s.x2 - s.x1) / 2, 0.22, V((s.x1 + s.x2) / 2, s.y + 0.24), 0), { isSensor: true, userData: { k: 'spike' } });
  for (const l of level.lava || []) world.createBody().createFixture(pl.Box((l.x2 - l.x1) / 2, 4, V((l.x1 + l.x2) / 2, l.y - 4), 0), { isSensor: true, userData: { k: 'lava' } });
  for (const bx of level.boxes || []) {
    const b = world.createBody({ type: 'dynamic', position: V(bx.x, bx.y) });
    b.createFixture(pl.Box(bx.w / 2 - 0.01, bx.h / 2 - 0.01), { density: 0.7, friction: 0.7, userData: { k: 'box' } });
    props.push({ kind: 'box', body: b, w: bx.w, h: bx.h });
  }
  for (const rb of level.rubble || []) for (let i = 0; i < rb.cols; i++) for (let j = 0; j < rb.rows; j++) {
    const b = world.createBody({ type: 'dynamic', position: V(rb.x + i * 1.0, rb.y + 0.5 + j * 1.0) });
    b.createFixture(pl.Box(0.49, 0.49), { density: 4, friction: 1.1, userData: { k: 'box' } });
    props.push({ kind: 'rubble', body: b, w: 1, h: 1 });
  }
  for (const bo of level.boulders || []) {
    const b = world.createBody({ type: 'dynamic', position: V(bo.x, bo.y), angularDamping: 0.5 });
    b.createFixture(pl.Circle(bo.r), { density: 2.2, friction: 0.8, userData: { k: 'box' } });
    props.push({ kind: 'boulder', body: b, r: bo.r });
  }
  for (const s of level.seesaws || []) {
    const anchor = world.createBody({ position: V(s.x, s.y - 0.6) });
    anchor.createFixture(pl.Box(0.25, 0.6), { userData: { k: 'ground' } });
    const plank = world.createBody({ type: 'dynamic', position: V(s.x, s.y) });
    plank.createFixture(pl.Box(s.len / 2, 0.18), { density: 1.2, friction: 0.9, userData: { k: 'ground' } });
    world.createJoint(pl.RevoluteJoint({ enableLimit: true, lowerAngle: -0.42, upperAngle: 0.42 }, anchor, plank, V(s.x, s.y)));
    seesaws.push({ plank, anchor, len: s.len });
  }
  (level.crates || []).forEach((c, i) => {
    const already = level.sandbox && (save.sbCrates[level.id] || []).includes(i);
    const b = world.createBody({ position: V(c.x, c.y) });
    const pk = { kind: 'crate', i, x: c.x, y: c.y, got: false, faded: already };
    b.createFixture(pl.Circle(0.55), { isSensor: true, userData: { k: 'pickup', pk } });
    pickups.push(pk);
  });
  if (level.hubcap) {
    const h = level.hubcap, b = world.createBody({ position: V(h.x, h.y) });
    const pk = { kind: 'hubcap', x: h.x, y: h.y, got: false, faded: !!save.hubcaps[level.id] };
    b.createFixture(pl.Circle(0.5), { isSensor: true, userData: { k: 'pickup', pk } });
    pickups.push(pk);
  }

  // ---- vehicle ----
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
    const hang = isHanging(P.kind);
    const body = world.createBody({ type: 'dynamic', position: pos, angularDamping: P.kind === 'balloon' ? 1.5 : P.tail ? 3 : 0.02, linearDamping: P.kind === 'balloon' ? 0.4 : 0 });
    const part = { t: g.t, d: g.d, body, P, alive: true, c, r, fuel: P.fuel || 0, burn: 0, used: false, ci: P.kind === 'balloon' ? ci++ : 0, links: [], spin: 0, burnt: false, punch: 0, cd: 0, attached: att.has(c + ',' + r) };
    let shape;
    if (P.kind === 'wheel') shape = pl.Circle(P.r);
    else if (P.kind === 'balloon') shape = pl.Circle(0.4);
    else if (P.kind === 'sandbag') shape = pl.Circle(0.38);
    else if (P.kind === 'spring') shape = pl.Box(0.3, 0.3);
    else if (P.wing && !P.tail) shape = pl.Box(0.5, 0.12);
    else shape = pl.Box(0.48, 0.42);
    body.createFixture(shape, { density: P.density, friction: P.fric || (P.kind === 'wheel' ? 1.6 : 0.6), restitution: hang ? 0.3 : 0.05, filterGroupIndex: GROUP, userData: { k: 'part', part } });
    parts.push(part); cellMap[c + ',' + r] = part;
    if (g.t === 'pod') pod = part;
  }
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const a = cellMap[c + ',' + r]; if (!a) continue;
    for (const [dc, dr] of [[1, 0], [0, 1]]) {
      const b = cellMap[(c + dc) + ',' + (r + dr)]; if (!b) continue;
      const k = linkKind(a.t, b.t); if (!k) continue;
      const pa = a.body.getPosition(), pb = b.body.getPosition();
      let j, str;
      if (k === 'weld' || k === 'spring') {
        j = world.createJoint(pl.WeldJoint(k === 'spring' ? { frequencyHz: 3.2, dampingRatio: 0.35 } : { frequencyHz: 0 }, a.body, b.body, V((pa.x + pb.x) / 2, (pa.y + pb.y) / 2)));
        str = k === 'spring' ? 1e9 : Math.min(a.P.str, b.P.str);
      } else if (k === 'axle') {
        const fr = isRigid(a.P.kind) ? a : b, wh = fr === a ? b : a;
        j = world.createJoint(pl.RevoluteJoint({ enableMotor: false, maxMotorTorque: 0 }, fr.body, wh.body, wh.body.getPosition()));
        str = fr.P.kind === 'spring' ? 1e9 : fr.P.str * 0.85;
      } else {
        const bl = isHanging(a.P.kind) ? a : b, other = bl === a ? b : a;
        const dir = V(bl.body.getPosition().x - other.body.getPosition().x, bl.body.getPosition().y - other.body.getPosition().y);
        const edge = other.P.kind === 'wheel' ? 0 : 0.45;
        j = world.createJoint(pl.RopeJoint({ localAnchorA: V(dir.x * edge, dir.y * edge), localAnchorB: V(-dir.x * 0.38, -dir.y * 0.38), maxLength: 0.55 + (other.P.kind === 'wheel' ? 0.45 : 0) }, other.body, bl.body));
        str = Infinity;
      }
      const link = { j, kind: k, a, b, str, stress: 0, alive: true };
      links.push(link); a.links.push(link); b.links.push(link);
    }
  }
  play = { t: 0, state: 'playing', broken: 0, endT: 0, lastBreak: -9, stuckT: 0, crates: 0, hubcap: false, dirty: true, comps: [], podDead: false, reason: '', impactCD: 0, startX: pod.body.getPosition().x, maxD: 0, explosions: [] };
  input.drive = 0; input.boost = false; input.brolly = false; input.engine = false; input.gearDir = 1;
  buildControls();
  $('#playHint').classList.remove('on');
  const pp = pod.body.getPosition();
  cam.x = pp.x + 4 * finishDir(); cam.y = pp.y + 1.5;
  world.on('begin-contact', onContact);
  save.builds[level.id] = grid; persist();
  showScreen('play');
}

// ---------------- in-run controls (one button per kind of activatable part) ----------------
const ACTS = [
  { act: 'boost', icon: '🚀', label: 'BOOST', hold: true },
  { act: 'fizz', icon: '🍾', label: 'FIZZ' },
  { act: 'puff', icon: '💨', label: 'PUFF' },
  { act: 'brolly', icon: '☂️', label: 'BROLLY', toggle: true },
  { act: 'pop', icon: '🎈', label: 'POP' },
  { act: 'drop', icon: '⚖️', label: 'DROP' },
  { act: 'boom', icon: '💥', label: 'BOOM' },
  { act: 'punch', icon: '🥊', label: 'PUNCH' },
  { act: 'snap', icon: '🔓', label: 'SNAP' },
];
function buildControls() {
  const R = $('#ctlR'); R.innerHTML = '';
  const present = new Set(parts.map(p => p.P.act).filter(Boolean));
  for (const a of ACTS) {
    if (!present.has(a.act)) continue;
    const b = document.createElement('button'); b.className = 'pad act'; b.dataset.act = a.act;
    b.innerHTML = (a.act === 'boost' ? '<div class="fuelBar"><div class="fuelFill"></div></div>' : '') + `<span>${a.icon}<small>${a.label}</small></span>`;
    if (a.hold) hold(b, () => input.boost = true, () => input.boost = false);
    else b.addEventListener('pointerdown', e => { e.preventDefault(); SFX.init(); trigger(a.act); if (a.toggle) b.classList.toggle('on', input.brolly); else { b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 120); } });
    R.appendChild(b);
  }
  const anyEngine = parts.some(p => p.P.power);
  $('#ctlEngine').style.display = anyEngine ? '' : 'none';
  $('#ctlEngine').classList.remove('on');
  $('#ctlGear').style.display = has('gearbox') ? '' : 'none';
  $('#ctlGear').classList.remove('rev');
}
function setEngine(on) {
  input.engine = on; input.drive = on ? input.gearDir : 0;
  $('#ctlEngine').classList.toggle('on', on);
  $('#ctlEngine').querySelector('small').textContent = on ? 'STOP' : 'GO';
}
function trigger(act) {
  if (!play || play.state === 'failed') return;
  if (act === 'fizz') { let any = false; for (const p of parts) if (p.alive && p.t === 'bottle' && !p.used) { p.used = true; p.burn = p.P.burn; any = true; } if (any) SFX.fizz(); }
  else if (act === 'puff') { let any = false; for (const p of parts) if (p.alive && p.t === 'bellows' && p.cd <= 0) { puff(p); any = true; } if (any) SFX.puff(); }
  else if (act === 'brolly') { input.brolly = !input.brolly; SFX.clunk(); }
  else if (act === 'pop') popOne('balloon');
  else if (act === 'drop') popOne('sandbag');
  else if (act === 'boom') { const ts = parts.filter(p => p.alive && p.t === 'tnt'); for (const p of ts) explode(p); }
  else if (act === 'punch') { let any = false; for (const p of parts) if (p.alive && p.t === 'glove' && p.punch <= 0) { punch(p); any = true; } if (any) SFX.punch(); }
  else if (act === 'snap') { let any = false; for (const p of parts) if (p.alive && p.t === 'clamp' && p.links.some(l => l.alive)) { for (const l of p.links) if (l.alive) breakLink(l, false, false); any = true; } if (any) SFX.clunk(); }
}
const dirVec = (p, flip = 1) => { const a = p.body.getAngle() + p.d * Math.PI / 2; return V(Math.cos(a) * flip, Math.sin(a) * flip); };
function puff(p) {
  const dv = dirVec(p); // nozzle direction; the puff pushes the opposite way
  p.body.applyLinearImpulse(V(-dv.x * p.P.impulse, -dv.y * p.P.impulse), p.body.getPosition(), true);
  p.cd = 0.35;
  const pp = p.body.getPosition();
  for (let i = 0; i < 10; i++) particles.push({ x: pp.x + dv.x * 0.6, y: pp.y + dv.y * 0.6, vx: dv.x * (5 + Math.random() * 4) + (Math.random() - 0.5) * 2, vy: dv.y * (5 + Math.random() * 4) + (Math.random() - 0.5) * 2, life: 0.5, max: 0.5, c: 'rgba(255,255,255,.85)', s: 0.12, smoke: true });
}
function punch(p) {
  p.punch = 0.3;
  const dv = dirVec(p), pp = p.body.getPosition();
  const cx = pp.x + dv.x * 1.25, cy = pp.y + dv.y * 1.25;
  const hit = new Set();
  world.queryAABB(pl.AABB(V(cx - 0.65, cy - 0.65), V(cx + 0.65, cy + 0.65)), f => {
    const b = f.getBody(), u = f.getUserData() || {};
    if (b.isDynamic() && u.k !== 'part' && !hit.has(b)) {
      hit.add(b);
      const rub = props.find(r => r.body === b && r.kind === 'rubble');
      if (rub) smashRubble(rub); else b.applyLinearImpulse(V(dv.x * 30, dv.y * 30 + 6), b.getPosition(), true);
    }
    else if (!b.isDynamic() && !f.isSensor()) hit.add('wall');
    return true;
  });
  // punching a wall or the ground shoves you the other way
  p.body.applyLinearImpulse(V(-dv.x * (hit.has('wall') ? 14 : 5), -dv.y * (hit.has('wall') ? 14 : 5)), pp, true);
  burst(cx, cy, 6, ['#fff', '#ffd23a'], 3);
}
function explode(p) {
  if (!p.alive) return;
  const c = p.body.getPosition(), cx = c.x, cy = c.y;
  for (const l of p.links) breakLink(l, false, false); // the crate itself is meant to go
  for (const l of links) if (l.alive) {
    const a = l.a.body.getPosition(), b = l.b.body.getPosition();
    if (Math.hypot((a.x + b.x) / 2 - cx, (a.y + b.y) / 2 - cy) < 1.1) breakLink(l, true);
  }
  p.alive = false; world.destroyBody(p.body); play.dirty = true;
  // rubble near the blast is smashed to bits
  for (const r of props) if (r.kind === 'rubble' && !r.gone) {
    const q = r.body.getPosition();
    if (Math.hypot(q.x - cx, q.y - cy) < 3.7) smashRubble(r);
  }
  for (let b = world.getBodyList(); b; b = b.getNext()) {
    if (!b.isDynamic()) continue;
    const q = b.getPosition(), dx = q.x - cx, dy = q.y - cy, d = Math.hypot(dx, dy);
    if (d > 3.6 || d < 0.01) continue;
    const own = (b.getFixtureList() && (b.getFixtureList().getUserData() || {}).k === 'part');
    const k = 24 * (1 - d / 3.6) * Math.min(3, b.getMass() + 0.6) * (own ? 0.12 : 1.5);
    b.applyLinearImpulse(V(dx / d * k, dy / d * k + k * 0.25), q, true);
  }
  play.explosions.push({ x: cx, y: cy, t: 0 });
  burst(cx, cy, 40, ['#ffd23a', '#ff7a1a', '#ff3a2a', '#555'], 9, true);
  shake = 0.9; SFX.boom();
}
function smashRubble(r) {
  if (r.gone) return;
  r.gone = true;
  const q = r.body.getPosition();
  burst(q.x, q.y, 14, ['#8a5a34', '#5a3a22', '#c9a36a'], 6, true);
  world.destroyBody(r.body);
}
function popOne(kind) {
  if (!play) return;
  let best = null;
  for (const p of parts) if (p.t === kind && p.alive) {
    const y = p.body.getPosition().y;
    if (!best || (kind === 'balloon' ? y > best.body.getPosition().y : y < best.body.getPosition().y)) best = p;
  }
  if (!best) return;
  if (kind === 'balloon') popBalloon(best);
  else { for (const l of best.links) if (l.alive) breakLink(l, false, false); SFX.clunk(); }
}

const contactQ = [];
function onContact(c) {
  const fa = c.getFixtureA(), fb = c.getFixtureB();
  contactQ.push([fa.getUserData() || {}, fb.getUserData() || {}, fa.getBody(), fb.getBody()]);
}
function handleContacts() {
  for (const [ua, ub, ba, bb] of contactQ.splice(0)) {
    for (const [u, o, bu] of [[ua, ub, ba], [ub, ua, bb]]) {
      if (u.k !== 'part' || !u.part.alive) continue;
      const p = u.part;
      if (o.k === 'pickup' && !o.pk.got) collect(o.pk);
      else if (o.k === 'spike') {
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
function collect(pk) {
  pk.got = true;
  if (pk.kind === 'crate') {
    play.crates++; SFX.gear();
    burst(pk.x, pk.y, 22, ['#ffd23a', '#fff3a6', '#f0b21a'], 6);
    const n = (level.crates || []).length;
    toast(n > 1 ? `📦 Star crate ${play.crates}/${n}` : '📦 Star crate!');
    if (level.sandbox) { const s = new Set(save.sbCrates[level.id] || []); s.add(pk.i); save.sbCrates[level.id] = [...s]; persist(); }
  } else {
    play.hubcap = true; SFX.hubcap();
    burst(pk.x, pk.y, 26, ['#e6edf3', '#9aa3ad', '#fff'], 6);
    if (!save.hubcaps[level.id]) { save.hubcaps[level.id] = true; persist(); toast(`🛞 Secret hubcap! ${hubcapCount()}/${HUBCAPS_NEEDED}`); }
    else toast('🛞 Hubcap (already found)');
  }
}
function detach(p) { for (const l of p.links) if (l.alive) breakLink(l, false); }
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
  burst(pp.x, pp.y, 14, ['#ff3b3b', '#fff'], 5);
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
function breakLink(l, fx = true, count = true) {
  if (!l.alive) return;
  l.alive = false;
  try { world.destroyJoint(l.j); } catch (e) {}
  play.dirty = true; if (count) play.broken++;
  if (fx) {
    play.lastBreak = play.t;
    const a = l.a.body.getPosition(), b = l.b.body.getPosition();
    const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2;
    const cols = (l.a.t === 'steel' || l.b.t === 'steel') ? ['#c8ced6', '#ffd23a', '#fff'] : ['#d89a55', '#8a5a34', '#ffd23a'];
    burst(x, y, 14, cols, 6, true);
    SFX.snap(l.str > 500); shake = Math.min(0.5, shake + 0.25);
  }
}

// groups of parts still held together by welds/axles. Engines power the
// wheels, fans, propellers and rotors in their own group.
function recomputeComps() {
  const seen = new Set(); const comps = [];
  for (const p of parts) {
    if (!p.alive || seen.has(p)) continue;
    const comp = { power: 0, consumers: [], parts: [] };
    const st = [p]; seen.add(p);
    while (st.length) {
      const q = st.pop(); comp.parts.push(q);
      comp.power += q.P.power || 0;
      for (const l of q.links) {
        if (!l.alive || l.kind === 'rope') continue;
        const o = l.a === q ? l.b : l.a;
        if (!seen.has(o) && o.alive) { seen.add(o); st.push(o); }
      }
    }
    for (const q of comp.parts) {
      if (!q.P.powered) continue;
      if (q.P.kind === 'wheel') { const link = q.links.find(l => l.alive && l.kind === 'axle'); if (link) comp.consumers.push({ part: q, link }); }
      else comp.consumers.push({ part: q });
    }
    comps.push(comp);
  }
  play.comps = comps; play.dirty = false;
}

function stepPhysics() {
  const P = play;
  P.t += DT; P.impactCD -= DT;
  if (P.dirty) recomputeComps();
  const dir = P.state === 'playing' ? input.drive : 0;
  let motorLoad = 0, wheelSpeed = 0;
  for (const p of parts) p.powerShare = 0;
  for (const comp of P.comps) {
    if (!comp.power || !comp.consumers.length) continue;
    const share = comp.power / Math.sqrt(comp.consumers.length);
    const boost = 1 + 0.1 * (Math.min(comp.power, 6) - 1);
    for (const { part, link } of comp.consumers) {
      part.powerShare = dir ? share : 0;
      if (link) {
        const j = link.j;
        if (dir) { j.enableMotor(true); j.setMotorSpeed(-dir * part.P.speed * boost); j.setMaxMotorTorque(38 * share); motorLoad = 1; }
        else j.enableMotor(false);
        wheelSpeed = Math.max(wheelSpeed, Math.abs(part.body.getAngularVelocity() * part.P.r));
      }
    }
  }
  for (const p of parts) if (p.P.kind === 'wheel' && !p.P.powered) { /* casters roll freely */ }
  let firing = false;
  for (const p of parts) {
    if (!p.alive) continue;
    const b = p.body, t = p.t;
    p.cd -= DT; if (p.punch > 0) p.punch -= DT;
    if (t === 'rocket') {
      p.firing = false;
      if (input.boost && P.state !== 'failed' && p.fuel > 0) {
        p.fuel -= DT; p.firing = true; firing = true;
        const dv = dirVec(p);
        b.applyForceToCenter(V(dv.x * p.P.thrust, dv.y * p.P.thrust), true);
        if (Math.random() < 0.7) smoke(b, dv, '#ffae2a');
      }
    } else if (t === 'bottle') {
      p.firing = p.burn > 0;
      if (p.burn > 0) {
        p.burn -= DT; const dv = dirVec(p);
        b.applyForceToCenter(V(dv.x * p.P.thrust, dv.y * p.P.thrust), true);
        smoke(b, dv, 'rgba(230,255,220,.9)');
      }
    } else if (t === 'fan' || t === 'propeller') {
      if (p.powerShare > 0) {
        p.spin += DT * (t === 'fan' ? 30 : 45);
        const dv = dirVec(p, Math.sign(dir) || 1), f = p.P.thrust * Math.min(p.powerShare, 4);
        b.applyForceToCenter(V(dv.x * f, dv.y * f), true);
      }
    } else if (t === 'rotor') {
      if (p.powerShare > 0) {
        p.spin += DT * 40;
        const a = b.getAngle(), f = p.P.lift * Math.min(p.powerShare, 4);
        // mostly straight up, leaning a little with the craft (keeps helicopters flyable)
        b.applyForceToCenter(V(-Math.sin(a) * f * 0.35, f * (0.65 + 0.35 * Math.cos(a))), true);
        b.applyTorque(-b.getAngularVelocity() * 3, true);
      }
    } else if (t === 'balloon') {
      b.applyForceToCenter(V(0, p.P.lift + 0.3), true);
      const v = b.getLinearVelocity(); b.applyForceToCenter(V(-v.x * 0.6, -v.y * 1.6), true);
    } else if (t === 'umbrella' && input.brolly) {
      const a = b.getAngle(), n = V(-Math.sin(a), Math.cos(a)), v = b.getLinearVelocity();
      const vn = v.x * n.x + v.y * n.y;
      if (vn < 0) b.applyForceToCenter(V(-n.x * vn * p.P.drag, -n.y * vn * p.P.drag), true);
      b.applyForceToCenter(V(-v.x * 1.2, 0), true);
    } else if (t === 'suction' && p.P.stick) {
      for (let ce = b.getContactList(); ce; ce = ce.next) {
        const c = ce.contact; if (!c.isTouching()) continue;
        const fa = c.getFixtureA(), fb = c.getFixtureB();
        const other = fa.getBody() === b ? fb : fa;
        if (other.isSensor() || (other.getUserData() || {}).k === 'part') continue;
        const wm = c.getWorldManifold(null); if (!wm) continue;
        const s = fa.getBody() === b ? 1 : -1;
        b.applyForceToCenter(V(wm.normal.x * s * p.P.stick, wm.normal.y * s * p.P.stick), true);
      }
    }
    if (p.P.wing) {
      // simple arcade aerodynamics: lift grows with forward speed, and wings resist dropping fast
      const a = b.getAngle(), v = b.getLinearVelocity();
      const lift = p.P.tail ? 0 : Math.min(34, 0.07 * v.x * v.x * p.P.wing) * Math.max(0, Math.cos(a));
      const damp = -p.P.wing * 0.8 * v.y * (Math.abs(v.x) * 0.15 + 0.5) * Math.abs(Math.cos(a));
      b.applyForceToCenter(V(-0.01 * v.x * Math.abs(v.x) * p.P.wing, lift + damp), true);
      if (p.P.tail) { // tail fin: keeps the craft level in the air
        let ang = a % (Math.PI * 2); if (ang > Math.PI) ang -= Math.PI * 2; if (ang < -Math.PI) ang += Math.PI * 2;
        const sp = Math.min(1, Math.hypot(v.x, v.y) / 6);
        const comp = P.comps.find(c => c.parts.includes(p));
        if (comp) { // spread the steadying torque over the whole connected craft
          let M = 0, cx = 0, cy = 0;
          for (const q of comp.parts) { const m = q.body.getMass(), c = q.body.getWorldCenter(); M += m; cx += c.x * m; cy += c.y * m; }
          cx /= M; cy /= M;
          const alpha = (-ang * 9 - b.getAngularVelocity() * 3.5) * sp; // target angular acceleration
          for (const q of comp.parts) {
            const m = q.body.getMass(), c = q.body.getWorldCenter();
            q.body.applyForceToCenter(V(-m * alpha * (c.y - cy), m * alpha * (c.x - cx)), true);
            q.body.applyTorque(q.body.getInertia() * alpha, true);
          }
        }
      }
    }
  }
  SFX.engine(motorLoad, wheelSpeed); SFX.rocket(firing);
  world.step(DT, 10, 6);
  handleContacts();
  const inv = 1 / DT;
  for (const l of links) {
    if (!l.alive || l.kind === 'rope' || l.str > 1e8) continue;
    let f = l.j.getReactionForce(inv).length();
    if (l.kind === 'weld') f += Math.abs(l.j.getReactionTorque(inv)) * 1.0;
    l.stress = l.stress * 0.5 + f * 0.5;
    if (l.stress > l.str) breakLink(l);
  }
  for (const e of P.explosions) e.t += DT;
  P.explosions = P.explosions.filter(e => e.t < 0.6);
  const pp = pod.body.getPosition();
  const fd = finishDir();
  P.maxD = Math.max(P.maxD, (pp.x - P.startX) * fd);
  if (P.state === 'playing') {
    if (pp.y < -12) killPod('fall');
    else if (pp.y > 42) killPod('sky');
    else if ((pp.x - level.finish) * fd >= 0 && pp.y < groundAt(level.finish) + 9) { P.state = 'won'; P.endT = P.t; SFX.win(); confetti(); }
    const v = pod.body.getLinearVelocity();
    if (Math.hypot(v.x, v.y) < 0.25 && P.t > 3) P.stuckT += DT; else P.stuckT = 0;
  }
}
function smoke(b, dv, c) {
  const pp = b.getPosition();
  particles.push({ x: pp.x - dv.x * 0.55, y: pp.y - dv.y * 0.55, vx: -dv.x * 6 + (Math.random() - 0.5) * 2, vy: -dv.y * 6 + (Math.random() - 0.5) * 2, life: 0.5, max: 0.5, c: Math.random() < 0.5 ? c : '#999', s: 0.18, smoke: true });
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
  if (particles.length > 700) particles.splice(0, particles.length - 700);
}

// ---------------- rendering the world ----------------
function hash(n) { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); }

function drawBackground(theme, camx, camy, t) {
  const T = THEMES[theme];
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, T.sky[0]); g.addColorStop(0.6, T.sky[1]); g.addColorStop(1, T.sky[2]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const bg = BG[theme];
  if (bg) {
    // backdrop scrolls slowly behind everything; tiles alternate mirrored so the seams match
    const h = Math.max(H * 1.02, W * 0.42), w = h * bg.width / bg.height;
    const y = H - h + Math.max(-h * 0.12, Math.min(h * 0.1, camy * 3));
    const off = ((camx * 7 + t * (theme === 'sky' ? 6 : 0)) % (2 * w) + 2 * w) % (2 * w);
    for (let i = -1; i * w - off < W; i++) {
      const x = i * w - off;
      if (x + w < 0) continue;
      if (((i % 2) + 2) % 2) { ctx.save(); ctx.translate(x + w, y); ctx.scale(-1, 1); ctx.drawImage(bg, 0, 0, w, h); ctx.restore(); }
      else ctx.drawImage(bg, x, y, w, h);
    }
    ctx.fillStyle = theme === 'mine' ? 'rgba(20,12,16,.35)' : 'rgba(235,245,255,.16)'; ctx.fillRect(0, 0, W, H);
    return;
  }
  if (theme === 'mine') {
    // rock wall with timber supports
    for (let L = 0; L < 2; L++) {
      const par = L ? 14 : 7;
      ctx.fillStyle = L ? 'rgba(70,52,44,.85)' : 'rgba(50,38,36,.8)';
      for (let i = -1; i < 14; i++) {
        const span = 140 + L * 60;
        const x = ((i * span - camx * par) % (span * 13) + span * 13) % (span * 13) - span;
        const y = H * (0.25 + hash(i + L * 9) * 0.5);
        ctx.beginPath(); ctx.ellipse(x, y, 40 + hash(i) * 60, 25 + hash(i + 3) * 30, hash(i + 5), 0, 7); ctx.fill();
      }
    }
    ctx.fillStyle = '#4a3020';
    for (let i = -1; i < 8; i++) {
      const span = 260; const x = ((i * span - camx * 18) % (span * 8) + span * 8) % (span * 8) - span;
      ctx.fillRect(x, 0, 18, H); ctx.fillRect(x - 50, H * 0.18, 118, 16);
    }
    return;
  }
  ctx.fillStyle = theme === 'canyon' ? 'rgba(255,240,200,.9)' : 'rgba(255,250,220,.85)';
  ctx.beginPath(); ctx.arc(W * 0.78, H * 0.2, Math.min(W, H) * 0.08, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.7)';
  for (let i = -1; i < 8; i++) {
    const span = W / 5 + 200;
    const x = ((i * span - camx * 6 - t * 8) % (span * 8) + span * 8) % (span * 8) - span;
    const y = H * (0.12 + hash(i + 3) * 0.2);
    cloud(x, y, 30 + hash(i) * 30);
  }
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
    if (theme === 'canyon') {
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
let shakeX = 0, shakeY = 0;
function worldTransform() {
  ctx.setTransform(DPR * cam.s, 0, 0, -DPR * cam.s, DPR * (W / 2 - cam.x * cam.s + shakeX), DPR * (H * 0.5 + cam.y * cam.s + shakeY));
}
const toScreen = (x, y) => [W / 2 + (x - cam.x) * cam.s + shakeX, H * 0.5 - (y - cam.y) * cam.s + shakeY];
function local(body, fn) {
  const p = body.getPosition();
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(body.getAngle()); ctx.scale(1, -1); fn(); ctx.restore();
}
function sprAt(name, x, y, size, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1, -1); if (rot) ctx.rotate(rot); spr(ctx, name, size); ctx.restore();
}

let darkCv = null;
function drawWorld(t) {
  const theme = WORLDS[level.world].theme, T = THEMES[theme];
  shakeX = (Math.random() - 0.5) * shake * 14; shakeY = (Math.random() - 0.5) * shake * 14;
  drawBackground(theme, cam.x, cam.y, t);
  worldTransform();
  const x0 = cam.x - W / 2 / cam.s - 2, x1 = cam.x + W / 2 / cam.s + 2;
  for (let i = Math.floor(x0 / 7); i < x1 / 7; i++) {
    if (hash(i * 3.1) > 0.45) continue;
    const x = i * 7 + hash(i) * 4, y = groundAt(x); if (y < -50) continue;
    ctx.save(); ctx.translate(x, y - 0.05); ctx.scale(1, -1);
    if (T.deco === 'junk') {
      for (let k = 0; k < 2 + (hash(i + 1) * 3 | 0); k++) { ctx.fillStyle = 'rgba(45,45,55,.75)'; rr(ctx, -0.5 + (k % 2) * 0.06, -0.34 - k * 0.32, 1, 0.32, 0.14); ctx.fill(); ctx.fillStyle = 'rgba(90,90,100,.6)'; ctx.fillRect(-0.3 + (k % 2) * 0.06, -0.2 - k * 0.32, 0.6, 0.05); }
    } else if (T.deco === 'cactus') {
      ctx.fillStyle = 'rgba(70,120,60,.8)'; const h = 1.2 + hash(i + 2);
      rr(ctx, -0.13, -h, 0.26, h, 0.12); ctx.fill(); rr(ctx, -0.45, -h * 0.7, 0.18, 0.5, 0.08); ctx.fill(); rr(ctx, -0.45, -h * 0.4, 0.4, 0.16, 0.08); ctx.fill();
    } else if (T.deco === 'beam') {
      ctx.fillStyle = 'rgba(120,80,50,.9)'; ctx.fillRect(-0.12, -3.4, 0.24, 3.4); ctx.fillStyle = 'rgba(160,120,60,.9)'; ctx.beginPath(); ctx.arc(0, -3.2, 0.14, 0, 7); ctx.fill();
    } else { ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(0, -0.25, 0.25, 0, 7); ctx.arc(0.3, -0.18, 0.2, 0, 7); ctx.fill(); ctx.fillStyle = '#ff8ac0'; ctx.beginPath(); ctx.arc(0.05, -0.45, 0.08, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  // finish flag
  { const fx = level.finish, fy = groundAt(fx);
    ctx.fillStyle = '#5a4630'; ctx.fillRect(fx - 0.06, fy, 0.12, 4.2);
    const fd = finishDir();
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) {
      ctx.fillStyle = (r + c) % 2 ? '#111' : '#fff';
      const xa = fx + fd * (0.06 + c * 0.32) - (fd < 0 ? 0.32 : 0), ya = fy + 4.1 - r * 0.32 + Math.sin(t * 5 + c) * 0.06 * c;
      ctx.fillRect(xa, ya - 0.32, 0.32, 0.32);
    }
    ctx.fillStyle = '#ffd34a'; ctx.beginPath(); ctx.arc(fx, fy + 4.25, 0.12, 0, 7); ctx.fill();
  }
  for (const l of level.lava || []) {
    const g = ctx.createLinearGradient(0, l.y, 0, l.y - 8); g.addColorStop(0, '#ffd23a'); g.addColorStop(0.15, '#ff6a1a'); g.addColorStop(1, '#8a1a0a');
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(l.x1, l.y - 12);
    for (let x = l.x1; x <= l.x2; x += 0.5) ctx.lineTo(x, l.y + Math.sin(x * 1.3 + t * 2) * 0.12);
    ctx.lineTo(l.x2, l.y - 12); ctx.fill();
    for (let k = 0; k < 6; k++) { const bx = l.x1 + hash(k + Math.floor(t)) * (l.x2 - l.x1), ph = (t + hash(k)) % 1; ctx.fillStyle = `rgba(255,220,80,${1 - ph})`; ctx.beginPath(); ctx.arc(bx, l.y + ph * 0.6, 0.12 * (1 - ph) + 0.03, 0, 7); ctx.fill(); }
  }
  const drawPoly = (poly, ceiling) => {
    ctx.fillStyle = ceiling ? (T.ceil || T.groundDark) : T.ground; ctx.beginPath();
    for (const [x, y] of poly) ctx.lineTo(x, y); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = ceiling ? 'rgba(0,0,0,.25)' : T.groundDark;
    for (let k = Math.floor(poly[0][0] / 3); k < poly[poly.length - 1][0] / 3; k++) {
      const x = k * 3 + hash(k) * 2, y = (ceiling ? 8 : groundAt(x) - 1.2) - hash(k + 5) * 4;
      ctx.beginPath(); ctx.ellipse(x, y, 0.4 + hash(k + 1) * 0.5, 0.2 + hash(k + 2) * 0.2, 0, 0, 7); ctx.fill();
    }
    ctx.restore();
    const top = poly.slice(1, -1);
    ctx.lineJoin = 'round';
    ctx.strokeStyle = T.topDark; ctx.lineWidth = ceiling ? 0.25 : 0.42;
    ctx.beginPath(); top.forEach(([x, y], i) => i ? ctx.lineTo(x, y - (ceiling ? -0.05 : 0.05)) : ctx.moveTo(x, y)); ctx.stroke();
    if (!ceiling) { ctx.strokeStyle = T.top; ctx.lineWidth = 0.28; ctx.beginPath(); top.forEach(([x, y], i) => i ? ctx.lineTo(x, y + 0.02) : ctx.moveTo(x, y + 0.02)); ctx.stroke(); }
  };
  for (const poly of level.ground) drawPoly(poly, false);
  for (const poly of level.ceilings || []) drawPoly(poly, true);
  for (const s of level.spikes || []) {
    for (let x = s.x1; x < s.x2 - 0.1; x += 0.4) {
      const gy = Math.max(s.y, groundAt(x + 0.2));
      ctx.fillStyle = '#c9d0d8'; ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + 0.2, gy + 0.5); ctx.lineTo(x + 0.4, gy); ctx.fill();
      ctx.fillStyle = '#7c8794'; ctx.beginPath(); ctx.moveTo(x + 0.2, gy + 0.5); ctx.lineTo(x + 0.4, gy); ctx.lineTo(x + 0.27, gy); ctx.fill();
    }
  }
  for (const p of props) {
    if (p.gone) continue;
    local(p.body, () => {
      if (p.kind === 'platform') {
        ctx.fillStyle = T.groundDark; rr(ctx, -p.w / 2, -p.h / 2, p.w, p.h, 0.1); ctx.fill();
        ctx.fillStyle = T.top; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, 0.15);
      } else if (p.kind === 'rubble') { if (!spr(ctx, 'rubble', 1.04)) { ctx.fillStyle = '#6a4a32'; ctx.fillRect(-0.5, -0.5, 1, 1); } }
      else if (p.kind === 'boulder') { if (!spr(ctx, 'boulder', p.r * 2.1)) { ctx.fillStyle = '#888'; ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 7); ctx.fill(); } }
      else { ctx.save(); ctx.scale(p.w, p.h); drawPart(ctx, 'crate', 0, {}); ctx.fillStyle = 'rgba(60,40,80,.3)'; ctx.fillRect(-0.5, -0.5, 1, 1); ctx.restore(); }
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
  for (const pk of pickups) {
    if (pk.got) continue;
    ctx.save(); ctx.globalAlpha = pk.faded ? 0.4 : 1;
    const bob = Math.sin(t * 3 + pk.x) * 0.1;
    ctx.fillStyle = pk.kind === 'crate' ? 'rgba(255,230,120,.25)' : 'rgba(220,240,255,.25)';
    ctx.beginPath(); ctx.arc(pk.x, pk.y + bob, 0.75 + Math.sin(t * 4) * 0.06, 0, 7); ctx.fill();
    if (pk.kind === 'crate') sprAt('starcrate', pk.x, pk.y + bob, 0.9, Math.sin(t * 2) * 0.15) || null;
    else { ctx.save(); ctx.translate(pk.x, pk.y + bob); ctx.scale(Math.cos(t * 3), -1); spr(ctx, 'hubcap', 0.85); ctx.restore(); }
    ctx.restore();
  }
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 0.035;
  for (const l of links) {
    if (!l.alive || l.kind !== 'rope') continue;
    const a = l.j.getAnchorA(), b = l.j.getAnchorB();
    ctx.strokeStyle = l.a.t === 'sandbag' || l.b.t === 'sandbag' ? '#c9a36a' : 'rgba(255,255,255,.9)';
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.quadraticCurveTo((a.x + b.x) / 2 + 0.1, (a.y + b.y) / 2, b.x, b.y); ctx.stroke();
  }
  const mood = podMood();
  const v = pod.body.getLinearVelocity();
  const motorOn = input.drive !== 0 && play.state === 'playing';
  for (const p of parts) {
    if (!p.alive) continue;
    if (p === pod && play.podDead && play.reason !== 'fall') continue;
    if (p.t === 'caster') { // the bracket stays upright while the wheel spins under it
      const q = p.body.getPosition(); ctx.save(); ctx.translate(q.x, q.y); ctx.scale(1, -1); drawPart(ctx, 'caster', 0, {}); ctx.restore(); continue;
    }
    local(p.body, () => {
      drawPart(ctx, p.t, p.d, { time: t, mood, look: (v.x < -1 ? -1 : 1), active: motorOn && p.P.power, firing: p.firing, fuel: p.t === 'rocket' ? Math.max(0, p.fuel / p.P.fuel) : undefined, spin: p.spin, ci: p.ci, open: input.brolly, punch: p.punch, used: p.used && p.burn <= 0 });
      if (p.P.power && motorOn) { ctx.fillStyle = 'rgba(255,200,60,.0)'; }
      if (p.burnt) { ctx.fillStyle = 'rgba(20,10,10,.55)'; ctx.fillRect(-0.5, -0.5, 1, 1); }
    });
  }
  if (play.podDead && play.reason !== 'fall') {
    const pp = pod.body.getPosition(), dt = play.t - play.endT;
    ctx.save(); ctx.translate(pp.x, pp.y + dt * 2.2); ctx.scale(1, -1); ctx.globalAlpha = Math.max(0, 1 - dt / 2);
    if (!spr(ctx, 'nub_scared', 1.1)) drawNubbin(ctx, 'scared', t); ctx.restore();
  }
  for (const e of play.explosions) {
    const k = e.t / 0.6;
    const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, 3.2 * (0.4 + k));
    g.addColorStop(0, `rgba(255,250,200,${1 - k})`); g.addColorStop(0.4, `rgba(255,140,40,${0.8 * (1 - k)})`); g.addColorStop(1, 'rgba(255,60,20,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(e.x, e.y, 3.2 * (0.4 + k), 0, 7); ctx.fill();
  }
  for (const p of particles) {
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life / (p.max * 0.5)));
    ctx.fillStyle = p.c;
    if (p.chunk) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillRect(-p.s, -p.s * 0.5, p.s * 2, p.s); ctx.restore(); }
    else { ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, 7); ctx.fill(); }
  }
  ctx.globalAlpha = 1;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  if (level.night) drawDarkness(t);
}
// night: darkness everywhere except around lamps, the pod, lava, pickups and the flag
function drawDarkness(t) {
  if (!darkCv) darkCv = document.createElement('canvas');
  if (darkCv.width !== cv.width || darkCv.height !== cv.height) { darkCv.width = cv.width; darkCv.height = cv.height; }
  const d = darkCv.getContext('2d');
  d.setTransform(DPR, 0, 0, DPR, 0, 0);
  d.globalCompositeOperation = 'source-over';
  d.clearRect(0, 0, W, H);
  d.fillStyle = 'rgba(6,6,18,0.93)'; d.fillRect(0, 0, W, H);
  d.globalCompositeOperation = 'destination-out';
  const hole = (x, y, r, a = 1) => {
    const [sx, sy] = toScreen(x, y), R = r * cam.s;
    const g = d.createRadialGradient(sx, sy, 0, sx, sy, R);
    g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(0.55, `rgba(0,0,0,${a * 0.75})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    d.fillStyle = g; d.beginPath(); d.arc(sx, sy, R, 0, 7); d.fill();
  };
  for (const p of parts) if (p.alive && p.t === 'lamp') { const q = p.body.getPosition(); hole(q.x, q.y, 8.5 + Math.sin(t * 9) * 0.15); hole(q.x + 3 * finishDir(), q.y, 6, 0.8); }
  const pp = pod.body.getPosition(); hole(pp.x, pp.y, 2.6, 0.85);
  for (const p of parts) if (p.alive && (p.firing || (p.t === 'bottle' && p.burn > 0))) { const q = p.body.getPosition(); hole(q.x, q.y, 3, 0.8); }
  for (const pk of pickups) if (!pk.got) hole(pk.x, pk.y, 1.6, 0.7);
  for (const l of level.lava || []) for (let x = l.x1; x <= l.x2; x += 2) hole(x, l.y, 3.2, 0.7);
  for (const e of play.explosions) hole(e.x, e.y, 6, 1 - e.t / 0.6);
  hole(level.finish, groundAt(level.finish) + 2.5, 3.2, 0.8);
  ctx.drawImage(darkCv, 0, 0, W, H);
  // warm lamp tint
  ctx.globalCompositeOperation = 'lighter';
  for (const p of parts) if (p.alive && p.t === 'lamp') {
    const q = p.body.getPosition(); const [sx, sy] = toScreen(q.x, q.y); const R = 6 * cam.s;
    const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, R); g.addColorStop(0, 'rgba(255,190,90,.25)'); g.addColorStop(1, 'rgba(255,150,60,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, sy, R, 0, 7); ctx.fill();
  }
  ctx.globalCompositeOperation = 'source-over';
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
  const sx = play.startX;
  const prog = Math.max(0, Math.min(1, (pp.x - sx) / (level.finish - sx)));
  $('#progFill').style.width = (prog * 100).toFixed(1) + '%';
  $('#progNub').style.left = (prog * 100).toFixed(1) + '%';
  $('#hudTime').textContent = level.sandbox ? `${Math.max(0, Math.floor(play.maxD))} m` : play.t.toFixed(1) + 's';
  const n = (level.crates || []).length;
  $('#hudCrates').textContent = n ? `📦 ${play.crates}/${n}` : '';
  const rockets = parts.filter(p => p.t === 'rocket' && p.alive);
  const fuel = rockets.length ? rockets.reduce((a, p) => a + Math.max(0, p.fuel), 0) / rockets.reduce((a, p) => a + p.P.fuel, 0) : 0;
  const ff = document.querySelector('.fuelFill'); if (ff) ff.style.height = (fuel * 100) + '%';
  $('#playHint').classList.toggle('on', play.state === 'playing' && play.stuckT > 3.5);
}

// ---------------- results ----------------
function finishRun() {
  const P = play;
  const won = P.state === 'won';
  $('#result').classList.add('on');
  const box = $('#resBox');
  box.className = won ? 'win' : 'lose';
  $('#resFace').className = 'face ' + (won ? 'happy' : 'sad');
  if (level.sandbox) {
    const d = Math.floor(P.maxD);
    const prev = save.sandboxBest[level.id] || 0;
    save.sandboxBest[level.id] = Math.max(prev, d); persist();
    const got = (save.sbCrates[level.id] || []).length;
    $('#resTitle').textContent = won ? 'You reached the end!' : 'Run over';
    $('#resStars').innerHTML = `<div class="big">${d} m</div><div class="sub">${d > prev ? 'New best!' : 'Best: ' + Math.max(prev, d) + ' m'} · ★ ${got}/${level.crates.length} star crates</div>`;
    $('#resMsg').textContent = won ? 'Nubbin made it all the way. Legend.' : failMsg(P.reason);
    $('#resNext').style.display = 'none';
    return;
  }
  const stars = [false, false, false];
  if (won) {
    stars[0] = true; stars[1] = P.crates >= (level.crates || []).length;
    const s = level.star3;
    stars[2] = s.type === 'time' ? P.endT <= s.v : s.type === 'intact' ? P.broken === 0 : s.type === 'parts' ? partCount() <= s.v : s.type === 'without' ? used(s.v) === 0 : false;
    const old = save.stars[level.id] || [false, false, false];
    save.stars[level.id] = old.map((v, i) => v || stars[i]);
    const bt = save.best[level.id]; if (!bt || P.endT < bt) save.best[level.id] = +P.endT.toFixed(2);
    persist();
  }
  $('#resTitle').textContent = won ? ['Made it!', 'Nubbin lives!', 'Flag captured!', 'Nailed it!'][Math.random() * 4 | 0] : 'Oops!';
  const n = (level.crates || []).length;
  const labels = ['Reach the flag', n > 1 ? `Grab all ${n} star crates` : 'Grab the star crate', star3Text(level.star3)];
  const have = save.stars[level.id] || [];
  $('#resStars').innerHTML = labels.map((l, i) => `<div class="rs ${stars[i] ? 'on' : have[i] ? 'old' : ''}" style="animation-delay:${0.15 + i * 0.25}s"><b>★</b><span>${l}</span></div>`).join('');
  if (won) setTimeout(() => stars.forEach((s, i) => s && setTimeout(() => SFX.gear(), i * 250)), 150);
  $('#resMsg').textContent = won ? `Time ${P.endT.toFixed(1)}s · ${P.broken} broken · ${partCount()} parts${P.hubcap ? ' · 🛞 hubcap!' : ''}` : failMsg(P.reason);
  const hasNext = levelIdx >= 0 && levelIdx < LEVELS.length - 1 && levelUnlocked(levelIdx + 1);
  $('#resNext').style.display = won && hasNext ? '' : 'none';
}
function failMsg(r) {
  return { spike: 'Nubbin hit the spikes. Ouch!', lava: 'Nubbin got toasty in the lava.', fall: 'Nubbin fell into the void.', sky: 'Nubbin floated away! Pop balloons sooner.' }[r] || 'Try a new design!';
}

let toastT = 0;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); toastT = 1.8; }

// ---------------- title scene ----------------
function drawTitle(t) {
  drawBackground('hills', t * 3, 0, t);
  const s = Math.min(W, H) / 11;
  const gy = H - s * 0.9;
  ctx.fillStyle = '#8a5a34'; ctx.fillRect(0, gy, W, H);
  ctx.fillStyle = '#5bc04a'; ctx.fillRect(0, gy - 4, W, 10);
  ctx.save();
  const lap = W + s * 8, bx = ((t * s * 3.2) % lap) - s * 4;
  const bounce = Math.abs(Math.sin(t * 7)) * 0.05 * s;
  ctx.translate(bx, gy - s * 1.25 - bounce); ctx.scale(s, s);
  for (const [c, r, p, o] of [[0, -1, 'balloon', {}], [-1, 0, 'crate', {}], [0, 0, 'pod', { mood: 'whee' }], [1, 0, 'v8', {}], [-1, -1, 'rocket', { firing: (t % 3) < 1 }], [2, 0, 'propeller', { spin: t * 40 }]]) {
    ctx.save(); ctx.translate(c, r); drawPart(ctx, p, 0, Object.assign({ time: t }, o)); ctx.restore();
  }
  for (const c of [-1, 1]) { ctx.save(); ctx.translate(c, 0.62); ctx.rotate(t * 6); drawPart(ctx, 'bigwheel', 0, {}); ctx.restore(); }
  ctx.restore();
}

// ---------------- main loop ----------------
let last = performance.now(), acc = 0, gt = 0, paused = false;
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
    const pp = pod.body.getPosition(), v = pod.body.getLinearVelocity();
    const targetS = W >= H ? Math.max(20, Math.min(W / 19, H / 10.5, 58)) : Math.max(22, Math.min(W / 12, H / 16, 50));
    cam.s += (targetS - cam.s) * 0.1;
    const k = 1 - Math.pow(0.0015, dt);
    cam.x += (pp.x + Math.max(-5, Math.min(5, v.x * 0.4)) + 2 * finishDir() - cam.x) * k;
    cam.y += (pp.y + 0.5 + Math.max(-3, Math.min(3, v.y * 0.25)) - cam.y) * k;
    drawWorld(gt);
    updateHUD();
  }
  requestAnimationFrame(frame);
}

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
  const up = () => { el.classList.remove('on'); off(); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('lostpointercapture', up);
}
$('#ctlEngine').addEventListener('pointerdown', e => { e.preventDefault(); SFX.init(); setEngine(!input.engine); SFX.clunk(); });
$('#ctlGear').addEventListener('pointerdown', e => {
  e.preventDefault(); input.gearDir *= -1; if (input.engine) input.drive = input.gearDir;
  $('#ctlGear').classList.toggle('rev', input.gearDir < 0); SFX.clunk();
});

const KEYACT = { f: 'fizz', q: 'puff', u: 'brolly', p: 'pop', o: 'drop', x: 'boom', c: 'punch', z: 'snap' };
window.addEventListener('keydown', e => {
  if (e.repeat) return;
  const k = e.key.toLowerCase();
  if (screen === 'play') {
    if (k === 'arrowright' || k === 'd') { input.drive = 1; }
    else if ((k === 'arrowleft' || k === 'a') && has('gearbox')) { input.drive = -1; }
    else if (k === 'e' || k === 'enter') setEngine(!input.engine);
    else if (k === 'g' && has('gearbox')) $('#ctlGear').dispatchEvent(new Event('pointerdown'));
    else if (k === ' ' || k === 'w' || k === 'arrowup') { input.boost = true; e.preventDefault(); }
    else if (KEYACT[k]) trigger(KEYACT[k]);
    else if (k === 'r') startPlay();
    else if (k === 'escape' || k === 'b') toBuild();
  } else if (screen === 'build') {
    if (k === 'enter' || k === ' ') { e.preventDefault(); startPlay(); }
  } else if (screen === 'result' && (k === 'r' || k === 'enter')) startPlay();
});
window.addEventListener('keyup', e => {
  const k = e.key.toLowerCase();
  if ((k === 'arrowright' || k === 'd' || k === 'arrowleft' || k === 'a')) input.drive = input.engine ? input.gearDir : 0;
  if (k === ' ' || k === 'w' || k === 'arrowup') input.boost = false;
});

function toBuild() { SFX.silence(); world = null; openBuilder(levelIdx); }
function toMenu() { world = null; renderLevelSelect(); showScreen('levels'); }
const on = (id, fn) => $(id).addEventListener('click', () => { SFX.init(); SFX.click(); fn(); });
on('#playBtn', () => { worldTab = Math.max(0, ...LEVELS.map((l, i) => levelUnlocked(i) ? l.world : 0)); renderLevelSelect(); showScreen('levels'); });
on('#sandboxBtn', () => { worldTab = 0; renderLevelSelect(); showScreen('levels'); setTimeout(() => $('#sbRow').scrollIntoView({ behavior: 'smooth' }), 50); });
on('#lvBack', () => showScreen('title'));
on('#bBack', toMenu);
on('#bClear', () => {
  const { cols, rows } = level.grid; let pr = rows - 1, pc = Math.floor(cols / 2);
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) if (grid[r][c] && grid[r][c].t === 'pod') { pr = r; pc = c; }
  grid = emptyGrid(cols, rows); grid[pr][pc] = { t: 'pod', d: 0 }; refreshTray();
});
on('#bMech', () => {
  if (!level.blueprint) return;
  const { cols, rows } = level.grid;
  grid = emptyGrid(cols, rows);
  level.blueprint.forEach((row, r) => row.forEach((c, k) => { if (c && r < rows && k < cols) grid[r][k] = { ...c }; }));
  refreshTray(); toast('🔧 The Mechanic built a ride for you');
});
on('#goBtn', startPlay);
on('#pBuild', toBuild);
on('#pRetry', startPlay);
on('#resRetry', () => { $('#result').classList.remove('on'); startPlay(); });
on('#resBuild', () => { $('#result').classList.remove('on'); toBuild(); });
on('#resNext', () => { $('#result').classList.remove('on'); openBuilder(levelIdx + 1); });
on('#resMenu', () => { $('#result').classList.remove('on'); toMenu(); });
function syncMute() { for (const b of document.querySelectorAll('.muteBtn')) b.textContent = save.muted ? '🔇' : '🔊'; }
for (const b of document.querySelectorAll('.muteBtn')) b.addEventListener('click', () => { save.muted = !save.muted; persist(); SFX.init(); SFX.setMuted(save.muted); syncMute(); });
syncMute();
document.addEventListener('gesturestart', e => e.preventDefault());

let spritesReady = false; const spriteWaiters = [];
function whenSprites(fn) { if (spritesReady) fn(); else spriteWaiters.push(fn); }
loadSprites(() => { spritesReady = true; spriteWaiters.splice(0).forEach(f => f()); });

showScreen('title');
requestAnimationFrame(frame);

// ---------------- test hooks (automated playtesting) ----------------
window.RR = {
  LEVELS, SANDBOXES,
  open(i) { openBuilder(i); },
  setGrid(g) { grid = g.map(row => row.map(c => c ? (typeof c === 'string' ? { t: c, d: 0 } : { ...c }) : null)); },
  useBlueprint() { $('#bMech').click(); },
  go() { startPlay(); },
  sim(seconds, ctl) {
    for (let f = 0; f < seconds * 60; f++) {
      if (ctl) {
        const c = ctl(play.t, pod.body.getPosition(), play) || {};
        if ('drive' in c) input.drive = c.drive;
        if ('boost' in c) input.boost = c.boost;
        if ('brolly' in c) input.brolly = c.brolly;
        for (const a of ['fizz', 'puff', 'pop', 'drop', 'boom', 'punch', 'snap']) if (c[a]) trigger(a);
      }
      stepPhysics();
      if (play.state !== 'playing') break;
    }
    const pp = pod.body.getPosition();
    return { state: play.state, reason: play.reason, t: +play.t.toFixed(2), x: +pp.x.toFixed(2), y: +pp.y.toFixed(2), crates: play.crates, need: (level.crates || []).length, hubcap: play.hubcap, broken: play.broken, parts: partCount() };
  },
  pause(v) { paused = v; },
  get play() { return play; }, get links() { return links; }, get parts() { return parts; },
};
})();
