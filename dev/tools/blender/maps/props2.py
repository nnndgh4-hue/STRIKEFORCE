import sys;sys.path.insert(0,'/tmp/mnb')
import importlib,lib;importlib.reload(lib)
from lib import *
import json,math,random
OUT=json.load(open('/tmp/mnb/models.json'));COL=json.load(open('/tmp/mnb/cols.json'))
def model(name,fn):
    clear();lib.PARTS.clear();random.seed(hash(name)%999);fn();COL[name]=export(name,OUT,ground=True);print(name,sum(p['g']['n'] for p in OUT[name]['parts']))
def drift():
    bm=bmesh.new();N=28;M=14;V=[]
    for i in range(N+1):
        row=[]
        for j in range(M+1):
            u=i/N*2-1;v=j/M
            h=.55*(1-v)**1.4*(1-abs(u)**2.2)+.04*math.sin(u*9+v*5)*(1-v)
            row.append(bm.verts.new(g2b(u*1.2,max(0,h),-.55+v*1.1)))
        V.append(row)
    for i in range(N):
        for j in range(M):bm.faces.new([V[i][j],V[i+1][j],V[i+1][j+1],V[i][j+1]])
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    for f in bm.faces:
        if f.normal.z<0:f.normal_flip()
    lib._obj('drift',bm,'snowm','#ffffff',False,True,0,0)
def rocks():
    for i in range(4):
        x=random.uniform(-.5,.5);z=random.uniform(-.4,.4);s=random.uniform(.12,.3)
        box('r%d'%i,x-s,0,z-s*.8,x+s,s*1.1,z+s*.8,'stone','#9a8466',bev=s*.5,sub=1,smooth=True,jit=s*.25,col=(s>.2))
for n,f in [('drift',drift),('rocks',rocks)]:model(n,f)
json.dump(OUT,open('/tmp/mnb/models.json','w'));json.dump(COL,open('/tmp/mnb/cols.json','w'));print('done')
