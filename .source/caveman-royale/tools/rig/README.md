# Rigging static Meshy models (Blender 4, headless)

Meshy community models come as static meshes. These scripts give them a skeleton so the game can animate them.

- `quad.py` – four-legged animals. Finds the long axis, head, feet; builds hips/chest/neck/head/tail/four 2-bone legs;
  skins with distance-to-bone weights; keys Walk, Run (gallop), Idle, Attack (rear and lunge) and Death clips.
  `blender -b -P quad.py -- in.glb out.glb [yawDegrees]` (pass a yaw if the auto-detected heading is wrong; the wolf needed 45).
- `human.py` – people in A/T pose. Builds a humanoid skeleton from the mesh (hands found at the arm extremes, feet at the
  lowest points), skins it with smoothed distance weights, then bakes static poses:
  `SMOOTH=6 POSTDEC=0 blender -b -P human.py -- in.glb outPrefix 0 sit,cheer,point,wave` (poses: stand, wave, salute,
  sit, cheer, point). Decimate afterwards with `../dec.mjs` (ERR=0.008, about 3k triangles for the crowd).
- `seats.html` – open through the Vite dev server: raycasts the colosseum model's terraces and prints the seat spots
  that go in `public/assets/arena/seats.json`.

Rigged outputs live in `source/public/assets/arena/rig/` (beasts) and `meshy/` (posed people).
