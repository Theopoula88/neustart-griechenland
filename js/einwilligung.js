/* ===== Einwilligungs-Banner früh einsetzen (PageSpeed, Tag 56) =====
   Warum eine eigene Datei?
   Früher hat app.js (mit "defer", also NACH dem Laden) das Banner oben
   eingefügt. Dann war die Seite schon zu sehen und alles darunter ist ein
   Stück nach unten gesprungen (PageSpeed: "Cumulative Layout Shift" 0,32).

   Diese Datei steht im HTML direkt unter dem Demo-Hinweis und wird OHNE
   "defer" geladen. Der Browser führt sie aus, während er die Seite liest –
   also bevor er den Rest zeichnet. Das Banner steht damit von Anfang an an
   seinem Platz, nichts springt.

   Sie macht NUR das Banner (Text und zwei Knöpfe). Ob gezählt wird und was
   die Knöpfe tun, steuert weiter app.js. Hier wird nichts gezählt und nichts
   gesendet. Gelesen wird nur die gespeicherte Wahl ("neustart-einwilligung"). */
(function(){
 var hinweis=document.querySelector(".demo-hinweis");
 if(!hinweis||document.getElementById("einwilligung"))return;

 /* Wurde schon gewählt? Dann bleibt das Banner versteckt (es wird nur für
    den Link "Datenschutz-Einstellungen" gebraucht). */
 var gewaehlt=false;
 try{
  var w=JSON.parse(localStorage.getItem("neustart-einwilligung"));
  gewaehlt=!!w&&typeof w.statistik==="boolean";
 }catch(e){}

 function el(tag,klasse,text){
  var e=document.createElement(tag);
  if(klasse)e.className=klasse;
  if(text)e.textContent=text;
  return e;
 }
 /* Der Link führt ohne JavaScript zur Erklärung; aus Unterordnern mit "../" */
 var pfad=location.pathname.indexOf("/produkte/")>-1?"../":"";

 var b=el("section","einwilligung");
 b.id="einwilligung";
 b.setAttribute("aria-labelledby","einwTitel");
 b.hidden=gewaehlt;
 var innen=el("div","einw-inhalt");
 var titel=el("h2",null,"Dürfen wir anonym zählen?");
 titel.id="einwTitel";titel.tabIndex=-1;
 var text=el("p",null,"Mit Ihrer Erlaubnis zählen wir, welche Seiten und Angebote angesehen und in den Warenkorb gelegt werden – ohne Namen, ohne Cookies, nur in unserer eigenen Datenbank. Nach 30 Tagen wird alles gelöscht. Ablehnen hat für Sie keine Nachteile. ");
 var mehr=el("a",null,"Mehr dazu in der Datenschutzerklärung");
 mehr.href=pfad+"datenschutz.html#statistik";
 text.appendChild(mehr);
 var stand=el("p","einw-stand");stand.id="einwStand";
 var knoepfe=el("div","einw-knoepfe");
 [["nein","Ablehnen"],["ja","Annehmen"]].forEach(function(p){
  var k=el("button","einw-knopf",p[1]);k.type="button";k.dataset.wahl=p[0];
  knoepfe.appendChild(k);
 });
 innen.appendChild(titel);innen.appendChild(text);innen.appendChild(stand);innen.appendChild(knoepfe);
 b.appendChild(innen);
 hinweis.parentNode.insertBefore(b,hinweis.nextSibling);
})();
