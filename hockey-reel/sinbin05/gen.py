"""Baut scene.js: Figuren + Strafbank aus ../sinbin01/scene.js, Mimik/Untertitel aus ../sinbin02/ep.js, Schiri Doug + Ablauf aus ref.js/ep.js"""
s=open('../sinbin01/scene.js').read(); e2=open('../sinbin02/ep.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
r('Sin Bin #1','Sin Bin #5')
i=s.index("let R=7;"); s=s[:i]+open('ref.js').read()+s[i:]
r('translate(540 690)"><g id="gary"','translate(540 600)"><g id="gary"')
r('translate(275 965)','translate(205 965)'); r('translate(805 965)','translate(890 965)')
r('translate(90 1000)','translate(20 1000)'); r('translate(1010 1000)','translate(1060 1000)')
r('<g transform="translate(700 868)">${mug}</g>','<g transform="translate(728 864)"><g id="mg">${mug}<g id="mf" opacity="0"><circle cx="-18" cy="-16" r="13" fill="${W}" stroke="${K}" stroke-width="6"/><circle cx="20" cy="-16" r="13" fill="${W}" stroke="${K}" stroke-width="6"/><circle cx="-18" cy="-14" r="5"/><circle cx="20" cy="-14" r="5"/><path d="M-16 42Q2 24 20 42" fill="none" stroke="${K}" stroke-width="7" stroke-linecap="round"/></g></g></g>')
r("${T(2,24,40,'#1',RD)}","<g class=\"mno\">${T(2,24,40,'#1',RD)}</g>")
r('<rect x="-700" y="1330" width="2480" height="1400"','<g transform="translate(540 1000)"><g id="ref"><g transform="scale(.95)">${body.ref}<g class="hd-ref">${HEAD.ref()}</g></g></g></g>\n<rect x="-700" y="1330" width="2480" height="1400"')
r('<path d="M-700 820H200M880 820H1780" stroke="${GR}" stroke-width="26"/>','<rect x="770" y="560" width="280" height="120" rx="14" fill="#1FA65A" ${st}/>${T(868,654,86,"EXIT",W)}<path d="M952 620H1020M994 592L1024 620L994 648" fill="none" stroke="${W}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M-700 820H200M880 820H1780" stroke="${GR}" stroke-width="26"/>')
a=s.index("const CUT={"); s=s[:a]+open('ep.js').read()
s+=e2[e2.index("const WGT="):]
r("rest=l.dur-b-bd-.04,wr=w.slice(2),sr=wr.reduce((a,b)=>a+b);seg=[[0,b],[b,b+bd]];","n=l.cap.indexOf('#@%&!'),rest=l.dur-b-bd-.04,wr=w.slice(n+1),sr=wr.reduce((a,b)=>a+b),wv=w.slice(0,n),sv=wv.reduce((a,b)=>a+b);let q0=0;seg=wv.map(v=>[q0,q0+=v/sv*b]);seg.push([b,b+bd]);")
r("mom:'#FF8FC2'}","ref:'#FFA04D'}"); r("mom:78}","ref:76}")
r('const t=f/30;tl.time(t);','const t=f/30;tl.time(t);extra(t);')
r("'translate(${540-cam.x*cam.s} ${820-cam.y*cam.s})".replace("'","`"),"`translate(${540-cam.x*cam.s+Math.sin(t*61)*kd.s} ${820-cam.y*cam.s+Math.cos(t*53)*kd.s})")
a=s.index(" const shock="); b=s.index("\n",a); s=s[:a]+" const shock=(t>end(L[3])&&t<L[4].start)||(t>end(L[8])-.1&&t<L[9].start)||(t>end(L[13])+.1&&t<L[14].start)||(t>end(L[15])+.7);"+s[b:]
a=s.index("  const m=talk==='mom'"); b=s.index("  qa('.pup-'+w)",a)
s=s[:a]+"""  const run=t>end(L[15])+.7,m=talk==='ref'||shock,look=w==='ref'?[Math.sin(t*1.9)*5,Math.cos(t*2.3)*4]:run?(w==='gary'?[-14,0]:[-15,0]):w==='gary'?(l&&l.i>=10&&l.i<=12?[13,12]:m?[0,12]:[0,6]):w==='tuna'?(l&&l.i>=14?[10,-13]:m?[14,-3]:[14,0]):l&&l.i>=14?[-10,-13]:m?[-14,-3]:[-14,0];
"""+s[b:]
r("const wide=w==='gary'&&t>end(L[12])-.1&&t<L[13].start+.9,","const wide=w==='ref'||(w==='gary'&&shock),")
r("amp=w==='gary'?3:w==='mom'?13:9;","amp=w==='gary'?3:w==='ref'?11:9;")
r("(w==='gary'||w==='mom'?0:-8)","(w==='gary'?0:w==='ref'?-4:-8)")
s=s.replace("w!=='mom'?-26","w!=='ref'?-26").replace("(tuna|flow|gary|mom)$","(tuna|flow|gary|ref)$")
r("/lid-(g3|gp2)/","/lid-(none)/")
a=s.index(" q('#fing2')"); b=s.index("\n",a); s=s[:a]+s[b+1:]
a=s.index(" q('#h1')"); b=s.index("\n qa('.sweat2')",a); s=s[:a]+s[b+1:]
open('scene.js','w').write(s)
