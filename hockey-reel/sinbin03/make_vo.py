"""Stimmen „The Sin Bin“ #3 (Kokoro-82M, Apache-2.0, über kokoro-onnx, lokal).
Aufruf: python3 make_vo.py <Ordner mit kokoro-v1.0.onnx + voices-v1.0.bin>"""
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
# Stimme: (Sprecher, Tempo, Tonhöhe)
V={"zig":("bm_fable",.98,.97),"steve":("bm_george",.92,.80),"mom":("af_bella",1.12,.93),"gary":("am_onyx",.98,.97),"tuna":("am_fenrir",1.12,.90),"flow":("am_puck",1.10,1.07)}
# (wer, Text, Untertitel, Pause danach, Einspieler); <beep> = Piepton
LINES=[
("gary","Goalies don't even serve penalties.","Goalies don’t|even serve|PENALTIES.",.3,""),
("zig","I know. I just like it here.","I know.|I just LIKE IT here.",.5,""),
("flow","Dude. Is that a goal post?","Dude.|Is that a|GOALPOST?!",.25,""),
("zig","This is Steve. Steve has more saves than your whole defense, Kevin!","This is STEVE.|Steve has|MORE SAVES|than your|whole defense,|KEVIN!",.3,"saves:.34"),
("tuna","Hey! I block shots!","Hey!|I BLOCK SHOTS!",.15,""),
("zig","You block my view! Your ass has its own zip code!","You block|MY VIEW!|Your ass has|its own|ZIP CODE!",.4,"zip:.36"),
("flow","Ha! He got you, Kevin!","Ha!|He got you, KEVIN!",.12,""),
("zig","Quiet, shampoo! Steve scored more than you, and he is a <beep> pipe!","Quiet, SHAMPOO!|Steve scored more|than you, and he’s a|#@%&!|PIPE!",.4,""),
("flow","Steve isn't even real!","Steve isn’t|EVEN REAL!",.15,""),
("zig","Neither is your back check!","Neither is your|BACKCHECK!",.75,"miss:.42"),
("tuna","Does he ever blink?","Does he|EVER BLINK?",.3,""),
("gary","Not since two thousand nine.","Not since 2009.",.35,""),
("zig","Gary. I can hear your knees. They want to retire.","Gary.|I can hear|YOUR KNEES.|They want|to RETIRE.",.9,"knee:.45"),
("flow","I'm scared.","I’m SCARED.",.2,""),
("tuna","Me too, buddy.","Me too, buddy.",.5,""),
("zig","Steve says, one of you gets traded tonight.","Steve says,|one of you|gets TRADED|TONIGHT.",.7,""),
("gary","Okay. Everybody out!","Okay.|EVERYBODY OUT!",1.7,""),
("zig","Finally alone, Steve.","Finally alone,|STEVE.",.9,""),
("steve","I hate it here.","I HATE IT here.",0,""),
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
