/* ARCANUM · contadores de la cabecera como accesos y lectura en voz alta de las secciones del panel izquierdo.
   Se carga después de movil.js. */
"use strict";

/* ═══════════════ CONTADORES QUE LLEVAN A SU CONTENIDO ═══════════════ */
// figuras, lugares y teorías abren su sección; los vínculos, la red; los símbolos, su sala
const MET_IR = {mFig:["p", "figuras", "Ver las figuras"], mLug:["p", "lugares", "Ver los lugares"], mVin:["v", "red", "Ver la red de vínculos"], mSim:["p", "simbolos", "Abrir la sala de símbolos"], mTeo:["p", "teorias", "Ver las teorías"]};
(() => {
  document.querySelectorAll(".mets .met").forEach(m => {
    const id = m.querySelector("b")?.id, ir = MET_IR[id]; if (!ir) return;
    const b = document.createElement("button");
    b.className = "met"; b.dataset.met = id; b.title = ir[2]; b.innerHTML = m.innerHTML;
    b.setAttribute("aria-label", ir[2]);
    m.replaceWith(b);
  });
  $(".mets").addEventListener("click", e => {
    const b = e.target.closest("[data-met]"); if (!b) return;
    const [k, dest] = MET_IR[b.dataset.met];
    if (k === "v"){ if (S.panel) closePanel(); if (S.view !== dest) setView(dest); return; }
    togglePanel(dest, true);
  });
})();

/* ═══════════════ ESCUCHAR LA SECCIÓN DEL PANEL IZQUIERDO ═══════════════ */
// lee en orden los bloques de texto visibles de la sección abierta, con el mismo lector que las fichas
const VOZ_BLOQUES = "h2,h3,h4,p,li,blockquote,dt,dd,figcaption,.item,.lb";
const VOZ_FUERA = "input,select,textarea,svg,canvas,.chips,[aria-hidden='true'],.vz-skip";
function vozPanel(){
  const B = $("#panelB"), out = [], add = (el, t) => vozSplit(t).forEach(x => out.push({t:x, el}));
  const visto = new Set();
  B.querySelectorAll(VOZ_BLOQUES).forEach(el => {
    if (el.closest(VOZ_FUERA) || !el.getClientRects().length) return;
    // un bloque dentro de otro ya leído no se repite
    for (let p = el.parentElement; p && p !== B; p = p.parentElement) if (visto.has(p)) return;
    if (el.matches("button:not(.item)") || (el.closest("button") && !el.closest(".item"))) return;
    const t = vozTxt(el, "svg,.badge,.k,input,button:not(.item)").replace(/\s+/g, " ").trim();
    if (t.length < 2) return;
    visto.add(el); add(el, t);
  });
  return out;
}
const _vozBuildP = vozBuild;
vozBuild = function(src){ return src === "panel" ? vozPanel() : _vozBuildP(src); };

(() => {
  if (!canVoz) return;
  $("#panelX").insertAdjacentHTML("beforebegin", `<button class="x shr vz" data-voz="panel" id="panelVoz" aria-label="Escuchar esta sección" title="Escuchar esta sección">${IC_VOZ}</button>`);
  $("#panelVoz").onclick = () => vozRead("panel", ($("#panelB h2")?.textContent || cap($("#panelT").textContent.replace(/^[¿¡]/, ""))).trim());
  // al cambiar de sección o cerrar el panel, la lectura de la anterior se detiene
  const _toggleV = togglePanel;
  togglePanel = function(p, force){ const antes = S.panel; _toggleV(p, force); if (VOZ.src === "panel" && S.panel !== antes) vozStop(); };
  const _closeV = closePanel;
  closePanel = function(){ if (VOZ.src === "panel") vozStop(); _closeV(); };
})();
