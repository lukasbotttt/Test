"""Stimmen „The Sin Bin“ #4 (Kokoro-82M, Apache-2.0, über kokoro-onnx, lokal).
Aufruf: python3 make_vo.py <Ordner mit kokoro-v1.0.onnx + voices-v1.0.bin>"""
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
# Stimme: (Sprecher, Tempo, Tonhöhe)
V={"joy":("af_heart",1.08,1.04),"mad":("af_heart",1.2,.90),"mom":("af_bella",1.12,.93),"gary":("am_onyx",.98,.97),"tuna":("am_fenrir",1.12,.90),"flow":("am_puck",1.10,1.07)}
# (wer, Text, Untertitel, Pause danach, Einspieler); <beep> = Piepton
LINES=[
("tuna","Who the hell are you?","Who the HELL|are you?",.25,""),
("joy","Hi, friends! I'm Joy! Gary took the day off!","Hi, friends!|I’m JOY!|Gary took|the DAY OFF!",.3,"beach:.55"),
("joy","In my box, we only use kind words.","In my box,|we only use|KIND WORDS.",.3,""),
("flow","Kind words? Kevin's face looks like a dropped lasagna!","Kind words?|Kevin’s face|looks like a|DROPPED LASAGNA!",.35,"lasa:.45"),
("joy","Ooh! Let's turn that into a compliment!","Ooh! Let’s turn that|into a COMPLIMENT!",.25,""),
("flow","Fine. Kevin, you are a very brave lasagna.","Fine.|Kevin, you are|a VERY BRAVE|LASAGNA.",.4,""),
("joy","Beautiful! Kevin, your turn!","BEAUTIFUL!|Kevin, your turn!",.2,""),
("tuna","Flow, I love how your brain never gets in the way!","Flow, I love how|YOUR BRAIN|never gets|in the way!",.4,"brain:.42"),
("flow","You have four teeth! Your toothbrush works part time!","You have|FOUR TEETH!|Your toothbrush|works PART-TIME!",.4,"brush:.42"),
("joy","Okay, breathe! Let's do a trust fall!","Okay, breathe!|Let’s do a|TRUST FALL!",.25,""),
("tuna","Catch me, shampoo!","Catch me,|SHAMPOO!",1.15,""),
("flow","Nope.","NOPE.",.35,""),
("tuna","You <beep> wet noodle!","You|#@%&!|WET NOODLE!",.4,""),
("joy","Stop it.","Stop it.",.9,""),
("joy","<mad>You skate like furniture! You shoot like a lawn sprinkler! And you both smell like a wet divorce!","You skate like|FURNITURE!|You shoot like a|LAWN SPRINKLER!|And you both|smell like a|WET DIVORCE!",1.3,""),
("flow","She's one of us.","She’s|ONE OF US.",.35,""),
("tuna","That was beautiful.","That was|BEAUTIFUL.",.3,""),
("joy","<mad>Now hug, you <beep> pylons!","Now HUG, you|#@%&!|PYLONS!",1.5,""),
("gary","I'm gone for one day.","I’m gone|for ONE DAY.",0,""),
]
tts=Kokoro(M+"/kokoro-v1.0.onnx",M+"/voices-v1.0.bin")
def say(t,w):
    t=t.strip()
    s,v,p=V[w]; y,sr=tts.create(t,voice=s,speed=v/p,lang="en-us"); y=np.asarray(y,np.float32).ravel()
    y=np.interp(np.arange(0,len(y)-1,p),np.arange(len(y)),y); nz=np.where(np.abs(y)>.012)[0]
    return y[max(0,nz[0]-300):nz[-1]+1800],sr
t=.2; out=[]
for i,(w,x,c,g,cut) in enumerate(LINES):
    cut,_,cf=cut.partition(":")
    parts=[say(p,"mad" if "<mad>" in x else w) for p in x.replace("<mad>","").split("<beep>")]; sr=parts[0][1]; beep=None; y=parts[0][0]
    if len(parts)>1:
        beep=[round(len(y)/sr,3),.42]; y=np.concatenate([y,np.zeros(int(.46*sr)),parts[1][0]])
    y=y/np.abs(y).max()*.9; sf.write(f"{H}/audio/vo/{i:02d}.wav",y,sr); d=len(y)/sr
    out.append(dict(i=i,scene=w,who=w,start=round(t,3),dur=round(d,3),text=x.replace("<mad>",""),mad="<mad>" in x,cap=c.split("|"),cut=cut,cf=float(cf or 0),beep=beep)); print(i,w,round(t,2),round(d,2)); t+=d+g
json.dump(out,open(H+"/audio/timing.json","w"),ensure_ascii=False,indent=1); print("Ende",round(t,2))
