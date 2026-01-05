// script.js — Imperium Roleplay (sem admin, estilo painel)
// contém todos os artigos e lógica de filtro / seleção / cálculo

// ======= DADOS (todas as leis) =======
const PENAS_MAP = {
  "art1_homicidio": { title: "Art.1 - Homicídio", category: "Vida", meses: 60, multa: 100000, fianca: false },
  "art2_lesao": { title: "Art.2 - Lesão Corporal", category: "Vida", meses: 24, multa: 15000, fianca: true },
  "art3_ameaca": { title: "Art.3 - Ameaça", category: "Vida", meses: 6, multa: 5000, fianca: true },
  "art4_sequestro": { title: "Art.4 - Sequestro", category: "Vida", meses: 48, multa: 60000, fianca: false },
  "art5_carcer_privado": { title: "Art.5 - Cárcere Privado", category: "Vida", meses: 36, multa: 20000, fianca: false },
  "art6_tent_homicidio": { title: "Art.6 - Tentativa de Homicídio", category: "Vida", meses: 48, multa: 50000, fianca: false },

  "art7_furto": { title: "Art.7 - Furto a veículos e pessoas", category: "Roubo", meses: 12, multa: 6000, fianca: true },
  "art8_furto_veic_oficiais": { title: "Art.8 - Furto de veículos de trabalhos legais", category: "Roubo", meses: 18, multa: 9000, fianca: true },
  "art9_roubo": { title: "Art.9 - Roubo a veículos e pessoas", category: "Roubo", meses: 30, multa: 20000, fianca: false },
  "art10_latrocinio": { title: "Art.10 - Latrocínio", category: "Roubo", meses: 80, multa: 120000, fianca: false },
  "art11_assalto_caixa": { title: "Art.11 - Assalto a Caixa Eletrônico", category: "Roubo", meses: 48, multa: 40000, fianca: false },
  "art12_assalto_ammunation": { title: "Art.12 - Assalto a Ammunation", category: "Roubo", meses: 40, multa: 35000, fianca: false },
  "art13_assalto_loja": { title: "Art.13 - Assalto a Loja de Departamento", category: "Roubo", meses: 36, multa: 30000, fianca: false },
  "art14_assalto_banco_fleeca": { title: "Art.14 - Assalto ao Banco Fleeca", category: "Roubo", meses: 60, multa: 70000, fianca: false },
  "art15_tentativa_furto_oficiais": { title: "Art.15 - Tentativa de furto de veículos oficiais", category: "Roubo", meses: 12, multa: 7000, fianca: true },
  "art16a_banco_central": { title: "Art.16a - Ações envolvendo Banco Central", category: "Roubo", meses: 90, multa: 150000, fianca: false },
  "art16b_banco_paleto": { title: "Art.16b - Ações envolvendo Banco de Paleto", category: "Roubo", meses: 80, multa: 120000, fianca: false },
  "art16c_joalheria": { title: "Art.16c - Ações envolvendo Joalheria", category: "Roubo", meses: 70, multa: 110000, fianca: false },
  "art16d_niobio": { title: "Art.16d - Ações envolvendo Nióbio", category: "Roubo", meses: 70, multa: 110000, fianca: false },

  "art18_extorsao": { title: "Art.18 - Extorsão", category: "Fraude", meses: 36, multa: 40000, fianca: false },
  "art16_extorsao_sequestro": { title: "Art.16 - Extorsão mediante sequestro", category: "Fraude", meses: 60, multa: 80000, fianca: false },
  "art20_estelionato": { title: "Art.20 - Estelionato", category: "Fraude", meses: 24, multa: 25000, fianca: true },
  "art21_falsidade": { title: "Art.21 - Falsidade Ideológica", category: "Fraude", meses: 18, multa: 15000, fianca: true },
  "art22_uso_fardamento": { title: "Art.22 - Uso Ilegal de fardamento policial", category: "Fraude", meses: 6, multa: 8000, fianca: true },
  "art23_falsificacao": { title: "Art.23 - Falsificação", category: "Fraude", meses: 30, multa: 30000, fianca: false },
  "art24a_posse_moeda_5k": { title: "Art.24a - Posse Moeda Falsificada (até 5k)", category: "Fraude", meses: 6, multa: 3000, fianca: true },
  "art24b_posse_moeda_6_25k": { title: "Art.24b - Posse Moeda Falsificada (6k-25k)", category: "Fraude", meses: 18, multa: 20000, fianca: true },
  "art24c_posse_moeda_26k": { title: "Art.24c - Posse Moeda Falsificada (acima 26k)", category: "Fraude", meses: 36, multa: 60000, fianca: false },

  "art26_corrupcao_passiva": { title: "Art.26 - Corrupção Passiva", category: "Administração", meses: 48, multa: 80000, fianca: false },
  "art27_corrupcao_ativa": { title: "Art.27 - Corrupção Ativa", category: "Administração", meses: 48, multa: 80000, fianca: false },
  "art28_fuga_presos": { title: "Art.28 - Fuga de Presos", category: "Administração", meses: 24, multa: 20000, fianca: true },
  "art29_ataque_comboio": { title: "Art.29 - Ataque a comboio policial", category: "Administração", meses: 72, multa: 90000, fianca: false },
  "art30_invasao_militar": { title: "Art.30 - Invasão/Ataque a Área Militar", category: "Administração", meses: 84, multa: 100000, fianca: false },

  "art32_formacao_quadrilha": { title: "Art.32 - Formação de Quadrilha", category: "Ordem", meses: 36, multa: 40000, fianca: false },
  "art33_associacao": { title: "Art.33 - Associação Criminosa", category: "Ordem", meses: 24, multa: 20000, fianca: true },
  "art34_omissao_socorro": { title: "Art.34 - Omissão de Socorro", category: "Ordem", meses: 6, multa: 3000, fianca: true },
  "art35_posse_itens_ilegais": { title: "Art.35 - Posse de Itens Ilegais", category: "Ordem", meses: 24, multa: 25000, fianca: false },
  "art36_ato_obsceno": { title: "Art.36 - Ato Obsceno", category: "Ordem", meses: 3, multa: 1000, fianca: true },
  "art37_trafico": { title: "Art.37 - Tráfico de Drogas", category: "Ordem", meses: 60, multa: 90000, fianca: false },
  "art38_desobediencia": { title: "Art.38 - Desobediência", category: "Ordem", meses: 4, multa: 2000, fianca: true },
  "art39_desacato": { title: "Art.39 - Desacato", category: "Ordem", meses: 6, multa: 5000, fianca: true },
  "art40_perturbacao": { title: "Art.40 - Pertubação de Sossego", category: "Ordem", meses: 2, multa: 800, fianca: true },
  "art41_resistencia": { title: "Art.41 - Resistência", category: "Ordem", meses: 12, multa: 6000, fianca: true },
  "art42_obstrucao": { title: "Art.42 - Obstrução da Justiça", category: "Ordem", meses: 48, multa: 70000, fianca: false },
  "art43_incidencia_crime": { title: "Art.43 - Incitação ao Crime", category: "Ordem", meses: 12, multa: 10000, fianca: true },
  "art44_terrorismo": { title: "Art.44 - Terrorismo (confronto armado)", category: "Ordem", meses: 100, multa: 150000, fianca: false },
  "art45_recusa_id": { title: "Art.45 - Recusa em Fornecer Identificação", category: "Ordem", meses: 2, multa: 1000, fianca: true },

  "art47_porte_baixo": { title: "Art.47 - Porte Ilegal (Pistola)", category: "Desarmamento", meses: 24, multa: 20000, fianca: false },
  "art48_porte_medio": { title: "Art.48 - Porte Ilegal (SMG)", category: "Desarmamento", meses: 36, multa: 35000, fianca: false },
  "art49_porte_alto": { title: "Art.49 - Porte Ilegal (Fuzil)", category: "Desarmamento", meses: 48, multa: 60000, fianca: false },
  "art50_omissao_cautela": { title: "Art.50 - Omissão de Cautela", category: "Desarmamento", meses: 12, multa: 10000, fianca: true },
  "art51_trafico_armas": { title: "Art.51 - Tráfico de Armas", category: "Desarmamento", meses: 84, multa: 120000, fianca: false },
  "art52_trafico_municao": { title: "Art.52 - Tráfico de Munição", category: "Desarmamento", meses: 60, multa: 90000, fianca: false },

  "art53_vandalismo": { title: "Art.53 - Vandalismo", category: "Propriedade", meses: 6, multa: 8000, fianca: true },
  "art54_dano_pat_publico": { title: "Art.54 - Dano ao patrimônio público", category: "Propriedade", meses: 24, multa: 30000, fianca: false },

  "art55_atropelamento": { title: "Art.55 - Atropelamento com lesão corporal", category: "Trânsito", meses: 30, multa: 40000, fianca: false },
  "art56_veic_nao_funcional": { title: "Art.56 - Veículo não funcional", category: "Trânsito", meses: 2, multa: 1200, fianca: true },
  "art57_direcao_perigosa": { title: "Art.57 - Direção Perigosa", category: "Trânsito", meses: 6, multa: 5000, fianca: true },
  "art58_dirigir_sem_chbc": { title: "Art.58 - Dirigir sem CHBC", category: "Trânsito", meses: 4, multa: 3000, fianca: true },
  "art59_estacionamento": { title: "Art.59 - Estacionamento não autorizado", category: "Trânsito", meses: 1, multa: 800, fianca: true },
  "art60_abandono_viatura": { title: "Art.60 - Abandono de Viaturas", category: "Trânsito", meses: 6, multa: 5000, fianca: true },
  "art61_ruido_excessivo": { title: "Art.61 - Ruído excessivo do veículo", category: "Trânsito", meses: 1, multa: 500, fianca: true },
  "art62_corrida_rua": { title: "Art.62 - Corrida de rua não autorizada", category: "Trânsito", meses: 4, multa: 3500, fianca: true },

  "art64_desobed_pouso": { title: "Art.64 - Desobediência a ordem de pouso", category: "Aeronáutica", meses: 12, multa: 15000, fianca: true },
  "art65_explosao_aeronave": { title: "Art.65 - Explosão de Aeronave", category: "Aeronáutica", meses: 120, multa: 200000, fianca: false },
  "art66_trafico_drogas_aeronave": { title: "Art.66 - Tráfico de Drogas mediante aeronave", category: "Aeronáutica", meses: 80, multa: 120000, fianca: false },
  "art67_abandono_aeronave": { title: "Art.67 - Abandono de Aeronave", category: "Aeronáutica", meses: 12, multa: 30000, fianca: true },
  "art68_voo_baixo": { title: "Art.68 - Voo Baixo (abaixo 40 pés)", category: "Aeronáutica", meses: 8, multa: 20000, fianca: true },
  "art69_pouso_fora": { title: "Art.69 - Pouso fora de local credenciado", category: "Aeronáutica", meses: 18, multa: 40000, fianca: true },
  "art70_trafico_armas_aeronave": { title: "Art.70 - Tráfico de Armas mediante aeronave", category: "Aeronáutica", meses: 100, multa: 150000, fianca: false },
  "art71_pilotar_sem_breve": { title: "Art.71 - Pilotar sem Brevê", category: "Aeronáutica", meses: 12, multa: 20000, fianca: true }
};

// Convert to array
const PENAS = Object.entries(PENAS_MAP).map(([key, v]) => ({ key, ...v }));

// State
let selected = [];
let activeCategory = null;

// DOM refs
const categoriesDiv = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");
const crimeListDiv = document.getElementById("crimeList");
const searchResultsDiv = document.getElementById("searchResults");
const selectedListDiv = document.getElementById("selectedList");
const calcBtn = document.getElementById("calcBtn");
const copyBtn = document.getElementById("btnCopy");
const resetBtn = document.getElementById("btnReset");
const clearAllBtn = document.getElementById("btnClearAll");
const nomeInput = document.getElementById("nome");
const rgInput = document.getElementById("rg");
const primarioChk = document.getElementById("primario");
const colaboracaoChk = document.getElementById("colaboracao");
const confrontoChk = document.getElementById("confronto");
const resultadoDiv = document.getElementById("resultado");

// Utility: get categories + counts
function getCategories() {
  const map = {};
  PENAS.forEach(p => {
    map[p.category] = (map[p.category] || 0) + 1;
  });
  return Object.entries(map).map(([name, count]) => ({ name, count }));
}

// Render categories in sidebar
function renderCategories() {
  categoriesDiv.innerHTML = "";
  const allBtn = document.createElement("div");
  allBtn.className = "category-btn";
  allBtn.innerHTML = `<span>Todos</span><small>${PENAS.length}</small>`;
  allBtn.onclick = () => { activeCategory = null; renderCrimeList(); highlightActive(); };
  categoriesDiv.appendChild(allBtn);

  getCategories().forEach(cat => {
    const el = document.createElement("div");
    el.className = "category-btn";
    el.dataset.cat = cat.name;
    el.innerHTML = `<span>${cat.name}</span><small>${cat.count}</small>`;
    el.onclick = () => { activeCategory = cat.name; renderCrimeList(); highlightActive(); };
    categoriesDiv.appendChild(el);
  });

  highlightActive();
}

function highlightActive() {
  categoriesDiv.querySelectorAll(".category-btn").forEach(btn=>{
    const cat = btn.dataset.cat || null;
    if((!activeCategory && !cat) || (cat === activeCategory)) btn.classList.add("active");
    else btn.classList.remove("active");
  });
}

// Render crime list (filter by category)
function renderCrimeList(filterList=null) {
  const list = filterList || (activeCategory ? PENAS.filter(p=>p.category===activeCategory) : PENAS);
  crimeListDiv.innerHTML = "";
  list.forEach(item=>{
    const node = document.createElement("div");
    node.className = "crime";
    node.innerHTML = `
      <div>
        <div style="font-weight:700">${item.title}</div>
        <div class="meta">${item.category} • ${item.meses} meses • R$ ${Number(item.multa).toLocaleString()} • Fiança: ${item.fianca ? 'Sim' : 'Não'}</div>
      </div>
      <div>
        <button class="add-btn" data-key="${item.key}">Adicionar</button>
      </div>`;
    crimeListDiv.appendChild(node);
  });

  // attach add handlers
  crimeListDiv.querySelectorAll(".add-btn").forEach(b=>{
    b.addEventListener("click", e=>{
      const key = e.currentTarget.dataset.key;
      addCrimeByKey(key);
      e.currentTarget.innerText = "Adicionado";
      setTimeout(()=> e.currentTarget.innerText = "Adicionar", 900);
    });
  });
}

// Search input
if(searchInput){
  searchInput.addEventListener("input", e=>{
    const q = e.target.value.toLowerCase().trim();
    if(!q) { searchResultsDiv.innerHTML = ""; renderCrimeList(); return; }
    const filtered = PENAS.filter(p => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    // show in searchResultsDiv
    searchResultsDiv.innerHTML = "";
    filtered.forEach(item=>{
      const el = document.createElement("div");
      el.className = "crime";
      el.innerHTML = `<div>
          <div style="font-weight:700">${item.title}</div>
          <div class="meta">${item.category} • ${item.meses} meses • R$ ${Number(item.multa).toLocaleString()}</div>
        </div>
        <div><button class="add-btn" data-key="${item.key}">Adicionar</button></div>`;
      searchResultsDiv.appendChild(el);
    });
    searchResultsDiv.querySelectorAll(".add-btn").forEach(b=>{
      b.addEventListener("click", e=>{
        addCrimeByKey(e.currentTarget.dataset.key);
        e.currentTarget.innerText = "Adicionado";
        setTimeout(()=> e.currentTarget.innerText = "Adicionar", 900);
      });
    });
  });
}

// Add / remove selected
function addCrimeByKey(key){
  if(!PENAS_MAP[key]) return;
  selected.push(key);
  renderSelected();
}

function renderSelected(){
  if(!selectedListDiv) return;
  if(selected.length===0){ selectedListDiv.innerText = "Nenhum crime selecionado"; return; }
  selectedListDiv.innerHTML = "";
  selected.forEach((k, idx)=>{
    const p = PENAS_MAP[k];
    const el = document.createElement("div");
    el.className = "selected-item";
    el.style.display = "flex"; el.style.justifyContent = "space-between"; el.style.alignItems="center";
    el.style.padding = "8px"; el.style.borderRadius="8px"; el.style.marginBottom="8px"; el.style.background="#0f2233";
    el.innerHTML = `<div><strong>${p.title}</strong><div style="font-size:13px;color:#9fb8d6">${p.meses} meses • R$ ${Number(p.multa).toLocaleString()} • Fiança: ${p.fianca ? 'Sim':'Não'}</div></div>
      <div><button class="btn small remove-btn" data-idx="${idx}">Remover</button></div>`;
    selectedListDiv.appendChild(el);
  });
  // attach remove
  selectedListDiv.querySelectorAll(".remove-btn").forEach(b=>{
    b.addEventListener("click", e=>{
      selected.splice(Number(e.currentTarget.dataset.idx),1);
      renderSelected();
    });
  });
}

// Calculation
function calcular(){
  if(selected.length===0){ alert("Selecione ao menos 1 crime"); return; }
  const nome = (nomeInput && nomeInput.value.trim()) || "—";
  const rg = (rgInput && rgInput.value.trim()) || "—";
  let totalMeses = 0;
  let totalMulta = 0;
  let fiancaPossivel = true;
  const crimesTitles = [];

  selected.forEach(k=>{
    const p = PENAS_MAP[k];
    crimesTitles.push(p.title);
    totalMeses += Number(p.meses);
    totalMulta += Number(p.multa);
    if(p.fianca === false) fiancaPossivel = false;
  });

  // apply atenuantes/aggravantes
  if(primarioChk && primarioChk.checked){ totalMeses *= 0.70; totalMulta *= 0.70; }
  if(colaboracaoChk && colaboracaoChk.checked){ totalMeses *= 0.90; totalMulta *= 0.90; }
  if(confrontoChk && confrontoChk.checked){ totalMeses *= 1.20; totalMulta *= 1.20; }

  totalMeses = Math.round(totalMeses);
  totalMulta = Math.round(totalMulta);

  const resultadoObj = {
    nome, rg,
    crimes: crimesTitles,
    totalMeses, totalMulta,
    fiancaPossivel
  };

  // HTML render
  const html = `
📛 <strong>Nome:</strong> ${resultadoObj.nome}<br>
🪪 <strong>RG:</strong> ${resultadoObj.rg}<br><br>
⚖️ <strong>Crimes Aplicados</strong><br>
${resultadoObj.crimes.map(c => `• ${c}`).join("<br>")}<br><br>
⏳ <strong>Tempo Total:</strong> ${resultadoObj.totalMeses} meses<br>
💰 <strong>Multa Total:</strong> R$ ${resultadoObj.totalMulta.toLocaleString("pt-BR")}<br>
🔒 <strong>Fiança:</strong> ${resultadoObj.fiancaPossivel ? "Disponível" : "Negada"}<br>
  `;
  resultadoDiv.innerHTML = html;
  resultadoDiv.dataset.plain = formatPlain(resultadoObj);
}

// plain text for discord
function formatPlain(obj){
  return `
📛 Nome: ${obj.nome}
🪪 RG: ${obj.rg}

⚖️ Crimes Aplicados
${obj.crimes.map(c=>`• ${c}`).join("\n")}

⏳ Tempo Total: ${obj.totalMeses} meses
💰 Multa Total: R$ ${obj.totalMulta.toLocaleString("pt-BR")}
🔒 Fiança: ${obj.fiancaPossivel ? "Disponível" : "Negada"}
  `.trim();
}

// copy / reset / clear
if(copyBtn){
  copyBtn.addEventListener("click", ()=>{
    const text = (resultadoDiv && resultadoDiv.dataset.plain) ? resultadoDiv.dataset.plain : (resultadoDiv ? resultadoDiv.innerText : "");
    if(!text) { alert("Nada para copiar"); return; }
    navigator.clipboard.writeText(text).then(()=>{
      copyBtn.innerText = "✅ Copiado!";
      setTimeout(()=> copyBtn.innerText = "📋 Copiar para Discord", 1500);
    });
  });
}
if(resetBtn){
  resetBtn.addEventListener("click", ()=> {
    if(!confirm("Limpar todos os campos e seleção?")) return;
    selected = []; renderSelected();
    if(nomeInput) nomeInput.value = ""; if(rgInput) rgInput.value = "";
    if(primarioChk) primarioChk.checked = false; if(colaboracaoChk) colaboracaoChk.checked = false; if(confrontoChk) confrontoChk.checked = false;
    if(resultadoDiv){ resultadoDiv.innerHTML = "Nenhum cálculo ainda."; resultadoDiv.dataset.plain = ""; }
  });
}
if(clearAllBtn){
  clearAllBtn.addEventListener("click", ()=> {
    selected = []; renderSelected();
  });
}
if(calcBtn) calcBtn.addEventListener("click", calcular);

// initial render
renderCategories();
renderCrimeList();
renderSelected();