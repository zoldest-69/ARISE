// Temporizador 30 s / 30 s
let reloj=null,audio;
function pitido(f){try{const o=audio.createOscillator();o.frequency.value=f;o.connect(audio.destination);o.start();o.stop(audio.currentTime+.25)}catch(_){}}
$("ci").onclick=()=>{
 if(reloj){clearInterval(reloj);reloj=null;$("ci").textContent="Iniciar";$("cf").textContent="Detenido";return}
 try{audio=audio||new AudioContext();audio.resume()}catch(_){}
 const ini=Date.now(),previo=+$("c").value||0;let antes="",hechas=0;$("ci").textContent="Detener";pitido(880);
 reloj=setInterval(()=>{const s=Math.floor((Date.now()-ini)/1000),ronda=Math.floor(s/60),salta=s%60<30,fase=salta?"¡Salta!":"Descansa";
  if(ronda>hechas){hechas=Math.min(ronda,15);$("c").value=previo+hechas;$("c").dispatchEvent(new Event("input"))}
  if(ronda>=15){clearInterval(reloj);reloj=null;$("cf").textContent="¡Terminado! Pulsa Registrar avance";$("ci").textContent="Iniciar";pitido(1200);return}
  if(fase!==antes){if(antes)pitido(salta?880:440);antes=fase}
  $("cf").textContent=fase;$("cs").textContent=30-s%30;$("cr").textContent="Ronda "+(ronda+1)+" de 15"},250)};
// Logros
let vistos=null;
function logros(){
 const dias=Object.keys(items).sort(),completos=dias.filter(d=>done(items[d])).length;
 let mejor=0,n=0;
 if(dias.length){const c=new Date(dias[0]+"T12:00"),fin=iso(new Date());
  while(iso(c)<=fin){const k=iso(c);if(done(items[k]))mejor=Math.max(mejor,++n);else if(!domingo(k)&&k!==fin)n=0;c.setDate(c.getDate()+1)}}
 const suma=i=>dias.reduce((t,d)=>t+(items[d][i]||0),0);
 const L=[["Despertar: 1 día completo",completos>=1],["Constancia: 7 de racha",mejor>=7],["Disciplina: 30 días completos",completos>=30],["Brazos de acero: 1000 flexiones",suma("f")>=1000],["Resorte: 100 min de saltos",suma("c")>=100],["Leyenda: 100 días completos",completos>=100]];
 $("lg").textContent="";
 for(const [t,ok] of L){const li=document.createElement("li");li.textContent=(ok?"🏆 ":"🔒 ")+t;$("lg").append(li)}
 if($("st").textContent==="Cargando…")return;
 const ahora=L.filter(l=>l[1]).map(l=>l[0]),nuevo=vistos&&ahora.find(t=>!vistos.includes(t));
 if(nuevo){$("aviso").querySelector("h2").textContent="Logro desbloqueado";$("aviso").querySelector("p").textContent=nuevo;$("aviso").hidden=false}
 vistos=ahora;
}
// Copia de seguridad
$("ex").onclick=()=>{$("bk").value=JSON.stringify(items);$("bk").select();navigator.clipboard?.writeText($("bk").value).catch(()=>{});$("bm").textContent="Copia este texto y guárdalo en tus notas."};
$("im").onclick=async()=>{
 try{const datos=JSON.parse($("bk").value),limpio={};
  for(const [d,e] of Object.entries(datos))if(/^\d{4}-\d\d-\d\d$/.test(d))limpio[d]={f:+e.f||0,a:+e.a||0,s:+e.s||0,c:+e.c||0,m:+e.m||1};
  if(!Object.keys(limpio).length)throw 0;
  if(col)for(const [d,e] of Object.entries(limpio))await col.doc("d"+d).set(e);
  else{items={...items,...limpio};localStorage.setItem(KEY,JSON.stringify(items))}
  render();$("bm").textContent="Copia importada ✔"}
 catch(_){$("bm").textContent="No se pudo importar. Pega la copia completa."}};
if(!window.claude&&"serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
