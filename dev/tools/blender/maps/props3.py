import sys;sys.path.insert(0,'/tmp/mnb')
import importlib,lib;importlib.reload(lib)
from lib import *
import json,math,random
OUT=json.load(open('/tmp/mnb/models.json'));COL=json.load(open('/tmp/mnb/cols.json'))
def model(name,fn):
    clear();lib.PARTS.clear();random.seed(hash(name)%999);fn();COL[name]=export(name,OUT);print(name,sum(p['g']['n'] for p in OUT[name]['parts']))
def desk():  # office desk 1.4 x .7, top .75, monitor, keyboard, chair-free
    box('top',-.7,.72,-.35,.7,.76,.35,'paintw','#8a8478',bev=.006)
    for x in(-.66,.66):box('leg',x-.03,0,-.32,x+.03,.72,.32,'metal','#3a3c40',bev=.004)
    box('drawers',.25,.1,-.33,.66,.72,.3,'paintw','#7a756a',bev=.006)
    for y in(.18,.4,.6):box('dh',.4,y,.3,.52,y+.02,.315,'metal','#999',bev=.002,col=False)
    box('mon',-.32,.78,-.2,.32,1.18,-.16,'plastic','#151618',bev=.01,col=False)
    box('scr',-.29,.81,-.158,.29,1.15,-.155,'screen','#0a1a22',bev=0,col=False)
    box('stand',-.04,.76,-.22,.04,.9,-.18,'plastic','#151618',bev=.004,col=False)
    box('kb',-.22,.76,.0,.22,.785,.14,'plastic','#222326',bev=.004,col=False)
    for i in range(6):box('pap',-.6+random.uniform(0,.15),.76+i*.004,.05+random.uniform(0,.1),-.4+random.uniform(0,.1),.764+i*.004,.25+random.uniform(0,.05),'paper','#e8e4d8',bev=0,col=False)
    cyl('mug',.5,.76,.1,.04,.86,'paintw','#a83a2a',n=10,col=False)
def locker():  # row of 3 lockers 1.05 x .5 x 1.9
    box('body',-.525,0,-.25,.525,1.9,.25,'paintm','#5a6a7a',bev=.006)
    for i in range(3):
        x=-.35+i*.35;box('door',x-.16,.08,.25,x+.16,1.82,.265,'paintm','#647585',bev=.004,col=False)
        for y in(1.55,1.6,1.65,1.7):box('vent',x-.1,y,.265,x+.1,y+.015,.27,'plastic','#222',bev=0,col=False)
        box('hdl',x+.1,.95,.265,x+.13,1.1,.285,'metal','#aaa',bev=.003,col=False)
def cabinet():  # filing cabinet .5 x .6 x 1.3
    box('body',-.25,0,-.3,.25,1.32,.3,'paintm','#8a8e90',bev=.008)
    for i in range(4):
        y=.05+i*.32;box('dr',-.23,y,.3,.23,y+.28,.315,'paintm','#94989a',bev=.004,col=False);box('h',-.08,y+.18,.315,.08,y+.21,.34,'metal','#ccc',bev=.003,col=False)
def rack():  # server rack .6 x 1 x 2
    box('body',-.3,0,-.5,.3,2.0,.5,'paintm','#1a1b1e',bev=.01)
    for i in range(14):
        y=.15+i*.12;box('u%d'%i,-.26,y,.5,.26,y+.1,.505,'paintm','#2a2c30',bev=.002,col=False)
        for k in range(3):
            if random.random()<.6:box('led',-.22+k*.03,y+.04,.505,-.21+k*.03,y+.05,.51,'led',random.choice(['#30ff60','#30a0ff','#ffa020']),bev=0,col=False)
for n,f in [('desk',desk),('locker',locker),('cabinet',cabinet),('rack',rack)]:model(n,f)
json.dump(OUT,open('/tmp/mnb/models.json','w'));json.dump(COL,open('/tmp/mnb/cols.json','w'));print('done')
