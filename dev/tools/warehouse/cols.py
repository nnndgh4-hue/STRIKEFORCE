import sys;sys.path.insert(0,'/tmp/whp')
from load import *
O=load()
R=.2;X0,Z0=-15.8,-8.9;NX,NZ=int(31.6/R)+1,int(17.8/R)+1;NY=34  # .1m bins to 3.4
occ=np.zeros((NX,NZ,NY),bool)
for n,o in O.items():
    if n in('lantai','cat_garis','rangka','lampu','KLLNG','AC','trafo'):continue
    P=o['co'];T=o['tv'];cen=P[T].mean(1);door=np.zeros(len(T),bool)
    for z0,z1 in((3.17,5.07),(5.71,7.61)):door|=(cen[:,0]<-15.12)&(cen[:,1]<1.97)&(cen[:,2]>z0)&(cen[:,2]<z1)
    T=T[~door];A=P[T[:,0]];B=P[T[:,1]];C=P[T[:,2]]
    L=np.maximum(np.linalg.norm(B-A,axis=1),np.linalg.norm(C-A,axis=1))
    for k in range(len(T)):
        if min(A[k,1],B[k,1],C[k,1])>3.4:continue
        s=max(2,int(L[k]/.06)+1)
        u,v=np.meshgrid(np.linspace(0,1,s),np.linspace(0,1,s));m=(u+v)<=1;u=u[m];v=v[m]
        p=A[k]+u[:,None]*(B[k]-A[k])+v[:,None]*(C[k]-A[k])
        i=((p[:,0]-X0)/R).astype(int);j=((p[:,2]-Z0)/R).astype(int);y=(p[:,1]/.1).astype(int)
        ok=(y>=0)&(y<NY)&(i>=0)&(i<NX)&(j>=0)&(j<NZ)
        occ[i[ok],j[ok],y[ok]]=1
np.save('/tmp/whp/occ.npy',occ)
# column -> (lo,hi): lowest occupied above 0.05 .. top; treat >=2.0 as tall
lo=np.full((NX,NZ),-1.0);hi=np.full((NX,NZ),-1.0)
for i in range(NX):
    for j in range(NZ):
        ys=np.where(occ[i,j])[0]
        if len(ys):
            lo[i,j]=ys.min()*.1;hi[i,j]=(ys.max()+1)*.1
np.save('/tmp/whp/lohi.npy',np.stack([lo,hi]))
rows=[]
for j in range(NZ-1,-1,-1):
    r=''
    for i in range(NX):
        h=hi[i,j]
        r+=' ' if h<0 else ('.' if h<=.3 else ('o' if h<=1.0 else ('#' if h>=2.4 else 'x')))
    rows.append(r)
open('/tmp/whp/map.txt','w').write('\n'.join(rows))
print(NX,NZ)
