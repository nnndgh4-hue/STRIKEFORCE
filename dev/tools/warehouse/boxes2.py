import numpy as np,json,cv2
occ=np.load('/tmp/whp/occ.npy');NX,NZ,NY=occ.shape;R=.2;X0,Z0=-15.8,-8.9
H=np.zeros((NX,NZ));LO=np.zeros((NX,NZ))
CL=[.25,.5,.75,1.0,1.25,1.5,2.0,2.5,6]
for i in range(NX):
    for j in range(NZ):
        ys=np.where(occ[i,j,:22])[0]   # below 2.2 m only (overheads ignored)
        if not len(ys):continue
        if ys.min()*.1>1.95:continue
        top=np.where(occ[i,j])[0].max()*.1+.1
        h=(ys.max()+1)*.1
        if top>=3.0 and h>=1.6:h=6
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
# office ceiling slab (walk under, stand on? no)
print(len(B))
json.dump(B,open('/tmp/whp/boxes.json','w'))
img=np.zeros((NZ*4,NX*4,3),np.uint8)
for b in B:
    col=(0,int(255*min(b[5],2.5)/2.5),255-int(255*min(b[5],2.5)/2.5))
    cv2.rectangle(img,(int((b[0]-X0)/R*4),int((b[2]-Z0)/R*4)),(int((b[1]-X0)/R*4)-1,int((b[3]-Z0)/R*4)-1),col,1)
cv2.imwrite('/tmp/whp/boxes.png',img)
