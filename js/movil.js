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
