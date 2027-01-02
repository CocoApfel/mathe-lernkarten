// Automatisch erzeugt aus src/inhalte.py und src/karten/ – bitte dort ändern.
const KATEGORIEN = [
 {
  "id": "grundlagen",
  "name": "Grundlagen allgemein",
  "kurz": "Grundlagen",
  "frage": "#E6E4DC",
  "antwort": "#FFFFFF",
  "karten": [
   {
    "id": "74c19486c058",
    "nr": "Grundlagen1",
    "quelle": 12,
    "frage": "Wie löst man eine quadratische Gleichung der Form $x^2 + px + q = 0$?",
    "antwort": "Mit der pq-Formel:\n\n$$x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{\\left(\\frac{p}{2}\\right)^2 - q}$$\n\nIst der Ausdruck unter der Wurzel negativ, gibt es keine Lösung.",
    "bild": null,
    "thema": "Algebra",
    "bild_frage": null
   },
   {
    "id": "2e8c8b078290",
    "nr": "Grundlagen2",
    "quelle": 13,
    "frage": "Wie löst man eine quadratische Gleichung?\n\n$$ax^2 + bx + c = 0 \\quad (a \\neq 0)$$",
    "antwort": "Mit der abc-Formel (Mitternachtsformel):\n\n$$x_{1,2} = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$",
    "bild": null,
    "thema": "Algebra",
    "bild_frage": null
   },
   {
    "id": "fe3a52e9cf42",
    "nr": "Grundlagen3",
    "quelle": 14,
    "frage": "Wie vereinfacht man $a^r \\cdot a^s$ und $\\dfrac{a^r}{a^s}$?",
    "antwort": "Bei gleicher Basis werden die Exponenten addiert bzw. subtrahiert:\n\n$$a^r \\cdot a^s = a^{r+s}$$\n\n$$\\frac{a^r}{a^s} = a^{r-s}$$",
    "bild": null,
    "thema": "Algebra",
    "bild_frage": null
   },
   {
    "id": "fc0d3f36d546",
    "nr": "Grundlagen4",
    "quelle": 15,
    "frage": "Wie vereinfacht man $(a \\cdot b)^r$ und $\\left(\\dfrac{a}{b}\\right)^r$?",
    "antwort": "Der Exponent gilt für jeden Teil einzeln:\n\n$$(a \\cdot b)^r = a^r \\cdot b^r$$\n\n$$\\left(\\frac{a}{b}\\right)^r = \\frac{a^r}{b^r}$$",
    "bild": null,
    "thema": "Algebra",
    "bild_frage": null
   },
   {
    "id": "1147e4212572",
    "nr": "Grundlagen5",
    "quelle": 16,
    "frage": "Wie vereinfacht man $(a^r)^s$, und was ergibt $a^0$?",
    "antwort": "Bei einer Potenz von einer Potenz werden die Exponenten multipliziert:\n\n$$(a^r)^s = a^{r \\cdot s}$$\n\nJede Zahl außer null hoch null ergibt eins:\n\n$$a^0 = 1 \\quad (a \\neq 0)$$",
    "bild": null,
    "thema": "Algebra",
    "bild_frage": null
   },
   {
    "id": "f65dc362297a",
    "nr": "Grundlagen6",
    "quelle": 17,
    "frage": "Was bedeutet ein negativer Exponent, zum Beispiel $a^{-r}$?",
    "antwort": "Ein negativer Exponent bedeutet den Kehrwert:\n\n$$a^{-r} = \\frac{1}{a^r}$$",
    "bild": null,
    "thema": "Algebra",
    "bild_frage": null
   },
   {
    "id": "e07aad590459",
    "nr": "Grundlagen7",
    "quelle": 18,
    "frage": "Wie schreibt man $a^{\\frac{1}{n}}$ und $a^{\\frac{m}{n}}$ als Wurzel?",
    "antwort": "Der Nenner im Exponenten wird zum Wurzelexponenten:\n\n$$a^{\\frac{1}{n}} = \\sqrt[n]{a}$$\n\n$$a^{\\frac{m}{n}} = \\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m$$",
    "bild": null,
    "thema": "Algebra",
    "bild_frage": null
   },
   {
    "id": "ef91c5474fc1",
    "nr": "Grundlagen8",
    "quelle": 19,
    "frage": "Wie addiert oder subtrahiert man $\\dfrac{a}{b}$ und $\\dfrac{c}{d}$?",
    "antwort": "Zuerst auf einen gemeinsamen Nenner bringen:\n\n$$\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{a \\cdot d \\pm c \\cdot b}{b \\cdot d}$$",
    "bild": null,
    "thema": "Bruchrechnen",
    "bild_frage": null
   },
   {
    "id": "f2a63a330a82",
    "nr": "Grundlagen9",
    "quelle": 20,
    "frage": "Wie multipliziert man $\\dfrac{a}{b}$ mit $\\dfrac{c}{d}$?",
    "antwort": "Zähler mal Zähler, Nenner mal Nenner:\n\n$$\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d}$$",
    "bild": null,
    "thema": "Bruchrechnen",
    "bild_frage": null
   },
   {
    "id": "fa922cedf73a",
    "nr": "Grundlagen10",
    "quelle": 21,
    "frage": "Wie teilt man $\\dfrac{a}{b}$ durch $\\dfrac{c}{d}$?",
    "antwort": "Man multipliziert mit dem Kehrwert des zweiten Bruchs:\n\n$$\\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c} = \\frac{a \\cdot d}{b \\cdot c}$$",
    "bild": null,
    "thema": "Bruchrechnen",
    "bild_frage": null
   },
   {
    "id": "85eec797234c",
    "nr": "Grundlagen11",
    "quelle": 22,
    "frage": "Wie multipliziert man eine Zahl mit einer Klammer,\nz. B. $a \\cdot (b \\pm c)$?",
    "antwort": "Distributivgesetz: Jeder Summand in der Klammer wird mit $a$ multipliziert:\n\n$$a \\cdot (b \\pm c) = a \\cdot b \\pm a \\cdot c$$",
    "bild": null,
    "thema": "Klammerrechnen",
    "bild_frage": null
   },
   {
    "id": "5ef08e307515",
    "nr": "Grundlagen12",
    "quelle": 23,
    "frage": "Wie rechnet man $(a + b) \\cdot (c + d)$ aus?",
    "antwort": "Jeder Summand der ersten Klammer wird mit jedem der zweiten multipliziert:\n\n$$(a + b) \\cdot (c + d)$$\n\n$$= a \\cdot c + a \\cdot d + b \\cdot c + b \\cdot d$$",
    "bild": null,
    "thema": "Klammerrechnen",
    "bild_frage": null
   },
   {
    "id": "8907fe4bb9d1",
    "nr": "Grundlagen13",
    "quelle": 24,
    "frage": "Was ergibt $(a + b)^2$?\n\n(1. binomische Formel)",
    "antwort": "$$(a + b)^2 = a^2 + 2ab + b^2$$",
    "bild": null,
    "thema": "Klammerrechnen",
    "bild_frage": null
   },
   {
    "id": "06b885d158ad",
    "nr": "Grundlagen14",
    "quelle": 25,
    "frage": "Was ergibt $(a - b)^2$?\n\n(2. binomische Formel)",
    "antwort": "$$(a - b)^2 = a^2 - 2ab + b^2$$",
    "bild": null,
    "thema": "Klammerrechnen",
    "bild_frage": null
   },
   {
    "id": "9dc023fa1ac9",
    "nr": "Grundlagen15",
    "quelle": 26,
    "frage": "Was ergibt $(a + b) \\cdot (a - b)$?\n\n(3. binomische Formel)",
    "antwort": "$$(a + b) \\cdot (a - b) = a^2 - b^2$$",
    "bild": null,
    "thema": "Klammerrechnen",
    "bild_frage": null
   },
   {
    "id": "c9a1eac52f73",
    "nr": "Grundlagen16",
    "quelle": 27,
    "frage": "Was gilt für $(a - b)^n$ im Vergleich zu $(b - a)^n$?",
    "antwort": "Bei geradem $n$ sind beide gleich:\n\n$$(a - b)^n = (b - a)^n$$\n\nBei ungeradem $n$ dreht sich das Vorzeichen um:\n\n$$(a - b)^n = -(b - a)^n$$",
    "bild": null,
    "thema": "Potenzrechnen",
    "bild_frage": null
   },
   {
    "id": "10ccc052cf18",
    "nr": "Grundlagen17",
    "quelle": 28,
    "frage": "Worin unterscheiden sich $a^4$ und $4a$?",
    "antwort": "$a^4$ ist ein Produkt aus vier gleichen Faktoren:\n\n$$a^4 = a \\cdot a \\cdot a \\cdot a$$\n\n$4a$ ist eine Summe aus vier gleichen Summanden:\n\n$$4a = a + a + a + a$$",
    "bild": null,
    "thema": "Potenzrechnen",
    "bild_frage": null
   },
   {
    "id": "ba01e9998239",
    "nr": "Grundlagen18",
    "quelle": 29,
    "frage": "Worin unterscheiden sich $(-a)^2$ und $-a^2$?",
    "antwort": "Bei $(-a)^2$ wird die Zahl samt Minus quadriert:\n\n$$(-a)^2 = a^2 \\geq 0$$\n\nBei $-a^2$ wird zuerst quadriert, das Minus kommt danach:\n\n$$-a^2 = -(a^2) \\leq 0$$",
    "bild": null,
    "thema": "Potenzrechnen",
    "bild_frage": null
   },
   {
    "id": "f39342f820f8",
    "nr": "Grundlagen19",
    "quelle": 30,
    "frage": "Was ergibt $\\sqrt{a^2}$, und was ergibt $\\sqrt[3]{c^3}$?",
    "antwort": "Eine Quadratwurzel ist nie negativ, deshalb braucht man den Betrag:\n\n$$\\sqrt{a^2} = |a|$$\n\nBei der dritten Wurzel bleibt das Vorzeichen erhalten:\n\n$$\\sqrt[3]{c^3} = c$$",
    "bild": null,
    "thema": "Wurzelrechnen",
    "bild_frage": null
   },
   {
    "id": "f7b58a1b9e02",
    "nr": "Grundlagen20",
    "quelle": 31,
    "frage": "Wie fasst man $\\sqrt[n]{a} \\cdot \\sqrt[n]{b}$ zusammen?",
    "antwort": "Wurzeln mit gleichem Wurzelexponenten darf man unter eine Wurzel schreiben:\n\n$$\\sqrt[n]{a} \\cdot \\sqrt[n]{b} = \\sqrt[n]{a \\cdot b}$$",
    "bild": null,
    "thema": "Wurzelrechnen",
    "bild_frage": null
   },
   {
    "id": "0caad22e499e",
    "nr": "Grundlagen21",
    "quelle": 32,
    "frage": "Wie fasst man $\\dfrac{\\sqrt[n]{a}}{\\sqrt[n]{b}}$ zusammen?",
    "antwort": "Auch beim Teilen gilt: gleicher Wurzelexponent, eine Wurzel:\n\n$$\\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}} = \\sqrt[n]{\\frac{a}{b}}$$",
    "bild": null,
    "thema": "Wurzelrechnen",
    "bild_frage": null
   },
   {
    "id": "d74a39c851dd",
    "nr": "Grundlagen22",
    "quelle": 33,
    "frage": "Was gibt der Logarithmus $\\log_a b$ an?",
    "antwort": "Er beantwortet die Frage:\n\nMit welcher Hochzahl $n$ muss man $a$ potenzieren, damit $b$ herauskommt?\n\n$$a^n = b \\iff n = \\log_a b$$",
    "bild": null,
    "thema": "Logarithmen",
    "bild_frage": null
   },
   {
    "id": "9320ad5aba00",
    "nr": "Grundlagen23",
    "quelle": 34,
    "frage": "Wie zerlegt man $\\log_a(b \\cdot c)$?",
    "antwort": "Der Logarithmus eines Produkts ist die Summe der Logarithmen:\n\n$$\\log_a(b \\cdot c) = \\log_a b + \\log_a c$$",
    "bild": null,
    "thema": "Logarithmen",
    "bild_frage": null
   },
   {
    "id": "479dbcf8b0f8",
    "nr": "Grundlagen24",
    "quelle": 35,
    "frage": "Wie zerlegt man $\\log_a\\left(\\dfrac{b}{c}\\right)$?",
    "antwort": "Der Logarithmus eines Quotienten ist die Differenz der Logarithmen:\n\n$$\\log_a\\left(\\frac{b}{c}\\right) = \\log_a b - \\log_a c$$",
    "bild": null,
    "thema": "Logarithmen",
    "bild_frage": null
   },
   {
    "id": "747019129892",
    "nr": "Grundlagen25",
    "quelle": 36,
    "frage": "Wie vereinfacht man $\\log_a\\left(b^n\\right)$?",
    "antwort": "Der Exponent wird als Faktor nach vorne gezogen:\n\n$$\\log_a\\left(b^n\\right) = n \\cdot \\log_a b$$",
    "bild": null,
    "thema": "Logarithmen",
    "bild_frage": null
   },
   {
    "id": "95bd7de00309",
    "nr": "Grundlagen26",
    "quelle": 37,
    "frage": "Welche Logarithmen haben eigene Namen und Abkürzungen?",
    "antwort": "Zehnerlogarithmus, Basis $10$ (Taste log):\n\n$$\\log_{10} b = \\lg b$$\n\nnatürlicher Logarithmus, Basis $e$ (Taste ln):\n\n$$\\log_e b = \\ln b$$\n\nZweierlogarithmus, Basis $2$:\n\n$$\\log_2 b = \\operatorname{lb} b$$",
    "bild": null,
    "thema": "Logarithmen",
    "bild_frage": null
   },
   {
    "id": "ae9b1f8cb405",
    "nr": "Grundlagen27",
    "quelle": 38,
    "frage": "Wie hängen $\\ln x$ und $e^x$ zusammen?",
    "antwort": "Sie sind Umkehrfunktionen und heben sich gegenseitig auf:\n\n$$\\ln\\left(e^n\\right) = n \\qquad e^{\\ln a} = a$$\n\nEulersche Zahl: $e \\approx 2{,}71828$",
    "bild": null,
    "thema": "Logarithmen",
    "bild_frage": null
   }
  ]
 },
 {
  "id": "geometrie",
  "name": "Grundlagen Geometrie und Trigonometrie",
  "kurz": "Geometrie",
  "frage": "#F5E29A",
  "antwort": "#FBF1C8",
  "karten": [
   {
    "id": "179097d804b1",
    "nr": "Geometrie1",
    "quelle": 39,
    "frage": "Wie berechnet man den Flächeninhalt eines Dreiecks?",
    "antwort": "Die Hälfte von Grundseite mal zugehöriger Höhe:\n\n$$A = \\frac{1}{2} \\cdot g \\cdot h$$",
    "bild": "f_dreieck.png",
    "thema": "Flächenformeln",
    "bild_frage": null
   },
   {
    "id": "54ff7b356aed",
    "nr": "Geometrie2",
    "quelle": 40,
    "frage": "Welche Formeln gelten für Fläche, Umfang und Durchmesser eines Kreises mit Radius $r$?",
    "antwort": "Fläche:\n\n$$A = \\pi \\cdot r^2$$\n\nUmfang:\n\n$$U = 2\\pi \\cdot r = \\pi \\cdot d$$\n\nDurchmesser:\n\n$$d = 2 \\cdot r$$",
    "bild": "f_kreis.png",
    "thema": "Flächenformeln",
    "bild_frage": null
   },
   {
    "id": "9d4502d33b09",
    "nr": "Geometrie3",
    "quelle": 41,
    "frage": "Wie berechnet man den Flächeninhalt eines Kreisrings?",
    "antwort": "Große Kreisfläche minus kleine Kreisfläche:\n\n$$A = \\pi \\cdot (R^2 - r^2)$$\n\n$R$: äußerer Radius\n\n$r$: innerer Radius",
    "bild": "f_kreisring.png",
    "thema": "Flächenformeln",
    "bild_frage": null
   },
   {
    "id": "f99f4daf23ae",
    "nr": "Geometrie4",
    "quelle": 42,
    "frage": "Wie berechnet man den Flächeninhalt eines Kreisausschnitts (Sektor) mit dem Winkel $\\alpha$?",
    "antwort": "Man nimmt den Anteil $\\frac{\\alpha}{360^\\circ}$ der ganzen Kreisfläche:\n\n$$A = \\pi r^2 \\cdot \\frac{\\alpha}{360^\\circ}$$\n\noder mit der Bogenlänge $b$:\n\n$$A = \\frac{1}{2} \\cdot b \\cdot r$$",
    "bild": "f_kreissektor.png",
    "thema": "Flächenformeln",
    "bild_frage": null
   },
   {
    "id": "a79dd8d580ef",
    "nr": "Geometrie5",
    "quelle": 43,
    "frage": "Wie berechnet man den Flächeninhalt eines Kreisabschnitts (Segment) und die Länge seiner Sehne?",
    "antwort": "Fläche, mit Bogenlänge $b$, Sehne $s$ und Höhe $h$:\n\n$$A = \\frac{1}{2} \\cdot \\left[b \\cdot r - s \\cdot (r - h)\\right]$$\n\nLänge der Sehne:\n\n$$s = 2 \\cdot \\sqrt{2h \\cdot r - h^2}$$",
    "bild": "f_kreissegment.png",
    "thema": "Flächenformeln",
    "bild_frage": null
   },
   {
    "id": "036c8eb17765",
    "nr": "Geometrie6",
    "quelle": 44,
    "frage": "Welche Flächenformeln gelten für Parallelogramm, Rechteck und Quadrat?",
    "antwort": "Parallelogramm: Grundseite mal Höhe\n\n$$A = g \\cdot h$$\n\nRechteck: $A = a \\cdot b$\n\nQuadrat: $A = a^2$",
    "bild": "f_parallelogramm.png",
    "thema": "Flächenformeln",
    "bild_frage": null
   },
   {
    "id": "d59f91122080",
    "nr": "Geometrie7",
    "quelle": 45,
    "frage": "Wie berechnet man den Flächeninhalt eines Trapezes?",
    "antwort": "Mittelwert der beiden parallelen Seiten $a$ und $c$ mal Höhe:\n\n$$A = \\frac{a + c}{2} \\cdot h$$",
    "bild": "f_trapez.png",
    "thema": "Flächenformeln",
    "bild_frage": null
   },
   {
    "id": "2572722216cd",
    "nr": "Geometrie8",
    "quelle": 46,
    "frage": "Wie berechnet man den Flächeninhalt eines Drachenvierecks?",
    "antwort": "Die Hälfte des Produkts der beiden Diagonalen $e$ und $f$ (sie stehen senkrecht aufeinander):\n\n$$A = \\frac{1}{2} \\cdot e \\cdot f$$",
    "bild": "f_drachen.png",
    "thema": "Flächenformeln",
    "bild_frage": null
   },
   {
    "id": "e7440e73693e",
    "nr": "Geometrie9",
    "quelle": 47,
    "frage": "Wie berechnet man den Flächeninhalt einer Raute?",
    "antwort": "$$A = a \\cdot h = \\frac{1}{2} \\cdot e \\cdot f$$\n\nEine Raute hat vier gleich lange Seiten.\n\nSie ist ein besonderes Parallelogramm und ein besonderer Drachen, deshalb passen beide Formeln.",
    "bild": "f_raute.png",
    "thema": "Flächenformeln",
    "bild_frage": null
   },
   {
    "id": "3329274987ce",
    "nr": "Geometrie10",
    "quelle": 48,
    "frage": "Welche Formeln gelten für Körper, die überall gleich dick sind (Quader, Prisma, Zylinder)?",
    "antwort": "Volumen: Grundfläche mal Höhe\n\n$$V = G \\cdot h$$\n\nOberfläche: Grund- und Deckfläche plus Mantelfläche $M$\n\n$$O = 2 \\cdot G + M$$",
    "bild": null,
    "thema": "Volumen und Oberfläche",
    "bild_frage": null
   },
   {
    "id": "2a3d4291baea",
    "nr": "Geometrie11",
    "quelle": 49,
    "frage": "Welche Formeln gelten für Volumen und Oberfläche eines Zylinders?",
    "antwort": "Volumen:\n\n$$V = \\pi \\cdot r^2 \\cdot h$$\n\nOberfläche:\n\n$$O = 2\\pi \\cdot r \\cdot (r + h)$$",
    "bild": "k_zylinder.png",
    "thema": "Volumen und Oberfläche",
    "bild_frage": null
   },
   {
    "id": "9261994074a1",
    "nr": "Geometrie12",
    "quelle": 50,
    "frage": "Wie berechnet man das Volumen einer Pyramide oder eines Kegels?",
    "antwort": "Ein Drittel von Grundfläche mal Höhe:\n\n$$V = \\frac{1}{3} \\cdot G \\cdot h$$",
    "bild": "k_kegel.png",
    "thema": "Volumen und Oberfläche",
    "bild_frage": null
   },
   {
    "id": "be6ce03aad6d",
    "nr": "Geometrie13",
    "quelle": 51,
    "frage": "Wie groß ist die Oberfläche eines Kegels mit Radius $r$ und Höhe $h$?",
    "antwort": "Grundkreis plus Mantel:\n\n$$O = \\pi r^2 + \\pi r s$$\n\nmit der Mantellinie $s = \\sqrt{r^2 + h^2}$",
    "bild": "k_kegel.png",
    "thema": "Volumen und Oberfläche",
    "bild_frage": null
   },
   {
    "id": "aab86afe4bd0",
    "nr": "Geometrie14",
    "quelle": 52,
    "frage": "Wie berechnet man das Volumen eines Kegel- oder Pyramidenstumpfs?",
    "antwort": "Ganzer Körper minus die abgeschnittene Spitze:\n\n$$V_{\\text{Stumpf}} = V_{\\text{gesamt}} - V_{\\text{Spitze}}$$",
    "bild": null,
    "thema": "Volumen und Oberfläche",
    "bild_frage": null
   },
   {
    "id": "6386326cb779",
    "nr": "Geometrie15",
    "quelle": 53,
    "frage": "Welche Formeln gelten für eine Kugel mit Radius $r$?",
    "antwort": "Volumen:\n\n$$V = \\frac{4}{3} \\cdot \\pi \\cdot r^3$$\n\nOberfläche:\n\n$$O = 4\\pi \\cdot r^2 = \\pi \\cdot d^2$$\n\nUmfang eines Großkreises:\n\n$$U = 2\\pi \\cdot r$$",
    "bild": "k_kugel.png",
    "thema": "Volumen und Oberfläche",
    "bild_frage": null
   },
   {
    "id": "8e947d2ee180",
    "nr": "Geometrie16",
    "quelle": 54,
    "frage": "Welche Formeln gelten für eine Kugelkappe (Kugelsegment) mit der Höhe $h$?",
    "antwort": "Volumen:\n\n$$V = \\frac{1}{3}\\pi h^2 (3r - h)$$\n\nOberfläche (Kappe und Grundkreis):\n\n$$O = \\pi h (4r - h)$$\n\nRadius $p$ des Grundkreises:\n\n$$p^2 = h \\cdot (2r - h)$$",
    "bild": null,
    "thema": "Volumen und Oberfläche",
    "bild_frage": null
   },
   {
    "id": "210162abb427",
    "nr": "Geometrie17",
    "quelle": 55,
    "frage": "Wie rechnet man einen Winkel vom Gradmaß ins Bogenmaß um und zurück?",
    "antwort": "Merkhilfe: $180^\\circ$ entsprechen $\\pi$.\n\n$$\\alpha_r = \\frac{\\pi}{180^\\circ} \\cdot \\alpha$$\n\n$$\\alpha = \\frac{180^\\circ}{\\pi} \\cdot \\alpha_r$$",
    "bild": null,
    "thema": "Winkelmaße",
    "bild_frage": null
   },
   {
    "id": "a0f3d2e89381",
    "nr": "Geometrie18",
    "quelle": 56,
    "frage": "Wie lang ist ein Kreisbogen mit Radius $r$ und Mittelpunktswinkel $\\alpha$?",
    "antwort": "$$b = \\frac{\\pi}{180^\\circ} \\cdot \\alpha \\cdot r = \\alpha_r \\cdot r$$\n\nDas Bogenmaß $\\alpha_r$ ist genau die Bogenlänge auf dem Einheitskreis ($r = 1$).",
    "bild": "w_bogen.png",
    "thema": "Winkelmaße",
    "bild_frage": null
   },
   {
    "id": "54ea4a4228bc",
    "nr": "Geometrie19",
    "quelle": 57,
    "frage": "Wie ist der Sinus eines Winkels im rechtwinkligen Dreieck festgelegt?",
    "antwort": "Gegenkathete durch Hypotenuse:\n\n$$\\sin \\alpha = \\frac{a}{c}$$\n\nWinkel ausrechnen: $\\alpha = \\arcsin \\frac{a}{c}$",
    "bild": "t_rechtwinklig.png",
    "thema": "Winkelfunktionen am Dreieck",
    "bild_frage": null
   },
   {
    "id": "edb993261c35",
    "nr": "Geometrie20",
    "quelle": 58,
    "frage": "Wie ist der Kosinus eines Winkels im rechtwinkligen Dreieck festgelegt?",
    "antwort": "Ankathete durch Hypotenuse:\n\n$$\\cos \\alpha = \\frac{b}{c}$$\n\nWinkel ausrechnen: $\\alpha = \\arccos \\frac{b}{c}$",
    "bild": "t_rechtwinklig.png",
    "thema": "Winkelfunktionen am Dreieck",
    "bild_frage": null
   },
   {
    "id": "644907cc7e5c",
    "nr": "Geometrie21",
    "quelle": 59,
    "frage": "Wie ist der Tangens eines Winkels im rechtwinkligen Dreieck festgelegt?",
    "antwort": "Gegenkathete durch Ankathete:\n\n$$\\tan \\alpha = \\frac{a}{b}$$\n\nWinkel ausrechnen: $\\alpha = \\arctan \\frac{a}{b}$\n\nAuf dem Taschenrechner heißen die Umkehrfunktionen $\\sin^{-1}$, $\\cos^{-1}$ und $\\tan^{-1}$.",
    "bild": "t_rechtwinklig.png",
    "thema": "Winkelfunktionen am Dreieck",
    "bild_frage": null
   },
   {
    "id": "690d7419a153",
    "nr": "Geometrie22",
    "quelle": 60,
    "frage": "Was besagt der Sinussatz?",
    "antwort": "In jedem Dreieck ist das Verhältnis aus Seite und Sinus des gegenüberliegenden Winkels gleich:\n\n$$\\frac{a}{\\sin \\alpha} = \\frac{b}{\\sin \\beta} = \\frac{c}{\\sin \\gamma}$$\n\nAchtung: $\\sin^{-1}$ liefert nur Winkel bis $90^\\circ$.\n\nEin stumpfer Winkel ist $180^\\circ$ minus dieses Ergebnis.",
    "bild": "t_dreieck.png",
    "thema": "Winkelfunktionen am Dreieck",
    "bild_frage": null
   },
   {
    "id": "c19c91f0eb47",
    "nr": "Geometrie23",
    "quelle": 61,
    "frage": "Was besagt der Kosinussatz?",
    "antwort": "Er verallgemeinert den Satz des Pythagoras auf beliebige Dreiecke:\n\n$$a^2 = b^2 + c^2 - 2bc \\cdot \\cos \\alpha$$\n\n$$b^2 = a^2 + c^2 - 2ac \\cdot \\cos \\beta$$\n\n$$c^2 = a^2 + b^2 - 2ab \\cdot \\cos \\gamma$$",
    "bild": "t_dreieck.png",
    "thema": "Winkelfunktionen am Dreieck",
    "bild_frage": null
   },
   {
    "id": "15fc045a350b",
    "nr": "Geometrie24",
    "quelle": 62,
    "frage": "Wie berechnet man den Radius $R$ des Umkreises eines Dreiecks?",
    "antwort": "$$R = \\frac{a}{2 \\sin \\alpha} = \\frac{b}{2 \\sin \\beta} = \\frac{c}{2 \\sin \\gamma}$$",
    "bild": "t_dreieck.png",
    "thema": "Winkelfunktionen am Dreieck",
    "bild_frage": null
   },
   {
    "id": "55f7f88c2778",
    "nr": "Geometrie25",
    "quelle": 63,
    "frage": "Wie berechnet man den Radius $r$ des Inkreises eines Dreiecks?",
    "antwort": "$$r = \\frac{b + c - a}{2} \\cdot \\tan \\frac{\\alpha}{2}$$\n\n$$= \\frac{a + c - b}{2} \\cdot \\tan \\frac{\\beta}{2}$$\n\n$$= \\frac{a + b - c}{2} \\cdot \\tan \\frac{\\gamma}{2}$$",
    "bild": "t_dreieck.png",
    "thema": "Winkelfunktionen am Dreieck",
    "bild_frage": null
   },
   {
    "id": "22ab7220c751",
    "nr": "Geometrie26",
    "quelle": 64,
    "frage": "Wie berechnet man die Höhen eines Dreiecks mit dem Sinus?",
    "antwort": "Die Höhe ist jeweils die Gegenkathete in einem rechtwinkligen Teildreieck:\n\n$$h_c = b \\cdot \\sin \\alpha$$\n\n$$h_a = b \\cdot \\sin \\gamma$$\n\n$$h_b = c \\cdot \\sin \\alpha$$",
    "bild": "t_dreieck.png",
    "thema": "Winkelfunktionen am Dreieck",
    "bild_frage": null
   }
  ]
 },
 {
  "id": "geraden_parabeln",
  "name": "Epoche 11 – Geraden und Parabeln",
  "kurz": "Parabeln",
  "frage": "#CDEBAE",
  "antwort": "#E9F6DA",
  "karten": [
   {
    "id": "ee6b67ad5c8a",
    "nr": "Parabeln1",
    "quelle": 1,
    "frage": "Wie sieht die Hauptform einer Geradengleichung aus, und was bedeuten die Buchstaben?",
    "antwort": "$$y = m \\cdot x + c$$\n\n$m$: Steigung, mit $m = \\dfrac{a}{b}$ (Höhe durch Breite des Steigungsdreiecks)\n\n$c$: y-Achsenabschnitt (dort schneidet die Gerade die y-Achse)",
    "bild": "g_hauptform.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "d0da215033f0",
    "nr": "Parabeln2",
    "quelle": 2,
    "frage": "Eine Gerade hat die Steigung $m$ und geht durch den Punkt $Q(x_0 \\mid y_0)$.\nWie stellt man ihre Gleichung auf?",
    "antwort": "Mit der Punkt-Steigungs-Form:\n\n$$y = m \\cdot (x - x_0) + y_0$$",
    "bild": null,
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "401d21e42859",
    "nr": "Parabeln3",
    "quelle": 3,
    "frage": "Welche Gleichung hat eine Gerade, die parallel zur x-Achse verläuft?",
    "antwort": "Alle Punkte haben denselben y-Wert $c$:\n\n$$y = c$$",
    "bild": "g_parallel_x.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "133b1fb9932a",
    "nr": "Parabeln4",
    "quelle": 4,
    "frage": "Welche Gleichung hat eine Gerade, die parallel zur y-Achse verläuft?",
    "antwort": "Alle Punkte haben denselben x-Wert $a$:\n\n$$x = a$$\n\nAchtung: Das ist keine Funktion, weil zu $x = a$ unendlich viele y-Werte gehören.",
    "bild": "g_parallel_y.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "11ebce6c9581",
    "nr": "Parabeln5",
    "quelle": 5,
    "frage": "Wie berechnet man die Steigung $m$ einer Geraden durch $P(x_P \\mid y_P)$ und $Q(x_Q \\mid y_Q)$?",
    "antwort": "Höhenunterschied geteilt durch Breitenunterschied (Differenzenquotient):\n\n$$m = \\frac{y_Q - y_P}{x_Q - x_P}$$",
    "bild": "g_steigung.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "2a8537c9b49c",
    "nr": "Parabeln6",
    "quelle": 6,
    "frage": "Wie hängen die Steigung $m$ und der Steigungswinkel $\\alpha$ einer Geraden zusammen?",
    "antwort": "Die Steigung ist der Tangens des Steigungswinkels:\n\n$$m = \\tan \\alpha$$\n\numgekehrt: $\\alpha = \\arctan m$",
    "bild": "g_steigungswinkel.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "c8af15f79713",
    "nr": "Parabeln7",
    "quelle": 7,
    "frage": "Wie findet man den Mittelpunkt $M$ der Strecke zwischen $P(x_P \\mid y_P)$ und $Q(x_Q \\mid y_Q)$?",
    "antwort": "Man nimmt von beiden Koordinaten den Mittelwert:\n\n$$M\\left(\\frac{x_P + x_Q}{2} \\;\\middle|\\; \\frac{y_P + y_Q}{2}\\right)$$",
    "bild": "g_mittelpunkt.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "95c8491e85fb",
    "nr": "Parabeln8",
    "quelle": 8,
    "frage": "Wie lang ist die Strecke zwischen $P(x_P \\mid y_P)$ und $Q(x_Q \\mid y_Q)$?",
    "antwort": "Mit dem Satz des Pythagoras im Steigungsdreieck:\n\n$$\\overline{PQ} = \\sqrt{(x_Q - x_P)^2 + (y_Q - y_P)^2}$$",
    "bild": "g_streckenlaenge.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "46583daf6f24",
    "nr": "Parabeln9",
    "quelle": 9,
    "frage": "Wann verlaufen zwei Geraden $g$ und $h$ parallel?",
    "antwort": "Wenn ihre Steigungen gleich sind:\n\n$$m_g = m_h$$\n\nSind auch die y-Achsenabschnitte gleich, liegen die Geraden aufeinander.",
    "bild": "g_parallel.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "5d6d76476415",
    "nr": "Parabeln10",
    "quelle": 10,
    "frage": "Wann stehen zwei Geraden $g$ und $h$ senkrecht (orthogonal) aufeinander?",
    "antwort": "Wenn das Produkt ihrer Steigungen $-1$ ergibt:\n\n$$m_g \\cdot m_h = -1$$\n\nDie eine Steigung ist also der negative Kehrwert der anderen:\n\n$$m_g = -\\frac{1}{m_h}$$",
    "bild": "g_orthogonal.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "e1bea3c3bc8c",
    "nr": "Parabeln11",
    "quelle": 11,
    "frage": "Welche Gleichungen haben die beiden Winkelhalbierenden des Koordinatensystems?",
    "antwort": "durch den 1. und 3. Quadranten: $y = x$\n\ndurch den 2. und 4. Quadranten: $y = -x$",
    "bild": "g_winkelhalbierende.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "845748f7fbdb",
    "nr": "Parabeln12",
    "quelle": 65,
    "frage": "Wie zeichnet man eine Gerade $y = mx + b$ in ein Koordinatensystem?",
    "antwort": "$m$ ist die Steigung, $b$ ist der y-Achsenabschnitt.\n\n1. Den Punkt $(0 \\mid b)$ auf der y-Achse markieren.\n\n2. Von dort das Steigungsdreieck zeichnen:\n\n1 nach rechts und $m$ nach oben (bei negativem $m$ nach unten).\n\n3. Die beiden Punkte verbinden.",
    "bild": "g_zeichnen.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "864bae7a4b3f",
    "nr": "Parabeln13",
    "quelle": null,
    "frage": "Was bedeuten $m$ und $n$ in der Geradengleichung $g(x) = mx + n$?",
    "antwort": "$m$: Steigung (bei $m < 0$ fällt die Gerade)\n\n$n$: y-Achsenabschnitt\n\nDie Gerade schneidet die y-Achse in $(0 \\mid n)$.",
    "bild": "p_m_n.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "635e942bdd81",
    "nr": "Parabeln14",
    "quelle": null,
    "frage": "Wie bestimmt man den Schnittpunkt zweier Geraden $g$ und $h$?",
    "antwort": "Die Funktionsterme gleichsetzen: $m_1 x + n_1 = m_2 x + n_2$\n\nNach $x$ auflösen, dann den y-Wert durch Einsetzen berechnen.\n\nHaben die Geraden dieselbe Steigung, gibt es\n\nkeinen Schnittpunkt (parallel)\n\noder unendlich viele (identisch).",
    "bild": "p_schnitt_geraden.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "91f567d00605",
    "nr": "Parabeln15",
    "quelle": null,
    "frage": "Wie berechnet man die Nullstelle einer Geraden $y = mx + n$?",
    "antwort": "$y = 0$ setzen und nach $x$ auflösen:\n\n$$x = -\\frac{n}{m} \\quad (m \\neq 0)$$",
    "bild": "p_nullstelle_gerade.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "a3d9f22425fb",
    "nr": "Parabeln16",
    "quelle": null,
    "frage": "Wie stellt man die Gleichung einer Geraden durch zwei Punkte $P_1(x_1 \\mid y_1)$ und $P_2(x_2 \\mid y_2)$ auf?",
    "antwort": "## Punkte einsetzen\n\nBeide Punkte in $y = mx + n$ einsetzen.\n\nMan bekommt ein Gleichungssystem\nmit den Unbekannten $m$ und $n$.\n\nDieses löst man, z. B. mit dem Subtraktionsverfahren.\n\n## Zwei-Punkte-Form\n\nDie beiden Punkte in die Zwei-Punkte-Form einsetzen:\n\n$$y = \\frac{y_2 - y_1}{x_2 - x_1} \\cdot (x - x_1) + y_1$$",
    "bild": null,
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "1c6068746535",
    "nr": "Parabeln17",
    "quelle": null,
    "frage": "Welche Gleichungen haben die x-Achse und die y-Achse?",
    "antwort": "x-Achse: $y = 0$\n\ny-Achse: $x = 0$",
    "bild": null,
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "ee7ff4314a6e",
    "nr": "Parabeln18",
    "quelle": null,
    "frage": "Wie berechnet man den Schnittwinkel zweier Geraden mit den Steigungen $m_1$ und $m_2$?",
    "antwort": "$$\\tan\\alpha = \\left|\\frac{m_2 - m_1}{1 + m_1 \\cdot m_2}\\right|$$\n\nDen Winkel einer Geraden mit der x-Achse bekommt man aus $\\tan\\alpha = m$.",
    "bild": null,
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "d8e1fe6e270d",
    "nr": "Parabeln19",
    "quelle": null,
    "frage": "Was ist eine Funktion?",
    "antwort": "Eine Funktion ordnet jedem x-Wert genau einen y-Wert zu.\n\n$f(x)$ (gelesen „f von x“) ist der Funktionswert an der Stelle $x$.\n\nBeispiel: Für $f(x) = x^2$ ist $f(3) = 9$,\n\nalso liegt $P(3 \\mid 9)$ auf dem Graphen.",
    "bild": null,
    "thema": "Funktionen",
    "bild_frage": null
   },
   {
    "id": "7c7afe508b8f",
    "nr": "Parabeln20",
    "quelle": 13,
    "frage": "Wie geht man vor, um eine quadratische Gleichung zu lösen?",
    "antwort": "1. Falls Klammern da sind, alle Klammern auflösen.\n\n2. Zusammenfassen, was geht.\n\n3. Alles auf eine Seite bringen, sodass auf der anderen Seite $0$ steht.\n\n4. Die abc-Formel oder die pq-Formel anwenden.",
    "bild": null,
    "thema": "Gleichungen",
    "bild_frage": null
   },
   {
    "id": "a55764325b23",
    "nr": "Parabeln21",
    "quelle": 15,
    "frage": "Woran erkennt man, ob eine quadratische Gleichung keine, eine oder zwei Lösungen hat?",
    "antwort": "An der Diskriminante $\\textcolor{#c62828}{D}$.\n\nDas ist der rote Term unter der Wurzel.\n\n$\\textcolor{#c62828}{D} > 0$: zwei Lösungen\n\n$\\textcolor{#c62828}{D} = 0$: eine Lösung\n\n$\\textcolor{#c62828}{D} < 0$: keine Lösung\n\n## abc-Formel für $ax^2 + bx + c = 0$\n\n$$x_{1,2} = \\frac{-b \\pm \\sqrt{\\color{#c62828}{b^2 - 4ac}}}{2a}$$\n\n## pq-Formel für $x^2 + px + q = 0$\n\n$$x_{1,2} = -\\frac{p}{2} \\pm \\sqrt{\\color{#c62828}{\\left(\\frac{p}{2}\\right)^2 - q}}$$",
    "bild": null,
    "thema": "Gleichungen",
    "bild_frage": null
   },
   {
    "id": "8967230694b2",
    "nr": "Parabeln22",
    "quelle": 19,
    "frage": "Was sagt der Satz vom Nullprodukt?",
    "antwort": "Ein Produkt ist genau dann null, wenn mindestens ein Faktor null ist.\n\nMan darf also jeden Faktor einzeln null setzen.\n\nBeispiel:\n\n$$x \\cdot (x + 4) \\cdot (x - 2) \\cdot (x + 1) = 0$$\n\n$$x_1 = 0, \\; x_2 = -4, \\; x_3 = 2, \\; x_4 = -1$$",
    "bild": null,
    "thema": "Gleichungen",
    "bild_frage": null
   },
   {
    "id": "eed96eca442b",
    "nr": "Parabeln23",
    "quelle": 26,
    "frage": "Mit welchen Verfahren kann man ein Gleichungssystem\naus zwei Gleichungen mit zwei Unbekannten lösen?",
    "antwort": "Additionsverfahren, Subtraktionsverfahren, Gleichsetzungsverfahren und Einsetzungsverfahren.\n\nMeistens ist es egal, welches man nimmt.\n\nAm besten das, das am einfachsten aussieht.",
    "bild": null,
    "thema": "Gleichungssysteme",
    "bild_frage": null
   },
   {
    "id": "caada28f2fa2",
    "nr": "Parabeln24",
    "quelle": 27,
    "frage": "Wie funktioniert das Additionsverfahren?\n\n(2 Gleichungen, 2 Unbekannte)",
    "antwort": "1. Falls nötig, die Gleichungen ordnen:\n\nNenner und Klammern beseitigen.\n\n$x$ unter $x$ und $y$ unter $y$ schreiben.\n\n2. Eine oder beide Gleichungen so multiplizieren, dass vor $x$ (oder vor $y$) dieselbe Zahl mit verschiedenem Vorzeichen steht.\n\nBeispiel: $6x$ und $-6x$\n\n3. Beide Gleichungen addieren. Dabei fällt $x$ weg.\n\nBeispiel:\n\n$$\\begin{aligned} \\text{I: } & x + y = 5 \\\\ \\text{II: } & x - y = 1 \\end{aligned}$$\n\nI + II: $2x = 6$, also $x = 3$.\n\nIn I einsetzen: $3 + y = 5$, also $y = 2$.",
    "bild": null,
    "thema": "Gleichungssysteme",
    "bild_frage": null
   },
   {
    "id": "96934fe7e3b4",
    "nr": "Parabeln25",
    "quelle": 29,
    "frage": "Wie funktioniert das Subtraktionsverfahren?\n\n(2 Gleichungen, 2 Unbekannte)",
    "antwort": "1. Falls nötig, die Gleichungen ordnen:\n\nNenner und Klammern beseitigen.\n\n$x$ unter $x$ und $y$ unter $y$ schreiben.\n\n2. Eine oder beide Gleichungen so multiplizieren, dass vor $x$ (oder vor $y$) in beiden dieselbe Zahl steht.\n\n3. Die Gleichungen voneinander abziehen. Dabei fällt $x$ weg.\n\nBeispiel:\n\n$$\\begin{aligned} \\text{I: } & 2x + y = 7 \\\\ \\text{II: } & x + y = 4 \\end{aligned}$$\n\nI − II: $x = 3$\n\nIn II einsetzen: $3 + y = 4$, also $y = 1$.",
    "bild": null,
    "thema": "Gleichungssysteme",
    "bild_frage": null
   },
   {
    "id": "e34eabd02e3f",
    "nr": "Parabeln26",
    "quelle": 31,
    "frage": "Wie funktioniert das Gleichsetzungsverfahren?\n\n(2 Gleichungen, 2 Unbekannte)",
    "antwort": "1. Falls nötig, Nenner und Klammern beseitigen.\n\n2. Beide Gleichungen nach $y$ auflösen und dann gleichsetzen.\n\n3. In der neuen Gleichung kommt nur noch $x$ vor. Nach $x$ auflösen.\n\nBeispiel:\n\n$$\\begin{aligned} \\text{I: } & y = 2x - 1 \\\\ \\text{II: } & y = x + 2 \\end{aligned}$$\n\nGleichsetzen: $2x - 1 = x + 2$, also $x = 3$.\n\nIn II einsetzen: $y = 3 + 2 = 5$.",
    "bild": null,
    "thema": "Gleichungssysteme",
    "bild_frage": null
   },
   {
    "id": "8f7b43ae5e4c",
    "nr": "Parabeln27",
    "quelle": 33,
    "frage": "Wie funktioniert das Einsetzungsverfahren?\n\n(2 Gleichungen, 2 Unbekannte)",
    "antwort": "1. Falls nötig, Nenner und Klammern beseitigen.\n\n2. Eine Gleichung nach $x$ (oder $y$) auflösen und in die andere Gleichung einsetzen.\n\n3. In der neuen Gleichung gibt es nur noch eine Unbekannte. Nach ihr auflösen.\n\nBeispiel:\n\n$$\\begin{aligned} \\text{I: } & y = 2x \\\\ \\text{II: } & x + y = 9 \\end{aligned}$$\n\nI in II einsetzen: $x + 2x = 9$, also $3x = 9$ und $x = 3$.\n\nIn I einsetzen: $y = 2 \\cdot 3 = 6$.",
    "bild": null,
    "thema": "Gleichungssysteme",
    "bild_frage": null
   },
   {
    "id": "bdb356ef44f5",
    "nr": "Parabeln28",
    "quelle": 88,
    "frage": "Wie sehen die Funktionen $y = x^2$ und $y = -x^2$ aus, und wie heißen sie?",
    "antwort": "Das sind die beiden Normalparabeln mit dem Scheitel im Ursprung.\n\n$y = x^2$ ist nach oben geöffnet.\n\n$y = -x^2$ ist nach unten geöffnet.",
    "bild": "p_normalparabeln.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "8436072964df",
    "nr": "Parabeln29",
    "quelle": 89,
    "frage": "Was weiß man über eine Parabel der Form $y = ax^2 + c$?",
    "antwort": "Sie ist symmetrisch zur y-Achse.\n\nIhr Scheitel liegt auf der y-Achse:\n\n$$S(0 \\mid c)$$",
    "bild": "p_ax2_c.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "a5bb05ef82d6",
    "nr": "Parabeln30",
    "quelle": 90,
    "frage": "Woran erkennt man bei $y = ax^2 + bx + c$,\nob die Parabel nach oben oder unten geöffnet ist und ob sie breiter oder schmaler ist?",
    "antwort": "Alles hängt an der Zahl $a$ vor $x^2$:\n\n$a > 0$: nach oben geöffnet\n\n$a < 0$: nach unten geöffnet\n\n$-1 < a < 1$: breiter als die Normalparabel.\n\n$a < -1$ oder $a > 1$: schmaler als die Normalparabel.",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "00287529d3b5",
    "nr": "Parabeln31",
    "quelle": 91,
    "frage": "Welche drei Formen kann eine Parabelgleichung haben?",
    "antwort": "**Normalform:** $y = ax^2 + bx + c$\n\n**Scheitelform:** $y = a(x - d)^2 + e$\n\nMan sieht den Scheitel $S(d \\mid e)$ direkt.\n\n**Linearfaktorform:** $y = a(x - x_1)(x - x_2)$\n\nMan sieht die Nullstellen $x_1$ und $x_2$ direkt.",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "7a0eb7afae05",
    "nr": "Parabeln32",
    "quelle": 93,
    "frage": "Wie berechnet man die Schnittpunkte einer Parabel mit der x-Achse?",
    "antwort": "Das sind die Nullstellen:\n\n$y = 0$ setzen und die Gleichung lösen, meistens mit der abc-Formel oder der pq-Formel.\n\nEs kann keine, eine oder zwei Lösungen geben.",
    "bild": "p_achsenschnitt_x.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "7a9d94909f57",
    "nr": "Parabeln33",
    "quelle": null,
    "frage": "Wie berechnet man den Schnittpunkt einer Parabel mit der y-Achse?",
    "antwort": "$x = 0$ einsetzen.\n\nMan bekommt sofort den y-Wert.\n\nBei $y = ax^2 + bx + c$ ist das der Punkt $(0 \\mid c)$.",
    "bild": "p_achsenschnitt_y.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "8ceaf5c2a4f6",
    "nr": "Parabeln34",
    "quelle": 95,
    "frage": "Wie wandelt man die Linearfaktorform in die Normalform um, und umgekehrt?",
    "antwort": "**Linearfaktorform zu Normalform:**\n\nDie Klammern in $y = a(x - x_1)(x - x_2)$ ausmultiplizieren.\n\n**Normalform zu Linearfaktorform:**\n\nDie Nullstellen $x_1$, $x_2$ von $y = ax^2 + bx + c$ berechnen und einsetzen.\n\nBei nur einer Nullstelle: $y = a(x - x_1)^2$\n\nOhne Nullstelle gibt es keine Linearfaktorform.",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "8bdb978e1134",
    "nr": "Parabeln35",
    "quelle": 97,
    "frage": "Wie wandelt man die Scheitelform in die Normalform um, und umgekehrt?",
    "antwort": "**Scheitelform zu Normalform:**\n\nDie Klammer in $y = a(x - d)^2 + e$ mit der binomischen Formel auflösen und zusammenfassen.\n\n**Normalform zu Scheitelform:**\n\n1. Den Scheitelpunkt berechnen, mit quadratischer Ergänzung oder mit der Formel $d = -\\frac{b}{2a}$ und $e = f(d)$.\n\n2. $d$, $e$ und das $a$ aus der Normalform in die Scheitelform einsetzen.\n\nBeispiel:\n\n$$\\begin{aligned} y &= 2(x - 1)^2 + 3 \\\\ &= 2(x^2 - 2x + 1) + 3 \\\\ &= 2x^2 - 4x + 5 \\end{aligned}$$\n\nZurück:\n\n$d = -\\frac{-4}{2 \\cdot 2} = 1$\n\n$e = f(1) = 2 - 4 + 5 = 3$\n\nalso $y = 2(x - 1)^2 + 3$",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "cf6358c9d84b",
    "nr": "Parabeln36",
    "quelle": 99,
    "frage": "Wie zeichnet man eine Normalparabel?",
    "antwort": "Scheitelpunkt berechnen und dort die Parabelschablone anlegen.\n\nDabei auf die Öffnung achten (nach oben oder unten).\n\nMan kann auch eine Wertetabelle machen.",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "e71a8663a97e",
    "nr": "Parabeln37",
    "quelle": 100,
    "frage": "Wie zeichnet man eine allgemeine Parabel?",
    "antwort": "Man macht eine Wertetabelle, trägt die Punkte ins Koordinatensystem ein und verbindet sie zu einer glatten Kurve.",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "b02f7e7e9e4c",
    "nr": "Parabeln38",
    "quelle": 101,
    "frage": "Wie stellt man die Gleichung einer Normalparabel auf, wenn ihr Scheitelpunkt bekannt ist?",
    "antwort": "Man setzt den Scheitelpunkt in die Scheitelform ein:\n\nnach oben geöffnet: $y = (x - d)^2 + e$\n\nnach unten geöffnet: $y = -(x - d)^2 + e$\n\nWird die Normalform verlangt, löst man danach die Klammer auf.",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "12a88f2c6321",
    "nr": "Parabeln39",
    "quelle": 103,
    "frage": "Wie stellt man die Gleichung einer Normalparabel auf, wenn zwei Punkte bekannt sind?",
    "antwort": "Beide Punkte in $y = x^2 + px + q$ (bzw. $y = -x^2 + px + q$) einsetzen.\n\nMan bekommt ein Gleichungssystem\nmit den Unbekannten $p$ und $q$.\n\nDieses löst man, z. B. mit dem Additionsverfahren.",
    "bild": "p_zwei_punkte.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "83ef2ea14392",
    "nr": "Parabeln40",
    "quelle": 105,
    "frage": "Wie stellt man die Gleichung einer allgemeinen Parabel auf,\nwenn der Scheitelpunkt und ein weiterer Punkt bekannt sind?",
    "antwort": "1. Den Scheitelpunkt in die Scheitelform $y = a(x - d)^2 + e$ einsetzen.\n\n2. Den anderen Punkt für $x$ und $y$ einsetzen und $a$ ausrechnen.\n\n3. Für die Normalform die Klammer auflösen.",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "cce056904985",
    "nr": "Parabeln41",
    "quelle": 107,
    "frage": "Wie bestimmt man die Schnittpunkte einer Parabel mit einer Geraden,\nund wie viele kann es geben?",
    "antwort": "Die beiden Funktionsterme gleichsetzen und die quadratische Gleichung lösen.\n\nEs gibt keinen, einen oder zwei Schnittpunkte.\n\nBei genau einem Punkt berührt die Gerade die Parabel (Tangente).\n\nBeispiel: $f(x) = x^2$ und $g(x) = x + 2$\n\n$$x^2 = x + 2 \\;\\Rightarrow\\; x^2 - x - 2 = 0$$\n\nLösungen: $x_1 = -1$ und $x_2 = 2$\n\nSchnittpunkte: $S_1(-1 \\mid 1)$ und $S_2(2 \\mid 4)$",
    "bild": "p_schnitt_parabel_gerade.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "5b471214e520",
    "nr": "Parabeln42",
    "quelle": null,
    "frage": "Wie bestimmt man die Schnittpunkte zweier Parabeln,\nund wie viele kann es geben?",
    "antwort": "Die beiden Funktionsterme gleichsetzen und die Gleichung lösen.\n\nEntsteht eine quadratische Gleichung, gibt es keinen, einen oder zwei Schnittpunkte.\n\nFällt $x^2$ weg (gleiches $a$), entsteht eine lineare Gleichung.\n\nDann gibt es meistens genau einen Schnittpunkt.\n\nBeispiel: $f(x) = x^2$ und $g(x) = -x^2 + 2$\n\n$$x^2 = -x^2 + 2 \\;\\Rightarrow\\; 2x^2 = 2 \\;\\Rightarrow\\; x^2 = 1$$\n\nLösungen: $x_1 = -1$ und $x_2 = 1$\n\nSchnittpunkte: $S_1(-1 \\mid 1)$ und $S_2(1 \\mid 1)$",
    "bild": "p_schnitt_parabeln.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "7ac99643b063",
    "nr": "Parabeln43",
    "quelle": null,
    "frage": "Welche Eigenschaften hat die Normalparabel $f(x) = x^2$?",
    "antwort": "Scheitel $S(0 \\mid 0)$, das ist ihr tiefster Punkt.\n\nSie ist nach oben geöffnet und symmetrisch zur y-Achse.\n\nLinks vom Scheitel fällt sie, rechts steigt sie.\n\nWertemenge: alle $y \\geq 0$\n\nEinzige Nullstelle: $x = 0$",
    "bild": "p_normalparabeln.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "672d25005184",
    "nr": "Parabeln44",
    "quelle": null,
    "frage": "Wie zeichnet man eine Normalparabel vom Scheitel aus, ohne Wertetabelle und ohne Schablone?",
    "antwort": "Vom Scheitel aus, jeweils nach links und rechts:\n\n1 zur Seite und 1 nach oben\n\n2 zur Seite und 4 nach oben\n\n3 zur Seite und 9 nach oben",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "30bbc0f29b63",
    "nr": "Parabeln45",
    "quelle": null,
    "frage": "Wann heißt eine Parabel $f(x) = ax^2 + bx + c$ Normalparabel?",
    "antwort": "Wenn $a = 1$ (nach oben geöffnet) oder $a = -1$ (nach unten geöffnet) ist.\n\nGanz egal, welche Werte $b$ und $c$ haben.",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "e78efdf30209",
    "nr": "Parabeln46",
    "quelle": null,
    "frage": "Wie entsteht der Graph von $f(x) = ax^2$ aus der Normalparabel?",
    "antwort": "$a > 1$: Streckung in y-Richtung, die Parabel wird schmaler.\n\n$0 < a < 1$: Stauchung in y-Richtung, die Parabel wird breiter.\n\n$a < 0$: zusätzlich Spiegelung an der x-Achse, die Parabel ist nach unten geöffnet.",
    "bild": "p_streckung.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "342b1f6cfe4f",
    "nr": "Parabeln47",
    "quelle": null,
    "frage": "Wohin verschiebt $d$ die Parabel $f(x) = a(x - d)^2$?",
    "antwort": "Um $d$ Einheiten in x-Richtung:\n\nbei $d > 0$ nach rechts\n\nbei $d < 0$ nach links\n\nAchtung:\n\n$y = (x - 2)^2$ ist nach rechts verschoben.\n\n$y = (x + 2)^2$ ist nach links verschoben.",
    "bild": "p_verschiebung_d.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "7bc88a9aab44",
    "nr": "Parabeln48",
    "quelle": null,
    "frage": "Was kann man an der Scheitelform $f(x) = a(x - d)^2 + e$ ablesen?",
    "antwort": "Den Scheitel $S(d \\mid e)$.\n\n$a$: Öffnung und Form\n\n$d$: Verschiebung in x-Richtung\n\n$e$: Verschiebung in y-Richtung\n\nDie Symmetrieachse ist die senkrechte Gerade $x = d$.",
    "bild": "p_scheitelform.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "aa17b98a6e54",
    "nr": "Parabeln49",
    "quelle": null,
    "frage": "Wie findet man den Scheitel, wenn man die beiden Nullstellen $x_1$ und $x_2$ kennt?",
    "antwort": "Wegen der Symmetrie liegt der Scheitel genau in der Mitte:\n\n$$d = \\frac{x_1 + x_2}{2}$$\n\nDen y-Wert bekommt man durch Einsetzen: $e = f(d)$.",
    "bild": "p_scheitel_nullstellen.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "2759f9cdf3a5",
    "nr": "Parabeln50",
    "quelle": null,
    "frage": "Wie bringt man $f(x) = x^2 + bx + c$ in die Scheitelform?\n\nBeispiel: $f(x) = x^2 + 2x - 8$",
    "antwort": "## 1. Quadratische Ergänzung\n\nDas Quadrat der Hälfte der Zahl vor $x$ addieren und wieder abziehen, dann die binomische Formel benutzen:\n\n$$x^2 + 2x + 1^2 - 1^2 - 8$$\n\n$$= (x + 1)^2 - 9$$\n\nScheitel: $S(-1 \\mid -9)$\n\n## 2. Einsetzen in die Scheitelpunktformel\n\nMit $a = 1$, $b = 2$ und $c = -8$:\n\n$$d = -\\frac{b}{2a} = -\\frac{2}{2} = -1$$\n\n$$e = f(-1) = 1 - 2 - 8 = -9$$\n\nScheitel: $S(-1 \\mid -9)$, also $f(x) = (x + 1)^2 - 9$",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "8d679b6d030d",
    "nr": "Parabeln51",
    "quelle": null,
    "frage": "Wie bringt man $f(x) = ax^2 + bx + c$ in die Scheitelform, wenn $a \\neq 1$ ist?\nBeispiel: $2x^2 - 8x + 5$",
    "antwort": "Zuerst $a$ ausklammern, dann quadratisch ergänzen:\n\n$$2(x^2 - 4x) + 5 = 2\\big((x - 2)^2 - 4\\big) + 5$$\n\n$$= 2(x - 2)^2 - 3$$\n\nScheitel: $S(2 \\mid -3)$",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "94a1169083f5",
    "nr": "Parabeln52",
    "quelle": null,
    "frage": "Mit welchen Formeln berechnet man den Scheitel $S(d \\mid e)$ von $f(x) = ax^2 + bx + c$ direkt?",
    "antwort": "$$d = -\\frac{b}{2a}$$\n\n$$e = \\frac{4ac - b^2}{4a}$$\n\nDer Scheitelpunkt ist also:\n\n$$S\\left(-\\frac{b}{2a} \\;\\middle|\\; \\frac{4ac - b^2}{4a}\\right)$$\n\nFür die Normalparabel ($a = 1$): $d = -\\frac{b}{2}$ und $e = c - \\left(\\frac{b}{2}\\right)^2$",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "2d9fbea206c1",
    "nr": "Parabeln53",
    "quelle": null,
    "frage": "Wie viele Nullstellen hat eine nach oben geöffnete Parabel mit dem Scheitel $S(d \\mid e)$?",
    "antwort": "Das sieht man an $e$:\n\n$e < 0$: zwei Nullstellen\n\n$e = 0$: eine Nullstelle (der Scheitel liegt auf der x-Achse)\n\n$e > 0$: keine Nullstelle",
    "bild": "p_nullstellen_anzahl.png",
    "thema": "Parabeln",
    "bild_frage": null
   },
   {
    "id": "47766095966b",
    "nr": "Parabeln54",
    "quelle": null,
    "frage": "Wo steigt und wo fällt die Parabel $f(x) = a(x - d)^2 + e$ mit $a > 0$?",
    "antwort": "Für $x \\leq d$ fällt sie.\n\nFür $x \\geq d$ steigt sie.\n\nBei $a < 0$ ist es umgekehrt.",
    "bild": null,
    "thema": "Parabeln",
    "bild_frage": null
   }
  ]
 },
 {
  "id": "funktionen",
  "name": "Epoche 11 – Funktionen und Differentialrechnung",
  "kurz": "Funktionen",
  "frage": "#9DD3A8",
  "antwort": "#D3EDD8",
  "karten": [
   {
    "id": "d0464ab11eea",
    "nr": "Funktionen1",
    "quelle": 1,
    "frage": "Was ist der Differenzenquotient, und was bedeutet er am Graphen?",
    "antwort": "$$\\frac{\\Delta y}{\\Delta x} = \\frac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}$$\n\nEr ist die Steigung der Sekante durch die Kurvenpunkte bei $x_0$ und $x_0 + \\Delta x$.",
    "bild": "f_sekante.png",
    "thema": "Ableitung",
    "bild_frage": null
   },
   {
    "id": "b6cb71455c40",
    "nr": "Funktionen2",
    "quelle": 2,
    "frage": "Was ist der Differenzialquotient (die Ableitung) an der Stelle $x_0$?",
    "antwort": "Der Grenzwert des Differenzenquotienten, wenn $\\Delta x$ gegen null geht:\n\n$$f'(x_0) = \\lim_{\\Delta x \\to 0} \\frac{f(x_0 + \\Delta x) - f(x_0)}{\\Delta x}$$\n\nEr ist die Steigung der Tangente im Punkt $P(x_0 \\mid f(x_0))$.",
    "bild": "f_tangente.png",
    "thema": "Ableitung",
    "bild_frage": null
   },
   {
    "id": "30e70fc317ed",
    "nr": "Funktionen3",
    "quelle": 3,
    "frage": "Wie wird aus einer Sekante eine Tangente?",
    "antwort": "Der zweite Schnittpunkt wandert auf der Kurve immer näher an den Punkt $P$ heran, bis er mit ihm zusammenfällt.\n\nDabei dreht sich die Sekante und wird zur Tangente in $P$.",
    "bild": "f_sekante_tangente.png",
    "thema": "Ableitung",
    "bild_frage": null
   },
   {
    "id": "aedd08693918",
    "nr": "Funktionen4",
    "quelle": 4,
    "frage": "Wie lautet die Potenzregel fürs Ableiten?",
    "antwort": "$$f(x) = x^n \\;\\Rightarrow\\; f'(x) = n \\cdot x^{n-1}$$\n\nDer alte Exponent kommt als Faktor nach vorne, dann wird der Exponent um 1 kleiner.\n\nBeispiel: $(x^{20})' = 20x^{19}$",
    "bild": null,
    "thema": "Ableitungsregeln",
    "bild_frage": null
   },
   {
    "id": "b9b04669fc47",
    "nr": "Funktionen5",
    "quelle": 5,
    "frage": "Wie leitet man $f(x) = a \\cdot x^n$ ab (Faktorregel)?",
    "antwort": "Der Faktor $a$ bleibt einfach stehen:\n\n$$f'(x) = a \\cdot n \\cdot x^{n-1}$$\n\nBeispiel: $(7x^4)' = 28x^3$",
    "bild": null,
    "thema": "Ableitungsregeln",
    "bild_frage": null
   },
   {
    "id": "d051fa17ae2e",
    "nr": "Funktionen6",
    "quelle": 6,
    "frage": "Wie leitet man eine Summe ab (Summenregel)?",
    "antwort": "Jeder Summand wird einzeln abgeleitet:\n\n$$f(x) = 3x^4 - x^2 + x$$\n\n$$\\Rightarrow\\; f'(x) = 12x^3 - 2x + 1$$",
    "bild": null,
    "thema": "Ableitungsregeln",
    "bild_frage": null
   },
   {
    "id": "c7b86b420828",
    "nr": "Funktionen7",
    "quelle": 7,
    "frage": "Was ist die Ableitung einer konstanten Funktion $f(x) = a$ und einer linearen Funktion $f(x) = mx + b$?",
    "antwort": "$$f(x) = a \\;\\Rightarrow\\; f'(x) = 0$$\n\nDer Graph ist waagerecht, die Steigung ist null.\n\n$$f(x) = mx + b \\;\\Rightarrow\\; f'(x) = m$$\n\nEine Gerade hat überall dieselbe Steigung.",
    "bild": null,
    "thema": "Ableitungsregeln",
    "bild_frage": null
   },
   {
    "id": "f67d55aedbfc",
    "nr": "Funktionen8",
    "quelle": 8,
    "frage": "Was bedeuten die 1., 2. und 3. Ableitung für den Graphen?",
    "antwort": "$f'$: die Steigung der Tangente\n\n$f''$: der Drehsinn der Tangente, also die Krümmung (dreht sie sich nach links oder nach rechts?)\n\n$f'''$: wie sich der Drehsinn ändert",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "77724bf3b0b2",
    "nr": "Funktionen9",
    "quelle": 10,
    "frage": "Was bedeutet eine doppelte Nullstelle für den Graphen?",
    "antwort": "Der Graph schneidet die x-Achse dort nicht, sondern berührt sie nur.\n\nAn dieser Stelle hat er einen Extrempunkt auf der x-Achse:\n\n$f(x_0) = 0$ und $f'(x_0) = 0$",
    "bild": "f_doppelte_nullstelle.png",
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "390671d5f115",
    "nr": "Funktionen10",
    "quelle": 11,
    "frage": "Wie stellt man die Gleichung der Wendetangente auf?",
    "antwort": "Die Wendetangente ist die Tangente im Wendepunkt $W(x_W \\mid y_W)$:\n\n$$y = f'(x_W) \\cdot (x - x_W) + y_W$$",
    "bild": "f_wendetangente.png",
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "f168f4b9ba32",
    "nr": "Funktionen11",
    "quelle": 20,
    "frage": "Was ist ein Polynom (eine ganzrationale Funktion) $n$-ten Grades?",
    "antwort": "Eine Summe von Potenzen von $x$ mit Zahlen davor (Koeffizienten).\n\nDie höchste Potenz ist $n$:\n\n$$f(x) = a_n x^n + \\dots + a_2 x^2 + a_1 x + a_0, \\quad a_n \\neq 0$$\n\nEin Polynom 2. Grades heißt Parabel, z. B. $f(x) = x^2$.\n\nAb dem 3. Grad sagt man Polynom, z. B. Polynom 3. Grades.",
    "bild": null,
    "thema": "Ganzrationale Funktionen",
    "bild_frage": null
   },
   {
    "id": "3ec0dfbfcda1",
    "nr": "Funktionen12",
    "quelle": 21,
    "frage": "Wie sieht die Produktform (Linearfaktorform) einer ganzrationalen Funktion aus?",
    "antwort": "$$f(x) = a \\cdot (x - x_1) \\cdot (x - x_2) \\cdot \\ldots \\cdot (x - x_n)$$\n\n$x_1, \\dots, x_n$ sind die Nullstellen.\n\nMan kann sie direkt ablesen.\n\n(Das geht nur, wenn die Funktion $n$ reelle Nullstellen hat.)",
    "bild": null,
    "thema": "Ganzrationale Funktionen",
    "bild_frage": null
   },
   {
    "id": "faed69ee66f6",
    "nr": "Funktionen13",
    "quelle": 22,
    "frage": "Wie viele Bedingungen braucht man, um eine ganzrationale Funktion $n$-ten Grades aufzustellen?",
    "antwort": "$n + 1$ Bedingungen, weil es $n + 1$ Koeffizienten gibt.\n\nFür eine Funktion 3. Grades $f(x) = ax^3 + bx^2 + cx + d$ also vier.",
    "bild": null,
    "thema": "Funktionen aufstellen",
    "bild_frage": null
   },
   {
    "id": "a12c06cf22e0",
    "nr": "Funktionen14",
    "quelle": 23,
    "frage": "Welche Bedingungen stecken in dieser Angabe?\n\n„Sattelpunkt $S(2 \\mid 1)$“",
    "antwort": "Drei Stück:\n\n$f(2) = 1$ (Punkt liegt auf dem Graphen)\n\n$f'(2) = 0$ (waagerechte Tangente)\n\n$f''(2) = 0$ (Wendepunkt)",
    "bild": null,
    "thema": "Funktionen aufstellen",
    "bild_frage": null
   },
   {
    "id": "bc57ad409d1a",
    "nr": "Funktionen15",
    "quelle": 24,
    "frage": "Welche Bedingungen stecken in dieser Angabe?\n\n„Der Graph berührt die x-Achse bei $x = 3$“",
    "antwort": "$f(3) = 0$ (Nullstelle)\n\n$f'(3) = 0$ (waagerechte Tangente, also Extrempunkt)",
    "bild": null,
    "thema": "Funktionen aufstellen",
    "bild_frage": null
   },
   {
    "id": "0caa7e4e9fa7",
    "nr": "Funktionen16",
    "quelle": 25,
    "frage": "Wie stellt man eine Funktionsgleichung aus Bedingungen auf?",
    "antwort": "1. Ansatz aufschreiben und die Ableitungen bilden.\n\nBeispiel: $f(x) = ax^3 + bx^2 + cx + d$\n\n2. Jede Angabe in eine Gleichung übersetzen ($f(\\dots) = \\dots$, $f'(\\dots) = \\dots$, $f''(\\dots) = \\dots$).\n\n3. Das lineare Gleichungssystem lösen und die Koeffizienten einsetzen.",
    "bild": null,
    "thema": "Funktionen aufstellen",
    "bild_frage": null
   },
   {
    "id": "e6db61d5f639",
    "nr": "Funktionen17",
    "quelle": 26,
    "frage": "Welche Funktionsarten gibt es?",
    "antwort": "Ganzrationale Funktionen, z. B. $y = \\frac{1}{2}x^2 + x - 2$\n\nGebrochenrationale Funktionen, z. B. $y = \\frac{x + 1}{x^2}$\n\nWurzelfunktionen, z. B. $y = \\sqrt{10 - x^2}$\n\nExponentialfunktionen, z. B. $y = e^{x+1}$\n\nLogarithmusfunktionen, z. B. $y = \\ln x$\n\nTrigonometrische Funktionen, z. B. $y = \\sin x$",
    "bild": null,
    "thema": "Ganzrationale Funktionen",
    "bild_frage": null
   },
   {
    "id": "002083ea14d5",
    "nr": "Funktionen18",
    "quelle": 27,
    "frage": "Wie löst man eine Gleichung 3. Grades, bei der in jedem Summanden ein $x$ steht,\nz. B. $x^3 - 5x^2 + 6x = 0$?",
    "antwort": "$x$ ausklammern:\n\n$$x \\cdot (x^2 - 5x + 6) = 0$$\n\nSatz vom Nullprodukt: Ein Produkt ist null, wenn ein Faktor null ist.\n\n1. Fall: $x_1 = 0$\n\n2. Fall: $x^2 - 5x + 6 = 0$\n\nMit der pq-Formel lösen:\n\n$$x_{2,3} = \\frac{5}{2} \\pm \\sqrt{\\frac{25}{4} - 6} = \\frac{5}{2} \\pm \\frac{1}{2}$$\n\nAlso $x_2 = 2$ und $x_3 = 3$.",
    "bild": null,
    "thema": "Gleichungen lösen",
    "bild_frage": null
   },
   {
    "id": "9ca15a3e8484",
    "nr": "Funktionen19",
    "quelle": 29,
    "frage": "Wie löst man eine Gleichung der Form $ax^4 + bx^2 + c = 0$?",
    "antwort": "Mit Substitution: $z = x^2$ setzen.\n\nDann entsteht $az^2 + bz + c = 0$.\n\nDiese quadratische Gleichung lösen und zurück einsetzen:\n\n$x = \\pm\\sqrt{z}$ (nur für $z \\geq 0$)\n\nBeispiel: $x^4 - 10x^2 + 9 = 0$\n\nergibt $z = 9$ oder $z = 1$,\n\nalso $x = \\pm 3$ und $x = \\pm 1$.",
    "bild": null,
    "thema": "Gleichungen lösen",
    "bild_frage": null
   },
   {
    "id": "e3df0bbba644",
    "nr": "Funktionen20",
    "quelle": 30,
    "frage": "Woran erkennt man bei einer ganzrationalen Funktion sofort Symmetrie zur y-Achse?",
    "antwort": "Es kommen nur gerade Exponenten vor (auch die Zahl ohne $x$ zählt als $x^0$):\n\n$$f(x) = a_4 x^4 + a_2 x^2 + a_0$$\n\nDann gilt $f(-x) = f(x)$.",
    "bild": "f_sym_y.png",
    "thema": "Symmetrie",
    "bild_frage": null
   },
   {
    "id": "5d52a7d0c3ca",
    "nr": "Funktionen21",
    "quelle": 31,
    "frage": "Woran erkennt man bei einer ganzrationalen Funktion sofort Symmetrie zum Ursprung?",
    "antwort": "Es kommen nur ungerade Exponenten vor (keine Zahl ohne $x$):\n\n$$f(x) = a_5 x^5 + a_3 x^3 + a_1 x$$\n\nDann gilt $f(-x) = -f(x)$.",
    "bild": "f_sym_ursprung.png",
    "thema": "Symmetrie",
    "bild_frage": null
   },
   {
    "id": "9dbbcd474e9f",
    "nr": "Funktionen22",
    "quelle": 32,
    "frage": "Wie hilft die Symmetrie beim Aufstellen einer Funktion?",
    "antwort": "Man lässt die Potenzen weg, die nicht passen.\n\nSo braucht man weniger Bedingungen.\n\n3. Grades, symmetrisch zum Ursprung: $f(x) = ax^3 + cx$\n\n4. Grades, symmetrisch zur y-Achse: $f(x) = ax^4 + bx^2 + c$",
    "bild": null,
    "thema": "Symmetrie",
    "bild_frage": null
   },
   {
    "id": "bf741593860b",
    "nr": "Funktionen23",
    "quelle": 33,
    "frage": "Zu welchem Punkt ist jedes Polynom 3. Grades punktsymmetrisch?",
    "antwort": "Zu ihrem Wendepunkt.",
    "bild": "f_sym_wendepunkt.png",
    "thema": "Symmetrie",
    "bild_frage": null
   },
   {
    "id": "6d3f416411cf",
    "nr": "Funktionen24",
    "quelle": 34,
    "frage": "Wie lautet die Gleichung der Tangente im Kurvenpunkt $B(x_0 \\mid y_0)$?",
    "antwort": "$$y = f'(x_0) \\cdot (x - x_0) + y_0$$\n\nDabei ist $y_0 = f(x_0)$ und $f'(x_0)$ die Steigung der Tangente.",
    "bild": "f_tangente_punkt.png",
    "thema": "Tangenten und Normalen",
    "bild_frage": null
   },
   {
    "id": "47b89aa646e5",
    "nr": "Funktionen25",
    "quelle": 35,
    "frage": "Was gilt, wenn sich zwei Kurven $f$ und $g$ in einem Punkt **schneiden**?",
    "antwort": "Im **Schnittpunkt** haben beide Kurven den gleichen Funktionswert:\n\n$$f(x) = g(x)$$",
    "bild": null,
    "thema": "Tangenten und Normalen",
    "bild_frage": null
   },
   {
    "id": "0178e240e919",
    "nr": "Funktionen26",
    "quelle": null,
    "frage": "Was gilt, wenn sich zwei Kurven $f$ und $g$ in einem Punkt **berühren**?",
    "antwort": "Im **Berührpunkt** haben beide Kurven den gleichen Funktionswert:\n\n$$f(x) = g(x)$$\n\nund die gleiche Steigung:\n\n$$f'(x) = g'(x)$$",
    "bild": null,
    "thema": "Tangenten und Normalen",
    "bild_frage": null
   },
   {
    "id": "f681082b1697",
    "nr": "Funktionen27",
    "quelle": null,
    "frage": "Was gilt, wenn sich zwei Kurven $f$ und $g$ **senkrecht schneiden**?",
    "antwort": "Beim **senkrechten Schnitt** haben beide Kurven den gleichen Funktionswert:\n\n$$f(x) = g(x)$$\n\nund die Steigungen ergeben multipliziert $-1$:\n\n$$f'(x) \\cdot g'(x) = -1$$",
    "bild": null,
    "thema": "Tangenten und Normalen",
    "bild_frage": null
   },
   {
    "id": "f683754edca2",
    "nr": "Funktionen28",
    "quelle": 36,
    "frage": "Wie berechnet man den Winkel zwischen zwei Kurven und den Winkel einer Kurve mit der x-Achse?",
    "antwort": "Mit den Steigungen $m_1$ und $m_2$ im Schnittpunkt:\n\n$$\\tan\\alpha = \\left|\\frac{m_2 - m_1}{1 + m_1 \\cdot m_2}\\right|$$\n\nWinkel mit der x-Achse:\n\n$$\\tan\\alpha = m$$",
    "bild": null,
    "thema": "Tangenten und Normalen",
    "bild_frage": null
   },
   {
    "id": "39cebed28d29",
    "nr": "Funktionen29",
    "quelle": 37,
    "frage": "Wie legt man von einem Punkt $P$ außerhalb der Kurve eine Tangente an die Kurve?",
    "antwort": "1. Allgemeine Tangente in einem beweglichen Kurvenpunkt $B(u \\mid f(u))$ aufschreiben:\n\n$$y = f'(u) \\cdot (x - u) + f(u)$$\n\n2. Die Koordinaten von $P$ für $x$ und $y$ einsetzen und nach $u$ auflösen.\n\n3. $u$ liefert die Berührpunkte, dann die Tangentengleichungen.",
    "bild": "f_tangente_aussen.png",
    "thema": "Tangenten und Normalen",
    "bild_frage": null
   },
   {
    "id": "56a8f2bcef85",
    "nr": "Funktionen30",
    "quelle": 38,
    "frage": "Wie fällt man von einem Punkt $P$ außerhalb der Kurve das Lot auf die Kurve?",
    "antwort": "1. Allgemeine Normale in $B(u \\mid f(u))$ aufschreiben:\n\n$$y = -\\frac{1}{f'(u)} \\cdot (x - u) + f(u)$$\n\n2. Die Koordinaten von $P$ einsetzen und nach $u$ auflösen. Das ergibt den Lotfußpunkt.",
    "bild": null,
    "thema": "Tangenten und Normalen",
    "bild_frage": null
   },
   {
    "id": "322d9500eb34",
    "nr": "Funktionen31",
    "quelle": 39,
    "frage": "Wie löst man eine Extremwertaufgabe (Mini-Max-Aufgabe)?",
    "antwort": "1. Skizze machen.\n\nDie Größe aufschreiben, die möglichst groß oder klein werden soll (Zielfunktion).\n\n2. Mit einer Nebenbedingung alles auf eine Variable bringen.\n\n3. Ableiten, $A'(u) = 0$ setzen und lösen.\n\n4. Mit $A''(u)$ prüfen, ob es ein Maximum oder Minimum ist.\n\nRänder nicht vergessen.",
    "bild": null,
    "thema": "Extremwertaufgaben",
    "bild_frage": null
   },
   {
    "id": "42923e5f2b7d",
    "nr": "Funktionen32",
    "quelle": 40,
    "frage": "Was ist eine Kurvenschar?",
    "antwort": "Viele Kurven, deren Gleichung außer $x$ noch einen Parameter enthält.\n\nBeispiel: $f_a(x) = x^3 - a x$\n\nZu jedem Wert von $a$ gehört eine Kurve der Schar.",
    "bild": "f_kurvenschar.png",
    "thema": "Kurvenscharen",
    "bild_frage": null
   },
   {
    "id": "1853d2260a44",
    "nr": "Funktionen33",
    "quelle": 41,
    "frage": "Was ist eine Ortskurve, und wie bestimmt man sie?",
    "antwort": "Die Kurve, auf der z. B. alle Hochpunkte oder Wendepunkte einer Kurvenschar liegen.\n\n1. Den Punkt allgemein berechnen, z. B. $W(t \\mid 3t - 12)$.\n\n2. $x = t$ nach dem Parameter auflösen und in $y = 3t - 12$ einsetzen.\n\n3. Ergebnis: $y = 3x - 12$",
    "bild": null,
    "thema": "Kurvenscharen",
    "bild_frage": null
   },
   {
    "id": "beb4f6d21b82",
    "nr": "Funktionen34",
    "quelle": 100,
    "frage": "Woran erkennt man an einem Graphen, ob er zu einer Funktion gehört?",
    "antwort": "Mit dem Senkrechten-Test:\n\nMan denkt sich senkrechte Linien durch den Graphen.\n\nTrifft jede senkrechte Linie den Graphen höchstens einmal, ist es eine Funktion.\n\nTrifft eine Linie den Graphen zweimal oder öfter, ist es keine Funktion.\n\nDenn dann gehören zu einem x-Wert mehrere y-Werte.",
    "bild": "fn_kreis_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": null
   },
   {
    "id": "220d22ae5bc4",
    "nr": "Funktionen35",
    "quelle": 101,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 1)",
    "antwort": "**Ja**, das ist eine Funktion.\n\nJede senkrechte Linie trifft den Graphen höchstens einmal.\n\nArt: **lineare Funktion (Gerade)**\n\nHier: $f(x) = \\frac{1}{2}x + 1$",
    "bild": "fn_linear_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_linear_f.png"
   },
   {
    "id": "e22a28b67fd2",
    "nr": "Funktionen36",
    "quelle": 102,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 2)",
    "antwort": "**Nein**, das ist keine Funktion.\n\nDie senkrechte Linie bei $x = 1$ trifft den Graphen zweimal.\n\nZu einem x-Wert gehören also zwei y-Werte.\n\n(Das ist ein Kreis.)",
    "bild": "fn_kreis_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_kreis_f.png"
   },
   {
    "id": "35287944ef6e",
    "nr": "Funktionen37",
    "quelle": 103,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 3)",
    "antwort": "**Ja**, das ist eine Funktion.\n\nJede senkrechte Linie trifft den Graphen höchstens einmal.\n\nArt: **quadratische Funktion (Parabel)**\n\nHier: $f(x) = \\frac{1}{2}(x - 1)^2 - 2$",
    "bild": "fn_parabel_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_parabel_f.png"
   },
   {
    "id": "6aa0516c81e4",
    "nr": "Funktionen38",
    "quelle": 104,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 4)",
    "antwort": "**Nein**, das ist keine Funktion.\n\nDas ist die senkrechte Gerade $x = 2$.\n\nZum x-Wert 2 gehören unendlich viele y-Werte.",
    "bild": "fn_kreis_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_senkrecht_f.png"
   },
   {
    "id": "d64f08af3f39",
    "nr": "Funktionen39",
    "quelle": 105,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 5)",
    "antwort": "**Ja**, das ist eine Funktion.\n\nJede senkrechte Linie trifft den Graphen höchstens einmal.\n\nArt: **Exponentialfunktion**\n\nHier: $f(x) = 2^x$",
    "bild": "fn_exp_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_exp_f.png"
   },
   {
    "id": "a5f1cd479aee",
    "nr": "Funktionen40",
    "quelle": 106,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 6)",
    "antwort": "**Nein**, das ist keine Funktion.\n\nDie senkrechte Linie bei $x = 1$ trifft den Graphen zweimal.\n\nZu einem x-Wert gehören also zwei y-Werte.\n\n(Das ist eine liegende Parabel.)",
    "bild": "fn_seitlich_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_seitlich_f.png"
   },
   {
    "id": "2c95f6db2e3e",
    "nr": "Funktionen41",
    "quelle": 107,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 7)",
    "antwort": "**Ja**, das ist eine Funktion.\n\nJede senkrechte Linie trifft den Graphen höchstens einmal.\n\nArt: **ganzrationale Funktion 3. Grades (Polynom 3. Grades)**\n\nHier: $f(x) = \\frac{1}{4}x^3 - x$",
    "bild": "fn_polynom3_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_polynom3_f.png"
   },
   {
    "id": "1c2c4c2d7c6c",
    "nr": "Funktionen42",
    "quelle": 108,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 8)",
    "antwort": "**Ja**, das ist eine Funktion.\n\nJede senkrechte Linie trifft den Graphen höchstens einmal.\n\nArt: **konstante Funktion (waagerechte Gerade)**\n\nHier: $f(x) = 2$\n\nJeder x-Wert bekommt denselben y-Wert. Das ist erlaubt.",
    "bild": "fn_konstant_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_konstant_f.png"
   },
   {
    "id": "0992e33cb35a",
    "nr": "Funktionen43",
    "quelle": 109,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 9)",
    "antwort": "**Nein**, das ist keine Funktion.\n\nDie senkrechte Linie bei $x = 0{,}5$ trifft den Graphen dreimal.\n\nZu einem x-Wert gehören also drei y-Werte.",
    "bild": "fn_s_kurve_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_s_kurve_f.png"
   },
   {
    "id": "2ccf8122ff88",
    "nr": "Funktionen44",
    "quelle": 110,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 10)",
    "antwort": "**Ja**, das ist eine Funktion.\n\nJede senkrechte Linie trifft den Graphen höchstens einmal.\n\nArt: **Hyperbel (gebrochenrationale Funktion)**\n\nHier: $f(x) = \\frac{2}{x}$\n\nBei $x = 0$ ist sie nicht definiert.",
    "bild": "fn_hyperbel_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_hyperbel_f.png"
   },
   {
    "id": "59d202f554dc",
    "nr": "Funktionen45",
    "quelle": 111,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 11)",
    "antwort": "**Ja**, das ist eine Funktion.\n\nJede senkrechte Linie trifft den Graphen höchstens einmal.\n\nArt: **Sinusfunktion (trigonometrische Funktion)**\n\nHier: $f(x) = 2\\sin x$",
    "bild": "fn_sinus_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_sinus_f.png"
   },
   {
    "id": "705189832900",
    "nr": "Funktionen46",
    "quelle": 112,
    "frage": "Ist das der Graph einer Funktion?\n\nWenn ja, welche Art von Funktion ist es?\n\n(Graph 12)",
    "antwort": "**Ja**, das ist eine Funktion.\n\nJede senkrechte Linie trifft den Graphen höchstens einmal.\n\nArt: **Wurzelfunktion**\n\nHier: $f(x) = \\sqrt{x}$\n\nSie ist nur für $x \\geq 0$ definiert.",
    "bild": "fn_wurzel_l.png",
    "thema": "Funktion oder nicht?",
    "bild_frage": "fn_wurzel_f.png"
   }
  ]
 },
 {
  "id": "analysis",
  "name": "Analysis – Abitur",
  "kurz": "Analysis",
  "frage": "#9DD3A8",
  "antwort": "#D3EDD8",
  "karten": [
   {
    "id": "f81825458e31",
    "nr": "Analysis1",
    "quelle": 19,
    "frage": "Was ergeben $\\ln(e)$ und $\\ln(1)$?",
    "antwort": "$$\\ln(e) = 1$$\n\n$$\\ln(1) = 0$$",
    "bild": null,
    "thema": "Algebra",
    "bild_frage": null
   },
   {
    "id": "59d2f01e880c",
    "nr": "Analysis2",
    "quelle": 20,
    "frage": "Wie sind Sinus, Kosinus und Tangens im rechtwinkligen Dreieck festgelegt?",
    "antwort": "$$\\sin\\varphi = \\frac{\\text{Gegenkathete}}{\\text{Hypotenuse}}$$\n\n$$\\cos\\varphi = \\frac{\\text{Ankathete}}{\\text{Hypotenuse}}$$\n\n$$\\tan\\varphi = \\frac{\\text{Gegenkathete}}{\\text{Ankathete}}$$",
    "bild": null,
    "thema": "Trigonometrie",
    "bild_frage": null
   },
   {
    "id": "bcd530d33c7c",
    "nr": "Analysis3",
    "quelle": 21,
    "frage": "Was ist die 1. Ableitung von $f(x) = a \\cdot x^r$?",
    "antwort": "Der Exponent wandert als Faktor nach vorne und wird um 1 kleiner:\n\n$$f'(x) = a \\cdot r \\cdot x^{r-1}$$",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "c31674096e57",
    "nr": "Analysis4",
    "quelle": 22,
    "frage": "Was ist die 1. Ableitung von $f(x) = \\sqrt{x}$?",
    "antwort": "Erst als Potenz schreiben:\n\n$$f(x) = \\sqrt{x} = x^{\\frac{1}{2}}$$\n\nDann ableiten:\n\n$$f'(x) = \\frac{1}{2} \\cdot x^{-\\frac{1}{2}} = \\frac{1}{2\\sqrt{x}}$$",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "db1f80f55fde",
    "nr": "Analysis5",
    "quelle": 23,
    "frage": "Was ist die 1. Ableitung von $f(x) = u(x) \\cdot v(x)$?",
    "antwort": "Mit der Produktregel:\n\n$$f'(x) = u'(x) \\cdot v(x) + u(x) \\cdot v'(x)$$",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "2a9b2f77ccce",
    "nr": "Analysis6",
    "quelle": 24,
    "frage": "Was ist die 1. Ableitung von $f(x) = u(v(x))$?",
    "antwort": "Mit der Kettenregel: äußere Ableitung mal innere Ableitung.\n\n$$f'(x) = u'(v(x)) \\cdot v'(x)$$",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "2d8e9522844f",
    "nr": "Analysis7",
    "quelle": 25,
    "frage": "Was ist die 1. Ableitung von $f(x) = e^x$?",
    "antwort": "$$f'(x) = e^x$$\n\nDie e-Funktion bleibt beim Ableiten gleich.",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "ff579500030c",
    "nr": "Analysis8",
    "quelle": 26,
    "frage": "Was ist die 1. Ableitung von $f(x) = a \\cdot e^{g(x)}$?",
    "antwort": "Mit der Kettenregel:\n\n$$f'(x) = a \\cdot e^{g(x)} \\cdot g'(x)$$",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "c8ca47353b73",
    "nr": "Analysis9",
    "quelle": 27,
    "frage": "Was ist die 1. Ableitung von $f(x) = \\sin x$?",
    "antwort": "$$f'(x) = \\cos x$$",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "20e68c43c213",
    "nr": "Analysis10",
    "quelle": 28,
    "frage": "Was ist die 1. Ableitung von $f(x) = a \\cdot \\sin(g(x))$?",
    "antwort": "Mit der Kettenregel:\n\n$$f'(x) = a \\cdot \\cos(g(x)) \\cdot g'(x)$$",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "f9c89205fe41",
    "nr": "Analysis11",
    "quelle": 29,
    "frage": "Was ist die 1. Ableitung von $f(x) = \\cos x$?",
    "antwort": "$$f'(x) = -\\sin x$$",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "593575c2a424",
    "nr": "Analysis12",
    "quelle": 30,
    "frage": "Was ist die 1. Ableitung von $f(x) = a \\cdot \\cos(g(x))$?",
    "antwort": "Mit der Kettenregel:\n\n$$f'(x) = -a \\cdot \\sin(g(x)) \\cdot g'(x)$$",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "28cc9a66e29e",
    "nr": "Analysis13",
    "quelle": 31,
    "frage": "Was ist die 1. Ableitung von $f(x) = \\ln(x)$?",
    "antwort": "$$f'(x) = \\frac{1}{x}$$",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "fd1719b84a77",
    "nr": "Analysis14",
    "quelle": 32,
    "frage": "Was ist die 1. Ableitung von $f(x) = \\ln(g(x))$?",
    "antwort": "Mit der Kettenregel:\n\n$$f'(x) = \\frac{1}{g(x)} \\cdot g'(x)$$",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "9045d4da501c",
    "nr": "Analysis15",
    "quelle": 33,
    "frage": "Womit beschreibt man die momentane Änderungsrate einer Funktion $f$?",
    "antwort": "Mit der 1. Ableitung $f'(x)$.\n\nSie gibt an, wie stark sich $f$ an der Stelle $x$ gerade ändert.",
    "bild": null,
    "thema": "Differentialrechnung",
    "bild_frage": null
   },
   {
    "id": "6dbe50491f58",
    "nr": "Analysis16",
    "quelle": 34,
    "frage": "Welche Gleichung hat eine allgemeine Parabel?",
    "antwort": "$$f(x) = ax^2 + bx + c$$\n\nmit $a \\neq 0$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "7ba5f10c1d1c",
    "nr": "Analysis17",
    "quelle": 35,
    "frage": "Welche Gleichung hat eine Parabel, die symmetrisch zur y-Achse ist?",
    "antwort": "Es kommt kein $x$ mit ungerader Hochzahl vor:\n\n$$f(x) = ax^2 + c$$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "076710782768",
    "nr": "Analysis18",
    "quelle": 36,
    "frage": "Welche Gleichung hat eine Polynomfunktion (ganzrationale Funktion) 3. Grades?",
    "antwort": "$$f(x) = ax^3 + bx^2 + cx + d$$\n\nmit $a \\neq 0$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "8c59d3474812",
    "nr": "Analysis19",
    "quelle": 37,
    "frage": "Wie entsteht der Graph von $f(x) = a \\cdot g(b \\cdot (x - c)) + d$ aus dem Graphen von $g(x)$?",
    "antwort": "$a$: Streckung in y-Richtung mit dem Faktor $a$ (bei $a < 0$ zusätzlich Spiegelung an der x-Achse)\n\n$b$: Streckung in x-Richtung mit dem Faktor $\\frac{1}{b}$\n\n$c$: Verschiebung in x-Richtung um $c$\n\n$d$: Verschiebung in y-Richtung um $d$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "d43d76aa194a",
    "nr": "Analysis20",
    "quelle": 38,
    "frage": "Wie bekommt man die Steigung $m_t$ der Tangente an den Graphen von $f$ im Punkt $P(u \\mid f(u))$?",
    "antwort": "Man setzt den x-Wert $u$ in die 1. Ableitung ein:\n\n$$m_t = f'(u)$$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "8ad24e55a51b",
    "nr": "Analysis21",
    "quelle": 39,
    "frage": "Wie lautet die Gleichung der Tangente im Punkt $P(u \\mid f(u))$?",
    "antwort": "$$t: \\; y = f'(u) \\cdot (x - u) + f(u)$$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "8ef4c4bceaf4",
    "nr": "Analysis22",
    "quelle": 40,
    "frage": "Wie bekommt man die Steigung $m_n$ der Normalen im Punkt $P(u \\mid f(u))$?",
    "antwort": "Die Normale steht senkrecht auf der Tangente.\n\nIhre Steigung ist der negative Kehrwert der Tangentensteigung:\n\n$$m_n = -\\frac{1}{m_t} = -\\frac{1}{f'(u)}$$\n\n(nur wenn $f'(u) \\neq 0$)",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "c6fd8dbe5c05",
    "nr": "Analysis23",
    "quelle": 41,
    "frage": "Wie lautet die Gleichung der Normalen im Punkt $P(u \\mid f(u))$?",
    "antwort": "$$n: \\; y = -\\frac{1}{f'(u)} \\cdot (x - u) + f(u)$$\n\n(nur wenn $f'(u) \\neq 0$)",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "a3622d527c1d",
    "nr": "Analysis24",
    "quelle": 42,
    "frage": "Wie prüft man, ob der Graph von $f$ achsensymmetrisch zur y-Achse ist?",
    "antwort": "Für alle $x$ muss gelten:\n\n$$f(-x) = f(x)$$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "e5773a00c326",
    "nr": "Analysis25",
    "quelle": 43,
    "frage": "Wie prüft man, ob der Graph von $f$ punktsymmetrisch zum Ursprung ist?",
    "antwort": "Für alle $x$ muss gelten:\n\n$$f(-x) = -f(x)$$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "491cc268306d",
    "nr": "Analysis26",
    "quelle": 44,
    "frage": "Wie bekommt man den Schnittpunkt $S$ des Graphen von $f$ mit der y-Achse?",
    "antwort": "Man setzt $x = 0$ in $f(x)$ ein:\n\n$$S(0 \\mid f(0))$$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "87af34ab907e",
    "nr": "Analysis27",
    "quelle": 45,
    "frage": "Wie bekommt man die Schnittpunkte des Graphen von $f$ mit der x-Achse?",
    "antwort": "Man löst die Gleichung $f(x) = 0$ nach $x$ auf. Die Lösungen sind die Nullstellen:\n\n$$N_1(x_1 \\mid 0), \\; N_2(x_2 \\mid 0), \\; \\dots$$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "b6c10948baa3",
    "nr": "Analysis28",
    "quelle": 46,
    "frage": "Welche Bedingung gilt für Punkte mit waagerechter Tangente?",
    "antwort": "Dort ist die Steigung null:\n\n$$f'(x_0) = 0$$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "a33528957817",
    "nr": "Analysis29",
    "quelle": 47,
    "frage": "Woran erkennt man ein lokales Maximum (Hochpunkt)?",
    "antwort": "$$f'(x_0) = 0 \\text{ und } f''(x_0) < 0$$\n\noder: $f'$ wechselt bei $x_0$ das Vorzeichen von $+$ nach $-$.",
    "bild": "a_hochpunkt.png",
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "80fb00a37053",
    "nr": "Analysis30",
    "quelle": 48,
    "frage": "Woran erkennt man ein lokales Minimum (Tiefpunkt)?",
    "antwort": "$$f'(x_0) = 0 \\text{ und } f''(x_0) > 0$$\n\noder: $f'$ wechselt bei $x_0$ das Vorzeichen von $-$ nach $+$.",
    "bild": "a_tiefpunkt.png",
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "a2da6db43ea8",
    "nr": "Analysis31",
    "quelle": 49,
    "frage": "Woran erkennt man einen Wendepunkt?",
    "antwort": "$$f''(x_0) = 0 \\text{ und } f'''(x_0) \\neq 0$$\n\noder: $f''$ wechselt bei $x_0$ das Vorzeichen.",
    "bild": "a_wendepunkt.png",
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "35c753d98e74",
    "nr": "Analysis32",
    "quelle": 50,
    "frage": "Woran erkennt man einen Sattelpunkt?",
    "antwort": "Ein Sattelpunkt ist ein Wendepunkt mit waagerechter Tangente:\n\n$$f'(x_0) = 0$$\n\nund $f'$ wechselt bei $x_0$ das Vorzeichen nicht.",
    "bild": "a_sattelpunkt.png",
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "e238603e3649",
    "nr": "Analysis33",
    "quelle": 51,
    "frage": "Was bewirken $a$, $b$, $c$ und $d$ bei $f(x) = a \\cdot \\sin(b \\cdot (x - c)) + d$?",
    "antwort": "Ausgangspunkt ist $g(x) = \\sin x$.\n\n$a$: Streckung in y-Richtung mit dem Faktor $a$ (bei $a < 0$ zusätzlich Spiegelung an der x-Achse)\n\n$b$: Streckung in x-Richtung mit dem Faktor $\\frac{1}{b}$\n\n$c$: Verschiebung in x-Richtung um $c$\n\n$d$: Verschiebung in y-Richtung um $d$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "0013f0a5f56a",
    "nr": "Analysis34",
    "quelle": 52,
    "frage": "Wie groß ist die Periode $p$ von $f(x) = a \\cdot \\sin(b \\cdot (x - c)) + d$?",
    "antwort": "$$p = \\frac{2\\pi}{|b|}$$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "2c01715faa64",
    "nr": "Analysis35",
    "quelle": 53,
    "frage": "Wie bestimmt man den Schnittpunkt zweier Kurven $f(x)$ und $g(x)$?",
    "antwort": "Man setzt die beiden Funktionsterme gleich und löst nach $x$ auf:\n\n$$f(x) = g(x)$$\n\nDen y-Wert bekommt man, wenn man $x$ in $f$ oder $g$ einsetzt.",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "596464ab87a8",
    "nr": "Analysis36",
    "quelle": 54,
    "frage": "Was muss gelten, wenn sich zwei Kurven $f$ und $g$ im Punkt $B(x_0 \\mid f(x_0))$ berühren?",
    "antwort": "Im Berührpunkt sind die Funktionswerte und die Steigungen gleich:\n\n$$f(x_0) = g(x_0) \\text{ und } f'(x_0) = g'(x_0)$$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "b52faf5de35e",
    "nr": "Analysis37",
    "quelle": 55,
    "frage": "Was muss gelten, wenn sich zwei Kurven $f$ und $g$ an der Stelle $x_0$ senkrecht schneiden?",
    "antwort": "Die Kurven haben dort einen gemeinsamen Punkt, und die eine Steigung ist der negative Kehrwert der anderen:\n\n$$f(x_0) = g(x_0) \\text{ und } f'(x_0) = -\\frac{1}{g'(x_0)}$$",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "fe6a984eb6da",
    "nr": "Analysis38",
    "quelle": 56,
    "frage": "Wann ist eine Funktion $f$ in einem Intervall streng monoton wachsend (oder fallend)?",
    "antwort": "Ist dort überall $f'(x) > 0$, dann ist $f$ streng monoton wachsend.\n\nIst dort überall $f'(x) < 0$, dann ist $f$ streng monoton fallend.",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "bf01bf3de10d",
    "nr": "Analysis39",
    "quelle": 57,
    "frage": "Wie erkennt man, ob eine Kurve links- oder rechtsgekrümmt ist?",
    "antwort": "Ist in einem Intervall $f''(x) > 0$, ist die Kurve dort linksgekrümmt.\n\nIst in einem Intervall $f''(x) < 0$, ist die Kurve dort rechtsgekrümmt.",
    "bild": null,
    "thema": "Kurvendiskussion",
    "bild_frage": null
   },
   {
    "id": "12ff177e8bb6",
    "nr": "Analysis40",
    "quelle": 58,
    "frage": "Wie sieht der Graph von $f(x) = x^2$ aus?",
    "antwort": "Eine nach oben offene Parabel mit dem Scheitel im Ursprung.",
    "bild": "a_x2.png",
    "thema": "Funktionsgraphen",
    "bild_frage": null
   },
   {
    "id": "d493fe602314",
    "nr": "Analysis41",
    "quelle": 59,
    "frage": "Wie sieht der Graph von $f(x) = x^3$ aus?",
    "antwort": "Er steigt immer, kommt von links unten, geht flach durch den Ursprung und läuft nach rechts oben.",
    "bild": "a_x3.png",
    "thema": "Funktionsgraphen",
    "bild_frage": null
   },
   {
    "id": "51ae452effe4",
    "nr": "Analysis42",
    "quelle": 60,
    "frage": "Wie sieht der Graph von $f(x) = \\frac{1}{x}$ aus?",
    "antwort": "Eine Hyperbel mit zwei Ästen.\n\nBei $x = 0$ ist sie nicht definiert.\n\nSie nähert sich beiden Achsen an.",
    "bild": "a_1x.png",
    "thema": "Funktionsgraphen",
    "bild_frage": null
   },
   {
    "id": "ee518a4460ca",
    "nr": "Analysis43",
    "quelle": 61,
    "frage": "Wie sieht der Graph von $f(x) = \\frac{1}{x^2}$ aus?",
    "antwort": "Zwei Äste, beide oberhalb der x-Achse und symmetrisch zur y-Achse.\n\nBei $x = 0$ ist die Funktion nicht definiert.",
    "bild": "a_1x2.png",
    "thema": "Funktionsgraphen",
    "bild_frage": null
   },
   {
    "id": "0b526b4567db",
    "nr": "Analysis44",
    "quelle": 62,
    "frage": "Wie sieht der Graph von $f(x) = e^x$ aus?",
    "antwort": "Er liegt immer über der x-Achse, geht durch $(0 \\mid 1)$ und wächst nach rechts immer schneller.",
    "bild": "a_ex.png",
    "thema": "Funktionsgraphen",
    "bild_frage": null
   },
   {
    "id": "1c7afd0b980c",
    "nr": "Analysis45",
    "quelle": 63,
    "frage": "Wie sieht der Graph von $f(x) = e^{-x}$ aus?",
    "antwort": "Das Spiegelbild von $e^x$ an der y-Achse.\n\nDer Graph geht durch $(0 \\mid 1)$ und fällt nach rechts gegen null.",
    "bild": "a_emx.png",
    "thema": "Funktionsgraphen",
    "bild_frage": null
   },
   {
    "id": "5222568d5e56",
    "nr": "Analysis46",
    "quelle": 64,
    "frage": "Wie sieht der Graph von $f(x) = \\sin x$ aus?",
    "antwort": "Eine Welle zwischen $-1$ und $1$, die durch den Ursprung geht.\n\nSie wiederholt sich alle $2\\pi$.",
    "bild": "a_sin.png",
    "thema": "Funktionsgraphen",
    "bild_frage": null
   },
   {
    "id": "0aea98353d7b",
    "nr": "Analysis47",
    "quelle": 65,
    "frage": "Wie sieht der Graph von $f(x) = \\cos x$ aus?",
    "antwort": "Eine Welle zwischen $-1$ und $1$, die bei $(0 \\mid 1)$ beginnt.\n\nSie wiederholt sich alle $2\\pi$.",
    "bild": "a_cos.png",
    "thema": "Funktionsgraphen",
    "bild_frage": null
   },
   {
    "id": "5f284d39582b",
    "nr": "Analysis48",
    "quelle": 66,
    "frage": "Wie sieht der Graph von $f(x) = \\ln(x)$ aus?",
    "antwort": "Er gibt es nur für $x > 0$, geht durch $(1 \\mid 0)$ und steigt nach rechts immer langsamer.",
    "bild": "a_ln.png",
    "thema": "Funktionsgraphen",
    "bild_frage": null
   },
   {
    "id": "77703401c0cf",
    "nr": "Analysis49",
    "quelle": 67,
    "frage": "Wie sieht der Graph von $f(x) = \\sqrt{x}$ aus?",
    "antwort": "Er beginnt im Ursprung, gibt es nur für $x \\geq 0$ und steigt nach rechts immer langsamer.",
    "bild": "a_wurzel.png",
    "thema": "Funktionsgraphen",
    "bild_frage": null
   },
   {
    "id": "d1762a9b0c8b",
    "nr": "Analysis50",
    "quelle": 68,
    "frage": "Welche Bedingung gilt für eine Stammfunktion $F$ von $f$?",
    "antwort": "Leitet man die Stammfunktion ab, bekommt man wieder $f$:\n\n$$F'(x) = f(x)$$",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "b2a8425ad535",
    "nr": "Analysis51",
    "quelle": 69,
    "frage": "Was ist eine Stammfunktion zu $f(x) = x^r$?",
    "antwort": "$$F(x) = \\frac{1}{r+1} \\cdot x^{r+1} + C$$\n\nDas gilt für $r \\neq -1$.",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "a3fd5f42f80b",
    "nr": "Analysis52",
    "quelle": 70,
    "frage": "Was ist eine Stammfunktion zu $f(x) = a \\cdot x^r$?",
    "antwort": "$$F(x) = \\frac{a}{r+1} \\cdot x^{r+1} + C$$\n\nDas gilt für $r \\neq -1$.",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "13b28b9d7624",
    "nr": "Analysis53",
    "quelle": 71,
    "frage": "Was ist eine Stammfunktion zu $f(x) = e^x$?",
    "antwort": "$$F(x) = e^x + C$$",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "0762d5a28220",
    "nr": "Analysis54",
    "quelle": 72,
    "frage": "Was ist eine Stammfunktion zu $f(x) = a \\cdot e^{k x + b}$?",
    "antwort": "$$F(x) = \\frac{a}{k} \\cdot e^{k x + b} + C$$\n\nDas gilt für $k \\neq 0$.",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "02da80a7f1fc",
    "nr": "Analysis55",
    "quelle": 73,
    "frage": "Was ist eine Stammfunktion zu $f(x) = \\frac{1}{x}$ mit $x \\neq 0$?",
    "antwort": "$$F(x) = \\ln|x| + C$$",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "0d661a57c29f",
    "nr": "Analysis56",
    "quelle": 74,
    "frage": "Was ist eine Stammfunktion zu $f(x) = \\frac{a}{k x + b}$?",
    "antwort": "$$F(x) = \\frac{a}{k} \\cdot \\ln|k x + b| + C$$\n\nDas gilt für $k \\neq 0$.",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "deeeb22da440",
    "nr": "Analysis57",
    "quelle": 75,
    "frage": "Was ist eine Stammfunktion zu $f(x) = \\sin x$?",
    "antwort": "$$F(x) = -\\cos x + C$$",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "8fcf03cbb037",
    "nr": "Analysis58",
    "quelle": 76,
    "frage": "Was ist eine Stammfunktion zu $f(x) = a \\cdot \\sin(k x + b)$?",
    "antwort": "$$F(x) = -\\frac{a}{k} \\cdot \\cos(k x + b) + C$$\n\nDas gilt für $k \\neq 0$.",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "fd40de8185be",
    "nr": "Analysis59",
    "quelle": 77,
    "frage": "Was ist eine Stammfunktion zu $f(x) = \\cos x$?",
    "antwort": "$$F(x) = \\sin x + C$$",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "5330ce6a3b41",
    "nr": "Analysis60",
    "quelle": 78,
    "frage": "Was ist eine Stammfunktion zu $f(x) = a \\cdot \\cos(k x + b)$?",
    "antwort": "$$F(x) = \\frac{a}{k} \\cdot \\sin(k x + b) + C$$\n\nDas gilt für $k \\neq 0$.",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "0e02e3673f90",
    "nr": "Analysis61",
    "quelle": 79,
    "frage": "Wie berechnet man das Integral $\\int_a^b f(x)\\,dx$?",
    "antwort": "Mit einer Stammfunktion $F$ (also $F'(x) = f(x)$):\n\n$$\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a)$$\n\nDas ist der Hauptsatz der Differential- und Integralrechnung.",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "f14d3be43d32",
    "nr": "Analysis62",
    "quelle": 80,
    "frage": "Wie berechnet man den Flächeninhalt zwischen zwei Kurven $f$ und $g$?",
    "antwort": "$$A = \\int_{x_1}^{x_2} \\big(f(x) - g(x)\\big)\\,dx$$\n\n$x_1, x_2$: Schnittstellen, also Lösungen von $f(x) = g(x)$.\n\nDabei liegt die Kurve von $f$ oberhalb der Kurve von $g$.",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "818baa39531e",
    "nr": "Analysis63",
    "quelle": 81,
    "frage": "Wie berechnet man den Flächeninhalt zwischen einer Kurve und der x-Achse über dem Intervall $[a; b]$?",
    "antwort": "Liegt die Kurve oberhalb der x-Achse:\n\n$$A = \\int_a^b f(x)\\,dx$$\n\nLiegt die Kurve unterhalb der x-Achse:\n\n$$A = -\\int_a^b f(x)\\,dx$$\n\nWechselt $f$ dazwischen das Vorzeichen, rechnet man die Teilflächen von Nullstelle zu Nullstelle einzeln.",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "b0b390909cd7",
    "nr": "Analysis64",
    "quelle": 82,
    "frage": "Wie berechnet man das Volumen eines Körpers, der entsteht, wenn sich die Kurve von $f$ zwischen $a$ und $b$ um die x-Achse dreht?",
    "antwort": "$$V = \\pi \\cdot \\int_a^b \\big(f(x)\\big)^2\\,dx$$",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "193fe1ccaee4",
    "nr": "Analysis65",
    "quelle": 83,
    "frage": "Was ist die Ableitung der Integralfunktion $I(x) = \\int_a^x f(t)\\,dt$?",
    "antwort": "$$I'(x) = f(x)$$",
    "bild": null,
    "thema": "Integralrechnung",
    "bild_frage": null
   },
   {
    "id": "20ca3e5944f6",
    "nr": "Analysis66",
    "quelle": 84,
    "frage": "Wann ist eine Funktion $f$ umkehrbar?",
    "antwort": "Wenn jeder y-Wert höchstens einmal angenommen wird.\n\nDas ist zum Beispiel so, wenn $f$ streng monoton wachsend oder fallend ist, etwa weil überall $f'(x) > 0$ oder überall $f'(x) < 0$ gilt.",
    "bild": null,
    "thema": "Umkehrfunktion",
    "bild_frage": null
   },
   {
    "id": "d3b04912f40a",
    "nr": "Analysis67",
    "quelle": 85,
    "frage": "Was ist die Definitionsmenge der Umkehrfunktion $\\overline{f}$ von $f$?",
    "antwort": "Die Wertemenge von $f$:\n\n$$D_{\\overline{f}} = W_f$$",
    "bild": null,
    "thema": "Umkehrfunktion",
    "bild_frage": null
   },
   {
    "id": "9acfd762c56b",
    "nr": "Analysis68",
    "quelle": 86,
    "frage": "Wie bestimmt man die Gleichung der Umkehrfunktion $\\overline{f}$ von $f$?",
    "antwort": "Man löst $y = f(x)$ nach $x$ auf und vertauscht danach $x$ und $y$.",
    "bild": null,
    "thema": "Umkehrfunktion",
    "bild_frage": null
   },
   {
    "id": "e98c42fc6436",
    "nr": "Analysis69",
    "quelle": 87,
    "frage": "Wie bekommt man den Graphen der Umkehrfunktion $\\overline{f}$ aus dem Graphen von $f$?",
    "antwort": "Man spiegelt den Graphen von $f$ an der Winkelhalbierenden $y = x$.",
    "bild": "a_umkehr.png",
    "thema": "Umkehrfunktion",
    "bild_frage": null
   },
   {
    "id": "9d100b5111c3",
    "nr": "Analysis70",
    "quelle": 88,
    "frage": "Welcher Zusammenhang besteht zwischen $f$ und ihrer Umkehrfunktion $\\overline{f}$?",
    "antwort": "Die eine macht die andere rückgängig:\n\n$$f\\big(\\overline{f}(x)\\big) = x$$\n\n$$\\overline{f}\\big(f(x)\\big) = x$$",
    "bild": null,
    "thema": "Umkehrfunktion",
    "bild_frage": null
   }
  ]
 },
 {
  "id": "vektoren",
  "name": "Vektorrechnung – Abitur",
  "kurz": "Vektoren",
  "frage": "#A7D8F3",
  "antwort": "#D9EFFB",
  "karten": [
   {
    "id": "e4fe52cbaede",
    "nr": "Vektoren1",
    "quelle": 1,
    "frage": "Wie berechnet man das Volumen eines Würfels und eines Quaders?",
    "antwort": "Würfel mit Kantenlänge $a$:\n\n$$V = a^3$$\n\nQuader mit den Kantenlängen $a$, $b$, $c$:\n\n$$V = a \\cdot b \\cdot c$$",
    "bild": null,
    "thema": "Flächen und Volumen",
    "bild_frage": null
   },
   {
    "id": "2656e71c70a6",
    "nr": "Vektoren2",
    "quelle": 2,
    "frage": "Wie berechnet man das Volumen eines Prismas und eines Zylinders?",
    "antwort": "Grundfläche mal Höhe:\n\n$$V = G \\cdot h$$\n\nBeim Zylinder ist die Grundfläche ein Kreis mit Radius $r$:\n\n$$V = \\pi \\cdot r^2 \\cdot h$$",
    "bild": "k_zylinder.png",
    "thema": "Flächen und Volumen",
    "bild_frage": null
   },
   {
    "id": "ab60e43e345b",
    "nr": "Vektoren3",
    "quelle": 3,
    "frage": "Wie berechnet man das Volumen einer Pyramide und eines Kegels?",
    "antwort": "Ein Drittel von Grundfläche mal Höhe:\n\n$$V = \\frac{1}{3} \\cdot G \\cdot h$$\n\nBeim Kegel mit Radius $r$:\n\n$$V = \\frac{1}{3} \\cdot \\pi \\cdot r^2 \\cdot h$$",
    "bild": "k_kegel.png",
    "thema": "Flächen und Volumen",
    "bild_frage": null
   },
   {
    "id": "a36b03ae362f",
    "nr": "Vektoren4",
    "quelle": 4,
    "frage": "Wie berechnet man Flächeninhalt und Umfang eines Kreises mit Radius $r$?",
    "antwort": "Fläche:\n\n$$A = \\pi \\cdot r^2$$\n\nUmfang ($d = 2r$ ist der Durchmesser):\n\n$$U = 2 \\cdot \\pi \\cdot r = \\pi \\cdot d$$",
    "bild": "f_kreis.png",
    "thema": "Flächen und Volumen",
    "bild_frage": null
   },
   {
    "id": "51c71fc255a7",
    "nr": "Vektoren5",
    "quelle": 5,
    "frage": "Wie berechnet man den Flächeninhalt eines Rechtecks und eines Parallelogramms?",
    "antwort": "Rechteck mit den Seiten $a$ und $b$:\n\n$$A = a \\cdot b$$\n\nParallelogramm mit Grundseite $g$ und Höhe $h$:\n\n$$A = g \\cdot h$$",
    "bild": "f_parallelogramm.png",
    "thema": "Flächen und Volumen",
    "bild_frage": null
   },
   {
    "id": "962b1e801294",
    "nr": "Vektoren6",
    "quelle": 6,
    "frage": "Wie berechnet man den Flächeninhalt eines Dreiecks?",
    "antwort": "Die Hälfte von Grundseite $g$ mal Höhe $h$:\n\n$$A = \\frac{1}{2} \\cdot g \\cdot h$$",
    "bild": "f_dreieck.png",
    "thema": "Flächen und Volumen",
    "bild_frage": null
   },
   {
    "id": "2ab867db9808",
    "nr": "Vektoren7",
    "quelle": 7,
    "frage": "Wie berechnet man den Flächeninhalt eines Trapezes?",
    "antwort": "$a$ und $c$ sind die parallelen Seiten, $h$ ist der Abstand zwischen ihnen:\n\n$$A = \\frac{1}{2} \\cdot (a + c) \\cdot h$$",
    "bild": "f_trapez.png",
    "thema": "Flächen und Volumen",
    "bild_frage": null
   },
   {
    "id": "4b9eea44d5e9",
    "nr": "Vektoren8",
    "quelle": 8,
    "frage": "Was sagt der Satz des Pythagoras?",
    "antwort": "Im rechtwinkligen Dreieck ist das Quadrat über der Hypotenuse (der längsten Seite) so groß wie die beiden Quadrate über den Katheten zusammen.\n\nIst $w$ die Hypotenuse und sind $u$, $v$ die Katheten:\n\n$$w^2 = u^2 + v^2$$",
    "bild": null,
    "thema": "Dreiecksberechnungen",
    "bild_frage": null
   },
   {
    "id": "20ccb483595e",
    "nr": "Vektoren9",
    "quelle": 9,
    "frage": "Wie berechnet man den Mittelpunkt $M$ der Strecke von $A(a_1 \\mid a_2 \\mid a_3)$ nach $B(b_1 \\mid b_2 \\mid b_3)$?",
    "antwort": "Von jeder Koordinate den Mittelwert nehmen:\n\n$$M\\left(\\frac{a_1+b_1}{2} \\;\\middle|\\; \\frac{a_2+b_2}{2} \\;\\middle|\\; \\frac{a_3+b_3}{2}\\right)$$",
    "bild": null,
    "thema": "Punkte und Vektoren",
    "bild_frage": null
   },
   {
    "id": "1c0c9f4900a1",
    "nr": "Vektoren10",
    "quelle": 10,
    "frage": "Wie berechnet man den Vektor $\\overrightarrow{AB}$ von $A(a_1 \\mid a_2 \\mid a_3)$ nach $B(b_1 \\mid b_2 \\mid b_3)$?",
    "antwort": "Spitze minus Fuß, also Endpunkt minus Anfangspunkt:\n\n$$\\overrightarrow{AB} = \\vec{b} - \\vec{a} = \\begin{pmatrix} b_1 - a_1 \\\\ b_2 - a_2 \\\\ b_3 - a_3 \\end{pmatrix}$$",
    "bild": "verbindungsvektor.png",
    "thema": "Punkte und Vektoren",
    "bild_frage": null
   },
   {
    "id": "827db6789822",
    "nr": "Vektoren11",
    "quelle": 11,
    "frage": "Wie berechnet man die Länge (den Betrag) eines Vektors $\\vec{a} = \\begin{pmatrix} a_1 \\\\ a_2 \\\\ a_3 \\end{pmatrix}$?",
    "antwort": "Mit dem Satz des Pythagoras im Raum:\n\n$$|\\vec{a}| = \\sqrt{a_1^2 + a_2^2 + a_3^2}$$",
    "bild": null,
    "thema": "Punkte und Vektoren",
    "bild_frage": null
   },
   {
    "id": "b22b1345745a",
    "nr": "Vektoren12",
    "quelle": 12,
    "frage": "Wie berechnet man das Skalarprodukt $\\vec{a} \\circ \\vec{b}$ zweier Vektoren?",
    "antwort": "Die Komponenten paarweise multiplizieren und alles addieren:\n\n$$\\begin{pmatrix} a_1 \\\\ a_2 \\\\ a_3 \\end{pmatrix} \\circ \\begin{pmatrix} b_1 \\\\ b_2 \\\\ b_3 \\end{pmatrix}$$\n\n$$= a_1 b_1 + a_2 b_2 + a_3 b_3$$\n\nDas Ergebnis ist eine Zahl, kein Vektor.",
    "bild": null,
    "thema": "Punkte und Vektoren",
    "bild_frage": null
   },
   {
    "id": "1525bfff84bb",
    "nr": "Vektoren13",
    "quelle": 13,
    "frage": "Woran erkennt man, dass zwei Vektoren $\\vec{a}$ und $\\vec{b}$ senkrecht (orthogonal) zueinander sind?",
    "antwort": "Ihr Skalarprodukt ist null:\n\n$$\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\circ \\vec{b} = 0$$",
    "bild": "orthogonal.png",
    "thema": "Punkte und Vektoren",
    "bild_frage": null
   },
   {
    "id": "8c4ddb156c1e",
    "nr": "Vektoren14",
    "quelle": 14,
    "frage": "Wie prüft man, ob ein Punkt $P$ auf der Strecke zwischen $A$ und $B$ liegt?",
    "antwort": "Es muss eine Zahl $\\lambda$ zwischen 0 und 1 geben mit:\n\n$$\\vec{p} = \\vec{a} + \\lambda \\cdot \\overrightarrow{AB}, \\quad 0 < \\lambda < 1$$",
    "bild": "punkt_zwischen.png",
    "thema": "Punkte und Vektoren",
    "bild_frage": null
   },
   {
    "id": "e5544f856c38",
    "nr": "Vektoren15",
    "quelle": 15,
    "frage": "Wie berechnet man den Winkel $\\varphi$ zwischen zwei Vektoren $\\vec{a}$ und $\\vec{b}$?",
    "antwort": "Mit dem Skalarprodukt, geteilt durch das Produkt der Längen:\n\n$$\\cos \\varphi = \\frac{\\vec{a} \\circ \\vec{b}}{|\\vec{a}| \\cdot |\\vec{b}|}$$",
    "bild": "winkel.png",
    "thema": "Punkte und Vektoren",
    "bild_frage": null
   },
   {
    "id": "c0b92cd98be2",
    "nr": "Vektoren16",
    "quelle": 16,
    "frage": "Wie findet man einen Vektor $\\vec{c}$, der auf $\\vec{a}$ und $\\vec{b}$ senkrecht steht?",
    "antwort": "Mit dem Kreuzprodukt (Vektorprodukt):\n\n$$\\vec{c} = \\vec{a} \\times \\vec{b} = \\begin{pmatrix} a_2 b_3 - a_3 b_2 \\\\ a_3 b_1 - a_1 b_3 \\\\ a_1 b_2 - a_2 b_1 \\end{pmatrix}$$",
    "bild": "kreuzprodukt.png",
    "thema": "Punkte und Vektoren",
    "bild_frage": null
   },
   {
    "id": "b490df721840",
    "nr": "Vektoren17",
    "quelle": 17,
    "frage": "Wie berechnet man die Fläche eines Parallelogramms $ABCD$ mit dem Vektorprodukt?",
    "antwort": "Die Fläche ist der Betrag des Vektorprodukts der beiden Seitenvektoren:\n\n$$A = \\left|\\overrightarrow{AB} \\times \\overrightarrow{AD}\\right|$$",
    "bild": "v_parallelogramm.png",
    "thema": "Punkte und Vektoren",
    "bild_frage": null
   },
   {
    "id": "7c21508c1cbf",
    "nr": "Vektoren18",
    "quelle": 18,
    "frage": "Wie berechnet man die Fläche eines Dreiecks $ABC$ mit dem Vektorprodukt?",
    "antwort": "Das Dreieck ist ein halbes Parallelogramm:\n\n$$A = \\frac{1}{2} \\cdot \\left|\\overrightarrow{AB} \\times \\overrightarrow{AC}\\right|$$",
    "bild": "v_dreieck.png",
    "thema": "Punkte und Vektoren",
    "bild_frage": null
   },
   {
    "id": "0b0ff31eb906",
    "nr": "Vektoren19",
    "quelle": 19,
    "frage": "Wie macht man aus einem Vektor $\\vec{a}$ einen Vektor der Länge 1 (Einheitsvektor)?",
    "antwort": "Man teilt ihn durch seinen Betrag:\n\n$$\\vec{a}_0 = \\frac{1}{|\\vec{a}|} \\cdot \\vec{a}$$",
    "bild": null,
    "thema": "Punkte und Vektoren",
    "bild_frage": null
   },
   {
    "id": "1500fdd4794f",
    "nr": "Vektoren20",
    "quelle": 20,
    "frage": "Wie lautet die Gleichung einer Geraden durch den Punkt $P$ in Parameterform?",
    "antwort": "$$g: \\; \\vec{x} = \\vec{p} + \\lambda \\cdot \\vec{u}, \\quad \\lambda \\in \\mathbb{R}$$\n\n$\\vec{p}$: Stützvektor (Ortsvektor von $P$)\n\n$\\vec{u}$: Richtungsvektor",
    "bild": "v_gerade.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "c296147bec0c",
    "nr": "Vektoren21",
    "quelle": 21,
    "frage": "Wie prüft man, ob ein Punkt $Q$ auf der Geraden $g: \\vec{x} = \\vec{p} + \\lambda \\cdot \\vec{u}$ liegt?",
    "antwort": "Mit der Punktprobe: Man setzt den Ortsvektor von $Q$ für $\\vec{x}$ ein:\n\n$$\\vec{q} = \\vec{p} + \\lambda \\cdot \\vec{u}$$\n\nGibt es ein passendes $\\lambda$ (in allen drei Zeilen dasselbe), liegt $Q$ auf $g$.\n\nGibt es einen Widerspruch, liegt $Q$ nicht auf $g$.",
    "bild": null,
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "68577e5eec17",
    "nr": "Vektoren22",
    "quelle": 22,
    "frage": "Wann sind zwei Geraden $g$ und $h$ (echt) parallel?",
    "antwort": "Der eine Richtungsvektor ist ein Vielfaches des anderen:\n\n$$\\vec{u}_1 = k \\cdot \\vec{u}_2, \\quad k \\neq 0$$\n\nund der Stützpunkt $A$ von $g$ liegt nicht auf $h$ (Widerspruch bei der Punktprobe).",
    "bild": "v_parallel.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "7101419f41c8",
    "nr": "Vektoren23",
    "quelle": 23,
    "frage": "Wann sind zwei Geraden $g$ und $h$ orthogonal?",
    "antwort": "Wenn sie sich schneiden und das Skalarprodukt der Richtungsvektoren null ist:\n\n$$\\vec{u}_1 \\circ \\vec{u}_2 = 0$$",
    "bild": "v_orthogonal.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "fcf9ba3042dd",
    "nr": "Vektoren24",
    "quelle": 24,
    "frage": "Wie können zwei Geraden im Raum zueinander liegen?",
    "antwort": "Es gibt vier Möglichkeiten:\n\n1. parallel\n\n2. identisch (sie liegen aufeinander)\n\n3. sie schneiden sich in einem Punkt\n\n4. windschief (nicht parallel und ohne Schnittpunkt)",
    "bild": "v_lagen_geraden.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "60710f88c0ef",
    "nr": "Vektoren25",
    "quelle": 25,
    "frage": "Wie findet man heraus, wie zwei Geraden $g$ und $h$ zueinander liegen?",
    "antwort": "Zuerst prüft man, ob die Richtungsvektoren Vielfache voneinander sind.\n\n**Ja:** $g$ und $h$ sind parallel oder identisch.\n\nDann prüft man mit der Punktprobe, ob der Stützpunkt der einen Geraden auf der anderen liegt (dann identisch).\n\n**Nein:** $g$ und $h$ schneiden sich oder sind windschief.\n\nDann setzt man die Geradengleichungen gleich und löst das Gleichungssystem.\n\nEine Lösung bedeutet Schnittpunkt.\n\nEin Widerspruch bedeutet windschief.",
    "bild": null,
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "2504b5a7332f",
    "nr": "Vektoren26",
    "quelle": 26,
    "frage": "Welche Geradengleichungen haben die Koordinatenachsen?",
    "antwort": "Alle gehen durch den Ursprung:\n\n$$x_1\\text{-Achse:} \\; \\vec{x} = \\lambda \\cdot \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$$\n\n$$x_2\\text{-Achse:} \\; \\vec{x} = \\lambda \\cdot \\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}$$\n\n$$x_3\\text{-Achse:} \\; \\vec{x} = \\lambda \\cdot \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}$$",
    "bild": null,
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "7426724ae8fa",
    "nr": "Vektoren27",
    "quelle": 27,
    "frage": "Was ist eine Geradenschar?",
    "antwort": "Viele Geraden, deren Gleichung außer $\\lambda$ noch einen weiteren Parameter enthält, den Scharparameter.\n\nZu jedem Wert dieses Parameters gehört eine Gerade.\n\nBeispiel mit Scharparameter $a$:\n\n$$g_a: \\; \\vec{x} = \\begin{pmatrix} a \\\\ 0 \\\\ 1 \\end{pmatrix} + \\lambda \\cdot \\begin{pmatrix} 0 \\\\ a \\\\ 2 \\end{pmatrix}$$",
    "bild": null,
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "2c91c47c3b7d",
    "nr": "Vektoren28",
    "quelle": 28,
    "frage": "Welche Arten von Geradenscharen gibt es?",
    "antwort": "1. Alle Geraden der Schar gehen durch einen gemeinsamen Punkt (Geradenbüschel).\n\n2. Alle Geraden der Schar sind parallel zueinander.\n\n3. Die Geraden haben keinen gemeinsamen Punkt und sind auch nicht parallel.",
    "bild": "v_scharen.png",
    "thema": "Geraden",
    "bild_frage": null
   },
   {
    "id": "547688b38819",
    "nr": "Vektoren29",
    "quelle": 29,
    "frage": "Wie lautet die Gleichung einer Ebene $E$ durch den Punkt $P$ in Parameterform?",
    "antwort": "$$E: \\; \\vec{x} = \\vec{p} + \\lambda \\cdot \\vec{u} + \\mu \\cdot \\vec{v}, \\quad \\lambda, \\mu \\in \\mathbb{R}$$\n\n$\\vec{p}$: Stützvektor\n\n$\\vec{u}$ und $\\vec{v}$: Spannvektoren (keine Vielfachen voneinander)",
    "bild": "v_ebene.png",
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "2b8dcd23a8da",
    "nr": "Vektoren30",
    "quelle": 30,
    "frage": "Wie stellt man die Parameterform einer Ebene auf,\nwenn drei Punkte $A$, $B$ und $C$ der Ebene gegeben sind?",
    "antwort": "Stützvektor: Ortsvektor von $A$\n\nSpannvektoren: $\\overrightarrow{AB}$ und $\\overrightarrow{AC}$\n\n$$E: \\; \\vec{x} = \\vec{a} + \\lambda \\cdot \\overrightarrow{AB} + \\mu \\cdot \\overrightarrow{AC}$$\n\nDie drei Punkte dürfen nicht auf einer Geraden liegen.",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "0252dd957b77",
    "nr": "Vektoren31",
    "quelle": 31,
    "frage": "Wie stellt man die Parameterform einer Ebene auf,\nwenn ein Punkt $P$ und eine Gerade $g: \\vec{x} = \\vec{a} + \\lambda \\cdot \\vec{u}$ in der Ebene liegen?",
    "antwort": "Stützvektor: Stützpunkt $A$ der Geraden\n\nSpannvektoren: Richtungsvektor $\\vec{u}$ und $\\overrightarrow{AP}$\n\n$$E: \\; \\vec{x} = \\vec{a} + \\lambda \\cdot \\vec{u} + \\mu \\cdot \\overrightarrow{AP}$$",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "b7d13f677920",
    "nr": "Vektoren32",
    "quelle": 32,
    "frage": "Wie stellt man die Parameterform einer Ebene auf,\nwenn zwei Geraden gegeben sind, die sich schneiden?",
    "antwort": "Stützvektor: ein Punkt einer der Geraden oder der Schnittpunkt $S$\n\nSpannvektoren: die beiden Richtungsvektoren $\\vec{u}_1$ und $\\vec{u}_2$\n\n$$E: \\; \\vec{x} = \\vec{s} + \\lambda \\cdot \\vec{u}_1 + \\mu \\cdot \\vec{u}_2$$",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "68fc24098a4f",
    "nr": "Vektoren33",
    "quelle": 33,
    "frage": "Wie stellt man die Parameterform einer Ebene auf,\nwenn zwei parallele Geraden $g$ und $h$ der Ebene gegeben sind?",
    "antwort": "Stützvektor: Stützpunkt $A$ von $g$\n\nSpannvektoren: der Richtungsvektor $\\vec{u}$ von $g$ (oder $h$) und der Verbindungsvektor $\\overrightarrow{AB}$ zum Stützpunkt $B$ von $h$\n\n$$E: \\; \\vec{x} = \\vec{a} + \\lambda \\cdot \\overrightarrow{AB} + \\mu \\cdot \\vec{u}$$",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "9a87d883c1e6",
    "nr": "Vektoren34",
    "quelle": 34,
    "frage": "Wie lautet die Normalenform einer Ebene $E$?",
    "antwort": "$$E: \\; \\vec{n} \\circ (\\vec{x} - \\vec{p}) = 0$$\n\n$\\vec{p}$: Ortsvektor eines Punktes $P$ der Ebene\n\n$\\vec{n}$: Normalenvektor (steht senkrecht auf der Ebene)",
    "bild": "v_normalenform.png",
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "55169019f7e6",
    "nr": "Vektoren35",
    "quelle": 35,
    "frage": "Wie lautet die Koordinatengleichung einer Ebene?",
    "antwort": "$$E: \\; n_1 x_1 + n_2 x_2 + n_3 x_3 + k = 0$$\n\nDie Zahlen vor $x_1$, $x_2$, $x_3$ bilden einen Normalenvektor:\n\n$$\\vec{n} = \\begin{pmatrix} n_1 \\\\ n_2 \\\\ n_3 \\end{pmatrix}$$",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "b23e5970de21",
    "nr": "Vektoren36",
    "quelle": 36,
    "frage": "Wie wandelt man die Parameterform einer Ebene in die Koordinatengleichung um?",
    "antwort": "1. Normalenvektor mit dem Vektorprodukt der Spannvektoren berechnen: $\\vec{n} = \\vec{u} \\times \\vec{v}$\n\n2. Seine Koordinaten einsetzen:\n\n$$n_1 x_1 + n_2 x_2 + n_3 x_3 + k = 0$$\n\n3. Den Stützpunkt einsetzen und $k$ ausrechnen.",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "2518bb195c8f",
    "nr": "Vektoren37",
    "quelle": 37,
    "frage": "Welche Koordinatengleichungen haben die drei Koordinatenebenen?",
    "antwort": "$$x_1x_2\\text{-Ebene:} \\; x_3 = 0$$\n\n$$x_1x_3\\text{-Ebene:} \\; x_2 = 0$$\n\n$$x_2x_3\\text{-Ebene:} \\; x_1 = 0$$",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "d495f06b8ecb",
    "nr": "Vektoren38",
    "quelle": 38,
    "frage": "Wie prüft man, ob ein Punkt $P$ in der Ebene $E: n_1 x_1 + n_2 x_2 + n_3 x_3 + k = 0$ liegt?",
    "antwort": "Man setzt die Koordinaten von $P$ ein:\n\n$$n_1 p_1 + n_2 p_2 + n_3 p_3 + k = 0 \\; ?$$\n\nStimmt die Gleichung, liegt $P$ in $E$.\n\nGibt es einen Widerspruch, liegt $P$ nicht in $E$.",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "bf5673e6a091",
    "nr": "Vektoren39",
    "quelle": 39,
    "frage": "Mit welchen Punkten kann man eine Ebene gut in ein Koordinatensystem zeichnen?",
    "antwort": "Mit den Spurpunkten: Das sind die Punkte, in denen die Ebene die Koordinatenachsen schneidet.\n\nMan verbindet sie zu einem Dreieck.",
    "bild": "v_spurpunkte.png",
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "c97d460399fc",
    "nr": "Vektoren40",
    "quelle": 40,
    "frage": "Wie können zwei Ebenen im Raum zueinander liegen?",
    "antwort": "1. Sie schneiden sich in einer Geraden.\n\n2. Sie sind identisch.\n\n3. Sie sind parallel.",
    "bild": "v_lagen_ebenen.png",
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "e62eb0c62ceb",
    "nr": "Vektoren41",
    "quelle": 41,
    "frage": "Wann sind zwei Ebenen $E_1$ und $E_2$ echt parallel?",
    "antwort": "Ihre Normalenvektoren sind Vielfache voneinander:\n\n$$\\vec{n}_1 = k \\cdot \\vec{n}_2, \\quad k \\neq 0$$\n\nund ein Punkt $A$ von $E_1$ liegt nicht in $E_2$ (Widerspruch bei der Punktprobe).",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "d68fa2b229a3",
    "nr": "Vektoren42",
    "quelle": 42,
    "frage": "Wann sind zwei Ebenen $E_1$ und $E_2$ orthogonal?",
    "antwort": "Wenn das Skalarprodukt ihrer Normalenvektoren null ist:\n\n$$\\vec{n}_1 \\circ \\vec{n}_2 = 0$$",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "85211ee74e6d",
    "nr": "Vektoren43",
    "quelle": 43,
    "frage": "Wie bestimmt man die gegenseitige Lage von zwei Ebenen in Koordinatenform?",
    "antwort": "Man fasst beide Gleichungen zu einem Gleichungssystem zusammen und löst es.\n\nEs gibt drei Fälle:\n\n1. Unendlich viele Lösungen, die von einem Parameter abhängen: Die Ebenen schneiden sich in einer Geraden.\n\n(Man setzt z. B. $x_3 = \\lambda$ und drückt $x_1$ und $x_2$ durch $\\lambda$ aus.)\n\n2. Widerspruch (z. B. $3 = 0$): Die Ebenen sind parallel.\n\n3. Eine Gleichung ist ein Vielfaches der anderen (am Ende z. B. $0 = 0$): Die Ebenen sind identisch.",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "9a10968aabe4",
    "nr": "Vektoren44",
    "quelle": 44,
    "frage": "Welche Fälle kann es bei einer Ebenenschar geben?",
    "antwort": "Zum Beispiel:\n\n1. Alle Ebenen haben einen gemeinsamen Punkt.\n\n2. Alle Ebenen haben eine gemeinsame Schnittgerade.\n\n3. Alle Ebenen sind parallel zueinander.",
    "bild": null,
    "thema": "Ebenen",
    "bild_frage": null
   },
   {
    "id": "603a4bd5cc7a",
    "nr": "Vektoren45",
    "quelle": 45,
    "frage": "Wie können eine Gerade und eine Ebene im Raum zueinander liegen?",
    "antwort": "1. Die Gerade schneidet die Ebene in einem Punkt.\n\n2. Die Gerade ist (echt) parallel zur Ebene.\n\n3. Die Gerade liegt in der Ebene.",
    "bild": "v_lagen_ge.png",
    "thema": "Geraden und Ebenen",
    "bild_frage": null
   },
   {
    "id": "37672c4b3bfc",
    "nr": "Vektoren46",
    "quelle": 46,
    "frage": "Woran erkennt man, dass eine Gerade $g$ und eine Ebene $E$ (echt) parallel sind?",
    "antwort": "Normalenvektor und Richtungsvektor stehen senkrecht aufeinander:\n\n$$\\vec{n} \\circ \\vec{u} = 0$$\n\nund der Stützpunkt $P$ von $g$ liegt nicht in $E$ (Widerspruch bei der Punktprobe).",
    "bild": null,
    "thema": "Geraden und Ebenen",
    "bild_frage": null
   },
   {
    "id": "025bde50c0c7",
    "nr": "Vektoren47",
    "quelle": 47,
    "frage": "Woran erkennt man, dass eine Gerade $g$ und eine Ebene $E$ orthogonal sind?",
    "antwort": "Der Normalenvektor der Ebene und der Richtungsvektor der Geraden sind Vielfache voneinander:\n\n$$\\vec{n} = k \\cdot \\vec{u}, \\quad k \\neq 0$$",
    "bild": null,
    "thema": "Geraden und Ebenen",
    "bild_frage": null
   },
   {
    "id": "824e285a8a0a",
    "nr": "Vektoren48",
    "quelle": 48,
    "frage": "Wie bestimmt man die gegenseitige Lage einer Geraden $g$ und einer Ebene $E$ in Koordinatenform?",
    "antwort": "Man schreibt $g$ als allgemeinen Punkt (die Koordinaten hängen von $\\lambda$ ab), setzt ihn in $E$ ein und löst nach $\\lambda$ auf.\n\nEs gibt drei Fälle:\n\n1. Genau eine Lösung: $g$ schneidet $E$.\n\n2. Widerspruch (z. B. $3 = 0$): $g$ ist parallel zu $E$.\n\n3. Wahre Aussage (z. B. $0 = 0$): $g$ liegt in $E$.",
    "bild": null,
    "thema": "Geraden und Ebenen",
    "bild_frage": null
   },
   {
    "id": "ce63f6f5add3",
    "nr": "Vektoren49",
    "quelle": 49,
    "frage": "Wie berechnet man den Abstand $d$ der Punkte $A(a_1 \\mid a_2 \\mid a_3)$ und $B(b_1 \\mid b_2 \\mid b_3)$?",
    "antwort": "Der Abstand ist die Länge des Verbindungsvektors:\n\n$$d(A; B) = \\left|\\overrightarrow{AB}\\right|$$\n\n$$= \\sqrt{(b_1 - a_1)^2 + (b_2 - a_2)^2 + (b_3 - a_3)^2}$$",
    "bild": null,
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "6ff0537a63b7",
    "nr": "Vektoren50",
    "quelle": 50,
    "frage": "Wie berechnet man den Abstand eines Punktes $Q(q_1 \\mid q_2 \\mid q_3)$ von der Ebene $E: n_1 x_1 + n_2 x_2 + n_3 x_3 + k = 0$?",
    "antwort": "Mit der Abstandsformel:\n\n$$d(Q; E) = \\frac{|n_1 q_1 + n_2 q_2 + n_3 q_3 + k|}{\\sqrt{n_1^2 + n_2^2 + n_3^2}}$$",
    "bild": null,
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "b0631fd87a28",
    "nr": "Vektoren51",
    "quelle": 51,
    "frage": "Wie berechnet man den Abstand eines Punktes $P$ von einer Geraden $g$ mit einer Hilfsebene?",
    "antwort": "1. Hilfsebene $E_H$ durch $P$ aufstellen, die senkrecht zu $g$ steht.\n\nIhr Normalenvektor ist der Richtungsvektor von $g$:\n\n$$E_H: \\; \\vec{u} \\circ (\\vec{x} - \\vec{p}) = 0$$\n\n2. $E_H$ mit $g$ schneiden. Das ergibt den Lotfußpunkt $S$.\n\n3. Der Abstand ist $\\left|\\overrightarrow{SP}\\right|$.",
    "bild": "v_abstand_pg.png",
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "6df1892b5309",
    "nr": "Vektoren52",
    "quelle": 52,
    "frage": "Wie berechnet man den Abstand $d$ eines Punktes $Q$ von der Geraden $g: \\vec{x} = \\vec{p} + \\lambda \\cdot \\vec{u}$ mit dem Vektorprodukt?",
    "antwort": "$P$ ist der Stützpunkt der Geraden:\n\n$$d = \\frac{\\left|\\overrightarrow{PQ} \\times \\vec{u}\\right|}{|\\vec{u}|}$$",
    "bild": null,
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "287c98c75465",
    "nr": "Vektoren53",
    "quelle": 53,
    "frage": "Wie berechnet man den Abstand zweier paralleler Ebenen $E_1$ und $E_2$?",
    "antwort": "Man nimmt irgendeinen Punkt $P$ von $E_1$ und berechnet seinen Abstand zur Ebene $E_2$, z. B. mit der Abstandsformel.",
    "bild": null,
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "0c02fb5ec7b9",
    "nr": "Vektoren54",
    "quelle": 54,
    "frage": "Wie berechnet man den Abstand einer Geraden $g$ zu einer parallelen Ebene $E$?",
    "antwort": "Man berechnet den Abstand des Stützpunktes $A$ von $g$ zur Ebene $E$, z. B. mit der Abstandsformel.",
    "bild": null,
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "144b6bfa04b8",
    "nr": "Vektoren55",
    "quelle": 55,
    "frage": "Wie bestimmt man den Abstand zweier paralleler Geraden?",
    "antwort": "Man nimmt den Stützpunkt der einen Geraden und berechnet seinen Abstand zur anderen Geraden, z. B. mit einer senkrechten Hilfsebene.",
    "bild": null,
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "97d57a2bc473",
    "nr": "Vektoren56",
    "quelle": 56,
    "frage": "Wie bestimmt man den Abstand der windschiefen Geraden $g: \\vec{x} = \\vec{p} + \\lambda \\cdot \\vec{u}$ und $h: \\vec{x} = \\vec{q} + \\mu \\cdot \\vec{v}$?",
    "antwort": "Zuerst einen Vektor bestimmen, der auf beiden Richtungsvektoren senkrecht steht:\n\n$$\\vec{n} = \\vec{u} \\times \\vec{v}$$\n\nDann:\n\n$$d(g; h) = \\frac{\\left|(\\vec{q} - \\vec{p}) \\circ \\vec{n}\\right|}{|\\vec{n}|}$$",
    "bild": null,
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "1f9a5fbed4ac",
    "nr": "Vektoren57",
    "quelle": 57,
    "frage": "Wie bestimmt man die Höhe $h$ einer Pyramide?",
    "antwort": "Die Höhe ist der Abstand der Spitze $S$ von der Ebene, in der die Grundfläche liegt.\n\nMan berechnet ihn z. B. mit der Abstandsformel.",
    "bild": null,
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "a2745c313f4e",
    "nr": "Vektoren58",
    "quelle": 58,
    "frage": "Wie bestimmt man die Höhe $h$ eines Parallelogramms $ABCD$?",
    "antwort": "Die Höhe ist der Abstand des Punktes $C$ (oder $D$) von der Geraden durch $A$ und $B$.\n\nMan berechnet ihn z. B. mit einer senkrechten Hilfsebene $E_H$.",
    "bild": null,
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "3eeb1dab2d09",
    "nr": "Vektoren59",
    "quelle": 59,
    "frage": "Wie bestimmt man die Höhe $h$ eines Trapezes $ABCD$?",
    "antwort": "Die Höhe ist der Abstand des Punktes $C$ (oder $D$) von der Geraden durch $A$ und $B$.\n\nMan berechnet ihn z. B. mit einer senkrechten Hilfsebene $E_H$.",
    "bild": null,
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "0f881721808c",
    "nr": "Vektoren60",
    "quelle": 60,
    "frage": "Wie bestimmt man die Höhe $h$ eines Dreiecks $ABC$?",
    "antwort": "Die Höhe ist der Abstand des Punktes $C$ von der Geraden durch $A$ und $B$.\n\nMan berechnet ihn z. B. mit einer senkrechten Hilfsebene $E_H$.",
    "bild": "v_hoehe_dreieck.png",
    "thema": "Abstände",
    "bild_frage": null
   },
   {
    "id": "b43d642f3e6c",
    "nr": "Vektoren61",
    "quelle": 61,
    "frage": "Wie berechnet man den Schnittwinkel zweier Geraden $g$ und $h$?",
    "antwort": "Mit den Richtungsvektoren $\\vec{u}_1$ und $\\vec{u}_2$:\n\n$$\\cos\\varphi = \\frac{|\\vec{u}_1 \\circ \\vec{u}_2|}{|\\vec{u}_1| \\cdot |\\vec{u}_2|}$$\n\nDurch den Betrag im Zähler bekommt man den spitzen Winkel.",
    "bild": null,
    "thema": "Winkel",
    "bild_frage": null
   },
   {
    "id": "44b5933ab180",
    "nr": "Vektoren62",
    "quelle": 62,
    "frage": "Wie berechnet man den Schnittwinkel zweier Ebenen $E_1$ und $E_2$?",
    "antwort": "Mit den Normalenvektoren $\\vec{n}_1$ und $\\vec{n}_2$:\n\n$$\\cos\\varphi = \\frac{|\\vec{n}_1 \\circ \\vec{n}_2|}{|\\vec{n}_1| \\cdot |\\vec{n}_2|}$$",
    "bild": null,
    "thema": "Winkel",
    "bild_frage": null
   },
   {
    "id": "297b183c128f",
    "nr": "Vektoren63",
    "quelle": 63,
    "frage": "Wie berechnet man den Schnittwinkel einer Geraden $g$ und einer Ebene $E$?",
    "antwort": "Mit dem Normalenvektor $\\vec{n}$ der Ebene und dem Richtungsvektor $\\vec{u}$ der Geraden.\n\nAchtung, hier steht der Sinus:\n\n$$\\sin\\varphi = \\frac{|\\vec{n} \\circ \\vec{u}|}{|\\vec{n}| \\cdot |\\vec{u}|}$$",
    "bild": null,
    "thema": "Winkel",
    "bild_frage": null
   },
   {
    "id": "5d63e607ffda",
    "nr": "Vektoren64",
    "quelle": 64,
    "frage": "Wie spiegelt man einen Punkt $P$ an einem Punkt $Q$?",
    "antwort": "Man geht von $P$ zweimal den Weg $\\overrightarrow{PQ}$:\n\n$$\\overrightarrow{OP^*} = \\overrightarrow{OP} + 2 \\cdot \\overrightarrow{PQ}$$\n\noder gleichwertig:\n\n$$\\overrightarrow{OP^*} = \\overrightarrow{OQ} + \\overrightarrow{PQ}$$",
    "bild": "v_spiegel_punkt.png",
    "thema": "Spiegelungen",
    "bild_frage": null
   },
   {
    "id": "7e7beb1f49c6",
    "nr": "Vektoren65",
    "quelle": 65,
    "frage": "Wie spiegelt man einen Punkt $P$ an einer Ebene $E$?",
    "antwort": "1. Lotgerade $l$ durch $P$ aufstellen, die senkrecht auf $E$ steht: $l: \\vec{x} = \\vec{p} + \\lambda \\cdot \\vec{n}$\n\n2. Schnittpunkt $S$ von $l$ und $E$ berechnen.\n\n3. $P$ an $S$ spiegeln:\n\n$$\\overrightarrow{OP^*} = \\overrightarrow{OP} + 2 \\cdot \\overrightarrow{PS}$$",
    "bild": null,
    "thema": "Spiegelungen",
    "bild_frage": null
   },
   {
    "id": "7a1e8fb34329",
    "nr": "Vektoren66",
    "quelle": 66,
    "frage": "Wie spiegelt man einen Punkt $P$ an einer Geraden $g$?",
    "antwort": "1. Hilfsebene durch $P$ aufstellen, die senkrecht zu $g$ steht: $E_H: \\vec{u} \\circ (\\vec{x} - \\vec{p}) = 0$\n\n2. Schnittpunkt $S$ von $g$ und $E_H$ berechnen.\n\n3. $P$ an $S$ spiegeln:\n\n$$\\overrightarrow{OP^*} = \\overrightarrow{OP} + 2 \\cdot \\overrightarrow{PS}$$",
    "bild": null,
    "thema": "Spiegelungen",
    "bild_frage": null
   },
   {
    "id": "c0d4b9b9a3c5",
    "nr": "Vektoren67",
    "quelle": 67,
    "frage": "Wie spiegelt man eine Gerade $g: \\vec{x} = \\vec{p} + \\lambda \\cdot \\vec{u}$ an einem Punkt $Q$?",
    "antwort": "1. Den Stützpunkt $P$ an $Q$ spiegeln:\n\n$$\\overrightarrow{OP^*} = \\overrightarrow{OP} + 2 \\cdot \\overrightarrow{PQ}$$\n\n2. Der Richtungsvektor bleibt gleich:\n\n$$g^*: \\; \\vec{x} = \\vec{p^*} + \\mu \\cdot \\vec{u}$$",
    "bild": null,
    "thema": "Spiegelungen",
    "bild_frage": null
   },
   {
    "id": "a79ed081efdb",
    "nr": "Vektoren68",
    "quelle": 68,
    "frage": "Wie spiegelt man eine Gerade $g$ an einer Ebene $E$, wenn $g$ parallel zu $E$ ist?",
    "antwort": "1. Lotgerade $l$ durch den Stützpunkt $A$ von $g$ aufstellen: $l: \\vec{x} = \\vec{a} + \\lambda \\cdot \\vec{n}$\n\n2. Schnittpunkt $S$ von $l$ und $E$ berechnen.\n\n3. $A$ an $S$ spiegeln: $\\overrightarrow{OA^*} = \\overrightarrow{OA} + 2 \\cdot \\overrightarrow{AS}$\n\n4. Der Richtungsvektor bleibt gleich:\n\n$$g^*: \\; \\vec{x} = \\vec{a^*} + \\mu \\cdot \\vec{u}$$",
    "bild": null,
    "thema": "Spiegelungen",
    "bild_frage": null
   },
   {
    "id": "7ef02824f224",
    "nr": "Vektoren69",
    "quelle": 69,
    "frage": "Wie spiegelt man eine Gerade $g$ an einer Ebene $E$, wenn $g$ die Ebene schneidet?",
    "antwort": "1. Schnittpunkt $S$ von $g$ und $E$ bestimmen.\n\nEr bleibt bei der Spiegelung fest.\n\n2. Einen weiteren Punkt $A$ von $g$ wählen.\n\nLotgerade $l: \\vec{x} = \\vec{a} + \\lambda \\cdot \\vec{n}$ mit $E$ schneiden, das ergibt $F$.\n\n3. $A$ an $F$ spiegeln: $\\overrightarrow{OA^*} = \\overrightarrow{OA} + 2 \\cdot \\overrightarrow{AF}$\n\n4. Die Spiegelgerade geht durch $S$ und $A^*$:\n\n$$g^*: \\; \\vec{x} = \\vec{a^*} + \\mu \\cdot \\overrightarrow{SA^*}$$",
    "bild": null,
    "thema": "Spiegelungen",
    "bild_frage": null
   },
   {
    "id": "f20e388366f5",
    "nr": "Vektoren70",
    "quelle": 70,
    "frage": "Wie spiegelt man eine Ebene $E$ an einer Ebene $F$, wenn $E$ und $F$ parallel sind?",
    "antwort": "1. Durch einen Punkt $A$ von $E$ die Lotgerade $l: \\vec{x} = \\vec{a} + \\lambda \\cdot \\vec{n}_E$ aufstellen.\n\n2. Schnittpunkt $S$ von $l$ und $F$ berechnen.\n\n3. $A$ an $S$ spiegeln: $\\overrightarrow{OA^*} = \\overrightarrow{OA} + 2 \\cdot \\overrightarrow{AS}$\n\n4. Der Normalenvektor bleibt gleich:\n\n$$E^*: \\; \\vec{n}_E \\circ (\\vec{x} - \\vec{a^*}) = 0$$",
    "bild": null,
    "thema": "Spiegelungen",
    "bild_frage": null
   }
  ]
 },
 {
  "id": "stochastik",
  "name": "Stochastik – Abitur",
  "kurz": "Stochastik",
  "frage": "#FFC9A6",
  "antwort": "#FFE6D5",
  "karten": [
   {
    "id": "07c231f38772",
    "nr": "Stochastik1",
    "quelle": 1,
    "frage": "Was sagt die 1. Pfadregel (Produktregel) bei Baumdiagrammen?",
    "antwort": "Die Wahrscheinlichkeit eines Pfades bekommt man, indem man die Wahrscheinlichkeiten entlang des Pfades multipliziert.",
    "bild": "s_baum.png",
    "thema": "Baumdiagramme",
    "bild_frage": null
   },
   {
    "id": "3ba4ba962719",
    "nr": "Stochastik2",
    "quelle": 2,
    "frage": "Was sagt die 2. Pfadregel (Summenregel) bei Baumdiagrammen?",
    "antwort": "Die Wahrscheinlichkeit eines Ereignisses bekommt man, indem man die Wahrscheinlichkeiten aller Pfade addiert, die zu diesem Ereignis gehören.",
    "bild": "s_baum.png",
    "thema": "Baumdiagramme",
    "bild_frage": null
   },
   {
    "id": "649dace75e03",
    "nr": "Stochastik3",
    "quelle": 3,
    "frage": "Was gilt beim Ziehen mit Zurücklegen für die Wahrscheinlichkeiten?",
    "antwort": "Die Wahrscheinlichkeit für ein Ergebnis bleibt bei jedem Zug gleich.",
    "bild": null,
    "thema": "Baumdiagramme",
    "bild_frage": null
   },
   {
    "id": "26942bb2fd78",
    "nr": "Stochastik4",
    "quelle": 4,
    "frage": "Was gilt beim Ziehen ohne Zurücklegen für die Wahrscheinlichkeiten?",
    "antwort": "Die Wahrscheinlichkeit für ein Ergebnis ändert sich bei jedem Zug, weil weniger Kugeln in der Urne sind.",
    "bild": null,
    "thema": "Baumdiagramme",
    "bild_frage": null
   },
   {
    "id": "2ef821a0bba1",
    "nr": "Stochastik5",
    "quelle": 5,
    "frage": "Wie bekommt man $P(A)$ mit Hilfe des Gegenereignisses $\\overline{A}$?",
    "antwort": "$\\overline{A}$ tritt genau dann ein, wenn $A$ nicht eintritt:\n\n$$P(A) = 1 - P(\\overline{A})$$",
    "bild": null,
    "thema": "Baumdiagramme",
    "bild_frage": null
   },
   {
    "id": "9c178831b695",
    "nr": "Stochastik6",
    "quelle": 6,
    "frage": "Wann sind zwei Ereignisse $A$ und $B$ stochastisch unabhängig?",
    "antwort": "Wenn gilt:\n\n$$P(A \\cap B) = P(A) \\cdot P(B)$$\n\nAnschaulich: Ob $A$ eintritt, ändert nichts an der Wahrscheinlichkeit von $B$.",
    "bild": null,
    "thema": "Bedingte Wahrscheinlichkeit",
    "bild_frage": null
   },
   {
    "id": "acec5029f2ac",
    "nr": "Stochastik7",
    "quelle": 7,
    "frage": "Was ist eine bedingte Wahrscheinlichkeit $P_A(B)$?",
    "antwort": "Die Wahrscheinlichkeit für $B$, wenn man schon weiß, dass $A$ eingetreten ist:\n\n$$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$$",
    "bild": null,
    "thema": "Bedingte Wahrscheinlichkeit",
    "bild_frage": null
   },
   {
    "id": "898d6ed928a1",
    "nr": "Stochastik8",
    "quelle": 8,
    "frage": "Was steht in einer Vierfeldertafel?",
    "antwort": "$$\\begin{array}{c|c|c|c} & B & \\overline{B} & \\\\ \\hline A & P(A \\cap B) & P(A \\cap \\overline{B}) & P(A) \\\\ \\hline \\overline{A} & P(\\overline{A} \\cap B) & P(\\overline{A} \\cap \\overline{B}) & P(\\overline{A}) \\\\ \\hline & P(B) & P(\\overline{B}) & 1 \\end{array}$$\n\nZeilen und Spalten ergeben zusammen jeweils die Randwerte.",
    "bild": null,
    "thema": "Bedingte Wahrscheinlichkeit",
    "bild_frage": null
   },
   {
    "id": "269617da5ea8",
    "nr": "Stochastik9",
    "quelle": 9,
    "frage": "Wie berechnet man den Erwartungswert einer Zufallsgröße $X$?",
    "antwort": "$X$ kann die Werte $x_1, x_2, \\dots, x_n$ annehmen.\n\nJeder Wert wird mit seiner Wahrscheinlichkeit multipliziert, dann wird alles addiert:\n\n$$E(X) = \\sum_{i=1}^{n} x_i \\cdot P(X = x_i)$$",
    "bild": null,
    "thema": "Erwartungswert",
    "bild_frage": null
   },
   {
    "id": "33ea38035ffe",
    "nr": "Stochastik10",
    "quelle": 10,
    "frage": "Wann ist ein Spiel fair?",
    "antwort": "Wenn der Erwartungswert des Gewinns null ist:\n\n$$E(X) = 0$$\n\nAuf lange Sicht gewinnt und verliert dann niemand.",
    "bild": null,
    "thema": "Erwartungswert",
    "bild_frage": null
   },
   {
    "id": "f355ba65829e",
    "nr": "Stochastik11",
    "quelle": 11,
    "frage": "Wie berechnet man die Varianz einer Zufallsgröße $X$?",
    "antwort": "$X$ nimmt die Werte $x_1, \\dots, x_n$ an.\n\nMan addiert die quadrierten Abstände zum Erwartungswert, jeweils mal ihre Wahrscheinlichkeit:\n\n$$\\operatorname{Var}(X) = \\sum_{i=1}^{n} \\big(x_i - E(X)\\big)^2 \\cdot P(X = x_i)$$",
    "bild": null,
    "thema": "Erwartungswert",
    "bild_frage": null
   },
   {
    "id": "78dd820218c4",
    "nr": "Stochastik12",
    "quelle": 12,
    "frage": "Wie berechnet man die Standardabweichung $\\sigma$ einer Zufallsgröße $X$?",
    "antwort": "Sie ist die Wurzel aus der Varianz:\n\n$$\\sigma = \\sqrt{\\operatorname{Var}(X)}$$",
    "bild": null,
    "thema": "Erwartungswert",
    "bild_frage": null
   },
   {
    "id": "67ae17ed4d50",
    "nr": "Stochastik13",
    "quelle": 13,
    "frage": "Was ist ein Bernoulli-Experiment?",
    "antwort": "Ein Zufallsexperiment mit genau zwei möglichen Ergebnissen: Treffer oder Niete.\n\nBeispiel: Münzwurf mit Kopf oder Zahl.",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "c8896ad8298b",
    "nr": "Stochastik14",
    "quelle": 14,
    "frage": "Was ist eine Bernoulli-Kette der Länge $n$?",
    "antwort": "Man führt dasselbe Bernoulli-Experiment $n$-mal hintereinander aus.\n\nDie Durchgänge beeinflussen sich nicht.",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "2f8afaa30343",
    "nr": "Stochastik15",
    "quelle": 15,
    "frage": "Wann ist eine Zufallsgröße $X$ binomialverteilt?",
    "antwort": "Wenn $X$ die Anzahl der Treffer in einer Bernoulli-Kette der Länge $n$ mit der Trefferwahrscheinlichkeit $p$ zählt.",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "95021783e79b",
    "nr": "Stochastik16",
    "quelle": 16,
    "frage": "Wie berechnet man den Binomialkoeffizienten $\\binom{n}{k}$ („n über k“)?",
    "antwort": "$$\\binom{n}{k} = \\frac{n!}{(n - k)! \\cdot k!}$$\n\nEr gibt an, auf wie viele Arten man $k$ Treffer auf $n$ Plätze verteilen kann.",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "d8b204987fe5",
    "nr": "Stochastik17",
    "quelle": 17,
    "frage": "Wie berechnet man bei einer binomialverteilten Zufallsgröße $X$\ndie Wahrscheinlichkeit für genau $k$ Treffer?",
    "antwort": "$$P(X = k) = \\binom{n}{k} \\cdot p^k \\cdot (1 - p)^{n-k}$$",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "45468c402913",
    "nr": "Stochastik18",
    "quelle": 18,
    "frage": "Wie berechnet man bei einer binomialverteilten Zufallsgröße $X$\ndie Wahrscheinlichkeit für höchstens $k$ Treffer?",
    "antwort": "Man addiert die Wahrscheinlichkeiten von $0$ bis $k$ Treffern:\n\n$$\\begin{aligned} P(X \\leq k) &= P(X = 0) + P(X = 1) \\\\ &\\quad + \\dots + P(X = k) \\end{aligned}$$",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "3607bae0158c",
    "nr": "Stochastik19",
    "quelle": 19,
    "frage": "Wie berechnet man bei einer binomialverteilten Zufallsgröße $X$\ndie Wahrscheinlichkeit für mindestens $k$ Treffer?",
    "antwort": "$$\\begin{aligned} P(X \\geq k) &= P(X = k) + P(X = k+1) \\\\ &\\quad + \\dots + P(X = n) \\end{aligned}$$\n\noder schneller mit dem Gegenereignis:\n\n$$P(X \\geq k) = 1 - P(X \\leq k - 1)$$",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "a7f9ea4114eb",
    "nr": "Stochastik20",
    "quelle": 20,
    "frage": "Wie berechnet man bei einer binomialverteilten Zufallsgröße $X$\ndie Wahrscheinlichkeit für weniger als $k$ Treffer?",
    "antwort": "Weniger als $k$ heißt höchstens $k - 1$:\n\n$$P(X < k) = P(X \\leq k - 1)$$",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "c98e618f6772",
    "nr": "Stochastik21",
    "quelle": 21,
    "frage": "Wie berechnet man bei einer binomialverteilten Zufallsgröße $X$\ndie Wahrscheinlichkeit für mehr als $k$ Treffer?",
    "antwort": "Mit dem Gegenereignis „höchstens $k$“:\n\n$$P(X > k) = 1 - P(X \\leq k)$$",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "7190c22ff132",
    "nr": "Stochastik22",
    "quelle": 22,
    "frage": "Wie berechnet man bei einer binomialverteilten Zufallsgröße $X$\ndie Wahrscheinlichkeit für mindestens $k_1$ und höchstens $k_2$ Treffer?",
    "antwort": "$$P(k_1 \\leq X \\leq k_2)$$\n\n$$= P(X \\leq k_2) - P(X \\leq k_1 - 1)$$",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "3b6091148acf",
    "nr": "Stochastik23",
    "quelle": 23,
    "frage": "Wie groß ist der Erwartungswert $\\mu$ einer binomialverteilten Zufallsgröße\nmit den Parametern $n$ und $p$?",
    "antwort": "$$E(X) = \\mu = n \\cdot p$$",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "9ad894f554f5",
    "nr": "Stochastik24",
    "quelle": 24,
    "frage": "Wie groß ist die Standardabweichung $\\sigma$ einer binomialverteilten Zufallsgröße\nmit den Parametern $n$ und $p$?",
    "antwort": "$$\\sigma = \\sqrt{n \\cdot p \\cdot (1 - p)}$$",
    "bild": null,
    "thema": "Binomialverteilung",
    "bild_frage": null
   },
   {
    "id": "d6b6aa264dec",
    "nr": "Stochastik25",
    "quelle": 25,
    "frage": "Welche Hypothesen stellt man bei einem Hypothesentest auf?",
    "antwort": "Eine Nullhypothese $H_0$ und als ihr Gegenteil die Alternativhypothese $H_1$.\n\nDie beiden Aussagen müssen sich immer widersprechen.",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "74bf08467d78",
    "nr": "Stochastik26",
    "quelle": 26,
    "frage": "Was ist das Signifikanzniveau $\\alpha^*$ eines Hypothesentests?",
    "antwort": "Die Grenze, die die Wahrscheinlichkeit für den Fehler 1. Art nicht überschreiten darf.",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "bed5695e6c7d",
    "nr": "Stochastik27",
    "quelle": 27,
    "frage": "Wie geht man beim Testen einer Nullhypothese $H_0$ vor?",
    "antwort": "1. Nullhypothese $H_0$ und Alternativhypothese $H_1$ aufschreiben.\n\nDaraus sieht man, ob der Test linksseitig, rechtsseitig oder zweiseitig ist.\n\n2. Stichprobenumfang $n$ und Signifikanzniveau $\\alpha^*$ festlegen.\n\n3. Den Ablehnungsbereich $\\overline{A}$ bestimmen.\n\n4. Liegt das Ergebnis der Stichprobe im Ablehnungsbereich, wird $H_0$ verworfen.",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "b7022411077b",
    "nr": "Stochastik28",
    "quelle": 28,
    "frage": "Was ist ein Fehler 1. Art bei einem Hypothesentest?",
    "antwort": "Man verwirft die Nullhypothese $H_0$, obwohl sie stimmt.",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "546579a6c339",
    "nr": "Stochastik29",
    "quelle": 29,
    "frage": "Wie berechnet man die Wahrscheinlichkeit für den Fehler 1. Art?",
    "antwort": "$$\\alpha = P(X \\in \\overline{A})$$\n\n$\\overline{A}$ ist der Ablehnungsbereich.\n\nMan rechnet mit der Wahrscheinlichkeit $p$ aus $H_0$.",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "3364e366a588",
    "nr": "Stochastik30",
    "quelle": 30,
    "frage": "Was ist ein Fehler 2. Art bei einem Hypothesentest?",
    "antwort": "Man verwirft die Nullhypothese $H_0$ nicht, obwohl sie falsch ist.",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "95476ea9c46f",
    "nr": "Stochastik31",
    "quelle": 31,
    "frage": "Wie berechnet man die Wahrscheinlichkeit für den Fehler 2. Art?",
    "antwort": "$$\\beta = 1 - P(X \\in \\overline{A})$$\n\n$\\overline{A}$ ist der Ablehnungsbereich.\n\nMan rechnet mit der tatsächlichen Wahrscheinlichkeit $p$ (nicht mit der aus $H_0$).",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "495f6c8f574e",
    "nr": "Stochastik32",
    "quelle": 32,
    "frage": "Woran erkennt man einen rechtsseitigen Hypothesentest?",
    "antwort": "An der Alternativhypothese:\n\n$$H_1: \\; p > \\dots$$\n\nDer Ablehnungsbereich liegt dann bei großen Trefferzahlen (rechts).",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "b63b3a379eab",
    "nr": "Stochastik33",
    "quelle": 33,
    "frage": "Woran erkennt man einen linksseitigen Hypothesentest?",
    "antwort": "An der Alternativhypothese:\n\n$$H_1: \\; p < \\dots$$\n\nDer Ablehnungsbereich liegt dann bei kleinen Trefferzahlen (links).",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "a8aee60a8839",
    "nr": "Stochastik34",
    "quelle": 34,
    "frage": "Wie bestimmt man den Ablehnungsbereich $\\overline{A}$ eines linksseitigen Tests?",
    "antwort": "$\\overline{A} = \\{0; \\dots; g\\}$\n\nMan sucht das größte $g$, für das gilt:\n\n$$P(X \\leq g) \\leq \\alpha^*$$",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "704d32c5a0e3",
    "nr": "Stochastik35",
    "quelle": 35,
    "frage": "Wie bestimmt man den Ablehnungsbereich $\\overline{A}$ eines rechtsseitigen Tests?",
    "antwort": "$\\overline{A} = \\{g; \\dots; n\\}$\n\nMan sucht das kleinste $g$, für das gilt:\n\n$$P(X \\geq g) \\leq \\alpha^*$$",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "a83e03f6373f",
    "nr": "Stochastik36",
    "quelle": 36,
    "frage": "Wie bestimmt man den Ablehnungsbereich $\\overline{A}$ eines zweiseitigen Tests?",
    "antwort": "Er besteht aus zwei Teilen, links und rechts:\n\n$$\\overline{A} = \\{0; \\dots; g_1\\} \\cup \\{g_2; \\dots; n\\}$$\n\nDas Signifikanzniveau wird halbiert:\n\n$$P(X \\leq g_1) \\leq \\frac{\\alpha^*}{2} \\text{ und } P(X \\geq g_2) \\leq \\frac{\\alpha^*}{2}$$",
    "bild": null,
    "thema": "Hypothesentests",
    "bild_frage": null
   },
   {
    "id": "d20f11c2c1fb",
    "nr": "Stochastik37",
    "quelle": 37,
    "frage": "Welche Bedingungen muss die Dichtefunktion $f$ einer stetigen Wahrscheinlichkeitsverteilung erfüllen?",
    "antwort": "1. Sie ist nie negativ: $f(x) \\geq 0$ für alle $x$.\n\n2. Die Fläche unter dem ganzen Graphen ist 1:\n\n$$\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$$",
    "bild": null,
    "thema": "Normalverteilung",
    "bild_frage": null
   },
   {
    "id": "2029192b1ae3",
    "nr": "Stochastik38",
    "quelle": 38,
    "frage": "Wie sieht die Glockenkurve (Dichtefunktion) einer normalverteilten Zufallsgröße aus?",
    "antwort": "Sie ist glockenförmig und symmetrisch zum Erwartungswert $\\mu$.\n\nDort liegt der Hochpunkt.\n\nBei $\\mu - \\sigma$ und $\\mu + \\sigma$ liegen die Wendestellen.",
    "bild": "s_glocke.png",
    "thema": "Normalverteilung",
    "bild_frage": null
   },
   {
    "id": "ececa7f54f75",
    "nr": "Stochastik39",
    "quelle": 39,
    "frage": "An welcher Stelle hat die Glockenkurve einer normalverteilten Zufallsgröße ihr Maximum?",
    "antwort": "Beim Erwartungswert:\n\n$$x = \\mu$$",
    "bild": null,
    "thema": "Normalverteilung",
    "bild_frage": null
   },
   {
    "id": "18a04ccab4e7",
    "nr": "Stochastik40",
    "quelle": 40,
    "frage": "Wo hat die Glockenkurve einer normalverteilten Zufallsgröße ihre Wendestellen?",
    "antwort": "Eine Standardabweichung links und rechts vom Erwartungswert:\n\n$$x_1 = \\mu - \\sigma \\text{ und } x_2 = \\mu + \\sigma$$",
    "bild": null,
    "thema": "Normalverteilung",
    "bild_frage": null
   },
   {
    "id": "38ca6987a35e",
    "nr": "Stochastik41",
    "quelle": 41,
    "frage": "Wie hoch ist das Maximum der Glockenkurve einer normalverteilten Zufallsgröße?",
    "antwort": "$$\\varphi_{\\mu;\\sigma}(\\mu) = \\frac{1}{\\sigma \\sqrt{2\\pi}} \\approx \\frac{0{,}4}{\\sigma}$$\n\nJe größer $\\sigma$, desto flacher und breiter die Glocke.",
    "bild": null,
    "thema": "Normalverteilung",
    "bild_frage": null
   },
   {
    "id": "65ee04ce22da",
    "nr": "Stochastik42",
    "quelle": 42,
    "frage": "Wie bestimmt man bei einer normalverteilten Zufallsgröße $P(X < k)$ bzw. $P(X \\leq k)$?",
    "antwort": "Man bestimmt die Fläche unter der Glockenkurve links von $k$:\n\n$$P(X \\leq k) = \\int_{-\\infty}^{k} \\varphi_{\\mu;\\sigma}(x)\\,dx$$\n\nBei stetigen Verteilungen ist $P(X < k) = P(X \\leq k)$.",
    "bild": "s_glocke_links.png",
    "thema": "Normalverteilung",
    "bild_frage": null
   },
   {
    "id": "f1440424e697",
    "nr": "Stochastik43",
    "quelle": 43,
    "frage": "Wie bestimmt man bei einer normalverteilten Zufallsgröße $P(X > k)$ bzw. $P(X \\geq k)$?",
    "antwort": "Man bestimmt die Fläche unter der Glockenkurve rechts von $k$:\n\n$$P(X \\geq k) = 1 - P(X \\leq k)$$",
    "bild": "s_glocke_rechts.png",
    "thema": "Normalverteilung",
    "bild_frage": null
   },
   {
    "id": "22475ccd8c3d",
    "nr": "Stochastik44",
    "quelle": 44,
    "frage": "Wie bestimmt man bei einer normalverteilten Zufallsgröße $P(k_1 \\leq X \\leq k_2)$?",
    "antwort": "Man bestimmt die Fläche unter der Glockenkurve zwischen $k_1$ und $k_2$:\n\n$$P(k_1 \\leq X \\leq k_2) = \\int_{k_1}^{k_2} \\varphi_{\\mu;\\sigma}(x)\\,dx$$",
    "bild": "s_glocke_mitte.png",
    "thema": "Normalverteilung",
    "bild_frage": null
   },
   {
    "id": "0bd174abb590",
    "nr": "Stochastik45",
    "quelle": 45,
    "frage": "Welchen Wert hat bei einer normalverteilten Zufallsgröße die Wahrscheinlichkeit $P(X = k)$?",
    "antwort": "$$P(X = k) = 0$$\n\nÜber einem einzelnen Punkt liegt keine Fläche:\n\n$$\\int_k^k \\varphi_{\\mu;\\sigma}(x)\\,dx = 0$$",
    "bild": null,
    "thema": "Normalverteilung",
    "bild_frage": null
   },
   {
    "id": "4f4f1dfe3292",
    "nr": "Stochastik46",
    "quelle": 46,
    "frage": "Wie berechnet man $P(X \\leq a)$ und $P(X > a)$ bei einer normalverteilten Zufallsgröße mit $\\mu$ und $\\sigma$?",
    "antwort": "$$P(X \\leq a) = P(X < a) = \\int_{-\\infty}^{a} \\varphi_{\\mu;\\sigma}(x)\\,dx$$\n\nMit dem Gegenereignis:\n\n$$P(X > a) = 1 - P(X \\leq a)$$",
    "bild": null,
    "thema": "Normalverteilung",
    "bild_frage": null
   },
   {
    "id": "99494d949493",
    "nr": "Stochastik47",
    "quelle": 47,
    "frage": "Wie berechnet man $P(a \\leq X \\leq b)$ bei einer normalverteilten Zufallsgröße mit $\\mu$ und $\\sigma$?",
    "antwort": "$$P(a \\leq X \\leq b) = P(a < X < b)$$\n\n$$= \\int_a^b \\varphi_{\\mu;\\sigma}(x)\\,dx$$",
    "bild": null,
    "thema": "Normalverteilung",
    "bild_frage": null
   },
   {
    "id": "fcd617a264aa",
    "nr": "Stochastik48",
    "quelle": 48,
    "frage": "Wie viele Möglichkeiten gibt es bei einer geordneten Stichprobe mit Zurücklegen ($k$-mal aus $n$ ziehen)?",
    "antwort": "$$n^k$$\n\nBei jedem der $k$ Züge gibt es wieder $n$ Möglichkeiten.",
    "bild": null,
    "thema": "Kombinatorik",
    "bild_frage": null
   },
   {
    "id": "45c0e44a0158",
    "nr": "Stochastik49",
    "quelle": 49,
    "frage": "Wie viele Möglichkeiten gibt es bei einer geordneten Stichprobe ohne Zurücklegen ($k$-mal aus $n$ ziehen)?",
    "antwort": "Bei jedem Zug gibt es eine Möglichkeit weniger:\n\n$$n \\cdot (n-1) \\cdot \\ldots \\cdot (n-k+1) = \\frac{n!}{(n-k)!}$$",
    "bild": null,
    "thema": "Kombinatorik",
    "bild_frage": null
   },
   {
    "id": "9e66f60a0c19",
    "nr": "Stochastik50",
    "quelle": 50,
    "frage": "Wie viele Möglichkeiten gibt es bei einer ungeordneten Stichprobe ohne Zurücklegen ($k$ aus $n$)?",
    "antwort": "$$\\binom{n}{k} = \\frac{n!}{(n-k)! \\cdot k!}$$\n\nBeispiel Lotto „6 aus 49“: $\\binom{49}{6} = 13\\,983\\,816$",
    "bild": null,
    "thema": "Kombinatorik",
    "bild_frage": null
   }
  ]
 }
];
const UEBERRASCHUNGEN = [
 {
  "id": "afba9acde0ae",
  "frage": "Was ist die Antwort auf alle Fragen?",
  "antwort": "42. Jetzt musst du nur noch die passende Frage finden."
 },
 {
  "id": "55d514846682",
  "frage": "Was willst du mal mit deinem Leben anfangen?",
  "antwort": "Das kannst nur du wissen. Sicher ist: Die Mathematik begleitet dich, ob du willst oder nicht."
 },
 {
  "id": "c8b33b77eff6",
  "frage": "Was haben ein Apfel und die Mathematik gemeinsam?",
  "antwort": "Newton. Ein fallender Apfel soll ihn zur Schwerkraft gebracht haben, und um sie zu beschreiben, erfand er die Differentialrechnung."
 },
 {
  "id": "8f0fcd34ad2f",
  "frage": "Ist $0{,}999\\ldots$ kleiner als $1$?",
  "antwort": "Nein:\n\n$$0{,}\\overline{9} = 1$$\n\nZwischen die beiden passt keine einzige Zahl."
 },
 {
  "id": "0a839ac96443",
  "frage": "Was ist unendlich plus eins?",
  "antwort": "Immer noch unendlich. In Hilberts Hotel mit unendlich vielen Zimmern ist auch dann noch ein Bett frei, wenn alle Zimmer belegt sind."
 },
 {
  "id": "b9f9112dd576",
  "frage": "Welche Formel gilt als die schönste der Mathematik?",
  "antwort": "$$e^{i\\pi} + 1 = 0$$\n\nSie verbindet die fünf wichtigsten Zahlen. Ob sie die schönste ist, entscheidest du."
 },
 {
  "id": "d1dc7b53a4dd",
  "frage": "Wann hast du zuletzt eine Pause gemacht?",
  "antwort": "Wenn du es nicht mehr weißt: jetzt. Trink ein Glas Wasser, dein Gehirn lernt in der Pause weiter."
 },
 {
  "id": "c464a50fc9d2",
  "frage": "Was ist schwieriger als Mathe?",
  "antwort": "Mathe nicht zu üben. Du bist gerade dabei, also alles richtig gemacht."
 }
];
const STUFEN = [{"name": "nicht gewusst", "farbe": "#E53935"}, {"name": "vage gewusst", "farbe": "#FB8C00"}, {"name": "gewusst", "farbe": "#FDD835"}, {"name": "sicher gewusst", "farbe": "#7CB342"}, {"name": "inhaliert", "farbe": "#2E7D32"}];
