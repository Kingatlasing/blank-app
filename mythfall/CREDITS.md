# Mythfall art credits

No art in this game is drawn in code. Every model and picture comes from these sources:

- **Champions, army units and wild beasts:** Quaternius "Ultimate Monsters" style animated models, CC0 1.0 (public domain), from the `@netforge/asset-library-files` npm package (a republish of Quaternius CC0 uploads from Poly Pizza): demon, alien_big, demon_blue, mushroom_king, blob_bird, orc_brute, blob_wizard, ninja_brute, mushroom_imp, yeti, dragon_whelp, dragon, dino, crab, slime_spiky, armored_bee.
- **Temples, towers, trees, bushes, grass, statues, shrines, carts:** Quaternius "Ultimate Modular Ruins Pack" (Aug 2021), CC0 1.0, with its own leaf and bark textures. OBJ files converted to one compressed GLB (`assets/models/ruins_kit.glb`).
- **Gold piles, chests, thrown pots and fire:** Quaternius "Modular Dungeon" pack (May 2019), CC0 1.0 (`assets/models/dungeon_kit.glb`).
- **Unit and champion pictures (`assets/icons`):** snapshots rendered from the models above.
- **Title art and the nine god power icons (`assets/art`):** made with ChatGPT image generation.
- **Ground colour:** the grass colour from the ruins pack's own material file.

## Online play

- Players connect directly to each other (WebRTC) through PeerJS (MIT licence) and its free public connection broker. No account or game server is needed.
- The player who makes the room runs the battle; the other player sends their moves and sees the battle as it happens.
