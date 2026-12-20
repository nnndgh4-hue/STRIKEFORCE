import sys;sys.argv=sys.argv[:1]
from hum import *
BV=B['positions'].reshape(-1,3).astype(float);FV=B['faceVerts'].reshape(-1,4).astype(int);FU=B['faceUVs'].reshape(-1,4).astype(int);BU=B['uvs'].reshape(-1,2)
names=[b['name'] for b in M['bones']];par={b['name']:b['parent'] for b in M['bones']};NB=len(names);NV=len(BV)
W=np.zeros((NV,NB));off=B['wOff']
for v in range(NV):W[v,B['wBone'][off[v]:off[v+1]]]+=B['wVal'][off[v]:off[v+1]]
W/=np.maximum(W.sum(1,keepdims=True),1e-9)
_tc={}
def tgt(p):
    if p in _tc:return _tc[p]
    d=np.zeros((NV,3));f=T+p+'.target'
    for l in open(f,encoding='utf-8'):
        if l[0] in'#\n\r':continue
        q=l.split()
        if len(q)==4:d[int(q[0])]=[float(x) for x in q[1:]]
    _tc[p]=d;return d
def rot(ax,a):
    ax=np.asarray(ax,float);ax/=np.linalg.norm(ax)+1e-12;K=np.array([[0,-ax[2],ax[1]],[ax[2],0,-ax[0]],[-ax[1],ax[0],0]]);return np.eye(3)+np.sin(a)*K+(1-np.cos(a))*K@K
def r2(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);ax=np.cross(a,b);return rot(ax,np.arctan2(np.linalg.norm(ax),a@b)) if np.linalg.norm(ax)>1e-8 else np.eye(3)
def about(R,p):m=np.eye(4);m[:3,:3]=R;m[:3,3]=p-R@p;return m
GR=['body','head','aL','eL','aR','eR','lL','kL','lR','kR']
G=np.zeros((NB,10))
for i,n in enumerate(names):
    s=n[-2:] if n[-2:] in('.L','.R') else '';b=n[:-2] if s else n;Lf='R' if s=='.L' else 'L' # +x is the game's aR
    if b=='neck01':G[i,0],G[i,1]=.8,.2
    elif b=='neck02':G[i,0],G[i,1]=.45,.55
    elif b=='neck03':G[i,0],G[i,1]=.15,.85
    elif b.startswith(('root','pelvis','spine','breast','clavicle','shoulder')):G[i,0]=1
    elif b.startswith('upperarm'):G[i,GR.index('a'+Lf)]=1
    elif b.startswith(('lowerarm','wrist','metacarpal','finger')):G[i,GR.index('e'+Lf)]=1
    elif b.startswith('upperleg'):G[i,GR.index('l'+Lf)]=1
    elif b.startswith(('lowerleg','foot','toe')):G[i,GR.index('k'+Lf)]=1
    else:G[i,1]=1
def J(V,n):return V[M['joints'][n]].mean(0)
bones={b['name']:b for b in M['bones']}
def poseT(V,curl,only=None):
    """global matrices: arms hang down, fingers curled by a fraction (0 relaxed, 1 fist)"""
    Tm={n:np.eye(4) for n in names};H=lambda n:J(V,bones[n]['head'])
    for s,sg in(('.L',1),('.R',-1)):
        c=curl[0 if s=='.R' else 1]
        S,E,Wr=H('upperarm01'+s),H('lowerarm01'+s),H('wrist'+s)
        Ru=r2(E-S,np.array([sg*.13,-1,-.02]));Mu=about(Ru,S);E2=Mu[:3,:3]@E+Mu[:3,3]
        Rf=r2(Ru@(Wr-E),np.array([sg*.05,-1,.2]))@Ru;Mf=np.eye(4);Mf[:3,:3]=Rf;Mf[:3,3]=E2-Rf@E
        for n in names:
            if not n.endswith(s):continue
            if n.startswith('upperarm'):Tm[n]=Mu
            elif n.startswith(('lowerarm','wrist','metacarpal')):Tm[n]=Mf
        # palm: the side the fingertips curl towards, in the rest pose of the base mesh
        a2,a5=H('finger2-1'+s),H('finger5-1'+s);fd=H('finger3-1'+s)-Wr;pn=np.cross(a5-a2,fd);pn/=np.linalg.norm(pn)
        if pn[1]>0:pn=-pn
        for f in range(1,6):
            P=Mf.copy();rel=[[12,8,8],[16,20,12],[20,24,14],[24,26,16],[26,26,16]][f-1];fist=[[22,32,40],[72,88,52],[76,90,54],[78,90,54],[78,88,52]][f-1]
            for j in range(1,4):
                n=f'finger{f}-{j}{s}';h=H(n);t=J(V,bones[n]['tail']);d=t-h;ax=np.cross(d,pn)
                if f==1:ax=np.cross(d,(a5+a2)/2+pn*.35-h)
                a=np.radians(rel[j-1]*(1-c)+fist[j-1]*c);P=P@about(rot(ax,a),h);Tm[n]=P
    return np.stack([Tm[n] for n in names])
def lbs(V,Wb,Tm):
    H=np.c_[V,np.ones(len(V))];MM=np.einsum('vb,bij->vij',Wb,Tm);return np.einsum('vij,vj->vi',MM,H)[:,:3]
PX={}
def prox(p):
    if p in PX:return PX[p]
    m,a=load(A+'proxies/'+p+'.pack');r=a['refs'].reshape(-1,3).astype(int);w=a['weights'].reshape(-1,3).astype(float);o=a['offsets'].reshape(-1,3).astype(float)
    sz=a['faceSizes'];fv=[];fu=[];k=0
    for s in sz:
        s=int(s) if s>2 else 3
        for t in range(1,s-1):fv.append([a['faceVerts'][k],a['faceVerts'][k+t],a['faceVerts'][k+t+1]]);fu.append([a['faceUVs'][k],a['faceUVs'][k+t],a['faceUVs'][k+t+1]])
        k+=s
    PX[p]=dict(m=m,r=r,w=w,o=o,fv=np.array(fv,int),fu=np.array(fu,int),uv=a['uvs'].reshape(-1,2),d=a['deleteVerts'].astype(int));return PX[p]
def fit(q,V):
    sc=np.ones(3)
    for i,(a,b,d) in enumerate(q['m'].get('scale') or []):sc[i]=abs(V[int(a),i]-V[int(b),i])/d
    return np.einsum('vk,vkj->vj',q['w'],V[q['r']])+q['o']*sc
def pW(q,X):return np.einsum('vk,vkb->vb',q['w'],X[q['r']])
# ---- identities
def ident(g,race,seed,extra,muscle='average',weight='average'):
    V=BV+tgt(f'macrodetails/universal-{g}-young-{muscle}muscle-{weight}weight')
    for r,w in race.items():V=V+w*tgt(f'macrodetails/{r}-{g}-young')
    for k,w in extra.items():
        if '/l-' in k:V=V+w*tgt(k)+w*tgt(k.replace('/l-','/r-'))
        else:V=V+w*tgt(k)
    return V
C,AF,AS='caucasian','african','asian'
ID=[('m',{C:1},{'chin/chin-width-incr':.5,'nose/nose-hump-incr':.5,'cheek/l-cheek-bones-incr':.5,'head/head-rectangular':.5},'hair_short02','average'),
('m',{AF:1},{'head/head-oval':.5,'chin/chin-prominent-incr':.4,'mouth/mouth-upperlip-volume-incr':.4},'hair_short04','max'),
('m',{AS:1},{'head/head-round':.4,'nose/nose-scale-depth-incr':.3},'hair_short02','average'),
('m',{C:.7,AS:.3},{'head/head-triangular':.4,'nose/nose-point-up':.4,'chin/chin-height-decr':.4,'eyes/l-eye-scale-incr':.3},'hair_short03','average'),
('m',{AF:.5,C:.5},{'head/head-square':.5,'nose/nose-width2-incr':.4,'chin/chin-jaw-drop-incr':.3},'hair_afro01','max'),
('m',{C:1},{'head/head-diamond':.5,'nose/nose-hump-decr':.4,'nose/nose-scale-vert-incr':.4,'cheek/l-cheek-inner-decr':.5,'chin/chin-prognathism-incr':.3},'hair_short04','average'),
('f',{C:1},{'head/head-oval':.6,'nose/nose-scale-horiz-decr':.4,'cheek/l-cheek-bones-incr':.4},'hair_long01','average'),
('f',{AF:1},{'head/head-oval':.4,'mouth/mouth-lowerlip-volume-incr':.4,'cheek/l-cheek-bones-incr':.5},'hair_braid01','average'),
('f',{AS:1},{'head/head-round':.3,'nose/nose-point-up':.3},'hair_bob02','average'),
('f',{C:.6,AS:.4},{'head/head-diamond':.4,'chin/chin-height-decr':.3,'eyes/l-eye-scale-incr':.25},'hair_ponytail01','average'),
('f',{AF:.45,C:.55},{'head/head-invertedtriangular':.4,'nose/nose-scale-depth-incr':.3},'hair_afro01','average'),
('f',{C:1},{'head/head-square':.35,'chin/chin-width-incr':.3,'nose/nose-hump-incr':.4,'mouth/mouth-scale-horiz-incr':.3},'hair_bob01','average')]
U='expression/units/caucasian/'
def mix(**k):return sum(w*tgt(U+n.replace('_','-')) for n,w in k.items())
def both(n,w):return {n.replace('*','left'):w,n.replace('*','right'):w}
EX=[mix(**both('eye_*_closure',1)),
 mix(mouth_open=.9),
 mix(**both('eyebrows_*_down',1),**both('eye_*_slit',.45),**both('nose_*_dilatation',.8),nose_compression=.5,mouth_compression=.7,mouth_depression=.3),
 mix(**both('eyebrows_*_inner_up',1),**both('eye_*_opened_up',1),mouth_retraction=.6,mouth_open=.28),
 mix(**both('eyebrows_*_down',.9),**both('eye_*_slit',1),mouth_upward_retraction=.9,mouth_retraction=.5,mouth_open=.3,**both('nose_*_elevation',.8),neck_platysma=.6),
 mix(mouth_corner_puller=.9,**both('eye_*_slit',.3),**both('eyebrows_*_up',.2))]
OUT='outfit_male_casualsuit05';SH='shoes_shoes02'
def b64(a):return base64.b64encode(a.tobytes()).decode()
def uvmesh(fv,fu):
    """split by uv: returns vertex ids, uv ids, triangles"""
    key={};vi=[];ui=[];tri=np.zeros_like(fv)
    for i in range(len(fv)):
        for k in range(3):
            t=(fv[i,k],fu[i,k])
            if t not in key:key[t]=len(vi);vi.append(t[0]);ui.append(t[1])
            tri[i,k]=key[t]
    return np.array(vi),np.array(ui),tri
def normals(V,fv):
    n=np.zeros_like(V);a,b,c=V[fv[:,0]],V[fv[:,1]],V[fv[:,2]];q=np.cross(b-a,c-a)
    for k in range(3):np.add.at(n,fv[:,k],q)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
GW=W@G
def top4(w):
    i=np.argsort(-w,1)[:,:4];v=np.take_along_axis(w,i,1);v/=np.maximum(v.sum(1,keepdims=True),1e-9);q=np.round(v*255).astype(int);q[:,0]+=255-q.sum(1);return i.astype('u1'),q.astype('u1')
# body faces to keep (head, neck, hands): everything the clothes do not cover
po,ps=prox(OUT),prox(SH);dele=np.zeros(NV,bool);dele[po['d']]=1;dele[ps['d']]=1
# the jacket opens on skin at the neck; below the collar the body stays hidden
keep=(FV.max(1)<13380)&~dele[FV].any(1)
# legs/feet are always inside trousers and shoes
arm=GW[:,[3,5]].sum(1);hd=GW[:,1];nk=W[:,[names.index(x) for x in('neck01','neck02','neck03','spine01')]].sum(1)
keep&=((arm[FV].mean(1)>.5)|((hd+nk)[FV].mean(1)>.35))
q=FV[keep];qu=FU[keep];sk_fv=np.r_[q[:,[0,1,2]],q[:,[0,2,3]]];sk_fu=np.r_[qu[:,[0,1,2]],qu[:,[0,2,3]]];ok=np.array([len(set(t))==3 for t in sk_fv]);sk_fv=sk_fv[ok];sk_fu=sk_fu[ok]
import htex
BUO=BU;BU=htex.remap(BU)
if __name__=='__main__':
    D={'gr':GR,'id':[],'parts':{}}
    partdef={'skin':None,'cloth':po,'shoe':ps,'eye':prox('eyes_low-poly'),'lash':prox('eyelashes_eyelashes01'),'brow':prox('eyebrows_eyebrow001')}
    for h in sorted({i[3] for i in ID}):partdef[h]=prox(h)
    MS={}
    for n,p in partdef.items():
        fv,fu,uv=(sk_fv,sk_fu,BU) if p is None else (p['fv'],p['fu'],p['uv'])
        vi,ui,tri=uvmesh(fv,fu);w=GW if p is None else pW(p,GW)
        if n.startswith('hair') or n in('eye','lash','brow'):w=np.zeros_like(w);w[:,1]=1
        if n.startswith('hair'): # long hair follows the shoulders at its tips
            pass
        si,sw=top4(np.maximum(w,0)[vi]);MS[n]=(p,fv,vi)
        D['parts'][n]={'n':len(vi),'uv':b64(np.round(np.clip(uv[ui],0,1)*65535).astype('<u2')),'i':b64(tri.astype('<u2')),'si':b64(si),'sw':b64(sw)};print(n,len(vi),len(tri))
    for k,(g,race,ex,hair,mus) in enumerate(ID):
        gg={'m':'male','f':'female'}[g];V=ident(gg,race,k,ex,mus);rt=poseT(V,(0,0));P=lbs(V,W,rt)
        R={};allp={}
        for n,(p,fv,vi) in MS.items():
            if n.startswith('hair') and n!=hair:continue
            X=P if p is None else lbs(fit(p,V),np.maximum(pW(p,W),0)/np.maximum(np.maximum(pW(p,W),0).sum(1,keepdims=True),1e-9),rt)
            allp[n]=(X,fv,vi)
        y0=allp['shoe'][0][:,1].min();z0=(J(V,bones['upperleg01.L']['head'])[2]);sc=.1
        hgt=(allp['skin'][0][allp['skin'][2],1].max()-y0)*sc;fs=(1.80 if g=='m' else 1.70)/hgt*sc
        F=lambda X:(X-np.array([0,y0,z0]))*fs
        H=lambda n:F(lbs(V,np.eye(NV,1),rt[:1])[:0]) if 0 else None
        def jt(n,which='head',bone=None):
            p=J(V,bones[n][which]);m=rt[names.index(bone or n)];return F((m[:3,:3]@p+m[:3,3])[None])[0]
        piv={'head':jt('neck02'),'aL':jt('upperarm01.R'),'eL':jt('lowerarm01.R'),'aR':jt('upperarm01.L'),'eR':jt('lowerarm01.L'),'lL':jt('upperleg01.R'),'kL':jt('lowerleg01.R'),'lR':jt('upperleg01.L'),'kR':jt('lowerleg01.L'),'wL':jt('wrist.R'),'wR':jt('wrist.L'),'tL':jt('finger3-2.R'),'tR':jt('finger3-2.L'),'eye':(jt('eye.L')+jt('eye.R'))/2}
        I={'g':g,'hair':hair,'piv':{a:[round(float(c),4) for c in b] for a,b in piv.items()},'p':{}}
        for n,(X,fv,vi) in allp.items():
            Y=F(X);N=normals(Y,fv)[vi];Y=Y[vi];mn,mx=Y.min(0),Y.max(0);I['p'][n]={'mn':[round(float(c),4) for c in mn],'mx':[round(float(c),4) for c in mx],'v':b64(np.round((Y-mn)/(mx-mn)*65535).astype('<u2')),'o':b64(np.round(N*127).astype('i1'))}
        D['id'].append(I);print(k,g,hair,'h',round(hgt,3),I['piv'])
        if k in(0,6): # morph deltas (from the first man / the first woman, shared by all of that sex)
            mo={}
            for n in('skin','eye','lash','brow'):
                p,fv,vi=MS[n];L=[]
                for e in EX:
                    d=(e if p is None else np.einsum('vk,vkj->vj',p['w'],e[p['r']]))*fs;L.append(d[vi])
                if n=='skin':
                    for c in((1,0),(0,1)):L.append((lbs(V,W,poseT(V,c))-P)[vi]*fs)
                O=[]
                for d in L:
                    ix=np.where(np.abs(d).max(1)>2e-4)[0];s=max(float(np.abs(d).max()),1e-6);O.append({'s':round(s,5),'ix':b64(ix.astype('<u2')),'d':b64(np.round(d[ix]/s*32767).astype('<i2'))})
                mo[n]=O
            D.setdefault('mo',{})[g]=mo
    s=json.dumps(D,separators=(',',':'));open('/tmp/hg/human.json','w').write(s);print('MB',len(s)/1e6)
