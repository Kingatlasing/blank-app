// Inventory: 6 hotbar slots (keys 1-6) + 18 bag slots. Each slot holds {id, count} or null.
import { ITEMS } from './config.js';

export const HOTBAR = 6, BAG = 18;

export class Inventory {
  constructor() { this.slots = new Array(HOTBAR + BAG).fill(null); this.active = 0; this.onChange = null; }

  count(id) { let n = 0; for (const s of this.slots) if (s && s.id === id) n += s.count; return n; }
  has(id, n = 1) { return this.count(id) >= n; }

  // Weapons and consumables prefer the hotbar, everything else the bag. Returns leftover.
  // dur: durability for tools (uses left), or water left for a canteen. New tools start full.
  add(id, count = 1, dur) {
    const def = ITEMS[id]; if (!def) return count;
    const max = def.stack;
    for (const s of this.slots) {
      if (count <= 0) break;
      if (s && s.id === id && s.count < max) { const t = Math.min(max - s.count, count); s.count += t; count -= t; }
    }
    const prefersHotbar = def.kind === 'weapon' || def.kind === 'consumable' || def.kind === 'place';
    const order = prefersHotbar ? [...range(0, HOTBAR), ...range(HOTBAR, HOTBAR + BAG)] : [...range(HOTBAR, HOTBAR + BAG), ...range(0, HOTBAR)];
    for (const i of order) {
      if (count <= 0) break;
      if (!this.slots[i]) { const t = Math.min(max, count); this.slots[i] = { id, count: t }; if (def.dur || def.charges != null) this.slots[i].dur = dur ?? def.dur ?? def.charges ?? 0; count -= t; }
    }
    this.changed();
    return count;
  }

  remove(id, count = 1) {
    // take from bag first so hotbar items stay put
    for (const i of [...range(HOTBAR, HOTBAR + BAG), ...range(0, HOTBAR)]) {
      const s = this.slots[i];
      if (count <= 0) break;
      if (s && s.id === id) { const t = Math.min(s.count, count); s.count -= t; count -= t; if (s.count <= 0) this.slots[i] = null; }
    }
    this.changed();
    return count === 0;
  }

  removeSlot(i, n = 1) {
    const s = this.slots[i]; if (!s) return;
    s.count -= n; if (s.count <= 0) this.slots[i] = null; this.changed();
  }

  swap(a, b) {
    const sa = this.slots[a], sb = this.slots[b];
    if (sa && sb && sa.id === sb.id && a !== b) {
      const max = ITEMS[sa.id].stack, t = Math.min(max - sb.count, sa.count);
      sb.count += t; sa.count -= t; if (sa.count <= 0) this.slots[a] = null;
    } else { this.slots[a] = sb; this.slots[b] = sa; }
    this.changed();
  }

  activeItem() { return this.slots[this.active]?.id || null; }
  // The slot holding an item (prefers the active slot).
  slotOf(id) { if (this.slots[this.active]?.id === id) return this.active; return this.slots.findIndex((s) => s && s.id === id); }
  // Everything in the bag as loot entries [id, count, dur]
  entries() { return this.slots.filter(Boolean).map((s) => [s.id, s.count, s.dur]); }

  // All distinct weapons/tools the player owns (for the weapon wheel)
  weapons() {
    const out = [];
    this.slots.forEach((s, i) => { if (s && (['weapon', 'consumable', 'place'].includes(ITEMS[s.id].kind) || ITEMS[s.id].wield) && !out.find((o) => o.id === s.id)) out.push({ id: s.id, slot: i }); });
    return out;
  }

  // Move an item into the active hotbar slot (used by the weapon wheel)
  bringToHotbar(slotIndex) {
    if (slotIndex < HOTBAR) { this.active = slotIndex; this.changed(); return; }
    let target = this.slots.findIndex((s, i) => i < HOTBAR && !s);
    if (target < 0) target = this.active;
    this.swap(slotIndex, target); this.active = target; this.changed();
  }

  changed() { this.onChange?.(); }
}
function range(a, b) { const r = []; for (let i = a; i < b; i++) r.push(i); return r; }
