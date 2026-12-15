/* ===== KI-Chatfenster (Tag 53) =====
   Das Fenster spricht NIE direkt mit Claude, sondern mit der Supabase-Funktion "chat".
   Nur diese Funktion kennt den API-Schlüssel (als Secret in Supabase).
   Hier steht kein Schlüssel – nur die öffentliche Adresse aus supabase-config.js.

   Kostenbremse im Browser: höchstens 500 Zeichen je Frage, nur die letzten 10 Nachrichten.
   (Die Funktion prüft beides noch einmal.)
   Antworten werden immer als Text eingefügt (textContent), nie als HTML.
   Gedächtnis: nur solange die Seite offen ist. Neu laden = neues Gespräch.

   Kontaktformular (Tag 54): Antwortet die Funktion mit aktion "kontaktformular",
   erscheint im Chat ein kleines Formular. Es trägt die Anfrage – wie das Formular
   der Startseite – als Besucher (nur Publishable Key) in die Tabelle "anfragen" ein.
   Name und E-Mail aus dem Formular gehen NIE an die KI. */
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

 /* ---------- Griechische Figuren (eigene Zeichnungen als SVG) ----------
    Je nach Seite begrüßt eine andere Figur. Die Figuren sind nur Schmuck (aria-hidden);
    der Name bleibt „Neustart-Assistent – KI, kein Mensch“.
    Die SVG-Texte stehen fest hier im Code – es kommt nie Text von Besuchern hinein. */
 const HAUT = "#f0c39c", HAAR = "#4a2c1a";
 const FIGUREN = {
  hellenin: {
   gruss: "Γεια σας! Willkommen bei Neustart Ελλάδα. Ich beantworte Fragen zu unseren Angeboten, Preisen und zum Ablauf. Wobei kann ich helfen?",
   svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#cfe6f7"/>
<path d="M10 64c1-12 9-19 22-19s21 7 22 19z" fill="#fff" stroke="#b9c7d6"/>
<path d="M26 47l2 17M32 46v18M38 47l-2 17" stroke="#c9d4e0" stroke-width="1.5"/>
<circle cx="20" cy="50" r="2.3" fill="#e0a526"/><circle cx="44" cy="50" r="2.3" fill="#e0a526"/>
<rect x="28.5" y="36" width="7" height="10" rx="3" fill="#e5b48c"/>
<ellipse cx="32" cy="28" rx="13" ry="14" fill="${HAAR}"/><circle cx="32" cy="12" r="5.5" fill="${HAAR}"/>
<ellipse cx="32" cy="29" rx="9.5" ry="11" fill="${HAUT}"/>
<path d="M22.5 27c1-8 6-11 9.5-11s8.5 3 9.5 11c-3-4-6-6-9.5-6s-6.5 2-9.5 6z" fill="${HAAR}"/>
<path d="M21 24q11-9 22 0" stroke="#4f8a3a" stroke-width="1.4" fill="none"/>
<g fill="#5f9e45"><ellipse cx="23" cy="21.5" rx="2.3" ry="1.1" transform="rotate(-40 23 21.5)"/><ellipse cx="27" cy="18.9" rx="2.3" ry="1.1" transform="rotate(-20 27 18.9)"/><ellipse cx="32" cy="17.9" rx="2.3" ry="1.1"/><ellipse cx="37" cy="18.9" rx="2.3" ry="1.1" transform="rotate(20 37 18.9)"/><ellipse cx="41" cy="21.5" rx="2.3" ry="1.1" transform="rotate(40 41 21.5)"/></g>
<circle cx="28.3" cy="29" r="1.3" fill="#2b1a10"/><circle cx="35.7" cy="29" r="1.3" fill="#2b1a10"/>
<path d="M29 34q3 2.6 6 0" stroke="#a0523a" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`
  },
  evzone: {
   gruss: "Γεια σας! Hier geht es um die Wege zu den Ämtern. Fragen Sie mich, was die Begleitung kostet und wie sie abläuft.",
   svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#dbe9f5"/>
<path d="M8 64c1-12 10-18 24-18s23 6 24 18z" fill="#fff" stroke="#b9c7d6"/>
<path d="M23 47h18l-3 17H26z" fill="#1f3a68"/><path d="M25 49q7 4 14 0" stroke="#e0a526" stroke-width="1.3" fill="none"/>
<rect x="28.5" y="36" width="7" height="10" rx="3" fill="#e5b48c"/>
<ellipse cx="32" cy="30" rx="9.5" ry="11" fill="${HAUT}"/>
<path d="M22.5 27q0-5 3-7l-1 8zM41.5 27q0-5-3-7l1 8z" fill="${HAAR}"/>
<path d="M21.5 24c0-8 5-12 11-12s9.5 4 10 9c-7-2-14-1-21 3z" fill="#c62828"/>
<path d="M41 14c5 2 7 7 7 13" stroke="#151515" stroke-width="2.4" fill="none"/>
<path d="M45.5 26h5l-1 13h-3z" fill="#151515"/>
<circle cx="28.3" cy="29" r="1.3" fill="#2b1a10"/><circle cx="35.7" cy="29" r="1.3" fill="#2b1a10"/>
<path d="M27.3 34.5q2.3-2 4.7 0q2.4-2 4.7 0" stroke="#2b1a10" stroke-width="1.9" fill="none" stroke-linecap="round"/></svg>`
  },
  eule: {
   gruss: "Γεια σας! Die Eule steht in Griechenland für Weisheit. Fragen Sie mich zur Sprachhilfe, zum Erstgespräch und zu allen Angeboten.",
   svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#dfe9d3"/>
<path d="M19 18l3 9 4-5zM45 18l-3 9-4-5z" fill="#6f5c48"/>
<ellipse cx="32" cy="38" rx="16" ry="19" fill="#8a7560"/>
<ellipse cx="32" cy="45" rx="10" ry="11" fill="#cdbb9f"/>
<path d="M27 41l2 2 2-2M33 41l2 2 2-2M30 47l2 2 2-2" stroke="#8a7560" stroke-width="1.2" fill="none"/>
<circle cx="25" cy="31" r="6.5" fill="#f3f0e6"/><circle cx="39" cy="31" r="6.5" fill="#f3f0e6"/>
<circle cx="25" cy="31" r="4" fill="#f2c230"/><circle cx="39" cy="31" r="4" fill="#f2c230"/>
<circle cx="25" cy="31" r="2.2" fill="#151515"/><circle cx="39" cy="31" r="2.2" fill="#151515"/>
<circle cx="25.8" cy="30.2" r=".8" fill="#fff"/><circle cx="39.8" cy="30.2" r=".8" fill="#fff"/>
<path d="M30 35h4l-2 4z" fill="#e08a1e"/>
<path d="M10 58q22-6 44 0" stroke="#5b4a2f" stroke-width="2.2" fill="none"/>
<g fill="#5f9e45"><ellipse cx="17" cy="54.5" rx="3" ry="1.3" transform="rotate(-25 17 54.5)"/><ellipse cx="47" cy="54.5" rx="3" ry="1.3" transform="rotate(25 47 54.5)"/></g>
<circle cx="22" cy="57.5" r="1.6" fill="#3d4f2a"/><circle cx="42" cy="57.5" r="1.6" fill="#3d4f2a"/>
<path d="M27 55v3M30 55v3M34 55v3M37 55v3" stroke="#e08a1e" stroke-width="1.6" stroke-linecap="round"/></svg>`
  },
  saeule: {
   gruss: "Γεια σας! Ein gutes Fundament für den Neustart: Fragen Sie mich zu den Startpaketen, zu Preisen und zum Ablauf.",
   svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#cfe6f7"/>
<circle cx="50" cy="14" r="6" fill="#f2c230"/>
<rect y="49" width="64" height="15" fill="#1f6fb5"/><path d="M4 54q4-2 8 0t8 0M40 57q4-2 8 0t8 0" stroke="#cfe6f7" stroke-width="1.2" fill="none"/>
<rect x="17" y="13" width="30" height="3.5" rx="1" fill="#f4efe4" stroke="#b9ab90"/>
<rect x="20" y="16.5" width="24" height="4" fill="#f4efe4" stroke="#b9ab90"/>
<circle cx="20.5" cy="20" r="3.6" fill="#f4efe4" stroke="#b9ab90"/><circle cx="43.5" cy="20" r="3.6" fill="#f4efe4" stroke="#b9ab90"/>
<circle cx="20.5" cy="20" r="1.3" fill="#b9ab90"/><circle cx="43.5" cy="20" r="1.3" fill="#b9ab90"/>
<rect x="25" y="21" width="14" height="30" fill="#f4efe4" stroke="#b9ab90"/>
<path d="M28.5 22v28M32 22v28M35.5 22v28" stroke="#d8cdb6" stroke-width="1.2"/>
<rect x="22" y="51" width="20" height="3.5" fill="#f4efe4" stroke="#b9ab90"/>
<rect x="19" y="54.5" width="26" height="3.5" fill="#f4efe4" stroke="#b9ab90"/></svg>`
  }
 };
 /* Große, bewegte Figuren für den Chat-Knopf. Die Teile mit class="ani-…" bewegt das CSS
    (chat-widget.css): winken, blinzeln, Bein heben, Quaste schwingen, Kopf drehen … */
 const LAUREL = `<path d="M47.5 40q12.5-10 25 0" stroke="#4f8a3a" stroke-width="1.5" fill="none"/>
<g fill="#5f9e45"><ellipse cx="49.5" cy="37.5" rx="2.6" ry="1.2" transform="rotate(-40 49.5 37.5)"/><ellipse cx="54" cy="34.6" rx="2.6" ry="1.2" transform="rotate(-20 54 34.6)"/><ellipse cx="60" cy="33.5" rx="2.6" ry="1.2"/><ellipse cx="66" cy="34.6" rx="2.6" ry="1.2" transform="rotate(20 66 34.6)"/><ellipse cx="70.5" cy="37.5" rx="2.6" ry="1.2" transform="rotate(40 70.5 37.5)"/></g>`;
 FIGUREN.hellenin.sprech = "Γεια σας! Fragen Sie mich!";
 FIGUREN.hellenin.voll = `<svg viewBox="0 0 120 160"><ellipse cx="60" cy="154" rx="30" ry="4" fill="#0b234033"/>
<g class="ani-wippen">
<path d="M50 146h8v6h-9zM62 146h8l1 6h-9z" fill="#8a5a2b"/>
<path d="M44 72q16-7 32 0l10 74q-26 7-52 0z" fill="#fff" stroke="#b9c7d6" stroke-width="1.5"/>
<path d="M52 80l-4 64M60 78v68M68 80l4 64" stroke="#d3dce6" stroke-width="1.5"/>
<path d="M36 142q24 6 48 0" stroke="#1f6fb5" stroke-width="3" fill="none"/>
<rect x="45" y="94" width="30" height="4" rx="2" fill="#e0a526"/>
<path d="M45 74q-8 18-5 36" stroke="${HAUT}" stroke-width="6" stroke-linecap="round" fill="none"/>
<g class="ani-winken"><path d="M75 74q12-8 15-26" stroke="${HAUT}" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="90" cy="45" r="4.5" fill="${HAUT}"/></g>
<circle cx="46" cy="73" r="2.6" fill="#e0a526"/><circle cx="74" cy="73" r="2.6" fill="#e0a526"/>
<rect x="56" y="56" width="8" height="14" rx="3" fill="#e5b48c"/>
<ellipse cx="60" cy="44" rx="15" ry="16" fill="${HAAR}"/><circle cx="60" cy="26" r="6.5" fill="${HAAR}"/>
<ellipse cx="60" cy="46" rx="11" ry="12.5" fill="${HAUT}"/>
<path d="M49 43c1-9 7-12 11-12s10 3 11 12c-3.5-4.5-7-7-11-7s-7.5 2.5-11 7z" fill="${HAAR}"/>
${LAUREL}
<g class="ani-blinzeln"><circle cx="55.5" cy="46" r="1.6" fill="#2b1a10"/><circle cx="64.5" cy="46" r="1.6" fill="#2b1a10"/></g>
<circle cx="52.5" cy="50.5" r="2" fill="#e88" opacity=".45"/><circle cx="67.5" cy="50.5" r="2" fill="#e88" opacity=".45"/>
<path d="M56 52q4 3.2 8 0" stroke="#a0523a" stroke-width="1.5" fill="none" stroke-linecap="round"/>
</g></svg>`;
 FIGUREN.evzone.sprech = "Ich zeige Ihnen den Weg zum Amt!";
 FIGUREN.evzone.voll = `<svg viewBox="0 0 120 160"><ellipse cx="60" cy="154" rx="30" ry="4" fill="#0b234033"/>
<rect x="50.5" y="110" width="7" height="35" rx="3" fill="#fff" stroke="#b9c7d6"/><rect x="50" y="121" width="8" height="2.5" fill="#151515"/>
<path d="M47 144h11v5H43q0-4 4-5z" fill="#c62828"/><circle cx="43" cy="147" r="3.2" fill="#151515"/>
<g class="ani-bein"><rect x="62.5" y="108" width="7" height="37" rx="3" fill="#fff" stroke="#b9c7d6"/><rect x="62" y="121" width="8" height="2.5" fill="#151515"/>
<path d="M59 144h11v5H55q0-4 4-5z" fill="#c62828"/><circle cx="55" cy="147" r="3.2" fill="#151515"/></g>
<path d="M44 88h32l8 26q-24 6-48 0z" fill="#fff" stroke="#b9c7d6" stroke-width="1.5"/>
<path d="M48 90l-4 24M54 90l-2 26M60 90v26M66 90l2 26M72 90l4 24" stroke="#d3dce6" stroke-width="1.3"/>
<path d="M45 66q-10 10-9 28M75 66q10 10 9 28" stroke="#b9c7d6" stroke-width="10.5" stroke-linecap="round" fill="none"/>
<path d="M45 66q-10 10-9 28M75 66q10 10 9 28" stroke="#fff" stroke-width="8.5" stroke-linecap="round" fill="none"/>
<circle cx="36" cy="97" r="3.8" fill="${HAUT}"/><circle cx="84" cy="97" r="3.8" fill="${HAUT}"/>
<path d="M45 64q15-6 30 0l1 24H44z" fill="#fff" stroke="#b9c7d6" stroke-width="1.5"/>
<path d="M47 64q13-4 26 0l-2 24H49z" fill="#1f3a68"/><path d="M50 67q10 8 20 0M51 74q9 6 18 0" stroke="#e0a526" stroke-width="1.4" fill="none"/>
<rect x="44" y="85" width="32" height="4" rx="1" fill="#c62828"/>
<rect x="56" y="50" width="8" height="14" rx="3" fill="#e5b48c"/>
<ellipse cx="60" cy="40" rx="11" ry="12.5" fill="${HAUT}"/>
<path d="M49.3 37q0-5 3-7l-1 9zM70.7 37q0-5-3-7l1 9z" fill="${HAAR}"/>
<path d="M48.5 34c0-10 6-14 12.5-14s11 4.5 11.5 10.5c-8-2-16-1-24 3.5z" fill="#c62828"/>
<g class="ani-quaste"><path d="M71 22c6 2 9 8 9 16" stroke="#151515" stroke-width="2.6" fill="none"/><path d="M77 37h6l-1.2 16h-3.6z" fill="#151515"/></g>
<g class="ani-blinzeln"><circle cx="55.5" cy="39" r="1.6" fill="#2b1a10"/><circle cx="64.5" cy="39" r="1.6" fill="#2b1a10"/></g>
<path d="M54 45.5q3-2.5 6 0q3-2.5 6 0" stroke="#2b1a10" stroke-width="2.2" fill="none" stroke-linecap="round"/>
</svg>`;
 FIGUREN.eule.sprech = "Uhu! Fragen Sie ruhig!";
 FIGUREN.eule.voll = `<svg viewBox="0 0 120 160"><ellipse cx="60" cy="154" rx="30" ry="4" fill="#0b234033"/>
<path d="M12 138q48-10 96 0" stroke="#5b4a2f" stroke-width="5" fill="none" stroke-linecap="round"/>
<g fill="#5f9e45"><ellipse cx="20" cy="131" rx="6" ry="2.4" transform="rotate(-25 20 131)"/><ellipse cx="100" cy="131" rx="6" ry="2.4" transform="rotate(25 100 131)"/><ellipse cx="90" cy="140" rx="5" ry="2" transform="rotate(-20 90 140)"/></g>
<circle cx="28" cy="139" r="3" fill="#3d4f2a"/><circle cx="94" cy="134" r="3" fill="#3d4f2a"/>
<g class="ani-wippen">
<g class="ani-fluegel-l"><path d="M40 80q-16 20-8 46q9-6 13-20z" fill="#6f5c48"/></g>
<g class="ani-fluegel-r"><path d="M80 80q16 20 8 46q-9-6-13-20z" fill="#6f5c48"/></g>
<ellipse cx="60" cy="102" rx="24" ry="30" fill="#8a7560"/>
<ellipse cx="60" cy="110" rx="15" ry="18" fill="#cdbb9f"/>
<path d="M53 102l3 3 3-3M61 102l3 3 3-3M57 111l3 3 3-3M53 119l3 3 3-3M61 119l3 3 3-3" stroke="#8a7560" stroke-width="1.4" fill="none"/>
<path d="M52 129v6M56 129v6M64 129v6M68 129v6" stroke="#e08a1e" stroke-width="2.6" stroke-linecap="round"/>
<g class="ani-kopf">
<path d="M42 52l2-15 9 9zM78 52l-2-15-9 9z" fill="#6f5c48"/>
<ellipse cx="60" cy="62" rx="22" ry="19" fill="#8a7560"/>
<circle cx="51" cy="62" r="10" fill="#e8dcc4"/><circle cx="69" cy="62" r="10" fill="#e8dcc4"/>
<g class="ani-blinzeln"><circle cx="51" cy="62" r="6.5" fill="#f2c230"/><circle cx="69" cy="62" r="6.5" fill="#f2c230"/>
<circle cx="51" cy="62" r="3.3" fill="#151515"/><circle cx="69" cy="62" r="3.3" fill="#151515"/>
<circle cx="52.2" cy="60.8" r="1.1" fill="#fff"/><circle cx="70.2" cy="60.8" r="1.1" fill="#fff"/></g>
<path d="M57 68h6l-3 6z" fill="#e08a1e"/>
</g></g></svg>`;
 FIGUREN.saeule.sprech = "Ich bin Ihr Fundament!";
 FIGUREN.saeule.voll = `<svg viewBox="0 0 120 160">
<g class="ani-sonne"><circle cx="100" cy="20" r="8" fill="#f2c230"/><path d="M100 4v5M100 31v5M84 20h5M111 20h5M89 9l3 3M108 28l3 3M89 31l3-3M108 12l3-3" stroke="#f2c230" stroke-width="2.4" stroke-linecap="round"/></g>
<g class="ani-moewe"><path d="M6 22q4-4 8 0q4-4 8 0" stroke="#40566e" stroke-width="2" fill="none" stroke-linecap="round"/></g>
<g class="ani-welle"><path d="M6 150q5-4 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0" stroke="#1f6fb5" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M12 156q5-3 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0" stroke="#7fb3e0" stroke-width="2" fill="none" stroke-linecap="round"/></g>
<g class="ani-schaukeln">
<path d="M42 94q-10 6-12 16" stroke="#d8cdb6" stroke-width="5" stroke-linecap="round" fill="none"/>
<g class="ani-winken"><path d="M78 92q12-6 14-20" stroke="#d8cdb6" stroke-width="5" stroke-linecap="round" fill="none"/><circle cx="92" cy="69" r="4" fill="#f4efe4" stroke="#b9ab90"/></g>
<rect x="30" y="134" width="60" height="9" rx="1" fill="#f4efe4" stroke="#b9ab90"/>
<rect x="36" y="127" width="48" height="7" fill="#f4efe4" stroke="#b9ab90"/>
<rect x="42" y="48" width="36" height="79" fill="#f4efe4" stroke="#b9ab90"/>
<path d="M47.5 50v75M72.5 50v75" stroke="#d8cdb6" stroke-width="1.6"/>
<rect x="38" y="42" width="44" height="7" fill="#f4efe4" stroke="#b9ab90"/>
<rect x="32" y="35" width="56" height="7" rx="2" fill="#f4efe4" stroke="#b9ab90"/>
<circle cx="37" cy="47" r="7" fill="#f4efe4" stroke="#b9ab90"/><circle cx="83" cy="47" r="7" fill="#f4efe4" stroke="#b9ab90"/>
<circle cx="37" cy="47" r="3" fill="none" stroke="#b9ab90"/><circle cx="83" cy="47" r="3" fill="none" stroke="#b9ab90"/>
<g class="ani-blinzeln"><ellipse cx="53" cy="70" rx="2.3" ry="3.2" fill="#3a3020"/><ellipse cx="67" cy="70" rx="2.3" ry="3.2" fill="#3a3020"/></g>
<circle cx="49" cy="77" r="2.6" fill="#e88" opacity=".4"/><circle cx="71" cy="77" r="2.6" fill="#e88" opacity=".4"/>
<path d="M53 79q7 6 14 0" stroke="#7a6a50" stroke-width="2" fill="none" stroke-linecap="round"/>
</g></svg>`;

 const SEITE = (location.pathname.split("/").pop() || "index.html").replace(".html", "");
 const FIGUR_JE_SEITE = {
  "begleitung-steuernummer-afm": "evzone", "begleitung-amka-kep": "evzone",
  "anmeldung-eu-buerger": "evzone", "notfall-telefon": "evzone",
  "sprachhilfe-3-monate": "eule", "persoenliches-erstgespraech": "eule",
  "rentner-startpaket": "saeule", "selbstaendigen-startpaket": "saeule", "warenkorb": "saeule"
 };
 const FIGUR = FIGUREN[FIGUR_JE_SEITE[SEITE] || "hellenin"];
 const figur = () => {
  const f = document.createElement("span");
  f.className = "kichat-figur";
  f.setAttribute("aria-hidden", "true");
  f.innerHTML = FIGUR.svg;
  return f;
 };

 /* Link zur Datenschutzerklärung – funktioniert auch in produkte/ (relativ zu dieser Datei) */
 const skript = document.currentScript;
 const datenschutzUrl = skript ? new URL("../datenschutz.html#chatbot", skript.src).href : "datenschutz.html#chatbot";
 const datenschutzKontaktUrl = datenschutzUrl.replace("#chatbot", "#kontaktformular");
 const ZIELGRUPPEN = ["Auswanderer", "Rentner/in", "Selbständig"]; /* wie in der Tabelle anfragen */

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
 const maskottchen = el("span", "kichat-maskottchen");
 maskottchen.setAttribute("aria-hidden", "true");
 maskottchen.innerHTML = FIGUR.voll;               /* fester Text aus diesem Code */
 const sprech = el("span", "kichat-sprech", FIGUR.sprech);
 sprech.setAttribute("aria-hidden", "true");
 knopf.append(sprech, maskottchen, el("span", "kichat-schild", "KI-Chat"));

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
 const kopfLinks = el("div", "kichat-kopf-links");
 kopfLinks.append(figur(), titelBox);
 kopf.append(kopfLinks, zu);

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

 /* ---------- Spracheingabe (Tag 57) ----------
    Der Mikrofon-Knopf nutzt die Spracherkennung DES BROWSERS (Web Speech API):
    kostenlos, kein Schlüssel, keine Bibliothek, unsere Seite bekommt nie Audio.
    1. Kann der Browser Deutsch auf dem Gerät erkennen (processLocally), bleibt das Audio dort.
    2. Sonst schickt der Browser das Audio an seinen Anbieter (z. B. Google). Dann fragen wir
       VORHER im Chat. Die Wahl steht nur im Arbeitsspeicher (neu laden = neu fragen).
    Der erkannte Text kommt ins Eingabefeld und wird NICHT automatisch gesendet.
    Ohne Spracherkennung (z. B. Firefox) oder ohne https gibt es keinen Knopf. */
 const Erkennung = window.SpeechRecognition || window.webkitSpeechRecognition;
 const sprachHinweis = el("div", "kichat-sprachhinweis");
 sprachHinweis.hidden = true;
 let spracheStoppen = () => {};                   /* wird unten ersetzt, wenn es Spracheingabe gibt */

 if (Erkennung && window.isSecureContext) {
  const mikro = el("button", "kichat-mikro");
  mikro.type = "button";
  const mikroIcon = el("span", null, "🎤");
  mikroIcon.setAttribute("aria-hidden", "true");
  const mikroText = el("span", null, "Sprechen");
  mikro.append(mikroIcon, mikroText);
  mikro.setAttribute("aria-label", "Frage einsprechen");
  mikro.setAttribute("aria-pressed", "false");
  unten.insertBefore(mikro, sendenKnopf);

  /* Hinweis mit Wahl, bevor Audio an den Browser-Anbieter gehen würde */
  const shText = el("p", null,
   "Ihr Browser kann Sprache hier nicht auf Ihrem Gerät erkennen. Zum Einsprechen schickt er Ihre Aufnahme " +
   "an seinen Anbieter (z. B. Google, Microsoft oder Apple), oft in die USA. Wir bekommen nur den Text. ");
  shText.id = "kichat-sprachhinweis-text";
  const shLink = el("a", null, "Mehr dazu");
  shLink.href = datenschutzUrl.replace("#chatbot", "#spracheingabe");
  shText.append(shLink, ".");
  const shKnoepfe = el("div", "kichat-sprachwahl");
  const shJa = el("button", null, "Ja, einsprechen");
  const shNein = el("button", null, "Nein, lieber tippen");
  shJa.type = shNein.type = "button";
  shKnoepfe.append(shJa, shNein);
  sprachHinweis.setAttribute("role", "group");
  sprachHinweis.setAttribute("aria-labelledby", "kichat-sprachhinweis-text");
  sprachHinweis.append(shText, shKnoepfe);

  let aufGeraet = null;      /* null = noch nicht geprüft */
  let anbieterErlaubt = false;
  let erkennung = null;      /* laufende Aufnahme */

  /* Kann der Browser Deutsch auf dem Gerät erkennen? (neuere Chrome-Versionen) */
  async function geraetPruefen() {
   if (aufGeraet !== null) return aufGeraet;
   aufGeraet = false;
   try {
    if (typeof Erkennung.available === "function") {
     const stand = await Erkennung.available({ langs: ["de-DE"], processLocally: true });
     aufGeraet = stand === "available";
    }
   } catch (_) { /* unbekannt = nicht auf dem Gerät */ }
   return aufGeraet;
  }

  function knopfZustand(hoert) {
   mikro.classList.toggle("kichat-hoert", hoert);
   mikro.setAttribute("aria-pressed", hoert ? "true" : "false");
   mikro.setAttribute("aria-label", hoert ? "Aufnahme beenden" : "Frage einsprechen");
   mikroText.textContent = hoert ? "Hört zu …" : "Sprechen";
  }

  const FEHLER = {
   "not-allowed": "Das Mikrofon ist gesperrt. Sie können es in den Einstellungen Ihres Browsers erlauben – oder einfach tippen.",
   "service-not-allowed": "Die Spracherkennung ist in Ihrem Browser ausgeschaltet. Bitte tippen Sie Ihre Frage.",
   "audio-capture": "Es wurde kein Mikrofon gefunden. Bitte tippen Sie Ihre Frage.",
   "no-speech": "Ich habe nichts gehört. Bitte drücken Sie noch einmal auf „Sprechen“.",
   "network": "Die Spracherkennung braucht gerade eine Internetverbindung. Bitte tippen Sie Ihre Frage.",
   "language-not-supported": "Ihr Browser kann hier kein Deutsch erkennen. Bitte tippen Sie Ihre Frage."
  };

  function starten(lokal) {
   stimmeStoppen();                              /* der Bot soll nicht ins Mikrofon sprechen */
   const vorher = eingabe.value.trim();          /* schon Getipptes bleibt stehen */
   const r = new Erkennung();
   r.lang = "de-DE";
   r.interimResults = true;                      /* Text erscheint schon beim Sprechen */
   r.continuous = false;                         /* hört nach einer Pause von selbst auf */
   if (lokal) r.processLocally = true;
   r.onstart = () => knopfZustand(true);
   r.onresult = e => {
    let text = "";
    for (const ergebnis of e.results) text += ergebnis[0].transcript;
    eingabe.value = ((vorher ? vorher + " " : "") + text.trim()).slice(0, MAX_ZEICHEN);
    eingabe.dispatchEvent(new Event("input"));  /* Zähler aktualisieren */
   };
   r.onerror = e => {
    if (FEHLER[e.error]) blase("fehler", FEHLER[e.error]);
   };
   r.onend = () => {
    erkennung = null;
    knopfZustand(false);
    if (!fenster.hidden) {
     eingabe.focus();
     eingabe.setSelectionRange(eingabe.value.length, eingabe.value.length);
    }
   };
   erkennung = r;
   try { r.start(); }
   catch (_) { erkennung = null; knopfZustand(false); blase("fehler", "Die Aufnahme konnte nicht starten. Bitte tippen Sie Ihre Frage."); }
  }

  spracheStoppen = () => { if (erkennung) erkennung.abort(); };

  mikro.addEventListener("click", async () => {
   if (erkennung) { erkennung.stop(); return; }  /* zweiter Klick beendet die Aufnahme */
   sprachHinweis.hidden = true;
   if (await geraetPruefen()) starten(true);
   else if (anbieterErlaubt) starten(false);
   else {                                        /* Hinweis als Nachricht unten im Verlauf (der scrollt) */
    liste.append(sprachHinweis);
    sprachHinweis.hidden = false;
    liste.scrollTop = liste.scrollHeight;
    shJa.focus();
   }
  });
  shJa.addEventListener("click", () => {
   anbieterErlaubt = true;
   sprachHinweis.hidden = true;
   mikro.focus();
   starten(false);
  });
  shNein.addEventListener("click", () => {
   sprachHinweis.hidden = true;
   eingabe.focus();
  });
 }

 /* ---------- Die Bots sprechen: Antworten vorlesen (Tag 57) ----------
    Schalter 🔊 im Kopf des Chats, am Anfang AUS. Eingeschaltet liest die Figur jede neue
    Antwort vor. Wie der Vorlese-Knopf der Seite: speechSynthesis des Browsers und NUR
    Stimmen, die auf dem Gerät installiert sind (localService) – kein Text an fremde Server.
    Ohne deutsche Gerätestimme bleibt der Schalter versteckt.
    Jede Figur hat ihre eigene Stimmlage (pitch = Tonhöhe, rate = Tempo). */
 const STIMMLAGE = {
  hellenin: { pitch: 1.15, rate: 1,    mann: false }, /* hell und freundlich */
  evzone:   { pitch: 0.9,  rate: 1.05, mann: true },  /* zackig wie die Ehrengarde */
  eule:     { pitch: 1.0,  rate: 0.9,  mann: false }, /* ruhig und bedächtig */
  saeule:   { pitch: 0.75, rate: 0.95, mann: true }   /* tief und standfest */
 };
 /* Männerstimmen erkennen wir am Namen (Windows, Android, Apple); sonst nimmt jede Figur die erste deutsche Stimme */
 const MAENNLICH = /stefan|conrad|killian|markus|yannick|jonas|florian|ralf|bernd|martin|male/i;
 /* Ohne griechische Gerätestimme spricht die deutsche Stimme die Umschrift */
 const UMSCHRIFT = [[/Γεια σας/g, "Jassas"], [/Ελλάδα/g, "Ellada"], [/Καλημέρα/g, "Kalimera"], [/Ευχαριστώ/g, "Efcharisto"]];
 const stimmlage = STIMMLAGE[FIGUR_JE_SEITE[SEITE] || "hellenin"];
 let stimmeStoppen = () => {};
 let vorlesen = () => {};

 if ("speechSynthesis" in window && "SpeechSynthesisUtterance" in window) {
  const ton = el("button", "kichat-ton");
  ton.type = "button";
  ton.hidden = true;
  ton.setAttribute("aria-pressed", "false");
  ton.setAttribute("aria-label", "Antworten vorlesen");
  ton.title = "Antworten vorlesen";
  const tonIcon = el("span", null, "🔈");
  tonIcon.setAttribute("aria-hidden", "true");
  ton.append(tonIcon);
  kopf.insertBefore(ton, zu);

  let stimmen = { de: null, el: null };
  const stimmenSuchen = () => {
   const lokal = speechSynthesis.getVoices().filter(v => v.localService);
   const alle = l => lokal.filter(v => v.lang && v.lang.toLowerCase().startsWith(l));
   const deutsch = alle("de");
   const passend = deutsch.find(v => MAENNLICH.test(v.name) === stimmlage.mann);
   stimmen = { de: passend || deutsch[0] || null, el: alle("el")[0] || null };
   ton.hidden = !stimmen.de;
  };
  stimmenSuchen();
  speechSynthesis.addEventListener("voiceschanged", stimmenSuchen); /* Stimmen laden oft erst später */

  let an = false;

  /* Begrüßung mit der ECHTEN Stimme der Inhaberin: eigene Aufnahme je Figur in audio/
     (gruss-hellenin.m4a, gruss-evzone.m4a, gruss-eule.m4a, gruss-saeule.m4a).
     Fehlt die Datei oder geht Abspielen nicht, liest die Gerätestimme vor. */
  const grussUrl = new URL("../audio/gruss-" + (FIGUR_JE_SEITE[SEITE] || "hellenin") + ".m4a",
   skript ? skript.src : location.href).href;
  let grussTon = null;
  const grussAbspielen = () => {
   grussTon = grussTon || new Audio(grussUrl);
   grussTon.currentTime = 0;
   grussTon.play().catch(() => vorlesen(FIGUR.gruss));
  };

  stimmeStoppen = () => {
   speechSynthesis.cancel();
   if (grussTon) grussTon.pause();
  };

  /* Griechische Wörter (z. B. „Γεια σας!“) mit griechischer Stimme, wenn es eine gibt */
  const GRIECHISCH = /([Ͱ-Ͽἀ-῿][Ͱ-Ͽἀ-῿\s!?.,]*)/;
  vorlesen = text => {
   if (!an || !stimmen.de) return;
   stimmeStoppen();
   if (!stimmen.el) for (const [gr, de] of UMSCHRIFT) text = text.replace(gr, de);
   for (const teil of text.split(GRIECHISCH)) {
    if (!teil.trim()) continue;
    const griechisch = GRIECHISCH.test(teil) && stimmen.el;
    const u = new SpeechSynthesisUtterance(teil);
    u.voice = griechisch ? stimmen.el : stimmen.de;
    u.lang = u.voice.lang;
    u.pitch = stimmlage.pitch;
    u.rate = stimmlage.rate;
    speechSynthesis.speak(u);
   }
  };

  ton.addEventListener("click", () => {
   an = !an;
   ton.setAttribute("aria-pressed", an ? "true" : "false");
   ton.classList.toggle("kichat-ton-an", an);
   tonIcon.textContent = an ? "🔊" : "🔈";
   if (an) {                                    /* zur Probe gleich die letzte Antwort vorlesen */
    const letzte = [...liste.querySelectorAll(".kichat-zeile:not(.kichat-tippt) .kichat-bot")].pop();
    if (!letzte) return;
    const text = letzte.lastChild.textContent;
    if (text === FIGUR.gruss) grussAbspielen();  /* Begrüßung: eigene Aufnahme */
    else vorlesen(text);
   } else stimmeStoppen();
  });
 }

 fenster.append(kopf, hinweis, liste, schnell, form);
 document.body.append(knopf, fenster);

 /* Begrüßung (kommt nicht von der KI und geht nicht an sie) */
 blase("bot", FIGUR.gruss);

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
  spracheStoppen();
  stimmeStoppen();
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
  let teil = b;
  if (wer === "bot") {                          /* Antworten mit kleiner Figur daneben */
   teil = el("div", "kichat-zeile");
   teil.append(figur(), b);
  }
  liste.append(teil);
  liste.scrollTop = liste.scrollHeight;
  return teil;
 }

 async function senden(roh) {
  const frage = (roh || "").trim().slice(0, MAX_ZEICHEN);
  if (!frage || wartet) return;
  spracheStoppen();                              /* läuft noch eine Aufnahme, beenden */
  stimmeStoppen();                               /* liest der Bot noch vor, aufhören */
  wartet = true;
  sendenKnopf.disabled = true;
  schnell.hidden = true;
  eingabe.value = "";
  zaehler.textContent = "0 / " + MAX_ZEICHEN;
  blase("ich", frage);
  verlauf.push({ role: "user", content: frage });
  frageNr++;
  fenster.classList.add("kichat-denkt");          /* Figur im Kopf hüpft, solange der Bot schreibt */
  const tippt = blase("bot", "… schreibt");
  tippt.classList.add("kichat-tippt");

  let antwort = null;
  let aktion = "keine";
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
   if (r.ok && typeof daten.antwort === "string") {
    antwort = daten.antwort;
    if (daten.aktion === "kontaktformular") aktion = "kontaktformular"; /* nur dieser eine Wert zählt */
   }
   else if (daten.fehler === "nicht_eingerichtet") meldungText = "Der Chat ist noch nicht eingerichtet.";
  } catch (_) { /* Netzwerkfehler: Meldung unten */ }

  tippt.remove();
  fenster.classList.remove("kichat-denkt");
  if (antwort) {
   blase("bot", antwort);
   vorlesen(antwort);                           /* nur wenn 🔊 eingeschaltet ist */
   verlauf.push({ role: "assistant", content: antwort });
   if (aktion === "kontaktformular") kontaktformularZeigen(frage);
  } else {
   blase("fehler", meldungText);
   verlauf.pop();                               /* fehlgeschlagene Frage nicht mitschicken */
   frageNr--;
   if (frageNr === 0) schnell.hidden = false;  /* Schnellfragen wieder anbieten */
  }
  wartet = false;
  sendenKnopf.disabled = false;
  if (!offenesFormular) eingabe.focus();
 }

 /* ---------- Kontaktformular im Chat (Tag 54) ---------- */
 let offenesFormular = null;   /* höchstens ein Formular gleichzeitig */
 let formularNr = 0;

 function feld(beschriftung, steuer) {
  const nr = "kichat-k" + formularNr + "-" + steuer.name;
  steuer.id = nr;
  const l = el("label", null, beschriftung);
  l.htmlFor = nr;
  const box = el("div", "kichat-feld");
  box.append(l, steuer);
  return box;
 }

 function kontaktformularZeigen(letzteFrage) {
  if (offenesFormular) {                         /* schon offen: nur hinspringen */
   offenesFormular.querySelector("input").focus();
   return;
  }
  formularNr++;
  const kf = el("form", "kichat-kontakt");
  kf.setAttribute("aria-label", "Kontaktformular");

  const name = el("input");
  Object.assign(name, { name: "name", type: "text", required: true, maxLength: 100, autocomplete: "name" });
  const mail = el("input");
  Object.assign(mail, { name: "email", type: "email", required: true, maxLength: 200, autocomplete: "email" });
  const wer = el("select");
  Object.assign(wer, { name: "zielgruppe", required: true });
  const leer = el("option", null, "Bitte wählen");
  leer.value = "";
  wer.append(leer, ...ZIELGRUPPEN.map(z => { const o = el("option", null, z); o.value = z; return o; }));
  const text = el("textarea");
  Object.assign(text, { name: "nachricht", rows: 3, maxLength: 2000 });
  text.value = (letzteFrage || "").slice(0, 2000);   /* Vorschlag – kann geändert werden */

  const hinweis = el("p", "kichat-kontakt-hinweis");
  const ds = el("a", null, "Datenschutz");
  ds.href = datenschutzKontaktUrl;
  hinweis.append("Ein Kollege aus unserem Team antwortet per E-Mail. Wir nutzen Ihre Angaben nur dafür und löschen sie spätestens nach 90 Tagen. Ihre Angaben gehen nicht an die KI. Demo-Seite: bitte nur erfundene Daten. ", ds, ".");

  const meldung = el("p", "kichat-kontakt-meldung");
  meldung.setAttribute("role", "status");
  const senden = el("button", "kichat-senden", "Anfrage senden");
  senden.type = "submit";
  const abbrechen = el("button", "kichat-abbrechen", "Abbrechen");
  abbrechen.type = "button";
  const knoepfe = el("div", "kichat-unten");
  knoepfe.append(abbrechen, senden);

  kf.append(
   el("p", "kichat-kontakt-titel", "Kontakt zu einem Menschen"),
   feld("Name", name), feld("E-Mail", mail), feld("Ich bin …", wer), feld("Ihr Anliegen (freiwillig)", text),
   hinweis, meldung, knoepfe
  );
  liste.append(kf);
  offenesFormular = kf;
  form.hidden = true;                            /* mehr Platz: Frage-Feld solange ausblenden */
  liste.scrollTop = liste.scrollHeight;
  name.focus();

  const schliessenFormular = () => { kf.remove(); offenesFormular = null; form.hidden = false; eingabe.focus(); };
  abbrechen.addEventListener("click", () => {
   schliessenFormular();
   blase("bot", "Kein Problem. Sie erreichen uns jederzeit unter " + KONTAKT + ".");
  });

  kf.addEventListener("submit", async e => {
   e.preventDefault();
   if (!kf.reportValidity()) return;
   const zeile = {
    name: name.value.trim(),
    email: mail.value.trim(),
    zielgruppe: wer.value,
    nachricht: text.value.trim() || null,
    quelle: "chat"
   };
   if (!KONFIG.publishableKey) { meldung.textContent = "Senden ist gerade nicht möglich. Bitte schreiben Sie an " + KONTAKT + "."; return; }
   senden.disabled = true;
   meldung.textContent = "Wird gesendet …";
   const eintragen = daten => fetch(KONFIG.url.replace(/\/+$/, "") + "/rest/v1/anfragen", {
    method: "POST",
    headers: { apikey: KONFIG.publishableKey, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(daten)
   });
   try {
    let r = await eintragen(zeile);
    if (!r.ok && (r.status === 400 || r.status === 401 || r.status === 403)) {
     /* Spalte "quelle" noch nicht eingerichtet (tag54_kontaktformular.sql)? Dann ohne sie. */
     const { quelle: _q, ...ohneQuelle } = zeile;
     r = await eintragen(ohneQuelle);
    }
    if (!r.ok) throw new Error("Status " + r.status);
    schliessenFormular();
    blase("bot", "Danke, " + zeile.name + "! Ihre Anfrage ist angekommen. Ein Kollege aus unserem Team meldet sich per E-Mail.");
   } catch (_) {
    meldung.textContent = "Das Senden hat nicht geklappt. Bitte Eingaben prüfen oder an " + KONTAKT + " schreiben.";
    senden.disabled = false;
   }
  });
 }
})();
