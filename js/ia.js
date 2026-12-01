/* ARCANUM · cuarta ampliación: significado de las cartas, psicomagia, IA conversacional
   (Ollama, Perplexica o en el navegador), clases de investigación, instalación y coherencia.
   Se carga después de mas.js. */
"use strict";

/* ═══════════════ INSTALACIÓN COMO APP ═══════════════ */
let INST = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); INST = e; instUI(); });
window.addEventListener("appinstalled", () => { INST = null; localStorage.setItem("arcanum.inst", "ok"); toast("ARCANUM se ha instalado"); $("#instBar")?.remove(); instUI(); });
const esApp = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const esIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const esAndroid = () => /Android/.test(navigator.userAgent);
async function instalar(){
  if (INST){ INST.prompt(); const r = await INST.userChoice; if (r.outcome === "accepted") INST = null; instUI(); return; }
  togglePanel("instalar", true);
}
function instUI(){
  if (S.panel === "instalar") renderInstalar();
  const b = $("#hudInst"); if (b) b.hidden = esApp() || localStorage.getItem("arcanum.inst") === "ok" && !INST;
  if (INST && !matchMedia("(pointer: coarse)").matches) setTimeout(instBar, 1500);
}
function renderInstalar(){
  const ok = esApp(), ios = esIOS(), and = esAndroid(), pc = !ios && !and && !matchMedia("(pointer: coarse)").matches;
  const mac = /Macintosh/.test(navigator.userAgent), firefox = /Firefox\//.test(navigator.userAgent), safari = /Safari\//.test(navigator.userAgent) && !/Chrome|Chromium|Edg\//.test(navigator.userAgent);
  const bloquePC = `<div class="grp"><span>EN EL ORDENADOR</span></div>
    <div class="pad2 inst">
      <div class="inst-p"><b>Windows, macOS, Linux o ChromeOS con Chrome o Edge</b><ol><li>Abre <code>${SITIO_CORTO}</code>.</li><li>Pulsa <b>Instalar ARCANUM</b> en esta sección o en la cabecera, o el icono de instalar <span class="ios-sh" aria-hidden="true">⊕</span> a la derecha de la barra de direcciones.</li><li>Confirma. ARCANUM se abre en su propia ventana y queda en el menú Inicio, el escritorio o el Dock, y en Windows puedes anclarla a la barra de tareas.</li></ol></div>
      <div class="inst-p"><b>Mac con Safari 17 o posterior</b><ol><li>Abre la página en Safari.</li><li>Menú <b>Archivo</b> → <b>Añadir al Dock</b>.</li></ol></div>
      <div class="inst-p"><b>Firefox</b><p>Firefox para ordenador no instala aplicaciones web: abre ARCANUM en Chrome o Edge para instalarla.</p></div>
      <p class="hint">Para desinstalarla: en la ventana de la app, menú <b>⋮</b> → <b>Desinstalar ARCANUM</b>; en el Mac, quítala del Dock y de la carpeta Aplicaciones.</p>
    </div>`;
  const avisoPC = pc && !ok && !INST ? `<p class="hint inst-av">${firefox ? "Estás en Firefox, que no instala aplicaciones web en el ordenador: abre esta página en Chrome o Edge." : safari && mac ? "En Safari: menú Archivo → Añadir al Dock." : "Si no ves el botón de instalar, mira el icono a la derecha de la barra de direcciones o el menú del navegador. Si ya la instalaste, ábrela desde el menú Inicio o el escritorio."}</p>` : "";
  $("#panelB").innerHTML = `<p class="hint">ARCANUM es una aplicación web: se instala desde el navegador, ocupa muy poco (unos 3 MB), se abre a pantalla completa con su propio icono y funciona sin conexión con todo lo que ya hayas visitado. No pasa por ninguna tienda de aplicaciones.</p>
    ${ok ? `<div class="nat-hero"><span class="lb">ESTADO</span><h3>✓ Ya la estás usando como app</h3><p>Se actualiza sola cada vez que la abres con conexión.</p></div>` :
      INST ? `<div class="ds-acts tir-acts"><button class="btn pri" id="instGo">INSTALAR ARCANUM</button></div>` : avisoPC}
    ${pc ? bloquePC : ""}
    <div class="grp"><span>${ios ? "EN TU IPHONE O IPAD" : and ? "EN TU ANDROID" : "EN EL TELÉFONO"}</span></div>
    <div class="pad2 inst">
      ${!ios ? `<div class="inst-p"><b>Android (Chrome, Edge, Samsung Internet)</b><ol><li>Abre <code>${SITIO_CORTO}</code>.</li><li>Toca el botón <b>Instalar ARCANUM</b> de esta sección o, si no aparece, el menú <b>⋮</b> → <b>Instalar aplicación</b> (o «Añadir a pantalla de inicio»).</li><li>Confirma. El icono aparecerá junto a tus otras apps.</li></ol></div>` : ""}
      <div class="inst-p"><b>iPhone y iPad (Safari)</b><ol><li>Abre la página en <b>Safari</b> (en iOS 16.4 o posterior también sirven Chrome y Edge).</li><li>Toca el botón <b>Compartir</b> <span class="ios-sh" aria-hidden="true">⬆︎</span>.</li><li>Elige <b>Añadir a pantalla de inicio</b> y luego <b>Añadir</b>.</li></ol></div>
    </div>
    ${pc || ios || and ? "" : bloquePC}
    <div class="grp"><span>QUÉ FUNCIONA SIN CONEXIÓN</span></div>
    <p class="hint">El atlas, las fichas, el tarot, las tiradas, la astrología, el I Ching, las runas, los textos y tus notas. Necesitan internet la búsqueda en la web, los resúmenes en vivo de Wikipedia, las imágenes de los mazos y la IA (salvo el modelo descargado en el navegador).</p>
    <div class="grp"><span>ACCESOS DIRECTOS</span></div>
    <p class="hint">Si mantienes pulsado el icono de la app en Android, o haces clic derecho en él en el ordenador, aparecen accesos directos a la IA, la tirada, el cielo de hoy y el significado de las cartas.</p>`;
  $("#instGo") && ($("#instGo").onclick = instalar);
}
function instBar(){
  if (esApp() || !localStorage.getItem("arcanum.bienv") || $("#instBar")) return;
  if (!matchMedia("(pointer: coarse)").matches && !INST) return;   // en el ordenador, solo si el navegador puede instalarla
  const t = +localStorage.getItem("arcanum.instNo") || 0; if (Date.now() - t < 14 * 864e5) return;
  document.body.insertAdjacentHTML("beforeend", `<div class="inst-bar" id="instBar" role="dialog" aria-label="Instalar ARCANUM"><img src="icons/icon-192.png" alt=""><span><b>Instala ARCANUM</b><i>A pantalla completa y sin conexión</i></span><button class="btn pri" id="instB">INSTALAR</button><button class="x" id="instX" aria-label="Ahora no">✕</button></div>`);
  $("#instB").onclick = () => { $("#instBar")?.remove(); instalar(); };
  $("#instX").onclick = () => { localStorage.setItem("arcanum.instNo", Date.now()); $("#instBar")?.remove(); };
}

/* ═══════════════ SIGNIFICADO DE LAS CARTAS ═══════════════ */
const SIGF = {f:"", q:"", inv:false};
const NUM_SIG = ["", "El comienzo, la semilla, la energía pura del palo", "La dualidad, el encuentro o la elección", "El primer fruto, la expansión, el grupo", "La estabilidad, la estructura, a veces el estancamiento", "La crisis, el conflicto o la prueba", "La armonía recuperada, el intercambio", "La evaluación, la estrategia, el esfuerzo interior", "El movimiento, el poder, la maestría", "La culminación del palo, en su forma más intensa", "El final del ciclo y el paso al siguiente"];
const cartaDeId = id => IDX.a[id] || IDX.n[id];
function sigHTML(id, full = true){
  const s = D.sig?.[id]; if (!s) return "";
  return `<div class="sg-k">${s.k.split(", ").map(k => `<span>${esc(k)}</span>`).join("")}</div>
    <dl class="sg-d"><dt>Al derecho</dt><dd>${esc(s.d)}</dd><dt>Invertida</dt><dd>${esc(s.i)}</dd>${full ? `<dt>En el amor</dt><dd>${esc(s.am)}</dd><dt>En el trabajo</dt><dd>${esc(s.tr)}</dd><dt>Consejo</dt><dd>${esc(s.c)}</dd>` : ""}</dl>`;
}
function renderSignificados(){
  const cs = [...D.tar.map(a => ({id:a.id, n:a.n, p:"mayores", h:a.r})), ...D.men.cartas.map(m => ({id:m.id, n:m.n, p:m.p, h:m.num === 1 ? "As" : m.num <= 10 ? m.r : m.r}))];
  const q = norm(SIGF.q), list = cs.filter(c => (!SIGF.f || c.p === SIGF.f) && (!q || norm(c.n + " " + (D.sig[c.id]?.k || "") + " " + (D.sig[c.id]?.d || "")).includes(q)));
  const hoy = (() => { const d = hoyISO(), s = [...d].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7); return cs[s % cs.length]; })();
  $("#panelB").innerHTML = `<p class="hint">El significado de los 78 arcanos tal como se leen hoy, en la tradición que va de la Golden Dawn a Waite y sus herederos. Son lecturas simbólicas, no predicciones: el mismo naipe se interpreta distinto según la pregunta y el resto de la tirada.</p>
    <button class="item sg-hoy" data-sg="${hoy.id}"><span class="av bk">✦</span><span class="tx"><b>Carta del día: ${esc(hoy.n)}</b><span>${esc(D.sig[hoy.id].d)}</span></span></button>
    <div class="chips">${[["", "Todas"], ["mayores", "Arcanos mayores"], ["bastos", "Bastos"], ["copas", "Copas"], ["espadas", "Espadas"], ["oros", "Oros"]].map(([k, n]) => `<button class="${SIGF.f === k ? "on" : ""}" data-sf="${k}">${n}</button>`).join("")}</div>
    <div class="fld"><input id="sgQ" type="search" placeholder="Busca una carta o una idea: amor, cambio, dinero…" value="${esc(SIGF.q)}"></div>
    <div id="sgL">${list.map(c => `<details class="sg-c" data-id="${c.id}"><summary><span class="sg-h">${esc(c.h)}</span><b>${esc(c.n)}</b><i>${esc(D.sig[c.id].k)}</i></summary>${sigHTML(c.id)}<button class="cl" data-go="${IDX.a[c.id] ? "a" : "n"}:${c.id}">Ficha completa, iconografía e historia →</button></details>`).join("") || '<p class="hint">Ninguna carta coincide.</p>'}</div>
    <div class="grp"><span>CÓMO SE LEEN</span></div>
    <div class="pad2 sg-how">
      <p><b>Arcanos mayores.</b> Veintidós cartas que hablan de grandes temas o etapas: se suele leer que, cuando dominan una tirada, la situación es importante o de fondo.</p>
      <p><b>Los palos.</b> Cada uno es un elemento y un ámbito: <b>Bastos</b>, fuego, la voluntad y los proyectos; <b>Copas</b>, agua, las emociones; <b>Espadas</b>, aire, la mente y el conflicto; <b>Oros</b>, tierra, el cuerpo, el trabajo y el dinero.</p>
      <p><b>Los números.</b> ${NUM_SIG.slice(1).map((t, i) => `<span class="sg-n"><b>${i + 1}</b> ${esc(t)}</span>`).join("")}</p>
      <p><b>Las figuras.</b> La Sota es el aprendiz o el mensaje; el Caballero, la acción y el movimiento; la Reina, el dominio interior del palo; el Rey, su dominio exterior. A menudo se leen como personas o actitudes.</p>
      <p><b>Las invertidas.</b> Son una costumbre moderna (Etteilla las sistematizó en el siglo XVIII); muchos lectores no las usan. Suelen leerse como la energía de la carta bloqueada, retrasada, interiorizada o en exceso.</p>
      <p><b>Dos escuelas.</b> La cartomancia busca predecir. La lectura simbólica, de Jung a la <button class="cl" data-sec="psicomagia">tarología de Jodorowsky</button>, usa las cartas como un espejo para pensar. La investigación no respalda ningún poder predictivo.</p>
    </div>
    <div class="ds-acts tir-acts"><button class="btn pri" data-sec="tirada">HACER UNA TIRADA</button><button class="btn" data-sec="mazos">VER LOS MAZOS</button><button class="btn" data-ia="Explícame cómo se combinan los significados de las cartas en una tirada de tres cartas, con un ejemplo.">PREGUNTAR A LA IA</button></div>`;
  const B = $("#panelB");
  $("#sgQ").oninput = e => { SIGF.q = e.target.value; const p = e.target.selectionStart; renderSignificados(); const i = $("#sgQ"); i.focus(); i.setSelectionRange(p, p); };
  B.onclick = e => {
    const b = e.target.closest("[data-sf],[data-go],[data-sec],[data-sg],[data-ia]"); if (!b) return;
    if (b.dataset.sf !== undefined){ SIGF.f = b.dataset.sf; renderSignificados(); return; }
    if (b.dataset.sg){ const d = B.querySelector(`details[data-id="${b.dataset.sg}"]`); if (!d){ SIGF.f = ""; SIGF.q = ""; renderSignificados(); } const d2 = $(`#sgL details[data-id="${b.dataset.sg}"]`); d2.open = true; d2.scrollIntoView({block:"start", behavior:"smooth"}); return; }
    if (b.dataset.sec){ togglePanel(b.dataset.sec, true); return; }
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    const [k, id] = b.dataset.go.split(":"); open(k, id);
  };
}
// el significado detallado en las fichas de cada carta
const _dsTarot = dsTarot;
dsTarot = function(id, B){ _dsTarot(id, B); sigEnFicha(id, B); };
const _dsMenor = dsMenor;
dsMenor = function(id, B){ _dsMenor(id, B); sigEnFicha(id, B); };
function sigEnFicha(id, B){
  if (!D.sig?.[id]) return;
  const secs = [...B.querySelectorAll(".ds-sec")], viejo = secs.filter(x => /^(SIGNIFICADO|INVERTIDA)$/.test(x.querySelector("h4")?.textContent.trim()));
  const h = `<div class="ds-sec"><h4>SIGNIFICADO</h4>${sigHTML(id)}</div>`;
  if (viejo.length){ viejo[0].insertAdjacentHTML("beforebegin", h); viejo.forEach(x => x.remove()); }
  else secs[0] ? secs[0].insertAdjacentHTML("beforebegin", h) : B.insertAdjacentHTML("beforeend", h);
}
// en la tirada, el significado de la carta según su orientación
const _renderTirada4 = renderTirada;
renderTirada = function(){
  _renderTirada4();
  if (!D.sig) return;
  document.querySelectorAll("#panelB .tir-c").forEach(el => {
    const c = TIR.cards[+el.dataset.ci], s = c && D.sig[c.id], p = el.querySelector(".tir-t p");
    if (!s || !p) return;
    p.innerHTML = `${esc(c.inv ? s.i : s.d)} <span class="tir-c2">Consejo: ${esc(s.c)}</span>`;
  });
  const acts = $("#panelB .tir-acts");
  if (acts && TIR.open.size === TIR.cards.length && !$("#tirIA")) acts.insertAdjacentHTML("beforeend", `<button class="btn" id="tirIA">INTERPRETAR CON LA IA</button>`);
  $("#tirIA") && ($("#tirIA").onclick = e => { e.stopPropagation(); const t = TIR.cards.map(c => `${c.pos}: ${cartaDeId(c.id)?.n}${c.inv ? " (invertida)" : ""}`).join("; "); iaPreguntar(`He hecho una tirada «${TIRADAS[TIR.t].n}» y han salido: ${t}. Ayúdame a leerla de forma simbólica, carta por carta y en conjunto.`); });
};

/* ═══════════════ PSICOMAGIA ═══════════════ */
function renderPsicomagia(){
  $("#panelB").innerHTML = `<div class="psm">
    <p class="hint">Describir una práctica no implica avalarla. La psicomagia no tiene validación clínica y no sustituye la atención psicológica ni médica.</p>
    <span class="lb">ALEJANDRO JODOROWSKY · DESDE LOS AÑOS SETENTA</span>
    <h2>Psicomagia</h2>
    <p class="psm-lead">Jodorowsky llamó así a una práctica de <b>actos simbólicos</b> diseñados a medida para cada persona. Su idea central: el inconsciente no entiende bien los razonamientos, pero sí los actos y las imágenes, y acepta el símbolo como si fuera real. En vez de hablar del problema, se le responde con un gesto.</p>
    <div class="grp"><span>DE DÓNDE VIENE</span></div>
    <ul class="psm-l">
      <li><b>El teatro pánico.</b> En 1962 fundó en París el Movimiento Pánico con Fernando Arrabal y Roland Topor: «efímeros», acciones teatrales irrepetibles que buscaban sacudir al espectador.</li>
      <li><b>El surrealismo.</b> El «acto poético», un gesto real e insólito hecho en la calle, heredado de la vanguardia.</li>
      <li><b>Pachita.</b> En México conoció a la curandera Bárbara Guerrero, «Pachita», famosa por sus «operaciones» rituales. Jodorowsky dijo haber aprendido de ella que el cuerpo responde a un teatro sagrado, aunque sea un engaño.</li>
      <li><b>El tarot.</b> Con Philippe Camoin restauró en 1997 el tarot de Marsella y propuso la <b>tarología</b>: el tarot como lenguaje para conocerse, no para adivinar.</li>
      <li><b>La familia.</b> Muchos actos trabajan con el árbol genealógico. Lo desarrolló como <b>metagenealogía</b>, cercana a la psicogenealogía de Anne Ancelin Schützenberger.</li>
    </ul>
    <div class="grp"><span>ANATOMÍA DE UN ACTO</span></div>
    <div class="psm-steps">
      ${[["1", "La consulta", "Se escucha el problema, a menudo con una lectura de tarot o del árbol familiar."], ["2", "La metáfora", "Se busca la imagen que lo resume: una carga, una deuda, un vínculo que ata."], ["3", "La prescripción", "Un acto concreto con un objeto, un lugar, una acción y, a veces, otra persona."], ["4", "El acto real", "Debe hacerse de verdad, en el mundo físico, y llevarse hasta el final. Imaginarlo no basta."], ["5", "La carta", "La persona escribe contando lo que hizo y lo que sintió: así se cierra el proceso."]].map(([n, t, d]) => `<div><b>${n}</b><span><i>${t}</i>${d}</span></div>`).join("")}
    </div>
    <p class="hint">Estructura de los actos, a modo ilustrativo y sin valor de prescripción: <b>despedirse</b> (escribir a alguien que ya no está y enterrar la carta con una planta); <b>soltar una carga</b> (llevar durante días un peso que simboliza un problema y dejarlo en un lugar elegido); <b>reparar un vínculo</b> (devolver simbólicamente algo que se heredó y no se quería).</p>
    <div class="grp"><span>OBRAS</span></div>
    <ul class="psm-l">
      <li><i>Psicomagia</i> (1995), entrevistas con Gilles Farcet sobre el origen y los casos.</li>
      <li><i>La danza de la realidad</i> (2001), su autobiografía, y la película del mismo título (2013).</li>
      <li><i>Manual de psicomagia</i> (2009), consejos para casos concretos.</li>
      <li><i>Metagenealogía</i> (2011), con Marianne Costa, sobre el árbol genealógico.</li>
      <li><i>Psicomagia, un arte para sanar</i> (2019), documental en el que filma algunos actos.</li>
    </ul>
    <div class="grp"><span>LO QUE DICE LA CRÍTICA</span></div>
    <p class="psm-p">No hay ensayos clínicos que la avalen; el propio Jodorowsky la presenta como «un arte para sanar», no como una ciencia. Sus defensores la comparan con prácticas sí estudiadas que también usan la acción simbólica: el <b>psicodrama</b> de Jacob L. Moreno, las terapias narrativas o los ritos de paso que describió la antropología (Arnold van Gennep, Victor Turner). Sus críticos señalan que algunos actos propuestos en sus libros son invasivos o polémicos, sobre todo los que implican a familiares, y advierten del riesgo de que sustituya un tratamiento necesario.</p>
    <div class="ds-acts tir-acts" style="padding:10px 0">
      <button class="btn pri" data-go="p:jodorowsky">FICHA DE JODOROWSKY</button>
      <button class="btn" data-sec="significados">EL SIGNIFICADO DE LAS CARTAS</button>
      <button class="btn" data-ia="¿En qué se parece y en qué se diferencia la psicomagia de Jodorowsky del psicodrama de Moreno y de los rituales tradicionales?">PREGUNTAR A LA IA</button>
    </div></div>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-go],[data-sec],[data-ia]"); if (!b) return;
    if (b.dataset.sec){ togglePanel(b.dataset.sec, true); return; }
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    const [k, id] = b.dataset.go.split(":"); open(k, id, true);
  };
  if (typeof glLink === "function") glLink($("#panelB .psm"));
}

/* ═══════════════ IA: CONVERSAR SOBRE EL TEMA ═══════════════ */
const IA = Object.assign({motor:"ollama", ollama:"http://localhost:11434", perplexica:"http://localhost:8787/perplexica", modelo:"", pensar:true, atlas:true, aj:false, tutor:null},
  JSON.parse(localStorage.getItem("arcanum.ia") || "{}"));
const iaSave = () => { const {tutor, ...r} = IA; localStorage.setItem("arcanum.ia", JSON.stringify(r)); };
const CHAT = JSON.parse(localStorage.getItem("arcanum.chat") || "[]");
const chatSave = () => localStorage.setItem("arcanum.chat", JSON.stringify(CHAT.slice(-40)));
const IAX = {busy:false, ctrl:null, modelos:[], estado:"", wl:null, wlId:"", wlProg:""};
const MOTORES = {ollama:["Ollama", "Modelo abierto en tu ordenador (DeepSeek-R1, Qwen 3)"], perplexica:["Perplexica", "Investiga en la web y cita las fuentes"], navegador:["En el navegador", "Qwen 3 descargado en este dispositivo, sin servidor"]};
const STOP = new Set("para como cual cuales quien quienes donde cuando sobre entre desde hasta porque pero sino tambien esto esta este estos estas eso esos esas aquel tiene tienen tenia hacer hace dime explicame cuentame saber sabemos puedes podrias quiero queria fueron fue era eran sido ser estar segun cosa cosas tema forma manera algo alguien todo todos toda todas mucho muchos mas menos muy otro otra otros otras".split(" "));
const SISTEMA = `Eres el asistente de investigación de ARCANUM, un atlas sobre la historia del esoterismo occidental (hermetismo, cábala, alquimia, astrología, tarot, magia, teosofía, Thelema, psicomagia y sus figuras).
Responde siempre en español, con claridad, rigor y un tono cercano.
Distingue siempre tres planos: lo que está documentado históricamente, lo que es leyenda o atribución tardía, y lo que es la creencia de una tradición. Describir una creencia no implica afirmarla.
Si no sabes algo o no hay fuentes fiables, dilo. No inventes fechas, citas ni títulos.
No des consejos médicos, psicológicos, legales ni financieros; si la pregunta toca la salud, recomienda acudir a un profesional.
Cuando te paso fichas del atlas, úsalas y cítalas con su código entre corchetes, por ejemplo [p:crowley] o [x:esmeralda]. Usa solo los códigos que te paso.
Sé conciso: unas 250 palabras como máximo, salvo que te pidan más. Usa listas o negritas solo cuando ayuden.`;
function ctxDe(k, id){
  const o = k === "gl" ? (D.glo || []).find(g => g.t === id) : IDX[k]?.[id]; if (!o) return "";
  if (k === "gl") return `[gl] ${o.t}: ${o.d}`;
  const sg = (k === "a" || k === "n") && D.sig?.[id] ? ` Significado: ${D.sig[id].d} Invertida: ${D.sig[id].i}` : "";
  const t = [o.n || o.k, o.a, o.rol, o.f, o.au, o.pais, o.era, o.res || o.sig || o.d || o.inf, o.cree ? "Creencias: " + o.cree.join("; ") : "", o.obras ? "Obras: " + o.obras.join("; ") : "", o.hist].filter(Boolean).join(". ");
  return `[${k}:${id}] ${t.replace(/\.\.+/g, ".").slice(0, 650)}${sg}`;
}
function iaContexto(q){
  const sc = new Map(), add = (o, w) => { if (!o || o.k === "sec") return; const key = o.k + ":" + o.id; sc.set(key, {o, s:(sc.get(key)?.s || 0) + w}); };
  const words = [...new Set(norm(q).split(/[^a-z0-9ñ]+/).filter(w => w.length > 3 && !STOP.has(w)))];
  try { findItems(q).slice(0, 4).forEach(o => add(o, 4)); } catch {}
  words.forEach(w => { try { findItems(w).slice(0, 5).forEach((o, i) => add(o, 2 - i * .2)); } catch {} });
  for (let i = 0; i < words.length - 1; i++){ try { findItems(words[i] + " " + words[i + 1]).slice(0, 3).forEach(o => add(o, 3)); } catch {} }
  (D.glo || []).forEach(g => { if (words.some(w => g.v.some(v => norm(v) === w))) add({k:"gl", id:g.t}, 2.5); });
  const top = [...sc.values()].sort((a, b) => b.s - a.s).slice(0, IA.motor === "navegador" ? 3 : 7);
  return {refs:top.map(x => x.o.k + ":" + x.o.id), txt:top.map(x => ctxDe(x.o.k, x.o.id)).filter(Boolean).join("\n")};
}
function mdIA(t){
  let h = esc(t.trim());
  h = h.replace(/^### (.*)$/gm, "<h5>$1</h5>").replace(/^## (.*)$/gm, "<h5>$1</h5>").replace(/^# (.*)$/gm, "<h5>$1</h5>");
  h = h.replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>").replace(/`([^`\n]+)`/g, "<code>$1</code>");
  h = h.replace(/\[(p|l|s|t|a|x|o|n|f|c|z|gl):([\w-]+)\]/g, (m, k, id) => { if (k === "gl") return ""; const o = IDX[k]?.[id]; return o ? `<button class="ia-ref" data-go="${k}:${id}">${esc(o.n || o.k || id)}</button>` : ""; });
  h = h.replace(/\[(\d{1,2})\]/g, '<sup class="ia-sup">$1</sup>');
  const lines = h.split("\n"), out = []; let list = null;
  for (const l of lines){
    const m = l.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (m){ const tag = /^\s*\d/.test(l) ? "ol" : "ul"; if (!list){ list = tag; out.push(`<${tag}>`); } out.push(`<li>${m[1]}</li>`); continue; }
    if (list){ out.push(`</${list}>`); list = null; }
    if (!l.trim()) out.push(""); else if (/^<h5>/.test(l)) out.push(l); else out.push(`<p>${l}</p>`);
  }
  if (list) out.push(`</${list}>`);
  return out.join("").replace(/<\/p><p>/g, "</p><p>");
}
function partirThink(t){
  const m = t.match(/^\s*<think>([\s\S]*?)(<\/think>|$)([\s\S]*)$/);
  return m ? {th:m[1], tx:m[3], abierto:!m[2]} : {th:"", tx:t, abierto:false};
}
function burbuja(m, i){
  if (m.r === "user") return `<div class="ia-m u"><p>${esc(m.t)}</p></div>`;
  const th = m.th || "", vivo = IAX.busy && i === CHAT.length - 1;
  return `<div class="ia-m a${m.err ? " err" : ""}">
    ${th ? `<details class="ia-th"${vivo && !m.t ? " open" : ""}><summary>${vivo && !m.t ? "Razonando…" : "Ver el razonamiento"}</summary><div>${esc(th).replace(/\n/g, "<br>")}</div></details>` : ""}
    <div class="ia-tx">${m.t ? mdIA(m.t) : vivo ? '<span class="spin"></span>' : ""}</div>
    ${m.src?.length ? `<div class="ia-src"><span class="lb">FUENTES</span>${m.src.map((s, j) => `<a href="${esc(s.u)}" target="_blank" rel="noopener"><sup>${j + 1}</sup>${esc(s.t || s.u)}</a>`).join("")}</div>` : ""}
    ${m.refs?.length && !vivo ? `<div class="ia-src"><span class="lb">FICHAS CONSULTADAS</span>${m.refs.map(r => { const [k, id] = r.split(":"); const o = k === "gl" ? null : IDX[k]?.[id]; return o ? `<button class="ia-ref" data-go="${k}:${id}">${esc(o.n || o.k)}</button>` : ""; }).join("")}</div>` : ""}
    ${m.mot && !vivo ? `<span class="ia-mot">${esc(m.mot)}</span>` : ""}</div>`;
}
const SUGER = ["¿Quién fue John Dee y qué es leyenda en su historia?", "¿Qué es la psicomagia y de dónde viene?", "¿En qué se diferencia la cábala judía de la cábala hermética?", "¿Qué dice la investigación sobre el origen del tarot?", "¿Por qué se atribuyó a Hermes Trismegisto el Corpus Hermeticum?", "Explícame la Golden Dawn en cinco puntos"];
function renderIA(){
  const M = MOTORES[IA.motor], T = IA.tutor && CLASES.find(c => c.id === IA.tutor);
  $("#panelB").innerHTML = `<div class="ia">
    <div class="chips ia-mo">${Object.entries(MOTORES).map(([k, [n]]) => `<button class="${IA.motor === k ? "on" : ""}" data-mo="${k}">${n}</button>`).join("")}<button class="${IA.aj ? "on" : ""}" data-aj="1" aria-label="Ajustes de la IA">⚙ Ajustes</button></div>
    <p class="ia-st" id="iaSt"><i class="dot ${IAX.estado}"></i>${esc(IAX.estTxt || M[1])}</p>
    ${IA.aj ? iaAjustes() : ""}
    ${T ? `<div class="ia-tutor"><span class="lb">MODO TUTOR</span><b>${esc(T.n)}</b><button class="cl" data-tutoff="1">salir del modo tutor</button></div>` : ""}
    <div class="ia-log" id="iaLog">${CHAT.length ? CHAT.map(burbuja).join("") : `<div class="ia-vacio"><p>Pregunta lo que quieras sobre la historia del esoterismo, sus figuras, sus textos y sus prácticas. La IA consulta antes las fichas del atlas y las cita.</p><div class="ia-sug">${SUGER.map(s => `<button data-sug="${esc(s)}">${esc(s)}</button>`).join("")}</div><p class="fnote">Los modelos de lenguaje se equivocan: comprueba los datos en las fichas y las fuentes. Con Ollama y el modo en el navegador, tus preguntas no salen de tus dispositivos.</p></div>`}</div>
    <div class="ia-in"><textarea id="iaQ" rows="2" placeholder="Escribe tu pregunta…" aria-label="Pregunta para la IA"></textarea><button class="btn pri" id="iaGo">${IAX.busy ? "DETENER" : "ENVIAR"}</button></div>
    <div class="ia-ft"><button class="cl" data-nuevo="1">Nueva conversación</button>${CHAT.length ? `<button class="cl" data-exp="1">Exportar (Markdown)</button>` : ""}<button class="cl" data-sec="clases">Clases de investigación</button><button class="cl" data-guia="1">Cómo instalar la IA local</button></div></div>`;
  const q = $("#iaQ");
  if (IAX.pref){ q.value = IAX.pref; IAX.pref = null; }
  q.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey){ e.preventDefault(); iaEnviar(); } };
  $("#iaGo").onclick = () => IAX.busy ? iaParar() : iaEnviar();
  $("#iaLog").scrollTop = 1e6;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-mo],[data-aj],[data-sug],[data-go],[data-nuevo],[data-exp],[data-sec],[data-guia],[data-tutoff],[data-test],[data-wl]"); if (!b) return;
    if (b.dataset.mo){ IA.motor = b.dataset.mo; IAX.estado = ""; IAX.estTxt = ""; IAX.modelos = []; iaSave(); renderIA(); iaComprobar(); return; }
    if (b.dataset.aj){ IA.aj = !IA.aj; iaSave(); renderIA(); if (IA.aj) iaComprobar(); return; }
    if (b.dataset.sug){ $("#iaQ").value = b.dataset.sug; iaEnviar(); return; }
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id, true); return; }
    if (b.dataset.nuevo){ if (IAX.busy) iaParar(); CHAT.length = 0; chatSave(); renderIA(); return; }
    if (b.dataset.exp){ descargar(new Blob(["# Conversación con la IA · ARCANUM\n\n" + CHAT.map(m => (m.r === "user" ? "**Pregunta:** " : "**Respuesta:** ") + m.t + (m.src?.length ? "\n\nFuentes:\n" + m.src.map(s => "- " + s.u).join("\n") : "")).join("\n\n")], {type:"text/markdown"}), "conversacion-arcanum.md"); return; }
    if (b.dataset.sec){ togglePanel(b.dataset.sec, true); return; }
    if (b.dataset.guia){ window.open(SITIO.repo + "/blob/main/ia/LEEME.md", "_blank", "noopener"); return; }
    if (b.dataset.tutoff){ IA.tutor = null; renderIA(); return; }
    if (b.dataset.test){ iaComprobar(true); return; }
    if (b.dataset.wl){ wlCargar().catch(() => {}); return; }
  };
  $("#panelB").onchange = e => {
    const t = e.target;
    if (t.id === "iaUrl"){ IA[IA.motor] = t.value.trim().replace(/\/+$/, ""); iaSave(); iaComprobar(true); }
    if (t.id === "iaMod"){ IA.modelo = t.value; iaSave(); renderIA(); }
    if (t.id === "iaPen"){ IA.pensar = t.checked; iaSave(); }
    if (t.id === "iaAt"){ IA.atlas = t.checked; iaSave(); }
  };
}
function iaAjustes(){
  const m = IA.motor;
  if (m === "navegador") return `<div class="ia-aj"><p>Descarga una vez un modelo Qwen 3 pequeño (alrededor de 1 GB) y lo ejecuta con la tarjeta gráfica del dispositivo mediante WebGPU. Funciona sin conexión después. Es mucho más limitado que un modelo de 8 000 millones de parámetros en Ollama.</p>
    <p>${"gpu" in navigator ? "✓ Este navegador tiene WebGPU." : "✗ Este navegador no tiene WebGPU: prueba con Chrome reciente en Android o en el ordenador, o con Safari en iOS 26."}</p>
    <div class="ds-acts" style="padding:4px 0"><button class="btn" data-wl="1">${IAX.wl ? "✓ MODELO CARGADO" : "DESCARGAR Y CARGAR EL MODELO"}</button></div><p class="fnote" id="wlP">${esc(IAX.wlProg)}</p>
    <label class="ia-ck"><input type="checkbox" id="iaAt"${IA.atlas ? " checked" : ""}> Consultar las fichas del atlas antes de responder</label></div>`;
  return `<div class="ia-aj">
    <label class="lb" for="iaUrl">Dirección de ${m === "ollama" ? "Ollama" : "Perplexica"}</label>
    <div class="ia-row"><input id="iaUrl" type="url" value="${esc(IA[m])}" placeholder="${m === "ollama" ? "http://localhost:11434" : "http://localhost:8787/perplexica"}"><button class="btn" data-test="1">PROBAR</button></div>
    <p class="fnote">${m === "ollama" ? "Con Docker y el puente, usa <code>http://localhost:8787/ollama</code>. Con Ollama instalado directamente, <code>http://localhost:11434</code> y la variable <code>OLLAMA_ORIGINS</code>." : "Perplexica necesita el puente de ARCANUM para aceptar peticiones del navegador: <code>http://localhost:8787/perplexica</code>."}</p>
    <label class="lb" for="iaMod">Modelo</label>
    <select id="iaMod" class="fsel">${IAX.modelos.length ? IAX.modelos.map(n => `<option${n === IA.modelo ? " selected" : ""}>${esc(n)}</option>`).join("") : `<option value="${esc(IA.modelo)}">${esc(IA.modelo || "— pulsa Probar para ver los modelos —")}</option>`}</select>
    <p class="fnote">Recomendados: <code>qwen3:8b</code> o <code>deepseek-r1:8b</code> (unos 5 GB); <code>qwen3:14b</code> si tu equipo tiene 16 GB de memoria. Descárgalos con <code>ollama pull qwen3:8b</code>.</p>
    ${m === "ollama" ? `<label class="ia-ck"><input type="checkbox" id="iaPen"${IA.pensar ? " checked" : ""}> Mostrar el razonamiento del modelo (DeepSeek-R1, Qwen 3)</label>` : ""}
    <label class="ia-ck"><input type="checkbox" id="iaAt"${IA.atlas ? " checked" : ""}> Consultar las fichas del atlas antes de responder</label></div>`;
}
function iaEstado(cls, txt){ IAX.estado = cls; IAX.estTxt = txt; const s = $("#iaSt"); if (s) s.innerHTML = `<i class="dot ${cls}"></i>${esc(txt)}`; }
async function iaComprobar(forzar){
  if (IA.motor === "navegador"){ iaEstado("gpu" in navigator ? (IAX.wl ? "ok" : "") : "ko", "gpu" in navigator ? (IAX.wl ? "Modelo cargado: " + IAX.wlId : "Listo para descargar el modelo") : "Sin WebGPU en este navegador"); return; }
  const base = IA[IA.motor]; IAX.estado = "chk";
  try {
    if (IA.motor === "ollama"){
      const r = await fetch(base + "/api/tags", {signal:AbortSignal.timeout(4000)}); if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json(); IAX.modelos = j.models.map(m => m.name).filter(n => !/embed/.test(n));
      const pref = ["qwen3", "deepseek-r1", "qwen2.5", "llama", "gemma", "mistral"];
      if (!IAX.modelos.includes(IA.modelo)) IA.modelo = pref.map(p => IAX.modelos.find(n => n.startsWith(p))).find(Boolean) || IAX.modelos[0] || "";
      iaSave(); if (forzar || IA.aj) renderIA();
      iaEstado(IAX.modelos.length ? "ok" : "ko", IAX.modelos.length ? `Conectado a Ollama · ${IA.modelo}` : "Ollama responde, pero no tiene modelos: ejecuta «ollama pull qwen3:8b»");
    } else {
      const r = await fetch(base + "/api/providers", {signal:AbortSignal.timeout(5000)}); if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json(), ps = j.providers || [];
      IAX.modelos = ps.flatMap(p => (p.chatModels || []).map(m => m.key || m.name));
      if (!IAX.modelos.includes(IA.modelo)) IA.modelo = IAX.modelos[0] || IA.modelo;
      iaSave(); if (forzar || IA.aj) renderIA();
      iaEstado("ok", "Conectado a Perplexica" + (IA.modelo ? " · " + IA.modelo : ""));
    }
  } catch (e){
    iaEstado("ko", `No se pudo conectar con ${MOTORES[IA.motor][0]} en ${base}. ¿Está en marcha y permite este origen? Mira «Cómo instalar la IA local».`);
  }
}
function iaPreguntar(t){ IAX.pref = t; togglePanel("ia", true); setTimeout(() => $("#iaQ")?.focus(), 60); }
function iaParar(){ IAX.ctrl?.abort(); if (IAX.wl) try { IAX.wl.interruptGenerate(); } catch {} }
function iaPintar(){
  const log = $("#iaLog"); if (!log) return;
  const last = log.lastElementChild, m = CHAT[CHAT.length - 1];
  if (last && m) last.outerHTML = burbuja(m, CHAT.length - 1);
  log.scrollTop = 1e6;
}
let iaRAF = 0;
const iaPintarPronto = () => { if (!iaRAF) iaRAF = requestAnimationFrame(() => { iaRAF = 0; iaPintar(); }); };
async function iaEnviar(){
  const q = $("#iaQ")?.value.trim(); if (!q || IAX.busy) return;
  const hist = CHAT.filter(m => !m.err).slice(-8);
  const ctx = IA.atlas ? iaContexto(q) : {refs:[], txt:""};
  const T = IA.tutor && CLASES.find(c => c.id === IA.tutor);
  const sys = SISTEMA + (T ? `\n\nAhora actúas como tutor de la clase «${T.n}» de ARCANUM. Objetivo de la clase: ${T.obj}. Enseña con preguntas socráticas, propone ejercicios cortos, corrige con amabilidad y no des la respuesta entera de golpe.` : "") +
    (ctx.txt ? `\n\nFichas del atlas relacionadas con la pregunta:\n${ctx.txt}` : "");
  CHAT.push({r:"user", t:q}); CHAT.push({r:"assistant", t:"", th:"", refs:ctx.refs, mot:""});
  IAX.busy = true; renderIA(); progReg("ia");
  const m = CHAT[CHAT.length - 1];
  const msgs = [{role:"system", content:sys}, ...hist.map(x => ({role:x.r, content:x.t})), {role:"user", content:q}];
  try {
    if (IA.motor === "ollama") await iaOllama(msgs, m);
    else if (IA.motor === "perplexica") await iaPerplexica(q, hist, m);
    else await iaNavegador(msgs, m);
    const p = partirThink(m.t); if (p.th){ m.th = (m.th || "") + p.th; m.t = p.tx; }
    m.t = m.t.trim(); if (!m.t && !IAX.ctrl?.signal.aborted) m.t = "(El modelo no devolvió texto.)";
  } catch (e){
    if (e.name === "AbortError") m.t = (m.t || "") + "\n\n*(Detenido.)*";
    else { m.err = true; m.t = `No se pudo obtener respuesta: ${e.message}. Revisa los ajustes o la guía de instalación.`; }
  }
  IAX.busy = false; IAX.ctrl = null; chatSave(); renderIA();
}
async function iaOllama(msgs, m){
  if (!IA.modelo) await iaComprobar();
  if (!IA.modelo) throw new Error("no hay ningún modelo elegido");
  m.mot = "Ollama · " + IA.modelo;
  const go = async think => {
    IAX.ctrl = new AbortController();
    const r = await fetch(IA.ollama + "/api/chat", {method:"POST", headers:{"Content-Type":"application/json"}, signal:IAX.ctrl.signal,
      body:JSON.stringify({model:IA.modelo, messages:msgs, stream:true, ...(think ? {think:true} : {}), options:{temperature:.6, num_ctx:8192}})});
    if (!r.ok){ const t = await r.text(); if (think && /think/i.test(t)) return go(false); throw new Error(`Ollama respondió ${r.status}: ${t.slice(0, 120)}`); }
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = "";
    for (;;){
      const {done, value} = await rd.read(); if (done) break;
      buf += dec.decode(value, {stream:true});
      let i; while ((i = buf.indexOf("\n")) >= 0){
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!line) continue;
        const j = JSON.parse(line); if (j.error) throw new Error(j.error);
        if (j.message?.thinking) m.th += j.message.thinking;
        if (j.message?.content){ m.t += j.message.content; const p = partirThink(m.t); if (p.th && !IA.pensar){ /* se oculta al terminar */ } }
        iaPintarPronto();
      }
    }
    if (!IA.pensar) m.th = "";
  };
  await go(IA.pensar);
}
async function iaPerplexica(q, hist, m){
  const base = IA.perplexica; IAX.ctrl = new AbortController();
  const history = hist.map(x => [x.r === "user" ? "human" : "assistant", x.t]);
  const sysI = "Responde en español. Distingue lo documentado de la leyenda y de la creencia. Sé conciso.";
  let body = null;
  try {
    const j = await fetch(base + "/api/providers", {signal:AbortSignal.timeout(5000)}).then(r => r.ok ? r.json() : null), ps = j?.providers || [];
    const cp = ps.find(p => (p.chatModels || []).some(c => (c.key || c.name) === IA.modelo)) || ps.find(p => p.chatModels?.length), ep = ps.find(p => p.embeddingModels?.length);
    if (cp && ep && cp.id){ const cm = cp.chatModels.find(c => (c.key || c.name) === IA.modelo) || cp.chatModels[0];
      body = {chatModel:{providerId:cp.id, key:cm.key || cm.name}, embeddingModel:{providerId:ep.id, key:ep.embeddingModels[0].key || ep.embeddingModels[0].name}, optimizationMode:"balanced", focusMode:"webSearch", sources:["web"], query:q, history, systemInstructions:sysI, stream:false}; }
  } catch {}
  body ||= {chatModel:{provider:"ollama", name:IA.modelo || "qwen3:8b"}, embeddingModel:{provider:"ollama", name:"nomic-embed-text"}, optimizationMode:"balanced", focusMode:"webSearch", query:q, history, systemInstructions:sysI, stream:false};
  m.mot = "Perplexica · búsqueda web" + (IA.modelo ? " · " + IA.modelo : "");
  m.th = "Buscando en la web y leyendo las fuentes…"; iaPintarPronto();
  const r = await fetch(base + "/api/search", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body), signal:IAX.ctrl.signal});
  if (!r.ok) throw new Error(`Perplexica respondió ${r.status}: ${(await r.text()).slice(0, 120)}`);
  const j = await r.json();
  m.th = ""; m.t = j.message || j.answer || "";
  m.src = (j.sources || []).map(s => ({t:s.metadata?.title || s.title, u:s.metadata?.url || s.url})).filter(s => s.u).slice(0, 10);
}
async function wlCargar(){
  if (IAX.wl) return IAX.wl;
  if (!("gpu" in navigator)) throw new Error("este navegador no tiene WebGPU");
  const setP = t => { IAX.wlProg = t; const p = $("#wlP"); if (p) p.textContent = t; iaEstado("", t.slice(0, 90)); };
  setP("Cargando la biblioteca WebLLM…");
  const W = await import("https://esm.run/@mlc-ai/web-llm");
  const ids = W.prebuiltAppConfig.model_list.map(x => x.model_id);
  const id = [/^Qwen3-1\.7B-q4f16_1-MLC$/, /^Qwen3-1\.7B/, /^Qwen3-0\.6B-q4f16_1-MLC$/, /^Qwen3-0\.6B/, /^Qwen2\.5-1\.5B-Instruct-q4f16_1-MLC$/].map(re => ids.find(i => re.test(i))).find(Boolean);
  if (!id) throw new Error("no se encontró un modelo Qwen compatible");
  IAX.wlId = id;
  IAX.wl = await W.CreateMLCEngine(id, {initProgressCallback:p => setP(p.text || "")});
  setP("Modelo listo: " + id); iaEstado("ok", "Modelo cargado en el navegador: " + id);
  return IAX.wl;
}
async function iaNavegador(msgs, m){
  m.mot = "En el navegador";
  const eng = await wlCargar(); m.mot = "En el navegador · " + IAX.wlId;
  IAX.ctrl = new AbortController();
  const it = await eng.chat.completions.create({messages:msgs, stream:true, temperature:.6, max_tokens:900});
  for await (const c of it){
    if (IAX.ctrl.signal.aborted) break;
    m.t += c.choices[0]?.delta?.content || "";
    const p = partirThink(m.t); if (p.th){ m.th = p.th; } iaPintarPronto();
  }
  const p = partirThink(m.t); if (p.th){ m.th = p.th; m.t = p.tx; }
}
// botón «Preguntar a la IA» en cada ficha
const _open4 = open;
open = function(k, id, fly){
  _open4(k, id, fly);
  if (k === "w") return;
  const acts = $("#dsB .ds-acts"), t = $("#dsB h2")?.textContent; if (!acts || !t || acts.querySelector("[data-iaf]")) return;
  acts.insertAdjacentHTML("beforeend", `<button class="btn" data-iaf="1">PREGUNTAR A LA IA</button>`);
  acts.querySelector("[data-iaf]").addEventListener("click", e => { e.stopPropagation(); iaPreguntar(`Sobre ${t}: ¿qué está documentado, qué es leyenda y por qué es importante en la historia del esoterismo?`); });
  if (k === "p" && id === "jodorowsky"){ acts.insertAdjacentHTML("afterbegin", `<button class="btn pri" data-psm="1">LA PSICOMAGIA</button>`); acts.querySelector("[data-psm]").addEventListener("click", e => { e.stopPropagation(); togglePanel("psicomagia", true); }); }
};

/* ═══════════════ CLASES DE INVESTIGACIÓN ═══════════════ */
const CLASES = [
  {id:"fuentes", n:"Fuentes primarias y secundarias", min:10, obj:"distinguir una fuente primaria de una secundaria y saber cuándo usar cada una",
    par:["Una <b>fuente primaria</b> es un documento de la época o del protagonista: un tratado, un diario, una carta, un grimorio, una baraja. Una <b>fuente secundaria</b> es un estudio posterior que la interpreta: una biografía, una monografía académica, un artículo.", "En esoterismo la diferencia importa mucho, porque muchas obras se presentan como antiguas sin serlo, y muchas «historias del ocultismo» del siglo XIX repiten leyendas sin comprobarlas. Las primarias nos dicen qué se creía y cómo se escribía; las secundarias buenas nos dicen si eso es cierto y de dónde viene.", "Regla práctica: para saber qué pensaba alguien, lee su texto; para saber si algo pasó, busca un estudio académico reciente que cite documentos. Desconfía de cualquier afirmación sin cita."],
    ej:[["x:corpus", "Corpus Hermeticum (primaria)"], ["t:yates", "La tesis de Frances Yates (secundaria y su revisión)"], ["sec:biblio", "La bibliografía de ARCANUM"]],
    tarea:"Elige una figura del atlas. En su ficha, separa las fuentes en dos columnas: primarias (escritas por ella o en su época) y secundarias (estudios). ¿Cuál es el estudio más reciente?",
    prompt:"Quiero practicar a distinguir fuentes primarias y secundarias. Ponme tres ejemplos sobre el esoterismo y pregúntame cuáles son primarias."},
  {id:"seudo", n:"Autores falsos y antigüedades inventadas", min:12, obj:"reconocer la seudoepigrafía y la falsa antigüedad, frecuentes en la literatura esotérica",
    par:["La <b>seudoepigrafía</b> es atribuir un texto a un autor famoso que no lo escribió. Era una práctica corriente en la Antigüedad: firmar como Hermes, Salomón o Pitágoras daba autoridad.", "El caso clásico es el Corpus Hermeticum: el Renacimiento lo creyó contemporáneo de Moisés, hasta que en 1614 Isaac Casaubon demostró, por su vocabulario griego, que era de los primeros siglos de nuestra era. El Zóhar, atribuido al rabino Simeón bar Yojai (siglo II), fue compuesto en Castilla a finales del siglo XIII, probablemente por Moisés de León. El Kybalion (1908) se presenta como sabiduría hermética, pero pertenece al Nuevo Pensamiento estadounidense.", "Pistas para detectarlo: anacronismos de lenguaje o de ideas, ausencia de manuscritos anteriores, una «cadena de transmisión» secreta que nadie puede comprobar y la coincidencia del texto con las preocupaciones de la época en que aparece."],
    ej:[["t:prisca", "La prisca theologia"], ["t:zohar", "La autoría del Zóhar"], ["t:kybalion", "El Kybalion"], ["t:tarotegipto", "El tarot «egipcio»"]],
    tarea:"Abre la teoría del tarot egipcio. ¿Quién lanzó la idea, en qué año y qué prueba se usó para refutarla?",
    prompt:"Quiero aprender a detectar textos con autor falso o antigüedad inventada. Hazme preguntas sobre el Corpus Hermeticum y el Zóhar."},
  {id:"leyenda", n:"Cómo evaluar una teoría o una leyenda", min:12, obj:"evaluar una teoría esotérica o histórica con criterios de evidencia",
    par:["Ante una afirmación extraordinaria, pregunta: ¿quién la hizo primero y cuándo?, ¿qué documento la sostiene?, ¿alguien la ha comprobado de forma independiente?, ¿qué explicación más sencilla existe?", "El Priorato de Sion parecía una sociedad secreta milenaria, pero sus «documentos» los depositó en la Biblioteca Nacional de Francia Pierre Plantard en los años sesenta, y él mismo admitió el fraude en 1993. El manuscrito Voynich, en cambio, sigue sin resolver: el pergamino se ha datado por carbono 14 a principios del siglo XV, pero su texto no se ha descifrado.", "ARCANUM marca cada teoría con su estado: consenso académico, debatido, refutado o fraude probado, y sin resolver. Que algo esté «sin resolver» no significa que cualquier explicación valga lo mismo."],
    ej:[["t:priorato", "El Priorato de Sion"], ["t:voynich", "El manuscrito Voynich"], ["l:rennes", "Rennes-le-Château"], ["t:cifrados", "Los manuscritos cifrados de la Golden Dawn"]],
    tarea:"Elige una teoría marcada como «debatida». Escribe en tu cuaderno el mejor argumento a favor, el mejor en contra y qué prueba la resolvería.",
    prompt:"Quiero practicar cómo evaluar una leyenda esotérica. Usa el caso del Priorato de Sion y hazme preguntas paso a paso."},
  {id:"linajes", n:"Rastrear linajes e influencias", min:10, obj:"reconstruir quién influyó en quién y con qué grado de certeza",
    par:["No es lo mismo un <b>maestro</b> (relación personal documentada), una <b>influencia</b> (alguien leyó a otro) o una <b>afinidad</b> (ideas parecidas sin contacto probado). Muchas genealogías esotéricas convierten afinidades en linajes para ganar prestigio.", "La red de ARCANUM distingue estos tipos de vínculo y cada uno lleva una nota. Las órdenes iniciáticas suelen reclamar linajes imposibles de verificar: la Golden Dawn decía descender de una adepta alemana, «Anna Sprengel», cuya existencia nunca se ha probado.", "Método: parte de una figura, busca sus maestros declarados, comprueba si hay cartas o testimonios de la época y anota la fuerza de cada vínculo (documentado, probable, legendario)."],
    ej:[["sec:conexiones", "Conexiones entre figuras"], ["sec:linajes", "Linajes de maestros"], ["p:mathers", "S. L. MacGregor Mathers"]],
    tarea:"En «Conexiones», busca el camino entre Pitágoras y Crowley. Para cada paso, indica si es una relación de maestro, una influencia o una traducción.",
    prompt:"Quiero aprender a distinguir una influencia documentada de un linaje legendario. Pregúntame sobre la Golden Dawn y Anna Sprengel."},
  {id:"archivos", n:"Investigar en archivos digitales", min:10, obj:"encontrar ediciones antiguas y estudios fiables en archivos abiertos y citarlos bien",
    par:["Gran parte de los textos esotéricos anteriores a 1930 son de dominio público y están digitalizados. Los mejores lugares para empezar son <b>Internet Archive</b> (libros escaneados), <b>Gallica</b> (Biblioteca Nacional de Francia), la <b>Wellcome Collection</b> (medicina, alquimia y magia), la <b>Biblioteca Digital Hispánica</b>, <b>e-rara</b> (Suiza) y la <b>Embassy of the Free Mind</b> (la Bibliotheca Philosophica Hermetica de Ámsterdam).", "Para estudios académicos: Google Académico, Dialnet (en español), la revista <i>Aries</i> y la colección del Centro de Historia de la Filosofía Hermética de Ámsterdam. Desconfía de las webs que reproducen textos sin decir de qué edición los toman.", "Al citar, anota autor, título, edición (año, editorial o impresor), página o folio y el enlace estable del archivo. ARCANUM incluye un buscador web que consulta varias de estas fuentes a la vez."],
    ej:[["sec:web", "Búsqueda en la web"], ["sec:biblioteca", "Biblioteca de textos clave"], ["sec:lecturas", "Textos originales"]],
    tarea:"Busca en Internet Archive una edición de «De occulta philosophia» anterior a 1700. Anota el año, el impresor y el enlace en tu cuaderno.",
    prompt:"Quiero aprender a buscar fuentes en archivos digitales. Dame un pequeño reto para encontrar una edición antigua de un grimorio."},
  {id:"academia", n:"Cómo estudia el esoterismo la universidad", min:12, obj:"comprender el enfoque académico del esoterismo occidental y el agnosticismo metodológico",
    par:["Desde los años noventa, el esoterismo occidental es un campo universitario. Antoine Faivre lo definió por seis rasgos: las <b>correspondencias</b> entre todas las partes del universo, la <b>naturaleza viva</b>, la <b>imaginación y las mediaciones</b> (ángeles, símbolos), la experiencia de <b>transmutación</b> y, además, la <b>concordancia</b> entre tradiciones y la <b>transmisión</b> de maestro a discípulo.", "Wouter Hanegraaff propuso estudiarlo con <b>agnosticismo metodológico</b>: el historiador no decide si la magia funciona o si los ángeles existen, sino qué creían las personas, por qué y con qué consecuencias. También mostró que el esoterismo es, en buena parte, el «conocimiento rechazado» por la Ilustración y las Iglesias.", "Este es el criterio de ARCANUM: describir las creencias con precisión, sin afirmarlas ni ridiculizarlas, y separar siempre la historia de la leyenda."],
    ej:[["p:faivre", "Antoine Faivre"], ["p:hanegraaff", "Wouter Hanegraaff"], ["p:yates", "Frances Yates"], ["p:scholem", "Gershom Scholem"]],
    tarea:"Elige una corriente del atlas y comprueba cuáles de los seis rasgos de Faivre aparecen en sus creencias.",
    prompt:"Explícame el agnosticismo metodológico con un ejemplo y luego hazme una pregunta para comprobar que lo entendí."},
  {id:"simbolos", n:"Leer una imagen simbólica", min:10, obj:"analizar un emblema o una carta en tres niveles: lo que se ve, lo que significaba y su contexto",
    par:["Los esoteristas pensaban con imágenes: emblemas alquímicos, cartas del tarot, diagramas cabalísticos. Para leerlos, el historiador del arte Erwin Panofsky propuso tres niveles: la <b>descripción</b> (qué se ve), la <b>iconografía</b> (qué significaban esos elementos en su época) y la <b>interpretación</b> (qué dice la imagen sobre la cultura que la produjo).", "Ejemplo: en el Mago del Rider-Waite se ve un joven ante una mesa con una copa, una espada, un basto y un oro; iconográficamente son los cuatro elementos y el símbolo del infinito; en su contexto, la carta expresa el ideal de la Golden Dawn del mago que domina la naturaleza, muy distinto del prestidigitador de feria del tarot de Marsella.", "Cuidado con las lecturas anacrónicas: un símbolo puede cambiar de sentido entre siglos, como la esvástica o el pentagrama."],
    ej:[["a:mago", "El Mago"], ["sec:mazos", "La misma carta en tres mazos"], ["sec:simbolos", "La sala de símbolos"]],
    tarea:"En «Comparar mazos», elige una carta y describe en tres frases sus tres niveles en el Marsella y en el Rider-Waite.",
    prompt:"Quiero practicar la lectura de una imagen simbólica en tres niveles. Elige un emblema alquímico o una carta y guíame."}
];
let CLA = null;
function renderClases(){
  const B = $("#panelB");
  if (!CLA){
    const hechas = CLASES.filter(c => PROG.usos["clase:" + c.id]).length;
    B.innerHTML = `<p class="hint">Siete clases breves para investigar el esoterismo con método: cómo usar las fuentes, detectar falsificaciones, evaluar leyendas y leer símbolos. Cada una incluye ejemplos del atlas, un ejercicio y la opción de practicar con la IA como tutora.</p>
      <div class="pg-bar" style="margin:4px 13px 2px"><i style="width:${hechas / CLASES.length * 100}%"></i></div><p class="fnote pad2">${hechas} de ${CLASES.length} completadas</p>` +
      CLASES.map((c, i) => `<button class="item cla-i" data-cla="${c.id}"><span class="av bk">${PROG.usos["clase:" + c.id] ? "✓" : i + 1}</span><span class="tx"><b>${esc(c.n)}</b><span>${c.min} min · Objetivo: ${esc(c.obj)}</span></span></button>`).join("");
  } else {
    const c = CLASES.find(x => x.id === CLA), i = CLASES.indexOf(c), hecha = !!PROG.usos["clase:" + c.id];
    B.innerHTML = `<div class="lec cla"><button class="btn" data-cla="">← TODAS LAS CLASES</button>
      <span class="lb">CLASE ${i + 1} DE ${CLASES.length} · ${c.min} MINUTOS</span><h2>${esc(c.n)}</h2><p class="lec-au">Objetivo: ${esc(c.obj)}.</p>
      ${c.par.map(p => `<p class="cla-p">${p}</p>`).join("")}
      <div class="grp"><span>EN EL ATLAS</span></div>
      <div class="pad0">${c.ej.map(([go, t]) => `<button class="link" data-go="${go}"><span class="k" style="background:var(--au)"></span><b>${esc(t)}</b><i>abrir →</i></button>`).join("")}</div>
      <div class="cla-tarea"><span class="lb">EJERCICIO</span><p>${esc(c.tarea)}</p></div>
      <div class="ds-acts tir-acts" style="padding:8px 0"><button class="btn pri" data-tut="${c.id}">PRACTICAR CON LA IA</button><button class="btn${hecha ? " saved" : ""}" data-hecha="${c.id}">${hecha ? "✓ COMPLETADA" : "MARCAR COMO COMPLETADA"}</button>${CLASES[i + 1] ? `<button class="btn" data-cla="${CLASES[i + 1].id}">SIGUIENTE CLASE →</button>` : ""}</div></div>`;
    if (typeof glLink === "function") glLink(B.querySelector(".cla"));
  }
  B.onclick = e => {
    const b = e.target.closest("[data-cla],[data-go],[data-tut],[data-hecha]"); if (!b) return;
    if (b.dataset.cla !== undefined){ CLA = b.dataset.cla || null; renderClases(); B.scrollTop = 0; return; }
    if (b.dataset.tut){ const c = CLASES.find(x => x.id === b.dataset.tut); IA.tutor = c.id; iaPreguntar(c.prompt); return; }
    if (b.dataset.hecha){ if (!PROG.usos["clase:" + b.dataset.hecha]) progReg("clase:" + b.dataset.hecha); renderClases(); toast("Clase completada"); return; }
    const [k, id] = b.dataset.go.split(":");
    if (k === "sec") togglePanel(id, true); else open(k, id, true);
  };
}
const _insignias = insignias;
insignias = function(){
  const ins = _insignias(), cl = Object.keys(PROG.usos).filter(k => k.startsWith("clase:")).length;
  ins.splice(9, 0, ["Investigador", "Completa tres clases de investigación", cl >= 3, "☿"], ["Metodólogo", "Completa todas las clases", cl >= CLASES.length, "⚖"], ["Conversador", "Haz diez preguntas a la IA", (PROG.usos.ia || 0) >= 10, "✎"]);
  return ins;
};

/* ═══════════════ COHERENCIA: ÍNDICE, RAÍL, ACERCA ═══════════════ */
const NUEVAS2 = [["significados", "SIGNIFICADO DE LAS CARTAS"], ["psicomagia", "PSICOMAGIA"], ["ia", "CONVERSA CON LA IA"], ["clases", "CLASES DE INVESTIGACIÓN"], ["instalar", "INSTALAR LA APP"]];
Object.assign(EN, {"SIGNIFICADO DE LAS CARTAS":"CARD MEANINGS", "PSICOMAGIA":"PSYCHOMAGIC", "CONVERSA CON LA IA":"TALK WITH THE AI", "CLASES DE INVESTIGACIÓN":"RESEARCH CLASSES", "INSTALAR LA APP":"INSTALL THE APP",
  "ENVIAR":"SEND", "DETENER":"STOP", "PREGUNTAR A LA IA":"ASK THE AI", "PRACTICAR CON LA IA":"PRACTISE WITH THE AI", "MARCAR COMO COMPLETADA":"MARK AS DONE", "INSTALAR ARCANUM":"INSTALL ARCANUM", "INSTALAR":"INSTALL",
  "QUÉ SIGNIFICA HOY":"WHAT IT MEANS TODAY", "Al derecho":"Upright", "Invertida":"Reversed", "En el amor":"In love", "En el trabajo":"At work", "Consejo":"Advice", "FUENTES":"SOURCES", "FICHAS CONSULTADAS":"ENTRIES CONSULTED",
  "Explorar":"Explore", "Saberes":"Knowledge", "Tarot":"Tarot", "Cielo y tiempo":"Sky and time", "Oráculos y prácticas":"Oracles and practices", "Textos y obras":"Texts and works", "Aprender":"Learn", "Herramientas":"Tools"});
SECC.push(...NUEVAS2.map(([id, t]) => [id, PREF.lang === "en" && EN[t] ? EN[t] : t]));
Object.assign(DESC, {significados:"Las 78 cartas: al derecho, invertidas, en el amor, el trabajo y un consejo", psicomagia:"Los actos simbólicos de Jodorowsky: origen, método y crítica",
  ia:"Pregunta y conversa sobre el esoterismo con un modelo abierto", clases:"Siete clases para investigar con método, con la IA como tutora", instalar:"ARCANUM como app en el teléfono o el ordenador, con icono y sin conexión"});
Object.assign(ICON, {
  significados:'<rect x="5" y="3" width="11" height="17" rx="1"/><path d="M8.5 8h4M8.5 11h4M8.5 14h2.5"/><path d="M18 6.5l2 .5-3.5 14-5-1.3"/>',
  psicomagia:'<path d="M12 3a6 6 0 0 1 6 6c0 4-3 5-3 8H9c0-3-3-4-3-8a6 6 0 0 1 6-6z"/><path d="M9.5 20.5h5M12 9v4M10 11h4"/>',
  ia:'<path d="M4 5h16v11H9l-5 4z"/><circle cx="9" cy="10.5" r="1" fill="currentColor"/><circle cx="12" cy="10.5" r="1" fill="currentColor"/><circle cx="15" cy="10.5" r="1" fill="currentColor"/>',
  clases:'<path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3V11M21.5 9v5"/>',
  instalar:'<rect x="7" y="2.5" width="10" height="19" rx="1.5"/><path d="M12 7v7M9 11l3 3 3-3M10.5 18.5h3"/>'});
Object.assign(RENDER, {significados:renderSignificados, psicomagia:renderPsicomagia, ia:renderIA, clases:renderClases, instalar:renderInstalar});
// índice reorganizado por temas
GRUPOS.splice(0, GRUPOS.length,
  ["Explorar", ["figuras", "influyentes", "lugares", "visitar", "conexiones", "comparar", "linajes", "corrientes", "teorias"]],
  ["Aprender", ["ia", "clases", "recorridos", "lecturas", "prueba", "progreso"]],
  ["Tarot", ["tarot", "significados", "tirada", "mazos", "diario", "psicomagia"]],
  ["Cielo y tiempo", ["astrologia", "cielo", "carta", "transitos", "sinastria", "horas", "calendario"]],
  ["Oráculos y prácticas", ["iching", "runas", "geomancia", "gematria", "sigilos", "natal"]],
  ["Saberes", ["simbolos", "arbol", "corresp", "glosario"]],
  ["Textos y obras", ["biblioteca", "obras", "biblio"]],
  ["Herramientas", ["web", "cuaderno", "instalar", "ajustes", "acerca"]]);
if (PREF.lang === "en") GRUPOS.forEach(g => { if (EN[g[0]]) g[0] = EN[g[0]]; });
// la IA en la barra lateral
if (!RAIL_MAIN.includes("ia")) RAIL_MAIN.splice(RAIL_MAIN.indexOf("cuaderno"), 0, "ia");
// «Acerca de»: un solo mapa coherente de todo lo que hay
const _acerca3 = RENDER.acerca;
RENDER.acerca = function(){
  _acerca3();
  const ab = $("#panelB .about"); if (!ab) return;
  const nm = id => SECC.find(s => s && s[0] === id)?.[1] || id;
  ab.insertAdjacentHTML("afterbegin", `<h3>Todo ARCANUM</h3><p>Ocho áreas, de lo histórico a lo práctico. Toca cualquier sección para abrirla.</p>
    <div class="ab-map">${GRUPOS.map(([g, ids]) => `<div><b>${esc(g)}</b>${ids.filter(id => RENDER[id] || SALAS.includes(id)).map(id => `<button class="cl" data-abp="${id}">${esc(nm(id).charAt(0) + nm(id).slice(1).toLowerCase())}</button>`).join("")}</div>`).join("")}</div>`);
  ab.querySelectorAll("[data-abp]").forEach(b => b.onclick = () => togglePanel(b.dataset.abp, true));
};
// panel más ancho para la conversación y las lecturas largas
const _togglePanel4 = togglePanel;
// paneles de lectura o trabajo que necesitan más anchura (cada ampliación añade los suyos)
const ANCHO = new Set(["ia", "clases", "lecturas", "psicomagia", "significados", "laboratorio", "musica", "itinerarios", "influyentes"]);
togglePanel = function(p, force){ _togglePanel4(p, force); $("#panel")?.classList.toggle("ancho", ANCHO.has(S.panel)); };
const _closePanel4 = closePanel;
closePanel = function(){ _closePanel4(); $("#panel")?.classList.remove("ancho"); };

const _bindUI4 = bindUI;
bindUI = function(){
  _bindUI4();
  fetch("data/significados.json").then(r => r.json()).then(s => { D.sig = s; if (S.panel === "significados") renderSignificados(); }).catch(() => {});
  setTimeout(instBar, 2500);
  $(".hud").insertAdjacentHTML("beforeend", `<button class="hud-inst" id="hudInst" aria-label="Instalar ARCANUM en este ordenador"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/></svg><span>INSTALAR</span></button>`);
  $("#hudInst").onclick = instalar;
  instUI();
  if (S.panel === "ia") iaComprobar();
};
const _renderIA0 = renderIA;
renderIA = function(){ _renderIA0(); if (!IAX.estado && !IAX.busy) iaComprobar(); };
