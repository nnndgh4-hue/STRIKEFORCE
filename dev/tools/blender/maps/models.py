import sys;sys.path.insert(0,'/tmp/mnb')
import importlib,lib;importlib.reload(lib)
from lib import *
import json,math,random
OUT={};COL={}
def model(name,fn):
    clear();lib.PARTS.clear();random.seed(hash(name)%999);fn();COL[name]=export(name,OUT);print(name,sum(p['g']['n'] for p in OUT[name]['parts']))
FAB='fabric';WD='dwood'
# ---------- couch: 2.1 x 0.9, seat .42, back .9, arms .62 (front = +z) ----------
def couch():
    box('base',-1.03,.1,-.44,1.03,.3,.44,FAB,'#ffffff',bev=.03)
    for i in range(3):
        x0=-.84+i*.56;box('seat%d'%i,x0+.01,.28,-.2,x0+.55,.44+random.uniform(-.015,.005),.44,FAB,'#ffffff',bev=.05,sub=1,smooth=True,jit=.006)
        box('back%d'%i,x0+.02,.42,-.42,x0+.54,.88-random.uniform(0,.03),-.2,FAB,'#ffffff',bev=.05,sub=1,smooth=True,jit=.006)
    box('backframe',-1.05,.28,-.45,1.05,.84,-.36,FAB,'#ffffff',bev=.03)
    for s in(-1,1):
        box('arm%d'%s,s*.85 if s>0 else -1.05,.28,-.42,1.05 if s>0 else -.85,.56,.44,FAB,'#ffffff',bev=.04,sub=1,smooth=True)
        cyl('roll%d'%s,s*.95,.55,-.42,.11,.88,FAB,'#ffffff',axis='z',col=False)
    for x,z in[(-.95,-.36),(.95,-.36),(-.95,.36),(.95,.36)]:cyl('leg',x,0,z,.035,.11,WD,'#5a3a22',r1=.025,col=False)
# ---------- armchair .84 square ----------
def arm():
    box('base',-.41,.1,-.41,.41,.3,.41,FAB,'#ffffff',bev=.03)
    box('seat',-.27,.28,-.18,.27,.45,.41,FAB,'#ffffff',bev=.05,sub=1,smooth=True,jit=.004)
    box('back',-.42,.28,-.42,.42,.95,-.2,FAB,'#ffffff',bev=.05,sub=1,smooth=True)
    for s in(-1,1):box('arm',.29*s if s>0 else -.42,.28,-.2,.42 if s>0 else -.29,.62,.42,FAB,'#ffffff',bev=.04,sub=1,smooth=True)
    for x,z in[(-.35,-.35),(.35,-.35),(-.35,.35),(.35,.35)]:cyl('leg',x,0,z,.03,.11,WD,'#4a2f1c',r1=.022,col=False)
# ---------- dining chair .44 square, seat .47, back 1.0 ----------
def chair():
    box('seat',-.22,.42,-.22,.22,.47,.22,WD,'#6b4a30',bev=.008)
    for x,z in[(-.18,-.18),(.18,-.18),(-.18,.18),(.18,.18)]:lathe('leg',x,z,[(.022,0),(.018,.1),(.026,.2),(.017,.3),(.022,.42)],WD,'#5e3f27')
    for x in(-.19,.19):box('post',x-.022,.47,-.22,x+.022,1.0,-.18,WD,'#5e3f27',bev=.006)
    box('top',-.21,.9,-.225,.21,1.0,-.175,WD,'#6b4a30',bev=.01)
    for x in(-.08,0,.08):box('slat',x-.018,.47,-.215,x+.018,.9,-.19,WD,'#6b4a30',bev=.004,col=False)
    for z in(-.18,.18):box('rung',-.18,.12,z-.01,.18,.15,z+.01,WD,'#5e3f27',bev=.003,col=False)
# ---------- table: unit 1 x 1, top at 1 (scaled by w, d, h in game) ----------
def table():
    box('top',-.5,.93,-.5,.5,1,.5,WD,'#6a4a30',bev=.01)
    box('apron',-.45,.82,-.45,.45,.93,.45,WD,'#5a3d26',bev=.005,col=False)
    for x,z in[(-.42,-.42),(.42,-.42),(-.42,.42),(.42,.42)]:lathe('leg',x,z,[(.04,0),(.03,.15),(.045,.3),(.03,.55),(.04,.7),(.045,.82)],WD,'#5a3d26')
# ---------- bed 1.7 x 2.1 ----------
def bed():
    box('frame',-.85,.1,-1.05,.85,.32,1.05,WD,'#5b3c25',bev=.015)
    box('matt',-.8,.32,-1.0,.8,.55,1.0,FAB,'#bdb4a2',bev=.06,sub=1,smooth=True,jit=.01)
    box('sheet',-.82,.5,-.35,.82,.6,1.02,FAB,'#8e8676',bev=.05,sub=1,smooth=True,jit=.02,col=False)
    box('pillow',-.6,.55,-.98,.6,.7,-.62,FAB,'#d8d2c4',bev=.06,sub=2,smooth=True,col=False)
    box('head',-.85,.1,-1.1,.85,1.15,-1.02,WD,'#4e3320',bev=.02)
    box('foot',-.85,.1,1.02,.85,.62,1.08,WD,'#4e3320',bev=.02)
    for x,z in[(-.82,-1.06),(.82,-1.06),(-.82,1.05),(.82,1.05)]:cyl('post',x,0,z,.045,1.22 if z<0 else .7,WD,'#4e3320',col=False)
# ---------- wardrobe 1.2 x .6 x 2.2 ----------
def ward():
    box('body',-.6,.05,-.3,.6,2.1,.3,WD,'#5a3a24',bev=.01)
    box('crown',-.64,2.1,-.33,.64,2.22,.34,WD,'#4b301d',bev=.02,col=False)
    box('plinth',-.62,0,-.32,.62,.1,.32,WD,'#4b301d',bev=.01,col=False)
    for x in(-.3,.3):
        box('door',x-.28,.15,.3,x+.28,2.0,.33,WD,'#62412a',bev=.008,col=False)
        box('panel',x-.2,.3,.325,x+.2,1.85,.345,WD,'#563823',bev=.01,col=False)
        cyl('knob',x-.22*(1 if x>0 else -1),1.0,.34,.018,.06,'metal','#8a7a50',axis='z',col=False)
# ---------- bookshelf: unit width 1 (scaled), depth .4, height 2.3, books baked in ----------
def shelf():
    box('back',-.5,0,-.2,.5,2.3,-.17,WD,'#4a3020',bev=.004)
    for x in(-.5,.475):box('side',x,0,-.2,x+.025,2.3,.2,WD,'#5a3a24',bev=.006)
    box('base',-.5,0,-.2,.5,.08,.2,WD,'#5a3a24',bev=.006)
    box('topb',-.52,2.27,-.21,.52,2.33,.22,WD,'#4b301d',bev=.008,col=False)
    cs=['#5a2a1e','#283a52','#3d4a2a','#6a5530','#2a2a2a','#7a6a50','#4a2030','#1f3d3a']
    for k in range(1,5):
        y=k*.55;box('board%d'%k,-.48,y,-.17,.48,y+.03,.2,WD,'#5a3a24',bev=.004,col=False)
        y0=(k-1)*.55+.08 if k>1 else .08
        x=-.46
        while x<.44:
            w=random.uniform(.025,.05);h=random.uniform(.2,.34)
            if random.random()<.12:x+=random.uniform(.04,.1);continue
            if random.random()<.08 and x<.3:  # a book lying down
                box('book',x,y0,-.15,x+.2,y0+.04,.08,'book',random.choice(cs),bev=.003,col=False);x+=.21;continue
            tilt=random.random()<.1
            box('book',x,y0,-.15,x+w,y0+h,random.uniform(.05,.12),'book',random.choice(cs),bev=.003,col=False,jit=.004 if tilt else 0);x+=w+.004
# ---------- grand piano 1.6 x 1.5 x .95, keys at +z ----------
def piano():
    box('body',-.8,.62,-.75,.8,.95,.55,'gloss','#141414',bev=.03)
    box('lid',-.78,.95,-.73,.78,.98,.5,'gloss','#0f0f0f',bev=.01,col=False)
    box('keybed',-.75,.62,.55,.75,.72,.95,'gloss','#141414',bev=.01)
    box('keys',-.72,.72,.6,.72,.76,.92,'ivory','#e8e2d0',bev=.003,col=False)
    for i in range(36):
        if i%7 in(2,6):continue
        x=-.7+i*.04;box('bk',x,.76,.6,x+.022,.79,.78,'gloss','#0c0c0c',bev=.002,col=False)
    for x,z in[(-.68,.8),(.68,.8),(0,-.6)]:lathe('leg',x,z,[(.06,0),(.045,.1),(.05,.35),(.07,.62)],'gloss','#141414')
    box('pedals',-.1,.03,.25,.1,.1,.3,'metal','#a08a50',bev=.005,col=False)
    box('rack',-.5,.98,.45,.5,1.25,.5,'gloss','#141414',bev=.005,col=False)
# ---------- fireplace 2.2 x .6, mantel 1.38, breast to 2.6 (front +z) ----------
def fire():
    for x in(-1.1,.6):box('jamb',x,0,-.35,x+.5,1.25,.25,'brick','#ffffff',bev=.01)
    box('lintel',-.6,.85,-.35,.6,1.25,.25,'brick','#ffffff',bev=.01)
    box('hearth',-1.2,0,.2,1.2,.08,.6,'stone','#8a847a',bev=.01)
    box('inside',-.6,0,-.35,.6,.85,-.25,'soot','#1a1612',bev=0,col=False)
    box('mantel',-1.3,1.25,-.4,1.3,1.38,.35,WD,'#4b301d',bev=.015)
    box('breast',-.7,1.38,-.3,.7,2.6,.2,'brick','#ffffff',bev=.01)
    for i in range(5):box('log',-.3+i*.12,.08,-.1,-.2+i*.12,.16,.1,'bark','#3a2a1e',bev=.01,col=False)
    for i in range(3):box('ash',-.4+i*.3,.08,-.25,-.2+i*.3,.11,.15,'soot','#3a3530',bev=.02,col=False)
# ---------- old rusty car 2 x 4.4 ----------
def car():
    box('body',-1,.32,-2.2,1,1.0,2.2,'rust','#6d4a36',bev=.12,sub=1,smooth=True)
    box('hood',-.92,.95,1.0,.92,1.08,2.15,'rust','#6d4a36',bev=.08,sub=1,smooth=True,col=False)
    box('trunk',-.92,.95,-2.15,.92,1.06,-1.15,'rust','#6d4a36',bev=.08,sub=1,smooth=True,col=False)
    box('roof',-.88,1.55,-1.05,.88,1.72,.3,'rust','#6d4a36',bev=.08,sub=1,smooth=True)
    for x in(-.9,.82):
        for z in(-1.05,-.38,.22):box('pillar',x,1.0,z,x+.08,1.58,z+.08,'rust','#5d3b2c',bev=.02)
    box('dash',-.85,.95,.3,.85,1.15,.5,'metal','#2a2622',bev=.02,col=False)
    for x in(-.6,.6):box('seat',x-.32,.5,-.9,x+.32,.9,-.2,'leather','#3a2a22',bev=.05,sub=1,smooth=True,col=False)
    for x,z in[(-.95,-1.45),(.95,-1.45),(-.95,1.45),(.95,1.45)]:
        cyl('tyre',x-.13 if x>0 else x-.13,.34,z,.36,.26,'rubber','#1c1c1c',axis='x',n=20,col=False)
        cyl('hub',x-.14 if x>0 else x-.14,.34,z,.17,.28,'chrome','#9a9a92',axis='x',n=12,col=False)
    box('bumperF',-1.02,.35,2.18,1.02,.5,2.32,'chrome','#8a8a84',bev=.03,col=False)
    box('bumperR',-1.02,.35,-2.32,1.02,.5,-2.18,'chrome','#8a8a84',bev=.03,col=False)
    for x in(-.7,.7):cyl('lamp',x,.8,2.2,.1,2.26,'glass','#d8d0a0',axis='z',n=12,col=False)
# ---------- ammo pack: canvas bag + ammo can ----------
def ammo():
    box('bag',-.4,0,-.15,.12,.26,.15,'canvas','#5d6440',bev=.04,sub=1,smooth=True,jit=.008)
    box('flap',-.41,.22,-.16,.13,.29,.12,'canvas','#555c3a',bev=.03,sub=1,smooth=True,col=False)
    for x in(-.3,.02):
        box('strap',x-.025,0,-.16,x+.025,.3,.165,'webbing','#2e3024',bev=.006,col=False)
        box('buckle',x-.03,.17,.16,x+.03,.22,.175,'metal','#8a7a50',bev=.004,col=False)
    box('can',.16,0,-.05,.46,.2,.12,'paintm','#4a5532',bev=.012)
    box('canlid',.155,.2,-.055,.465,.23,.125,'paintm','#434d2d',bev=.01,col=False)
    box('handle',.26,.235,.02,.36,.25,.05,'metal','#2e3024',bev=.004,col=False)
    for i in range(5):cyl('round',.05+i*.045,.008,.24+i*.015,.007,.075,'brass','#b8923a',axis='x',n=8,col=False)
# ---------- wooden crate s=1 ----------
def crate():
    box('core',-.48,.02,-.48,.48,.98,.48,'wood','#9a7a4a',bev=.01)
    for s in(-1,1):
        for y in(.06,.5,.92):box('plank',-.5,y-.05,s*.5-.02,.5,y+.05,s*.5+.02,'wood','#8a6a3e',bev=.006,col=False)
        for y in(.06,.5,.92):box('plank',s*.5-.02,y-.05,-.5,s*.5+.02,y+.05,.5,'wood','#8a6a3e',bev=.006,col=False)
    box('lid',-.5,.97,-.5,.5,1.0,.5,'wood','#8a6a3e',bev=.006,col=False)
# ---------- kitchen counter, unit 1m wide (scaled), .65 deep ----------
def counter():
    box('cab',-.5,.08,-.32,.5,.88,.3,'paintw','#b8b2a4',bev=.008)
    box('kick',-.48,0,-.3,.48,.08,.25,'paintw','#6a6660',bev=0,col=False)
    box('top',-.51,.88,-.33,.51,.93,.33,'stone','#6b6660',bev=.006)
    for x in(-.25,.25):
        box('door',x-.235,.12,.3,x+.235,.84,.32,'paintw','#c4beb0',bev=.006,col=False)
        cyl('knob',x+.18*(-1 if x>0 else 1),.72,.32,.012,.04,'metal','#7a7060',axis='z',col=False)
for n,f in[('couch',couch),('arm',arm),('chair',chair),('table',table),('bed',bed),('ward',ward),('shelf',shelf),('piano',piano),('fire',fire),('car',car),('ammo',ammo),('crate',crate),('counter',counter)]:model(n,f)
json.dump(OUT,open('/tmp/mnb/models.json','w'));json.dump(COL,open('/tmp/mnb/cols.json','w'))
print('done')
