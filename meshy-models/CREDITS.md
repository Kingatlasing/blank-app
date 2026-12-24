# Meshy models: credits

These are free community models from [Meshy](https://www.meshy.ai), released under
CC0 (public domain), and rigged in Meshy. Credit is not required; it is given with thanks.

Each file was shrunk with glTF-Transform 4 (`optimize`, WebP textures up to 1024 px, no
mesh compression). Loaders need `EXT_texture_webp` support, which three.js GLTFLoader has.

| File | Meshy model | Clips |
| --- | --- | --- |
| abyss-colossus.glb | Emberwing Bronze Dragon | Idle\*\*, Walking\*\*, Flying\*\*, Attack\*\*, Hit_Reaction\*\*, Dead\*\* |
| armored-bee.glb | Scorpion Wasp Hybrid | Idle\*\*, Walking\*\*, Flying\*\*, Attack\*\*, Hit_Reaction\*\*, Dead\*\* |
| axeman.glb | The Iron Forger | Running, Walking, Charged_Axe_Chop, Dead, Hit_Reaction, Idle |
| boar.glb | Wild Boar | cattle_Frun, cattle_Fwalk, cattle_alert, cattle_dead, cattle_idle |
| doe.glb | Graceful Doe | cattle_dead, deer_idle01, deer_run, deer_walk |
| doran.glb | The Weathered Wanderer | Running, Walking, Dead, Hit_Reaction, Idle, Right_Hand_Sword_Slash |
| dragon-whelp.glb | fire dragon 3d | Idle\*\*, Walking\*\*, Flying\*\*, Attack\*\*, Hit_Reaction\*\*, Dead\*\* |
| duskwing.glb | Vampire Bat | Idle\*\*, Flying\*\*, Attack\*\*, Hit_Reaction\*\*, Dead\*\* |
| fat-king.glb | Full body character reference of a | Running, Walking, Idle, Right_Hand_Sword_Slash, Dead*, Hit_Reaction* |
| frost-giant.glb | Bonebound Colossus | Running, Walking, Charged_Axe_Chop, Dead, Hit_Reaction, Idle |
| goat.glb | Gentle Mountain Goat | cattle_dead, deer_idle, deer_run, deer_walk, fawn_run02 |
| hoplite.glb | Realistic Ancient Athenian Hoplite Fully | Running, Walking, Idle*, Dead*, Hit_Reaction*, Thrust_Slash* |
| horse.glb | Chestnut Draft Horse with Harness | cattle_dead, horse_Canter, horse_Idle, horse_Sprint, horse_Walk |
| ice-troll.glb | Frostfang Titan | Running, Walking, Dead, Hit_Reaction, Idle, Punch_Combo, Punch_Pose |
| imp.glb | Dungeon Goblin Warlord | Running, Walking, Charged_Axe_Chop, Dead, Hit_Reaction, Idle |
| king.glb | Ironbound Wanderer | Running, Walking, Dead, Hit_Reaction, Idle, Over_Shoulder_Throw |
| minotaur.glb | Ironbound Minotaur | Running, Walking, Charged_Axe_Chop, Dead, Hit_Reaction, Idle |
| mirewitch.glb | Mycelial Reaper | Running, Walking, Attack, Dead, Hit_Reaction, Idle, Zombie_Scream |
| orc.glb | Skullbreaker Warlord | Running, Walking, Charged_Axe_Chop, Dead, Hit_Reaction, Idle |
| rock-crab.glb | Giant Coastal Crab On The Beach | Idle\*\*, Walking\*\*, Attack\*\*, Hit_Reaction\*\*, Dead\*\* |
| slinger.glb | Hooded Ranger in Leather Armor, by HumbleKnoll133 | Running*, Walking*, Dead*, Hit_Reaction*, Idle*, Over_Shoulder_Throw* |
| sorcerer.glb | Hooded Sorcerer | Running, Walking, Dead, Hit_Reaction, Idle, mage_soell_cast |
| stag.glb | Majestic Stag | cattle_dead, deer_idle, deer_run, deer_walk |
| titan-dragon.glb | Crimson Wyrm of Ashen Skies | Idle\*\*, Walking\*\*, Flying\*\*, Attack\*\*, Hit_Reaction\*\*, Dead\*\* |
| trident-demon.glb | Abyssal Hellforged Warlord | Running, Walking, Dead, Hit_Reaction, Idle, Thrust_Slash |
| villager-man.glb | The Weary Peasant | Running, Walking, Charged_Axe_Chop, Dead, Hit_Reaction, Idle |
| villager-woman.glb | The Weathered Village Woman | Running, Walking, Charged_Axe_Chop, Dead, Hit_Reaction, Idle |
| werewolf.glb | Moonfang Rising | Running, Walking, Attack, Dead, Hit_Reaction, Idle, Zombie_Scream |
| wolf.glb | Lone Gray Wolf | leopard_skill2, wolf_dead, wolf_idle, wolf_idle1, wolf_run_fight_forward, wolf_walk_fight_forward |
| wraith.glb | Shadow Wraith | Running, Walking, Dead, Hit_Reaction, Idle, mage_soell_cast |

\* Copied from the axeman (Thrust_Slash from the trident-demon, Over_Shoulder_Throw from the king) and fitted to this skeleton.

werewolf, wolf and boar also had their triangle counts reduced to load faster on phones.

\*\* Made for this project on the model's own skeleton (wing bones were added to armored-bee). Flying clips stay at ground height: raise the model in game.

The slinger is fitted to the king's skeleton and uses the king's clips. The sling is a separate `Sling` bone in the right hand.
