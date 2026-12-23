# Map models (Blender)
Run inside the workspace (bpy installed): `python3 -c "exec(open('models.py').read())"`, then `props.py`, then `props2.py`.
Each script adds models to /tmp/mnb/models.json and /tmp/mnb/cols.json (copy lib.py to /tmp/mnb first).
Then pack: `window.MZBLEND={v:N,m:models}` into `mzblend.js` (repo root) and paste cols.json as `const MNC=` in dev/src/hg62.js (raise MZBLV).
Models: couch, arm, chair, table, bed, ward, shelf, piano, fire, car, ammo, crate, counter (models.py);
drum, pallet, tyres, bags, sandbags, jerry, cone, dumpster, trashcan, generator, boxes, planks, tank (props.py); drift, rocks (props2.py).
props.py and props2.py follow exactly the same pattern as models.py (a function per model built from box / cyl / lathe parts, game coordinates, front = +z).
