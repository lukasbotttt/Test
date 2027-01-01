"""Baut scene.js: Figuren + Strafbank aus ../sinbin01/scene.js, Mimik/Untertitel aus ../sinbin02/ep.js, Coach + Schiri + Ablauf aus coach.js/ref.js/ep.js"""
s=open('../sinbin01/scene.js').read(); e2=open('../sinbin02/ep.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
r('Sin Bin #1','Sin Bin #6')
i=s.index("let R=7;"); s=s[:i]+open('ref.js').read()+open('coach.js').read()+s[i:]
r('translate(540 690)"><g id="gary"','translate(540 600)"><g id="gary"')
r('translate(275 965)','translate(205 965)'); r('translate(805 965)','translate(890 965)')
r('translate(90 1000)','translate(20 1000)'); r('translate(1010 1000)','translate(1060 1000)')
r('<rect x="-700" y="1330" width="2480" height="1400"','<g transform="translate(540 1000)"><g id="coach"><g transform="scale(.95)">${body.coach}<g class="hd-coach">${HEAD.coach()}</g></g><g id="drl" opacity="0">${drill}</g></g></g>\n<rect x="-700" y="1330" width="2480" height="1400"')
a=s.index("const CUT={"); s=s[:a]+open('ep.js').read()
s+=e2[e2.index("const WGT="):]
r("rest=l.dur-b-bd-.04,wr=w.slice(2),sr=wr.reduce((a,b)=>a+b);seg=[[0,b],[b,b+bd]];","n=l.cap.indexOf('#@%&!'),rest=l.dur-b-bd-.04,wr=w.slice(n+1),sr=wr.reduce((a,b)=>a+b),wv=w.slice(0,n),sv=wv.reduce((a,b)=>a+b);let q0=0;seg=wv.map(v=>[q0,q0+=v/sv*b]);seg.push([b,b+bd]);")
r("mom:'#FF8FC2'}","coach:'#6FE39A'}"); r("mom:78}","coach:80}")
r('const t=f/30;tl.time(t);','const t=f/30;tl.time(t);extra(t);')
r("'translate(${540-cam.x*cam.s} ${820-cam.y*cam.s})".replace("'","`"),"`translate(${540-cam.x*cam.s+Math.sin(t*61)*kd.s} ${820-cam.y*cam.s+Math.cos(t*53)*kd.s})")
a=s.index(" const shock="); b=s.index("\n",a); s=s[:a]+" const shock=(t>L[13].start+.5&&t<L[14].start)||t>L[18].start-.2;"+s[b:]
a=s.index("  const m=talk==='mom'"); b=s.index("  qa('.pup-'+w)",a)
s=s[:a]+"""  const m=talk==='coach'||shock||(l&&(l.i===14||l.i===13)),i9=l?l.i:0,gone=i9===15&&t>end(l)+.5||i9===16||i9===17,look=w==='coach'?(i9===3||i9===18||i9===15?[-14,4]:i9===5||i9===6||i9===11?[14,4]:i9===9?[6,-15]:i9===14?[0,13]:[0,3]):w==='gary'?(gone?[0,14]:m?[0,12]:[0,6]):w==='tuna'?(gone?[14,10]:m?[14,-3]:[14,0]):gone?[-14,10]:m?[-14,-3]:[-14,0];
"""+s[b:]
r("const wide=w==='gary'&&t>end(L[12])-.1&&t<L[13].start+.9,","const wide=(w==='coach'&&!(t>L[14].start-.25&&t<end(L[15])))||(w==='gary'&&shock),")
r("amp=w==='gary'?3:w==='mom'?13:9;","amp=w==='gary'?3:w==='coach'?(l&&l.i===14?3:16):9;")
r("(w==='gary'||w==='mom'?0:-8)","(w==='gary'?0:w==='coach'?-6:-8)")
s=s.replace("w!=='mom'?-26","w!=='coach'?-26").replace("(tuna|flow|gary|mom)$","(tuna|flow|gary|coach)$")
r("/lid-(g3|gp2)/","/lid-(none)/")
a=s.index(" q('#fing2')"); b=s.index("\n",a); s=s[:a]+s[b+1:]
a=s.index(" q('#h1')"); b=s.index("\n qa('.sweat2')",a); s=s[:a]+s[b+1:]
r("half=w==='gary'&&!wide","half=(w==='gary'||w==='coach')&&!wide")
open('scene.js','w').write(s)
