# Caveman Royale online hub

The small server that online matches go through: 30-player island battle royale and the Colosseum modes.
It does no game simulation (see `hub.js` for how a match stays in sync), so it is cheap to run.

- `hub.js`: matchmaking queues, match rooms, batched snapshots, events, claims, host choice. No I/O.
- `worker.js` + `wrangler.toml`: Cloudflare Worker with one Durable Object (`HubRoom`) holding every queue and match.
- `node.js`: the same hub on plain Node (local tests: `npm install && WAIT=4 npm start`, then open the game with
  `?server=ws://localhost:8787`).

## Deploy on Cloudflare (free plan)

1. Sign up at dash.cloudflare.com (free).
2. Workers & Pages > Create > Import a repository > connect GitHub > pick `Kingatlasing/blank-app`.
3. Branch `games`, root directory `caveman-royale-server`. Leave the build command empty; the deploy command is
   `npx wrangler deploy`.
4. Deploy. The address looks like `https://caveman-royale-hub.<your-name>.workers.dev`.
5. Put `wss://caveman-royale-hub.<your-name>.workers.dev` in the game's `src/net/serverConfig.js` (SERVER_URL),
   rebuild, and update the arcade.

Free plan budget: 100,000 requests a day. Each player sends 10 updates a second and 20 incoming WebSocket
messages count as one request, so one 12-minute match with 30 people costs about 11,000 requests (about 9 full
matches a day; matches with fewer people and more bots cost less). The Workers Paid plan ($5/month) raises this
to 10 million requests a month.
