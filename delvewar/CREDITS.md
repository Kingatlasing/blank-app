# Delvewar art credits

No art in this game is drawn in code. Every model and picture comes from these sources:

- **Monsters (all 16 creatures and the imp):** Quaternius, "Ultimate Monsters" style animated models, CC0 1.0 (public domain). Obtained from the `@netforge/asset-library-files` npm package, which republishes Quaternius CC0 uploads from Poly Pizza.
  imp, slime_green, yeti, ninja_brute, crab, fluffy_flyer, blob_wizard, mushroom_king, dino, ghost_skull, orc_brute, demon, ghost, skull_hopper, mushroom_imp, alien_big, dragon.
- **Dungeon pieces (walls, floors, traps, doors, gold, furniture):** Quaternius, "Modular Dungeon" pack (May 2019), CC0 1.0. OBJ files converted to one compressed GLB (`assets/models/dungeon_kit.glb`), colours taken from the pack's own material files.
- **Item pictures (`assets/icons`):** snapshots of the models above, rendered from the models themselves.
- **Title art (`assets/art/delvewar_title.jpg`):** made with ChatGPT image generation.

## Online play

- Players connect directly to each other (WebRTC) through PeerJS (MIT licence) and its free public connection broker. No account or game server is needed.
- The player who makes the room runs the battle; the other player sends their moves and sees the battle as it happens.

- Buildings (delvewar): Quaternius "Modular Medieval Buildings" and "Farm Buildings" packs, CC0, converted to medieval_kit.glb. Colours follow the matching materials of the other Quaternius kits, because these OBJ exports came with flat grey materials.

## Added Dec 22
- Gold ore on gold blocks: `crystal_rock` from the CC0 low-poly library in the `@netforge/asset-library-files` package (CC0 1.0), with a stone-grey rock and gold-coloured crystals.
- Sound effects and battle music in `assets/sfx/`: from the same CC0 library and the SFX Kit by Wyzowl (CC0 1.0, npm package `@fastmotion/sfx`), converted to MP3.
- Spoken lines use the voice built into your phone or computer (speech synthesis).

- Cover art (delvewar_title.jpg, Dec 22): made with ChatGPT image generation in your ChatGPT account, semi-realistic style.
