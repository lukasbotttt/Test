"""Baut scene.js: Figuren + Strafbank aus ../sinbin01/scene.js, Mimik/Untertitel aus ../sinbin02/ep.js, Ziggy + Steve + Ablauf aus zig.js/ep.js"""
s=open('../sinbin01/scene.js').read(); e2=open('../sinbin02/ep.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
r('Sin Bin #1','Sin Bin #3')
i=s.index("let R=7;"); s=s[:i]+open('zig.js').read()+s[i:]
r('translate(540 690)"><g id="gary"','translate(540 610)"><g id="gary"')
r('translate(275 965)','translate(205 965)'); r('translate(805 965)','translate(895 965)')
r('translate(90 1000)','translate(20 1000)'); r('translate(1010 1000)','translate(1060 1000)')
r('<rect x="-700" y="1330" width="2480" height="1400"','<g transform="translate(700 990)"><g id="steve">${STEVE("steve")}</g></g><g transform="translate(520 1010)"><g id="zig"><g transform="scale(.95)">${body.zig}<g class="hd-zig">${HEAD.zig()}</g></g></g></g>\n<rect x="-700" y="1330" width="2480" height="1400"')
a=s.index("const CUT={"); s=s[:a]+open('ep.js').read()
a=e2.index("const WGT="); s+=e2[a:]
r("seg=[],",  "seg=[],") if s.count("seg=[],")==1 else None
r("rest=l.dur-b-bd-.04,wr=w.slice(2),sr=wr.reduce((a,b)=>a+b);seg=[[0,b],[b,b+bd]];","n=l.cap.indexOf('#@%&!'),rest=l.dur-b-bd-.04,wr=w.slice(n+1),sr=wr.reduce((a,b)=>a+b),wv=w.slice(0,n),sv=wv.reduce((a,b)=>a+b);let q0=0;seg=wv.map(v=>[q0,q0+=v/sv*b]);seg.push([b,b+bd]);")
r("mom:'#FF8FC2'}","zig:'#7CF29A',steve:'#FF9A8A'}"); r("mom:78}","zig:84,steve:20}")
# Blicke und Schrecken
a=s.index(" const shock="); b=s.index("\n",a); s=s[:a]+" const shock=(t>end(L[9])-.1&&t<L[10].start)||(t>end(L[12])-.3&&t<L[16].start+.3);"+s[b:]
a=s.index("  const m=talk==='mom'"); b=s.index("  qa('.pup-'+w)",a)
s=s[:a]+"""  const m=talk==='zig'||shock,dr=shock?Math.sin(t*50)*2:0,look=w==='zig'?(l&&[3,5].includes(l.i)?[-15,4]:l&&[7,9].includes(l.i)?[16,2]:l&&l.i===12?[2,-16]:l&&l.i>=17?[17,0]:[0,0]):w==='steve'?(l&&l.i>=18?[0,0]:[Math.sin(t*1.7)*6,0]):w==='tuna'?(m?[14+dr,-2]:[14,-2]):w==='flow'?(m?[-14+dr,-2]:[-14,-2]):m?[0,12]:[0,8];
"""+s[b:]
r("const wide=w==='gary'&&t>end(L[12])-.1&&t<L[13].start+.9,","const wide=w==='zig'||(w==='gary'&&t>end(L[12])-.3&&t<L[15].start)||(w==='steve'&&t>L[17].start),")
r("amp=w==='gary'?3:w==='mom'?13:9;","amp=w==='gary'?3:w==='zig'?6:9;")
r("(w==='gary'||w==='mom'?0:-8)","(w==='gary'||w==='zig'||w==='steve'?0:-8)")
r("half=w==='gary'&&!wide","half=(w==='gary'||w==='steve')&&!wide")
s=s.replace("w!=='mom'?-26","w!=='zig'?-26").replace("(tuna|flow|gary|mom)$","(tuna|flow|gary|zig|steve)$")
r("/lid-(g3|gp2)/","/lid-(g3|s2)/")
a=s.index(" q('#fing2')"); b=s.index("\n",a); s=s[:a]+s[b+1:]
a=s.index(" q('#h1')"); b=s.index("\n qa('.sweat2')",a); s=s[:a]+" qa('.kn').forEach((g,i)=>g.setAttribute('transform',`translate(${Math.sin(t*13+i*3)*9} ${Math.sin(t*11+i)*7})`));qa('.beam').forEach(g=>g.setAttribute('transform',`rotate(${t*30})`));"+s[b:]
open('scene.js','w').write(s)
