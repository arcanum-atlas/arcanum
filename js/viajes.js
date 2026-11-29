/* ARCANUM · décima ampliación: viajes animados sobre el mapa y la consulta de tarot como imagen.
   Se carga después de consulta.js. */
"use strict";

/* ═══════════════ VIAJES DE LOS MAGOS ═══════════════ */
// paradas: [año, lugar, lat, lon, texto, enlace opcional]
const VIAJES = [
  {id:"dee", n:"John Dee y Edward Kelley", sub:"De Mortlake a Bohemia, 1583–1589", p:"dee", col:"#d9b25c", paradas:[
    ["1583", "Mortlake", 51.468, -0.267, "Dee deja su casa y su biblioteca a orillas del Támesis con su familia, su vidente Edward Kelley y el noble polaco Olbracht Łaski.", "l:mortlake"],
    ["1584", "Cracovia", 50.065, 19.945, "Łaski está arruinado. En las sesiones con la piedra, los «ángeles» les mandan buscar al emperador.", "cro:praga"],
    ["1584", "Praga", 50.088, 14.421, "Rodolfo II recibe a Dee en el castillo el 3 de septiembre, lo escucha con cortesía y no se compromete a nada.", "p:rodolfo2"],
    ["1585", "Niepołomice", 50.034, 20.218, "Audiencia con el rey de Polonia, Esteban Báthory, que también acaba desconfiando de los ángeles."],
    ["1586", "Třeboň", 49.004, 14.771, "Expulsados de Praga, los acoge el conde Vilém de Rožmberk. Aquí, en 1587, Kelley anuncia el pacto que rompe la sociedad.", "p:kelley"],
    ["1589", "Mortlake", 51.468, -0.267, "Dee vuelve a Inglaterra y encuentra su biblioteca saqueada. Kelley se queda en Bohemia.", "p:dee"]]},
  {id:"blavatsky", n:"Helena Blavatsky", sub:"De Ucrania a la India, 1831–1891", p:"blavatsky", col:"#8f7bd8", paradas:[
    ["1831", "Ekaterinoslav", 48.465, 35.046, "Nace en una familia de la nobleza rusa en la actual Dnipró, en Ucrania."],
    ["1849", "Tiflis", 41.715, 44.827, "Se casa a los diecisiete años con un funcionario mucho mayor y lo abandona a los pocos meses. Empieza una década de viajes, muchos imposibles de verificar, incluida una supuesta estancia en el Tíbet."],
    ["1871", "El Cairo", 30.044, 31.236, "Funda una efímera sociedad espiritista que se disuelve entre acusaciones de fraude."],
    ["1873", "Nueva York", 40.713, -74.006, "Llega sin dinero, conoce a Henry Olcott en una granja espiritista y en 1875 fundan la Sociedad Teosófica.", "l:nyts"],
    ["1879", "Bombay", 19.076, 72.878, "Se instala en la India con Olcott; la teosofía se acerca al hinduismo y al budismo.", "sec:oriente"],
    ["1882", "Adyar", 13.007, 80.258, "La Sociedad compra una finca junto a Madrás, que sigue siendo su sede mundial.", "l:adyar"],
    ["1885", "Würzburg", 49.791, 9.953, "Tras el informe Hodgson, que la acusa de fraude, deja la India y escribe La doctrina secreta.", "t:hodgson"],
    ["1887", "Londres", 51.507, -0.128, "Últimos años en Londres, donde publica La doctrina secreta (1888) y muere en 1891.", "p:blavatsky"]]},
  {id:"crowley", n:"Aleister Crowley", sub:"De Inglaterra a Sicilia y de vuelta, 1875–1947", p:"crowley", col:"#d9483c", paradas:[
    ["1875", "Leamington Spa", 52.285, -1.520, "Nace en una familia acomodada de la estricta secta de los Hermanos de Plymouth."],
    ["1895", "Cambridge", 52.205, 0.122, "Estudia en el Trinity College, escribe poesía y escala montañas."],
    ["1898", "Londres", 51.507, -0.128, "Ingresa en la Golden Dawn.", "cro:londres"],
    ["1899", "Boleskine", 57.248, -4.469, "Compra una casa junto al lago Ness para la operación mágica de Abramelín.", "l:boleskine"],
    ["1900", "Ciudad de México", 19.433, -99.133, "Viaja por México, escala volcanes y practica la magia en solitario."],
    ["1902", "K2", 35.883, 76.513, "Participa en la primera expedición seria al K2, que fracasa a unos 6 500 metros."],
    ["1904", "El Cairo", 30.044, 31.236, "En su luna de miel con Rose Kelly afirma recibir por dictado el Libro de la Ley.", "l:cairo"],
    ["1905", "Kangchenjunga", 27.703, 88.148, "Dirige una expedición que termina en tragedia: mueren varios porteadores y un compañero."],
    ["1920", "Cefalú", 38.038, 14.022, "Funda la Abadía de Thelema. Mussolini lo expulsa de Italia en 1923.", "l:cefalu"],
    ["1930", "Cascais", 38.691, -9.422, "Con la ayuda de Fernando Pessoa escenifica su falso suicidio en la Boca do Inferno.", "l:boca"],
    ["1947", "Hastings", 50.854, 0.574, "Muere arruinado en una pensión junto al mar.", "p:crowley"]]},
  {id:"paracelso", n:"Paracelso", sub:"Un médico errante por media Europa, 1493–1541", p:"paracelso", col:"#4fb59a", paradas:[
    ["1493", "Einsiedeln", 47.129, 8.745, "Nace junto a la abadía, hijo de un médico."],
    ["1502", "Villach", 46.610, 13.856, "Crece entre minas y fundiciones, donde aprende de metales y de mineros."],
    ["1516", "Ferrara", 44.838, 11.620, "Según él, se doctora en medicina; no se conserva ningún documento que lo pruebe."],
    ["1526", "Estrasburgo", 48.573, 7.752, "Obtiene la ciudadanía y ejerce como cirujano."],
    ["1527", "Basilea", 47.560, 7.589, "Médico municipal y profesor; quema en público un libro de Avicena y escandaliza a la universidad. Tiene que huir al año siguiente."],
    ["1529", "Núremberg", 49.452, 11.077, "Publica sobre la sífilis y choca con los médicos de la ciudad."],
    ["1531", "San Galo", 47.425, 9.377, "Escribe el Paragranum y el Paramirum, la base de su medicina."],
    ["1541", "Salzburgo", 47.810, 13.055, "Muere a los cuarenta y siete años; su obra se publicará casi toda después.", "p:paracelso"]]},
  {id:"rosenkreutz", n:"Christian Rosenkreutz", sub:"Un viaje legendario, según la Fama Fraternitatis", p:"andreae", col:"#d48ab0", leyenda:true, paradas:[
    ["s. XIV", "Chipre", 35.126, 33.430, "Según la Fama, el joven C. R. acompaña a un hermano en peregrinación a Tierra Santa; el hermano muere en Chipre.", "lec:fama"],
    ["", "Damasco", 33.514, 36.277, "C. R. no regresa: sigue hacia Damasco, en busca de sabios."],
    ["", "Damcar", 14.543, 44.406, "En la misteriosa Damcar, en Arabia, los sabios lo reciben como si lo esperaran. Aprende árabe, física y matemáticas. Algunos la identifican con Dhamar, en Yemen."],
    ["", "Egipto", 30.044, 31.236, "Pasa por Egipto para estudiar la naturaleza."],
    ["", "Fez", 34.018, -5.008, "En Fez aprende magia y cábala de los sabios del islam."],
    ["", "España", 39.857, -4.024, "Quiere compartir su saber con los doctos españoles, que se burlan de él."],
    ["", "Alemania", 51.313, 9.479, "Vuelve a Alemania y funda la fraternidad con tres hermanos. Los manifiestos se imprimieron en Kassel en 1614: todo el relato es una ficción alegórica.", "t:rosacruz"]]}
];
const VJ = {id:null, i:0, t0:0, auto:false, tm:null};
const vjRuta = () => VIAJES.find(v => v.id === VJ.id);
// desplaza el destino del vuelo para que caiga en la parte del mapa que no tapa el panel
function vjAjuste(){
  const f = M.fly, pn = $("#panel"); if (!f || !pn || pn.hidden) return;
  const c = cv.getBoundingClientRect(), p = pn.getBoundingClientRect(), s = Math.max(W, 600) * f.z1;
  let vx = (c.left + c.right) / 2, vy = (c.top + c.bottom) / 2;
  const arriba = Math.max(c.top, $(".hud")?.getBoundingClientRect().bottom || 0) + 10;
  if (p.top > c.top + 80 && p.left <= c.left + 20) vy = (arriba + p.top) / 2;        // hoja inferior (móvil)
  else if (p.right < c.right - 200) vx = (p.right + c.right) / 2;                   // panel lateral
  f.x1 -= (vx - (c.left + c.right) / 2) / s; f.y1 -= (vy - (c.top + c.bottom) / 2) / s;
}
function vjEncuadre(r, hasta){
  const ps = r.paradas.slice(0, hasta == null ? r.paradas.length : hasta + 1), xs = ps.map(p => mx(p[3])), ys = ps.map(p => my(p[2]));
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), base = Math.max(W, 600);
  const pn = $("#panel"), pr = pn && !pn.hidden ? pn.getBoundingClientRect() : null, cr = cv.getBoundingClientRect();
  const vw = pr && pr.right < cr.right - 200 && pr.top <= cr.top + 80 ? cr.right - pr.right : cr.width, vh = (pr && pr.top > cr.top + 80 ? pr.top : cr.bottom) - Math.max(cr.top, $(".hud")?.getBoundingClientRect().bottom || 0);
  const z = Math.min(9, Math.max(1.2, Math.min((vw * .75) / ((x1 - x0 || .01) * base), (vh * .7) / ((y1 - y0 || .01) * base))));
  M.fly = {x0:M.cx, y0:M.cy, z0:M.z, x1:(x0 + x1) / 2, y1:(y0 + y1) / 2, z1:z, t0:performance.now()}; vjAjuste();
}
function vjIr(i){
  const r = vjRuta(); VJ.i = Math.max(0, Math.min(r.paradas.length - 1, i)); VJ.t0 = performance.now();
  const p = r.paradas[VJ.i]; flyTo(p[3], p[2], Math.max(M.z, 4.5)); vjAjuste(); dirty = true;
  if (VJ.auto) narrar([`${p[0] ? p[0] + ". " : ""}${p[1]}.`, p[4]], () => { if (VJ.auto && VJ.i < r.paradas.length - 1){ VJ.tm = setTimeout(() => { vjIr(VJ.i + 1); renderViajes(); }, 700); } else { VJ.auto = false; renderViajes(); } });
}
function vjPlay(){ if (VJ.auto){ VJ.auto = false; clearTimeout(VJ.tm); narrar(null); } else { VJ.auto = true; vjIr(VJ.i); } renderViajes(); }
const _drawMapVj = drawMap;
drawMap = function(){
  _drawMapVj();
  const r = VJ.id && vjRuta(); if (!r || S.view !== "mapa") return;
  const pts = r.paradas.map(p => toS(mx(p[3]), my(p[2]))), k = Math.min(1, (performance.now() - VJ.t0) / 1200);
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
  // ruta completa, tenue
  ctx.setLineDash([3, 6]); ctx.strokeStyle = "rgba(233,223,200,.25)"; ctx.lineWidth = 1.5;
  ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]);
  // tramo recorrido, con el último tramo animado
  ctx.strokeStyle = r.col; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i <= VJ.i; i++){
    const [x, y] = pts[i];
    if (!i) { ctx.moveTo(x, y); continue; }
    if (i === VJ.i && k < 1){ const [px, py] = pts[i - 1]; ctx.lineTo(px + (x - px) * k, py + (y - py) * k); }
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  // paradas
  ctx.font = "600 11px 'IBM Plex Mono', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const orden = pts.map((_, i) => i).filter(i => i !== VJ.i).concat(VJ.i);
  orden.forEach(i => {
    const [x, y] = pts[i], hecha = i <= VJ.i, cur = i === VJ.i;
    if (cur){ const t = (performance.now() / 1000) % 1.4 / 1.4; ctx.beginPath(); ctx.arc(x, y, 12 + t * 20, 0, 7); ctx.strokeStyle = r.col; ctx.globalAlpha = 1 - t; ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = 1; }
    ctx.beginPath(); ctx.arc(x, y, cur ? 11 : 9, 0, 7); ctx.fillStyle = hecha ? r.col : "#0d0b12"; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = hecha ? "#07060a" : r.col; ctx.stroke();
    ctx.fillStyle = hecha ? "#07060a" : r.col; ctx.fillText(i + 1, x, y + .5);
  });
  const [cx, cy] = pts[VJ.i], p = r.paradas[VJ.i];
  ctx.textAlign = "left"; ctx.font = "600 17px 'Cormorant Garamond', serif"; ctx.lineWidth = 4; ctx.strokeStyle = "rgba(7,6,10,.9)";
  const et = `${p[1]}${p[0] ? " · " + p[0] : ""}`; ctx.strokeText(et, cx + 16, cy - 14); ctx.fillStyle = "#f3d58c"; ctx.fillText(et, cx + 16, cy - 14);
  ctx.restore();
  dirty = true;
};
function renderViajes(){
  const B = $("#panelB"), r = VJ.id && vjRuta();
  if (!r){
    B.innerHTML = `<div class="hm"><header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><path d="M8 38c6-2 7-10 13-12s9 4 15-2 4-12 4-12"/><circle cx="8" cy="38" r="3"/><circle cx="40" cy="12" r="3"/></svg>
      <div><h2>Viajes de los magos</h2><p>Rutas animadas sobre el mapa, parada a parada</p></div></header>
      <p class="hm-lead">Muchos esoteristas fueron grandes viajeros: buscaban mecenas, maestros o libertad. Elige un viaje y síguelo sobre el mapa.</p>
      ${VIAJES.map(v => `<button class="item vj-i" data-vj="${v.id}"><span class="vj-c" style="--c:${v.col}"></span><span class="tx"><b>${esc(v.n)}${v.leyenda ? " · leyenda" : ""}</b><span>${esc(v.sub)} · ${v.paradas.length} paradas</span></span></button>`).join("")}</div>`;
  } else {
    const p = r.paradas[VJ.i];
    B.innerHTML = `<div class="hm vj"><button class="cl" data-vj="">← Todos los viajes</button>
      <h2 class="gal-h">${esc(r.n)}</h2><p class="lec-au">${esc(r.sub)}${r.leyenda ? " · relato legendario, no histórico" : ""}</p>
      <ol class="vj-l">${r.paradas.map((q, i) => `<li class="${i === VJ.i ? "on" : i < VJ.i ? "hecha" : ""}"><button data-st="${i}" style="--c:${r.col}"><span class="vj-n">${i + 1}</span><span><b>${esc(q[1])}</b>${q[0] ? `<i>${esc(q[0])}</i>` : ""}</span></button>${i === VJ.i ? `<p>${esc(q[4])}${q[5] && goNombre(q[5]) ? ` <button class="cl" data-go="${q[5]}">${esc(goNombre(q[5]))} →</button>` : ""}</p>` : ""}</li>`).join("")}</ol>
      <div class="hm-f vj-ctl"><button class="btn" data-mv="-1"${VJ.i ? "" : " disabled"}>← Anterior</button><button class="btn pri" data-play="1">${VJ.auto ? "Pausar" : "Reproducir con voz"}</button><button class="btn" data-mv="1"${VJ.i < r.paradas.length - 1 ? "" : " disabled"}>Siguiente →</button></div>
      <div class="hm-f" style="border:0;margin:0"><button class="btn" data-ver="1">Ver la ruta completa</button>${IDX.p[r.p] ? `<button class="btn" data-go="p:${r.p}">Ficha de ${esc(IDX.p[r.p].n.split(" ").slice(-1)[0])}</button>` : ""}</div></div>`;
  }
  B.onclick = e => {
    const b = e.target.closest("[data-vj],[data-st],[data-mv],[data-play],[data-ver],[data-go]"); if (!b || b.disabled) return;
    if (b.dataset.vj !== undefined){ VJ.auto = false; clearTimeout(VJ.tm); narrar(null); VJ.id = b.dataset.vj || null; VJ.i = 0; VJ.t0 = performance.now();
      if (VJ.id){ if (S.view !== "mapa") setView("mapa"); vjEncuadre(vjRuta()); progReg("viaje:" + VJ.id); setTimeout(() => vjIr(0), 1150); } dirty = true; renderViajes(); return; }
    if (b.dataset.st){ VJ.auto = false; narrar(null); vjIr(+b.dataset.st); return renderViajes(); }
    if (b.dataset.mv){ VJ.auto = false; narrar(null); vjIr(VJ.i + +b.dataset.mv); return renderViajes(); }
    if (b.dataset.play) return vjPlay();
    if (b.dataset.ver){ vjEncuadre(vjRuta()); return; }
    irGo(b.dataset.go);
  };
}
const _closePanel9 = closePanel;
closePanel = function(){ if (S.panel === "viajes"){ VJ.auto = false; clearTimeout(VJ.tm); narrar(null); VJ.id = null; dirty = true; } _closePanel9(); };

/* ═══════════════ LA CONSULTA COMO IMAGEN ═══════════════ */
async function urlsCommons(files, w){
  const q = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(files.map(f => "File:" + f).join("|"))}&prop=imageinfo&iiprop=url&iiurlwidth=${w}&format=json&origin=*`;
  const j = await fetch(q).then(r => r.json()), out = {};
  const norm = {}; (j.query.normalized || []).forEach(n => norm[n.to] = n.from);
  Object.values(j.query.pages).forEach(p => { const t = (norm[p.title] || p.title).replace(/^File:/, ""); out[t] = p.imageinfo?.[0]?.thumburl; });
  return out;
}
const cargaImg = src => new Promise((ok, ko) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = ko; i.src = src; });
async function consultaImagen(){
  const T = CT_TIR[CT.tir], L = ctLectura(), n = L.cs.length;
  const files = L.cs.map(x => mazoImgs(x.id).find(m => /Rider/.test(m.d))?.f);
  let urls = {}; try { urls = await urlsCommons(files.filter(Boolean), 300); } catch {}
  const imgs = await Promise.all(files.map(f => urls[f] ? cargaImg(urls[f]).catch(() => null) : null));
  const por = n <= 5 ? n : 5, filas = Math.ceil(n / por), cw = 200, chh = 330, gap = 28, W2 = 1400;
  const H2 = 300 + filas * (chh + 120) + 260, cv = document.createElement("canvas"); cv.width = W2; cv.height = H2;
  const x = cv.getContext("2d"), oro = "#d9b25c", claro = "#f3d58c", tinta = "#e9dfc8", gris = "#a99d84";
  x.fillStyle = "#0c0a10"; x.fillRect(0, 0, W2, H2);
  x.strokeStyle = oro; x.lineWidth = 2; x.strokeRect(30, 30, W2 - 60, H2 - 60);
  x.textAlign = "center"; x.fillStyle = gris; x.font = "22px 'IBM Plex Mono', monospace"; x.fillText(`${T.n.toUpperCase()} · ${CT_TEMA[CT.tema][0].toUpperCase()}`, W2 / 2, 110);
  x.fillStyle = claro; x.font = "italic 600 46px 'Cormorant Garamond', Georgia, serif"; x.fillText(CT.q ? `«${CT.q.length > 60 ? CT.q.slice(0, 58) + "…" : CT.q}»` : "Consulta de tarot", W2 / 2, 180);
  L.cs.forEach((c, i) => {
    const fila = Math.floor(i / por), col = i % por, enFila = Math.min(por, n - fila * por), x0 = (W2 - (enFila * cw + (enFila - 1) * gap)) / 2 + col * (cw + gap), y0 = 250 + fila * (chh + 120);
    x.save(); x.translate(x0 + cw / 2, y0 + chh / 2); if (c.inv) x.rotate(Math.PI);
    if (imgs[i]) x.drawImage(imgs[i], -cw / 2, -chh / 2, cw, chh); else { x.fillStyle = "#1a1510"; x.fillRect(-cw / 2, -chh / 2, cw, chh); }
    x.restore(); x.strokeStyle = oro; x.lineWidth = 1; x.strokeRect(x0, y0, cw, chh);
    x.fillStyle = oro; x.font = "16px 'IBM Plex Mono', monospace"; x.fillText(c.pos[0].toUpperCase(), x0 + cw / 2, y0 + chh + 30);
    x.fillStyle = tinta; x.font = "600 24px 'Cormorant Garamond', Georgia, serif"; x.fillText(c.c.n + (c.inv ? " (inv.)" : ""), x0 + cw / 2, y0 + chh + 62);
  });
  let y = 250 + filas * (chh + 120) + 40;
  x.fillStyle = gris; x.font = "18px 'IBM Plex Mono', monospace"; x.fillText("EL CONSEJO DE LA TIRADA", W2 / 2, y);
  x.fillStyle = claro; x.font = "italic 36px 'Cormorant Garamond', Georgia, serif"; const pal = L.consejo.s.c.split(" "), lin = [""]; pal.forEach(w => { const t = (lin[lin.length - 1] + " " + w).trim(); if (x.measureText(t).width > W2 - 200) lin.push(w); else lin[lin.length - 1] = t; });
  lin.slice(0, 3).forEach((l, k) => x.fillText(l, W2 / 2, y + 50 + k * 44));
  x.fillStyle = gris; x.font = "18px 'IBM Plex Mono', monospace"; x.fillText("ARCANUM · SIMONROVI-WEB.GITHUB.IO/ARCANUM", W2 / 2, H2 - 70);
  return new Promise(ok => cv.toBlob(ok, "image/png"));
}
const _renderConsulta = renderConsulta;
renderConsulta = function(){
  _renderConsulta();
  const f = $("#panelB .ct-sint + .hm-f"); if (!f) return;
  f.insertAdjacentHTML("beforeend", `<button class="btn" data-img="1">Compartir como imagen</button>`);
  f.querySelector("[data-img]").addEventListener("click", async e => {
    e.stopPropagation(); const b = e.currentTarget; b.textContent = "Preparando…"; b.disabled = true;
    try {
      const blob = await consultaImagen(), file = new File([blob], "consulta-arcanum.png", {type:"image/png"});
      if (navigator.canShare?.({files:[file]}) && matchMedia("(pointer: coarse)").matches) await navigator.share({files:[file], title:"Mi consulta de tarot · ARCANUM"}).catch(() => {});
      else descargar(blob, "consulta-arcanum.png");
    } catch { toast("No se pudo preparar la imagen; comprueba la conexión"); }
    b.textContent = "Compartir como imagen"; b.disabled = false;
  });
};
RENDER.consulta = renderConsulta;

/* ═══════════════ INTEGRACIÓN ═══════════════ */
SECC.push(["viajes", PREF.lang === "en" ? "TRAVELS OF THE MAGICIANS" : "VIAJES DE LOS MAGOS"]);
Object.assign(EN, {"VIAJES DE LOS MAGOS":"TRAVELS OF THE MAGICIANS", "Reproducir con voz":"Play with voice", "Ver la ruta completa":"See the whole route", "Compartir como imagen":"Share as image"});
DESC.viajes = "Dee, Blavatsky, Crowley, Paracelso y Rosenkreutz, en rutas animadas sobre el mapa";
EN_DESC.viajes = "Dee, Blavatsky, Crowley, Paracelsus and Rosenkreutz, animated on the map";
ICON.viajes = '<path d="M4 19c3-1 3.5-5 6.5-6s4.5 2 7.5-1 2-6 2-6"/><circle cx="4" cy="19" r="1.6"/><circle cx="20" cy="6" r="1.6"/><path d="M14 4l6 2-2 6" opacity=".6"/>';
RENDER.viajes = renderViajes;
(() => { const g = GRUPOS.find(g => g[1].includes("lugares")); if (g) g[1].splice(g[1].indexOf("lugares") + 1, 0, "viajes"); })();
const _insignias7 = insignias;
insignias = function(){ const ins = _insignias7(); ins.push(["Trotamundos", "Sigue tres viajes de los magos", Object.keys(PROG.usos).filter(k => k.startsWith("viaje:")).length >= 3, "✈"]); return ins; };
