import bpy,bmesh,os,json,base64,io,glob,sys
import numpy as np
from PIL import Image
OUT={'v':1,'m':{},'tx':{}}
TGT={'Sofa_01':7000,'ArmChair_01':5000,'WoodenChair_01':3000,'WoodenTable_01':3500,'CoffeeTable_01':3000,'GothicBed_01':7000,'GothicCabinet_01':5000,'wooden_bookshelf_worn':6000,'wooden_crate_01':1500,
 'Chandelier_01':5000,'ornate_mirror_01':3000,'fancy_picture_frame_01':1200,'fancy_picture_frame_02':1200,'vintage_grandfather_clock_01':4000,'marble_bust_01':3000,'antique_ceramic_vase_01':1500,'Ottoman_01':2000,
 'ClassicNightstand_01':2500,'GothicCommode_01':4000,'vintage_suitcase':1500,'book_encyclopedia_set_01':2500,'dead_tree_trunk':5000,'tree_stump_01':2500,'potted_plant_02':4000}
def b64(a):return base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
TXC={}
def img_url(path,size,q=80,normal=False):
    k=(path,size)
    if k in TXC:return TXC[k]
    im=Image.open(path);alpha=im.mode in('RGBA','LA') and not normal and np.array(im.convert('RGBA'))[:,:,3].min()<250
    im=im.convert('RGBA' if alpha else 'RGB');im.thumbnail((size,size),Image.LANCZOS);b=io.BytesIO()
    if alpha:im.save(b,'PNG',optimize=False)
    else:im.save(b,'JPEG',quality=q)
    key='t%d'%len(OUT['tx']);OUT['tx'][key]='data:image/%s;base64,'%('png' if alpha else 'jpeg')+base64.b64encode(b.getvalue()).decode();TXC[k]=(key,alpha);return TXC[k]
def mat_images(m):
    d=n=None;r=None
    if not m or not m.use_nodes:return d,n
    for nd in m.node_tree.nodes:
        if nd.type=='BSDF_PRINCIPLED':
            bc=nd.inputs['Base Color']
            if bc.is_linked:
                src=bc.links[0].from_node
                while src.type not in('TEX_IMAGE',) and src.inputs and any(i.is_linked for i in src.inputs):
                    src=[i for i in src.inputs if i.is_linked][0].links[0].from_node
                if src.type=='TEX_IMAGE':d=bpy.path.abspath(src.image.filepath)
            nm=nd.inputs['Normal']
            if nm.is_linked and nm.links[0].from_node.type=='NORMAL_MAP':
                t=nm.links[0].from_node.inputs['Color']
                if t.is_linked and t.links[0].from_node.type=='TEX_IMAGE':n=bpy.path.abspath(t.links[0].from_node.image.filepath)
    return d,n
for name,tgt in TGT.items():
    for o in list(bpy.data.objects):bpy.data.objects.remove(o,do_unlink=True)
    for me in list(bpy.data.meshes):bpy.data.meshes.remove(me)
    f=glob.glob('/tmp/ph/mod/%s/*.gltf'%name)
    if not f:print('missing',name);continue
    bpy.ops.import_scene.gltf(filepath=f[0])
    objs=[o for o in bpy.data.objects if o.type=='MESH']
    for o in objs:
        o.data=o.data.copy();o.data.transform(o.matrix_world);o.matrix_world.identity()
    tris=sum(sum(len(p.vertices)-2 for p in o.data.polygons) for o in objs)
    ratio=min(1,tgt/max(tris,1))
    parts=[];allp=[]
    for o in objs:
        if ratio<.98:
            m=o.modifiers.new('d','DECIMATE');m.ratio=ratio
        dg=bpy.context.evaluated_depsgraph_get();oe=o.evaluated_get(dg);me=oe.to_mesh();bm=bmesh.new();bm.from_mesh(me);bmesh.ops.triangulate(bm,faces=bm.faces);bm.normal_update()
        uvl=bm.loops.layers.uv.active
        bymat={}
        for fc in bm.faces:
            for l in fc.loops:
                p=l.vert.co;nn=l.vert.normal if fc.smooth else fc.normal;uv=l[uvl].uv if uvl else (0,0)
                bymat.setdefault(fc.material_index,[]).append((p.x,p.z,-p.y,nn.x,nn.z,-nn.y,uv[0],uv[1]))
        for mi,L in bymat.items():
            mat=o.material_slots[mi].material if mi<len(o.material_slots) else None
            parts.append((mat,np.array(L,np.float32)));allp.append(np.array(L,np.float32)[:,:3])
        bm.free();oe.to_mesh_clear()
    A=np.vstack(allp);mn=A.min(0);mx=A.max(0)
    out=[]
    for mat,L in parts:
        key=np.round(L*[2000,2000,2000,50,50,50,4000,4000]);u,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.reshape(-1)
        first=np.zeros(len(u),int);first[inv[::-1]]=np.arange(len(L))[::-1];V=L[first]
        P=V[:,:3];N=V[:,3:6];nl=np.linalg.norm(N,axis=1,keepdims=True);N=N/np.maximum(nl,1e-6);UV=V[:,6:8]
        pmn=P.min(0);rg=np.maximum(P.max(0)-pmn,1e-5)
        d,n=mat_images(mat);dk=nk=None;al=False
        if d and os.path.exists(d):dk,al=img_url(d,512,78)
        if n and os.path.exists(n):nk,_=img_url(n,256,80,True)
        col=[1,1,1]
        if mat and mat.use_nodes:
            for nd in mat.node_tree.nodes:
                if nd.type=='BSDF_PRINCIPLED' and not nd.inputs['Base Color'].is_linked:col=list(nd.inputs['Base Color'].default_value)[:3]
        g=dict(n=int(len(P)),mn=[round(float(x),4) for x in pmn],mx=[round(float(x),4) for x in pmn+rg],p=b64(np.round((P-pmn)/rg*65535).astype('<u2')),o=b64(np.round(N*127).clip(-127,127).astype('i1')),
           u=b64(np.round(UV*1024).clip(-32767,32767).astype('<i2')),i=b64(inv.astype('<u4' if len(P)>65535 else '<u2')),big=int(len(P)>65535))
        out.append(dict(g=g,d=dk,n=nk,a=1 if al else 0,c=[round(c,3) for c in col]))
    OUT['m'][name]=dict(parts=out,box=[round(float(x),3) for x in list(mn)+list(mx)])
    print(name,tris,'->',sum(p['g']['n'] for p in out),'verts',[round(float(x),2) for x in mx-mn],flush=True)
# surfaces
for t in sorted(os.listdir('/tmp/ph/tex')):
    d='/tmp/ph/tex/%s/Diffuse.jpg'%t;n='/tmp/ph/tex/%s/nor_gl.jpg'%t
    OUT['m']['_s_'+t]=dict(d=img_url(d,1024,78)[0],n=img_url(n,512,82,True)[0] if os.path.exists(n) else None)
s=json.dumps(OUT,separators=(',',':'));open('/tmp/ph/mnscan.js','w').write('window.MNSCAN='+s+';');print('bytes',len(s))
