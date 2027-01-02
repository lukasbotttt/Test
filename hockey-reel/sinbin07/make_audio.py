"""Halle, Orgel, Effekte (synthetisch, lizenzfrei) + Stimmen -> audio/mix.wav, Mundbewegung -> audio/env.json"""
import json, os, numpy as np, soundfile as sf
H=os.path.dirname(os.path.abspath(__file__)); SR=48000; r=np.random.default_rng(4)
L=json.load(open(H+"/audio/timing.json")); DUR=L[-1]["start"]+L[-1]["dur"]+3.9; N=int(DUR*SR)
tt=lambda d: np.arange(int(d*SR))/SR
def put(b,x,t,v=1):
    i=min(len(b),max(0,int(t*SR))); e=min(len(b),i+len(x)); b[i:e]+=x[:e-i]*v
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
E=lambda i:L[i]["start"]+L[i]["dur"]
mus/=np.abs(mus).max(); g=np.ones(N)
def mute(a,b): g[int(max(0,a)*SR):int(b*SR)]=0
mute(E(4)-.05,L[5]["start"]); mute(E(7)-.02,E(8)); mute(E(13)-.1,L[14]["start"]); mute(L[15]["start"]+.2,DUR)
g=lp(g,1400)
fx=np.zeros(N); hall=band(DUR,150,900)*.05; fx+=hall*(1+.3*np.sin(np.arange(N)/SR*.9))
put(fx,buzz(),0,.16); put(fx,boom(),0,.4)
def tick(): x=tt(.05); return band(.05,2500,8000)*np.exp(-x*90)
def rattle(d): x=tt(d); return band(d,1200,6000)*(np.sin(2*np.pi*17*x)>.3)*.6
def rocket(): x=tt(.5); return np.sin(2*np.pi*np.cumsum(700+1500*x)/SR)*np.sin(np.pi*x/.5)*.4
def bang(): x=tt(1.0); return band(1.0,90,2500)*np.exp(-x*6)+.5*band(1.0,3000,9000)*np.exp(-x*3)*(r.random(len(x))>.9)
def horn(): x=tt(.7); return np.tanh(2*np.sin(2*np.pi*np.cumsum(330+90*np.minimum(1,x*6)-160*np.maximum(0,x-.45))/SR)+np.sin(4*np.pi*np.cumsum(330+90*np.minimum(1,x*6))/SR))*np.minimum(1,np.minimum(x/.02,(.7-x)/.06))
def bonk(): x=tt(.5); return (np.sin(2*np.pi*310*x)+.6*np.sin(2*np.pi*790*x))*np.exp(-x*13)
def slide(): x=tt(.5); return np.sin(2*np.pi*np.cumsum(420+500*x)/SR)*np.sin(np.pi*x/.5)
def whistle(d=.5): x=tt(d); return (np.sin(2*np.pi*2900*x+5*np.sin(2*np.pi*38*x))+.25*band(d,2000,6000))*np.minimum(1,np.minimum(x/.01,(d-x)/.05))
def ring(): x=tt(.5); return (np.sin(2*np.pi*1250*x)+np.sin(2*np.pi*1560*x))*(np.sin(2*np.pi*18*x)>0)*.5
def boo(d): x=tt(d); f=150-18*x; return sum(np.sin(2*np.pi*np.cumsum(f*h+3*np.sin(2*np.pi*5*x+h))/SR)/h for h in(1,2,3))*np.sin(np.pi*x/d)**.5
def cricket(): x=tt(.5); return np.sin(2*np.pi*4300*x)*(np.sin(2*np.pi*26*x)>0)*np.sin(np.pi*x/.5)
def bark(): x=tt(.16); return np.tanh(3*np.sin(2*np.pi*np.cumsum(520-1500*x)/SR))*np.sin(np.pi*x/.16)
def kettle(d): x=tt(d); return (np.sin(2*np.pi*np.cumsum(900+1500*np.minimum(1,x/d*1.2))/SR)+.5*band(d,2500,8000))*(x/d)*np.minimum(1,(d-x)/.03)
def whine(d): x=tt(d); return np.tanh(2*np.sin(2*np.pi*np.cumsum(1700+500*np.minimum(1,x*3)+60*np.sin(2*np.pi*9*x))/SR))*np.minimum(1,np.minimum(x/.05,(d-x)/.05))
def sadtrb(): return np.concatenate([(lambda x:np.tanh(1.5*np.sin(2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*6*x)))/SR))*np.minimum(1,np.minimum(x/.02,(d-x)/.05)))(tt(d)) for f,d in((233,.24),(220,.24),(208,.24),(196,.7))])
def pop(): x=tt(.2); return np.sin(2*np.pi*np.cumsum(300+1400*x/.2)/SR)*np.sin(np.pi*x/.2)
def boing(): x=tt(.5); return np.sin(2*np.pi*np.cumsum(180+90*np.sin(2*np.pi*13*x))/SR)*np.exp(-x*6)
def chime(): return sum(np.pad(ding(f)*.6,(int(j*.09*SR),int((3-j)*.09*SR))) for j,f in enumerate((1046,1318,1568,2093)))
def cricket(): x=tt(.5); return np.sin(2*np.pi*4300*x)*(np.sin(2*np.pi*26*x)>0)*np.sin(np.pi*x/.5)
def creak(): x=tt(.6); return np.tanh(3*np.sin(2*np.pi*np.cumsum(140+60*np.sin(2*np.pi*2.2*x))/SR))*(np.sin(2*np.pi*31*x)>0)*np.sin(np.pi*x/.6)
def slurp(): x=tt(.6); return band(.6,900,5000)*(.5+.5*np.sin(2*np.pi*27*x))*np.sin(np.pi*x/.6)
def drone(d): x=tt(d); return (np.sin(2*np.pi*55*x)+.7*np.sin(2*np.pi*58.3*x))*np.sin(np.pi*x/d)*.6
for l in L:
    a,d=l["start"],l["dur"]; k=l["cut"]; c=a+d*l["cf"]
    if l["beep"]: put(fx,beep(l["beep"][1]),a+l["beep"][0]+.02,.2)
    if k: put(fx,whoosh(),c-.18,.4)
    if k and k!="pile": put(fx,crowd(),a+d-.25,.36); put(fx,ding(),a+d-.05,.13)
    if k=="stache": put(fx,squeak(),c+.35,.12)
    if k=="hip": put(fx,creak(),c+.15,.09)
put(fx,chime(),.05,.14); put(fx,chime(),L[2]["start"]-.15,.12); put(fx,scratch(),E(4)-.05,.4); put(fx,crowd(),E(7)-.1,.55)
put(fx,cricket(),E(13)+.02,.06); c=L[15]["start"]+L[15]["dur"]*.3; put(fx,boom(),c,.8); put(fx,crash(),c+.02,.4); put(fx,drone(4.2),c+.1,.4); put(fx,slurp(),E(15)+.5,.16)
put(fx,chime(),L[16]["start"]-.15,.14); z=E(19); put(fx,slurp(),z+.1,.16); put(fx,boom(),z+.75,.5); put(fx,crowd(2.0),z+.8,.35)
vo=np.zeros(N); env={}
F=int(DUR*30)
for l in L:
    y,sr=sf.read(f"{H}/audio/vo/{l['i']:02d}.wav"); y=np.interp(np.arange(int(len(y)*SR/sr))*sr/SR,np.arange(len(y)),y); y*=.16/np.sqrt(np.mean(y[np.abs(y)>.02]**2)); put(vo,y,l["start"])
act=(lp(np.abs(vo),2400)>.008).astype(float); duck=1-.6*lp(lp(act,6000),6000)
mix=mus*.30*g*duck+fx*.9+np.tanh(vo*1.6)*.95
mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR)); mix=np.tanh(mix); sf.write(H+"/audio/mix.wav",np.stack([mix,mix],1)/np.abs(mix).max()*.95,SR)
e=[float(np.sqrt(np.mean(vo[int(f/30*SR):int((f+1)/30*SR)+1]**2))) for f in range(F)]; q=np.percentile(e,93)
json.dump(dict(dur=DUR,frames=F,env=[round(min(1,v/q),2) for v in e],lines=L),open(H+"/audio/env.json","w"),ensure_ascii=False); print("Dauer",round(DUR,2),"Frames",F)
