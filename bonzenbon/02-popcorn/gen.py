s=open('../01-doener/scene.js').read()
def cut(a,b): i=s.index(a); return s[i:s.index(b,i)]
head=s[:s.index('/* ---------- Zeichnungen')].replace('#01 „Döner“','#02 „Kino-Popcorn“')
man=cut('const man=','const staff=')
bars=cut('const bars=','const mascot=')
mas=cut('const mascot=','/* ---------- Szenen')
i=mas.index('<g id="sum">'); j=mas.index('<g id="head">')
mas=mas[:i]+'''<g id="sum"><path d="M358 1060H724" stroke="${K}" stroke-width="6" stroke-dasharray="14 10"/><rect x="345" y="1076" width="392" height="72" fill="${R}"/><text x="358" y="1129" font-family="Anton" font-size="50" fill="${C}">TICKET</text><text x="724" y="1129" font-family="Anton" font-size="50" fill="${C}" text-anchor="end">−0,90 €</text><g id="plus"><rect x="345" y="1156" width="392" height="72" fill="${G}"/><text x="358" y="1209" font-family="Anton" font-size="50" fill="${K}">POPCORN</text><text x="724" y="1209" font-family="Anton" font-size="50" fill="${K}" text-anchor="end">+6,70 €</text></g><g transform="translate(0 1246)">${bars}</g></g></g>
'''+mas[j:]
out=head+'/* ---------- Zeichnungen ---------- */\n'+man+open('art.js').read()+bars+mas+open('film.js').read()
open('scene.js','w').write(out)
