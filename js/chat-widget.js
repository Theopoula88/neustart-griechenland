/* ===== KI-Chatfenster (Tag 53) =====
   Das Fenster spricht NIE direkt mit Claude, sondern mit der Supabase-Funktion "chat".
   Nur diese Funktion kennt den API-Schlüssel (als Secret in Supabase).
   Hier steht kein Schlüssel – nur die öffentliche Adresse aus supabase-config.js.

   Kostenbremse im Browser: höchstens 500 Zeichen je Frage, nur die letzten 10 Nachrichten.
   (Die Funktion prüft beides noch einmal.)
   Antworten werden immer als Text eingefügt (textContent), nie als HTML.
   Gedächtnis: nur solange die Seite offen ist. Neu laden = neues Gespräch. */
(() => {
 "use strict";
 const KONFIG = window.SUPABASE_KONFIG;
 if (!KONFIG || !KONFIG.url) return;              /* ohne Supabase kein Chat */
 const FUNKTION = KONFIG.url.replace(/\/+$/, "") + "/functions/v1/chat";
 const MAX_ZEICHEN = 500;
 const MAX_NACHRICHTEN = 10;
 const KONTAKT = "info@example.com";
 const SCHNELLFRAGEN = [
  "Was kostet die Begleitung zum Finanzamt?",
  "Welches Paket passt für Rentner?",
  "Kann ich mit einem Menschen sprechen?"
 ];

 /* Link zur Datenschutzerklärung – funktioniert auch in produkte/ (relativ zu dieser Datei) */
 const skript = document.currentScript;
 const datenschutzUrl = skript ? new URL("../datenschutz.html#chatbot", skript.src).href : "datenschutz.html#chatbot";

 const gespraechId = crypto.randomUUID();         /* zufällig, ohne Bezug zur Person */
 let verlauf = [];                                /* {role, content} */
 let frageNr = 0;
 let wartet = false;

 const el = (tag, klasse, text) => {
  const e = document.createElement(tag);
  if (klasse) e.className = klasse;
  if (text != null) e.textContent = text;
  return e;
 };

 /* ---------- Aufbau ---------- */
 const knopf = el("button", "kichat-knopf");
 knopf.type = "button";
 knopf.setAttribute("aria-expanded", "false");
 knopf.setAttribute("aria-controls", "kichat");
 knopf.append(el("span", null, "💬"), el("span", null, " KI-Chat"));
 knopf.firstChild.setAttribute("aria-hidden", "true");

 const fenster = el("section", "kichat");
 fenster.id = "kichat";
 fenster.hidden = true;
 fenster.setAttribute("role", "dialog");
 fenster.setAttribute("aria-labelledby", "kichat-titel");

 const kopf = el("div", "kichat-kopf");
 const titelBox = el("div");
 const titel = el("h2", null, "Neustart-Assistent");
 titel.id = "kichat-titel";
 titelBox.append(titel, el("p", "kichat-unter", "KI-Assistent – kein Mensch"));
 const zu = el("button", "kichat-zu", "×");
 zu.type = "button";
 zu.setAttribute("aria-label", "Chat schließen");
 kopf.append(titelBox, zu);

 /* KI-Hinweis: sichtbar vor der ersten Frage (KI-Verordnung Art. 50) */
 const hinweis = el("p", "kichat-hinweis");
 hinweis.id = "kichat-hinweis";
 const dsLink = el("a", null, "Datenschutz");
 dsLink.href = datenschutzUrl;
 hinweis.append(
  "Sie chatten mit einer KI. Antworten können Fehler enthalten. Bitte geben Sie keine persönlichen Daten ein. " +
  "Zur Qualitätssicherung speichern wir Fragen und Antworten 30 Tage – ohne Namen und ohne IP-Adresse. ",
  dsLink, "."
 );
 fenster.setAttribute("aria-describedby", "kichat-hinweis");

 const liste = el("div", "kichat-verlauf");
 liste.setAttribute("role", "log");
 liste.setAttribute("aria-live", "polite");
 liste.setAttribute("aria-label", "Gesprächsverlauf");

 const schnell = el("div", "kichat-schnell");
 for (const f of SCHNELLFRAGEN) {
  const b = el("button", null, f);
  b.type = "button";
  b.addEventListener("click", () => senden(f));
  schnell.append(b);
 }

 const form = el("form", "kichat-form");
 const label = el("label", "sr-only", "Ihre Frage");
 label.htmlFor = "kichat-eingabe";
 const eingabe = el("textarea");
 eingabe.id = "kichat-eingabe";
 eingabe.rows = 2;
 eingabe.maxLength = MAX_ZEICHEN;
 eingabe.placeholder = "Ihre Frage …";
 eingabe.setAttribute("aria-describedby", "kichat-zaehler");
 const unten = el("div", "kichat-unten");
 const zaehler = el("span", "kichat-zaehler", "0 / " + MAX_ZEICHEN);
 zaehler.id = "kichat-zaehler";
 const sendenKnopf = el("button", "kichat-senden", "Senden");
 sendenKnopf.type = "submit";
 unten.append(zaehler, sendenKnopf);
 form.append(label, eingabe, unten);

 fenster.append(kopf, hinweis, liste, schnell, form);
 document.body.append(knopf, fenster);

 /* Begrüßung (kommt nicht von der KI und geht nicht an sie) */
 blase("bot", "Γεια σας! Ich beantworte Fragen zu unseren Angeboten, Preisen und zum Ablauf. Wobei kann ich helfen?");

 /* ---------- Öffnen und schließen ---------- */
 /* Das Einwilligungs-Banner (oben in der Seite) soll frei bleiben:
    Ist es zu sehen, wird das Fenster nur so hoch, dass es darunter endet. */
 function hoeheAnpassen() {
  if (fenster.hidden) return;
  const banner = document.getElementById("einwilligung");
  let platz = null;
  if (banner && !banner.hidden) {
   const unten = banner.getBoundingClientRect().bottom;
   if (unten > 0) platz = Math.max(280, innerHeight - unten - 24);
  }
  fenster.style.height = platz ? Math.min(platz, 620) + "px" : "";
 }
 addEventListener("scroll", hoeheAnpassen, { passive: true });
 addEventListener("resize", hoeheAnpassen);

 function oeffnen() {
  fenster.hidden = false;
  hoeheAnpassen();
  knopf.hidden = true;
  knopf.setAttribute("aria-expanded", "true");
  eingabe.focus();
 }
 function schliessen() {
  fenster.hidden = true;
  knopf.hidden = false;
  knopf.setAttribute("aria-expanded", "false");
  knopf.focus();
 }
 knopf.addEventListener("click", oeffnen);
 zu.addEventListener("click", schliessen);
 fenster.addEventListener("keydown", e => { if (e.key === "Escape") schliessen(); });

 /* ---------- Eingabe ---------- */
 eingabe.addEventListener("input", () => {
  zaehler.textContent = eingabe.value.length + " / " + MAX_ZEICHEN;
 });
 eingabe.addEventListener("keydown", e => {
  if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
 });
 form.addEventListener("submit", e => {
  e.preventDefault();
  senden(eingabe.value);
 });

 function blase(wer, text) {
  const b = el("p", "kichat-blase kichat-" + wer);
  b.append(el("span", "sr-only", wer === "ich" ? "Sie: " : "Assistent: "), text);
  liste.append(b);
  liste.scrollTop = liste.scrollHeight;
  return b;
 }

 async function senden(roh) {
  const frage = (roh || "").trim().slice(0, MAX_ZEICHEN);
  if (!frage || wartet) return;
  wartet = true;
  sendenKnopf.disabled = true;
  schnell.hidden = true;
  eingabe.value = "";
  zaehler.textContent = "0 / " + MAX_ZEICHEN;
  blase("ich", frage);
  verlauf.push({ role: "user", content: frage });
  frageNr++;
  const tippt = blase("bot", "… schreibt");
  tippt.classList.add("kichat-tippt");

  let antwort = null;
  let meldungText = "Der Chat ist gerade nicht verfügbar. Bitte schreiben Sie uns an " + KONTAKT + ".";
  try {
   const r = await fetch(FUNKTION, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
     gespraech_id: gespraechId,
     frage_nr: frageNr,
     nachrichten: verlauf.slice(-MAX_NACHRICHTEN),
     seite: location.pathname,
     geraet: matchMedia("(max-width: 800px), (pointer: coarse)").matches ? "handy" : "desktop"
    })
   });
   const daten = await r.json().catch(() => ({}));
   if (r.ok && typeof daten.antwort === "string") antwort = daten.antwort;
   else if (daten.fehler === "nicht_eingerichtet") meldungText = "Der Chat ist noch nicht eingerichtet.";
  } catch (_) { /* Netzwerkfehler: Meldung unten */ }

  tippt.remove();
  if (antwort) {
   blase("bot", antwort);
   verlauf.push({ role: "assistant", content: antwort });
  } else {
   blase("fehler", meldungText);
   verlauf.pop();                               /* fehlgeschlagene Frage nicht mitschicken */
   frageNr--;
   if (frageNr === 0) schnell.hidden = false;  /* Schnellfragen wieder anbieten */
  }
  wartet = false;
  sendenKnopf.disabled = false;
  eingabe.focus();
 }
})();
