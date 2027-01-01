const NOMBRE="arise-nombre";
let nombre="",sb=null;
try{nombre=localStorage.getItem(NOMBRE)||""}catch(_){}
const pintaNombre=()=>{$("quien").textContent=nombre||"Sin nombre";$("nom").value=nombre};
async function ranking(){
 if(!sb){$("rm").textContent="El ranking funciona en la página de GitHub, después de configurar Supabase.";return}
 try{
  let {data:{session}}=await sb.auth.getSession();
  if(!session){const r=await sb.auth.signInAnonymously();if(r.error)throw r.error;session=r.data.session}
  if(nombre&&$("st").textContent!=="Cargando…"){
   const r=await sb.from("ranking").upsert({id:session.user.id,nombre,nivel:parseInt($("nivel").textContent.replace(/\D/g,""))||1,racha:+$("rc").textContent||0,dias:+$("tt").textContent||0});
   if(r.error)throw r.error}
  const {data,error}=await sb.from("ranking").select("*").order("nivel",{ascending:false}).order("dias",{ascending:false}).order("racha",{ascending:false}).limit(50);
  if(error)throw error;
  $("rk").textContent="";
  data.forEach((p,i)=>{const li=document.createElement("li");li.textContent=(["🥇","🥈","🥉"][i]||(i+1)+".")+" "+p.nombre+(p.id===session.user.id?" (tú)":"")+" · Nivel "+p.nivel+" · Racha "+p.racha+" · "+p.dias+" días";$("rk").append(li)});
  $("rm").textContent=nombre?"Ranking actualizado.":"Guarda tu nombre para aparecer.";
 }catch(_){$("rm").textContent="No se pudo cargar el ranking. Revisa tu conexión y la configuración."}
}
$("gn").onclick=()=>{const v=$("nom").value.trim();if(!v)return;nombre=v;try{localStorage.setItem(NOMBRE,v)}catch(_){}pintaNombre();ranking()};
document.querySelector('[data-t="ranking"]').addEventListener("click",ranking);
$("go").addEventListener("click",()=>setTimeout(ranking,1500));
if(SUPABASE_URL&&SUPABASE_KEY&&window.supabase)sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);
pintaNombre();
