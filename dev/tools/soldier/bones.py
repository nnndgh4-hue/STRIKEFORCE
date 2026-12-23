import bpy,json
bpy.ops.wm.open_mainfile(filepath='/tmp/sold/s1.blend')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0];AW=arm.matrix_world
bones={b.name:{'p':b.parent.name if b.parent else None,'h':list(AW@b.head),'m':[list(r) for r in (AW@b.matrix)]} for b in arm.pose.bones}
m=json.load(open('/tmp/sold/meta.json'));m['bones']=bones;json.dump(m,open('/tmp/sold/meta.json','w'));print('ok')
