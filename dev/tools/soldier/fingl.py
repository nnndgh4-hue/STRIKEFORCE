import bpy,math,sys,mathutils
ax=sys.argv[-2];ang=float(sys.argv[-1])
bpy.ops.wm.open_mainfile(filepath='/tmp/sold/s1.blend')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
for pb in arm.pose.bones:
    n=pb.name
    for f in('Index','Mid','Ring','Pinky'):
        if '_%s'%f in n:
            pb.rotation_mode='XYZ';v=[0,0,0];v['XYZ'.index(ax[-1])]=math.radians(ang)*(1 if ax[0]=='+' else -1);pb.rotation_euler=v
    if 'Thumb' in n:
        pb.rotation_mode='XYZ';v=[0,0,0];v['XYZ'.index(ax[-1])]=math.radians(ang*.4)*(1 if ax[0]=='+' else -1);pb.rotation_euler=v
sc=bpy.context.scene;sc.render.engine='BLENDER_WORKBENCH';sc.render.resolution_x=360;sc.render.resolution_y=360
h=arm.matrix_world@arm.pose.bones['CC_Base_L_Hand_055'].head
cam=bpy.data.objects.new('c',bpy.data.cameras.new('c'));sc.collection.objects.link(cam);sc.camera=cam;cam.data.lens=50
cam.location=h+mathutils.Vector((.45,-.2,0));d=h-cam.location;cam.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
sc.render.filepath='/tmp/sold/fl_%s_%d.png'%(ax,ang);bpy.ops.render.render(write_still=True)
