// Asian Zombies controls: touch, mouse + keyboard, and game controllers.
//
//   const input = createInput({ canvas, parent, menuRoot: () => visibleMenuElementOrNull });
//   input.setPlaying(true)            // call from the Play / Resume click so the mouse can lock
//   const s = input.update(dt)        // once per frame, always, menus included
//
// body[data-input] is 'touch', 'mouse' or 'pad', so other CSS can follow it.
// lookX is added to yaw, lookY to pitch (three.js signs: left and up are positive).

const DEAD = 0.17;
const CSS = `
.ctl{position:absolute;inset:0;z-index:20;display:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;font:700 15px/1 var(--ctl-font,system-ui,sans-serif);color:#fff}
body[data-input=touch] .ctl.on{display:block}
.ctl *{touch-action:none}
.ctl-stick,.ctl-nub{position:absolute;border-radius:50%;pointer-events:none;box-sizing:border-box;transform:translate(-50%,-50%)}
.ctl-stick{width:124px;height:124px;border:2px solid #ffffff66;background:#0004}
.ctl-stick.run{border-color:var(--ctl-accent,#ffb347)}
.ctl-nub{width:54px;height:54px;background:#ffffffb0;left:50%;top:50%}
.ctl button{position:absolute;margin:0;padding:0;border-radius:50%;border:2px solid #ffffff70;background:#0b0b1059;color:#fff;font:inherit;letter-spacing:.04em;text-shadow:0 1px 2px #000;display:grid;place-items:center}
.ctl button img{width:62%;height:62%;object-fit:contain;pointer-events:none}
.ctl button.held{background:var(--ctl-accent,#ffb347);color:#1a0d05;text-shadow:none}
.ctl button{width:56px;height:56px;right:calc(12px + env(safe-area-inset-right));font-size:11px}
.ctl .b-jump{bottom:calc(22px + env(safe-area-inset-bottom))}
.ctl .b-fire{width:78px;height:78px;bottom:calc(90px + env(safe-area-inset-bottom));font-size:16px;border-color:var(--ctl-accent,#ffb347)}
.ctl .b-reload{bottom:calc(180px + env(safe-area-inset-bottom))}
.ctl .b-pause{width:48px;height:48px;top:calc(12px + env(safe-area-inset-top))}
.ctl .b-interact{width:auto;height:48px;min-width:120px;max-width:46vw;padding:0 18px;border-radius:24px;right:auto;left:50%;transform:translateX(-50%);bottom:calc(30% + env(safe-area-inset-bottom));font-size:14px;letter-spacing:0;border-color:var(--ctl-accent,#ffb347)}
.ctl .b-interact[hidden]{display:none}
.ctl-toast{position:absolute;left:50%;top:calc(16px + env(safe-area-inset-top));transform:translate(-50%,-12px);z-index:60;max-width:80%;padding:11px 18px;border-radius:8px;background:#0b0b10e6;color:#fff;font:700 15px/1.25 var(--ctl-font,system-ui,sans-serif);opacity:0;transition:.2s;pointer-events:none;text-align:center}
.ctl-toast.on{opacity:1;transform:translate(-50%,0)}
.ctl-panel{position:absolute;inset:0;z-index:50;display:grid;place-items:center;padding:16px;background:#000b;font:500 16px/1.4 var(--ctl-font,system-ui,sans-serif);color:#fff;box-sizing:border-box}
.ctl-panel[hidden]{display:none}
.ctl-panel>div{box-sizing:border-box;width:min(480px,100%);max-height:100%;overflow:auto;padding:20px;border-radius:12px;background:#15131a;border:1px solid #ffffff2e}
.ctl-panel h2{margin:0 0 4px;font-size:22px}.ctl-panel p{margin:0 0 10px}
.ctl-panel .st{font-weight:700;color:var(--ctl-accent,#ffb347)}
.ctl-panel button{min-height:46px;width:100%;border-radius:8px;border:0;background:var(--ctl-accent,#ffb347);color:#1a0d05;font:inherit;font-weight:700}
.ctl-focus{outline:3px solid var(--ctl-accent,#ffb347)!important;outline-offset:3px}
`;

// A touchscreen laptop still has a mouse or trackpad, so it counts as a PC.
export function isMobile() {
  const ua = navigator.userAgent, touches = navigator.maxTouchPoints || 0;
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return true;
  if (/Macintosh/.test(ua)) return touches > 0;                      // iPads call themselves Macs
  return touches > 0 && !matchMedia('(any-pointer: fine)').matches;   // a tablet with no mouse at all
}

const usable = p => p && p.connected !== false && p.axes.length >= 4 && p.buttons.length >= 10;
function readPads() {
  try { return [...(navigator.getGamepads?.() || [])].filter(usable); } catch { return []; }
}
function stick(x, y) {
  const n = Math.hypot(x, y);
  if (n < DEAD) return [0, 0];
  const k = Math.min(1, (n - DEAD) / (0.95 - DEAD)) / n;
  return [x * k, y * k];
}

export function createInput({
  canvas, parent = document.body, menuRoot = () => null, icons = {},
  sensitivity = { mouse: 0.0022, touch: 0.0052, pad: 2.9 }, invertY = false,
  onMode = () => {}, onDisconnect = () => {},
} = {}) {
  const abort = new AbortController();
  const on = (t, ev, fn, o = {}) => t.addEventListener(ev, fn, { signal: abort.signal, ...o });
  const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; };

  const style = el('style', ''); style.textContent = CSS; document.head.append(style);
  const layer = el('div', 'ctl'), toast = el('div', 'ctl-toast');
  toast.setAttribute('role', 'status');
  const base = el('div', 'ctl-stick', '<div class="ctl-nub"></div>'), nub = base.firstChild;
  layer.append(base);
  const panel = el('div', 'ctl-panel', `<div role="dialog" aria-label="Controller"><h2>Controller</h2><p class="st"></p>
    <p class="how"></p><p>Left stick moves, right stick aims, right trigger throws. A jumps, X uses, Y refills, click the left stick to run, Menu pauses.</p>
    <button type="button" data-back>Back</button></div>`);
  panel.hidden = true;
  parent.append(layer, toast, panel);

  let playing = false, mode = '', padId = null, now = [], was = [], padName = '';
  let lookX = 0, lookY = 0, noLock = false, everLocked = false, locked = false, asked = false, edge = [0, 0];
  let navDir = '', navWait = 0, padRun = false, wakeUntil = 0, focusEl = null, toastT = 0;
  const keys = new Set(), hits = new Set(), held = new Map(), stale = new Set(), touches = new Map();
  let move = null;                                   // the finger on the move stick

  const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 2600); };

  function rest() { base.style.left = 'calc(92px + env(safe-area-inset-left))'; base.style.top = 'calc(100% - 104px - env(safe-area-inset-bottom))'; nub.style.left = nub.style.top = '50%'; base.classList.remove('run'); base.style.opacity = '.3'; }
  function release() {
    keys.clear(); hits.clear(); held.clear(); touches.clear(); move = null; padRun = false; lookX = lookY = 0; edge = [0, 0];
    layer.querySelectorAll('.held').forEach(b => b.classList.remove('held'));
    rest();
  }
  function setMode(m) {
    if (m === mode) return;
    mode = m; document.body.dataset.input = m; release(); focus(null); paintPanel(); onMode(m);
  }
  const home = () => isMobile() ? 'touch' : 'mouse';

  // ---- touch: left side moves, right side looks, FIRE also looks while held ----
  for (const [name, label, title] of [['fire', 'FIRE', 'Throw'], ['jump', 'JUMP', 'Jump'], ['reload', 'REFILL', 'Refill the bowl'], ['pause', 'PAUSE', 'Pause'], ['interact', '', 'Use']]) {
    const b = el('button', 'b-' + name); b.type = 'button'; b.dataset.act = name; b.setAttribute('aria-label', title); b.tabIndex = -1;
    if (icons[name]) { const i = new Image(); i.src = icons[name]; i.alt = ''; b.append(i); } else b.textContent = label;
    layer.append(b);
  }
  const useBtn = layer.querySelector('.b-interact'); useBtn.hidden = true;
  on(layer, 'pointerdown', e => {
    if (mode !== 'touch') return;
    e.preventDefault();
    try { layer.setPointerCapture(e.pointerId); } catch {}
    const b = e.target.closest('button'), r = layer.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const t = { x, y, act: b?.dataset.act, b };
    if (b) { b.classList.add('held'); hits.add(t.act); held.set(e.pointerId, t.act); }
    else if (x < r.width * 0.45 && !move) {
      move = t; t.stick = true; t.ox = x; t.oy = y; t.mx = t.my = 0;
      base.style.left = x + 'px'; base.style.top = y + 'px'; base.style.opacity = '1';
    }
    touches.set(e.pointerId, t);
  });
  on(layer, 'pointermove', e => {
    const t = touches.get(e.pointerId); if (!t) return;
    const r = layer.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (t.stick) {
      const dx = x - t.ox, dy = y - t.oy, n = Math.hypot(dx, dy), k = n > 58 ? 58 / n : 1;
      nub.style.left = `calc(50% + ${dx * k}px)`; nub.style.top = `calc(50% + ${dy * k}px)`;
      const live = n > 7;
      t.mx = live ? dx * k / 58 : 0; t.my = live ? -dy * k / 58 : 0; t.run = n > 78 && dy < 0;
      base.classList.toggle('run', t.run);
    } else if (!t.act || t.act === 'fire') {
      lookX -= (x - t.x) * sensitivity.touch; lookY -= (y - t.y) * sensitivity.touch;
    }
    t.x = x; t.y = y;
  });
  const lift = e => {
    const t = touches.get(e.pointerId); if (!t) return;
    touches.delete(e.pointerId); held.delete(e.pointerId);
    if (t.b && ![...held.values()].includes(t.act)) t.b.classList.remove('held');
    if (t === move) { move = null; rest(); }
  };
  for (const ev of ['pointerup', 'pointercancel', 'lostpointercapture']) on(layer, ev, lift);
  for (const ev of ['touchstart', 'touchmove']) on(layer, ev, e => e.preventDefault(), { passive: false });
  for (const ev of ['gesturestart', 'gesturechange']) on(document, ev, e => e.preventDefault(), { passive: false });
  on(layer, 'contextmenu', e => e.preventDefault());

  // ---- mouse + keyboard ----
  function lock() {
    if (!playing || locked || noLock || mode === 'touch') return;
    asked = true;
    const fail = () => { asked = false; if (!everLocked && window !== window.top) noLock = true; };
    if (!canvas?.requestPointerLock) { noLock = true; return; }
    try { canvas.requestPointerLock()?.catch?.(fail); } catch { fail(); }
  }
  on(document, 'pointerlockerror', () => { asked = false; if (!everLocked && window !== window.top) noLock = true; });
  on(document, 'pointerlockchange', () => {
    const l = document.pointerLockElement === canvas;
    if (l) { everLocked = true; if (!playing || mode === 'touch') document.exitPointerLock(); }
    else if (locked && playing) { release(); hits.add('pause'); }   // Escape
    locked = l; asked = false;
  });
  on(window, 'mousedown', e => {
    if (!playing || mode === 'touch' || !panel.hidden) return;
    if (e.target !== canvas && !canvas?.contains(e.target) && e.target !== document.body) return;
    if (!locked && !noLock) { lock(); return; }                      // this click only captures the mouse
    if (e.button === 0) { keys.add('Mouse0'); hits.add('fire'); }
  });
  on(window, 'mouseup', e => { if (e.button === 0) keys.delete('Mouse0'); });
  on(window, 'mousemove', e => {
    if (!playing || mode === 'touch' || !(locked || noLock)) return;
    // Browsers sometimes report one huge jump right after locking.
    if (Math.abs(e.movementX) < 400 && Math.abs(e.movementY) < 400) {
      lookX -= e.movementX * sensitivity.mouse; lookY -= e.movementY * sensitivity.mouse * (invertY ? -1 : 1);
    }
    if (noLock) {                                                    // no capture: keep turning at the screen edge
      const f = (v, size) => { const p = v / size; return p < 0.08 ? 1 : p > 0.92 ? -1 : 0; };
      edge = [f(e.clientX, innerWidth), 0];
    }
  });
  on(document, 'mouseleave', () => { edge = [0, 0]; });
  const HIT = { Space: 'jump', KeyR: 'reload', KeyE: 'interact', Escape: 'pause', KeyP: 'pause' };
  const GAME_KEYS = /^(Space|Arrow|Key[WASDREP]$|Shift)/;
  on(window, 'keydown', e => {
    if (e.target.closest?.('input,textarea,select') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Escape' && !panel.hidden) { closePanel(); return; }
    if (playing && GAME_KEYS.test(e.code)) e.preventDefault();
    if (!playing) { if (HIT[e.code] === 'pause' && !e.repeat) hits.add('pause'); return; }
    if (!e.repeat) { keys.add(e.code); if (HIT[e.code]) hits.add(HIT[e.code]); }
  });
  on(window, 'keyup', e => keys.delete(e.code));
  on(window, 'blur', release);
  on(document, 'visibilitychange', () => { if (document.hidden) { release(); if (playing) hits.add('pause'); } });

  // ---- controller ----
  function pollPad() {
    const pads = readPads();
    const p = pads.find(p => p.index !== padId && p.buttons.some(b => b.pressed)) || pads.find(p => p.index === padId) || pads[0];
    if (!p) {
      if (padId !== null) {
        padId = null; now = []; was = []; padName = '';
        setMode(home()); paintPanel(); say('Controller disconnected');
        if (playing) hits.add('pause');
        onDisconnect();
      }
      return null;
    }
    const raw = p.buttons.map(b => b.pressed || b.value > 0.35);
    if (padId === null) wakeUntil = performance.now() + 300;
    // Presses that woke the controller, or were held into a new screen, do nothing until let go.
    raw.forEach((v, i) => { if (!v) stale.delete(i); else if (performance.now() < wakeUntil) stale.add(i); });
    was = now; now = raw.map((v, i) => v && !stale.has(i));
    if (p.index !== padId) {
      const first = padId === null;
      padId = p.index; padName = p.id.replace(/\s*\(.*$/, '').trim() || 'Controller'; was = now;
      if (first) { setMode('pad'); say('Controller connected'); }
      paintPanel();
    }
    return p;
  }
  on(window, 'gamepadconnected', () => pollPad());
  on(window, 'gamepaddisconnected', () => pollPad());
  const down = i => !!now[i], hit = i => !!now[i] && !was[i];

  // ---- controller panel and menu focus ----
  let panelReturn = null;
  function paintPanel() {
    panel.querySelector('.st').textContent = padId !== null ? `Connected: ${padName}` : 'No controller found yet';
    panel.querySelector('.how').textContent = padId !== null ? 'You are ready to play.'
      : isMobile() ? 'Put the controller in pairing mode, connect it in your phone\'s Bluetooth settings, then come back and press any button on it.'
        : 'Plug the controller in, or pair it in your computer\'s Bluetooth settings, then press any button on it.';
  }
  function openPanel() { panelReturn = document.activeElement; paintPanel(); panel.hidden = false; focus(null); panel.querySelector('button').focus({ preventScroll: true }); }
  function closePanel() { panel.hidden = true; focus(null); panelReturn?.focus?.({ preventScroll: true }); }
  on(panel.querySelector('button'), 'click', closePanel);

  function focus(e) { if (focusEl === e) return; focusEl?.classList.remove('ctl-focus'); focusEl = e; if (e) { e.classList.add('ctl-focus'); e.focus({ preventScroll: true }); e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } }
  function menu(s) {
    const root = panel.hidden ? menuRoot() : panel;
    if (!root) return focus(null);
    const list = [...root.querySelectorAll('button,a[href],input,select,[tabindex="0"]')].filter(e => !e.disabled && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden');
    if (!list.length) return focus(null);
    if (!list.includes(focusEl)) focus(list.find(e => e.hasAttribute('data-default')) || list[0]);
    if (s.navX && focusEl.type === 'range') { s.navX > 0 ? focusEl.stepUp() : focusEl.stepDown(); focusEl.dispatchEvent(new Event('input', { bubbles: true })); }
    else if (s.navX || s.navY) {
      const c = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
      const [x, y] = c(focusEl); let best = null, score = 1e9;
      for (const e of list) {
        if (e === focusEl) continue;
        const [ex, ey] = c(e), along = (ex - x) * s.navX - (ey - y) * s.navY, across = Math.abs(s.navX ? ey - y : ex - x);
        if (along > 2 && along + across * 2 < score) { score = along + across * 2; best = e; }
      }
      if (best) focus(best);
    }
    if (s.confirmPressed) focusEl.click();
    else if (s.backPressed) root.querySelector('[data-back]')?.click();
  }

  function update(dt) {
    dt = Math.min(dt || 0, 0.1);
    const pad = pollPad();
    if (padId === null) setMode(home());
    const s = { moveX: 0, moveY: 0, lookX: 0, lookY: 0, fire: false, firePressed: false, jumpPressed: false, reloadPressed: false, interactPressed: false, sprint: false, pausePressed: false, confirmPressed: false, backPressed: false, navX: 0, navY: 0 };
    let px = 0, py = 0;
    if (pad) {
      [px, py] = stick(pad.axes[0], pad.axes[1]);
      const [ax, ay] = stick(pad.axes[2], pad.axes[3]);
      if (playing) {
        const curve = v => Math.sign(v) * Math.abs(v) ** 1.7;
        lookX -= curve(ax) * sensitivity.pad * dt; lookY -= curve(ay) * sensitivity.pad * 0.72 * dt * (invertY ? -1 : 1);
        if (hit(10)) padRun = !padRun;
        if (Math.hypot(px, py) < 0.1) padRun = false;
      }
      const dir = down(12) || py < -0.6 ? 'u' : down(13) || py > 0.6 ? 'd' : down(14) || px < -0.6 ? 'l' : down(15) || px > 0.6 ? 'r' : '';
      navWait -= dt;
      if (dir && (dir !== navDir || navWait <= 0)) {
        navWait = dir !== navDir ? 0.38 : 0.13;
        s.navX = dir === 'r' ? 1 : dir === 'l' ? -1 : 0; s.navY = dir === 'u' ? 1 : dir === 'd' ? -1 : 0;
      }
      navDir = dir;
      s.confirmPressed = hit(0); s.backPressed = hit(1); s.pausePressed = hit(9);
    }
    if (playing) {
      const k = (...c) => c.some(c => keys.has(c)) ? 1 : 0;
      let x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft') + px + (move?.mx || 0);
      let y = k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') - py + (move?.my || 0);
      const n = Math.hypot(x, y); if (n > 1) { x /= n; y /= n; }
      s.moveX = x; s.moveY = y;
      s.sprint = !!(k('ShiftLeft', 'ShiftRight') || padRun || down(6) || move?.run);
      s.fire = keys.has('Mouse0') || down(7) || [...held.values()].includes('fire');
      s.firePressed = hits.has('fire') || hit(7);
      s.jumpPressed = hits.has('jump') || hit(0);
      s.reloadPressed = hits.has('reload') || hit(3);
      s.interactPressed = hits.has('interact') || hit(2);
      s.lookX = lookX + edge[0] * 1.8 * dt; s.lookY = lookY;
    }
    s.pausePressed ||= hits.has('pause');
    lookX = lookY = 0; hits.clear();
    if (!playing && pad) menu(s);
    return s;
  }

  function setPlaying(v) {
    if (v === playing) return;
    playing = v; release(); now.forEach((v, i) => { if (v) stale.add(i); }); now = []; was = []; focus(null);
    layer.classList.toggle('on', v);
    if (v) { panel.hidden = true; document.activeElement?.blur?.(); lock(); }
    else { locked = false; if (document.pointerLockElement) document.exitPointerLock(); }
  }

  // Text on the touch 'use' button, such as 'Refill noodles'; null hides it.
  function setInteract(label) {
    if ((useBtn.dataset.label || null) === (label || null)) return;
    useBtn.dataset.label = label || ''; useBtn.textContent = label || ''; useBtn.hidden = !label;
    if (label) useBtn.setAttribute('aria-label', label);
  }

  rest(); setMode(home());
  return {
    update, setPlaying, setInteract, release, sensitivity, isMobile,
    openControllerPanel: openPanel, closeControllerPanel: closePanel,
    get mode() { return mode; },
    get controllerConnected() { return padId !== null; },
    get controllerName() { return padName; },
    setInvertY(v) { invertY = v; },
    destroy() { abort.abort(); clearTimeout(toastT); layer.remove(); toast.remove(); panel.remove(); style.remove(); delete document.body.dataset.input; },
  };
}
