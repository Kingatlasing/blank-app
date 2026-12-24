# Mythfall art credits

No art in this game is drawn in code. Every model and picture comes from these sources:

- **Villagers, Hoplites, Slingers, Axemen, Heroes and the three playable heroes:** Quaternius human character models (worker, adventurer, hooded_adventurer, monarch), CC0 1.0, from the `@netforge/asset-library-files` npm package (a republish of Quaternius CC0 uploads from Poly Pizza). Their weapons are the same pack's sword, greatsword and axe models, held in the hand bone.
- **Captain Tharos:** Quaternius animated pirate character model (lowpoly/pirate.glb), CC0 1.0, same package.
- **Deer and stags to hunt:** Quaternius animated animal models (deer, stag), CC0 1.0, same package.
- **Myth units, the Titan and wild beasts:** Quaternius "Ultimate Monsters" style animated models, CC0 1.0, same package: orc_brute, blob_wizard, mushroom_imp, yeti, dragon_whelp, dragon, dino, crab, slime_spiky, armored_bee.
- **Temples, towers, trees, bushes, grass, statues, shrines, carts:** Quaternius "Ultimate Modular Ruins Pack" (Aug 2021), CC0 1.0, with its own leaf and bark textures. OBJ files converted to one compressed GLB (`assets/models/ruins_kit.glb`).
- **Gold piles, chests, thrown pots and fire:** Quaternius "Modular Dungeon" pack (May 2019), CC0 1.0 (`assets/models/dungeon_kit.glb`).
- **Unit, hero and building pictures:** rendered from the models above, in your browser when the game loads (with textures), with pre-rendered copies in `assets/icons` as a fallback.
- **Buildings (houses, farms, storehouses, barracks, mage hall, beast den):** put together from the ruins and dungeon kit pieces above; see `src/buildings.js`.
- **Title art and the nine god power icons (`assets/art`):** made with ChatGPT image generation.
- **Ground colour:** the grass colour from the ruins pack's own material file.

## Meshy models

Most characters and creatures now use free CC0 community models from [Meshy](https://www.meshy.ai): the files starting with `m_` in `assets/models`. They are lighter copies (fewer triangles, 512 px textures) of the ones in `/meshy-models`, where each model's source is listed. Their pictures in `assets/icons` are rendered from the same models. Any older entry in this file for the same unit is replaced by these: villager-man, hoplite, slinger, axeman, king, sorcerer, minotaur, frost-giant, dragon-whelp, titan-dragon, rock-crab, armored-bee, doe, stag, fat-king, doran, ice-troll, orc, wraith, villager-woman.

## Online play

- Players connect directly to each other (WebRTC) through PeerJS (MIT licence) and its free public connection broker. No account or game server is needed.
- The player who makes the room runs the battle; the other player sends their moves and sees the battle as it happens.

- Buildings (mythfall): Quaternius "Modular Medieval Buildings" and "Farm Buildings" packs, CC0, converted to medieval_kit.glb. Colours follow the matching materials of the other Quaternius kits, because these OBJ exports came with flat grey materials.

- Scout: Quaternius "rogue" character (CC0), from the Net Forge low-poly library.
- Spell and missile pieces: Quaternius "crystal", "rock_small" and "meteor" models (CC0), from the same library. Spells show these models glowing in the spell colour.

- Upgrade pictures and arrows: Quaternius "Ultimate RPG Items" pack (CC0): sword, armor, scroll, heart, bone and arrow, converted to items_kit.glb.
- Walls: Quaternius Modular Dungeon wall pieces. Archer Tower: Quaternius Modular Medieval Buildings tower.

- Wooden walls: Quaternius "Survival Pack" WoodLog model (CC0), stood upright as a palisade. Stone and fortified walls: Modular Dungeon wall, cover, column and banner pieces.

## Added Dec 22 (trees, rocks, gold, sounds)
- Rocks, gold ore rocks and tree stumps: `rock_large`, `rock_tall`, `crystal_rock`, `stump` from the CC0 low-poly library in the `@netforge/asset-library-files` package (CC0 1.0). The gold in the ore rocks is the same model with a gold-coloured material.
- Sound effects and battle music: `assets/sfx/` — `hit, impact, die, coin, level, click, confirm, shoot, dash, hurt, revive, bigkill, boss, step, land` and `music.mp3` from the same CC0 library; `boom, thunder, horn, slam, spell, holy, arrow, swing, chop, build, crash, mine, cheer, lose, coins, bell` from the SFX Kit by Wyzowl, CC0 1.0 (npm package `@fastmotion/sfx`). Converted to MP3, otherwise unchanged.
- Spoken lines use the voice built into your phone or computer (speech synthesis); you can turn voices off in the pause menu.

- Cover art (mythfall_title.jpg, Dec 22): made with ChatGPT image generation in your ChatGPT account, semi-realistic style.

## Added Dec 22 (maps, water, ships, sea monsters, lesser gods)
- Ships (Fishing Boat, Transport Ship, War Galley, Siege Ship): Quaternius "Ship Pack" (Boat, BoatWSail, Viking boat, Sail ship), CC0 1.0. Each is its own GLB (`ship_*.glb`).
- Sea Hound, Leviathan, schools of fish, and the pictures for the sea goddess's powers: Quaternius "Animated Fish Pack" (Shark, Whale, Fish1, Dolphin, Manta ray) with their own swim animation, CC0 1.0. FBX files converted to GLB with three.js.
- Desert scenery (palm trees, dead trees, cactus, bones): Quaternius "Low Poly Desert Pack", coloured by the pack's own palette picture (`Desert_Palette.png`).
- Pines, spruces, autumn and jungle trees, bushes, rocks and grass for the other lands: Quaternius "Nature Pack vol. 3". Its OBJ files have no colours, so leaves, trunks, rocks and grass get a colour for each kind of land (green, frosted, autumn orange and red, dry olive, dark spruce, jungle green).
- These Quaternius packs came from the CC0 mirror used by the `@jgengine/assets` npm package (GitHub releases of Noisemaker111/jgengine).
- The Dock is put together from Ruins, Dungeon and RPG Items kit pieces (logs, crates, barrels, torches, flag).
- Morrak's power pictures are renders of the spike slime, orc brute and dragon models.
- Ground, river beds and water are shaded in colour by the land type; there are no drawn textures.

## Voices
All voices are real recordings by voice actors, downloaded from OpenGameArt.org, trimmed and made smaller for phones.
- **Announcer** ("Prepare yourself", "You win", "Mission completed", "Level up", "Look out"): Kenney, "Voiceover Pack (40+ lines)" and "Voiceover Pack: Fighter (40+ taunts)", CC0 1.0.
- **Spell shouts:** cicifyre, "Female RPG Voice Starter Pack", CC0 1.0.
- **Chatter while story text shows:** MirceaKitsune, "Dialog vocal samples", CC0 1.0.
- **Orc commander and grunts:** Tim Rockk, "Orc voice", CC0 1.0.
- **Demon lord:** Tim Rockk, "Demon voice", CC0 1.0.
- **Minotaur roar:** HaelDB, "Osare Minotaur Sounds", CC0 1.0.
- **Soldier replies, orders and battle cries:** kurt, "Soldier Voice Acting", CC-BY 3.0 (https://opengameart.org/content/soldier-voice-acting). Cut into separate lines.
- **Women's lines** ("My lord", "Stand fast", "Take aim", "What foul being"): RiddlesYouThis, "Female RPG Character voice pack", CC-BY 3.0 (https://opengameart.org/content/female-rpg-character-voice-pack).
- **Hero and creature lines** ("I will fight", "Prepare to die", "Your blood"): HaelDB, "Character quotes", CC-BY 3.0 (https://opengameart.org/content/character-quotes).
