"""Sprecher Bonzenbon #01 (Piper-Stimme „Thorsten“, CC0, piper-tts).
Aufruf: python3 make_vo.py <Ordner mit vits-piper-de_DE-thorsten-high>"""
import sys, json, os
import numpy as np, soundfile as sf
from piper_tts import PiperVoice, SynthesisConfig
M=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
# (Szene, gesprochener Text, Untertitel; | trennt Untertitel-Häppchen)
LINES=[
("hook","Du zahlst sieben Euro fünfzig für deinen Döner.","Du zahlst|7,50 € für|deinen Döner."),
("hook","Aber was verdient der Laden wirklich daran?","Aber was verdient|der Laden wirklich|daran?"),
("tax","Rechnen wir nach. Zuerst kassiert das Finanzamt: neunundvierzig Cent.","Rechnen wir nach.|Zuerst kassiert|das Finanzamt:|49 Cent."),
("meat","Dann das Kalbfleisch: zwei Euro.","Dann das|Kalbfleisch:|2 Euro."),
("veg","Brot, Salat, Soße und Verpackung: achtzig Cent.","Brot, Salat,|Soße und|Verpackung:|80 Cent."),
("staff","Der größte Brocken ist aber gar nicht das Fleisch. Es sind die Leute hinter der Theke: zwei Euro und drei Cent.","Der größte Brocken|ist aber gar nicht|das Fleisch.|Es sind die Leute|hinter der Theke:|2,03 Euro."),
("rent","Miete, Strom und alles andere im Laden: ein Euro und neun Cent.","Miete, Strom|und alles andere|im Laden:|1,09 Euro."),
("bank","Und neunundzwanzig Cent gehen für Kredit und Kartenzahlung drauf.","Und 29 Cent|gehen für Kredit und|Kartenzahlung drauf."),
("profit","Übrig bleiben: achtzig Cent.","Übrig bleiben:|80 Cent."),
("profit","Und davon muss der Chef selbst noch leben.","Und davon muss|der Chef selbst|noch leben."),
("many","Und das auch nur, wenn er hundertfünfzig Gerichte am Tag verkauft.","Und das auch nur,|wenn er|150 Gerichte|am Tag verkauft."),
("knife","Schneidet er das Fleisch nur ein bisschen zu dick, sind davon gleich dreiunddreißig Cent weg.","Schneidet er|das Fleisch nur|ein bisschen zu dick,|sind davon gleich|33 Cent weg."),
("ayran","Und genau deshalb hörst du an der Theke immer diese eine Frage.","Und genau deshalb|hörst du an der Theke|immer diese|eine Frage."),
("ayran2","Getränk dazu?","Getränk dazu?"),
("ayran2","Denn an einem Ayran für zwei Euro fünfzig bleiben rund ein Euro fünfunddreißig hängen. Mehr als am ganzen Döner!","Denn an einem Ayran|für 2,50 €|bleiben rund|1,35 € hängen.|Mehr als am|ganzen Döner!"),
("bon","Und hier ist dein [[ bˈɔŋ ]].","Und hier ist|dein Bon."),
("bon","Welchen Preis soll ich als Nächstes zerlegen?","Welchen Preis|soll ich als Nächstes|zerlegen?"),
]
voice=PiperVoice.load(f"{M}/de_DE-thorsten-high.onnx")
CFG=SynthesisConfig(length_scale=1.06,noise_scale=0.6,noise_w_scale=0.7)
GAP={"hook":.25,"profit":.4,"ayran":.4}
t=.15; out=[]; prev=None
for i,(s,x,c) in enumerate(LINES):
    ch=list(voice.synthesize(x,CFG)); y=np.concatenate([c_.audio_float_array for c_ in ch]); sr=ch[0].sample_rate
    nz=np.where(np.abs(y)>.012)[0]; y=y[max(0,nz[0]-400):nz[-1]+2400]
    sf.write(f"{H}/audio/vo/{i:02d}.wav",y,sr)
    if prev: t+= GAP.get(prev,.32) if s!=prev else .2
    d=len(y)/sr; out.append(dict(i=i,scene=s,start=round(t,3),dur=round(d,3),text=x,cap=c.split("|"))); t+=d; prev=s
json.dump(out,open(f"{H}/audio/timing.json","w"),ensure_ascii=False,indent=1)
for o in out: print(o["i"],o["scene"],o["start"],o["dur"])
print("Ende",t)
