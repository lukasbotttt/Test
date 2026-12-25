# Bonzenbon #02 – Warum ist Kino-Popcorn so teuer?

## Beschreibung (kopieren)
Ein Kino ist eigentlich ein Popcornladen mit sehr großem Fernseher. 🍿
Beispiel mit 10-€-Ticket, Anteile laut Kinoverband HDF (2021). Popcorn-Zutaten grob geschätzt.
Ehrlich: Kaufst du, oder schmuggelst du? 👀
#kino #popcorn #geld #wissen #bonzenbon

## Erster Kommentar (anpinnen)
Was war das Teuerste, das du je im Kino gekauft hast? 🍿

## Rechnung
Ticket (Beispiel 10,00 €; Durchschnitt 2025 laut FFA: 10,05 €), Anteile laut HDF Kinoprofil 2021:

| Posten | Anteil | € |
|---|---|---|
| Verleih | 45 % | 4,50 |
| Steuern und Filmabgabe | 10 % | 1,00 |
| Miete und Investitionen | 22 % | 2,20 |
| Personal | 17 % | 1,70 |
| Werbung 5 % + sonstige Kosten 10 % | 15 % | 1,50 |
| **Defizit** | **9 %** | **−0,90** |

Popcorn 7,50 € (Beispielpreis): −0,49 Umsatzsteuer (7 %, eigene Rechnung) −0,30 Zutaten = 6,71 €.
- Die 0,30 € sind eine Schätzung (explikator.de nennt 20 bis 30 Cent, ohne Beleg). US-Schätzungen liegen teils höher, bis etwa 0,90 $.
- 6,70 € sind kein Reingewinn: Personal, Miete usw. sind nicht abgezogen. Das steht im Video.
- Der HDF schreibt selbst, dass erst Popcorn, Getränke und Snacks das Defizit ausgleichen.

Quellen:
- https://www.hdf-kino.de/wp-content/uploads/HDF_Kinoprofil-2021-web-doppelklein.pdf
- FFA-Kinojahr 2025 (ffa.de)
- https://explikator.de/2026/05/28/popcorn-oder-vom-eiskonfekt-zum-eimer/

## Technik
`python3 make_vo.py <Stimmordner>` → `python3 make_audio.py` → `python3 gen.py` (baut scene.js, braucht ../01-doener) → `node render.js`
