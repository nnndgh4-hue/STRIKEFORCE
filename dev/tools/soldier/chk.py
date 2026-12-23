import bpy,numpy as np
bpy.ops.wm.open_mainfile(filepath='/tmp/sold/s1.blend')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
dg=bpy.context.evaluated_depsgraph_get()
cent={};
for o in bpy.data.objects:
    if o.type!='MESH':continue
    e=o.evaluated_get(dg);m=e.to_mesh()
    W=o.matrix_world
    for v in o.data.vertices:
        for g in v.groups:
            if g.weight<.5:continue
            n=o.vertex_groups[g.group].name;p=W@m.vertices[v.index].co
            c=cent.setdefault(n,[0,0,0,0]);c[0]+=p.x;c[1]+=p.y;c[2]+=p.z;c[3]+=1
    e.to_mesh_clear()
for n in ['CC_Base_Hip_01','CC_Base_Pelvis_02','CC_Base_L_Thigh_03','CC_Base_L_Calf_04','CC_Base_L_Foot_05','CC_Base_Spine02_035','CC_Base_Head_038','CC_Base_L_Upperarm_050','CC_Base_L_Forearm_051','CC_Base_L_Hand_055','CC_Base_R_Hand_081']:
    pb=arm.pose.bones[n];h=arm.matrix_world@pb.head;t=arm.matrix_world@pb.tail
    c=cent.get(n);print(n,'head',[round(x,3) for x in h],'tail',[round(x,3) for x in t],'vg',[round(c[i]/c[3],3) for i in range(3)] if c else None)
print('armW',arm.matrix_world)
