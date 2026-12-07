# Order Up 3D port — reverse-engineering notes

## Hashing
- Engine name hash = CRC32 table-driven, seed 0xFFFFFFFF, no final xor == (~zlib.crc32(s)) & 0xffffffff.
  Code at binary 0x278150 (case-sensitive) and 0x278180 (lowercases A-Z).
- WAD folder hashes = hash("wad/<name>.wad"). Image headers named "images/fonts/x.img.iph".

## Textures
- Material leaf (type 2): [2][count] then entries: [matid][0x5c][4][matid]...[@56 numTex][texref 40B:
  A,0x20,fmt,tid,w,h,bpp,1,X,size]. Entry = 100 bytes. (texref.py off-by-one fixed: range(0,len-39)).
- X = engine CRC of the full raw pixel leaf for raw 16-bit textures. fmt>>4: 3=RGB565, 4=RGBA5551, 5=RGBA4444.
- PVR (type 0x34 leaves): X scheme unknown, BUT texture leaves in each folder are sorted by X descending,
  so LCS alignment by (w,h,bpp,size) between known anchors links them. /root/ou2/x/link2.py -> texlink.json
  (1563/1646 linked).

## Meshes
- Submesh marker 0x9d40; header [tri][nv][ni]; dequant floats at M+276: pos scale(3),1, pos offset(3),0, uv scale(2), uv offset(2).
- Vertex stride varies (16 or 32 …); pos int16x3 at 0, color RGBA8 at stride-8, uv int16x2 at stride-4.
  Stride found by checking index buffer validity (find_stride in ou3d.py).
- Index = u16 triangle strip with degenerate joins.
- Submesh -> batch id at M+128; batch blocks found by regex \xab{16}(id8)\x00{8}\xff\xff\xcd, material id at id+68.
- Exporter: /root/ou2/x/ou3d.py (dir_objects, write_glb). Viewer/screenshot: /root/ou2/view (shot.js).

## Scenes
- Chef.wad dir 7 = gfx_scene_restaurant_fastfood_drivethru (Burger Face). Node list leaf (7,39):
  [len][name][pos3 quat4 scale3][flag]. Station positions: cuttingboard x-0.47, fryer 0.92/1.73,
  griddle 2.98/3.79, soda -2.3, all z~-0.9 y~0.5. Mesh world z appears mirrored vs nodes.
- (7,41) = drive-thru sign/exterior (Drink-Drink). Kitchen prop models = other object leaves; placement mapping
  node->object still unknown (object id 8 bytes at leaf+40 not a plain CRC of node name).
- Chef dir 6 = gfx_shell (title menu scene). Diner.wad dir 3 = diner interior; (3,50) env; (3,122..144) customers;
  (3,72..96) dishes.
- Characters are skinned (T-pose); skeletons/animations not decoded yet.
- Binary: Chillingo Chef armv7, unencrypted. Disasm at /root/ou2/dis/text.s, PIC refs in refs.txt.

## TODO
- node -> object placement; cameras (CookingCam etc. in scripts); skeleton/animation decode;
- UI images (0x58/0x59 headers + raw data) for HUD/tickets/recipe cards; scripts (MLSC bytecode) for tutorial text;
- audio streams (.caf) and sfx; then the game build.

## Session 3 findings (scene placement, cameras, scripts, strings)
- (7,41) contains 96-byte node records: [bbox min4][bbox max4][abab*4][0] then [nameHash][0][submeshCount][cd*3]...
  Submeshes are assigned in record order by count (tight bbox match); records w/o geometry = hotspots/Walls/SkyDome.
  scene.py: placed('Chef.wad',(7,),(7,41),(7,39)) bakes node transforms (pos, quat xyzw, scale) -> glb/kitchen.glb.
- MLSC bytecode (FITG leaves): 0x7c..0x7c+u32@0x78 = code. Tokens: 93 j / b3 jj = string, 94 j / b4 jj = string (2nd map),
  99 i = number table, f8 = BE float, b6 = BE int16, 96 n 18 = table(n entries), 96 n 19 96 00 .. 0c = ctor(n args),
  10 = arg sep, 07 = negate, 50 00 = set pair, 13 true, 12 false. String pool after '<module>' (drop path),
  indices assigned by first use across 93/b3 and 94/b4 combined (start at pool[3]). dec.py text() decompiles.
  Large files (ingredient_defs) still drift — ordering not fully solved.
- Cameras (7,40): cams_ff.json (pos, at=pos+q*(0,0,1), fov, far). CookingCam, cutting_area_cam, fryer_cam, fryer2_cam,
  griddle_01/02_cam, soda1-3_cam, drivethru_cam, KitchenCam, trash_cam(s), Camera01, Camera_Intro(anim fov 29.7->34.5/3s).
  Light FDirect01 dir (-0.449,-0.635,0.629).
- Recipes (12,2) -> recipes_ff.json: 24 Burger Face recipes with exact ingredient lists.
- Strings: BRTS leaves, UTF-32LE, entries (hash, byteoffset) where hash = engine CRC of 'str:key'. English:
  (12,0) main 1033, (31,) 1066, (27,) iOS tutorial 323. strtab.py -> strings_en.json.
- Images: leaf NAME hash = H('images/<path>.img.iph'); 32B header [fmt,_,w,h,bpp,1,X,size]; pixels in leaf named
  H('images/imgdat/%08x.imgdat.iph'%X). uiimg.py / uibulk.py / uiexport.py -> /root/ou2/ui (649 named).
- Models: H('models/<cat>/<name>/<name>_<variation>.model.iph') (+ .textures/.skeleton). modexp.py export().
- SFX: ' SVS' leaves at H('audio/<final path>.sfx.iph'); 17-byte blocks [BE int16 pred][idx] + 14B IMA nibbles (low first). svs.py.
- Music map (music.csl): mainmenu=BGM_maintheme, fastfood=BGM_diner02, endofday=BGM_endofday_loop.
- Manager VO subtitles: str:ped_assistantmanager_<id>; tutorial line ids in assistant_lines.csl (am_lines.json).
- GAME: /root/ou2/game (src.html -> build.py -> index.html; glb converted to embedded .json). Published artifact
  Qame9crao7WZbr6h3ERiCb (page+glb+ui v1, audio v2). Test: scratchpad gt.js (routes files, no server).
## Session 4: skeletons, animations, faces, grading
- Skeleton leaf: records of 320B from +164 ((len-164+40)//320 bones; header count field is wrong): [hash][parentHash]...,
  u16 at +286 = animation track index (0xffff -> same as bone index). Bone hashes = engine CRC of biped names (Bip01, bip01_Pelvis...).
- Animation leaf: +28 dur(ms) +32 ntracks; table at +48, 20B/track: [nRot u16][nPos u16][nScale u16][rotKeySize u16 (8|20)][offRot][offPos][offScale].
  Rot key 8B = [u32 ms][int8 x,y,z,w /127] or 20B = [u32 ms][f32 x4]; pos key 16B = [f32 x3][u32 ms]. Quaternions must be CONJUGATED.
- Skinned verts: stride 32 = 1 bone idx (float @8); 36 = w0@8 + idx@12,@16; 40 = w0,w1 @8,@12 + idx @16,@20,@24 (floats). Last weight implicit.
  Vertex idx -> submesh palette (M+24 u32 count, palette bytes at M+32) -> animation track -> bone with that track.
- Bind pose = world matrices of the *_neutral animation. charexp.py export_char() -> skinned glTF with clips. charall.py exports am/car/peds.
- Face flipbooks: material entries with key list at +24 count, (frame,untilMs) pairs at +32, frame texrefs after; frame idx mod nframes.
- ingredient_defs.csl: 93 indices are NOT first-use-ordered (permuted pool); numbers + low keys reliable. perfect_time: patty 30, slider 30,
  girth 20, bacon 20, choker 20, lettuce 20, cheese 20; default 24 with excellent/good/ok/poor at .5/.7/.9/1.0 of perfect_time;
  cook block: cooked_alpha .9, burnt_alpha .9, raw_time 4.
- Missing manager VO (tut_05,10,15,16,23,25, new_task, game_comment_*) are not in any uploaded file (only 32 lines ship in 1.62).

## Session 5 — MLSC string descrambling (SOLVED)
- The string pool after '<module>' is in *interning order* (source order), deduplicated across two index spaces:
  - S space: tokens 93/b3 (string const), 91/b1 (set global by name), 95/b5 (get global by name).
  - A space: tokens 94/b4 ("@" resource names: model_category, model_name, model_variation, default_anim, file, lipsync...).
- Each space's indices are assigned in its own first-emit order. The pool is the merge of both, with a string that
  was already interned (in the other space, or the pre-interned '') NOT repeated -> "dups". ~50 dups in ingredient_defs.
- Earlier drift came from (a) relabel-sorting S events (a late-used S1 'ingredient' shifted every label) and
  (b) ignoring 91/95 tokens as S first-uses.
- Decoder: x/desc.py (events with suffix-min times, merge2), x/batch.py (greedy fit of dup/skip positions using key/value
  sanity checks), x/finalize.py (resolve dup strings: categories by model existence, model names nearest earlier S string
  with an existing model, fsm files, icons), x/struct_dec.py (tables 96.n 18, lists 96.n 19 96.0 .. 10 .. 0c, nil 11,
  global ref 95, load 0d, store 91/b1 02 4d, inherit "95.x 3c").
- Output: /root/ou2/scripts/<wad>_<leaf>_<name>.{json,txt,map.pkl}; /root/ou2/ingredient_defs.json.
- Real values: beef/slider/girthburger patty perfect_time 20, bacon_grill 20, fries 30, sodas timer 12.25 with
  bands 0.2/0.45/0.7/0.95, lettuce_leaf num_actions 4 timer 10, cheese_grate num_actions 10 timer 10.
- Final pass: violation-count fitter (batch.fitcount) + "X = load('X')" hypothesis; 1210/1210 scripts decode,
  803 with zero sanity violations, 1067 with <=3. recipe_fastfood_defs_iph matches game recipes 24/24;
  restaurant fastfood: drive_thru, num_parties 1, customer set generic_00/04/05/08, assistant_manager_windowed,
  tips poor0/good1/great2/perfect3 + temperature cold0/warm1/hot2, cost 5.

## Session 6 — full-game inventory + function bodies (IN PROGRESS)
- Scenes actually in the iOS 1.62 file (folder name hashes, wad/<name>.wad):
  Chef: worldmap(0) shell(1) scene_restaurant_fastfood_drivethru(2) gfx_worldmap(4, 2D map art: 38 PVR) gfx_shell(6)
  gfx_scene_restaurant_fastfood_drivethru(7); Diner: scene/gfx restaurant_diner_front (0/2), restaurant_diner (1/3);
  Common_v2: restaurant_front(0) gfx_spices(1) gfx_restaurant_front(2); Marketplace: (gfx_)scene_specialevent_farmersmarket.
  NOT present: mexican/italian/asian/worldclass/fortifiedchefstage scenes (only shared scripts + map icons).
- leveldefs: Level_ChefSelect, Level_WorldMap, Level_MarketDistrict, Level_Restaurant_Front, Level_Restaurant, Level_CleanupMinigame.
- World map art (/root/ou2/wm/*.png): Port Abello island, districts Downtown / Olde Towne / Centro de la Ciudad / Market District,
  restaurant cards (Burger Face, Gravy Chug diner, El Fuego, Stuffolini's, Kung Fusion, Chez Haute, Fortified Chef, Farmers Market, food truck).
- FUNCTION BODIES were never decoded before (only the main chunk). /root/ou2/dec/:
  protos.py — prototype table at hdr[14]+8: 12 u32, count n, n self-relative i32 offsets -> 60-byte headers
    [0, idx, nparams?, 0, idx, firstLine, 1, lastLine, 3, maxstack?, 12, 0, 8*(1+ne), ne, codelen]; ne 8-byte (u32,u32)
    entries follow; code length = last entry's 2nd u32 when ne>0. 4519 functions in all WADs; 4368 parse exactly.
  ftok.py — 0x80-0x9f 1-byte operand, 0xa0-0xbf 16-bit BE operand (same op = low 5 bits), 0xf8 BE float, 0xb6 int16,
    0x14/0x50/0x52 1-byte operand, all other ops none (verified on all functions).
  Ops seen: 90 n 00 get named import/global; 94 A 0d = call with resource arg; 52 0 4d store local0; 14 0 push local0;
    82 S method/field; 80 S field get; 96 n 18 table / 96 n 19 96 0 .. 10 .. 0c list; 96 n 0f call n args; 96 n 0e call
    returning value; 11 nil; 0a return; 02 4d assign.
  events_all.py — S family = 93,91,95,80,82,90 (+a0..b5 wide forms), indices in interning order over the WHOLE file;
    A strings placed at the global S frontier (store 91/b1 => after it). fit_all.py runs the countbad fitter with/without
    the X=load('X') dup hypothesis. show.py renders functions. worldmapmenu_ui_iph: 19 violations left; some A strings in
    the main chunk still one step off (first statement is probably menu = require('menu') with A0 a duplicate).
- NEXT: finish string mapping for function bodies, write a real decompiler (stack -> pseudo-Lua), re-run over all 1210
  scripts, then port: chef select, world map, market district (spices, upgrades, newspaper, payphone), diner, minigames,
  farmers market, assistant chefs.

## Session 7 — Android 1.65 XAPK has the missing restaurants
- /mnt/user-data/uploads/Order_Up_To_Go_v1_65_apkfab_com.xapk -> /root/oua/x: com.svsgames.orderup.apk (libOrderUp.so armv7,
  classes.dex), main.13.obb (one big 0DAW WAD, 109 folders, 21009 leaves; symlinked as /root/ou/pkg/Android.wad),
  patch.13.obb (zip: streams/*.stm.adr.ogg music incl. asian/mexican/italian/world_class/fortified + all assistant VO).
- Android WAD folders: header u32[5]==2 => compressed. Table offsets/sizes are in uncompressed space; after the table each
  leaf is a zlib stream in offset order starting on a u32[4] (=128) boundary (some leaves stored raw). w.inflate_wad()
  handles it transparently inside leaves3.
- Folders found: scene_restaurant_{fastfood,fastfood_drivethru,diner(+front),mexican(+front),italian(+front),asian(+front),
  worldclass(+front),fortifiedchefstage}, specialevent_farmersmarket, gfx_* ingredients/recipes for every cuisine,
  fortified_chef_* ingredients, gfx_fortified_chef_intro, gfx_customers, pc male/female chef, ending credits, loadscreens.
  Scene node lists: mexican (31,46) 115 nodes, italian (33,55) 140, asian (40,57) 83, worldclass (29,44) 177,
  fortified (34,97) 146, fronts (30,4)(32,5)(28,5)(39,4)(37,5), diner (38,48).
- Android textures are ETC1 (8-byte blocks, e.g. '00000002 ffff0000'), not PVR: needs texture2ddecoder.decode_etc1 path.

## Session 8 (Android XAPK)
- Android OBB folders: mode 2 = per-leaf zlib (128-aligned); mode 1 = whole body after the table (u32[3] bytes) is ONE zlib
  stream (w.py inflate_wad handles both). Folder 93 (mode 1) = all recipe defs: recipe_{mexican,italian,asian,worldclass,
  diner,fastfood,fortified_chef}_defs_iph, restaurant_defs_iph, restaurant_front_defs, spice/assistant costs, mystery_gift.
  Folders 43-50 (mode 1) = recipe card images.
- Android textures: material tex ref = 44-byte entry [_, _, 0x24, fmt, tid, w, h, bpp, 1, X, size]; data leaf = the leaf
  whose ~crc32 == X. bpp 4 = ETC1 (texture2ddecoder.decode_etc1, BGRA), bpp 32 = RGBA8888. fmt|0x400 = ALPHA texture:
  material id+1, alpha in its red channel. /root/oua/x/aou3d.py.
- Android meshes: same 0x9d40/0x9c40 submesh marker, header 40 bytes shorter: floats at M+236 (scale4, offset4, uv4),
  vertices at M+284, batch id at M+88. Vertex format from header bytes M+28 (a=bone/normal count) and M+30 (b=uv sets):
  stride = 12 + 4b + (12+4a if a else 0); color at 8+extra, uv0 right after. 0x9c40 = no UV.
- Scene placement: scenes.py exports all 12 kitchens/fronts (/root/oua/glb/*.glb + scenes.json with node transforms);
  placement search re-aligns when records have no matching submeshes.
- MLSC strings (better than the fitter): S and A operands are per-family indices in interning order; the pool interleaves
  both families; an index whose string already exists takes no pool slot (dup). pooldec2.solve2 = beam search over
  take/dup with key/value plausibility scoring; prototypes' code is tokenized before main code; 91 store names are
  timed at statement start. Recipes: /root/oua/rec_*.txt and recipes_all.json (all 7 restaurants, 10 dishes + 10 specials).
- ingredient_defs (iOS Chef 356) still drifts with both methods; Android has no separate copy.
