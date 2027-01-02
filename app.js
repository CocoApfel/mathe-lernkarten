/* MatheAppfel – Web-App. Die Karten stehen in karten.js (aus src/inhalte.py erzeugt). */
"use strict";

const ANZAHL_STUFEN = STUFEN.length;
const SPEICHER_KEY = "matheapfel-stufen";
const GESEHEN_KEY = "matheapfel-ueberraschungen";
const UEBERRASCHUNG_ALLE = 12; // ungefähr jede 12. Karte eine Überraschung

const inhalt = document.getElementById("inhalt");
const titel = document.getElementById("titel");
const zurueckKnopf = document.getElementById("zurueck");
const menueKnopf = document.getElementById("menue");

// ---------- Speichern ----------
function laden(key, leer) {
  try { return JSON.parse(localStorage.getItem(key)) || leer; } catch (e) { return leer; }
}
let stufen = laden(SPEICHER_KEY, {});
let gesehen = laden(GESEHEN_KEY, []);
const stufe = (k) => stufen[k.id] || 1;
function setzeStufe(k, wert) {
  stufen[k.id] = wert;
  localStorage.setItem(SPEICHER_KEY, JSON.stringify(stufen));
}
function alsGesehen(u) {
  if (!gesehen.includes(u.id)) gesehen.push(u.id);
  localStorage.setItem(GESEHEN_KEY, JSON.stringify(gesehen));
}
function statistik(karten) {
  const z = new Array(ANZAHL_STUFEN).fill(0);
  karten.forEach((k) => z[stufe(k) - 1]++);
  return z;
}
const kategorie = (id) => KATEGORIEN.find((b) => b.id === id);
const stufenName = (s) => STUFEN[s - 1].name;
const stufenFarbe = (s) => STUFEN[s - 1].farbe;

// ---------- Text mit Formeln anzeigen ----------
function escape(t) {
  return t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function formel(tex, display) {
  try { return katex.renderToString(tex, { displayMode: display, throwOnError: false }); }
  catch (e) { return escape(tex); }
}
// Zeilenumbrüche anfängerfreundlich machen:
// - eine Formel bricht nie mitten durch, Satzzeichen und Klammern bleiben bei ihr,
// - kurze Formeln, die mit „und“, „oder“, „bis“ oder Komma verbunden sind, bleiben zusammen (z. B. 6x und −6x),
// - Wörter mit Bindestrich (y-Achse, abc-Formel) und „z. B.“ werden nicht getrennt,
// - ein einzelner Zeilenwechsel im Kartentext erzwingt einen Umbruch an genau dieser Stelle.
function textHtml(t) {
  return escape(t)
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/z\. B\./g, "z.\u00a0B.")
    .replace(/\([^()<>]{1,16}\)/g, (w) => `<span class="nb">${w}</span>`)
    .replace(/([A-Za-zÄÖÜäöüß]+- (?:und|oder|bzw\.))/g, (w) => `<span class="nb">${w}</span>`)
    .replace(/(<span class="nb">.*?<\/span>)|([0-9A-Za-zÄÖÜäöüß]+(?:-[0-9A-Za-zÄÖÜäöüß]+)+)/g, (g, schon, w) => schon || (w.length <= 24 ? `<span class="nb">${w}</span>` : w))
    .replace(/\n/g, "<br>");
}
function inline(text) {
  const teile = text.replace(/z\. B\./g, "z.\u00a0B.").split(/(\$[^$]+\$)/);
  // Bausteine: {f: tex, vor, nach} oder {t: text}
  const b = [];
  for (let i = 0; i < teile.length; i++) {
    if (i % 2) b.push({ f: teile[i].slice(1, -1), vor: "", nach: "" });
    else b.push({ t: teile[i] });
  }
  for (let i = 0; i < b.length; i++) {
    if (b[i].f === undefined) continue;
    const davor = b[i - 1], danach = b[i + 1];
    if (danach) { const m = danach.t.match(/^[.,:;?!)“]+/); if (m) { b[i].nach = m[0]; danach.t = danach.t.slice(m[0].length); } }
    if (davor) { const m = davor.t.match(/[(„]+$/); if (m) { b[i].vor = m[0]; davor.t = davor.t.slice(0, -m[0].length); } }
    // Ein kurzes Formelzeichen (z. B. X, E, α) bleibt beim Wort davor, damit es nicht allein in der Zeile steht.
    const sichtbar = b[i].f.replace(/\\[a-zA-Z]+/g, "").replace(/[{}\s^_]/g, "");
    if (davor && sichtbar.length <= 4 && !b[i].vor) {
      const m = davor.t.match(/([0-9A-Za-zÄÖÜäöüß.\u00a0-]+) $/);
      if (m && m[1].length <= 22) { b[i].vor = m[1] + "\u00a0"; davor.t = davor.t.slice(0, -m[0].length); }
    }
  }
  const kurz = (x) => x && x.f !== undefined && x.f.length <= 16;
  let html = "", gruppe = null;
  for (let i = 0; i < b.length; i++) {
    const x = b[i];
    if (x.f !== undefined) {
      const stueck = `${escape(x.vor)}${formel(x.f, false)}${escape(x.nach)}`;
      gruppe = gruppe === null ? stueck : gruppe + stueck;
      const verb = b[i + 1], naechste = b[i + 2];
      // Nicht zusammenhalten, wenn an den Formeln schon Wörter hängen (sonst wird die Gruppe zu breit).
      if (kurz(x) && kurz(naechste) && !/[A-Za-zÄÖÜäöüß]{3}/.test(x.vor + naechste.vor) && !x.nach.match(/[.:;?!]/) && verb && /^\s*(und|oder|bis|bzw\.)?\s*$/.test(verb.t) && verb.t.length <= 7) {
        gruppe += verb.t.replace(/\s+/g, "\u00a0"); i++; continue;
      }
      // Spaltenvektoren und Tabellen sind hoch: sie bekommen immer eine eigene Zeile.
      const hoch = /\\begin\{(?:[pbvV]?matrix|array)\}/.test(x.f);
      html += `<span class="f${hoch ? " eigen" : ""}">${gruppe}</span>`; gruppe = null;
    } else {
      html += textHtml(x.t);
    }
  }
  return html;
}
// Ist eine Formel im Text zu breit für die Zeile, bekommt sie eine eigene Zeile.
function formelnEinpassen(wurzel) {
  wurzel.querySelectorAll("p .f").forEach((f) => {
    const p = f.closest("p");
    if (f.getBoundingClientRect().width > p.clientWidth * 0.98) f.classList.add("eigen");
  });
  // Zu breite Formeln etwas kleiner schreiben (höchstens auf 70 %), damit man nicht schieben muss.
  wurzel.querySelectorAll(".katex-display, .f.eigen").forEach((d) => {
    const k = d.querySelector(".katex");
    const verhaeltnis = d.clientWidth / k.scrollWidth;
    if (verhaeltnis < 1) d.style.fontSize = Math.max(0.7, verhaeltnis * 0.98) * 100 + "%";
  });
}
function absaetze(text) {
  return text.split("\n\n").map((p) => {
    p = p.trim();
    const m = p.match(/^\$\$([\s\S]+)\$\$$/);
    if (p.startsWith("## ")) return `<h4 class="abschnitt">${inline(p.slice(3))}</h4>`;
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
    `<div style="border-top: 5px solid ${STUFEN[i].farbe}"><b>${z}</b>${escape(STUFEN[i].name)}</div>`).join("")}</div>`;
}
function ampelBalken(karten) {
  const z = statistik(karten), n = karten.length || 1;
  return `<div class="balken">${z.map((anz, i) =>
    anz ? `<div style="width:${(100 * anz) / n}%;background:${STUFEN[i].farbe}"></div>` : "").join("")}</div>`;
}
function stufenPunkt(s) {
  return `<span class="punkt" style="background:${stufenFarbe(s)}"></span>`;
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
  if (teile[0] === "kategorie" && kategorie(teile[1])) return kategorieAnsicht(kategorie(teile[1]));
  if (teile[0] === "lernen" && lernrunde && kategorie(teile[1])) return lernAnsicht();
  if (teile[0] === "lernen" && kategorie(teile[1])) return gehe(`/kategorie/${teile[1]}`);
  return start();
}

// ---------- Bildschirm 1: die Kategorien ----------
function start() {
  titel.textContent = "MatheAppfel";
  zurueckKnopf.style.visibility = "hidden";
  inhalt.innerHTML = "";
  KATEGORIEN.forEach((b, i) => {
    const n = b.karten.length;
    const fertig = b.karten.filter((k) => stufe(k) === ANZAHL_STUFEN).length;
    const kachel = el(`<div class="kachel">
      <div class="symbol" style="background:${b.frage}">${i + 1}</div>
      <div class="mitte"><div class="name">${escape(b.name)}</div>
        <div class="info">${n} Karten · ${fertig} ${escape(stufenName(ANZAHL_STUFEN))}</div>
        ${ampelBalken(b.karten)}</div>
      <div style="color:#999;font-size:22px">›</div></div>`);
    kachel.addEventListener("click", () => gehe(`/kategorie/${b.id}`));
    inhalt.appendChild(kachel);
  });
  inhalt.appendChild(el(`<div class="fuss">Dein Lernstand wird nur auf diesem Gerät gespeichert.</div>`));
}

// ---------- Bildschirm 2: eine Kategorie ----------
function kategorieAnsicht(b) {
  titel.textContent = b.name;
  zurueckKnopf.style.visibility = "visible";
  menueKnopf.style.visibility = "visible";
  menueKnopf.onclick = () => {
    if (confirm(`Lernstand für „${b.name}“ zurücksetzen? Alle Karten kommen wieder auf „${stufenName(1)}“.`)) {
      b.karten.forEach((k) => setzeStufe(k, 1));
      kategorieAnsicht(b);
      meldung(`Alle Karten stehen wieder auf „${stufenName(1)}“`);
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
    const zeile = el(`<div class="zeile"><div class="nr" style="background:${b.frage}">${k.nr.slice(b.kurz.length)}</div>
      <div class="frage">${inline(k.frage.split("\n\n")[0])}</div>
      <div class="stufe" title="${escape(stufenName(stufe(k)))}">${stufenPunkt(stufe(k))}</div></div>`);
    zeile.addEventListener("click", () => starteRunde(b, false, [k]));
    inhalt.appendChild(zeile);
  });
  if (!hatKarten) inhalt.appendChild(el(`<div class="leer">In dieser Kategorie gibt es noch keine Karten.</div>`));
}

function ueberraschungenEinmischen(karten) {
  const offen = mischen(UEBERRASCHUNGEN.filter((u) => !gesehen.includes(u.id)));
  const anzahl = Math.min(offen.length, Math.floor(karten.length / UEBERRASCHUNG_ALLE));
  for (let i = 0; i < anzahl; i++) {
    const pos = 2 + Math.floor(Math.random() * (karten.length - 2));
    karten.splice(pos, 0, { ...offen[i], ueberraschung: true });
  }
  return karten;
}

function starteRunde(b, nurOffene, auswahl) {
  let karten = auswahl || b.karten.filter((k) => !nurOffene || stufe(k) < ANZAHL_STUFEN);
  if (!karten.length) { meldung(`Super! Alle Karten sind schon „${stufenName(ANZAHL_STUFEN)}“.`); return; }
  if (!auswahl) karten = ueberraschungenEinmischen(mischen([...karten]).sort((x, y) => stufe(x) - stufe(y)));
  lernrunde = { kategorie: b, karten, pos: 0, richtig: 0, falsch: [] };
  gehe(`/lernen/${b.id}/${Date.now()}`);
}

// ---------- Bildschirm 3: Lernen ----------
function lernAnsicht() {
  const r = lernrunde, b = r.kategorie;
  titel.textContent = b.name;
  zurueckKnopf.style.visibility = "visible";
  if (r.pos >= r.karten.length) return ergebnis();
  const k = r.karten[r.pos];
  const echte = r.karten.filter((x) => !x.ueberraschung);
  const nummer = echte.indexOf(k) + 1;
  let vorne, hinten, farbeVorne, farbeHinten, knoepfe;
  if (k.ueberraschung) {
    const kopf = `<div class="oben"><i>Überraschung</i><span>🍎</span></div>`;
    vorne = `${kopf}<div class="text">${absaetze(k.frage)}</div><div class="unten">nur ein einziges Mal</div>`;
    hinten = `${kopf}<div class="text">${absaetze(k.antwort)}</div><div class="unten">MatheAppfel</div>`;
    farbeVorne = "#F6C1BB"; farbeHinten = "#FDE6E3";
    knoepfe = `<button class="weiter" id="weiter">Weiter</button>`;
  } else {
    const bild = k.bild ? `<img src="skizzen/${encodeURIComponent(k.bild)}" alt="Skizze">` : "";
    const kopf = (s) => `<div class="oben"><i>${escape(k.thema || b.name)}</i><span>${s}</span></div>`;
    const fuss = `<div class="unten"><span class="stufe-info">${stufenPunkt(stufe(k))}${escape(stufenName(stufe(k)))}</span><span>${escape(k.nr)}</span></div>`;
    const bildFrage = k.bild_frage ? `<img src="skizzen/${encodeURIComponent(k.bild_frage)}" alt="Graph">` : "";
    vorne = `${kopf("Frage")}<div class="text">${absaetze(k.frage)}${bildFrage}</div>${fuss}`;
    hinten = `${kopf("Lösung")}<div class="text">${absaetze(k.antwort)}${bild}</div>${fuss}`;
    farbeVorne = b.frage; farbeHinten = b.antwort;
    knoepfe = `<button class="nein" id="nein">✕ Nicht gewusst</button><button class="ja" id="ja">✓ Gewusst</button>`;
  }
  inhalt.innerHTML = `<div class="lernen">
    <div class="fortschritt"><div style="width:${(100 * r.pos) / r.karten.length}%"></div></div>
    <div class="zaehler">${k.ueberraschung ? "Eine kleine Überraschung" : `Karte ${nummer} von ${echte.length}`}</div>
    <div class="karte" id="karte"><div class="karte-innen">
      <div class="seite vorne" style="background:${farbeVorne}">${vorne}</div>
      <div class="seite hinten" style="background:${farbeHinten}">${hinten}</div>
    </div></div>
    <div class="hinweis" id="hinweis">Tippe auf die Karte, um sie umzudrehen</div>
    <div class="antwort" id="antwort" style="display:none">${knoepfe}</div></div>`;
  const karte = document.getElementById("karte");
  formelnEinpassen(karte);
  karte.addEventListener("click", () => {
    karte.classList.toggle("umgedreht");
    document.getElementById("hinweis").style.display = "none";
    document.getElementById("antwort").style.display = "flex";
    if (k.ueberraschung) alsGesehen(k);
  });
  if (k.ueberraschung) {
    document.getElementById("weiter").addEventListener("click", () => { alsGesehen(k); r.pos++; lernAnsicht(); });
  } else {
    document.getElementById("ja").addEventListener("click", () => antworte(true));
    document.getElementById("nein").addEventListener("click", () => antworte(false));
  }
}

function antworte(gewusst) {
  const r = lernrunde, k = r.karten[r.pos];
  setzeStufe(k, gewusst ? Math.min(stufe(k) + 1, ANZAHL_STUFEN) : 1);
  if (gewusst) r.richtig++; else r.falsch.push(k);
  r.pos++;
  lernAnsicht();
}

function ergebnis() {
  const r = lernrunde, f = r.falsch.length, prozent = Math.round((100 * r.richtig) / Math.max(1, r.richtig + f));
  inhalt.innerHTML = `<div class="ergebnis">
    <div class="pokal">${prozent >= 80 ? "🏆" : "🍎"}</div>
    <h2>Runde geschafft!</h2>
    <div>${r.richtig} gewusst · ${f} nicht gewusst · ${prozent} %</div>
    <div style="margin-top:16px">${stufenLeiste(r.kategorie.karten)}</div>
    <div class="knoepfe">
      ${f ? `<button class="gross voll" id="wiederholen">Falsche wiederholen (${f})</button>` : ""}
      <button class="gross umriss" id="fertig">Fertig</button>
    </div></div>`;
  if (f) document.getElementById("wiederholen").addEventListener("click", () => {
    lernrunde = { kategorie: r.kategorie, karten: mischen([...r.falsch]), pos: 0, richtig: 0, falsch: [] };
    lernAnsicht();
  });
  document.getElementById("fertig").addEventListener("click", () => history.back());
}

// ---------- Start ----------
zeigen();
// Offline-Speicher und automatische Updates
if ("serviceWorker" in navigator) {
  let hatteAlteVersion = !!navigator.serviceWorker.controller;
  let neuLaden = false;
  const inLernrunde = () => location.hash.startsWith("#/lernen");
  const jetztNeuLaden = () => { if (neuLaden && !inLernrunde()) { neuLaden = false; location.reload(); } };
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!hatteAlteVersion) { hatteAlteVersion = true; return; }  // allererster Besuch: nichts tun
    neuLaden = true;
    jetztNeuLaden();                      // mitten in einer Lernrunde erst danach
  });
  window.addEventListener("hashchange", jetztNeuLaden);
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then((reg) => {
    const pruefen = () => reg.update().catch(() => {});
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") pruefen(); });
    setInterval(pruefen, 30 * 60 * 1000);
  }).catch(() => {});
}
