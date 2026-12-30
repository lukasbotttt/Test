"""Baut scene.js: Figuren + Strafbank aus ../sinbin01/scene.js, Mimik/Untertitel aus ../sinbin02/ep.js, Joy + Gags + Ablauf aus joy.js/ep.js"""
s=open('../sinbin01/scene.js').read(); e2=open('../sinbin02/ep.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
r('Sin Bin #1','Sin Bin #4')
i=s.index("let R=7;"); s=s[:i]+open('joy.js').read()+s[i:]
r('<g id="gary"><g transform="scale(.84)">${body.gary}<g class="hd-gary">${HEAD.gary()}</g></g></g>','<g id="joy"><g transform="scale(.84)">${body.joy}<g class="hd-joy">${HEAD.joy()}</g></g></g>')
r('<g transform="translate(700 868)">${mug}</g>','<g transform="translate(438 904) scale(.8)">${plant}</g>')
r("${T(540,1640,120,'PENALTY BOX',K)}","${T(540,1636,118,'FEELINGS BOX','#FF5FA8')}<path d=\"M190 1560q-30 -40 -56 0q0 34 56 66q56 -32 56 -66q-26 -40 -56 0ZM890 1560q-30 -40 -56 0q0 34 56 66q56 -32 56 -66q-26 -40 -56 0Z\" fill=\"#FF5FA8\"/>")
a=s.index("const CUT={"); s=s[:a]+open('ep.js').read()
s+=e2[e2.index("const WGT="):]
r("mom:'#FF8FC2'}","joy:'#FF8FC2'}"); r("mom:78}","joy:78}")
a=s.index(" const shock="); b=s.index("\n",a); s=s[:a]+" const shock=t>L[13].start+.2&&t<L[15].start;\n qa('.jok').forEach(g=>g.setAttribute('opacity',mad?0:1));qa('.jmad').forEach(g=>g.setAttribute('opacity',mad?1:0));q('#jred').setAttribute('opacity',snap?.42:0);"+s[b:]
a=s.index("  const m=talk==='mom'"); b=s.index("  qa('.pup-'+w)",a)
s=s[:a]+"""  const down=t>end(L[10])+.4&&t<L[14].start,j=talk==='joy'||shock,look=w==='joy'?(talk==='tuna'?[-12,10]:talk==='flow'?[12,10]:snap?[Math.sin(t*9)*8,8]:[0,6]):w==='gary'?[0,0]:w==='tuna'?(j?[12,-12]:[14,0]):down?[-13,12]:j?[-12,-12]:[-14,0];
"""+s[b:]
r("const wide=w==='gary'&&t>end(L[12])-.1&&t<L[13].start+.9,","const wide=w==='joy'&&mad,")
r("amp=w==='gary'?3:w==='mom'?13:9;","amp=w==='gary'?3:w==='joy'?(snap?20:8):9;")
r("(w==='gary'||w==='mom'?0:-8)","(w==='gary'||w==='joy'?0:-8)")
s=s.replace("w!=='mom'?-26","w!=='joy'?-26").replace("(tuna|flow|gary|mom)$","(tuna|flow|gary|joy)$")
r("/lid-(g3|gp2)/","/lid-(g3|gb)/")
a=s.index(" q('#fing2')"); b=s.index("\n",a); s=s[:a]+s[b+1:]
a=s.index(" q('#h1')"); b=s.index("\n qa('.sweat2')",a); s=s[:a]+""" qa('.sea').forEach((g,i)=>g.setAttribute('transform',`translate(${Math.sin(t*1.6+i)*40} ${Math.sin(t*2.2+i*2)*8})`));qa('.palm').forEach(g=>g.setAttribute('transform',`rotate(${Math.sin(t*1.8)*3})`));
 qa('.tw').forEach(g=>g.setAttribute('transform',`translate(${((t*330)%1500)-750} ${-Math.abs(Math.sin(t*6))*70}) rotate(${t*300})`));qa('.br8').forEach(g=>g.setAttribute('transform',`translate(${Math.sin(t*22)*26} 0)`));
 qa('.steamm').forEach((g,i)=>g.setAttribute('transform',`translate(0 ${-((t*220+i*40)%90)})`));"""+s[b:]
r("'translate(${540-cam.x*cam.s} ".replace("'","`"),"`translate(${540-cam.x*cam.s+(snap&&l&&l.who==='joy'?Math.sin(t*70)*10:0)} ")
r(" q('#world').setAttribute('transform'"," {const v=Math.round(kd.v);q('#kp').textContent=v<-20?'ERROR':v+'%';q('#kp').style.color=v<30?'#FF6B73':'#fff';q('#kb').style.width=Math.max(0,v)*8.24+'px';q('#kb').style.background=v>60?'#5FE08A':v>30?YE:RD}\n q('#world').setAttribute('transform'")
r('const t=f/30;tl.time(t);','const t=f/30;tl.time(t);const mad=t>L[13].start&&t<end(L[17])+.35,snap=t>end(L[13])+.35&&mad;')
r('visibility=l&&l.beep&&','visibility=l&&l.beep&&l.i!==12&&')
open('scene.js','w').write(s)
