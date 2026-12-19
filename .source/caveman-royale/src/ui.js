// DOM user interface: HUD, inventory & crafting, weapon wheel, map, menus.
import { ITEMS, RECIPES, WEAPONS, SKINS, MATCH, AMMO, STATUS } from './config.js';
import { BIOMES, BIOME_IDS } from './biomes.js';
import { HOTBAR, BAG } from './inventory.js';
import { profile, saveProfile } from './save.js';
import { fmt } from './game.js';
import * as audio from './audio.js';

import { keyShort, keyName, ACTIONS, ACTION_LABEL } from './controls.js';
const $ = (id) => document.getElementById(id);

export class UI {
  constructor() {
    this.open = null; // 'inv' | 'map' | 'pause' | 'results' | 'settings' | 'howto'
    this.wheelOpen = false; this.toastTimers = [];
    this.selSlot = null;
  }

  isBlocking() { return !!this.open; }
  // Only real menus stop you moving. The bag, map and wheels are see-through so you can keep running.
  blocksMovement() { return this.open === 'pause' || this.open === 'settings' || this.open === 'howto' || this.open === 'results'; }
  keyFor(a) { if (document.body.classList.contains('touch')) return a === 'interact' ? 'USE' : ''; return keyShort(profile.binds[a]?.[0] || profile.binds[a]?.[1]); }

  // ---------- screens ----------
  show(id) { for (const s of ['loading', 'menu', 'locker', 'howto', 'settings', 'credits', 'inv', 'loot', 'bigmap', 'pause', 'results']) $(s).classList.toggle('hidden', s !== id); }
  hideAllPanels() { for (const s of ['locker', 'howto', 'settings', 'credits', 'inv', 'loot', 'bigmap', 'pause', 'results']) $(s).classList.add('hidden'); }
  showHUD(on) { $('hud').classList.toggle('hidden', !on); if (!on) $('death').classList.add('hidden'); }
  setLoading(p, txt) { $('loadfill').style.width = `${Math.round(p * 100)}%`; if (txt) $('loadtxt').textContent = txt; }

  refreshMenu() {
    document.querySelectorAll('#shells, .shells').forEach((e) => { e.textContent = profile.shells; });
    const s = profile.stats;
    this.renderIslands();
    $('menustats').innerHTML = `Matches: <b>${s.matches}</b><br>Wins: <b>${s.wins}</b><br>Eliminations: <b>${s.kills}</b><br>Best place: <b>${s.matches ? '#' + s.bestPlace : '-'}</b>`;
  }

  // island picker on the main menu
  renderIslands() {
    const el = $('islands'); if (!el) return;
    const cur = profile.settings.island || 'random';
    const opts = [['random', { short: 'Random', icon: '🎲', tag: 'A different island every match.' }], ...BIOME_IDS.map((id) => [id, BIOMES[id]])];
    el.innerHTML = opts.map(([id, b]) => `<button class="isl${id === cur ? ' on' : ''}" data-isl="${id}" title="${b.tag}"><span>${b.icon}</span>${b.short}</button>`).join('');
    const sel = opts.find(([id]) => id === cur)?.[1];
    $('isltag').textContent = sel ? sel.tag : '';
    el.querySelectorAll('[data-isl]').forEach((b) => b.onclick = () => { profile.settings.island = b.dataset.isl; saveProfile(); audio.play('ui', { volume: 0.5 }); this.renderIslands(); this.onIsland?.(b.dataset.isl); });
  }

  // ---------- cutscene letterbox ----------
  cinema(on) { document.body.classList.toggle('cinema', on); if (!on) this.cinemaText('', ''); }
  cinemaText(title, text) {
    const el = $('cinecap'); el.innerHTML = `${title ? `<b>${title}</b>` : ''}${text ? `<span>${text}</span>` : ''}`;
    el.classList.remove('show'); void el.offsetWidth; if (title || text) el.classList.add('show');
  }

  refreshLocker() {
    this.refreshMenu();
    for (const type of ['character', 'weapon']) {
      const el = $('skins-' + type); el.innerHTML = '';
      for (const sk of SKINS[type]) {
        const owned = profile.owned[type].includes(sk.id), eq = profile.equipped[type] === sk.id;
        const col = type === 'character' ? sk.main : sk.tint;
        const d = document.createElement('div'); d.className = 'skin' + (eq ? ' equipped' : '');
        const bg = col == null ? 'linear-gradient(135deg,#cc6a10,#5a2d8a)' : `linear-gradient(135deg, #${col.toString(16).padStart(6, '0')}, #${(type === 'character' && sk.joints != null ? sk.joints : col).toString(16).padStart(6, '0')})`;
        d.innerHTML = `<div class="swatch" style="background:${bg}">${type === 'character' ? '🧍' : '🪓'}</div><b>${sk.name}</b><div class="muted">${owned ? (eq ? 'Equipped' : 'Owned') : '🐚 ' + sk.price}</div>`;
        const b = document.createElement('button');
        if (eq) { b.textContent = 'Equipped'; b.disabled = true; }
        else if (owned) { b.textContent = 'Equip'; b.onclick = () => { profile.equipped[type] = sk.id; saveProfile(); audio.play('ui'); this.refreshLocker(); }; }
        else {
          b.textContent = `Buy 🐚 ${sk.price}`; b.disabled = profile.shells < sk.price;
          b.onclick = () => { if (profile.shells < sk.price) return; profile.shells -= sk.price; profile.owned[type].push(sk.id); profile.equipped[type] = sk.id; saveProfile(); audio.play('coin'); this.refreshLocker(); };
        }
        d.appendChild(b); el.appendChild(d);
      }
    }
  }

  // ---------- HUD ----------
  updateHUD(g, dt) {
    const p = g.player;
    $('alive').textContent = g.aliveCount(); $('kills').textContent = p.kills;
    $('zonelbl').textContent = g.zone.label || '';
    if (g.wind) { // wind arrow relative to where you're looking
      const ws = Math.hypot(g.wind.x, g.wind.z), y = g.camYaw;
      const ang = Math.atan2(g.wind.x * Math.cos(y) - g.wind.z * Math.sin(y), -g.wind.x * Math.sin(y) - g.wind.z * Math.cos(y));
      this.set('windarrow', 'transform', `rotate(${ang.toFixed(2)}rad)`); this.set('windtxt', 'text', `${ws.toFixed(1)} m/s`);
    }
    const maxA = p.armorId ? ITEMS[p.armorId].armor : 0;
    $('armorrow').style.display = p.armor > 0 ? 'flex' : 'none';
    if (p.armor > 0) { $('arfill').style.width = (p.armor / maxA * 100).toFixed(1) + '%'; $('artxt').textContent = Math.ceil(p.armor); }
    const hp = Math.max(0, p.hp);
    $('hptxt').textContent = Math.ceil(hp);
    $('hpfill').style.background = hp < 30 ? 'linear-gradient(90deg,#d9412b,#ff7a5a)' : '';
    $('hpfill').style.width = (hp / p.maxHp * 100).toFixed(1) + '%';
    $('stfill').style.width = (p.stamina ?? 100) + '%';
    $('vignette').style.boxShadow = `inset 0 0 160px rgba(200,0,0,${hp < 50 ? (0.6 - hp / 85) : 0})`;
    this.updateStatus(g, p);
    const fx = $('gasfx'); fx.style.opacity = p.alive && (p.inGas || p.inLava) ? 1 : 0; fx.classList.toggle('lava', !!p.inLava);
    // prompt
    const it = g.interactTarget;
    $('prompt').innerHTML = it && p.alive && !this.open ? `<b>${this.keyFor('interact')}</b>${it.label}${it.type === 'crate' && p.crateHold ? ` ${Math.round(p.crateHold / 1.5 * 100)}%` : ''}` : '';
    // crosshair & sights
    const w = p.weapon(), aiming = p.aiming && p.alive;
    let sight = '';
    if (aiming) sight = p.held === 'bow' || p.held === 'blowgun' ? 'bow' : p.held === 'pingun' ? 'pingun' : (w.throwable ? 'throw' : 'melee');
    $('sight').className = sight; $('sight').classList.toggle('hidden', !sight);
    $('crosshair').style.display = sight === 'bow' || sight === 'pingun' ? 'none' : '';
    const spread = w.ranged ? (aiming ? 14 : 40) : 26;
    const ring = document.querySelector('#crosshair .ring'); ring.style.width = ring.style.height = spread + 'px';
    // ammo
    let ammo = '';
    if (p.held === 'pingun') ammo = `${p.mag.pingun} / ${p.inventory.count('pin')}<small>${p.reloading > 0 ? 'Reloading...' : 'Flint pins' + (this.keyFor('reload') ? ' · ' + this.keyFor('reload') + ' reload' : '')}</small>`;
    else if (p.held === 'bow' || p.held === 'blowgun') {
      const a = g.ammoFor(p, p.held), multi = AMMO[p.held].filter((x) => p.inventory.has(x)).length > 1;
      ammo = `${p.inventory.count(a)}<small>${ITEMS[a].name}s${multi ? ' · ' + (this.keyFor('reload') || 'RELOAD') + ' switch' : ''}${aiming && p.held === 'bow' ? ' · draw ' + Math.round(Math.min(1, (p.aimTime || 0) / 0.6) * 100) + '%' : ''}</small>`;
    }
    else if (p.held === 'campfire') ammo = `${p.inventory.count('campfire')}<small>Click to set the fire down</small>`;
    else if (p.held === 'rock' || p.held === 'spear' || p.held === 'firespear') ammo = `${p.inventory.count(p.held)}<small>${this.keyFor('throw') ? (aiming ? 'Click to throw' : 'Aim to throw · ' + this.keyFor('throw')) : 'Tap THROW'}</small>`;
    $('ammo').innerHTML = ammo;
    if (profile.settings.showFps) { this.fpsAcc = (this.fpsAcc || 0) * 0.95 + (1 / Math.max(dt, 1e-3)) * 0.05; $('fps').textContent = Math.round(this.fpsAcc) + ' fps'; } else $('fps').textContent = '';
    // maps are canvas redraws: ~12 times a second is plenty
    this.mapT = (this.mapT || 0) - dt;
    if (this.mapT <= 0) { this.mapT = 0.08; this.drawMinimap(g); if (this.open === 'map') this.drawBigMap(g); }
    if (this.wheelOpen) this.updateWheel();
  }
  updateStatus(g, p) {
    const B = g.biome, chips = [];
    if (p.bleed) chips.push(p.bleed.out ? `<div class="chip bad pulse">🩸 BLEEDING OUT · bandage (${this.keyFor('heal') || 'HEAL'})</div>` : `<div class="chip bad">🩸 Bleeding · ${fmt(p.bleed.timer)}</div>`);
    if (p.burning > 0) chips.push('<div class="chip fire">🔥 On fire</div>');
    if (p.poisoned > 0) chips.push(`<div class="chip pois">☠️ Poisoned ${Math.ceil(p.poisoned)}s</div>`);
    if (p.stunned > 0) chips.push('<div class="chip">💫 Dazed</div>');
    if (p.nearFire && B.cold) chips.push('<div class="chip warm">🔥 Warming up</div>');
    if (B.hot && p.alive) chips.push(p.inWater ? '<div class="chip cool">💦 Cooling off</div>' : p.shaded ? '<div class="chip cool">🌴 In the shade</div>' : `<div class="chip sun">☀️ Baking in the sun${p.worn.head === 'sunhat' ? ' (hat on)' : ' · find shade or a sun hat'}</div>`);
    const worn = Object.values(p.worn || {}); if (worn.length) chips.push(`<div class="chip">${worn.map((id) => ITEMS[id].icon).join(' ')}</div>`);
    const html = chips.join('');
    if (html !== this._chips) { this._chips = html; $('status').innerHTML = html; }
    const showW = !!B.cold, showT = !!B.thirst || p.thirst < 60;
    this.set('warmrow', 'display', showW ? 'flex' : 'none'); this.set('thirstrow', 'display', showT ? 'flex' : 'none');
    if (showW) { this.set('warmfill', 'width', p.warmth.toFixed(0) + '%'); this.set('warmfill', 'background', p.warmth < 25 ? '#9fd3ff' : ''); }
    if (showT) this.set('thirstfill', 'width', p.thirst.toFixed(0) + '%');
    document.body.classList.toggle('freezing', !!B.cold && p.warmth < 20 && p.alive);
  }
  set(id, prop, val) { // write to the DOM only when the value changes
    const k = id + '.' + prop; this._dom ||= new Map();
    if (this._dom.get(k) === val) return; this._dom.set(k, val);
    const el = $(id); if (prop === 'text') el.textContent = val; else el.style[prop] = val;
  }

  wakeIntro(secs) {
    const w = $('wake'); w.classList.remove('hidden'); w.classList.remove('go');
    const lines = ['...', 'Your head is pounding.', 'Somewhere above, a crowd is roaring.', 'Thirty of you were dumped on this island.<br><b>Only one walks off it.</b>'];
    const el = $('waketxt'); el.innerHTML = '';
    lines.forEach((l, i) => setTimeout(() => { el.innerHTML = l; }, (i / lines.length) * secs * 900));
    void w.offsetWidth; w.classList.add('go'); w.style.animationDuration = secs + 's';
    document.getElementById('c').classList.add('dazed');
    setTimeout(() => { w.classList.add('hidden'); document.getElementById('c').classList.remove('dazed'); }, secs * 1000);
  }
  setCraftProgress(k, name, queued = 0) {
    if (k <= 0) { this.set('craftbar', 'display', 'none'); return; }
    this.set('craftbar', 'display', 'block'); this.set('craftfill', 'width', Math.min(100, k * 100).toFixed(1) + '%');
    this.set('crafttxt', 'text', `Crafting ${name}${queued ? ` (+${queued} queued)` : ''}`);
  }

  announce(text, secs = 3) {
    const a = $('announce'); a.textContent = text; a.style.opacity = 1;
    clearTimeout(this.annT); this.annT = setTimeout(() => { a.style.opacity = 0; }, secs * 1000);
  }
  toast(text, secs = 2.5) {
    const t = $('toasts'); const d = document.createElement('div'); d.textContent = text; t.appendChild(d);
    while (t.children.length > 3) t.firstChild.remove();
    setTimeout(() => d.remove(), secs * 1000);
  }
  popup(text) { const d = document.createElement('div'); d.textContent = text; $('popups').appendChild(d); setTimeout(() => d.remove(), 1200); }
  feed(text, me) {
    const f = $('feed'); const d = document.createElement('div'); d.textContent = text; if (me) d.className = 'me';
    f.prepend(d); while (f.children.length > 6) f.lastChild.remove(); setTimeout(() => d.remove(), 9000);
  }
  hitmarker(head, amount) {
    if (profile.settings.haptics && document.body.classList.contains('touch')) navigator.vibrate?.(head ? 30 : 15);
    const h = $('hitmarker'); h.className = head ? 'head' : ''; h.style.opacity = 1; clearTimeout(this.hmT); this.hmT = setTimeout(() => { h.style.opacity = 0; }, 160);
    const n = $('dmgnum'); n.textContent = amount; n.style.color = head ? '#ffcf2e' : '#fff'; n.style.opacity = 1; clearTimeout(this.dnT); this.dnT = setTimeout(() => { n.style.opacity = 0; }, 500);
  }
  damageFlash(fromPos, camYaw, myPos) {
    if (!fromPos) return;
    const ang = Math.atan2(-(fromPos.x - myPos.x), -(fromPos.z - myPos.z)) - camYaw;
    const d = document.createElement('div'); d.style.transform = `rotate(${-ang}rad)`; $('dmgdir').appendChild(d); setTimeout(() => d.remove(), 1000);
  }
  setUseProgress(k, name) {
    const u = $('use'); if (k <= 0) { u.style.display = 'none'; return; }
    u.style.display = 'block'; $('usefill').style.width = Math.min(100, k * 100) + '%'; $('usetxt').textContent = `Using ${name}...`;
  }

  // ---------- hotbar & inventory ----------
  slotHTML(s, i, active) {
    if (!s) return `<div class="slot${active ? ' active' : ''}" data-slot="${i}">${i < HOTBAR ? `<span class="k">${this.slotKey(i)}</span>` : ''}</div>`;
    const d = ITEMS[s.id];
    let extra = '';
    if (d.dur && s.dur != null) { const k = Math.max(0, s.dur / d.dur); extra = `<span class="dur" style="width:${(k * 84).toFixed(0)}%;background:${k > 0.5 ? '#7fd36b' : k > 0.2 ? '#f0c040' : '#e5533c'}"></span>`; }
    if (d.charges) extra = `<span class="n">💧${s.dur || 0}</span>`;
    return `<div class="slot${active ? ' active' : ''}" data-slot="${i}" draggable="true" title="${d.name}">${i < HOTBAR ? `<span class="k">${this.slotKey(i)}</span>` : ''}${d.icon}${s.count > 1 ? `<span class="n">${s.count}</span>` : ''}${extra}${i < HOTBAR ? `<span class="nm">${d.name}</span>` : ''}</div>`;
  }
  // Drop n of the item in slot i on the ground in front of you (all of it by default).
  dropSlot(i, n = Infinity) {
    const g = this.g, inv = g?.player.inventory, s = inv?.slots[i]; if (!s) return;
    const k = Math.min(n, s.count);
    g.dropLoot(g.player.pos, [[s.id, k, s.dur]]);
    s.count -= k; if (s.count <= 0) { inv.slots[i] = null; this.selSlot = null; }
    inv.changed(); g.onPlayerEquip(); audio.play('ui', { volume: 0.4 });
    this.renderInv();
  }
  slotKey(i) { const c = profile.binds['slot' + (i + 1)]?.[0]; return document.body.classList.contains('touch') || !c ? i + 1 : keyShort(c); }
  refreshInventory(g) {
    this.g = g; const inv = g.player.inventory;
    let hb = ''; for (let i = 0; i < HOTBAR; i++) hb += this.slotHTML(inv.slots[i], i, i === inv.active);
    $('hotbar').innerHTML = hb;
    if (this.open === 'inv') this.renderInv();
  }
  renderInv() {
    const g = this.g, inv = g.player.inventory;
    let hot = '', bag = '';
    for (let i = 0; i < HOTBAR; i++) hot += this.slotHTML(inv.slots[i], i, i === this.selSlot);
    for (let i = HOTBAR; i < HOTBAR + BAG; i++) bag += this.slotHTML(inv.slots[i], i, i === this.selSlot);
    $('inv-hot').innerHTML = hot; $('inv-bag').innerHTML = bag;
    for (const el of document.querySelectorAll('#inv .slot')) {
      const i = +el.dataset.slot;
      el.ondragstart = (e) => { e.dataTransfer.setData('text', String(i)); };
      el.ondragover = (e) => e.preventDefault();
      el.ondrop = (e) => { e.preventDefault(); const from = +e.dataTransfer.getData('text'); inv.swap(from, i); g.onPlayerEquip(); audio.play('ui', { volume: 0.4 }); };
      el.onclick = () => {
        if (this.selSlot != null && this.selSlot !== i) { inv.swap(this.selSlot, i); this.selSlot = null; g.onPlayerEquip(); }
        else this.selSlot = this.selSlot === i ? null : i;
        this.renderInv();
      };
      el.oncontextmenu = (e) => { e.preventDefault(); this.dropSlot(i); };
      el.onmouseenter = () => { if (this.selSlot != null) return; const s = inv.slots[i]; $('iteminfo').innerHTML = s ? `<b>${ITEMS[s.id].name}</b>${s.dur != null && ITEMS[s.id].dur ? ` (${Math.ceil(s.dur)}/${ITEMS[s.id].dur} uses left)` : ''} — ${ITEMS[s.id].desc}` : ''; };
    }
    // the tapped item: its info and drop buttons (phones have no right click, so this is how they drop things)
    const sel = this.selSlot != null ? inv.slots[this.selSlot] : null;
    if (sel) {
      const d = ITEMS[sel.id], info = $('iteminfo');
      info.innerHTML = `<b>${d.name}</b>${sel.dur != null && d.dur ? ` (${Math.ceil(sel.dur)}/${d.dur} uses left)` : ''} — ${d.desc}`
        + `<div class="dropbar">${sel.count > 1 ? '<button data-drop="1">Drop 1</button>' : ''}<button data-drop="all">${sel.count > 1 ? 'Drop all ' + sel.count : 'Drop'}</button>`
        + `<span class="muted">Tap another slot to move it there.</span></div>`;
      info.querySelectorAll('[data-drop]').forEach((bt) => { bt.onclick = (e) => { e.stopPropagation(); this.dropSlot(this.selSlot, bt.dataset.drop === '1' ? 1 : Infinity); }; });
    }
    // sharpen worn blades
    const R = $('recipes'); R.innerHTML = '';
    inv.slots.forEach((sl, i) => {
      const d = sl && ITEMS[sl.id];
      if (!d?.edge || sl.dur >= d.dur * 0.95) return;
      const row = document.createElement('div'); row.className = 'recipe sharpen';
      row.innerHTML = `<div class="ic">${d.icon}</div><div><b>Sharpen ${d.name}</b><div class="cost"><span class="${inv.has('flint') ? 'ok' : 'no'}">🔺 Flint ${inv.count('flint')}/1</span><span class="muted">${Math.ceil(sl.dur)}/${d.dur} uses left</span></div></div>`;
      const b = document.createElement('button'); b.textContent = 'Sharpen'; b.disabled = !inv.has('flint');
      b.onclick = () => { g.sharpen(g.player, i); this.renderInv(); };
      row.appendChild(b); R.appendChild(row);
    });
    // recipes: ready ones first, then the ones missing materials, then the ones missing a tool
    const rank = (r) => { const bl = g.craftBlock(g.player, r); return !bl ? 0 : bl.mats ? 1 : bl.fire ? 2 : 3; };
    const list = RECIPES.map((r, i) => [r, rank(r), i]).sort((a, b) => a[1] - b[1] || a[2] - b[2]);
    for (const [r, rk] of list) {
      const d = ITEMS[r.out], bl = g.craftBlock(g.player, r);
      const cost = Object.entries(r.cost).map(([id, n]) => { const have = inv.count(id); return `<span class="${have >= n ? 'ok' : 'no'}">${ITEMS[id].icon} ${ITEMS[id].name} ${have}/${n}</span>`; }).join('');
      const needList = [...r.needs.map((t) => ITEMS[t].name), ...(r.needsAny ? [r.needsAny.map((t) => ITEMS[t].name).join(' or ')] : [])];
      const needs = needList.length ? `<span class="${bl?.tools ? 'no' : 'ok'}">Needs: ${needList.join(', ')}</span>` : '';
      const fire = r.fire ? `<span class="${bl?.fire ? 'no' : 'ok'}">🔥 Flint + rock, a torch or a fire</span>` : '';
      const row = document.createElement('div'); row.className = 'recipe' + (rk >= 2 ? ' locked' : '');
      row.innerHTML = `<div class="ic">${d.icon}</div><div><b>${d.name}${r.count > 1 ? ' x' + r.count : ''}</b><div class="cost">${cost}${needs}${fire}</div></div>`;
      const b = document.createElement('button'); b.textContent = 'Craft'; b.disabled = !!bl;
      b.onclick = () => { g.queueCraft(g.player, r); this.renderInv(); };
      row.appendChild(b); R.appendChild(row);
    }
  }
  toggleInventory(g, input) {
    if (this.open === 'inv') { this.closePanel(input); return; }
    if (this.open) return;
    this.open = 'inv'; this.selSlot = null; $('inv').classList.remove('hidden'); this.g = g; this.renderInv(); input.unlock();
  }
  // ---------- searching a body ----------
  openLoot(g, body) {
    if (this.open && this.open !== 'loot') return;
    this.open = 'loot'; this.lootBody = body; this.g = g;
    $('loot').classList.remove('hidden'); g.input.unlock();
    this.renderLoot();
  }
  renderLoot() {
    const b = this.lootBody, g = this.g; if (!b) return;
    $('loottitle').textContent = `${b.name}'s body`;
    const items = b.loot || [];
    $('lootgrid').innerHTML = items.length ? items.map(([id, n, dur], i) => {
      const d = ITEMS[id];
      const k = d.dur && dur != null ? Math.max(0, dur / d.dur) : null;
      return `<div class="slot" data-li="${i}" title="${d.name}">${d.icon}${n > 1 ? `<span class="n">${n}</span>` : ''}${k != null ? `<span class="dur" style="width:${(k * 84).toFixed(0)}%"></span>` : ''}<span class="nm">${d.name}</span></div>`;
    }).join('') : '<p class="muted">Nothing left.</p>';
    $('lootgrid').querySelectorAll('[data-li]').forEach((el) => el.onclick = () => { g.takeFromBody(g.player, b, +el.dataset.li); this.renderLoot(); });
    $('loottake').onclick = () => { g.takeFromBody(g.player, b); this.closePanel(g.input); };
  }
  closePanel(input) {
    if (this.open === 'loot') { $('loot').classList.add('hidden'); this.lootBody = null; }
    if (this.open === 'inv') $('inv').classList.add('hidden');
    if (this.open === 'map') $('bigmap').classList.add('hidden');
    if (this.open === 'pause') $('pause').classList.add('hidden');
    if (this.open === 'settings') $('settings').classList.add('hidden');
    if (this.open === 'howto') $('howto').classList.add('hidden');
    this.open = null; input.lock();
  }

  // ---------- key bindings (Settings > Keyboard & Mouse) ----------
  renderBinds(input, onChange) {
    const list = $('bindlist'); let html = '', group = '';
    for (const [id, label, grp] of ACTIONS) {
      if (grp !== group) { group = grp; html += `<h3>${grp}</h3>`; }
      const [a, b] = profile.binds[id];
      html += `<div class="bindrow"><span>${label}</span><button data-bind="${id}" data-i="0">${keyName(a)}</button><button data-bind="${id}" data-i="1">${keyName(b)}</button></div>`;
    }
    list.innerHTML = html;
    list.querySelectorAll('[data-bind]').forEach((btn) => btn.addEventListener('click', (e) => {
      e.stopPropagation();
      list.querySelectorAll('.listening').forEach((x) => { x.classList.remove('listening'); });
      const id = btn.dataset.bind, i = +btn.dataset.i;
      btn.classList.add('listening'); btn.textContent = 'Press a key...';
      setTimeout(() => { input.capture = (code) => {
        input.capture = null;
        if (code === 'Escape') { this.renderBinds(input, onChange); return; }
        if (code === 'Backspace' || code === 'Delete') profile.binds[id][i] = null;
        else {
          // a key does one thing: take it away from any other action first
          for (const [other, codes] of Object.entries(profile.binds)) codes.forEach((c, j) => {
            if (c === code && !(other === id && j === i)) { codes[j] = null; if (other !== id) this.toast(`${keyName(code)} moved from "${ACTION_LABEL[other]}"`); }
          });
          profile.binds[id][i] = code;
        }
        saveProfile(); input.rebuild(); this.renderBinds(input, onChange); onChange?.();
      }; }, 0);
    }));
  }
  renderHowtoKeys() {
    const rows = ACTIONS.filter(([id]) => !id.startsWith('slot')).map(([id, label]) => {
      const ks = profile.binds[id].filter(Boolean).map(keyName).join(' or ') || '—';
      return `<tr><td>${ks}</td><td>${label}</td></tr>`;
    });
    rows.splice(10, 0, `<tr><td>${[1, 2, 3, 4, 5, 6].map((n) => keyName(profile.binds['slot' + n][0])).join(' ')}${profile.settings.scrollSlots ? ', mouse wheel' : ''}</td><td>Hotbar slots</td></tr>`);
    rows.push('<tr><td>Esc</td><td>Pause / close</td></tr>');
    $('howtokeys').innerHTML = rows.join('');
    document.querySelectorAll('.kq').forEach((e) => { e.textContent = keyShort(profile.binds.weaponWheel[0]); });
    document.querySelectorAll('.kb').forEach((e) => { e.textContent = keyShort(profile.binds.craftWheel[0]); });
  }

  // ---------- weapon wheel & quick craft wheel ----------
  // Both are radial menus. Hold the key (or the touch button), flick toward a slice and let go to pick it.
  // A quick tap leaves the wheel open so you can click or tap a slice instead.
  wheelEntries(kind, g) {
    const inv = g.player.inventory;
    if (kind === 'weapon') {
      const cur = inv.activeItem();
      return inv.weapons().map((it) => {
        const d = ITEMS[it.id], cnt = inv.count(it.id);
        return { id: it.id, icon: d.icon, label: d.name, badge: cnt > 1 ? 'x' + cnt : '', ok: true, current: it.id === cur,
          info: `<b>${d.name}</b>${cnt > 1 ? ' x' + cnt : ''}<small>${it.slot < HOTBAR ? 'Slot ' + (it.slot + 1) : 'In bag'}</small>` };
      });
    }
    const usable = RECIPES.filter((r) => { const bl = g.craftBlock(g.player, r); return !bl || bl.mats || bl.fire; })
      .sort((a, b) => (g.canCraft(g.player, a) ? 0 : 1) - (g.canCraft(g.player, b) ? 0 : 1)).slice(0, 12);
    return usable.map((r) => {
      const d = ITEMS[r.out], can = g.canCraft(g.player, r);
      const bl = g.craftBlock(g.player, r);
      const miss = bl?.fire ? ['a spark (flint + rock) or a fire'] : r.needs.filter((t) => !inv.has(t));
      const cost = Object.entries(r.cost).map(([id, n]) => { const have = inv.count(id); return `<span class="${have >= n ? 'ok' : 'no'}">${ITEMS[id].icon}${Math.min(have, 99)}/${n}</span>`; }).join(' ');
      return { recipe: r, icon: d.icon, label: d.name, badge: r.count > 1 ? 'x' + r.count : '', ok: can, locked: miss.length > 0,
        info: `<b>${d.name}${r.count > 1 ? ' x' + r.count : ''}</b><div class="wcost">${cost}</div>${miss.length ? `<small class="no">Needs ${miss.map((t) => ITEMS[t]?.name || t).join(', ')}</small>` : can ? '<small class="ok">Ready to craft</small>' : ''}` };
    });
  }
  openWheel(kind, g, how = 'key') {
    if (this.wheelOpen || this.open) return false;
    const items = this.wheelEntries(kind, g);
    if (!items.length) { this.toast(kind === 'weapon' ? 'No weapons or items yet.' : 'Nothing to craft.'); return false; }
    this.wheelOpen = kind; this.wheelItems = items; this.wheelSel = -1; this.wheelVec = { x: 0, y: 0 };
    this.wheelOpenedAt = performance.now(); this.wheelSticky = false; this.wheelHow = how; this.g = g;
    const n = items.length, span = (Math.PI * 2) / n, R1 = 42, R2 = 98;
    const pt = (r, a) => `${(Math.cos(a) * r).toFixed(2)} ${(Math.sin(a) * r).toFixed(2)}`;
    let svg = '';
    items.forEach((it, i) => {
      const a0 = i * span - Math.PI / 2 - span / 2 + 0.012, a1 = a0 + span - 0.024, big = span > Math.PI ? 1 : 0;
      svg += n === 1
        ? `<path data-i="0" class="ws" d="M 0 -${R2} A ${R2} ${R2} 0 1 1 -0.01 -${R2} Z M 0 -${R1} A ${R1} ${R1} 0 1 0 0.01 -${R1} Z" fill-rule="evenodd"/>`
        : `<path data-i="${i}" class="ws${it.ok ? '' : ' off'}${it.current ? ' cur' : ''}" d="M ${pt(R2, a0)} A ${R2} ${R2} 0 ${big} 1 ${pt(R2, a1)} L ${pt(R1, a1)} A ${R1} ${R1} 0 ${big} 0 ${pt(R1, a0)} Z"/>`;
    });
    $('wheelsvg').innerHTML = svg + `<circle r="${R1 - 3}" class="wcenter"/>`;
    $('wheelitems').innerHTML = items.map((it, i) => {
      const a = i * span - Math.PI / 2, r = 70;
      return `<div class="wi${it.ok ? '' : ' off'}${it.locked ? ' locked' : ''}" style="left:${50 + Math.cos(a) * r / 2}%;top:${50 + Math.sin(a) * r / 2}%"><span class="wic">${it.icon}</span><small>${it.label}</small>${it.badge ? `<em>${it.badge}</em>` : ''}</div>`;
    }).join('');
    const w = $('wheel'); w.className = kind; document.body.classList.add('wheelopen'); w.classList.toggle('sticky', false);
    $('wheeltitle').textContent = kind === 'weapon' ? 'WEAPONS' : 'QUICK CRAFT';
    $('wheelcenter').innerHTML = `<small>${how === 'touch' ? 'Drag to choose' : 'Move to choose'}</small>`;
    for (const el of w.querySelectorAll('.ws')) {
      const i = +el.dataset.i;
      el.onpointerenter = () => { if (this.wheelSticky || this.wheelHow === 'mouse') this.setWheelSel(i); };
      el.onpointerup = (e) => { if (!this.wheelSticky) return; e.stopPropagation(); this.setWheelSel(i); this.closeWheel(this.g, true); };
    }
    this.updateWheel();
    return true;
  }
  setWheelSel(i) { if (this.wheelSel !== i) { this.wheelSel = i; if (i >= 0) audio.play('ui', { volume: 0.25 }); this.updateWheel(); } }
  // mouse movement (relative) while the wheel is open
  wheelMouse(dx, dy) {
    if (!this.wheelOpen || (!dx && !dy)) return;
    this.wheelVec.x += dx; this.wheelVec.y += dy;
    const len = Math.hypot(this.wheelVec.x, this.wheelVec.y);
    if (len > 120) { this.wheelVec.x *= 120 / len; this.wheelVec.y *= 120 / len; }
    if (len < 25) return;
    this.wheelDir(this.wheelVec.x, this.wheelVec.y);
  }
  // pick the slice in a direction (used by mouse and the touch drag)
  wheelDir(x, y) {
    let a = Math.atan2(y, x) + Math.PI / 2; if (a < 0) a += Math.PI * 2;
    const n = this.wheelItems.length; this.setWheelSel(Math.round(a / (Math.PI * 2) * n) % n);
  }
  makeWheelSticky() {
    this.wheelSticky = true; $('wheel').classList.add('sticky'); document.body.classList.add('wsticky');
    $('wheelcenter').innerHTML = `<small>${this.wheelHow === 'touch' ? 'Tap one, or tap outside to close' : 'Click one to pick it'}</small>`;
    this.updateWheel();
  }
  updateWheel() {
    $('wheel').querySelectorAll('.ws').forEach((e, i) => e.classList.toggle('hover', i === this.wheelSel));
    $('wheel').querySelectorAll('.wi').forEach((e, i) => e.classList.toggle('hover', i === this.wheelSel));
    if (this.wheelSel >= 0) $('wheelcenter').innerHTML = this.wheelItems[this.wheelSel].info;
  }
  // confirm = pick the highlighted slice; otherwise just close
  closeWheel(g, confirm = true) {
    if (!this.wheelOpen) return;
    const kind = this.wheelOpen;
    this.wheelOpen = false; this.wheelSticky = false; $('wheel').className = 'hidden'; document.body.classList.remove('wsticky', 'wheelopen');
    if (!confirm || this.wheelSel < 0) return;
    const it = this.wheelItems[this.wheelSel];
    if (kind === 'weapon') {
      const inv = g.player.inventory;
      const idx = inv.slots.findIndex((s) => s && s.id === it.id);
      if (idx >= 0) { if (idx < HOTBAR) g.selectSlot(idx); else { g.prevSlot = inv.active; inv.bringToHotbar(idx); g.onPlayerEquip(); audio.play('swap', { volume: 0.5 }); } this.refreshInventory(g); }
    } else if (it.ok) { g.queueCraft(g.player, it.recipe); this.refreshInventory(g); }
    else { const bl = g.craftBlock(g.player, it.recipe); this.toast(bl?.fire ? 'You need flint and a rock to strike a spark, a torch, or a fire nearby.' : `Not enough materials for ${it.label}`); }
  }

  // ---------- maps ----------
  buildMapImage(world) {
    const N = 256, c = document.createElement('canvas'); c.width = c.height = N;
    const ctx = c.getContext('2d'), img = ctx.createImageData(N, N), S = world.size;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const wx = (x / N - 0.5) * S, wz = (y / N - 0.5) * S, h = world.heightAt(wx, wz);
      let r, gg, b;
      if (h < 0) { const d = Math.min(1, -h / 6); r = 30 - d * 15; gg = 110 - d * 40; b = 140 - d * 30; }
      else { const C = world.biome.colors, c0 = h < 1.6 ? C.sand : h > 30 ? C.high : C.grass, k = h < 1.6 || h > 30 ? 1 : 0.85 + h / 200;
        const sg = (v) => (v + Math.pow(v, 1 / 2.2)) * 127.5 * k; // terrain colours are linear; lift them toward screen colour
        r = sg(c0[0]); gg = sg(c0[1]); b = sg(c0[2]); }
      const i = (y * N + x) * 4; img.data[i] = r; img.data[i + 1] = gg; img.data[i + 2] = b; img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0); this.mapImg = c;
  }
  drawMapOn(ctx, g, size, centerX, centerZ, viewSize) {
    const S = g.world.size, p = g.player;
    const toX = (x) => (x - centerX) / viewSize * size + size / 2, toY = (z) => (z - centerZ) / viewSize * size + size / 2;
    ctx.clearRect(0, 0, size, size);
    const sx = (centerX - viewSize / 2 + S / 2) / S * 256, sy = (centerZ - viewSize / 2 + S / 2) / S * 256, sw = viewSize / S * 256;
    ctx.drawImage(this.mapImg, sx, sy, sw, sw, 0, 0, size, size);
    const z = g.zone, k = size / viewSize;
    // lava ring
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, size, size); ctx.arc(toX(z.cx), toY(z.cz), Math.max(0, z.lavaR * k), 0, Math.PI * 2, true);
    ctx.fillStyle = 'rgba(255,80,10,.45)'; ctx.fill('evenodd'); ctx.restore();
    ctx.strokeStyle = 'rgba(140,255,110,.95)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(toX(z.cx), toY(z.cz), Math.max(0, z.r * k), 0, Math.PI * 2); ctx.stroke();
    if (z.next) { ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(toX(z.next.cx), toY(z.next.cz), Math.max(0, z.next.r * k), 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); }
    for (const c of g.crates) if (!c.opened) { ctx.fillStyle = '#ffb347'; ctx.fillRect(toX(c.pos.x) - 4, toY(c.pos.z) - 4, 8, 8); }
    ctx.fillStyle = '#ff6a1a'; for (const f of g.fires) if (f.life > 0) { ctx.beginPath(); ctx.arc(toX(f.pos.x), toY(f.pos.z), 3, 0, 7); ctx.fill(); }
    // player arrow
    const px = toX(p.pos.x), py = toY(p.pos.z), yaw = g.camYaw;
    ctx.save(); ctx.translate(px, py); ctx.rotate(-yaw); ctx.fillStyle = '#ffcf6e'; ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(5.5, 6); ctx.lineTo(0, 3); ctx.lineTo(-5.5, 6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  drawMinimap(g) {
    if (!this.mapImg) return;
    const ctx = $('minimap').getContext('2d');
    this.drawMapOn(ctx, g, 200, g.player.pos.x, g.player.pos.z, 260);
  }
  drawBigMap(g) {
    const ctx = $('mapcanvas').getContext('2d');
    this.drawMapOn(ctx, g, 720, 0, 0, g.world.size);
  }
  toggleMap(g, input) {
    if (this.open === 'map') { this.closePanel(input); return; }
    if (this.open) return;
    this.open = 'map'; $('bigmap').classList.remove('hidden'); this.drawBigMap(g);
  }

  // ---------- death & results ----------
  showDeath(killer, cause, place) {
    const d = $('death'); d.classList.remove('hidden');
    const HOW = { lava: 'The lava got you', gas: 'The gas got you', bleed: 'You bled out', fire: 'You burned', poison: 'The poison got you', cold: 'You froze to death', thirst: 'You died of thirst', fall: 'You fell' };
    d.innerHTML = `You placed #${place}<small>${killer ? `Eliminated by ${killer}${HOW[cause] && cause !== 'fall' ? ' · ' + HOW[cause].toLowerCase() : ''}` : HOW[cause] || 'You fell'}</small>`;
  }
  showResults(r, delay = null) {
    $('death').classList.add('hidden');
    setTimeout(() => {
      this.open = 'results';
      $('results').classList.remove('hidden');
      $('res-title').textContent = r.win ? '#1 LAST ONE STANDING' : `You placed #${r.place}`;
      $('res-body').innerHTML = `Eliminations: <b>${r.kills}</b><br>Survived: <b>${fmt(r.time)}</b><br>Shells earned: <b>🐚 ${r.earned}</b><br>Total Shells: <b>🐚 ${profile.shells}</b>`;
      document.exitPointerLock?.();
      this.cinema(false);
    }, delay ?? (r.win ? 2500 : 300));
  }
}
