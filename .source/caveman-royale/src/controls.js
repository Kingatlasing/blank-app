// Rebindable controls. Every game action has up to two keys or mouse buttons. The game asks the Input object about
// actions ("jump", "fire") instead of raw keys, so changing a binding in Settings changes it everywhere at once.

// [id, label, group, default bindings]
export const ACTIONS = [
  ['forward', 'Move forward', 'Movement', ['KeyW', 'ArrowUp']],
  ['back', 'Move back', 'Movement', ['KeyS', 'ArrowDown']],
  ['left', 'Move left', 'Movement', ['KeyA', 'ArrowLeft']],
  ['right', 'Move right', 'Movement', ['KeyD', 'ArrowRight']],
  ['jump', 'Jump / drop / glider', 'Movement', ['Space']],
  ['sprint', 'Sprint', 'Movement', ['ShiftLeft']],
  ['crouch', 'Crouch', 'Movement', ['KeyC', 'ControlLeft']],
  ['prone', 'Lay down (prone)', 'Movement', ['KeyZ']],
  ['fire', 'Attack / shoot / harvest', 'Combat', ['Mouse0']],
  ['aim', 'Aim in', 'Combat', ['Mouse2']],
  ['reload', 'Reload', 'Combat', ['KeyR']],
  ['throw', 'Throw rock or spear', 'Combat', ['KeyG']],
  ['heal', 'Quick heal', 'Combat', ['KeyH']],
  ['lastWeapon', 'Swap to last item', 'Combat', ['KeyX']],
  ['interact', 'Pick up / loot / open crate', 'Items', ['KeyE', 'KeyF']],
  ['weaponWheel', 'Weapon wheel (hold)', 'Items', ['KeyQ']],
  ['craftWheel', 'Quick craft wheel (hold)', 'Items', ['KeyB']],
  ['bag', 'Bag & crafting', 'Items', ['Tab', 'KeyI']],
  ['slot1', 'Hotbar slot 1', 'Items', ['Digit1']],
  ['slot2', 'Hotbar slot 2', 'Items', ['Digit2']],
  ['slot3', 'Hotbar slot 3', 'Items', ['Digit3']],
  ['slot4', 'Hotbar slot 4', 'Items', ['Digit4']],
  ['slot5', 'Hotbar slot 5', 'Items', ['Digit5']],
  ['slot6', 'Hotbar slot 6', 'Items', ['Digit6']],
  ['map', 'Map', 'Other', ['KeyM']],
  ['view', 'First / third person', 'Other', ['KeyV']],
];

export const DEFAULT_BINDS = Object.fromEntries(ACTIONS.map(([id, , , keys]) => [id, [...keys]]));
export const ACTION_LABEL = Object.fromEntries(ACTIONS.map(([id, label]) => [id, label]));

// Make sure a saved binding table has every action (new actions get their defaults).
export function normalizeBinds(saved) {
  const out = {};
  for (const [id, , , keys] of ACTIONS) {
    const s = saved?.[id];
    out[id] = Array.isArray(s) ? [s[0] || null, s[1] || null] : [keys[0] || null, keys[1] || null];
  }
  return out;
}

const NAMES = {
  Mouse0: 'Left Click', Mouse1: 'Middle Click', Mouse2: 'Right Click', Mouse3: 'Mouse 4', Mouse4: 'Mouse 5',
  Space: 'Space', ShiftLeft: 'L-Shift', ShiftRight: 'R-Shift', ControlLeft: 'L-Ctrl', ControlRight: 'R-Ctrl',
  AltLeft: 'L-Alt', AltRight: 'R-Alt', Tab: 'Tab', CapsLock: 'Caps', Enter: 'Enter', Backquote: '`',
  ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Minus: '-', Equal: '=', BracketLeft: '[',
  BracketRight: ']', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Backslash: '\\',
};
export function keyName(code) {
  if (!code) return '—';
  if (NAMES[code]) return NAMES[code];
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return 'Num ' + code.slice(6);
  return code;
}
// Short form for small HUD badges.
export function keyShort(code) {
  return { Mouse0: 'LMB', Mouse1: 'MMB', Mouse2: 'RMB', Mouse3: 'M4', Mouse4: 'M5', ShiftLeft: 'Shift', ControlLeft: 'Ctrl', Space: 'Spc' }[code] || keyName(code);
}
