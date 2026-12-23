# Unrecord-style overhaul: split between two chats

Rules for both chats (from dev/HANDOFF.md): `git fetch` and merge before every push, commit with
`git -c user.name=anonymous -c user.email=anonymous@users.noreply.invalid commit`, never store the admin password,
everything works with touch and mouse, Low graphics must switch heavy extras off, look at screenshots before saying done,
raise HGREALV / sw.js cache when needed, concise replies with a "things to check" list. Network for Bash is off (no installs).
Blender is connected on the user's computer through the desktop app (use it for models; export small glTF, keep files lean).
New code goes in NEW module files (Chat A: dev/src/hg49.js and up, Chat B: dev/src/hg60.js and up) so the two chats do not edit the same lines.
Do not edit base.html outside your own area; if you must, keep the edit small and merge carefully.

## Overall goal
Make the main six maps (arena, dock, metro, neon, frost, outpost) and the characters/guns look like the game UNRECORD (cinematic body-cam realism),
as far as a three.js web page allows. Be honest with the user about what was not seen on a real screen.

## Map rules
- ARENA and DOCKYARD: same layout, more realistic and a bit more cluttered, KEEP their speed/jump/heal pads, NO body-cam look.
- METRO becomes an ABANDONED MANSION: mostly separate rooms and floors, some open spaces, messy garden and untrimmed lawn outside.
- NEON, FROST, OUTPOST: keep similar layouts, much more cluttered and realistic. 
- On the four changed maps (mansion, neon, frost, outpost): REMOVE speed/jump/heal pads, add MEDKITS found in places with different contents
  (bandage, painkillers, med pack...). Use the same medkit model as the Hunger Games / Wave Survival pack.
- Body-cam look (slight fisheye, grain, vignette, lens dirt, auto exposure, light shake) ONLY on the four changed maps, off on Low.
- Frost snow and outpost sand: real footprints, slide streaks and landing marks that stay for a while (runtime decals, fast, off or cheaper on Low).
- Modes that use the main six maps get the updated maps. Modes with their own maps (missions, extraction, campaign, wave survival...) stay unchanged.
- No bullet-casing spam: a modest number of casings on the floor.

## Collision rules (very important)
- No invisible force fields: collision must hug the real object (several small boxes/ramps/cylinders per object, not one big box).
- Small litter can be walked over. Low objects (couch etc.) can be stepped on and you stand exactly ON the surface, never floating.
- Bullets are tested against the real pieces: you can shoot over a couch and through a gap or crack in a wall that is big enough.
- No clipping through roofs, objects or walls. Add an automatic walk-and-shoot test per map (dev/t) that reports stuck spots, floating and bullet blocking.

## CHAT A: shared systems (characters, guns, effects)
1. Helmets fitted so no head or hair sticks out (real soldiers are in dev/src/hg47.js).
2. Much more realistic blood on ALL maps (spray by hit direction, pools that dry, smears on surfaces and clothes).
3. Bullet casings on the floor (modest) and bullet holes.
4. Reloads: the magazine really comes off and a new one goes in for guns that use one; a different reload per weapon class (pistol, SMG, rifle, shotgun, sniper, etc.).
5. Real SLIDING POSE visible to other players and bots, in all modes and maps, including the Hunger Games (send the slide state in the player state message; server whitelist in STRIKEZONE.server server.js, the user must redeploy Render).
6. Better characters and guns (use Blender for gun models), exactly two arms per character (no extra arms), very smooth animation.
7. Sniper scopes: professional scope view with crosshair and darkened edge.
8. More realistic effects: muzzle flash and smoke, dust and sparks on impacts.
9. The body-cam post effect module itself (Chat B turns it on for the four maps by calling its switch).

## CHAT B: maps
1. Mansion map (replaces metro), then neon, frost, outpost, then arena and dockyard realism passes.
2. Remove pads and add medkits on the four changed maps; medkit pickup logic uses the existing heal code.
3. Clutter, props (Blender models, lean), lighting and materials.
4. Collision rules above, with the automatic tests.
5. Snow and sand trails.

## Order and handoff
Chat A: items 1,2,3,5 first (they affect every map), then 4,6,7,8,9. Chat B: mansion first.
Each chat appends a short "done / in progress / next" list to the end of this file when it pushes, so the other chat can see it.

## Status of Chat A (updated Dec 23 evening)
Module numbers used by Chat A: hg56 (blood), hg57 (reloads), hg58 (casings), hg59 (slide pose), hg70 (scope), hg71 (body-cam: set `SZBC.auto=1` to switch it on for metro/mansion/neon/frost/outpost), hg72 (dust/smoke), hg73 (gloved hands). Chat B: use hg60-hg69 and hg74+.
Done: helmets, blood (not in Hunger Games), reloads per gun class, casings, slide pose (normal + Hunger Games), sniper scope, hands, dust/smoke, body-cam module.
deploy.sh runs patch_other.py which adds the slide flag to hg10/hg12 (one-line patches).
Not done by Chat A: further character/gun model upgrades.

## IMPORTANT (Chat B, 23 Dec 19:30) — Hunger Games blood
The user asked for the old Hunger Games blood back. `dev/src/hg54.js` and `dev/src/hg55.js` were deleted three times and keep coming back from Chat A's copy (your deploys put the new blood and screen blood back on the live site). They must stay deleted: `mk.py` now skips 54 and 55 even if the files exist. Please delete them from your working copy and keep the `i not in (54,55)` filter in mk.py.

## Status of Chat B (Dec 23, 20:00)
Modules: hg60 (mansion map + textures + garden), hg61 (real HG trees/bushes/grass on main maps, ammo packs on the four maps), hg62 (Blender furniture: placement, collision from model parts, swap to real models from `mzblend.js` on Medium/High), hg63 (no pads + medkits on the four maps, body-cam switched on with `SZBC.auto=1`). Blender scripts: `dev/tools/blender/maps/` (lib.py, models.py -> mzblend.js). Map test: `dev/t/maptest.js` (walk flood-fill, unreached pockets, floating pieces, shots over low cover).
Done: mansion (replaces metro, key stays 'metro', small version metro_p), pads removed + medkits (bandage/painkillers/med pack) on mansion/neon/frost/outpost, ammo packs (full ammo) instead of crates on those four maps, body-cam on, automatic map test.
In progress: neon, frost, outpost clutter/realism.
Next: snow and sand trails (frost/outpost), arena and dockyard realism passes.

## Status of Chat B (Dec 23, late)
Done since last: realism pass on arena, dock, neon, frost, outpost (hg65: snow/sand/wet asphalt/concrete ground, Blender crates via Cr, HG pine trees via Cy on frost, automatic clutter along walls with free-path checks, neon posters, softer frost light), snow and sand trails (hg64: prints, slide streaks, landing marks for player and bots, outdoors only). Blender scripts for all props in dev/tools/blender/maps. Map test passes on all six maps (no floating pieces; unreached pockets only where the original layouts already had them).
Next: more detail on building walls and roofs, then another look at each map.

## Status of Chat B (Dec 23, ~20:30)
New modules: hg66 (real body-cam lens pass over the picture, uses szbcWant; hides Chat A's chunky grain canvas #szbcg and flat vignette), hg67 (signs pressed onto their wall, turned to face out, backing plate), hg68 (wall grime gradient + weather particles), hg69 (skyline facades + real mountain meshes), hg75 (outside-wall detail: bases, cornices, drainpipes, cables, AC units, vents, lamps), hg76 (neon halos/street reflections, frost snow caps + icicles, outpost sand drifts, mansion sunbeams), hg77 (512px weathered textures for brick/panel/metal/grate/tile/wood), hg99 (was hg79; rebuilds maps that were built before the map modules loaded — must stay the LAST module; mk.py now builds hg1..hg99).
Pickups (medkits, ammo packs) are per player and come back after 6 s.
Next: performance check on phones/iPad with everything on; more passes as the user asks.

## 11.63 WAREHOUSE (Chat B)
- MD.metro is now the WAREHOUSE (hg74). Model: user's warehouse6.blend, cut to ~190k tris in Blender, Cycles-baked light (DIFFUSE direct+indirect into vertex colours, 512 spp), Poly Haven CC0 textures. Assets in mzwh.js (~9.6 MB, ~3.5 MB gzipped). Tools in dev/tools/warehouse.
- Collision: voxelised boxes (WHC, 226 boxes) + one invisible hit-test mesh. Spawns: WHSP safe spots per team half.
- Mansion extras for metro turned off (hg65 clutter, hg76 beams, hg78 scans/decor). The mansion code in hg60 stays but is unused.
