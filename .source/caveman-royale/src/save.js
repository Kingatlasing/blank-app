import { normalizeBinds } from './controls.js';
// Persistent player profile: currency, owned and equipped skins, settings, stats.
const KEY = 'caveman-royale-profile-v1';
const DEFAULT = {
  shells: 0,
  owned: { character: ['default'], weapon: ['default'] },
  equipped: { character: 'default', weapon: 'default' },
  settings: { sensitivity: 1.0, fov: 75, volume: 0.7, invertY: false, shadows: true, renderScale: 1.0, showFps: false, camera: 'third', cutscenes: true, island: 'random',
    adsSens: 0.6, aimMode: 'hold', sprintMode: 'hold', crouchMode: 'toggle', scrollSlots: true, invertScroll: false,
    touchSens: 1.0, touchAdsSens: 0.7, touchSize: 1.0, touchOpacity: 0.85, leftFire: true, haptics: true },
  binds: null, // filled from DEFAULT_BINDS (controls.js)
  touchLayout: {}, // button id -> { ax, x, ay, y, size } from the touch layout editor
  stats: { matches: 0, wins: 0, kills: 0, bestPlace: 30 },
};
export const profile = load();
function load() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY));
    // older saves had a first-person checkbox
    if (p && p.settings && p.settings.camera == null && p.settings.startFirstPerson) p.settings.camera = 'first';
    if (p) return { ...DEFAULT, ...p, settings: { ...DEFAULT.settings, ...p.settings }, stats: { ...DEFAULT.stats, ...p.stats }, binds: normalizeBinds(p.binds), touchLayout: p.touchLayout || {} };
  } catch (e) { /* ignore */ }
  const d = structuredClone(DEFAULT); d.binds = normalizeBinds(null); return d;
}
export function saveProfile() { localStorage.setItem(KEY, JSON.stringify(profile)); }
