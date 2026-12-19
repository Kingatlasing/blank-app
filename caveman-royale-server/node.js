// Node server for the online hub (local tests, or any Node host such as Render).
// Run: npm install && npm start   (PORT defaults to 8787)
import http from 'node:http';
import { WebSocketServer } from 'ws';
import { Hub, MODES } from './hub.js';

const PORT = +process.env.PORT || 8787;
// shorter countdowns for local tests, e.g. WAIT=3
if (process.env.WAIT) for (const m of Object.values(MODES)) if (m.wait) m.wait = +process.env.WAIT;
const hub = new Hub({ log: (s) => console.log(new Date().toISOString(), s) });
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'content-type': 'text/plain', 'access-control-allow-origin': '*' });
  res.end(`Caveman Royale hub: ${hub.peers.size} online, ${hub.matches.size} matches\n`);
});
const wss = new WebSocketServer({ server, maxPayload: 64 * 1024 });
wss.on('connection', (ws) => {
  const peer = hub.connect({ send: (s) => ws.readyState === 1 && ws.send(s), close: () => ws.close() });
  ws.on('message', (data, isBinary) => { if (!isBinary) hub.message(peer, data.toString()); });
  ws.on('close', () => hub.disconnect(peer));
  ws.on('error', () => hub.disconnect(peer));
});
setInterval(() => hub.tick(), 50);
server.listen(PORT, () => console.log(`Caveman Royale hub listening on :${PORT}`));
