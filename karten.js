// Automatisch erzeugt aus src/inhalte.py – bitte dort ändern.
const BEREICHE = [
 {
  "id": "grundlagen",
  "name": "Grundlagen",
  "karten": [
   {
    "id": "6a92547b18d9",
    "nr": 1,
    "frage": "Wie sieht die Hauptform einer Geradengleichung aus, und was bedeuten die Buchstaben?",
    "antwort": "$$y = m \\cdot x + c$$\n\n$m$: Steigung, mit $m = \\dfrac{a}{b}$ (Höhe durch Breite des Steigungsdreiecks)\n\n$c$: y-Achsenabschnitt (dort schneidet die Gerade die y-Achse)",
    "bild": "g_hauptform.png",
    "thema": "Geraden und Strecken"
   },
   {
    "id": "7ed89c34b621",
    "nr": 2,
    "frage": "Eine Gerade hat die Steigung $m$ und geht durch den Punkt $Q(x_0 \\mid y_0)$. Wie stellt man ihre Gleichung auf?",
    "antwort": "Mit der Punkt-Steigungs-Form:\n\n$$y = m \\cdot (x - x_0) + y_0$$",
    "bild": null,
    "thema": "Geraden und Strecken"
   },
   {
    "id": "0bbc7345b126",
    "nr": 3,
    "frage": "Welche Gleichung hat eine Gerade, die parallel zur x-Achse verläuft?",
    "antwort": "Alle Punkte haben denselben y-Wert $c$:\n\n$$y = c$$",
    "bild": "g_parallel_x.png",
    "thema": "Geraden und Strecken"
   },
   {
    "id": "21a2b5e3ebee",
    "nr": 4,
    "frage": "Welche Gleichung hat eine Gerade, die parallel zur y-Achse verläuft?",
    "antwort": "Alle Punkte haben denselben x-Wert $a$:\n\n$$x = a$$\n\nAchtung: Das ist keine Funktion, weil zu $x = a$ unendlich viele y-Werte gehören.",
    "bild": "g_parallel_y.png",
    "thema": "Geraden und Strecken"
   },
   {
    "id": "3b23ec6915ab",
    "nr": 5,
    "frage": "Wie berechnet man die Steigung $m$ einer Geraden durch $P(x_P \\mid y_P)$ und $Q(x_Q \\mid y_Q)$?",
    "antwort": "Höhenunterschied geteilt durch Breitenunterschied (Differenzenquotient):\n\n$$m = \\frac{y_Q - y_P}{x_Q - x_P}$$",
    "bild": "g_steigung.png",
    "thema": "Geraden und Strecken"
   },
   {
    "id": "8735abff5956",
    "nr": 6,
    "frage": "Wie hängen die Steigung $m$ und der Steigungswinkel $\\alpha$ einer Geraden zusammen?",
    "antwort": "Die Steigung ist der Tangens des Steigungswinkels:\n\n$$m = \\tan \\alpha$$\n\numgekehrt: $\\alpha = \\arctan m$",
    "bild": "g_steigungswinkel.png",
    "thema": "Geraden und Strecken"
   },
   {
    "id": "79687ef2590a",
    "nr": 7,
    "frage": "Wie findet man den Mittelpunkt $M$ der Strecke zwischen $P(x_P \\mid y_P)$ und $Q(x_Q \\mid y_Q)$?",
    "antwort": "Man nimmt von beiden Koordinaten den Mittelwert:\n\n$$M\\left(\\frac{x_P + x_Q}{2} \\;\\middle|\\; \\frac{y_P + y_Q}{2}\\right)$$",
    "bild": "g_mittelpunkt.png",
    "thema": "Geraden und Strecken"
   },
   {
    "id": "e58c1bc9c2f5",
    "nr": 8,
    "frage": "Wie lang ist die Strecke zwischen $P(x_P \\mid y_P)$ und $Q(x_Q \\mid y_Q)$?",
    "antwort": "Mit dem Satz des Pythagoras im Steigungsdreieck:\n\n$$\\overline{PQ} = \\sqrt{(x_Q - x_P)^2 + (y_Q - y_P)^2}$$",
    "bild": "g_streckenlaenge.png",
    "thema": "Geraden und Strecken"
   },
   {
    "id": "aca20c7a4779",
    "nr": 9,
    "frage": "Wann verlaufen zwei Geraden $g$ und $h$ parallel?",
    "antwort": "Wenn ihre Steigungen gleich sind:\n\n$$m_g = m_h$$\n\nSind auch die y-Achsenabschnitte gleich, liegen die Geraden aufeinander.",
    "bild": "g_parallel.png",
    "thema": "Geraden und Strecken"
   },
   {
    "id": "68abd53a2067",
    "nr": 10,
    "frage": "Wann stehen zwei Geraden $g$ und $h$ senkrecht (orthogonal) aufeinander?",
    "antwort": "Wenn das Produkt ihrer Steigungen $-1$ ergibt:\n\n$$m_g \\cdot m_h = -1$$\n\nDie eine Steigung ist also der negative Kehrwert der anderen:\n\n$$m_g = -\\frac{1}{m_h}$$",
    "bild": "g_orthogonal.png",
    "thema": "Geraden und Strecken"
   },
   {
    "id": "87a943516b46",
    "nr": 11,
    "frage": "Welche Gleichungen haben die beiden Winkelhalbierenden des Koordinatensystems?",
    "antwort": "durch den 1. und 3. Quadranten: $y = x$\n\ndurch den 2. und 4. Quadranten: $y = -x$",
    "bild": "g_winkelhalbierende.png",
    "thema": "Geraden und Strecken"
   },
   {
    "id": "74c19486c058",
    "nr": 12,
    "frage": "Wie löst man eine quadratische Gleichung der Form $x^2 + px + q = 0$?",
    "antwort": "Mit der pq-Formel:\n\n$$x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q}$$\n\nIst der Ausdruck unter der Wurzel negativ, gibt es keine Lösung.",
    "bild": null,
    "thema": "Algebra"
   },
   {
    "id": "26e014aef119",
    "nr": 13,
    "frage": "Wie löst man eine quadratische Gleichung $ax^2 + bx + c = 0$ (mit $a \\neq 0$)?",
    "antwort": "Mit der abc-Formel (Mitternachtsformel):\n\n$$x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$",
    "bild": null,
    "thema": "Algebra"
   },
   {
    "id": "fe3a52e9cf42",
    "nr": 14,
    "frage": "Wie vereinfacht man $a^r \\cdot a^s$ und $\\dfrac{a^r}{a^s}$?",
    "antwort": "Bei gleicher Basis werden die Exponenten addiert bzw. subtrahiert:\n\n$$a^r \\cdot a^s = a^{r+s}$$\n\n$$\\frac{a^r}{a^s} = a^{r-s}$$",
    "bild": null,
    "thema": "Algebra"
   },
   {
    "id": "fc0d3f36d546",
    "nr": 15,
    "frage": "Wie vereinfacht man $(a \\cdot b)^r$ und $\\left(\\dfrac{a}{b}\\right)^r$?",
    "antwort": "Der Exponent gilt für jeden Teil einzeln:\n\n$$(a \\cdot b)^r = a^r \\cdot b^r$$\n\n$$\\left(\\frac{a}{b}\\right)^r = \\frac{a^r}{b^r}$$",
    "bild": null,
    "thema": "Algebra"
   },
   {
    "id": "1147e4212572",
    "nr": 16,
    "frage": "Wie vereinfacht man $(a^r)^s$, und was ergibt $a^0$?",
    "antwort": "Bei einer Potenz von einer Potenz werden die Exponenten multipliziert:\n\n$$(a^r)^s = a^{r \\cdot s}$$\n\nJede Zahl außer null hoch null ergibt eins:\n\n$$a^0 = 1 \\quad (a \\neq 0)$$",
    "bild": null,
    "thema": "Algebra"
   },
   {
    "id": "f65dc362297a",
    "nr": 17,
    "frage": "Was bedeutet ein negativer Exponent, zum Beispiel $a^{-r}$?",
    "antwort": "Ein negativer Exponent bedeutet den Kehrwert:\n\n$$a^{-r} = \\frac{1}{a^r}$$",
    "bild": null,
    "thema": "Algebra"
   },
   {
    "id": "e07aad590459",
    "nr": 18,
    "frage": "Wie schreibt man $a^{\\frac{1}{n}}$ und $a^{\\frac{m}{n}}$ als Wurzel?",
    "antwort": "Der Nenner im Exponenten wird zum Wurzelexponenten:\n\n$$a^{\\frac{1}{n}} = \\sqrt[n]{a}$$\n\n$$a^{\\frac{m}{n}} = \\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m$$",
    "bild": null,
    "thema": "Algebra"
   },
   {
    "id": "ef91c5474fc1",
    "nr": 19,
    "frage": "Wie addiert oder subtrahiert man $\\dfrac{a}{b}$ und $\\dfrac{c}{d}$?",
    "antwort": "Zuerst auf einen gemeinsamen Nenner bringen:\n\n$$\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{a \\cdot d \\pm c \\cdot b}{b \\cdot d}$$",
    "bild": null,
    "thema": "Bruchrechnen"
   },
   {
    "id": "f2a63a330a82",
    "nr": 20,
    "frage": "Wie multipliziert man $\\dfrac{a}{b}$ mit $\\dfrac{c}{d}$?",
    "antwort": "Zähler mal Zähler, Nenner mal Nenner:\n\n$$\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d}$$",
    "bild": null,
    "thema": "Bruchrechnen"
   },
   {
    "id": "fa922cedf73a",
    "nr": 21,
    "frage": "Wie teilt man $\\dfrac{a}{b}$ durch $\\dfrac{c}{d}$?",
    "antwort": "Man multipliziert mit dem Kehrwert des zweiten Bruchs:\n\n$$\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c} = \\frac{a \\cdot d}{b \\cdot c}$$",
    "bild": null,
    "thema": "Bruchrechnen"
   },
   {
    "id": "85eec797234c",
    "nr": 22,
    "frage": "Wie multipliziert man eine Zahl mit einer Klammer, z. B. $a \\cdot (b \\pm c)$?",
    "antwort": "Distributivgesetz: Jeder Summand in der Klammer wird mit $a$ multipliziert:\n\n$$a \\cdot (b \\pm c) = a \\cdot b \\pm a \\cdot c$$",
    "bild": null,
    "thema": "Klammerrechnen"
   },
   {
    "id": "5ef08e307515",
    "nr": 23,
    "frage": "Wie rechnet man $(a + b) \\cdot (c + d)$ aus?",
    "antwort": "Jeder Summand der ersten Klammer wird mit jedem der zweiten multipliziert:\n\n$$(a + b) \\cdot (c + d)$$\n\n$$= a \\cdot c + a \\cdot d + b \\cdot c + b \\cdot d$$",
    "bild": null,
    "thema": "Klammerrechnen"
   },
   {
    "id": "36f239b8eaf5",
    "nr": 24,
    "frage": "Was ergibt $(a + b)^2$? (1. binomische Formel)",
    "antwort": "$$(a + b)^2 = a^2 + 2ab + b^2$$",
    "bild": null,
    "thema": "Klammerrechnen"
   },
   {
    "id": "ccf93adca7ae",
    "nr": 25,
    "frage": "Was ergibt $(a - b)^2$? (2. binomische Formel)",
    "antwort": "$$(a - b)^2 = a^2 - 2ab + b^2$$",
    "bild": null,
    "thema": "Klammerrechnen"
   },
   {
    "id": "0272d2a41d84",
    "nr": 26,
    "frage": "Was ergibt $(a + b) \\cdot (a - b)$? (3. binomische Formel)",
    "antwort": "$$(a + b) \\cdot (a - b) = a^2 - b^2$$",
    "bild": null,
    "thema": "Klammerrechnen"
   },
   {
    "id": "c9a1eac52f73",
    "nr": 27,
    "frage": "Was gilt für $(a - b)^n$ im Vergleich zu $(b - a)^n$?",
    "antwort": "Bei geradem $n$ sind beide gleich:\n\n$$(a - b)^n = (b - a)^n$$\n\nBei ungeradem $n$ dreht sich das Vorzeichen um:\n\n$$(a - b)^n = -(b - a)^n$$",
    "bild": null,
    "thema": "Potenzrechnen"
   },
   {
    "id": "10ccc052cf18",
    "nr": 28,
    "frage": "Worin unterscheiden sich $a^4$ und $4a$?",
    "antwort": "$a^4$ ist ein Produkt aus vier gleichen Faktoren:\n\n$$a^4 = a \\cdot a \\cdot a \\cdot a$$\n\n$4a$ ist eine Summe aus vier gleichen Summanden:\n\n$$4a = a + a + a + a$$",
    "bild": null,
    "thema": "Potenzrechnen"
   },
   {
    "id": "ba01e9998239",
    "nr": 29,
    "frage": "Worin unterscheiden sich $(-a)^2$ und $-a^2$?",
    "antwort": "Bei $(-a)^2$ wird die Zahl samt Minus quadriert:\n\n$$(-a)^2 = a^2 \\geq 0$$\n\nBei $-a^2$ wird zuerst quadriert, das Minus kommt danach:\n\n$$-a^2 = -(a^2) \\leq 0$$",
    "bild": null,
    "thema": "Potenzrechnen"
   },
   {
    "id": "f39342f820f8",
    "nr": 30,
    "frage": "Was ergibt $\\sqrt{a^2}$, und was ergibt $\\sqrt[3]{c^3}$?",
    "antwort": "Eine Quadratwurzel ist nie negativ, deshalb braucht man den Betrag:\n\n$$\\sqrt{a^2} = |a|$$\n\nBei der dritten Wurzel bleibt das Vorzeichen erhalten:\n\n$$\\sqrt[3]{c^3} = c$$",
    "bild": null,
    "thema": "Wurzelrechnen"
   },
   {
    "id": "f7b58a1b9e02",
    "nr": 31,
    "frage": "Wie fasst man $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ zusammen?",
    "antwort": "Wurzeln mit gleichem Wurzelexponenten darf man unter eine Wurzel schreiben:\n\n$$\\sqrt[n]{a} \\cdot \\sqrt[n]{b} = \\sqrt[n]{a \\cdot b}$$",
    "bild": null,
    "thema": "Wurzelrechnen"
   },
   {
    "id": "0caad22e499e",
    "nr": 32,
    "frage": "Wie fasst man $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ zusammen?",
    "antwort": "Auch beim Teilen gilt: gleicher Wurzelexponent, eine Wurzel:\n\n$$\\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}} = \\sqrt[n]{\\frac{a}{b}}$$",
    "bild": null,
    "thema": "Wurzelrechnen"
   },
   {
    "id": "d74a39c851dd",
    "nr": 33,
    "frage": "Was gibt der Logarithmus $\\log_a b$ an?",
    "antwort": "Er beantwortet die Frage: Mit welcher Hochzahl $n$ muss man $a$ potenzieren, damit $b$ herauskommt?\n\n$$a^n = b \\iff n = \\log_a b$$",
    "bild": null,
    "thema": "Logarithmen"
   },
   {
    "id": "9320ad5aba00",
    "nr": 34,
    "frage": "Wie zerlegt man $\\log_a(b \\cdot c)$?",
    "antwort": "Der Logarithmus eines Produkts ist die Summe der Logarithmen:\n\n$$\\log_a(b \\cdot c) = \\log_a b + \\log_a c$$",
    "bild": null,
    "thema": "Logarithmen"
   },
   {
    "id": "479dbcf8b0f8",
    "nr": 35,
    "frage": "Wie zerlegt man $\\log_a\\left(\\dfrac{b}{c}\\right)$?",
    "antwort": "Der Logarithmus eines Quotienten ist die Differenz der Logarithmen:\n\n$$\\log_a\\left(\\frac{b}{c}\\right) = \\log_a b - \\log_a c$$",
    "bild": null,
    "thema": "Logarithmen"
   },
   {
    "id": "747019129892",
    "nr": 36,
    "frage": "Wie vereinfacht man $\\log_a\\left(b^n\\right)$?",
    "antwort": "Der Exponent wird als Faktor nach vorne gezogen:\n\n$$\\log_a\\left(b^n\\right) = n \\cdot \\log_a b$$",
    "bild": null,
    "thema": "Logarithmen"
   },
   {
    "id": "95bd7de00309",
    "nr": 37,
    "frage": "Welche Logarithmen haben eigene Namen und Abkürzungen?",
    "antwort": "Zehnerlogarithmus, Basis $10$ (Taste log):\n\n$$\\log_{10} b = \\lg b$$\n\nnatürlicher Logarithmus, Basis $e$ (Taste ln):\n\n$$\\log_e b = \\ln b$$\n\nZweierlogarithmus, Basis $2$:\n\n$$\\log_2 b = \\operatorname{lb} b$$",
    "bild": null,
    "thema": "Logarithmen"
   },
   {
    "id": "ae9b1f8cb405",
    "nr": 38,
    "frage": "Wie hängen $\\ln x$ und $e^x$ zusammen?",
    "antwort": "Sie sind Umkehrfunktionen und heben sich gegenseitig auf:\n\n$$\\ln\\left(e^n\\right) = n \\qquad e^{\\ln a} = a$$\n\nEulersche Zahl: $e \\approx 2{,}71828$",
    "bild": null,
    "thema": "Logarithmen"
   },
   {
    "id": "40dc286f3d9f",
    "nr": 39,
    "frage": "Wie berechnet man den Flächeninhalt eines Dreiecks?",
    "antwort": "Die Hälfte von Grundseite mal zugehöriger Höhe:\n\n$$A = \\frac{1}{2} \\cdot g \\cdot h$$",
    "bild": "f_dreieck.png",
    "thema": "Flächenformeln"
   },
   {
    "id": "3971ee3e8685",
    "nr": 40,
    "frage": "Welche Formeln gelten für Fläche, Umfang und Durchmesser eines Kreises mit Radius $r$?",
    "antwort": "Fläche:\n\n$$A = \\pi \\cdot r^2$$\n\nUmfang:\n\n$$U = 2\\pi \\cdot r = \\pi \\cdot d$$\n\nDurchmesser:\n\n$$d = 2 \\cdot r$$",
    "bild": "f_kreis.png",
    "thema": "Flächenformeln"
   },
   {
    "id": "ffc1c08e4e21",
    "nr": 41,
    "frage": "Wie berechnet man den Flächeninhalt eines Kreisrings?",
    "antwort": "Große Kreisfläche minus kleine Kreisfläche:\n\n$$A = \\pi \\cdot (R^2 - r^2)$$\n\n$R$: äußerer Radius, $r$: innerer Radius",
    "bild": "f_kreisring.png",
    "thema": "Flächenformeln"
   },
   {
    "id": "3ab6507b0db1",
    "nr": 42,
    "frage": "Wie berechnet man den Flächeninhalt eines Kreisausschnitts (Sektor) mit dem Winkel $\\alpha$?",
    "antwort": "Man nimmt den Anteil $\\frac{\\alpha}{360^\\circ}$ der ganzen Kreisfläche:\n\n$$A = \\pi r^2 \\cdot \\frac{\\alpha}{360^\\circ}$$\n\noder mit der Bogenlänge $b$:\n\n$$A = \\frac{1}{2} \\cdot b \\cdot r$$",
    "bild": "f_kreissektor.png",
    "thema": "Flächenformeln"
   },
   {
    "id": "214a05fd4299",
    "nr": 43,
    "frage": "Wie berechnet man den Flächeninhalt eines Kreisabschnitts (Segment) und die Länge seiner Sehne?",
    "antwort": "Fläche, mit Bogenlänge $b$, Sehne $s$ und Höhe $h$:\n\n$$A = \\frac{1}{2} \\cdot \\left[b \\cdot r - s \\cdot (r - h)\\right]$$\n\nLänge der Sehne:\n\n$$s = 2 \\cdot \\sqrt{2h \\cdot r - h^2}$$",
    "bild": "f_kreissegment.png",
    "thema": "Flächenformeln"
   },
   {
    "id": "10e231051111",
    "nr": 44,
    "frage": "Welche Flächenformeln gelten für Parallelogramm, Rechteck und Quadrat?",
    "antwort": "Parallelogramm: Grundseite mal Höhe\n\n$$A = g \\cdot h$$\n\nRechteck: $A = a \\cdot b$\n\nQuadrat: $A = a^2$",
    "bild": "f_parallelogramm.png",
    "thema": "Flächenformeln"
   },
   {
    "id": "f6bb63fbb66a",
    "nr": 45,
    "frage": "Wie berechnet man den Flächeninhalt eines Trapezes?",
    "antwort": "Mittelwert der beiden parallelen Seiten $a$ und $c$ mal Höhe:\n\n$$A = \\frac{a + c}{2} \\cdot h$$",
    "bild": "f_trapez.png",
    "thema": "Flächenformeln"
   },
   {
    "id": "4ad37c3ffdba",
    "nr": 46,
    "frage": "Wie berechnet man den Flächeninhalt eines Drachenvierecks?",
    "antwort": "Die Hälfte des Produkts der beiden Diagonalen $e$ und $f$ (sie stehen senkrecht aufeinander):\n\n$$A = \\frac{1}{2} \\cdot e \\cdot f$$",
    "bild": "f_drachen.png",
    "thema": "Flächenformeln"
   },
   {
    "id": "7075f4549bbb",
    "nr": 47,
    "frage": "Wie berechnet man den Flächeninhalt einer Raute?",
    "antwort": "$$A = a \\cdot h = \\frac{1}{2} \\cdot e \\cdot f$$\n\nEine Raute hat vier gleich lange Seiten. Sie ist ein besonderes Parallelogramm und ein besonderer Drachen, deshalb passen beide Formeln.",
    "bild": "f_raute.png",
    "thema": "Flächenformeln"
   },
   {
    "id": "1add5f5f0e0a",
    "nr": 48,
    "frage": "Welche Formeln gelten für Körper, die überall gleich dick sind (Quader, Prisma, Zylinder)?",
    "antwort": "Volumen: Grundfläche mal Höhe\n\n$$V = G \\cdot h$$\n\nOberfläche: Grund- und Deckfläche plus Mantelfläche $M$\n\n$$O = 2 \\cdot G + M$$",
    "bild": null,
    "thema": "Volumen und Oberfläche"
   },
   {
    "id": "518f77e9af94",
    "nr": 49,
    "frage": "Welche Formeln gelten für Volumen und Oberfläche eines Zylinders?",
    "antwort": "Volumen:\n\n$$V = \\pi \\cdot r^2 \\cdot h$$\n\nOberfläche:\n\n$$O = 2\\pi \\cdot r \\cdot (r + h)$$",
    "bild": "k_zylinder.png",
    "thema": "Volumen und Oberfläche"
   },
   {
    "id": "d1e3e5034e7d",
    "nr": 50,
    "frage": "Wie berechnet man das Volumen einer Pyramide oder eines Kegels?",
    "antwort": "Ein Drittel von Grundfläche mal Höhe:\n\n$$V = \\frac{1}{3} \\cdot G \\cdot h$$",
    "bild": "k_kegel.png",
    "thema": "Volumen und Oberfläche"
   },
   {
    "id": "17cf58776855",
    "nr": 51,
    "frage": "Wie groß ist die Oberfläche eines Kegels mit Radius $r$ und Höhe $h$?",
    "antwort": "Grundkreis plus Mantel:\n\n$$O = \\pi r^2 + \\pi r s$$\n\nmit der Mantellinie $s = \\sqrt{r^2 + h^2}$",
    "bild": "k_kegel.png",
    "thema": "Volumen und Oberfläche"
   },
   {
    "id": "7b7ca35faaf7",
    "nr": 52,
    "frage": "Wie berechnet man das Volumen eines Kegel- oder Pyramidenstumpfs?",
    "antwort": "Ganzer Körper minus die abgeschnittene Spitze:\n\n$$V_{\\text{Stumpf}} = V_{\\text{gesamt}} - V_{\\text{Spitze}}$$",
    "bild": null,
    "thema": "Volumen und Oberfläche"
   },
   {
    "id": "8bd3daeba332",
    "nr": 53,
    "frage": "Welche Formeln gelten für eine Kugel mit Radius $r$?",
    "antwort": "Volumen:\n\n$$V = \\frac{4}{3} \\cdot \\pi \\cdot r^3$$\n\nOberfläche:\n\n$$O = 4\\pi \\cdot r^2 = \\pi \\cdot d^2$$\n\nUmfang eines Großkreises:\n\n$$U = 2\\pi \\cdot r$$",
    "bild": "k_kugel.png",
    "thema": "Volumen und Oberfläche"
   },
   {
    "id": "57b651f355ea",
    "nr": 54,
    "frage": "Welche Formeln gelten für eine Kugelkappe (Kugelsegment) mit der Höhe $h$?",
    "antwort": "Volumen:\n\n$$V = \\frac{1}{3}\\pi h^2 (3r - h)$$\n\nOberfläche (Kappe und Grundkreis):\n\n$$O = \\pi h (4r - h)$$\n\nRadius $p$ des Grundkreises:\n\n$$p^2 = h \\cdot (2r - h)$$",
    "bild": null,
    "thema": "Volumen und Oberfläche"
   },
   {
    "id": "6924dade65fa",
    "nr": 55,
    "frage": "Wie rechnet man einen Winkel vom Gradmaß ins Bogenmaß um und zurück?",
    "antwort": "Merkhilfe: $180^\\circ$ entsprechen $\\pi$.\n\n$$\\alpha_r = \\frac{\\pi}{180^\\circ} \\cdot \\alpha$$\n\n$$\\alpha = \\frac{180^\\circ}{\\pi} \\cdot \\alpha_r$$",
    "bild": null,
    "thema": "Winkelmaße"
   },
   {
    "id": "b7d2e1b9aa45",
    "nr": 56,
    "frage": "Wie lang ist ein Kreisbogen mit Radius $r$ und Mittelpunktswinkel $\\alpha$?",
    "antwort": "$$b = \\frac{\\pi}{180^\\circ} \\cdot \\alpha \\cdot r = \\alpha_r \\cdot r$$\n\nDas Bogenmaß $\\alpha_r$ ist genau die Bogenlänge auf dem Einheitskreis ($r = 1$).",
    "bild": "w_bogen.png",
    "thema": "Winkelmaße"
   },
   {
    "id": "b2c3b711d816",
    "nr": 57,
    "frage": "Wie ist der Sinus eines Winkels im rechtwinkligen Dreieck festgelegt?",
    "antwort": "Gegenkathete durch Hypotenuse:\n\n$$\\sin \\alpha = \\frac{a}{c}$$\n\nWinkel ausrechnen: $\\alpha = \\arcsin \\frac{a}{c}$",
    "bild": "t_rechtwinklig.png",
    "thema": "Winkelfunktionen am Dreieck"
   },
   {
    "id": "019375749521",
    "nr": 58,
    "frage": "Wie ist der Kosinus eines Winkels im rechtwinkligen Dreieck festgelegt?",
    "antwort": "Ankathete durch Hypotenuse:\n\n$$\\cos \\alpha = \\frac{b}{c}$$\n\nWinkel ausrechnen: $\\alpha = \\arccos \\frac{b}{c}$",
    "bild": "t_rechtwinklig.png",
    "thema": "Winkelfunktionen am Dreieck"
   },
   {
    "id": "0fce80628f86",
    "nr": 59,
    "frage": "Wie ist der Tangens eines Winkels im rechtwinkligen Dreieck festgelegt?",
    "antwort": "Gegenkathete durch Ankathete:\n\n$$\\tan \\alpha = \\frac{a}{b}$$\n\nWinkel ausrechnen: $\\alpha = \\arctan \\frac{a}{b}$\n\nAuf dem Taschenrechner heißen die Umkehrfunktionen $\\sin^{-1}$, $\\cos^{-1}$ und $\\tan^{-1}$.",
    "bild": "t_rechtwinklig.png",
    "thema": "Winkelfunktionen am Dreieck"
   },
   {
    "id": "345b2852e3d2",
    "nr": 60,
    "frage": "Was besagt der Sinussatz?",
    "antwort": "In jedem Dreieck ist das Verhältnis aus Seite und Sinus des gegenüberliegenden Winkels gleich:\n\n$$\\frac{a}{\\sin \\alpha} = \\frac{b}{\\sin \\beta} = \\frac{c}{\\sin \\gamma}$$\n\nAchtung: $\\sin^{-1}$ liefert nur Winkel bis $90^\\circ$. Ein stumpfer Winkel ist $180^\\circ$ minus dieses Ergebnis.",
    "bild": "t_dreieck.png",
    "thema": "Winkelfunktionen am Dreieck"
   },
   {
    "id": "e741f41df6d8",
    "nr": 61,
    "frage": "Was besagt der Kosinussatz?",
    "antwort": "Er verallgemeinert den Satz des Pythagoras auf beliebige Dreiecke:\n\n$$a^2 = b^2 + c^2 - 2bc \\cdot \\cos \\alpha$$\n\n$$b^2 = a^2 + c^2 - 2ac \\cdot \\cos \\beta$$\n\n$$c^2 = a^2 + b^2 - 2ab \\cdot \\cos \\gamma$$",
    "bild": "t_dreieck.png",
    "thema": "Winkelfunktionen am Dreieck"
   },
   {
    "id": "93a7c1f37976",
    "nr": 62,
    "frage": "Wie berechnet man den Radius $R$ des Umkreises eines Dreiecks?",
    "antwort": "$$R = \\frac{a}{2 \\sin \\alpha} = \\frac{b}{2 \\sin \\beta} = \\frac{c}{2 \\sin \\gamma}$$",
    "bild": "t_dreieck.png",
    "thema": "Winkelfunktionen am Dreieck"
   },
   {
    "id": "4558b4a31b80",
    "nr": 63,
    "frage": "Wie berechnet man den Radius $r$ des Inkreises eines Dreiecks?",
    "antwort": "$$r = \\frac{b + c - a}{2} \\cdot \\tan \\frac{\\alpha}{2}$$\n\n$$= \\frac{a + c - b}{2} \\cdot \\tan \\frac{\\beta}{2}$$\n\n$$= \\frac{a + b - c}{2} \\cdot \\tan \\frac{\\gamma}{2}$$",
    "bild": "t_dreieck.png",
    "thema": "Winkelfunktionen am Dreieck"
   },
   {
    "id": "34ffe2c95653",
    "nr": 64,
    "frage": "Wie berechnet man die Höhen eines Dreiecks mit dem Sinus?",
    "antwort": "Die Höhe ist jeweils die Gegenkathete in einem rechtwinkligen Teildreieck:\n\n$$h_c = b \\cdot \\sin \\alpha$$\n\n$$h_a = b \\cdot \\sin \\gamma$$\n\n$$h_b = c \\cdot \\sin \\alpha$$",
    "bild": "t_dreieck.png",
    "thema": "Winkelfunktionen am Dreieck"
   }
  ]
 },
 {
  "id": "analysis",
  "name": "Analysis",
  "karten": [
   {
    "id": "b2540330e869",
    "nr": 1,
    "frage": "Ableitung von $x^n$",
    "antwort": "$n \\cdot x^{n-1}$",
    "bild": null,
    "thema": null
   },
   {
    "id": "27f5b427c6ea",
    "nr": 2,
    "frage": "Ableitung von $e^x$",
    "antwort": "$e^x$",
    "bild": null,
    "thema": null
   },
   {
    "id": "8913558f53de",
    "nr": 3,
    "frage": "Ableitung von $\\sin(x)$",
    "antwort": "$\\cos(x)$",
    "bild": null,
    "thema": null
   },
   {
    "id": "9f0fe3a62036",
    "nr": 4,
    "frage": "Produktregel: $(u \\cdot v)'$",
    "antwort": "$u' \\cdot v + u \\cdot v'$",
    "bild": null,
    "thema": null
   },
   {
    "id": "d6814e7066e6",
    "nr": 5,
    "frage": "Kettenregel: $\\big(f(g(x))\\big)'$",
    "antwort": "$f'(g(x)) \\cdot g'(x)$",
    "bild": null,
    "thema": null
   },
   {
    "id": "7fcc5ece246c",
    "nr": 6,
    "frage": "Stammfunktion von $\\frac{1}{x}$",
    "antwort": "$\\ln|x| + C$",
    "bild": null,
    "thema": null
   },
   {
    "id": "b64d87712133",
    "nr": 7,
    "frage": "Notwendige Bedingung für einen Extrempunkt",
    "antwort": "$f'(x) = 0$",
    "bild": null,
    "thema": null
   }
  ]
 },
 {
  "id": "geometrie",
  "name": "Analytische Geometrie",
  "karten": [
   {
    "id": "e42b76705c0b",
    "nr": 1,
    "frage": "Geradengleichung in Parameterform",
    "antwort": "$g: \\vec{x} = \\vec{p} + t \\cdot \\vec{u}$",
    "bild": null,
    "thema": null
   },
   {
    "id": "bee3f0cff58f",
    "nr": 2,
    "frage": "Ebenengleichung in Normalenform",
    "antwort": "$(\\vec{x} - \\vec{p}) \\cdot \\vec{n} = 0$",
    "bild": null,
    "thema": null
   },
   {
    "id": "f75801dc4e21",
    "nr": 3,
    "frage": "Ebenengleichung in Koordinatenform",
    "antwort": "$a x_1 + b x_2 + c x_3 = d$",
    "bild": null,
    "thema": null
   },
   {
    "id": "0b6ae912accc",
    "nr": 4,
    "frage": "Wann sind zwei Geraden parallel?",
    "antwort": "Die Richtungsvektoren sind Vielfache voneinander, und es gibt keinen gemeinsamen Punkt.",
    "bild": null,
    "thema": null
   },
   {
    "id": "f37cf8aeeff5",
    "nr": 5,
    "frage": "Abstand eines Punktes $P$ zur Ebene (Hessesche Normalform)",
    "antwort": "$d = \\frac{|(\\vec{p} - \\vec{a}) \\cdot \\vec{n}|}{|\\vec{n}|}$",
    "bild": null,
    "thema": null
   }
  ]
 },
 {
  "id": "vektoren",
  "name": "Vektorrechnung",
  "karten": [
   {
    "id": "20ccb483595e",
    "nr": 9,
    "frage": "Wie berechnet man den Mittelpunkt $M$ der Strecke von $A(a_1 \\mid a_2 \\mid a_3)$ nach $B(b_1 \\mid b_2 \\mid b_3)$?",
    "antwort": "Von jeder Koordinate den Mittelwert nehmen:\n\n$$M\\left(\\frac{a_1+b_1}{2} \\;\\middle|\\; \\frac{a_2+b_2}{2} \\;\\middle|\\; \\frac{a_3+b_3}{2}\\right)$$",
    "bild": null,
    "thema": "Punkte und Vektoren"
   },
   {
    "id": "1c0c9f4900a1",
    "nr": 10,
    "frage": "Wie berechnet man den Vektor $\\overrightarrow{AB}$ von $A(a_1 \\mid a_2 \\mid a_3)$ nach $B(b_1 \\mid b_2 \\mid b_3)$?",
    "antwort": "Spitze minus Fuß, also Endpunkt minus Anfangspunkt:\n\n$$\\overrightarrow{AB} = \\vec{b} - \\vec{a} = \\begin{pmatrix} b_1 - a_1 \\\\ b_2 - a_2 \\\\ b_3 - a_3 \\end{pmatrix}$$",
    "bild": "verbindungsvektor.png",
    "thema": "Punkte und Vektoren"
   },
   {
    "id": "827db6789822",
    "nr": 11,
    "frage": "Wie berechnet man die Länge (den Betrag) eines Vektors $\\vec{a} = \\begin{pmatrix} a_1 \\\\ a_2 \\\\ a_3 \\end{pmatrix}$?",
    "antwort": "Mit dem Satz des Pythagoras im Raum:\n\n$$|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$$",
    "bild": null,
    "thema": "Punkte und Vektoren"
   },
   {
    "id": "b22b1345745a",
    "nr": 12,
    "frage": "Wie berechnet man das Skalarprodukt $\\vec{a} \\circ \\vec{b}$ zweier Vektoren?",
    "antwort": "Die Komponenten paarweise multiplizieren und alles addieren:\n\n$$\\begin{pmatrix} a_1 \\\\ a_2 \\\\ a_3 \\end{pmatrix} \\circ \\begin{pmatrix} b_1 \\\\ b_2 \\\\ b_3 \\end{pmatrix}$$\n\n$$= a_1 b_1 + a_2 b_2 + a_3 b_3$$\n\nDas Ergebnis ist eine Zahl, kein Vektor.",
    "bild": null,
    "thema": "Punkte und Vektoren"
   },
   {
    "id": "1525bfff84bb",
    "nr": 13,
    "frage": "Woran erkennt man, dass zwei Vektoren $\\vec{a}$ und $\\vec{b}$ senkrecht (orthogonal) zueinander sind?",
    "antwort": "Ihr Skalarprodukt ist null:\n\n$$\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\circ \\vec{b} = 0$$",
    "bild": "orthogonal.png",
    "thema": "Punkte und Vektoren"
   },
   {
    "id": "8c4ddb156c1e",
    "nr": 14,
    "frage": "Wie prüft man, ob ein Punkt $P$ auf der Strecke zwischen $A$ und $B$ liegt?",
    "antwort": "Es muss eine Zahl $\\lambda$ zwischen 0 und 1 geben mit:\n\n$$\\vec{p} = \\vec{a} + \\lambda \\cdot \\overrightarrow{AB}, \\quad 0 < \\lambda < 1$$",
    "bild": "punkt_zwischen.png",
    "thema": "Punkte und Vektoren"
   },
   {
    "id": "e5544f856c38",
    "nr": 15,
    "frage": "Wie berechnet man den Winkel $\\varphi$ zwischen zwei Vektoren $\\vec{a}$ und $\\vec{b}$?",
    "antwort": "Mit dem Skalarprodukt, geteilt durch das Produkt der Längen:\n\n$$\\cos \\varphi = \\frac{\\vec{a} \\circ \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}$$",
    "bild": "winkel.png",
    "thema": "Punkte und Vektoren"
   },
   {
    "id": "c0b92cd98be2",
    "nr": 16,
    "frage": "Wie findet man einen Vektor $\\vec{c}$, der auf $\\vec{a}$ und $\\vec{b}$ senkrecht steht?",
    "antwort": "Mit dem Kreuzprodukt (Vektorprodukt):\n\n$$\\vec{c} = \\vec{a} \\times \\vec{b} = \\begin{pmatrix} a_2 b_3 - a_3 b_2 \\\\ a_3 b_1 - a_1 b_3 \\\\ a_1 b_2 - a_2 b_1 \\end{pmatrix}$$",
    "bild": "kreuzprodukt.png",
    "thema": "Punkte und Vektoren"
   }
  ]
 },
 {
  "id": "wahrscheinlichkeit",
  "name": "Wahrscheinlichkeitsrechnung",
  "karten": [
   {
    "id": "62acc64e67d1",
    "nr": 1,
    "frage": "Gegenereignis: $P(\\overline{A})$",
    "antwort": "$1 - P(A)$",
    "bild": null,
    "thema": null
   },
   {
    "id": "cbd662761565",
    "nr": 2,
    "frage": "Binomialverteilung: $P(X = k)$",
    "antwort": "$\\binom{n}{k} \\cdot p^k \\cdot (1-p)^{n-k}$",
    "bild": null,
    "thema": null
   },
   {
    "id": "193e9d54dbff",
    "nr": 3,
    "frage": "Erwartungswert der Binomialverteilung",
    "antwort": "$\\mu = n \\cdot p$",
    "bild": null,
    "thema": null
   },
   {
    "id": "af3c0d81f312",
    "nr": 4,
    "frage": "Standardabweichung der Binomialverteilung",
    "antwort": "$\\sigma = \\sqrt{n \\cdot p \\cdot (1-p)}$",
    "bild": null,
    "thema": null
   },
   {
    "id": "f8639e786299",
    "nr": 5,
    "frage": "Bedingte Wahrscheinlichkeit $P_B(A)$",
    "antwort": "$\\frac{P(A \\cap B)}{P(B)}$",
    "bild": null,
    "thema": null
   },
   {
    "id": "ce144741d9b0",
    "nr": 6,
    "frage": "Wann sind $A$ und $B$ unabhängig?",
    "antwort": "$P(A \\cap B) = P(A) \\cdot P(B)$",
    "bild": null,
    "thema": null
   }
  ]
 }
];
