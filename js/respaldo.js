/* ARCANUM · copia de seguridad: guarda en un archivo todo lo personal y lo restaura en este u otro dispositivo.
   Se carga después de accesos.js. Los datos no salen del navegador: la copia es un archivo que descarga la persona. */
"use strict";

/* ═══════════════ QUÉ ENTRA EN LA COPIA ═══════════════ */
// Cada clave tiene una función que reconstruye el dato con la forma esperada: lo que no encaja se descarta,
// de modo que un archivo dañado o manipulado no puede romper la app. Las claves del dispositivo
// (voces descargadas, instalación, motor de IA) no se copian.
const RP_CLAVE = /^(?!__proto__$|constructor$|prototype$)[^<>"'`&]{1,160}$/;
const rpT = (v, n = 20000) => typeof v === "string" ? v.slice(0, n) : "";
const rpN = v => typeof v === "number" && isFinite(v) ? v : 0;
const rpO = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
const rpA = (v, f) => Array.isArray(v) ? v.map(f).filter(Boolean) : [];
const rpId = v => typeof v === "string" && RP_CLAVE.test(v) ? v : "";
const rpWeb = u => /^https?:\/\//i.test(u || "") ? rpT(u, 2000) : "";
const rpMapa = (v, f) => Object.fromEntries(Object.entries(rpO(v)).filter(([k]) => RP_CLAVE.test(k)).map(([k, x]) => [k, f(x)]));
const rpFecha = v => /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
const rpHora = v => /^\d{2}:\d{2}$/.test(v) ? v : "12:00";
function rpCiudad(c){
  if (!c || typeof c !== "object" || typeof c.lat !== "number" || typeof c.lon !== "number" || Math.abs(c.lat) > 90 || Math.abs(c.lon) > 180) return null;
  try { new Intl.DateTimeFormat("es", {timeZone:c.tz}); } catch { return null; }
  return {n:rpT(c.n, 80), lat:c.lat, lon:c.lon, tz:rpT(c.tz, 60)};
}
function rpNota(n){
  n = rpO(n); if (!KN[n.k] || typeof n.id !== "string" || !n.id) return null;
  const o = {k:n.k, id:rpT(n.id, 2000), t:rpT(n.t, 500), note:rpT(n.note), ts:rpN(n.ts)};
  if (n.k === "w"){ o.u = rpWeb(n.u); if (!o.u) return null; }
  else if (IDX[n.k] && n.k !== "z" && !IDX[n.k][n.id]) return null;
  return o;
}
const RP = {
  "arcanum.nb": v => rpA(v, rpNota),
  "arcanum.diario": v => rpA(v, e => { e = rpO(e); const cards = rpA(e.cards, c => cardOf(c?.id) ? {id:c.id, pos:rpT(c.pos, 80), inv:!!c.inv} : null); return cards.length ? {ts:rpN(e.ts), t:rpT(e.t, 60), cards, note:rpT(e.note)} : null; }),
  "arcanum.carta": v => ({f:rpFecha(rpO(v).f), h:rpHora(rpO(v).h), c:rpCiudad(rpO(v).c), hu:rpO(v).hu !== false}),
  "arcanum.sin": v => { v = rpO(v); return {na:rpT(v.na, 30), n:rpT(v.n, 30), f:rpFecha(v.f), h:rpHora(v.h), c:rpCiudad(v.c), hu:v.hu !== false}; },
  "arcanum.city": rpCiudad,
  "arcanum.prog": v => { v = rpO(v); return {ok:rpN(v.ok), rondas:rpN(v.rondas), perf:rpN(v.perf), dias:rpA(v.dias, d => typeof d === "number" ? d : rpId(d)), usos:rpMapa(v.usos, rpN), vistos:rpA(v.vistos, rpId)}; },
  "arcanum.mem": v => rpMapa(v, s => ({b:rpN(rpO(s).b), due:rpN(rpO(s).due), n:rpN(rpO(s).n)})),
  "arcanum.itin": v => rpMapa(v, x => typeof x === "number" ? rpN(x) : !!x),
  "arcanum.chat": v => rpA(v, m => { m = rpO(m); if (m.r !== "user" && m.r !== "assistant") return null;
    const o = {r:m.r, t:rpT(m.t)}; if (m.th) o.th = rpT(m.th); if (m.err) o.err = true; if (m.mot) o.mot = rpT(m.mot, 120);
    if (m.refs) o.refs = rpA(m.refs, rpId); if (m.src) o.src = rpA(m.src, s => rpWeb(s?.u) && {u:rpWeb(s.u), t:rpT(s.t, 300)}); return o; }).slice(-40),
  "arcanum.rec": v => rpA(v, r => { r = rpO(r); return KN[r.k] && rpId(r.id) ? {k:r.k, id:r.id, t:rpT(r.t, 200), c:KN[r.k]} : null; }).slice(0, 8),
  "arcanum.pref": v => { v = rpO(v); return {tema:v.tema === "perg" ? "perg" : "noche", letra:[.92, 1, 1.12, 1.25].includes(v.letra) ? v.letra : 1, mov:["on", "off"].includes(v.mov) ? v.mov : "auto", pv:v.pv !== false, lang:v.lang === "en" ? "en" : "es"}; }
};
// claves que se guardan como texto simple
const RP_TXT = {"arcanum.nombre":v => rpT(v, 80), "arcanum.qbest":v => /^\d{1,3}$/.test(v) ? v : null, "arcanum.gl":v => /^[01]$/.test(v) ? v : null, "arcanum.cartasIl":v => /^[01]$/.test(v) ? v : null};
const RP_TODAS = [...Object.keys(RP), ...Object.keys(RP_TXT)];
const RP_PREVIA = "arcanum.previa", RP_FECHA = "arcanum.copia";

function rpLeer(){
  const d = {};
  for (const k of RP_TODAS){
    const s = localStorage.getItem(k); if (s == null) continue;
    if (RP_TXT[k]) d[k] = s; else try { d[k] = JSON.parse(s); } catch { /* dato ilegible: no se copia */ }
  }
  return d;
}
function rpValidar(txt){
  let j; try { j = JSON.parse(txt); } catch { throw new Error("El archivo no se puede leer. Elige una copia guardada desde ARCANUM (termina en .json)."); }
  if (rpO(j).app !== "arcanum" || !rpO(j.datos)) throw new Error("Este archivo no es una copia de ARCANUM.");
  if (!(j.v >= 1)) throw new Error("La copia no indica su versión y no se puede restaurar.");
  if (j.v > 1) throw new Error("La copia se hizo con una versión más nueva de ARCANUM. Recarga la app para actualizarla e inténtalo de nuevo.");
  const d = {};
  for (const k of RP_TODAS){
    if (!Object.hasOwn(rpO(j.datos), k)) continue;
    const v = (RP[k] || RP_TXT[k])(j.datos[k]); if (v != null) d[k] = v;
  }
  if (!Object.keys(d).length) throw new Error("La copia está vacía.");
  return {fecha:rpT(j.fecha, 40), d};
}
// sustituye todo lo personal; si algo falla (por ejemplo, falta espacio) deja las cosas como estaban
function rpAplicar(d){
  const antes = Object.fromEntries(RP_TODAS.map(k => [k, localStorage.getItem(k)]));
  const poner = m => RP_TODAS.forEach(k => { if (m[k] == null) localStorage.removeItem(k); });
  try {
    poner(d);
    for (const k of RP_TODAS) if (d[k] != null) localStorage.setItem(k, RP_TXT[k] ? d[k] : JSON.stringify(d[k]));
  } catch (e){
    RP_TODAS.forEach(k => localStorage.removeItem(k));
    for (const k of RP_TODAS) if (antes[k] != null) localStorage.setItem(k, antes[k]);
    throw new Error("No hay espacio suficiente en este navegador. No se ha cambiado nada.");
  }
}
function rpResumen(d){
  const p = rpO(d["arcanum.prog"]), n = (k, s, pl) => { const c = Array.isArray(d[k]) ? d[k].length : Object.keys(rpO(d[k])).length; return `${c} ${c === 1 ? s : pl}`; };
  return [["Cuaderno", n("arcanum.nb", "ficha", "fichas")], ["Diario de tiradas", n("arcanum.diario", "tirada", "tiradas")],
    ["Carta natal", rpO(d["arcanum.carta"]).f ? "guardada" : "sin guardar"], ["Sinastría", rpO(d["arcanum.sin"]).f ? "guardada" : "sin guardar"],
    ["Progreso", `${rpN(p.ok)} aciertos · ${rpA(p.vistos, x => x).length} fichas vistas`],
    ["Tarjetas de memoria", n("arcanum.mem", "estudiada", "estudiadas")], ["Itinerarios", n("arcanum.itin", "paso", "pasos")],
    ["Conversación con la IA", n("arcanum.chat", "mensaje", "mensajes")]];
}

/* ═══════════════ PANEL ═══════════════ */
let RP_PEND = null, RP_ERR = "";
const rpDia = v => { const t = new Date(v); return isNaN(t) ? "fecha desconocida" : t.toLocaleString(PREF.lang === "en" ? "en" : "es", {dateStyle:"long", timeStyle:"short"}); };
function rpGuardar(){
  const ahora = new Date(), blob = new Blob([JSON.stringify({app:"arcanum", v:1, fecha:ahora.toISOString(), datos:rpLeer()}, null, 1)], {type:"application/json"});
  descargar(blob, `arcanum-copia-${diaLocal(ahora)}.json`);
  localStorage.setItem(RP_FECHA, ahora.toISOString()); toast("Copia guardada en tus descargas"); renderRespaldo();
}
const diaLocal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function rpRecargar(msg){ sessionStorage.setItem("arcanum.aviso", msg); history.replaceState(null, "", "#ver=respaldo"); location.reload(); }
function renderRespaldo(){
  const hoy = rpResumen(rpLeer()), ult = localStorage.getItem(RP_FECHA), P = RP_PEND, sus = P && rpResumen(P.d);
  const B = $("#panelB");
  B.innerHTML = `<p class="hint">Tu cuaderno, tu diario y tu progreso viven solo en este navegador: si borras sus datos o cambias de teléfono, se pierden. Guarda una copia en un archivo y restáurala cuando la necesites.</p>
    ${RP_ERR ? `<p class="rp-err" role="alert">${esc(RP_ERR)}</p>` : ""}
    ${P ? `<div class="rp-p"><span class="lb">COPIA ELEGIDA</span><b>${esc(rpDia(P.fecha))}</b>
        <table class="rp-t"><thead><tr><th scope="col"></th><th scope="col">Ahora</th><th scope="col">En la copia</th></tr></thead><tbody>${hoy.map(([n, v], i) => `<tr><th scope="row">${n}</th><td>${esc(v)}</td><td class="${v !== sus[i][1] ? "dif" : ""}">${esc(sus[i][1])}</td></tr>`).join("")}</tbody></table>
        <p>Restaurar sustituye lo que tienes ahora por lo que hay en la copia. Podrás deshacerlo.</p>
        <div class="rp-a"><button class="btn pri" id="rpSi">RESTAURAR ESTA COPIA</button><button class="btn" id="rpNo">CANCELAR</button></div></div>`
    : `<div class="grp"><span>LO QUE HAY EN ESTE NAVEGADOR</span></div>
      <table class="rp-t pad"><tbody>${hoy.map(([n, v]) => `<tr><th scope="row">${n}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
      <div class="rp-a pad"><button class="btn pri" id="rpG">GUARDAR COPIA</button><button class="btn" id="rpE">RESTAURAR UNA COPIA</button></div>
      <p class="hint">${ult ? `Última copia: ${esc(rpDia(ult))}.` : "Todavía no has guardado ninguna copia."}</p>
      ${localStorage.getItem(RP_PREVIA) ? `<div class="rp-p"><p>Has restaurado una copia. Si no era la que querías, puedes volver a lo que tenías antes.</p><div class="rp-a"><button class="btn" id="rpU">DESHACER LA RESTAURACIÓN</button></div></div>` : ""}
      <p class="hint">El archivo no va cifrado e incluye tus notas y, si las guardaste, fechas de nacimiento: guárdalo en un lugar privado. No incluye las voces descargadas ni la configuración de la IA.</p>`}
    <input type="file" id="rpF" accept=".json,application/json" hidden aria-label="Archivo de la copia">`;
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  B.onclick = B.oninput = null;
  on("#rpG", rpGuardar);
  on("#rpE", () => $("#rpF").click());
  $("#rpF").onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    RP_PEND = null; RP_ERR = "";
    try { if (f.size > 12e6) throw new Error("El archivo es demasiado grande para ser una copia de ARCANUM."); RP_PEND = rpValidar(await f.text()); }
    catch (err){ RP_ERR = err.message; }
    if (S.panel === "respaldo"){ renderRespaldo(); $("#panelB").scrollTop = 0; }
  };
  on("#rpNo", () => { RP_PEND = null; renderRespaldo(); });
  on("#rpSi", () => {
    try {
      const previa = JSON.stringify(rpLeer());
      rpAplicar(P.d);
      try { localStorage.setItem(RP_PREVIA, previa); }
      catch { rpAplicar(JSON.parse(previa)); throw new Error("No hay espacio suficiente para poder deshacer el cambio. No se ha cambiado nada."); }
      rpRecargar("Copia restaurada");
    } catch (err){ RP_PEND = null; RP_ERR = err.message; renderRespaldo(); }
  });
  on("#rpU", () => {
    if (!confirm("¿Volver a lo que tenías antes de restaurar? Se perderá lo que hayas guardado desde entonces.")) return;
    try { rpAplicar(JSON.parse(localStorage.getItem(RP_PREVIA))); localStorage.removeItem(RP_PREVIA); rpRecargar("Se ha deshecho la restauración"); }
    catch (err){ RP_ERR = err.message; renderRespaldo(); }
  });
}

/* ═══════════════ INTEGRACIÓN ═══════════════ */
Object.assign(EN, {"COPIA DE SEGURIDAD":"BACKUP", "GUARDAR COPIA":"SAVE A BACKUP", "RESTAURAR UNA COPIA":"RESTORE A BACKUP", "RESTAURAR ESTA COPIA":"RESTORE THIS BACKUP", "CANCELAR":"CANCEL", "DESHACER LA RESTAURACIÓN":"UNDO THE RESTORE", "LO QUE HAY EN ESTE NAVEGADOR":"WHAT IS IN THIS BROWSER"});
EN_DESC.respaldo = "Save your notebook, diary and progress to a file, and restore them";
SECC.push(["respaldo", PREF.lang === "en" ? EN["COPIA DE SEGURIDAD"] : "COPIA DE SEGURIDAD"]);
DESC.respaldo = PREF.lang === "en" ? EN_DESC.respaldo : "Guarda tu cuaderno, diario y progreso en un archivo, y restáuralos";
ICON.respaldo = '<path d="M4 4h13l3 3v13H4z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>';
RENDER.respaldo = renderRespaldo;
(() => { const g = GRUPOS.find(g => g[1].includes("cuaderno")); if (g) g[1].splice(g[1].indexOf("cuaderno") + 1, 0, "respaldo"); })();
// «Por dónde empezar» (renderEmpezar, en extra.js)
EN["POR DÓNDE EMPEZAR"] = "WHERE TO START"; EN_DESC.empezar = "Three ways in: research, learn or consult";
SECC.push(["empezar", PREF.lang === "en" ? EN["POR DÓNDE EMPEZAR"] : "POR DÓNDE EMPEZAR"]);
DESC.empezar = PREF.lang === "en" ? EN_DESC.empezar : "Tres puertas de entrada: investigar, aprender o consultar";
ICON.empezar = '<path d="M5 21V4.5L14 2v20z"/><path d="M14 4.5h5V21h-5M3 21h18M11 11.5v1.5"/>';
RENDER.empezar = renderEmpezar;
GRUPOS[0][1].unshift("empezar");
// acceso desde el cuaderno, el diario y los ajustes
const rpAcceso = f => function(){
  f();
  if ($("#panelB [data-rp]")) return;
  const b = document.createElement("div"); b.className = "chips";
  b.innerHTML = `<button data-rp="1">${PREF.lang === "en" ? EN["COPIA DE SEGURIDAD"] : "COPIA DE SEGURIDAD"}</button>`;
  b.firstChild.onclick = e => { e.stopPropagation(); togglePanel("respaldo", true); };
  $("#panelB").append(b);
};
(() => {
  const nb = renderNb, di = renderDiario, aj = renderAjustes;
  renderNb = rpAcceso(nb); renderDiario = rpAcceso(di); renderAjustes = rpAcceso(aj);
  // RENDER llama a unas por su nombre y guarda otras ya ampliadas: rpAcceso no repite el botón
  for (const id of ["cuaderno", "diario", "ajustes"]) RENDER[id] = rpAcceso(RENDER[id]);
})();
// aviso tras recargar
(() => { const m = sessionStorage.getItem("arcanum.aviso"); if (m){ sessionStorage.removeItem("arcanum.aviso"); setTimeout(() => toast(m), 900); } })();
