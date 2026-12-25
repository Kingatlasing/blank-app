# Runecode source

Built with three.js, acorn and esbuild: `./build.sh` (or `npx esbuild src/main.js --bundle --format=esm --target=es2020 --minify --outfile=main.js`).

- `runner.js` runs the player's JavaScript: friendly errors, loop guards, line tracking (acorn)
- `grid.js` Hero Path rules (no graphics); `gridview.js` the 3D board and replay
- `magic.js` Scene Magic world, API and checks
- `games.js` the five Build-a-Classic games, running on the player's functions
- `lessons/` all lesson content: `path.js`, `lab.js`, `duels.js`, `builds.js`
- `stage.js` renderer, camera, touch (one finger pans, two fingers pinch-zoom and twist-turn)
- `assets.js` model loading and sizing; `editor.js` the code editor; `profile.js` XP, gems, streaks, badges
- `main.js` screens and flow

Tests: `node tests/path.mjs`, `tests/lab.mjs`, `tests/magic.mjs`, `tests/builds.mjs` check every lesson's sample solution passes and its starter code doesn't. `tests/ui.mjs`, `tests/flows.mjs`, `tests/monkey.mjs` drive the game in headless Chrome at iPhone size.
