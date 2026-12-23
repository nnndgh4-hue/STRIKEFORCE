import bpy,numpy as np,json
bpy.ops.wm.open_mainfile(filepath='/tmp/sold/s1g.blend')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]
AW=arm.matrix_world
bones={b.name:{'p':b.parent.name if b.parent else None,'h':list(AW@b.head),'m':[list(r) for r in (AW@b.matrix)]} for b in arm.pose.bones}
dg=bpy.context.evaluated_depsgraph_get()
mats=[];P=[];N=[];U=[];F=[];MI=[];W=[]
vbase=0
for o in bpy.data.objects:
    if o.type!='MESH':continue
    e=o.evaluated_get(dg);m=e.to_mesh();m.calc_loop_triangles()
    Wm=o.matrix_world
    names=[g.name for g in o.vertex_groups]
    # per-vertex weights
    vw=[]
    for v in o.data.vertices:
        gs=sorted([(g.weight,names[g.group]) for g in v.groups if g.weight>0],reverse=True)
        vw.append(gs)
    uv=m.uv_layers.active.data
    mi0=len(mats)
    for s in o.data.materials:
        mats.append(s.name)
    for t in m.loop_triangles:
        F.append([vbase+len(P)-len(P)+i for i in range(0)] or None)
    # split per loop (corner) to keep uv seams
    for t in m.loop_triangles:
        tri=[]
        for k in range(3):
            li=t.loops[k];vi=t.vertices[k]
            P.append(list(Wm@m.vertices[vi].co));N.append(list((Wm.to_3x3()@m.loops[li].normal).normalized()) if hasattr(m.loops[li],'normal') else list((Wm.to_3x3()@m.vertices[vi].normal).normalized()))
            U.append(list(uv[li].uv));W.append(vw[vi])
        MI.append(mi0+t.material_index)
    e.to_mesh_clear()
F=None
imgs={}
for mn in set(mats):
    m=bpy.data.materials[mn];d={}
    for n in m.node_tree.nodes:
        if n.type=='BSDF_PRINCIPLED':
            for inp,key in(('Base Color','col'),('Normal','nor'),('Roughness','rough')):
                s=n.inputs[inp]
                if s.links:
                    fn=s.links[0].from_node
                    while fn.type not in('TEX_IMAGE',) and fn.inputs and any(i.links for i in fn.inputs):
                        fn=[i for i in fn.inputs if i.links][0].links[0].from_node
                    if fn.type=='TEX_IMAGE':
                        path='/tmp/sold/img_%s_%s.png'%(mn.replace(' ','_'),key);fn.image.save_render(path) if False else None
                        im=fn.image;im.filepath_raw=path;im.file_format='PNG'
                        try:im.save()
                        except Exception as ex:print('saveerr',ex)
                        d[key]=path
            d['bc']=list(n.inputs['Base Color'].default_value)
    imgs[mn]=d
# vertex weights compact
names=sorted({n for w in W for _,n in w});ix={n:i for i,n in enumerate(names)}
J=np.zeros((len(W),4),np.int32);WW=np.zeros((len(W),4),np.float32)
for i,w in enumerate(W):
    for k,(a,n) in enumerate(w[:4]):J[i,k]=ix[n];WW[i,k]=a
np.savez('/tmp/sold/mesh.npz',P=np.array(P,np.float32),N=np.array(N,np.float32),U=np.array(U,np.float32),MI=np.array(MI,np.int32),J=J,W=WW)
json.dump({'mats':mats,'imgs':imgs,'gnames':names,'bones':bones},open('/tmp/sold/meta.json','w'))
print('tris',len(MI),'groups',len(names))
