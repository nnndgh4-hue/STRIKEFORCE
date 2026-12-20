import json,numpy as np,base64,cv2,re,io
from PIL import Image
from htex import webp
b64=lambda a:base64.b64encode(a.tobytes()).decode()
def q(p,n,u,i,ao,uvr=8.):
    p=np.asarray(p,np.float32);mn=p.min(0);mx=p.max(0)
    return dict(n=len(p),mn=[round(float(x),4) for x in mn],mx=[round(float(x),4) for x in mx],p=b64(np.round((p-mn)/(mx-mn)*65535).astype('<u2')),o=b64(np.round(np.asarray(n)*127).clip(-127,127).astype('i1')),u=b64(np.round(np.asarray(u)*4096).clip(-32767,32767).astype('<i2')),a=b64((np.asarray(ao)*255).clip(0,255).astype('u1')),i=b64(np.asarray(i).astype('<u2')))
def compact(p,n,u,i):
    i=np.asarray(i).reshape(-1);k,inv=np.unique(i,return_inverse=True);return p[k],n[k],u[k],inv
def noise(p,f,seed):
    r=np.random.default_rng(seed);o=0
    for k in range(5):
        d=r.normal(size=(6,3));ph=r.uniform(0,6.28,6);o=o+sum(np.sin(p@(d[j]*f)+ph[j]) for j in range(6))/6*.55**k;f*=1.95
    return o
def ico(n):
    t=(1+5**.5)/2;v=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];f=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]]
    v=[np.array(x)/np.linalg.norm(x) for x in v]
    for _ in range(n):
        c={};g=[]
        def m(a,b):
            k=(min(a,b),max(a,b))
            if k not in c:x=v[a]+v[b];v.append(x/np.linalg.norm(x));c[k]=len(v)-1
            return c[k]
        for a,b,d in f:
            x,y,z=m(a,b),m(b,d),m(d,a);g+=[[a,x,z],[b,y,x],[d,z,y],[x,y,z]]
        f=g
    return np.array(v),np.array(f)
R=json.load(open('/tmp/hg/trees_raw.json'));T={}
rng=np.random.default_rng(5)
for name,t in R.items():
    bp,bn,bu=[np.array(t['b'][k],float).reshape(-1,d) for k,d in(('p',3),('n',3),('u',2))];bi=np.array(t['b']['i']).reshape(-1,3)
    lp,ln,lu=[np.array(t['l'][k],float).reshape(-1,d) for k,d in(('p',3),('n',3),('u',2))];li=np.array(t['l']['i'],int).reshape(-1,3)
    bush=name.startswith('Bush');allp=np.r_[bp,lp] if len(lp) else bp
    h=allp[:,1].max()-min(0,allp[:,1].min());s=t['H']/h
    if bush:
        # leaves only: pick whole cards (4 verts each), tidy into a low dense mound
        nq=len(lp)//4;k=rng.permutation(nq)[:300];vi=(k[:,None]*4+np.arange(4)).ravel();m={int(a):j for j,a in enumerate(vi)};keep=np.isin(li[:,0],vi);li=np.vectorize(lambda x:m[int(x)])(li[keep]);lp,ln,lu=lp[vi],ln[vi],lu[vi]
        lp=lp*s;c=lp.reshape(-1,4,3).mean(1);c2=c.copy();r=np.hypot(c[:,0],c[:,2]);R0=np.percentile(r,92);f=np.minimum(1,.42/ max(R0,1e-6));c2[:,[0,2]]*=f*1.0;c2[:,[0,2]]*=.36/np.percentile(np.hypot(c2[:,0],c2[:,2]),92);dd=np.hypot(c2[:,0],c2[:,2])/.4;rk=np.argsort(np.argsort(c2[:,1]))/len(c2);c2[:,1]=.05+.4*np.sqrt(np.clip(1-dd**2*.9,.06,1))*(.45+.55*rk);off=(lp.reshape(-1,4,3)-c[:,None]);sz=np.abs(off).max();off*=.15/sz;lp=(c2[:,None]+off).reshape(-1,3);lp[:,1]-=.02
        bp=np.zeros((0,3))
    else:
        bp*=s;lp=lp*s if len(lp) else lp
        rb=np.hypot(bp[:9,0],bp[:9,2]).mean();k=(.19 if t['bark']!='birch' else .13)/rb
        # trunk thickness that suits the collision circles, with a root flare
        ax=bp[:,[0,2]];H=t['H'];d=np.hypot(ax[:,0],ax[:,1]);tr=d<rb*2.2
        fl=1+.75*np.exp(-bp[:,1]/(.035*H));w=np.where(tr,k*fl,1.);w=np.where(tr,1+(w-1)*np.clip(1-(bp[:,1]/(H*.75)),0,1),1);bp[:,0]*=w;bp[:,2]*=w
        bp[bp[:,1]<.02*H,1]-=.06*H
    e={'bark':t['bark'],'leaf':t['leaf'],'H':t['H']}
    if len(lp):
        ce=np.array([lp[:,0].mean(),np.percentile(lp[:,1],40),lp[:,2].mean()]);v=lp-ce;ext=np.percentile(np.abs(v),96,0)+1e-6;rr=np.linalg.norm(v/ext,axis=1);nn=v/ext**1.2;nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9;nn=nn*.75+np.array([0,.45,0]);nn/=np.linalg.norm(nn,axis=1,keepdims=True)
        ht=(lp[:,1]-lp[:,1].min())/(np.ptp(lp[:,1]));ao=np.clip(.34+.5*np.clip(rr,0,1)**1.6+.22*ht,0,1)
        e['l']=q(lp,nn,lu,li,ao)
    if bush:
        al=np.array(Image.open(f"/tmp/assets/ez/package/src/lib/assets/leaves/{t['leaf']}_color.png").convert('RGBA'))[...,3];er=cv2.erode((al>240).astype('u1'),np.ones((9,9),'u1'));ys,xs=np.where(er>0);k=len(ys)//2;cu=[xs[k]/al.shape[1],1-ys[k]/al.shape[0]]
        cv,cf=ico(2);nz=noise(cv,2.6,3);cp=cv*np.array([.225,.27,.225])*(1+.2*nz[:,None]);cp[:,1]=np.maximum(cp[:,1]+.06,-.06);kk=170;ga=np.arange(kk)*2.39996;gy=1-(np.arange(kk)+.5)/kk*1.15;gr=np.sqrt(np.clip(1-gy**2,0,1));dirs=np.c_[np.cos(ga)*gr,gy,np.sin(ga)*gr];base=dirs*np.array([.25,.3,.25])+np.array([0,.06,0]);tg=np.cross(dirs,rng.normal(size=(kk,3)));tg/=np.linalg.norm(tg,axis=1,keepdims=True);bt=np.cross(dirs,tg);h_=.085;card=np.stack([base+(-tg-bt)*h_,base+(tg-bt)*h_,base+(tg+bt)*h_+dirs*.03,base+(-tg+bt)*h_+dirs*.03],1).reshape(-1,3);b1=len(lp);lp=np.r_[lp,card];nn=np.r_[nn,np.repeat(dirs*.8+np.array([0,.3,0]),4,0)];lu=np.r_[lu,np.tile([[.15,.12],[.85,.12],[.85,.82],[.15,.82]],(kk,1))];ao=np.r_[ao,np.repeat(.30+.18*np.clip(gy,0,1),4)];ci=np.arange(kk)[:,None]*4+b1;li=np.r_[li,np.c_[ci,ci+1,ci+2],np.c_[ci,ci+2,ci+3]]
        b0=len(lp);lp=np.r_[lp,cp];nn=np.r_[nn,cv*.8+np.array([0,.3,0])];lu=np.r_[lu,np.tile(cu,(len(cp),1))];ao=np.r_[ao,.13+.14*np.clip(cv[:,1]+.4*nz,0,1)];li=np.r_[li,cf+b0];e['l']=q(lp,nn/np.linalg.norm(nn,axis=1,keepdims=True),lu,li,ao)
    if len(bp):
        a=np.clip(.55+.45*np.minimum(1,np.hypot(bp[:,0],bp[:,2])/(t['H']*.2)+.45),0,1)
        p,n,u,i=compact(np.c_[bp,a],bn,bu,bi);e['b']=q(p[:,:3],n,u*np.array([1,1.]),i,p[:,3])
    if not bush:
        # middle distance: a real 3D tree with far fewer, larger leaf cards
        raw=np.array(t['b']['p'],float).reshape(-1,3)*s
        Hh=t['H'];nt=0
        seg=t['seg'];ns=t['sec'];pb=bp[:(ns+1)*(seg+1)];ub=bu[:(ns+1)*(seg+1)]
        # trunk: first branch of the generator, every ring, 4 sides
        sel=[0,seg//4,seg//2,(3*seg)//4,seg];rings=[k for k in range(0,ns+1,2)]+([ns] if ns%2 else [])
        tp=np.array([pb[k*(seg+1)+q_] for k in rings for q_ in sel]);tu=np.array([[j/4.,k*1.0] for k in rings for j in range(5)]);ti=[]
        for k in range(len(rings)-1):
            for j in range(4):a_=k*5+j;ti+=[[a_,a_+5,a_+1],[a_+1,a_+5,a_+6]]
        c_=np.array([tp[k*5:k*5+4].mean(0) for k in range(len(rings))]).repeat(5,0);tn=tp-c_;tn/=np.linalg.norm(tn,axis=1,keepdims=True)+1e-9
        # a few main boughs as thin 3-sided spikes
        e['mb']=q(tp,tn,tu,ti,np.full(len(tp),.8))
        if len(lp):
            nq=len(lp)//4;r_=np.random.default_rng(9);cc=lp.reshape(-1,4,3);ctr=cc.mean(1);want=118 if t['bark']=='pine' else 130
            # farthest-point style pick so the crown keeps its shape
            pk=[int(np.argmax(ctr[:,1]))];dd_=np.linalg.norm(ctr-ctr[pk[0]],axis=1)
            for _ in range(want-1):k=int(np.argmax(dd_*(.75+.25*r_.random(nq))));pk.append(k);dd_=np.minimum(dd_,np.linalg.norm(ctr-ctr[k],axis=1))
            pk=np.array(pk);g_=ctr[pk][:,None]*1.0+(cc[pk]-ctr[pk][:,None])*(1.95 if t['bark']=='pine' else 2.05);g_[...,:]+=(ce-ctr[pk])[:,None]*.07;vi=(pk[:,None]*4+np.arange(4)).ravel();qi=np.arange(want)[:,None]*4;e['ml']=q(g_.reshape(-1,3),nn[vi],lu[vi],np.r_[np.c_[qi,qi+1,qi+2],np.c_[qi,qi+2,qi+3]],np.clip(ao[vi]*.97,0,1))
    if len(lp) and not bush:
        im_=np.array(Image.open(f"/tmp/assets/ez/package/src/lib/assets/leaves/{t['leaf']}_color.png").convert('RGBA'));er=cv2.erode((im_[...,3]>240).astype('u1'),np.ones((9,9),'u1'));ys,xs=np.where(er>0);k=len(ys)//2;y_,x_=ys[k],xs[k];px=im_[y_-4:y_+5,x_-4:x_+5,:3].reshape(-1,3).mean(0)
        if t['leaf']=='aspen':px=px*np.array([.62,.92,.75])+np.array([0,0,10])
        e['cu']=[round(x_/im_.shape[1],4),round(1-y_/im_.shape[0],4)];e['cl']=[round(float(v),4) for v in (px/255)**2.2]
    T[name]=e;print(name,{k:(e[k]['n'],len(e[k]['i'])) for k in('b','l') if k in e})
# ---- rocks: cut planes + noise, same sizes as before so climbing still works
src=open('/tmp/hg/hga.js',encoding='utf-8').read();V,F=ico(4);RK={}
for j,name in enumerate(['Rock_3_A','Rock_3_F','Rock_1_A','Rock_2_A','Rock_1_K']):
    m=re.search(r'"%s":(\{.*?\})'%name,src) or re.search(name+r':(\{.*?\})',src);d=m.group(1);g=lambda k:[float(x) for x in re.search(r'"?%s"?:\[([^\]]*)\]'%k,d).group(1).split(',')];mn,mx=np.array(g('mn')),np.array(g('mx'));r=np.random.default_rng(40+j);P=V.copy();rad=np.ones(len(P))
    for _ in range(15):
        n=r.normal(size=3);n[1]*=.8;n/=np.linalg.norm(n);dd=r.uniform(.58,.9);c=P@n;rad=np.minimum(rad,np.where(c>1e-3,dd/np.maximum(c,1e-3),9))
    P=P*rad[:,None];P*=(1+.055*noise(P,2.1,j)[:,None]);nm_=P/np.linalg.norm(P,axis=1,keepdims=True);cr_=noise(P,3.1,j+20);P-=nm_*(.085*np.exp(-np.abs(cr_)/.06))[:,None];led=np.sin(P[:,1]*17+noise(P,1.3,j+9)*2.2);P*=1+(.028*np.tanh(led*3.2)*(1-np.abs(nm_[:,1])))[:,None];P+=nm_*(.018*noise(P,9.,j+31))[:,None]
    P[:,1]=np.maximum(P[:,1],np.percentile(P[:,1],14) if name!='Rock_1_K' else -9)
    P=(P-P.min(0))/np.ptp(P,0)*(mx-mn)+mn;N=np.zeros_like(P);a,b,c=P[F[:,0]],P[F[:,1]],P[F[:,2]];x=np.cross(b-a,c-a)
    for k in range(3):np.add.at(N,F[:,k],x)
    N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9;uv=np.zeros((len(P),2))
    RK[name]=dict(n=len(P),mn=[float(x) for x in mn],mx=[float(x) for x in mx],p=b64(np.round((P-mn)/(mx-mn)*65535).clip(0,65535).astype('<u2')),u=b64(uv.astype('<u2')),o=b64(np.round(N*127).astype('i1')),i=b64(F.astype('<u2')),il=b64(ico(2)[1].astype('<u2')));print(name,mn,mx,len(P))
L='/tmp/assets/ez/package/src/lib/assets/';X={}
for n in('oak','pine','birch'):
    X['bark_'+n]=webp(cv2.resize(cv2.imread(L+f'bark/{n}_color_1k.jpg'),(512,512),interpolation=cv2.INTER_AREA),74);X['barkn_'+n]=webp(cv2.resize(cv2.imread(L+f'bark/{n}_normal_1k.jpg'),(512,512),interpolation=cv2.INTER_AREA),66)
for n in('oak','pine','ash','aspen'):
    im=np.array(Image.open(L+f'leaves/{n}_color.png').convert('RGBA').resize((512,512),Image.LANCZOS));a=im[...,3].astype(np.float32);c=im[...,:3].astype(np.float32)
    if n=='aspen':c=np.dstack([c[...,0]*.62,c[...,1]*.92,c[...,2]*.75+10])
    # spread leaf colour under the transparent edge so there is no halo
    w=(a>90).astype(np.float32);b=cv2.GaussianBlur(c*w[...,None],(0,0),8)/np.maximum(cv2.GaussianBlur(w,(0,0),8)[...,None],1e-4);mean=(c*w[...,None]).sum((0,1))/w.sum();b=np.where(cv2.GaussianBlur(w,(0,0),8)[...,None]>.004,b,mean);c=np.where(w[...,None]>0,c,b)
    X['leaf_'+n]=webp(np.dstack([c[...,2],c[...,1],c[...,0],a]).clip(0,255).astype('u1'),74)
X.update(json.load(open('/tmp/hg/wtex.json')));json.dump({'t':T,'r':RK,'tx':X},open('/tmp/hg/world.json','w'));print({k:len(v)//1024 for k,v in X.items()},'MB',(sum(map(len,X.values()))+len(json.dumps([T,RK])))/1e6)
