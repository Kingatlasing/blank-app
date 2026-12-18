// Touch controls for phones and tablets, laid out like a mobile battle royale:
//  - left: floating move stick (its ghost shows where to put your thumb). Push past the top ring to lock sprint.
//  - right: drag anywhere to look. Big fire button (drag it to keep turning while shooting), aim, jump, crouch (hold = prone).
//  - contextual buttons: USE pops up under the crosshair when there is something to pick up, RELOAD and THROW
//    only show for the items that need them, HEAL shows how many heals you carry.
//  - weapon wheel and quick craft wheel buttons beside the hotbar: hold and drag toward a slice, or tap and pick.
//  - every button can be moved and resized in Settings > Touch > Customize button layout.
// Buttons press game actions on the shared Input object, so they work whatever the keyboard bindings are.
import { profile, saveProfile } from './save.js';
import { ITEMS, WEAPONS } from './config.js';

export function touchLikely() {
  return matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints > 0 && !matchMedia('(pointer: fine)').matches);
}

const LOOK_GAIN = 1.6; // screen pixels of drag -> mouse pixels (times the touch sensitivity setting)
const STICK_R = 58; // stick travel radius in px

// id: [label, icon, kind, action, default position]
// kind: hold = held while touched, tap = one press, toggle = on/off, crouch = tap crouch / hold prone,
//       event = menu action, wheel = opens a radial wheel, pause
// position: ax = l | r | c (distance from left, right or center), ay = t | b | c, x/y = center offset in px, d = size
export const TBUTTONS = {
  fire: ['FIRE', '✊', 'hold', 'fire', { ax: 'r', x: 96, ay: 'b', y: 112, d: 100 }],
  fireL: ['FIRE', '✊', 'hold', 'fire', { ax: 'l', x: 70, ay: 'c', y: -30, d: 64 }],
  aim: ['AIM', '◎', 'toggle', 'aim', { ax: 'r', x: 204, ay: 'b', y: 178, d: 66 }],
  jump: ['JUMP', '⤒', 'hold', 'jump', { ax: 'r', x: 206, ay: 'b', y: 70, d: 70 }],
  crouch: ['CROUCH', '⤓', 'crouch', 'crouch', { ax: 'r', x: 298, ay: 'b', y: 46, d: 60 }],
  heal: ['HEAL', '🩹', 'tap', 'heal', { ax: 'r', x: 300, ay: 'b', y: 132, d: 56 }],
  reload: ['RELOAD', '↻', 'tap', 'reload', { ax: 'r', x: 50, ay: 'b', y: 222, d: 54 }],
  throw: ['THROW', '➶', 'tap', 'throw', { ax: 'r', x: 118, ay: 'b', y: 240, d: 54 }],
  use: ['USE', '✋', 'hold', 'interact', { ax: 'c', x: 0, ay: 'c', y: 92, d: 58 }],
  wwheel: ['WEAPONS', '⚔️', 'wheel', 'weapon', { ax: 'c', x: 196, ay: 't', y: 36, d: 54 }],
  cwheel: ['CRAFT', '🔨', 'wheel', 'craft', { ax: 'c', x: -196, ay: 't', y: 36, d: 54 }],
  bag: ['BAG', '🎒', 'event', 'bag', { ax: 'l', x: 82, ay: 't', y: 30, d: 46 }],
  view: ['VIEW', '👁', 'tap', 'view', { ax: 'l', x: 134, ay: 't', y: 30, d: 46 }],
  pause: ['', '❚❚', 'pause', null, { ax: 'l', x: 30, ay: 't', y: 30, d: 46 }],
};
const STICK_HOME = { x: 150, y: 120 }; // ghost stick: px from left / bottom

export function initTouch({ input, ui, getGame, openPause }) {
  let enabled = false, shown = false, editing = false;
  const root = document.createElement('div');
  root.id = 'touch'; root.className = 'hidden';
  root.innerHTML = `<div id="tghost"></div><div id="tstick"><div id="tlock">🔒<small>SPRINT</small></div><div id="tknob"></div></div><div id="tsprint">🏃 SPRINT LOCK · touch the stick to stop</div>` +
    Object.entries(TBUTTONS).map(([id, [label, icon]]) => `<div class="tbtn" id="tb-${id}" data-b="${id}"><span class="ti">${icon}</span>${label ? `<span class="tl">${label}</span>` : ''}<span class="tbadge"></span></div>`).join('');
  document.body.appendChild(root);
  const rot = document.createElement('div');
  rot.id = 'rotate'; rot.innerHTML = '<div>Turn your phone sideways to play</div><button>Play anyway</button>';
  document.body.appendChild(rot);
  rot.querySelector('button').addEventListener('click', () => document.body.classList.add('norotate'));

  const $b = (id) => root.querySelector('#tb-' + id);
  const stickEl = root.querySelector('#tstick'), knob = root.querySelector('#tknob'), ghost = root.querySelector('#tghost');
  const lockEl = root.querySelector('#tlock'), sprintBanner = root.querySelector('#tsprint');
  const touches = new Map(); // touch id -> record
  let aimOn = false, sprintLocked = false;

  // ---------- layout ----------
  let scale = 1;
  const inset = { l: 0, r: 0, t: 0, b: 0 };
  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)';
  document.body.appendChild(probe);
  const posOf = (id) => ({ ...TBUTTONS[id][4], ...(profile.touchLayout[id] || {}) });
  function center(p) {
    const W = innerWidth, H = innerHeight;
    const x = p.ax === 'l' ? inset.l + p.x * scale : p.ax === 'r' ? W - inset.r - p.x * scale : W / 2 + p.x * scale;
    const y = p.ay === 't' ? inset.t + p.y * scale : p.ay === 'b' ? H - inset.b - p.y * scale : H / 2 + p.y * scale;
    return { x, y };
  }
  function layout() {
    const cs = getComputedStyle(probe);
    inset.t = parseFloat(cs.paddingTop) || 0; inset.r = parseFloat(cs.paddingRight) || 0;
    inset.b = parseFloat(cs.paddingBottom) || 0; inset.l = parseFloat(cs.paddingLeft) || 0;
    // shrink everything on small screens so the clusters never collide
    scale = Math.min(1, innerHeight / 410, innerWidth / 840) * profile.settings.touchSize;
    root.style.setProperty('--tsc', scale);
    root.style.setProperty('--top', profile.settings.touchOpacity);
    for (const id of Object.keys(TBUTTONS)) {
      const p = posOf(id), el = $b(id), c = center(p), d = p.d * (p.size || 1) * scale;
      el.style.left = c.x + 'px'; el.style.top = c.y + 'px'; el.style.width = el.style.height = d + 'px';
      el.style.fontSize = Math.max(8, d * 0.15) + 'px';
      el.style.setProperty('--ic', Math.max(14, d * 0.36) + 'px');
    }
    $b('fireL').classList.toggle('off', !profile.settings.leftFire);
    ghost.style.left = inset.l + STICK_HOME.x * scale + 'px'; ghost.style.top = innerHeight - inset.b - STICK_HOME.y * scale + 'px';
    ghost.style.width = ghost.style.height = STICK_R * 2 * scale + 'px';
    stickEl.style.width = stickEl.style.height = STICK_R * 2 * scale + 'px';
  }
  addEventListener('resize', () => setTimeout(layout, 50));
  addEventListener('orientationchange', () => setTimeout(layout, 250));

  // ---------- stick ----------
  const setStick = (x, y) => { input.stick = x || y ? { x, y } : null; };
  const buzz = (ms) => { if (profile.settings.haptics) navigator.vibrate?.(ms); };
  function setSprintLock(on) {
    if (sprintLocked === on) return;
    sprintLocked = on; input.sprintLock = on; sprintBanner.classList.toggle('on', on);
    if (on) { setStick(0, -1); buzz(20); } else if (![...touches.values()].some((r) => r.role === 'stick')) setStick(0, 0);
  }
  function setAim(on) { if (aimOn === on) return; aimOn = on; $b('aim').classList.toggle('on', on); if (on) input.press('aim'); else input.release('aim'); }

  function releaseAll() {
    for (const r of touches.values()) clearTimeout(r.timer);
    touches.clear(); input.releaseAllVirtual(); aimOn = false; $b('aim').classList.remove('on');
    setSprintLock(false); setStick(0, 0); stickEl.style.display = 'none'; ghost.style.display = '';
    root.querySelectorAll('.tbtn.down').forEach((b) => b.classList.remove('down'));
    if (ui.wheelOpen && !ui.wheelSticky) ui.closeWheel(getGame(), false);
  }

  function start(e) {
    if (editing) return;
    e.preventDefault();
    const g = getGame();
    for (const t of e.changedTouches) {
      const btnEl = t.target.closest?.('.tbtn');
      const rec = { x: t.clientX, y: t.clientY, ox: t.clientX, oy: t.clientY };
      if (btnEl && !btnEl.classList.contains('off') && !btnEl.classList.contains('gone')) {
        const id = btnEl.dataset.b, [, , kind, action] = TBUTTONS[id];
        rec.role = 'btn'; rec.btn = btnEl; rec.id = id; btnEl.classList.add('down');
        if (kind === 'hold') { input.press(action); rec.action = action; if (id === 'fire' || id === 'fireL') buzz(8); }
        else if (kind === 'tap') input.tap(action);
        else if (kind === 'toggle') { setAim(!aimOn); buzz(8); }
        else if (kind === 'crouch') {
          // tap = crouch / stand, hold = lay down
          rec.timer = setTimeout(() => { rec.fired = true; input.tap('prone'); buzz(25); }, 420);
        } else if (kind === 'event') input.onKey?.({ code: null, repeat: false, actions: [action] });
        else if (kind === 'wheel') { if (g && ui.openWheel(action, g, 'touch')) { rec.wheel = action; buzz(10); } }
        else if (kind === 'pause') { releaseAll(); openPause(); return; }
        if (id === 'fire' || id === 'fireL' || id === 'aim') rec.look = true; // drag these to keep turning while shooting
      } else if (t.clientX < innerWidth * 0.45 && t.clientY > innerHeight * 0.22 && ![...touches.values()].some((r) => r.role === 'stick')) {
        rec.role = 'stick';
        if (sprintLocked) setSprintLock(false);
        stickEl.style.display = 'block'; stickEl.style.left = `${t.clientX}px`; stickEl.style.top = `${t.clientY}px`;
        ghost.style.display = 'none';
        knob.style.transform = 'translate(-50%,-50%)'; lockEl.classList.remove('on');
      } else { rec.role = 'look'; rec.look = true; }
      touches.set(t.identifier, rec);
    }
  }
  function move(e) {
    if (editing) return;
    e.preventDefault();
    for (const t of e.changedTouches) {
      const r = touches.get(t.identifier); if (!r) continue;
      if (r.wheel) { if (Math.hypot(t.clientX - r.ox, t.clientY - r.oy) > 22) ui.wheelDir(t.clientX - r.ox, t.clientY - r.oy); }
      else if (r.look) {
        const k = LOOK_GAIN * profile.settings.touchSens;
        input.mx += (t.clientX - r.x) * k; input.my += (t.clientY - r.y) * k;
      }
      if (r.role === 'stick') {
        const R = STICK_R * scale;
        let dx = t.clientX - r.ox, dy = t.clientY - r.oy; const d = Math.hypot(dx, dy);
        const inLock = dy < -R * 1.45 && Math.abs(dx) < R * 0.9; // dragged up past the ring
        lockEl.classList.toggle('on', inLock); r.inLock = inLock;
        if (d > R) { dx *= R / d; dy *= R / d; }
        knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
        const m = Math.min(1, d / R);
        if (m < 0.18) setStick(0, 0); else setStick(dx / R, dy / R);
        // pushed fully forward = sprint while held
        const fw = m > 0.95 && dy / R < -0.75;
        if (fw && !r.sprint) { input.press('sprint'); r.sprint = true; } else if (!fw && r.sprint) { input.release('sprint'); r.sprint = false; }
      }
      r.x = t.clientX; r.y = t.clientY;
    }
  }
  function end(e) {
    if (editing) return;
    e.preventDefault();
    for (const t of e.changedTouches) {
      const r = touches.get(t.identifier); if (!r) continue;
      touches.delete(t.identifier);
      if (r.role === 'stick') {
        if (r.sprint) input.release('sprint');
        stickEl.style.display = 'none'; ghost.style.display = '';
        if (r.inLock) setSprintLock(true); else setStick(0, 0);
      }
      if (r.btn) r.btn.classList.remove('down');
      if (r.action) input.release(r.action);
      if (r.timer) { clearTimeout(r.timer); if (!r.fired) input.tap('crouch'); }
      if (r.wheel && ui.wheelOpen) {
        const moved = Math.hypot(r.x - r.ox, r.y - r.oy) > 22;
        if (moved && ui.wheelSel >= 0) ui.closeWheel(getGame(), true); else ui.makeWheelSticky();
      }
    }
  }
  root.addEventListener('touchstart', start, { passive: false });
  root.addEventListener('touchmove', move, { passive: false });
  root.addEventListener('touchend', end, { passive: false });
  root.addEventListener('touchcancel', end, { passive: false });

  // Tap a hotbar slot to switch to it; tap the minimap to open the big map; tap the big map to close it.
  document.getElementById('hotbar').addEventListener('touchstart', (e) => {
    const s = e.target.closest('[data-slot]'); const g = getGame();
    if (s && g?.player) { e.preventDefault(); g.selectSlot(+s.dataset.slot); buzz(8); }
  }, { passive: false });
  document.getElementById('minimap').addEventListener('touchstart', (e) => {
    if (!enabled) return; e.preventDefault(); input.onKey?.({ code: null, repeat: false, actions: ['map'] });
  }, { passive: false });
  document.getElementById('bigmap').addEventListener('click', () => { if (enabled && ui.open === 'map') ui.closePanel(input); });

  function enable() {
    if (enabled) return;
    enabled = true; input.noLock = true; input.touchActive = true; input.unlock();
    document.body.classList.add('touch');
    document.getElementById('clicktoplay').classList.add('hidden');
    layout(); if (getGame()?.player) ui.refreshInventory(getGame());
  }
  if (touchLikely()) enable();
  addEventListener('touchstart', enable, { passive: true });

  // ---------- per-frame: contextual buttons ----------
  const useBtn = $b('use'), useLbl = useBtn.querySelector('.tl'), healBadge = $b('heal').querySelector('.tbadge');
  const fireIcons = [$b('fire'), $b('fireL')].map((b) => b.querySelector('.ti'));
  let lastHeld, lastUse;
  function frame() {
    requestAnimationFrame(frame);
    if (!enabled || editing) return;
    const g = getGame();
    const want = !!g && (g.state === 'play' || g.state === 'wake') && !ui.blocksMovement() &&
      !document.getElementById('hud').classList.contains('hidden') && g.player?.alive !== false;
    if (want !== shown) { shown = want; root.classList.toggle('hidden', !want); document.body.classList.toggle('inmatch', want); if (!want) releaseAll(); }
    if (!shown) return;
    const p = g.player, it = g.interactTarget;
    root.classList.toggle('wheeling', !!ui.wheelOpen);
    root.classList.toggle('inbus', p.air === 'bus');
    // USE pops up and says what it will do
    const useTxt = it ? (it.type === 'crate' ? 'HOLD TO OPEN' : (it.label || 'USE').toUpperCase().slice(0, 24)) : '';
    if (useTxt !== lastUse) { lastUse = useTxt; useLbl.textContent = useTxt || 'USE'; useBtn.classList.toggle('gone', !it); }
    // fire button shows what you are holding; reload / throw only when they do something
    if (p.held !== lastHeld) {
      lastHeld = p.held; const ic = p.held ? ITEMS[p.held]?.icon || '✊' : '✊';
      fireIcons.forEach((e) => { e.innerHTML = ic; });
      $b('throw').classList.toggle('gone', !WEAPONS[p.held]?.throwable);
      $b('reload').classList.toggle('gone', !['pingun', 'bow', 'blowgun'].includes(p.held));
    }
    const heals = p.inventory.count('bandage') + p.inventory.count('mushroom');
    healBadge.textContent = heals || ''; $b('heal').classList.toggle('dim', !heals);
    $b('crouch').classList.toggle('on', p.stance !== 'stand');
    $b('crouch').querySelector('.tl').textContent = p.stance === 'prone' ? 'PRONE' : 'CROUCH';
    if (aimOn && (p.air || p.sprinting)) setAim(false);
  }
  requestAnimationFrame(frame);

  // ---------- layout editor ----------
  const ed = document.createElement('div');
  ed.id = 'tedit'; ed.className = 'hidden';
  ed.innerHTML = `<div class="tebar"><b>Drag buttons to move them. Tap one to resize it.</b>
    <label>Selected <input type="range" min="0.6" max="1.8" step="0.05" id="te-size"></label>
    <label>All <input type="range" min="0.7" max="1.4" step="0.05" id="te-all"></label>
    <label>Opacity <input type="range" min="0.3" max="1" step="0.05" id="te-op"></label>
    <button id="te-reset">Reset</button><button id="te-done">Done</button></div>`;
  document.body.appendChild(ed);
  let sel = null, drag = null, onDone = null;
  const sizeIn = ed.querySelector('#te-size'), allIn = ed.querySelector('#te-all'), opIn = ed.querySelector('#te-op');
  function select(id) {
    sel = id; root.querySelectorAll('.tbtn').forEach((b) => b.classList.toggle('sel', b.dataset.b === id));
    sizeIn.disabled = !id; sizeIn.value = id ? posOf(id).size || 1 : 1;
  }
  root.addEventListener('pointerdown', (e) => {
    if (!editing) return;
    const b = e.target.closest('.tbtn'); if (!b) { select(null); return; }
    e.preventDefault(); select(b.dataset.b);
    const c = center(posOf(b.dataset.b));
    drag = { id: b.dataset.b, dx: e.clientX - c.x, dy: e.clientY - c.y, pid: e.pointerId };
    root.setPointerCapture?.(e.pointerId);
  });
  root.addEventListener('pointermove', (e) => {
    if (!editing || !drag || e.pointerId !== drag.pid) return;
    const x = Math.max(10, Math.min(innerWidth - 10, e.clientX - drag.dx)), y = Math.max(10, Math.min(innerHeight - 10, e.clientY - drag.dy));
    const W = innerWidth, H = innerHeight, p = posOf(drag.id);
    // remember the position relative to the closest edge so it stays put on other screen sizes
    p.ax = x < W * 0.35 ? 'l' : x > W * 0.65 ? 'r' : 'c';
    p.ay = y < H * 0.35 ? 't' : y > H * 0.65 ? 'b' : 'c';
    p.x = Math.round((p.ax === 'l' ? x - inset.l : p.ax === 'r' ? W - inset.r - x : x - W / 2) / scale);
    p.y = Math.round((p.ay === 't' ? y - inset.t : p.ay === 'b' ? H - inset.b - y : y - H / 2) / scale);
    profile.touchLayout[drag.id] = p; layout();
  });
  const endDrag = () => { if (drag) { drag = null; saveProfile(); } };
  root.addEventListener('pointerup', endDrag); root.addEventListener('pointercancel', endDrag);
  sizeIn.oninput = () => { if (!sel) return; profile.touchLayout[sel] = { ...posOf(sel), size: +sizeIn.value }; layout(); saveProfile(); };
  allIn.oninput = () => { profile.settings.touchSize = +allIn.value; layout(); saveProfile(); };
  opIn.oninput = () => { profile.settings.touchOpacity = +opIn.value; layout(); saveProfile(); };
  ed.querySelector('#te-reset').onclick = () => { profile.touchLayout = {}; profile.settings.touchSize = 1; profile.settings.touchOpacity = 0.85; allIn.value = 1; opIn.value = 0.85; select(null); layout(); saveProfile(); };
  ed.querySelector('#te-done').onclick = () => {
    editing = false; ed.classList.add('hidden'); root.classList.remove('editing'); select(null);
    shown = false; root.classList.add('hidden'); onDone?.();
  };
  function openEditor(done) {
    onDone = done; editing = true; releaseAll(); layout();
    allIn.value = profile.settings.touchSize; opIn.value = profile.settings.touchOpacity; select(null);
    root.classList.remove('hidden'); root.classList.add('editing'); ed.classList.remove('hidden');
  }

  layout();
  return { get enabled() { return enabled; }, layout, openEditor };
}
