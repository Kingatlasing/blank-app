// Cloudflare Worker + Durable Object for the online hub.
// One Durable Object ("global") holds every queue and match, so players anywhere meet in the same lobby.
// Deploy: npx wrangler deploy   (see README.md)
import { Hub } from './hub.js';

export class HubRoom {
  constructor(state) {
    this.state = state;
    this.hub = new Hub({ log: (s) => console.log(s) });
    this.peers = new Map(); // WebSocket -> hub peer
    this.timer = null;
  }
  async fetch(req) {
    if (req.headers.get('Upgrade') !== 'websocket') {
      return new Response(`Caveman Royale hub: ${this.hub.peers.size} online, ${this.hub.matches.size} matches\n`, { headers: { 'access-control-allow-origin': '*' } });
    }
    const [client, server] = Object.values(new WebSocketPair());
    server.accept();
    const peer = this.hub.connect({ send: (s) => server.send(s), close: () => server.close() });
    this.peers.set(server, peer);
    server.addEventListener('message', (e) => { if (typeof e.data === 'string') this.hub.message(peer, e.data); });
    const gone = () => { this.hub.disconnect(peer); this.peers.delete(server); if (!this.peers.size) this.stopClock(); };
    server.addEventListener('close', gone);
    server.addEventListener('error', gone);
    this.startClock();
    return new Response(null, { status: 101, webSocket: client });
  }
  // the 20 Hz clock only runs while someone is connected, so an empty server costs nothing
  startClock() { if (!this.timer) this.timer = setInterval(() => this.hub.tick(), 50); }
  stopClock() { clearInterval(this.timer); this.timer = null; }
}

export default {
  async fetch(req, env) {
    const id = env.HUB.idFromName('global');
    return env.HUB.get(id).fetch(req);
  },
};
