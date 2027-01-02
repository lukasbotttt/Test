"""Baut scene.js: Figuren + Strafbank aus ../sinbin01/scene.js, Mimik/Untertitel aus ../sinbin02/ep.js, Rookie + Ablauf aus rook.js/ep.js"""
s=open('../sinbin01/scene.js').read(); e2=open('../sinbin02/ep.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
r('Sin Bin #1','Sin Bin #7')
i=s.index("let R=7;"); s=s[:i]+open('rook.js').read()+s[i:]
r('translate(540 690)"><g id="gary"','translate(540 600)"><g id="gary"')
r('translate(275 965)','translate(205 965)'); r('translate(805 965)','translate(890 965)')
r('translate(90 1000)','translate(20 1000)'); r('translate(1010 1000)','translate(1060 1000)')
r('<rect x="-700" y="1330" width="2480" height="1400"','<g transform="translate(540 1040)"><g id="rook"><g transform="scale(.86)">${body.rook}<g class="hd-rook">${HEAD.rook()}</g></g></g></g>\n<rect x="-700" y="1330" width="2480" height="1400"')
a=s.index("const CUT={"); s=s[:a]+open('ep.js').read()
s+=e2[e2.index("const WGT="):]
r("rest=l.dur-b-bd-.04,wr=w.slice(2),sr=wr.reduce((a,b)=>a+b);seg=[[0,b],[b,b+bd]];","n=l.cap.indexOf('#@%&!'),rest=l.dur-b-bd-.04,wr=w.slice(n+1),sr=wr.reduce((a,b)=>a+b),wv=w.slice(0,n),sv=wv.reduce((a,b)=>a+b);let q0=0;seg=wv.map(v=>[q0,q0+=v/sv*b]);seg.push([b,b+bd]);")
r("mom:'#FF8FC2'}","rook:'#FFB04D'}"); r("mom:78}","rook:72}")
r('const t=f/30;tl.time(t);','const t=f/30;tl.time(t);extra(t);')
r("'translate(${540-cam.x*cam.s} ${820-cam.y*cam.s})".replace("'","`"),"`translate(${540-cam.x*cam.s+Math.sin(t*61)*kd.s} ${820-cam.y*cam.s+Math.cos(t*53)*kd.s})")
a=s.index(" const shock="); b=s.index("\n",a); s=s[:a]+" const fear=t>end(L[15])-.1,shock=(t>end(L[4])-.1&&t<L[5].start)||(t>end(L[7])&&t<L[8].start)||(t>end(L[13])&&t<L[14].start)||fear;"+s[b:]
a=s.index("  const m=talk==='mom'"); b=s.index("  qa('.pup-'+w)",a)
s=s[:a]+"""  const m=talk==='rook'||shock||(l&&l.i===13),i9=l?l.i:0,sh=fear?Math.sin(t*48)*2:0,look=w==='rook'?([4,5,14].includes(i9)?[16,-3]:[8,19].includes(i9)?[0,-18]:i9===13||i9===15||i9===16?[0,0]:[-16,-3]):w==='gary'?(m?[0,13]:[0,6]):w==='tuna'?(m?[14+sh,4]:[14,0]):m?[-14+sh,4]:[-14,0];
"""+s[b:]
r("const wide=w==='gary'&&t>end(L[12])-.1&&t<L[13].start+.9,","const wide=w==='gary'&&(fear||(t>end(L[13])&&t<L[15].start)),")
r("amp=w==='gary'?3:w==='mom'?13:9;","amp=w==='gary'?3:w==='rook'?(l&&[13,15].includes(l.i)?1:12):9;")
r("(w==='gary'||w==='mom'?0:-8)","(w==='gary'?0:w==='rook'?-4:-8)")
s=s.replace("w!=='mom'?-26","w!=='rook'?-26").replace("(tuna|flow|gary|mom)$","(tuna|flow|gary|rook)$")
r("/lid-(g3|gp2)/","/lid-(none)/")
a=s.index(" q('#fing2')"); b=s.index("\n",a); s=s[:a]+s[b+1:]
a=s.index(" q('#h1')"); b=s.index("\n qa('.sweat2')",a); s=s[:a]+s[b+1:]
open('scene.js','w').write(s)
