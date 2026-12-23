import bpy,sys
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath='/mnt/user-data/uploads/b65121fb-soldier_full_tactical_gear.glb')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
print('ARM',arm.name,len(arm.data.bones),arm.matrix_world.to_scale())
for o in bpy.data.objects:
    if o.type=='MESH':
        me=o.data
        print('MESH',o.name,len(me.polygons),[m.name for m in me.materials],[ (n.image.name if n.image else '') for m in me.materials if m and m.use_nodes for n in m.node_tree.nodes if n.type=='TEX_IMAGE'][:4], o.parent.name if o.parent else None, [md.type for md in o.modifiers])
import mathutils
for b in arm.data.bones:
    if 'Finger' in b.name or 'Toe' in b.name or 'Twist' in b.name or 'Share' in b.name:continue
    h=arm.matrix_world@b.head_local
    print('BONE',b.name,b.parent.name if b.parent else '-',[round(x,3) for x in h])
