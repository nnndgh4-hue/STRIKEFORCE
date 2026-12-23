import bpy,math
bpy.ops.wm.open_mainfile(filepath='/tmp/sold/s1.blend')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
CURL={'Index':(22,28,18),'Mid':(58,72,45),'Ring':(62,74,45),'Pinky':(64,72,45)}
for pb in arm.pose.bones:
    n=pb.name;sg=1 if '_R_' in n else -1 if '_L_' in n else 0
    if not sg:continue
    for f,a in CURL.items():
        for k in (1,2,3):
            if n.startswith('CC_Base_%s_%s%d_'%('R' if sg>0 else 'L',f,k)):
                pb.rotation_mode='XYZ';pb.rotation_euler=(0,0,math.radians(a[k-1])*sg)
    for k,a in ((1,8),(2,22),(3,18)):
        if n.startswith('CC_Base_%s_Thumb%d_'%('R' if sg>0 else 'L',k)):pb.rotation_mode='XYZ';pb.rotation_euler=(0,0,math.radians(a)*sg)
bpy.context.view_layer.update()
for o in [o for o in bpy.data.objects if o.type=='MESH']:
    bpy.context.view_layer.objects.active=o
    for m in list(o.modifiers):
        if m.type=='ARMATURE':
            nm=m.name;bpy.ops.object.modifier_apply(modifier=nm)
bpy.ops.wm.save_as_mainfile(filepath='/tmp/sold/s1g.blend')
print('ok')
