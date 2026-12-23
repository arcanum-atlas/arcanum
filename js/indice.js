/* ARCANUM · índice: una fila con los grupos para saltar a cada uno. */
"use strict";
const ixGrupos = () => [...document.querySelectorAll("#idxB > .ix-g")].filter(g => !g.classList.contains("ix-top") && g.querySelector("[data-ip]"));
function ixMarca(){
  const b = $("#idxB"), gs = ixGrupos(), tope = b.getBoundingClientRect().top + 60; let i = 0;
  gs.forEach((g, j) => { if (g.getBoundingClientRect().top <= tope) i = j; });
  if (b.scrollTop && b.scrollTop + b.clientHeight >= b.scrollHeight - 4) i = Math.max(i, +(b.dataset.ir ?? i));
  document.querySelectorAll("#ixNav button").forEach((x, j) => { if (x.classList.toggle("on", j === i)) x.parentElement.scrollTo({left:x.offsetLeft - 60, behavior:"auto"}); });
}
const _initIdxN = initIdx;
initIdx = function(){
  _initIdxN();
  $("#idxB").insertAdjacentHTML("beforebegin", `<nav class="ix-nav" id="ixNav" aria-label="Grupos de secciones">${GRUPOS.map((g, i) => `<button data-xg="${i}">${esc(g[0])}</button>`).join("")}</nav>`);
  $("#ixNav").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $("#idxB").dataset.ir = b.dataset.xg; ixGrupos()[+b.dataset.xg]?.scrollIntoView({block:"start"}); ixMarca(); });
  $("#idxB").addEventListener("scroll", ixMarca, {passive:true});
};
const _renderIdxN = renderIdx;
renderIdx = function(){ _renderIdxN(); const q = !!IDXQ.trim(); $("#idx").classList.toggle("busca-ix", q); if (!q){ $("#idxB").scrollTop = 0; delete $("#idxB").dataset.ir; ixMarca(); } };
