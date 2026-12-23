/* ARCANUM · quinta ampliación: aprender jugando.
   Memoria (tarjetas con repetición espaciada), crónicas interactivas, laboratorio alquímico,
   música de las esferas e itinerarios de aprendizaje. Se carga después de ia.js. */
"use strict";

/* ═══════════════ MEMORIA: TARJETAS CON REPETICIÓN ESPACIADA ═══════════════ */
// Sistema de Leitner: cada acierto sube la tarjeta de caja y la aleja en el tiempo.
const LEIT = [0, 1, 3, 7, 16, 35];
const MEM = JSON.parse(localStorage.getItem("arcanum.mem") || "{}");
const memSave = () => localStorage.setItem("arcanum.mem", JSON.stringify(MEM));
const diaN = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const MAZOS = {
  arcanos:["Arcanos mayores", "El nombre, la letra hebrea, la atribución y el sentido de los 22 arcanos", () => D.tar.map(a => ({k:a.id, f:`<div class="mf-card">${tcard(a)}</div><p class="mf-q">¿Qué carta es y qué significa?</p>`, b:`<b>${esc(a.n)}</b><p>Letra ${esc(a.letra)} ${a.heb} · ${esc(a.atr)}</p><p>${esc(D.sig?.[a.id]?.d || a.sig)}</p>`, go:"a:" + a.id}))],
  simbolos:["Símbolos", "Reconoce los 39 signos de la sala de símbolos", () => D.sim.map(s => ({k:s.id, f:`<div class="mf-sym">${svgSym(s)}</div><p class="mf-q">¿Qué símbolo es?</p>`, b:`<b>${esc(s.n)}</b><p>${esc(s1(s.sig))}</p>${typeof SYMU !== "undefined" && SYMU[s.id] ? `<p class="mf-x">Se usaba para ${esc(SYMU[s.id].u.replace(/\.$/, "").replace(/^./, c => c.toLowerCase()))}.</p>` : ""}`, go:"s:" + s.id}))],
  glosario:["Glosario", "Los términos clave del esoterismo y su definición", () => (D.glo || []).map(g => ({k:g.t, f:`<p class="mf-big">${esc(g.t)}</p><p class="mf-q">¿Qué significa?</p>`, b:`<p>${esc(g.d)}</p>`}))],
  planetas:["Planetas y correspondencias", "Metal, día, sefirá, arcángel y color de los siete planetas clásicos", () => PLAN.map(p => ({k:p[0], f:`<p class="mf-glyph">${D.astro.planetas.find(x => x.id === p[0])?.g || ""}</p><p class="mf-big">${esc(p[1])}</p><p class="mf-q">¿Su metal, su día y su sefirá?</p>`, b:`<p><b>${esc(p[2])}</b> · ${esc(p[3])} · ${esc(p[4])}</p><p>Arcángel ${esc(p[5])} · color ${esc(p[6].toLowerCase())}</p>`, go:"z:p-" + p[0]}))],
  signos:["Signos del zodiaco", "Elemento, modalidad, regente y fechas de cada signo", () => D.astro.signos.map(z => ({k:z.id, f:`<p class="mf-glyph">${z.g}</p><p class="mf-q">¿Qué signo es? ¿Elemento y regente?</p>`, b:`<b>${esc(z.n)}</b><p>${esc(z.el)} · ${esc(z.mod)} · regente ${esc(z.reg)}</p><p class="mf-x">${esc(z.fechas)} · ${esc(z.clave)}</p>`, go:"z:s-" + z.id}))],
  sefirot:["Sefirot", "Las diez esferas del Árbol de la Vida", () => D.sef.map(f => ({k:f.id, f:`<p class="mf-big">${f.num}</p><p class="mf-heb">${f.heb}</p><p class="mf-q">¿Qué sefirá es y qué significa?</p>`, b:`<b>${esc(f.k)} · ${esc(f.n)}</b><p>Esfera: ${esc(f.esf)} · pilar del ${esc(f.pilar.toLowerCase())}</p><p class="mf-x">${esc(s1(f.res))}</p>`, go:"f:" + f.id}))],
  runas:["Runas", "Las 24 runas del futhark antiguo", () => RUNAS.map(r => ({k:r[0], f:`<div class="mf-rune">${runaSVG(r)}</div><p class="mf-q">¿Qué runa es y qué significa su nombre?</p>`, b:`<b>${esc(r[1])}</b><p>Sonido «${esc(r[2])}» · «${esc(r[3])}»</p><p class="mf-x">${esc(r[6])}</p>`}))],
  trigramas:["Trigramas del I Ching", "Los ocho trigramas y su imagen natural", () => TRIG.map(t => ({k:t[0], f:`<p class="mf-glyph">${t[1]}</p><p class="mf-q">¿Qué trigrama es?</p>`, b:`<b>${esc(t[2])}</b><p>Nombre chino: ${esc({qian:"Qián", dui:"Duì", li:"Lí", zhen:"Zhèn", xun:"Xùn", kan:"Kǎn", gen:"Gèn", kun:"Kūn"}[t[0]])}</p><p class="mf-x">Líneas de abajo arriba: ${[...t[3]].map(c => c === "1" ? "entera" : "partida").join(", ")}</p>`}))],
  figuras:["Figuras", "Fechas y papel de las figuras del atlas", () => D.per.filter(p => p.y0 != null).map(p => ({k:p.id, f:`<p class="mf-big">${esc(p.n)}</p><p class="mf-q">¿Cuándo vivió y por qué es importante?</p>`, b:`<p><b>${esc(p.a)}</b> · ${esc(p.rol)}</p><p class="mf-x">${esc(s1(p.res))}</p>`, go:"p:" + p.id}))]
};
const memKey = (d, k) => d + ":" + k;
function memEstado(d){
  const cs = MAZOS[d][2](), hoy = diaN();
  let nuevas = 0, pend = 0, dom = 0;
  cs.forEach(c => { const s = MEM[memKey(d, c.k)]; if (!s) nuevas++; else { if (s.due <= hoy) pend++; if (s.b >= 4) dom++; } });
  return {total:cs.length, nuevas, pend, dom};
}
const MS = {d:null, cola:[], i:0, vuelta:false, ok:0, fallo:0};
function memSesion(d){
  const hoy = diaN(), cs = MAZOS[d][2]();
  const pend = shuf(cs.filter(c => MEM[memKey(d, c.k)] && MEM[memKey(d, c.k)].due <= hoy));
  const nuevas = shuf(cs.filter(c => !MEM[memKey(d, c.k)])).slice(0, Math.max(0, 12 - pend.length));
  Object.assign(MS, {d, cola:[...pend, ...nuevas].slice(0, 20), i:0, vuelta:false, ok:0, fallo:0});
}
function memResp(nota){
  const c = MS.cola[MS.i], key = memKey(MS.d, c.k), s = MEM[key] || {b:0, due:0, n:0}, hoy = diaN();
  if (nota === 0){ s.b = 0; s.due = hoy; MS.fallo++; MS.cola.push(c); }
  else { s.b = Math.min(LEIT.length - 1, s.b + nota); s.due = hoy + LEIT[s.b]; MS.ok++; }
  s.n++; MEM[key] = s; memSave(); progReg("mem");
  MS.i++; MS.vuelta = false; renderMemoria();
}
function renderMemoria(){
  const B = $("#panelB");
  if (!MS.d){
    const st = Object.fromEntries(Object.keys(MAZOS).map(d => [d, memEstado(d)]));
    const totPend = Object.values(st).reduce((a, s) => a + s.pend, 0);
    B.innerHTML = `<p class="hint">Tarjetas de estudio con repetición espaciada: lo que aciertas vuelve dentro de 1, 3, 7, 16 y 35 días; lo que fallas, enseguida. Es la técnica más eficaz para memorizar a largo plazo, y la usaban ya los «palacios de la memoria» renacentistas en otra forma. Unos minutos al día bastan.</p>
      <div class="nat-hero"><span class="lb">HOY</span><h3>${totPend ? `${totPend} tarjetas por repasar` : "Todo al día"}</h3><p>${totPend ? "Empieza por el mazo con más tarjetas pendientes." : "Puedes aprender tarjetas nuevas en cualquier mazo."}</p></div>
      ${Object.entries(MAZOS).map(([d, [n, desc]]) => { const s = st[d]; return `<button class="item mz-i" data-mz="${d}"><span class="mz-ring" style="--p:${s.dom / s.total * 100}"><b>${Math.round(s.dom / s.total * 100)}%</b></span><span class="tx"><b>${esc(n)}</b><span>${esc(desc)}</span><span class="mz-st">${s.pend ? `<em>${s.pend} por repasar</em> · ` : ""}${s.nuevas} nuevas · ${s.dom}/${s.total} dominadas</span></span></button>`; }).join("")}
      <p class="fnote pad2">«Dominada» quiere decir que ha subido a la caja 4 de 5: la has acertado varias veces seguidas, con días de separación.</p>`;
    B.onclick = e => { const b = e.target.closest("[data-mz]"); if (!b) return; memSesion(b.dataset.mz); renderMemoria(); };
    return;
  }
  const [n] = MAZOS[MS.d];
  if (MS.i >= MS.cola.length){
    const s = memEstado(MS.d);
    B.innerHTML = `<div class="qz-end"><span class="lb">${esc(n.toUpperCase())}</span><b>${MS.ok}</b><p>${MS.cola.length ? `aciertos en esta sesión${MS.fallo ? `, ${MS.fallo} repeticiones` : ""}.` : "No había tarjetas pendientes."}</p><p class="fnote">${s.dom} de ${s.total} dominadas · ${s.nuevas} nuevas por aprender</p>
      <div class="ds-acts tir-acts" style="justify-content:center"><button class="btn pri" data-otra="1">${s.nuevas || s.pend ? "SEGUIR CON ESTE MAZO" : "REPASAR OTRA VEZ"}</button><button class="btn" data-salir="1">TODOS LOS MAZOS</button></div></div>`;
    B.onclick = e => { const b = e.target.closest("[data-otra],[data-salir]"); if (!b) return; if (b.dataset.otra){ memSesion(MS.d); if (!MS.cola.length) MS.cola = shuf(MAZOS[MS.d][2]()).slice(0, 10); } else MS.d = null; renderMemoria(); };
    return;
  }
  const c = MS.cola[MS.i], s = MEM[memKey(MS.d, c.k)];
  B.innerHTML = `<div class="mf-top"><button class="cl" data-salir="1">← Mazos</button><span>${esc(n)} · ${MS.i + 1} / ${MS.cola.length}</span><span>${s ? "caja " + (s.b + 1) : "nueva"}</span></div>
    <div class="qz-bar"><i style="width:${MS.i / MS.cola.length * 100}%"></i></div>
    <div class="mf${MS.vuelta ? " vuelta" : ""}" id="mf" tabindex="0" role="button" aria-label="Dar la vuelta a la tarjeta"><div class="mf-in"><div class="mf-a">${c.f}</div><div class="mf-b">${c.b}${c.go ? `<button class="cl" data-go="${c.go}">ver la ficha →</button>` : ""}</div></div></div>
    ${MS.vuelta ? `<p class="mf-h">¿La sabías?</p><div class="mf-r"><button class="btn" data-nota="0"><kbd>1</kbd> Otra vez</button><button class="btn" data-nota="1"><kbd>2</kbd> Bien</button><button class="btn pri" data-nota="2"><kbd>3</kbd> Fácil</button></div>`
      : `<div class="mf-r"><button class="btn pri" data-girar="1">MOSTRAR LA RESPUESTA <kbd>espacio</kbd></button></div>`}`;
  B.onclick = e => {
    const b = e.target.closest("[data-salir],[data-nota],[data-girar],[data-go],#mf"); if (!b) return;
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.salir){ MS.d = null; renderMemoria(); return; }
    if (b.dataset.nota) return memResp(+b.dataset.nota);
    if (!MS.vuelta){ MS.vuelta = true; renderMemoria(); }
  };
}
document.addEventListener("keydown", e => {
  if (S.panel !== "memoria" || !MS.d || MS.i >= MS.cola.length || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
  if (e.key === " " && !MS.vuelta){ e.preventDefault(); MS.vuelta = true; renderMemoria(); }
  else if (MS.vuelta && ["1", "2", "3"].includes(e.key)){ e.preventDefault(); memResp(+e.key - 1); }
}, true);

/* ═══════════════ CRÓNICAS: HISTORIAS INTERACTIVAS ═══════════════ */
// Cada escena: t = texto, ch = opciones [texto, destino], dato = lo que dice la historia, go = fichas, fly = lugar del mapa
const CRON = {
  praga:{n:"Praga, 1584: el mago y el emperador", sub:"Acompaña a John Dee y Edward Kelley a la corte de Rodolfo II", ini:"a", fin:"Has seguido a Dee y Kelley desde Inglaterra hasta Bohemia.",
    esc:{
      a:{t:"Septiembre de 1583. John Dee, matemático y astrólogo de la reina Isabel, abandona su casa de Mortlake con su familia, su biblioteca a medio embalar y su vidente, Edward Kelley. Les acompaña un noble polaco, Olbracht Łaski, que les ha prometido protección. Dee lleva consigo los registros de sus conversaciones con los ángeles.", ch:[["Mirar atrás, hacia la biblioteca", "a2"], ["Seguir el camino hacia Polonia", "b"]], go:["p:dee", "p:kelley"], fly:"mortlake",
        dato:"Dee reunió una de las mayores bibliotecas privadas de Inglaterra: unos 3 000 libros y 1 000 manuscritos. Durante su ausencia fue saqueada en parte."},
      a2:{t:"Desde el río, la casa de Mortlake se pierde entre la niebla. Dee no lo sabe aún, pero cuando vuelva, seis años después, encontrará la biblioteca saqueada: libros vendidos, instrumentos robados. Nunca se recuperará del todo.", ch:[["Continuar el viaje", "b"]], go:["l:mortlake"],
        dato:"El catálogo de la biblioteca que Dee redactó en 1583 se conserva y ha permitido identificar centenares de sus libros, hoy repartidos por bibliotecas de todo el mundo."},
      b:{t:"Cracovia, 1584. Łaski se ha arruinado y no puede mantenerlos. En las sesiones con la piedra de obsidiana, los ángeles, a través de Kelley, piden a Dee que busque a un soberano más poderoso: el emperador Rodolfo II, en Praga, el monarca más aficionado a la alquimia de Europa.", ch:[["Pedir audiencia al emperador", "c"], ["Preguntar antes a los ángeles", "b2"]], go:["t:enoquiano"],
        dato:"Las conversaciones angélicas de Dee y Kelley produjeron un idioma completo, el enoquiano, con su alfabeto y sus «llamadas». Se conservan en los manuscritos de Dee en la British Library."},
      b2:{t:"Kelley mira la piedra. Dice ver a un ángel que dicta, letra a letra, tablas de cuadrados con caracteres extraños. Dee lo anota todo con paciencia de matemático. Los críticos de la época, y muchos historiadores, sospecharán que Kelley lo inventaba; otros señalan la coherencia interna del idioma.", ch:[["Partir hacia Praga", "c"]], go:["t:enoquiano", "p:kelley"],
        dato:"Kelley había sido acusado de falsificación en Inglaterra y, según una tradición no confirmada, le habían cortado las orejas por ello. Siempre llevaba un gorro que le cubría la cabeza."},
      c:{t:"Praga, 3 de septiembre de 1584. Dee es recibido por Rodolfo II en el castillo. Le habla de su libro, la <i>Monas hieroglyphica</i>, que había dedicado al padre del emperador, y le transmite el mensaje de los ángeles: debe arrepentirse de sus pecados. Rodolfo escucha con cortesía, pero no se compromete a nada.", ch:[["Buscar el favor del emperador con alquimia", "d"], ["Recorrer la Praga de Rodolfo", "c2"]], go:["x:monas"], fly:"praga",
        dato:"La Monas hieroglyphica (1564) condensa en un solo signo el Sol, la Luna, los elementos y el fuego. Dee la consideraba la clave de toda la sabiduría."},
      c2:{t:"El castillo es una maravilla: la Kunstkammer de Rodolfo guarda cuernos de unicornio (de narval), autómatas, piedras bezoar, relojes astronómicos y cuadros de Arcimboldo. Por los pasillos se cruzan astrónomos, alquimistas, pintores y charlatanes. Tycho Brahe y Johannes Kepler trabajarán aquí pocos años después.", ch:[["Volver a la corte", "d"]], go:["l:praga"],
        dato:"Rodolfo compró, según una carta de 1665, un manuscrito misterioso por 600 ducados: muchos creen que es el manuscrito Voynich. Que se lo vendiera Dee es una hipótesis sin pruebas."},
      d:{t:"Kelley empieza a ganar fama por su cuenta como alquimista: afirma poseer un polvo rojo capaz de transmutar metales. Mientras tanto, el nuncio del papa acusa a los ingleses de nigromancia. En mayo de 1586, un decreto imperial los expulsa de Praga.", ch:[["Buscar refugio en el sur de Bohemia", "e"]], go:["t:voynich"],
        dato:"Los ingleses encontraron protección en el conde Vilém de Rožmberk, gran aficionado a la alquimia, que los acogió en su castillo de Třeboň."},
      e:{t:"Třeboň, abril de 1587. En una sesión, Kelley anuncia que el ángel Madimi ordena a los dos hombres compartirlo todo, incluidas sus esposas. Dee, atormentado, acaba aceptando y firma el pacto. Es el principio del fin de su colaboración.", ch:[["Seguir a Dee de vuelta a Inglaterra", "f"], ["Quedarse con Kelley en Bohemia", "g"]],
        dato:"Dee anotó el episodio con detalle en sus diarios. Muchos historiadores lo leen como una maniobra de Kelley para romper la sociedad o para poner a prueba la obediencia de Dee."},
      f:{t:"1589. Dee vuelve a Inglaterra y encuentra Mortlake saqueada. Isabel le da un cargo modesto en Manchester. Muere pobre en 1608 o 1609. Su reputación de mago oscurecerá durante siglos la de matemático, hasta que los historiadores del siglo XX la rehabiliten.", ch:[["Terminar la crónica", "fin"]], go:["p:dee", "p:yates"],
        dato:"Frances Yates, en los años sesenta y setenta, presentó a Dee como un filósofo renacentista y no como un charlatán. Hoy se le estudia como matemático, anticuario y consejero de la expansión inglesa."},
      g:{t:"Kelley se queda. Rodolfo lo nombra caballero en 1590: ahora es «sir Edward Kelley». Pero el emperador espera oro que nunca llega. En 1591 lo encarcela; liberado, vuelve a caer en desgracia, y muere hacia 1597 o 1598, según la leyenda al intentar escapar de una torre.", ch:[["Terminar la crónica", "fin"]], go:["p:kelley"],
        dato:"La muerte de Kelley está mal documentada. La versión de la caída desde una torre, con una pierna rota, procede de relatos posteriores."}
    }, pregs:[["¿Qué emperador recibió a Dee en Praga?", "Rodolfo II", ["Carlos V", "Felipe II", "Maximiliano II"]], ["¿Cómo se llama el idioma que dictaron los «ángeles»?", "Enoquiano", ["Adámico", "Hermético", "Sefirótico"]], ["¿Qué noble acogió a Dee y Kelley en Třeboň?", "Vilém de Rožmberk", ["Olbracht Łaski", "Tycho Brahe", "Wallenstein"]]]},
  londres:{n:"Londres, 1888: el nacimiento de la Golden Dawn", sub:"Descifra el manuscrito y entra en la orden mágica más influyente", ini:"a", fin:"Has asistido al nacimiento y a la ruptura de la Golden Dawn.",
    esc:{
      a:{t:"Londres, 1887. William Wynn Westcott, médico forense y masón, tiene entre las manos unas sesenta hojas escritas en una cifra extraña. Dice haberlas recibido de un clérigo masón. Descubre que la clave es un alfabeto cifrado del abad Tritemio, publicado en 1518.", ch:[["Descifrar el manuscrito", "b"], ["Preguntarse de dónde vienen las hojas", "a2"]], go:["p:westcott", "t:cifrados"],
        dato:"Los «manuscritos cifrados» contienen esbozos de cinco rituales de iniciación. Su origen sigue debatido; el análisis de la filigrana del papel apunta a mediados o finales del siglo XIX."},
      a2:{t:"Westcott cuenta que entre las hojas había una dirección: la de una adepta alemana, Anna Sprengel, de Núremberg. Le escribe, y ella responde autorizándole a fundar un templo. Más tarde, la adepta «muere» oportunamente. Nadie la verá nunca.", ch:[["Descifrar el manuscrito", "b"]],
        dato:"Casi todos los historiadores creen que las cartas de Sprengel las escribió el propio Westcott, para dar a la nueva orden un linaje que no tenía."},
      b:{t:"El texto descifrado describe rituales de iniciación en grados que siguen el Árbol de la Vida, del Neófito al Adepto. Westcott llama a dos colegas: Samuel Liddell Mathers, un erudito excéntrico obsesionado con la magia, y William Robert Woodman. Mathers convierte los esbozos en ceremonias completas.", ch:[["Asistir a la fundación", "c"]], go:["p:mathers", "f:malkuth"],
        dato:"Los grados de la Golden Dawn corresponden a las sefirot: Celador (1=10) a Malkuth, Teórico (2=9) a Yesod, y así hacia arriba. Son los mismos grados que usa la sección «Tu progreso» de ARCANUM."},
      c:{t:"1 de marzo de 1888. Se funda el templo Isis-Urania de la Orden Hermética de la Aurora Dorada. A diferencia de la masonería, admite mujeres en igualdad. Entre las primeras iniciadas está Mina Bergson, pintora y hermana del filósofo Henri Bergson, que se casará con Mathers y tomará el nombre de Moina.", ch:[["Seguir a un poeta irlandés", "d"], ["Estudiar el sistema de la orden", "c2"]], go:["p:moina"],
        dato:"La Golden Dawn llegó a tener más de trescientos miembros en sus distintos templos en Londres, Edimburgo, Bradford, Weston-super-Mare y París."},
      c2:{t:"El sistema reúne todo lo que el ocultismo había acumulado: cábala, astrología, geomancia, tarot, alquimia, magia enoquiana de Dee y Kelley, invocaciones egipcias. Cada carta del tarot se asigna a un sendero del Árbol de la Vida, cada uno con su letra hebrea. Es una síntesis nueva presentada como antigua.", ch:[["Seguir a un poeta irlandés", "d"]], go:["sec:arbol", "sec:corresp"],
        dato:"De este sistema de correspondencias derivan el tarot Rider-Waite-Smith (1909) y el de Thoth de Crowley (1944), los más usados hoy."},
      d:{t:"1890. William Butler Yeats, joven poeta, entra en la orden. Durante décadas practicará sus rituales y su simbolismo impregnará su obra. Con él llegan actrices como Florence Farr, artistas y profesionales de la clase media londinense en busca de experiencia espiritual.", ch:[["Ver llegar a un nuevo iniciado", "e"]], go:["p:yeats"],
        dato:"Yeats recibió el Premio Nobel de Literatura en 1923. Su libro «Una visión» (1925) desarrolla un sistema simbólico nacido en parte de la escritura automática de su esposa, Georgie Hyde-Lees, también miembro de la orden."},
      e:{t:"1898. Ingresa un joven rico y arrogante, Aleister Crowley. Asciende deprisa, pero los adeptos de Londres, incluido Yeats, se niegan a admitirlo en el grado superior. Mathers, que vive en París y gobierna la orden de forma cada vez más autoritaria, lo inicia por su cuenta.", ch:[["Presenciar la batalla de Blythe Road", "f"]], go:["p:crowley"], fly:"boleskine",
        dato:"Al año siguiente, en 1899, Crowley compró Boleskine House, junto al lago Ness, para practicar la operación de Abramelín."},
      f:{t:"Abril de 1900. Los miembros de Londres se rebelan contra Mathers. Crowley, enviado por él, intenta apoderarse de la sede de la calle Blythe Road con una máscara negra, una cruz de rosas y una daga. La policía interviene. Poco después, la orden se divide en varios grupos rivales.", ch:[["Terminar la crónica", "fin"]], go:["p:mathers", "p:crowley"],
        dato:"De las ruinas de la Golden Dawn salieron la Stella Matutina, el Alpha et Omega de Mathers y, por otra vía, la A∴A∴ que Crowley fundó en 1907."}
    }, pregs:[["¿En qué año se fundó el templo Isis-Urania?", "1888", ["1875", "1898", "1904"]], ["¿Qué adepta alemana, probablemente inventada, autorizó la fundación?", "Anna Sprengel", ["Moina Mathers", "Florence Farr", "Helena Blavatsky"]], ["¿Qué poeta, futuro Nobel, fue miembro de la orden?", "W. B. Yeats", ["T. S. Eliot", "Oscar Wilde", "Rudyard Kipling"]]]}
};
const CR = {id:null, e:null, vis:[], q:null};
function renderCronicas(){
  const B = $("#panelB");
  if (!CR.id){
    B.innerHTML = `<p class="hint">Historias interactivas basadas en hechos documentados. Tú eliges el camino; en cada escena, «Lo que dice la historia» separa lo comprobado de la leyenda. El mapa te acompaña y cada personaje enlaza con su ficha.</p>` +
      Object.entries(CRON).map(([id, c]) => { const done = PROG.usos["cronica:" + id]; return `<button class="item cr-i" data-cr="${id}"><span class="av bk">${done ? "✓" : "❦"}</span><span class="tx"><b>${esc(c.n)}</b><span>${esc(c.sub)} · ${Object.keys(c.esc).length} escenas</span></span></button>`; }).join("");
    B.onclick = e => { const b = e.target.closest("[data-cr]"); if (!b) return; CR.id = b.dataset.cr; CR.e = CRON[CR.id].ini; CR.vis = [CR.e]; CR.q = null; renderCronicas(); };
    return;
  }
  const C = CRON[CR.id];
  if (CR.e === "fin"){
    if (!CR.q) CR.q = {i:0, ok:0, ops:C.pregs.map(p => shuf([p[1], ...p[2]])), ans:null};
    const Q = CR.q, P = C.pregs[Q.i];
    B.innerHTML = `<div class="cr"><span class="lb">${esc(C.n.toUpperCase())}</span><h2>Fin de la crónica</h2><p class="cr-t">${esc(C.fin)} Has visitado ${CR.vis.length} de ${Object.keys(C.esc).length} escenas.</p>
      ${P ? `<div class="grp"><span>¿QUÉ RECUERDAS? · ${Q.i + 1} / ${C.pregs.length}</span></div><h3 class="cr-q">${esc(P[0])}</h3><div class="qz-o">${Q.ops[Q.i].map((o, i) => `<button class="qz-b${Q.ans != null ? (o === P[1] ? " ok" : i === Q.ans ? " ko" : " off") : ""}" data-cq="${i}" ${Q.ans != null ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>${Q.ans != null ? `<div class="ds-acts tir-acts"><button class="btn pri" data-cn="1">${Q.i < C.pregs.length - 1 ? "SIGUIENTE →" : "VER RESULTADO"}</button></div>` : ""}`
        : `<div class="qz-end"><b>${Q.ok} / ${C.pregs.length}</b><p>${Q.ok === C.pregs.length ? "Memoria de cronista." : "Vuelve a recorrer la historia por otro camino."}</p></div>
        <div class="ds-acts tir-acts" style="justify-content:center"><button class="btn pri" data-rei="1">RECORRER OTRO CAMINO</button><button class="btn" data-sal="1">OTRAS CRÓNICAS</button></div>`}</div>`;
  } else {
    const E = C.esc[CR.e], n = CR.vis.length;
    B.innerHTML = `<div class="cr"><button class="cl" data-sal="1">← Crónicas</button>
      <span class="lb">${esc(C.n.toUpperCase())} · ESCENA ${n}</span>
      <p class="cr-t">${E.t}</p>
      <details class="cr-d"><summary>Lo que dice la historia</summary><p>${esc(E.dato)}</p></details>
      ${E.go?.length ? `<div class="cr-go">${E.go.map(g => { const [k, id] = g.split(":"); const nm = k === "sec" ? SECC.find(s => s && s[0] === id)?.[1] : (IDX[k]?.[id]?.n || IDX[k]?.[id]?.k); return nm ? `<button class="cl" data-go="${g}">${esc(k === "sec" ? nm.charAt(0) + nm.slice(1).toLowerCase() : nm)}</button>` : ""; }).join("")}</div>` : ""}
      <div class="cr-ch">${E.ch.map(([t, to]) => `<button data-to="${to}"><span>→</span>${esc(t)}</button>`).join("")}</div></div>`;
    if (E.fly && IDX.l[E.fly]){ if (S.view !== "mapa") setView("mapa"); flyTo(IDX.l[E.fly].lon, IDX.l[E.fly].lat, 5); }
  }
  B.onclick = e => {
    const b = e.target.closest("[data-sal],[data-to],[data-go],[data-cq],[data-cn],[data-rei]"); if (!b) return;
    if (b.dataset.sal){ CR.id = null; renderCronicas(); return; }
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); if (k === "sec") togglePanel(id, true); else open(k, id); return; }
    if (b.dataset.to){ CR.e = b.dataset.to; if (CR.e !== "fin" && !CR.vis.includes(CR.e)) CR.vis.push(CR.e); if (CR.e === "fin") progReg("cronica:" + CR.id); renderCronicas(); B.scrollTop = 0; return; }
    if (b.dataset.cq){ const Q = CR.q; if (Q.ans != null) return; Q.ans = +b.dataset.cq; if (Q.ops[Q.i][Q.ans] === C.pregs[Q.i][1]) Q.ok++; renderCronicas(); return; }
    if (b.dataset.cn){ CR.q.i++; CR.q.ans = null; renderCronicas(); return; }
    if (b.dataset.rei){ CR.e = C.ini; CR.vis = [C.ini]; CR.q = null; renderCronicas(); }
  };
}

/* ═══════════════ LABORATORIO ALQUÍMICO: LAS DOCE PUERTAS DE RIPLEY ═══════════════ */
// George Ripley, «The Compound of Alchymy» (1471): la Obra en doce «puertas».
const PUERTAS = [
  ["Calcinación", "calcinacion", "Se quema la materia hasta reducirla a ceniza: se destruye su forma para liberar su esencia.", "Morir a lo que uno era.", "#3a2c22", 0],
  ["Disolución", "solucion", "La ceniza se disuelve en el «agua» filosófica: lo fijo se vuelve líquido.", "Ablandar lo rígido.", "#2a3442", 0],
  ["Separación", "separacion", "Se separan lo sutil y lo denso, como manda la Tabla de Esmeralda.", "Distinguir lo esencial de lo accesorio.", "#2e2a36", 0],
  ["Conjunción", "conjuncion", "Se unen de nuevo los opuestos purificados: el Sol y la Luna, el azufre y el mercurio, el rey y la reina.", "La unión de los contrarios.", "#262230", 1],
  ["Putrefacción", "putrefaccion", "El compuesto se ennegrece y se pudre: es la nigredo, la «cabeza de cuervo». Sin muerte no hay renacimiento.", "La noche oscura.", "#0b0a0c", 1],
  ["Congelación", "congelacion", "La materia empieza a blanquearse y a coagular: aparece la albedo, la blancura lunar.", "La purificación.", "#d9dbe0", 2],
  ["Cibación", "cibacion", "Se «alimenta» la materia con nuevas dosis de líquido, poco a poco, como a un niño.", "Nutrir lo que nace.", "#e4e2da", 2],
  ["Sublimación", "sublimacion", "Lo volátil sube y se condensa en lo alto del vaso: el cuerpo se espiritualiza.", "Elevar.", "#efe9da", 2],
  ["Fermentación", "fermentacion", "Se añade el «fermento», oro común, que da alma a la piedra: aparece la citrinitas, el amarilleo.", "Dar vida nueva.", "#d9a93c", 3],
  ["Exaltación", "exaltacion", "La materia se purifica en grado máximo y enrojece: es la rubedo, la obra al rojo.", "La plenitud.", "#b8322a", 4],
  ["Multiplicación", "multiplicacion", "La piedra se multiplica en virtud y cantidad, repitiendo el proceso.", "Compartir lo logrado.", "#c8283a", 4],
  ["Proyección", "proyeccion", "Una pizca de la piedra, proyectada sobre un metal fundido, lo transmuta en oro.", "Transformar el mundo.", "#e6b84a", 5]
];
const FASES_A = [["", "Materia prima"], ["", "Preparación"], ["NIGREDO", "La obra al negro"], ["ALBEDO", "La obra al blanco"], ["CITRINITAS", "La obra al amarillo"], ["RUBEDO", "La obra al rojo"], ["RUBEDO", "La piedra filosofal"]];
const LAB = {i:0, modo:"guiado", err:0, op:null};
function labSVG(){
  const p = LAB.i ? PUERTAS[LAB.i - 1] : null, col = p ? p[4] : "#4a3d2c", fase = p ? p[5] : 0;
  const burb = Array.from({length:10}, (_, k) => `<circle cx="${82 + (k * 37) % 56}" cy="${190 - (k * 13) % 40}" r="${2 + k % 3}" class="lb-bub" style="animation-delay:${k * .3}s"/>`).join("");
  return `<svg viewBox="0 0 220 260" class="lab-svg" aria-label="Huevo filosófico">
    <defs><radialGradient id="lbG" cx=".5" cy=".6"><stop offset="0" stop-color="${col}" stop-opacity="1"/><stop offset="1" stop-color="${col}" stop-opacity=".75"/></radialGradient></defs>
    <path d="M70 250h80l-10-22H80z" class="lb-hn"/><path d="M92 228c-4-10 10-12 6-20M118 228c4-10-10-12-6-20M105 228c0-8 6-10 2-18" class="lb-fire${LAB.i ? " on" : ""}"/>
    <ellipse cx="110" cy="150" rx="56" ry="64" class="lb-vaso"/><path d="M100 88V40h20v48" class="lb-vaso"/>
    <ellipse cx="110" cy="${160 - fase * 4}" rx="${48}" ry="${48 + fase * 2}" fill="url(#lbG)" class="lb-mat"/>
    ${fase === 2 || LAB.i === 8 ? `<path d="M96 60c4-8 24-8 28 0" class="lb-vap"/>` : ""}
    ${fase >= 1 ? burb : ""}
    ${LAB.i === 4 ? `<text x="110" y="156" class="lb-sym">☉☽</text>` : ""}
    ${fase === 5 ? `<circle cx="110" cy="150" r="20" class="lb-stone"/>` : ""}
  </svg>`;
}
function renderLaboratorio(){
  const p = LAB.i ? PUERTAS[LAB.i - 1] : null, fase = p ? p[5] + 1 : 0, sig = PUERTAS[LAB.i], hecho = LAB.i === PUERTAS.length;
  const ops = LAB.modo === "guiado" ? (sig ? [sig] : []) : sig ? shuf([sig, ...shuf(PUERTAS.filter(x => x !== sig)).slice(0, 3)]) : [];
  $("#panelB").innerHTML = `<p class="hint">Recorre la Gran Obra tal como la describió el canónigo inglés George Ripley en <i>The Compound of Alchymy</i> (1471): doce «puertas» que llevan la materia de la negrura al rojo de la piedra filosofal. Los alquimistas la leían también como una transformación del alma.</p>
    <div class="chips"><button class="${LAB.modo === "guiado" ? "on" : ""}" data-lm="guiado">Modo guiado</button><button class="${LAB.modo === "reto" ? "on" : ""}" data-lm="reto">Modo reto: elige la puerta correcta</button></div>
    <div class="lab">
      <div class="lab-v">${labSVG()}<span class="lb">${FASES_A[fase][0] || "&nbsp;"}</span><b>${FASES_A[fase][1]}</b></div>
      <div class="lab-p">${p ? `<span class="lb">PUERTA ${LAB.i} · ${esc(p[0].toUpperCase())}</span><p>${esc(p[2])}</p><p class="fnote">Lectura espiritual: ${esc(p[3])}</p>` : `<span class="lb">EL VASO SELLADO</span><p>En el «huevo filosófico» espera la materia prima, oscura y sin forma. El fuego del atanor está apagado.</p>`}
        ${LAB.err ? `<p class="lab-err">Esa no es la puerta que sigue. ${LAB.err} ${LAB.err === 1 ? "error" : "errores"}.</p>` : ""}</div>
    </div>
    <div class="lab-ops">${hecho ? `<div class="nat-hero"><span class="lb">LA OBRA COMPLETA</span><h3>☉ La piedra filosofal</h3><p>Has recorrido las doce puertas${LAB.modo === "reto" ? ` con ${LAB.err} ${LAB.err === 1 ? "error" : "errores"}` : ""}. Ripley avisaba de que la mayoría fracasaba por impaciencia: el fuego debía ser lento.</p></div><button class="btn pri" data-lr="1">EMPEZAR DE NUEVO</button>`
      : `<span class="lb">${LAB.modo === "guiado" ? "SIGUIENTE PUERTA" : "¿QUÉ OPERACIÓN SIGUE?"}</span>${ops.map(o => `<button class="btn${LAB.modo === "guiado" ? " pri" : ""}" data-op="${o[1]}">${esc(o[0])}</button>`).join("")}`}</div>
    <div class="lab-tl">${PUERTAS.map((x, k) => `<span class="${k < LAB.i ? "on" : ""}" style="--c:${x[4]}" title="${k + 1}. ${esc(x[0])}"></span>`).join("")}</div>
    <div class="grp"><span>LOS COLORES DE LA OBRA</span></div>
    <p class="hint">La secuencia de colores (negro, blanco, amarillo, rojo) viene de la alquimia griega de Zósimo de Panópolis; más tarde se redujo a tres, sin el amarillo. Las operaciones describen procesos reales de laboratorio, como la calcinación, la destilación o la sublimación, pero su orden y su número cambian de un autor a otro: Ripley da doce; otros, siete o catorce. Jung leyó todo el proceso como una imagen de la individuación psicológica.</p>
    <div class="ds-acts tir-acts"><button class="btn" data-go="p:zosimo">ZÓSIMO</button><button class="btn" data-go="p:maier">MICHAEL MAIER</button><button class="btn" data-go="x:esmeralda">TABLA DE ESMERALDA</button><button class="btn" data-sec="musica">MÚSICA DE LAS ESFERAS</button></div>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-lm],[data-op],[data-lr],[data-go],[data-sec]"); if (!b) return;
    if (b.dataset.lm){ LAB.modo = b.dataset.lm; LAB.i = 0; LAB.err = 0; }
    if (b.dataset.lr){ LAB.i = 0; LAB.err = 0; }
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.sec){ togglePanel(b.dataset.sec, true); return; }
    if (b.dataset.op){ if (b.dataset.op === PUERTAS[LAB.i][1]){ LAB.i++; if (LAB.i === PUERTAS.length) progReg("lab:" + LAB.modo); } else { LAB.err++; b.classList.add("ko"); setTimeout(renderLaboratorio, 400); return; } }
    renderLaboratorio();
  };
}

/* ═══════════════ MÚSICA DE LAS ESFERAS ═══════════════ */
let AC = null;
const actx = () => (AC ||= new (window.AudioContext || window.webkitAudioContext)());
function tono(f, t0, dur, {f2 = null, vol = .16, tipo = "sine", pan = 0} = {}){
  const c = actx(), o = c.createOscillator(), g = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : null;
  o.type = tipo; o.frequency.setValueAtTime(f, t0);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + dur * .5), o.frequency.exponentialRampToValueAtTime(f, t0 + dur);
  g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .05); g.gain.setValueAtTime(vol, t0 + dur - .25); g.gain.linearRampToValueAtTime(0, t0 + dur);
  if (p){ p.pan.value = pan; o.connect(g).connect(p).connect(c.destination); } else o.connect(g).connect(c.destination);
  o.start(t0); o.stop(t0 + dur + .05);
}
// Kepler, Harmonices mundi (1619), libro V: cada planeta «canta» el intervalo entre su velocidad angular en el afelio y en el perihelio
const KEP = [["saturno", "Saturno", 4 / 5, "tercera mayor (4:5)", 98], ["jupiter", "Júpiter", 5 / 6, "tercera menor (5:6)", 123], ["marte", "Marte", 2 / 3, "quinta (2:3)", 147], ["tierra", "Tierra", 15 / 16, "semitono (15:16): mi-fa, «miseria y hambre»", 196], ["venus", "Venus", 24 / 25, "diesis (24:25), casi unísono", 247], ["mercurio", "Mercurio", 5 / 12, "octava y tercera menor (5:12)", 294]];
const INTERV = [["Unísono", 1, 1], ["Octava", 2, 1], ["Quinta", 3, 2], ["Cuarta", 4, 3], ["Tono", 9, 8]];
function cuerdaSVG(a, b){
  const L = 300, x = L * b / a;
  return `<svg viewBox="0 0 320 60" class="mono"><rect x="10" y="40" width="300" height="10" class="mono-c"/><line x1="10" y1="30" x2="310" y2="30" class="mono-s"/><line x1="${10 + x}" y1="18" x2="${10 + x}" y2="40" class="mono-p"/><text x="${10 + x / 2}" y="22">${b}</text><text x="${10 + x + (L - x) / 2}" y="22">${a - b}</text></svg>`;
}
let MUS = {iv:2};
function renderMusica(){
  const [n, a, b] = INTERV[MUS.iv];
  $("#panelB").innerHTML = `<p class="hint">Desde Pitágoras, la armonía musical se pensó como un reflejo del orden del cosmos. Escucha las proporciones simples del monocordio y la «música» que Kepler calculó para cada planeta en 1619. Sube el volumen.</p>
    <div class="grp"><span>1 · EL MONOCORDIO DE PITÁGORAS</span></div>
    <p class="hint">Según la tradición, Pitágoras descubrió que las consonancias nacen de dividir una cuerda en proporciones de números pequeños: 2:1 da la octava, 3:2 la quinta y 4:3 la cuarta. Toca un intervalo para oír la cuerda entera y la parte pisada a la vez.</p>
    <div class="chips">${INTERV.map((x, k) => `<button class="${MUS.iv === k ? "on" : ""}" data-iv="${k}">${x[0]} · ${x[1]}:${x[2]}</button>`).join("")}</div>
    <div class="pad2">${cuerdaSVG(a, b)}</div>
    <div class="ds-acts tir-acts"><button class="btn pri" data-play="iv">♪ ESCUCHAR ${esc(n.toUpperCase())}</button><button class="btn" data-play="escala">♪ ESCALA PITAGÓRICA</button></div>
    <div class="grp"><span>2 · LA ARMONÍA DE LOS MUNDOS DE KEPLER</span></div>
    <p class="hint">Kepler midió la velocidad angular de cada planeta visto desde el Sol en su punto más lejano (afelio) y más cercano (perihelio). Las razones entre ambas le parecieron intervalos musicales: cada planeta canta una pequeña melodía que sube y baja a lo largo de su órbita. Buscando esta armonía encontró su tercera ley.</p>
    <div class="kep">${KEP.map((k, i) => { const e = KEPL[k[0]]?.[1] ?? .0167, real = ((1 - e) / (1 + e)) ** 2; return `<button data-kep="${i}"><b>${PG[k[0]] || "♁"} ${esc(k[1])}</b><span>${esc(k[3])}</span><i>razón actual de velocidades ${real.toFixed(3).replace(".", ",")} · Kepler ${k[2].toFixed(3).replace(".", ",")}</i></button>`; }).join("")}</div>
    <div class="ds-acts tir-acts"><button class="btn pri" data-play="coro">♪ EL CORO DE LOS PLANETAS</button><button class="btn" data-play="hoy">♪ EL CIELO DE HOY</button></div>
    <p class="fnote pad2">«El cielo de hoy» es un juego de ARCANUM: asigna a cada planeta la nota de la escala pitagórica que corresponde a su signo actual. La razón actual se calcula con la excentricidad de cada órbita (JPL); las de Kepler son las suyas.</p>
    <div class="grp"><span>DE PITÁGORAS A HOY</span></div>
    <p class="hint">Platón describió en el mito de Er unas sirenas que cantan sobre las esferas celestes. Boecio llamó <i>musica mundana</i> a la armonía del cosmos, y Robert Fludd dibujó en 1617 un monocordio divino que une la tierra con el cielo. Michael Maier compuso para su <i>Atalanta fugiens</i> (1617) cincuenta fugas, una por emblema alquímico. Hoy sabemos que los planetas no suenan, pero la búsqueda de armonías matemáticas en la naturaleza fue un motor de la ciencia.</p>
    <div class="ds-acts tir-acts"><button class="btn" data-go="p:pitagoras">PITÁGORAS</button><button class="btn" data-go="p:fludd">ROBERT FLUDD</button><button class="btn" data-go="p:maier">MICHAEL MAIER</button></div>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-iv],[data-play],[data-kep],[data-go]"); if (!b) return;
    if (b.dataset.iv){ MUS.iv = +b.dataset.iv; renderMusica(); return; }
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    const c = actx(); c.resume?.(); const t = c.currentTime + .05;
    if (b.dataset.kep){ const k = KEP[+b.dataset.kep]; tono(k[4], t, 3, {f2:k[4] / k[2]}); b.classList.add("on"); setTimeout(() => b.classList.remove("on"), 3000); return; }
    const p = b.dataset.play;
    if (p === "iv"){ const [, a, bb] = INTERV[MUS.iv], f = 196; tono(f, t, 1.4, {pan:-.4}); tono(f * a / bb, t + .7, 1.4, {pan:.4}); tono(f, t + 2.3, 2.2, {vol:.12, pan:-.4}); tono(f * a / bb, t + 2.3, 2.2, {vol:.12, pan:.4}); }
    if (p === "escala") [1, 9 / 8, 81 / 64, 4 / 3, 3 / 2, 27 / 16, 243 / 128, 2].forEach((r, k) => tono(262 * r, t + k * .42, .5, {vol:.14, tipo:"triangle"}));
    if (p === "coro") KEP.forEach((k, i) => tono(k[4], t + i * .9, 7 - i * .5, {f2:k[4] / k[2], vol:.08, pan:(i / 5) * 1.6 - .8}));
    if (p === "hoy"){ const P = planetas(new Date()), esc8 = [1, 9 / 8, 81 / 64, 4 / 3, 3 / 2, 27 / 16, 243 / 128];
      ORDEN_P.slice(0, 7).forEach((k, i) => { const z = Math.floor(P[k] / 30), f = 196 * esc8[z % 7] * (z >= 7 ? 2 : 1); tono(f, t + i * .5, 2.4, {vol:.09, tipo:"triangle", pan:(i / 6) * 1.6 - .8}); }); }
    progReg("musica");
  };
}

/* ═══════════════ ITINERARIOS DE APRENDIZAJE ═══════════════ */
// pasos: [texto, destino] · destinos: sec:id, p:id, x:id, cla:id, lec:id, mem:mazo, cro:id
const ITIN = [
  ["tarot", "Iniciación al tarot", "De su origen como juego de naipes a la lectura simbólica", [["Lee la historia del tarot", "sec:tarot"], ["Aprende los significados y cómo se leen", "sec:significados"], ["Memoriza los arcanos mayores", "mem:arcanos"], ["Compara una carta en tres mazos", "sec:mazos"], ["Descubre el mito del tarot egipcio", "t:tarotegipto"], ["Haz tu primera tirada", "sec:tirada"], ["Interprétala con la IA", "sec:ia"]]],
  ["hermes", "El hermetismo, de Alejandría al Renacimiento", "Hermes Trismegisto y la idea de una sabiduría antiquísima", [["Conoce a Hermes Trismegisto", "p:hermes"], ["Lee el Poimandres", "lec:poimandres"], ["Lee la Tabla de Esmeralda", "lec:esmeralda"], ["Clase: autores falsos y antigüedades inventadas", "cla:seudo"], ["Conoce a Marsilio Ficino", "p:ficino"], ["Lee a Pico della Mirandola", "lec:pico"], ["La prisca theologia", "t:prisca"]]],
  ["cabala", "La cábala y el Árbol de la Vida", "De la mística judía a la cábala hermética", [["La corriente cabalística", "sec:corrientes"], ["Explora el Árbol de la Vida", "sec:arbol"], ["Memoriza las sefirot", "mem:sefirot"], ["El Zóhar y su autor", "t:zohar"], ["Isaac Luria en Safed", "p:luria"], ["Gershom Scholem, el historiador", "p:scholem"], ["Calcula una gematría", "sec:gematria"]]],
  ["astro", "Astrología desde cero", "Signos, planetas, casas y su historia", [["La rueda del zodiaco", "sec:astrologia"], ["Memoriza los signos", "mem:signos"], ["Memoriza planetas y correspondencias", "mem:planetas"], ["El cielo de hoy", "sec:cielo"], ["Tu carta natal", "sec:carta"], ["Tus tránsitos", "sec:transitos"], ["La música de las esferas", "sec:musica"]]],
  ["magia", "Magos del Renacimiento", "Dee, Kelley, Agrippa y la magia erudita", [["Lee los tres mundos de Agrippa", "lec:agrippa"], ["Conoce a John Dee", "p:dee"], ["Vive la crónica de Praga, 1584", "cro:praga"], ["El taller de sigilos", "sec:sigilos"], ["El manuscrito Voynich", "t:voynich"], ["El laboratorio alquímico", "sec:laboratorio"]]],
  ["gd", "La Golden Dawn y el ocultismo moderno", "La orden que dio forma al esoterismo del siglo XX", [["Vive la crónica de Londres, 1888", "cro:londres"], ["Los manuscritos cifrados", "t:cifrados"], ["S. L. MacGregor Mathers", "p:mathers"], ["Aleister Crowley", "p:crowley"], ["Clase: rastrear linajes", "cla:linajes"], ["Linajes de maestros", "sec:linajes"]]],
  ["metodo", "Investigar como un historiador", "El método para separar historia y leyenda", [["Clase: fuentes primarias y secundarias", "cla:fuentes"], ["Clase: evaluar una leyenda", "cla:leyenda"], ["El Priorato de Sion", "t:priorato"], ["Clase: archivos digitales", "cla:archivos"], ["Clase: cómo estudia el esoterismo la universidad", "cla:academia"], ["Pregunta a la IA como tutora", "sec:ia"]]]
];
const ITS = JSON.parse(localStorage.getItem("arcanum.itin") || "{}");
const itSave = () => localStorage.setItem("arcanum.itin", JSON.stringify(ITS));
let ITA = null;
function irPaso(go){
  const [k, id] = go.split(":");
  if (k === "sec") return togglePanel(id, true);
  if (k === "cla"){ CLA = id; return togglePanel("clases", true); }
  if (k === "lec"){ LEC = id; return togglePanel("lecturas", true); }
  if (k === "mem"){ memSesion(id); return togglePanel("memoria", true); }
  if (k === "cro"){ CR.id = id; CR.e = CRON[id].ini; CR.vis = [CR.e]; CR.q = null; return togglePanel("cronicas", true); }
  open(k, id, true);
}
function renderItinerarios(){
  const B = $("#panelB");
  if (!ITA){
    B.innerHTML = `<p class="hint">Recorridos de estudio que combinan fichas, textos, clases, tarjetas de memoria, crónicas y la IA en un orden pensado para aprender. Marca cada paso al terminarlo.</p>` +
      ITIN.map(([id, n, d, ps]) => { const h = ps.filter((_, k) => ITS[id + ":" + k]).length; return `<button class="item it-i" data-it="${id}"><span class="mz-ring" style="--p:${h / ps.length * 100}"><b>${h}/${ps.length}</b></span><span class="tx"><b>${esc(n)}</b><span>${esc(d)}</span></span></button>`; }).join("");
  } else {
    const [id, n, d, ps] = ITIN.find(x => x[0] === ITA), h = ps.filter((_, k) => ITS[id + ":" + k]).length;
    B.innerHTML = `<div class="it"><button class="cl" data-it="">← Itinerarios</button><span class="lb">ITINERARIO · ${h} DE ${ps.length}</span><h2>${esc(n)}</h2><p class="lec-au">${esc(d)}</p>
      <div class="pg-bar"><i style="width:${h / ps.length * 100}%"></i></div>
      <ol class="it-l">${ps.map(([t, go], k) => { const ok = ITS[id + ":" + k]; return `<li class="${ok ? "ok" : ""}"><button class="it-ck" data-ck="${k}" aria-label="${ok ? "Desmarcar" : "Marcar como hecho"}">${ok ? "✓" : k + 1}</button><button class="it-go" data-paso="${esc(go)}" data-k="${k}">${esc(t)}<i>${{sec:"sección", p:"figura", t:"teoría", x:"texto", cla:"clase", lec:"lectura", mem:"memoria", cro:"crónica"}[go.split(":")[0]] || "ficha"} →</i></button></li>`; }).join("")}</ol>
      ${h === ps.length ? `<div class="nat-hero"><span class="lb">COMPLETADO</span><h3>✦ ${esc(n)}</h3><p>Pon a prueba lo aprendido con una ronda de preguntas o pide a la IA que te examine.</p></div><div class="ds-acts tir-acts"><button class="btn pri" data-paso="sec:prueba">PON A PRUEBA TU SABER</button></div>` : ""}</div>`;
  }
  B.onclick = e => {
    const b = e.target.closest("[data-it],[data-ck],[data-paso]"); if (!b) return;
    if (b.dataset.it !== undefined){ ITA = b.dataset.it || null; renderItinerarios(); B.scrollTop = 0; return; }
    if (b.dataset.ck){ const k = ITA + ":" + b.dataset.ck; ITS[k] ? delete ITS[k] : (ITS[k] = 1); itSave(); renderItinerarios(); return; }
    if (b.dataset.k != null && ITA){ ITS[ITA + ":" + b.dataset.k] = 1; itSave(); }
    irPaso(b.dataset.paso);
  };
}

/* ═══════════════ INTEGRACIÓN ═══════════════ */
const NUEVAS3 = [["memoria", "TARJETAS DE MEMORIA"], ["cronicas", "CRÓNICAS INTERACTIVAS"], ["laboratorio", "LABORATORIO ALQUÍMICO"], ["musica", "MÚSICA DE LAS ESFERAS"], ["itinerarios", "ITINERARIOS DE APRENDIZAJE"]];
Object.assign(EN, {"TARJETAS DE MEMORIA":"MEMORY CARDS", "CRÓNICAS INTERACTIVAS":"INTERACTIVE CHRONICLES", "LABORATORIO ALQUÍMICO":"ALCHEMICAL LAB", "MÚSICA DE LAS ESFERAS":"MUSIC OF THE SPHERES", "ITINERARIOS DE APRENDIZAJE":"LEARNING PATHS",
  "MOSTRAR LA RESPUESTA":"SHOW THE ANSWER", "Otra vez":"Again", "Bien":"Good", "Fácil":"Easy", "Lo que dice la historia":"What history says", "Modo guiado":"Guided mode", "EMPEZAR DE NUEVO":"START AGAIN"});
SECC.push(...NUEVAS3.map(([id, t]) => [id, PREF.lang === "en" && EN[t] ? EN[t] : t]));
Object.assign(DESC, {memoria:"Tarjetas con repetición espaciada: arcanos, símbolos, signos, runas…", cronicas:"Historias en las que eliges: Praga en 1584 y Londres en 1888",
  laboratorio:"Las doce puertas de la Gran Obra, del negro al rojo", musica:"Escucha a Pitágoras y la armonía planetaria de Kepler", itinerarios:"Recorridos de estudio paso a paso por cada tema"});
Object.assign(ICON, {
  memoria:'<rect x="4" y="6" width="13" height="15" rx="1"/><path d="M7 3h13v15"/><path d="M8 11h5M8 14.5h5"/>',
  cronicas:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M9 8h6"/>',
  laboratorio:'<path d="M9.5 3h5M10.5 3v5.5L5 19a1.5 1.5 0 0 0 1.3 2h11.4A1.5 1.5 0 0 0 19 19l-5.5-10.5V3"/><path d="M7.5 15h9"/>',
  musica:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/><path d="M15 6v8.5"/><circle cx="13.5" cy="14.5" r="1.5"/>',
  itinerarios:'<circle cx="5.5" cy="18.5" r="2"/><circle cx="18.5" cy="5.5" r="2"/><path d="M7.5 18.5h7a3 3 0 0 0 0-6h-5a3 3 0 0 1 0-6h7"/>'});
Object.assign(RENDER, {memoria:renderMemoria, cronicas:renderCronicas, laboratorio:renderLaboratorio, musica:renderMusica, itinerarios:renderItinerarios});
(() => { const g = GRUPOS.find(g => g[1].includes("clases")); if (g) g[1].splice(1, 0, "itinerarios", "memoria", "cronicas"); const s = GRUPOS.find(g => g[1].includes("arbol")); if (s) s[1].push("laboratorio", "musica"); })();
const _insignias2 = insignias;
insignias = function(){
  const ins = _insignias2(), u = k => PROG.usos[k] || 0;
  const dom = Object.values(MEM).filter(s => s.b >= 4).length, itc = ITIN.filter(([id, , , ps]) => ps.every((_, k) => ITS[id + ":" + k])).length;
  ins.splice(12, 0, ["Memorioso", "Domina cincuenta tarjetas", dom >= 50, "◈"], ["Cronista", "Termina todas las crónicas", Object.keys(CRON).every(id => u("cronica:" + id)), "✒"],
    ["Alquimista", "Completa la Gran Obra en modo reto", u("lab:reto") > 0, "🜍"], ["Armonista", "Escucha la música de las esferas", u("musica") > 0, "♪"], ["Peregrino", "Completa un itinerario", itc >= 1, "⟡"]);
  return ins;
};
// tarjetas pendientes en la sección «Tu progreso» y en el índice
const _renderProgreso = renderProgreso;
renderProgreso = function(){
  _renderProgreso();
  const pend = Object.keys(MAZOS).reduce((a, d) => a + memEstado(d).pend, 0);
  $("#panelB .dia-st")?.insertAdjacentHTML("afterend", `<button class="item mz-cta" data-mzg="1"><span class="av bk">◈</span><span class="tx"><b>${pend ? `${pend} tarjetas por repasar hoy` : "Memoria al día"}</b><span>Unos minutos con las tarjetas fijan lo que has aprendido</span></span></button>`);
  $("#panelB [data-mzg]").onclick = e => { e.stopPropagation(); togglePanel("memoria", true); };
};
