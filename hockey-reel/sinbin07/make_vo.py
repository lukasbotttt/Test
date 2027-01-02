"""Stimmen „The Sin Bin“ #7 (Kokoro-82M, Apache-2.0, über kokoro-onnx, lokal).
Aufruf: python3 make_vo.py <Ordner mit kokoro-v1.0.onnx + voices-v1.0.bin>"""
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
# Stimme: (Sprecher, Tempo, Tonhöhe)
V={"rook":("am_echo",1.06,1.24),"coach":("am_michael",1.16,.87),"sad":("am_michael",.92,.90),"ref":("am_eric",1.06,1.03),"zig":("bm_fable",.98,.97),"steve":("bm_george",.92,.80),"mom":("af_bella",1.12,.93),"gary":("am_onyx",.98,.97),"tuna":("am_fenrir",1.12,.90),"flow":("am_puck",1.10,1.07)}
# (wer, Text, Untertitel, Pause danach, Einspieler); <beep> = Piepton
LINES=[
("rook","Oh my gosh! Are you Tuna?","OH MY GOSH!|Are you TUNA?",.2,""),
("tuna","Finally! A fan!","FINALLY!|A FAN!",.3,""),
("rook","My grandpa had your hockey card!","My GRANDPA|had your|HOCKEY CARD!",.45,"card:.35"),
("flow","He called you old!","He called you|OLD!",.3,""),
("rook","And you must be his wife!","And you must be|HIS WIFE!",.55,""),
("flow","I have a mustache coming in!","I have a|MUSTACHE|coming in!",.5,"stache:.42"),
("tuna","Listen, kid. I've been in this league for twenty years!","Listen, KID.|I’ve been in|this league for|TWENTY YEARS!",.3,""),
("rook","Wow! And nobody noticed?","WOW!|And NOBODY|noticed?",.35,""),
("gary","I like him.","I LIKE him.",.3,""),
("tuna","You little <beep> lunch box!","You little|#@%&!|LUNCHBOX!",.3,""),
("rook","Sir, should you be yelling with that hip?","SIR,|should you be|YELLING|with THAT HIP?",.5,"hip:.5"),
("flow","Can we keep him?","Can we|KEEP HIM?",.3,""),
("tuna","What are you in for, kid? Missing bedtime?","What are you|IN FOR, kid?|Missing|BEDTIME?",.35,""),
("rook","Just fighting.","Just|FIGHTING.",.5,""),
("flow","Fighting who?","Fighting WHO?",.3,""),
("rook","Their whole bench.","Their|WHOLE BENCH.",1.5,"pile:.3"),
("rook","Do you wanna be friends?","Do you wanna be|FRIENDS?",.45,""),
("tuna","Yes, sir.","YES, SIR.",.15,""),
("flow","Yes, sir!","YES, SIR!",.5,""),
("gary","Apple juice, sir?","APPLE JUICE,|SIR?",0,""),
]
tts=Kokoro(M+"/kokoro-v1.0.onnx",M+"/voices-v1.0.bin")
def say(t,w):
    s,v,p=V[w]; y,sr=tts.create(t,voice=s,speed=v/p,lang="en-gb" if s[0]=="b" else "en-us"); y=np.asarray(y,np.float32).ravel()
    y=np.interp(np.arange(0,len(y)-1,p),np.arange(len(y)),y); nz=np.where(np.abs(y)>.012)[0]
    return y[max(0,nz[0]-300):nz[-1]+1800],sr
t=.2; out=[]
for i,(w,x,c,g,cut) in enumerate(LINES):
    cut,_,cf=cut.partition(":")
    parts=[say(p.strip(),"sad" if "<sad>" in x else w) for p in x.replace("<sad>","").split("<beep>")]; sr=parts[0][1]; beep=None; y=parts[0][0]
    if len(parts)>1:
        beep=[round(len(y)/sr,3),.42]; y=np.concatenate([y,np.zeros(int(.46*sr)),parts[1][0]])
    y=y/np.abs(y).max()*.9; sf.write(f"{H}/audio/vo/{i:02d}.wav",y,sr); d=len(y)/sr
    out.append(dict(i=i,scene=w,who=w,start=round(t,3),dur=round(d,3),text=x.replace("<sad>",""),cap=c.split("|"),cut=cut,cf=float(cf or 0),beep=beep)); print(i,w,round(t,2),round(d,2)); t+=d+g
json.dump(out,open(H+"/audio/timing.json","w"),ensure_ascii=False,indent=1); print("Ende",round(t,2))
