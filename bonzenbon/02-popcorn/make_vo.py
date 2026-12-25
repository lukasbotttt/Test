"""Sprecher Bonzenbon #02 (Piper-Stimme „Thorsten“, CC0, piper-tts).
Aufruf: python3 make_vo.py <Ordner mit vits-piper-de_DE-thorsten-high>"""
import sys, json, os
import numpy as np, soundfile as sf
from piper_tts import PiperVoice, SynthesisConfig
M=sys.argv[1]; H=os.path.dirname(os.path.abspath(__file__))
# (Szene, gesprochener Text, Untertitel; | trennt Untertitel-Häppchen)
LINES=[
("hook","Popcorn im Kino: sieben Euro fünfzig.","Popcorn im Kino:|7,50 €."),
("hook","Für ein bisschen Mais und ganz viel Luft? Was für eine Abzocke! Oder?","Für ein bisschen Mais|und ganz viel Luft?|Was für eine|Abzocke! Oder?"),
("ticket","Schauen wir erst mal auf dein Ticket. Sagen wir, es kostet zehn Euro.","Schauen wir erst|mal auf dein Ticket.|Sagen wir,|es kostet 10 €."),
("verleih","Fast die Hälfte geht direkt an den Filmverleih: vier Euro fünfzig.","Fast die Hälfte|geht direkt an|den Filmverleih:|4,50 €."),
("staat","Steuern und Filmabgabe: ein Euro.","Steuern und|Filmabgabe:|1 Euro."),
("miete","Miete, Leinwand und Technik: zwei Euro zwanzig.","Miete, Leinwand|und Technik:|2,20 €."),
("personal","Das Personal: ein Euro siebzig.","Das Personal:|1,70 €."),
("rest","Und Werbung und alles andere: ein Euro fünfzig.","Und Werbung|und alles andere:|1,50 €."),
("minus","Moment mal. Das sind ja mehr als zehn Euro!","Moment mal.|Das sind ja mehr|als 10 €!"),
("minus","Richtig. Das Kino macht mit deinem Ticket neunzig Cent Minus.","Richtig. Das Kino|macht mit deinem|Ticket 90 Cent|Minus."),
("pop","Und genau jetzt kommt das Popcorn.","Und genau jetzt|kommt das Popcorn."),
("pop","Die Zutaten kosten geschätzt dreißig Cent. Dazu neunundvierzig Cent Steuer.","Die Zutaten kosten|geschätzt 30 Cent.|Dazu 49 Cent|Steuer."),
("pop","Bleiben rund sechs Euro siebzig. Und davon sieht der Filmverleih keinen Cent.","Bleiben rund|6,70 €.|Und davon sieht|der Filmverleih|keinen Cent."),
("tv","Ein Kino ist also eigentlich ein Popcornladen. Mit einem verdammt großen Fernseher.","Ein Kino ist also|eigentlich ein|Popcornladen.|Mit einem verdammt|großen Fernseher."),
("bon","Und hier ist dein [[ bˈɔŋ ]].","Und hier ist|dein Bon."),
("bon","Jetzt sei ehrlich: Kaufst du Popcorn, oder schmuggelst du?","Jetzt sei ehrlich:|Kaufst du Popcorn,|oder schmuggelst du?"),
]
voice=PiperVoice.load(f"{M}/de_DE-thorsten-high.onnx")
CFG=SynthesisConfig(length_scale=1.06,noise_scale=0.6,noise_w_scale=0.7)
GAP={"hook":.3,"rest":.45,"minus":.45,"pop":.4}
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
