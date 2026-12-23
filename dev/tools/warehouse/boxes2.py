import numpy as np,json,cv2
occ=np.load('/tmp/whp/occ.npy');NX,NZ,NY=occ.shape;R=.2;X0,Z0=-15.8,-8.9
H=np.zeros((NX,NZ));LO=np.zeros((NX,NZ))
CL=[.25,.5,.75,1.0,1.25,1.5,2.0,2.5,6]
for i in range(NX):
    for j in range(NZ):
        xx=X0+(i+.5)*R;zz=Z0+(j+.5)*R
        if -12.2<xx<-11.45 and -1.9<zz<0.95:continue          # the stairs (steps added below)
        office=xx<-12.15 and abs(zz)<2.05
        ys=np.where(occ[i,j,:(19 if office else 22)])[0]   # below 2.2 m only (overheads ignored); in the office, below its roof deck
        if not len(ys):continue
        if ys.min()*.1>1.95:continue
        top=np.where(occ[i,j])[0].max()*.1+.1
        h=(ys.max()+1)*.1
        if top>=3.0 and h>=1.6 and not office:h=6
        if office and h>=1.6:h=2.0
        H[i,j]=next(c for c in CL if c>=h-.02)
B=[]
cls=sorted(set(H.flatten())-{0})
for c in cls:
    m=(H>=c-1e-6).astype(np.uint8)   # cells at least this tall
    nxt=(H>=c+1e-6) if c<6 else np.zeros_like(m,bool)
    # this class = cells whose height == c ; merge but allow taller cells to be included (they're covered by their own box anyway)
    own=(np.abs(H-c)<1e-6)
    cells=set(zip(*np.where(own)))
    allow=set(zip(*np.where(m>0)))
    while cells:
        i,j=min(cells);i1=i
        while (i1+1,j) in allow:i1+=1
        j1=j
        while all((x,j1+1) in allow for x in range(i,i1+1)):j1+=1
        for x in range(i,i1+1):
            for z in range(j,j1+1):cells.discard((x,z))
        B.append([round(X0+i*R,2),round(X0+(i1+1)*R,2),round(Z0+j*R,2),round(Z0+(j1+1)*R,2),0,c])
# office roof deck you can walk on, railings round it (open where the stairs arrive), and the stairs
B.append([-15.45,-12.2,-2.0,2.0,1.9,2.0])
B+= [[-15.45,-12.2,1.92,2.02,2.0,3.05],[-15.45,-12.2,-2.02,-1.92,2.0,3.05],[-12.26,-12.16,-1.0,2.0,2.0,3.05]]
zb,zt,n=0.9,-1.55,10
for k in range(1,n+1):
    B.append([-12.16,-11.5,round(zt-.3,3),round(zb-(k-1)*(zb-zt)/n,3),0,round(k*2.0/n,2)])
print(len(B))
json.dump(B,open('/tmp/whp/boxes.json','w'))
img=np.zeros((NZ*4,NX*4,3),np.uint8)
for b in B:
    col=(0,int(255*min(b[5],2.5)/2.5),255-int(255*min(b[5],2.5)/2.5))
    cv2.rectangle(img,(int((b[0]-X0)/R*4),int((b[2]-Z0)/R*4)),(int((b[1]-X0)/R*4)-1,int((b[3]-Z0)/R*4)-1),col,1)
cv2.imwrite('/tmp/whp/boxes.png',img)
