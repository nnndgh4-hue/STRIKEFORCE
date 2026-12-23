# Blender helpers for STRIKEZONE map models. Coordinates are written in GAME space (x right, y up, z toward the front).
import bpy,bmesh,math,random,json,base64
import numpy as np
from mathutils import Vector,Matrix
from mathutils.bvhtree import BVHTree
def g2b(x,y,z):return (x,-z,y)
def clear():
    for o in list(bpy.data.objects):bpy.data.objects.remove(o,do_unlink=True)
    for m in list(bpy.data.meshes):bpy.data.meshes.remove(m)
PARTS=[]
def _obj(name,bm,k,c,col,smooth,bev,sub,seg=2):
    me=bpy.data.meshes.new(name);bm.to_mesh(me);bm.free();o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o)
    if bev>0:
        m=o.modifiers.new('b','BEVEL');m.width=bev;m.segments=seg;m.limit_method='ANGLE'
    if sub>0:
        m=o.modifiers.new('s','SUBSURF');m.levels=sub;m.render_levels=sub
    for p in me.polygons:p.use_smooth=smooth
    PARTS.append(dict(o=o,k=k,c=c,col=col,smooth=smooth));return o
def box(name,x0,y0,z0,x1,y1,z1,k,c,col=True,bev=.012,sub=0,smooth=False,jit=0,seg=2):
    bm=bmesh.new();r=bmesh.ops.create_cube(bm,size=1)
    for v in bm.verts:
        gx=x0+(v.co.x+.5)*(x1-x0);gy=y0+(v.co.z+.5)*(y1-y0);gz=z0+(-v.co.y+.5)*(z1-z0)
        if jit:gx+=random.uniform(-jit,jit);gy+=random.uniform(-jit,jit);gz+=random.uniform(-jit,jit)
        v.co=Vector(g2b(gx,gy,gz))
    return _obj(name,bm,k,c,col,smooth,bev,sub,seg)
def cyl(name,x,y0,z,r,y1,k,c,col=True,n=16,r1=None,bev=.006,smooth=True,axis='y'):
    bm=bmesh.new();bmesh.ops.create_cone(bm,cap_ends=True,segments=n,radius1=r,radius2=r if r1 is None else r1,depth=1)
    for v in bm.verts:
        a,b,h=v.co.x,v.co.y,v.co.z+.5
        if axis=='y':gx,gy,gz=x+a,y0+h*(y1-y0),z+b
        elif axis=='x':gx,gy,gz=x+h*(y1-y0),y0+a,z+b   # along +x from x, y0 is centre height
        else:gx,gy,gz=x+a,y0+b,z+h*(y1-y0)              # along +z
        v.co=Vector(g2b(gx,gy,gz))
    return _obj(name,bm,k,c,col,smooth,bev,0)
def lathe(name,x,z,prof,k,c,col=True,n=24):
    # prof: list of (radius,y) from bottom to top
    bm=bmesh.new();rings=[]
    for r,y in prof:
        ring=[bm.verts.new(g2b(x+r*math.cos(t*2*math.pi/n),y,z+r*math.sin(t*2*math.pi/n))) for t in range(n)];rings.append(ring)
    for a,b in zip(rings,rings[1:]):
        for i in range(n):bm.faces.new([a[i],a[(i+1)%n],b[(i+1)%n],b[i]])
    bm.faces.new(rings[-1]);bm.faces.new(list(reversed(rings[0])))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    return _obj(name,bm,k,c,col,True,0,0)
# ---------- export ----------
def b64(a):return base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
def export(name,out,ao_rays=24,ground=True):
    dg=bpy.context.evaluated_depsgraph_get();tris=[]
    allv=[];allf=[];data=[]
    for P in PARTS:
        o=P['o'];oe=o.evaluated_get(dg);me=oe.to_mesh();bm=bmesh.new();bm.from_mesh(me);bmesh.ops.triangulate(bm,faces=bm.faces);bm.normal_update()
        V=[];N=[];F=[]
        for f in bm.faces:
            for l in f.loops:
                p=l.vert.co;n=(l.vert.normal if P['smooth'] else f.normal)
                V.append((p.x,p.z,-p.y));N.append((n.x,n.z,-n.y))
            F.append(len(V)-3)
        bm.free();oe.to_mesh_clear()
        base=len(allv);allv+=V;allf+=[(base+i,base+i+1,base+i+2) for i in F]
        data.append((P,np.array(V,np.float32),np.array(N,np.float32)))
    av=np.array(allv,np.float32)
    mn=av.min(0);mx=av.max(0)
    verts=[Vector((v[0],-v[2],v[1])) for v in allv];polys=[list(f) for f in allf]
    if ground:
        s=max(mx[0]-mn[0],mx[2]-mn[2])*2+2;gi=len(verts)
        verts+= [Vector((-s,-s,0)),Vector((s,-s,0)),Vector((s,s,0)),Vector((-s,s,0))];polys.append([gi,gi+1,gi+2,gi+3])
    bvh=BVHTree.FromPolygons(verts,polys,epsilon=0.0)
    rng=np.random.default_rng(3);dirs=rng.normal(size=(ao_rays,3));dirs/=np.linalg.norm(dirs,axis=1,keepdims=True)
    parts=[];cols=[]
    for P,V,N in data:
        # unique vertices
        key=np.round(np.hstack([V*2000,N*50]),0);u,inv=np.unique(key,axis=0,return_inverse=True);inv=inv.reshape(-1)
        first=np.zeros(len(u),int);first[inv[::-1]]=np.arange(len(V))[::-1]
        UV_=V[first];UN=N[first]
        ao=np.ones(len(UV_),np.float32)
        for i,(p,n) in enumerate(zip(UV_,UN)):
            bp=Vector((p[0],-p[2],p[1]));bn=Vector((n[0],-n[2],n[1]));occ=0;cnt=0
            for d in dirs:
                dv=Vector((d[0],d[1],d[2]))
                if dv.dot(bn)<0:dv=-dv
                hit=bvh.ray_cast(bp+bn*0.004,dv,0.45)
                cnt+=1
                if hit[0] is not None:occ+=1-hit[3]/0.45*0.5
            ao[i]=1-0.8*occ/max(cnt,1)
        # triplanar uv in metres
        an=np.abs(UN);ax=np.argmax(an,1);uv=np.zeros((len(UV_),2),np.float32)
        uv[ax==1]=UV_[ax==1][:,[0,2]];uv[ax==0]=UV_[ax==0][:,[2,1]];uv[ax==2]=UV_[ax==2][:,[0,1]]
        idx=inv.astype('<u2')
        pmn=UV_.min(0);pmx=UV_.max(0);rngp=np.maximum(pmx-pmn,1e-5)
        g=dict(n=int(len(UV_)),mn=[round(float(x),4) for x in pmn],mx=[round(float(x),4) for x in pmn+rngp],
          p=b64(np.round((UV_-pmn)/rngp*65535).astype('<u2')),o=b64(np.round(UN*127).clip(-127,127).astype('i1')),
          u=b64(np.round(uv*1024).clip(-32767,32767).astype('<i2')),a=b64((ao*255).clip(0,255).astype('u1')),i=b64(idx))
        parts.append(dict(k=P['k'],c=P['c'],g=g))
        cols.append([round(float(x),3) for x in list(pmn)+list(pmx)]+[P['k'],P['c'],1 if P['col'] else 0])
    out[name]=dict(parts=parts,box=[round(float(x),3) for x in list(mn)+list(mx)])
    return cols
