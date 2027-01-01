"""Stimmen „The Sin Bin“ #5 (Kokoro-82M, Apache-2.0, über kokoro-onnx, lokal).
Aufruf: python3 make_vo.py <Ordner mit kokoro-v1.0.onnx + voices-v1.0.bin>"""
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
# Stimme: (Sprecher, Tempo, Tonhöhe)
V={"ref":("am_eric",1.06,1.03),"zig":("bm_fable",.98,.97),"steve":("bm_george",.92,.80),"mom":("af_bella",1.12,.93),"gary":("am_onyx",.98,.97),"tuna":("am_fenrir",1.12,.90),"flow":("am_puck",1.10,1.07)}
# (wer, Text, Untertitel, Pause danach, Einspieler); <beep> = Piepton
LINES=[
("tuna","Ref? What are you doing in here?","REF?!|What are you|doing IN HERE?",.25,""),
("ref","I called a tripping penalty. On myself.","I called a|TRIPPING PENALTY.|On MYSELF.",.4,"trip:.5"),
("flow","You missed more calls than my ex!","You missed|MORE CALLS|than MY EX!",.45,"phone:.4"),
("ref","I have perfect vision, ma'am.","I have|PERFECT VISION,|MA’AM.",.3,""),
("flow","Ma'am?","MA’AM?!",.35,""),
("ref","And sir, no dogs in the penalty box.","And sir,|NO DOGS|in the|penalty box.",.5,"dog:.3"),
("tuna","That's my beard, you <beep> zebra!","That’s|MY BEARD,|you|#@%&!|ZEBRA!",.3,""),
("gary","Doug. Read the chart.","DOUG.|Read the CHART.",.45,"chart:.45"),
("ref","Easy. That's a horse.","Easy.|That’s a HORSE.",.6,""),
("tuna","Even your guide dog boos you!","Even your|GUIDE DOG|BOOS YOU!",.6,"boo:.4"),
("ref","That's it! You are ejected!","THAT’S IT!|You are|EJECTED!",.35,""),
("gary","That's my coffee.","That’s|MY COFFEE.",.35,""),
("ref","Your coffee started it!","Your COFFEE|STARTED IT!",.45,""),
("gary","Time's up, Doug. The exit is right there.","TIME’S UP, Doug.|The EXIT is|RIGHT THERE.",1.5,""),
("tuna","Who gave that guy a whistle?","Who gave|THAT GUY|a WHISTLE?",.3,""),
("gary","Same guy who gave him the Zamboni.","Same guy|who gave him|the ZAMBONI.",1.0,"zam:.5"),
("flow","Run.","RUN.",0,""),
]
tts=Kokoro(M+"/kokoro-v1.0.onnx",M+"/voices-v1.0.bin")
def say(t,w):
    s,v,p=V[w]; y,sr=tts.create(t,voice=s,speed=v/p,lang="en-gb" if s[0]=="b" else "en-us"); y=np.asarray(y,np.float32).ravel()
    y=np.interp(np.arange(0,len(y)-1,p),np.arange(len(y)),y); nz=np.where(np.abs(y)>.012)[0]
    return y[max(0,nz[0]-300):nz[-1]+1800],sr
t=.2; out=[]
for i,(w,x,c,g,cut) in enumerate(LINES):
    cut,_,cf=cut.partition(":")
    parts=[say(p.strip(),w) for p in x.split("<beep>")]; sr=parts[0][1]; beep=None; y=parts[0][0]
    if len(parts)>1:
        beep=[round(len(y)/sr,3),.42]; y=np.concatenate([y,np.zeros(int(.46*sr)),parts[1][0]])
    y=y/np.abs(y).max()*.9; sf.write(f"{H}/audio/vo/{i:02d}.wav",y,sr); d=len(y)/sr
    out.append(dict(i=i,scene=w,who=w,start=round(t,3),dur=round(d,3),text=x,cap=c.split("|"),cut=cut,cf=float(cf or 0),beep=beep)); print(i,w,round(t,2),round(d,2)); t+=d+g
json.dump(out,open(H+"/audio/timing.json","w"),ensure_ascii=False,indent=1); print("Ende",round(t,2))
