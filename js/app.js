{
const WORDS={
 alltag:[
  ["Guten Morgen","Καλημέρα","Kaliméra"],
  ["Guten Abend","Καλησπέρα","Kalispéra"],
  ["Hallo (höflich)","Γεια σας","Já sas"],
  ["Danke","Ευχαριστώ","Efcharistó"],
  ["Bitte","Παρακαλώ","Parakaló"],
  ["Ja / Nein","Ναι / Όχι","Ne / Óchi"],
  ["Entschuldigung","Συγγνώμη","Signómi"],
  ["Was kostet das?","Πόσο κάνει;","Póso káni?"],
  ["Ich verstehe nicht","Δεν καταλαβαίνω","Den katalavéno"],
  ["Sprechen Sie Deutsch?","Μιλάτε γερμανικά;","Miláte germaniká?"],
  ["Die Rechnung, bitte","Τον λογαριασμό, παρακαλώ","Ton logariasmó, parakaló"]
 ],
 amt:[
  ["Steuernummer","ΑΦΜ","A-F-M"],
  ["Finanzamt","Εφορία / ΔΟΥ","Eforía / D-O-U"],
  ["Sozialversicherungsnummer","ΑΜΚΑ","A-M-K-A"],
  ["Bürgerbüro","ΚΕΠ","K-E-P"],
  ["Anmeldebescheinigung","Βεβαίωση εγγραφής","Vevéosi engrafís"],
  ["Antrag","Αίτηση","Étisi"],
  ["Termin","Ραντεβού","Rantevú"],
  ["Ich brauche einen Termin","Χρειάζομαι ένα ραντεβού","Chriázome éna rantevú"],
  ["Reisepass","Διαβατήριο","Diavatírio"],
  ["Personalausweis","Ταυτότητα","Taftótita"],
  ["Rente","Σύνταξη","Síntaxi"],
  ["Mietvertrag","Μισθωτήριο","Misthotírio"]
 ]
};
const STEPS=[
 ["Steuernummer (AFM)","ΑΦΜ","Die Grundlage für fast alles: Mietvertrag, Bankkonto, Strom und Handyvertrag. Beantragt beim Finanzamt (ΔΟΥ)."],
 ["Sozialversicherungsnummer (AMKA)","ΑΜΚΑ","Nötig für Arzt, Apotheke und Versicherung. Meist über das Bürgerbüro KEP oder die Versicherung e-ΕΦΚΑ."],
 ["Bankkonto","Τράπεζα","Mit Reisepass, AFM und Adressnachweis. Wir begleiten zum Termin und übersetzen."],
 ["Anmeldung als EU-Bürger","Βεβαίωση εγγραφής","Bei Aufenthalt über drei Monate: Anmeldebescheinigung bei der Ausländerabteilung der Polizei."],
 ["Für Rentner","Σύνταξη","Formular S1 vor dem Umzug bei der deutschen Krankenkasse anfragen und in Griechenland registrieren lassen."],
 ["Für Selbständige","Έναρξη εργασιών","Tätigkeit beim Finanzamt anmelden, Versicherung bei e-ΕΦΚΑ, Kontakt zu einem Steuerberater (λογιστής)."]
];
const NEWS=[
 "Tipp: Ohne Steuernummer AFM gibt es keinen Mietvertrag und kein Bankkonto",
 "Rentner: Das Formular S1 rechtzeitig vor dem Umzug bei der Krankenkasse anfragen",
 "Nach drei Monaten Aufenthalt: Anmeldebescheinigung für EU-Bürger beantragen",
 "Neu im Angebot: Notfall-Telefon für Behörde, Arzt und Vermieter",
 "Selbständige: Tätigkeit beim Finanzamt anmelden und bei e-ΕΦΚΑ versichern",
 "Wort des Tages: Καλημέρα – Kaliméra – Guten Morgen",
 "Hinweis: Dies sind Beispielmeldungen der Demo-Seite"
];
/* Aussprache: griechisches Wort -> MP3-Datei im Ordner audio/ */
const AUDIO={
 "Καλημέρα": "audio/kalimera.m4a",
 "Καλησπέρα": "audio/kalispera.m4a",
 "Γεια σας": "audio/geia-sas.m4a",
 "Ευχαριστώ": "audio/efcharisto.m4a",
 "Παρακαλώ": "audio/parakalo.m4a",
 "Ναι / Όχι": "audio/nai-ochi.m4a",
 "Συγγνώμη": "audio/signomi.m4a",
 "Πόσο κάνει;": "audio/poso-kani.m4a",
 "Δεν καταλαβαίνω": "audio/den-katalaveno.m4a",
 "Μιλάτε γερμανικά;": "audio/milate-germanika.m4a",
 "Τον λογαριασμό, παρακαλώ": "audio/ton-logariasmo.m4a",
 "ΑΦΜ": "audio/afm.m4a",
 "Εφορία / ΔΟΥ": "audio/eforia-dou.m4a",
 "ΑΜΚΑ": "audio/amka.m4a",
 "ΚΕΠ": "audio/kep.m4a",
 "Βεβαίωση εγγραφής": "audio/veveosi-engrafis.m4a",
 "Αίτηση": "audio/aitisi.m4a",
 "Ραντεβού": "audio/rantevou.m4a",
 "Χρειάζομαι ένα ραντεβού": "audio/chriazome-rantevou.m4a",
 "Διαβατήριο": "audio/diavatirio.m4a",
 "Ταυτότητα": "audio/taftotita.m4a",
 "Σύνταξη": "audio/syntaxi.m4a",
 "Μισθωτήριο": "audio/misthotirio.m4a"
};
const $=s=>document.querySelector(s);
const $$=s=>document.querySelectorAll(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* app.js läuft auf ALLEN Seiten (Startseite, Produktseiten, Warenkorb).
   Darum prüft jeder Teil zuerst, ob sein Element auf der Seite existiert.
   Fehlt es, wird der Teil einfach übersprungen – so entsteht kein Fehler. */

/* ===== Liveticker (auf allen Seiten) ===== */
const run=$("#run"),stopBtn=$("#tickstop");
if(run&&stopBtn){
 /* Liste zweimal hintereinander, damit es nahtlos läuft */
 run.innerHTML=[...NEWS,...NEWS].map(n=>`<span>${esc(n)}</span>`).join("");
 /* 5 Sekunden laufen, 5 Sekunden stehen – immer im Wechsel.
    Mit dem Knopf kann man ihn ganz anhalten (wichtig für Menschen,
    die Bewegung auf dem Bildschirm schlecht vertragen). */
 let tickerAus=false,laeuft=true;
 run.classList.remove("halt");

 /* Sirtaki-Tänzer: ein Streifen direkt unter der Kopfleiste.
    Die Reihe läuft mit dem Ticker-Band; steht der Ticker, tanzen sie auf der Stelle;
    mit „Anhalten“ stehen auch die Tänzer still. Nur Schmuck (aria-hidden), eigene SVG-Zeichnung. */
 const kopf=run.closest("header");
 let reihe=null;
 if(kopf){
  const taenzer=(i)=>`<svg class="taenzer" viewBox="0 0 36 60" style="animation-delay:${-i*.15}s">
<path d="M0 19h36" stroke="#f0c39c" stroke-width="3.2" stroke-linecap="round"/>
<g class="bein-l"><path d="M15 33v19" stroke="#15233a" stroke-width="5" stroke-linecap="round"/><path d="M12 52h5" stroke="#000" stroke-width="3.4" stroke-linecap="round"/></g>
<g class="bein-r"><path d="M21 33v19" stroke="#15233a" stroke-width="5" stroke-linecap="round"/><path d="M19 52h5" stroke="#000" stroke-width="3.4" stroke-linecap="round"/></g>
<path d="M11.5 17q6.5-3 13 0l-.5 16h-12z" fill="#fff" stroke="#b9c7d6"/>
<rect x="11.5" y="29.5" width="13" height="3.5" fill="#1f6fb5"/>
<circle cx="18" cy="9" r="5.5" fill="#f0c39c"/>
<path d="M12.5 8.5q.5-6 5.5-6t5.5 6q-3-2.5-5.5-2.5t-5.5 2.5z" fill="${i%2?"#2b1a10":"#5a3a22"}"/>
<circle cx="16" cy="9" r=".9" fill="#2b1a10"/><circle cx="20" cy="9" r=".9" fill="#2b1a10"/>
${i%3===1?'<path d="M15.5 12q2.5-1.6 5 0" stroke="#2b1a10" stroke-width="1.4" fill="none" stroke-linecap="round"/>':'<path d="M16 12q2 1.6 4 0" stroke="#a0523a" stroke-width="1.1" fill="none" stroke-linecap="round"/>'}
</svg>`;
  const band=document.createElement("div");
  band.className="tanzband";
  band.setAttribute("aria-hidden","true");
  reihe=document.createElement("div");
  reihe.className="tanzreihe";
  reihe.innerHTML=Array.from({length:12},(_,i)=>taenzer(i)).join("")+'<span class="noten">♪ ♫</span>';
  band.append(reihe);
  kopf.after(band);
 }
 const tanzen=()=>{
  if(!reihe)return;
  reihe.classList.toggle("halt",tickerAus||!laeuft);   /* Reihe läuft nur mit dem Band */
  reihe.classList.toggle("aus",tickerAus);             /* „Anhalten“: auch die Beine stehen */
 };

 setInterval(()=>{
  if(tickerAus)return;
  laeuft=!laeuft;
  run.classList.toggle("halt",!laeuft);
  tanzen();
 },5000);
 stopBtn.addEventListener("click",()=>{
  tickerAus=!tickerAus;
  run.classList.toggle("halt",tickerAus);
  stopBtn.textContent=tickerAus?"▶ Weiter":"⏸ Anhalten";
  stopBtn.setAttribute("aria-pressed",tickerAus);
  if(!tickerAus)laeuft=true;
  tanzen();                                      /* erst danach: sonst bleiben die Tänzer 5 s stehen */
 });

 /* ===== Musik zu den Tänzern (nur nach Klick – Browser erlauben keinen Ton von selbst) =====
    Eigene Melodie im griechischen Stil (Tonleiter „Hijaz“ auf D), KEIN fremdes Lied.
    Der Browser erzeugt die Töne selbst (Web Audio): zwei leicht verstimmte Saiten klingen
    wie eine Bouzouki. Wie beim Sirtaki wird es mit jeder Runde schneller, dann geht es von vorn los.
    Die Tänzer bekommen das Tempo über die CSS-Variable --takt. */
 const AudioKlasse=window.AudioContext||window.webkitAudioContext;
 if(AudioKlasse){
  const musikBtn=document.createElement("button");
  musikBtn.type="button";
  musikBtn.className="tickstop musikknopf";
  musikBtn.setAttribute("aria-pressed","false");
  musikBtn.textContent="♪ Musik";
  stopBtn.before(musikBtn);

  /* Halbtöne über D (293,66 Hz). null = Pause. Je 16 Achtel = 2 Takte. */
  const TEIL_A=[7,7,8,7, 5,4,5,7, 8,7,5,4, 1,4,0,null];
  const TEIL_B=[0,4,7,12, 10,8,7,5, 7,8,7,5, 4,1,0,null];
  const MELODIE=[...TEIL_A,...TEIL_B,...TEIL_A,...TEIL_B];
  const START_BPM=96,END_BPM=228;
  let ctx=null,laut=null,uhr=null,schritt=0,naechste=0,bpm=START_BPM;
  const hz=h=>293.66*Math.pow(2,h/12);

  function zupfen(freq,t,dauer,staerke){            /* eine Bouzouki-Note */
   const g=ctx.createGain(),f=ctx.createBiquadFilter();
   f.type="lowpass";f.frequency.setValueAtTime(3200,t);f.frequency.exponentialRampToValueAtTime(700,t+dauer);
   g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(staerke,t+0.006);
   g.gain.exponentialRampToValueAtTime(0.0001,t+dauer);
   for(const v of [1,1.006]){                       /* Doppelsaite */
    const o=ctx.createOscillator();o.type="sawtooth";o.frequency.value=freq*v;
    o.connect(f);o.start(t);o.stop(t+dauer+0.02);
   }
   f.connect(g);g.connect(laut);
  }
  function bass(freq,t,dauer){
   const g=ctx.createGain(),o=ctx.createOscillator();
   o.type="triangle";o.frequency.value=freq;
   g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.5,t+0.01);
   g.gain.exponentialRampToValueAtTime(0.0001,t+dauer);
   o.connect(g);g.connect(laut);o.start(t);o.stop(t+dauer+0.02);
  }
  function taktSetzen(){
   if(reihe)reihe.style.setProperty("--takt",(120/bpm).toFixed(3)+"s");  /* 1 Tanzschritt = 2 Schläge */
  }
  function planen(){                                /* plant die Noten der nächsten 0,15 s im Voraus */
   while(naechste<ctx.currentTime+0.15){
    const achtel=30/bpm,i=schritt%MELODIE.length,h=MELODIE[i];
    if(h!==null)zupfen(hz(h),naechste,achtel*1.6,i%4===0?0.32:0.22);
    if(i%2===0)bass(hz(i%4===0?-12:-5),naechste,achtel*1.4);   /* um-pa: D – A */
    naechste+=achtel;schritt++;
    if(schritt%MELODIE.length===0){                 /* Runde vorbei: schneller, am Ende von vorn */
     bpm=bpm>=END_BPM?START_BPM:Math.min(END_BPM,Math.round(bpm*1.18));
     if(bpm===START_BPM)naechste+=0.6;
     taktSetzen();
    }
   }
  }
  function starten(){
   if(!ctx){ctx=new AudioKlasse();laut=ctx.createGain();laut.gain.value=0.16;laut.connect(ctx.destination);}
   ctx.resume();
   bpm=START_BPM;schritt=0;naechste=ctx.currentTime+0.08;
   taktSetzen();planen();
   uhr=setInterval(planen,40);
   if(reihe)reihe.classList.add("musik");
   musikBtn.textContent="♪ Aus";
   musikBtn.setAttribute("aria-pressed","true");
   musikBtn.setAttribute("aria-label","Musik ausschalten");
  }
  function stoppen(){
   clearInterval(uhr);uhr=null;
   if(ctx)ctx.suspend();
   if(reihe){reihe.classList.remove("musik");reihe.style.removeProperty("--takt");}
   musikBtn.textContent="♪ Musik";
   musikBtn.setAttribute("aria-pressed","false");
   musikBtn.setAttribute("aria-label","Musik einschalten");
  }
  musikBtn.setAttribute("aria-label","Musik einschalten");
  musikBtn.addEventListener("click",()=>uhr?stoppen():starten());
  document.addEventListener("visibilitychange",()=>{if(document.hidden&&uhr)stoppen();});  /* Tab gewechselt: Ruhe */
 }
}

/* ===== Wörter (nur Startseite) ===== */
const wordsBox=$("#words");
if(wordsBox){
 const player=new Audio();
 let set="alltag";
 const renderWords=()=>{
  wordsBox.innerHTML=WORDS[set].map((w,i)=>`<div class="word" id="w${i}">
   <div class="de">${esc(w[0])}</div>
   <div class="gr" lang="el"><b>${esc(w[1])}</b><small lang="de">${esc(w[2])}</small></div>
   <button class="say" data-i="${i}" aria-label="${esc(w[0])} auf Griechisch anhören">▶ Anhören</button></div>`).join("");
 };
 const hinweis=t=>{const n=$("#voiceNote");if(n)n.textContent=t};
 $$("[data-set]").forEach(b=>b.addEventListener("click",()=>{
  set=b.dataset.set;
  $$("[data-set]").forEach(x=>x.setAttribute("aria-selected",x===b));
  renderWords();
 }));
 wordsBox.addEventListener("click",e=>{
  const b=e.target.closest(".say");if(!b)return;
  const w=WORDS[set][b.dataset.i];const row=b.parentElement;
  /* 1. Versuch: eingebaute Tondatei abspielen (funktioniert auf jedem Gerät) */
  if(AUDIO[w[1]]){
   player.pause();player.src=AUDIO[w[1]];
   $$(".word.playing").forEach(r=>r.classList.remove("playing"));
   row.classList.add("playing");player.onended=player.onerror=()=>row.classList.remove("playing");
   player.play().catch(()=>{row.classList.remove("playing");hinweis("Ton konnte nicht abgespielt werden – bitte Lautstärke und Stummschalter prüfen.")});
   return;
  }
  /* 2. Versuch: Sprachausgabe des Browsers */
  try{
   speechSynthesis.cancel();
   const u=new SpeechSynthesisUtterance(w[1].replace(/\//g,","));
   u.lang="el-GR";u.rate=.8;
   const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith("el"));
   if(v)u.voice=v;else hinweis("Auf diesem Gerät ist keine griechische Stimme installiert – lesen Sie die Aussprache in der Mitte.");
   row.classList.add("playing");u.onend=u.onerror=()=>row.classList.remove("playing");
   speechSynthesis.speak(u);
  }catch(err){hinweis("Die Sprachausgabe ist hier nicht verfügbar – die Aussprache steht in der Mitte.")}
 });
 renderWords();
}

/* ===== Behördenweg (nur Startseite) ===== */
const stepsBox=$("#steps");
if(stepsBox){
 stepsBox.innerHTML=STEPS.map((s,i)=>`<div class="step"><span class="n">${i+1}</span><h3>${esc(s[0])}</h3><div class="gr" lang="el">${esc(s[1])}</div><p>${esc(s[2])}</p></div>`).join("");
}

/* ===== Warenkorb: Speicher =====
   Der Warenkorb liegt im lokalen Speicher des Browsers (localStorage).
   Gespeichert wird nur eine Liste der Angebote: [{name, preisCent, menge}]
   – keine persönlichen Daten. Ist der Warenkorb leer, wird der Eintrag gelöscht.
   Alle Preise werden in Cent gerechnet (ganze Zahlen), damit es keine
   Rundungsfehler gibt: 89,00 € = 8900 Cent. */
const KORB_SCHLUESSEL="neustart-warenkorb";
const MAX_MENGE=10;
let korbNotfall=[]; /* falls der Browser den Speicher sperrt (z. B. privater Modus): nur für diese Seite merken */

function korbLaden(){
 try{
  const daten=JSON.parse(localStorage.getItem(KORB_SCHLUESSEL));
  if(!Array.isArray(daten))return [];
  /* nur saubere Einträge übernehmen */
  return daten.filter(x=>x&&typeof x.name==="string"&&Number.isInteger(x.preisCent)&&x.preisCent>=0&&Number.isInteger(x.menge)&&x.menge>0)
   .map(x=>({name:x.name,preisCent:x.preisCent,menge:Math.min(x.menge,MAX_MENGE)}));
 }catch(err){return korbNotfall.map(x=>({...x}))}
}
function korbSpeichern(korb){
 korbNotfall=korb.map(x=>({...x}));
 try{
  if(korb.length)localStorage.setItem(KORB_SCHLUESSEL,JSON.stringify(korb));
  else localStorage.removeItem(KORB_SCHLUESSEL);   /* leer -> Eintrag löschen */
 }catch(err){/* Speicher gesperrt: Seite funktioniert trotzdem */}
}
const korbAnzahl=korb=>korb.reduce((n,x)=>n+x.menge,0);
const korbSumme=korb=>korb.reduce((s,x)=>s+x.preisCent*x.menge,0);
/* Cent -> deutsche Anzeige, z. B. 8900 -> "89,00 €" */
const euroFormat=new Intl.NumberFormat("de-DE",{style:"currency",currency:"EUR"});
const euro=cent=>euroFormat.format(cent/100);
const angeboteText=n=>n===1?"1 Angebot":n+" Angebote";

/* Zähler im Kopf (und im runden Knopf unten) auf den aktuellen Stand bringen */
function zaehlerAktualisieren(){
 const n=korbAnzahl(korbLaden());
 $$(".cart-count").forEach(el=>el.textContent=n);
 const fab=$("#fab");if(fab)fab.classList.toggle("show",n>0);
}

/* Statusmeldung: Der Bereich #status steht schon beim Laden (leer) in der Seite.
   Wird später Text hineingeschrieben, sagen Screenreader ihn an. */
let statusTimer,anzeigeTimer;
function meldung(text){
 const st=$("#status");if(!st)return;
 st.textContent="";                       /* kurz leeren, damit auch dieselbe Meldung erneut angesagt wird */
 clearTimeout(statusTimer);clearTimeout(anzeigeTimer);
 anzeigeTimer=setTimeout(()=>{
  st.textContent=text;st.classList.add("show");
  statusTimer=setTimeout(()=>{st.classList.remove("show");st.textContent=""},5000);
 },60);
}
/* Meldung sofort ausblenden (z. B. wenn stattdessen eine Bestätigung erscheint) */
function meldungLeeren(){
 const st=$("#status");if(!st)return;
 clearTimeout(statusTimer);clearTimeout(anzeigeTimer);
 st.classList.remove("show");st.textContent="";
}

/* "In den Warenkorb" – Startseite und Produktseiten.
   Name und Preis stehen im HTML: Der Knopf sucht das umgebende Element mit
   data-preis-cent und liest den Namen aus dem Element mit der Klasse .prod-name. */
document.addEventListener("click",e=>{
 const knopf=e.target.closest(".add");if(!knopf)return;
 const angebot=knopf.closest("[data-preis-cent]");if(!angebot)return;
 const nameEl=angebot.querySelector(".prod-name");
 const preisCent=parseInt(angebot.dataset.preisCent,10);
 if(!nameEl||!Number.isInteger(preisCent))return;
 const name=nameEl.textContent.trim();
 const korb=korbLaden();
 const zeile=korb.find(x=>x.name===name);
 if(zeile&&zeile.menge>=MAX_MENGE){meldung("Von „"+name+"“ sind schon "+MAX_MENGE+" Stück im Warenkorb – mehr geht nicht.");return}
 if(zeile)zeile.menge++;else korb.push({name,preisCent,menge:1});
 korbSpeichern(korb);
 zaehlerAktualisieren();
 zaehlen("add_to_cart",{produkt:produktSlug(angebot),wertCent:preisCent});   /* Statistik (nur mit Einwilligung) */
 meldung("„"+name+"“ liegt im Warenkorb. Insgesamt "+angeboteText(korbAnzahl(korb))+".");
 const fab=$("#fab");if(fab){fab.classList.remove("pop");void fab.offsetWidth;fab.classList.add("pop")}
});

/* ===== Angebote filtern (nur Startseite) =====
   Jede Karte hat data-gruppen="auswanderer rentner selbst".
   Passt die Gruppe nicht, wird die Karte mit "hidden" ausgeblendet. */
const filter=$("#filter"),grid=$("#grid");
function filterAnwenden(){
 if(!filter||!grid)return;
 const aktiv=filter.querySelector('[aria-pressed="true"]');
 const f=aktiv?aktiv.dataset.f:"alle";
 grid.querySelectorAll("[data-gruppen]").forEach(karte=>{
  karte.hidden=!(f==="alle"||karte.dataset.gruppen.split(" ").includes(f));
 });
}
if(filter&&grid){
 filter.addEventListener("click",e=>{
  const b=e.target.closest("[data-f]");if(!b)return;
  filter.querySelectorAll("[data-f]").forEach(x=>x.setAttribute("aria-pressed",x===b));
  filterAnwenden();
 });
}

/* ===== Datenbank (Supabase): Angebote laden =====
   URL und Publishable Key stehen in js/supabase-config.js.
   Gelesen wird über die REST-Schnittstelle von Supabase mit fetch –
   ohne zusätzliche Bibliothek. Besucher dürfen nur aktive Produkte lesen
   (RLS in supabase/schema.sql).
   Klappt das Laden nicht (offline, Supabase noch nicht eingerichtet),
   bleiben die Angebote aus dem HTML stehen: Die Seite funktioniert trotzdem. */
const DB=window.SUPABASE_KONFIG||{};
const dbBereit=typeof DB.url==="string"&&/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(DB.url)
 &&typeof DB.publishableKey==="string"&&DB.publishableKey.startsWith("sb_publishable_");

async function dbLesen(pfad){
 if(!dbBereit)throw new Error("Supabase ist noch nicht eingerichtet (js/supabase-config.js)");
 const antwort=await fetch(DB.url+"/rest/v1/"+pfad,{headers:{apikey:DB.publishableKey,Accept:"application/json"}});
 if(!antwort.ok)throw new Error("Datenbank antwortet mit Status "+antwort.status);
 return antwort.json();
}

const GRUPPEN_NAMEN={auswanderer:"Auswanderer",rentner:"Rentner",selbst:"Selbständige"};
function zielgruppenText(kuerzel){
 if(kuerzel.length===0||kuerzel.length===Object.keys(GRUPPEN_NAMEN).length)return "Für alle";
 return "Für "+kuerzel.map(k=>GRUPPEN_NAMEN[k]||k).join(" & ");
}

/* Eine Angebotskarte bauen – genau wie im HTML. Mit textContent statt
   innerHTML, damit Text aus der Datenbank nie als Code ausgeführt wird. */
function karteBauen(p){
 const neu=(tag,klasse,text)=>{const el=document.createElement(tag);if(klasse)el.className=klasse;if(text!=null)el.textContent=text;return el};
 const kuerzel=(p.produkt_zielgruppen||[]).map(z=>z.zielgruppen&&z.zielgruppen.kuerzel).filter(Boolean);
 const karte=neu("article","prod");
 karte.dataset.gruppen=kuerzel.join(" ");
 karte.dataset.preisCent=String(p.preis_cent);
 const link=neu("a","details","Details ansehen");
 link.href="produkte/"+encodeURIComponent(p.slug)+".html";
 link.append(neu("span","sr-only",": "+p.name));
 const preis=neu("span","price",euro(p.preis_cent));
 preis.append(neu("small",null,"inkl. MwSt."));
 const knopf=neu("button","add","In den Warenkorb");knopf.type="button";
 const zeile=neu("div","row");zeile.append(preis,knopf);
 karte.append(neu("span","tag",zielgruppenText(kuerzel)),neu("h3","prod-name",p.name),neu("p",null,p.beschreibung||""),link,zeile);
 return karte;
}

/* Startseite: Karten aus der Datenbank */
if(grid){
 dbLesen("produkte?select=slug,name,beschreibung,preis_cent,produkt_zielgruppen(zielgruppen(kuerzel))&aktiv=eq.true&order=produkt_id")
  .then(liste=>{
   if(!Array.isArray(liste)||liste.length===0)return;   /* nichts bekommen: HTML-Karten behalten */
   grid.replaceChildren(...liste.map(karteBauen));
   grid.dataset.quelle="datenbank";
   filterAnwenden();                                     /* gewählten Filter beibehalten */
  })
  .catch(err=>console.info("Angebote aus dem HTML angezeigt –",err.message));
}

/* ===== CMS (Tag 56): Ticker, Aktionsbanner und FAQ aus der Tabelle "inhalte" =====
   Die Datenbank liefert nur Veröffentlichtes, das gerade im Zeitraum liegt (RLS).
   Bekommen wir nichts, bleiben die alten Texte stehen (NEWS bzw. HTML) – Reserve.
   Alles wird als reiner Text eingesetzt (textContent), nie als HTML. */
const aktionBox=$("#aktion"),faqListe=$("#faqListe");
if(run||aktionBox||faqListe){
 const arten=aktionBox||faqListe?"ticker,banner,faq":"ticker";   /* Unterseiten brauchen nur den Ticker */
 dbLesen("inhalte?select=art,titel,text&art=in.("+arten+")&order=reihenfolge,inhalt_id")
  .then(liste=>{
   if(!Array.isArray(liste))return;
   const von=art=>liste.filter(x=>x.art===art);
   const ticker=von("ticker");
   if(run&&ticker.length){
    const spans=t=>{const s=document.createElement("span");s.textContent=t.text;return s};
    run.replaceChildren(...ticker.map(spans),...ticker.map(spans));   /* zweimal: nahtloses Laufen */
   }
   const banner=von("banner")[0];                                    /* höchstens ein Banner zur Zeit */
   if(aktionBox&&banner){
    $("#aktionTitel").textContent=banner.titel||"Aktuell";
    $("#aktionText").textContent=banner.text;
    aktionBox.hidden=false;
   }
   const faq=von("faq");
   if(faqListe&&faq.length){
    faqListe.replaceChildren(...faq.map(f=>{
     const d=document.createElement("details"),s=document.createElement("summary"),p=document.createElement("p");
     s.textContent=f.titel||"Frage";p.textContent=f.text;
     d.append(s,p);return d;
    }));
   }
  })
  .catch(err=>console.info("CMS: Texte aus dem HTML angezeigt –",err.message));
}

/* Produktseite: Name und Preis aus der Datenbank (Slug = Dateiname) */
const produktSeite=$("article.produkt[data-preis-cent]");
if(produktSeite){
 const slug=decodeURIComponent(location.pathname.split("/").pop().replace(/\.html$/,""));
 dbLesen("produkte?select=name,preis_cent&slug=eq."+encodeURIComponent(slug))
  .then(liste=>{
   if(!Array.isArray(liste))return;
   const knopf=produktSeite.querySelector(".add");
   if(liste.length===0){                                 /* nicht (mehr) aktiv */
    if(knopf){knopf.disabled=true;knopf.textContent="Zurzeit nicht buchbar"}
    return;
   }
   const p=liste[0];
   produktSeite.dataset.preisCent=String(p.preis_cent);
   const name=produktSeite.querySelector(".prod-name");if(name)name.textContent=p.name;
   const preis=produktSeite.querySelector(".price");
   if(preis&&preis.firstChild&&preis.firstChild.nodeType===Node.TEXT_NODE)preis.firstChild.nodeValue=euro(p.preis_cent)+" ";
  })
  .catch(err=>console.info("Preis aus dem HTML angezeigt –",err.message));
}

/* ===== Anmeldung (Supabase Auth, auf allen Seiten) =====
   Registrieren, Anmelden und Abmelden laufen über den Anmelde-Dienst von
   Supabase (/auth/v1/) – mit fetch, ohne Bibliothek.
   - Das Passwort geht direkt an Supabase und wird auf der Seite nirgends gespeichert.
   - Nach dem Anmelden bekommt der Browser einen Zugangs-Token (eine Art
     Eintrittskarte, gilt 1 Stunde). Er liegt im localStorage und gilt in allen Tabs,
     bis man auf „Abmelden“ klickt.
   - Mit dem Token fragt die Seite die Datenbank „als diese Person“. Was sie sehen
     und ändern darf, entscheiden die Regeln (grant + RLS) in supabase/schema.sql.
   - Die Rolle merken wir uns nur, um im Menü „Verwaltung“ zu zeigen. Ob jemand
     wirklich Admin ist, prüft immer die Datenbank. */
const LOGIN_SCHLUESSEL="neustart-anmeldung";
function loginLaden(){
 try{const s=JSON.parse(localStorage.getItem(LOGIN_SCHLUESSEL));return s&&s.access_token?s:null}
 catch(e){return null}
}
function loginSpeichern(s){
 try{if(s)localStorage.setItem(LOGIN_SCHLUESSEL,JSON.stringify(s));else localStorage.removeItem(LOGIN_SCHLUESSEL)}
 catch(e){}
}

/* Anfrage an den Anmelde-Dienst. Fehler bekommen einen Code (z. B. "invalid_credentials") */
async function authAnfrage(pfad,daten,token){
 if(!dbBereit)throw new Error("Supabase ist noch nicht eingerichtet (js/supabase-config.js)");
 const kopfzeilen={apikey:DB.publishableKey,"Content-Type":"application/json"};
 if(token)kopfzeilen.Authorization="Bearer "+token;
 const antwort=await fetch(DB.url+"/auth/v1/"+pfad,{method:"POST",headers:kopfzeilen,body:JSON.stringify(daten||{})});
 let j={};try{j=await antwort.json()}catch(e){}   /* Abmelden antwortet ohne Inhalt */
 if(!antwort.ok){
  const f=new Error(j.msg||j.error_description||j.message||"Status "+antwort.status);
  f.code=j.error_code||j.error||"";f.status=antwort.status;throw f;
 }
 return j;
}

/* Aus der Antwort von Supabase nur das Nötige merken */
const sitzungBauen=(j,rolle)=>({
 access_token:j.access_token,refresh_token:j.refresh_token,
 expires_at:j.expires_at||Math.floor(Date.now()/1000)+(j.expires_in||3600),
 user_id:j.user&&j.user.id,email:j.user&&j.user.email,rolle:rolle||"kunde"
});

/* Gültige Sitzung holen. Läuft der Token in weniger als 1 Minute ab,
   holt der refresh_token einen neuen (ohne erneute Passwort-Eingabe). */
async function sitzungHolen(){
 const s=loginLaden();if(!s)return null;
 if(s.expires_at-60>Date.now()/1000)return s;
 try{
  const neu=sitzungBauen(await authAnfrage("token?grant_type=refresh_token",{refresh_token:s.refresh_token}),s.rolle);
  loginSpeichern(neu);return neu;
 }catch(e){loginSpeichern(null);return null}
}

/* Datenbank-Anfrage ALS angemeldete Person (Token im Authorization-Kopf) */
async function dbAlsNutzer(pfad,{methode="GET",daten}={}){
 const s=await sitzungHolen();
 if(!s)throw Object.assign(new Error("Nicht angemeldet"),{code:"nicht_angemeldet"});
 const kopfzeilen={apikey:DB.publishableKey,Authorization:"Bearer "+s.access_token,Accept:"application/json"};
 if(daten){kopfzeilen["Content-Type"]="application/json";kopfzeilen.Prefer="return=representation"}
 if(methode==="DELETE")kopfzeilen.Prefer="return=representation";   /* so sehen wir, ob wirklich etwas gelöscht wurde */
 const antwort=await fetch(DB.url+"/rest/v1/"+pfad,{method:methode,headers:kopfzeilen,body:daten?JSON.stringify(daten):undefined});
 if(antwort.status===401){loginSpeichern(null);kopfAnmeldung();throw Object.assign(new Error("Anmeldung abgelaufen"),{code:"nicht_angemeldet"})}
 if(!antwort.ok)throw new Error("Datenbank antwortet mit Status "+antwort.status);
 return antwort.json();
}

/* Menü: „Anmelden“ bzw. „Mein Konto“; Admins sehen zusätzlich „Verwaltung“ */
const kontoLink=$("#hauptmenu .konto-link");
function kopfAnmeldung(){
 if(!kontoLink)return;
 const s=loginLaden();
 kontoLink.textContent=s?"Mein Konto":"Anmelden";
 let adminLink=$("#hauptmenu .admin-link");
 if(s&&s.rolle==="admin"){
  if(!adminLink){
   adminLink=document.createElement("a");
   adminLink.className="admin-link";adminLink.textContent="Verwaltung";
   adminLink.href=kontoLink.getAttribute("href").replace(/konto\.html$/,"admin.html");
   if(/\/admin\.html$/.test(location.pathname))adminLink.setAttribute("aria-current","page");
   kontoLink.after(adminLink);
  }
 }else if(adminLink)adminLink.remove();
}
kopfAnmeldung();
window.addEventListener("pageshow",kopfAnmeldung);
window.addEventListener("storage",e=>{if(e.key===LOGIN_SCHLUESSEL||e.key===null)kopfAnmeldung()}); /* An- oder Abmelden in einem anderen Tab */

/* Verständliche Fehlermeldungen statt englischer Codes */
function authFehlerText(f){
 const c=f.code||"";
 if(f instanceof TypeError)return "Keine Verbindung zum Anmelde-Dienst. Bitte die Internetverbindung prüfen.";
 if(c==="invalid_credentials"||c==="invalid_grant")return "E-Mail oder Passwort stimmt nicht.";
 if(c==="email_not_confirmed")return "Die E-Mail-Adresse ist noch nicht bestätigt. Bitte zuerst den Link in der Bestätigungs-E-Mail öffnen.";
 if(c==="user_already_exists"||c==="email_exists")return "Für diese E-Mail gibt es schon ein Konto. Bitte stattdessen anmelden.";
 if(c==="weak_password")return "Das Passwort ist zu schwach. Bitte mindestens 8 Zeichen verwenden.";
 if(c==="email_address_invalid")return "Diese E-Mail-Adresse nimmt der Anmelde-Dienst nicht an.";
 if(c==="signup_disabled")return "Registrieren ist zurzeit ausgeschaltet.";
 if(f.status===429||c.startsWith("over_"))return "Zu viele Versuche in kurzer Zeit. Bitte etwas später erneut versuchen.";
 return "Das hat nicht geklappt ("+f.message+").";
}

/* Kleine Hilfe: Element mit Klasse und Text bauen (textContent = Daten nie als Code) */
function neuesEl(tag,klasse,text){
 const el=document.createElement(tag);if(klasse)el.className=klasse;if(text!=null)el.textContent=text;return el;
}
const datumFormat=new Intl.DateTimeFormat("de-DE",{dateStyle:"medium",timeStyle:"short"});
const euroFeld=cent=>(cent/100).toFixed(2).replace(".",",");   /* 8900 -> "89,00" für Eingabefelder */

/* Bestellungen als Liste zeigen (Mein Konto und Verwaltung) */
function bestellungenZeigen(ziel,liste,mitKunde){
 ziel.replaceChildren();
 if(!liste.length){ziel.append(neuesEl("p",null,"Noch keine Bestellungen."));return}
 const ul=neuesEl("ul","bestell-liste");
 for(const b of liste){
  const pos=b.bestellpositionen||[];
  const li=neuesEl("li","bestellung");
  li.append(neuesEl("h3",null,"Bestellung Nr. "+b.bestellung_id),
   neuesEl("p","small",datumFormat.format(new Date(b.bestellt_am))+" · Status: "+b.status));
  if(mitKunde)li.append(neuesEl("p",null,"Rechnung an: "+[b.rechnung_name,b.rechnung_email,b.rechnung_ort].filter(Boolean).join(", ")+(b.user_id?"":" (Gast)")));
  const pl=neuesEl("ul","positionen");
  for(const p of pos)pl.append(neuesEl("li",null,p.menge+" × "+p.produktname+" – "+euro(p.menge*p.einzelpreis_cent)));
  li.append(pl,neuesEl("p","bestell-summe","Summe: "+euro(pos.reduce((s,p)=>s+p.menge*p.einzelpreis_cent,0))+" inkl. MwSt."));
  ul.append(li);
 }
 ziel.append(ul);
}

/* ===== Mein Konto (nur konto.html) ===== */
const kontoGast=$("#kontoGast");
if(kontoGast){
 const kontoBereich=$("#kontoBereich"),profilForm=$("#profilForm");
 const PROFIL_FELDER=["vorname","nachname","telefon","strasse","hausnummer","plz","ort","land"];
 const hinweis=(id,text)=>{$(id).textContent=text||""};

 /* Je nach Anmeldung: Formulare ODER Mein Konto zeigen */
 async function kontoZeigen(){
  const s=await sitzungHolen();
  kopfAnmeldung();
  kontoGast.hidden=!!s;kontoBereich.hidden=!s;
  if(!s)return;
  $("#kontoEmail").textContent=s.email||"";
  try{
   const [p]=await dbAlsNutzer("profiles?select="+PROFIL_FELDER.join(",")+",rolle&user_id=eq."+encodeURIComponent(s.user_id));
   if(p){
    for(const f of PROFIL_FELDER)profilForm.elements[f].value=p[f]||"";
    $("#kontoRolle").textContent=p.rolle==="admin"?"Admin (Verwaltung)":"Kundenkonto";
    if(p.rolle!==s.rolle){s.rolle=p.rolle;loginSpeichern(s);kopfAnmeldung()}
   }else $("#kontoRolle").textContent="Kundenkonto";
  }catch(f){hinweis("#profilFehler","Name und Adresse konnten nicht geladen werden.")}
  try{
   /* nur die EIGENEN Bestellungen (auch für Admins, die sonst alle sehen dürften) */
   const liste=await dbAlsNutzer("bestellungen?select=bestellung_id,bestellt_am,status,bestellpositionen(produktname,menge,einzelpreis_cent)&user_id=eq."+encodeURIComponent(s.user_id)+"&order=bestellt_am.desc");
   bestellungenZeigen($("#meineBestellungen"),liste,false);
  }catch(f){$("#meineBestellungen").textContent="Bestellungen konnten nicht geladen werden."}
 }

 /* Anmelden */
 $("#anmeldenForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.currentTarget,knopf=form.querySelector("button");
  hinweis("#anmeldenFehler","");knopf.disabled=true;
  try{
   const j=await authAnfrage("token?grant_type=password",{email:form.elements.email.value.trim(),password:form.elements.passwort.value});
   loginSpeichern(sitzungBauen(j));
   form.reset();
   await kontoZeigen();                      /* holt auch die Rolle – erst danach zählen (Admin zählt nicht) */
   zaehlen("login");
   meldung("Sie sind angemeldet.");
   $("#kontoTitel").focus();
  }catch(f){hinweis("#anmeldenFehler",authFehlerText(f))}
  finally{knopf.disabled=false}
 });

 /* Registrieren: Vor- und Nachname gehen als "data" mit – daraus legt der
    Trigger in der Datenbank das Profil an (siehe supabase/schema.sql) */
 $("#registrierenForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const form=e.currentTarget,knopf=form.querySelector("button");
  const wert=n=>form.elements[n].value.trim();
  hinweis("#registrierenFehler","");knopf.disabled=true;
  try{
   const j=await authAnfrage("signup",{email:wert("email"),password:form.elements.passwort.value,
    data:{vorname:wert("vorname"),nachname:wert("nachname")}});
   form.reset();
   zaehlen("sign_up");
   if(j.access_token){                       /* ohne E-Mail-Bestätigung: sofort angemeldet */
    loginSpeichern(sitzungBauen(j));
    await kontoZeigen();
    meldung("Willkommen! Ihr Konto ist angelegt.");
    $("#kontoTitel").focus();
   }else{                                    /* mit E-Mail-Bestätigung */
    hinweis("#registrierenFehler","Fast geschafft: Bitte bestätigen Sie Ihre E-Mail-Adresse über den Link in der E-Mail. Danach können Sie sich anmelden.");
   }
  }catch(f){hinweis("#registrierenFehler",authFehlerText(f))}
  finally{knopf.disabled=false}
 });

 /* Abmelden: Token bei Supabase ungültig machen und hier löschen */
 $("#abmelden").addEventListener("click",async()=>{
  const s=loginLaden();
  if(s){try{await authAnfrage("logout",{},s.access_token)}catch(f){}}
  loginSpeichern(null);profilForm.reset();hinweis("#profilFehler","");
  await kontoZeigen();
  meldung("Sie sind abgemeldet.");
  $("#kontoTitel").focus();
 });

 /* Name und Adresse speichern. Die Rolle fehlt hier absichtlich:
    Die Datenbank erlaubt nur diese Spalten (grant update (...) in schema.sql). */
 profilForm.addEventListener("submit",async e=>{
  e.preventDefault();
  const knopf=profilForm.querySelector("button");
  hinweis("#profilFehler","");
  const daten={};
  for(const f of PROFIL_FELDER){const v=profilForm.elements[f].value.trim();daten[f]=v===""?null:v}
  if(daten.land)daten.land=daten.land.toUpperCase();
  if(daten.land&&!/^[A-Z]{2}$/.test(daten.land)){hinweis("#profilFehler","Land bitte mit 2 Buchstaben angeben, z. B. DE oder GR.");return}
  knopf.disabled=true;
  try{
   const s=await sitzungHolen();
   if(!s)throw Object.assign(new Error("Nicht angemeldet"),{code:"nicht_angemeldet"});
   const neu=await dbAlsNutzer("profiles?user_id=eq."+encodeURIComponent(s.user_id),{methode:"PATCH",daten});
   if(!neu.length)throw new Error("Nichts gespeichert");
   profilForm.elements.land.value=daten.land||"";
   meldung("Name und Adresse gespeichert.");
  }catch(f){
   if(f.code==="nicht_angemeldet"){await kontoZeigen();meldung("Bitte erneut anmelden.")}
   else hinweis("#profilFehler","Speichern hat nicht geklappt. Bitte später erneut versuchen.");
  }
  finally{knopf.disabled=false}
 });

 kontoZeigen();
 window.addEventListener("pageshow",e=>{if(e.persisted)kontoZeigen()});
}

/* ===== Verwaltung (nur admin.html) =====
   Die Seite selbst ist für jeden aufrufbar – die DATEN schützt die Datenbank:
   Ohne Admin-Rolle liefert sie keine fremden Profile und Bestellungen aus
   und lässt keine Preisänderung zu (RLS in supabase/schema.sql). */
const adminBereich=$("#adminBereich");
if(adminBereich){
 const adminInfo=$("#adminInfo");
 const keinZugang=(text,mitLogin)=>{
  adminInfo.hidden=false;adminBereich.hidden=true;
  $("#adminText").textContent=text;$("#adminLogin").hidden=!mitLogin;
 };
 /* "89,00" oder "89.5" -> 8900 bzw. 8950 Cent (ohne Kommazahl-Rundungsfehler) */
 const centAusEuro=t=>{const m=String(t).trim().match(/^(\d{1,5})(?:[.,](\d{1,2}))?$/);return m?Number(m[1])*100+Number((m[2]||"0").padEnd(2,"0")):null};

 function adminProdukteZeigen(liste){
  const ziel=$("#adminProdukte");ziel.replaceChildren();
  for(const p of liste){
   const form=neuesEl("form","admin-produkt");form.dataset.id=p.produkt_id;
   const preisLabel=neuesEl("label",null,"Preis in € ");
   const preis=neuesEl("input");preis.name="preis";preis.inputMode="decimal";preis.required=true;preis.value=euroFeld(p.preis_cent);
   preisLabel.append(preis);
   const aktivLabel=neuesEl("label","check");
   const aktiv=neuesEl("input");aktiv.type="checkbox";aktiv.name="aktiv";aktiv.checked=p.aktiv;
   aktivLabel.append(aktiv," Aktiv (im Shop sichtbar)");
   const knopf=neuesEl("button","btn blue","Speichern");knopf.type="submit";knopf.append(neuesEl("span","sr-only",": "+p.name));
   const fehler=neuesEl("p","form-fehler");fehler.setAttribute("role","alert");
   form.append(neuesEl("h3",null,p.name),neuesEl("p","small","Seite: produkte/"+p.slug+".html"),preisLabel,aktivLabel,knopf,fehler);
   ziel.append(form);
  }
 }

 function profileZeigen(liste){
  const ziel=$("#adminProfile");ziel.replaceChildren();
  if(!liste.length){ziel.append(neuesEl("p",null,"Noch keine Profile."));return}
  const ul=neuesEl("ul","profil-liste");
  for(const p of liste){
   const li=neuesEl("li");
   li.append(neuesEl("strong",null,[p.vorname,p.nachname].filter(Boolean).join(" ")||"(ohne Namen)"),
    neuesEl("span",null," – "+(p.rolle==="admin"?"Admin":"Kundenkonto")+(p.ort?" – "+p.ort:"")+" – seit "+datumFormat.format(new Date(p.angelegt_am))));
   ul.append(li);
  }
  ziel.append(ul);
 }

 /* ----- Tab "Übersicht" (Dashboard): fasst zusammen, was die anderen Teile laden -----
    dash = Zwischenspeicher der geladenen Daten. null = (noch) nicht verfügbar. */
 const dash={produkte:[],bestellungen:[],profile:[],anfragen:null,stat:null,tage:7};
 function balkenListe(ziel,eintraege,leerText){
  const max=Math.max(1,...eintraege.map(e=>e.wert));
  ziel.replaceChildren(...(eintraege.length?eintraege.map(e=>{
   const li=neuesEl("li");
   li.append(neuesEl("span",null,e.text));
   const balken=neuesEl("div","balken");balken.setAttribute("aria-hidden","true");
   const fuell=neuesEl("i");fuell.style.width=Math.round(e.wert/max*100)+"%";
   balken.append(fuell);li.append(balken);
   return li;
  }):[neuesEl("li",null,leerText)]));
 }
 function uebersichtZeigen(){
  const zahlFormat=new Intl.NumberFormat("de-DE");
  const gueltig=dash.bestellungen.filter(b=>b.status!=="storniert");
  const umsatz=gueltig.reduce((s,b)=>s+(b.bestellpositionen||[]).reduce((t,p)=>t+p.menge*p.einzelpreis_cent,0),0);
  const offen=dash.anfragen?dash.anfragen.filter(a=>!a.erledigt):[];
  const aktiv=dash.produkte.filter(p=>p.aktiv).length;
  const kunden=dash.profile.filter(p=>p.rolle!=="admin").length;
  const st=dash.stat;
  const offenKachel=kennzahl(dash.anfragen?zahlFormat.format(offen.length):"–","Offene Anfragen",
   dash.anfragen?dash.anfragen.length+" insgesamt":"Tabelle fehlt noch");
  if(offen.length)offenKachel.classList.add("hinweis");   /* gelber Rand: es gibt etwas zu tun */
  $("#uebKennzahlen").replaceChildren(
   offenKachel,
   kennzahl(zahlFormat.format(gueltig.length),"Bestellungen",dash.bestellungen.length-gueltig.length+" storniert"),
   kennzahl(euro(umsatz),"Umsatz","inkl. MwSt., ohne Stornos"),
   kennzahl(zahlFormat.format(kunden),"Kundenkonten"),
   kennzahl(aktiv+" / "+dash.produkte.length,"Aktive Angebote"),
   kennzahl(st?zahlFormat.format(st.besuche||0):"–","Besuche ("+dash.tage+" Tage)",st?"nur mit Einwilligung":"Statistik nicht geladen"),
   kennzahl(st&&st.besuche?prozent.format(((st.trichter.find(s=>s.schritt==="In den Warenkorb")||{besuche:0}).besuche)/st.besuche):"–","Warenkorb-Quote ("+dash.tage+" Tage)"));
  diagrammZeigen();
  /* Neueste offene Anfragen (höchstens 3) */
  $("#uebAnfragen").replaceChildren(...(dash.anfragen===null?[neuesEl("li",null,"Anfragen sind noch nicht eingerichtet.")]
   :offen.length?offen.slice(0,3).map(a=>{
    const li=neuesEl("li");
    li.append(neuesEl("strong",null,a.name),neuesEl("span",null," – "+datumFormat.format(new Date(a.erstellt_am))+(a.nachricht?": „"+(a.nachricht.length>80?a.nachricht.slice(0,80)+" …":a.nachricht)+"“":"")));
    return li;
   }):[neuesEl("li",null,"Keine offenen Anfragen – alles erledigt.")]));
  /* Meistgebuchte Angebote (Top 5, nach Menge) */
  const menge={};
  for(const b of gueltig)for(const p of b.bestellpositionen||[])menge[p.produktname]=(menge[p.produktname]||0)+p.menge;
  balkenListe($("#uebBestseller"),Object.entries(menge).sort((a,b)=>b[1]-a[1]).slice(0,5)
   .map(([name,m])=>({text:name+": "+m+" ×",wert:m})),"Noch keine Bestellungen.");
  /* Bestellungen nach Status */
  const STATUS=["offen","bezahlt","erledigt","storniert"];
  balkenListe($("#uebStatus"),dash.bestellungen.length?STATUS.map(s=>{
   const n=dash.bestellungen.filter(b=>b.status===s).length;
   return {text:s[0].toUpperCase()+s.slice(1)+": "+n,wert:n};
  }):[],"Noch keine Bestellungen.");
  $("#uebStand").textContent="Stand: "+datumFormat.format(new Date());
 }
 /* Diagramm: eine Säule pro Tag. Höhe = Anteil am höchsten Tageswert.
    Blau = Besuche, grün (darin) = Besuche mit „In den Warenkorb“. */
 function diagrammZeigen(){
  const st=dash.stat,tage=st&&Array.isArray(st.pro_tag)?st.pro_tag:[];
  $("#diaTitel").textContent="Besuche pro Tag – letzte "+dash.tage+" Tage";
  const saeulen=$("#diaSaeulen"),achse=$("#diaAchse"),tabelle=$("#diaTabelle");
  if(!tage.length){
   saeulen.replaceChildren();achse.replaceChildren();
   tabelle.replaceChildren();
   $("#diaMax").textContent=st?"Bitte supabase/statistik.sql erneut ausführen, damit das Diagramm Daten bekommt.":"Statistik nicht geladen.";
   return;
  }
  const max=Math.max(1,...tage.map(t=>t.besuche));
  const kurz=new Intl.DateTimeFormat("de-DE",{day:"2-digit",month:"2-digit"});
  const lang=new Intl.DateTimeFormat("de-DE",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"});
  const mittel=new Intl.DateTimeFormat("de-DE",{weekday:"short",day:"2-digit",month:"2-digit"});
  const datum=t=>new Date(t.tag+"T12:00");
  const jederWievielte=tage.length>10?5:1;   /* bei 30 Tagen nur jedes 5. Datum beschriften */
  $("#diaMax").textContent="· höchster Tageswert: "+max;
  saeulen.replaceChildren(...tage.map(t=>{
   const tag=neuesEl("div","tag");
   tag.title=lang.format(datum(t))+": "+t.besuche+" Besuche, "+t.warenkorb+" mit Warenkorb";
   const s=neuesEl("div","saeule");s.style.height=(t.besuche/max*100)+"%";
   if(!t.besuche)s.style.opacity=".25";
   const k=neuesEl("div","korb");k.style.height=(t.besuche?t.warenkorb/t.besuche*100:0)+"%";
   s.append(k);
   if(t.besuche&&tage.length<=10)s.append(neuesEl("span","wert",String(t.besuche)));
   tag.append(s);
   return tag;
  }));
  achse.replaceChildren(...tage.map((t,i)=>neuesEl("span",null,(tage.length-1-i)%jederWievielte===0?kurz.format(datum(t)):"")));
  tabelle.replaceChildren(...tage.slice().reverse().map(t=>{
   const tr=neuesEl("tr");
   tr.append(neuesEl("td",null,mittel.format(datum(t))),neuesEl("td",null,String(t.besuche)),neuesEl("td",null,String(t.warenkorb)));
   return tr;
  }));
 }
 async function stat7Laden(){
  try{dash.stat=await dbAlsNutzer("rpc/statistik",{methode:"POST",daten:{tage:dash.tage}})}catch(f){dash.stat=null}
  uebersichtZeigen();
 }
 $("#panelUebersicht .diagramm .filter").addEventListener("click",e=>{
  const b=e.target.closest("[data-dash-tage]");if(!b)return;
  dash.tage=Number(b.dataset.dashTage);
  $$("#panelUebersicht [data-dash-tage]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
  stat7Laden();
 });
 /* Lädt Produkte, Bestellungen und Profile (Pflicht) – Anfragen und Statistik getrennt,
    damit ein Fehler dort nicht die ganze Seite blockiert */
 async function verwaltungLaden(){
  const [produkte,bestellungen,profile]=await Promise.all([
   dbAlsNutzer("produkte?select=produkt_id,slug,name,preis_cent,aktiv&order=produkt_id"),
   dbAlsNutzer("bestellungen?select=bestellung_id,user_id,bestellt_am,status,rechnung_name,rechnung_email,rechnung_ort,bestellpositionen(produktname,menge,einzelpreis_cent)&order=bestellt_am.desc"),
   dbAlsNutzer("profiles?select=vorname,nachname,ort,rolle,angelegt_am&order=angelegt_am")
  ]);
  Object.assign(dash,{produkte,bestellungen,profile});
  adminProdukteZeigen(produkte);
  bestellungenZeigen($("#adminBestellungen"),bestellungen,true);
  profileZeigen(profile);
  uebersichtZeigen();
  anfragenLaden();stat7Laden();
 }
 $("#uebNeu").addEventListener("click",async()=>{
  $("#uebStand").textContent="Wird geladen …";
  try{await verwaltungLaden();meldung("Dashboard aktualisiert.")}
  catch(f){$("#uebStand").textContent="Konnte nicht geladen werden – bitte erneut anmelden."}
 });
 $("#uebZuAnfragen").addEventListener("click",()=>{
  tabWaehlen($("#tabVerwaltung"),false);
  $("#admAnfTitel").scrollIntoView({block:"start"});
 });

 /* ----- Anfragen aus dem Kontaktformular ----- */
 const tagFormat=new Intl.DateTimeFormat("de-DE",{dateStyle:"medium"});
 function anfragenZeigen(liste){
  const ziel=$("#adminAnfragen");ziel.replaceChildren();
  const offen=liste.filter(a=>!a.erledigt).length;
  $("#anfragenZahl").textContent=liste.length?"("+offen+" offen)":"";
  if(!liste.length){ziel.append(neuesEl("p",null,"Noch keine Anfragen."));return}
  const ul=neuesEl("ul","bestell-liste");
  for(const a of liste){
   const li=neuesEl("li","bestellung anfrage"+(a.erledigt?" erledigt":""));
   li.dataset.id=a.anfrage_id;
   const mail=neuesEl("a",null,a.email);mail.href="mailto:"+a.email;
   const kopf=neuesEl("p",null);kopf.append(mail," · "+a.zielgruppe+(a.ankunft?" · Ankunft: "+tagFormat.format(new Date(a.ankunft+"T12:00")):""));
   li.append(neuesEl("h3",null,a.name),
    neuesEl("p","small",datumFormat.format(new Date(a.erstellt_am))+" · "+(a.erledigt?"erledigt":"offen")
     +(a.quelle==="chat"?" · aus dem KI-Chat":"")),
    kopf,
    neuesEl("p","anfrage-text",a.nachricht||"(keine Nachricht)"));
   const knoepfe=neuesEl("div","anfrage-knoepfe");
   const k1=neuesEl("button","btn line",a.erledigt?"Wieder auf offen":"Als erledigt markieren");
   k1.type="button";k1.dataset.aktion="erledigt";k1.dataset.wert=String(!a.erledigt);
   const k2=neuesEl("button","btn line","Löschen");k2.type="button";k2.dataset.aktion="loeschen";
   k2.setAttribute("aria-label","Anfrage von "+a.name+" löschen");
   knoepfe.append(k1,k2);li.append(knoepfe);
   ul.append(li);
  }
  ziel.append(ul);
 }
 async function anfragenLaden(){
  const ziel=$("#adminAnfragen");
  try{
   /* select=* : liefert auch "quelle" (Tag 54), falls die Spalte schon eingerichtet ist */
   dash.anfragen=await dbAlsNutzer("anfragen?select=*&order=erstellt_am.desc");
   anfragenZeigen(dash.anfragen);uebersichtZeigen();chatAnfragenZeigen();
  }catch(f){
   dash.anfragen=null;uebersichtZeigen();
   ziel.replaceChildren(neuesEl("p",null,/404/.test(f.message)
    ?"Die Anfragen sind noch nicht eingerichtet: Bitte supabase/anfragen.sql im SQL Editor ausführen."
    :"Die Anfragen konnten nicht geladen werden ("+f.message+")."));
  }
 }
 $("#adminAnfragen").addEventListener("click",async e=>{
  const b=e.target.closest("button[data-aktion]");if(!b)return;
  const li=b.closest("li"),id=encodeURIComponent(li.dataset.id),name=li.querySelector("h3").textContent;
  if(b.dataset.aktion==="loeschen"&&!confirm("Anfrage von "+name+" endgültig löschen?"))return;
  b.disabled=true;
  try{
   const pfad="anfragen?anfrage_id=eq."+id;
   const r=b.dataset.aktion==="loeschen"
    ?await dbAlsNutzer(pfad,{methode:"DELETE"})
    :await dbAlsNutzer(pfad,{methode:"PATCH",daten:{erledigt:b.dataset.wert==="true"}});
   if(!r.length)throw new Error("Nichts geändert");
   meldung(b.dataset.aktion==="loeschen"?"Anfrage von "+name+" gelöscht.":"Anfrage von "+name+(r[0].erledigt?" als erledigt markiert.":" wieder offen."));
   await anfragenLaden();
  }catch(f){meldung("Das hat nicht geklappt. Bitte erneut anmelden oder später versuchen.");b.disabled=false}
 });

 /* Produkt speichern: Preis (in Cent) und aktiv/inaktiv */
 $("#adminProdukte").addEventListener("submit",async e=>{
  const form=e.target.closest("form.admin-produkt");if(!form)return;
  e.preventDefault();
  const fehler=form.querySelector(".form-fehler"),knopf=form.querySelector("button"),name=form.querySelector("h3").textContent;
  fehler.textContent="";
  const cent=centAusEuro(form.elements.preis.value);
  if(cent===null){fehler.textContent="Preis bitte als Zahl angeben, z. B. 89,00.";form.elements.preis.focus();return}
  knopf.disabled=true;
  try{
   const neu=await dbAlsNutzer("produkte?produkt_id=eq."+encodeURIComponent(form.dataset.id),{methode:"PATCH",daten:{preis_cent:cent,aktiv:form.elements.aktiv.checked}});
   if(!neu.length)throw new Error("Nichts gespeichert");
   form.elements.preis.value=euroFeld(neu[0].preis_cent);
   meldung("Gespeichert: "+name+", "+euro(neu[0].preis_cent)+(neu[0].aktiv?", aktiv.":", inaktiv."));
  }catch(f){fehler.textContent="Speichern hat nicht geklappt. Bitte erneut anmelden oder später versuchen."}
  finally{knopf.disabled=false}
 });

 /* ----- Tabs "Verwaltung" und "Statistik" (Pfeiltasten wechseln den Tab) ----- */
 const tabs=[...document.querySelectorAll(".admin-tabs [role='tab']")];
 let statistikGeladen=false,chatGeladen=false,inhalteGeladen=false;
 function tabWaehlen(tab,fokus){
  for(const t of tabs){
   const an=t===tab;
   t.setAttribute("aria-selected",String(an));t.tabIndex=an?0:-1;
   document.getElementById(t.getAttribute("aria-controls")).hidden=!an;
  }
  if(fokus)tab.focus();
  if(tab.id==="tabStatistik"&&!statistikGeladen){statistikGeladen=true;statistikLaden()}
  if(tab.id==="tabChatbot"&&!chatGeladen){chatGeladen=true;chatbotLaden()}
  if(tab.id==="tabInhalte"&&!inhalteGeladen){inhalteGeladen=true;inhalteLaden()}
 }
 tabs.forEach((t,i)=>{
  t.addEventListener("click",()=>tabWaehlen(t,false));
  t.addEventListener("keydown",e=>{
   if(e.key!=="ArrowRight"&&e.key!=="ArrowLeft")return;
   e.preventDefault();
   tabWaehlen(tabs[(i+(e.key==="ArrowRight"?1:tabs.length-1))%tabs.length],true);
  });
 });

 /* ----- Statistik laden und zeigen ----- */
 const prozent=new Intl.NumberFormat("de-DE",{style:"percent",maximumFractionDigits:1});
 const zahl=new Intl.NumberFormat("de-DE");
 const anteil=(teil,ganz)=>ganz?prozent.format(teil/ganz):"–";
 const EREIGNIS_TEXT={page_view:"Seite aufgerufen",view_item:"Produktseite angesehen",add_to_cart:"In den Warenkorb gelegt",
  remove_from_cart:"Aus dem Warenkorb entfernt",view_cart:"Warenkorb angesehen",generate_lead:"Demo-Anfrage abgesendet",sign_up:"Konto angelegt",login:"Angemeldet"};
 let statTage=30;

 function kennzahl(wert,titel,zusatz){
  const k=neuesEl("div","kennzahl");
  k.append(neuesEl("b",null,wert),neuesEl("span",null,titel));
  if(zusatz)k.append(neuesEl("small",null,zusatz));
  return k;
 }

 function statistikZeigen(d){
  const besuche=d.besuche||0;
  const schritt=n=>(d.trichter.find(s=>s.schritt===n)||{besuche:0}).besuche;
  const imKorb=schritt("In den Warenkorb"),anfragen=schritt("Demo-Anfrage");
  $("#statHinweis").textContent=(besuche?"":"Noch keine Ereignisse in diesem Zeitraum. ")+
   "Zeitraum: letzte "+d.tage+" Tage · Stand: "+datumFormat.format(new Date(d.stand));
  $("#statKennzahlen").replaceChildren(
   kennzahl(zahl.format(besuche),"Besuche"),
   kennzahl(zahl.format(d.seitenaufrufe||0),"Seitenaufrufe"),
   kennzahl(anteil(imKorb,besuche),"Warenkorb-Quote",imKorb+" von "+besuche+" Besuchen"),
   kennzahl(anteil(anfragen,besuche),"Anfrage-Quote",anfragen+" von "+besuche+" Besuchen"),
   /* Abbruch im Warenkorb (Tag 56): rechnet die Datenbank aus (statistik.sql) */
   d.abbruch_warenkorb
    ?kennzahl(d.abbruch_warenkorb.quote==null?"–":prozent.format(d.abbruch_warenkorb.quote),"Abbruch im Warenkorb",
      d.abbruch_warenkorb.abgebrochen+" von "+d.abbruch_warenkorb.im_warenkorb+" Besuchen mit Warenkorb ohne Anfrage")
    :kennzahl("–","Abbruch im Warenkorb","Bitte supabase/statistik.sql erneut ausführen"));
  /* Trichter: Balkenbreite = Anteil an allen Besuchen */
  $("#statTrichter").replaceChildren(...d.trichter.map(s=>{
   const li=neuesEl("li");
   li.append(neuesEl("span",null,s.schritt+": "+s.besuche+" "+(s.besuche===1?"Besuch":"Besuche")+" ("+anteil(s.besuche,besuche)+")"));
   const balken=neuesEl("div","balken");balken.setAttribute("aria-hidden","true");
   const fuell=neuesEl("i");fuell.style.width=(besuche?Math.round(s.besuche/besuche*100):0)+"%";
   balken.append(fuell);li.append(balken);
   return li;
  }));
  const angebote=d.angebote||[];
  $("#statAngebote").replaceChildren(...(angebote.length?angebote.map(a=>{
   const li=neuesEl("li");
   li.append(neuesEl("strong",null,a.name),neuesEl("span",null," – angesehen: "+a.angesehen+" · in den Warenkorb: "+a.warenkorb));
   return li;
  }):[neuesEl("li",null,"Noch keine Angebote angesehen.")]));
  const je=d.je_ereignis||{};
  $("#statJe").replaceChildren(...Object.keys(EREIGNIS_TEXT).map(n=>{
   const li=neuesEl("li");
   li.append(neuesEl("strong",null,EREIGNIS_TEXT[n]),neuesEl("span",null," ("+n+"): "+(je[n]||0)));
   return li;
  }));
 }

 async function statistikLaden(){
  const hinweis=$("#statHinweis");
  hinweis.textContent="Wird geladen …";
  try{
   statistikZeigen(await dbAlsNutzer("rpc/statistik",{methode:"POST",daten:{tage:statTage}}));
  }catch(f){
   hinweis.textContent=/404/.test(f.message)
    ?"Die Statistik ist noch nicht eingerichtet: Bitte supabase/statistik.sql im SQL Editor ausführen."
    :"Die Statistik konnte nicht geladen werden ("+f.message+").";
  }
 }
 $("#panelStatistik .filter").addEventListener("click",e=>{
  const b=e.target.closest("[data-tage]");
  if(b){
   statTage=Number(b.dataset.tage);
   $$("#panelStatistik [data-tage]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
  }else if(!e.target.closest("#statNeu"))return;
  statistikLaden();
 });
 /* Testdaten löschen (Tag 56): nur der Admin darf das – die Datenbank prüft es (RLS).
    Supabase verlangt bei DELETE einen Filter; "ereignis_id ist nicht leer" trifft alle Zeilen. */
 const statLoeschen=$("#statLoeschen");
 if(statLoeschen)statLoeschen.addEventListener("click",async()=>{
  if(!confirm("Wirklich ALLE gezählten Ereignisse endgültig löschen? Das kann nicht rückgängig gemacht werden."))return;
  statLoeschen.disabled=true;
  try{
   const weg=await dbAlsNutzer("ereignisse?ereignis_id=not.is.null",{methode:"DELETE"});
   meldung(weg.length?weg.length+" Ereignisse gelöscht.":"Nichts gelöscht. Gibt es noch Ereignisse, bitte supabase/statistik.sql erneut ausführen (Löschrecht für den Admin).");
   statistikLaden();
  }catch(f){meldung("Löschen hat nicht geklappt ("+f.message+").")}
  finally{statLoeschen.disabled=false}
 });

 /* ----- Tab "Inhalte" (CMS, Tag 56): anlegen, bearbeiten, veröffentlichen, löschen -----
    Tabelle "inhalte" (supabase/cms.sql). Der Admin sieht auch Entwürfe; ob er
    ändern darf, entscheidet die Datenbank (RLS), nicht dieses JavaScript. */
 const cmsForm=$("#cmsForm");
 const ART_TEXT={ticker:"Liveticker",banner:"Aktionsbanner",faq:"Häufige Frage"};
 let cmsInhalte=[],cmsBearbeiteId=null;
 /* <input type="datetime-local"> kennt keine Zeitzone: umrechnen von/zu ISO (mit Zeitzone) */
 const zuLokal=iso=>{if(!iso)return "";const d=new Date(iso);return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)};
 const zuIso=wert=>wert?new Date(wert).toISOString():null;
 function cmsStatus(x){
  const jetzt=Date.now();
  if(!x.veroeffentlicht)return ["Entwurf","entwurf"];
  if(x.sichtbar_ab&&new Date(x.sichtbar_ab)>jetzt)return ["Geplant ab "+datumFormat.format(new Date(x.sichtbar_ab)),"geplant"];
  if(x.sichtbar_bis&&new Date(x.sichtbar_bis)<=jetzt)return ["Abgelaufen","abgelaufen"];
  return ["Im Shop sichtbar","sichtbar"];
 }
 function cmsListeZeigen(){
  const liste=$("#cmsListe");
  $("#cmsHinweis").textContent=cmsInhalte.length?cmsInhalte.length+" Inhalte. Änderungen sind sofort im Shop (Seite neu laden).":"Noch keine Inhalte. Legen Sie oben den ersten an.";
  liste.replaceChildren(...Object.keys(ART_TEXT).map(art=>{
   const teil=cmsInhalte.filter(x=>x.art===art);
   const block=neuesEl("div","cms-gruppe");
   block.append(neuesEl("h3",null,ART_TEXT[art]+" ("+teil.length+")"));
   const ul=neuesEl("ul","cms-liste");
   teil.forEach(x=>{
    const [statusText,statusKlasse]=cmsStatus(x);
    const li=neuesEl("li","cms-eintrag");li.dataset.id=x.inhalt_id;
    li.append(neuesEl("span","cms-status "+statusKlasse,statusText));
    if(x.titel)li.append(neuesEl("strong",null,x.titel));
    li.append(neuesEl("p",null,x.text));
    const zeit=[x.sichtbar_ab?"ab "+datumFormat.format(new Date(x.sichtbar_ab)):"",x.sichtbar_bis?"bis "+datumFormat.format(new Date(x.sichtbar_bis)):""].filter(Boolean).join(" ");
    li.append(neuesEl("small",null,"Reihenfolge "+x.reihenfolge+(zeit?" · "+zeit:"")+" · geändert "+datumFormat.format(new Date(x.geaendert_am))));
    const knoepfe=neuesEl("div","cms-knoepfe");
    const knopf=(text,aktion,klasse)=>{const b=neuesEl("button","btn "+(klasse||"line"),text);b.type="button";b.dataset.aktion=aktion;return b};
    knoepfe.append(knopf("Bearbeiten","bearbeiten"),
     knopf(x.veroeffentlicht?"Zurückziehen (Entwurf)":"Veröffentlichen",x.veroeffentlicht?"zurueckziehen":"veroeffentlichen",x.veroeffentlicht?"line":"blue"),
     knopf("Löschen","loeschen"));
    li.append(knoepfe);ul.append(li);
   });
   if(!teil.length)ul.append(neuesEl("li",null,"Keine Einträge."));
   block.append(ul);return block;
  }));
 }
 async function inhalteLaden(){
  $("#cmsHinweis").textContent="Wird geladen …";
  try{
   cmsInhalte=await dbAlsNutzer("inhalte?select=*&order=art,reihenfolge,inhalt_id");
   cmsListeZeigen();
  }catch(f){
   $("#cmsHinweis").textContent=/404/.test(f.message)
    ?"Das CMS ist noch nicht eingerichtet: Bitte supabase/cms.sql im SQL Editor ausführen."
    :"Die Inhalte konnten nicht geladen werden ("+f.message+").";
  }
 }
 function cmsFormLeeren(){
  cmsBearbeiteId=null;cmsForm.reset();
  $("#cmsFormTitel").textContent="Neuer Inhalt";$("#cmsSpeichern").textContent="Anlegen";
  $("#cmsAbbrechen").hidden=true;$("#cmsFehler").textContent="";$("#cmsZeichen").textContent="0 / 1000 Zeichen";
 }
 if(cmsForm){
  const textFeld=cmsForm.elements.text;
  const zeichenZeigen=()=>{const max=cmsForm.elements.art.value==="ticker"?200:1000;$("#cmsZeichen").textContent=textFeld.value.length+" / "+max+" Zeichen"};
  textFeld.addEventListener("input",zeichenZeigen);
  cmsForm.elements.art.addEventListener("change",zeichenZeigen);
  $("#cmsAbbrechen").addEventListener("click",cmsFormLeeren);
  cmsForm.addEventListener("submit",async e=>{
   e.preventDefault();
   const f=cmsForm.elements,fehler=$("#cmsFehler");
   const daten={art:f.art.value,titel:f.titel.value.trim()||null,text:f.text.value.trim(),
    veroeffentlicht:f.veroeffentlicht.checked,sichtbar_ab:zuIso(f.sichtbar_ab.value),sichtbar_bis:zuIso(f.sichtbar_bis.value),
    reihenfolge:Number.parseInt(f.reihenfolge.value,10)};
   /* Gleiche Regeln wie in der Datenbank – hier nur für eine verständliche Meldung */
   const max=daten.art==="ticker"?200:1000;
   const problem=!daten.text?"Bitte einen Text eingeben.":
    daten.text.length>max?"Der Text ist zu lang (höchstens "+max+" Zeichen).":
    daten.art==="faq"&&!daten.titel?"Bei einer häufigen Frage bitte die Frage als Titel eintragen.":
    !Number.isInteger(daten.reihenfolge)||daten.reihenfolge<0?"Bitte bei Reihenfolge eine ganze Zahl ab 0 eintragen.":
    daten.sichtbar_ab&&daten.sichtbar_bis&&new Date(daten.sichtbar_bis)<=new Date(daten.sichtbar_ab)?"„Sichtbar bis“ muss nach „Sichtbar ab“ liegen.":"";
   fehler.textContent=problem;if(problem)return;
   const knopf=$("#cmsSpeichern");knopf.disabled=true;
   try{
    const r=cmsBearbeiteId
     ?await dbAlsNutzer("inhalte?inhalt_id=eq."+encodeURIComponent(cmsBearbeiteId),{methode:"PATCH",daten})
     :await dbAlsNutzer("inhalte",{methode:"POST",daten});
    if(!r.length)throw new Error("Nichts gespeichert");
    meldung(cmsBearbeiteId?"Inhalt gespeichert.":"Inhalt angelegt"+(daten.veroeffentlicht?" und veröffentlicht.":" (Entwurf)."));
    cmsFormLeeren();await inhalteLaden();
   }catch(err){fehler.textContent="Speichern hat nicht geklappt ("+err.message+"). Ist supabase/cms.sql ausgeführt und sind Sie als Admin angemeldet?"}
   finally{knopf.disabled=false}
  });
  $("#cmsListe").addEventListener("click",async e=>{
   const b=e.target.closest("button[data-aktion]");if(!b)return;
   const id=b.closest("li").dataset.id,x=cmsInhalte.find(i=>String(i.inhalt_id)===id);if(!x)return;
   if(b.dataset.aktion==="bearbeiten"){
    const f=cmsForm.elements;cmsBearbeiteId=id;
    f.art.value=x.art;f.titel.value=x.titel||"";f.text.value=x.text;f.veroeffentlicht.checked=x.veroeffentlicht;
    f.sichtbar_ab.value=zuLokal(x.sichtbar_ab);f.sichtbar_bis.value=zuLokal(x.sichtbar_bis);f.reihenfolge.value=x.reihenfolge;
    $("#cmsFormTitel").textContent="Inhalt bearbeiten";$("#cmsSpeichern").textContent="Speichern";
    $("#cmsAbbrechen").hidden=false;$("#cmsFehler").textContent="";f.text.dispatchEvent(new Event("input"));
    cmsForm.scrollIntoView({behavior:"smooth",block:"start"});f.text.focus({preventScroll:true});
    return;
   }
   if(b.dataset.aktion==="loeschen"&&!confirm("Diesen Inhalt endgültig löschen?"))return;
   b.disabled=true;
   try{
    const pfad="inhalte?inhalt_id=eq."+encodeURIComponent(id);
    const r=b.dataset.aktion==="loeschen"
     ?await dbAlsNutzer(pfad,{methode:"DELETE"})
     :await dbAlsNutzer(pfad,{methode:"PATCH",daten:{veroeffentlicht:b.dataset.aktion==="veroeffentlichen"}});
    if(!r.length)throw new Error("Nichts geändert");
    meldung(b.dataset.aktion==="loeschen"?"Inhalt gelöscht.":b.dataset.aktion==="veroeffentlichen"?"Inhalt veröffentlicht.":"Inhalt zurückgezogen (jetzt Entwurf).");
    if(String(cmsBearbeiteId)===id)cmsFormLeeren();
    await inhalteLaden();
   }catch(err){meldung("Das hat nicht geklappt ("+err.message+").");b.disabled=false}
  });
 }

 /* ----- Tab "Chatbot" (Tag 54): Kosten, Tokens, Fehler und Anfragen aus dem Chat -----
    Die Zahlen rechnet die Datenbank-Funktion chat_auswertung (supabase/chat_dashboard.sql).
    Sie prüft selbst, ob ein Admin fragt – sonst kommt ein Fehler und hier erscheint nichts. */
 const MONATSBUDGET_USD=5;   /* eigenes Budget für den Chatbot, nur zum Vergleich */
 const dollar=new Intl.NumberFormat("de-DE",{style:"currency",currency:"USD",minimumFractionDigits:2,maximumFractionDigits:4});
 let chatTage=30;

 function chatAnfragenZeigen(){
  const ziel=$("#chatAnfragen");
  if(dash.anfragen===null){ziel.replaceChildren(neuesEl("li",null,"Anfragen sind noch nicht eingerichtet."));$("#chatAnfZahl").textContent="";return}
  const ausChat=dash.anfragen.filter(a=>a.quelle==="chat");
  const offen=ausChat.filter(a=>!a.erledigt).length;
  $("#chatAnfZahl").textContent=ausChat.length?"("+offen+" offen)":"";
  ziel.replaceChildren(...(ausChat.length?ausChat.slice(0,10).map(a=>{
   const li=neuesEl("li");
   const mail=neuesEl("a",null,a.email);mail.href="mailto:"+a.email;
   li.append(neuesEl("strong",null,a.name),neuesEl("span",null," – "+datumFormat.format(new Date(a.erstellt_am))+" · "+(a.erledigt?"erledigt":"offen")+" · "),mail,
    neuesEl("span",null," · "+a.zielgruppe+(a.nachricht?" – „"+a.nachricht.slice(0,120)+(a.nachricht.length>120?" …":"")+"“":"")));
   return li;
  }):[neuesEl("li",null,"Noch keine Anfragen aus dem Chat.")]));
 }

 function chatbotZeigen(d){
  const tk=d.tokens||{};
  const fehler=Object.entries(d.je_status||{}).filter(([s])=>s!=="ok").reduce((s,[,n])=>s+n,0);
  $("#chatHinweis").textContent=(d.antworten?"":"Noch keine Antworten in diesem Zeitraum. ")+
   "Zeitraum: letzte "+d.tage+" Tage · Stand: "+datumFormat.format(new Date(d.stand));
  const hoch=Number(d.hochrechnung_monat)||0;
  const budgetKachel=kennzahl(dollar.format(hoch),"Hochrechnung Monat","Budget: "+dollar.format(MONATSBUDGET_USD)+" ("+anteil(hoch,MONATSBUDGET_USD)+")");
  if(hoch>MONATSBUDGET_USD)budgetKachel.classList.add("hinweis");   /* gelber Rand: Budget wird überschritten */
  $("#chatKosten").replaceChildren(
   kennzahl(dollar.format(d.kosten_heute||0),"Kosten heute"),
   kennzahl(dollar.format(d.kosten_monat||0),"Kosten diesen Monat"),
   budgetKachel,
   kennzahl(dollar.format(d.kosten||0),"Kosten ("+d.tage+" Tage)"),
   kennzahl(dollar.format(d.kosten_je_gespraech||0),"Je Gespräch","Durchschnitt"));
  const fehlerKachel=kennzahl(anteil(fehler,d.antworten),"Fehler / Ablehnungen",fehler+" von "+d.antworten+" Antworten");
  if(fehler)fehlerKachel.classList.add("hinweis");
  $("#chatNutzung").replaceChildren(
   kennzahl(zahl.format(d.gespraeche||0),"Gespräche"),
   kennzahl(zahl.format(d.antworten||0),"Antworten"),
   fehlerKachel,
   kennzahl(zahl.format(d.formular_angeboten||0),"Kontaktformular angeboten"),
   kennzahl(zahl.format(d.antwortzeit_ms||0)+" ms","Antwortzeit","Durchschnitt"),
   kennzahl(zahl.format((d.geraete||{}).handy||0)+" / "+zahl.format((d.geraete||{}).desktop||0),"Handy / Desktop"));
  balkenListe($("#chatTokens"),[
   {text:"Eingabe: "+zahl.format(tk.eingabe||0),wert:tk.eingabe||0},
   {text:"Cache gelesen: "+zahl.format(tk.cache_lesen||0),wert:tk.cache_lesen||0},
   {text:"Cache geschrieben: "+zahl.format(tk.cache_schreiben||0),wert:tk.cache_schreiben||0},
   {text:"Ausgabe: "+zahl.format(tk.ausgabe||0),wert:tk.ausgabe||0}],"Noch keine Tokens.");
  const tagFmt=new Intl.DateTimeFormat("de-DE",{weekday:"short",day:"2-digit",month:"2-digit"});
  balkenListe($("#chatProTag"),(d.pro_tag||[]).slice().reverse().map(t=>({
   text:tagFmt.format(new Date(t.tag+"T12:00"))+": "+dollar.format(t.kosten)+" · "+t.antworten+" Antworten"+(t.fehler?" · "+t.fehler+" Fehler":""),
   wert:Number(t.kosten)})),"Keine Tage.");
  const listeFuellen=(ziel,eintraege,leer,bauen)=>ziel.replaceChildren(...(eintraege.length?eintraege.map(bauen):[neuesEl("li",null,leer)]));
  listeFuellen($("#chatTeuerste"),d.teuerste||[],"Noch keine Gespräche.",g=>{
   const li=neuesEl("li");
   li.append(neuesEl("strong",null,dollar.format(g.kosten)),neuesEl("span",null," – "+g.antworten+" Antworten · "+datumFormat.format(new Date(g.beginn))+" · "+(g.seite||"")+" · Nr. "+g.id));
   return li;
  });
  listeFuellen($("#chatVersionen"),d.je_version||[],"Noch keine Antworten.",v=>{
   const li=neuesEl("li");
   li.append(neuesEl("strong",null,v.modell+", Regel-Version "+v.regel_version),
    neuesEl("span",null," – "+v.antworten+" Antworten · "+dollar.format(v.kosten)+" · je Antwort "+dollar.format(v.kosten_je_antwort)));
   return li;
  });
  balkenListe($("#chatSeiten"),(d.seiten||[]).map(s=>({text:s.seite+": "+s.antworten,wert:s.antworten})),"Noch keine Fragen.");
  listeFuellen($("#chatFehler"),d.letzte_fehler||[],"Keine Fehler im Zeitraum.",f=>{
   const li=neuesEl("li");
   li.append(neuesEl("strong",null,f.status+(f.fehlercode?" ("+f.fehlercode+")":"")),
    neuesEl("span",null," – "+datumFormat.format(new Date(f.erstellt_am))+(f.seite?" · "+f.seite:"")));
   return li;
  });
 }

 async function chatbotLaden(){
  const hinweis=$("#chatHinweis");
  hinweis.textContent="Wird geladen …";
  chatAnfragenZeigen();
  try{
   chatbotZeigen(await dbAlsNutzer("rpc/chat_auswertung",{methode:"POST",daten:{tage:chatTage}}));
  }catch(f){
   for(const id of ["#chatKosten","#chatNutzung","#chatTokens","#chatProTag","#chatTeuerste","#chatVersionen","#chatSeiten","#chatFehler"])$(id).replaceChildren();
   hinweis.textContent=/404/.test(f.message)
    ?"Der Chatbot-Bereich ist noch nicht eingerichtet: Bitte supabase/chat_dashboard.sql im SQL Editor ausführen."
    :/403/.test(f.message)?"Keine Berechtigung: Nur Admins sehen die Chatbot-Zahlen."
    :"Die Chatbot-Zahlen konnten nicht geladen werden ("+f.message+").";
  }
 }
 $("#panelChatbot .filter").addEventListener("click",e=>{
  const b=e.target.closest("[data-chat-tage]");
  if(b){
   chatTage=Number(b.dataset.chatTage);
   $$("#panelChatbot [data-chat-tage]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
  }else if(!e.target.closest("#chatNeu"))return;
  chatbotLaden();
 });
 $("#chatZuAnfragen").addEventListener("click",()=>{
  tabWaehlen($("#tabVerwaltung"),false);
  $("#admAnfTitel").scrollIntoView({block:"start"});
 });

 (async()=>{
  const s=await sitzungHolen();
  kopfAnmeldung();
  if(!s)return keinZugang("Bitte zuerst mit einem Admin-Konto anmelden.",true);
  try{
   const [p]=await dbAlsNutzer("profiles?select=rolle&user_id=eq."+encodeURIComponent(s.user_id));
   const rolle=p?p.rolle:"kunde";
   if(rolle!==s.rolle){s.rolle=rolle;loginSpeichern(s);kopfAnmeldung()}
   if(rolle!=="admin")return keinZugang("Kein Zugriff: Diese Seite ist nur für die Verwaltung.",false);
   await verwaltungLaden();
   adminInfo.hidden=true;adminBereich.hidden=false;
  }catch(f){
   keinZugang(f.code==="nicht_angemeldet"?"Bitte erneut anmelden.":"Die Daten konnten nicht geladen werden.",f.code==="nicht_angemeldet");
  }
 })();
}

/* ===== Warenkorb-Seite (nur warenkorb.html) ===== */
const korbListe=$("#korbListe");
if(korbListe){
 const leer=$("#korbLeer"),abschluss=$("#korbAbschluss"),summe=$("#korbSumme"),bestaetigung=$("#korbBestaetigung");
 const mengeOptionen=m=>Array.from({length:MAX_MENGE},(_,i)=>i+1)
  .map(n=>`<option value="${n}"${n===m?" selected":""}>${n}</option>`).join("");
 const zeigen=()=>{
  const korb=korbLaden();
  korbListe.innerHTML=korb.map((x,i)=>`<li class="korb-zeile">
   <h2 class="korb-name">${esc(x.name)}</h2>
   <p class="korb-einzel">Einzelpreis: ${euro(x.preisCent)}</p>
   <label class="korb-menge">Menge <select data-i="${i}" aria-label="Menge für ${esc(x.name)}">${mengeOptionen(x.menge)}</select></label>
   <p class="korb-zeilensumme"><span class="sr-only">Zeilensumme: </span>${euro(x.preisCent*x.menge)}</p>
   <button class="korb-entfernen" type="button" data-i="${i}">Entfernen<span class="sr-only">: ${esc(x.name)}</span></button>
  </li>`).join("");
  leer.hidden=korb.length>0;
  abschluss.hidden=korb.length===0;
  summe.textContent=euro(korbSumme(korb));
  zaehlerAktualisieren();
 };
 /* Menge ändern (1 bis 10) */
 korbListe.addEventListener("change",e=>{
  const s=e.target.closest("select[data-i]");if(!s)return;
  const i=+s.dataset.i,korb=korbLaden();if(!korb[i])return;
  korb[i].menge=Math.min(MAX_MENGE,Math.max(1,parseInt(s.value,10)||1));
  korbSpeichern(korb);zeigen();
  const neu=korbListe.querySelector(`select[data-i="${i}"]`);if(neu)neu.focus(); /* Fokus bleibt an derselben Stelle */
  meldung("Menge geändert. Summe: "+euro(korbSumme(korb))+".");
 });
 /* Entfernen */
 korbListe.addEventListener("click",e=>{
  const b=e.target.closest(".korb-entfernen");if(!b)return;
  const korb=korbLaden(),i=+b.dataset.i;if(!korb[i])return;
  const [weg]=korb.splice(i,1);
  korbSpeichern(korb);zeigen();
  zaehlen("remove_from_cart",{wertCent:weg.preisCent*weg.menge});
  $("#korbTitel").focus();
  meldung("„"+weg.name+"“ wurde entfernt. Insgesamt "+angeboteText(korbAnzahl(korb))+".");
 });
 /* Demo-Anfrage: zeigt nur eine Bestätigung und leert den Warenkorb – es wird nichts verschickt */
 $("#demoAnfrage").addEventListener("click",()=>{
  const korb=korbLaden();if(!korb.length)return;
  zaehlen("generate_lead",{wertCent:korbSumme(korb)});
  bestaetigung.innerHTML=`<strong>Danke! Ihre Demo-Anfrage über ${angeboteText(korbAnzahl(korb))} (${euro(korbSumme(korb))}) ist angekommen.</strong>
   Dies ist ein Demo-Shop: Es wurde nichts bestellt und nichts verschickt.`;
  bestaetigung.hidden=false;
  meldungLeeren();                         /* alte Meldung (z. B. "… wurde entfernt") nicht neben der Bestätigung stehen lassen */
  korbSpeichern([]);zeigen();
  bestaetigung.focus();
 });
 zeigen();
 /* Zurück-Taste: Seite kommt evtl. aus dem Zwischenspeicher -> neu anzeigen */
 window.addEventListener("pageshow",e=>{if(e.persisted)zeigen()});
}

/* Zähler beim Laden, nach der Zurück-Taste (pageshow) und bei Änderungen in einem anderen Tab */
zaehlerAktualisieren();
window.addEventListener("pageshow",zaehlerAktualisieren);
window.addEventListener("storage",e=>{if(e.key===KORB_SCHLUESSEL||e.key===null)zaehlerAktualisieren()});

/* ===== Kontaktformular (nur Startseite) =====
   Die Anfrage wird als EINE Zeile in die Tabelle "anfragen" eingetragen (supabase/anfragen.sql).
   Gesendet wird immer als Besucher (ohne Anmelde-Token). Lesen kann sie danach nur der Admin. */
const form=$("#form");
if(form){
 form.addEventListener("submit",async e=>{e.preventDefault();
  const m=$("#msg"),knopf=form.querySelector("button[type='submit']");
  const zeile={
   name:$("#name").value.trim(),
   email:$("#mail").value.trim(),
   zielgruppe:$("#wer").value,
   ankunft:$("#ankunft").value||null,          /* leeres Datum = keine Angabe */
   nachricht:$("#text").value.trim()||null
  };
  m.style.display="block";
  if(!dbBereit){m.textContent="Die Anfrage kann gerade nicht gesendet werden. Bitte später erneut versuchen.";return}
  knopf.disabled=true;m.textContent="Wird gesendet …";
  try{
   const antwort=await fetch(DB.url+"/rest/v1/anfragen",{method:"POST",
    headers:{apikey:DB.publishableKey,"Content-Type":"application/json",Prefer:"return=minimal"},
    body:JSON.stringify(zeile)});
   if(!antwort.ok)throw new Error("Status "+antwort.status);
   form.reset();
   m.textContent="Danke, "+zeile.name+"! Ihre Anfrage ist angekommen. Wir melden uns per E-Mail. (Demo-Seite: Bitte nur erfundene Daten verwenden.)";
  }catch(f){
   m.textContent="Das Senden hat nicht geklappt. Bitte Eingaben prüfen und erneut versuchen.";
  }finally{knopf.disabled=false}
 });
}

/* ===== Footer-Links klappen den passenden Rechtstext auf (nur Startseite hat die Texte) ===== */
const openLegal=()=>{const d=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(d&&d.tagName==="DETAILS"){d.open=true;d.scrollIntoView()}};
window.addEventListener("hashchange",openLegal);openLegal();

/* ===== Das Glücksrad (nur Startseite) =====
   4 Felder à 90°. Griechenland liegt bei 0° und 180°.
   Start: Deutschland ("Altes Leben") steht oben unter dem Zeiger.
   Beim Drehen wird das Ziel immer auf ein Vielfaches von 180° gelegt,
   dadurch bleibt das Rad IMMER bei Griechenland ("Neues Leben") stehen. */
const rad=$("#rad"),scheibe=$("#scheibe"),radtext=$("#radtext");
if(rad&&scheibe&&radtext){
 let winkel=90,dreht=false;
 scheibe.style.transform=`rotate(${winkel}deg)`;
 const drehen=()=>{
  if(dreht)return;dreht=true;
  const wackeln=Math.random()*24-12;                       /* kleine Zufallsabweichung, wirkt echter */
  winkel=Math.ceil((winkel+1080)/180)*180+wackeln;         /* mind. 3 volle Runden, dann Griechenland */
  scheibe.style.transform=`rotate(${winkel}deg)`;
  radtext.innerHTML="Das Rad dreht sich …<small>Wohin geht die Reise?</small>";
 };
 scheibe.addEventListener("transitionend",()=>{
  dreht=false;
  radtext.innerHTML="Neues Leben in Griechenland!<small>Καλή αρχή – Kalí archí – Guten Start!</small>";
 });
 rad.addEventListener("mouseenter",drehen);
 rad.addEventListener("click",drehen);
}

/* ===== Handy-Menü (auf allen Seiten, unter 800 px) =====
   Knopf "Menü" klappt die Links auf und zu.
   aria-expanded sagt Screenreadern, ob das Menü gerade offen ist. */
const menuBtn=$("#menuBtn"),menu=$("#hauptmenu");
if(menuBtn&&menu){
 const setMenu=offen=>{menu.classList.toggle("offen",offen);menuBtn.setAttribute("aria-expanded",offen)};
 const menuOffen=()=>menuBtn.getAttribute("aria-expanded")==="true";
 menuBtn.addEventListener("click",()=>setMenu(!menuOffen()));             /* 2. Antippen schließt */
 menu.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)}); /* Link gewählt -> zu */
 document.addEventListener("keydown",e=>{                                    /* Escape -> zu, Fokus zurück */
  if(e.key==="Escape"&&menuOffen()){setMenu(false);menuBtn.focus()}
 });
 matchMedia("(min-width:801px)").addEventListener("change",e=>{if(e.matches)setMenu(false)}); /* großer Bildschirm: zurücksetzen */
}

/* ===== Kopfhöhe merken (auf allen Seiten) =====
   Der Kopf bleibt beim Scrollen oben stehen und ist je nach Bildschirm 1–3 Zeilen hoch.
   Seine echte Höhe kommt in die CSS-Variable --kopf, damit Sprungziele
   (z. B. #angebote) nicht unter dem Kopf verschwinden. */
const kopf=$("header");
if(kopf&&"ResizeObserver" in window){
 new ResizeObserver(()=>document.documentElement.style.setProperty("--kopf",kopf.offsetHeight+"px")).observe(kopf);
}

/* ===== Vorlesen (auf allen Seiten) =====
   Knopf "Vorlesen" liest den BEREICH vor, den man gerade sieht (z. B. "Die ersten Wörter"),
   Absatz für Absatz, und hört am Ende des Bereichs auf.
   Klickt man beim Vorlesen auf ein Thema, einen Filter, ein Aufklapp-Feld oder einen Link
   auf der Seite, springt die Stimme mit: sie nennt kurz das Angeklickte und liest ab dort.
   Der Absatz, der gerade gelesen wird, ist gelb markiert (hilft beim Mitlesen).
   - Nutzt die Sprachausgabe des Browsers (Web Speech API), kein fremder Server.
   - Nur Stimmen, die auf dem Gerät installiert sind (localService). Online-Stimmen
     würden den Text an einen Server schicken – das wollen wir nicht.
   - Gibt es keine deutsche Stimme auf dem Gerät, bleibt der Knopf versteckt.
   - Blinde Menschen nutzen ihren eigenen Screenreader; der Knopf ist eine
     Zusatzhilfe, z. B. für Menschen mit Sehschwäche oder Leseschwäche. */
const vorlesenBtn=$("#vorlesen");
if(vorlesenBtn&&"speechSynthesis" in window&&"SpeechSynthesisUtterance" in window){
 const vorlesenText=vorlesenBtn.querySelector(".vorlesen-text");
 /* Diese Teile werden NICHT vorgelesen: Knöpfe, Formularfelder, Grafiken, Brotkrumen … */
 const AUSLASSEN="button,select,textarea,input,option,svg,script,style,noscript,[aria-hidden='true'],.crumbs,.skip,.toast,a.btn";
 /* Nächster "Block" um ein Stück Text herum – pro Block eine Markierung */
 const BLOCK="h1,h2,h3,h4,p,li,dt,dd,summary,label,figcaption,td,th,div";
 let stimmen={de:null,el:null};
 const stimmenSuchen=()=>{
  const lokal=speechSynthesis.getVoices().filter(v=>v.localService);
  const finde=l=>lokal.find(v=>v.lang&&v.lang.toLowerCase().startsWith(l))||null;
  stimmen={de:finde("de"),el:finde("el")};
  vorlesenBtn.hidden=!stimmen.de;
 };
 stimmenSuchen();
 speechSynthesis.addEventListener("voiceschanged",stimmenSuchen); /* Stimmen laden oft erst später */

 /* Bereiche: auf Unterseiten das <main>, auf der Startseite (ohne <main>) jede <section> */
 const BEREICH="main, body > section";
 const bereichVon=el=>el&&el.closest(BEREICH);
 /* Bereich, den man gerade sieht: der, der eine Linie bei 35 % der Fensterhöhe kreuzt
    (knapp unter der festen Kopfzeile) */
 const sichtbarerBereich=()=>{
  const linie=innerHeight*.35,alle=[...$$(BEREICH)];
  return alle.find(b=>{const r=b.getBoundingClientRect();return r.top<=linie&&r.bottom>linie})||alle[0];
 };

 /* Text eines Bereichs in kleine Stücke zerlegen: [{el, text, lang}]
    ab: nur Text, der im Dokument NACH diesem Element steht (oder darin) */
 const stueckeSammeln=(bereich,ab)=>{
  /* Mit griechischer Stimme wird die Umschrift (z. B. "Kaliméra") übersprungen – sonst doppelt */
  const auslassen=AUSLASSEN+(stimmen.el?",.gr small":"");
  const roh=[];
  {
   const walker=document.createTreeWalker(bereich,NodeFilter.SHOW_TEXT);
   while(walker.nextNode()){
    const knoten=walker.currentNode,eltern=knoten.parentElement;
    if(!knoten.textContent.trim()||eltern.closest(auslassen))continue;
    if(ab&&!(ab.compareDocumentPosition(knoten)&Node.DOCUMENT_POSITION_FOLLOWING))continue;
    if(!eltern.getClientRects().length||getComputedStyle(eltern).visibility==="hidden")continue; /* unsichtbar, z. B. zugeklappt */
    const block=eltern.closest(BLOCK)||eltern;
    const langEl=eltern.closest("[lang]");
    const lang=((langEl&&langEl.lang)||"de").slice(0,2).toLowerCase();
    const letztes=roh[roh.length-1];
    if(letztes&&letztes.el===block&&letztes.lang===lang)letztes.text+=" "+knoten.textContent;
    else roh.push({el:block,text:knoten.textContent,lang});
   }
  }
  /* Aufräumen: Emojis und Pfeile weg, Leerzeichen glätten, lange Absätze in Sätze teilen
     (sehr lange Sprachstücke brechen in manchen Browsern mittendrin ab) */
  const liste=[];
  for(const s of roh){
   if(!stimmen[s.lang])continue; /* z. B. keine griechische Stimme -> die Umschrift daneben wird gelesen */
   const text=s.text.replace(/\p{Extended_Pictographic}|[←→▶⏸⏹·•]/gu," ").replace(/\s+/g," ").trim();
   if(!/[\p{L}\p{N}]/u.test(text))continue;
   for(const satz of text.match(/[^.!?]+[.!?]*/g)||[text])if(satz.trim())liste.push({el:s.el,text:satz.trim(),lang:s.lang});
  }
  return liste;
 };

 let liste=[],pos=0,lauf=0; /* lauf: Nummer des aktuellen Vorlesens – alte Ereignisse werden ignoriert */
 const markieren=el=>{
  $$(".wird-vorgelesen").forEach(x=>x.classList.remove("wird-vorgelesen"));
  if(!el)return;
  el.classList.add("wird-vorgelesen");
  const ruhig=matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({block:"center",behavior:ruhig?"auto":"smooth"});
 };
 const knopfZeigen=aktiv=>{
  vorlesenBtn.classList.toggle("aktiv",aktiv);
  vorlesenBtn.firstElementChild.textContent=aktiv?"⏹":"🔊";
  vorlesenText.textContent=aktiv?"Stopp":"Vorlesen";
 };
 const stoppen=(abbrechen=true)=>{
  lauf++;
  if(abbrechen)speechSynthesis.cancel();
  markieren(null);knopfZeigen(false);
 };
 const naechstes=id=>{
  if(id!==lauf)return;
  /* Ende erreicht: Vorlesen bleibt eingeschaltet und wartet auf das nächste Antippen */
  if(pos>=liste.length){markieren(null);return}
  const s=liste[pos++];
  const u=new SpeechSynthesisUtterance(s.text);
  u.voice=stimmen[s.lang];u.lang=u.voice.lang;u.rate=s.lang==="el"?.8:.95;
  u.onend=()=>naechstes(id);
  u.onerror=e=>{
   if(id!==lauf)return;
   /* Eine andere Sprachausgabe (z. B. "▶ Anhören") hat uns unterbrochen -> Vorlesen beenden */
   if(e.error==="interrupted"||e.error==="canceled")stoppen(false);else naechstes(id);
  };
  markieren(s.el);
  speechSynthesis.speak(u);
 };
 /* Vorlesen (neu) starten: bereich = was gelesen wird, ab = Startpunkt darin,
    ansage = kurzer Satz vorneweg (z. B. der Name des angeklickten Themas) */
 const starten=(bereich,ab,ansage)=>{
  if(!bereich)return;
  speechSynthesis.cancel();
  liste=stueckeSammeln(bereich,ab);pos=0;
  if(ansage)liste.unshift({el:ab,text:ansage,lang:"de"});
  if(!liste.length){stoppen();return}
  const id=++lauf;
  knopfZeigen(true);
  naechstes(id);
 };
 const laeuft=()=>vorlesenBtn.classList.contains("aktiv");
 vorlesenBtn.addEventListener("click",()=>{
  if(laeuft()){stoppen();return}
  starten(sichtbarerBereich());
 });

 /* Mitspringen: Klick auf Thema/Filter (.tab), Aufklapp-Feld (summary) oder Link auf der Seite (#…).
    Kurz warten, bis die Seite den neuen Inhalt angezeigt hat, dann ab dort vorlesen. */
 /* Ein "Feld" = das kleinste sinnvolle Stück, das man antippen kann */
 const FELD=".word,.step,article,figcaption,li,p,h1,h2,h3,h4,dt,dd,td,th,blockquote,.radtext";
 document.addEventListener("click",e=>{
  if(!laeuft()||e.target.closest("#vorlesen,.say"))return;
  const ziel=e.target.closest(".tab,[role='tab'],summary,a[href^='#']");
  if(!ziel){
   /* Antippen eines Textfelds: nur dieses Feld vorlesen (Knöpfe, Links, Formulare ausgenommen) */
   if(e.target.closest("a,button,input,select,textarea,label,.rad"))return;
   const feld=e.target.closest(FELD);
   if(feld&&bereichVon(feld))starten(feld);
   return;
  }
  setTimeout(()=>{
   if(!laeuft())return;
   if(ziel.tagName==="A"){
    const id=decodeURIComponent(ziel.getAttribute("href").slice(1));
    const z=id&&document.getElementById(id);
    if(!z)return;
    const b=bereichVon(z)||z;
    starten(b,z===b?null:z);             /* Abschnitt: von vorn; Teil davon (z. B. AGB): ab dort */
   }else if(ziel.tagName==="SUMMARY"){
    starten(bereichVon(ziel),ziel);       /* Überschrift des Aufklapp-Felds + Inhalt */
   }else{
    starten(bereichVon(ziel),ziel,ziel.textContent.trim()+".");  /* Thema/Filter nennen, dann neuen Inhalt */
   }
  },120);
 });
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&vorlesenBtn.classList.contains("aktiv"))stoppen()}); /* Escape = Stopp */
 /* "▶ Anhören" bei den griechischen Wörtern: zuerst Vorlesen stoppen, damit nicht zwei Stimmen
    gleichzeitig sprechen. "true" = dieser Teil läuft VOR dem Anhören-Code. */
 document.addEventListener("click",e=>{if(e.target.closest(".say")&&vorlesenBtn.classList.contains("aktiv"))stoppen()},true);
 window.addEventListener("pagehide",()=>speechSynthesis.cancel()); /* Seite verlassen = Ruhe */
}

/* ===== Statistik mit Einwilligung (auf allen Seiten, Tag 49) =====
   Plan: implementierungsplan.md · Tabelle: supabase/statistik.sql
   - VOR dem Ja im Banner wird NICHTS gezählt und nichts gesendet.
   - Die Wahl steht im localStorage ("neustart-einwilligung"), damit nicht
     bei jedem Besuch gefragt wird.
   - Nach dem Ja bekommt der Tab eine zufällige Besuchs-Nummer (sessionStorage,
     "neustart-besuch"): weg, sobald der Tab geschlossen wird. Kein Name, keine
     E-Mail, kein Cookie.
   - Jedes Ereignis geht per fetch als EINE Zeile an die eigene Datenbank.
     Ereignisnamen wie bei Google Analytics: page_view, view_item, add_to_cart …
   - Der Admin wird nicht gezählt (hier UND in der Datenbank).
   - Widerruf: Link "Datenschutz-Einstellungen" im Fuß jeder Seite. */
const EINW_SCHLUESSEL="neustart-einwilligung",BESUCH_SCHLUESSEL="neustart-besuch";
function einwilligungLaden(){
 try{const w=JSON.parse(localStorage.getItem(EINW_SCHLUESSEL));return w&&typeof w.statistik==="boolean"?w:null}
 catch(e){return null}
}
function einwilligungSpeichern(ja){
 try{localStorage.setItem(EINW_SCHLUESSEL,JSON.stringify({statistik:ja,datum:new Date().toISOString().slice(0,10)}))}catch(e){}
 if(!ja){try{sessionStorage.removeItem(BESUCH_SCHLUESSEL)}catch(e){}}   /* Widerruf: Besuchs-Nummer vergessen */
}
const darfZaehlen=()=>{const w=einwilligungLaden();return !!(w&&w.statistik)};
function besuchsNummer(){
 try{
  let id=sessionStorage.getItem(BESUCH_SCHLUESSEL);
  if(!id&&window.crypto&&crypto.randomUUID){id=crypto.randomUUID();sessionStorage.setItem(BESUCH_SCHLUESSEL,id)}
  return id||null;
 }catch(e){return null}
}

/* Welche Seite ist das? Nur der Dateiname, ohne Domain: "index.html", "produkte/xyz.html" */
function seiteErmitteln(){
 const teile=location.pathname.split("/").filter(Boolean);
 let datei="index.html";
 if(teile.length&&/\.html$/i.test(teile[teile.length-1]))datei=teile.pop();
 return (teile[teile.length-1]==="produkte"?"produkte/":"")+decodeURIComponent(datei).toLowerCase();
}
/* Welches Produkt? Auf Karten aus dem Link "Details ansehen", auf Produktseiten aus der Adresse */
function produktSlug(el){
 const link=el&&el.querySelector("a[href*='produkte/']");
 const quelle=link?link.getAttribute("href"):seiteErmitteln();
 const m=quelle.match(/produkte\/([a-z0-9-]+)\.html/);
 return m?m[1]:null;
}

/* Ein Ereignis an die Datenbank schicken – nur mit Einwilligung, nie für den Admin */
function zaehlen(name,{produkt,wertCent}={}){
 if(!dbBereit||!darfZaehlen())return;
 const s=loginLaden();
 if(s&&s.rolle==="admin")return;
 const id=besuchsNummer();if(!id)return;
 const zeile={name,seite:seiteErmitteln(),sitzung_id:id};
 if(produkt)zeile.produkt_slug=produkt;
 if(Number.isInteger(wertCent))zeile.wert_cent=wertCent;
 const kopfzeilen={apikey:DB.publishableKey,"Content-Type":"application/json",Prefer:"return=minimal"};
 /* Angemeldet: mit Token senden – dann lehnt die Datenbank Admins zusätzlich selbst ab */
 if(s&&s.expires_at-30>Date.now()/1000)kopfzeilen.Authorization="Bearer "+s.access_token;
 /* keepalive: kommt auch an, wenn gleich danach die Seite wechselt. Fehler stören den Shop nicht. */
 fetch(DB.url+"/rest/v1/ereignisse",{method:"POST",headers:kopfzeilen,body:JSON.stringify(zeile),keepalive:true}).catch(()=>{});
}

/* Ereignisse beim Laden einer Seite */
function seitenEreignisse(){
 zaehlen("page_view");
 const slug=produktSlug(null);
 if(slug&&$("article.produkt"))zaehlen("view_item",{produkt:slug});
 if($("#korbListe"))zaehlen("view_cart",{wertCent:korbSumme(korbLaden())});
}

/* Das Banner: "Ablehnen" und "Annehmen" sind gleich groß und gleich gestaltet.
   Es steht ganz oben (nach dem Demo-Hinweis), verdeckt also nichts – auch nicht bei 320 px. */
let bannerOeffner=null;
function bannerBauen(){
 const einst=$(".einstellungen-link");
 const b=neuesEl("section","einwilligung");b.id="einwilligung";b.setAttribute("aria-labelledby","einwTitel");b.hidden=true;
 const innen=neuesEl("div","einw-inhalt");
 const titel=neuesEl("h2",null,"Dürfen wir anonym zählen?");titel.id="einwTitel";titel.tabIndex=-1;
 const text=neuesEl("p",null,"Mit Ihrer Erlaubnis zählen wir, welche Seiten und Angebote angesehen und in den Warenkorb gelegt werden – ohne Namen, ohne Cookies, nur in unserer eigenen Datenbank. Nach 30 Tagen wird alles gelöscht. Ablehnen hat für Sie keine Nachteile. ");
 const mehr=neuesEl("a",null,"Mehr dazu in der Datenschutzerklärung");
 mehr.href=einst?einst.getAttribute("href"):"datenschutz.html#statistik";
 text.append(mehr);
 const stand=neuesEl("p","einw-stand");stand.id="einwStand";
 const knoepfe=neuesEl("div","einw-knoepfe");
 for(const [wahl,beschriftung] of [["nein","Ablehnen"],["ja","Annehmen"]]){
  const k=neuesEl("button","einw-knopf",beschriftung);k.type="button";k.dataset.wahl=wahl;
  knoepfe.append(k);
 }
 innen.append(titel,text,stand,knoepfe);b.append(innen);
 const ort=$(".demo-hinweis");
 if(ort)ort.after(b);else document.body.prepend(b);
 knoepfe.addEventListener("click",e=>{
  const k=e.target.closest(".einw-knopf");if(!k)return;
  const ja=k.dataset.wahl==="ja";
  einwilligungSpeichern(ja);
  b.hidden=true;
  meldung(ja?"Danke! Die anonyme Statistik ist eingeschaltet.":"Die Statistik ist ausgeschaltet. Es wird nichts gezählt.");
  if(ja)seitenEreignisse();                      /* diese Seite ab jetzt mitzählen */
  const ziel=bannerOeffner&&document.contains(bannerOeffner)?bannerOeffner:$(".logo");
  if(ziel)ziel.focus();
  bannerOeffner=null;
 });
 return b;
}
function bannerZeigen(oeffner){
 const b=$("#einwilligung")||bannerBauen();
 const w=einwilligungLaden();
 const datum=w&&w.datum?new Date(w.datum+"T12:00:00").toLocaleDateString("de-DE"):"";
 $("#einwStand").textContent=w?"Ihre aktuelle Wahl: "+(w.statistik?"angenommen":"abgelehnt")+(datum?" (am "+datum+")":"")+". Sie können sie hier jederzeit ändern.":"";
 b.querySelectorAll(".einw-knopf").forEach(k=>k.setAttribute("aria-pressed",String(!!w&&(k.dataset.wahl==="ja")===w.statistik)));
 b.hidden=false;
 if(oeffner){
  bannerOeffner=oeffner;
  b.scrollIntoView({block:"start"});
  $("#einwTitel").focus();
 }
}
/* Widerruf / ändern: Link "Datenschutz-Einstellungen" im Fuß jeder Seite.
   Ohne JavaScript führt er zur Erklärung in der Datenschutzerklärung. */
document.addEventListener("click",e=>{
 const link=e.target.closest(".einstellungen-link");if(!link)return;
 e.preventDefault();
 bannerZeigen(link);
});

if(einwilligungLaden()===null)bannerZeigen(null);   /* erster Besuch: fragen, nichts zählen */
else if(darfZaehlen())seitenEreignisse();           /* Ja gegeben: diese Seite zählen */
}
