import sys;sys.path.insert(0,'/tmp/whp')
from load import *
import base64,math
O=load()
def srgb(c): c=np.clip(np.array(c),0,1);return np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055)
M=I['mats']
# material key -> (group, tint)
def grp(name):
    n=name
    if n=='lantai':return 'floor'
    if n=='seng':return 'sheet'
    if n in('kayu','kayu 2','kayu box'):return 'wood'
    if n=='kardus':return 'card'
    if n=='kaca':return 'glass'
    if n=='cahaya lampu':return 'lamp'
    if n=='cat kuning':return 'paint'
    if n.startswith('plastik') or n in('kain biru','HITAM DOP','PUTIH DOP','plat hitam','BESI LAMP'):return 'plas'
    return 'paint'
def tint(name,g):
    if g in('floor','sheet','card','lamp','glass'):return [1,1,1]
    c=srgb(M.get(name,[[.5,.5,.5]])[0])
    if name in('krum 1','krum 1.001','plat krum'):c=np.array([.62,.62,.6])
    if name=='besi lis':c=np.array([.45,.46,.47])
    if name=='kayu 2':c=np.array([.55,.5,.45])
    if g=='wood':c=np.array([.62,.55,.47]) if name!='kayu 2' else np.array([.4,.37,.33])
    return [float(x) for x in c]
CORN={'kardus','box_kayu','kyu_2','meja','box_besi','cat_garis','besi_lis'}
TILE={'floor':3.2,'sheet':2.4,'wood':1.3,'card':.9,'paint':1.6,'plas':1.2,'glass':4,'lamp':4}
G={}  # key -> lists
stats={}
for on,o in O.items():
    P=o['co'];T=o['tv'];L=o['lc'].copy();mi=o['mi']
    a=P[T[:,1]]-P[T[:,0]];b=P[T[:,2]]-P[T[:,0]];fn=np.cross(a,b);ar=np.linalg.norm(fn,axis=1);ok=ar>1e-9
    fnu=fn/np.maximum(ar,1e-12)[:,None]
    # light fixes
    mx=L.max(2)
    for t in np.where((mx<.008).any(1)&(mx>=.008).any(1))[0]:
        good=mx[t]>=.008;L[t][~good]=L[t][good].mean(0)*.6
    if on in CORN:L=.25*L+.75*L.mean(1,keepdims=True)
    dark=(L.max(2)<.02).all(1)
    cen=P[T].mean(1)
    outw=np.zeros(len(T),bool)
    if on in('dinding','dinding_depan','rangka','besi_lis','gerbang','lampu'):
        o1=(cen[:,0]>15.3)&(fnu[:,0]>.3);o2=(cen[:,0]<-15.3)&(fnu[:,0]<-.3);o3=(cen[:,2]>8.45)&(fnu[:,2]>.3);o4=(cen[:,2]<-8.45)&(fnu[:,2]<-.3);o5=(cen[:,1]>4.55)&(fnu[:,1]>.25)
        outw=o1|o2|o3|o4|o5
    door=np.zeros(len(T),bool)
    if on not in('lantai','cat_garis'):
        for z0,z1 in((3.17,5.07),(5.71,7.61)):door|=(cen[:,0]<-15.12)&(cen[:,1]<1.97)&(cen[:,2]>z0)&(cen[:,2]<z1)
    ok=ok&~outw&~(dark&(on!='lantai'))&~door
    L=np.maximum(L,.012)
    # smooth normals with 35 deg threshold
    nv=len(P);adj=[[] for _ in range(nv)]
    for t in np.where(ok)[0]:
        for k in range(3):adj[T[t,k]].append(t)
    cth=math.cos(math.radians(38))
    N=np.zeros((len(T),3,3),np.float32)
    for v in range(nv):
        fs=adj[v]
        if not fs:continue
        F=fnu[fs];W=fn[fs]
        D=F@F.T
        for i,t in enumerate(fs):
            s=W[D[i]>cth].sum(0);ln=np.linalg.norm(s)
            n=s/ln if ln>0 else F[i]
            k=list(T[t]).index(v);N[t,k]=n
    for t in np.where(~ok)[0]:N[t]=[0,1,0]
    for m_i,mname in enumerate(o['mats']):
        sel=np.where((mi==m_i)&ok)[0]
        if not len(sel):continue
        g=grp(mname);tn=tint(mname,g);key=g+'|'+','.join('%.3f'%x for x in tn)
        d=G.setdefault(key,dict(g=g,tint=tn,P=[],N=[],L=[],U=[]))
        PP=P[T[sel]];NN=N[sel];FN=fnu[sel]
        ax=np.abs(FN).argmax(1);tile=TILE[g]
        U=np.zeros((len(sel),3,2),np.float32)
        for A,(i,j) in enumerate(((2,1),(0,2),(0,1))):
            s=ax==A;U[s,:,0]=PP[s][:,:,i]/tile;U[s,:,1]=PP[s][:,:,j]/tile
        d['P'].append(PP);d['N'].append(NN);d['L'].append(L[sel]);d['U'].append(U)
        stats[key]=stats.get(key,0)+len(sel)
out=[]
tv=0;tt=0
for key,d in G.items():
    P=np.concatenate(d['P']).reshape(-1,3);N=np.concatenate(d['N']).reshape(-1,3);L=np.concatenate(d['L']).reshape(-1,3);U=np.concatenate(d['U']).reshape(-1,2)
    q=np.round(P*1000).astype(np.int16);qn=np.round(N*127).astype(np.int8)
    le=np.clip(np.round(np.sqrt(np.clip(L,0,4)/4)*255),0,255).astype(np.uint8)
    qu=np.round(U*512)
    # shift uv per triangle so values fit int16
    qu=qu.reshape(-1,3,2);off=np.floor(qu.min(1,keepdims=True)/1024)*1024;qu=(qu-off).reshape(-1,2)
    qu=np.clip(qu,-32768,32767).astype(np.int16)
    rec=np.concatenate([q.view(np.uint8).reshape(-1,6),qn.view(np.uint8),le,qu.view(np.uint8).reshape(-1,4)],1)
    _,idx,inv=np.unique(rec.view([('',np.uint8)]*rec.shape[1]).reshape(-1),return_index=True,return_inverse=True)
    V=rec[idx];I_=inv.astype(np.uint32)
    tv+=len(V);tt+=len(I_)//3
    out.append(dict(k=d['g'],t=[round(x,3) for x in d['tint']],nv=len(V),
      p=base64.b64encode(V[:,0:6].tobytes()).decode(),n=base64.b64encode(V[:,6:9].tobytes()).decode(),
      c=base64.b64encode(V[:,9:12].tobytes()).decode(),u=base64.b64encode(V[:,12:16].tobytes()).decode(),
      i=base64.b64encode((I_.astype(np.uint16) if len(V)<65536 else I_).tobytes()).decode(),i32=len(V)>=65536))
json.dump(out,open('/tmp/whp/geo.json','w'))
print('verts',tv,'tris',tt,'groups',len(out),'MB',round(os.path.getsize('/tmp/whp/geo.json')/1e6,2))
for k,v in sorted(stats.items(),key=lambda x:-x[1]):print(k,v)
