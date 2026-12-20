# an original ceremonial anthem (no outside music): brass chorale, strings, low choir, timpani, snare rolls and cymbals. 30 bars at 75 bpm = 96 s
import numpy as np,subprocess,sys
sr=44100;BPM=75;B=60/BPM;BAR=4*B;T=96;rng=np.random.default_rng(12);N=(T+8)*sr
dry=np.zeros((N,2),np.float32);wet=np.zeros((N,2),np.float32)
P={n:i for i,n in enumerate(['C','C#','D','Eb','E','F','F#','G','G#','A','Bb','B'])}
def hz(s):return 440*2**((P[s[:-1]]+12*(int(s[-1])+1)-69)/12)
def env(n,a,r,s=.82):
    e=np.ones(n);A=min(n//2,int(a*sr));e[:A]=np.sin(np.linspace(0,np.pi/2,A))**1.5;e[A:]=s+(1-s)*np.exp(-np.arange(n-A)/(.5*sr));R=min(n-A,int(r*sr));e[n-R:]*=np.cos(np.linspace(0,np.pi/2,R));return e
def put(x,t,g,pan,w):
    i=int(t*sr);x=x[:N-i]*g;L=np.cos((pan+1)*np.pi/4);R=np.sin((pan+1)*np.pi/4);s=np.stack([x*L,x*R],1).astype(np.float32);dry[i:i+len(x)]+=s*(1-w*.4);wet[i:i+len(x)]+=s*w
def tone(f,d,kind,t0):
    n=int((d+.25)*sr);t=np.arange(n)/sr;x=np.zeros(n)
    if kind=='brass':
        for k in range(3):
            ff=f*(1+(k-1)*.0017);vib=.0022*np.sin(2*np.pi*5.1*t+k)*np.clip((t-.35)*2,0,1);ph=2*np.pi*np.cumsum(ff*(1+vib))/sr+rng.random()*6
            b=np.clip(t/.09,0,1)*(.62+.38*np.exp(-t/.5))
            for h in range(1,15):
                if f*h>9000:break
                x+=np.sin(ph*h)/h**.75*np.exp(-(h*f/(900+2300*b))**1.1)
        return x*env(n,.05,.22)/3
    if kind=='str':
        for k in range(6):
            ff=f*(1+(k-2.5)*.0021);ph=2*np.pi*ff*t+rng.random()*6+.5*np.sin(2*np.pi*(4.8+.2*k)*t+k)*.12
            for h in range(1,13):
                if f*h>8000:break
                x+=np.sin(ph*h)/h*np.exp(-h*f/4200)
        return x*env(n,.22,.35,.95)/5
    for k in range(5):
        ff=f*(1+(k-2)*.0026);ph=2*np.pi*ff*t+rng.random()*6+.2*np.sin(2*np.pi*(4.5+.25*k)*t+k)
        for h in range(1,18):
            q=f*h
            if q>5000:break
            x+=np.sin(ph*h)/h*(np.exp(-((q-620)/170)**2)+.55*np.exp(-((q-1080)/200)**2)+.18*np.exp(-((q-2600)/350)**2)+.25*np.exp(-q/260))
    return x*env(n,.3,.4,.95)/2.4
def note(s,bar,beat,d,kind,g,pan=0,w=.5):
    t=bar*BAR+beat*B;put(tone(hz(s),d*B,kind,t),t,g,pan,w)
def timp(s,t,g):
    n=int(2.4*sr);q=np.arange(n)/sr;f=hz(s);x=sum(np.sin(2*np.pi*f*r*q*(1+.02*np.exp(-q*18)))*a*np.exp(-q*c) for r,a,c in[(1,1,1.9),(1.5,.55,2.8),(1.99,.3,3.6),(2.44,.18,5)]);x+=rng.normal(0,.5,n)*np.exp(-q*70);put(x,t,g,-.15,.55)
def cym(t,g,d=3.2):
    n=int(d*sr);q=np.arange(n)/sr;x=rng.normal(0,1,n);x=x-np.concatenate([[0],x[:-1]]);put(x*np.exp(-q*1.7)*np.clip(q/.004,0,1),t,g,.3,.6)
def drum(t,g):
    n=int(1.4*sr);q=np.arange(n)/sr;put(np.sin(2*np.pi*(46*q+9*(1-np.exp(-q*22))/22*4))*np.exp(-q*3.4)+rng.normal(0,.3,n)*np.exp(-q*45),t,g,0,.4)
def snare(t,g):
    n=int(.16*sr);q=np.arange(n)/sr;x=rng.normal(0,1,n);put((x*.7+np.sin(2*np.pi*190*q))*np.exp(-q*32),t,g,.12,.35)
def roll(bar,beat,d,g):
    t0=bar*BAR+beat*B;L=d*B;k=int(L/.052)
    for i in range(k):snare(t0+i*.052,g*(.15+.85*(i/k)**1.6))
C={'Dm':['D3','F3','A3','D4'],'Bb':['Bb2','F3','Bb3','D4'],'F':['F2','C3','A3','C4'],'C':['C3','E3','G3','C4'],'Gm':['G2','D3','Bb3','D4'],'A':['A2','E3','A3','C#4'],'D':['D3','F#3','A3','D4'],'G':['G2','D3','B3','D4'],'Eb':['Eb3','G3','Bb3','Eb4'],'Em':['E3','G3','B3','E4']}
R={'Dm':'D2','Bb':'Bb1','F':'F2','C':'C2','Gm':'G1','A':'A1','D':'D2','G':'G1','Eb':'Eb2','Em':'E2'}
ch=['Dm','C','Bb','Gm','Dm','Eb','Gm','A', 'F','C','Gm','Dm','Bb','F','Eb','A', 'Dm','C','Bb','Gm','Dm','Eb','A','A', 'D','G','Em','A','D','D']
# melody: (beat, length, note) for each bar
mel=[[(0,1.5,'A4'),(1.5,.5,'D4'),(2,2,'F4')],[(0,1,'G4'),(1,1,'E4'),(2,2,'C4')],[(0,1.5,'F4'),(1.5,.5,'G4'),(2,2,'D5')],[(0,3,'Bb4'),(3,1,'A4')],
[(0,1.5,'A4'),(1.5,.5,'D4'),(2,1,'F4'),(3,1,'A4')],[(0,2,'Bb4'),(2,1,'G4'),(3,1,'Eb4')],[(0,1,'D4'),(1,1,'G4'),(2,2,'Bb4')],[(0,4,'A4')],
[(0,1,'C5'),(1,1,'A4'),(2,2,'F4')],[(0,1,'E4'),(1,1,'G4'),(2,2,'C5')],[(0,1.5,'D5'),(1.5,.5,'C5'),(2,2,'Bb4')],[(0,2,'A4'),(2,2,'F4')],
[(0,1,'D5'),(1,1,'Bb4'),(2,2,'F4')],[(0,1,'A4'),(1,1,'C5'),(2,2,'F5')],[(0,2,'Eb5'),(2,1,'D5'),(3,1,'Bb4')],[(0,4,'C#5')],
[(0,1.5,'D5'),(1.5,.5,'A4'),(2,2,'F5')],[(0,1,'E5'),(1,1,'C5'),(2,2,'G4')],[(0,1.5,'F5'),(1.5,.5,'D5'),(2,2,'Bb4')],[(0,2,'D5'),(2,2,'Bb4')],
[(0,1,'A4'),(1,1,'D5'),(2,2,'F5')],[(0,2,'G5'),(2,2,'Eb5')],[(0,2,'E5'),(2,1,'D5'),(3,1,'C#5')],[(0,4,'E5')],
[(0,1.5,'F#5'),(1.5,.5,'D5'),(2,2,'A4')],[(0,1,'B4'),(1,1,'D5'),(2,2,'G5')],[(0,2,'G5'),(2,1,'E5'),(3,1,'B4')],[(0,2,'C#5'),(2,2,'E5')],[(0,4,'D5')],[(0,2,'A4'),(2,2,'D5')]]
low=lambda s,o:s[:-1]+str(int(s[-1])-o)
for b,c in enumerate(ch):
    big=b>=16;t=b*BAR
    for i,s in enumerate(C[c]):
        note(s,b,0,4,'str',.085,-.5+.33*i,.6)
        if b%8<4 or big:note(s,b,0,4,'brass',.06 if big else .042,.45-.3*i,.5)
        if b>=8:note(low(s,0),b,0,4,'choir',.10 if big else .07,.5-.33*i,.75)
    note(R[c],b,0,4,'str',.16,.1,.4);note(R[c],b,0,2,'brass',.10,0,.4);note(R[c],b,2,2,'brass',.085,0,.4)
    for bt,d,s in mel[b]:
        note(s,b,bt,d*.97,'brass',.15,.08,.5);note(low(s,1),b,bt,d*.97,'brass',.09,-.2,.5)
        if b>=8:note(s,b,bt,d,'str',.085,-.35,.6)
        if big:note(s,b,bt,d,'choir',.12,.2,.8)
    drum(t,.55);timp(R[c],t,.34);timp(R[c],t+2*B,.2)
    if big:drum(t+2*B,.32);timp(R[c],t+3*B,.15);timp(R[c],t+3.5*B,.18)
    for bt in[0,1,1.5,2,3,3.25,3.5,3.75]:snare(t+bt*B,.05 if b<8 else .07)
    if b%4==3:roll(b,2,2,.13)
for b in[0,8,16,20,24,28]:cym(b*BAR,.14 if b else .2)
drum(0,.5);timp('D2',0,.4)
n=int(3.2*sr);q=np.arange(n)/sr;ir=rng.normal(0,1,(n,2))*np.exp(-q*2.1)[:,None]*np.clip(q/.03,0,1)[:,None]
k=np.ones(9)/9;ir=np.stack([np.convolve(ir[:,i],k,'same') for i in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
F=1<<int(np.ceil(np.log2(N+n)));rv=np.stack([np.fft.irfft(np.fft.rfft(wet[:,i],F)*np.fft.rfft(ir[:,i],F),F)[:N] for i in(0,1)],1)
x=(dry+rv*.55)
x[:8*sr]+=x[T*sr:(T+8)*sr]*0;x=x[:T*sr];x/=np.abs(x).max();x=np.tanh(x*2.1)/np.tanh(2.1)
m=3*sr;a=np.linspace(0,np.pi/2,m)[:,None];h=x[:m].copy();x[-m:]=x[-m:]*np.cos(a)+h*np.sin(a)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i','-','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar',str(sr),'-c:a','libmp3lame','-b:a','128k',sys.argv[1]],input=x.astype(np.float32).tobytes(),check=True)
