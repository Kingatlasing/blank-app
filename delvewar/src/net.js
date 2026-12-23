// Direct player-to-player link (WebRTC through PeerJS's free public broker; no account, no game server).
// Room codes: the host claims an id, the guest connects to it. Quick match: players share a few public slot ids.
import { Peer } from 'peerjs';
const OPTS = { debug: 0, config: { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:global.stun.twilio.com:3478' }] } };
const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const newCode = () => Array.from({ length: 5 }, () => letters[Math.floor(Math.random() * letters.length)]).join('');
export class Net {
  constructor(game) { this.game = game; this.peer = null; this.conn = null; this.onmsg = () => {}; this.onclose = () => {}; this.onwatch = null; this.watchers = []; this.role = null; this.closed = false; }
  id(code) { return `kgarcade-${this.game}-${code}`.toLowerCase(); }
  open(id) { return new Promise((res, rej) => { const p = new Peer(id, OPTS); const t = setTimeout(() => { p.destroy(); rej(new Error('timeout')); }, 12000); p.on('open', () => { clearTimeout(t); res(p); }); p.on('error', e => { clearTimeout(t); p.destroy(); rej(e); }); }); }
  wire(conn) {
    this.conn = conn; conn.on('data', d => { try { this.onmsg(typeof d === 'string' ? JSON.parse(d) : d); } catch (e) { console.warn(e); } });
    conn.on('close', () => { if (!this.closed) this.onclose(); }); conn.on('error', () => { if (!this.closed) this.onclose(); });
    this.peer?.on('disconnected', () => {}); // keep the live link even if the broker drops us
  }
  // host a private room: resolves with the code once the room exists; onjoin fires when a friend arrives
  async host(code, onjoin) { this.role = 'host'; this.peer = await this.open(this.id(code)); this.peer.on('connection', c => { if (c.metadata?.watch) { c.on('open', () => { if (this.watchers.length >= 6) { c.close(); return; } this.watchers.push(c); const drop = () => { this.watchers = this.watchers.filter(w => w !== c); }; c.on('close', drop); c.on('error', drop); this.onwatch?.(c); }); return; } if (this.conn) { c.close(); return; } c.on('open', () => { this.wire(c); onjoin(); }); }); return code; }
  // watch someone's match: a view-only link to the host; friends can watch with the same room code
  async watch(code) { this.role = 'watch'; this.peer = await this.open(undefined); return new Promise((res, rej) => { const c = this.peer.connect(this.id(code), { reliable: true, metadata: { watch: true } }); const t = setTimeout(() => rej(new Error('No match with that code answered.')), 10000); c.on('open', () => { clearTimeout(t); this.wire(c); res(); }); c.on('error', () => { clearTimeout(t); rej(new Error('Could not watch that match.')); }); }); }
  broadcast(m) { for (const w of this.watchers) if (w.open) try { w.send(m); } catch {} }
  sendTo(c, m) { if (c && c.open) try { c.send(m); } catch {} }
  async join(code) { this.role = 'guest'; this.peer = await this.open(undefined); return new Promise((res, rej) => { const c = this.peer.connect(this.id(code), { reliable: true }); const t = setTimeout(() => rej(new Error('No room with that code answered.')), 10000); c.on('open', () => { clearTimeout(t); this.wire(c); res(); }); c.on('error', e => { clearTimeout(t); rej(e); }); this.peer.on('error', e => { clearTimeout(t); rej(e.type === 'peer-unavailable' ? new Error('No room with that code.') : e); }); }); }
  // quick match: claim a free public slot and wait, or join whoever is already waiting there
  async quick(onjoin, onwait) {
    for (let i = 1; i <= 6; i++) {
      const code = 'quick' + i;
      try { await this.host(code, onjoin); onwait && onwait(); return 'host'; }
      catch (e) { if (e.type !== 'unavailable-id') throw e; try { await this.join(code); return 'guest'; } catch { this.peer?.destroy(); this.peer = null; } }
    }
    throw new Error('Everyone is busy. Try again in a moment or make a room for a friend.');
  }
  send(m) { if (this.conn && this.conn.open) this.conn.send(m); }
  close() { this.closed = true; for (const w of this.watchers) try { w.close(); } catch {} this.watchers = []; try { this.conn?.close(); } catch {} try { this.peer?.destroy(); } catch {} this.conn = null; this.peer = null; }
}
