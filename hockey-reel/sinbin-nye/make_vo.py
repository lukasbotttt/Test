"""Stimmen „The Sin Bin“ Silvester (Kokoro-82M, Apache-2.0, über kokoro-onnx, lokal).
Aufruf: python3 make_vo.py <Ordner mit kokoro-v1.0.onnx + voices-v1.0.bin>"""
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
# Stimme: (Sprecher, Tempo, Tonhöhe)
V={"zig":("bm_fable",.98,.97),"steve":("bm_george",.92,.80),"mom":("af_bella",1.12,.93),"gary":("am_onyx",.98,.97),"tuna":("am_fenrir",1.12,.90),"flow":("am_puck",1.10,1.07)}
# (wer, Text, Untertitel, Pause danach, Einspieler); <beep> = Piepton
LINES=[
("gary","Last penalty of the year. And I get you two.","Last penalty|of the year.|And I get|YOU TWO.",.3,""),
("flow","New year, brand new me!","New year,|BRAND NEW ME!",.2,""),
("tuna","Thank God! The old you skated like a shopping cart!","THANK GOD!|The old you|skated like a|SHOPPING CART!",.4,"cart:.42"),
("flow","What's your resolution, Tuna? Finding your neck?","What’s your|resolution, Tuna?|Finding|YOUR NECK?",.45,"neck:.58"),
("tuna","I'm joining a gym!","I’m joining|A GYM!",.2,""),
("flow","The gym already filed a restraining order!","The gym already|filed a|RESTRAINING ORDER!",.45,"gym:.3"),
("tuna","You absolute <beep> doorknob!","You absolute|#@%&!|DOORKNOB!",.3,""),
("flow","Gary! What's your resolution?","GARY!|What’s your|resolution?",.25,""),
("gary","Never see you muppets again. Same as every year.","Never see you|MUPPETS again.|Same as|EVERY YEAR.",.5,"list:.55"),
("tuna","Five seconds! Say something nice!","FIVE SECONDS!|Say something|NICE!",.4,""),
("flow","You smell... consistent!","You smell...|CONSISTENT!",.5,""),
("tuna","Aww, shampoo!","Awww,|SHAMPOO!",1.15,""),
("tuna","Happy New Year!","HAPPY|NEW YEAR!",1.35,""),
("zig","Happy New Year, Theev.","Happy New Year,|THTEVE.",.3,""),
("steve","Every single year.","EVERY.|SINGLE.|YEAR.",.55,""),
("flow","This is our year, Tuna!","This is|OUR YEAR, Tuna!",1.65,""),
("gary","Two minutes.","TWO MINUTES.",.25,""),
("tuna","For what?","For WHAT?!",.45,""),
("gary","For existing.","For|EXISTING.",.7,""),
("flow","Ten seconds! New record!","TEN SECONDS!|New RECORD!",0,""),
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
