# Caveman Royale

A 3D stone-age battle royale that runs in the browser (three.js). 30 survivors (you + 29 bots) drop onto an island,
gather rocks, sticks, flint, grass, bark and wood, craft tools and weapons, and fight while gas and then lava close in.
Five islands (Greenwood, Viper Jungle, Frostbite Peaks with cold, Dune Sea with thirst, Ashfall Caldera), knife bleeding
with a bleed-out timer, bandages, flint fire (campfires, torches, fire spears and arrows, burning trees), poison darts and
a blowgun, tool wear, body looting, and short camera cutscenes. `?island=jungle` and `?nocut` work in the URL.

## Colosseum mode

COLOSSEUM on the main menu starts a full day of Roman games against 11 AI gladiators, one event after another, with
points and standings after each event and a final ranking:

1. **Pompa** (cutscene): the parade through the gate and the salute to the host.
2. **Venatio**, the morning hunt: the floor turns into a forest and beasts come up through trapdoors in three waves.
3. **Ludi Meridiani**, midday: everyone gets a stick or a wooden sword, spike traps spring from the sand and a horned beast is let loose.
4. **Proelium** (a battle re-enactment, red against blue) or **Naumachia** (the same on a flooded floor with boats).
5. **Munera**, the afternoon duels: the best survivors fight in matched pairs (secutor v retiarius, murmillo v thraex...).
   When one falls the crowd decides: mercy or the sword. The last one standing is champion.

Points come from surviving, health left, kills, beasts, damage, blocks and parries, and crowd favour. If you go down
with the crowd on your side you are spared (with a penalty); otherwise you are out and your place is locked.

Seven gladiator types (murmillo, secutor, thraex, hoplomachus, retiarius, dimachaerus, provocator), each with its own
weapon, shield, armour, speed and special move. Three difficulties (tiro, veteranus, primus).

Fighting is deliberate: the mouse (or a thumb pad on phones) moves your weapon around a guard circle, and a cut comes
from the side your weapon is on. Your shield follows the same aim while you hold block, so you block by covering the side
the enemy's blow comes from (the guard dial bottom right shows their wind-up). Parrying a blow at the right moment
staggers them. Stamina, wounds that bleed (bind them), armour per body zone and footwork all matter.

PC keys (rebindable through `profile.arenaBinds`): mouse aims · left click cut · right click thrust · hold Shift block ·
Space dodge (with a direction) · F shield bash · E special · Q or middle click target · B bind wound · T taunt ·
V first/third person · hold Tab standings · Esc pause.
Touch: left stick moves · blade pad (drag to aim, swipe to cut, tap to thrust) · BLOCK, DODGE, CUT, THRUST, BASH,
special, LOCK, BIND, TAUNT and VIEW buttons.

## Play locally

```
npm install
npm run dev        # open the printed http://localhost:5173 link
```

`npm run build` makes a static `dist/` folder you can host anywhere (it must be served over http, not opened as a file).

## Controls

Every key can be changed in Settings > Keyboard & Mouse (two keys per action, saved in the browser).
Defaults: WASD move · mouse look · left click attack · right click aim · Space jump/drop/glider · Shift sprint ·
C or Ctrl crouch · Z prone · E or F pick up (hold on crates) · 1-6 or wheel hotbar · X last item · Q (hold) weapon wheel ·
B (hold) quick craft wheel · Tab or I bag · G throw · R reload · H heal · V first/third person · M map · Esc pause.
Options: aim hold/toggle, sprint hold/toggle/always, crouch toggle/hold, aim-in sensitivity, mouse wheel on/off/reversed.

Touch: floating stick (push past the top ring to lock sprint), drag right side to look, FIRE (plus optional left FIRE),
AIM, JUMP, CROUCH (hold = prone), HEAL, pop-up USE / RELOAD / THROW, WEAPONS and CRAFT wheels next to the hotbar,
tap the minimap for the big map. Settings > Touch has look sensitivity and a drag-and-drop button layout editor.

## Code map

- `src/config.js` – items, weapons, recipes, status effects (bleed, burn, poison), what each tool gets from each resource, zone phases, skins, crate loot
- `src/biomes.js` – the five island types: terrain shape, colours, sky, plants, cold and thirst
- `src/fx.js` – fire, smoke, blood, poison, snow and ash particles and fire lights
- `src/cutscene.js` – camera cutscenes (match intro, victory)
- `src/world.js` – island terrain, water, sky, resource scattering, lava shader, gas wall, collisions
- `src/character.js` – animated character, stance (stand/crouch/prone), held weapon, animation layering
- `src/controls.js` – the list of bindable actions, default keys, key names
- `src/input.js` – keyboard/mouse/touch state read through actions
- `src/touch.js` – touch buttons, stick, sprint lock, layout editor
- `src/game.js` – match flow, player controls, camera, combat, projectiles, crates, loot, zone damage, results
- `src/bots.js` – bot AI (gathers with real tools, crafts, loots crates, heals, fights, follows the zone)
- `src/ui.js`, `index.html`, `src/style.css` – HUD, bag & crafting, weapon wheel, maps, menus, locker & shop
- `src/arena/` – Colosseum mode: `index.js` (select screen), `arena.js` (events, scoring, cutscenes, camera, melee
  resolution), `fighter.js` (guard, cuts, thrusts, shield, wounds, IK arms), `ai.js`, `beasts.js`, `classes.js`
  (gladiator types, weapons, beasts), `colosseum.js` (the building, crowd, trapdoors, forest/spikes/water), `combat.js`
  (hit geometry), `hud.js`, `sound.js`, `arena.css`, `arenaAssets.js`
- `ASSETS.md` – every third-party asset with its licence, and the Meshy.ai replacement slots
