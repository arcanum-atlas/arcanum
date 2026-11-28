/* ARCANUM · sala de símbolos interactiva: para qué se usaba cada signo, filtros por uso, trazado animado y juego. */
"use strict";
const USO_CAT = {
  proteccion:["Protección y amuletos", "🛡"], curacion:["Curación", "✚"], magia:["Rituales e invocación", "✶"], alquimia:["Laboratorio alquímico", "🜍"],
  astro:["Astrología y calendario", "☉"], inicia:["Órdenes e iniciación", "△"], medita:["Meditación y contemplación", "◎"]
};
const SYMU = {
  pentagrama:{c:["proteccion", "magia", "inicia"],
    u:"Amuleto contra los malos espíritus y signo de reconocimiento. Los pitagóricos lo usaban como saludo escrito («salud»); en la Edad Media se grababa en puertas, cunas y escudos como protección: el caballero Gawain lo lleva en el suyo.",
    m:"En la magia ceremonial se traza en el aire con la mano o con la daga. El Ritual Menor del Pentagrama de la Golden Dawn dibuja uno hacia cada punto cardinal para «limpiar» el espacio antes y después de trabajar; según el punto desde el que se empieza a trazar, invoca o destierra un elemento.",
    h:"Es el emblema de la Wicca, dentro de un círculo. La versión invertida con cabeza de cabra procede de Lévi y de Stanislas de Guaita (1897), y la Iglesia de Satán de LaVey la convirtió en su sello en 1969."},
  hexagrama:{c:["proteccion", "magia", "alquimia"],
    u:"En la magia árabe y judía medieval, el «sello de Salomón» se grababa en anillos y amuletos: según la leyenda, el anillo del rey le daba poder sobre los demonios.",
    m:"Los grimorios lo dibujan en círculos mágicos y talismanes. Los alquimistas lo leían como la unión del fuego y el agua, del cielo y la tierra. La Golden Dawn tiene rituales del hexagrama para invocar o desterrar las fuerzas planetarias.",
    h:"Como Estrella de David es, desde la Edad Moderna, el emblema del judaísmo, y figura en la bandera de Israel desde 1948: un uso religioso e identitario, no mágico."},
  heptagrama:{c:["magia", "astro"],
    u:"Ordenar el tiempo mágico: cada punta es un planeta y un día. Servía para elegir el día y la hora planetaria adecuados para un ritual o para fabricar un talismán.",
    m:"Se inscribe en sellos y talismanes planetarios; el Sigillum Dei de John Dee dispone sus nombres angélicos en heptágonos y heptagramas. En la A∴A∴ de Crowley, la estrella de siete puntas es el sello de Babalon.",
    h:"Algunos grupos neopaganos lo llaman «estrella de las hadas» o «estrella élfica»."},
  ojo:{c:["inicia", "medita"],
    u:"Recordar que Dios lo ve todo: era una imagen devocional y moral, no un amuleto. El triángulo que lo rodea lo identifica con la Trinidad.",
    m:"Se pintaba en retablos, cúpulas y portadas de libros desde el siglo XVII. La masonería lo incorporó a finales del XVIII a sus tableros, mandiles y templos como imagen del Gran Arquitecto del Universo.",
    h:"Las teorías sobre los Illuminati lo leen en el billete de un dólar, pero el Gran Sello lo diseñaron comités del Congreso y no hay pruebas de que ese detalle tenga origen masónico."},
  ouroboros:{c:["alquimia", "medita", "proteccion"],
    u:"Expresar en una sola imagen que todo es uno y que lo que muere renace: la eternidad del cosmos y de la materia.",
    m:"En Egipto rodea figuras solares en papiros y en un santuario de la tumba de Tutankamón; en la Antigüedad tardía enmarca las gemas mágicas grecoegipcias. Los alquimistas lo dibujaban para la circulación del proceso: la sustancia que se destila y vuelve a caer una y otra vez.",
    h:"Símbolo de los ciclos, del eterno retorno y del infinito; Jung lo convirtió en un arquetipo."},
  caduceo:{c:["proteccion", "alquimia"],
    u:"Garantizar el paso: los heraldos y embajadores griegos lo llevaban como salvoconducto, porque era la vara de Hermes, el mensajero de los dioses. También fue emblema del comercio.",
    m:"En alquimia representa el mercurio que media entre opuestos; en el hermetismo, las dos corrientes contrarias que se equilibran alrededor de un eje.",
    h:"Se usa por error como emblema médico, sobre todo en Estados Unidos desde que lo adoptó el cuerpo médico del ejército en 1902. El símbolo de la medicina es la vara de Asclepio, con una sola serpiente y sin alas."},
  ankh:{c:["proteccion", "curacion"],
    u:"Atraer y conservar la vida. Se llevaba como amuleto y se depositaba en las tumbas para asegurar la vida eterna.",
    m:"En los relieves, los dioses lo acercan a la nariz del faraón para darle el aliento vital. Se fabricaban espejos y vasos de libación con su forma; los cristianos coptos lo convirtieron en cruz.",
    h:"Emblema de la contracultura, del neopaganismo y de la estética gótica."},
  rosacruz:{c:["inicia", "medita"],
    u:"Identificar a los iniciados de la tradición rosacruz y servir de objeto de meditación sobre la transformación del alma.",
    m:"El Adepto Menor de la Golden Dawn pintaba su propia Rosa-Cruz, con los 22 pétalos de las letras hebreas y los colores de los elementos, y la llevaba sobre el pecho en el ritual. La masonería creó el grado de Caballero Rosacruz, el 18.º del Rito Escocés.",
    h:"La usan órdenes rosacruces modernas como AMORC (1915) o la Fraternidad Rosacruz de Max Heindel."},
  arbol:{c:["medita", "magia", "inicia"],
    u:"Un mapa para meditar sobre Dios y sobre el camino del alma: indica cómo desciende lo divino hasta el mundo y cómo se puede ascender de vuelta.",
    m:"Los cabalistas meditaban en las sefirot y en sus nombres divinos. La Golden Dawn ordenó sus grados según las sefirot, de Malkuth hacia arriba, y practicaba el «trabajo de senderos»: visualizar el recorrido de un sendero con su carta del tarot.",
    h:"Es el esquema que ordena casi todas las correspondencias del ocultismo moderno y del tarot."},
  monada:{c:["medita", "alquimia"],
    u:"Resumir todo el saber en un signo: Dee lo concibió como clave común de la astronomía, la alquimia, las matemáticas y la cábala, y como objeto de contemplación.",
    m:"Lo explicó en 24 teoremas, dedicados al emperador Maximiliano II, y lo puso en la portada de sus libros. Aparece junto a la carta de invitación de las Bodas químicas de Christian Rosenkreutz (1616).",
    h:"Emblema de los estudiosos del hermetismo renacentista."},
  piedra:{c:["alquimia", "medita"],
    u:"Enseñar en una figura la meta de la Gran Obra: reunir lo dividido (elementos, principios, cuerpo y alma) en una unidad perfecta.",
    m:"Los tratados alquímicos lo empleaban como diagrama didáctico y emblema para meditar, acompañado de lemas y grabados. Se construye trazando las figuras una dentro de otra.",
    h:"Símbolo popular de la alquimia en novelas, películas y tatuajes."},
  fuego:{c:["alquimia", "magia"],
    u:"Abreviar: en recetas y tablas, los alquimistas anotaban con él el elemento fuego o las operaciones con calor.",
    m:"En la magia ceremonial corresponde al sur, a la vara y al palo de bastos, y se traza en los rituales de los elementos.",
    h:"En astrología agrupa los signos de Aries, Leo y Sagitario."},
  agua:{c:["alquimia", "magia"],
    u:"Abreviar el elemento agua y las operaciones de disolución en recetas y tablas alquímicas.",
    m:"En la magia ceremonial corresponde al oeste, a la copa y al palo de copas.",
    h:"En astrología agrupa Cáncer, Escorpio y Piscis."},
  aire:{c:["alquimia", "magia"],
    u:"Abreviar el elemento aire en recetas y tablas alquímicas.",
    m:"En la magia ceremonial corresponde al este, a la daga o espada y al palo de espadas.",
    h:"En astrología agrupa Géminis, Libra y Acuario."},
  tierra:{c:["alquimia", "magia"],
    u:"Abreviar el elemento tierra en recetas y tablas alquímicas.",
    m:"En la magia ceremonial corresponde al norte, al pentáculo y al palo de oros.",
    h:"En astrología agrupa Tauro, Virgo y Capricornio."},
  azufre:{c:["alquimia", "curacion"],
    u:"Nombrar en las recetas el azufre material y, sobre todo, el «azufre filosófico»: el principio activo y combustible de cada sustancia.",
    m:"Paracelso lo llevó a la medicina: la enfermedad era un desequilibrio entre azufre, mercurio y sal, y los remedios buscaban restaurarlo.",
    h:"En química moderna el azufre es un elemento más, sin relación con el principio alquímico."},
  sal:{c:["alquimia", "curacion"],
    u:"Nombrar el principio del cuerpo: lo fijo, lo que permanece. En las recetas también designaba las sales reales que se obtenían de las cenizas.",
    m:"Paracelso la usó en su medicina de los tres principios; los alquimistas «extraían la sal» de plantas calcinadas para sus remedios espagíricos.",
    h:"La alquimia vegetal o espagiria aún se practica en círculos herméticos y de medicina alternativa."},
  sol:{c:["alquimia", "astro", "magia"],
    u:"Escribir «oro» en las recetas alquímicas y «Sol» en horóscopos y almanaques.",
    m:"Los talismanes solares se hacían en oro, en domingo y a la hora del Sol, para salud, favor de los poderosos y éxito.",
    h:"Sigue siendo el signo astronómico del Sol (☉)."},
  luna:{c:["alquimia", "astro", "magia"],
    u:"Escribir «plata» en las recetas y «Luna» en los horóscopos.",
    m:"Los talismanes lunares se hacían en plata, en lunes, para los viajes, los sueños y el hogar.",
    h:"Sigue siendo el signo astronómico de la Luna."},
  mercurio:{c:["alquimia", "astro", "magia"],
    u:"Escribir «azogue» o mercurio filosófico en las recetas y el planeta en los horóscopos.",
    m:"Los talismanes de Mercurio, en miércoles y a su hora, servían para el estudio, la elocuencia y el comercio; como el azogue es líquido, se usaban aleaciones.",
    h:"Signo astronómico del planeta Mercurio."},
  venus:{c:["alquimia", "astro", "magia"],
    u:"Escribir «cobre» en las recetas y el planeta en los horóscopos.",
    m:"Los talismanes de Venus se hacían en cobre, en viernes, para el amor, la amistad y la reconciliación.",
    h:"Linneo lo usó en 1751 para indicar lo femenino en botánica, y hoy es el signo biológico de la hembra."},
  marte:{c:["alquimia", "astro", "magia"],
    u:"Escribir «hierro» en las recetas y el planeta en los horóscopos.",
    m:"Los talismanes de Marte se forjaban en hierro, en martes, para el valor y la defensa.",
    h:"Linneo lo usó para lo masculino, y hoy es el signo biológico del macho."},
  jupiter:{c:["alquimia", "astro", "magia"],
    u:"Escribir «estaño» en las recetas y el planeta en los horóscopos.",
    m:"Los talismanes de Júpiter se hacían en estaño, en jueves, para la prosperidad, la justicia y los honores.",
    h:"Signo astronómico del planeta Júpiter."},
  saturno:{c:["alquimia", "astro", "magia"],
    u:"Escribir «plomo» en las recetas y el planeta en los horóscopos. En la Obra marcaba la ennegrecida fase inicial.",
    m:"Los talismanes de Saturno, en plomo y en sábado, buscaban protección, constancia y larga vida; Ficino aconsejaba a los melancólicos, hijos de Saturno, compensarlo con remedios solares y jupiterinos.",
    h:"Signo astronómico del planeta Saturno."},
  escuadra:{c:["inicia"],
    u:"Identificar a la masonería y recordar su enseñanza moral: obrar con rectitud y contener las pasiones dentro de límites.",
    m:"Sobre el altar de la logia se colocan la escuadra, el compás y el libro sagrado, las «tres grandes luces». La posición de las puntas del compás respecto de la escuadra cambia según el grado de aprendiz, compañero o maestro.",
    h:"Emblema de las logias de todo el mundo, en edificios, anillos y lápidas."},
  vesica:{c:["medita", "inicia"],
    u:"Construir figuras: geómetras y canteros la usaban para trazar triángulos equiláteros, ejes perpendiculares y arcos ojivales.",
    m:"En el arte medieval enmarca a Cristo o a la Virgen en majestad (la mandorla) y da forma a los sellos de obispos, abadías y cabildos.",
    h:"La geometría sagrada moderna la presenta como símbolo de la creación."},
  semilla:{c:["medita"],
    u:"En la Antigüedad era un motivo decorativo, en rosetas asirias y mosaicos romanos. No hay pruebas de un uso ritual antiguo.",
    m:"La Nueva Era la propone como imagen para meditar y la usa en joyería y en «rejillas» de cristales.",
    h:"Símbolo muy difundido de la geometría sagrada contemporánea."},
  tetractys:{c:["medita", "inicia"],
    u:"Fórmula de juramento de los pitagóricos, que juraban «por quien transmitió a nuestra alma la tetractys», y resumen de su doctrina del número.",
    m:"Servía para enseñar la armonía: las razones 2:1, 3:2 y 4:3 de sus filas dan la octava, la quinta y la cuarta. Los cabalistas cristianos la relacionaron con las cuatro letras del Tetragrámaton.",
    h:"Se usa en la enseñanza de la historia de la música y de la filosofía griega."},
  eneagrama:{c:["medita", "inicia"],
    u:"Herramienta de estudio en los grupos de Gurdjieff: un diagrama para analizar cualquier proceso completo, desde la digestión hasta la música.",
    m:"Sus alumnos lo estudiaban y lo bailaban: algunos «movimientos» de Gurdjieff se ejecutan recorriendo sus líneas trazadas en el suelo.",
    h:"Se usa sobre todo como test de personalidad de nueve tipos, sin una validación científica sólida."},
  triplediosa:{c:["magia", "medita"],
    u:"Representar a la Diosa en los rituales wiccanos y sus tres fases de la vida.",
    m:"Se lleva en diademas de sacerdotisas y se graba en altares; los ritos de luna llena (esbats) se acompasan con el ciclo lunar.",
    h:"Emblema central de la Wicca y del neopaganismo."},
  sator:{c:["proteccion", "curacion"],
    u:"Amuleto contra el fuego, la fiebre, la mordedura de perro rabioso y los partos difíciles.",
    m:"Se escribía en tablillas, muros de iglesias y amuletos; en Alemania se grababa en platos de madera que se arrojaban a los incendios para apagarlos, y en recetas medievales se escribía en pan para el enfermo.",
    h:"Curiosidad arqueológica y uno de los palíndromos más famosos."},
  abracadabra:{c:["curacion", "proteccion"],
    u:"Curar la fiebre: la palabra, que mengua letra a letra, hacía menguar la enfermedad.",
    m:"Según Sereno Samónico, se escribía en un pergamino en forma de triángulo y se colgaba del cuello del enfermo como amuleto.",
    h:"Hoy es la palabra de los ilusionistas."},
  sigilo:{c:["magia"],
    u:"Hacer que un deseo actúe sin la interferencia de la mente consciente.",
    m:"Se dibuja, se «carga» en un estado de concentración extrema (meditación, agotamiento, éxtasis) y después se destruye o se olvida a propósito.",
    h:"Técnica central de la magia del caos; muchos la practican hoy como ejercicio psicológico de intención."},
  wedjat:{c:["proteccion", "curacion"],
    u:"Proteger y sanar. Fue uno de los amuletos más comunes del antiguo Egipto, para vivos y muertos.",
    m:"Se fabricaba en loza, piedra y oro. En la momificación se colocaba una placa con el ojo sobre la incisión del embalsamamiento, y se pintaba en el costado de los ataúdes para que el difunto «viera» el mundo exterior.",
    h:"Amuleto, joya y tatuaje habitual; también lo usan grupos thelemitas."},
  triqueta:{c:["medita", "proteccion"],
    u:"Adornar y, en el arte cristiano, representar la Trinidad.",
    m:"Decora manuscritos iluminados, cruces de piedra y piedras rúnicas escandinavas.",
    h:"Emblema neopagano y wiccano; la serie Embrujadas (1998) la hizo muy popular."},
  lemniscata:{c:["medita"],
    u:"En matemáticas, el infinito. En el esoterismo moderno, el dominio de la voluntad sobre las fuerzas de la vida.",
    m:"Aparece como sombrero del Mago y de la Fuerza en el tarot de Waite y Smith, y los manuales la leen como vida eterna y equilibrio.",
    h:"Uno de los símbolos más tatuados del mundo."},
  cuadratura:{c:["alquimia", "medita"],
    u:"Ilustrar un enigma alquímico: cómo reunir los contrarios en la unidad de la piedra filosofal.",
    m:"Se meditaba como emblema, leyendo su lema y su grabado; Maier acompañó cada emblema de su libro con un epigrama y una fuga musical para escucharlos juntos.",
    h:"Jung lo usó como ejemplo de mandala de la totalidad."},
  tripletau:{c:["inicia"],
    u:"Distintivo de los masones del Arco Real.",
    m:"Se lleva en la joya y en el mandil del grado, y su ritual lo explica como signo del templo de Jerusalén y de la Divinidad.",
    h:"Sigue en uso en los capítulos del Arco Real."},
  ishtar:{c:["astro", "proteccion"],
    u:"Poner a la diosa como garante: en los kudurrus, mojones de donación de tierras, aparecía junto al Sol y la Luna para proteger el contrato con amenazas divinas.",
    m:"Se grababa en sellos cilíndricos y estelas reales. Las apariciones de la estrella de la mañana y de la tarde se anotaban como presagios, como en la tablilla de Venus de Ammisaduqa.",
    h:"Antecedente de la astrología occidental; su estrella de ocho puntas reaparece en el neopaganismo."}
};
const symDraw = svg => svg.replace(/<(path|line|circle|polyline|polygon|rect|ellipse)\b/g, '<$1 pathLength="1"');
const SALA = {q:"", uso:null, mode:"ver", qz:null};
const symMask = (t, s) => s.n.split(/\s*·\s*/).reduce((a, n) => a.replace(new RegExp(n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "este signo"), t);
function salaQ(){
  const pool = D.sim.filter(s => SYMU[s.id]), r = pick(pool), t = rnd(2);
  const opts = shuf([r, ...shuf(pool.filter(s => s.id !== r.id)).slice(0, 3)]);
  SALA.qz = {...(SALA.qz || {ok:0, n:0}), r, t, opts, ans:null};
}
openSala = function(){
  $("#sala").hidden = false;
  const cs = [...new Set(D.sim.flatMap(s => s.corr))];
  $("#salaF").innerHTML = `<div class="sl-top"><div class="sl-m"><button class="${SALA.mode === "ver" ? "on" : ""}" data-sm="ver">EXPLORAR</button><button class="${SALA.mode === "jugar" ? "on" : ""}" data-sm="jugar">ADIVINA EL SÍMBOLO</button></div>
      ${SALA.mode === "ver" ? `<input id="salaQ" type="search" placeholder="Buscar un símbolo o un uso…" value="${esc(SALA.q)}" aria-label="Buscar símbolo">` : ""}</div>
    ${SALA.mode === "ver" ? `<div class="sl-f"><span>PARA QUÉ SE USABA</span><button class="${!SALA.uso ? "on" : ""}" data-u="">Todos</button>${Object.entries(USO_CAT).map(([k, [n, g]]) => `<button class="${SALA.uso === k ? "on" : ""}" data-u="${k}"><i class="ug">${g}</i>${esc(n)}</button>`).join("")}</div>
    <div class="sl-f"><span>TRADICIÓN</span><button class="${!salaF ? "on" : ""}" data-c="">Todas</button>${cs.map(c => corrChip(c, salaF === c)).join("")}</div>` : ""}`;
  const qi = $("#salaQ"); if (qi) qi.oninput = e => { SALA.q = e.target.value; salaGrid(); };
  SALA.mode === "ver" ? salaGrid() : salaJuego();
};
function salaGrid(){
  const q = norm(SALA.q.trim());
  const list = D.sim.filter(s => (!salaF || s.corr.includes(salaF)) && (!SALA.uso || SYMU[s.id]?.c.includes(SALA.uso)) && (!q || norm(s.n + " " + s.sig + " " + (SYMU[s.id] ? SYMU[s.id].u + " " + SYMU[s.id].m : "")).includes(q)));
  $("#salaG").className = "sala-grid";
  $("#salaG").innerHTML = list.map(s => { const u = SYMU[s.id];
    return `<button class="sym" data-id="${s.id}">${symDraw(svgSym(s))}<b>${esc(s.n)}</b>${u ? `<span class="sy-c">${u.c.map(c => `<i title="${esc(USO_CAT[c][0])}">${USO_CAT[c][1]}</i>`).join("")}</span><span class="sx"><em>PARA QUÉ SE USABA</em>${esc(s1(u.u))}</span>` : `<span class="sx">${esc(s.sig.split(/(?<=[.:])\s/)[0])}</span>`}</button>`; }).join("") ||
    `<p class="hint" style="grid-column:1/-1">Ningún símbolo coincide con el filtro.</p>`;
}
const lc1 = t => t.charAt(0).toLowerCase() + t.slice(1);
function salaJuego(){
  if (!SALA.qz) salaQ();
  const Q = SALA.qz, r = Q.r, done = Q.ans != null;
  const optCls = s => done ? (s.id === r.id ? " ok" : s.id === Q.ans ? " ko" : " dim") : "";
  $("#salaG").className = "sala-grid sl-game";
  $("#salaG").innerHTML = `<div class="sg-q">
      <div class="sg-h"><span class="lb">PREGUNTA ${Q.n + (done ? 0 : 1)} · ACIERTOS ${Q.ok}</span>
      ${Q.t ? `<h3>¿Qué símbolo se usaba así?</h3><blockquote>${esc(symMask(SYMU[r.id].u, r))}</blockquote>` : `<h3>¿Cómo se llama este símbolo?</h3><div class="sg-big">${svgSym(r)}</div>`}</div>
      <div class="sg-o${Q.t ? " sym4" : ""}">${Q.opts.map((s, i) => Q.t
        ? `<button class="sym${optCls(s)}" data-qa="${s.id}" ${done ? "disabled" : ""}><span class="sg-k">${i + 1}</span>${svgSym(s)}${done ? `<b>${esc(s.n)}</b>` : ""}</button>`
        : `<button class="btn sg-n${optCls(s)}" data-qa="${s.id}" ${done ? "disabled" : ""}><span class="sg-k">${i + 1}</span>${esc(s.n)}</button>`).join("")}</div>
      ${done ? `<div class="sg-r"><p><b>${Q.ans === r.id ? "¡Correcto!" : "No era ese."}</b> ${esc(r.n)}: ${esc(SYMU[r.id].u)}</p>
        <div class="tr-a"><button class="btn pri" data-qn="1">SIGUIENTE →</button><button class="btn" data-qo="${r.id}">VER LA FICHA</button></div></div>` : `<p class="hint">Teclas 1–4 para responder.</p>`}
    </div>`;
}
function salaClick(e){
  const b = e.target.closest("[data-qa],[data-qn],[data-qo],.sym[data-id]"); if (!b) return;
  if (b.dataset.qa){ const Q = SALA.qz; if (Q.ans != null) return; Q.ans = b.dataset.qa; Q.n++; if (Q.ans === Q.r.id) Q.ok++; salaJuego(); return; }
  if (b.dataset.qn){ salaQ(); salaJuego(); return; }
  if (b.dataset.qo){ open("s", b.dataset.qo); return; }
  if (b.dataset.id) open("s", b.dataset.id);
}
function symAnim(el){ const s = el?.querySelector("svg"); if (!s) return; s.classList.remove("draw"); void s.getBoundingClientRect(); s.classList.add("draw"); }
const _openS = open;
open = function(k, id, fly){
  _openS(k, id, fly);
  if (k !== "s") return;
  const u = SYMU[id], B = $("#dsB"); if (!u) return;
  const first = B.querySelector(".ds-sec");
  first?.insertAdjacentHTML("afterend", sec("PARA QUÉ SE USABA", `<div class="sy-c big">${u.c.map(c => `<span class="chip"><i class="ug">${USO_CAT[c][1]}</i>${esc(USO_CAT[c][0])}</span>`).join("")}</div><p>${esc(u.u)}</p>`) +
    sec("CÓMO Y DÓNDE SE USABA", `<p>${esc(u.m)}</p>`) + sec("HOY", `<p>${esc(u.h)}</p>`));
  const hero = B.querySelector(".ds-img.sym");
  if (hero){ hero.innerHTML = symDraw(hero.innerHTML); hero.title = "Toca para volver a trazarlo"; hero.setAttribute("role", "button"); hero.tabIndex = 0; hero.onclick = hero.onkeydown = ev => { if (ev.type === "keydown" && ev.key !== "Enter" && ev.key !== " ") return; symAnim(hero); }; symAnim(hero); }
  if (typeof glLink === "function") glLink(B);
};
const _bindUIS = bindUI;
bindUI = function(){
  _bindUIS();
  $("#salaG").onclick = salaClick;
  $("#salaF").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.sm){ SALA.mode = b.dataset.sm; if (SALA.mode === "jugar"){ SALA.qz = null; salaQ(); } openSala(); return; }
    if (b.dataset.u !== undefined){ SALA.uso = b.dataset.u || null; openSala(); return; }
    if (b.dataset.c !== undefined){ salaF = b.dataset.c || null; openSala(); }
  };
  $("#salaG").addEventListener("mouseover", e => { const s = e.target.closest(".sl-game") ? null : e.target.closest(".sym"); if (s && !s.contains(e.relatedTarget)) symAnim(s); });
  document.addEventListener("keydown", e => {
    if ($("#sala").hidden || SALA.mode !== "jugar" || e.target.matches?.("input,textarea,select")) return;
    if (/^[1-4]$/.test(e.key)){ e.stopPropagation(); $(`#salaG [data-qa]:nth-child(${e.key})`)?.click(); }
    if (e.key === "Enter" && SALA.qz?.ans != null){ e.preventDefault(); e.stopPropagation(); $("#salaG [data-qn]")?.click(); }
  }, true);
  $("#sala .sala-h p").textContent = "Signos de la tradición esotérica: qué significaban, para qué se usaban y dónde aparecen. Pasa el ratón para ver cómo se trazan; toca uno para abrir su ficha, o pon a prueba lo aprendido.";
};
if (typeof DESC !== "undefined") DESC.simbolos = "Qué significaba cada signo y para qué se usaba, con juego";
if (typeof EN !== "undefined") Object.assign(EN, {"EXPLORAR":"EXPLORE", "ADIVINA EL SÍMBOLO":"GUESS THE SYMBOL", "PARA QUÉ SE USABA":"WHAT IT WAS USED FOR", "TRADICIÓN":"TRADITION", "CÓMO Y DÓNDE SE USABA":"HOW AND WHERE IT WAS USED", "HOY":"TODAY", "SIGUIENTE →":"NEXT →", "VER LA FICHA":"OPEN ENTRY", "Todos":"All", "Todas":"All", "Se usaba para":"Used to", "¿Qué símbolo se usaba así?":"Which symbol was used like this?", "¿Cómo se llama este símbolo?":"What is this symbol called?", "Buscar un símbolo o un uso…":"Search a symbol or a use…"});
