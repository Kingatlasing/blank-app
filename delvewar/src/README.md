# Delvewar source

The game in `../main.js` is built from these files with esbuild (three.js 0.170 bundled in):

    npm install three@0.170.0 esbuild
    npx esbuild src/main.js --bundle --minify --format=esm --target=es2020 --outfile=main.js

- `data.js` creatures, rooms, traps, spells (plain data)
- `sim.js` the rules engine, no graphics (portable to Unity)
- `ai.js` the rival keeper
- `render.js` three.js view
- `main.js` screens, controls and HUD
- `home.js` home dungeon, raids, leagues and rewards
- `audio.js` synthesized sound effects

Art: see ../CREDITS.md. Monsters and dungeon pieces are downloaded Quaternius CC0 models (assets/models), loaded by src/assets.js.
