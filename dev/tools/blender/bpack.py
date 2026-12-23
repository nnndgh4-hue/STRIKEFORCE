# packs the Blender-made textures (and meshes, later) into hgblend.js, loaded only on Medium/High graphics
import base64, json, glob, os, cv2, sys
O='/tmp/bl/out/'; P={'v':1,'tx':{},'m':{}}
spec={'horn_col':(2048,82),'horn_nrm':(2048,90),'horn_rma':(1024,84)}
for f in sorted(glob.glob(O+'*.jpg')):
    k=os.path.basename(f)[:-4]; w,q=spec.get(k,(1024,84)); im=cv2.imread(f)
    if im.shape[1]>w: im=cv2.resize(im,(w,int(im.shape[0]*w/im.shape[1])),interpolation=cv2.INTER_AREA)
    ok,b=cv2.imencode('.jpg',im,[cv2.IMWRITE_JPEG_QUALITY,q]); P['tx'][k]='data:image/jpeg;base64,'+base64.b64encode(b.tobytes()).decode()
for f in sorted(glob.glob(O+'*.mesh.json')):
    P['m'][os.path.basename(f)[:-10]]=json.load(open(f))
s='window.HGBLEND='+json.dumps(P,separators=(',',':'))+';'
open(sys.argv[1] if len(sys.argv)>1 else '/tmp/bl/pack/hgblend.js','w').write(s);print('hgblend.js',len(s)//1024,'KB',list(P['tx']),list(P['m']))
