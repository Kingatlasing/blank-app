# Caveman Royale – asset list

No art, models, textures or sounds in this game were made by Claude. Everything visual and audible comes
from free CC0 (public domain) packs, or is a clearly marked stand-in waiting for a Meshy.ai model.
The only things drawn in code are the terrain colours, the water, the sky and horizon haze, the lava glow, the gas wall,
the soft round flame dot used by fire particles, and the UI (menus, icons are standard emoji).

## Third-party assets used

| In game | File(s) | Creator / pack | Licence | Where it was downloaded |
| --- | --- | --- | --- | --- |
| Every player and bot, all animations (run, crouch, crawl/prone, jump, swim, punch, sword swing, aim, shoot, reload, throw, bandage, death, dance...) | `public/assets/char/UAL1.glb` | Quaternius – Universal Animation Library | CC0 1.0 | github.com/tilakpatell/tilakverse-assets (`quaternius/universal-animation-library`) |
| Trees, pines, dead trees, boulders, pebbles, grass, bushes, ferns, flowers, mushrooms | `public/assets/nature/*.gltf/.bin/.png` | Quaternius – Stylized Nature MegaKit | CC0 1.0 | github.com/tilakpatell/tilakverse-assets (`quaternius/stylized-nature-megakit/glTF`) |
| Flint knife, stone axe, pickaxe, spear, bow, pin gun body, arrows and pins | `public/assets/weapons/*.fbx` | Quaternius – Medieval Weapons Pack (Sept 2018) | CC0 1.0 | github.com/beep2bleep/FreeAssetsByKenneyNLandQuaternius |
| Supply crate (falls from the sky) | `public/assets/props/Chest.fbx` | Quaternius – Updated Modular Dungeon (May 2019) | CC0 1.0 | same as above |
| Loot pile left by eliminated players | `public/assets/props/crate.glb` | Kenney – Platformer Kit 1.0 | CC0 1.0 | same as above |
| Jungle trees, giant pines, twisted trees, big leafy plants, ferns, long bushes, flowers, bracket and oyster mushrooms | `public/assets/nature/TallThick_*`, `GiantPine_*`, `TwistedTree_*`, `Plant_*`, `Fern_2`, `Bush_Long_*`, `Flower_*`, `Mushroom_Laetiporus/Oyster` | Quaternius – Stylized Nature MegaKit | CC0 1.0 | github.com/tilakpatell/tilakverse-assets. Tall-thick and twisted leaf textures were re-hued to green. |
| Palm trees (jungle, desert) | `public/assets/biome/PalmTree_1..5.glb` | Quaternius – Ultimate Nature pack | CC0 1.0 | github.com/beep2bleep/FreeAssetsByKenneyNLandQuaternius (FBX converted to GLB with Blender, textures 512 px) |
| Cacti (desert) | `public/assets/biome/Cactus_1..3.glb` | Quaternius – Desert pack | CC0 1.0 | same (.blend converted to GLB) |
| Snowy pines (winter) | `public/assets/biome/PineTree_Snow.glb`, `PineTreeTall_Snow.glb`, `treeSnow.glb`, `Tree1.glb` | Quaternius – Ultimate Nature pack; Kenney – Platformer Kit | CC0 1.0 | same |
| Campfire, wall torch, skulls and bones | `public/assets/biome/Woodfire.glb`, `Torch.glb`, `Skull.glb`, `Bones.glb` | Quaternius – Updated Modular Dungeon | CC0 1.0 | same |
| Wooden club, stone hammer, staff (stick / blowgun stand-in) | `public/assets/biome/Club.glb`, `Hammer_Double.glb`, `WoodenStaff.glb` | Quaternius – Knight pack, Medieval Weapons, RPG pack | CC0 1.0 | github.com/tilakpatell/tilakverse-assets and beep2bleep repo |
| Fire, smoke and spark particles | `public/assets/fx/particle.png`, `smoke.png`, `burst.png` | Kenney – particle sprites (from the FPS starter kit) | CC0 1.0 | github.com/KenneyNL/Starter-Kit-FPS |
| Sound effects | `public/assets/sfx/*.mp3` (converted from the original .ogg) | Kenney – FPS, 3D Platformer and City Builder starter kits | CC0 1.0 | github.com/KenneyNL/Starter-Kit-FPS, -3D-Platformer, -City-Builder |

Textures were only downscaled to 1024 px and normal maps were dropped to keep the download small.

### Meshy community cavemen (free)

| Character | File | Source | Licence |
| --- | --- | --- | --- |
| Prehistoric Warrior in Animal Fur (by bravedrifter872) | `public/assets/char/caveman2.glb` | Meshy community library | CC0 1.0 |
| Male Neanderthal Stone Age Hunter (by sebastianbrunnlechner) | `public/assets/char/caveman3.glb` | Meshy community library | CC0 1.0 |
| Prehistoric woman in a fur dress (by sonjon97) | `public/assets/char/caveman4.glb` | Meshy community library | CC0 1.0 |

Each was remeshed to about 10k triangles and auto-rigged in the Meshy web app for free, then the bones were renamed to the caveman1 names, animations stripped and textures cut to 1024 px JPEG. Bots and the player pick one of the four at random.

### Meshy community props (free, CC0)

In the build (`public/assets/meshy/<id>.glb`, decimated to about 6k triangles, 512 px JPEG textures, matte):
torch (Tocha Apagada), flint knife, stone axe, stone hammer, stone pickaxe (Stonebound Tomahawk), sharpened stick (Rustic Spear Stick),
stick (Weathered Branch). Picked from the meshy.ai community library, all CC0; creators of the picks: Leo Ford, benyder4533, erotec2013,
sekyofficial, Nope, m.seliger. `assets.js` → `MESHY_PROPS` lists the ids it loads; a file named after another item id (campfire,
canteen, dart, blowgun) can be added the same way. Campfire, waterskin and dart downloads were not found on the laptop, so those keep the
Quaternius stand-ins. The loader stands each model upright with its heavy end on top (`standUp`). The stick and sharpened-stick models also lie
on the ground as the fallen sticks you pick up (`assets.js` → `LYING`), in place of the shrunken dead tree.

Still waiting on Meshy (the Meshy site could not be reached from the cloud workspace on Dec 18): leafy jungle and forest
trees, plants, rocks and stones, and the campfire, waterskin/canteen and dart. (The Colosseum went all-Meshy in PR 11.)
Put tree and plant models in `public/assets/meshy/nature/` named `M_<name>__h<height in metres>.glb` and add the names to
the island lists in `biomes.js`; the loader already handles that naming and skips any that are missing.

### Colosseum mode (`public/assets/arena/`, all CC0)

| What | Files | Source | Licence |
| --- | --- | --- | --- |
| Arches, walls, columns, stairs, gates, trapdoors, spike traps, banners, torches, statues, boats, barrels | `build/*.fbx` | Quaternius Modular Dungeon / Pirate / Medieval kits (via github.com/beep2bleep/FreeAssetsByKenneyNLandQuaternius) | CC0 |
| Swords, spear, dagger, shields, helmets, club, shoulder pads | `gear/*.fbx` | Quaternius Medieval Weapons and Knight packs (same repo) | CC0 |
| Wolf, pig (boar), cow (aurochs), raptor, T-rex, triceratops (bull) | `beasts/*.fbx` | Quaternius Animal Pack Vol.2, Farm Animals, Dinosaur pack (same repo) | CC0 |
| Crowd (sitting, cheering, waving) and host | `crowd/*.fbx` | Quaternius Posed Background Characters (same repo) | CC0 |
| Impact, footstep and jingle sounds | `sfx/*.mp3` | Kenney Impact Sounds and Music Jingles (via github.com/iree-gd/iree.gd), knife slice from Kenney RPG Audio (via godotengine/godot-benchmarks) | CC0 |
| Particles | `fx/*.png` | Kenney particles (from the KenneyNL starter kits on GitHub) | CC0 |

Meshy community models that would be good upgrades here (not yet in the build; drop the file in and change the
name in `src/arena/arenaAssets.js` / `classes.js`): a real colosseum or arena wall section, trident, throwing net,
rectangular scutum, crested galea helmet, lion, bear, elephant.

## Stand-ins to replace with Meshy.ai (or any other 3D tool)

Drop a new `.glb` in the listed path and change the one line named in the right column.

| Slot | Current stand-in | What it should be | Code to change |
| --- | --- | --- | --- |
| Caveman character + skins | Quaternius mannequin, recoloured per skin | Rigged caveman (Unreal/UE mannequin skeleton so UAL animations still fit), one mesh per outfit skin | `assets.js` → `loadAll` (`char/UAL1.glb`), `config.js` → `SKINS.character` |
| Flint knife | Quaternius Dagger | Flint blade lashed to a wooden handle | `assets.js` → `WEAPON_FILES.knife` |
| Stone axe | Quaternius Axe_Small | Stone head tied to a branch | `WEAPON_FILES.axe` |
| Stone pickaxe | Quaternius Hammer_Small | Stone pick head on a handle | `WEAPON_FILES.pickaxe` |
| Pin gun | Quaternius Bow_Wooden2 held sideways | Primitive spring/elastic launcher that fires flint pins | `WEAPON_FILES.pingun`, hold pose in `character.js` → `HOLD.pingun` |
| Flint pin (ammo) | Quaternius Arrow, shrunk | Short flint dart | `game.js` → `spawnProjectile` |
| Flint deposits and loose flint | Quaternius Pebble_Square, tinted dark grey | Dark glassy flint nodules | `assets.js` → `NATURE.flintrock` / `NATURE.flintpebble` |
| Stick piles | Quaternius DeadTree_3 shrunk to 10% | Bundle of fallen sticks | `NATURE.stickpile` |
| Bandage | none (inventory icon only) | Roll of grass-fibre bandage | add to `WEAPON_FILES` + `HOLD` |
| Leaf glider | none (character just floats down) | Big leaf / hide glider | attach in `character.js` when `air === 'glide'` |
| Drop vehicle | none (drop line on the map) | E.g. a giant bird or hot-air hide balloon | `game.js` → `updateDrop` |
