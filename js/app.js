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
const PRODUCTS=[
 {id:1,t:"Persönliches Erstgespräch",d:"30 Minuten per Video: Ihre Situation, Ihre Fragen, Ihr Plan für die ersten Wochen.",p:39,g:["auswanderer","rentner","selbst"]},
 {id:2,t:"Begleitung: Steuernummer AFM",d:"Termin beim Finanzamt, Unterlagen vorbereiten, persönliche Begleitung und Übersetzung.",p:89,g:["auswanderer","rentner","selbst"]},
 {id:3,t:"Begleitung: AMKA beim KEP",d:"Wir gehen mit ins Bürgerbüro und klären alles vor Ort auf Griechisch.",p:69,g:["auswanderer","rentner","selbst"]},
 {id:4,t:"Anmeldung EU-Bürger",d:"Begleitung zur Ausländerabteilung der Polizei für die Anmeldebescheinigung.",p:99,g:["auswanderer","rentner","selbst"]},
 {id:5,t:"Sprachhilfe 3 Monate",d:"Jede Woche eine Stunde: Alltag, Einkaufen, Arzt und Behörde – mit Wortlisten zum Üben.",p:179,g:["auswanderer","rentner","selbst"]},
 {id:6,t:"Rentner-Startpaket",d:"S1-Formular, AMKA, Bankkonto und Hilfe bei der Suche nach einem Hausarzt.",p:299,g:["rentner"]},
 {id:7,t:"Selbständigen-Startpaket",d:"Anmeldung beim Finanzamt, Versicherung e-ΕΦΚΑ und Kontakt zu einem Steuerberater.",p:349,g:["selbst"]},
 {id:8,t:"Notfall-Telefon (1 Monat)",d:"Wenn es beim Amt, Arzt oder Vermieter klemmt: Wir übersetzen am Telefon.",p:49,g:["auswanderer","rentner","selbst"]}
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
 "Καλημέρα": "audio/kalimera.mp3",
 "Καλησπέρα": "audio/kalispera.mp3",
 "Γεια σας": "audio/geia-sas.mp3",
 "Ευχαριστώ": "audio/efcharisto.mp3",
 "Παρακαλώ": "audio/parakalo.mp3",
 "Ναι / Όχι": "audio/nai-ochi.mp3",
 "Συγγνώμη": "audio/signomi.mp3",
 "Πόσο κάνει;": "audio/poso-kani.mp3",
 "Δεν καταλαβαίνω": "audio/den-katalaveno.mp3",
 "Μιλάτε γερμανικά;": "audio/milate-germanika.mp3",
 "Τον λογαριασμό, παρακαλώ": "audio/ton-logariasmo.mp3",
 "ΑΦΜ": "audio/afm.mp3",
 "Εφορία / ΔΟΥ": "audio/eforia-dou.mp3",
 "ΑΜΚΑ": "audio/amka.mp3",
 "ΚΕΠ": "audio/kep.mp3",
 "Βεβαίωση εγγραφής": "audio/veveosi-engrafis.mp3",
 "Αίτηση": "audio/aitisi.mp3",
 "Ραντεβού": "audio/rantevou.mp3",
 "Χρειάζομαι ένα ραντεβού": "audio/chriazome-rantevou.mp3",
 "Διαβατήριο": "audio/diavatirio.mp3",
 "Ταυτότητα": "audio/taftotita.mp3",
 "Σύνταξη": "audio/syntaxi.mp3",
 "Μισθωτήριο": "audio/misthotirio.mp3"
};
const player=new Audio();
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const euro=n=>n.toLocaleString("de-DE")+" €";

/* Liveticker: Liste zweimal hintereinander, damit es nahtlos läuft */
$("#run").innerHTML=[...NEWS,...NEWS].map(n=>`<span>${esc(n)}</span>`).join("");

/* Ticker: 5 Sekunden laufen, 5 Sekunden stehen – immer im Wechsel.
   Mit dem Knopf kann man ihn ganz anhalten (wichtig für Menschen,
   die Bewegung auf dem Bildschirm schlecht vertragen). */
const run=$("#run"),stopBtn=$("#tickstop");
let tickerAus=false,laeuft=true;
run.classList.remove("halt");
setInterval(()=>{
 if(tickerAus)return;
 laeuft=!laeuft;
 run.classList.toggle("halt",!laeuft);
},5000);
stopBtn.addEventListener("click",()=>{
 tickerAus=!tickerAus;
 run.classList.toggle("halt",tickerAus);
 stopBtn.textContent=tickerAus?"▶ Weiter":"⏸ Anhalten";
 stopBtn.setAttribute("aria-pressed",tickerAus);
 if(!tickerAus)laeuft=true;
});

/* Wörter */
let set="alltag";
function renderWords(){
 $("#words").innerHTML=WORDS[set].map((w,i)=>`<div class="word" id="w${i}">
  <div class="de">${esc(w[0])}</div>
  <div class="gr" lang="el"><b>${esc(w[1])}</b><small lang="de">${esc(w[2])}</small></div>
  <button class="say" data-i="${i}" aria-label="${esc(w[0])} auf Griechisch anhören">▶ Anhören</button></div>`).join("");
}
document.querySelectorAll("[data-set]").forEach(b=>b.addEventListener("click",()=>{
 set=b.dataset.set;
 document.querySelectorAll("[data-set]").forEach(x=>x.setAttribute("aria-selected",x===b));
 renderWords();
}));
$("#words").addEventListener("click",e=>{
 const b=e.target.closest(".say");if(!b)return;
 const w=WORDS[set][b.dataset.i];const row=b.parentElement;
 /* 1. Versuch: eingebaute Tondatei abspielen (funktioniert auf jedem Gerät) */
 if(AUDIO[w[1]]){
  player.pause();player.src=AUDIO[w[1]];
  document.querySelectorAll(".word.playing").forEach(r=>r.classList.remove("playing"));
  row.classList.add("playing");player.onended=player.onerror=()=>row.classList.remove("playing");
  player.play().catch(()=>{row.classList.remove("playing");$("#voiceNote").textContent="Ton konnte nicht abgespielt werden – bitte Lautstärke und Stummschalter prüfen."});
  return;
 }
 /* 2. Versuch: Sprachausgabe des Browsers */
 try{
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(w[1].replace(/\//g,","));
  u.lang="el-GR";u.rate=.8;
  const v=speechSynthesis.getVoices().find(v=>v.lang&&v.lang.startsWith("el"));
  if(v)u.voice=v;else $("#voiceNote").textContent="Auf diesem Gerät ist keine griechische Stimme installiert – lesen Sie die Aussprache in der Mitte.";
  row.classList.add("playing");u.onend=u.onerror=()=>row.classList.remove("playing");
  speechSynthesis.speak(u);
 }catch(err){$("#voiceNote").textContent="Die Sprachausgabe ist hier nicht verfügbar – die Aussprache steht in der Mitte."}
});
renderWords();

/* Behördenweg */
$("#steps").innerHTML=STEPS.map((s,i)=>`<div class="step"><span class="n">${i+1}</span><h3>${esc(s[0])}</h3><div class="gr" lang="el">${esc(s[1])}</div><p>${esc(s[2])}</p></div>`).join("");

/* Angebote + Warenkorb */
const cart={};let filt="alle";
function renderGrid(){
 $("#grid").innerHTML=PRODUCTS.filter(p=>filt==="alle"||p.g.includes(filt)).map(p=>`<div class="prod">
  <span class="tag">${p.g.length===3?"Für alle":p.g[0]==="rentner"?"Für Rentner":"Für Selbständige"}</span>
  <h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>
  <div class="row"><span class="price">${euro(p.p)}</span>
  <button class="add${cart[p.id]?" done":""}" data-id="${p.id}">${cart[p.id]?"✓ Im Korb":"In den Warenkorb"}</button></div></div>`).join("");
}
function renderCart(){
 const ids=Object.keys(cart);let sum=0,n=0;
 $("#items").innerHTML=ids.length?ids.map(id=>{const p=PRODUCTS.find(x=>x.id==id);sum+=p.p*cart[id];n+=cart[id];
  return `<div class="item"><strong>${esc(p.t)}</strong><span class="price" style="font-size:17px">${euro(p.p*cart[id])}</span>
  <div class="qty"><button data-m="${id}" aria-label="weniger">−</button><span>${cart[id]}</span><button data-p="${id}" aria-label="mehr">+</button></div></div>`}).join("")
  :`<p class="empty">Noch nichts im Warenkorb.</p>`;
 $("#sum").textContent=euro(sum);$("#count").textContent=n;
 $("#fabCount").textContent=n;$("#fab").classList.toggle("show",n>0);
 renderGrid();
}
$("#filter").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;filt=b.dataset.f;
 document.querySelectorAll("[data-f]").forEach(x=>x.setAttribute("aria-selected",x===b));renderGrid()});
let toastTimer;
$("#grid").addEventListener("click",e=>{const b=e.target.closest(".add");if(!b)return;const id=b.dataset.id;cart[id]=(cart[id]||0)+1;renderCart();
 /* Rückmeldung: Hinweis unten + Warenkorb-Knopf hüpft kurz */
 const p=PRODUCTS.find(x=>x.id==id);$("#toastText").textContent="„"+p.t+"“ liegt im Warenkorb";
 $("#toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("#toast").classList.remove("show"),3500);
 const f=$("#fab");f.classList.remove("pop");void f.offsetWidth;f.classList.add("pop");
});
$("#items").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.p)cart[b.dataset.p]++;if(b.dataset.m){cart[b.dataset.m]--;if(cart[b.dataset.m]<1)delete cart[b.dataset.m]}renderCart()});
const drawer=$("#drawer");
const openCart=o=>{drawer.classList.toggle("open",o);drawer.setAttribute("aria-hidden",!o)};
$("#openCart").addEventListener("click",()=>openCart(true));
$("#fab").addEventListener("click",()=>openCart(true));
$("#toastBtn").addEventListener("click",()=>{$("#toast").classList.remove("show");openCart(true)});
$("#closeCart").addEventListener("click",()=>openCart(false));
$("#shade").addEventListener("click",()=>openCart(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape")openCart(false)});
$("#checkout").addEventListener("click",()=>{
 const list=Object.keys(cart).map(id=>PRODUCTS.find(x=>x.id==id).t+" ×"+cart[id]).join(", ");
 if(list)$("#text").value="Ich interessiere mich für: "+list;
 openCart(false);location.hash="kontakt";$("#name").focus();
});
renderCart();

/* Kontaktformular (Demo: es wird nichts verschickt) */
$("#form").addEventListener("submit",e=>{e.preventDefault();
 const m=$("#msg");m.style.display="block";
 m.textContent="Danke, "+$("#name").value+"! Dies ist eine Demo-Seite – die Anfrage wurde noch nicht verschickt. Dafür braucht die Seite später einen Formular-Dienst.";
});

/* Footer-Links klappen den passenden Rechtstext auf */
const openLegal=()=>{const d=document.getElementById(location.hash.slice(1));if(d&&d.tagName==="DETAILS"){d.open=true;d.scrollIntoView()}};
window.addEventListener("hashchange",openLegal);openLegal();

/* Das Glücksrad: 4 Felder à 90°. Griechenland liegt bei 0° und 180°.
   Start: Deutschland ("Altes Leben") steht oben unter dem Zeiger.
   Beim Drehen wird das Ziel immer auf ein Vielfaches von 180° gelegt,
   dadurch bleibt das Rad IMMER bei Griechenland ("Neues Leben") stehen. */
const rad=$("#rad"),scheibe=$("#scheibe");
let winkel=90,dreht=false;
scheibe.style.transform=`rotate(${winkel}deg)`;
function drehen(){
 if(dreht)return;dreht=true;
 const wackeln=Math.random()*24-12;                       /* kleine Zufallsabweichung, wirkt echter */
 winkel=Math.ceil((winkel+1080)/180)*180+wackeln;         /* mind. 3 volle Runden, dann Griechenland */
 scheibe.style.transform=`rotate(${winkel}deg)`;
 $("#radtext").innerHTML="Das Rad dreht sich …<small>Wohin geht die Reise?</small>";
}
scheibe.addEventListener("transitionend",()=>{
 dreht=false;
 $("#radtext").innerHTML="Neues Leben in Griechenland!<small>Καλή αρχή – Kalí archí – Guten Start!</small>";
});
rad.addEventListener("mouseenter",drehen);
rad.addEventListener("click",drehen);

/* Handy-Menü (unter 800 px): Knopf "Menü" klappt die Links auf und zu.
   aria-expanded sagt Screenreadern, ob das Menü gerade offen ist. */
const menuBtn=$("#menuBtn"),menu=$("#hauptmenu");
const setMenu=offen=>{menu.classList.toggle("offen",offen);menuBtn.setAttribute("aria-expanded",offen)};
const menuOffen=()=>menuBtn.getAttribute("aria-expanded")==="true";
menuBtn.addEventListener("click",()=>setMenu(!menuOffen()));             /* 2. Antippen schließt */
menu.addEventListener("click",e=>{if(e.target.closest("a"))setMenu(false)}); /* Link gewählt -> zu */
document.addEventListener("keydown",e=>{                                    /* Escape -> zu, Fokus zurück */
 if(e.key==="Escape"&&menuOffen()){setMenu(false);menuBtn.focus()}
});
matchMedia("(min-width:801px)").addEventListener("change",e=>{if(e.matches)setMenu(false)}); /* großer Bildschirm: zurücksetzen */
}
