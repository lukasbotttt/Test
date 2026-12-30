"""Halle, Orgel, Effekte (synthetisch, lizenzfrei) + Stimmen -> audio/mix.wav, Mundbewegung -> audio/env.json"""
import json, os, numpy as np, soundfile as sf
H=os.path.dirname(os.path.abspath(__file__)); SR=48000; r=np.random.default_rng(4)
L=json.load(open(H+"/audio/timing.json")); DUR=L[-1]["start"]+L[-1]["dur"]+4.1; N=int(DUR*SR)
tt=lambda d: np.arange(int(d*SR))/SR
def put(b,x,t,v=1):
    i=max(0,int(t*SR)); e=min(len(b),i+len(x)); b[i:e]+=x[:e-i]*v
def band(d,lo,hi):
    n=int(d*SR); F=np.fft.rfft(r.standard_normal(n)); f=np.fft.rfftfreq(n,1/SR); F*=np.exp(-((np.log(f+1)-np.log(np.sqrt(lo*hi)))/np.log(hi/lo)*2)**2); y=np.fft.irfft(F,n); return y/np.abs(y).max()
def lp(x,k): return np.convolve(x,np.ones(k)/k,"same")
m=lambda n:440*2**((n-69)/12)
def organ(n,d): x=tt(d); f=m(n); v=1+.004*np.sin(2*np.pi*6*x); return sum(a*np.sin(2*np.pi*f*h*x*v) for h,a in((1,1),(2,.6),(3,.35),(4,.25),(6,.12)))*np.minimum(1,np.minimum(x/.01,(d-x)/.04))
def kick(): x=tt(.3); return np.sin(2*np.pi*np.cumsum(48+110*np.exp(-x*35))/SR)*np.exp(-x*11)
def clap(): x=tt(.16); return band(.16,900,4000)*np.exp(-x*28)
def boom(): x=tt(1.1); return np.tanh(2.6*np.sin(2*np.pi*np.cumsum(42+90*np.exp(-x*14))/SR))*np.exp(-x*3.4)
def whoosh(d=.3): x=tt(d); return band(d,500,4000)*np.sin(np.pi*x/d)**2
def beep(d): x=tt(d); return np.sin(2*np.pi*1000*x)*np.minimum(1,np.minimum(x/.004,(d-x)/.004))
def crowd(d=1.5,lo=280,hi=900): x=tt(d); return band(d,lo,hi)*np.sin(np.pi*np.minimum(1,x/d)**.55)**1.3
def scratch(): x=tt(.38); return band(.38,700,5000)*np.abs(np.sin(2*np.pi*7*x**.7))*np.exp(-x*4)
def crash(): x=tt(.7); return band(.7,120,3000)*np.exp(-x*7)+.8*np.sin(2*np.pi*70*x)*np.exp(-x*12)
def ding(f=1568): x=tt(.6); return (np.sin(2*np.pi*f*x)+.4*np.sin(2*np.pi*f*2.76*x))*np.exp(-x*7)
def buzz(): x=tt(.9); return np.tanh(3*(np.sin(2*np.pi*196*x)+np.sin(2*np.pi*233*x)))*np.minimum(1,np.minimum(x/.01,(.9-x)/.05))
def engine(d): x=tt(d); return np.tanh(2*np.sin(2*np.pi*58*x+2*np.sin(2*np.pi*11*x)))*np.sin(np.pi*x/d)
def squeak(): x=tt(.16); return np.sin(2*np.pi*np.cumsum(1500+700*np.sin(np.pi*x/.16))/SR)*np.sin(np.pi*x/.16)
def sip(): x=tt(.7); return band(.7,2500,7000)*np.sin(np.pi*x/.7)*(.6+.4*np.sin(2*np.pi*23*x))
# Orgelriff wie im Stadion
mus=np.zeros(N); B=60/116; mel=[60,None,64,None,67,None,64,67, 69,None,67,None,64,60,None,None, 65,None,69,None,72,None,69,72, 71,None,67,None,62,67,None,None]
b=0
while b*B/2<DUR:
    t=b*B/2; n=mel[b%32]
    if n: put(mus,organ(n,B*.42),t,.16); put(mus,organ(n-12,B*.42),t,.07)
    if b%4==0: put(mus,kick(),t,.9)
    if b%4==2: put(mus,clap(),t,.55)
    if b%2==0: put(mus,organ([36,36,41,43][(b//8)%4]+(7 if b%4==2 else 0),B*.6),t,.22)
    b+=1
mus/=np.abs(mus).max(); g=np.ones(N)
def mute(a,b): g[int(max(0,a)*SR):int(b*SR)]=0
E=lambda i:L[i]["start"]+L[i]["dur"]
mute(E(10)-.05,L[15]['start']-.05); mute(E(17)+1.2,E(18))
g=lp(g,1400)
fx=np.zeros(N); hall=band(DUR,150,900)*.05; fx+=hall*(1+.3*np.sin(np.arange(N)/SR*.9))
put(fx,buzz(),0,.16); put(fx,boom(),0,.4)
def knock(): x=tt(.14); return (np.sin(2*np.pi*190*x)+.6*np.sin(2*np.pi*430*x))*np.exp(-x*32)
def tick(): x=tt(.05); return band(.05,2500,8000)*np.exp(-x*90)
def cry(): x=tt(.8); return np.tanh(2*np.sin(2*np.pi*np.cumsum(620+160*np.sin(2*np.pi*3.2*x))/SR))*np.sin(np.pi*x/.8)
def slam(): x=tt(.35); return band(.35,90,900)*np.exp(-x*13)
def chime(): return sum(np.pad(ding(f)*.6,(int(j*.09*SR),int((3-j)*.09*SR))) for j,f in enumerate((1046,1318,1568,2093)))
def sea(d): x=tt(d); return band(d,300,3500)*(.55+.45*np.sin(2*np.pi*.45*x-1))*np.minimum(1,np.minimum(x/.15,(d-x)/.2))
def splat(): x=tt(.35); return band(.35,150,1400)*np.exp(-x*12)*(1+.6*np.sin(2*np.pi*31*x))
def drone(d): x=tt(d); return (np.sin(2*np.pi*55*x)+.7*np.sin(2*np.pi*58.3*x))*(x/d)**1.5*.6
def cricket(): x=tt(.5); return np.sin(2*np.pi*4300*x)*(np.sin(2*np.pi*26*x)>0)*np.sin(np.pi*x/.5)
for l in L:
    a,d=l["start"],l["dur"]; k=l["cut"]; c=a+d*l["cf"]
    if l["beep"]: put(fx,beep(l["beep"][1]),a+l["beep"][0]+.02,.2)
    if k: put(fx,whoosh(),c-.18,.4)
    if k and k!="beach": put(fx,crowd(),a+d-.25,.36); put(fx,ding(),a+d-.05,.14)
    if k=="beach": put(fx,sea(d*.45+.3),c,.35)
    if k=="lasa": put(fx,splat(),c+.18,.7)
    if k=="brain": [put(fx,cricket(),c+.2+j*.75,.05) for j in range(2)]
    if k=="brush": [put(fx,band(.12,2500,7000)*.6,c+.15+j*.2,.25) for j in range(6)]
for i in (1,4,6,9): put(fx,chime(),L[i]["start"]-.15,.16)
put(fx,whoosh(.4),E(10)+.12,.4); put(fx,crash(),E(10)+.5,.85); put(fx,boom(),E(10)+.5,.5)
put(fx,scratch(),E(12)-.05,.4); put(fx,drone(.95),E(13),.5)
z=L[14]; [put(fx,boom(),z["start"]+z["dur"]*q,.45) for q in (.22,.55,.97)]; put(fx,crowd(2.0,250,1100),E(14),.65)
put(fx,crowd(1.6,280,900),E(17)+.15,.4); put(fx,chime(),E(17)+.45,.16)
put(fx,sea(DUR-L[18]["start"]-2.6),L[18]["start"]-.35,.4)
e13=E(18); put(fx,sip(),e13+.05,.12); put(fx,boom(),e13+.85,.5); put(fx,crowd(2.0),e13+.9,.3)
vo=np.zeros(N); env={}
F=int(DUR*30)
for l in L:
    y,sr=sf.read(f"{H}/audio/vo/{l['i']:02d}.wav"); y=np.interp(np.arange(int(len(y)*SR/sr))*sr/SR,np.arange(len(y)),y); y*=.16/np.sqrt(np.mean(y[np.abs(y)>.02]**2)); put(vo,y,l["start"])
act=(lp(np.abs(vo),2400)>.008).astype(float); duck=1-.6*lp(lp(act,6000),6000)
mix=mus*.30*g*duck+fx*.9+np.tanh(vo*1.6)*.95
mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR)); mix=np.tanh(mix); sf.write(H+"/audio/mix.wav",np.stack([mix,mix],1)/np.abs(mix).max()*.95,SR)
e=[float(np.sqrt(np.mean(vo[int(f/30*SR):int((f+1)/30*SR)+1]**2))) for f in range(F)]; q=np.percentile(e,93)
json.dump(dict(dur=DUR,frames=F,env=[round(min(1,v/q),2) for v in e],lines=L),open(H+"/audio/env.json","w"),ensure_ascii=False); print("Dauer",round(DUR,2),"Frames",F)
