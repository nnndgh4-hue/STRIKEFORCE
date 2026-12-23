# STRIKEZONE · Hunger Games: handoff notes (last build 211)

The live game is `../index.html` (one big file, Three.js r128 from a CDN, offline-first via `../sw.js`). The Hunger Games mode is NOT written in `index.html` by hand: it is built from the modules in `dev/src` (`hg1.js` ... `hg35.js`) plus `dev/base.html`, `dev/hga.js`, `dev/hgi.js` (models) by `dev/mk.py`.

## Set up a workspace
1. Copy this `dev` folder to `/tmp/hg` (so `/tmp/hg/base.html`, `/tmp/hg/src/`, `/tmp/hg/t/`, `mk.py`, `rb.sh` ...). The scripts use those absolute paths.
2. `cd /tmp/hg && ./rb.sh` builds `hg_build.html` (the real game) and `hg_test.html` (same, exposing `window.__hg` for tests; names are listed on line 6 of `rb.sh`, add names with sed when a test needs one).
3. Tests (stub THREE, no real rendering): `cd /tmp/hg/t && python3 run.py /tmp/hg/hg_build.html` (load check, expect `ERRS []`) and `python3 run5.py /tmp/hg/hg_test.html simNN.js`. The sims are regression checks (sim9, 24, 35, 41, 45, 46, 47, 50, 53, 55-63).
4. Deploy: copy `hg_build.html` to `strikeforce/index.html`, run `sed -i 's/BUILD 146/BUILD N/' index.html`, bump the cache name in `sw.js` (`strikezone-vNN`, currently v72), commit and `git push origin main`. Server (`STRIKEZONE.server`, repo `strikezone.server`, file `server.js`) needs "Deploy latest commit" on Render after every server push. Last server change: commit 884c8b9 (`dead` added to the guest relay list `HG_GUEST`).
5. When you add a module, add it to the `range(1,N)` in `mk.py`.

## Rules that must stay
- Admin password is never stored in code.
- Git commits must use author "anonymous" with an unlinked email: `git -c user.name=anonymous -c user.email=anonymous@users.noreply.invalid commit ...`.
- Everything must work with touchscreen AND mouse, with an on-screen option for every action.
- Game is mainly for computers now, iPads slightly; keep a LOW graphics option (existing `S.gfx` high/medium/low via `applyGfx()`).
- After every change give a "things to check" list; be honest about what was not seen on a real screen.
- Bot rules: most bots run to the middle first and a few run away; bots must pick up weapons before using them; dead tributes drop all items; blood stays on the ground; unarmed fists work for player and bots.

## Code facts
- All code is inside one main IIFE; module names share one scope. A `const`/function name clash breaks the build: grep before naming (past clashes: `hgFall`, `hgHas`, `hgSp`, `hgNoise`).
- Function declarations are re-assigned to wrap them (`{const _p=fn;fn=function(){...}}`); the last wrapper is outermost.
- Bot objects: `b.mt` is the loot/fight timer (do not overwrite); crafting mats for bots are `b.gm`.
- `HGM` = match state (`HGM.q` is 1 on the Quarter Quell, `HGM.clock` in seconds, a day is 480 s). Online: host-authoritative bots, guests are puppet bots (`b.human`), messages via `hgSend`; the server only relays guest message types in `HG_GUEST`.
- Main modules: hg1 map/terrain/trees, hg5 items+inventory, hg8 melee/gore/held items, hg16 abilities, hg21 Quarter Quell, hg22 volcano, hg23 free cam, hg24-25 bot personalities and speech, hg26 injuries, hg27 gathering/crafting/campfire, hg28 stealth/noise, hg29 bodies+clothing+wounds, hg30 gore (blood textures, pools, drying), hg31 more crafting+traps+vest, hg32 bodies fall away from walls + blood on walls, hg33 inventory screen (key B), hg34 bow fix, hg35 online death counting, hg19 update log (latest entry 11.2x).

## Known limits
- REAL SCREENSHOTS WORK: `npm i three@0.128.0` in /tmp/three, then `cd /tmp/hg/t && VW=960 python3 shot.py /tmp/hg/hg_test.html s4.js /tmp/hg/d_` (s4 forest, s5/s8 hands and medkit, s6 death/dusk/night, s7 Quarter Quell, long.js a 5 minute match, sync.js same arena on every graphics setting). Copy `../hgreal.js` to /tmp/hg first. Software rendering: no real frame rate, about 5 GB of memory, so keep one browser at a time.
- Bot injuries (bots do not break legs/arms), bot campfire crafting, paid-API AI chat for bots were discussed and not built.

## Next (user wants)
A hyper-realistic version (Black Myth: Wukong-style realism: real-looking faces with moving expressions, detailed clothing, realistic gear and use animations such as opening a medkit and using its parts). Plan discussed: write one detailed visual plan, get real three.js for screenshots, lighting/materials/post-processing pass for HIGH graphics, then bodies, faces and gear; consider Blender/Unreal MCP servers on the user's own computer; Unreal Engine 5 + MetaHuman for true realism.


## Hyper-realistic version (build 204)
- `hgreal.js` (site root, about 8 MB, loaded by itself 1.2 s after the page) holds the people, textures, trees and rocks. Change `HGREALV` in hg36.js and the `?v=` in sw.js whenever it changes. If it fails to load, or on LOW graphics, the old models are used.
- hg36: real people (MakeHuman bodies on the same joint groups as before, 12 identities, 8 morphs: blink, open, anger, fear, pain, smile, grip L, grip R), blood and dirt shader, first-person arms. hg37: trees with near and far versions, rocks, ground shader, grass, ferns, sky, sun and shadows that follow the camera. hg38: the medkit that opens.
- Built offline by `dev/tools`: hum.py, hbuild.py (bodies), htex.py (textures), trees_gen.js + wbuild.py (world), pack.py (writes hgreal.js). Sources: npm `ara3d-data` 1.3.1 and github makehumancommunity/makehuman (all CC0), npm `@dgreenheck/ez-tree` 1.1.0 (MIT).
- Anything that makes THREE objects inside the seeded start must go through `hgQuiet`, because THREE uses Math.random for ids and online players would get different arenas.
- sim58 fails on build 203 too (it looks for the removed inventory picture).
- hg39: water shader (ponds and the river as one grid with real depth), eruption (ash column, lava crust, bombs, ash fall, lightning), wet and drying blood, limbs cut from the real mesh (`hgSever` for real bodies). Pictures: s9 (water, bush, gore), s10 (river, eruption); longv.js plays an eruption match.

## Second realism pass (build 205)
- hg40: `hgBld` merges parts into one mesh per material; golden horn, white fountain, caves, huts, flowers (`hgFlowUpd` draws only visible ones, detailed near and simple far: the first version drew 6.5 million triangles), bramble thorn bushes (thorns sit on canes inside the bush and share its matrix, the old loose spikes are hidden), factory and smoke, instanced launch platforms. hg41: performance governor (lowers resolution, trees, grass, shadow rate when frames are slow), own-body shadow, blood drops, ripples. hg42: realistic items and bow string. hg43: THE FALLEN card and real portraits, parachutes, crates, springs, storm.
- `hgThornMsg` (hg21) shows THORNY BUSH! at the top of the screen when you touch or slash one.
- Medkit keys 1-5, E, Q go through `hgKitKey`, called first from `hgKeyIn`. Test it with `python3 t/keys.py /tmp/hg/hg_test.html` (synthetic key events are ignored by the game).
- `hgModel` always runs inside `hgQuiet`, otherwise loot lands in different places on different graphics settings. Run sync.js after any change that makes objects at the start: every row of a map must be identical.
- Pictures: s12a/b/c/d/f (Quarter Quell), s13a (hands, gear), s14 (platform, storm, portraits), snap1.js with snap.py (messages on screen). tri.js lists what uses the most triangles.

## The fallen hologram (build 206)
- hg44: replaces the on-screen card of hg43. `hgHoPlace` hangs a billboard above the cornucopia, at least 80 m from the viewer; `hgFaces` runs the ceremony; `hgReallyDead` filters the list (only dead tributes, no doubles, plus you). Anthem: `hganthem.mp3`, an ORIGINAL piece written by tools/anthem_original.py (no outside music); `hgAnStop(5)` fades it. Test: run5.py with fallen.js and a page that has window.HGANTHEM (base64).
- The owner asked for the film's Panem anthem from his own recording. That version is only in his private test files; the public site uses the original anthem, because the film recording is copyrighted.

## Lakes, river, gathering (builds 207-208)
- hg22: `hgLavaCap` stops lava at the foot of hills; `hgLavaY` looks the player up in the drawn lava sheet, so damage = what you see.
- hg21: Quell lakes have a wide flat bank (1.5 r) and must stay over 45 m from the river centre; sites (caves, huts) must be over 45 m from it too. hg39 cuts lake water at the bank. Check with wat.js: 0 leaking directions, drop under every site near 0.
- hg45: bare ground round sticks/vines/flint/moss, paler larger sticks, glint within 18 m.
- build 209: `hgRealInst` must make a separate mesh for the 'm' level (bare trees used one mesh for near and mid, so they vanished up close). Tree collision radius .19*s+.06. col2.js lists colliders with nothing visible near them.

## State when this went live (build 210, 2026-12-20)
- Live files: index.html, sw.js (v72), hgreal.js (people, trees, textures, 10 MB, loaded after the page), hganthem.mp3. If hgreal.js changes, raise HGREALV in hg36 and the number in sw.js; same for hganthem (?v= in hg44).
- Merged with the other chat's change (players' names in chat are yellow with a star). ALWAYS `git fetch` and merge before pushing: two chats work on this repo.
- No server change was needed. Network use is the same as before the realism work (host about 10 KB/s forest, 21 KB/s Quarter Quell per second of play); all visuals are worked out on each device.
- Not tested yet: real online match with several devices, iPad, real frame rate. The owner's open checks: smoothness, bow hand, medkit click, hologram and music, lava edge, lakes, sticks glint.
- Owner's wishes to keep: commits as anonymous, ask before pushing, things-to-check list, honest about untested parts, works with touch and mouse, Low graphics keeps the old look.
- build 211: `hgLt()` (hg36) = touch screen on Medium. Every detail cut for touch uses it, so an iPad on High gets full computer detail; the speed governor in hg41 still lowers it. Test as an iPad with shotpad.py / run5pad.py.

## Seeing the game: screenshots and tests (any chat can do this)
1. From the repo root: `bash dev/t/setup.sh` (copies the dev folder to /tmp/hg, installs three.js r128 from npm, Playwright + Chromium, builds). The game runs on a software renderer, so keep pictures small (VW=640-960) and run one browser at a time or it runs out of memory.
2. Rebuild after editing /tmp/hg/src: `cd /tmp/hg && ./rb.sh` (must print SYNTAX_OK). Copy changed files back into dev/ before committing.
3. Pictures: `cd /tmp/hg/t && VW=800 python3 shot.py /tmp/hg/hg_test.html s12d.js /tmp/hg/x_` writes /tmp/hg/x_<name>.jpg; `python3 mont.py x_ /tmp/hg/sheet.jpg name1 name2` makes a sheet, then open it with the Read tool to look at it. Scripts: s12a/b/c/d/f Quarter Quell, s13a hands and gear, s14 platform/storm/portraits, s15a/b hologram, s16 eruption, s17a/b lakes and sticks, s18 trees. `shot('name',camX,camY,camZ,lookX,lookY,lookZ,fov)` inside a script takes one picture. Use `window.__g='high'` or edit gfx in a copy for High. As an iPad: shotpad.py instead of shot.py.
4. On-screen messages (HTML overlays): snap.py with snap1.js.
5. Logic tests without pictures (fast, uses a fake 3D engine stub.js, so geometry errors there are not real): `python3 run5.py /tmp/hg/hg_test.html sim24.js` (any simNN.js), fallen.js, kit.js, lavahit.js, wat.js. As an iPad: run5pad.py. Real key presses: keys.py.
6. Full matches: long.js (forest), longq.js (Quarter Quell), longv.js (eruption) with shot.py. Online sync: sync.js (every row of a map must be identical on low/med/high). Network: net.js.
7. Everything in the game the tests can reach is on `window.__hg` (list in rb.sh); add a name there if you need it.
8. Known open bug (seen 2026-12-21, owner said leave it for now): on a touch screen, after you die in the Hunger Games you come back alive at another spot while the SPECTATE/MENU screen is up and can walk. Reproduce with a death test using has_touch (P.alive turns true after hgFall); on a computer it does not happen.
- 2026-12-21 water check: wfl2.js/wfl3.js measure every water edge against the DRAWN ground (run one map per page: after a map switch the other map's objects stay in the scene, hidden, and confuse the count). Springs are flat sites (HGQ.SPR in hg21). Low river discs search 4 r for a bank.


## Wolf mutts, third person, wolf meat, Ironbark Armour (11.41–11.42)
- hg49.js: WOLF MUTTS. The wolf is lofted skin plus fur shells (`hgMuttLoft`, `hgMuttGeo`; the shell shader is in `hgMuttMats`; shells only within 34 m and on Medium/High). Three coats (`HGMU_COAT`, id%3).
  - Admin panel: count −/+, kill style (`HGMU.gore`: random/throat/limbs/drag/frenzy), summon, remove all.
  - Host runs the AI (`hgMuttAI`, attacks `m.ak` 1 bite, 2 claw, 3 maul) and kills (`hgMuttStartMaul`/`hgMuttMaul`). Gore goes out as events (`hgMuttEv`: W wounds, S sever+carry, D drop, G gibs, B blood, M drag) inside the `st` message as `mt:{w,e}`.
  - Guests send `mut` (admin only, with `g` = kill style) and `mh` (hits). The server must relay both (`HG_GUEST`); 'mut' is admin-checked like 'vol'.
  - Screen marks when bitten or clawed: `hgMuttScreen`.
- hg50.js: armour helpers (`hgIsArm`, `hgArmMax`; the armour slot now holds 'vest' or 'ivest'), wolf meat (`rmeat`/`cmeat`; 2 drop per dead mutt via hgGround so guests get them), cooking (`hgCookUpd`: within 1.5 m of a burning fire for 6 s; the colour change finds materials by `userData.meatSlab/meatFat/meatBone` because the realistic pipeline copies materials).
- hg51.js: THIRD PERSON, Hunger Games only (H key / 👁 button; `HGTP.m` 0/1/2, saved in localStorage). A wrapper on `R.render` moves the camera only for the draw and puts it back; your body comes from hg41 `hgSelfMake` (real materials in third person; a simple body on Low).
- Tests: t/mutt.js, t/meat.js, t/arm.js (run5.py); pictures t/s19.js, t/s20.js, t/s21.js (shot.py).
- Not checked on a real device: frame rate with many mutts on iPad High (about 25 draw calls per wolf), and third person with touch controls.


## Water, swimming, Blender assets, realism pass (11.45)
- Walking on water bug: `hgG` (hg1) floored the ground at 0 in the forest (and `hgDais`/`hgRockTop` return 0 away from them), so lake beds below 0 were never reached. In water (h<0 and hgDepth>0) those zero floors are now skipped. hg52 also wraps `groundAt` so the player reaches the lake bed.
- hg52.js: swimming (reuses the main game's WTRP approach: `WTRP.phys`/`WTRP.sp` are wrapped for HG): float with head out when water is deeper than 1.25 m, Space up, crouch dives; bots float (`b.swim`) and paddle; stroke sounds/splashes; underwater tint (`hgUW`).
- Low-graphics water outline (hg1): edge points that never reach higher ground drop to the ground, so no floating edge (checked with t/wfl5.js on both maps, low/med/high: ALL OK).
- Blender pipeline: Blender runs headless in the workspace (`pip install bpy`). dev/tools/blender/horn.py rebuilds the horn surface from the game's own `hgHornAt` formula, makes a fine detailed copy and bakes normal+AO; comp_horn.py composes colour/normal/rma (R=AO, G=roughness, B=metal); bpack.py writes hgblend.js (repo root, ~1.2 MB, Medium/High only, loaded by hg53 `hgBlendLoad`).
- hg53.js: `hgHornUp` swaps the horn (marked in hg40 via `HGWR.hornM`) to the baked PBR material with uv=(around, along). Volcano ground layer `HGVOLC` injected after color_fragment in the hg37 ground shader (50th map only; shape unchanged so lava paths are unchanged).
- hg1 `hgPeak`: rounded ridges plus a broad massif term (mountains outside the arena on both maps). hg37: natural leaf and grass tints.
- Tests: t/lake.py (real frames, run with `pad` so the game does not pause), t/horn_shots.js, t/vol_shots.js, t/base_forest.js, t/base_quell.js.
- Warning: on 12-23 at 15:05 a push rebuilt index.html from an older workspace and dropped 11.41-11.43 (mutts, third person, meat, armour, admin scroll) from the live game although dev/src still had them. Always rebuild index.html from the current dev/src before pushing.


## Realistic blood (11.46), hg54.js
- Medium/High only (`hgWorldOn()`): gore decals use wet PBR materials (`hgGoreMat` wrapper; fresh/tacky/dried = `HGBLWET` colour, roughness, reflection) with normal maps generated from each splat's alpha (`hgGoreNrm`, raised rim). Gore canvas textures are 2.5x sharper on Medium/High (hg30) and must use sRGB encoding with the standard material.
- Flying drops are glossy, stretched along their velocity, and 40% leave a directional splat where they land (`hgPtcUpd` wrapper). Pools on natural slopes stretch downhill (`hgAlignDown`), never on steps, rocks or the dais. Small red mist on hits. Wounds are wet (`hgWoundMat` wrapper).
- Screen blood: `hgScreenBlood(dmg)` on every hit you take (hgHitP wrapper); drops run down and fade on an overlay canvas (z-index 37).
- Pictures: t/blood_shots.js. Check: t/sb.js.


## Blood that follows surfaces (11.47), hg55.js
- Medium/High: every ground splat (`hgGoreAdd` wrapper, not footprints) is rebuilt as a terrain-following grid (`hgGroundPatch`) plus projected pieces (bundled three.js r128 DecalGeometry, MIT) on low objects under it: Cornucopia stone steps (`HGM.corn`, metal parts excluded), rocks, crates, huts (`hgDecalRecv`: rays straight down, receivers 5 cm to 1.3 m above the ground).
- Faces that drop away (step risers, rock sides) get their UVs unfolded so the splat continues over the edge. Growing pools rebuild in steps (`hgDecalGrow`, called from the hg30 pool growth).
- Wall splats (hg32 `hgWallPatch`) use a finer 8x8 surface grid on Medium/High.
- Pictures: t/wrap_shots.js. Known look: where a big pool covers a riser it reads as a fairly plain red face.
- No floating blood: projected blood is capped at the height where it landed (on the dais) and only exposed faces are kept (tops visible from above; side faces only with open air and lower ground in front). The ground grid is cut away under the Cornucopia platform. Small splats are not drawn on the steps (pools are). Wall splats drop any grid triangle whose ray missed the surface. Low graphics shrinks flat splats until they lie flat, or skips them (`hgFlatFits`).
