# Asian Zombies: asset list

A new game. Nothing in `eighteen-to-dawn/` (Survive Them) is changed or loaded; everything reused was copied here.
No model was drawn or built in code, and there are no placeholders.

| Used for | Files | Source |
|---|---|---|
| Noodle bowl | m/bowl.glb | Meshy community, aliki, CC0 (meshy.ai/posts/0198ff5b-9f47-76d6-a590-d74805c77d5e) |
| Bullet | m/bullet.glb | Meshy community, MrKujes, CC0 (meshy.ai/posts/0198a697-ef2b-77e2-a5e3-0d48f534f115) |
| Chopsticks | m/chopsticks.glb | Meshy community, anoutosinai, CC0 (meshy.ai/posts/019b001b-e4f9-73be-8970-2d9569e79bf4) |
| Hand | m/hand.glb | Meshy community, izu.111112, CC0 (meshy.ai/posts/hand-01a1fad9-6b35-74c1-bc3e-bc4bd42191c5) |
| Nine zombie kinds | crowd/ | Copied from Survive Them (Meshy community, CC0); the screamer has fewer triangles here |
| Buildings, cars, street props, noodle stand (field stove, table, stools), pickups | m/ | Copied from Survive Them (Meshy community, CC0) |
| Street and pavement | tex/lot, tex/pave | Copied from Survive Them (ambientCG, CC0) |
| Sounds | sfx/ | Copied from Survive Them (Kenney and others, CC0) |
| Upgrade pictures | icons/ | Stills of the models above |
| Lettering | fonts/ | Dela Gothic One, Barlow Condensed (SIL OFL) |

Made in code: neon sign lettering, light glows, overhead wires, smoke and blood puffs, crossing paint, night sky.

Source is in `src/`; `build.sh` bundles it into `game.js`. `src/input.js` is the shared touch, mouse and controller file.
Raise `?v=` in index.html (both places) and in the arcade's index.html after each change, so phones pick up the new version.

## Voice murmurs (assets/sfx/v_*.mp3)
Original lines generated with Kokoro v1.1-zh (Apache 2.0). No recordings or imitations of real people.
