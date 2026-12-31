# Survive Them (first called Eighteen to Dawn): asset list

Nothing here is a placeholder, and none of the models were drawn or built in code.

| Used for | Files | Source |
|---|---|---|
| Survivor | m/survivor.glb | Meshy community library, CC0, auto-rigged by Meshy |
| Zombies: shambler, office worker, nurse, doctor, brute, skeleton | crowd/ | Meshy community library, CC0, auto-rigged by Meshy |
| Buildings, vehicles, street props, guns, pickups | m/ | Meshy community library, CC0, reduced and re-baked for the web |
| Road (Road009C), lots (Road012A), pavement (PavingStones136), concrete (Concrete047A), grass (Ground037), planks (Planks012), cobbles (PavingStones070), each with relief and roughness | tex/ | ambientCG, CC0 |
| Street decals: road damage, leaves, manhole, drain | tex/decal | ambientCG, CC0 |
| Endless mode weapons and pickups: fire axe, grenade, molotov, landmine, sentry gun, gun drone, barbed wire, chainsaw, supply crate, ammunition box, coin | m/ | Meshy community, CC0 |
| Gear and sniper pictures: vest, syringe, boots, magnet, drink, watch, satchel, sniper rifle, ammunition | icons/ | Stills of Meshy community models, CC0 |
| Street trees: two ash, one oak | m/tree*.bin, tex/bark*, tex/leaf_* | ez-tree by Daniel Greenheck, MIT (bark photo from Poly Haven, CC0) |
| Fire | tex/flame.webp | Filmed flame flipbook, Unity Labs VFX, CC0 |
| Mutant in the torn hazmat suit | crowd/mutant | Meshy community (dertuito777), CC0 |
| Camp guards | m/guard.glb | Meshy community (RaBBiT_Studios), CC0 |
| Camp sniper rifle | m/sniper.glb | Meshy community, CC0 |
| Pictures on cards, buttons and menus | icons/ | Stills of the models above |
| Sounds | sfx/ | game-sound-effects npm collection (Kenney and others), CC0 |
| Lettering | fonts/ | Tilt Neon, Rubik Dirt, Barlow Condensed, SIL OFL |

Made in code: light glows, smoke, rain, blood marks, water, road paint, shop sign boards and overhead wires.

- Brick walls: Bricks074 from ambientCG (CC0), color and relief, laid over the building models.

### Helicopter ride (Meshy community, CC0)
- Parachute: "parashute" by skerchik00
- Rope ladder: "Low Poly Ladder" by Nicojuro
- Door gun with ammo boxes: mounted machine gun by Andree (meshy.ai/posts/01a0bc18-179a-76d2-b86d-1e214c7468d5)

## Version 38

Pictures are packed as KTX2 (Khronos toktx 4.4.2). `assets/basis/` is the Basis Universal transcoder shipped with three.js (Apache 2.0).

## Version 41

- Riot officer: "SWAT Officer Formation" by lordninja097, CC0 (meshy.ai/posts/019a1bdc-16d4-7e15-9c48-93ea1d589c34)
- Screamer: "a beautiful zombie woman" by BrainJoose, CC0 (meshy.ai/posts/01961c47-b9b3-74c3-9efc-dee4c5457fed)

## Version 42

No new models.

## Version 45

- Playable Hunter, Sergeant, Mechanic and Medic: Meshy community models, CC0.

## Version 46

No new models.

## Version 47

- Playable Scout: "The Survivor" by rpluis602, Meshy community, CC0 (meshy.ai/posts/019c3939-0227-7e68-867b-efa054d7841c)

## Version 48

- No new models. Speed only: stencil copy skipped, ground drawn last, ground noise read from a small table (src/ground.js, post.js, world.js).

## Version 49

- No new models. Grass blades lit once (ground.js TURF, two steps), automatic quality on computers timed by the graphics chip (game.js steady, post.js gauge).

## Version 50

- New name: Survive Them. No new models.

## Version 51

- Harder to cheat: the shared scoreboard only takes runs its server timed (online/scoreboard-protect.sql), progress is sealed (src/seal.js), test controls are left out of the released game.

## Version 52

- Helicopter: the crosshair is the mouse pointer and every shot goes exactly there; the view turns when the pointer nears an edge.
- `assets/lod.bin`: shorter triangle lists for the same models (made from them by tools/thin.js with meshoptimizer, MIT), used far away, in shadows and in reflections.
