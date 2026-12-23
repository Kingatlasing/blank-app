// Tiny client for the games' online data (Supabase REST), with no extra library. Every call fails softly, so the games never get stuck on it.
// config.js is read when the page runs, not built in, so filling it in on GitHub turns online saving on with no rebuild
let ONLINE = { url: '', key: '' };
export const onlineLoaded = import(/* @vite-ignore */ new URL('../online/config.js', document.baseURI).href).then(m => { ONLINE = m.ONLINE || ONLINE; }).catch(() => {});
const TOK = 'kgarcade-online-session';
export const onlineReady = () => !!(ONLINE.url && ONLINE.key);
let session = null; try { session = JSON.parse(localStorage.getItem(TOK)); } catch { session = null; }
async function call(path, opt = {}, auth = true) {
  await onlineLoaded; if (!onlineReady()) throw new Error('Online saving is not set up yet.');
  const h = { apikey: ONLINE.key, 'Content-Type': 'application/json', ...(opt.headers || {}) };
  if (auth) { await signIn(); h.Authorization = 'Bearer ' + session.access_token; }
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 10000);
  try { const r = await fetch(ONLINE.url.replace(/\/$/, '') + path, { ...opt, headers: h, signal: ctl.signal }); const txt = await r.text(); const body = txt ? JSON.parse(txt) : null; if (!r.ok) throw new Error((body && (body.message || body.msg || body.error_description)) || 'Online error ' + r.status); return body; }
  finally { clearTimeout(t); }
}
async function signIn() {
  if (session && session.expires_at * 1000 > Date.now() + 60e3) return;
  if (session?.refresh_token) { try { session = await call('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: session.refresh_token }) }, false); localStorage.setItem(TOK, JSON.stringify(session)); return; } catch { session = null; } }
  session = await call('/auth/v1/signup', { method: 'POST', body: JSON.stringify({ data: {} }) }, false); localStorage.setItem(TOK, JSON.stringify(session));
}
export const myId = () => session?.user?.id || null;
export async function ensurePlayer(name) { await signIn(); await call('/rest/v1/players', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify({ id: myId(), name: (name || 'Player').slice(0, 24) }) }); }
export const listMaps = (game, order = 'likes') => call(`/rest/v1/maps?game=eq.${game}&select=id,name,plays,likes,created_at,author,players(name)&order=${order}.desc&limit=40`);
export const getMap = async (id) => (await call(`/rest/v1/maps?id=eq.${+id}&select=*`))[0] || null;
export const shareMap = (game, name, data) => call('/rest/v1/maps', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ game, name, data }) });
export const playedMap = (id) => call('/rest/v1/rpc/map_played', { method: 'POST', body: JSON.stringify({ map_id: +id }) }).catch(() => {});
export const likedMap = (id) => call('/rest/v1/rpc/map_liked', { method: 'POST', body: JSON.stringify({ map_id: +id }) }).catch(() => {});
export const listClans = (game) => call(`/rest/v1/clans?game=eq.${game}&select=id,name,tag,trophies,clan_members(count)&order=trophies.desc&limit=50`);
export const makeClan = (game, name, tag) => call('/rest/v1/clans', { method: 'POST', headers: { Prefer: 'return=representation' }, body: JSON.stringify({ game, name, tag }) });
export const joinClan = (id, trophies) => call('/rest/v1/clan_members', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify({ clan_id: +id, trophies }) });
export const leaveClan = (id) => call(`/rest/v1/clan_members?clan_id=eq.${+id}&player_id=eq.${myId()}`, { method: 'DELETE' });
export const clanMembers = (id) => call(`/rest/v1/clan_members?clan_id=eq.${+id}&select=trophies,players(name)&order=trophies.desc`);
export const getSeason = async (game, season) => (await call(`/rest/v1/season?game=eq.${game}&season=eq.${season}&select=*`))[0] || null;
export const saveSeason = (game, season, xp, claimed) => call('/rest/v1/season', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates' }, body: JSON.stringify({ game, season, xp, claimed, updated_at: new Date().toISOString() }) });
