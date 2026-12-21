# Mythfall source

Built with three.js and esbuild: `npx esbuild src/main.js --bundle --format=esm --target=es2020 --outfile=main.js`.

- `data.js` units, champions, gods, powers, ages
- `sim.js` the battle rules (no graphics, ready to port to Unity)
- `ai.js` the computer opponent
- `assets.js` loads the downloaded models and plays their animations
- `render.js` the 3D view
- `profile.js` trophies, gems, unlocks, daily chest and quests
- `main.js` screens, controls and HUD
