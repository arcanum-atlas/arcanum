/* ARCANUM · novena ampliación: consulta de tarot virtual guiada.
   Pregunta, tirada, barajado, corte, elección de cartas, revelado sobre el tapete y lectura.
   Se carga después de ilustra.js. */
"use strict";

// posiciones: [nombre, qué significa, x, y (en unidades de carta), girada]
const CT_TIR = {
  una:{n:"Una carta", d:"Una respuesta breve, un tema para el día.", p:[["La carta", "El centro de la cuestión, lo que conviene mirar ahora.", 0, 0]]},
  tres:{n:"Pasado, presente y futuro", d:"Una línea de tiempo sencilla.", p:[["Pasado", "Lo que ha llevado hasta aquí.", 0, 0], ["Presente", "Lo que ocurre ahora.", 1.15, 0], ["Futuro", "Hacia dónde tiende la situación si nada cambia.", 2.3, 0]]},
  decision:{n:"Situación, obstáculo y consejo", d:"Para una decisión o un problema concreto.", p:[["Situación", "Cómo está la cuestión.", 0, 0], ["Obstáculo", "Lo que frena o complica.", 1.15, 0], ["Consejo", "La actitud que la tirada sugiere.", 2.3, 0]]},
  cruz:{n:"Cruz de cinco", d:"Una visión más completa en cinco posiciones.", p:[["Tú ahora", "La situación presente.", 1.15, 1.05], ["Lo que te frena", "El obstáculo o la tensión.", 0, 1.05], ["Lo que te favorece", "Los apoyos y recursos.", 2.3, 1.05], ["La raíz", "El origen de la cuestión.", 1.15, 2.1], ["Hacia dónde va", "El desarrollo posible.", 1.15, 0]]},
  celta:{n:"Cruz Celta", d:"La tirada clásica de diez cartas que difundió A. E. Waite en 1910.", p:[
    ["La situación", "El centro de la cuestión.", 1.15, 1.05], ["Lo que la cruza", "La fuerza que se opone o complica.", 1.15, 1.05, true], ["La raíz", "El fundamento inconsciente o lejano.", 1.15, 2.1],
    ["El pasado reciente", "Lo que se está alejando.", 0, 1.05], ["Lo que corona", "La meta o lo mejor posible.", 1.15, 0], ["El futuro próximo", "Lo que se acerca.", 2.3, 1.05],
    ["Tú mismo", "Tu actitud ante la cuestión.", 3.75, 3.15], ["El entorno", "Las personas y circunstancias que te rodean.", 3.75, 2.1], ["Esperanzas y temores", "Lo que deseas o temes.", 3.75, 1.05], ["El desenlace", "La resolución posible.", 3.75, 0]]}
};
const CT_TEMA = {general:["Lectura general", "d"], amor:["Amor y relaciones", "am"], trabajo:["Trabajo y proyectos", "tr"], personal:["Crecimiento personal", "c"]};
const PALO_TEMA = {bastos:"la energía, los proyectos y la voluntad", copas:"las emociones y los vínculos", espadas:"los pensamientos, las decisiones y los conflictos", oros:"el trabajo, el cuerpo y los recursos materiales"};
const CT = {paso:"pregunta", q:"", tema:"general", tir:"tres", inv:true, mazo:[], corte:null, elegidas:[], abiertas:new Set()};
const ctMazo = () => [...D.tar.map(a => a.id), ...D.men.cartas.map(m => m.id)];
const ctCarta = id => IDX.a[id] || IDX.n[id];
const DORSO = '<svg viewBox="0 0 40 64" aria-hidden="true"><rect x="3" y="3" width="34" height="58" rx="1"/><circle cx="20" cy="32" r="9"/><path d="M20 19l11 19H9z"/><path d="M20 45L9 26h22z"/></svg>';
function ctFrente(id, inv, w = 360){
  const c = ctCarta(id), src = CARTA_IL.on && rwsImg(id, w);
  return src ? `<img src="${src}" alt="${esc(c.n)}${inv ? ", invertida" : ""}" decoding="async">` : `<span class="tcard">${IDX.a[id] ? tcard(c) : mcard(c)}</span>`;
}
function ctLectura(){
  const T = CT_TIR[CT.tir], campo = CT_TEMA[CT.tema][1];
  const cs = CT.elegidas.map((e, i) => ({...e, c:ctCarta(e.id), s:D.sig[e.id], pos:T.p[i]}));
  const mayores = cs.filter(x => IDX.a[x.id]).length, inv = cs.filter(x => x.inv).length, palos = {}, nums = {}, corte = cs.filter(x => IDX.n[x.id]?.num > 10).length;
  cs.forEach(x => { const m = IDX.n[x.id]; if (m){ palos[m.p] = (palos[m.p] || 0) + 1; if (m.num <= 10) nums[m.num] = (nums[m.num] || 0) + 1; } });
  const sint = [];
  if (cs.length > 1){
    if (mayores / cs.length >= .5) sint.push("Predominan los arcanos mayores: la tirada habla de un momento de fondo, de grandes temas vitales más que de asuntos pasajeros.");
    else if (!mayores && cs.length >= 3) sint.push("No aparece ningún arcano mayor: la cuestión se juega en lo cotidiano y está en tus manos.");
    const top = Object.entries(palos).sort((a, b) => b[1] - a[1])[0];
    if (top && top[1] >= 2 && top[1] > (Object.values(palos).sort((a, b) => b - a)[1] || 0)) sint.push(`Domina el palo de ${D.men.palos[top[0]].n}: el centro de la tirada está en ${PALO_TEMA[top[0]]}.`);
    if (corte >= 2) sint.push("Aparecen varias figuras de la corte: personas o actitudes concretas tienen un papel importante.");
    Object.entries(nums).filter(([, n]) => n >= 2).forEach(([k]) => sint.push(`Se repite el número ${k}: ${NUM_SIG[+k].charAt(0).toLowerCase() + NUM_SIG[+k].slice(1)}.`));
    if (inv && inv >= cs.length / 2) sint.push("Muchas cartas salen invertidas: energías bloqueadas, retrasadas o que piden mirarse hacia dentro.");
  }
  const consejo = cs.find(x => /Consejo|Tú mismo|Tú ahora|La carta/.test(x.pos[0])) || cs[cs.length - 1];
  return {cs, sint, consejo, campo};
}
function ctTexto(L){
  return [CT.q ? `Tu pregunta: ${CT.q}.` : "", ...L.cs.map(x => `${x.pos[0]}: ${x.c.n}${x.inv ? ", invertida" : ""}. ${x.inv ? x.s.i : x.s[L.campo] || x.s.d}`), ...L.sint, `Consejo: ${L.consejo.s.c}`].filter(Boolean);
}
function renderConsulta(){
  const B = $("#panelB"), T = CT_TIR[CT.tir], n = T.p.length;
  let h = "";
  if (CT.paso === "pregunta"){
    h = `<p class="hm-lead">Una consulta guiada, paso a paso, con las 78 cartas del tarot. Tómate un momento, formula tu pregunta y deja que las cartas te ofrezcan imágenes para pensar.</p>
      <div class="ct-paso"><label class="lb" for="ctQ">1 · Tu pregunta (opcional, se queda en este dispositivo)</label>
        <textarea id="ctQ" rows="2" maxlength="200" placeholder="Por ejemplo: ¿qué necesito entender sobre mi trabajo?">${esc(CT.q)}</textarea></div>
      <div class="ct-paso"><span class="lb">2 · El tema</span><div class="chips">${Object.entries(CT_TEMA).map(([k, [nm]]) => `<button class="${CT.tema === k ? "on" : ""}" data-tema="${k}">${nm}</button>`).join("")}</div></div>
      <div class="ct-paso"><span class="lb">3 · La tirada</span><div class="ct-tirs">${Object.entries(CT_TIR).map(([k, t]) => `<button class="${CT.tir === k ? "on" : ""}" data-tir="${k}"><b>${esc(t.n)}</b><i>${t.p.length} ${t.p.length === 1 ? "carta" : "cartas"} · ${esc(t.d)}</i></button>`).join("")}</div></div>
      <div class="chips"><button class="${CT.inv ? "on" : ""}" data-inv="1">Permitir cartas invertidas</button></div>
      <div class="hm-f"><button class="btn pri" data-ir="barajar">Barajar las cartas</button></div>
      <p class="fnote">El tarot no predice el futuro: la investigación no ha encontrado ninguna capacidad adivinatoria. Úsalo como un espejo simbólico para reflexionar. Si atraviesas un momento difícil, habla con alguien de confianza o con un profesional.</p>`;
  } else if (CT.paso === "barajar"){
    h = `<p class="hm-lead">${CT.q ? `«${esc(CT.q)}»` : "Piensa en tu pregunta"} mientras barajas. Toca el mazo para barajar todas las veces que quieras.</p>
      <div class="ct-mesa"><button class="ct-mazo" data-baraja="1" aria-label="Barajar">${Array.from({length:6}, (_, i) => `<span class="tir-back" style="--i:${i}">${DORSO}</span>`).join("")}</button><p class="fnote ct-cnt">${CT.mazo.length ? `Barajado ${CT.barajes} ${CT.barajes === 1 ? "vez" : "veces"}` : "Sin barajar"}</p></div>
      <div class="hm-f"><button class="btn" data-ir="pregunta">← Volver</button><button class="btn pri" data-ir="cortar"${CT.mazo.length ? "" : " disabled"}>Cortar la baraja →</button></div>`;
  } else if (CT.paso === "cortar"){
    h = `<p class="hm-lead">Con la mano izquierda, dice la tradición. Elige uno de los tres montones: se pondrá encima.</p>
      <div class="ct-cortes">${[0, 1, 2].map(i => `<button class="ct-mon" data-corte="${i}" aria-label="Montón ${i + 1}">${Array.from({length:4}, (_, k) => `<span class="tir-back" style="--i:${k}">${DORSO}</span>`).join("")}<b>${["Primero", "Segundo", "Tercero"][i]}</b></button>`).join("")}</div>
      <div class="hm-f"><button class="btn" data-ir="barajar">← Volver a barajar</button></div>`;
  } else if (CT.paso === "elegir"){
    h = `<p class="hm-lead">Elige ${n === 1 ? "una carta" : n + " cartas"} de la baraja extendida, sin pensarlo demasiado. ${CT.elegidas.length ? `Llevas ${CT.elegidas.length} de ${n}.` : ""}</p>
      <div class="ct-abanico">${CT.mazo.map((id, i) => `<button class="tir-back${CT.elegidas.some(e => e.i === i) ? " fuera" : ""}" data-pick="${i}" style="--r:${((i % 13) - 6) * 1.2}deg" aria-label="Carta ${i + 1}"${CT.elegidas.some(e => e.i === i) ? " disabled" : ""}>${DORSO}</button>`).join("")}</div>
      <div class="hm-f"><button class="btn" data-ir="cortar">← Volver</button>${CT.elegidas.length === n ? `<button class="btn pri" data-ir="tapete">Colocarlas sobre el tapete →</button>` : ""}</div>`;
  } else if (CT.paso === "tapete" || CT.paso === "lectura"){
    const L = ctLectura(), todas = CT.abiertas.size === n;
    const maxX = Math.max(...T.p.map(p => p[2])) + 1, maxY = Math.max(...T.p.map(p => p[3])) + 1;
    h = `<div class="ct-cab"><span>${esc(T.n)} · ${esc(CT_TEMA[CT.tema][0])}</span>${CT.q ? `<b>«${esc(CT.q)}»</b>` : ""}</div>
      <div class="ct-tap-w"><div class="ct-tapete" style="--cols:${maxX};--rows:${maxY}">${T.p.map((p, i) => { const e = CT.elegidas[i], ab = CT.abiertas.has(i);
        return `<button class="ct-c${ab ? " rev" : ""}${p[4] ? " cruz" : ""}" style="--x:${p[2]};--y:${p[3]}" data-flip="${i}" aria-label="${esc(p[0])}${ab ? ": " + esc(ctCarta(e.id).n) : ", toca para destapar"}"><span class="ct-in${e.inv ? " inv" : ""}"><span class="tir-back">${DORSO}</span><span class="tir-front${CARTA_IL.on ? " il" : ""}">${ctFrente(e.id, e.inv)}</span></span><i class="ct-pn">${i + 1}</i></button>`; }).join("")}</div></div>
      ${todas ? "" : `<p class="fnote" style="text-align:center">Toca cada carta para destaparla, en el orden que quieras.</p><div class="hm-f" style="justify-content:center"><button class="btn" data-todas="1">Destaparlas todas</button></div>`}
      <ol class="ct-lect">${L.cs.map((x, i) => CT.abiertas.has(i) ? `<li><span class="ct-n">${i + 1}</span><div><span class="lb">${esc(x.pos[0].toUpperCase())}</span><b>${esc(x.c.n)}${x.inv ? " · invertida" : ""}</b><p class="ct-pos">${esc(x.pos[1])}</p><p>${esc(x.inv ? x.s.i : (x.s[L.campo] || x.s.d))}</p><button class="cl" data-go="${IDX.a[x.id] ? "a" : "n"}:${x.id}">Ficha de la carta →</button></div></li>` : "").join("")}</ol>
      ${todas ? `<div class="ct-sint"><h3>La lectura en conjunto</h3>${L.sint.length ? L.sint.map(s => `<p>${esc(s)}</p>`).join("") : ""}<p class="ct-cons"><span class="lb">EL CONSEJO DE LA TIRADA</span>${esc(L.consejo.s.c)} <i>(${esc(L.consejo.c.n)})</i></p></div>
        <div class="hm-f"><button class="btn pri" data-oir="1">${narrando() ? "Detener" : "Escuchar la lectura"}</button><button class="btn" data-guarda="1"${CT.guardada ? " disabled" : ""}>${CT.guardada ? "✓ En el diario" : "Guardar en el diario"}</button><button class="btn" data-ia="1">Profundizar con la IA</button><button class="btn" data-nueva="1">Nueva consulta</button></div>
        <p class="fnote">Las cartas ofrecen imágenes para pensar, no respuestas sobre el futuro. Tú decides qué te sugieren.</p>` : ""}`;
  }
  B.innerHTML = `<div class="hm ct">${CT.paso === "pregunta" ? `<header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><rect x="9" y="8" width="18" height="30" rx="1.5" transform="rotate(-8 18 23)"/><rect x="21" y="10" width="18" height="30" rx="1.5" transform="rotate(8 30 25)"/><circle cx="30" cy="25" r="4"/></svg><div><h2>Consulta de tarot</h2><p>Una tirada guiada con las 78 cartas, de la pregunta a la lectura</p></div></header>` : ""}
    <ol class="ct-pasos" aria-label="Pasos">${["Pregunta", "Barajar", "Cortar", "Elegir", "Lectura"].map((s, i) => `<li class="${["pregunta", "barajar", "cortar", "elegir", "tapete"].indexOf(CT.paso === "lectura" ? "tapete" : CT.paso) >= i ? "on" : ""}">${s}</li>`).join("")}</ol>${h}</div>`;
  B.onclick = e => {
    const b = e.target.closest("[data-tema],[data-tir],[data-inv],[data-ir],[data-baraja],[data-corte],[data-pick],[data-flip],[data-todas],[data-oir],[data-guarda],[data-ia],[data-nueva],[data-go]"); if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.tema){ CT.tema = d.tema; return renderConsulta(); }
    if (d.tir){ CT.tir = d.tir; return renderConsulta(); }
    if (d.inv){ CT.inv = !CT.inv; return renderConsulta(); }
    if (d.ir){ if (d.ir === "barajar" && CT.paso === "pregunta"){ CT.mazo = []; CT.barajes = 0; } if (d.ir === "tapete"){ CT.abiertas = new Set(); CT.guardada = false; } CT.paso = d.ir; renderConsulta(); B.scrollTop = 0; return; }
    if (d.baraja){ CT.mazo = shuf(CT.mazo.length ? CT.mazo : ctMazo()); CT.barajes = (CT.barajes || 0) + 1; const m = B.querySelector(".ct-mazo"); m.classList.remove("anim"); void m.offsetWidth; m.classList.add("anim"); B.querySelector(".ct-cnt").textContent = `Barajado ${CT.barajes} ${CT.barajes === 1 ? "vez" : "veces"}`; B.querySelector('[data-ir="cortar"]').disabled = false; return; }
    if (d.corte){ const k = Math.floor(CT.mazo.length / 3), c = +d.corte; const mon = [CT.mazo.slice(0, k), CT.mazo.slice(k, 2 * k), CT.mazo.slice(2 * k)]; CT.mazo = [...mon[c], ...mon.filter((_, i) => i !== c).flat()]; CT.elegidas = []; CT.paso = "elegir"; renderConsulta(); B.scrollTop = 0; return; }
    if (d.pick){ if (CT.elegidas.length >= n) return; const i = +d.pick; CT.elegidas.push({i, id:CT.mazo[i], inv:CT.inv && rnd(3) === 0}); b.classList.add("fuera"); b.disabled = true; if (CT.elegidas.length === n){ renderConsulta(); B.querySelector('[data-ir="tapete"]')?.scrollIntoView({block:"center", behavior:"smooth"}); } else B.querySelector(".hm-lead").textContent = `Elige ${n === 1 ? "una carta" : n + " cartas"} de la baraja extendida, sin pensarlo demasiado. Llevas ${CT.elegidas.length} de ${n}.`; return; }
    if (d.flip !== undefined){ const i = +d.flip; if (CT.abiertas.has(i)){ const id = CT.elegidas[i].id; open(IDX.a[id] ? "a" : "n", id); return; } CT.abiertas.add(i); b.classList.add("rev"); setTimeout(() => { renderConsulta(); if (CT.abiertas.size === n){ progReg("consulta"); $(".ct-sint")?.scrollIntoView({block:"nearest", behavior:"smooth"}); } }, 520); return; }
    if (d.todas){ T.p.forEach((_, i) => CT.abiertas.add(i)); progReg("consulta"); return renderConsulta(); }
    if (d.oir){ narrando() ? narrar(null) : narrar(ctTexto(ctLectura()), () => renderConsulta()); return renderConsulta(); }
    if (d.guarda){ DIA.unshift({ts:Date.now(), t:T.n + (CT.q ? " · " + CT.q : ""), cards:CT.elegidas.map((e, i) => ({id:e.id, pos:T.p[i][0], inv:e.inv})), note:CT.q ? "Pregunta: " + CT.q : ""}); diaSave(); CT.guardada = true; toast("Consulta guardada en el diario"); return renderConsulta(); }
    if (d.ia){ const L = ctLectura(); iaPreguntar(`He hecho una consulta de tarot (${T.n}, tema: ${CT_TEMA[CT.tema][0].toLowerCase()})${CT.q ? ` sobre esta pregunta: «${CT.q}»` : ""}. Han salido: ${L.cs.map(x => `${x.pos[0]}: ${x.c.n}${x.inv ? " (invertida)" : ""}`).join("; ")}. Ayúdame a leerla de forma simbólica y reflexiva, carta por carta y en conjunto, sin presentarla como una predicción.`); return; }
    if (d.nueva){ narrar(null); Object.assign(CT, {paso:"pregunta", mazo:[], elegidas:[], abiertas:new Set(), guardada:false}); return renderConsulta(); }
    if (d.go){ const [k, id] = d.go.split(":"); open(k, id); }
  };
  const q = $("#ctQ"); if (q) q.oninput = e => { CT.q = e.target.value.trim(); };
}

/* ═══════════════ INTEGRACIÓN ═══════════════ */
SECC.push(["consulta", PREF.lang === "en" ? "TAROT READING" : "CONSULTA DE TAROT"]);
Object.assign(EN, {"CONSULTA DE TAROT":"TAROT READING", "Barajar las cartas":"Shuffle the cards", "Cortar la baraja →":"Cut the deck →", "La lectura en conjunto":"The reading as a whole", "Nueva consulta":"New reading"});
DESC.consulta = "Una tirada guiada: pregunta, barajado, corte, elección de cartas y lectura completa";
EN_DESC.consulta = "A guided reading: question, shuffle, cut, choose your cards and a full interpretation";
ICON.consulta = '<rect x="4" y="5" width="9" height="15" rx="1" transform="rotate(-8 8.5 12.5)"/><rect x="11" y="4" width="9" height="15" rx="1" transform="rotate(8 15.5 11.5)"/><circle cx="15.5" cy="11.5" r="2"/>';
RENDER.consulta = renderConsulta;
ANCHO.add("consulta");
(() => { const g = GRUPOS.find(g => g[1].includes("tirada")); if (g) g[1].unshift("consulta"); })();
// acceso desde la tirada rápida
const _renderTirada6 = renderTirada;
renderTirada = function(){ _renderTirada6(); const h = $("#panelB .hint"); if (h && !$("#panelB [data-cons]")){ h.insertAdjacentHTML("afterend", `<button class="item pq-cta" data-cons="1"><span class="tx"><b>Consulta guiada completa</b><span>Con tu pregunta, barajado, corte, elección de cartas, Cruz Celta y lectura en conjunto</span></span></button>`); $("#panelB [data-cons]").addEventListener("click", e => { e.stopPropagation(); togglePanel("consulta", true); }); } };
RENDER.tirada = renderTirada;
const _insignias6 = insignias;
insignias = function(){ const ins = _insignias6(); ins.push(["Consultante", "Completa una consulta de tarot", (PROG.usos.consulta || 0) > 0, "✧"]); return ins; };
ITIN.find(x => x[0] === "tarot")?.[3].splice(5, 0, ["Haz una consulta guiada", "sec:consulta"]);
SUGER.splice(1, 0, "¿Cómo se lee la Cruz Celta?");
