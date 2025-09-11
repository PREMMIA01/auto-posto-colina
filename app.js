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
  "9": 341.0,
  "10": 399.0,
  "11": 459.0,
  "12": 523.0,
  "13": 589.0,
  "14": 658.0,
  "15": 728.0,
  "16": 802.0,
  "17": 878.0,
  "18": 954.0,
  "19": 1034.0,
  "20": 1115.0,
  "21": 1198.0,
  "22": 1283.0,
  "23": 1370.0,
  "24": 1458.0,
  "25": 1549.0,
  "26": 1640.0,
  "27": 1734.0,
  "28": 1829.0,
  "29": 1925.0,
  "30": 2023.0,
  "31": 2122.0,
  "32": 2223.0,
  "33": 2325.0,
  "34": 2426.0,
  "35": 2533.0,
  "36": 2639.0,
  "37": 2746.0,
  "38": 2854.0,
  "39": 2964.0,
  "40": 3075.0,
  "41": 3187.0,
  "42": 3300.0,
  "43": 3414.0,
  "44": 3529.0,
  "45": 3645.0,
  "46": 3762.0,
  "47": 3880.0,
  "48": 3999.0,
  "49": 4119.0,
  "50": 4240.0,
  "51": 4362.0,
  "52": 4485.0,
  "53": 4609.0,
  "54": 4733.0,
  "55": 4859.0,
  "56": 4985.0,
  "57": 5122.0,
  "58": 5240.0,
  "59": 5369.0,
  "60": 5498.0,
  "61": 5628.0,
  "62": 5759.0,
  "63": 5891.0,
  "64": 6023.0,
  "65": 6156.0,
  "66": 6290.0,
  "67": 6424.0,
  "68": 6599.0,
  "69": 6695.0,
  "70": 6831.0,
  "71": 6968.0,
  "72": 7106.0,
  "73": 7244.0,
  "74": 7382.0,
  "75": 7521.0,
  "76": 7661.0,
  "77": 7801.0,
  "78": 7942.0,
  "79": 8083.0,
  "80": 8225.0,
  "81": 8367.0,
  "82": 8510.0,
  "83": 8533.0,
  "84": 8797.0,
  "85": 8941.0,
  "86": 9085.0,
  "87": 9230.0,
  "88": 9375.0,
  "89": 9521.0,
  "90": 9667.0,
  "91": 9813.0,
  "92": 9960.0,
  "93": 10107.0,
  "94": 10255.0,
  "95": 10403.0,
  "96": 10551.0,
  "97": 10699.0,
  "98": 10848.0,
  "99": 10997.0,
  "100": 11146.0,
  "101": 11496.0,
  "102": 11495.0,
  "103": 11595.0,
  "104": 11746.0,
  "105": 11896.0,
  "106": 12047.0,
  "107": 12198.0,
  "108": 12349.0,
  "109": 12500.0,
  "110": 12652.0,
  "111": 12803.0,
  "112": 12955.0,
  "113": 13107.0,
  "114": 13259.0,
  "115": 13411.0,
  "116": 13564.0,
  "117": 13716.0,
  "118": 13868.0,
  "119": 14021.0,
  "120": 14174.0,
  "121": 14327.0,
  "122": 14479.0,
  "123": 14632.0,
  "124": 14785.0,
  "125": 14938.0,
  "126": 15091.0,
  "127": 15244.0,
  "128": 15397.0,
  "129": 15550.0,
  "130": 15703.0,
  "131": 15856.0,
  "132": 16009.0,
  "133": 16162.0,
  "134": 16315.0,
  "135": 16467.0,
  "136": 16620.0,
  "137": 16773.0,
  "138": 16925.0,
  "139": 17078.0,
  "140": 17230.0,
  "141": 17382.0,
  "142": 17534.0,
  "143": 17686.0,
  "144": 17838.0,
  "145": 17990.0,
  "146": 18141.0,
  "147": 18292.0,
  "148": 18444.0,
  "149": 18595.0,
  "150": 18745.0,
  "151": 18896.0,
  "152": 19046.0,
  "153": 19196.0,
  "154": 19346.0,
  "155": 19495.0,
  "156": 19645.0,
  "157": 19794.0,
  "158": 19942.0,
  "159": 20091.0,
  "160": 20239.0,
  "161": 20387.0,
  "162": 20534.0,
  "163": 20681.0,
  "164": 20828.0,
  "165": 20974.0,
  "166": 21120.0,
  "167": 21266.0,
  "168": 21411.0,
  "169": 21556.0,
  "170": 21701.0,
  "171": 21845.0,
  "172": 21988.0,
  "173": 22131.0,
  "174": 22274.0,
  "175": 22416.0,
  "176": 22558.0,
  "177": 22699.0,
  "178": 22840.0,
  "179": 22980.0,
  "180": 23120.0,
  "181": 23259.0,
  "182": 23398.0,
  "183": 23536.0,
  "184": 23673.0,
  "185": 23810.0,
  "186": 23946.0,
  "187": 24082.0,
  "188": 24217.0,
  "189": 24351.0,
  "190": 24485.0,
  "191": 24618.0,
  "192": 24750.0,
  "193": 24882.0,
  "194": 25013.0,
  "195": 25143.0,
  "196": 25273.0,
  "197": 25401.0,
  "198": 25529.0,
  "199": 25656.0,
  "200": 25782.0,
  "201": 25908.0,
  "202": 26032.0,
  "203": 26156.0,
  "204": 26279.0,
  "205": 26401.0,
  "206": 26522.0,
  "207": 26642.0,
  "208": 26761.0,
  "209": 26879.0,
  "210": 26997.0,
  "211": 27113.0,
  "212": 27228.0,
  "213": 27342.0,
  "214": 27455.0,
  "215": 27567.0,
  "216": 27677.0,
  "217": 27787.0,
  "218": 27895.0,
  "219": 28002.0,
  "220": 28108.0,
  "221": 28213.0,
  "222": 28316.0,
  "223": 28418.0,
  "224": 28519.0,
  "225": 28618.0,
  "226": 28716.0,
  "227": 28813.0,
  "228": 28908.0,
  "229": 29001.0,
  "230": 29093.0,
  "231": 29183.0,
  "232": 29271.0,
  "233": 29358.0,
  "234": 29443.0,
  "235": 29526.0,
  "236": 29608.0,
  "237": 29687.0,
  "238": 29765.0,
  "239": 29840.0,
  "240": 29913.0,
  "241": 29984.0,
  "242": 30052.0,
  "243": 30118.0,
  "244": 30182.0,
  "245": 30243.0,
  "246": 30301.0,
  "247": 30355.0,
  "248": 30407.0,
  "249": 30456.0,
  "250": 30500.0,
  "251": 30540.0,
  "252": 30576.0,
  "253": 30606.0,
  "254": 30629.0,
  "255": 30642.0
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
  "9": 169.0,
  "10": 198.0,
  "11": 228.0,
  "12": 260.0,
  "13": 293.0,
  "14": 327.0,
  "15": 362.0,
  "16": 399.0,
  "17": 436.0,
  "18": 475.0,
  "19": 514.0,
  "20": 555.0,
  "21": 596.0,
  "22": 638.0,
  "23": 681.0,
  "24": 725.0,
  "25": 770.0,
  "26": 816.0,
  "27": 862.0,
  "28": 909.0,
  "29": 957.0,
  "30": 1006.0,
  "31": 1055.0,
  "32": 1106.0,
  "33": 1156.0,
  "34": 1208.0,
  "35": 1260.0,
  "36": 1313.0,
  "37": 1366.0,
  "38": 1420.0,
  "39": 1475.0,
  "40": 1530.0,
  "41": 1586.0,
  "42": 1642.0,
  "43": 1699.0,
  "44": 1756.0,
  "45": 1814.0,
  "46": 1872.0,
  "47": 1931.0,
  "48": 1991.0,
  "49": 2051.0,
  "50": 2111.0,
  "51": 2172.0,
  "52": 22233.0,
  "53": 2295.0,
  "54": 2357.0,
  "55": 2419.0,
  "56": 2482.0,
  "57": 2546.0,
  "58": 2610.0,
  "59": 2674.0,
  "60": 2738.0,
  "61": 2803.0,
  "62": 2868.0,
  "63": 2934.0,
  "64": 3000.0,
  "65": 3066.0,
  "66": 3133.0,
  "67": 3200.0,
  "68": 3267.0,
  "69": 3335.0,
  "70": 3403.0,
  "71": 3473.0,
  "72": 3539.0,
  "73": 3608.0,
  "74": 3677.0,
  "75": 3746.0,
  "76": 3816.0,
  "77": 3886.0,
  "78": 3956.0,
  "79": 4026.0,
  "80": 4097.0,
  "81": 4168.0,
  "82": 4239.0,
  "83": 4310.0,
  "84": 4381.0,
  "85": 4453.0,
  "86": 4525.0,
  "87": 4597.0,
  "88": 4669.0,
  "89": 4742.0,
  "90": 4815.0,
  "91": 4888.0,
  "92": 4961.0,
  "93": 5034.0,
  "94": 5107.0,
  "95": 5181.0,
  "96": 5254.0,
  "97": 5328.0,
  "98": 5402.0,
  "99": 5476.0,
  "100": 5551.0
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
