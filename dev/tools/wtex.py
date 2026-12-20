import numpy as np,cv2,json
from PIL import Image
from htex import webp
rng=np.random.default_rng(11);N=1024
def fn(n,beta,seed,ax=1.,ay=1.,lo=0):
    r=np.random.default_rng(seed);f=np.fft.fftfreq(n)*n;X,Y=np.meshgrid(f*ax,f*ay);k=np.hypot(X,Y);k[0,0]=1;a=k**(-beta/2);a[k<lo]=0;a[0,0]=0
    z=np.fft.ifft2(a*np.exp(2j*np.pi*r.random((n,n)))).real;return ((z-z.mean())/z.std()).astype(np.float32)
def wrapblur(a,s):p=int(s*4)+2;return cv2.GaussianBlur(cv2.copyMakeBorder(a,p,p,p,p,cv2.BORDER_WRAP),(0,0),s)[p:-p,p:-p]
def voro(n,k,seed,jit=None):
    r=np.random.default_rng(seed);p=r.random((k,2))*n;from scipy.spatial import cKDTree
    q=np.concatenate([p+np.array([i,j])*n for i in(-1,0,1) for j in(-1,0,1)]);yy,xx=np.mgrid[0:n,0:n].astype(float)
    if jit is not None:xx=xx+jit[0];yy=yy+jit[1]
    d,i=cKDTree(q).query(np.c_[xx.ravel(),yy.ravel()],k=2);return d[:,0].reshape(n,n),d[:,1].reshape(n,n),(i[:,0]%k).reshape(n,n)
mixc=lambda a,b,t:np.asarray(a,np.float32)*(1-t[...,None])+np.asarray(b,np.float32)*t[...,None]
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)).astype(np.float32)
def shade(h,s):gx=np.roll(h,-1,1)-np.roll(h,1,1);gy=np.roll(h,-1,0)-np.roll(h,1,0);return np.clip(1+(-gx-gy)*s,.35,1.7)
X={}
def put(k,rgb,q=78,size=None):
    a=np.clip(rgb,0,255).astype('u1');a=a if size is None else cv2.resize(a,(size,size),interpolation=cv2.INTER_AREA);X[k]=webp(a[...,::-1] if a.ndim==3 else a,q);cv2.imwrite('/tmp/hg/tx_'+k+'.png',a[...,::-1] if a.ndim==3 else a)
# --- rock: layered, fractured, speckled stone with lichen
j=(fn(N,3.2,1)*16,fn(N,3.2,2)*16);d1,d2,ci=voro(N,38,3,j);e1=d2-d1;d3,d4,c2=voro(N,420,4,(j[0]*.6,j[1]*.6));e2=d4-d3
big=fn(N,2.6,5);med=fn(N,2.0,6);fine=fn(N,1.2,7,lo=20);st=fn(N,2.4,8,.22,1.5);cell=np.random.default_rng(5).normal(0,1,38)[ci]
h=.42*big+.5*st+.35*med+.16*fine+.16*cell-1.1*np.exp(-e1/2.6)-.55*np.exp(-e2/1.7)*ss(-.2,1,med);h=(h-h.mean())/h.std()
c=mixc([96,92,86],[150,143,131],ss(-1.8,1.8,big+.6*cell));c=mixc(c,[116,98,78],ss(.5,2,st)*.55);c*=(1+.055*fine[...,None]);c*=np.clip(shade(h,.34),.55,1.6)[...,None];c*=(1-.62*np.exp(-e1/2.2))[...,None]
li=ss(1.0,1.5,fn(N,2.1,9)+.35*fine);c=mixc(c,[158,160,128],li*.6);c=mixc(c,[168,122,58],ss(1.75,2.1,fn(N,2.2,10)+.3*fine)*.6);put('g_rock',c,80)
put('g_rockh',128+h*42,72,512)
# --- soil with pebbles and roots
d1,d2,ci=voro(N,900,21);r=np.random.default_rng(22);sz=r.uniform(3,15,900)*(r.random(900)<.42);s=sz[ci];pb=np.clip(1-(d1/np.maximum(s,.1))**2,0,1)*(s>0);ph=np.sqrt(pb)
n1=fn(N,2.1,23);n2=fn(N,1.1,24,lo=12);sh=.5*n1+.34*n2+ph*2.2;base=mixc([72,52,36],[112,86,60],ss(-2,2,n1+.5*n2))
pc=np.array([[128,118,104],[104,92,80],[146,134,116],[92,84,78]],np.float32)[r.integers(0,4,900)][ci]*(.8+.25*ph[...,None]);soil=np.where((pb>.02)[...,None],pc,base);soil*=shade(sh,.2)[...,None];soil*=(1-.4*np.exp(-np.abs(d1-s)/1.6)*(s>0))[...,None]
put('g_soil',soil,78)
# --- turf: thousands of blades over soil
def blades(img,n,cols,L,seed,w=(1,3)):
    r=np.random.default_rng(seed);P=160;im=cv2.copyMakeBorder(img.astype('u1'),P,P,P,P,cv2.BORDER_WRAP);x=r.random(n)*N;y=r.random(n)*N;a=r.random(n)*6.283;l=r.uniform(*L,n);cv_=r.normal(0,.5,n);ci=r.integers(0,len(cols),n);br=np.linspace(.42,1.15,n)+r.normal(0,.1,n);ww=r.integers(w[0],w[1]+1,n)
    for k in range(n):
        t=np.linspace(0,1,5);ang=a[k]+cv_[k]*t;px=x[k]+np.cumsum(np.cos(ang))*l[k]/5;py=y[k]+np.cumsum(np.sin(ang))*l[k]/5;col=np.array(cols[ci[k]])*br[k]
        for ox in((0,N) if x[k]<P else (0,-N) if x[k]>N-P else (0,)):
            for oy in((0,N) if y[k]<P else (0,-N) if y[k]>N-P else (0,)):
                pts=(np.c_[px+ox+P,py+oy+P]*16).astype(np.int32)
                cv2.polylines(im,[pts],False,tuple(float(v) for v in np.clip(col,0,255)),int(ww[k]),cv2.LINE_AA,4)
    return im[P:-P,P:-P].astype(np.float32)
turf=blades(soil*.6,26000,[[74,92,36],[92,108,44],[62,82,32],[112,118,56],[134,124,70],[84,100,48]],(26,64),31)
put('g_turf',turf*(1+.07*fn(N,2.4,33)[...,None]),76)
# --- forest floor: real leaf photos, browned, scattered over soil
L='/tmp/assets/ez/package/src/lib/assets/leaves/';sp=[]
for nme in('oak','aspen','ash'):
    im=np.array(Image.open(L+nme+'_color.png').convert('RGBA'))
    lab,num=cv2.connectedComponents((im[...,3]>120).astype('u1'))[::-1];r=np.random.default_rng(41)
    for _ in range(26): # cut single leaves out of the branch photo
        ys,xs=np.where(im[...,3]>200);q=r.integers(0,len(ys));R_=r.integers(58,92);y0,x0=ys[q],xs[q]
        if y0<R_ or x0<R_ or y0>1023-R_ or x0>1023-R_:continue
        cr=im[y0-R_:y0+R_,x0-R_:x0+R_].copy();yy,xx=np.mgrid[-1:1:2j*R_ if 0 else complex(0,2*R_),-1:1:complex(0,2*R_)];cr[...,3]=(cr[...,3]*(np.hypot(xx*1.5,yy)<.95)).astype('u1')
        if (cr[...,3]>200).mean()>.3:sp.append(cr)
print('leaf sprites',len(sp))
def scatter(img,n,seed,size,cols):
    r=np.random.default_rng(seed);P=80;im=cv2.copyMakeBorder(img.astype(np.float32),P,P,P,P,cv2.BORDER_WRAP)
    for k in range(n):
        s=sp[r.integers(0,len(sp))];z=r.uniform(*size);M=cv2.getRotationMatrix2D((s.shape[1]/2,s.shape[0]/2),r.uniform(0,360),z/s.shape[0]);w=int(z*1.4);M[:,2]+=w/2-np.array([s.shape[1],s.shape[0]])/2;t=cv2.warpAffine(s,M,(w,w),flags=cv2.INTER_AREA).astype(np.float32)
        g=t[...,:3].mean(2,keepdims=True)/110;c=np.array(cols[r.integers(0,len(cols))],np.float32)*(.35+.75*g)*r.uniform(.55,1.15)*(.55+.45*k/n);a=t[...,3:]/255;sd=cv2.GaussianBlur(a[...,0],(0,0),2.2)[...,None]*.5
        x,y=r.integers(0,N,2)
        for ox in(0,N,-N):
            for oy in(0,N,-N):
                X0,Y0=x+ox+P-w//2,y+oy+P-w//2
                if X0<0 or Y0<0 or X0+w>N+2*P or Y0+w>N+2*P:continue
                V=im[Y0:Y0+w,X0:X0+w];V*=1-np.roll(sd,(2,2),(0,1));V[:]=V*(1-a)+c*a
    return im[P:-P,P:-P]
lit=scatter(soil*.62,2600,43,(34,66),[[132,92,52],[112,76,44],[150,112,66],[96,68,44],[146,98,44],[120,104,62]]);put('g_leaf',lit,76)
# --- building materials
n=512
def woodgrain(seed,W,H):
    r=np.random.default_rng(seed);g=fn(n,2.3,seed,.05,1.).T[:H,:W].copy() if 0 else fn(n,2.2,seed,1.,14.)[:H,:W];f=fn(n,1.5,seed+1,1.,22.)[:H,:W];return g,f
pl=np.zeros((n,n,3),np.float32);plh=np.zeros((n,n),np.float32);r=np.random.default_rng(51);x=0
for k,wd in enumerate([86,74,92,80,88,92]):
    g,f=woodgrain(60+k*3,n,n);g=np.roll(g,r.integers(0,n),1)[:,:wd];f=f[:,:wd];t=ss(-2,2,g+.5*f);b=mixc([78,62,47],[138,114,88],t)*r.uniform(.78,1.12);e=np.minimum(np.arange(wd),np.arange(wd)[::-1]).astype(np.float32);ed=np.exp(-e/2.)[None,:];b=b*(1-.75*ed[...,None]);
    for q in range(r.integers(1,4)):
        kx,ky=r.integers(14,wd-14),r.integers(20,n-20);yy,xx=np.mgrid[0:n,0:wd];dd=np.hypot(xx-kx,(yy-ky)*.55);b=b*(1-.62*np.exp(-(dd/6)**2))[...,None]*(1-.14*np.cos(dd*.9)*np.exp(-dd/16))[...,None]
    pl[:,x:x+wd]=b;x+=wd
put('b_plank',pl,76)
# brick with soot
bw,bh=64,26;yy,xx=np.mgrid[0:n,0:n];row=yy*20//n;rh=n/20;cx=(xx+(row%2)*32)//64%8;u=((xx+(row%2)*32)%64)/64;v=(yy%rh)/rh;r=np.random.default_rng(71);tone=r.uniform(.7,1.15,(20,8))[row,cx];m=ss(0,.05,u)*ss(1,.95,u)*ss(0,.13,v)*ss(1,.87,v);no=fn(n,1.6,72);br=mixc([112,104,96],[128,70,52],m)*(np.where(m>.5,tone,1))[...,None]*(1+.09*no[...,None]);br*=shade(m*1.6+no*.12,.35)[...,None];br*=(1-.35*ss(0,2,fn(n,2.6,73,1.4,.4)))[...,None];put('b_brick',br,76)
# corrugated rusty sheet
cg=np.sin(xx/n*2*np.pi*24);ru=ss(.1,1.5,fn(n,2.2,81,.5,2.4)+.25*fn(n,1.2,82));mt=mixc([124,130,132],[118,66,38],ru)*(1+.2*cg)[...,None]*(1+.06*fn(n,1.2,83))[...,None];seam=np.exp(-np.abs((yy%256)-128)/2.);mt*=(1-.5*seam)[...,None];put('b_sheet',mt,76)
# marble
w1=fn(n,2.6,91);mb=mixc([232,229,221],[198,196,192],ss(-1.6,1.8,w1));vn=np.abs(np.sin(fn(n,3.3,92)*2.6+fn(n,2.6,93)*.35));mb=mixc(mb,[150,148,146],np.exp(-vn/.05)*.7);vn2=np.abs(np.sin(fn(n,3.1,94)*4.2+.4*fn(n,2.6,95)));mb=mixc(mb,[176,166,148],np.exp(-vn2/.03)*.35);put('b_marble',mb,80)
# hammered metal height + grime
d1,d2,ci=voro(n,330,101);hm=np.clip(d1/17,0,1)**1.6;gr=ss(.4,2.2,fn(n,2.2,102)+.3*fn(n,1.,103));put('b_hamm',np.dstack([hm*200+25,255-gr*200,128+30*fn(n,1.3,104)]),80)
for k,v in X.items():print(k,len(v)//1024,'KB')
json.dump(X,open('/tmp/hg/wtex.json','w'));print(sum(map(len,X.values()))/1e6,'MB')
L_=['g_rock','g_soil','g_turf','g_leaf','b_plank','b_brick','b_sheet','b_marble'];o=Image.new('RGB',(1640,820))
for i,k in enumerate(L_):o.paste(Image.open(f'/tmp/hg/tx_{k}.png').convert('RGB').resize((410,410),Image.LANCZOS),((i%4)*410,(i//4)*410))
o.save('/tmp/hg/tx_all.jpg')
