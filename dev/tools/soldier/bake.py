import bpy,time
bpy.ops.wm.open_mainfile(filepath='/tmp/sold/s1.blend')
ms=[o for o in bpy.data.objects if o.type=='MESH']
for o in bpy.data.objects:o.select_set(o in ms)
bpy.context.view_layer.objects.active=ms[0]
# all parts share UV name? make sure each has a UV map named UVMap
for o in ms:
    if o.data.uv_layers:o.data.uv_layers[0].name='UVMap'
    else:o.data.uv_layers.new(name='UVMap')
bpy.ops.object.join()
ob=bpy.context.view_layer.objects.active;ob.name='Soldier'
me=ob.data;uvA=me.uv_layers.new(name='atlas');me.uv_layers['UVMap'].active_render=True;me.uv_layers.active=uvA
bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.uv.smart_project(angle_limit=1.15,island_margin=.004,scale_to_bounds=False)
bpy.ops.object.mode_set(mode='OBJECT')
S=2048
img=bpy.data.images.new('atlas_col',S,S);imgN=bpy.data.images.new('atlas_nor',S//2,S//2);imgN.colorspace_settings.name='Non-Color'
def target(im):
    for m in me.materials:
        nt=m.node_tree;n=nt.nodes.get('BK') or nt.nodes.new('ShaderNodeTexImage');n.name='BK';n.image=im;nt.nodes.active=n
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=4;sc.render.bake.margin=6
target(img);t=time.time()
bpy.ops.object.bake(type='DIFFUSE',pass_filter={'COLOR'},use_clear=True)
print('col',time.time()-t)
img.filepath_raw='/tmp/sold/atlas_col.png';img.file_format='PNG';img.save()
target(imgN);t=time.time()
bpy.ops.object.bake(type='NORMAL',use_clear=True)
print('nor',time.time()-t)
imgN.filepath_raw='/tmp/sold/atlas_nor.png';imgN.file_format='PNG';imgN.save()
# remove the original UV and use the atlas, single material
me.uv_layers.remove(me.uv_layers['UVMap'])
print('tris',sum(len(p.vertices)-2 for p in me.polygons),'verts',len(me.vertices))
bpy.ops.wm.save_as_mainfile(filepath='/tmp/sold/s2.blend')
