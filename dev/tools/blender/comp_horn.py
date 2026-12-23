import numpy as np, cv2
O='/tmp/bl/out/'
n=np.load(O+'horn_nrm.npy'); ao=np.load(O+'horn_ao.npy')
bad=((n[...,2]<.72)|(np.abs(n[...,0]-.5)>.42)|(np.abs(n[...,1]-.5)>.42)).astype(np.uint8)
bad=cv2.dilate(bad,np.ones((5,5),np.uint8));print('bad px',int(bad.sum()))
n8=(np.clip(n,0,1)*255).astype(np.uint8);n=cv2.inpaint(n8,bad,5,cv2.INPAINT_TELEA).astype(np.float32)/255
a8=(np.clip(ao,0,1)*255).astype(np.uint8);ao=cv2.inpaint(a8,bad,5,cv2.INPAINT_TELEA).astype(np.float32)/255
H,W=ao.shape; rng=np.random.default_rng(3)
def fbm(h,w,oct=6,s=4,seed=0):
    r=np.random.default_rng(seed);o=np.zeros((h,w),np.float32);amp=1;tot=0
    for k in range(oct):
        g=r.random((max(2,int(h*s/W*2**k)+2),max(2,int(s*2**k)+2))).astype(np.float32)
        o+=cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC)*amp;tot+=amp;amp*=.55
    return o/tot
# curvature from the baked normals: ridges bright, seams dark
nx=n[...,0]*2-1; ny=n[...,1]*2-1
curv=(cv2.Sobel(nx,cv2.CV_32F,1,0,ksize=3)+cv2.Sobel(ny,cv2.CV_32F,0,1,ksize=3))
curv=cv2.GaussianBlur(curv,(0,0),1.2); curv=np.clip(curv*6,-1,1)
big=fbm(H,W,5,3,1); mid=fbm(H,W,6,12,2); fine=fbm(H,W,4,60,3)
streak=cv2.resize(rng.random((H//8,W)).astype(np.float32),(W,H),interpolation=cv2.INTER_LINEAR); streak=cv2.GaussianBlur(streak,(1,0),sigmaX=.6,sigmaY=12)
cav=np.clip((1-ao)*1.3-.18,0,1);grime=np.clip(cav*1.1+(-curv).clip(0)*.35+(streak-.5)*.45+(mid-.5)*.55,0,1)
wear=np.clip(curv.clip(0)*1.4+(fine-.5)*.4,0,1)
gold=np.array([.62,.40,.12],np.float32); dark=np.array([.10,.07,.03],np.float32); polish=np.array([.92,.70,.30],np.float32); verd=np.array([.25,.30,.20],np.float32)
base=gold*(.82+.36*big[...,None])*(.92+.16*mid[...,None])
col=base*(1-grime[...,None]*.6)+dark*grime[...,None]*.6
col=col*(1-wear[...,None]*.6)+polish*wear[...,None]*.6
pat=np.clip((grime-.55)*2*(big>.5),0,1)*.45; col=col*(1-pat[...,None])+verd*pat[...,None]
col=np.clip(col*ao[...,None]**.5,0,1)
rough=np.clip(.34+grime*.38-wear*.18+(fine-.5)*.12,.08,1)
metal=np.clip(1-grime*.55,0,1)
alb=(np.power(col,1/2.2)*255).astype(np.uint8)[::-1,:,::-1]
rma=np.dstack([metal,rough,ao])[::-1]  # cv2 writes B,G,R -> image R=ao, G=roughness, B=metalness (three.js layout)
cv2.imwrite(O+'horn_col.jpg',alb,[cv2.IMWRITE_JPEG_QUALITY,86])
cv2.imwrite(O+'horn_nrm.jpg',(n[::-1,:,::-1]*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,92])
cv2.imwrite(O+'horn_rma.jpg',(rma*255).astype(np.uint8),[cv2.IMWRITE_JPEG_QUALITY,88])
import os;print({f:os.path.getsize(O+f) for f in ['horn_col.jpg','horn_nrm.jpg','horn_rma.jpg']})
sm=cv2.resize(alb,(1024,512));cv2.imwrite('/tmp/bl/horn_prev.jpg',np.vstack([sm,cv2.resize((n[::-1,:,::-1]*255).astype(np.uint8),(1024,512))]))
