"""Baut scene.js: Figuren + Strafbank aus ../sinbin01/scene.js, Mimik/Untertitel aus ../sinbin02/ep.js, Ziggy + Steve aus zig.js, Silvester aus nye.js/ep.js"""
s=open('../sinbin01/scene.js').read(); e2=open('../sinbin02/ep.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
r('Sin Bin #1','Sin Bin Silvester')
i=s.index("let R=7;"); s=s[:i]+open('zig.js').read()+open('nye.js').read()+s[i:]
r('<g transform="translate(540 690)"><g id="gary">','${fw("fw")}<g transform="translate(540 690)"><g id="gary">')
r('<rect x="250" y="960" width="580" height="260" fill="#33405C" ${st}/>','<g transform="translate(540 0)">${puck}</g><rect x="250" y="960" width="580" height="260" fill="#33405C" ${st}/>')
r('${HEAD.tuna()}</g>',"${HEAD.tuna()}${hat('#2F7DF6',-9)}</g>"); r('${HEAD.flow()}</g>',"${HEAD.flow()}${hat('#FF5FA8',10,-156)}</g>")
r("${T(540,1640,120,'PENALTY BOX',K)}","${T(540,1655,110,'PENALTY BOX',K)}${bulbs(1372)}")
a=s.index("const CUT={"); s=s[:a]+open('ep.js').read()
s+=e2[e2.index("const WGT="):]
r("mom:'#FF8FC2'}","zig:'#7CF29A',steve:'#FF9A8A'}"); r("mom:78}","zig:84,steve:20}")
r('const t=f/30;tl.time(t);','const t=f/30,M=D.mid;tl.time(t);party(t,M);')
a=s.index(" const shock="); b=s.index("\n",a); s=s[:a]+" const shock=(t>M&&t<M+.6)||(t>L[16].start-.55&&t<L[16].start+.3);"+s[b:]
a=s.index("  const m=talk==='mom'"); b=s.index("  qa('.pup-'+w)",a)
s=s[:a]+"""  const ko=w==='gary'&&t>M&&t<L[16].start-.6,g=talk==='gary'||shock||(t>L[16].start-.6&&t<L[19].start-.1),up=t>M-2.2&&t<M,look=w==='zig'?[14,6]:w==='steve'?[0,0]:w==='gary'?(ko?[Math.cos(t*9)*14,Math.sin(t*9)*14]:up?[0,-14]:talk==='tuna'?[-12,10]:talk==='flow'?[12,10]:[0,4]):w==='tuna'?(g?[12,-12]:[14,0]):g?[-12,-12]:[-14,0];
"""+s[b:]
r("const wide=w==='gary'&&t>end(L[12])-.1&&t<L[13].start+.9,","const wide=w==='zig'||(w==='gary'&&(ko||up)),")
r("amp=w==='gary'?3:w==='mom'?13:9;","amp=w==='gary'?3:w==='zig'||w==='steve'?1:9;")
r("(w==='gary'||w==='mom'?0:-8)","(w==='gary'||w==='zig'||w==='steve'?0:-8)")
r("half=w==='gary'&&!wide","half=(w==='gary'||w==='steve')&&!wide")
s=s.replace("w!=='mom'?-26","w!=='zig'?-26").replace("(tuna|flow|gary|mom)$","(tuna|flow|gary|zig|steve)$")
r("/lid-(g3|gp2)/","/lid-(g3|g5)/")
a=s.index(" q('#fing2')"); b=s.index("\n",a); s=s[:a]+s[b+1:]
a=s.index(" q('#h1')"); b=s.index("\n qa('.sweat2')",a); s=s[:a]+s[b+1:]
open('scene.js','w').write(s)
