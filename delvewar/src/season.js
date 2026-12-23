// Monthly season pass: every match earns season points; each tier pays a reward you claim.
// Kept on this device; when online saving is on, progress is also saved online so it follows you.
import { onlineReady, saveSeason } from './onlinedata.js';
export const TIERS = 20, PER = 150;
export const seasonId = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); };
const monthName = (id) => new Date(id + '-15').toLocaleString(undefined, { month: 'long' });
export function season(p) { const id = seasonId(); if (!p.pass || p.pass.id !== id) p.pass = { id, xp: 0, claimed: [] }; return p.pass; }
export function addSeasonXp(p, n, game) { const S = season(p); const before = Math.floor(S.xp / PER); S.xp = Math.min(TIERS * PER, S.xp + Math.max(0, Math.round(n))); const after = Math.floor(S.xp / PER); if (onlineReady()) saveSeason(game, S.id, S.xp, S.claimed).catch(() => {}); return after - before; }
export const daysLeft = () => { const d = new Date(); const end = new Date(d.getFullYear(), d.getMonth() + 1, 1); return Math.max(1, Math.ceil((end - d) / 864e5)); };
// rewards(tier) -> { text, give(p) } for this game
export function seasonScreen(root, p, { rewards, onBack, save, toast, game }) {
  const S = season(p); const tier = Math.floor(S.xp / PER);
  root.innerHTML = `<div class="mm"><div class="row"><button class="btn small" id="sBack">← Back</button><h3 style="margin:0">🎟 ${monthName(S.id)} season</h3></div>
    <p class="tag">Win or lose, every match earns season points. A new season starts on the 1st, ${daysLeft()} days from now. Tier ${tier} of ${TIERS}: ${S.xp % PER} / ${PER} to the next.</p>
    <div class="wlbar" style="height:10px;border-radius:5px;background:#26304a;overflow:hidden"><i style="display:block;height:100%;width:${Math.round(S.xp / (TIERS * PER) * 100)}%;background:#e3b54a"></i></div>
    <div class="list">${Array.from({ length: TIERS }, (_, i) => i + 1).map(t => { const R = rewards(t), got = S.claimed.includes(t), open = tier >= t; return `<div class="ar"><b style="width:56px">Tier ${t}</b><div class="nm">${R.text}</div>${got ? '<span>✓ Claimed</span>' : open ? `<button class="btn small gold" data-t="${t}">Claim</button>` : `<span style="opacity:.6">${t * PER - S.xp} to go</span>`}</div>`; }).join('')}</div>
    ${onlineReady() ? '' : '<p class="tag" style="font-size:12px">Your season is saved on this device. It will follow you to other devices once online saving is set up.</p>'}</div>`;
  root.querySelector('#sBack').onclick = onBack;
  root.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const t = +b.dataset.t; if (S.claimed.includes(t) || tier < t) return; rewards(t).give(p); S.claimed.push(t); save(p); if (onlineReady()) saveSeason(game, S.id, S.xp, S.claimed).catch(() => {}); toast('Claimed: ' + rewards(t).text); seasonScreen(root, p, { rewards, onBack, save, toast, game }); });
}
