/* ARCANUM · octava ampliación: más grabados, galería por temas, grabados con puntos de detalle
   e ilustraciones en las fichas, las crónicas y Hermes. Se carga después de galeria.js. */
"use strict";

/* ═══════════════ NUEVOS GRABADOS ═══════════════ */
GAL.push(
  ["siena", "Hermes mercurius trismegistus siena cathedral.jpg", "Hermes, contemporáneo de Moisés", "Pavimento de la catedral de Siena (Giovanni di Stefano)", "1488",
    "Un anciano con barba, manto y alto sombrero entrega un libro a dos sabios, uno de ellos con turbante. A su lado, una lápida sostenida por esfinges lleva un texto en latín. Al pie, la inscripción lo nombra.",
    "La inscripción dice «Hermes Mercurio Trismegisto, contemporáneo de Moisés». El libro abierto invita a los egipcios a recibir «las letras y las leyes», y la lápida cita un pasaje hermético sobre Dios, que hizo un segundo dios visible y lo amó como a su hijo.",
    "Está en el suelo de una catedral, a la entrada: así de alta era la autoridad de Hermes, a quien se tenía por profeta pagano del cristianismo, solo veinticinco años después de la traducción de Ficino.", ["sec:hermes", "p:hermes", "t:prisca"], "Dominio público"],
  ["chrysopoea", "Chrysopoea of Cleopatra 1.png", "El uróboros de la Crisopeya de Cleopatra", "Códice Marciano griego 299", "copia del s. X–XI de un texto antiguo",
    "Una serpiente que se muerde la cola forma un círculo, la mitad oscura y la otra clara. En su interior, unas palabras griegas.",
    "Las palabras dicen «Uno es el todo». El uróboros representa la unidad de la materia y el ciclo de la obra, que termina donde empieza: lo que se disuelve vuelve a nacer.",
    "La Crisopeya («fabricación del oro») se atribuye a una alquimista llamada Cleopatra, de la escuela alejandrina, distinta de la reina. Es uno de los diagramas alquímicos más antiguos que se conservan.", ["p:mariajudia", "p:zosimo", "c:alq"], "Dominio público"],
  ["atalanta8", "Michael Maier Atalanta Fugiens Emblem 08.jpeg", "Golpea el huevo con una espada de fuego", "Michael Maier, Atalanta fugiens (emblema VIII)", "1617",
    "Un hombre armado levanta una espada sobre un huevo apoyado en una mesa, dentro de una habitación.",
    "El huevo es el «huevo filosófico», el vaso sellado de la obra; la espada de fuego es el calor que abre la materia para que nazca de ella algo nuevo.",
    "Como todos los emblemas de Maier, iba acompañado de un epigrama latino, un discurso y una fuga musical.", ["p:maier", "sec:laboratorio"], "Dominio público"],
  ["splendor16", "Splendor Solis 16 venus peacocks tail.jpg", "La cola del pavo real", "Splendor Solis", "1582",
    "Un matraz de vidrio en cuyo interior un pavo real despliega su cola de colores, enmarcado por una arquitectura pintada y pequeñas escenas.",
    "La «cola del pavo real» es la fase de la obra en que la materia muestra todos los colores, entre la negrura y la blancura: la señal de que el proceso avanza.",
    "La serie del Splendor Solis dibuja cada fase dentro de un matraz, como si el lector mirara el interior del vaso.", ["sec:laboratorio"], "Dominio público"],
  ["splendor22", "Splendor Solis 22 sun rising over city.jpg", "El sol sobre la ciudad", "Splendor Solis", "1582",
    "Un gran sol rojo se alza sobre una ciudad y un paisaje, enmarcado por una orla de flores.",
    "Es la imagen final del manuscrito: la obra al rojo cumplida, el oro filosófico que ilumina el mundo.",
    "El título del libro, «esplendor del sol», nombra esta meta: la perfección de la materia, del metal y del alma.", ["sec:laboratorio"], "Dominio público"],
  ["cellarius", "Cellarius Harmonia Macrocosmica - Planisphaerium Ptolemaicum.jpg", "El cosmos de Ptolomeo", "Andreas Cellarius, Harmonia macrocosmica", "1660",
    "La Tierra en el centro, rodeada por los círculos de la Luna, Mercurio, Venus, el Sol, Marte, Júpiter y Saturno, y por la banda del zodiaco; en las esquinas, sabios con instrumentos.",
    "Es el universo en que se pensaron la astrología, la alquimia y la magia: finito, ordenado en esferas y con la Tierra en el centro, donde cada planeta influye sobre lo que tiene debajo.",
    "El atlas de Cellarius presenta en láminas espléndidas los sistemas de Ptolomeo, Copérnico y Tycho Brahe, cuando el modelo antiguo ya se estaba abandonando.", ["p:ptolomeo", "sec:astrologia", "sec:porque"], "Dominio público"],
  ["kepler", "Kepler-solar-system-1.png", "Los sólidos de Kepler", "Johannes Kepler, Mysterium cosmographicum", "1596",
    "Una maqueta de esferas encajadas unas dentro de otras, separadas por poliedros: un cubo, un tetraedro y otros sólidos regulares.",
    "Kepler creyó descubrir que las distancias de los seis planetas se explicaban encajando los cinco sólidos de Platón entre sus esferas: la geometría divina oculta en el cosmos.",
    "La idea era falsa, pero lo llevó a buscar armonías matemáticas en las órbitas, y de esa búsqueda salieron sus leyes del movimiento planetario.", ["p:kepler", "sec:musica", "p:platon"], "Dominio público"],
  ["anatomico", "Anatomical Man.jpg", "El hombre zodiacal", "Hermanos Limbourg, Muy ricas horas del duque de Berry", "c. 1411–1416",
    "Dos figuras humanas, una de frente y otra de espaldas, dentro de una mandorla con los doce signos del zodiaco; cada signo aparece pintado sobre una parte del cuerpo.",
    "Es la melotesia: cada signo gobierna una parte del cuerpo, de Aries en la cabeza a Piscis en los pies. Los médicos la usaban para decidir cuándo operar o sangrar.",
    "Las esquinas explican en latín el temperamento de los signos según los cuatro elementos. Es una de las imágenes más bellas de la astrología medieval.", ["sec:astrologia", "sec:carta"], "Dominio público"],
  ["ricius", "Sefirot (Paulus Ricius).jpg", "El árbol de las sefirot", "Paulus Ricius, Portae lucis", "1516",
    "Diez círculos con nombres latinos unidos por canales, de la Corona, arriba, al Reino, abajo, en tres columnas.",
    "Es el Árbol de la Vida de la cábala: las diez emanaciones o atributos de Dios por los que lo infinito se hace mundo. Los canales son los senderos que las unen.",
    "Es una de las primeras representaciones impresas del árbol, en la traducción latina de Las puertas de la luz de Yosef Gikatilla hecha por un judío converso: así llegó la cábala a los humanistas cristianos.", ["sec:arbol", "c:cab", "p:pico"], "Dominio público"],
  ["agrippa", "Pentagram and human body (Agrippa).jpg", "El hombre en el pentagrama", "Heinrich Cornelius Agrippa, De occulta philosophia", "1533",
    "Una figura humana con los brazos y las piernas abiertos inscrita en un pentagrama y en un círculo, con signos planetarios en los extremos.",
    "El cuerpo humano reproduce las proporciones del cosmos: el ser humano es un microcosmos, y los planetas se corresponden con sus miembros.",
    "Agrippa dedica el libro II, sobre la magia celeste, a los números y las proporciones del cuerpo. La imagen recuerda al hombre de Vitruvio de Leonardo.", ["p:agrippa", "lec:agrippa", "s:pentagrama"], "Dominio público"],
  ["templo", "Templeofrosycross.png", "El templo de la Rosa Cruz", "Teophilus Schweighardt, Speculum sophicum Rhodostauroticum", "1618",
    "Un edificio fantástico con ruedas y alas, en lo alto de una colina, del que sale una mano desde las nubes; alrededor, figuras que se acercan o huyen.",
    "El «colegio invisible» de los rosacruces: un templo que nadie podía encontrar porque estaba en todas partes y en ninguna, movible y alado.",
    "Se publicó en plena fiebre rosacruz, cuatro años después de la Fama Fraternitatis, cuando cientos de personas escribían a la fraternidad sin recibir respuesta.", ["lec:fama", "t:rosacruz", "c:rosa"], "Dominio público"],
  ["vertumnus", "Giuseppe Arcimboldo - Rudolf II of Habsburg as Vertumnus - Google Art Project.jpg", "Rodolfo II como Vertumno", "Giuseppe Arcimboldo", "1590–1591",
    "El retrato del emperador compuesto enteramente de frutas, flores, verduras y espigas: la nariz es una pera, los ojos son cerezas y el pecho, un manojo de flores.",
    "Vertumno era el dios romano de las estaciones. El emperador aparece como dueño de la abundancia y de la armonía de la naturaleza, un tema querido por la corte hermética de Praga.",
    "Es la imagen de la corte de Rodolfo, a la vez juego, maravilla y alegoría. Los suecos se llevaron el cuadro en 1648 y hoy está en el castillo de Skokloster.", ["p:rodolfo2", "cro:praga", "l:praga"], "Dominio público"],
  ["blake", "The Ancient of Days (Blake, Research Issues).jpg", "El anciano de los días", "William Blake", "1794",
    "Un anciano de largos cabellos blancos, agachado dentro de un disco de luz entre nubes, extiende un compás hacia el abismo.",
    "Es Urizen, la razón que mide y limita el universo en la mitología personal de Blake. El compás es a la vez creación y prisión.",
    "Es el frontispicio de Europa, una profecía. Blake, lector de Swedenborg y de Böhme, construyó su propio sistema visionario.", ["p:blake", "p:swedenborg"], "Dominio público"],
  ["afklint", "Hilma af Klint - The Ten Largest No. 7 - Adulthood - 1907.jpg", "Los diez más grandes, n.º 7: la edad adulta", "Hilma af Klint", "1907",
    "Formas orgánicas de colores, espirales y letras sobre un fondo rosado, en un formato enorme de más de tres metros de alto.",
    "La serie representa las edades de la vida. Af Klint decía que estas pinturas le eran encargadas por guías espirituales con los que contactaba en sesiones.",
    "Pintó obras abstractas antes que Kandinsky, pero pidió que no se mostraran hasta veinte años después de su muerte. Hoy se la considera una pionera de la abstracción.", ["p:afklint", "c:teos"], "Dominio público"],
  ["mago_rws", "RWS1909 - 01 Magician.jpeg", "El Mago del Rider-Waite", "Pamela Colman Smith y A. E. Waite", "1909",
    "Un joven con una mano alzada hacia el cielo y la otra hacia la tierra, ante una mesa con una copa, una espada, un basto y un oro; sobre su cabeza, el signo del infinito; alrededor, rosas y lirios.",
    "Los cuatro objetos son los cuatro palos y los cuatro elementos; el gesto expresa «como es arriba, es abajo». El mago domina la naturaleza con la voluntad.",
    "Es el tarot más usado del mundo, diseñado según las correspondencias de la Golden Dawn. Pamela Colman Smith dibujó las 78 cartas en pocos meses y apenas recibió reconocimiento.", ["a:mago", "p:smith", "sec:mazos"], "Dominio público"]
);
const GAL_TEMA = {melencolia:"cosmos", flammarion:"cosmos", fludd:"cosmos", cellarius:"cosmos", kepler:"cosmos", anatomico:"cosmos",
  khunrath:"alquimia", atalanta2:"alquimia", atalanta21:"alquimia", atalanta8:"alquimia", splendor7:"alquimia", splendor9:"alquimia", splendor16:"alquimia", splendor22:"alquimia", leonverde:"alquimia", chrysopoea:"alquimia", ripley:"alquimia",
  ricius:"cabala", agrippa:"cabala", monas:"cabala", baphomet:"cabala",
  siena:"hermes", templo:"hermes", michelspacher:"hermes",
  vertumnus:"arte", blake:"arte", afklint:"arte", mago_rws:"arte"};
const TEMAS = [["", "Todo"], ["alquimia", "Alquimia"], ["cosmos", "Cosmos y astrología"], ["cabala", "Cábala y magia"], ["hermes", "Hermetismo y rosacruces"], ["arte", "Arte y tarot"]];

/* ═══════════════ PUNTOS DE DETALLE ═══════════════ */
// [x %, y %, título, explicación, enlace opcional]
const DETALLES = {
  melencolia:[[85, 20, "El cuadrado mágico", "Un cuadrado de Júpiter en el que filas, columnas y diagonales suman 34. Se creía que atraía la influencia benéfica de Júpiter contra la de Saturno.", "sec:sigilos"],
    [14, 18, "La banderola y el murciélago", "Un animal nocturno sostiene el título, «Melencolia I». El número quizá alude al primer grado de la melancolía, el de la imaginación, según Agrippa.", "p:agrippa"],
    [31, 17, "El cometa y el arcoíris", "Una luz que estalla sobre el mar, bajo un arcoíris: presagio y esperanza a la vez."],
    [70, 16, "El reloj de arena", "El tiempo que corre, atributo de Saturno, el planeta de la melancolía."],
    [85, 10, "La campana", "Una campana que nadie toca; se ha leído como llamada a la acción o como el silencio del genio bloqueado."],
    [57, 20, "La balanza", "Equilibrio y justicia; en astrología, el signo de Libra."],
    [19, 45, "El poliedro", "Un sólido irregular, quizá un romboedro truncado: la geometría que el ángel ya no sabe aplicar."],
    [13, 84, "La esfera", "La forma perfecta, símbolo del conocimiento matemático."],
    [19, 68, "El perro", "Dormido y flaco: el animal melancólico por excelencia en los tratados de humores."],
    [75, 39, "El ángel pensativo", "La cabeza apoyada en la mano y la mirada fija: el gesto clásico de la melancolía. Lleva una corona de hojas, quizá contra la sequedad del humor."],
    [60, 55, "El compás", "Instrumento del geómetra y del arquitecto, sostenido sin usar."],
    [54, 94, "Las herramientas abandonadas", "Una sierra, un cepillo, clavos: las artes mecánicas detenidas por la inacción."]],
  ricius:[[51, 9, "Corona · Kéter", "La primera sefirá, el punto en que lo infinito se vuelve ser.", "f:kether"],
    [80, 19, "Sabiduría · Jojmá", "La primera intuición, el destello creador.", "f:chokmah"],
    [26, 17, "Prudencia · Biná", "El entendimiento que da forma a la intuición. Ricius traduce Biná como «prudencia».", "f:binah"],
    [80, 36, "Magnificencia · Jésed", "La misericordia y la generosidad que se expanden.", "f:chesed"],
    [26, 36, "Fortaleza · Guevurá", "El rigor y el juicio que ponen límite.", "f:geburah"],
    [51, 47, "Belleza · Tiféret", "El centro del árbol, que equilibra misericordia y rigor.", "f:tiphareth"],
    [80, 56, "Victoria · Nétsaj", "La perseverancia y el deseo.", "f:netzach"],
    [26, 56, "Alabanza · Hod", "El esplendor y la forma. Ricius la llama Confessio y anota al margen «Laus», alabanza.", "f:hod"],
    [51, 70, "Fundamento · Yesod", "El cimiento que recoge todas las fuerzas y las transmite al mundo.", "f:yesod"],
    [51, 87, "Reino · Maljut", "El mundo manifestado, la presencia divina en la tierra.", "f:malkuth"]],
  anatomico:[[49, 19, "Aries en la cabeza", "La melotesia empieza por arriba: Aries, el primer signo, gobierna la cabeza.", "z:s-aries"],
    [43, 32, "Géminis en los brazos", "Los gemelos se reparten los dos brazos y los hombros.", "z:s-geminis"],
    [52, 33, "Cáncer en el pecho", "El cangrejo gobierna el pecho y el estómago.", "z:s-cancer"],
    [51, 45, "Libra en el vientre", "La balanza, en el centro del cuerpo, sobre los riñones.", "z:s-libra"],
    [51, 50, "Escorpio en los genitales", "El escorpión rige los órganos sexuales.", "z:s-escorpio"],
    [51, 78, "Piscis en los pies", "Los peces, último signo, gobiernan los pies.", "z:s-piscis"],
    [39, 38, "La figura de espaldas", "Una segunda figura vista por detrás permite situar los signos de la espalda."],
    [18, 7, "Los temperamentos", "El texto latino explica que Aries, Leo y Sagitario son cálidos y secos, coléricos y masculinos: la teoría de los elementos aplicada al zodiaco."],
    [12, 15, "Las flores de lis", "Las armas del duque Juan de Berry, que encargó este libro de horas."]],
  baphomet:[[51, 6, "La antorcha", "La llama de la inteligencia entre los cuernos: la luz que equilibra la parte animal."],
    [53, 27, "El pentagrama", "En la frente, con la punta hacia arriba: el espíritu que gobierna los cuatro elementos.", "s:pentagrama"],
    [19, 23, "La luna blanca", "Señalada por la mano que apunta hacia arriba: el lado luminoso."],
    [86, 81, "La luna negra", "Señalada por la mano que apunta abajo: el lado oscuro, que también forma parte del todo."],
    [24, 47, "Solve", "«Disuelve», escrito en el brazo derecho: la primera operación alquímica."],
    [76, 56, "Coagula", "«Coagula», en el brazo izquierdo: la segunda. Juntas resumen toda la obra.", "sec:laboratorio"],
    [51, 60, "El caduceo", "El bastón de Hermes con dos serpientes, en lugar de los genitales: la generación espiritual.", "p:hermes"],
    [55, 49, "Los pechos", "La figura es andrógina: une lo masculino y lo femenino."],
    [39, 95, "La firma", "«Eliphas Levi del(ineavit)»: «lo dibujó Éliphas Lévi».", "p:levi"]],
  siena:[[52, 13, "Hermes", "Un sabio anciano con manto y alto sombrero, representado como un patriarca bíblico.", "p:hermes"],
    [49, 95, "La inscripción", "«Hermis Mercurius Trimegistus contemporaneus Moysi»: Hermes, contemporáneo de Moisés."],
    [82, 60, "La lápida", "Un texto latino tomado de los escritos herméticos: Dios, creador de todo, hizo un segundo dios visible, al que amó como a su propio hijo, llamado Verbo santo.", "lec:estatuas"],
    [29, 54, "El libro", "El libro abierto dice: «Recibid las letras y las leyes, oh egipcios»."],
    [24, 27, "Los sabios", "Dos figuras, una con turbante, reciben la enseñanza: Oriente y Occidente ante la sabiduría antigua."],
    [82, 78, "Las esfinges", "Sostienen la lápida y evocan el Egipto del que Hermes sería el gran sabio."]]
};
let GAL_T = "", DET = {on:true, i:null};

/* galería con temas y detalles: sustituye a la anterior */
renderGaleria = function(){
  const B = $("#panelB");
  if (GV.i == null){
    const lista = GAL.map((g, i) => [g, i]).filter(([g]) => !GAL_T || GAL_TEMA[g[0]] === GAL_T);
    B.innerHTML = `<div class="hm">
      <header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><rect x="7" y="9" width="34" height="30"/><path d="M7 33l10-10 8 8 6-6 10 10"/><circle cx="31" cy="18" r="3"/></svg>
        <div><h2>Galería de grabados</h2><p>${GAL.length} imágenes emblemáticas, con su lectura guiada en tres niveles</p></div></header>
      <p class="hm-lead">Los esoteristas pensaban con imágenes. Cada grabado se lee en tres niveles: lo que se ve, lo que significaba y el contexto en que nació. En los marcados con <span class="gal-pt">puntos</span>, puedes tocar cada detalle.</p>
      <div class="chips gal-temas">${TEMAS.map(([k, n]) => `<button class="${GAL_T === k ? "on" : ""}" data-tema="${k}">${n} · ${k ? GAL.filter(g => GAL_TEMA[g[0]] === k).length : GAL.length}</button>`).join("")}</div>
      <div class="gal-g">${lista.map(([g, i]) => `<button class="gal-t" data-gal="${i}"><span class="gal-im"><img src="${galURL(g[1], 320)}" alt="${esc(g[2])}" loading="lazy" decoding="async">${DETALLES[g[0]] ? `<span class="gal-det" title="Con puntos de detalle">${DETALLES[g[0]].length}</span>` : ""}</span><b>${esc(g[2])}</b><i>${esc(g[3])} · ${esc(g[4])}</i></button>`).join("")}</div>
      <p class="fnote">Imágenes de Wikimedia Commons, de dominio público. Se cargan desde Commons y necesitan conexión.</p></div>`;
  } else {
    const g = GAL[GV.i], dets = DETALLES[g[0]], sel = dets && DET.i != null ? dets[DET.i] : null;
    const idx = GAL_T ? GAL.map((x, i) => [x, i]).filter(([x]) => GAL_TEMA[x[0]] === GAL_T).map(([, i]) => i) : GAL.map((_, i) => i), pos = idx.indexOf(GV.i);
    const prev = idx[pos - 1], next = idx[pos + 1];
    B.innerHTML = `<div class="hm gal-v">
      <div class="gal-nav"><button class="cl" data-gal="-1">← Toda la galería</button><span>${pos + 1} / ${idx.length}</span></div>
      <figure class="gal-f${GV.zoom ? " zoom" : ""}">
        <div class="gal-st"><button class="gal-z" data-zoom="1" aria-label="${GV.zoom ? "Reducir la imagen" : "Ampliar la imagen"}"><img src="${galURL(g[1], GV.zoom ? 2000 : 900)}" alt="${esc(g[2])}, ${esc(g[3])}, ${esc(g[4])}" decoding="async"></button>
          ${dets && DET.on && !GV.zoom ? dets.map((d, k) => `<button class="gal-p${DET.i === k ? " on" : ""}" style="left:${d[0]}%;top:${d[1]}%" data-det="${k}" aria-label="Detalle ${k + 1}: ${esc(d[2])}">${k + 1}</button>`).join("") : ""}</div>
        <figcaption>${esc(g[3])} · ${esc(g[4])} · <a href="${galPag(g[1])}" target="_blank" rel="noopener">${esc(g[9])} ↗</a>${dets ? ` · <button class="cl" data-dets="1">${DET.on ? "Ocultar los puntos" : "Mostrar los puntos"}</button>` : ""}</figcaption></figure>
      ${sel ? `<div class="gal-dc" aria-live="polite"><span class="gal-dn">${DET.i + 1}</span><div><b>${esc(sel[2])}</b><p>${esc(sel[3])}</p>${sel[4] && goNombre(sel[4]) ? `<button class="cl" data-go="${sel[4]}">${esc(goNombre(sel[4]))} →</button>` : ""}</div><div class="gal-dnav"><button class="btn" data-dm="-1" aria-label="Detalle anterior">‹</button><button class="btn" data-dm="1" aria-label="Detalle siguiente">›</button></div></div>`
        : dets ? `<p class="fnote">Toca los números sobre la imagen para descubrir ${dets.length} detalles.</p>` : ""}
      <h2 class="gal-h">${esc(g[2])}</h2>
      <dl class="hm-dl gal-dl"><dt>Qué se ve</dt><dd>${esc(g[5])}</dd><dt>Qué significa</dt><dd>${esc(g[6])}</dd><dt>Contexto</dt><dd>${esc(g[7])}</dd></dl>
      <p class="fl-fig">${g[8].map(go => { const n = goNombre(go); return n ? `<button class="cl" data-go="${go}">${esc(n)}</button>` : ""; }).join("")}</p>
      <div class="hm-f"><button class="btn pri" data-oir="1">${narrando() ? "Detener" : "Escuchar la lectura"}</button>${prev != null ? `<button class="btn" data-gal="${prev}">← ${esc(GAL[prev][2])}</button>` : ""}${next != null ? `<button class="btn" data-gal="${next}">${esc(GAL[next][2])} →</button>` : ""}</div></div>`;
  }
  B.onclick = e => {
    const b = e.target.closest("[data-gal],[data-zoom],[data-go],[data-oir],[data-tema],[data-det],[data-dets],[data-dm]"); if (!b) return;
    if (b.dataset.tema !== undefined){ GAL_T = b.dataset.tema; renderGaleria(); return; }
    if (b.dataset.gal !== undefined){ narrar(null); GV.i = +b.dataset.gal < 0 ? null : +b.dataset.gal; GV.zoom = false; DET.i = null; renderGaleria(); B.scrollTop = 0; if (GV.i != null) progReg("gal:" + GAL[GV.i][0]); return; }
    if (b.dataset.zoom){ GV.zoom = !GV.zoom; renderGaleria(); return; }
    if (b.dataset.dets){ DET.on = !DET.on; DET.i = null; renderGaleria(); return; }
    if (b.dataset.det !== undefined){ DET.i = DET.i === +b.dataset.det ? null : +b.dataset.det; renderGaleria(); $(".gal-dc")?.scrollIntoView({block:"nearest", behavior:"smooth"}); progReg("det:" + GAL[GV.i][0]); return; }
    if (b.dataset.dm){ const n = DETALLES[GAL[GV.i][0]].length; DET.i = ((DET.i ?? -1) + +b.dataset.dm + n) % n; renderGaleria(); return; }
    if (b.dataset.oir){ const g = GAL[GV.i]; narrando() ? narrar(null) : narrar([`${g[2]}. ${g[3]}, ${g[4]}.`, "Qué se ve. " + g[5], "Qué significa. " + g[6], "Contexto. " + g[7]], () => renderGaleria()); renderGaleria(); return; }
    irGo(b.dataset.go);
  };
};
RENDER.galeria = renderGaleria;
const abrirGrabado = id => { const i = GAL.findIndex(g => g[0] === id); if (i < 0) return; GV.i = i; GV.zoom = false; DET.i = null; GAL_T = ""; togglePanel("galeria", true); };

/* ═══════════════ ILUSTRACIONES EN LAS FICHAS ═══════════════ */
const _open8 = open;
open = function(k, id, fly){
  _open8(k, id, fly);
  if (k === "w") return;
  const go = k + ":" + id, gs = GAL.filter(g => g[8].includes(go)).slice(0, 3);
  if (!gs.length) return;
  const B = $("#dsB"), ancla = [...B.querySelectorAll(".ds-sec")].find(s => /WIKIPEDIA/.test(s.querySelector("h4")?.textContent || "")) || B.querySelector(".ds-acts");
  ancla?.insertAdjacentHTML("beforebegin", `<div class="ds-sec"><h4>EN LA GALERÍA</h4><div class="ds-gal">${gs.map(g => `<button data-grab="${g[0]}"><img src="${galURL(g[1], 240)}" alt="" loading="lazy"><span><b>${esc(g[2])}</b><i>${esc(g[3])} · ${esc(g[4])}</i></span></button>`).join("")}</div></div>`);
  B.querySelectorAll("[data-grab]").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); abrirGrabado(b.dataset.grab); }));
};

/* ═══════════════ ILUSTRACIONES EN LAS CRÓNICAS Y EN HERMES ═══════════════ */
const ESC_IMG = {"praga.a":"monas", "praga.c":"vertumnus", "praga.c2":"vertumnus", "praga.d":"khunrath", "londres.b":"ricius", "londres.c2":"mago_rws", "londres.a":"templo"};
const _renderCron = renderCronicas;
renderCronicas = function(){
  _renderCron();
  if (!CR.id || CR.e === "fin") return;
  const gid = ESC_IMG[CR.id + "." + CR.e], g = gid && GAL.find(x => x[0] === gid); if (!g) return;
  $("#panelB .cr-t")?.insertAdjacentHTML("beforebegin", `<button class="cr-img" data-grab="${g[0]}"><img src="${galURL(g[1], 700)}" alt="${esc(g[2])}" decoding="async"><span>${esc(g[2])} · ${esc(g[3])}</span></button>`);
  $("#panelB .cr-img").addEventListener("click", e => { e.stopPropagation(); abrirGrabado(g[0]); });
};
RENDER.cronicas = renderCronicas;
const _renderHermes = renderHermes;
renderHermes = function(){
  _renderHermes();
  if (HM.c !== "quien") return;
  const g = GAL.find(x => x[0] === "siena");
  $("#panelB .hm-b .hm-lead")?.insertAdjacentHTML("afterend", `<button class="cr-img" data-grab="siena"><img src="${galURL(g[1], 700)}" alt="${esc(g[2])}" decoding="async"><span>${esc(g[2])} · ${esc(g[3])}, ${esc(g[4])} · toca para explorar sus detalles</span></button>`);
  $("#panelB [data-grab]").addEventListener("click", e => { e.stopPropagation(); abrirGrabado("siena"); });
};
RENDER.hermes = renderHermes;

const _insignias4 = insignias;
insignias = function(){ const ins = _insignias4(); ins.push(["Observador", "Descubre los detalles de cinco grabados", Object.keys(PROG.usos).filter(k => k.startsWith("det:")).length >= 5, "⌕"]); return ins; };
DESC.galeria = `${GAL.length} grabados por temas, con puntos de detalle que se pueden tocar`;
