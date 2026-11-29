/* ARCANUM · ¿Por qué estos saberes? Para qué servían, por qué se creyeron, por qué se rechazaron,
   por qué persisten y por qué estudiarlos. Añade también el «por qué» a cada corriente.
   Se carga después de filosofia.js. */
"use strict";

const PQ_CAP = [["preguntas", "Las preguntas"], ["saberes", "Cada saber"], ["rechazo", "El rechazo"], ["persisten", "Por qué persisten"], ["estudiar", "Por qué estudiarlos"]];
// [id, nombre, para qué servía, por qué se creía, qué dejó, qué dice hoy la investigación, sección]
const SABERES = [
  ["astro", "Astrología", "Anticipar el destino de reyes, reinos y personas; elegir el momento propicio para una boda, una batalla o una operación; diagnosticar y tratar enfermedades según el cielo.",
    "El Sol marca las estaciones y la Luna las mareas: era razonable pensar que los demás astros también influían en la tierra. En un cosmos ordenado y finito, con la Tierra en el centro, todo estaba conectado.",
    "La astronomía, que durante siglos se financió calculando horóscopos; el calendario, los nombres de los días de la semana y palabras como «desastre» (mala estrella) o «influencia» (el flujo de los astros).",
    "Los estudios controlados no han encontrado relación entre la posición de los astros y la personalidad o el destino; el más citado es el experimento a doble ciego de Shawn Carlson, publicado en Nature en 1985.", "astrologia"],
  ["alq", "Alquimia", "Transmutar metales vulgares en oro, preparar medicinas y un elixir que alargara la vida, y, en su vertiente espiritual, purificar el alma como se purifica la materia.",
    "Se pensaba que los metales crecían en la tierra y maduraban hacia el oro, el más perfecto; el alquimista solo aceleraría un proceso natural. Los cambios de color y estado en el laboratorio parecían confirmarlo.",
    "Los instrumentos y técnicas del laboratorio: destilación, sublimación, crisoles, alambiques. Boyle y Newton fueron alquimistas, y la química moderna nació de ella sin una ruptura brusca.",
    "La transmutación química de metales es imposible; la nuclear existe, pero no es la que buscaban. Jung leyó sus símbolos como imágenes de la transformación psicológica.", "laboratorio"],
  ["cab", "Cábala", "Comprender la naturaleza de Dios y el sentido oculto de la Torá, dar significado místico a cada mandamiento y, según algunas escuelas, ayudar a «reparar» el mundo.",
    "Si la Torá es palabra divina, cada letra y cada número debe tener sentido. La cábala ofrecía a los judíos medievales una vía de experiencia interior frente al racionalismo filosófico de su tiempo.",
    "El Árbol de la Vida, la gematría y una enorme literatura mística; la cábala cristiana del Renacimiento y casi todo el sistema simbólico del ocultismo moderno.",
    "Gershom Scholem la convirtió en un campo de estudio histórico: hoy se analiza como una de las grandes tradiciones místicas de la humanidad.", "arbol"],
  ["herm", "Hermetismo", "Guiar al alma hacia el conocimiento de Dios y de sí misma, en una vía personal de salvación por la gnosis.",
    "Se creía que procedía de un sabio egipcio antiquísimo, anterior a Moisés: si todas las religiones derivaban de él, estudiarlo era acercarse a la verdad original.",
    "La idea de que el ser humano es un microcosmos y un «gran milagro», la doctrina de las correspondencias y el impulso de la magia y la ciencia renacentistas.",
    "Isaac Casaubon demostró en 1614 que los textos son de los siglos I a III; hoy se estudian como testimonio de la religiosidad del Egipto romano.", "hermes"],
  ["magia", "Magia", "Actuar sobre el mundo por medios ocultos: proteger, curar, atraer el amor o la fortuna, comunicarse con ángeles y demonios, o transformarse uno mismo.",
    "En un universo de simpatías y correspondencias, una piedra, una planta o un signo podían canalizar la virtud de un planeta. La magia era la parte práctica de una filosofía de la naturaleza.",
    "Buena parte de la farmacopea antigua, el estudio de las propiedades de los materiales y, según algunos historiadores, el ideal experimental de dominar la naturaleza que heredó la ciencia.",
    "Su eficacia no se ha demostrado, pero la antropología estudia sus funciones sociales y la psicología muestra que los rituales reducen la ansiedad.", "sigilos"],
  ["tarot", "Tarot y adivinación", "El tarot nació como juego de naipes; desde el siglo XVIII se usó para adivinar y, en el siglo XX, como herramienta de reflexión. Toda adivinación busca reducir la incertidumbre ante decisiones importantes.",
    "Si el universo tiene un orden, el azar aparente de las cartas, las monedas o las vísceras podría reflejarlo. Muchas tradiciones veían en la adivinación un diálogo con los dioses.",
    "Un riquísimo repertorio de imágenes, del Renacimiento italiano al Rider-Waite y Dalí, y su uso actual como herramienta de autoconocimiento y creatividad.",
    "No hay pruebas de que prediga nada. Muchos de sus aciertos se explican por el efecto Barnum (Forer, 1949): las descripciones vagas parecen hechas a medida.", "significados"],
  ["esp", "Espiritismo", "Comunicarse con los muertos, consolar a quienes habían perdido a sus seres queridos y demostrar empíricamente la vida tras la muerte.",
    "Llegó en la era del telégrafo: si se podían enviar mensajes invisibles por un cable, ¿por qué no desde el más allá? Las guerras y la alta mortalidad infantil multiplicaban el duelo.",
    "La investigación psíquica, que dio origen a la parapsicología; un movimiento social que apoyó el feminismo y la abolición; y el espiritismo kardeciano, aún muy vivo en Brasil.",
    "Muchos médiums fueron desenmascarados; la investigación no ha probado la comunicación con los muertos. Sus fenómenos se estudian hoy desde la psicología de la sugestión y la disociación.", "influyentes"],
  ["teos", "Teosofía y ocultismo moderno", "Reconciliar la ciencia, la religión y la filosofía en una sola sabiduría, y ofrecer una espiritualidad alternativa a las iglesias en la era de Darwin.",
    "El darwinismo y la crítica bíblica habían hecho tambalear la fe tradicional; la teosofía prometía una evolución espiritual compatible con la ciencia y abierta a Oriente.",
    "El interés occidental por el hinduismo y el budismo, el arte abstracto de Kandinsky, Mondrian y af Klint, y gran parte de la espiritualidad «New Age».",
    "Sus «maestros» y sus textos revelados no superaron el escrutinio (informe Hodgson, 1885), pero su influencia cultural es indiscutible.", "corrientes"],
  ["psi", "Psicología profunda", "Comprender la psique a través de los símbolos que el esoterismo había acumulado: sueños, mitos, alquimia, tarot.",
    "Jung encontró en los sueños de sus pacientes imágenes casi idénticas a las de los tratados alquímicos y los mitos, y propuso que procedían de un inconsciente colectivo.",
    "Los conceptos de arquetipo, sombra, individuación y sincronicidad, y una nueva lectura del esoterismo como lenguaje del alma.",
    "Sus ideas son influyentes en la cultura y en algunas terapias, pero el inconsciente colectivo y la sincronicidad no tienen confirmación experimental.", "corrientes"]
];
// por qué surgió, para qué servía y qué dejó cada corriente
const POR = {
  herm:["En el Egipto romano, griegos y egipcios cultos buscaban una vía personal de salvación que uniera la filosofía griega con la sabiduría de los templos.", "Guiar al alma hacia el conocimiento de Dios y de sí misma.", "La doctrina de las correspondencias y la idea del ser humano como microcosmos; el impulso del esoterismo renacentista."],
  gnos:["En el siglo II, cristianos y judíos helenizados intentaban responder a una pregunta: ¿cómo un Dios bueno pudo crear un mundo lleno de sufrimiento?", "Liberar la chispa divina atrapada en el ser humano mediante un conocimiento revelado.", "El mito del alma caída en un mundo ajeno, que reaparece en los cátaros, en Jung y en la literatura de Philip K. Dick."],
  neop:["En la crisis del siglo III, Plotino buscó en Platón una vía racional y contemplativa para volver a lo divino.", "Ascender hacia el Uno por la contemplación y, con Jámblico, por el ritual.", "La metafísica de la mística cristiana, islámica y judía, y la base teórica de la magia del Renacimiento."],
  cab:["En la Provenza y Castilla de los siglos XII y XIII, ante el racionalismo de Maimónides, algunos judíos buscaron el sentido oculto de la Torá y de los mandamientos.", "Comprender la estructura de Dios a través de las sefirot y reparar el mundo con la práctica religiosa.", "El Árbol de la Vida, la gematría y la cábala cristiana que alimentó todo el ocultismo moderno."],
  alq:["En el Egipto grecorromano se unieron las técnicas de orfebreros y tintoreros con la filosofía griega de los cuatro elementos.", "Transmutar metales, fabricar medicinas y purificar a la vez la materia y el alma.", "El laboratorio y sus técnicas, y la química moderna, que nació de ella."],
  astro:["En Mesopotamia se leían los presagios del cielo para el rey; en el Egipto helenístico se unieron a la geometría griega y nació el horóscopo personal.", "Anticipar el destino, elegir el momento propicio y orientar la medicina.", "La astronomía, el calendario, los días de la semana y palabras como «desastre» o «influencia»."],
  rosa:["Entre 1614 y 1616, en una Alemania al borde de la guerra de los Treinta Años, unos manifiestos anunciaron una reforma universal del saber y de la religión.", "Unir ciencia, medicina y fe en una hermandad secreta de sabios al servicio de la humanidad.", "El ideal de una comunidad de sabios y una larga serie de órdenes rosacruces modernas."],
  mason:["En el siglo XVIII, la masonería convirtió los antiguos gremios de constructores en sociedades de sociabilidad ilustrada; algunos ritos añadieron grados esotéricos.", "El perfeccionamiento moral e iniciático y la fraternidad entre personas de distintas creencias.", "El modelo de iniciación por grados que copiaron casi todas las órdenes ocultistas."],
  mart:["En la Francia del siglo XVIII, Martinès de Pasqually y Saint-Martin respondieron a la Ilustración con una teosofía de la caída y la reintegración; en el XIX, Lévi y Papus crearon el «ocultismo».", "Reintegrar al ser humano caído en su estado divino original.", "La palabra «ocultismo», el tarot cabalístico y la red de órdenes francesas de la Belle Époque."],
  esp:["En 1848, en la era del telégrafo y de las grandes pérdidas por guerras y epidemias, las hermanas Fox ofrecieron pruebas «experimentales» de la vida tras la muerte.", "Comunicarse con los muertos, consolar el duelo y demostrar la inmortalidad.", "La investigación psíquica y la parapsicología, y el espiritismo kardeciano en América Latina."],
  teos:["En 1875, cuando Darwin y la crítica bíblica sacudían la fe, Blavatsky y Olcott propusieron una sabiduría antigua que reconciliara ciencia y religión.", "Revelar una doctrina secreta común a todas las religiones y guiar la evolución espiritual de la humanidad.", "La llegada del hinduismo y el budismo a Occidente, el arte abstracto y la espiritualidad «New Age»."],
  gd:["En el Londres victoriano, profesionales de clase media buscaban una experiencia espiritual directa fuera de las iglesias.", "Transformar al iniciado mediante el ritual, la visualización y un sistema completo de correspondencias.", "El tarot moderno, la magia ceremonial contemporánea, Thelema y, en parte, la Wicca."],
  thel:["En 1904, Crowley anunció el comienzo de una nueva era, la de Horus, tras dictarle el Libro de la Ley una entidad en El Cairo.", "Descubrir y cumplir la «verdadera voluntad» de cada persona.", "Una gran influencia en la contracultura, el rock y la magia del caos."],
  antro:["En 1912–1913, Rudolf Steiner se separó de la teosofía para proponer una vía espiritual occidental y cristiana.", "Conocer el mundo espiritual mediante un pensamiento entrenado y aplicarlo a la vida práctica.", "Las escuelas Waldorf, la agricultura biodinámica y la banca ética; su medicina es muy discutida."],
  cuarto:["Hacia 1912–1915, Gurdjieff empezó a enseñar en Rusia un camino que no exigía retirarse del mundo.", "Despertar del «sueño» mecánico en que vive la conciencia, trabajando sobre uno mismo en la vida corriente.", "Las danzas o «movimientos» y una gran influencia en la espiritualidad del siglo XX."],
  trad:["En los años veinte, René Guénon denunció la modernidad como una decadencia y buscó la tradición primordial perdida.", "Recuperar una verdad metafísica común a todas las religiones tradicionales.", "El estudio comparado de las religiones y, por otra vía, una influencia política reaccionaria (Evola)."],
  wicca:["En la Inglaterra de posguerra, Gerald Gardner presentó en 1954 una religión de la naturaleza y de la diosa, que decía heredar de las brujas antiguas.", "Celebrar los ciclos de la naturaleza, practicar la magia y recuperar lo sagrado femenino.", "El neopaganismo, la rueda del año y una espiritualidad ecologista."],
  caos:["En la Inglaterra de los años setenta, Peter Carroll y Ray Sherwin, inspirados por Spare, quisieron una magia sin dogmas.", "Usar la creencia como una herramienta: lo que importa es el resultado.", "Una influencia notable en la cultura digital, los cómics y el arte contemporáneo."],
  psi:["En los años diez y veinte, Jung encontró en los sueños de sus pacientes imágenes de la alquimia y de los mitos.", "Comprender la psique y acompañar el proceso de individuación.", "Los arquetipos, la sincronicidad y una lectura psicológica de todo el esoterismo."],
  acad:["Desde los años sesenta, historiadores como Frances Yates y Antoine Faivre mostraron que el esoterismo era una parte central, y olvidada, de la cultura occidental.", "Estudiarlo con rigor histórico, sin afirmarlo ni ridiculizarlo.", "Cátedras en París (1965) y Ámsterdam (1999), revistas y una nueva comprensión del Renacimiento y la modernidad."]
};
let PQ = {c:"preguntas", s:null};
function renderPorque(){
  const t = {
    preguntas:`<p class="hm-lead">Durante la mayor parte de la historia, la astrología, la alquimia o la magia no fueron supersticiones marginales: eran la ciencia, la medicina y la religión de su tiempo, y las practicaban los mejores sabios. Nacieron para responder a preguntas que todos nos seguimos haciendo.</p>
      <dl class="hm-dl pq-q">
        <dt>¿Cómo está hecho el mundo?</dt><dd>Antes de la ciencia moderna, el cosmos se veía como un ser vivo, ordenado y lleno de correspondencias: lo que ocurría arriba, en los cielos, se reflejaba abajo, en la tierra y en el cuerpo. Las tradiciones esotéricas eran formas de leer ese orden.</dd>
        <dt>¿Qué va a pasar?</dt><dd>Una mala cosecha, una guerra o una epidemia podían arruinarlo todo. La astrología, el I Ching o el tarot prometían reducir la incertidumbre y ayudar a decidir.</dd>
        <dt>¿Cómo curarse?</dt><dd>La medicina antigua dependía de los astros, de los humores y de las propiedades ocultas de plantas y piedras. Médicos como Paracelso eran a la vez alquimistas y astrólogos.</dd>
        <dt>¿Se puede transformar la materia y el alma?</dt><dd>La alquimia buscaba el oro y la salud, pero también un cambio interior. La pregunta por la transformación une el laboratorio con la vida espiritual.</dd>
        <dt>¿Hay algo más allá?</dt><dd>Comunicarse con los dioses, los ángeles o los muertos, y saber qué ocurre con el alma, fue la preocupación de la teúrgia, la cábala, la magia ceremonial y el espiritismo.</dd>
        <dt>¿Quién soy y qué sentido tiene mi vida?</dt><dd>El hermetismo y la gnosis prometían un conocimiento que salva; la psicología de Jung, un camino de individuación. Es la pregunta que más ha sobrevivido.</dd>
      </dl>
      <p>Por eso ARCANUM los presenta como historia del pensamiento: entender por qué personas inteligentes creyeron en ellos explica tanto como saber si eran ciertos.</p>`,
    saberes:`<p class="hm-lead">Para qué servía cada saber, por qué resultaba convincente, qué dejó y qué dice hoy la investigación. Toca uno para abrirlo.</p>
      ${SABERES.map(([id, n, sirve, cree, dejo, hoy, sec]) => `<details class="pq-s"${PQ.s === id ? " open" : ""} data-sab="${id}"><summary>${esc(n)}</summary>
        <dl class="hm-dl"><dt>Para qué servía</dt><dd>${esc(sirve)}</dd><dt>Por qué se creía</dt><dd>${esc(cree)}</dd><dt>Qué dejó</dt><dd>${esc(dejo)}</dd><dt>Qué dice hoy la investigación</dt><dd>${esc(hoy)}</dd></dl>
        <button class="btn" data-sec="${sec}">Ir a la sección</button></details>`).join("")}`,
    rechazo:`<p class="hm-lead">Entre los siglos XVII y XVIII, estos saberes pasaron de estar en el centro de la cultura a ser «superstición». No fue un único golpe, sino varios a la vez.</p>
      <dl class="hm-dl">
        <dt>La crítica de los textos</dt><dd>En 1614, Isaac Casaubon demostró que los escritos de Hermes no eran antiquísimos, sino de los primeros siglos de nuestra era. La autoridad de la «sabiduría antigua» se vino abajo.</dd>
        <dt>La revolución científica</dt><dd>La física mecánica de Galileo, Descartes y Newton describía el mundo como una máquina de materia en movimiento, sin almas ni simpatías. Marin Mersenne atacó por escrito al hermético Robert Fludd en los años 1620.</dd>
        <dt>Las Iglesias</dt><dd>Católicos y protestantes condenaron la magia y la adivinación como pacto con el demonio o como idolatría; Giordano Bruno murió en la hoguera en 1600, aunque por razones teológicas más amplias.</dd>
        <dt>La Ilustración</dt><dd>Kant, en Sueños de un visionario (1766), y Voltaire ridiculizaron a los visionarios. La razón ilustrada convirtió el esoterismo en el ejemplo de lo que no debía pensarse.</dd>
      </dl>
      <p>El historiador Wouter Hanegraaff lo llama «conocimiento rechazado»: la cultura occidental moderna se definió en buena medida contra él, y por eso lo excluyó también de la historia oficial del pensamiento.</p>`,
    persisten:`<p class="hm-lead">Si la ciencia no los respalda, ¿por qué casi un tercio de los adultos de Estados Unidos dice creer en la astrología, según una encuesta del Pew Research Center de 2018? La psicología y la antropología ofrecen varias respuestas.</p>
      <dl class="hm-dl">
        <dt>Dan control ante la incertidumbre</dt><dd>El antropólogo Bronisław Malinowski observó que los isleños de Trobriand no usaban magia para pescar en la laguna tranquila, pero sí en mar abierto, donde el peligro era imprevisible.</dd>
        <dt>Los rituales calman</dt><dd>Experimentos de psicología han mostrado que realizar un ritual, aunque sea inventado, reduce la ansiedad y ayuda a sobrellevar una pérdida.</dd>
        <dt>Parecen acertar</dt><dd>El efecto Barnum hace que una descripción vaga nos parezca personal, y el sesgo de confirmación nos hace recordar los aciertos y olvidar los fallos.</dd>
        <dt>Dan sentido y comunidad</dt><dd>Ofrecen un relato sobre quién es uno, un lenguaje compartido y, a veces, un grupo al que pertenecer.</dd>
        <dt>Reencantan el mundo</dt><dd>Max Weber habló en 1917 del «desencantamiento del mundo» que trajo la modernidad. Para muchas personas, los símbolos esotéricos devuelven belleza, misterio y profundidad a la vida.</dd>
      </dl>`,
    estudiar:`<p class="hm-lead">No hace falta creer en la astrología para que estudiarla tenga sentido. Estas tradiciones son una llave para entender buena parte de nuestra cultura.</p>
      <dl class="hm-dl">
        <dt>Para entender la ciencia</dt><dd>La química nació de la alquimia y la astronomía se financió durante siglos con la astrología. Newton dejó más de un millón de palabras sobre alquimia; Keynes, que compró sus manuscritos, lo llamó «el último de los magos».</dd>
        <dt>Para entender el arte</dt><dd>De Durero a Kandinsky, de Yeats a Borges, de Satie a Bowie, muchas obras maestras son incomprensibles sin estas ideas.</dd>
        <dt>Para entender la psique</dt><dd>Los símbolos del esoterismo muestran cómo los seres humanos han pensado el alma, el deseo y la transformación, y la psicología moderna se apoyó en ellos.</dd>
        <dt>Para pensar con más libertad</dt><dd>Saber cómo se fabrican una antigüedad falsa, un linaje inventado o una conspiración ayuda a reconocerlos hoy. Las clases de investigación de ARCANUM practican ese método.</dd>
      </dl>
      <p>El criterio de ARCANUM es el del estudio académico del esoterismo: describir con precisión lo que se creía y por qué, separar la historia de la leyenda y no afirmar ni ridiculizar ninguna creencia.</p>
      <div class="hm-f" style="border:0;margin:0;padding-top:4px"><button class="btn pri" data-sec="clases">Clases de investigación</button><button class="btn" data-sec="filosofia">Filosofía y esoterismo</button></div>`
  }[PQ.c];
  $("#panelB").innerHTML = `<div class="hm">
    <header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><circle cx="24" cy="24" r="17"/><path d="M18.5 19a5.5 5.5 0 1 1 7.7 5c-1.4.6-2.2 1.8-2.2 3.2v1.8"/><circle cx="24" cy="34.5" r="1.2"/></svg>
      <div><h2>¿Por qué estos saberes?</h2><p>Para qué servían, por qué se creyeron, por qué se rechazaron y por qué siguen vivos</p></div></header>
    <nav class="hm-tabs" role="tablist" aria-label="Capítulos">${PQ_CAP.map(([k, n]) => `<button role="tab" aria-selected="${PQ.c === k}" data-cap="${k}">${n}</button>`).join("")}</nav>
    <div class="hm-b" role="tabpanel">${t}</div>
    <div class="hm-f"><button class="btn" data-ia="¿Por qué personas inteligentes como Kepler, Newton o Yeats se interesaron por la astrología, la alquimia o la magia?">Preguntar a la IA</button></div></div>`;
  const B = $("#panelB");
  B.onclick = e => {
    const b = e.target.closest("[data-cap],[data-sec],[data-ia]"); if (!b) return;
    if (b.dataset.cap){ PQ.c = b.dataset.cap; renderPorque(); B.scrollTop = 0; $(`.hm-tabs [data-cap="${PQ.c}"]`)?.focus({preventScroll:true}); return; }
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    togglePanel(b.dataset.sec, true);
  };
  B.querySelectorAll(".pq-s").forEach(d => d.addEventListener("toggle", () => { if (d.open) PQ.s = d.dataset.sab; }));
  B.querySelector(".hm-tabs").onkeydown = e => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const i = PQ_CAP.findIndex(c => c[0] === PQ.c), j = (i + (e.key === "ArrowRight" ? 1 : PQ_CAP.length - 1)) % PQ_CAP.length;
    PQ.c = PQ_CAP[j][0]; renderPorque(); $(`.hm-tabs [data-cap="${PQ.c}"]`)?.focus();
  };
  if (typeof glLink === "function") glLink(B.querySelector(".hm-b"));
}
const irPorque = (cap, sab) => { PQ.c = cap; PQ.s = sab || null; togglePanel("porque", true); };

/* ═══════════════ EL «POR QUÉ» EN CADA CORRIENTE Y SECCIÓN ═══════════════ */
const _corrientes = RENDER.corrientes;
RENDER.corrientes = function(){
  _corrientes();
  const B = $("#panelB");
  B.querySelector(".hint")?.insertAdjacentHTML("afterend", `<button class="item pq-cta" data-pq="preguntas"><span class="tx"><b>¿Por qué surgieron estos saberes?</b><span>Para qué servían, por qué se creyeron y qué dejaron</span></span></button>`);
  B.querySelectorAll(".corr").forEach((el, i) => {
    const c = D.cor[i], p = c && POR[c.id]; if (!p) return;
    el.querySelector("ul")?.insertAdjacentHTML("afterend", `<details class="pq-c"><summary>Por qué surgió y qué dejó</summary><dl><dt>Por qué surgió</dt><dd>${esc(p[0])}</dd><dt>Qué buscaba</dt><dd>${esc(p[1])}</dd><dt>Qué dejó</dt><dd>${esc(p[2])}</dd></dl></details>`);
  });
  B.querySelector("[data-pq]")?.addEventListener("click", e => { e.stopPropagation(); irPorque("preguntas"); });
};
const ctaPorque = (sab, titulo) => `<button class="item pq-cta" data-pqs="${sab}"><span class="tx"><b>${titulo}</b><span>Para qué servía, por qué se creía, qué dejó y qué dice hoy la investigación</span></span></button>`;
function conPorque(fn, sab, tit){
  return function(){
    const r = fn.apply(this, arguments), B = $("#panelB");
    if (B && !B.querySelector("[data-pqs]")){ B.insertAdjacentHTML("afterbegin", ctaPorque(sab, tit)); B.querySelector("[data-pqs]").addEventListener("click", e => { e.stopPropagation(); irPorque("saberes", sab); }); }
    return r;
  };
}
// las funciones que se vuelven a llamar a sí mismas por su nombre se envuelven también por su nombre
renderAstro = conPorque(renderAstro, "astro", "¿Por qué se creyó en la astrología?");
renderSigilos = conPorque(renderSigilos, "magia", "¿Por qué se practicaba la magia?");
renderSignificados = conPorque(renderSignificados, "tarot", "¿Para qué servía el tarot?");
renderLaboratorio = conPorque(renderLaboratorio, "alq", "¿Qué buscaban los alquimistas?");
RENDER.tarot = conPorque(RENDER.tarot, "tarot", "¿Para qué servía el tarot?");
Object.assign(RENDER, {significados:renderSignificados, laboratorio:renderLaboratorio});

/* ═══════════════ INTEGRACIÓN ═══════════════ */
SECC.push(["porque", PREF.lang === "en" ? "WHY THESE KNOWLEDGES?" : "¿POR QUÉ ESTOS SABERES?"]);
Object.assign(EN, {"¿POR QUÉ ESTOS SABERES?":"WHY THESE KNOWLEDGES?", "Las preguntas":"The questions", "Cada saber":"Each knowledge", "El rechazo":"The rejection", "Por qué persisten":"Why they persist", "Por qué estudiarlos":"Why study them", "Por qué surgió y qué dejó":"Why it arose and what it left"});
DESC.porque = "Para qué servían estos saberes, por qué se creyeron, por qué se rechazaron y por qué estudiarlos";
ICON.porque = '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.5a2.8 2.8 0 1 1 3.9 2.5c-.7.3-1.2.9-1.2 1.6v.9"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/>';
RENDER.porque = renderPorque;
(() => { const s = GRUPOS.find(g => g[1].includes("filosofia")); if (s) s[1].unshift("porque"); })();
const _togglePanel6 = togglePanel;
togglePanel = function(p, force){ _togglePanel6(p, force); if (S.panel === "porque") $("#panel")?.classList.add("ancho"); };
SUGER.splice(0, 0, "¿Por qué personas como Newton o Kepler practicaron la alquimia y la astrología?");
ITIN.find(x => x[0] === "metodo")?.[3].unshift(["¿Por qué estos saberes?", "sec:porque"]);
