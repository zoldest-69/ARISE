const $=i=>document.getElementById(i),KEY="reto-saitama";
const ICONO={f:"💪",a:"🔥",s:"🦵",c:"⚡"};
const EX=[["f","Flexiones",100],["a","Abdominales",100],["s","Sentadillas",100],["c","Saltos de tijera (min)",15]];
const iso=x=>x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
let items={},col=null,dirty=false,day=iso(new Date());
for(const [i,n,g] of EX){const l=document.createElement("label"),c=document.createElement("div"),t=document.createElement("span"),q=document.createElement("b");c.className="titulo";t.id="t"+i;q.id="q"+i;c.append(t,q);l.append(c);
 const x=document.createElement("input");x.id=i;x.type="number";x.min=0;x.step="1";x.placeholder="0";x.oninput=()=>dirty=true;
 const p=document.createElement("progress");p.id="p"+i;p.max=g;p.value=0;l.append(x,p);$("fm").append(l)}
const meta=(k,m)=>k<3?Math.round(100*m):15;
const factor=d=>{const ini=Object.keys(items).sort()[0]||d;return Math.min(1,.25+.1*Math.floor(Math.max(0,(new Date(d)-new Date(ini))/864e5)/7))};
const done=e=>e&&EX.every(([i],k)=>e[i]>=meta(k,e.m||1));
const domingo=d=>new Date(d+"T12:00").getDay()===0;
function render(){
 const fm=factor(iso(new Date()));EX.forEach((x,k)=>{x[2]=meta(k,fm);$("p"+x[0]).max=x[2]});
 setTimeout(extra);
 const now=iso(new Date());if(now!==day){day=now;dirty=false}
 const cur=items[day]||{};
 for(const [i] of EX){if(!dirty)$(i).value=cur[i]||"";$("p"+i).value=cur[i]||0}
 const c=new Date();c.setHours(12,0,0,0);let n=0;if(!done(items[iso(c)]))c.setDate(c.getDate()-1);
 for(let v=0;v<400;v++){const k=iso(c);if(done(items[k]))n++;else if(!domingo(k))break;c.setDate(c.getDate()-1)}
 const all=Object.keys(items).sort().reverse();
 $("rc").textContent=n;$("tt").textContent=all.filter(d=>done(items[d])).length;
 $("km").textContent=Math.round(all.reduce((t,d)=>t+(items[d].c||0),0)*10)/10;
 $("h").textContent=all.length?"":"Aún no hay días registrados.";
 for(const d of all.slice(0,366)){const e=items[d],li=document.createElement("li");
  li.textContent=(done(e)?"✅ ":"◻️ ")+d.split("-").reverse().join("/")+" · "+EX.map(([i,n])=>(e[i]||0)+" "+["flex","abd","sent","min"][["f","a","s","c"].indexOf(i)]).join(" · ");
  $("h").append(li)}
}
function ready(m){$("st").textContent=m;$("go").disabled=false}
$("go").onclick=async()=>{
 const e={};for(const [i] of EX)e[i]=Math.max(0,Number($(i).value)||0);
 const d=iso(new Date());e.m=factor(d);$("go").disabled=true;
 try{if(col)await col.doc("d"+d).set(e);else{const next={...items,[d]:e};localStorage.setItem(KEY,JSON.stringify(next));items=next}
  dirty=false;render();$("st").textContent=done(e)?"¡Día completado! ✔":"Avance guardado ✔"}
 catch(_){$("st").textContent="No se pudo guardar. Intenta de nuevo."}
 $("go").disabled=false};
(async()=>{
 let db=null,id=null;
 try{if(window.claude){db=await claude.use("db");const u=await claude.use("user");if(u)id=await u.id()}}catch(_){}
 if(db&&id){col=db.collection("data/users/"+id);
  col.onSnapshot(q=>{items={};for(const x of q.docs)if(/^d\d{4}-/.test(x.id))items[x.id.slice(1)]=x.data();render();ready("Tus datos se guardan en tu cuenta.")},
   ()=>{$("st").textContent="No se pudieron cargar tus datos. Recarga la página."});
 }else{try{items=JSON.parse(localStorage.getItem(KEY))||{}}catch(_){}
  render();ready("Los datos se guardan solo en este navegador.")}
})();

let antes;
function pct(){
 const tot=Math.round(EX.reduce((a,[i,,g])=>a+Math.min((+$(i).value||0)/g,1)*25,0));
 $("anillo").style.setProperty("--p",tot);$("total").textContent=tot+"%";
 for(const [i,n,g] of EX){const v=+$(i).value||0;const r=Math.min(100,Math.round(v/g*100));$("e"+i).textContent=ICONO[i];$("v"+i).textContent=r+"%";document.querySelector(`.ranura[data-i="${i}"]`).classList.toggle("llena",r===100);$("t"+i).textContent=ICONO[i]+" "+n+": "+v+" / "+g;$("q"+i).textContent=Math.min(100,Math.round(v/g*100))+"%"}
}
function extra(){
 pct();
 const suma=i=>Object.values(items).reduce((t,e)=>t+(e[i]||0),0);
 $("str").textContent=10+Math.floor(suma("f")/100);$("vit").textContent=10+Math.floor((suma("a")+suma("s"))/200);$("agi").textContent=10+Math.floor(suma("c")/15);
 const xp=Math.round(Object.values(items).reduce((t,e)=>t+EX.reduce((a,[i],k)=>a+Math.min((e[i]||0)/meta(k,e.m||1),1)*25,0),0));
 const niv=Math.floor(xp/300)+1;
 $("nivel").textContent="Nivel "+niv;$("xp").value=xp%300;$("xpt").textContent=(xp%300)+" / 300 XP";
 $("rango").textContent=[[36,"S"],[21,"A"],[11,"B"],[6,"C"],[3,"D"],[1,"E"]].find(r=>niv>=r[0])[1];
 $("cal").textContent="";
  const y=new Date().getFullYear(),ahora=iso(new Date());
 for(let m=0;m<12;m++){const t=document.createElement("h3"),g=document.createElement("div");g.className="mes";
  t.textContent=new Date(y,m,1).toLocaleDateString("es",{month:"long"})+" "+y;
  for(let v=(new Date(y,m,1).getDay()+6)%7;v>0;v--)g.append(document.createElement("i"));
  for(let n=1;n<=new Date(y,m+1,0).getDate();n++){const k=iso(new Date(y,m,n)),e=items[k],c=document.createElement("span");c.textContent=n;
   c.className=(done(e)?"ok":e&&EX.some(([i])=>e[i])?"medio":"")+(k===ahora?" hoy":"")+(domingo(k)?" desc":"");g.append(c)}
  $("cal").append(t,g)}
 window.logros&&logros();
 const hoy=done(items[iso(new Date())]);if(antes===false&&hoy)$("aviso").hidden=false;
 if($("st").textContent!=="Cargando…")antes=!!hoy;
}
for(const [i] of EX){const paso=i==="c"?5:10,b=document.createElement("button");
 b.type="button";b.textContent="+"+paso;
 b.onclick=()=>{$(i).value=Math.round(((+$(i).value||0)+paso)*10)/10;dirty=true;$(i).dispatchEvent(new Event("input"))};
 $("p"+i).before(b);$(i).addEventListener("input",()=>{$("p"+i).value=$(i).value;pct()})}
setInterval(()=>{const a=new Date(),f=new Date(a);f.setHours(24,0,0,0);
 const s=Math.floor((f-a)/1000);
 $("reloj").textContent=[s/3600,s/60%60,s%60].map(v=>String(Math.floor(v)).padStart(2,"0")).join(":")},1000);
for(const b of document.querySelectorAll("nav button"))b.onclick=()=>{
 for(const o of document.querySelectorAll("nav button")){o.classList.toggle("on",o===b);$("t-"+o.dataset.t).hidden=o!==b}
 $("go").disabled=!$("st").textContent||$("st").textContent==="Cargando…";scrollTo(0,0)};
for(const r of document.querySelectorAll(".ranura"))r.onclick=()=>{$(r.dataset.i).scrollIntoView({block:"center",behavior:"smooth"});$(r.dataset.i).focus({preventScroll:true})};
