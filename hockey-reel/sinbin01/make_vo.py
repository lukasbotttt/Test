"""Stimmen „The Sin Bin“ #1 (Kokoro-82M, Apache-2.0, über kokoro-onnx, lokal).
Aufruf: python3 make_vo.py <Ordner mit kokoro-v1.0.onnx + voices-v1.0.bin>"""
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
# Stimme: (Sprecher, Tempo, Tonhöhe)
V={"gary":("am_onyx",.98,.97),"tuna":("am_fenrir",1.12,.90),"flow":("am_puck",1.10,1.07)}
# (wer, Text, Untertitel, Pause danach, Einspieler); <beep> = Piepton
LINES=[
("gary","Two minutes each. The other box is broken. You're sharing.","Two minutes each.|The other box|is broken.|You’re sharing.",.25,""),
("tuna","Oh great. Two minutes with a traffic cone.","Oh great.|Two minutes with|a TRAFFIC CONE.",.15,""),
("flow","Traffic cone? Buddy, you got passed by the Zamboni!","Traffic cone?|Buddy, you got|passed by the|ZAMBONI!",.3,"zam"),
("tuna","That Zamboni has more goals than you!","That Zamboni has|MORE GOALS|than you!",.3,"top"),
("flow","You skate like a shopping cart with a bad wheel!","You skate like a|SHOPPING CART|with a bad wheel!",.3,"cart"),
("tuna","You absolute <beep> duster! The bench has a dent shaped like your ass!","You absolute|#@%&!|DUSTER!|The bench has a dent|shaped like|YOUR ASS!",.35,"bench"),
("flow","Your slap shot is so slow, it has a layover in Denver!","Your slap shot|is so slow,|it has a LAYOVER|IN DENVER!",.35,"air"),
("tuna","Your hands are so bad, your gloves asked for a trade!","Your hands|are so bad,|your GLOVES asked|for a TRADE!",.45,"glove"),
("gary","Boys. I've watched both of you play.","Boys.|I’ve watched|both of you play.",.65,""),
("gary","The puck should press charges.","The puck should|PRESS CHARGES.",1.25,""),
("flow","Damn, Gary.","Damn, Gary.",.35,""),
("tuna","Gary's a beauty.","Gary’s a BEAUTY.",.35,""),
("gary","Time's up. Get out of my box, you plugs.","Time’s up.|Get out of my box,|you PLUGS.",2.1,""),
("gary","Every. Single. Week.","Every.|Single.|Week.",0,""),
]
tts=Kokoro(M+"/kokoro-v1.0.onnx",M+"/voices-v1.0.bin")
def say(t,w):
    s,v,p=V[w]; y,sr=tts.create(t,voice=s,speed=v/p,lang="en-us"); y=np.asarray(y,np.float32).ravel()
    y=np.interp(np.arange(0,len(y)-1,p),np.arange(len(y)),y); nz=np.where(np.abs(y)>.012)[0]
    return y[max(0,nz[0]-300):nz[-1]+1800],sr
t=.2; out=[]
for i,(w,x,c,g,cut) in enumerate(LINES):
    parts=[say(p.strip(),w) for p in x.split("<beep>")]; sr=parts[0][1]; beep=None; y=parts[0][0]
    if len(parts)>1:
        beep=[round(len(y)/sr,3),.42]; y=np.concatenate([y,np.zeros(int(.46*sr)),parts[1][0]])
    y=y/np.abs(y).max()*.9; sf.write(f"{H}/audio/vo/{i:02d}.wav",y,sr); d=len(y)/sr
    out.append(dict(i=i,scene=w,who=w,start=round(t,3),dur=round(d,3),text=x,cap=c.split("|"),cut=cut,beep=beep)); print(i,w,round(t,2),round(d,2)); t+=d+g
json.dump(out,open(H+"/audio/timing.json","w"),ensure_ascii=False,indent=1); print("Ende",round(t,2))
