"""Stimmen „The Sin Bin“ #6 (Kokoro-82M, Apache-2.0, über kokoro-onnx, lokal).
Aufruf: python3 make_vo.py <Ordner mit kokoro-v1.0.onnx + voices-v1.0.bin>"""
import sys, json, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
M=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
# Stimme: (Sprecher, Tempo, Tonhöhe)
V={"coach":("am_michael",1.16,.87),"sad":("am_michael",.92,.90),"ref":("am_eric",1.06,1.03),"zig":("bm_fable",.98,.97),"steve":("bm_george",.92,.80),"mom":("af_bella",1.12,.93),"gary":("am_onyx",.98,.97),"tuna":("am_fenrir",1.12,.90),"flow":("am_puck",1.10,1.07)}
# (wer, Text, Untertitel, Pause danach, Einspieler); <beep> = Piepton
LINES=[
("coach","Listen up, you two traffic cones!","LISTEN UP,|you two|TRAFFIC CONES!",.25,""),
("flow","Coach? You got a penalty?","COACH?|You got a|PENALTY?",.2,""),
("coach","I threw a bench at the ref!","I threw|A BENCH|at THE REF!",.45,"bench:.3"),
("coach","Kevin! You skate like a fridge falling down the stairs!","KEVIN!|You skate like|A FRIDGE|falling down|THE STAIRS!",.4,"fridge:.38"),
("tuna","Thanks, coach.","Thanks, COACH.",.25,""),
("coach","Flow! Your shot couldn't break a wet napkin!","FLOW!|Your shot|couldn’t break|a WET NAPKIN!",.45,"napkin:.42"),
("flow","It was a thick napkin!","It was a|THICK NAPKIN!",.3,""),
("coach","Here's the plan! Score more goals than them!","Here’s|THE PLAN!|Score MORE GOALS|than THEM!",.45,"plan:.38"),
("tuna","Wow. Genius.","Wow.|GENIUS.",.3,""),
("gary","Easy, coach. Your blood pressure.","EASY, coach.|Your BLOOD|PRESSURE.",.25,""),
("coach","My blood pressure is fine!","My BLOOD|PRESSURE|IS FINE!",.35,""),
("flow","What's our record again?","What’s our|RECORD again?",.35,""),
("coach","Zero and <beep> nineteen!","ZERO and|#@%&!|NINETEEN!",.35,""),
("tuna","So, we're due!","So...|WE’RE DUE!",1.5,""),
("coach","<sad>I could have been a dentist.","I could have been|A DENTIST.",.6,"dent:.45"),
("tuna","In hockey? You'd be a billionaire!","In HOCKEY?|You’d be a|BILLIONAIRE!",1.3,""),
("flow","Where is he going?","Where is|he GOING?",.3,""),
("gary","Dental school.","DENTAL SCHOOL.",.75,""),
("coach","Open wide, Kevin!","OPEN WIDE,|KEVIN!",0,""),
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
