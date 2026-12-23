// Camera views, camera rotation and the graphics quality setting. Shared by Delvewar and Mythfall.
// Only interface buttons are made here; nothing in the game world is drawn by this file.

// Graphics quality. Auto keeps the picture sharp and lowers the resolution a little only while the game runs slowly.
// Ultra renders at up to 4K (3840 pixels wide) and scales down to the screen, so edges stay sharp.
const GFX_KEY = 'kgarcade-gfx2';
export const GFX_LEVELS = [['auto', 'Auto'], ['ultra', 'Ultra (4K)'], ['high', 'High'], ['low', 'Fast']];
const touch = typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches;
export const isTouch = touch;
export function gfxLevel() { const v = (typeof localStorage !== 'undefined' && localStorage.getItem(GFX_KEY)) || ''; return GFX_LEVELS.some(l => l[0] === v) ? v : 'auto'; }
export function setGfxLevel(v) { try { localStorage.setItem(GFX_KEY, v); } catch (e) { /* private mode */ } auto.pr = auto.max(); auto.slow = 0; }
const DPR = () => (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
// auto resolution: starts sharp, steps down by a quarter while frames are slow, steps back up when there is room
const auto = { max: () => Math.min(DPR(), touch ? 2.5 : 2.25), min: () => Math.min(DPR(), touch ? 1.75 : 1), pr: 0, n: 0, t: 0, calm: 0, slow: 0 };
auto.pr = auto.max();
export function pixelRatio(level, cssWidth) {
  const dpr = DPR();
  if (level === 'low') return Math.min(dpr, 1.5);
  if (level === 'high') return Math.min(dpr, 2.25);
  if (level === 'auto') return auto.pr || auto.max();
  return Math.min(3, Math.max(dpr, 3840 / Math.max(320, cssWidth))); // ultra: at least 4K wide, never below the screen's own sharpness
}
// call once a frame with the real frame time; returns true when the resolution changed (then resize the renderer)
export function perfTick(dt) {
  if (gfxLevel() !== 'auto' || !(dt > 0) || dt > 0.5) return false;
  auto.n++; auto.t += dt; auto.calm += dt; if (auto.t < 2) return false;
  const fps = auto.n / auto.t; auto.n = 0; auto.t = 0; const was = auto.pr;
  if (fps < 48 && auto.pr > auto.min()) { auto.pr = Math.max(auto.min(), auto.pr - 0.25); auto.calm = 0; }
  else if (fps < 40) auto.slow = Math.min(3, auto.slow + 1); // already at the lowest sharpness: ask the game to drop extras
  else if (fps > 57 && auto.calm > 10 && auto.pr < auto.max()) { auto.pr = Math.min(auto.max(), auto.pr + 0.25); auto.calm = 0; }
  else if (fps > 57) auto.slow = Math.max(0, auto.slow - 1);
  return auto.pr !== was;
}
export const perfSlow = () => gfxLevel() === 'low' || (gfxLevel() === 'auto' && auto.slow >= 2);

// Camera position from target, distance, pitch (0 = level, PI/2 = straight down) and yaw (turn around the target).
export function camPos(c) {
  const flat = Math.cos(c.pitch) * c.dist;
  return { x: c.x + Math.sin(c.yaw || 0) * flat, y: Math.sin(c.pitch) * c.dist, z: c.z + Math.cos(c.yaw || 0) * flat };
}
// Turn a screen-relative move (x right, z down the screen) into a world move for the current yaw.
export function rotMove(mx, mz, yaw) { const c = Math.cos(yaw || 0), s = Math.sin(yaw || 0); return [mx * c + mz * s, -mx * s + mz * c]; }
export const lerpYaw = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; };

// The small bar of camera buttons: zoom out, zoom in, turn left, change view, turn right, graphics quality.
export function cameraBar(parent, views, cam, onQuality) {
  const bar = document.createElement('div'); bar.id = 'camBar';
  bar.innerHTML = `<button data-c="zo" title="Zoom out (-)">－</button><button data-c="zi" title="Zoom in (+)">＋</button><button data-c="l" title="Turn camera left (Z)">⟲</button><button data-c="v" title="Change view (V)"></button><button data-c="r" title="Turn camera right (X)">⟳</button><button data-c="q" title="Graphics quality"></button>`;
  const vb = bar.querySelector('[data-c=v]'), qb = bar.querySelector('[data-c=q]');
  const label = () => { vb.textContent = '👁 ' + views[cam.view].name; qb.textContent = GFX_LEVELS.find(l => l[0] === gfxLevel())[1]; };
  const act = (c) => {
    if (c === 'zi' || c === 'zo') zoom(cam, c === 'zi' ? -1 : 1); else if (c === 'l') turn(cam, -1); else if (c === 'r') turn(cam, 1);
    else if (c === 'v') setView(cam, views, (cam.view + 1) % views.length);
    else if (c === 'q') { const i = GFX_LEVELS.findIndex(l => l[0] === gfxLevel()); setGfxLevel(GFX_LEVELS[(i + 1) % GFX_LEVELS.length][0]); onQuality && onQuality(); }
    label();
  };
  bar.addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b) return; e.preventDefault(); e.stopPropagation(); act(b.dataset.c); });
  parent.appendChild(bar); label();
  return { act, label };
}
export function setView(cam, views, i) { cam.view = i; const v = views[i]; cam.t.pitch = v.pitch; cam.t.dist = v.dist; if (v.yaw != null) cam.t.yaw = v.yaw; }
export function turn(cam, dir) { cam.t.yaw = (cam.t.yaw || 0) + dir * Math.PI / 4; }
// zoom by steps: dir -1 comes closer, +1 goes further out; cam.zoom holds [closest, furthest]
export function zoom(cam, dir, step = 1.2) { const [lo, hi] = cam.zoom || [8, 42]; cam.t.dist = Math.max(lo, Math.min(hi, cam.t.dist * (dir < 0 ? 1 / step : step))); }
