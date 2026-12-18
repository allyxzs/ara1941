// Trilingual page (EN default, PT/ES selector, localStorage).
export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Community Supported Agriculture Box Planner · ara1941</title>
<style>
:root{--acc:#38bdf8}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:radial-gradient(900px 500px at 85% -10%,#38bdf833,transparent),#0b0f17;color:#e8edf5;min-height:100vh}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between;padding:22px clamp(16px,4vw,44px) 6px}
h1{font-size:clamp(25px,4.2vw,40px);margin:0;letter-spacing:-.02em}h1 .num{color:#38bdf8}
.sub{color:#9fb0c7;margin:6px 0 0;font-size:clamp(14px,2vw,17px);max-width:760px}
.langs{display:flex;gap:6px;background:#141d2d;border:1px solid #26344c;border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:#9fb0c7;padding:7px 15px;border-radius:999px;cursor:pointer;font-weight:700}
.langs button.on{background:#38bdf8;color:#0b0f17}
main{padding:18px clamp(16px,4vw,44px) 34px;max-width:1180px;margin:0 auto}
.card{background:linear-gradient(160deg,#16202f,#101826);border:1px solid #26344c;border-radius:22px;padding:22px;box-shadow:0 18px 44px #0008;backdrop-filter:blur(6px)}
.hero{text-align:center}.hero svg{max-width:560px}.hero p{color:#38bdf8;font-weight:700;margin:8px 0 0}
.form{display:grid;gap:14px;margin-top:4px}
label{display:flex;flex-direction:column;gap:7px;font-size:13px;font-weight:700;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em}
input,select{background:#0d1420;border:1px solid #2b3c58;color:#e8edf5;border-radius:13px;padding:12px 13px;font-size:16px;width:100%}
.actions{display:flex;flex-wrap:wrap;gap:11px;margin-top:18px}
button.go{background:#38bdf8;color:#0b0f17;border:0;border-radius:999px;padding:13px 26px;font-size:16px;font-weight:800;cursor:pointer}
button.ghost{background:transparent;color:#38bdf8;border:1.5px solid #38bdf8;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer}
.note{margin-top:16px;background:#38bdf814;border:1px solid #38bdf855;border-radius:14px;padding:12px 15px;color:#d7e1ef;font-size:14px;text-align:left}
h2{margin:0 0 14px;font-size:20px}.grid{display:grid;gap:12px}
.stat{background:#0d1420;border:1px solid #26344c;border-radius:16px;padding:14px;min-width:0}
.stat b{display:block;font-size:clamp(19px,2.6vw,27px);color:#38bdf8;word-break:break-word;line-height:1.25}
.stat b.long{font-size:16px;color:#e8edf5;font-weight:650}
.stat span{font-size:12px;color:#9fb0c7;text-transform:uppercase;letter-spacing:.06em;font-weight:700}
.warn{grid-column:1/-1;background:#2a1a12;border:1px solid #b4530955;border-radius:14px;padding:12px 15px;color:#fcd9b8}
footer{padding:0 clamp(16px,4vw,44px) 26px;color:#7286a0;font-size:13px;text-align:center}
.wrap{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:18px}@media(max-width:820px){.wrap{grid-template-columns:1fr}}.form{grid-template-columns:1fr 1fr!important}.grid{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}
</style></head><body>
<header><div><h1><span class="num">ara1941</span> <span id="t-title"></span></h1><p class="sub" id="t-subtitle"></p></div>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<main><div class="wrap">
<section class="card hero"><svg viewBox="0 0 320 200" width="100%" height="200" role="img" aria-label="hero"><rect x="62" y="14" width="58" height="50" rx="12" fill="#12202f" stroke="#38bdf8" stroke-width="3"/><circle cx="91" cy="39" r="13" fill="#38bdf8" opacity="0.85"/><path d="M91 26 q4 -8 12 -9" stroke="#4ade80" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="130" y="14" width="58" height="50" rx="12" fill="#12202f" stroke="#4ade80" stroke-width="3"/><circle cx="159" cy="39" r="13" fill="#4ade80" opacity="0.85"/><path d="M159 26 q4 -8 12 -9" stroke="#4ade80" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="198" y="14" width="58" height="50" rx="12" fill="#12202f" stroke="#f59e0b" stroke-width="3"/><circle cx="227" cy="39" r="13" fill="#f59e0b" opacity="0.85"/><path d="M227 26 q4 -8 12 -9" stroke="#4ade80" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="62" y="74" width="58" height="50" rx="12" fill="#12202f" stroke="#f472b6" stroke-width="3"/><circle cx="91" cy="99" r="13" fill="#f472b6" opacity="0.85"/><path d="M91 86 q4 -8 12 -9" stroke="#4ade80" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="130" y="74" width="58" height="50" rx="12" fill="#12202f" stroke="#a78bfa" stroke-width="3"/><circle cx="159" cy="99" r="13" fill="#a78bfa" opacity="0.85"/><path d="M159 86 q4 -8 12 -9" stroke="#4ade80" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="198" y="74" width="58" height="50" rx="12" fill="#12202f" stroke="#38bdf8" stroke-width="3"/><circle cx="227" cy="99" r="13" fill="#38bdf8" opacity="0.85"/><path d="M227 86 q4 -8 12 -9" stroke="#4ade80" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="62" y="134" width="58" height="50" rx="12" fill="#12202f" stroke="#facc15" stroke-width="3"/><circle cx="91" cy="159" r="13" fill="#facc15" opacity="0.85"/><path d="M91 146 q4 -8 12 -9" stroke="#4ade80" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="130" y="134" width="58" height="50" rx="12" fill="#12202f" stroke="#fb7185" stroke-width="3"/><circle cx="159" cy="159" r="13" fill="#fb7185" opacity="0.85"/><path d="M159 146 q4 -8 12 -9" stroke="#4ade80" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="198" y="134" width="58" height="50" rx="12" fill="#12202f" stroke="#34d399" stroke-width="3"/><circle cx="227" cy="159" r="13" fill="#34d399" opacity="0.85"/><path d="M227 146 q4 -8 12 -9" stroke="#4ade80" stroke-width="4" fill="none" stroke-linecap="round"/></svg><p id="t-hero"></p><div class="note" id="t-note"></div></section>
<section class="card"><form class="form" id="form"></form>
<div class="actions"><button class="go" id="run"></button><button class="ghost" id="demo"></button></div></section>
</div>
<section class="card" style="margin-top:22px"><h2 id="t-result"></h2><div class="grid" id="out"></div></section>
</main><footer id="t-footer"></footer>
<script>
var I18N={"en": {"title": "Community Supported Agriculture Box Planner", "subtitle": "Turn this week's CSA box into a menu before the greens wilt.", "hero": "Nine cells, one week of dinners", "run": "Plan the box", "demo": "Load demo", "result": "Weekly box menu", "note": "Use leafy greens and herbs first; roots and cabbage wait happily.", "footer": "Local and private · 127.0.0.1 only · zero dependencies", "r_warnings": "Warnings", "f_box_kg": "Box weight (kg)", "f_people": "People", "f_days": "Days to cover", "f_diet": "Diet", "f_minutes_per_day": "Cooking minutes/day", "opt_omnivore": "Omnivore", "opt_vegetarian": "Vegetarian", "opt_vegan": "Vegan", "r_box_kg": "Box (kg)", "r_servings": "Vegetable servings", "r_meals_planned": "Meals planned", "r_kg_per_person_day": "kg per person/day", "r_use_first": "Use first", "r_menu": "Menu sketch", "r_leftover_kg": "Likely leftover (kg)", "r_waste_risk_pct": "Waste risk (%)", "w_use_greens_first": "Leafy greens and herbs spoil first: cook them on day one.", "w_freeze_herbs": "Long stretch: freeze chopped herbs in oil cubes.", "w_box_too_big": "Box is big for the plan: share, pickle or freeze the surplus.", "w_quick_meals": "Short cooking time: favour stir-fries, soups and tray bakes.", "w_add_protein": "Add a protein anchor (beans, lentils, tofu, eggs or dairy) to each meal."}, "pt": {"title": "Community Supported Agriculture Box Planner", "subtitle": "Transforme a caixa da CSA desta semana em cardápio antes que as folhas murchem.", "hero": "Nove células, uma semana de jantares", "run": "Planejar a caixa", "demo": "Carregar demo", "result": "Cardápio semanal da caixa", "note": "Use folhas e ervas primeiro; raízes e repolho esperam sem pressa.", "footer": "Local e privado · só 127.0.0.1 · zero dependências", "r_warnings": "Alertas", "f_box_kg": "Peso da caixa (kg)", "f_people": "Pessoas", "f_days": "Dias a cobrir", "f_diet": "Dieta", "f_minutes_per_day": "Minutos de cozinha/dia", "opt_omnivore": "Onívora", "opt_vegetarian": "Vegetariana", "opt_vegan": "Vegana", "r_box_kg": "Caixa (kg)", "r_servings": "Porções de vegetais", "r_meals_planned": "Refeições planejadas", "r_kg_per_person_day": "kg por pessoa/dia", "r_use_first": "Use primeiro", "r_menu": "Esboço do cardápio", "r_leftover_kg": "Sobra provável (kg)", "r_waste_risk_pct": "Risco de desperdício (%)", "w_use_greens_first": "Folhas e ervas estragam primeiro: cozinhe no primeiro dia.", "w_freeze_herbs": "Período longo: congele ervas picadas em cubos de azeite.", "w_box_too_big": "A caixa é grande para o plano: compartilhe, faça conserva ou congele o excedente.", "w_quick_meals": "Pouco tempo de cozinha: prefira refogados, sopas e assados de bandeja.", "w_add_protein": "Adicione uma âncora de proteína (feijão, lentilha, tofu, ovos ou laticínios) a cada refeição."}, "es": {"title": "Community Supported Agriculture Box Planner", "subtitle": "Convierte la caja CSA de esta semana en menú antes de que las hojas se marchiten.", "hero": "Nueve celdas, una semana de cenas", "run": "Planificar la caja", "demo": "Cargar demo", "result": "Menú semanal de la caja", "note": "Usa hojas y hierbas primero; raíces y repollo esperan sin prisa.", "footer": "Local y privado · solo 127.0.0.1 · cero dependencias", "r_warnings": "Avisos", "f_box_kg": "Peso de la caja (kg)", "f_people": "Personas", "f_days": "Días a cubrir", "f_diet": "Dieta", "f_minutes_per_day": "Minutos de cocina/día", "opt_omnivore": "Omnívora", "opt_vegetarian": "Vegetariana", "opt_vegan": "Vegana", "r_box_kg": "Caja (kg)", "r_servings": "Porciones de verduras", "r_meals_planned": "Comidas planificadas", "r_kg_per_person_day": "kg por persona/día", "r_use_first": "Usa primero", "r_menu": "Esbozo del menú", "r_leftover_kg": "Sobra probable (kg)", "r_waste_risk_pct": "Riesgo de desperdicio (%)", "w_use_greens_first": "Hojas y hierbas se estropean primero: cocínalas el primer día.", "w_freeze_herbs": "Tramo largo: congela hierbas picadas en cubos de aceite.", "w_box_too_big": "La caja es grande para el plan: comparte, encurte o congela el excedente.", "w_quick_meals": "Poco tiempo de cocina: prefiere salteados, sopas y bandejas al horno.", "w_add_protein": "Añade un ancla de proteína (frijoles, lentejas, tofu, huevos o lácteos) a cada comida."}};
var FIELDS=[{"id": "box_kg", "type": "number", "options": null, "default": 8}, {"id": "people", "type": "number", "options": null, "default": 2}, {"id": "days", "type": "number", "options": null, "default": 5}, {"id": "diet", "type": "select", "options": ["omnivore", "vegetarian", "vegan"], "default": "vegetarian"}, {"id": "minutes_per_day", "type": "number", "options": null, "default": 35}];
var lang=localStorage.getItem("ara1941-lang")||"en";
if(!I18N[lang])lang="en";
function t(k){return I18N[lang][k]||k;}
function buildForm(){
  var f=document.getElementById("form");f.innerHTML="";
  FIELDS.forEach(function(fd){
    var lab=document.createElement("label");lab.textContent=t("f_"+fd.id);
    var inp;
    if(fd.type==="select"){inp=document.createElement("select");
      fd.options.forEach(function(o){var op=document.createElement("option");op.value=o;op.textContent=t("opt_"+o);inp.appendChild(op);});
    }else{inp=document.createElement("input");inp.type="number";inp.step="any";}
    inp.id="in-"+fd.id;inp.value=fd.default;lab.appendChild(inp);f.appendChild(lab);
  });
}
function applyLang(){
  document.documentElement.lang=lang==="pt"?"pt-BR":lang;
  ["title","subtitle","hero","note","result","footer"].forEach(function(k){
    document.getElementById("t-"+k).textContent=t(k);});
  document.getElementById("run").textContent=t("run");
  document.getElementById("demo").textContent=t("demo");
  document.querySelectorAll(".langs button").forEach(function(b){
    b.classList.toggle("on",b.dataset.lang===lang);});
  var vals={};FIELDS.forEach(function(fd){var el=document.getElementById("in-"+fd.id);if(el)vals[fd.id]=el.value;});
  buildForm();
  FIELDS.forEach(function(fd){if(vals[fd.id]!==undefined)document.getElementById("in-"+fd.id).value=vals[fd.id];});
}
function fmt(v){
  if(Array.isArray(v))return v.map(function(x){return t("w_"+x)!==("w_"+x)?t("w_"+x):x;}).join(" ");
  if(v&&typeof v==="object")return Object.keys(v).map(function(k){return k.replace(/_/g," ")+": "+v[k];}).join(" · ");
  if(typeof v==="string"&&t("opt_"+v)!==("opt_"+v))return t("opt_"+v);
  return String(v);
}
function render(data){
  var out=document.getElementById("out");out.innerHTML="";
  Object.keys(data).forEach(function(k){
    if(k==="warnings"&&(!data[k]||!data[k].length))return;
    var d=document.createElement("div");
    if(k==="warnings"){d.className="warn";d.textContent=t("r_warnings")+": "+fmt(data[k]);}
    else{d.className="stat";var b=document.createElement("b");var s=fmt(data[k]);b.textContent=s;
      if(s.length>26)b.className="long";
      var sp=document.createElement("span");sp.textContent=t("r_"+k)!==("r_"+k)?t("r_"+k):k.replace(/_/g," ");
      d.appendChild(b);d.appendChild(sp);}
    out.appendChild(d);
  });
}
function payload(){
  var p={};FIELDS.forEach(function(fd){var v=document.getElementById("in-"+fd.id).value;
    p[fd.id]=fd.type==="select"?v:Number(v);});return p;
}
document.getElementById("run").addEventListener("click",function(){
  fetch("/api/box",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload())})
    .then(function(r){return r.json();}).then(render);
});
document.getElementById("demo").addEventListener("click",function(){
  fetch("/api/demo").then(function(r){return r.json();}).then(render);
});
document.querySelectorAll(".langs button").forEach(function(b){
  b.addEventListener("click",function(){lang=b.dataset.lang;
    localStorage.setItem("ara1941-lang",lang);applyLang();});
});
applyLang();
fetch("/api/demo").then(function(r){return r.json();}).then(render);
</script></body></html>
`;
