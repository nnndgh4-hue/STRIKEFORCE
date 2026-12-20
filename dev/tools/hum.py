# Builds the realistic tributes from MakeHuman CC0 assets -> /tmp/hg/human.json (binary parts b64) + textures
import gzip,json,struct,numpy as np,base64,os,sys,glob
A='/tmp/assets/a3/package/assets/';T='/tmp/assets/mh/makehuman/data/targets/'
def pack(f):
    b=gzip.decompress(open(f,'rb').read());n=struct.unpack('<I',b[4:8])[0];h=json.loads(b[8:8+n]);o=8+n
    o+=(-o)%8 if h['arrays'] and False else 0
    return h,b,o
DT={'Uint32Array':'<u4','Float32Array':'<f4','Uint8Array':'u1','Uint16Array':'<u2','Int16Array':'<i2','Int32Array':'<i4','Int8Array':'i1'}
def load(f):
    h,b,o=pack(f);return h['meta'],{a['name']:np.frombuffer(b,DT[a['type']],a['length'],o+a['offset']) for a in h['arrays']}
M,B=load(A+'base.pack')
if __name__=='__main__' and len(sys.argv)>1:
    print(M.keys(),{k:(v.shape,v[:6]) for k,v in B.items()});print({k:(type(v).__name__,str(v)[:200]) for k,v in M.items()})
    m,a=load(A+'proxies/outfit_male_casualsuit05.pack');print(m,{k:(v.shape,v[:6]) for k,v in a.items()})
