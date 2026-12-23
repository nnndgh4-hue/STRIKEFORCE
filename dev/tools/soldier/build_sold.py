import json,numpy as np,cv2,base64
from numpy.linalg import norm
M=json.load(open('meta.json'));d=np.load('mesh.npz')
P=d['P'].astype(np.float64);N=d['N'].astype(np.float64);U=d['U'].astype(np.float64);MI=d['MI'];J=d['J'];W=d['W'].astype(np.float64)
G=M['gnames'];B=M['bones'];mats=M['mats']
def H(n):return np.array(B[n]['h'])
# ---- finger curl into a pistol grip (Blender coords, z up). per hand: rotate each finger segment about its joint
def side(n):return 'L' if '_L_' in n else 'R'
CURL={}
gidx={n:i for i,n in enumerate(G)}
def bname(s,f,k):
    for n in B:
        if n.startswith('CC_Base_%s_%s%d_'%(s,f,k)):return n
for s in 'LR':
    hand=[n for n in B if n.startswith('CC_Base_%s_Hand_'%s)][0]
    ax=H(bname(s,'Index',1))-H(bname(s,'Pinky',1));ax/=norm(ax)
    for f,ang in CURL.items():
        chain=[bname(s,f,k) for k in (1,2,3)]
        axis=ax if f!='Thumb' else (H(bname(s,'Index',1))-H(hand));axis=axis/norm(axis)
        if f=='Thumb':axis=np.cross(axis,ax);axis/=norm(axis)
        sgn=1 if s=='L' else -1
        # cumulative transforms
        Ts=[];R=np.eye(3);t=np.zeros(3)
        for k,b in enumerate(chain):
            piv=R@H(b)+t
            a=ang[k]*sgn;c,sn=np.cos(a),np.sin(a);x,y,z=axis
            Rk=np.array([[c+x*x*(1-c),x*y*(1-c)-z*sn,x*z*(1-c)+y*sn],[y*x*(1-c)+z*sn,c+y*y*(1-c),y*z*(1-c)-x*sn],[z*x*(1-c)-y*sn,z*y*(1-c)+x*sn,c+z*z*(1-c)]])
            R2=Rk@R;t2=Rk@(t-piv)+piv;R,t=R2,t2;Ts.append((R.copy(),t.copy()))
            axis=Rk@axis
        for k,b in enumerate(chain):
            if b not in gidx:continue
            gi=gidx[b];sel=(J==gi)&(W>0)
            rows=np.where(sel.any(1))[0]
            for r in rows:
                w=W[r][J[r]==gi].sum();Rr,tr=Ts[k]
                P[r]=P[r]*(1-w)+(Rr@P[r]+tr)*w;N[r]=N[r]*(1-w)+(Rr@N[r])*w
N/=norm(N,axis=1,keepdims=True)
# ---- bone reduction
KEEP=['CC_Base_Hip_01','CC_Base_Waist_033','CC_Base_Spine01_034','CC_Base_Spine02_035','CC_Base_NeckTwist01_036','CC_Base_Head_038']
for s,o in(('L',0),('R',0)):
    for p in ('Clavicle','Upperarm','Forearm','Hand','Thigh','Calf','Foot'):
        KEEP.append([n for n in B if n.startswith('CC_Base_%s_%s_'%(s,p))][0])
def kept(n):
    m={'Twist':None}
    for k in KEEP:
        if n==k:return k
    if 'UpperarmTwist' in n:return [k for k in KEEP if ('_%s_Upperarm'%side(n)) in k][0]
    if 'ForearmTwist' in n:return [k for k in KEEP if ('_%s_Forearm'%side(n)) in k][0]
    if 'ThighTwist' in n:return [k for k in KEEP if ('_%s_Thigh'%side(n)) in k][0]
    if 'CalfTwist' in n:return [k for k in KEEP if ('_%s_Calf'%side(n)) in k][0]
    p=n
    while p and p not in KEEP:p=B[p]['p']
    return p or KEEP[0]
GK=[KEEP.index(kept(n)) for n in G]
J2=np.zeros((len(J),4),np.int32);W2=np.zeros((len(J),4))
for r in range(len(J)):
    acc={}
    for k in range(4):
        if W[r,k]>0:acc[GK[J[r,k]]]=acc.get(GK[J[r,k]],0)+W[r,k]
    it=sorted(acc.items(),key=lambda x:-x[1])[:4];s=sum(w for _,w in it) or 1
    for k,(j,w) in enumerate(it):J2[r,k]=j;W2[r,k]=w/s
# ---- clean stray weights: torso vertices never follow the forearms, hands, calves or feet (stops spikes in unusual poses)
TOR={KEEP.index(k) for k in KEEP if any(t in k for t in('Hip_','Waist','Spine','Neck','Head','Clavicle'))}
FAR={KEEP.index(k) for k in KEEP if any(t in k for t in('Forearm','Hand','Calf','Foot'))}
LIMB={KEEP.index(k) for k in KEEP if any(t in k for t in('Upperarm','Thigh'))}
for r in range(len(J2)):
    d=J2[r,np.argmax(W2[r])]
    if d in TOR or d in LIMB:
        bad=[d2 in FAR for d2 in J2[r]] if d in TOR else [False]*4
        if d in LIMB:
            # an upper-arm/thigh vertex may blend with its own forearm/calf only
            pass
        for k in range(4):
            if d in TOR and J2[r,k] in FAR:W2[r,k]=0
        s_=W2[r].sum()
        if s_>0:W2[r]/=s_
# ---- to game coords (x,y,z)=(-bx, bz, -by): mirror so the right hand is on +x
def G3(a):a=np.asarray(a);return np.stack([-a[...,0],a[...,2],-a[...,1]],-1)
Pg=G3(P);Ng=G3(N)
heads=G3(np.array([H(k) for k in KEEP]))
par=[]
for k in KEEP:
    p=B[k]['p']
    while p and p not in KEEP:p=B[p]['p']
    par.append(KEEP.index(p) if p else -1)
# swap L/R names after mirror (model's L is now on -x... keep anatomical naming by side of x)
names=[k.replace('CC_Base_','').split('_0')[0].rsplit('_',1)[0] if False else k.replace('CC_Base_','') for k in KEEP]
names=[n[:n.rfind('_')] for n in names]
# mirrored: anatomical side flips
# ---- atlas
S=2048
LAY={'Mark_Kitel_1':(0,0,1024),'Mark_Pants_1':(1024,0,1024),'Mark_Plate_1':(0,1024,512),'Mark_Helmet1':(512,1024,512),'Mark_Gloves_1':(1024,1024,512),'Mark_Boots_2':(1536,1024,512),'Mark_Pouches_1':(0,1536,512),'Mark_HeadMasked':(512,1536,512),'Mark_Eye':(1024,1536,128),'Mark_SunGlusses_Glus':(1152,1536,64)}
A=np.zeros((S,S,3),np.uint8);AN=np.zeros((S//2,S//2,3),np.uint8);AN[:]=(255,128,128)  # BGR flat normal (128,128,255 rgb)
for m,(x,y,s) in LAY.items():
    im=M['imgs'].get(m,{})
    if 'col' in im:
        t=cv2.imread(im['col']);t=cv2.resize(t,(s,s),interpolation=cv2.INTER_AREA)
    else:
        c=np.array(im.get('bc',[.05,.05,.05])[:3]);c=np.where(c<=.0031308,c*12.92,1.055*c**(1/2.4)-.055);t=np.zeros((s,s,3),np.uint8);t[:]=(c[::-1]*255).astype(np.uint8)
    A[y:y+s,x:x+s]=t
    if 'nor' in im:
        n=cv2.imread(im['nor']);AN[y//2:(y+s)//2,x//2:(x+s)//2]=cv2.resize(n,(s//2,s//2),interpolation=cv2.INTER_AREA)
Ua=np.zeros_like(U)
for i,m in enumerate(mats):
    sel=np.repeat(MI==i,3);x,y,s=LAY[m];u=np.clip(U[sel],0.002,.998)
    Ua[sel,0]=(x+u[:,0]*s)/S;Ua[sel,1]=1-(y+(1-u[:,1])*s)/S
# brighten / add contrast slightly (the textures are flat)
A=np.clip(((A/255.)**0.72)*255*1.1,0,255).astype(np.uint8)
cv2.imwrite('/tmp/sold/atlas.jpg',A,[cv2.IMWRITE_JPEG_QUALITY,82]);cv2.imwrite('/tmp/sold/atlasn.jpg',AN,[cv2.IMWRITE_JPEG_QUALITY,88])
# ---- dedupe vertices
rec=np.concatenate([np.round(Pg*2000),np.round(Ng*120),np.round(Ua*8192),J2,np.round(W2*255)],1)
_,idx,inv=np.unique(rec,axis=0,return_index=True,return_inverse=True)
V=idx;I=inv.astype(np.uint32).reshape(-1,3)[:,::-1].reshape(-1)
pos=np.round(Pg[V]*2000).astype(np.int16);nor=np.round(Ng[V]*127).astype(np.int8);uv=np.round(Ua[V]*65535).astype(np.uint16)
ji=J2[V].astype(np.uint8);wi=np.round(W2[V]*255).astype(np.uint8)
b64=lambda a:base64.b64encode(a.tobytes()).decode()
out={'n':len(V),'p':b64(pos),'nr':b64(nor),'uv':b64(uv),'j':b64(ji),'w':b64(wi),'i':b64(I.astype(np.uint16)),
 'bones':[[names[i],par[i]]+[round(float(v),4) for v in heads[i]] for i in range(len(KEEP))],
 'tex':'data:image/jpeg;base64,'+base64.b64encode(open('/tmp/sold/atlas.jpg','rb').read()).decode(),
 'nrm':'data:image/jpeg;base64,'+base64.b64encode(open('/tmp/sold/atlasn.jpg','rb').read()).decode(),
 'team':[0.0,0.419,0.064,0.457]}
json.dump(out,open('/tmp/sold/sold.json','w'))
print('verts',len(V),'tris',len(I)//3,'bones',len(KEEP));print([ (names[i],par[i],heads[i].round(3).tolist()) for i in range(len(KEEP))])
import os;print(os.path.getsize('/tmp/sold/sold.json')/1e6)
