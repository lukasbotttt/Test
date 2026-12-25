"""Musik + Effekte (synthetisch, lizenzfrei) + Sprecher -> audio/mix.wav, dazu Mundbewegung audio/env.json"""
import json, os, numpy as np, soundfile as sf
H=os.path.dirname(os.path.abspath(__file__)); SR=48000; r=np.random.default_rng(7)
L=json.load(open(H+"/audio/timing.json")); DUR=L[-1]["start"]+L[-1]["dur"]+3.4; N=int(DUR*SR)
S={}; [S.setdefault(l["scene"],l["start"]) for l in L]
def tt(d): return np.arange(int(d*SR))/SR
def put(b,x,t,v=1):
    i=int(t*SR); 
    if 0<=i<len(b): e=min(len(b),i+len(x)); b[i:e]+=x[:e-i]*v
def lp(x,k): return np.convolve(x,np.ones(k)/k,"same")
def pluck(f,d=.35): x=tt(d); return (np.sin(2*np.pi*f*x)+.35*np.sin(4*np.pi*f*x)*np.exp(-x*20)+.15*np.sin(2*np.pi*f*4*x)*np.exp(-x*40))*np.exp(-x*9)
def bass(f,d=.3): x=tt(d); return np.tanh(2*np.sin(2*np.pi*f*x))*np.exp(-x*6)*np.minimum(x/.004,1)
def kick(): x=tt(.3); return np.sin(2*np.pi*np.cumsum(48+120*np.exp(-x*35))/SR)*np.exp(-x*11)
def snap(): x=tt(.12); n=r.standard_normal(len(x)); return (n-lp(n,6))*np.exp(-x*45)
def shk(): x=tt(.04); n=r.standard_normal(len(x)); return (n-lp(n,3))*np.exp(-x*110)
def m(n): return 440*2**((n-69)/12)
mus=np.zeros(N); B=60/108
chords=[(45,[69,72,76]),(41,[69,72,77]),(43,[67,71,74]),(40,[68,71,76])]   # Am F G E
b=0
while b*B<DUR:
    t=b*B; root,ch=chords[(b//4)%4]
    if b%2==0: put(mus,kick(),t,.8)
    else: put(mus,snap(),t,.35)
    for k in range(2): put(mus,shk(),t+(k+.5*(k==1)*.12)*B/2,.12)
    put(mus,bass(m(root)),t,.38)
    if b%4 in(1,3): put(mus,bass(m(root+12),.15),t+B*.55,.25)
    pat=[0,1,2,1]
    put(mus,pluck(m(ch[pat[b%4]])),t+B*.55,.22); 
    if b%4==3: put(mus,pluck(m(ch[2]+12)),t+B*.05,.12)
    b+=1
a=S["minus"]; i0,i1=int((a-.35)*SR),int((a+1.3)*SR); mus[i0:i1]*=.12         # Stille vor der Pointe
i0=int((S["tv"]-.3)*SR); mus[i0:i0+int(1.3*SR)]*=.12
fx=np.zeros(N)
def coin(): x=tt(.7); return (np.sin(2*np.pi*1568*x)*(x<.07)+np.sin(2*np.pi*2093*x)*(x>=.07)*np.exp(-(x-.07).clip(0)*7))+.3*np.sin(2*np.pi*4186*x)*np.exp(-x*12)
def printer(d=.35): x=tt(d); n=r.standard_normal(len(x)); return (n-lp(n,5))*(np.sin(2*np.pi*42*x)>0)*.5+np.sign(np.sin(2*np.pi*310*x))*.12
def whoosh(): x=tt(.3); n=r.standard_normal(len(x)); return lp(n,7)*np.sin(np.pi*x/.3)**2*2.5
def boom(): x=tt(1.0); return np.tanh(2.5*np.sin(2*np.pi*np.cumsum(42+90*np.exp(-x*14))/SR))*np.exp(-x*3.5)
def pop(): x=tt(.09); return np.sin(2*np.pi*np.cumsum(350+700*x/.09)/SR)*np.sin(np.pi*x/.09)
def slice_(): x=tt(.25); n=r.standard_normal(len(x)); return (n-lp(n,2))*np.exp(-((x-.1)/.05)**2)+.3*np.sin(2*np.pi*5200*x)*np.exp(-x*18)
for s,t in S.items():
    if s!="hook": put(fx,whoosh(),t-.32,.28)
put(fx,boom(),0,.5); put(fx,coin(),.75,.2)
for l in L:
    if l["scene"] in("verleih","staat","miete","personal","rest"):
        e=l["start"]+l["dur"]; put(fx,coin(),e-.25,.16); put(fx,printer(),e-.1,.14)
W=lambda s,n:[l for l in L if l["scene"]==s][n]
z=W("rest",0); put(fx,boom(),z["start"]+z["dur"]-.2,.5)
z=W("minus",1); put(fx,boom(),z["start"]+z["dur"]*.62,.7)
z=W("pop",0)
for k in range(26): put(fx,pop(),z["start"]+.1+k*.055+r.uniform(0,.03),r.uniform(.06,.15))
z=W("pop",1); put(fx,pop(),z["start"]+z["dur"]*.38,.3); put(fx,pop(),z["start"]+z["dur"]*.78,.3)
z=W("pop",2); put(fx,coin(),z["start"]+.45,.25); put(fx,boom(),z["start"]+z["dur"]*.85,.45)
z=W("tv",0); put(fx,boom(),z["start"]+z["dur"]*.55,.5)
put(fx,printer(1.0),S["bon"]-.1,.16); put(fx,coin(),S["bon"]+1.0,.22)
vo=np.zeros(N)
for l in L:
    y,sr=sf.read(f"{H}/audio/vo/{l['i']:02d}.wav"); y=np.interp(np.arange(int(len(y)*SR/sr))*sr/SR,np.arange(len(y)),y); put(vo,y,l["start"])
vo/=np.abs(vo).max(); act=(lp(np.abs(vo),2400)>.01).astype(float); duck=1-.55*lp(lp(act,7200),7200)
mix=mus/np.abs(mus).max()*.42*duck+fx+vo*.95
mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR)); mix=np.tanh(mix*1.05); sf.write(H+"/audio/mix.wav",np.stack([mix,mix],1)/np.abs(mix).max()*.95,SR)
F=int(DUR*30); e=[float(np.sqrt(np.mean(vo[int(f/30*SR):int((f+1)/30*SR)+1]**2))) for f in range(F)]; q=np.percentile(e,95)
json.dump(dict(dur=DUR,frames=F,env=[round(min(1,v/q),2) for v in e],lines=L),open(H+"/audio/env.json","w"),ensure_ascii=False)
print("Dauer",DUR,"Frames",F)
