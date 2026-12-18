// Keyboard + mouse state with pointer lock, read through rebindable actions (see controls.js).
// The touch controls press actions directly ("virtual" presses), so they work whatever the key bindings are.
import { profile } from './save.js';
import { ACTIONS } from './controls.js';

const ACTION_IDS = new Set(ACTIONS.map((a) => a[0]));

export class Input {
  constructor(el) {
    this.el = el; this.keys = new Set(); this.pressedSet = new Set(); this.mx = 0; this.my = 0; this.wheel = 0;
    this.virt = new Map(); this.virtPressed = new Set(); // touch: action -> hold count, actions pressed this frame
    this.capture = null; // set while Settings waits for a key to bind
    this.rebuild();
    addEventListener('keydown', (e) => {
      if (this.capture) { e.preventDefault(); e.stopPropagation(); this.capture(e.code); return; }
      if (e.code === 'Tab' || e.code === 'Space' || e.code.startsWith('Arrow') || (this.inMatch && this.codeMap.has(e.code))) e.preventDefault();
      if (!this.keys.has(e.code)) this.pressedSet.add(e.code);
      this.keys.add(e.code); this.onKey?.(this.wrap(e));
    }, true);
    addEventListener('keyup', (e) => { this.keys.delete(e.code); this.onKeyUp?.(this.wrap(e)); });
    addEventListener('mousedown', (e) => {
      const c = 'Mouse' + e.button;
      if (this.capture) { e.preventDefault(); this.capture(c); return; }
      if (!this.keys.has(c)) this.pressedSet.add(c);
      this.keys.add(c);
      this.onKey?.(this.wrap({ code: c, repeat: false }));
    });
    addEventListener('mouseup', (e) => { const c = 'Mouse' + e.button; this.keys.delete(c); this.onKeyUp?.(this.wrap({ code: c })); });
    addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('auxclick', (e) => e.preventDefault());
    addEventListener('mousemove', (e) => { if (this.locked || this.noLock) { this.mx += e.movementX; this.my += e.movementY; } });
    addEventListener('wheel', (e) => { if (this.locked || this.noLock) this.wheel += Math.sign(e.deltaY); }, { passive: true });
    addEventListener('blur', () => { this.keys.clear(); });
    document.addEventListener('pointerlockerror', () => { if (window.top !== window) this.noLock = true; });
    document.addEventListener('pointerlockchange', () => { this.locked = document.pointerLockElement === this.el; this.onLockChange?.(this.locked); });
  }
  // Rebuild the code -> actions lookup after the bindings change.
  rebuild() {
    this.codeMap = new Map();
    for (const [a, codes] of Object.entries(profile.binds)) for (const c of codes) if (c) {
      if (!this.codeMap.has(c)) this.codeMap.set(c, []);
      this.codeMap.get(c).push(a);
    }
  }
  wrap(e) { return { code: e.code, repeat: !!e.repeat, actions: this.codeMap.get(e.code) || [] }; }
  // Some hosts (like a sandboxed iframe in the arcade) refuse pointer lock. Then the game falls back to
  // plain mouse movement for looking around instead of asking to "click to continue" forever.
  lock() {
    if (this.locked || this.noLock) return;
    const fail = () => { if (window.top !== window || !this.el.requestPointerLock) this.noLock = true; this.onLockError?.(); };
    try { const p = this.el.requestPointerLock?.(); p?.catch?.(fail); if (!this.el.requestPointerLock) fail(); } catch (e) { fail(); }
  }
  unlock() { if (document.pointerLockElement) document.exitPointerLock(); }

  // Touch: hold or let go of an action as if its key were pressed.
  press(a) { const n = this.virt.get(a) || 0; if (!n) this.virtPressed.add(a); this.virt.set(a, n + 1); }
  release(a) { const n = (this.virt.get(a) || 1) - 1; if (n <= 0) this.virt.delete(a); else this.virt.set(a, n); }
  releaseAllVirtual() { this.virt.clear(); }
  tap(a) { this.virtPressed.add(a); }

  // Action (or raw key code) held down / pressed this frame.
  down(a) {
    if (!ACTION_IDS.has(a)) return this.keys.has(a);
    if (this.virt.has(a)) return true;
    for (const c of profile.binds[a]) if (c && this.keys.has(c)) return true;
    return false;
  }
  pressed(a) {
    if (!ACTION_IDS.has(a)) return this.pressedSet.has(a);
    if (this.virtPressed.has(a)) return true;
    for (const c of profile.binds[a]) if (c && this.pressedSet.has(c)) return true;
    return false;
  }
  consumeMouse() { const r = { x: this.mx, y: this.my }; this.mx = this.my = 0; return r; }
  endFrame() { this.pressedSet.clear(); this.virtPressed.clear(); }
}
