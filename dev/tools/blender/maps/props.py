import sys;sys.path.insert(0,'/tmp/mnb')
import importlib,lib;importlib.reload(lib)
from lib import *
import json,math,random
OUT=json.load(open('/tmp/mnb/models.json'));COL=json.load(open('/tmp/mnb/cols.json'))
def model(name,fn):
    clear();lib.PARTS.clear();random.seed(hash(name)%999);fn();COL[name]=export(name,OUT);print(name,sum(p['g']['n'] for p in OUT[name]['parts']))
def drum():
    lathe('drum',0,0,[(.27,0),(.29,.02),(.29,.05),(.285,.06),(.285,.27),(.295,.29),(.285,.31),(.285,.57),(.295,.59),(.285,.61),(.285,.82),(.29,.83),(.29,.86),(.27,.88),(0,.885)],'paintm','#ffffff',col=True)
    cyl('cap',.15,.88,.05,.03,.9,'metal','#555',col=False,n=10)
def pallet():
    for z in(-.45,0,.45):box('run',-.6,0,z-.05,.6,.1,z+.05,'wood','#a08860',bev=.004)
    for i in range(7):x=-.55+i*.183;box('top',x-.05,.1,-.5,x+.05,.14,.5,'wood','#b09a70',bev=.004,col=(i in(0,6)))
    box('deck',-.6,.1,-.5,.6,.14,.5,'wood','#a08860',bev=0,col=True)
def tyres():
    for i in range(3):
        y=i*.21;cyl('t%d'%i,random.uniform(-.04,.04),y,random.uniform(-.04,.04),.36,y+.2,'rubber','#1d1d1d',n=20,bev=.03,col=True)
def bags():
    for i in range(5):
        x=random.uniform(-.4,.4);z=random.uniform(-.3,.3);s=random.uniform(.3,.42)
        box('bag%d'%i,x-s,0,z-s*.8,x+s,s*1.3,z+s*.8,'plastic','#1e1f22',bev=.15,sub=2,smooth=True,jit=.03,col=(i<2))
def sandbags():
    for r in range(3):
        n=4 if r%2==0 else 3
        for i in range(n):
            x=-.75+i*.5+(.25 if r%2 else 0);box('sb',x-.26,r*.28,-.3,x+.26,r*.28+.3,.3,'canvas','#b8a07a',bev=.08,sub=1,smooth=True,jit=.015,col=True)
def jerry():
    for i,(x,r) in enumerate([(-.17,0),(.17,.15)]):
        box('can%d'%i,x-.09,0,-.17,x+.09,.47,.17,'paintm','#4a5a2e' if i==0 else '#8a2a20',bev=.02)
        box('hnd%d'%i,x-.05,.47,-.12,x+.05,.52,.08,'paintm','#3a4a24',bev=.01,col=False)
        cyl('sp%d'%i,x,.47,.12,.025,.55,'metal','#666',col=False,n=8)
def cone():
    box('base',-.19,0,-.19,.19,.03,.19,'plastic','#d8501a',bev=.01)
    lathe('cone',0,0,[(.15,.03),(.1,.35),(.04,.7),(0.001,.72)],'plastic','#e85a1c',col=True)
    lathe('band',0,0,[(.125,.2),(.11,.3),(.11,.3)],'paintw','#f0f0f0',col=False)
def dumpster():
    box('bin',-.95,.15,-.55,.95,1.2,.55,'paintm','#2e5a3a',bev=.03)
    box('lid1',-.95,1.2,-.6,0,1.26,.5,'plastic','#1a1c1a',bev=.01,col=False)
    box('lid2',0,1.2,-.6,.95,1.5,.2,'plastic','#1a1c1a',bev=.01,col=False)
    for x in(-.85,.85):
        for z in(-.45,.45):cyl('w',x,0,z,.07,.15,'rubber','#111',n=10,col=False)
    box('rim',-.98,.9,-.58,.98,.96,.58,'paintm','#284d32',bev=.01,col=False)
def trashcan():
    lathe('can',0,0,[(.24,0),(.26,.05),(.26,.85),(.27,.88),(.27,.9),(0,.9)],'paintm','#777',col=True)
    box('lid',-.27,.9,-.27,.27,.96,.27,'paintm','#666',bev=.02,col=False)
def generator():
    box('frame',-.7,0,-.4,.7,1.0,.4,'paintm','#c8a020',bev=.02)
    box('engine',-.5,.15,-.3,.5,.85,.42,'metal','#333',bev=.02,col=False)
    for x in(-.68,.68):box('bar',x-.03,0,-.42,x+.03,1.05,.42,'metal','#222',bev=.01,col=False)
    cyl('exh',.4,1.0,0,.05,1.25,'rust','#553',n=8,col=False)
def boxes():
    for i,(x,z,s,y) in enumerate([(-.3,0,.5,0),(.28,.05,.45,0),(-.2,.05,.4,.5),(.3,-.25,.3,.45)]):
        box('b%d'%i,x-s/2,y,z-s/2,x+s/2,y+s*.85,z+s/2,'card','#a5814f',bev=.01,jit=.01,col=(y==0))
def planks():
    for i in range(6):
        y=i*.05;box('p%d'%i,-1.3+random.uniform(-.1,.1),y,-.35+i%3*.25,1.3+random.uniform(-.1,.1),y+.05,-.12+i%3*.25,'wood','#9a7a52',bev=.004,col=(i==0))
def tank():
    box('base',-.6,0,-.3,.6,.08,.3,'metal','#555',bev=.01)
    for i in range(4):
        x=-.45+i*.3;lathe('cyl%d'%i,x,0,[(.12,.08),(.12,1.25),(.09,1.35),(.03,1.42)],'paintm','#2a5a8a' if i%2 else '#a83030',col=True)
    box('rail',-.6,.9,-.2,.6,.94,-.16,'metal','#444',bev=.005,col=False)
for n,f in [('drum',drum),('pallet',pallet),('tyres',tyres),('bags',bags),('sandbags',sandbags),('jerry',jerry),('cone',cone),('dumpster',dumpster),('trashcan',trashcan),('generator',generator),('boxes',boxes),('planks',planks),('tank',tank)]:model(n,f)
json.dump(OUT,open('/tmp/mnb/models.json','w'));json.dump(COL,open('/tmp/mnb/cols.json','w'));print('done')
