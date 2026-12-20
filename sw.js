// Service Worker: speichert die App auf dem Gerät, damit sie offline läuft.
// Automatisch erzeugt von werkzeuge/web_bauen.py.
const CACHE = "mathe-lernkarten-e9704ceb9e";
const DATEIEN = [
 "./",
 "app.js",
 "icons/apple-touch-icon.png",
 "icons/icon-192.png",
 "icons/icon-512.png",
 "index.html",
 "karten.js",
 "katex/LICENSE",
 "katex/fonts/KaTeX_AMS-Regular.woff2",
 "katex/fonts/KaTeX_Caligraphic-Bold.woff2",
 "katex/fonts/KaTeX_Caligraphic-Regular.woff2",
 "katex/fonts/KaTeX_Fraktur-Bold.woff2",
 "katex/fonts/KaTeX_Fraktur-Regular.woff2",
 "katex/fonts/KaTeX_Main-Bold.woff2",
 "katex/fonts/KaTeX_Main-BoldItalic.woff2",
 "katex/fonts/KaTeX_Main-Italic.woff2",
 "katex/fonts/KaTeX_Main-Regular.woff2",
 "katex/fonts/KaTeX_Math-BoldItalic.woff2",
 "katex/fonts/KaTeX_Math-Italic.woff2",
 "katex/fonts/KaTeX_SansSerif-Bold.woff2",
 "katex/fonts/KaTeX_SansSerif-Italic.woff2",
 "katex/fonts/KaTeX_SansSerif-Regular.woff2",
 "katex/fonts/KaTeX_Script-Regular.woff2",
 "katex/fonts/KaTeX_Size1-Regular.woff2",
 "katex/fonts/KaTeX_Size2-Regular.woff2",
 "katex/fonts/KaTeX_Size3-Regular.woff2",
 "katex/fonts/KaTeX_Size4-Regular.woff2",
 "katex/fonts/KaTeX_Typewriter-Regular.woff2",
 "katex/katex.min.css",
 "katex/katex.min.js",
 "manifest.webmanifest",
 "skizzen/f_drachen.png",
 "skizzen/f_dreieck.png",
 "skizzen/f_kreis.png",
 "skizzen/f_kreisring.png",
 "skizzen/f_kreissegment.png",
 "skizzen/f_kreissektor.png",
 "skizzen/f_parallelogramm.png",
 "skizzen/f_raute.png",
 "skizzen/f_trapez.png",
 "skizzen/g_hauptform.png",
 "skizzen/g_mittelpunkt.png",
 "skizzen/g_orthogonal.png",
 "skizzen/g_parallel.png",
 "skizzen/g_parallel_x.png",
 "skizzen/g_parallel_y.png",
 "skizzen/g_steigung.png",
 "skizzen/g_steigungswinkel.png",
 "skizzen/g_streckenlaenge.png",
 "skizzen/g_winkelhalbierende.png",
 "skizzen/k_kegel.png",
 "skizzen/k_kugel.png",
 "skizzen/k_zylinder.png",
 "skizzen/kreuzprodukt.png",
 "skizzen/orthogonal.png",
 "skizzen/punkt_zwischen.png",
 "skizzen/t_dreieck.png",
 "skizzen/t_rechtwinklig.png",
 "skizzen/verbindungsvektor.png",
 "skizzen/w_bogen.png",
 "skizzen/winkel.png",
 "style.css"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((namen) => Promise.all(namen.filter((n) => n !== CACHE).map((n) => caches.delete(n))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((treffer) => treffer || fetch(e.request)));
});
