/* ===== Géopolitique & Politique — moteur ===== */
let LANG = localStorage.getItem("gp-lang") || "fr";
let CURRENT_PAGE = "accueil";
let CURRENT_COUNTRY = null;
let LEX_FILTER = "all";
let PAYS_REGION = "all";
let UNLOCKED = sessionStorage.getItem("gp-unlocked") === "1";

const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => Array.from(el.querySelectorAll(sel));
const t = (k) => (I18N[LANG] && I18N[LANG][k]) || k;
const L = (obj) => (obj && (obj[LANG] ?? obj.fr)) || "";

/* ===== Données fusionnées ===== */
const MAJOR_REGIONS = {usa:"ameriques", bresil:"ameriques", chine:"asie", inde:"asie", japon:"asie",
  turquie:"asie", iran:"asie", israel:"asie", arabie:"asie", russie:"europe", uk:"europe", ue:"europe"};
const REGION_OVERRIDES = {australie:"oceanie", "nouvelle-zelande":"oceanie"};

const PAYS_ALL = [
  ...PAYS.map(p => ({...p, major:true, region: MAJOR_REGIONS[p.id] || "europe"})),
  ...PAYS_EUROPE.map(p => ({...p, region:"europe"})),
  ...PAYS_AMERIQUES.map(p => ({...p, region:"ameriques"})),
  ...PAYS_AFRIQUE.map(p => ({...p, region:"afrique"})),
  ...PAYS_ASIE.map(p => ({...p, region: REGION_OVERRIDES[p.id] || "asie"})),
  ...PAYS_OCEANIE.map(p => ({...p, region:"oceanie"}))
];
const LEX_ALL = LEXIQUE.concat(LEXIQUE2 || []);
const ORGS_ALL = ORGANISATIONS.concat(ORG_SUPP || []);

const REGIONS = {
  europe: {fr:"Europe", en:"Europe"},
  ameriques: {fr:"Amériques", en:"Americas"},
  afrique: {fr:"Afrique", en:"Africa"},
  asie: {fr:"Asie", en:"Asia"},
  oceanie: {fr:"Océanie", en:"Oceania"}
};

const CATS = {
  bases: {fr:"Notions de base", en:"Fundamentals"},
  puissance: {fr:"Puissance & stratégie", en:"Power & strategy"},
  economie: {fr:"Économie & géo-économie", en:"Economy & geoeconomics"},
  guerre: {fr:"Guerre & sécurité", en:"War & security"},
  droit: {fr:"Droit & institutions", en:"Law & institutions"},
  diplomatie: {fr:"Diplomatie", en:"Diplomacy"},
  regions: {fr:"Régions", en:"Regions"},
  espionnage: {fr:"Espionnage & renseignement", en:"Espionage & intelligence"},
  espace: {fr:"Espace", en:"Space"},
  mers: {fr:"Mers & océans", en:"Seas & oceans"},
  energie: {fr:"Énergie & climat", en:"Energy & climate"},
  identite: {fr:"Religion & identités", en:"Religion & identity"},
  droit2: {fr:"Justice internationale", en:"International justice"},
  economie2: {fr:"Économie avancée", en:"Advanced economics"},
  medias: {fr:"Médias & société", en:"Media & society"}
};

/* ===== Verrou ===== */
async function sha256(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}

async function tryUnlock() {
  const val = $("#lock-input").value.trim();
  const hash = await sha256(LOCK_CONFIG.SALT + val);
  if (hash === LOCK_CONFIG.CODE_HASH) {
    sessionStorage.setItem("gp-unlocked", "1");
    const exp = Date.now() + LOCK_CONFIG.SESSION_HOURS * 3600 * 1000;
    sessionStorage.setItem("gp-unlock-exp", String(exp));
    enterApp();
  } else {
    $("#lock-error").classList.add("visible");
    $("#lock-input").value = "";
    $("#lock-input").focus();
  }
}

function enterApp() {
  UNLOCKED = true;
  $("#lock-screen").classList.add("hidden");
  $("#app").classList.remove("hidden");
  render();
}

function initLock() {
  if (UNLOCKED) {
    const exp = Number(sessionStorage.getItem("gp-unlock-exp") || 0);
    if (Date.now() < exp) { enterApp(); return; }
    sessionStorage.removeItem("gp-unlocked");
  }
  $("#lock-btn").addEventListener("click", tryUnlock);
  $("#lock-input").addEventListener("keydown", e => { if (e.key === "Enter") tryUnlock(); });
  $("#lock-input").focus();
}

/* ===== Langue & thème ===== */
function setLang(lang) {
  LANG = lang;
  localStorage.setItem("gp-lang", lang);
  document.documentElement.lang = lang;
  $("#lang-toggle").textContent = lang === "fr" ? "EN" : "FR";
  $$(".lang-mini").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  render();
}

function setTheme(theme) {
  document.body.dataset.theme = theme;
  localStorage.setItem("gp-theme", theme);
}

/* ===== Rendu ===== */
function render() {
  $$(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.page === CURRENT_PAGE));
  const c = $("#content");
  if (CURRENT_PAGE === "accueil") c.innerHTML = pageAccueil();
  else if (CURRENT_PAGE === "lexique") c.innerHTML = pageLexique();
  else if (CURRENT_PAGE === "pays") c.innerHTML = CURRENT_COUNTRY ? pagePaysDetail(CURRENT_COUNTRY) : pagePays();
  else if (CURRENT_PAGE === "alliances") c.innerHTML = pageAlliances();
  else if (CURRENT_PAGE === "diplomatie") c.innerHTML = pageDiplomatie();
  else if (CURRENT_PAGE === "sources") c.innerHTML = pageSources();
  bindPage();
}

/* ===== Page: Accueil ===== */
function pageAccueil() {
  return `
    <div class="hero">
      <h1>${t("heroTitle")}</h1>
      <p>${t("heroText")}</p>
      <div class="hero-tags">
        <span class="tag"><b>${PAYS_ALL.length}</b> ${t("statCountries")}</span>
        <span class="tag"><b>${LEX_ALL.length}</b> ${t("statTerms")}</span>
        <span class="tag"><b>${ORGS_ALL.length + ALLIANCES.length + COALITIONS.length + DOCTRINES.length + CONCEPTS_DIPLO.length}</b> ${t("statConcepts")}</span>
        <span class="tag"><b>${Object.values(SOURCES).flat().length}</b> ${t("statSources")}</span>
      </div>
    </div>

    <h2 class="section-title">${t("homePowersTitle")}</h2>
    <div class="grid grid-2">
      ${PAYS.filter(p => p.major).map(p => `
        <a class="card card-link" href="#" data-goto-country="${p.id}">
          <h3>${p.flag} ${L(p.name)}</h3>
          <p>${L(p.facts.regime)} · ${L(p.facts.gdp)}</p>
        </a>`).join("")}
    </div>

    <h2 class="section-title">${t("homeTensionsTitle")}</h2>
    <div class="tension-list">
      ${TENSIONS.slice(0, 6).map(tn => `
        <div class="tension tension-${tn.level}">
          <h4>${L(tn.zone)} <span class="level level-${tn.level}">${tn.level === "high" ? "●●●" : tn.level === "mid" ? "●●" : "●"}</span></h4>
          <p>${L(tn.d)}</p>
        </div>`).join("")}
    </div>

    <h2 class="section-title">${t("homeHistoryTitle")}</h2>
    <div class="timeline">
      ${CHRONOLOGIE.map(e => `
        <div class="timeline-item">
          <span class="year">${e.y}</span> <span class="txt">${L(e.txt)}</span>
        </div>`).join("")}
    </div>

    <h2 class="section-title">${t("homeStartTitle")}</h2>
    <div class="grid grid-3">
      <a class="card card-link" href="#" data-goto="pays"><h3>🗺️</h3><p>${LANG === "fr" ? "Tous les pays du monde, fichés et classés par région" : "Every country in the world, profiled by region"}</p></a>
      <a class="card card-link" href="#" data-goto="alliances"><h3>🤝</h3><p>${LANG === "fr" ? "Alliances, coalitions et organisations internationales" : "Alliances, coalitions and international organisations"}</p></a>
      <a class="card card-link" href="#" data-goto="lexique"><h3>📚</h3><p>${I18N[LANG].navLexique} — ${LEX_ALL.length} ${t("lexTerms")}</p></a>
    </div>`;
}

/* ===== Page: Lexique ===== */
function pageLexique() {
  const cats = [...new Set(LEX_ALL.map(x => x.cat))];
  return `
    <h2 class="section-title">📚 ${I18N[LANG].navLexique}</h2>
    <input class="search-box" id="lex-search" type="search" placeholder="${t("searchLexique")}">
    <div class="chips">
      <button class="chip ${LEX_FILTER === "all" ? "active" : ""}" data-lex-cat="all">${t("all")}</button>
      ${cats.map(c => `<button class="chip ${LEX_FILTER === c ? "active" : ""}" data-lex-cat="${c}">${L(CATS[c] || {fr:c,en:c})}</button>`).join("")}
    </div>
    <div class="grid grid-2" id="lex-grid"></div>`;
}

function renderLexTerms(query = "") {
  const q = query.toLowerCase();
  const items = LEX_ALL.filter(x =>
    (LEX_FILTER === "all" || x.cat === LEX_FILTER) &&
    (!q || (x.fr.t + " " + x.fr.d + " " + (x.en.t||"") + " " + (x.en.d||"")).toLowerCase().includes(q))
  );
  $("#lex-grid").innerHTML = items.map(x => `
    <div class="card term-card">
      <h3>${L(x).t} <span class="term-cat">${L(CATS[x.cat] || {fr:x.cat,en:x.cat})}</span></h3>
      <p class="term-def">${L(x).d}</p>
    </div>`).join("") || `<p style="color:var(--muted)">—</p>`;
}

/* ===== Page: Pays ===== */
function pagePays() {
  const groups = ["europe","ameriques","afrique","asie","oceanie"];
  const byRegion = (r) => PAYS_ALL
    .filter(p => p.region === r)
    .sort((a,b) => L(a.name).localeCompare(L(b.name), LANG === "fr" ? "fr" : "en"));
  return `
    <h2 class="section-title">${I18N[LANG].navPays}</h2>
    <p class="section-sub">${LANG === "fr" ? PAYS_ALL.length + " États du monde, du plus puissant au plus petit." : PAYS_ALL.length + " world states, from the most powerful to the smallest."}</p>
    <input class="search-box" id="pays-search" type="search" placeholder="${t("searchPays")}">
    <div class="chips">
      <button class="chip ${PAYS_REGION === "all" ? "active" : ""}" data-region="all">${t("all")}</button>
      ${groups.map(r => `<button class="chip ${PAYS_REGION === r ? "active" : ""}" data-region="${r}">${L(REGIONS[r])}</button>`).join("")}
    </div>
    <div id="pays-groups">
      ${groups.map(r => `
        <div class="region-block" data-region-block="${r}" style="${PAYS_REGION !== "all" && PAYS_REGION !== r ? "display:none" : ""}">
          <h3 class="region-title">${L(REGIONS[r])} <span style="color:var(--muted)">· ${byRegion(r).length}</span></h3>
          <div class="grid grid-3">
            ${byRegion(r).map(p => `
              <a class="card card-link" href="#" data-goto-country="${p.id}" data-name="${(L(p.name) + " " + (p.name.en||"") + " " + (p.name.fr||"")).toLowerCase()}">
                <h3>${p.flag} ${L(p.name)}</h3>
                <p>${p.major ? `<span class="star">★ ${LANG === "fr" ? "fiche détaillée" : "detailed profile"}</span> · ` : ""}${L(p.cap)} · ${L(p.regime)}</p>
              </a>`).join("")}
          </div>
        </div>`).join("")}
    </div>`;
}

function pagePaysDetail(id) {
  const p = PAYS_ALL.find(x => x.id === id);
  if (!p) return pagePays();
  if (p.relations) return pagePaysRich(p);
  const facts = [["factsCap", p.cap], ["factsRegime", p.regime], ["factsHead", p.head], ["factsPop", p.pop], ["factsGdp", p.gdp]];
  const sec = (title, key) => p[key] ? `<h4>${title}</h4><p>${L(p[key])}</p>` : "";
  return `
    <a href="#" data-goto="pays" class="back-link" style="color:var(--muted);font-size:14px">${t("backToCountries")}</a>
    <div class="country-hero">
      <h2><span class="flag">${p.flag}</span> ${L(p.name)}</h2>
      <div class="facts">
        ${facts.map(([k, v]) => `<div class="fact"><div class="k">${t(k)}</div><div class="v">${L(v)}</div></div>`).join("")}
      </div>
    </div>
    <div class="card prose">
      ${sec(t("hHistory"), "hist")}
      ${sec(t("hEconomy"), "eco")}
      ${sec(LANG === "fr" ? "Position géopolitique" : "Geopolitical position", "geo")}
      ${sec(LANG === "fr" ? "Tensions & enjeux" : "Tensions & stakes", "tens")}
    </div>`;
}

function pagePaysRich(p) {
  const facts = [["factsCap", p.facts.cap], ["factsRegime", p.facts.regime], ["factsHead", p.facts.head], ["factsPop", p.facts.pop], ["factsGdp", p.facts.gdp], ["factsArmy", p.facts.army], ["factsAlliances", p.facts.alliances]];
  const list = (arr) => (arr || []).map(x => `<li>${x}</li>`).join("");
  return `
    <a href="#" data-goto="pays" class="back-link" style="color:var(--muted);font-size:14px">${t("backToCountries")}</a>
    <div class="country-hero">
      <h2><span class="flag">${p.flag}</span> ${L(p.name)}</h2>
      <div class="facts">
        ${facts.map(([k, v]) => `<div class="fact"><div class="k">${t(k)}</div><div class="v">${L(v)}</div></div>`).join("")}
      </div>
    </div>
    <div class="card prose">
      <h4>${t("hHistory")}</h4>
      <p>${L(p.history)}</p>
      <h4>${t("hSystem")}</h4>
      <p>${L(p.system)}</p>
      <h4>${t("hEconomy")}</h4>
      <p>${L(p.economy)}</p>
      <h4>${t("hRelations")}</h4>
      <ul>${list(L(p.relations))}</ul>
      <h4>${t("hHotspots")}</h4>
      <ul>${list(L(p.hotspots))}</ul>
    </div>`;
}

/* ===== Page: Alliances ===== */
function pageAlliances() {
  const card = (x) => `<div class="card"><h3>${L(x.n)}${x.membres ? `<div style="font-size:12px;color:var(--muted);font-weight:400;margin-top:4px">${L(x.membres)}</div>` : ""}</h3><p>${L(x.d)}</p></div>`;
  return `
    <h2 class="section-title">${LANG === "fr" ? "🤝 Alliances & coalitions" : "🤝 Alliances & coalitions"}</h2>
    <div class="grid grid-2">${ALLIANCES.map(card).join("")}</div>
    <h2 class="section-title">${LANG === "fr" ? "📦 Blocs & coalitions économiques et politiques" : "📦 Economic & political blocs"}</h2>
    <div class="grid grid-2">${COALITIONS.map(card).join("")}</div>
    <h2 class="section-title">${t("orgTitle")}</h2>
    <div class="grid grid-2">${ORGS_ALL.map(card).join("")}</div>`;
}

/* ===== Page: Diplomatie ===== */
function pageDiplomatie() {
  const card = (x) => `<div class="card"><h3>${L(x.n)}</h3><p>${L(x.d)}</p></div>`;
  return `
    <h2 class="section-title">${t("conceptTitle")}</h2>
    <div class="grid grid-2">${CONCEPTS_DIPLO.map(card).join("")}</div>
    <h2 class="section-title">${t("doctrineTitle")}</h2>
    <div class="grid grid-2">${DOCTRINES.map(card).join("")}</div>
    <h2 class="section-title">${t("tensionTitle")}</h2>
    <div class="tension-list">
      ${TENSIONS.map(tn => `
        <div class="tension tension-${tn.level}">
          <h4>${L(tn.zone)} <span class="level level-${tn.level}">${tn.level === "high" ? "●●●" : tn.level === "mid" ? "●●" : "●"}</span></h4>
          <p>${L(tn.d)}</p>
        </div>`).join("")}
    </div>
    <h2 class="section-title">${t("timelineTitle")}</h2>
    <div class="timeline">
      ${CHRONOLOGIE.map(e => `<div class="timeline-item"><span class="year">${e.y}</span> <span class="txt">${L(e.txt)}</span></div>`).join("")}
    </div>`;
}

/* ===== Page: Sources ===== */
function pageSources() {
  const item = (s) => `
    <div class="src-item">
      <a href="${s.url}" target="_blank" rel="noopener noreferrer">${L(s).t}</a>
      <span class="badge">${s.badge}</span>
      <span class="desc">${L(s).d}</span>
    </div>`;
  const group = (title, arr) => `<div class="src-group"><h3>${title}</h3><div class="src-list">${arr.map(item).join("")}</div></div>`;
  return `
    <h2 class="section-title">${I18N[LANG].navSources}</h2>
    <p class="section-sub">${LANG === "fr" ? "Les sources les plus fiables pour suivre le monde, classées par usage. Toutes gratuites sauf mention." : "The most reliable sources to follow the world, sorted by use. All free unless noted."}</p>
    ${group(t("srcGeneral"), SOURCES.general)}
    ${group(t("srcGeo"), SOURCES.geo)}
    ${group(t("srcThink"), SOURCES.think)}
    ${group(t("srcData"), SOURCES.data)}
    ${group(t("srcAudio"), SOURCES.audio)}`;
}

/* ===== Événements ===== */
function bindPage() {
  $$("[data-goto]").forEach(el => el.addEventListener("click", e => {
    e.preventDefault();
    CURRENT_PAGE = el.dataset.goto;
    if (CURRENT_PAGE !== "pays") CURRENT_COUNTRY = null;
    window.scrollTo(0, 0);
    render();
  }));
  $$("[data-goto-country]").forEach(el => el.addEventListener("click", e => {
    e.preventDefault();
    CURRENT_COUNTRY = el.dataset.gotoCountry;
    CURRENT_PAGE = "pays";
    window.scrollTo(0, 0);
    render();
  }));
  $$("[data-lex-cat]").forEach(el => el.addEventListener("click", () => {
    LEX_FILTER = el.dataset.lexCat;
    render();
  }));
  $$("[data-region]").forEach(el => el.addEventListener("click", () => {
    PAYS_REGION = el.dataset.region;
    render();
  }));
  const lexSearch = $("#lex-search");
  if (lexSearch) {
    lexSearch.addEventListener("input", () => renderLexTerms(lexSearch.value));
    renderLexTerms();
    lexSearch.focus();
  }
  const paysSearch = $("#pays-search");
  if (paysSearch) {
    paysSearch.addEventListener("input", () => {
      const q = paysSearch.value.toLowerCase();
      $$("#pays-groups [data-name]").forEach(card => {
        card.style.display = card.dataset.name.includes(q) ? "" : "none";
      });
      $$("#pays-groups .region-block").forEach(block => {
        const visible = Array.from(block.querySelectorAll("[data-name]")).some(c => c.style.display !== "none");
        block.style.display = visible ? "" : "none";
      });
    });
  }
}

function initApp() {
  $("#lang-toggle").addEventListener("click", () => setLang(LANG === "fr" ? "en" : "fr"));
  $("#theme-toggle").addEventListener("click", () =>
    setTheme(document.body.dataset.theme === "dark" ? "light" : "dark"));
  $$(".lang-mini").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
  $$(".nav-btn").forEach(b => b.addEventListener("click", () => {
    CURRENT_PAGE = b.dataset.page;
    CURRENT_COUNTRY = null;
    window.scrollTo(0, 0);
    render();
  }));
  const savedTheme = localStorage.getItem("gp-theme");
  if (savedTheme) setTheme(savedTheme);
  setLang(LANG);
  initLock();
}

document.addEventListener("DOMContentLoaded", initApp);
