// Map maker: start from a land type, then paint water and place forests, gold, stone, berries, shrines and relics.
// The plan view is a flat map drawing (like the minimap), not game art. Maps save on this device, and can be shared once online saving is on.
import { makeMap, BIOMES } from './mapgen.js';
import { MAP } from './data.js';
import { onlineReady, shareMap, listMaps, getMap, playedMap } from './onlinedata.js';

const KEY = 'mythfall.mymaps';
const TOOLS = [['deep', '🌊', 'Deep water'], ['shallow', '💧', 'Shallow water'], ['land', '🟫', 'Land'], ['forest', '🌲', 'Forest'], ['gold', '🪙', 'Gold mine'], ['stone', '🪨', 'Stone'], ['berries', '🫐', 'Berries'], ['shrine', '⛩', 'Shrine'], ['relic', '📦', 'Relic'], ['erase', '🧽', 'Erase']];
const BRUSH = new Set(['deep', 'shallow', 'land', 'forest', 'erase']);
export const myMaps = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const saveMaps = (l) => { try { localStorage.setItem(KEY, JSON.stringify(l.slice(0, 30))); return true; } catch { return false; } };

export function mapMaker(root, { onPlay, onBack, toast, start }) {
  const S = start ? JSON.parse(JSON.stringify(start)) : { id: null, name: 'My map', biome: 'meadow', water: 'lakes', seed: (Date.now() % 90000) + 1, edits: [], mirror: true };
  S.mirror ??= true; let tool = 'forest', groups = [], M = null;
  const rebuild = () => { M = makeMap(MAP.W, MAP.H, { seed: S.seed, biome: S.biome, water: S.water, edits: S.edits }); draw(); };
  root.innerHTML = `<div class="mm"><div class="row mmTop"><button class="btn small" id="mmBack">← Back</button><input id="mmName" maxlength="40" value="${S.name.replace(/"/g, '')}"><button class="btn small" id="mmMine">📂 My maps</button><button class="btn small" id="mmShared">🌐 Shared</button></div>
    <div class="seg mmLand">${Object.entries(BIOMES).map(([k, b]) => `<button data-b="${k}" class="${S.biome === k ? 'on' : ''}">${b.name}</button>`).join('')}</div>
    <div class="seg mmWater">${['none', 'river', 'lakes', 'both'].map(k => `<button data-w="${k}" class="${S.water === k ? 'on' : ''}">${{ none: 'No water', river: 'River', lakes: 'Lakes', both: 'River and lakes' }[k]}</button>`).join('')}<button id="mmNew">🎲 New layout</button></div>
    <canvas id="mmC" width="900" height="540"></canvas>
    <div class="seg mmTools">${TOOLS.map(([k, i, n]) => `<button data-t="${k}" class="${tool === k ? 'on' : ''}">${i} ${n}</button>`).join('')}</div>
    <div class="row"><button class="btn small ${S.mirror ? 'gold' : ''}" id="mmMirror">⇄ Mirror for fairness: ${S.mirror ? 'on' : 'off'}</button><button class="btn small" id="mmUndo">↶ Undo</button><button class="btn small" id="mmClear">Clear changes</button></div>
    <div class="row"><button class="btn small" id="mmSave">💾 Save</button><button class="btn small" id="mmShare">🌐 Share</button><button class="btn gold" id="mmPlay">▶ Play this map</button></div>
    <p class="tag" id="mmTip">Pick a tool, then tap or drag on the map. Your town sits on the left, the rival's on the right. With Mirror on, every change is copied to the other side so the map stays fair.</p></div>`;
  const cv = root.querySelector('#mmC'), cx = cv.getContext('2d');
  function draw() {
    if (!M || !cx.fillRect) return; const sx = cv.width / M.W, sz = cv.height / M.H;
    for (let z = 0; z < M.H; z++) for (let x = 0; x < M.W; x++) { const w = M.wet[z * M.W + x]; cx.fillStyle = w === 2 ? '#2b5878' : w === 1 ? '#5b95b8' : w === 3 ? '#7a6e60' : (M.ht?.[z * M.W + x] || 0) > 1.2 ? '#7f9a5a' : '#6f8f4a'; cx.fillRect(x * sx, z * sz, sx + 0.5, sz + 0.5); }
    const dot = (o, c, r) => { cx.fillStyle = c; cx.beginPath(); cx.arc(o.x * sx, o.z * sz, r, 0, 7); cx.fill(); };
    for (const g of M.groves) dot(g, '#2f5a24', 2.6); for (const b of M.berries) dot(b, '#b03a5a', 4); for (const q of M.quarries) dot(q, '#a8a8a8', 6); for (const m of M.mines) dot(m, '#f0c030', 6);
    for (const s of M.shrines) { cx.fillStyle = '#ffd23a'; cx.beginPath(); cx.moveTo(s.x * sx, s.z * sz - 8); cx.lineTo(s.x * sx + 8, s.z * sz); cx.lineTo(s.x * sx, s.z * sz + 8); cx.lineTo(s.x * sx - 8, s.z * sz); cx.closePath(); cx.fill(); }
    for (const r of M.relics || []) { cx.fillStyle = '#bfe7ff'; cx.fillRect(r.x * sx - 4, r.z * sz - 4, 8, 8); }
    (M.homes || []).forEach((h, i) => { dot(h, i === 0 ? '#3a8cff' : '#ff4a3a', 11); cx.fillStyle = '#fff'; cx.font = 'bold 12px system-ui'; cx.textAlign = 'center'; cx.fillText(i === 0 ? 'You' : 'Rival', h.x * sx, h.z * sz + 4); });
  }
  const at = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) / (r.width || 1) * MAP.W, z: (e.clientY - r.top) / (r.height || 1) * MAP.H }; };
  let painting = null, last = null;
  cv.onpointerdown = (e) => { e.preventDefault(); cv.setPointerCapture?.(e.pointerId); const p = at(e); painting = []; groups.push(painting); add(p); last = p; };
  cv.onpointermove = (e) => { if (!painting || !BRUSH.has(tool)) return; const p = at(e); if (Math.hypot(p.x - last.x, p.z - last.z) < (tool === 'forest' ? 3 : 1.4)) return; add(p); last = p; };
  const end = () => { if (painting) { if (!painting.length) groups.pop(); painting = null; rebuild(); } }; cv.onpointerup = end; cv.onpointercancel = end; cv.onlostpointercapture = end;
  function add(p) { const e = { t: tool, x: +p.x.toFixed(1), z: +p.z.toFixed(1), mirror: S.mirror }; if (BRUSH.has(tool) && tool !== 'forest') e.r = 2.2; S.edits.push(e); painting.push(e); if (!BRUSH.has(tool)) { painting = null; rebuild(); } else if (S.edits.length % 4 === 0) rebuild(); }
  const pick = (sel, attr, set) => root.querySelectorAll(sel).forEach(b => b.onclick = () => { set(b.dataset[attr]); root.querySelectorAll(sel).forEach(o => o.classList.toggle('on', o === b)); });
  pick('.mmLand [data-b]', 'b', v => { S.biome = v; rebuild(); }); pick('.mmWater [data-w]', 'w', v => { S.water = v; rebuild(); }); pick('.mmTools [data-t]', 't', v => { tool = v; });
  root.querySelector('#mmNew').onclick = () => { S.seed = (S.seed * 7 + 1234) % 90000 + 1; rebuild(); };
  root.querySelector('#mmMirror').onclick = (ev) => { S.mirror = !S.mirror; ev.target.textContent = '⇄ Mirror for fairness: ' + (S.mirror ? 'on' : 'off'); ev.target.classList.toggle('gold', S.mirror); };
  root.querySelector('#mmUndo').onclick = () => { const g = groups.pop(); if (g) S.edits.splice(S.edits.length - g.length, g.length); else S.edits.pop(); rebuild(); };
  root.querySelector('#mmClear').onclick = () => { S.edits = []; groups = []; rebuild(); };
  const nameNow = () => (root.querySelector('#mmName').value || 'My map').slice(0, 40);
  root.querySelector('#mmSave').onclick = () => { S.name = nameNow(); const l = myMaps(); if (!S.id) S.id = 'm' + Date.now(); const i = l.findIndex(m => m.id === S.id); if (i >= 0) l[i] = S; else l.unshift(S); toast(saveMaps(l) ? 'Saved on this device.' : 'This device is out of room for maps.'); };
  root.querySelector('#mmPlay').onclick = () => { S.name = nameNow(); onPlay({ seed: S.seed, biome: S.biome, water: S.water, edits: S.edits, name: S.name, shared: S.shared }); };
  root.querySelector('#mmShare').onclick = async () => { if (!onlineReady()) return toast('Sharing maps needs online saving, which isn\'t set up yet.'); S.name = nameNow(); try { await shareMap('mythfall', S.name, { seed: S.seed, biome: S.biome, water: S.water, edits: S.edits }); toast('Shared! Others can find it under 🌐 Shared.'); } catch (e) { toast('Could not share: ' + e.message); } };
  root.querySelector('#mmBack').onclick = onBack;
  root.querySelector('#mmMine').onclick = () => { const l = myMaps(); listScreen(root, l.length ? l.map(m => [m.id, m.name, BIOMES[m.biome]?.name || m.biome]) : null, 'My maps', (id) => mapMaker(root, { onPlay, onBack, toast, start: myMaps().find(m => m.id === id) }), () => mapMaker(root, { onPlay, onBack, toast, start: S }), 'You have no saved maps yet.'); };
  root.querySelector('#mmShared').onclick = async () => { if (!onlineReady()) return toast('Shared maps need online saving, which isn\'t set up yet.'); try { const l = await listMaps('mythfall'); listScreen(root, l.map(m => [m.id, m.name, `${m.players?.name || 'Someone'} · ${m.plays} plays`]), 'Shared maps', async (id) => { const m = await getMap(id); if (!m) return toast('That map is gone.'); playedMap(id); mapMaker(root, { onPlay, onBack, toast, start: { ...m.data, name: m.name, id: null, shared: id } }); }, () => mapMaker(root, { onPlay, onBack, toast, start: S }), 'No shared maps yet.'); } catch (e) { toast('Could not load shared maps: ' + e.message); } };
  rebuild();
}
function listScreen(root, rows, title, open, back, empty) {
  root.innerHTML = `<div class="mm"><div class="row"><button class="btn small" id="lsBack">← Back</button><h3 style="margin:0">${title}</h3></div>${rows ? rows.map(([id, n, sub]) => `<button class="btn" data-id="${id}">${String(n).replace(/</g, '')}<small>${String(sub).replace(/</g, '')}</small></button>`).join('') : `<p class="tag">${empty}</p>`}</div>`;
  root.querySelector('#lsBack').onclick = back; root.querySelectorAll('[data-id]').forEach(b => b.onclick = () => open(b.dataset.id));
}
