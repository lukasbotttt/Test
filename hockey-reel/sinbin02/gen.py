"""Baut scene.js: Figuren und Strafbank aus ../sinbin01/scene.js, Mama + Gags + Ablauf aus ep.js"""
s=open('../sinbin01/scene.js').read()
def r(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
r('Sin Bin #1','Sin Bin #2')
mom=open('mom.js').read()
i=s.index("let R=7;"); s=s[:i]+mom+s[i:]
r('${crowd}\n','${crowd}\n<g transform="translate(222 610)"><g id="mom"><g transform="scale(.8)">${body.mom}<g class="hd-mom">${HEAD.mom()}</g></g><g id="fing" transform="translate(150 60)"><g id="fing2">${finger}</g></g></g></g>\n')
r('<g transform="translate(90 1000)"><g id="st-tuna">','<g id="pane"><path d="M20 340L-60 700M80 340L-10 760" stroke="#fff" stroke-width="16" opacity=".22" stroke-linecap="round"/><g id="kiss" opacity="0" transform="translate(222 660) rotate(-10)"><path d="M-46 0Q-24 -30 0 -10Q24 -30 46 0Q0 14 -46 0ZM-46 6Q0 20 46 6Q0 56 -46 6Z" fill="#E8327C"/></g></g><g transform="translate(90 1000)"><g id="st-tuna">')
a=s.index("const CUT={"); s=s[:a]+open('ep.js').read()
open('scene.js','w').write(s)
