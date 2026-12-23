/* ARCANUM · interfaz para teléfono: cabecera compacta, barra de pestañas inferior y paneles como hojas deslizables.
   Se carga al final. Todo lo visual está en css/app.css, bajo «interfaz de teléfono». */
"use strict";

const MOVIL = matchMedia("(max-width: 820px)");
// secciones que acompañan al mapa: se abren a media altura para que el mapa siga a la vista
const MEDIA_SECC = new Set(["viajes", "lugares", "visita", "recorridos"]);

const TABS = [
  ["mapa", "Mapa", '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'],
  ["red", "Red", '<circle cx="5.5" cy="6" r="2.2"/><circle cx="18.5" cy="7.5" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M7.5 7l9 .4M6.6 8l4.4 8M17.4 9.4L13 16.2"/>'],
  ["crono", "Tiempo", '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>'],
  ["todo", "Índice", '<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>'],
  ["cuaderno", "Cuaderno", '<path d="M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6z"/><path d="M6 3v18M9 8h6M9 12h6"/>']
];

function tabActiva(){
  const ix = $("#idx"); if (ix && !ix.hidden) return "todo";
  if (S.panel === "cuaderno") return "cuaderno";
  return S.view;
}
function tabSync(){
  const a = tabActiva();
  document.querySelectorAll("#tabs button").forEach(b => { const on = b.dataset.t === a; b.classList.toggle("on", on); b.setAttribute("aria-current", on ? "page" : "false"); });
}
// cierra todo lo que tapa el mapa: paneles, fichas y salas
function despejar(){
  if (S.panel) closePanel();
  if (!$("#dossier").hidden) $("#dsX").click();
  ["#idx", "#sala", "#arbolV", "#cmpV"].forEach(s => { const el = $(s); if (el && !el.hidden) (s === "#idx" ? closeIdx() : $(s + " .x")?.click()); });
}

(() => {
  // barra de pestañas
  $("#app").insertAdjacentHTML("beforeend", `<nav class="tabs" id="tabs" aria-label="Navegación principal">${TABS.map(([t, n, ic]) => `<button data-t="${t}"><span class="tb-i"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg>${t === "cuaderno" ? '<span class="badge" id="tbBadge" hidden></span>' : ""}</span><span class="tb-n">${n}</span></button>`).join("")}</nav>`);
  $("#tabs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return; const t = b.dataset.t;
    document.body.classList.remove("busca");
    if (t === "todo") { if ($("#idx").hidden){ despejar(); openIdx(); } else closeIdx(); }
    else if (t === "cuaderno") { if (S.panel === "cuaderno") closePanel(); else { despejar(); togglePanel("cuaderno", true); } }
    else { despejar(); if (S.view !== t) setView(t); }
    tabSync();
  });

  // buscador plegable en la cabecera
  $(".hud").insertAdjacentHTML("beforeend", `<button class="hb-q" id="hbQ" aria-label="Buscar" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><svg viewBox="0 0 24 24" aria-hidden="true" class="hb-x"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`);
  const q = $("#gq"), hb = $("#hbQ");
  const busca = on => { document.body.classList.toggle("busca", on); hb.setAttribute("aria-expanded", on); hb.setAttribute("aria-label", on ? "Cerrar la búsqueda" : "Buscar"); if (on) setTimeout(() => q.focus(), 20); else { q.blur(); $("#gres").hidden = true; } };
  hb.addEventListener("click", () => busca(!document.body.classList.contains("busca")));
  q.addEventListener("keydown", e => { if (e.key === "Escape") busca(false); });
  $("#gres").addEventListener("click", () => setTimeout(() => busca(false), 50));

  // el globo del cuaderno también en la pestaña
  const nb = $("#nbBadge"), tb = $("#tbBadge");
  if (nb && tb) new MutationObserver(() => { tb.hidden = nb.hidden; tb.textContent = nb.textContent; }).observe(nb, {attributes:true, childList:true, characterData:true, subtree:true});

  // hojas deslizables: arrastra la cabecera para ampliar, reducir o cerrar
  const hoja = (el, cerrar) => {
    const h = el.querySelector(".ph"); let y0 = null, dy = 0;
    h.insertAdjacentHTML("afterbegin", `<button class="ph-g" aria-label="Ampliar o reducir el panel"></button>`);
    h.querySelector(".ph-g").addEventListener("click", e => { e.stopPropagation(); el.classList.toggle("media"); dirty = true; });
    h.addEventListener("pointerdown", e => { if (!MOVIL.matches || (e.target.closest("button,a,input") && !e.target.closest(".ph-g"))) return; y0 = e.clientY; dy = 0; el.style.transition = "none"; });
    addEventListener("pointermove", e => { if (y0 == null) return; dy = e.clientY - y0; el.style.transform = `translateY(${Math.max(-40, dy)}px)`; });
    addEventListener("pointerup", () => {
      if (y0 == null) return; y0 = null; el.style.transition = ""; el.style.transform = "";
      if (dy > 90) { if (el.classList.contains("media")) cerrar(); else el.classList.add("media"); }
      else if (dy < -50) el.classList.remove("media");
      dirty = true;
    });
  };
  hoja($("#panel"), () => closePanel());
  hoja($("#dossier"), () => $("#dsX").click());

  // mantener la pestaña activa al día
  const _setView = setView; setView = function(v){ _setView(v); tabSync(); };
  const _openIdx = openIdx; openIdx = function(){ _openIdx(); tabSync(); if (MOVIL.matches) setTimeout(() => $("#idxQ")?.blur(), 40); };
  const _closeIdx = closeIdx; closeIdx = function(){ _closeIdx(); tabSync(); };
  const _toggleM = togglePanel; togglePanel = function(p, force){ $("#panel").classList.toggle("media", MEDIA_SECC.has(p)); _toggleM(p, force); tabSync(); };
  const _closeM = closePanel; closePanel = function(){ _closeM(); $("#panel").classList.remove("media"); tabSync(); };
  const _openM = open; open = function(k, id, fly){
    const media = MOVIL.matches && S.view === "mapa" && k === "l";
    $("#dossier").classList.toggle("media", media);
    const r = _openM(k, id, fly);
    // con la ficha a media altura, el lugar debe caer en la franja de mapa que queda a la vista
    if (media && M.fly){ const arriba = $(".hud").getBoundingClientRect().bottom, vy = (arriba + innerHeight * .46) / 2, c = cv.getBoundingClientRect(); M.fly.y1 -= (vy - (c.top + c.bottom) / 2) / (Math.max(W, 600) * M.fly.z1); }
    return r;
  };
  tabSync();
})();

/* ═══════════════ RETROCEDER ═══════════════
   PASOS guarda, en orden, lo que se fue abriendo: secciones, fichas, índice, salas y vista. Retroceder deshace el último
   paso: vuelve a la ficha o sección anterior, donde se dejó la lectura, y si no hay ninguna, cierra. Cerrar con la ✕ borra
   los pasos de esa capa. El historial del navegador lleva la misma cuenta, así que el botón ‹, el «Atrás» del teléfono y
   el del navegador hacen lo mismo. */
const PASOS = [], PASOS_MAX = 40;
let retro = () => {};
function iniAtras(){
  const vis = s => { const e = $(s); return !!e && !e.hidden; };
  const CAPAS = {
    idx: {s:"#idx", cierra:() => closeIdx(), nom:() => "Índice"},
    panel: {s:"#panel", clave:() => S.panel, cierra:() => closePanel(), abre:c => togglePanel(c, true), rueda:"#panelB", nom:() => { const t = SECC.find(x => x && x[0] === S.panel)?.[1] || "la sección"; return t[0] + t.slice(1).toLowerCase(); }},
    sala: {s:"#sala", cierra:() => $("#salaX").click()},
    arbolV: {s:"#arbolV", cierra:() => $("#arbolX").click()},
    cmpV: {s:"#cmpV", cierra:() => $("#cmpX").click()},
    ds: {s:"#dossier", clave:() => S.sel && S.sel.k + ":" + S.sel.id, cierra:() => $("#dsX").click(), rueda:"#dsB", nom:() => $("#dsB h2")?.textContent.trim() || "la ficha",
      abre:c => { const i = c.indexOf(":"), k = c.slice(0, i), id = c.slice(i + 1), v = NAV.st[NAV.i - 1];
        if (v && v.k === k && String(v.id) === id) navGo(-1); else open(k, id); }}
  };
  const clave = c => vis(CAPAS[c].s) ? (CAPAS[c].clave?.() || "x") : null;
  const ult = {}, pos = {}, nom = {};
  Object.keys(CAPAS).forEach(c => { ult[c] = null; pos[c] = 0; if (CAPAS[c].rueda) $(CAPAS[c].rueda).addEventListener("scroll", e => { pos[c] = e.target.scrollTop; }, {passive:true}); });
  let crudo = 0;   // altura real del panel: se conserva aunque esté oculto
  $("#panelB").addEventListener("scroll", e => { crudo = e.target.scrollTop; }, {passive:true});
  let vista = "mapa", desdeIdx = false, pend = false;

  // ── historial del navegador ──
  const _rs = history.replaceState.bind(history), limpia = () => location.pathname + location.search;
  history.replaceState = (st, t, u) => _rs(st ?? history.state, t, u);   // el resto del código pasa null: conserva la marca
  let n = 0, espera = null, tPop = -1e9;
  const cuenta = () => {
    if (espera) return;   // hay un retroceso en camino: se vuelve a contar cuando llegue
    const k = PASOS.length;
    try {
      if (k > n){ const url = location.href; _rs({capa:n}, "", limpia()); while (n < k){ history.pushState({capa:n + 1}, "", n + 1 === k ? url : limpia()); n++; } }
      else if (k < n){ const d = k - n; n = k; espera = {url:location.href, t:setTimeout(() => { espera = null; cuenta(); }, 600)}; history.go(d); }
    } catch(e){ /* el navegador limita cuántas entradas se crean por segundo: el botón ‹ sigue funcionando */ }
  };
  addEventListener("popstate", () => {
    const d = history.state?.capa || 0; tPop = performance.now();
    if (espera){ clearTimeout(espera.t); _rs(history.state, "", espera.url); espera = null; if (d === n) return cuenta(); }
    if (d > n){ history.go(n - d); return; }
    if (d === n) return;
    n = d;
    while (PASOS.length > d) deshacer(PASOS.length - 1);
    sincro();
  });
  // el cambio de dirección que provoca un retroceso no es un enlace que haya que abrir
  addEventListener("hashchange", e => { if (performance.now() - tPop < 150) e.stopImmediatePropagation(); }, true);

  // ── pasos ──
  const anota = () => { Object.keys(CAPAS).forEach(c => { ult[c] = clave(c); nom[c] = ult[c] && CAPAS[c].nom?.(); }); vista = S.view; };
  const quita = f => { for (let i = PASOS.length - 1; i >= 0; i--) if (f(PASOS[i], i)) PASOS.splice(i, 1); };
  function sincro(){
    pend = false;
    const nuevos = [];
    if (S.view !== vista){
      quita(p => p.c === "vista"); if (S.view !== "mapa") nuevos.push({c:"vista"});
      vista = S.view;
    }
    for (const c of Object.keys(CAPAS)){
      const k = clave(c), a = ult[c];
      if (k === a){ if (k) nom[c] = CAPAS[c].nom?.(); continue; }
      if (!k){ if (c === "idx" && desdeIdx) PASOS.forEach(p => { if (p.c === "idx") p.dorm = true; }); else quita(p => p.c === c); }
      else { nuevos.push({c, antes:a, pos:pos[c], nom:nom[c]}); pos[c] = 0; }
      ult[c] = k; nom[c] = k && CAPAS[c].nom?.();
    }
    PASOS.push(...nuevos); desdeIdx = false;
    // el índice desde el que se eligió algo solo cuenta mientras lo elegido siga abierto
    quita((p, i) => p.dorm && i === PASOS.length - 1);
    while (PASOS.length > PASOS_MAX){ const i = PASOS.findIndex(p => p.antes); PASOS.splice(i < 0 ? 0 : i, 1); }
    botones(); cuenta();
  }
  const luego = () => { if (!pend){ pend = true; queueMicrotask(sincro); } };
  function deshacer(i){
    const [p] = PASOS.splice(i, 1), C = CAPAS[p.c];
    if (p.c === "vista") setView("mapa");
    else if (p.antes){
      C.abre(p.antes);
      const el = $(C.rueda), baja = () => { el.scrollTop = p.pos; pos[p.c] = p.pos; };
      baja(); if (p.pos) setTimeout(() => { if (clave(p.c) === p.antes) baja(); }, 60);
    }
    else if (!p.dorm && vis(C.s)) C.cierra();
    const u = PASOS[PASOS.length - 1];
    if (u?.dorm && i === PASOS.length){ u.dorm = false; openIdx(); }
    anota(); pos[p.c] = p.antes ? p.pos : 0;
  }
  // retrocede un paso; con una capa, el último paso de esa capa
  retro = c => { let i = PASOS.length - 1; if (c) while (i >= 0 && PASOS[i].c !== c) i--; if (i >= 0) deshacer(i); else if (c && vis(CAPAS[c].s)) CAPAS[c].cierra(); sincro(); };

  // ── botones ──
  const IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5.5 4.5 12l6.5 6.5"/></svg>';
  const pon = (sel, c) => $(sel)?.insertAdjacentHTML("beforebegin", `<button class="x atras" data-atras="${c}" aria-label="Volver">${IC}</button>`);
  $("#dsBack")?.remove();
  pon("#panelT", "panel"); pon("#dsT", "ds"); pon("#sala h2", "sala"); pon("#arbolV h2", "arbolV"); pon("#cmpV h2", "cmpV");
  document.querySelectorAll("[data-atras]").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); retro(b.dataset.atras); }));
  function botones(){
    document.querySelectorAll("[data-atras]").forEach(b => {
      const c = b.dataset.atras; let i = PASOS.length - 1; while (i >= 0 && PASOS[i].c !== c) i--;
      const p = PASOS[i], t = p?.antes ? "Volver a " + (p.nom || "lo anterior") : PASOS[i - 1]?.dorm ? "Volver al índice" : "Volver";
      b.title = t; b.setAttribute("aria-label", t);
    });
    const f = $("#dsFwd"); if (f) f.disabled = NAV.i >= NAV.st.length - 1;
  }

  // ── vigilar los cambios ──
  const _o = open; open = function(...a){ const r = _o(...a); luego(); return r; };
  const _t = togglePanel; togglePanel = function(...a){
    const antes = clave("panel"), b = $("#panelB"), r = _t(...a);
    if (clave("panel") !== antes && b.scrollTop === Math.min(crudo, b.scrollHeight - b.clientHeight)) b.scrollTop = 0;   // una sección nueva empieza desde arriba
    luego(); return r;
  };
  const _v = setView; setView = function(...a){ const r = _v(...a); luego(); return r; };
  const _g = idxGo; idxGo = function(b){ if (b) desdeIdx = true; return _g(b); };
  const obs = new MutationObserver(luego);
  Object.values(CAPAS).forEach(({s}) => { const e = $(s); if (e) obs.observe(e, {attributes:true, attributeFilter:["hidden"]}); });
  sincro();
}

/* ═══════════════ COMPARTIR LA APP ═══════════════ */
function iniCompartir(){
  const IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.5M7.5 7.5 12 3l4.5 4.5M5 12v8h14v-8"/></svg>';
  $("#idxX").insertAdjacentHTML("beforebegin", `<button class="x ix-comp" id="idxComp" aria-label="Compartir ARCANUM" title="Compartir ARCANUM">${IC}</button>`);
  $("#idxComp").addEventListener("click", () => compartir(baseURL(), "ARCANUM · Atlas de lo oculto"));
}
// el índice y las salas se crean al arrancar: se espera a que existan
const _initIdxM = initIdx;
initIdx = function(){ _initIdxM(); iniCompartir(); setTimeout(iniAtras); };
