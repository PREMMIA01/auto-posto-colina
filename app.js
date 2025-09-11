// ===== Configuração dos tanques =====
const TANKS = [
  { key:"gcomum", name:"🟡 G. Comum (30k)", capacity:30000, table:"30k" },
  { key:"gadi",   name:"🔵 G. Aditivada (15k)", capacity:15000, table:"15k" },
  { key:"ds10",   name:"🟠 D. S10 (15k)", capacity:15000, table:"15k" },
  { key:"ds500",  name:"🟤 D. S500 (30k)", capacity:30000, table:"30k" },
];

// ===== Tabelas FIXAS embutidas =====
const TABLE_30K = {
  "1": 12.0,
  "2": 38.0,
  "3": 66.0,
  "4": 101.0,
  "5": 141.0,
  "6": 186.0,
  "7": 234.0,
  "8": 286.0,
  "9": 341.0
};
const TABLE_15K = {
  "1": 6.0,
  "2": 17.0,
  "3": 32.0,
  "4": 50.0,
  "5": 70.0,
  "6": 92.0,
  "7": 116.0,
  "8": 142.0,
  "9": 169.0
};

const TABLES = { "30k": TABLE_30K, "15k": TABLE_15K };

// ===== AJUDAR =====
const fmt2 = n => Number(n||0).toLocaleString("pt-BR", {maximumFractionDigits:0});
function lookupExact(map, nivel){
  const k = String(Math.round(Number(nivel)));
  return (map && k in map) ? Number(map[k]) : null;
}

// ===== UI =====
const rowsEl   = document.getElementById("rows");
const shareBtn = document.getElementById("shareBtn");
const copyBtn  = document.getElementById("copyBtn");
const statusCopy = document.getElementById("statusCopy");

const inputs={}, outputs={};

function buildRows(){
  rowsEl.innerHTML = "";
  TANKS.forEach(t=>{
    const row = document.createElement("div");
    row.className = "table-row grid-4";

    const c1 = document.createElement("div");
    c1.innerHTML = `<span class="badge">${t.name}</span>`;

    const c2 = document.createElement("div");
    const inp = document.createElement("input");
    inp.type = "number";
    inp.placeholder = "Ex.: 87";
    inp.className = "input";
    inputs[t.key] = inp;
    inp.oninput = ()=> updateRow(t);
    c2.appendChild(inp);

    const c3 = document.createElement("div");
    c3.textContent = t.capacity.toLocaleString("pt-BR") + " L";

    const c4 = document.createElement("div");
    const lit = document.createElement("div");
    lit.id = "lit-" + t.key;
    lit.textContent = "—";
    outputs[t.key] = lit;
    c4.appendChild(lit);

    row.append(c1,c2,c3,c4);
    rowsEl.appendChild(row);
  });
}

function updateRow(t){
  const nivel = Number(inputs[t.key].value);
  const out = outputs[t.key];
  if (!Number.isFinite(nivel)){ out.textContent = "—"; return; }
  const table = TABLES[t.table];
  const litros = lookupExact(table, nivel);
  out.textContent = litros===null ? "nível não cadastrado" : fmt2(litros);
}

// ===== Texto da Medição (PLAIN TEXT) =====
function buildSharePlainText(){
  const today = new Date();
  const dd = String(today.getDate()).padStart(2,'0');
  const mm = String(today.getMonth()+1).padStart(2,'0');
  const yyyy = today.getFullYear();
  const dmy = `${dd}/${mm}/${yyyy}`;

  const get = k => (inputs[k].value||"0");
  const lit = k => outputs[k].textContent || "—";

  return [
    "*Auto Posto Colina:*",
    "      MEDIÇÃO DOS TANQUES",
    `         ${dmy} `,
    `🟡 G.Comum= ${get("gcomum")} (${lit("gcomum")})`,
    `🔵 G Aditivada= ${get("gadi")} (${lit("gadi")}) `,
    `🟠 D S10= ${get("ds10")} (${lit("ds10")})`,
    `🟤 D S500= ${get("ds500")} (${lit("ds500")})`,
    "       AUTO POSTO COLINA.."
  ].join("\n");
}

// ===== Abrir WhatsApp (WebView-friendly) =====
async function openWhatsAppShare(){
  const text = buildSharePlainText();
  const encoded = encodeURIComponent(text);

  // 1) Tenta o esquema nativo (funciona quando o app do WhatsApp está instalado)
  try {
    location.href = "whatsapp://send?text=" + encoded;
  } catch(e) {
    // ignora
  }

  // 2) Fallback: abre a página web do WhatsApp (api.whatsapp.com)
  // Damos um pequeno delay para o Android decidir o esquema nativo primeiro
  setTimeout(()=>{
    // Em WebView, usar location.href é mais confiável que window.open
    location.href = "https://api.whatsapp.com/send?text=" + encoded;
  }, 300);
}

// Botões
shareBtn.onclick = openWhatsAppShare;

copyBtn.onclick  = async ()=>{
  const plain = buildSharePlainText();
  try{
    await navigator.clipboard.writeText(plain);
    statusCopy.hidden=false; setTimeout(()=> statusCopy.hidden=true,1500);
  }catch{
    alert("Copie manualmente:\n\n"+plain);
  }
};

// Init
buildRows();
TANKS.forEach(updateRow);

// PWA
if ("serviceWorker" in navigator){
  window.addEventListener("load", ()=> navigator.serviceWorker.register("sw.js").catch(()=>{}));
}
