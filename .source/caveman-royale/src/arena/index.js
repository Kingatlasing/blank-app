// Entry point for the Colosseum: gladiator choice, asset loading, then the day of games.
// main.js only needs openColosseum() and to update/render the returned arena while it is open.
import './arena.css';
import { CLASSES, CLASS_IDS, DIFFICULTY, SPECIALS, WEAPONS, SHIELDS, KITS } from './classes.js';
import { loadArenaAssets } from './arenaAssets.js';
import { Arena } from './arena.js';
import { profile, saveProfile } from '../save.js';
import { touchLikely } from '../touch.js';

export function openColosseum({ renderer, input, onStart, onExit }) {
  const prefs = { cls: 'murmillo', difficulty: 'veteranus', firstPerson: false, mode: 'day', kit: 'class', ...(profile.arenaPrefs || {}) };
  const el = document.createElement('div');
  el.id = 'arena-select';
  const stat = (c) => {
    const w = WEAPONS[c.weapon], s = c.shield ? SHIELDS[c.shield].name : c.offhand ? 'second ' + WEAPONS[c.offhand].name.toLowerCase() : 'no shield';
    return `${w.name} · ${s} · ${c.hp} health · speed ${Math.round(c.speed * 100)}%`;
  };
  el.innerHTML = `<div class="box">
    <h1>THE COLOSSEUM</h1>
    <div class="sub">A full day of games: the morning hunt, the midday condemned, a battle (sometimes on water) and the afternoon duels. Points and standings after every event.</div>
    <div class="cards">${CLASS_IDS.map((id) => `<div class="card${id === prefs.cls ? ' on' : ''}" data-c="${id}"><h3>${CLASSES[id].name}</h3><p>${CLASSES[id].blurb}</p><small>${stat(CLASSES[id])}</small><small>E: ${SPECIALS[CLASSES[id].special]}</small></div>`).join('')}</div>
    <div class="opts">
      <label>Mode <select class="mode"><option value="day">Full day of games</option><option value="tournament"${prefs.mode === 'tournament' ? ' selected' : ''}>Tournament (1 v 1 bracket)</option></select></label>
      <label>Kit <select class="kit">${Object.entries(KITS).map(([k, d]) => `<option value="${k}"${k === prefs.kit ? ' selected' : ''}>${d.name}</option>`).join('')}</select></label>
      <label>Difficulty <select class="diff">${Object.entries(DIFFICULTY).map(([k, d]) => `<option value="${k}"${k === prefs.difficulty ? ' selected' : ''}>${d.name}</option>`).join('')}</select></label>
      <label>Camera <select class="cam"><option value="3">Third person</option><option value="1"${prefs.firstPerson ? ' selected' : ''}>First person</option></select></label>
      <label>Crowd <select class="crowd"><option value="1">Packed</option><option value="0.6"${touchLikely() ? '' : ' selected'}>Busy</option><option value="0.3"${touchLikely() ? ' selected' : ''}>Light (faster)</option></select></label>
    </div>
    <button class="go">ENTER THE ARENA</button>
    <div class="load"></div>
    <button class="back">Back to camp</button>
  </div>`;
  document.body.appendChild(el);
  let cls = prefs.cls;
  el.querySelectorAll('.card').forEach((c) => c.addEventListener('click', () => { cls = c.dataset.c; el.querySelectorAll('.card').forEach((x) => x.classList.toggle('on', x === c)); }));
  el.querySelector('.back').addEventListener('click', () => { el.remove(); onExit?.(); });
  el.querySelector('.go').addEventListener('click', async () => {
    const mode = el.querySelector('.mode').value, kit = el.querySelector('.kit').value, difficulty = el.querySelector('.diff').value, firstPerson = el.querySelector('.cam').value === '1', quality = +el.querySelector('.crowd').value;
    profile.arenaPrefs = { cls, difficulty, firstPerson, mode, kit }; saveProfile();
    el.querySelector('.go').disabled = true;
    const load = el.querySelector('.load');
    await loadArenaAssets((p) => { load.textContent = `Building the amphitheatre... ${Math.round(p * 100)}%`; });
    load.textContent = 'Seating the crowd...';
    await new Promise((r) => setTimeout(r, 30));
    start({ cls, kit, mode, difficulty, firstPerson, quality });
    el.remove();
  });

  let arena = null, keyHandler = null, lockHandler = null;
  function start(opts) {
    arena = new Arena(renderer, input, {
      ...opts,
      onExit: () => close(),
      onAgain: () => { const o = arena.opts; cleanup(); start(o); },
    });
    keyHandler = (e) => {
      if (!arena) return;
      if (e.code === 'Escape') { if (arena.state === 'paused') arena.pause(false); else if (arena.state !== 'cutscene') arena.pause(true); }
    };
    addEventListener('keydown', keyHandler);
    lockHandler = () => { if (arena && !document.pointerLockElement && arena.state === 'fight' && !input.noLock) arena.pause(true); };
    document.addEventListener('pointerlockchange', lockHandler);
    onStart?.(arena);
  }
  function cleanup() {
    removeEventListener('keydown', keyHandler); document.removeEventListener('pointerlockchange', lockHandler);
    arena?.dispose(); arena = null; input.unlock?.();
  }
  function close() { cleanup(); onStart?.(null); onExit?.(); }
}
