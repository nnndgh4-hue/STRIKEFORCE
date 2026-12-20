# STRIKEZONE · Hunger Games: handoff notes (last build 203)

The live game is `../index.html` (one big file, Three.js r128 from a CDN, offline-first via `../sw.js`). The Hunger Games mode is NOT written in `index.html` by hand: it is built from the modules in `dev/src` (`hg1.js` ... `hg35.js`) plus `dev/base.html`, `dev/hga.js`, `dev/hgi.js` (models) by `dev/mk.py`.

## Set up a workspace
1. Copy this `dev` folder to `/tmp/hg` (so `/tmp/hg/base.html`, `/tmp/hg/src/`, `/tmp/hg/t/`, `mk.py`, `rb.sh` ...). The scripts use those absolute paths.
2. `cd /tmp/hg && ./rb.sh` builds `hg_build.html` (the real game) and `hg_test.html` (same, exposing `window.__hg` for tests; names are listed on line 6 of `rb.sh`, add names with sed when a test needs one).
3. Tests (stub THREE, no real rendering): `cd /tmp/hg/t && python3 run.py /tmp/hg/hg_build.html` (load check, expect `ERRS []`) and `python3 run5.py /tmp/hg/hg_test.html simNN.js`. The sims are regression checks (sim9, 24, 35, 41, 45, 46, 47, 50, 53, 55-63).
4. Deploy: copy `hg_build.html` to `strikeforce/index.html`, run `sed -i 's/BUILD 146/BUILD N/' index.html`, bump the cache name in `sw.js` (`strikezone-vNN`, currently v69), commit and `git push origin main`. Server (`STRIKEZONE.server`, repo `strikezone.server`, file `server.js`) needs "Deploy latest commit" on Render after every server push. Last server change: commit 884c8b9 (`dead` added to the guest relay list `HG_GUEST`).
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
- Rendering has never been seen by the assistant: the test environment has a stub THREE. Visual work (stage 4 bodies, wall blood patches, vest, bow orientation, shield pose) is untested on a real screen.
- To see real renders: the sandbox browser has WebGL (software), but needs the real `three.min.js` r128 file attached by the user (the network is off). With it, render screenshots and iterate.
- Bot injuries (bots do not break legs/arms), bot campfire crafting, paid-API AI chat for bots were discussed and not built.

## Next (user wants)
A hyper-realistic version (Black Myth: Wukong-style realism: real-looking faces with moving expressions, detailed clothing, realistic gear and use animations such as opening a medkit and using its parts). Plan discussed: write one detailed visual plan, get real three.js for screenshots, lighting/materials/post-processing pass for HIGH graphics, then bodies, faces and gear; consider Blender/Unreal MCP servers on the user's own computer; Unreal Engine 5 + MetaHuman for true realism.
