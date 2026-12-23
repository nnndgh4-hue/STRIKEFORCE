import bpy,bmesh,os
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath='/mnt/user-data/uploads/b65121fb-soldier_full_tactical_gear.glb')
for o in list(bpy.data.objects):
    if o.type=='MESH' and (o.name=='Icosphere' or len(o.data.polygons)==0):bpy.data.objects.remove(o)
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
ms=[o for o in bpy.data.objects if o.type=='MESH']
tot=sum(len(o.data.polygons) for o in ms);print('before',tot)
# decimate each part (keep shape of small parts)
R={'Mark_Helmet1':.09,'Mark_HeadMasked':.35,'Mark_Kitel_1':.3,'Mark_Pants_1':.3,'Mark_Plate_1':.3,'Mark_Gloves_1':.3,'Mark_Boots_2':.25,'Mark_Pouches_1':.25,'Mark_Eye':.2}
for o in ms:
    r=R.get(o.data.materials[0].name if o.data.materials else '',.4)
    md=o.modifiers.new('dec','DECIMATE');md.ratio=r
    bpy.context.view_layer.objects.active=o
    # decimate must come before the armature modifier
    while o.modifiers[0].name!='dec':bpy.ops.object.modifier_move_up(modifier='dec')
    bpy.ops.object.modifier_apply(modifier='dec')
tot=sum(len(o.data.polygons) for o in ms);print('after',tot)
bpy.ops.wm.save_as_mainfile(filepath='/tmp/sold/s1.blend')
