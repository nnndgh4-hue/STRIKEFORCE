import numpy as np,cv2,base64,json,io
from PIL import Image
A='/tmp/assets/a3/package/assets/textures/'
# source rects in uv (u0,v0,u1,v1) -> destination pixel (x,y,scale) in a 1024 atlas, y down
R=[((.638,.146,.998,.822),(0,8)),((.358,.009,.557,.200),(536,8)),((.567,.009,.766,.200),(536,300)),((.245,.820,.516,.977),(536,600)),((.754,.008,.928,.140),(536,836)),((.005,.540,.156,.640),(800,836)),((.006,.794,.028,.860),(830,8)),((.734,.794,.756,.860),(880,8))]
S=1430;SC=.70 # px of a 2048 source kept
def dst(r):
    (u0,v0,u1,v1),(x,y)=r;k=2048*SC;return x,y,(u1-u0)*k,(v1-v0)*k
def remap(uv):
    o=np.zeros_like(uv,float);done=np.zeros(len(uv),bool)
    for r in R:
        (u0,v0,u1,v1),_=r;x,y,w,h=dst(r);m=(~done)&(uv[:,0]>=u0)&(uv[:,0]<=u1)&(uv[:,1]>=v0)&(uv[:,1]<=v1)
        o[m,0]=(x+(uv[m,0]-u0)/(u1-u0)*w)/1024;o[m,1]=1-(y+(v1-uv[m,1])/(v1-v0)*h)/1024;done|=m
    print('unmapped',(~done).sum());return o
def atlas(im):
    o=np.zeros((1024,1024,3),np.uint8);o[:]=im[int(2048*.25),1100]
    for r in R:
        (u0,v0,u1,v1),_=r;x,y,w,h=dst(r);c=im[int((1-v1)*2048):int((1-v0)*2048),int(u0*2048):int(u1*2048)];w,h=int(round(w)),int(round(h));c=cv2.resize(c,(w,h),interpolation=cv2.INTER_AREA);c=c[:1024-y,:1024-x];o[y:y+c.shape[0],x:x+c.shape[1]]=c
    return o
def webp(a,q=80):
    if a.ndim==3:a=a[...,[2,1,0]+([3] if a.shape[2]==4 else [])]
    b=io.BytesIO();Image.fromarray(a).save(b,'WEBP',quality=q,method=6,exact=False);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
if __name__=='__main__':
    X={}
    for s in['young_caucasian_male','young_caucasian_male2','young_african_male','young_asian_male','young_caucasian_female','young_caucasian_female2','young_african_female','young_asian_female','middleage_caucasian_male']:
        a=atlas(cv2.imread(A+'skin_'+s+'.jpg'));X['sk_'+s]=webp(a,78)
        if s=='young_caucasian_male':cv2.imwrite('/tmp/hg/atl.jpg',a)
    g=atlas(cv2.imread(A+'skin_middleage_caucasian_male.jpg')).mean(2).astype(np.float32);hp=g-cv2.GaussianBlur(g,(0,0),7);X['skbump']=webp(np.clip(128+hp*2.2,0,255).astype('u1'),70)
    # clothes: R = cloth shading, G = which part (jacket 255, shirt 128, trousers 0)
    c=cv2.resize(cv2.imread(A+'outfit_male_casualsuit05.jpg'),(1024,1024),interpolation=cv2.INTER_AREA).astype(np.float32);l=c.mean(2);sat=c.max(2)-c.min(2);yy,xx=np.mgrid[0:1024,0:1024]
    on=l>14;jeans=(yy>560)&(xx<625);red=(c[...,2]-c[...,0]);rb=cv2.GaussianBlur((np.abs(red)>18).astype(np.float32)*on,(0,0),9)
    shirt=(~jeans)&(rb>.12)&on;jack=(~jeans)&(~shirt)&on
    sh=np.zeros_like(l)
    def nm(m,t,k):
        mu=l[m].mean();return np.clip(t+(l-mu)*k,10,250)
    sh=np.where(jack,nm(jack,150,2.0),0);lb=cv2.GaussianBlur(l,(0,0),5);sh=np.where(shirt,np.clip(140+(lb-lb[shirt].mean())*1.0+(l-lb)*.25,10,250),sh);sh=np.where(jeans&on,nm(jeans&on,135,.75),sh)
    # weave detail
    rg=np.random.default_rng(3).normal(0,1,(1024,1024)).astype(np.float32);rg=cv2.GaussianBlur(rg,(0,0),.6)+.35*((xx+yy)%4-1.5);sh+=rg*4*on
    G=np.where(jack,255,np.where(shirt,128,0)).astype(np.float32)
    def dil(v,m,n=14):
        v=v.copy();m=m.astype('u1')
        for _ in range(n):
            mm=cv2.dilate(m,np.ones((3,3),'u1'));w=cv2.blur(m.astype(np.float32),(3,3));b=cv2.blur(v*m,(3,3))/np.maximum(w,1e-6);v=np.where((mm>0)&(m==0),b,v);m=mm
        return v
    sh=dil(sh,on);G=dil(G,on);X['cloth']=webp(np.dstack([np.full_like(sh,0),G,sh]).clip(0,255).astype('u1'),84)
    X['clothn']=webp(cv2.resize(cv2.imread(A+'outfit_male_casualsuit05_normal.jpg'),(1024,1024),interpolation=cv2.INTER_AREA),80)
    X['shoe']=webp(cv2.resize(cv2.imread(A+'outfit_shoes02.jpg'),(512,512),interpolation=cv2.INTER_AREA),80)
    for e in['brown','blue','green','brownlight']:
        im=np.array(Image.open(A+f'eyes_{e}.png').convert('RGB').resize((512,512),Image.LANCZOS))[...,::-1];im=im.astype(np.float32);mxc=im.max(2,keepdims=True);sa=(mxc-im.min(2,keepdims=True))/np.maximum(mxc,1);k=np.clip((sa-.12)*4,0,1)*np.clip((mxc-26)/30,0,1);tg=np.array(dict(brown=(40,62,98),brownlight=(58,102,150),blue=(176,140,104),green=(92,130,112))[e],np.float32);lu=im@np.array([.114,.587,.299],np.float32);w=k[...,0];mu=(lu*w).sum()/w.sum();im=im*(1-k)+k*tg*np.clip(lu/mu,.25,1.9)[...,None];X['eye_'+e]=webp(im.clip(0,255).astype('u1'),80)
    for n,s in[('eyelashes_eyelashes01','lash'),('eyebrows_eyebrow001','brow')]:
        im=np.array(Image.open(A+n+'.png').convert('RGBA').resize((256,256),Image.LANCZOS));im[...,:3]=im[...,:3][...,::-1];X[s]=webp(im,80)
    for h in['short02','short03','short04','bob01','bob02','long01','ponytail01','afro01','braid01']:
        im=np.array(Image.open(A+f'hair_{h}_dye.png').convert('RGBA').resize((768,768),Image.LANCZOS));m=im[...,3]>40;g=im[...,0].astype(np.float32);g=dil(g,m,10);X['hair_'+h]=webp(np.dstack([g,g,g,im[...,3]]).clip(0,255).astype('u1'),74)
    for k,v in X.items():print(k,len(v)//1024,'KB')
    json.dump(X,open('/tmp/hg/humtex.json','w'));print(sum(map(len,X.values()))/1e6)
