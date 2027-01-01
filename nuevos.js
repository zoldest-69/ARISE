const leer=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(_){return d}};
const poner=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(_){return false}};
// Avatares y títulos
const TITULOS={E:"Novato",D:"Aprendiz",C:"Cazador",B:"Veterano",A:"Élite",S:"Monarca"};
const marca=document.createElement("span");marca.id="av";$("quien").before(marca);
let avatar=leer("arise-avatar","🥷");
function pintaAvatar(){marca.textContent=avatar+" ";$("titulo").textContent="Título: "+TITULOS[$("rango").textContent];
 for(const b of $("avs").children)b.classList.toggle("on",b.textContent===avatar)}
for(const a of ["🥷","🧙","🦸","🧝","🐺","🐉"]){const b=document.createElement("button");b.type="button";b.textContent=a;
 b.onclick=()=>{avatar=a;poner("arise-avatar",a);pintaAvatar()};$("avs").append(b)}
// Peso y medidas
let medidas=leer("arise-medidas",[]);
function pintaMedidas(){$("ml").textContent="";
 for(const m of medidas.slice(-10).reverse()){const li=document.createElement("li");
  li.textContent=[m.d.split("-").reverse().join("/"),m.p&&m.p+" kg",m.c&&"cintura "+m.c+" cm",m.b&&"brazo "+m.b+" cm"].filter(Boolean).join(" · ");$("ml").append(li)}}
$("mg").onclick=()=>{const m={d:iso(new Date()),p:+$("mp").value||0,c:+$("mc").value||0,b:+$("mb").value||0};
 if(!m.p&&!m.c&&!m.b)return;
 const lista=[...medidas.filter(x=>x.d!==m.d),m];if(!poner("arise-medidas",lista))return;
 medidas=lista;for(const i of ["mp","mc","mb"])$(i).value="";pintaMedidas()};
// Subida de nivel
let sonido,anterior=null;
$("go").addEventListener("click",()=>{try{sonido=sonido||new AudioContext();sonido.resume()}catch(_){}});
function fanfarria(){if(!sonido)return;
 [523,659,784,1047].forEach((f,i)=>{const o=sonido.createOscillator(),g=sonido.createGain(),t=sonido.currentTime+i*.14;
  o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);
  o.connect(g).connect(sonido.destination);o.start(t);o.stop(t+.35)})}
new MutationObserver(()=>{pintaAvatar();
 if($("st").textContent==="Cargando…")return;
 const n=parseInt($("nivel").textContent.replace(/\D/g,""));
 if(anterior!==null&&n>anterior){$("aviso").querySelector("h2").textContent="¡Subiste de nivel!";
  $("aviso").querySelector("p").textContent="Ahora eres nivel "+n;$("aviso").hidden=false;fanfarria()}
 anterior=n}).observe($("nivel"),{childList:true});
pintaAvatar();pintaMedidas();
