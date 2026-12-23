/* ARCANUM · la volvela: el índice como disco giratorio, a la manera del Astronomicum Caesareum (Apiano, 1540).
   Cada sector es un grupo de secciones; el que queda frente al índice de bermellón muestra las suyas. */
"use strict";
const VLV = {i:0, a:0, svg:null};
// un pigmento por grupo: [fondo, tinta del rótulo]
const VLV_PIG = [["#f0b93b", "#141f55"], ["#4fae96", "#0b1a3e"], ["#c93c27", "#fff8ee"], ["#f2f1e6", "#141f55"], ["#7a4a9c", "#fff8ee"], ["#8fb65a", "#0b1a3e"], ["#e58a4e", "#141f55"], ["#7fb4e0", "#0b1a3e"]];
const vlvIds = g => g[1].filter(id => RENDER[id] || SALAS.includes(id));

function vlvSVG(){
  const n = GRUPOS.length, paso = 360 / n, C = 200, pt = (r, g) => { const a = g * Math.PI / 180; return [(C + r * Math.cos(a)).toFixed(2), (C + r * Math.sin(a)).toFixed(2)]; };
  const sector = (r0, r1, a, b) => { const [x0, y0] = pt(r1, a), [x1, y1] = pt(r1, b), [x2, y2] = pt(r0, b), [x3, y3] = pt(r0, a); return `M${x0} ${y0}A${r1} ${r1} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 0 0 ${x3} ${y3}Z`; };
  // limbo fijo, graduado cada 5 grados
  let limbo = "";
  for (let g = 0; g < 360; g += 5){ const [x0, y0] = pt(199, g), [x1, y1] = pt(g % 15 ? 194 : 189, g); limbo += `M${x0} ${y0}L${x1} ${y1}`; }
  const disco = GRUPOS.map((g, i) => {
    const m = i * paso, [f, t] = VLV_PIG[i % VLV_PIG.length], ids = vlvIds(g);
    // un punto por sección, en el borde interior
    const pts = ids.map((_, j) => { const [x, y] = pt(62, m + (j - (ids.length - 1) / 2) * Math.min(5, 38 / ids.length)); return `<circle cx="${x}" cy="${y}" r="${ids.length > 11 ? 1 : 1.7}"/>`; }).join("");
    const pal = g[0].split(" "), corte = g[0].length > 13 ? Math.ceil(pal.length / 2) : pal.length, lin = [pal.slice(0, corte).join(" "), pal.slice(corte).join(" ")].filter(Boolean);
    return `<g class="vlv-s" data-vi="${i}" style="color:${t}"><path d="${sector(54, 186, m - paso / 2, m + paso / 2)}" fill="${f}"/><g fill="currentColor">${pts}</g>
      <text transform="rotate(${m} ${C} ${C})" fill="currentColor">${lin.map((l, j) => `<tspan x="${C + 178}" y="${C + (j - (lin.length - 1) / 2) * 21}">${esc(l)}</tspan>`).join("")}</text></g>`;
  }).join("");
  return `<svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="199.5" class="vlv-l"/><path d="${limbo}" class="vlv-g"/>
    <g class="vlv-d">${disco}<circle cx="200" cy="200" r="186" class="vlv-r"/><circle cx="200" cy="200" r="54" class="vlv-r"/></g>
    <circle cx="200" cy="200" r="54" class="vlv-c"/><g class="vlv-sol">${Array.from({length:16}, (_, i) => { const a = i * 22.5, [x, y] = pt(i % 2 ? 34 : 45, a), [x1, y1] = pt(22, a - 7), [x2, y2] = pt(22, a + 7); return `<path d="M${x1} ${y1}L${x} ${y}L${x2} ${y2}Z"/>`; }).join("")}<circle cx="200" cy="200" r="19"/></g></svg>
    <i class="vlv-p" aria-hidden="true"></i>`;
}
function vlvGira(a, vivo){ VLV.a = a; const d = VLV.svg?.querySelector(".vlv-d"); if (d){ d.style.transition = vivo ? "none" : ""; d.style.transform = `rotate(${a}deg)`; } }
function vlvElige(i, foco){
  const n = GRUPOS.length, paso = 360 / n; i = ((i % n) + n) % n; VLV.i = i;
  const meta = -i * paso; vlvGira(VLV.a + ((((meta - VLV.a) % 360) + 540) % 360 - 180));   // por el camino más corto
  sessionStorage.setItem("arcanum.vlv", i);
  document.querySelectorAll("#vlvT button").forEach((b, j) => { const on = j === i; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; if (on && foco) b.focus(); });
  document.querySelectorAll("#idxB [data-vg]").forEach(g => { g.hidden = +g.dataset.vg !== i; });
}
const _initIdxV = initIdx;
initIdx = function(){
  _initIdxV();
  VLV.i = Math.min(+sessionStorage.getItem("arcanum.vlv") || 0, GRUPOS.length - 1);
  $("#idxB").insertAdjacentHTML("beforebegin", `<div class="vlv" id="vlv">${vlvSVG()}</div><div class="sr-vlv" id="vlvT" role="tablist" aria-label="Grupos de secciones">${GRUPOS.map((g, i) => `<button role="tab" data-vi="${i}" style="--p:${VLV_PIG[i % 8][0]}">${esc(g[0])}</button>`).join("")}</div>`);
  const v = VLV.svg = $("#vlv"), t = $("#vlvT");
  t.addEventListener("click", e => { const b = e.target.closest("button"); if (b) vlvElige(+b.dataset.vi); });
  t.addEventListener("keydown", e => { const d = {ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1}[e.key]; if (d){ e.preventDefault(); e.stopPropagation(); vlvElige(VLV.i + d, true); } });
  // girar con el dedo o el ratón
  const ang = e => { const r = v.querySelector("svg").getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  let g0 = null, a0 = 0, mov = 0;
  v.addEventListener("pointerdown", e => { g0 = ang(e); a0 = VLV.a; mov = 0; v.setPointerCapture(e.pointerId); });
  v.addEventListener("pointermove", e => { if (g0 == null) return; const d = ((ang(e) - g0) % 360 + 540) % 360 - 180; g0 += d; a0 += d; mov += Math.abs(d); vlvGira(a0, true); });
  const suelta = e => {
    if (g0 == null) return; g0 = null; const paso = 360 / GRUPOS.length;
    if (mov < 3){ const s = document.elementFromPoint(e.clientX, e.clientY)?.closest?.("[data-vi]"); if (s) vlvElige(+s.dataset.vi); else vlvElige(VLV.i); }
    else vlvElige(Math.round(-a0 / paso));
  };
  v.addEventListener("pointerup", suelta); v.addEventListener("pointercancel", suelta);
  v.addEventListener("wheel", e => { e.preventDefault(); if (Math.abs(e.deltaY) < 8 || performance.now() - (VLV.t || 0) < 220) return; VLV.t = performance.now(); vlvElige(VLV.i + Math.sign(e.deltaY)); }, {passive:false});
};
const _renderIdxV = renderIdx;
renderIdx = function(){
  _renderIdxV();
  const q = !!IDXQ.trim(); $("#idx").classList.toggle("busca-ix", q);
  if (q) return;
  const nombres = GRUPOS.map(g => g[0]);
  document.querySelectorAll("#idxB > .ix-g").forEach(g => {
    if (g.classList.contains("ix-top")) return;
    const i = nombres.indexOf(g.querySelector("h3")?.textContent.trim());
    if (i < 0) g.hidden = true; else { g.dataset.vg = i; g.style.setProperty("--p", VLV_PIG[i % 8][0]); }
  });
  vlvElige(VLV.i);
};
