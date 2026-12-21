// Camera views, camera rotation and the graphics quality setting. Shared by Delvewar and Mythfall.
// Only interface buttons are made here; nothing in the game world is drawn by this file.

// Graphics quality. Ultra renders at up to 4K (3840 pixels wide) and scales down to the screen, so edges stay sharp.
const GFX_KEY = 'kgarcade-gfx';
export const GFX_LEVELS = [['ultra', 'Ultra (4K)'], ['high', 'High'], ['low', 'Low (fast)']];
const touch = typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches;
export function gfxLevel() { const v = (typeof localStorage !== 'undefined' && localStorage.getItem(GFX_KEY)) || ''; return GFX_LEVELS.some(l => l[0] === v) ? v : (touch ? 'high' : 'ultra'); }
export function setGfxLevel(v) { try { localStorage.setItem(GFX_KEY, v); } catch (e) { /* private mode */ } }
export function pixelRatio(level, cssWidth) {
  const dpr = (typeof window !== 'undefined' && window.devicePixelRatio) || 1;
  if (level === 'low') return Math.min(dpr, 1);
  if (level === 'high') return Math.min(dpr, 2);
  return Math.min(3, Math.max(dpr, 3840 / Math.max(320, cssWidth))); // ultra: at least 4K wide, never below the screen's own sharpness
}

// Camera position from target, distance, pitch (0 = level, PI/2 = straight down) and yaw (turn around the target).
export function camPos(c) {
  const flat = Math.cos(c.pitch) * c.dist;
  return { x: c.x + Math.sin(c.yaw || 0) * flat, y: Math.sin(c.pitch) * c.dist, z: c.z + Math.cos(c.yaw || 0) * flat };
}
// Turn a screen-relative move (x right, z down the screen) into a world move for the current yaw.
export function rotMove(mx, mz, yaw) { const c = Math.cos(yaw || 0), s = Math.sin(yaw || 0); return [mx * c + mz * s, -mx * s + mz * c]; }
export const lerpYaw = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return a + d * t; };

// The small bar of camera buttons: turn left, change view, turn right, graphics quality.
export function cameraBar(parent, views, cam, onQuality) {
  const bar = document.createElement('div'); bar.id = 'camBar';
  bar.innerHTML = `<button data-c="l" title="Turn camera left (Z)">⟲</button><button data-c="v" title="Change view (V)"></button><button data-c="r" title="Turn camera right (X)">⟳</button><button data-c="q" title="Graphics quality"></button>`;
  const vb = bar.querySelector('[data-c=v]'), qb = bar.querySelector('[data-c=q]');
  const label = () => { vb.textContent = '👁 ' + views[cam.view].name; qb.textContent = GFX_LEVELS.find(l => l[0] === gfxLevel())[1]; };
  const act = (c) => {
    if (c === 'l') turn(cam, -1); else if (c === 'r') turn(cam, 1);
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
