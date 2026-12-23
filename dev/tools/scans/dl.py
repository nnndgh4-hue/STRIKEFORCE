import json,urllib.request,os,sys
def get(u):
    with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'strikezone-map-build/1.0'}),timeout=60) as r:return r.read()
TEX=['red_bricks_04','worn_cracked_plaster','damaged_plaster','wood_floor_worn','roof_slates_02','gravel_floor','leafy_grass','dirty_carpet']
MOD=['Sofa_01','ArmChair_01','WoodenChair_01','WoodenTable_01','CoffeeTable_01','GothicBed_01','GothicCabinet_01','wooden_bookshelf_worn','wooden_crate_01','Chandelier_01','ornate_mirror_01','fancy_picture_frame_01','fancy_picture_frame_02','vintage_grandfather_clock_01','marble_bust_01','antique_ceramic_vase_01','Ottoman_01','ClassicNightstand_01','GothicCommode_01','vintage_suitcase','book_encyclopedia_set_01','dead_tree_trunk','tree_stump_01','potted_plant_02']
for t in TEX:
    f=json.loads(get('https://api.polyhaven.com/files/'+t));os.makedirs('tex/'+t,exist_ok=True)
    for m in ['Diffuse','nor_gl','Rough']:
        if m in f and '1k' in f[m]:
            u=f[m]['1k']['jpg']['url'];open('tex/%s/%s.jpg'%(t,m),'wb').write(get(u))
    print('tex',t,flush=True)
for m in MOD:
    try:
        f=json.loads(get('https://api.polyhaven.com/files/'+m));g=f['gltf']['1k']['gltf'];d='mod/'+m;os.makedirs(d,exist_ok=True)
        open(d+'/'+os.path.basename(g['url']),'wb').write(get(g['url']))
        for rel,inf in g.get('include',{}).items():
            p=os.path.join(d,rel);os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'wb').write(get(inf['url']))
        print('mod',m,flush=True)
    except Exception as e:print('FAIL',m,e,flush=True)
