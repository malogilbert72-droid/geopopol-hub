/* ===== Géopolitique & Politique — moteur ===== */
let LANG = localStorage.getItem("gp-lang") || "fr";
let CURRENT_PAGE = "dashboard";
let CURRENT_COUNTRY = null;
let LEX_FILTER = "all";
let PAYS_REGION = "all";
let UNLOCKED = sessionStorage.getItem("gp-unlocked") === "1";

const $ = (sel, el=document) => el.querySelector(sel);
const $$ = (sel, el=document) => Array.from(el.querySelectorAll(sel));
const t = (k) => (I18N[LANG] && I18N[LANG][k]) || k;
const L = (obj) => (obj && (obj[LANG] ?? obj.fr)) || "";

/* ===== Données fusionnées ===== */
const DOSSIERS_PLUS_ALL = typeof DOSSIERS_PLUS !== "undefined" ? DOSSIERS_PLUS : {};
const DOSSIERS_PLUS2_ALL = typeof DOSSIERS_PLUS2 !== "undefined" ? DOSSIERS_PLUS2 : {};
const DOSSIERS_PLUS3_ALL = typeof DOSSIERS_PLUS3 !== "undefined" ? DOSSIERS_PLUS3 : {};
const DOSSIERS_PLUS4_ALL = typeof DOSSIERS_PLUS4 !== "undefined" ? DOSSIERS_PLUS4 : {};
const DOSSIERS_PLUS5_ALL = typeof DOSSIERS_PLUS5 !== "undefined" ? DOSSIERS_PLUS5 : {};
const DOSSIERS_PLUS6_ALL = typeof DOSSIERS_PLUS6 !== "undefined" ? DOSSIERS_PLUS6 : {};
const DOSSIERS_PLUS7_ALL = typeof DOSSIERS_PLUS7 !== "undefined" ? DOSSIERS_PLUS7 : {};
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
].map(p => Object.assign(p, DOSSIERS_PLUS_ALL[p.id] || {}, DOSSIERS_PLUS2_ALL[p.id] || {}, DOSSIERS_PLUS3_ALL[p.id] || {}, DOSSIERS_PLUS4_ALL[p.id] || {}, DOSSIERS_PLUS5_ALL[p.id] || {}, DOSSIERS_PLUS6_ALL[p.id] || {}, DOSSIERS_PLUS7_ALL[p.id] || {}));
const LEX_ALL = LEXIQUE.concat(LEXIQUE2 || [], LEXIQUE3 || []);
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
  medias: {fr:"Médias & société", en:"Media & society"},
  classique: {fr:"Géopolitique classique", en:"Classical geopolitics"},
  theories: {fr:"Théories des relations internationales", en:"IR theories"},
  frontieres: {fr:"Territoires & frontières", en:"Territory & borders"}
};

const SOURCES_DOSSIER = [
  "Nations Unies (un.org) — données de base et organes",
  "CIA World Factbook (cia.gov) — politique, économie, géographie",
  "Banque mondiale (donnees.banquemondiale.org) — PIB, économie",
  "PNUD — Indice de développement humain (IDH)",
  "FMI (imf.org) — économie et finances publiques",
  "Encyclopædia Britannica — histoire et institutions",
  "Sites officiels des gouvernements et parlements",
  "Presse de référence : Le Monde, Le Monde diplomatique, BBC, Reuters, AFP"
];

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
  CURRENT_PAGE = "dashboard";
  render();
  startAutoRefresh();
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

/* ===== Rafraîchissement automatique (chaque heure) ===== */
const HEURE = 60 * 60 * 1000;

function startAutoRefresh() {
  chargerLive();
  setInterval(() => chargerLive(), HEURE);
  setInterval(verifierNouvelleVersion, DIX_MIN);
  setInterval(() => { if (CURRENT_PAGE === "calendrier" || CURRENT_PAGE === "dashboard") render(); }, HEURE);
}

async function verifierNouvelleVersion() {
  try {
    const r = await fetch("version.txt?cb=" + Date.now(), {cache:"no-store"});
    if (!r.ok) return;
    const v = (await r.text()).trim();
    if (window.BUILD_ID && v && v !== window.BUILD_ID) location.reload();
  } catch (e) { /* hors ligne : on retente plus tard */ }
}

/* Données en direct : population, superficie, monnaies, langues, fuseaux, capitales */
async function chargerLive() {
  const cache = localStorage.getItem("gp-live");
  let data = null, ts = 0;
  if (cache) { try { const c = JSON.parse(cache); data = c.d; ts = c.t; } catch (e) {} }
  if (!data || Date.now() - ts > HEURE) {
    try {
      const r = await fetch("https://restcountries.com/v3.1/all?fields=cca2,capital,population,area,currencies,languages,timezones,flag");
      if (r.ok) {
        const list = await r.json();
        data = {};
        list.forEach(c => { if (c.cca2) data[c.cca2] = c; });
        localStorage.setItem("gp-live", JSON.stringify({d:data, t:Date.now()}));
      }
    } catch (e) { data = data || null; }
  }
  if (!data) return;
  $$("[data-live]").forEach(el => {
    const iso = (el.dataset.live || "").toUpperCase();
    const field = el.dataset.field;
    const c = data[iso];
    if (!c) return;
    const fmt = (n) => n >= 1e9 ? (n/1e9).toFixed(2).replace(".", ",") + " Mds" : n >= 1e6 ? (n/1e6).toFixed(1).replace(".", ",") + " M" : n >= 1e3 ? Math.round(n/1e3) + " k" : String(n);
    let val = "";
    if (field === "pop" && c.population) val = fmt(c.population) + " habitants";
    else if (field === "sup" && c.area) val = c.area.toLocaleString("fr-FR") + " km²";
    else if (field === "monnaie" && c.currencies) val = Object.values(c.currencies).map(m => (m.name||"") + " (" + Object.keys(c.currencies).join(", ") + ")").join(", ");
    else if (field === "langue" && c.languages) val = Object.values(c.languages).join(", ");
    else if (field === "fuseau" && c.timezones) val = c.timezones.join(" · ");
    else if (field === "cap" && c.capital) val = c.capital.join(", ");
    if (val) { el.textContent = val; el.closest(".live-box")?.classList.add("live-on"); }
  });
  const maj = $("#live-maj");
  if (maj) maj.textContent = new Date().toLocaleTimeString("fr-FR", {hour:"2-digit", minute:"2-digit"});
}

/* ===== Rendu ===== */
function render() {
  $$(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.page === CURRENT_PAGE));
  const c = $("#content");
  if (CURRENT_PAGE === "dashboard") c.innerHTML = pageDashboard();
  else if (CURRENT_PAGE === "accueil") c.innerHTML = pageAccueil();
  else if (CURRENT_PAGE === "lexique") c.innerHTML = pageLexique();
  else if (CURRENT_PAGE === "pays") c.innerHTML = CURRENT_COUNTRY ? pagePaysDetail(CURRENT_COUNTRY) : pagePays();
  else if (CURRENT_PAGE === "alliances") c.innerHTML = pageAlliances();
  else if (CURRENT_PAGE === "diplomatie") c.innerHTML = pageDiplomatie();
  else if (CURRENT_PAGE === "conflits") c.innerHTML = pageConflits();
  else if (CURRENT_PAGE === "calendrier") c.innerHTML = pageCalendar();
  else if (CURRENT_PAGE === "sources") c.innerHTML = pageSources();
  bindPage();
  chargerLive();
}

/* ===== Page: Conflits & tensions ===== */
let CONFLIT_FILTER = "all";
const CONFLIT_LVLS = {high:{fr:"Grave", cls:"lv-high"}, mid:{fr:"Tension", cls:"lv-mid"}, frozen:{fr:"Gelé", cls:"lv-frozen"}};
const CONFLIT_TYPES = {guerre:"⚔️ Guerre", "guerre-civile":"🔥 Guerre civile", insurrection:"💣 Insurrection", crise:"🚨 Crise étatique", transition:"🏗️ Transition post-conflit", tension:"🎯 Tension stratégique", rivalite:"🧊 Rivalité"};

function pageConflits() {
  const match = (c) => CONFLIT_FILTER === "all" || c.level === CONFLIT_FILTER || c.type === CONFLIT_FILTER;
  const list = CONFLITS.filter(match);
  const nHigh = CONFLITS.filter(c => c.level === "high").length;
  const nMid = CONFLITS.filter(c => c.level === "mid").length;
  const nFrozen = CONFLITS.filter(c => c.level === "frozen").length;
  const chips = [
    {id:"all", label:`Tous (${CONFLITS.length})`},
    {id:"high", label:`🔴 Graves (${nHigh})`},
    {id:"mid", label:`🟠 Tensions (${nMid})`},
    {id:"frozen", label:`🟦 Gelés (${nFrozen})`},
    ...Object.entries(CONFLIT_TYPES).map(([id, label]) => ({id, label}))
  ];
  const cards = list.map(c => {
    const lv = CONFLIT_LVLS[c.level] || CONFLIT_LVLS.frozen;
    const paysLinks = (c.pays || []).map(id => {
      const p = PAYS_ALL.find(x => x.id === id);
      return p ? `<a href="#" data-goto-country="${id}">${p.flag} ${L(p.name)}</a>` : "";
    }).filter(Boolean).join(" · ");
    return `
    <div class="card conflict-card" id="conflit-${c.id}">
      <div class="conflict-head">
        <h3>${c.flag} ${c.zone}</h3>
        <span class="flash-lv ${lv.cls}">${lv.fr}</span>
      </div>
      <p class="conflict-meta">${c.statut} — ${c.depuis}</p>
      <div class="conflict-body">
        <h4>📖 La situation</h4><p>${c.resume}</p>
        <h4>🎭 Belligérants et acteurs</h4><p>${c.acteurs}</p>
        <h4>🩸 Bilan humain</h4><p>${c.bilan}</p>
        <h4>🌍 Acteurs externes</h4><p>${c.externe}</p>
        <h4>🎯 Enjeux</h4><p>${c.enjeux}</p>
        <h4>🗓️ Chronologie</h4>
        <div class="chrono-list">${c.chrono.map(x => `<div class="chrono-item"><span class="chrono-d">${x.d}</span><span class="chrono-t">${x.t}</span></div>`).join("")}</div>
        <h4>🔔 Actualités récentes <span class="mini">(mise à jour toutes les 10 min)</span></h4>
        <div class="news-live" data-news="${c.id}"><p class="mini">Chargement des actualités…</p></div>
        <h4>🔮 Scénarios</h4><p>${c.scenarios}</p>
        ${paysLinks ? `<p class="mini conflict-pays">Dossiers pays liés : ${paysLinks}</p>` : ""}
      </div>
    </div>`;
  }).join("");
  return `
    <h2 class="section-title">Conflits &amp; tensions dans le monde</h2>
    <p class="section-sub">${CONFLITS.length} dossiers détaillés : situation, belligérants, bilan humain, acteurs externes, enjeux, chronologie et scénarios. Cliquez sur un filtre pour cibler votre lecture.</p>
    <div class="chips">
      ${chips.map(ch => `<button class="chip ${CONFLIT_FILTER === ch.id ? "active" : ""}" data-conflit-type="${ch.id}">${ch.label}</button>`).join("")}
    </div>
    <div class="news-stamp">🔔 Chaque conflit affiche un fil d'actualités en direct, vérifié automatiquement toutes les 10 minutes. <span id="news-maj">…</span>
      <button class="chip" id="news-refresh">⟳ Actualiser maintenant</button>
    </div>
    <div class="conflicts-list">${cards}</div>`;
}

/* ===== Actualités en direct des conflits (rafraîchies toutes les 10 minutes) ===== */
const DIX_MIN = 10 * 60 * 1000;
const NEWS_QUERIES = {
  "ukraine-russie":"Ukraine Russie guerre",
  "moyen-orient":"Gaza Israël Hamas Iran",
  "soudan":"Soudan guerre armée FSR",
  "rdc-grands-lacs":"RDC M23 Kivu Rwanda",
  "sahel":"Sahel Mali Burkina Faso jihadisme",
  "haiti":"Haïti gangs Port-au-Prince",
  "syrie":"Syrie transition Damas",
  "taiwan":"Taïwan Chine tension",
  "mer-chine-meridionale":"mer de Chine méridionale Philippines",
  "coree-nord":"Corée du Nord missile Kim",
  "cachemire":"Cachemire Inde Pakistan",
  "caucase":"Arménie Azerbaïdjan Caucase",
  "venezuela-guyana":"Venezuela Guyana Essequibo",
  "yemen":"Yémen Houthis mer Rouge",
  "arctique":"Arctique Russie OTAN Groenland"
};
function newsCache() { try { return JSON.parse(localStorage.getItem("gp-news") || "{}"); } catch (e) { return {}; } }
async function fetchNewsFor(id) {
  const q = NEWS_QUERIES[id];
  if (!q) return null;
  const rss = "https://news.google.com/rss/search?q=" + encodeURIComponent(q) + "&hl=fr&gl=FR&ceid=FR:fr";
  try {
    const r = await fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(rss));
    if (!r.ok) return null;
    const j = await r.json();
    if (j.status !== "ok" || !j.items || !j.items.length) return null;
    return j.items.slice(0, 3).map(it => ({t: it.title, u: it.link, d: it.pubDate}));
  } catch (e) { return null; }
}
function newsHtml(c) {
  if (!c || c.err) return `<p class="mini">Flux momentanément indisponible — <a href="#" data-goto="sources">voir les sources</a>.</p>`;
  if (!c.items || !c.items.length) return `<p class="mini">Aucun article récent pour ce conflit.</p>`;
  return `<ul class="news-list">${c.items.map(it => `
    <li><a href="${it.u}" target="_blank" rel="noopener">${it.t}</a>
    <span class="mini">${new Date(it.d).toLocaleDateString("fr-FR", {day:"numeric", month:"short"})}</span></li>`).join("")}</ul>`;
}
async function loadConflitNews(force) {
  const els = $$("[data-news]");
  if (!els.length) return;
  const cache = newsCache();
  const now = Date.now();
  const ids = els.map(el => el.dataset.news).filter(id => force || !cache[id] || now - (cache[id].t || 0) > DIX_MIN);
  if (!ids.length) { updateNewsStamp(cache); return; }
  for (const id of ids) {
    const items = await fetchNewsFor(id);
    cache[id] = {items, t: Date.now(), err: !items};
  }
  localStorage.setItem("gp-news", JSON.stringify(cache));
  const cache2 = newsCache();
  els.forEach(el => { el.innerHTML = newsHtml(cache2[el.dataset.news]); });
  updateNewsStamp(cache2);
}
function updateNewsStamp(cache) {
  const maj = $("#news-maj");
  if (maj) maj.textContent = "Dernière vérification : " + new Date().toLocaleTimeString("fr-FR", {hour:"2-digit", minute:"2-digit"});
  localStorage.setItem("gp-news", JSON.stringify(cache));
}

/* ===== Page: Calendrier de la diplomatie ===== */
const CAL_TYPES = {
  "Sommet": {fr:"Sommet", emoji:"🤝"},
  "Sécurité": {fr:"Sécurité", emoji:"🛡️"},
  "Économie": {fr:"Économie", emoji:"💰"},
  "Climat": {fr:"Climat", emoji:"🌍"},
  "Élection": {fr:"Élection", emoji:"🗳️"},
  "ONU": {fr:"ONU", emoji:"🕊️"},
  "Recurrent": {fr:"Récurrence annuelle", emoji:"🔁"}
};
let CAL_FILTER = "all";

function calEventDate(e) {
  if (e.date && e.date.startsWith("rec-")) return null;
  return e.date ? new Date(e.date + "T00:00:00") : null;
}
function calFin(e) {
  return e.fin ? new Date(e.fin + "T23:59:59") : null;
}
function pageCalendar() {
  const today = new Date(); today.setHours(0,0,0,0);
  const fmtDate = (d) => d.toLocaleDateString("fr-FR", {weekday:"long", day:"numeric", month:"long", year:"numeric"});
  const chips = ["all", ...Object.keys(CAL_TYPES)].map(tp =>
    `<button class="chip ${CAL_FILTER === tp ? "active" : ""}" data-cal-type="${tp}">${tp === "all" ? "Tous" : (CAL_TYPES[tp].emoji + " " + CAL_TYPES[tp].fr)}</button>`).join("");
  const events = CALENDRIER_DIPLO.filter(e => CAL_FILTER === "all" || e.type === CAL_FILTER);
  const dated = events.filter(e => calEventDate(e))
    .map(e => ({e, d: calEventDate(e), f: calFin(e)}))
    .sort((a,b) => a.d - b.d);
  dated.forEach(x => { if (x.f) x.d2 = x.f.toLocaleDateString("fr-FR", {day:"numeric", month:"long", year:"numeric"}); });
  const upcoming = dated.filter(x => x.f ? x.f >= today : x.d >= today);
  const past = dated.filter(x => x.f ? x.f < today : x.d < today).reverse();
  const recurrents = events.filter(e => e.date && e.date.startsWith("rec-"));
  const card = (x, past) => {
    const tinfo = CAL_TYPES[x.e.type] || {fr:x.e.type, emoji:"•"};
    const dates = x.f ? fmtDate(x.d) + " → " + x.d2 : fmtDate(x.d);
    return `<div class="cal-item ${past ? "cal-past" : "cal-soon"}">
      <div class="cal-date"><span class="cal-emoji">${tinfo.emoji}</span>${dates}</div>
      <div class="cal-main">
        <h4>${x.e.titre}</h4>
        <p class="cal-lieu">📍 ${x.e.lieu}</p>
        <p class="cal-desc">${x.e.desc}</p>
        <span class="tag cal-tag">${tinfo.fr}</span>
      </div>
    </div>`;
  };
  return `
    <h2 class="section-title">Calendrier de la diplomatie et de la géopolitique</h2>
    <p class="section-sub">Sommets, conférences, élections et grands rendez-vous internationaux. Actualisé chaque heure (rechargement automatique) et à chaque publication.</p>
    <div class="cal-chips">${chips}</div>
    <h3 class="cal-h3">🔴 À venir</h3>
    <div class="cal-list">${upcoming.length ? upcoming.map(x => card(x, false)).join("") : `<p class="mini">Aucun événement à venir dans cette catégorie.</p>`}</div>
    <h3 class="cal-h3">🔁 Rendez-vous annuels</h3>
    <div class="cal-list">${recurrents.length ? recurrents.map(e => {
      const tinfo = CAL_TYPES[e.type] || {fr:e.type, emoji:"•"};
      return `<div class="cal-item cal-rec"><div class="cal-date"><span class="cal-emoji">${tinfo.emoji}</span>Chaque année</div>
        <div class="cal-main"><h4>${e.titre}</h4><p class="cal-lieu">📍 ${e.lieu}</p><p class="cal-desc">${e.desc}</p><span class="tag cal-tag">${tinfo.fr}</span></div></div>`;
    }).join("") : `<p class="mini">—</p>`}</div>
    <h3 class="cal-h3">⏳ Passés</h3>
    <div class="cal-list">${past.length ? past.map(x => card(x, true)).join("") : `<p class="mini">—</p>`}</div>
    <p class="mini">Sources : UNFCCC, ONU, OTAN, G7/G20 (sites officiels des présidences), gouvernement français (diplomatie.gouv.fr), presse internationale de référence. Les dates annoncées peuvent évoluer.</p>`;
}

/* ===== Page: Tableau de bord ===== */
const WIDGET_ORDER_DEF = ["horloges","notes","acces","stats","agenda","flash","decouverte","quiz","compte"];
const WIDGET_TITRES = {horloges:"🕐 Horloges mondiales", notes:"📝 Mes notes", acces:"⚡ Accès rapide", stats:"📊 État du site", agenda:"📅 Agenda diplomatique", flash:"🌋 Tensions du moment", decouverte:"🎲 Pays au hasard", quiz:"🧠 Quiz éclair", compte:"⏱ Compte à rebours"};

function widgetConf() {
  try {
    const c = JSON.parse(localStorage.getItem("gp-widgets") || "{}");
    const order = (c.order || WIDGET_ORDER_DEF).filter(id => WIDGET_TITRES[id]);
    WIDGET_ORDER_DEF.forEach(id => { if (!order.includes(id)) order.push(id); });
    return {order, hidden: (c.hidden || []).filter(id => WIDGET_TITRES[id])};
  } catch (e) { return {order: [...WIDGET_ORDER_DEF], hidden: []}; }
}
function saveWidgetConf(order, hidden) {
  localStorage.setItem("gp-widgets", JSON.stringify({order, hidden}));
}

const CLOCKS = [
  {flag:"🇺🇸", ville:"Washington (USA)", tz:"America/New_York"},
  {flag:"🇫🇷", ville:"Paris (France)", tz:"Europe/Paris"},
  {flag:"🇬🇧", ville:"Londres (R.-Uni)", tz:"Europe/London"},
  {flag:"🇩🇪", ville:"Berlin (Allemagne)", tz:"Europe/Berlin"},
  {flag:"🇪🇺", ville:"Bruxelles (UE)", tz:"Europe/Brussels"},
  {flag:"🇷🇺", ville:"Moscou (Russie)", tz:"Europe/Moscow"},
  {flag:"🇨🇳", ville:"Pékin (Chine)", tz:"Asia/Shanghai"},
  {flag:"🇮🇳", ville:"New Delhi (Inde)", tz:"Asia/Kolkata"},
  {flag:"🇯🇵", ville:"Tokyo (Japon)", tz:"Asia/Tokyo"},
  {flag:"🇦🇺", ville:"Canberra (Australie)", tz:"Australia/Sydney"}
];

function tickClocks() {
  if (!document.getElementById("clocks-grid")) return;
  $$("#clocks-grid .clock").forEach(el => {
    const tz = el.dataset.tz;
    try {
      const d = new Date();
      el.querySelector(".clock-time").textContent = d.toLocaleTimeString("fr-FR", {timeZone: tz, hour:"2-digit", minute:"2-digit", second:"2-digit"});
      el.querySelector(".clock-date").textContent = d.toLocaleDateString("fr-FR", {timeZone: tz, weekday:"short", day:"numeric", month:"short"});
    } catch (e) {}
  });
}

function notesAll() {
  let list = [];
  try { list = JSON.parse(localStorage.getItem("gp-notes-list") || "[]"); } catch (e) {}
  if (!list.length) {
    const old = localStorage.getItem("gp-notes");
    if (old) list = [{id: 1, titre: "Ma première note", texte: old, maj: Date.now()}];
  }
  return list.sort((a,b) => (b.maj||0) - (a.maj||0));
}
function notesSave(list) { localStorage.setItem("gp-notes-list", JSON.stringify(list)); }

function renderWidgetHorloges() {
  return `<div class="clocks-grid" id="clocks-grid">
    ${CLOCKS.map(c => `
      <div class="clock" data-tz="${c.tz}">
        <div class="clock-ville">${c.flag} ${c.ville}</div>
        <div class="clock-time">—:—:—</div>
        <div class="clock-date">—</div>
      </div>`).join("")}
  </div>
  <p class="mini">Heures locales mises à jour chaque seconde, fuseau officiel de chaque capitale.</p>`;
}

function renderWidgetNotes() {
  const list = notesAll();
  const editing = sessionStorage.getItem("gp-note-editing") || "";
  const cur = list.find(n => String(n.id) === editing) || list[0];
  const esc = (s) => String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
  return `<div class="notes-layout">
    <div class="notes-side">
      <button class="btn-primary" id="note-new">➕ Nouvelle note</button>
      <div class="notes-list" id="notes-list">
        ${list.length ? list.map(n => `
          <button class="notes-item ${cur && n.id === cur.id ? "active" : ""}" data-note-id="${n.id}">
            <b>${esc(n.titre) || "Sans titre"}</b>
            <span class="mini">${new Date(n.maj || Date.now()).toLocaleDateString("fr-FR", {day:"numeric", month:"short", hour:"2-digit", minute:"2-digit"})}</span>
          </button>`).join("") : `<p class="mini">Aucune note. Créez-en une !</p>`}
      </div>
    </div>
    <div class="notes-main" id="notes-main">
      ${cur ? `
      <input id="notes-title" type="text" placeholder="Titre de la note" value="${esc(cur.titre)}">
      <textarea id="notes-area" placeholder="Écrivez ici tout ce que vous voulez : analyses, citations, points à retenir… Vos notes restent sur votre appareil.">${esc(cur.texte)}</textarea>
      <div class="notes-foot">
        <span id="notes-status">Enregistré automatiquement</span>
        <span id="notes-count">${(cur.texte || "").length} caractères</span>
        <button class="btn-danger" id="note-delete">🗑 Supprimer</button>
      </div>` : `<p class="mini">Cliquez sur « Nouvelle note » pour commencer.</p>`}
    </div>
  </div>`;
}

function renderWidgetAcces() {
  return `<div class="grid grid-3">
    <a class="card card-link" href="#" data-goto="pays"><h3>🗺️</h3><p>${PAYS_ALL.length} dossiers pays</p></a>
    <a class="card card-link" href="#" data-goto="alliances"><h3>🤝</h3><p>Alliances, coalitions et organisations</p></a>
    <a class="card card-link" href="#" data-goto="lexique"><h3>📚</h3><p>Lexique de la géopolitique — ${LEX_ALL.length} termes</p></a>
  </div>`;
}

function renderWidgetStats() {
  const now = new Date().toLocaleDateString("fr-FR", {weekday:"long", day:"numeric", month:"long", year:"numeric"});
  return `<div class="hero-tags">
    <span class="tag"><b>${PAYS_ALL.length}</b> dossiers pays</span>
    <span class="tag"><b>${LEX_ALL.length}</b> termes au lexique</span>
    <span class="tag"><b>${ALLIANCES.length + COALITIONS.length + ORGS_ALL.length}</b> alliances & organisations</span>
  </div>
  <p class="mini">Aujourd'hui : ${now}</p>
  <p class="live-note">⟳ Le site vérifie toutes les heures si de nouvelles données sont disponibles (population, superficie, monnaies, langues, fuseaux) via l'API publique restcountries.com. Dernière vérification : <span id="live-maj">—</span></p>`;
}

function renderWidgetAgenda() {
  const today = new Date(); today.setHours(0,0,0,0);
  const evts = (typeof CALENDRIER_DIPLO !== "undefined" ? CALENDRIER_DIPLO : [])
    .filter(e => e.date && !e.date.startsWith("rec-"))
    .map(e => ({e, d: new Date(e.date + "T00:00:00"), f: e.fin ? new Date(e.fin + "T23:59:59") : null}))
    .filter(x => (x.f || x.d) >= today)
    .sort((a,b) => a.d - b.d)
    .slice(0, 5);
  if (!evts.length) return `<p class="mini">Aucun événement à venir.</p>`;
  return `<div class="agenda-mini">
    ${evts.map(x => {
      const tinfo = CAL_TYPES[x.e.type] || {fr:x.e.type, emoji:"•"};
      return `<div class="agenda-row" data-goto="calendrier" role="link">
        <span class="agenda-emoji">${tinfo.emoji}</span>
        <div class="agenda-txt">
          <b>${x.e.titre}</b>
          <span class="mini">${x.d.toLocaleDateString("fr-FR", {day:"numeric", month:"long", year:"numeric"})}${x.f ? " → " + x.f.toLocaleDateString("fr-FR", {day:"numeric", month:"long"}) : ""} · ${x.e.lieu}</span>
        </div>
      </div>`;
    }).join("")}
  </div>
  <a class="mini agenda-link" href="#" data-goto="calendrier">Voir tout le calendrier →</a>`;
}

function renderWidgetFlash() {
  const LVL = {high:{fr:"Grave", cls:"lv-high"}, mid:{fr:"Tension", cls:"lv-mid"}, frozen:{fr:"Gelé", cls:"lv-frozen"}};
  const pick = [...TENSIONS].sort((a,b) => ["high","mid","frozen"].indexOf(a.level) - ["high","mid","frozen"].indexOf(b.level)).slice(0,5);
  return `<div class="flash-list">
    ${pick.map(tn => {
      const lv = LVL[tn.level] || LVL.frozen;
      const first = tn.d.fr.split(". ")[0].replace(/\s+$/,"") + ".";
      return `<div class="flash-row" data-goto="conflits" role="link">
        <span class="flash-lv ${lv.cls}">${lv.fr}</span>
        <div class="flash-txt"><b>${tn.zone.fr}</b><span class="mini">${first}</span></div>
      </div>`;
    }).join("")}
  </div>
  <a class="mini agenda-link" href="#" data-goto="conflits">Tous les conflits en détail →</a>`;
}

let DECOUVERTE_PAYS = null;
function renderWidgetDecouverte() {
  if (!DECOUVERTE_PAYS) DECOUVERTE_PAYS = PAYS_ALL[Math.floor(Math.random() * PAYS_ALL.length)];
  const p = DECOUVERTE_PAYS;
  return `<div class="dec-card">
    <div class="dec-head"><span class="dec-flag">${p.flag || "🏳️"}</span><span class="dec-name">${p.name.fr}</span></div>
    <div class="dec-facts">
      <span class="tag"><b>Capitale :</b> ${p.cap ? p.cap.split("(")[0].split(",")[0].trim() : "—"}</span>
      <span class="tag"><b>Population :</b> ${p.pop || "—"}</span>
      <span class="tag"><b>PIB/hab :</b> ${p.pibhab || "—"}</span>
      <span class="tag"><b>Régime :</b> ${p.forme ? p.forme.split("(")[0].trim() : "—"}</span>
    </div>
    <div class="dec-btns">
      <button class="chip" id="dec-redraw">🎲 Autre pays</button>
      <button class="chip" data-goto-country="${p.id}">📖 Ouvrir le dossier</button>
    </div>
  </div>
  <p class="mini">Une sélection aléatoire parmi les ${PAYS_ALL.length} dossiers, pour découvrir le monde petit à petit.</p>`;
}

let QUIZ_CUR = null;
function quizNew() {
  const pool = PAYS_ALL.filter(p => p.cap && p.name && p.name.fr);
  const p = pool[Math.floor(Math.random() * pool.length)];
  const ok = p.cap.split("(")[0].split(",")[0].trim();
  const opts = [ok];
  let guard = 0;
  while (opts.length < 4 && guard++ < 200) {
    const o = pool[Math.floor(Math.random() * pool.length)];
    const c = o.cap.split("(")[0].split(",")[0].trim();
    if (!opts.includes(c)) opts.push(c);
  }
  QUIZ_CUR = {nom: p.name.fr, id: p.id, ok, opts: opts.sort(() => Math.random() - 0.5), done: false, picked: null};
}
function renderWidgetQuiz() {
  if (!QUIZ_CUR) quizNew();
  const q = QUIZ_CUR;
  let score = {ok: 0, tot: 0};
  try { score = JSON.parse(localStorage.getItem("gp-quiz-score") || '{"ok":0,"tot":0}'); } catch (e) {}
  return `<div class="quiz-q">Quelle est la capitale de <b>${q.nom}</b> ?</div>
  <div class="quiz-opts">
    ${q.opts.map((o, i) => `<button class="chip quiz-opt ${q.done ? (o === q.ok ? "good" : (q.picked === o ? "bad" : "")) : ""}" data-quiz-i="${i}" ${q.done ? "disabled" : ""}>${o}</button>`).join("")}
  </div>
  <div class="quiz-foot mini">
    ${q.done ? (q.picked === q.ok ? "✅ Bravo, c'était bien " + q.ok + " !" : "❌ La bonne réponse était : " + q.ok) : "Choisissez une réponse."}
    · Score : <b>${score.ok}/${score.tot}</b>
    <button class="chip" id="quiz-next">${q.done ? "Question suivante →" : "Passer →"}</button>
  </div>`;
}

function renderWidgetCompte() {
  const today = new Date(); today.setHours(0,0,0,0);
  const evts = (typeof CALENDRIER_DIPLO !== "undefined" ? CALENDRIER_DIPLO : [])
    .filter(e => e.date && !e.date.startsWith("rec-"))
    .map(e => ({e, d: new Date(e.date + "T00:00:00")}))
    .filter(x => x.d >= today)
    .sort((a,b) => a.d - b.d)
    .slice(0, 3);
  if (!evts.length) return `<p class="mini">Aucun événement à venir dans l'agenda.</p>`;
  return `<div class="compte-list">
    ${evts.map(x => {
      const jours = Math.round((x.d - today) / 86400000);
      const tinfo = CAL_TYPES[x.e.type] || {fr:x.e.type, emoji:"•"};
      const lbl = jours === 0 ? "Auj." : jours === 1 ? "J+1" : "J-" + jours;
      return `<div class="compte-row" data-goto="calendrier" role="link">
        <span class="compte-j ${jours <= 7 ? "soon" : ""}">${lbl}</span>
        <div class="compte-txt"><b>${tinfo.emoji} ${x.e.titre}</b><span class="mini">${x.d.toLocaleDateString("fr-FR", {weekday:"long", day:"numeric", month:"long"})} · ${x.e.lieu}</span></div>
      </div>`;
    }).join("")}
  </div>
  <a class="mini agenda-link" href="#" data-goto="calendrier">Voir tout l'agenda →</a>`;
}

function pageDashboard() {
  const conf = widgetConf();
  const conf2 = {order: [...conf.order], hidden: [...conf.hidden]};
  const cols = parseInt(localStorage.getItem("gp-cols") || "1", 10);
  const renderers = {horloges: renderWidgetHorloges, notes: renderWidgetNotes, acces: renderWidgetAcces, stats: renderWidgetStats, agenda: renderWidgetAgenda, flash: renderWidgetFlash, decouverte: renderWidgetDecouverte, quiz: renderWidgetQuiz, compte: renderWidgetCompte};
  const block = (id) => `
    <div class="widget" data-widget="${id}">
      <div class="widget-head">
        <h3>${WIDGET_TITRES[id]}</h3>
        <span class="widget-btns">
          <button class="w-btn" data-w-move="up" title="Monter">▲</button>
          <button class="w-btn" data-w-move="down" title="Descendre">▼</button>
          <button class="w-btn" data-w-hide="${id}" title="Masquer">✕</button>
        </span>
      </div>
      <div class="widget-body">${renderers[id]()}</div>
    </div>`;
  const allIds = [...WIDGET_ORDER_DEF, ...conf2.hidden.filter(id => !WIDGET_ORDER_DEF.includes(id))];
  const missing = allIds.filter(id => !conf2.order.includes(id) && !conf2.hidden.includes(id));
  const addable = [...conf2.hidden, ...missing].filter(id => WIDGET_TITRES[id]);
  const addBar = `
    <div class="widget-add">
      <span>➕ Ajouter un widget :</span>
      ${addable.length ? addable.map(id => `<button class="chip" data-w-add="${id}">+ ${WIDGET_TITRES[id]}</button>`).join("") : `<span class="mini">Tous les widgets sont affichés.</span>`}
    </div>`;
  const hiddenBar = conf2.hidden.length ? `
    <div class="widget-hidden">
      <span>Widgets masqués :</span>
      ${conf2.hidden.map(id => `<button class="chip" data-w-show="${id}">${WIDGET_TITRES[id]}</button>`).join("")}
      <button class="chip" data-w-reset="1">↺ Réinitialiser</button>
    </div>` : `<div class="widget-hidden"><button class="chip" data-w-reset="1">↺ Réinitialiser les widgets</button></div>`;
  const visible = conf2.order.filter(id => !conf2.hidden.includes(id));
  return `
    <h2 class="section-title">Tableau de bord</h2>
    <p class="section-sub">Personnalisez vos widgets : montez ▲, descendez ▼, masquez ✕, ajoutez-en d'autres, et choisissez le nombre de colonnes.</p>
    <div class="dash-tools">
      <label class="mini">Colonnes :
        <select id="dash-cols">
          <option value="1" ${cols === 1 ? "selected" : ""}>1</option>
          <option value="2" ${cols === 2 ? "selected" : ""}>2</option>
          <option value="3" ${cols === 3 ? "selected" : ""}>3</option>
        </select>
      </label>
      ${addBar}
    </div>
    <div class="widgets-grid cols-${cols}">${visible.map(block).join("")}</div>
    ${hiddenBar}`;
}

function bindDashboard() {
  const grid = $(".widgets-grid");
  if (!grid) return;

  grid.querySelectorAll(".w-btn[data-w-hide]").forEach(btn => btn.addEventListener("click", () => {
    const conf = widgetConf();
    conf.hidden.push(btn.dataset.wHide);
    saveWidgetConf(conf.order, conf.hidden);
    render();
  }));
  grid.querySelectorAll(".w-btn[data-w-move]").forEach(btn => btn.addEventListener("click", () => {
    const w = btn.closest(".widget").dataset.widget;
    const conf = widgetConf();
    const vis = conf.order.filter(id => !conf.hidden.includes(id));
    const i = vis.indexOf(w);
    const j = btn.dataset.wMove === "up" ? i - 1 : i + 1;
    if (j < 0 || j >= vis.length) return;
    [vis[i], vis[j]] = [vis[j], vis[i]];
    conf.order = [...vis, ...conf.order.filter(id => conf.hidden.includes(id) || !conf.order.includes(id))];
    saveWidgetConf(conf.order, conf.hidden);
    render();
  }));
  document.querySelectorAll("[data-w-show]").forEach(btn => btn.addEventListener("click", () => {
    const conf = widgetConf();
    conf.hidden = conf.hidden.filter(id => id !== btn.dataset.wShow);
    saveWidgetConf(conf.order, conf.hidden);
    render();
  }));
  document.querySelectorAll("[data-w-reset]").forEach(btn => btn.addEventListener("click", () => {
    localStorage.removeItem("gp-widgets");
    render();
  }));

  document.querySelectorAll("[data-w-add]").forEach(btn => btn.addEventListener("click", () => {
    const id = btn.dataset.wAdd;
    const conf = widgetConf();
    conf.hidden = conf.hidden.filter(h => h !== id);
    if (!conf.order.includes(id)) conf.order.push(id);
    saveWidgetConf(conf.order, conf.hidden);
    render();
  }));

  const colsSel = $("#dash-cols");
  if (colsSel) colsSel.addEventListener("change", () => {
    localStorage.setItem("gp-cols", colsSel.value);
    render();
  });

  const decBtn = $("#dec-redraw");
  if (decBtn) decBtn.addEventListener("click", () => {
    DECOUVERTE_PAYS = PAYS_ALL[Math.floor(Math.random() * PAYS_ALL.length)];
    render();
  });

  $$(".quiz-opt[data-quiz-i]").forEach(btn => btn.addEventListener("click", () => {
    if (!QUIZ_CUR || QUIZ_CUR.done) return;
    const i = parseInt(btn.dataset.quizI, 10);
    QUIZ_CUR.picked = QUIZ_CUR.opts[i];
    QUIZ_CUR.done = true;
    let score = {ok: 0, tot: 0};
    try { score = JSON.parse(localStorage.getItem("gp-quiz-score") || '{"ok":0,"tot":0}'); } catch (e) {}
    score.tot += 1;
    if (QUIZ_CUR.picked === QUIZ_CUR.ok) score.ok += 1;
    localStorage.setItem("gp-quiz-score", JSON.stringify(score));
    render();
  }));
  const quizNext = $("#quiz-next");
  if (quizNext) quizNext.addEventListener("click", () => {
    quizNew();
    render();
  });

  const noteNew = $("#note-new");
  if (noteNew) noteNew.addEventListener("click", () => {
    const list = notesAll();
    const id = list.reduce((m,n) => Math.max(m, n.id || 0), 0) + 1;
    list.push({id, titre: "Note " + id, texte: "", maj: Date.now()});
    notesSave(list);
    sessionStorage.setItem("gp-note-editing", String(id));
    render();
  });
  document.querySelectorAll("[data-note-id]").forEach(btn => btn.addEventListener("click", () => {
    sessionStorage.setItem("gp-note-editing", btn.dataset.noteId);
    render();
  }));
  const noteDel = $("#note-delete");
  if (noteDel) noteDel.addEventListener("click", () => {
    const list = notesAll();
    const editing = sessionStorage.getItem("gp-note-editing") || (list[0] && list[0].id);
    const cur = list.find(n => String(n.id) === String(editing));
    if (!cur) return;
    if (!confirm("Supprimer définitivement la note « " + (cur.titre || "Sans titre") + " » ?")) return;
    notesSave(list.filter(n => String(n.id) !== String(editing)));
    sessionStorage.removeItem("gp-note-editing");
    render();
  });
  const area = $("#notes-area");
  if (area) {
    const title = $("#notes-title");
    const status = $("#notes-status");
    const count = $("#notes-count");
    const editing = sessionStorage.getItem("gp-note-editing") || (notesAll()[0] && notesAll()[0].id);
    let timer = null;
    const save = () => {
      const list = notesAll();
      const cur = list.find(n => String(n.id) === String(editing));
      if (cur) { cur.titre = title.value; cur.texte = area.value; cur.maj = Date.now(); notesSave(list); }
      status.textContent = "Enregistré à " + new Date().toLocaleTimeString("fr-FR", {hour:"2-digit", minute:"2-digit"});
      count.textContent = area.value.length + (area.value.length > 1 ? " caractères" : " caractère");
    };
    area.addEventListener("input", () => { clearTimeout(timer); status.textContent = "…"; timer = setTimeout(save, 600); });
    title.addEventListener("input", () => { clearTimeout(timer); status.textContent = "…"; timer = setTimeout(save, 600); });
  }
  tickClocks();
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
          <p>${p.forme} · ${p.pib || ""}</p>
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
      <a class="card card-link" href="#" data-goto="pays"><h3>🗺️</h3><p>${LANG === "fr" ? "Les 197 dossiers pays complets, classés par région" : "The 197 full country dossiers, by region"}</p></a>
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
    <p class="section-sub">${LANG === "fr" ? PAYS_ALL.length + " dossiers pays complets : histoire, régime, parlement, économie, démographie, carte, hymne, devise, organisations, actualité…" : PAYS_ALL.length + " full country dossiers."}</p>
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
              <a class="card card-link" href="#" data-goto-country="${p.id}" data-name="${(L(p.name) + " " + (p.name.en||"") + " " + (p.name.fr||"") + " " + (p.cap||"")).toLowerCase()}">
                <h3>${p.flag} ${L(p.name)}</h3>
                <p>${p.cap} · ${p.forme}</p>
                <p class="mini">${p.pop} · ${p.pib}</p>
              </a>`).join("")}
          </div>
        </div>`).join("")}
    </div>`;
}

/* ===== Dossier pays complet ===== */
function pagePaysDetail(id) {
  const p = PAYS_ALL.find(x => x.id === id);
  if (!p) return pagePays();
  const flagImg = p.iso ? `<img class="flag-img" src="https://flagcdn.com/w320/${p.iso}.png" alt="Drapeau : ${L(p.name)}">` : `<span style="font-size:64px">${p.flag}</span>`;
  const carte = p.carte ? `
    <h4>🗺️ Carte</h4>
    <iframe class="map-frame" loading="lazy" title="Carte — ${L(p.name)}"
      src="https://www.openstreetmap.org/export/embed.html?bbox=${p.carte.lon - p.carte.z},${p.carte.lat - p.carte.z * 0.6},${p.carte.lon + p.carte.z},${p.carte.lat + p.carte.z * 0.6}&layer=mapnik&marker=${p.carte.lat},${p.carte.lon}"></iframe>` : "";
  const chambres = (p.parlement && p.parlement.chambres || []).map(ch => `
    <div class="chambre">
      <b>${ch.n}</b> — ${ch.s}${ch.p ? ` · Président : ${ch.p}` : ""}
    </div>`).join("");
  const sec = (title, val) => val ? `<h4>${title}</h4><p>${val}</p>` : "";
  const liveAttr = (iso, field, fallback) => `<span class="live-box" data-live="${iso || ""}" data-field="${field}">${fallback}</span>`;
  return `
    <a href="#" data-goto="pays" class="back-link" style="color:var(--muted);font-size:14px">← Retour aux pays</a>
    <div class="country-hero">
      ${flagImg}
      <div>
        <h2>${p.flag} ${L(p.name)} <span class="name-en">${p.name.en !== p.name.fr ? "(" + p.name.en + ")" : ""}</span></h2>
        <p class="country-sub">${p.forme} · ${p.cap}</p>
      </div>
    </div>

    <div class="facts wide">
      <div class="fact"><div class="k">Capitale</div><div class="v">${liveAttr(p.iso, "cap", p.cap)}</div></div>
      <div class="fact"><div class="k">Forme de l'État</div><div class="v">${p.forme}</div></div>
      <div class="fact"><div class="k">Chef de l'État</div><div class="v">${p.chef_etat}</div></div>
      <div class="fact"><div class="k">Chef du gouvernement</div><div class="v">${p.chef_gouv}</div></div>
      <div class="fact"><div class="k">Vice-président / n°2</div><div class="v">${p.vice}</div></div>
      <div class="fact"><div class="k">Population</div><div class="v">${liveAttr(p.iso, "pop", p.pop)}</div></div>
      <div class="fact"><div class="k">Superficie</div><div class="v">${liveAttr(p.iso, "sup", p.sup)}</div></div>
      <div class="fact"><div class="k">Devise / monnaie</div><div class="v">${liveAttr(p.iso, "monnaie", p.monnaie)}</div></div>
      <div class="fact"><div class="k">Langue(s)</div><div class="v">${liveAttr(p.iso, "langue", p.langue)}</div></div>
      <div class="fact"><div class="k">Fuseau horaire</div><div class="v">${liveAttr(p.iso, "fuseau", p.fuseau)}</div></div>
      <div class="fact"><div class="k">Hymne national</div><div class="v">${p.hymne}</div></div>
      <div class="fact"><div class="k">PIB</div><div class="v">${p.pib}</div></div>
      <div class="fact"><div class="k">PIB par habitant</div><div class="v">${p.pibhab}</div></div>
    </div>

    ${carte}

    <div class="card prose">
      ${sec("🏛️ Présentation générale", p.presentation)}
      ${sec("⚖️ Régime politique", p.regime)}
      ${sec("🏠 Politique intérieure", p.pol_int)}
      ${sec("👥 Gouvernement & administration", p.gouvernement)}
      ${sec("📜 Histoire", p.histoire)}
      ${sec("🌍 Géographie", p.geo)}
      ${sec("📈 Démographie", p.demographie)}
      ${sec("💼 Économie", p.economie)}
      ${sec("🌱 Développement", p.dev)}
      ${sec("🌐 Relations diplomatiques", p.relations)}
      ${sec("🧭 Politique étrangère", p.pol_etr)}
      ${sec("📰 Actualité du pays (2024–2025)", p.actu)}
      ${sec("🤝 Membres d'organisations & coalitions", p.orgs)}
      ${sec("🏝️ Territoires rattachés (DROM, TOM, territoires d'outre-mer, colonies)", p.territoires)}
    </div>

    <div class="card prose">
      <h4>⚖️ Parlement ${p.parlement ? "— " + p.parlement.type : ""}</h4>
      ${chambres || "<p>—</p>"}
    </div>

    <div class="card prose sources-block">
      <h4>📎 Sources</h4>
      <ul>${SOURCES_DOSSIER.map(s => `<li>${s}</li>`).join("")}</ul>
      <p class="mini">Situation politique et événements : état arrêté à fin 2025. Population, superficie, monnaies, langues, fuseaux et capitale sont actualisées automatiquement toutes les heures via l'API publique restcountries.com. Les dirigeants et événements évoluent : vérifiez les sources officielles en cas de doute.</p>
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
  bindDashboard();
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
  $$("[data-cal-type]").forEach(el => el.addEventListener("click", () => {
    CAL_FILTER = el.dataset.calType;
    render();
  }));
  $$("[data-conflit-type]").forEach(el => el.addEventListener("click", () => {
    CONFLIT_FILTER = el.dataset.conflitType;
    render();
    window.scrollTo(0, 0);
  }));

  const newsRefresh = $("#news-refresh");
  if (newsRefresh) newsRefresh.addEventListener("click", () => {
    newsRefresh.textContent = "⟳ Vérification…";
    loadConflitNews(true).then(() => render());
  });
  if (CURRENT_PAGE === "conflits") {
    loadConflitNews(false);
    if (!window.__newsTimer) window.__newsTimer = setInterval(() => {
      if (CURRENT_PAGE === "conflits") loadConflitNews(false);
    }, DIX_MIN);
  }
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
  setInterval(tickClocks, 1000);
}

document.addEventListener("DOMContentLoaded", initApp);
