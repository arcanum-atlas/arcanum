/* ARCANUM · el ocultismo en la cultura: personas influyentes con su grado de implicación,
   línea del tiempo, filtros, tarjetas de memoria, preguntas e itinerario. Se carga después de aprender.js. */
"use strict";

const IMPL = {
  pr:["Practicante", "Practicó rituales, adivinación, alquimia o sesiones espiritistas.", "#d9b25c"],
  mi:["Miembro", "Perteneció a una orden, logia o sociedad esotérica.", "#8f7bd8"],
  es:["Estudioso", "Estudió o investigó estas ideas, con mayor o menor convicción.", "#4fb5c9"],
  in:["Inspiración", "Tomó sus símbolos e ideas para su obra, sin práctica conocida.", "#4fb59a"],
  co:["Consultante", "Consultó a astrólogos, videntes o médiums.", "#d48ab0"],
  me:["Mecenas", "Protegió y financió a quienes practicaban estas artes.", "#d9805f"]
};
const AMBITOS = ["Política", "Ciencia", "Literatura", "Arte", "Música", "Cine", "Religión"];
const INF = {amb:"", imp:"", q:"", orden:"crono"};
const impTag = p => p.imp && IMPL[p.imp] ? `<span class="imp" style="--c:${IMPL[p.imp][2]}">${IMPL[p.imp][0]}</span>` : "";
function lineaSVG(ps){
  const y0 = 1450, y1 = 2030, W = 600, R = 22, x = y => 46 + (y - y0) / (y1 - y0) * (W - 56);
  const cols = {Política:"#d9483c", Ciencia:"#4fb5c9", Literatura:"#d9b25c", Arte:"#4fb59a", Música:"#8f7bd8", Cine:"#d48ab0", Religión:"#9a9384"};
  const fil = AMBITOS.map(a => ps.filter(p => p.inf === a && p.y0 != null));
  let h = "";
  for (let s = 1500; s <= 2000; s += 100) h += `<line x1="${x(s)}" y1="4" x2="${x(s)}" y2="${8 + AMBITOS.length * R}" class="ln-g"/><text x="${x(s)}" y="${26 + AMBITOS.length * R}" class="ln-t">${s}</text>`;
  fil.forEach((arr, i) => {
    const y = 14 + i * R;
    h += `<text x="0" y="${y + 5}" class="ln-a">${AMBITOS[i].slice(0, 3).toUpperCase()}</text>`;
    arr.forEach(p => { const a = Math.max(y0, p.y0), b = Math.min(y1, p.y1 ?? 2026);
      h += `<line x1="${x(a)}" y1="${y}" x2="${x(b)}" y2="${y}" stroke="${cols[p.inf]}" class="ln-p" data-id="${p.id}"><title>${esc(p.n)} (${esc(p.a)})</title></line>`; });
  });
  return `<svg viewBox="0 0 ${W} ${32 + AMBITOS.length * R}" class="ln-svg" role="img" aria-label="Línea del tiempo de las personas influyentes">${h}</svg>`;
}
RENDER.influyentes = function(){
  const all = D.per.filter(p => p.inf), q = norm(INF.q);
  const ps = all.filter(p => (!INF.amb || p.inf === INF.amb) && (!INF.imp || p.imp === INF.imp) && (!q || norm(p.n + " " + p.rol + " " + p.res + " " + p.obras.join(" ")).includes(q)));
  const cnt = k => all.filter(p => p.inf === k).length, cntI = k => all.filter(p => p.imp === k && (!INF.amb || p.inf === INF.amb)).length;
  const ord = INF.orden === "crono" ? (a, b) => (a.y0 ?? 0) - (b.y0 ?? 0) : (a, b) => a.n.localeCompare(b.n, "es");
  const grupos = INF.amb ? [INF.amb] : AMBITOS;
  $("#panelB").innerHTML = `<p class="hint">${all.length} personas célebres de la política, la ciencia, la literatura, el arte, la música y el cine que practicaron, estudiaron o se inspiraron en el esoterismo. La etiqueta de cada una indica hasta dónde llegó su implicación, según las fuentes: no es lo mismo pertenecer a una orden que citar a Crowley en una canción.</p>
    <div class="pad2">${lineaSVG(all)}</div>
    <div class="chips"><button class="${!INF.amb ? "on" : ""}" data-amb="">Todos · ${all.length}</button>${AMBITOS.filter(cnt).map(a => `<button class="${INF.amb === a ? "on" : ""}" data-amb="${a}">${a} · ${cnt(a)}</button>`).join("")}</div>
    <div class="chips imp-f">${Object.entries(IMPL).filter(([k]) => cntI(k)).map(([k, [n, d, c]]) => `<button class="${INF.imp === k ? "on" : ""}" data-imp="${k}" title="${esc(d)}"><i style="background:${c}"></i>${n} · ${cntI(k)}</button>`).join("")}</div>
    <div class="fld rsel"><input id="infQ" type="search" placeholder="Busca un nombre, una obra o una idea…" value="${esc(INF.q)}"><button class="btn" id="infO">${INF.orden === "crono" ? "CRONOLÓGICO" : "A–Z"}</button></div>
    ${INF.imp ? `<p class="fnote pad2">${esc(IMPL[INF.imp][0])}: ${esc(IMPL[INF.imp][1])}</p>` : ""}
    <div id="infL">${grupos.map(a => { const xs = ps.filter(p => p.inf === a).sort(ord); return xs.length ? `<div class="grp"><span>${a.toUpperCase()} · ${xs.length}</span></div>` + xs.map(p =>
      `<button class="item" data-id="${p.id}"><span class="av">${avatar(p)}</span><span class="tx"><b>${esc(p.n)}</b><span>${esc(p.a)} · ${esc(p.rol)}</span></span>${impTag(p)}</button>`).join("") : ""; }).join("") || '<p class="hint">Nadie coincide con estos filtros.</p>'}</div>
    <div class="ds-acts tir-acts"><button class="btn" data-sec="itinerarios">ITINERARIO: EL OCULTISMO EN LA CULTURA</button><button class="btn" data-mem="cultura">TARJETAS DE MEMORIA</button><button class="btn" data-ia="¿Qué artistas, escritores y científicos famosos se interesaron por el ocultismo y hasta dónde llegó su implicación?">PREGUNTAR A LA IA</button></div>`;
  const B = $("#panelB");
  $("#infQ").oninput = e => { INF.q = e.target.value; const p = e.target.selectionStart; RENDER.influyentes(); const i = $("#infQ"); i.focus(); i.setSelectionRange(p, p); };
  $("#infO").onclick = () => { INF.orden = INF.orden === "crono" ? "az" : "crono"; RENDER.influyentes(); };
  B.onclick = e => {
    const b = e.target.closest("[data-amb],[data-imp],[data-id],[data-sec],[data-mem],[data-ia]"); if (!b) return;
    if (b.dataset.amb !== undefined){ INF.amb = b.dataset.amb; INF.imp = ""; RENDER.influyentes(); return; }
    if (b.dataset.imp){ INF.imp = INF.imp === b.dataset.imp ? "" : b.dataset.imp; RENDER.influyentes(); return; }
    if (b.dataset.sec){ ITA = "cultura"; togglePanel("itinerarios", true); return; }
    if (b.dataset.mem){ memSesion("cultura"); togglePanel("memoria", true); return; }
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    open("p", b.dataset.id, true);
  };
};
DESC.influyentes = "Gobernantes, científicos, escritores, artistas, músicos y cineastas atraídos por lo oculto";

// la ficha de cada figura explica su grado de implicación
const _dsPersona = dsPersona;
dsPersona = function(id, B){
  _dsPersona(id, B);
  const p = IDX.p[id]; if (!p?.imp || !IMPL[p.imp]) return;
  const [n, d, c] = IMPL[p.imp];
  const semb = [...B.querySelectorAll(".ds-sec")].find(s => /SEMBLANZA/.test(s.querySelector("h4")?.textContent || ""));
  const otros = D.per.filter(x => x.inf && x.inf === p.inf && x.id !== id).sort(() => Math.random() - .5).slice(0, 4);
  semb?.insertAdjacentHTML("beforebegin", `<div class="ds-sec"><h4>SU RELACIÓN CON LO OCULTO</h4><p><span class="imp" style="--c:${c}">${n}</span> ${esc(d)}</p></div>`);
  if (otros.length) B.querySelector(".ds-acts")?.insertAdjacentHTML("beforebegin", `<div class="ds-sec"><h4>OTRAS FIGURAS DE ${esc(p.inf.toUpperCase())}</h4>${otros.map(o => `<button class="link" data-go="p:${o.id}"><span class="k" style="background:${IMPL[o.imp]?.[2] || "var(--au)"}"></span><b>${esc(o.n)}</b><i>${esc(o.rol)}</i></button>`).join("")}</div>`);
};

// tarjetas de memoria: el ocultismo en la cultura
MAZOS.cultura = ["El ocultismo en la cultura", "Quién fue cada figura célebre y qué relación tuvo con lo oculto",
  () => D.per.filter(p => p.inf).map(p => ({k:p.id, f:`<p class="mf-big">${esc(p.n)}</p><p class="mf-q">¿A qué se dedicó y qué relación tuvo con lo oculto?</p>`,
    b:`<b>${esc(p.rol)}</b><p>${esc(p.a)} · ${esc(p.inf)}${p.imp ? " · " + IMPL[p.imp][0].toLowerCase() : ""}</p><p class="mf-x">${esc(s1(p.res))}</p>`, go:"p:" + p.id}))];

// preguntas nuevas para «Pon a prueba tu saber»
QGEN.push(
  () => { const p = pick(D.per.filter(p => p.inf)); return {q:`¿En qué ámbito destacó ${p.n}?`, a:p.inf, o:AMBITOS, go:"p:" + p.id, ex:s1(p.res)}; },
  () => { const p = pick(D.per.filter(p => p.inf && p.obras.length)); const o = p.obras[0].replace(/\s*\(.*\)$/, ""); return {q:`¿Con qué figura se asocia «${o}»?`, a:p.n, o:D.per.filter(x => x.inf && x.inf === p.inf).map(x => x.n), go:"p:" + p.id, ex:s1(p.res)}; }
);
QCAT.splice(2, 0, ["cul", "Cultura", [QGEN.length - 2, QGEN.length - 1]]);
EN.Cultura = "Culture";

// itinerario
ITIN.push(["cultura", "El ocultismo en la cultura", "De Rodolfo II a Bowie: quién se acercó a lo oculto y cómo", [
  ["Explora las personas influyentes", "sec:influyentes"], ["La corte mágica de Rodolfo II", "p:rodolfo2"], ["Kepler, astrónomo y astrólogo", "p:kepler"],
  ["Victor Hugo y las mesas giratorias", "p:hugo"], ["Yeats y la Golden Dawn", "p:yeats"], ["Kandinsky y la pintura espiritual", "p:kandinsky"],
  ["Satie, compositor de los rosacruces", "p:satie"], ["Holst y Los planetas", "p:holst"], ["Borges, la cábala y el Aleph", "p:borges"],
  ["Fellini y los sueños", "p:fellini"], ["Bowie y la cábala", "p:bowie"], ["Memoriza las figuras de la cultura", "mem:cultura"]]]);

// sugerencias de la IA
SUGER.splice(1, 0, "¿Qué artistas y escritores famosos practicaron el ocultismo?");
