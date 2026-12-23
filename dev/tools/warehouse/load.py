import numpy as np,json,glob,os
I=json.load(open('/tmp/wh/info.json'))
def load():
    O={}
    for f in sorted(glob.glob('/tmp/wh/SZ_*.npz')):
        n=os.path.basename(f)[3:-4];d=np.load(f)
        co=d['co'];g=np.stack([co[:,1],co[:,2],co[:,0]],1)  # game x=by, y=bz, z=bx
        O[n]=dict(co=g,tv=d['tv'],lc=d['lc'].astype(np.float32).reshape(-1,3,3),mi=d['mi'],mats=I['obj']['SZ_'+n])
    return O
