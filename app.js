/* Mathe-Lernkarten – Web-App. Die Karten stehen in karten.js (aus src/inhalte.py erzeugt). */
"use strict";

const ANZAHL_STUFEN = 5;
const SPEICHER_KEY = "mathe-lernkarten-stufen";
const SYMBOLE = { grundlagen: "±", analysis: "∫", geometrie: "△", vektoren: "→", wahrscheinlichkeit: "⚄" };

const inhalt = document.getElementById("inhalt");
const titel = document.getElementById("titel");
const zurueckKnopf = document.getElementById("zurueck");
const menueKnopf = document.getElementById("menue");

// ---------- Lernstufen speichern ----------
let stufen = {};
try { stufen = JSON.parse(localStorage.getItem(SPEICHER_KEY)) || {}; } catch (e) { stufen = {}; }
const stufe = (k) => stufen[k.id] || 1;
function setzeStufe(k, wert) {
  stufen[k.id] = wert;
  localStorage.setItem(SPEICHER_KEY, JSON.stringify(stufen));
}
function statistik(karten) {
  const z = new Array(ANZAHL_STUFEN).fill(0);
  karten.forEach((k) => z[stufe(k) - 1]++);
  return z;
}
const bereich = (id) => BEREICHE.find((b) => b.id === id);

// ---------- Text mit Formeln anzeigen ----------
function escape(t) {
  return t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function formel(tex, display) {
  try { return katex.renderToString(tex, { displayMode: display, throwOnError: false }); }
  catch (e) { return escape(tex); }
}
function inline(text) {
  return text.split(/(\$[^$]+\$)/).map((teil, i) =>
    i % 2 ? formel(teil.slice(1, -1), false)
          : escape(teil).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")).join("");
}
function absaetze(text) {
  return text.split("\n\n").map((p) => {
    p = p.trim();
    const m = p.match(/^\$\$([\s\S]+)\$\$$/);
    return m ? formel(m[1], true) : `<p>${inline(p)}</p>`;
  }).join("");
}

// ---------- Kleine Helfer ----------
function el(html) { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }
let meldungTimer;
function meldung(text) {
  const m = document.getElementById("meldung");
  m.textContent = text; m.classList.add("sichtbar");
  clearTimeout(meldungTimer); meldungTimer = setTimeout(() => m.classList.remove("sichtbar"), 2200);
}
function stufenLeiste(karten) {
  return `<div class="stufen">${statistik(karten).map((z, i) =>
    `<div style="background: rgba(57,73,171,${0.08 + 0.07 * i})"><b>${z}</b>Stufe ${i + 1}</div>`).join("")}</div>`;
}
function mischen(liste) {
  for (let i = liste.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [liste[i], liste[j]] = [liste[j], liste[i]]; }
  return liste;
}

// ---------- Navigation über die Adresse (#...), damit „Zurück“ funktioniert ----------
let lernrunde = null;
function gehe(ziel) { location.hash = ziel; }
window.addEventListener("hashchange", zeigen);
zurueckKnopf.addEventListener("click", () => history.back());

function zeigen() {
  const teile = location.hash.replace(/^#\/?/, "").split("/");
  menueKnopf.style.visibility = "hidden";
  menueKnopf.onclick = null;
  if (teile[0] === "bereich" && bereich(teile[1])) return bereichAnsicht(bereich(teile[1]));
  if (teile[0] === "lernen" && lernrunde && bereich(teile[1])) return lernAnsicht();
  if (teile[0] === "lernen" && bereich(teile[1])) return gehe(`/bereich/${teile[1]}`);
  return start();
}

// ---------- Bildschirm 1: die 5 Bereiche ----------
function start() {
  titel.textContent = "Mathe-Lernkarten";
  zurueckKnopf.style.visibility = "hidden";
  inhalt.innerHTML = "";
  BEREICHE.forEach((b, i) => {
    const n = b.karten.length;
    const sicher = b.karten.filter((k) => stufe(k) === ANZAHL_STUFEN).length;
    const kachel = el(`<div class="kachel">
      <div class="symbol">${SYMBOLE[b.id] || "∑"}</div>
      <div class="mitte"><div class="name">${i + 1}. ${escape(b.name)}</div>
        <div class="info">${n} Karten · ${sicher} sicher gelernt</div>
        <div class="balken"><div style="width:${n ? (100 * sicher) / n : 0}%"></div></div></div>
      <div style="color:#999;font-size:22px">›</div></div>`);
    kachel.addEventListener("click", () => gehe(`/bereich/${b.id}`));
    inhalt.appendChild(kachel);
  });
  inhalt.appendChild(el(`<div class="fuss">Dein Lernstand wird nur auf diesem Gerät gespeichert.</div>`));
}

// ---------- Bildschirm 2: ein Bereich ----------
function bereichAnsicht(b) {
  titel.textContent = b.name;
  zurueckKnopf.style.visibility = "visible";
  menueKnopf.style.visibility = "visible";
  menueKnopf.onclick = () => {
    if (confirm(`Lernstand für „${b.name}“ zurücksetzen? Alle Karten kommen wieder auf Stufe 1.`)) {
      b.karten.forEach((k) => setzeStufe(k, 1));
      bereichAnsicht(b);
      meldung("Alle Karten sind wieder auf Stufe 1");
    }
  };
  const hatKarten = b.karten.length > 0;
  inhalt.innerHTML = `${stufenLeiste(b.karten)}
    <div class="knoepfe">
      <button class="gross voll" id="alle" ${hatKarten ? "" : "disabled"}>Alle lernen</button>
      <button class="gross umriss" id="offen" ${hatKarten ? "" : "disabled"}>Nur offene</button>
    </div>`;
  document.getElementById("alle").addEventListener("click", () => starteRunde(b, false));
  document.getElementById("offen").addEventListener("click", () => starteRunde(b, true));
  let letztesThema = null;
  b.karten.forEach((k) => {
    if (k.thema && k.thema !== letztesThema) {
      inhalt.appendChild(el(`<div class="thema">${escape(k.thema)}</div>`));
      letztesThema = k.thema;
    }
    const zeile = el(`<div class="zeile"><div class="nr">${k.nr}</div>
      <div class="frage">${inline(k.frage.split("\n\n")[0])}</div><div class="stufe">Stufe ${stufe(k)}</div></div>`);
    zeile.addEventListener("click", () => starteRunde(b, false, [k]));
    inhalt.appendChild(zeile);
  });
  if (!hatKarten) inhalt.appendChild(el(`<div class="leer">In diesem Bereich gibt es noch keine Karten.</div>`));
}

function starteRunde(b, nurOffene, auswahl) {
  let karten = auswahl || b.karten.filter((k) => !nurOffene || stufe(k) < ANZAHL_STUFEN);
  if (!karten.length) { meldung("Super! Alle Karten sind schon auf Stufe 5."); return; }
  if (!auswahl) karten = mischen([...karten]).sort((x, y) => stufe(x) - stufe(y));
  lernrunde = { bereich: b, karten, pos: 0, richtig: 0, falsch: [] };
  gehe(`/lernen/${b.id}/${Date.now()}`);
}

// ---------- Bildschirm 3: Lernen ----------
function lernAnsicht() {
  const r = lernrunde, b = r.bereich;
  titel.textContent = b.name;
  zurueckKnopf.style.visibility = "visible";
  if (r.pos >= r.karten.length) return ergebnis();
  const k = r.karten[r.pos];
  const bild = k.bild ? `<img src="skizzen/${encodeURIComponent(k.bild)}" alt="Skizze">` : "";
  const kopfzeile = `<div class="oben"><i>${escape(k.thema || b.name)}</i><span>%S</span></div>`;
  inhalt.innerHTML = `<div class="lernen">
    <div class="fortschritt"><div style="width:${(100 * r.pos) / r.karten.length}%"></div></div>
    <div class="zaehler">Karte ${r.pos + 1} von ${r.karten.length}</div>
    <div class="karte" id="karte"><div class="karte-innen">
      <div class="seite vorne">${kopfzeile.replace("%S", "Frage")}<div class="text">${absaetze(k.frage)}</div><div class="unten">${k.nr}</div></div>
      <div class="seite hinten">${kopfzeile.replace("%S", "Lösung")}<div class="text">${absaetze(k.antwort)}${bild}</div><div class="unten">${k.nr}</div></div>
    </div></div>
    <div class="hinweis" id="hinweis">Tippe auf die Karte, um sie umzudrehen</div>
    <div class="antwort" id="antwort" style="display:none">
      <button class="nein" id="nein">✕ Nicht gewusst</button><button class="ja" id="ja">✓ Gewusst</button>
    </div></div>`;
  const karte = document.getElementById("karte");
  karte.addEventListener("click", () => {
    karte.classList.toggle("umgedreht");
    document.getElementById("hinweis").style.display = "none";
    document.getElementById("antwort").style.display = "flex";
  });
  document.getElementById("ja").addEventListener("click", () => antworte(true));
  document.getElementById("nein").addEventListener("click", () => antworte(false));
}

function antworte(gewusst) {
  const r = lernrunde, k = r.karten[r.pos];
  setzeStufe(k, gewusst ? Math.min(stufe(k) + 1, ANZAHL_STUFEN) : 1);
  if (gewusst) r.richtig++; else r.falsch.push(k);
  r.pos++;
  lernAnsicht();
}

function ergebnis() {
  const r = lernrunde, f = r.falsch.length, prozent = Math.round((100 * r.richtig) / (r.richtig + f));
  inhalt.innerHTML = `<div class="ergebnis">
    <div class="pokal">${prozent >= 80 ? "🏆" : "📈"}</div>
    <h2>Runde geschafft!</h2>
    <div>${r.richtig} gewusst · ${f} nicht gewusst · ${prozent} %</div>
    <div style="margin-top:16px">${stufenLeiste(r.bereich.karten)}</div>
    <div class="knoepfe">
      ${f ? `<button class="gross voll" id="wiederholen">Falsche wiederholen (${f})</button>` : ""}
      <button class="gross umriss" id="fertig">Fertig</button>
    </div></div>`;
  if (f) document.getElementById("wiederholen").addEventListener("click", () => {
    lernrunde = { bereich: r.bereich, karten: mischen([...r.falsch]), pos: 0, richtig: 0, falsch: [] };
    lernAnsicht();
  });
  document.getElementById("fertig").addEventListener("click", () => history.back());
}

// ---------- Start ----------
zeigen();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
