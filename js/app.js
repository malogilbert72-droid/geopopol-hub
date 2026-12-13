/* ===== Géopolitique & Politique — moteur ===== */
let LANG = localStorage.getItem("gp-lang") || "fr";
let CURRENT_PAGE = "accueil";
let CURRENT_COUNTRY = null;
let LEX_FILTER = "all";
let UNLOCKED = sessionStorage.getItem("gp-unlocked") === "1";

const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => Array.from(el.querySelectorAll(sel));
const t = (k) => (I18N[LANG] && I18N[LANG][k]) || k;
const L = (obj) => (obj && (obj[LANG] ?? obj.fr)) || "";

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
  else if (CURRENT_PAGE === "diplomatie") c.innerHTML = pageDiplomatie();
  else if (CURRENT_PAGE === "sources") c.innerHTML = pageSources();
  bindPage();
}

/* ===== Page: Accueil ===== */
function pageAccueil() {
  const cats = [...new Set(LEXIQUE.map(x => x.cat))];
  const tensions = TENSIONS.slice(0, 6);
  return `
    <div class="hero">
      <h1>${t("heroTitle")}</h1>
      <p>${t("heroText")}</p>
      <div class="hero-tags">
        <span class="tag">🌍 ${PAYS.length} ${t("statCountries")}</span>
        <span class="tag">📚 ${LEXIQUE.length} ${t("statTerms")}</span>
        <span class="tag">🧠 ${ORGANISATIONS.length + DOCTRINES.length + CONCEPTS_DIPLO.length} ${t("statConcepts")}</span>
        <span class="tag">🔗 ${Object.values(SOURCES).flat().length} ${t("statSources")}</span>
      </div>
    </div>

    <h2 class="section-title">${t("homePowersTitle")}</h2>
    <div class="grid grid-2">
      ${PAYS.map(p => `
        <a class="card card-link" href="#" data-goto-country="${p.id}">
          <h3>${p.flag} ${L(p.name)}</h3>
          <p>${L(p.facts.regime)} · ${L(p.facts.gdp)}</p>
        </a>`).join("")}
    </div>

    <h2 class="section-title">${t("homeTensionsTitle")}</h2>
    <div class="tension-list">
      ${tensions.map(tn => `
        <div class="tension">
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
      <a class="card card-link" href="#" data-goto="lexique"><h3>📚</h3><p>${I18N[LANG].navLexique} — ${cats.length} ${LANG === "fr" ? "catégories" : "categories"}, ${LEXIQUE.length} ${t("lexTerms")}</p></a>
      <a class="card card-link" href="#" data-goto="diplomatie"><h3>🧠</h3><p>${I18N[LANG].navDiplomatie}</p></a>
      <a class="card card-link" href="#" data-goto="sources"><h3>🔗</h3><p>${I18N[LANG].navSources}</p></a>
    </div>`;
}

/* ===== Page: Lexique ===== */
function pageLexique() {
  const cats = [...new Set(LEXIQUE.map(x => x.cat))];
  return `
    <h2 class="section-title">📚 ${I18N[LANG].navLexique}</h2>
    <input class="search-box" id="lex-search" type="search" placeholder="${t("searchLexique")}">
    <div class="chips">
      <button class="chip ${LEX_FILTER === "all" ? "active" : ""}" data-lex-cat="all">${t("all")}</button>
      ${cats.map(c => `<button class="chip ${LEX_FILTER === c ? "active" : ""}" data-lex-cat="${c}">${c}</button>`).join("")}
    </div>
    <div class="grid grid-2" id="lex-grid"></div>`;
}

const CATS = {
  bases: {fr:"Notions de base", en:"Fundamentals"},
  puissance: {fr:"Puissance & stratégie", en:"Power & strategy"},
  economie: {fr:"Économie & géo-économie", en:"Economy & geoeconomics"},
  guerre: {fr:"Guerre & sécurité", en:"War & security"},
  droit: {fr:"Droit & institutions", en:"Law & institutions"},
  diplomatie: {fr:"Diplomatie", en:"Diplomacy"},
  regions: {fr:"Régions", en:"Regions"}
};

function renderLexTerms(query = "") {
  const q = query.toLowerCase();
  const items = LEXIQUE.filter(x =>
    (LEX_FILTER === "all" || x.cat === LEX_FILTER) &&
    (!q || (x.fr.t + " " + x.fr.d + " " + x.en.t + " " + x.en.d).toLowerCase().includes(q))
  );
  $("#lex-grid").innerHTML = items.map(x => `
    <div class="card term-card">
      <h3>${L(x).t} <span class="term-cat">${L(CATS[x.cat])}</span></h3>
      <p class="term-def">${L(x).d}</p>
      ${LANG === "fr" && x.en ? `<p class="term-alt">🇬🇧 ${x.en.t} — ${x.en.d}</p>` : ""}
    </div>`).join("") || `<p style="color:var(--muted)">—</p>`;
}

/* ===== Page: Pays ===== */
function pagePays() {
  return `
    <h2 class="section-title">${I18N[LANG].navPays}</h2>
    <input class="search-box" id="pays-search" type="search" placeholder="${t("searchPays")}">
    <div class="grid grid-2" id="pays-grid">
      ${PAYS.map(p => `
        <a class="card card-link" href="#" data-goto-country="${p.id}" data-name="${L(p.name).toLowerCase()}">
          <h3>${p.flag} ${L(p.name)}</h3>
          <p>${L(p.facts.regime)}</p>
        </a>`).join("")}
    </div>`;
}

function pagePaysDetail(id) {
  const p = PAYS.find(x => x.id === id);
  if (!p) return pagePays();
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

/* ===== Page: Diplomatie ===== */
function pageDiplomatie() {
  const card = (x) => `<div class="card"><h3>${L(x.n)}</h3><p>${L(x.d)}</p></div>`;
  return `
    <h2 class="section-title">${t("conceptTitle")}</h2>
    <div class="grid grid-2">${CONCEPTS_DIPLO.map(card).join("")}</div>
    <h2 class="section-title">${t("orgTitle")}</h2>
    <div class="grid grid-2">${ORGANISATIONS.map(card).join("")}</div>
    <h2 class="section-title">${t("doctrineTitle")}</h2>
    <div class="grid grid-2">${DOCTRINES.map(card).join("")}</div>
    <h2 class="section-title">${t("tensionTitle")}</h2>
    <div class="tension-list">
      ${TENSIONS.map(tn => `
        <div class="tension">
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
      $$("#pays-grid [data-name]").forEach(card => {
        card.style.display = card.dataset.name.includes(q) ? "" : "none";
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
