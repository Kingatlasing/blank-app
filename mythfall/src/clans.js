// Clans: make or join a clan, see its members and trophies. Uses online saving; until that is set up, it says so plainly.
import { onlineReady, onlineLoaded, ensurePlayer, listClans, makeClan, joinClan, leaveClan, clanMembers } from './onlinedata.js';
const esc = (s) => String(s ?? '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]);
export async function clanScreen(root, p, { game, onBack, save, toast }) {
  await onlineLoaded;
  const head = (t) => `<div class="row"><button class="btn small" id="cBack">← Back</button><h3 style="margin:0">${t}</h3></div>`;
  const wire = () => { const b = root.querySelector('#cBack'); if (b) b.onclick = onBack; };
  if (!onlineReady()) { root.innerHTML = `<div class="mm">${head('🛡 Clans')}<p class="tag">Clans turn on once online saving is set up. Everything else in the game works without it.</p></div>`; wire(); return; }
  root.innerHTML = `<div class="mm">${head('🛡 Clans')}<p class="tag">Loading clans…</p></div>`; wire();
  try {
    await ensurePlayer(p.name || 'Player');
    if (p.clan) { const m = await clanMembers(p.clan.id); root.innerHTML = `<div class="mm">${head('🛡 ' + esc(p.clan.name) + ' [' + esc(p.clan.tag) + ']')}<div class="list">${m.map(x => `<div class="ar"><div class="nm">${esc(x.players?.name || 'Player')}</div><span>🏆 ${x.trophies}</span></div>`).join('') || '<p class="tag">No members yet.</p>'}</div><div class="row"><button class="btn small" id="cLeave">Leave clan</button></div></div>`; wire();
      root.querySelector('#cLeave').onclick = async () => { try { await leaveClan(p.clan.id); p.clan = null; save(p); toast('You left the clan.'); clanScreen(root, p, { game, onBack, save, toast }); } catch (e) { toast('Could not leave: ' + e.message); } }; return; }
    const list = await listClans(game);
    root.innerHTML = `<div class="mm">${head('🛡 Clans')}<div class="row"><input id="cName" maxlength="24" placeholder="Clan name"><input id="cTag" maxlength="5" placeholder="TAG" style="max-width:90px"><button class="btn small gold" id="cMake">Make a clan</button></div>
      <div class="list">${list.map(c => `<div class="ar"><div class="nm">${esc(c.name)} [${esc(c.tag)}] <small>${c.clan_members?.[0]?.count ?? 0} members · 🏆 ${c.trophies}</small></div><button class="btn small" data-j="${c.id}" data-n="${esc(c.name)}" data-t="${esc(c.tag)}">Join</button></div>`).join('') || '<p class="tag">No clans yet. Make the first one.</p>'}</div></div>`; wire();
    root.querySelector('#cMake').onclick = async () => { const n = root.querySelector('#cName').value.trim(), t = root.querySelector('#cTag').value.trim().toUpperCase(); if (n.length < 2 || t.length < 2) return toast('Give the clan a name and a 2 to 5 letter tag.'); try { const [c] = await makeClan(game, n, t); await joinClan(c.id, p.trophies || 0); p.clan = { id: c.id, name: c.name, tag: c.tag }; save(p); toast('Clan made!'); clanScreen(root, p, { game, onBack, save, toast }); } catch (e) { toast('Could not make the clan: ' + e.message); } };
    root.querySelectorAll('[data-j]').forEach(b => b.onclick = async () => { try { await joinClan(b.dataset.j, p.trophies || 0); p.clan = { id: +b.dataset.j, name: b.dataset.n, tag: b.dataset.t }; save(p); toast('You joined ' + b.dataset.n + '.'); clanScreen(root, p, { game, onBack, save, toast }); } catch (e) { toast('Could not join: ' + e.message); } });
  } catch (e) { root.innerHTML = `<div class="mm">${head('🛡 Clans')}<p class="tag">Could not reach the clans right now: ${esc(e.message)}</p></div>`; wire(); }
}
