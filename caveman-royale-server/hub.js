// Caveman Royale online hub: matchmaking queues and match rooms for every online mode.
//
// The hub is plain JavaScript with no I/O, so the same code runs on Node (node.js, also used for local tests)
// and on a Cloudflare Durable Object (worker.js). An adapter hands it sockets ({ send(text), close() }),
// passes in every text message, and calls tick() 20 times a second.
//
// The server does not simulate the game. Each player's game is the judge of its own caveman, and one player
// per match (the host) also runs the bots and the world events. The hub's jobs are:
//   - queues: gather players for a mode, then start a match with a shared seed and a slot for each player
//   - relay: keep each player's latest state and send everyone one batched snapshot 10 times a second
//   - events: pass hits, deaths, loot and so on to the other players straight away
//   - claims: first come, first served on things only one player may take (a supply crate)
//   - host: pick the host, and pick a new one if the host leaves

export const PROTOCOL = 1;

// Modes. max = players per match (bots fill the rest in game), min = humans needed before the countdown starts,
// wait = countdown in seconds once min is reached (it is cut to 3 s when the match fills up).
export const MODES = {
  br: { max: 30, min: 2, wait: 30 },
  'arena-duel': { max: 2, min: 2, wait: 0 },
  'arena-day': { max: 10, min: 2, wait: 25 },
  'arena-tourney': { max: 8, min: 2, wait: 25 },
};

const SNAP_EVERY = 2; // ticks (20 Hz tick, so 10 snapshots a second)
const MAX_MSG = 24000; // bytes
const MAX_RATE = 80; // messages per second per player before they are dropped

const rid = () => Math.random().toString(36).slice(2, 10);

export class Hub {
  constructor({ now = () => Date.now(), log = () => {} } = {}) {
    this.now = now; this.log = log;
    this.peers = new Set();
    this.queues = Object.fromEntries(Object.keys(MODES).map((m) => [m, { list: [], startAt: 0 }]));
    this.matches = new Map();
    this.ticks = 0;
  }

  // ---------------- sockets ----------------
  connect(sock) {
    const peer = { sock, id: null, name: 'Caveman', queue: null, match: null, slot: -1, rate: 0, rateAt: this.now(), info: {} };
    this.peers.add(peer);
    return peer;
  }
  disconnect(peer) {
    if (!this.peers.has(peer)) return;
    this.peers.delete(peer);
    this.unqueue(peer);
    if (peer.match) this.leaveMatch(peer);
  }
  send(peer, obj) { try { peer.sock.send(typeof obj === 'string' ? obj : JSON.stringify(obj)); } catch { /* socket gone */ } }

  message(peer, text) {
    if (typeof text !== 'string' || text.length > MAX_MSG) return;
    const t = this.now();
    if (t - peer.rateAt > 1000) { peer.rateAt = t; peer.rate = 0; }
    if (++peer.rate > MAX_RATE) return;
    let m; try { m = JSON.parse(text); } catch { return; }
    if (!m || typeof m.t !== 'string') return;
    switch (m.t) {
      case 'hello':
        peer.id = String(m.id || rid()).slice(0, 40);
        peer.name = String(m.name || 'Caveman').slice(0, 18);
        this.send(peer, { t: 'welcome', v: PROTOCOL, now: t, online: this.peers.size, queues: this.queueCounts() });
        break;
      case 'ping': this.send(peer, { t: 'pong', c: m.c, now: t }); break;
      case 'queue': this.enqueue(peer, m.mode, m.info); break;
      case 'unqueue': this.unqueue(peer); this.send(peer, { t: 'unqueued' }); break;
      case 'leave': if (peer.match) this.leaveMatch(peer); break;
      case 's': if (peer.match) { peer.match.states[peer.slot] = m.d; peer.match.dirty.add(peer.slot); } break;
      case 'b': // the host's bots: { slot: state }
        if (peer.match && peer.match.host === peer.slot && m.d && typeof m.d === 'object') {
          for (const k in m.d) { const s = +k; if (!peer.match.peers.has(s)) { peer.match.states[s] = m.d[k]; peer.match.dirty.add(s); } }
        }
        break;
      case 'e': if (peer.match) this.relay(peer, m); break;
      case 'claim': if (peer.match) this.claim(peer, String(m.k).slice(0, 60)); break;
      default: break;
    }
  }

  // ---------------- queues ----------------
  queueCounts() { return Object.fromEntries(Object.entries(this.queues).map(([k, q]) => [k, q.list.length])); }
  enqueue(peer, mode, info) {
    if (!MODES[mode]) return this.send(peer, { t: 'error', msg: 'Unknown mode' });
    if (peer.match) this.leaveMatch(peer);
    this.unqueue(peer);
    // one seat per player id (a second tab replaces the first)
    const q = this.queues[mode];
    for (const o of q.list) if (o.id && o.id === peer.id) this.unqueue(o);
    peer.queue = mode; peer.info = info && typeof info === 'object' ? info : {};
    q.list.push(peer);
    this.updateQueue(mode);
  }
  unqueue(peer) {
    if (!peer.queue) return;
    const mode = peer.queue, q = this.queues[mode];
    q.list = q.list.filter((p) => p !== peer);
    peer.queue = null;
    this.updateQueue(mode);
  }
  updateQueue(mode) {
    const q = this.queues[mode], M = MODES[mode], t = this.now();
    if (q.list.length < M.min) q.startAt = 0;
    else if (!q.startAt) q.startAt = t + M.wait * 1000;
    if (q.list.length >= M.max) q.startAt = Math.min(q.startAt, t + Math.min(3, M.wait) * 1000);
    this.sendQueue(mode);
  }
  sendQueue(mode) {
    const q = this.queues[mode], M = MODES[mode];
    const msg = JSON.stringify({ t: 'queue', mode, n: q.list.length, max: M.max, min: M.min, startsIn: q.startAt ? Math.max(0, (q.startAt - this.now()) / 1000) : null, online: this.peers.size });
    for (const p of q.list) this.send(p, msg);
  }

  // ---------------- matches ----------------
  startMatch(mode) {
    const q = this.queues[mode], M = MODES[mode];
    const players = q.list.splice(0, M.max);
    q.startAt = 0;
    const id = rid(), seed = Math.floor(Math.random() * 1e9);
    // humans take random slots among all the seats, so where they wake up is not decided by join order
    const seats = [...Array(M.max).keys()].sort(() => Math.random() - 0.5);
    const match = { id, mode, seed, max: M.max, peers: new Map(), slots: [], states: {}, dirty: new Set(), claims: new Map(), host: -1, started: this.now(), dead: new Set() };
    players.forEach((p, i) => {
      p.queue = null; p.match = match; p.slot = seats[i];
      match.peers.set(p.slot, p);
      match.slots.push({ slot: p.slot, id: p.id, name: p.name, info: p.info });
    });
    match.slots.sort((a, b) => a.slot - b.slot);
    match.host = Math.min(...match.peers.keys());
    this.matches.set(id, match);
    const base = { t: 'start', id, mode, seed, max: M.max, slots: match.slots, host: match.host, now: this.now() };
    for (const [slot, p] of match.peers) this.send(p, { ...base, you: slot });
    this.log(`match ${id} ${mode} started with ${players.length} players`);
    if (q.list.length) this.updateQueue(mode);
  }
  leaveMatch(peer) {
    const m = peer.match; if (!m) return;
    m.peers.delete(peer.slot);
    peer.match = null;
    this.broadcast(m, { t: 'left', slot: peer.slot });
    if (!m.peers.size) { this.matches.delete(m.id); this.log(`match ${m.id} ended`); return; }
    if (m.host === peer.slot) {
      m.host = Math.min(...m.peers.keys());
      this.broadcast(m, { t: 'host', slot: m.host });
    }
    peer.slot = -1;
  }
  broadcast(m, obj, except = null) {
    const s = JSON.stringify(obj);
    for (const p of m.peers.values()) if (p !== except) this.send(p, s);
  }
  relay(peer, m) {
    const match = peer.match;
    const out = JSON.stringify({ t: 'e', f: peer.slot, d: m.d });
    if (m.to != null) { const p = match.peers.get(+m.to); if (p) this.send(p, out); return; }
    for (const p of match.peers.values()) if (p !== peer) this.send(p, out);
  }
  claim(peer, k) {
    const m = peer.match;
    const ok = !m.claims.has(k);
    if (ok) m.claims.set(k, peer.slot);
    this.send(peer, { t: 'claim', k, ok });
    if (ok) this.broadcast(m, { t: 'claimed', k, slot: peer.slot }, peer);
  }

  // ---------------- clock ----------------
  tick() {
    this.ticks++;
    const t = this.now();
    for (const [mode, q] of Object.entries(this.queues)) {
      if (q.startAt && t >= q.startAt && q.list.length >= MODES[mode].min) this.startMatch(mode);
      else if (q.list.length && this.ticks % 20 === 0) this.sendQueue(mode);
    }
    if (this.ticks % SNAP_EVERY === 0) {
      for (const m of this.matches.values()) {
        if (!m.dirty.size) continue;
        const s = {};
        for (const slot of m.dirty) s[slot] = m.states[slot];
        m.dirty.clear();
        this.broadcast(m, { t: 'snap', s });
      }
    }
    // idle players on the menu see how many are online and queued
    if (this.ticks % 60 === 0) {
      const msg = JSON.stringify({ t: 'stats', online: this.peers.size, queues: this.queueCounts(), matches: this.matches.size });
      for (const p of this.peers) if (!p.match && !p.queue && p.id) this.send(p, msg);
    }
  }
  get busy() { return this.peers.size > 0; }
}
