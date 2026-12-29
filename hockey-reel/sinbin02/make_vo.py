"""Stimmen „The Sin Bin“ #2 (Kokoro-82M, Apache-2.0, über kokoro-onnx, lokal).
Aufruf: python3 make_vo.py <Ordner mit kokoro-v1.0.onnx + voices-v1.0.bin>"""
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
# Stimme: (Sprecher, Tempo, Tonhöhe)
V={"mom":("af_bella",1.12,.93),"gary":("am_onyx",.98,.97),"tuna":("am_fenrir",1.12,.90),"flow":("am_puck",1.10,1.07)}
# (wer, Text, Untertitel, Pause danach, Einspieler); <beep> = Piepton
LINES=[
("flow","Hey Tuna, who's the old lady yelling at the glass?","Hey Tuna,|who’s the OLD LADY|yelling at the glass?",.25,""),
("tuna","Oh no. That's my mom.","Oh no.|That’s MY MOM.",.25,""),
("mom","Hey, Blondie! I've seen better hands on a broken clock!","Hey, BLONDIE!|I’ve seen|better hands|on a BROKEN CLOCK!",.35,"clock:.48"),
("flow","Ma'am, I'm a first round pick!","Ma’am, I’m a|FIRST ROUND PICK!",.15,""),
("mom","Of what? Your nose?","Of what?|YOUR NOSE?",.75,""),
("tuna","Ha! Get wrecked, you <beep> pylon!","Ha! Get wrecked, you|#@%&!|PYLON!",.12,""),
("mom","Shut up, Kevin!","Shut up,|KEVIN!",.7,""),
("flow","Kevin?","KEVIN?!",.45,""),
("mom","I drove you to practice for twelve years. For this?","I drove you|to practice|for 12 years.|For THIS?!",.25,"van:.3"),
("mom","You skate like you're looking for your car keys!","You skate like|you’re looking for|your CAR KEYS!",.3,"keys:.35"),
("mom","Your father left at the first intermission. Of your birth!","Your father left|at the first|intermission.|Of YOUR BIRTH!",.8,"birth:.3"),
("gary","Ma'am. Please step away from the glass.","Ma’am.|Please step away|from the glass.",.2,""),
("mom","Nice mug, Gary! It's the only hot thing that touched your lips since nineteen eighty-seven!","Nice mug, GARY!|It’s the only|HOT THING|that touched|your lips|SINCE 1987!",1.1,"phone:.42"),
("gary","She's good.","She’s good.",.45,""),
("tuna","Mom, please. I'm forty-one.","Mom, please.|I’m 41.",.2,""),
("mom","Then score a goal, you big dumb moose! Mommy loves you!","Then score a goal,|you big DUMB MOOSE!|Mommy loves you!",.55,""),
("flow","Can she adopt me?","Can she|ADOPT ME?",.55,""),
("gary","Two more minutes. For crying.","Two more minutes.|For CRYING.",0,""),
]
tts=Kokoro(M+"/kokoro-v1.0.onnx",M+"/voices-v1.0.bin")
def say(t,w):
    s,v,p=V[w]; y,sr=tts.create(t,voice=s,speed=v/p,lang="en-us"); y=np.asarray(y,np.float32).ravel()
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
