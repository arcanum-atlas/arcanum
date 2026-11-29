/* ARCANUM · séptima ampliación: galería de grabados con lectura guiada, audioguías
   y examen con diploma al final de cada itinerario. Se carga después de contenido.js. */
"use strict";

/* ═══════════════ GALERÍA DE GRABADOS ═══════════════ */
// [id, archivo de Wikimedia Commons, título, autor, año, qué se ve, qué significa, contexto, fichas, licencia]
const GAL = [
  ["melencolia", "Albrecht Dürer, Melencolia I, 1514, NGA 6640.jpg", "Melencolia I", "Alberto Durero", "1514",
    "Un ángel alado, pensativo, con la cabeza apoyada en la mano, rodeado de herramientas abandonadas: un compás, una esfera, un poliedro, una balanza, un reloj de arena y, en la pared, un cuadrado mágico de cuatro por cuatro.",
    "La melancolía era el humor de Saturno y, desde Ficino, también el temperamento del genio. El cuadrado mágico es el de Júpiter, que según la tradición astrológica contrarrestaba la influencia saturnina.",
    "Panofsky y Frances Yates lo leyeron a partir de la filosofía oculta de Agrippa. Las filas del cuadrado suman 34 y la fecha, 1514, aparece en sus casillas centrales inferiores.", ["p:durer", "p:agrippa", "sec:sigilos"], "CC0 · National Gallery of Art"],
  ["flammarion", "Flammarion.jpg", "El grabado Flammarion", "Anónimo, en un libro de Camille Flammarion", "1888",
    "Un viajero con bastón asoma la cabeza a través de la bóveda del cielo, en el lugar donde la tierra se junta con el firmamento, y contempla los mecanismos y las esferas que hay más allá.",
    "Suele presentarse como una imagen medieval del cosmos o del ansia de conocimiento místico.",
    "No es medieval: apareció en 1888 en L'atmosphère, un libro de divulgación de Flammarion, para ilustrar una creencia que él atribuía a la Edad Media. Es un buen ejemplo de antigüedad inventada, como las que estudia la clase de investigación.", ["cla:seudo"], "Dominio público"],
  ["khunrath", "Amphitheatrum sapientiae aeternae - Alchemist's Laboratory.jpg", "El oratorio y el laboratorio", "Heinrich Khunrath", "1595–1609",
    "A la izquierda, un hombre arrodillado reza en un oratorio; a la derecha, un laboratorio con un horno y vasijas; en el centro, una mesa con instrumentos musicales, bajo un rico artesonado lleno de inscripciones.",
    "La imagen une oración (oratorium) y trabajo de laboratorio (laboratorium): la alquimia era a la vez una práctica química y una vía espiritual. La música expresa la armonía entre ambas.",
    "Khunrath, médico paracelsiano, publicó su Anfiteatro de la sabiduría eterna en 1595 y una edición ampliada en 1609. La lámina es una de las imágenes más citadas de la alquimia espiritual.", ["sec:laboratorio", "p:paracelso"], "Dominio público"],
  ["fludd", "Integrae Naturae Speculum Artisque imago.tif", "El espejo de toda la naturaleza", "Robert Fludd (grabado de Johann Theodor de Bry)", "1617",
    "Una mujer desnuda, la Naturaleza, está de pie entre las esferas celestes; una cadena la une a la mano de Dios, y otra une a la Naturaleza con un mono sentado sobre la Tierra, rodeado de los oficios humanos.",
    "Es un mapa del cosmos hermético: Dios gobierna la Naturaleza, y el arte humano, el «mono de la Naturaleza», imita lo que ella produce. Cada círculo es un nivel del universo, de los ángeles a los minerales.",
    "Ilustra la Utriusque cosmi historia de Fludd, que defendió a los rosacruces y polemizó con Kepler y Mersenne. Es la imagen perfecta del pensamiento por correspondencias que la ciencia mecánica iba a abandonar.", ["p:fludd", "sec:porque"], "Dominio público (CC0)"],
  ["atalanta2", "Michael Maier Atalanta Fugiens Emblem 02.jpeg", "«Su nodriza es la tierra»", "Michael Maier, Atalanta fugiens (emblema II)", "1617",
    "Una figura femenina cuyo cuerpo es el globo terrestre amamanta a un niño; al fondo, una loba amamanta a Rómulo y Remo y una cabra a Júpiter.",
    "Ilustra una frase de la Tabla de Esmeralda: la piedra filosofal es alimentada por la tierra, como los héroes de los mitos fueron criados por nodrizas extraordinarias.",
    "La Atalanta fugiens tiene cincuenta emblemas, cada uno con un epigrama, un discurso y una fuga musical a tres voces: un libro para ver, leer y cantar.", ["p:maier", "lec:esmeralda", "sec:musica"], "Dominio público"],
  ["atalanta21", "Michael Maier Atalanta Fugiens Emblem 21.jpeg", "Cuadrar el círculo", "Michael Maier, Atalanta fugiens (emblema XXI)", "1617",
    "Un geómetra traza con un compás, sobre una pared, un círculo dentro de un triángulo, dentro de un cuadrado, dentro de otro círculo; en el centro, un hombre y una mujer.",
    "El lema dice: haz del hombre y la mujer un círculo, de él un cuadrado, de este un triángulo, y luego un círculo, y tendrás la piedra filosofal. La geometría representa la unión de los opuestos y su transformación.",
    "Jung reprodujo este emblema en Psicología y alquimia como imagen de la integración de la psique.", ["p:maier", "p:jung"], "Dominio público"],
  ["splendor7", "Splendor Solis 07 drowning king.jpg", "El rey que se ahoga", "Splendor Solis", "1582",
    "En primer plano, un rey coronado, con manto dorado, está de pie en un paisaje; al fondo, en el agua, una pequeña figura coronada se ahoga y pide ayuda. En el cielo brillan dos soles. Una orla de flores, pájaros y mariposas enmarca la escena.",
    "El rey que se ahoga es la materia que se disuelve en el «agua» filosófica; el rey renovado que aparece en primer plano es su renacimiento purificado: de la disolución nace la nueva vida.",
    "El Splendor Solis es uno de los manuscritos alquímicos más bellos, iluminado en Alemania; la copia de 1582 se conserva en la British Library.", ["sec:laboratorio"], "Dominio público"],
  ["splendor9", "Splendor Solis 09 hermaphrodite with egg.jpg", "El hermafrodita con el huevo", "Splendor Solis", "1582",
    "Una figura alada de dos cabezas, una masculina y otra femenina, sostiene un gran huevo blanco, de pie en un paisaje con árboles enmarcado por una orla de flores.",
    "El andrógino o rebis es la unión del principio masculino (el azufre, el Sol) y el femenino (el mercurio, la Luna); el huevo es el «huevo filosófico», el vaso donde ocurre la obra.",
    "La figura del andrógino reaparece en Balzac, en el surrealismo y en la psicología de Jung.", ["p:balzac", "sec:laboratorio"], "Dominio público"],
  ["leonverde", "Lion eating Sun Rosarium philosophorum.jpg", "El león verde devora el Sol", "Rosarium philosophorum", "1550",
    "Un león verde muerde un sol del que gotea sangre.",
    "El león verde es un disolvente potente, a menudo un ácido o el vitriolo, capaz de «devorar» incluso el oro. También es una imagen de la fuerza bruta de la naturaleza que el alquimista debe domar.",
    "El Rosario de los filósofos, impreso en Fráncfort en 1550, tiene veinte grabados que narran la obra como la unión de un rey y una reina. Jung le dedicó La psicología de la transferencia.", ["p:jung", "sec:laboratorio"], "Dominio público"],
  ["monas", "Monas Hieroglyphica.png", "La mónada jeroglífica", "John Dee", "1564",
    "Un signo único que combina la Luna creciente, el círculo del Sol con su punto central, una cruz y, abajo, el signo de Aries.",
    "Dee pretendía resumir en un solo jeroglífico todo el saber: los planetas, los elementos, el fuego alquímico y la unidad divina. Cada parte del signo se deduce de las otras con razonamientos geométricos.",
    "Lo dedicó al emperador Maximiliano II. El signo reaparece en Las bodas químicas de Christian Rosenkreutz (1616), lo que muestra la influencia de Dee en el rosacrucismo.", ["p:dee", "x:monas", "cro:praga"], "Dominio público"],
  ["baphomet", "Baphomet by Éliphas Lévi.jpg", "El Bafomet", "Éliphas Lévi", "1856",
    "Una figura alada con cabeza de macho cabrío y un pentagrama en la frente, cuerpo humano con pechos, una antorcha entre los cuernos; un brazo señala arriba la Luna blanca y el otro abajo la negra. En los brazos, las palabras solve y coagula.",
    "Lévi lo concibió como un símbolo del equilibrio de los opuestos: masculino y femenino, luz y oscuridad, disolver y coagular. No lo presentaba como un demonio, sino como una imagen del «agente universal».",
    "El nombre procede de las acusaciones contra los templarios en el siglo XIV. La imagen de Lévi fue adoptada después como icono del satanismo y de la cultura popular, un sentido que él no le dio.", ["p:levi", "lec:levi", "t:templarios"], "Dominio público"],
  ["michelspacher", "Cabala, Speculum Artis Et Naturae In Alchymia by Stephan Michelspacher (1654) (dresden).jpg", "Espejo del arte y de la naturaleza", "Stephan Michelspacher", "1616 (edición de 1654)",
    "Arriba, escudos de armas, animales heráldicos y figuras con inscripciones; en el centro, dos grandes diagramas circulares; abajo, un laboratorio donde varios alquimistas trabajan junto a hornos y vasijas.",
    "La lámina presenta la alquimia como un arte que refleja la naturaleza, organizado en esquemas circulares de correspondencias, y la cábala como clave para entenderla.",
    "Michelspacher publicó en 1616 una serie de cuatro láminas con el título de Cabala. Pertenece al ambiente rosacruz alemán de esos años.", ["c:rosa", "sec:laboratorio"], "Dominio público"],
  ["ripley", "Ripley Scroll (Huntington Library).png", "El rollo de Ripley", "Tradición de George Ripley", "s. XVI",
    "Un largo rollo vertical con escenas sucesivas: un alquimista con un vaso, figuras del Sol y la Luna, un dragón, un árbol y un pájaro, con versos en inglés.",
    "Se lee de arriba abajo como una narración de la obra alquímica, de la materia prima a la piedra, con sus símbolos tradicionales.",
    "Se conservan unas veinte copias de estos rollos, atribuidos al canónigo George Ripley, cuyas doce puertas recorre el laboratorio de ARCANUM.", ["sec:laboratorio"], "Dominio público"]
];
const galURL = (f, w) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f.replace(/ /g, "_"))}?width=${w}`;
const galPag = f => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
let GV = {i:null, zoom:false};
function irGo(go){
  const [k, id] = go.split(":");
  if (k === "sec") return togglePanel(id, true);
  if (k === "lec"){ LEC = id; return togglePanel("lecturas", true); }
  if (k === "cla"){ CLA = id; return togglePanel("clases", true); }
  if (k === "cro"){ CR.id = id; CR.e = CRON[id].ini; CR.vis = [CR.e]; CR.q = null; return togglePanel("cronicas", true); }
  if (k === "c") return togglePanel("corrientes", true);
  open(k, id, true);
}
const goNombre = go => { const [k, id] = go.split(":"); if (k === "sec") { const s = SECC.find(x => x && x[0] === id)?.[1] || id; return s.charAt(0) + s.slice(1).toLowerCase(); } if (k === "lec") return LECT.find(l => l.id === id)?.n; if (k === "cla") return CLASES.find(c => c.id === id)?.n; if (k === "cro") return CRON[id]?.n; if (k === "c") return IDX.c[id]?.n; return IDX[k]?.[id]?.n; };
function renderGaleria(){
  const B = $("#panelB");
  if (GV.i == null){
    B.innerHTML = `<div class="hm">
      <header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><rect x="7" y="9" width="34" height="30"/><path d="M7 33l10-10 8 8 6-6 10 10"/><circle cx="31" cy="18" r="3"/></svg>
        <div><h2>Galería de grabados</h2><p>${GAL.length} imágenes emblemáticas, con su lectura guiada en tres niveles</p></div></header>
      <p class="hm-lead">Los esoteristas pensaban con imágenes. Cada grabado se lee en tres niveles: lo que se ve, lo que significaba y el contexto en que nació.</p>
      <div class="gal-g">${GAL.map((g, i) => `<button class="gal-t" data-gal="${i}"><span class="gal-im"><img src="${galURL(g[1], 320)}" alt="${esc(g[2])}" loading="lazy" decoding="async"></span><b>${esc(g[2])}</b><i>${esc(g[3])} · ${esc(g[4])}</i></button>`).join("")}</div>
      <p class="fnote">Imágenes de Wikimedia Commons, de dominio público. Se cargan desde Commons y necesitan conexión.</p></div>`;
  } else {
    const g = GAL[GV.i], prev = GAL[GV.i - 1], next = GAL[GV.i + 1];
    B.innerHTML = `<div class="hm gal-v">
      <div class="gal-nav"><button class="cl" data-gal="-1">← Toda la galería</button><span>${GV.i + 1} / ${GAL.length}</span></div>
      <figure class="gal-f${GV.zoom ? " zoom" : ""}"><button class="gal-z" data-zoom="1" aria-label="${GV.zoom ? "Reducir la imagen" : "Ampliar la imagen"}"><img src="${galURL(g[1], GV.zoom ? 2000 : 900)}" alt="${esc(g[2])}, ${esc(g[3])}, ${esc(g[4])}" decoding="async"></button>
        <figcaption>${esc(g[3])} · ${esc(g[4])} · <a href="${galPag(g[1])}" target="_blank" rel="noopener">${esc(g[9])} ↗</a></figcaption></figure>
      <h2 class="gal-h">${esc(g[2])}</h2>
      <dl class="hm-dl gal-dl"><dt>Qué se ve</dt><dd>${esc(g[5])}</dd><dt>Qué significa</dt><dd>${esc(g[6])}</dd><dt>Contexto</dt><dd>${esc(g[7])}</dd></dl>
      <p class="fl-fig">${g[8].map(go => { const n = goNombre(go); return n ? `<button class="cl" data-go="${go}">${esc(n)}</button>` : ""; }).join("")}</p>
      <div class="hm-f"><button class="btn pri" data-oir="1">${narrando() ? "Detener" : "Escuchar la lectura"}</button>${prev ? `<button class="btn" data-gal="${GV.i - 1}">← ${esc(prev[2])}</button>` : ""}${next ? `<button class="btn" data-gal="${GV.i + 1}">${esc(next[2])} →</button>` : ""}</div></div>`;
  }
  B.onclick = e => {
    const b = e.target.closest("[data-gal],[data-zoom],[data-go],[data-oir]"); if (!b) return;
    if (b.dataset.gal !== undefined){ narrar(null); GV.i = +b.dataset.gal < 0 ? null : +b.dataset.gal; GV.zoom = false; renderGaleria(); B.scrollTop = 0; if (GV.i != null) progReg("gal:" + GAL[GV.i][0]); return; }
    if (b.dataset.zoom){ GV.zoom = !GV.zoom; renderGaleria(); return; }
    if (b.dataset.oir){ const g = GAL[GV.i]; narrando() ? narrar(null) : narrar([`${g[2]}. ${g[3]}, ${g[4]}.`, "Qué se ve. " + g[5], "Qué significa. " + g[6], "Contexto. " + g[7]], () => renderGaleria()); renderGaleria(); return; }
    irGo(b.dataset.go);
  };
}

/* ═══════════════ AUDIOGUÍAS ═══════════════ */
// Narrador sencillo con las voces del dispositivo, para la galería y los itinerarios
const NAR = {on:false};
const narrando = () => NAR.on;
function narrar(partes, fin){
  if (!("speechSynthesis" in window)) { toast("Este navegador no puede leer en voz alta"); return; }
  speechSynthesis.cancel(); NAR.on = false;
  if (!partes) return;
  const voz = speechSynthesis.getVoices().find(v => /^es/i.test(v.lang) && /natural|google|neural/i.test(v.name)) || speechSynthesis.getVoices().find(v => /^es/i.test(v.lang));
  NAR.on = true;
  partes.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t); u.lang = "es-ES"; if (voz) u.voice = voz; u.rate = 1; if (i === partes.length - 1) u.onend = () => { NAR.on = false; fin?.(); }; speechSynthesis.speak(u); });
}
const _renderItin2 = renderItinerarios;
renderItinerarios = function(){
  _renderItin2();
  if (!ITA) return;
  const it = ITIN.find(x => x[0] === ITA); if (!it) return;
  const [id, n, d, ps] = it, h = ps.filter((_, k) => ITS[id + ":" + k]).length;
  const acts = `<div class="it-acts"><button class="btn" data-aud="1">${narrando() ? "Detener la audioguía" : "Escuchar la audioguía"}</button>${h >= Math.ceil(ps.length / 2) ? `<button class="btn pri" data-exa="1">Hacer el examen</button>` : `<span class="fnote">El examen se abre al completar la mitad de los pasos.</span>`}</div>`;
  $("#panelB .it-l")?.insertAdjacentHTML("beforebegin", acts);
  $("#panelB .it-acts").addEventListener("click", e => {
    const b = e.target.closest("[data-aud],[data-exa]"); if (!b) return; e.stopPropagation();
    if (b.dataset.exa){ exaNuevo(id); togglePanel("examen", true); return; }
    if (narrando()){ narrar(null); renderItinerarios(); return; }
    narrar([`Itinerario: ${n}. ${d}.`, `Tiene ${ps.length} pasos.`, ...ps.map(([t], k) => `Paso ${k + 1}: ${t}.`), "Toca cada paso para abrirlo y márcalo al terminar. Al completar la mitad, podrás hacer el examen."], () => renderItinerarios());
    renderItinerarios();
  });
};
RENDER.itinerarios = renderItinerarios;

/* ═══════════════ EXAMEN Y DIPLOMA ═══════════════ */
const EXA = {it:null, q:[], i:0, ok:0, ans:null, fin:false, nombre:localStorage.getItem("arcanum.nombre") || ""};
function exaNuevo(itId){
  const it = ITIN.find(x => x[0] === itId), ps = it[3].map(([, go]) => go).filter(go => go.startsWith("p:")).map(go => IDX.p[go.slice(2)]).filter(Boolean);
  if (ps.length < 4){
    // itinerarios temáticos (tarot, astrología…): preguntas del juego de la categoría correspondiente
    const cat = {tarot:"tar", astro:"ast"}[itId], gens = (QCAT.find(c => c[0] === cat)?.[2] || QGEN.map((_, i) => i)).map(i => QGEN[i]), out = [], seen = new Set();
    for (let n = 0; out.length < 8 && n < 400; n++){ const g = gens[rnd(gens.length)](); if (!g || seen.has(g.q + g.a)) continue; const o = qOpts(g.a, g.o); if (o.length < 4) continue; seen.add(g.q + g.a); out.push({...g, o}); }
    Object.assign(EXA, {it:itId, q:out, i:0, ok:0, ans:null, fin:false}); return;
  }
  const pool = ps;
  const gen = [
    p => p.y0 != null && {q:`¿En qué siglo nació ${p.n}?`, a:siglo(p.y0), o:[-200, -100, 100, 200, 300].map(d => siglo(p.y0 + d))},
    p => ({q:`¿Con qué corriente se asocia sobre todo a ${p.n}?`, a:IDX.c[p.corr[0]].n, o:D.cor.filter(c => !p.corr.includes(c.id)).map(c => c.n)}),
    p => ({q:`¿Qué papel tuvo ${p.n}?`, a:p.rol, o:pool.filter(x => x.rol !== p.rol).map(x => x.rol).concat(D.per.filter(x => x.rol !== p.rol).map(x => x.rol))}),
    p => p.obras.length && {q:`¿Qué obra se asocia a ${p.n}?`, a:p.obras[0], o:pool.filter(x => x.id !== p.id && x.obras.length).map(x => x.obras[0]).concat(D.per.filter(x => x.id !== p.id && x.obras.length).map(x => x.obras[0]))}
  ];
  const out = [], seen = new Set();
  for (let n = 0; out.length < 8 && n < 300; n++){
    const p = pick(pool), g = gen[rnd(gen.length)](p); if (!g) continue;
    const k = g.q; if (seen.has(k)) continue;
    const o = qOpts(g.a, g.o); if (o.length < 4) continue; seen.add(k); out.push({...g, o, go:"p:" + p.id});
  }
  Object.assign(EXA, {it:itId, q:out, i:0, ok:0, ans:null, fin:false});
}
function renderExamen(){
  const B = $("#panelB");
  if (!EXA.it){ B.innerHTML = `<p class="hint">Elige un itinerario y completa al menos la mitad de sus pasos para hacer su examen.</p><div class="ds-acts tir-acts"><button class="btn pri" data-sec="itinerarios">Ver los itinerarios</button></div>`; B.onclick = e => { if (e.target.closest("[data-sec]")) togglePanel("itinerarios", true); }; return; }
  const it = ITIN.find(x => x[0] === EXA.it), N = EXA.q.length;
  if (EXA.fin){
    const apto = EXA.ok >= Math.ceil(N * .75);
    B.innerHTML = `<div class="hm"><div class="qz-end"><b>${EXA.ok} / ${N}</b><p>${apto ? `Has superado el examen de «${esc(it[1])}».` : `Necesitas ${Math.ceil(N * .75)} aciertos para el diploma. Repasa el itinerario y vuelve a intentarlo.`}</p></div>
      ${apto ? `<div class="dip-f"><label class="lb" for="dipN">Tu nombre para el diploma (se queda en este dispositivo)</label><div class="ia-row"><input id="dipN" type="text" maxlength="40" value="${esc(EXA.nombre)}" placeholder="Tu nombre"><button class="btn pri" id="dipD">Descargar el diploma</button></div><canvas id="dipC" width="1600" height="1130" class="dip-c" aria-label="Vista previa del diploma"></canvas></div>` : ""}
      <div class="hm-f"><button class="btn" data-rep="1">Repetir el examen</button><button class="btn" data-sec="itinerarios">Volver al itinerario</button></div></div>`;
    if (apto){ progReg("diploma:" + EXA.it); const dib = () => diploma($("#dipC"), EXA.nombre, it[1], EXA.ok, N); dib(); $("#dipN").oninput = e => { EXA.nombre = e.target.value; localStorage.setItem("arcanum.nombre", EXA.nombre); dib(); };
      $("#dipD").onclick = () => $("#dipC").toBlob(b => descargar(b, `diploma-arcanum-${EXA.it}.png`), "image/png"); }
  } else {
    const q = EXA.q[EXA.i], an = EXA.ans != null;
    B.innerHTML = `<div class="hm"><h2 class="gal-h">Examen: ${esc(it[1])}</h2>
      <div class="qz-top"><span>PREGUNTA ${EXA.i + 1} / ${N}</span><span>ACIERTOS ${EXA.ok}</span></div><div class="qz-bar"><i style="width:${EXA.i / N * 100}%"></i></div>
      <div class="qz-q"><h3>${esc(q.q)}</h3></div>
      <div class="qz-o">${q.o.map((o, i) => `<button class="qz-b${an ? (o === q.a ? " ok" : i === EXA.ans ? " ko" : " off") : ""}" data-ea="${i}" ${an ? "disabled" : ""}><kbd>${i + 1}</kbd>${esc(o)}</button>`).join("")}</div>
      ${an ? `<div class="ds-acts tir-acts"><button class="btn pri" data-en="1">${EXA.i < N - 1 ? "Siguiente →" : "Ver el resultado"}</button><button class="btn" data-go="${q.go}">Ver la ficha</button></div>` : ""}</div>`;
  }
  B.onclick = e => {
    const b = e.target.closest("[data-ea],[data-en],[data-rep],[data-sec],[data-go]"); if (!b) return;
    if (b.dataset.sec){ ITA = EXA.it; togglePanel("itinerarios", true); return; }
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.rep){ exaNuevo(EXA.it); renderExamen(); return; }
    if (b.dataset.ea && EXA.ans == null){ EXA.ans = +b.dataset.ea; if (EXA.q[EXA.i].o[EXA.ans] === EXA.q[EXA.i].a) EXA.ok++; }
    if (b.dataset.en){ if (EXA.i < EXA.q.length - 1){ EXA.i++; EXA.ans = null; } else EXA.fin = true; }
    renderExamen();
  };
}
function diploma(cv, nombre, it, ok, n){
  const x = cv.getContext("2d"), W = cv.width, H = cv.height, oro = "#d9b25c", claro = "#f3d58c", tinta = "#e9dfc8";
  x.fillStyle = "#0c0a10"; x.fillRect(0, 0, W, H);
  x.strokeStyle = oro; x.lineWidth = 3; x.strokeRect(50, 50, W - 100, H - 100); x.lineWidth = 1; x.strokeRect(68, 68, W - 136, H - 136);
  x.save(); x.translate(W / 2, 210); x.strokeStyle = oro; x.lineWidth = 3;
  x.beginPath(); x.arc(0, 0, 62, 0, Math.PI * 2); x.stroke();
  x.beginPath(); x.moveTo(0, -46); x.lineTo(40, 26); x.lineTo(-40, 26); x.closePath(); x.stroke();
  x.beginPath(); x.arc(0, 6, 14, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.arc(0, 6, 3.5, 0, Math.PI * 2); x.fillStyle = claro; x.fill(); x.restore();
  x.textAlign = "center"; x.fillStyle = claro;
  x.font = "600 64px 'Cormorant Garamond', Georgia, serif"; x.fillText("A R C A N U M", W / 2, 350);
  x.fillStyle = tinta; x.font = "28px 'Cormorant Garamond', Georgia, serif"; x.fillText("Atlas de lo oculto certifica que", W / 2, 440);
  x.fillStyle = claro; x.font = "italic 600 78px 'Cormorant Garamond', Georgia, serif"; x.fillText(nombre || "…", W / 2, 550);
  x.strokeStyle = oro; x.beginPath(); x.moveTo(W / 2 - 360, 580); x.lineTo(W / 2 + 360, 580); x.stroke();
  x.fillStyle = tinta; x.font = "30px 'Cormorant Garamond', Georgia, serif"; x.fillText("ha completado el itinerario", W / 2, 650);
  x.fillStyle = claro; x.font = "600 52px 'Cormorant Garamond', Georgia, serif"; x.fillText("«" + it + "»", W / 2, 730);
  x.fillStyle = tinta; x.font = "26px 'Cormorant Garamond', Georgia, serif"; x.fillText(`y ha superado su examen con ${ok} de ${n} aciertos`, W / 2, 800);
  const f = new Date().toLocaleDateString("es", {day:"numeric", month:"long", year:"numeric"});
  x.fillStyle = "#a99d84"; x.font = "22px 'IBM Plex Mono', monospace"; x.fillText(f.toUpperCase(), W / 2, 930); x.fillText("SIMONROVI-WEB.GITHUB.IO/ARCANUM", W / 2, 970);
}

/* ═══════════════ INTEGRACIÓN ═══════════════ */
SECC.push(["galeria", PREF.lang === "en" ? "GALLERY OF ENGRAVINGS" : "GALERÍA DE GRABADOS"], ["examen", PREF.lang === "en" ? "EXAM" : "EXAMEN DEL ITINERARIO"]);
Object.assign(EN, {"GALERÍA DE GRABADOS":"GALLERY OF ENGRAVINGS", "EXAMEN DEL ITINERARIO":"EXAM", "Qué se ve":"What you see", "Qué significa":"What it means", "Contexto":"Context", "Escuchar la lectura":"Listen", "Hacer el examen":"Take the exam", "Descargar el diploma":"Download the diploma"});
Object.assign(DESC, {galeria:"Melencolia, Fludd, Maier, el Splendor Solis o el Bafomet, leídos en tres niveles", examen:"El examen final de cada itinerario, con diploma"});
Object.assign(ICON, {galeria:'<rect x="3.5" y="4.5" width="17" height="15"/><path d="M3.5 16l5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="9" r="1.6"/>', examen:'<path d="M6 3.5h12v17H6z"/><path d="M9 8h6M9 11.5h6M9 15h3"/><path d="M14 16.5l1.5 1.5 3-3"/>'});
Object.assign(RENDER, {galeria:renderGaleria, examen:renderExamen});
ANCHO.add("galeria").add("examen");
(() => { const s = GRUPOS.find(g => g[1].includes("simbolos")); if (s) s[1].splice(s[1].indexOf("simbolos") + 1, 0, "galeria"); const a = GRUPOS.find(g => g[1].includes("itinerarios")); if (a) a[1].push("examen"); })();
const _insignias3 = insignias;
insignias = function(){
  const ins = _insignias3(), u = Object.keys(PROG.usos);
  ins.push(["Diplomado", "Supera el examen de un itinerario", u.some(k => k.startsWith("diploma:")), "✦"], ["Contemplativo", "Mira diez grabados de la galería", u.filter(k => k.startsWith("gal:")).length >= 10, "◉"]);
  return ins;
};

/* ═══════════════ PÁGINAS PROPIAS DE CADA FICHA ═══════════════ */
// Cada ficha tiene una página estática en f/ con su imagen para compartir; el botón de compartir la usa
let PAGINAS = new Set();
fetch("f/index.json").then(r => r.ok ? r.json() : []).then(a => { PAGINAS = new Set(a); }).catch(() => {});
const urlFicha = (k, id) => PAGINAS.has(`${k}-${id}`) ? `${baseURL()}f/${k}-${id}.html` : `${baseURL()}#${k}=${id}`;
const _bindUI7 = bindUI;
bindUI = function(){
  _bindUI7();
  const b = $("#dsS"); if (!b) return;
  b.onclick = () => { const s = S.sel; if (!s) return; compartir(s.k === "w" ? baseURL() : urlFicha(s.k, s.id), "ARCANUM · " + ($("#dsB h2")?.textContent || "")); };
};

/* ═══════════════ INGLÉS: WIKIPEDIA EN INGLÉS Y DESCRIPCIONES ═══════════════ */
// En la interfaz en inglés, las fichas cargan el resumen de la Wikipedia inglesa (vía los enlaces entre idiomas)
const EN_TIT = new Map();
async function tituloEN(es){
  if (EN_TIT.has(es)) return EN_TIT.get(es);
  try {
    const j = await fetch(`https://es.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(es)}&redirects=1&prop=langlinks&lllang=en&format=json&origin=*`).then(r => r.json());
    const t = Object.values(j.query.pages)[0]?.langlinks?.[0]?.["*"] || null;
    EN_TIT.set(es, t); return t;
  } catch { return null; }
}
const _wikiInto = wikiInto;
wikiInto = async function(title, sel, img, pid, lang){
  if (PREF.lang === "en" && (!lang || lang === "es")){ const t = await tituloEN(title); if (t) return _wikiInto(t, sel, img, pid, "en"); }
  return _wikiInto(title, sel, img, pid, lang);
};
Object.assign(EN_DESC, {
  iching:"Throw the coins and consult the 64 hexagrams", runas:"Draw runes of the Elder Futhark and learn their history", transitos:"Which of today's planets touch your birth chart, and until when",
  sinastria:"Two birth charts overlaid, with their aspects", lecturas:"Fragments of original texts, translated with notes", visitar:"What remains of each place and how to visit it",
  progreso:"Your grade, your badges and the eras you have explored", significados:"All 78 cards: upright, reversed, love, work and advice", psicomagia:"Jodorowsky's symbolic acts: origins, method and criticism",
  ia:"Ask and talk about esotericism with an open model", clases:"Seven classes to research with method, with the AI as tutor", instalar:"Take ARCANUM with you as an app, offline",
  memoria:"Spaced-repetition cards: arcana, symbols, signs, runes…", cronicas:"Stories where you choose: Prague 1584 and London 1888", laboratorio:"The twelve gates of the Great Work, from black to red",
  musica:"Hear Pythagoras and Kepler's planetary harmony", itinerarios:"Step-by-step study paths for every topic", hermes:"The Egyptian god who became the father of esotericism",
  filosofia:"The philosophical schools behind esoteric ideas, in an interactive river", porque:"What these knowledges were for, why they were believed and why study them",
  mujeres:"Mediums, theosophists, magicians, alchemists and artists", latam:"Spiritism and politics, Umbanda, curanderismo, Theosophy and literature",
  oriente:"China, India, Buddhism and Islam in Western esotericism", galeria:"Great esoteric engravings, read on three levels", examen:"The final exam of each path, with a diploma",
  influyentes:"Rulers, scientists, writers, artists and musicians drawn to the occult"
});
const _ajustes = RENDER.ajustes;
RENDER.ajustes = function(){ _ajustes(); if (PREF.lang === "en") $("#panelB")?.insertAdjacentHTML("beforeend", `<p class="hint">In English, the interface and the descriptions are translated, and every entry loads its summary from the English Wikipedia. The curated texts of the atlas are written in Spanish.</p>`); };
