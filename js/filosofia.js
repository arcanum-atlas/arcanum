/* ARCANUM · Hermes Trismegisto en profundidad y Filosofía y esoterismo.
   Se carga después de cultura.js. */
"use strict";

/* ═══════════════ HERMES TRISMEGISTO ═══════════════ */
const HM_CAP = [["quien", "Quién fue"], ["textos", "Los textos"], ["doctrinas", "Doctrinas"], ["transmision", "Transmisión"], ["hoy", "Legado"]];
const CH = [
  ["I", "Poimandres", "La revelación del Nous: creación del mundo, caída del Hombre arquetípico y ascenso del alma por las siete esferas.", "poimandres"],
  ["II", "Sin título (a Asclepio)", "Diálogo sobre el movimiento y el lugar: el cosmos se mueve en algo inmóvil, que es Dios."],
  ["III", "Discurso sagrado", "Breve himno cosmogónico en prosa, cercano al Génesis griego."],
  ["IV", "La crátera, o la Mónada", "Dios llenó una crátera de Nous y la envió a la tierra para que se sumergieran en ella quienes quisieran conocer."],
  ["V", "Dios es invisible y visible a la vez", "Dios se oculta en sí mismo y se muestra en todas sus obras."],
  ["VI", "El Bien está solo en Dios", "Nada en el mundo es plenamente bueno; el Bien pertenece solo a Dios."],
  ["VII", "El mayor mal es ignorar a Dios", "Breve exhortación a despertar de la embriaguez de la ignorancia."],
  ["VIII", "Nada de lo que existe perece", "La muerte es solo disolución: el cosmos, segundo dios, es inmortal."],
  ["IX", "Sobre la intelección y la sensación", "La relación entre el conocer y el percibir; la piedad como conocimiento de Dios."],
  ["X", "La llave", "Resumen de las enseñanzas generales; el destino de las almas y la visión del Bien."],
  ["XI", "El Nous a Hermes", "«Si no te haces igual a Dios no puedes comprenderlo»: el alma debe abarcar el universo.", "hacerse-dios"],
  ["XII", "Sobre el intelecto común", "El Nous está en todas las cosas; el destino, la necesidad y el orden."],
  ["XIII", "Sobre el renacimiento", "Discurso secreto en la montaña: Tat renace al expulsar doce vicios con diez potencias divinas."],
  ["XIV", "Carta a Asclepio", "Dios como creador de todo lo que llega a ser; nada existe sin un hacedor."],
  ["XV", "No existe", "La numeración salta del XIV al XVI por un error de las ediciones del siglo XVI, que se ha conservado."],
  ["XVI", "Definiciones de Asclepio al rey Amón", "Elogio del Sol como demiurgo visible y de los demonios que obran bajo él."],
  ["XVII", "Fragmento (Tat al rey)", "Breve fragmento sobre las imágenes de los dioses y los cuerpos incorpóreos."],
  ["XVIII", "El alma estorbada por el cuerpo", "Encomio de los reyes, en forma de discurso retórico."]
];
const HM_DOC = [
  ["Un Dios uno, invisible y manifiesto", "Dios es el Uno, el Bien y el Padre; no tiene nombre porque está por encima de todo, pero se muestra en cada una de sus obras.", "CH V y VI"],
  ["El Nous y la gnosis", "La mente divina se ofrece a quien la busca. La salvación no viene de los ritos ni de la fe, sino del conocimiento de Dios y de uno mismo.", "CH I y IV"],
  ["La caída del Hombre", "El Hombre arquetípico, imagen de Dios, se inclinó hacia la Naturaleza, se enamoró de su reflejo en ella y quedó unido a un cuerpo: por eso el ser humano es doble, mortal e inmortal.", "CH I, 12–15"],
  ["El ascenso por las esferas", "Al morir, el alma sube a través de las siete esferas planetarias y devuelve a cada una el vicio que recibió al bajar, hasta llegar desnuda a la octava, donde canta con las potencias.", "CH I, 24–26"],
  ["El renacimiento", "Quien renace expulsa de sí los vicios, «verdugos» del alma, y recibe las potencias divinas: se convierte en un nuevo ser.", "CH XIII"],
  ["El ser humano, gran milagro", "El hombre es un ser divino que une lo mortal y lo inmortal, honra a los dioses y cuida de la tierra.", "Asclepio, 6"],
  ["El cosmos, segundo dios", "El mundo es un ser vivo eterno, imagen del Dios primero, y el ser humano es la tercera imagen.", "CH VIII"],
  ["Hacerse semejante a Dios", "Lo semejante se conoce por lo semejante: para comprender a Dios hay que dilatar la mente hasta abarcar todo el universo.", "CH XI, 20"]
];
// CH I, 25: lo que el alma devuelve a cada esfera al ascender
const ESFERAS = [["luna", "Luna", "la fuerza de crecer y menguar"], ["mercurio", "Mercurio", "la astucia que maquina el mal"], ["venus", "Venus", "el deseo engañoso"], ["sol", "Sol", "la arrogancia del poder"],
  ["marte", "Marte", "la audacia impía y temeraria"], ["jupiter", "Júpiter", "la codicia de riquezas"], ["saturno", "Saturno", "la mentira que acecha"]];
const HM_LINEA = [
  ["s. III a. C.", "En el Egipto ptolemaico, el griego Hermes se identifica con Thot, dios de la escritura, venerado en Hermópolis.", "l:hermopolis"],
  ["s. I–III", "Se escriben en griego, en el Egipto romano, los tratados del Corpus Hermeticum y el Asclepio.", "l:alejandria"],
  ["c. 200", "Clemente de Alejandría describe una procesión de sacerdotes egipcios que llevan 42 libros de Hermes.", ""],
  ["c. 300", "El cristiano Lactancio presenta a Hermes como un profeta pagano que anunció la verdad cristiana.", ""],
  ["c. 350", "Se copian en Egipto los códices de Nag Hammadi, que incluyen tres textos herméticos.", "l:nagHammadi"],
  ["c. 420", "San Agustín condena el pasaje del Asclepio sobre las estatuas animadas.", "lec:estatuas"],
  ["s. IX", "Abu Ma'shar difunde la leyenda de los tres Hermes; el islam lo identifica con el profeta Idris. Los sabeos de Harrán lo veneran como profeta.", "l:harran"],
  ["s. XII", "Se traducen al latín la Tabla de Esmeralda y textos herméticos árabes; circula el Libro de los veinticuatro filósofos.", "l:toledo"],
  ["1460", "Un monje lleva a Florencia un manuscrito griego del Corpus Hermeticum para Cosme de Médici.", ""],
  ["1463", "Cosme ordena a Ficino traducirlo antes que a Platón. Se imprime en 1471 con el título de Pimander.", "l:careggi"],
  ["1488", "El pavimento de la catedral de Siena representa a «Hermes Mercurio Trismegisto, contemporáneo de Moisés».", ""],
  ["1591", "Francesco Patrizi propone enseñar a Hermes en las universidades en lugar de Aristóteles.", ""],
  ["1614", "Isaac Casaubon demuestra, por su griego, que los tratados son posteriores a Cristo.", "t:prisca"],
  ["1945", "Hallazgo de Nag Hammadi; empieza la edición crítica de Nock y Festugière (1945–1954).", "l:nagHammadi"],
  ["1964", "Frances Yates publica Giordano Bruno y la tradición hermética.", "t:yates"],
  ["1986", "Garth Fowden, en The Egyptian Hermes, devuelve los textos a su contexto egipcio real.", ""],
  ["1992", "Brian Copenhaver publica la traducción inglesa de referencia de la Hermetica.", ""]
];
let HM = {c:"quien", esf:-1};
function esferasSVG(){
  const cx = 160, cy = 160, n = ESFERAS.length;
  let h = `<circle cx="${cx}" cy="${cy}" r="152" class="es-o${HM.esf === n ? " on" : ""}" data-esf="${n}"/><text x="${cx}" y="${cy - 138}" class="es-l">Ogdóada</text>`;
  for (let i = n - 1; i >= 0; i--){
    const r = 22 + (i + 1) * 17, on = HM.esf >= i;
    h += `<circle cx="${cx}" cy="${cy}" r="${r}" class="es-c${on ? " on" : ""}${HM.esf === i ? " cur" : ""}" data-esf="${i}"/>`;
    const an = (200 + i * 52) * Math.PI / 180, gx = cx + r * Math.cos(an), gy = cy + r * Math.sin(an);
    h += `<circle cx="${gx}" cy="${gy}" r="11" class="es-gb" data-esf="${i}"/><text x="${gx}" y="${gy + 6}" class="es-g${on ? " on" : ""}" data-esf="${i}">${PG[ESFERAS[i][0]]}</text>`;
  }
  h += `<circle cx="${cx}" cy="${cy}" r="18" class="es-t"/><text x="${cx}" y="${cy + 3}" class="es-l es-tl">Tierra</text>`;
  const r = HM.esf < 0 ? 0 : HM.esf >= n ? 145 : 22 + (HM.esf + 1) * 17;
  h += `<circle cx="${cx}" cy="${cy - r}" r="5" class="es-alma"/>`;
  return `<svg viewBox="0 0 320 320" class="es-svg" role="img" aria-label="El ascenso del alma por las siete esferas planetarias">${h}</svg>`;
}
function renderHermes(){
  const t = {
    quien:`<p class="hm-lead">Hermes Trismegisto, el «tres veces grandísimo», nunca existió como persona. Nació en el Egipto de los Ptolomeos, en el siglo III a. C., cuando los griegos identificaron a su dios Hermes, mensajero e intérprete, con <b>Thot</b>, el dios egipcio de la escritura, el cálculo, la sabiduría y la magia, venerado en Hermópolis con forma de ibis o de babuino.</p>
      <p>El epíteto procede de una fórmula egipcia de alabanza a Thot, «grande, grande, grande». Con el tiempo, el dios se convirtió en un sabio humano: un antiguo rey o sacerdote de Egipto que habría escrito miles de libros. Jámblico, citando a Manetón, le atribuye 36 525.</p>
      <h3>Los tres Hermes</h3>
      <p>En el siglo IX, el astrólogo Abu Ma'shar difundió en el mundo islámico la leyenda de tres Hermes: el primero, anterior al diluvio, grabó la sabiduría en los templos para salvarla; el segundo vivió en Babilonia; el tercero, en Egipto, enseñó la alquimia. El islam lo identificó con el profeta <b>Idris</b>, y la tradición judía y cristiana, con <b>Enoc</b>.</p>
      <h3>Por qué importa</h3>
      <p>Durante siglos, Hermes encarnó la idea de una sabiduría antiquísima, anterior a Moisés y a Platón, que habría anunciado la verdad a los paganos. Esa creencia, la <i>prisca theologia</i>, legitimó el estudio de la magia, la astrología y la alquimia en el Renacimiento, y su nombre dio origen a la palabra «hermetismo».</p>`,
    textos:`<p class="hm-lead">Bajo el nombre de Hermes circularon dos clases de textos. La <b>hermética técnica</b> reúne tratados prácticos de astrología, alquimia, magia y medicina, como el <i>Liber Hermetis</i> o las <i>Ciránides</i>. La <b>hermética filosófica</b> enseña el camino del alma hacia Dios en forma de diálogos entre Hermes y sus discípulos Tat, Asclepio y Amón.</p>
      <h3>El Corpus Hermeticum</h3>
      <ol class="ch-l">${CH.map(([n, ti, d, lec]) => `<li class="${n === "XV" ? "ch-x" : ""}"><span class="ch-n">${n}</span><span><b>${esc(ti)}</b>${esc(d)}${lec ? ` <button class="cl" data-lec="${lec}">Leer un fragmento</button>` : ""}</span></li>`).join("")}</ol>
      <h3>Más allá del Corpus</h3>
      <dl class="hm-dl">
        <dt>Asclepio o Discurso perfecto</dt><dd>Conservado en latín; trata de la dignidad del hombre, de las estatuas animadas y profetiza la ruina de Egipto. <button class="cl" data-lec="estatuas">Leer un fragmento</button></dd>
        <dt>Fragmentos de Estobeo</dt><dd>Extractos recogidos en el siglo V, entre ellos «La virgen del mundo» (Kore Kosmou), un mito sobre el origen de las almas.</dd>
        <dt>Nag Hammadi, códice VI</dt><dd>El «Discurso sobre la Ogdóada y la Enéada», una «Oración de acción de gracias» y parte del Asclepio en copto: muestran que los herméticos rezaban y practicaban ritos en común.</dd>
        <dt>Definiciones armenias</dt><dd>Máximas herméticas conservadas en una traducción armenia antigua.</dd>
        <dt>Hermes árabe</dt><dd>El Secreto de la creación, que contiene la Tabla de Esmeralda, y el Picatrix, el gran manual de magia astral. <button class="cl" data-lec="esmeralda">Leer la Tabla</button></dd>
      </dl>`,
    doctrinas:`<p class="hm-lead">La hermética filosófica no es un sistema cerrado, sino una vía de conocimiento: el discípulo pasa de la ignorancia a la visión de Dios guiado por un maestro. Estas son sus ideas centrales.</p>
      <dl class="hm-doc">${HM_DOC.map(([ti, d, f]) => `<dt>${esc(ti)}</dt><dd>${esc(d)} <cite>${esc(f)}</cite></dd>`).join("")}</dl>
      <h3>El ascenso del alma</h3>
      <p>En el Poimandres, el alma que muere atraviesa las siete esferas y devuelve a cada planeta lo que recibió al nacer. Pulsa «Ascender» o toca una esfera.</p>
      <div class="es-wrap">${esferasSVG()}<div class="es-txt" aria-live="polite">${HM.esf < 0 ? `<b>En la tierra</b><p>El alma, unida al cuerpo, lleva consigo los siete vicios que recibió al descender.</p>` : HM.esf >= ESFERAS.length ? `<b>La Ogdóada</b><p>Desnuda de todo lo recibido, el alma llega a la octava esfera, canta con las potencias y entra en Dios. «Este es el buen fin de quienes han recibido el conocimiento».</p>` : `<b>${esc(ESFERAS[HM.esf][1])}</b><p>El alma devuelve ${esc(ESFERAS[HM.esf][2])}.</p>`}
        <div class="es-b"><button class="btn pri" data-asc="1">${HM.esf >= ESFERAS.length ? "VOLVER A EMPEZAR" : "ASCENDER"}</button></div></div></div>
      <p class="fnote">La máxima «lo de arriba es como lo de abajo» no aparece en el Corpus: procede de la Tabla de Esmeralda, de origen árabe.</p>`,
    transmision:`<p class="hm-lead">De un dios egipcio a un profeta islámico, de un mago medieval a un sabio renacentista y, finalmente, a un objeto de estudio académico: casi dos mil trescientos años de historia.</p>
      <ol class="hm-tl">${HM_LINEA.map(([y, d, go]) => `<li><span class="hm-y">${esc(y)}</span><p>${esc(d)}${go ? ` <button class="cl" data-go="${go}">${go.startsWith("l:") ? "ver en el mapa" : go.startsWith("lec:") ? "leer" : "ver la ficha"}</button>` : ""}</p></li>`).join("")}</ol>`,
    hoy:`<p class="hm-lead">Aunque Casaubon desmontó su antigüedad, Hermes no desapareció: cambió de papel.</p>
      <dl class="hm-dl">
        <dt>En el ocultismo</dt><dd>Los rosacruces, la masonería esotérica y la «Orden Hermética» de la Golden Dawn se proclamaron herederos de Hermes. El Kybalion (1908) usó su nombre para un libro del Nuevo Pensamiento estadounidense.</dd>
        <dt>En la lengua</dt><dd>«Hermético» significa cerrado e incomprensible. Viene del «sello de Hermes» con que los alquimistas cerraban sus vasos, y de la oscuridad de sus textos.</dd>
        <dt>En la universidad</dt><dd>Frances Yates (1964) puso el hermetismo en el centro del Renacimiento; su tesis se ha matizado mucho. Desde 1999, la Universidad de Ámsterdam tiene una cátedra de Historia de la Filosofía Hermética, y la Bibliotheca Philosophica Hermetica conserva una de las mayores colecciones del mundo.</dd>
      </dl>`
  }[HM.c];
  $("#panelB").innerHTML = `<div class="hm">
    <header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><path d="M24 6v38M17 10c0-4 14-4 14 0M15 16c5 3 13 3 18 0s-5 7-9 9-14 6-9 9 13 3 18 0s-5 7-9 9"/><circle cx="24" cy="5" r="2.5"/></svg>
      <div><h2>Hermes Trismegisto</h2><p>El dios egipcio que se convirtió en el padre del esoterismo occidental</p></div></header>
    <nav class="hm-tabs" role="tablist" aria-label="Capítulos">${HM_CAP.map(([k, n]) => `<button role="tab" aria-selected="${HM.c === k}" data-cap="${k}">${n}</button>`).join("")}</nav>
    <div class="hm-b" role="tabpanel">${t}</div>
    <div class="hm-f"><button class="btn" data-go="p:hermes">Ficha de Hermes</button><button class="btn" data-go="t:prisca">La prisca theologia</button><button class="btn" data-mem="hermetica">Memoriza los tratados</button><button class="btn" data-ia="¿Qué diferencia hay entre la hermética técnica y la filosófica, y por qué se atribuyeron a Hermes?">Preguntar a la IA</button></div></div>`;
  const B = $("#panelB");
  B.onclick = e => {
    const b = e.target.closest("[data-cap],[data-go],[data-lec],[data-esf],[data-asc],[data-mem],[data-ia]"); if (!b) return;
    if (b.dataset.cap){ HM.c = b.dataset.cap; renderHermes(); B.scrollTop = 0; $(`.hm-tabs [data-cap="${HM.c}"]`)?.focus({preventScroll:true}); return; }
    if (b.dataset.lec){ LEC = b.dataset.lec; togglePanel("lecturas", true); return; }
    if (b.dataset.mem){ memSesion(b.dataset.mem); togglePanel("memoria", true); return; }
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    if (b.dataset.esf !== undefined || b.dataset.asc){
      HM.esf = b.dataset.asc ? (HM.esf >= ESFERAS.length ? -1 : HM.esf + 1) : +b.dataset.esf;
      renderHermes(); return;
    }
    const [k, id] = b.dataset.go.split(":");
    if (k === "lec"){ LEC = id; togglePanel("lecturas", true); return; }
    open(k, id, true);
  };
  B.querySelector(".hm-tabs").onkeydown = e => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const i = HM_CAP.findIndex(c => c[0] === HM.c), j = (i + (e.key === "ArrowRight" ? 1 : HM_CAP.length - 1)) % HM_CAP.length;
    HM.c = HM_CAP[j][0]; renderHermes(); $(`.hm-tabs [data-cap="${HM.c}"]`)?.focus();
  };
  if (typeof glLink === "function") glLink(B.querySelector(".hm-b"));
  progReg("hermes:" + HM.c);
}

/* ═══════════════ FILOSOFÍA Y ESOTERISMO ═══════════════ */
// [id, nombre, época, año medio, ideas, puente con el esoterismo, figuras del atlas, otros nombres, textos, de quién recibe]
const ESC = [
  ["presoc", "Los presocráticos", "s. VI–V a. C.", -520, ["Buscan el principio (arjé) de todas las cosas", "Heráclito: el logos y la unidad de los contrarios", "Empédocles: cuatro elementos movidos por el Amor y la Discordia"],
    "Los cuatro elementos y la unidad de los contrarios pasan a la alquimia, a la medicina de los humores y a la astrología, donde siguieron vigentes dos mil años.", ["empedocles"], "Tales, Heráclito, Parménides", "Fragmentos", []],
  ["pitag", "Pitagorismo", "s. VI a. C. – s. I", -500, ["El número es la esencia de las cosas", "La armonía de las esferas", "La transmigración de las almas", "Una comunidad iniciática con votos de silencio"],
    "De aquí vienen la mística de los números, la música de las esferas y el modelo de la escuela iniciática con secretos reservados a los adeptos.", ["pitagoras", "apolonio"], "Filolao, Arquitas", "Versos dorados", []],
  ["platon", "Platonismo", "s. IV a. C.", -380, ["Las Ideas eternas, de las que el mundo es copia", "El alma inmortal; conocer es recordar", "El alma del mundo y el demiurgo del Timeo", "El mito de Er y el viaje de las almas"],
    "El Timeo es el libro de cosmología más influyente de Occidente: su universo vivo, ordenado por el número y dotado de alma, es el escenario de casi todo el esoterismo.", ["platon"], "Espeusipo, Jenócrates", "Timeo, Fedón, República", ["presoc", "pitag"]],
  ["estoic", "Estoicismo", "s. III a. C. – s. II", -250, ["Un logos racional gobierna el cosmos", "Un soplo (pneuma) une todas las cosas", "La simpatía universal y el destino", "La adivinación es posible porque todo está conectado"],
    "La «simpatía» entre todas las partes del cosmos dio a la astrología su base teórica; Posidonio la sistematizó y Crisipo defendió la adivinación.", [], "Zenón de Citio, Crisipo, Posidonio, Marco Aurelio", "Meditaciones", ["presoc"]],
  ["hermet", "Hermetismo", "s. I – III", 150, ["Un Dios uno, Bien y Padre", "La gnosis del Nous salva al alma", "El ascenso por las siete esferas", "El ser humano como microcosmos y gran milagro"],
    "Mezcla de platonismo, estoicismo y religión egipcia, se convirtió en el Renacimiento en la supuesta fuente de toda sabiduría.", ["hermes"], "", "Corpus Hermeticum, Asclepio", ["platon", "estoic"]],
  ["gnosis", "Gnosticismo", "s. II – III", 170, ["El mundo material es obra de un demiurgo ignorante", "Una chispa divina está atrapada en el ser humano", "Solo el conocimiento (gnosis) libera", "El pleroma: la plenitud de los eones divinos"],
    "Su dualismo y su salvación por el conocimiento reaparecen en los cátaros, en la teosofía, en la lectura de Jung y en la literatura de Philip K. Dick.", ["valentin", "simonmago"], "Basílides", "Biblioteca de Nag Hammadi", ["platon"]],
  ["neopl", "Neoplatonismo", "s. III – VI", 300, ["El Uno, más allá del ser", "La emanación: el Uno se desborda en Intelecto y Alma", "El retorno del alma al Uno por la contemplación", "Jámblico y Proclo: la teúrgia, la acción ritual que une con los dioses"],
    "La teúrgia y las «cadenas» de simpatía de Proclo, que enlazan cada dios con sus piedras, plantas y animales, son la base teórica de la magia renacentista.", ["plotino", "porfirio", "jamblico", "proclo"], "", "Enéadas, Sobre los misterios", ["platon", "pitag", "estoic"]],
  ["dionis", "Mística cristiana", "s. V – XIV", 600, ["Nueve coros de ángeles en tres jerarquías", "La teología negativa: de Dios solo se sabe lo que no es", "El alma puede unirse a Dios en el silencio"],
    "Las jerarquías angélicas del Pseudo-Dionisio estructuran la magia ceremonial y la cábala cristiana; su teología negativa reaparece en Cusa y en Böhme.", [], "Pseudo-Dionisio Areopagita, Juan Escoto Eriúgena, Maestro Eckhart", "La jerarquía celeste", ["neopl"]],
  ["islam", "Filosofía islámica y judía", "s. IX – XII", 950, ["Al-Kindi: todo en el universo emite rayos que actúan sobre lo demás", "Avicena: el alma puede actuar sobre la materia", "Ibn Gabirol: una materia espiritual común a todos los seres"],
    "El tratado De radiis de al-Kindi fue la gran teoría de la magia natural medieval; las traducciones de Toledo llevaron a Europa la astrología y la alquimia árabes; la cábala nació en diálogo con el neoplatonismo judío.", ["abumashar", "jabir"], "al-Kindi, Avicena, Ibn Gabirol", "De radiis, Fons vitae", ["neopl", "platon"]],
  ["escol", "Escolástica y arte de Llull", "s. XIII", 1260, ["La magia natural es una ciencia legítima", "La ciencia experimental y los secretos de la naturaleza", "Llull: un arte combinatorio para demostrar la verdad"],
    "Alberto Magno y Roger Bacon dieron carta de ciencia a la magia natural; el arte de Llull inspiró la cábala cristiana, la mnemotecnia de Bruno e incluso la idea de un cálculo lógico.", ["albertomagno", "rogerbacon", "llull"], "Tomás de Aquino", "Ars magna", ["islam", "dionis"]],
  ["cusa", "Nicolás de Cusa", "s. XV", 1440, ["La coincidencia de los opuestos en Dios", "La docta ignorancia", "Un universo sin centro ni límite"],
    "Retomó la imagen hermética de Dios como esfera infinita y abrió el camino al universo infinito de Giordano Bruno.", ["cusa"], "", "La docta ignorancia", ["neopl", "dionis", "hermet"]],
  ["renac", "Platonismo renacentista", "s. XV – XVI", 1480, ["La prisca theologia: una sabiduría antigua común", "La magia natural y astral", "La dignidad del hombre, escultor de sí mismo", "Bruno: un universo infinito con infinitos mundos"],
    "Es el momento fundacional del esoterismo occidental moderno: Ficino traduce a Hermes y a Platón, Pico une cábala y cristianismo, Agrippa sistematiza la magia.", ["ficino", "pico", "bruno", "agrippa"], "", "Pimander, Oratio, De occulta philosophia", ["neopl", "hermet", "cusa", "escol"]],
  ["teosof", "Teosofía cristiana", "s. XVII – XVIII", 1650, ["Böhme: un abismo sin fondo (Ungrund) en el origen de Dios", "La naturaleza como lenguaje de Dios", "Swedenborg: las correspondencias entre el mundo natural y el espiritual"],
    "Böhme y Swedenborg alimentaron el martinismo, el romanticismo, a Blake y a Balzac, y por esa vía casi todo el ocultismo del siglo XIX.", ["bohme", "swedenborg", "saintmartin"], "", "Aurora, Arcana coelestia", ["renac"]],
  ["ideal", "Idealismo y filosofía de la naturaleza", "s. XVIII – XIX", 1800, ["La naturaleza es espíritu dormido", "Hegel llamó a Böhme el primer filósofo alemán", "Kant: los límites de la razón frente a los visionarios"],
    "La filosofía académica alemana absorbió la teosofía de Böhme, mientras Kant fundaba con su sátira de Swedenborg la crítica ilustrada del esoterismo.", ["schelling", "kant"], "Hegel, Novalis, Franz von Baader", "Sueños de un visionario", ["teosof", "neopl"]],
  ["xx", "Siglo XX: la psique y la tradición", "s. XX", 1930, ["Bergson: el impulso vital y la investigación psíquica", "Jung: la alquimia como mapa del inconsciente", "Guénon: una tradición primordial perdida", "El estudio académico del esoterismo"],
    "El esoterismo se reinterpreta como psicología (Jung), como metafísica tradicional (Guénon) y, desde los años noventa, como un campo de estudio histórico (Faivre, Hanegraaff).", ["bergson", "jung", "guenon", "faivre", "hanegraaff"], "Mircea Eliade", "Psicología y alquimia", ["ideal", "renac", "hermet"]]
];
const CONCEPTOS = [
  ["El Uno", "El principio supremo, anterior al ser y a toda multiplicidad, del que todo procede.", ["pitag", "neopl", "renac"]],
  ["Nous", "La mente o intelecto divino; en el hermetismo, la luz que salva a quien la recibe.", ["platon", "hermet", "neopl"]],
  ["Alma del mundo", "El cosmos es un ser vivo con un alma que lo anima y lo ordena.", ["platon", "estoic", "neopl", "renac"]],
  ["Emanación", "La realidad brota del Uno por grados, como la luz del sol, en una cadena descendente de seres.", ["neopl", "islam", "renac"]],
  ["Demiurgo", "El artesano que da forma al mundo: bueno en Platón, ignorante o malvado para los gnósticos.", ["platon", "gnosis"]],
  ["Simpatía", "La conexión invisible entre todas las partes del cosmos, que hace posible la astrología y la magia.", ["estoic", "neopl", "islam", "renac"]],
  ["Microcosmos", "El ser humano como resumen del universo entero, el macrocosmos.", ["hermet", "renac", "teosof"]],
  ["Anamnesis", "Conocer es recordar lo que el alma contempló antes de nacer.", ["platon"]],
  ["Teúrgia", "La acción ritual que une al alma con los dioses, más allá del pensamiento.", ["neopl"]],
  ["Gnosis", "Un conocimiento de Dios y de uno mismo que salva.", ["hermet", "gnosis"]],
  ["Coincidencia de los opuestos", "En Dios, lo máximo y lo mínimo, los contrarios, se identifican.", ["presoc", "cusa", "teosof"]],
  ["Prisca theologia", "La idea de una sabiduría antiquísima, revelada a Hermes, Zoroastro o Moisés, de la que derivan todas.", ["renac", "hermet"]],
  ["Filosofía perenne", "Una única verdad metafísica que se expresa en todas las tradiciones religiosas.", ["renac", "xx"]]
];
let FIL = {s:"platon", c:null};
const CORTO = {presoc:"Presocráticos", islam:"Islam y judaísmo", escol:"Escolástica y Llull", renac:"Renacimiento", teosof:"Teosofía cristiana", ideal:"Idealismo alemán", xx:"Siglo XX", dionis:"Mística cristiana"};
const escN = id => ESC.find(x => x[0] === id);
function rioSVG(){
  const W = 340, H = 40 + ESC.length * 46, pos = {};
  ESC.forEach((e, i) => { pos[e[0]] = [i % 2 ? W - 96 : 96, 30 + i * 46]; });
  const sel = escN(FIL.s), rel = new Set([FIL.s, ...sel[9], ...ESC.filter(e => e[9].includes(FIL.s)).map(e => e[0])]);
  let h = `<line x1="${W / 2}" y1="10" x2="${W / 2}" y2="${H - 10}" class="rio-eje"/>`;
  ESC.forEach(e => e[9].forEach(d => {
    const [x1, y1] = pos[d], [x2, y2] = pos[e[0]], on = e[0] === FIL.s || d === FIL.s;
    h += `<path d="M${x1} ${y1} C ${W / 2} ${y1}, ${W / 2} ${y2}, ${x2} ${y2}" class="rio-l${on ? " on" : ""}"/>`;
  }));
  ESC.forEach(e => { const [x, y] = pos[e[0]], on = e[0] === FIL.s, r = rel.has(e[0]);
    h += `<g class="rio-n${on ? " sel" : r ? " rel" : ""}" data-esc="${e[0]}" tabindex="0" role="button" aria-label="${esc(e[1])}, ${esc(e[2])}"><rect x="${x - 88}" y="${y - 16}" width="176" height="32" rx="2"/><text x="${x}" y="${y - 1}" class="rio-t">${esc(CORTO[e[0]] || e[1])}</text><text x="${x}" y="${y + 11}" class="rio-e">${esc(e[2])}</text></g>`; });
  return `<svg viewBox="0 0 ${W} ${H}" class="rio" role="group" aria-label="Río de las ideas: escuelas filosóficas y sus influencias">${h}</svg>`;
}
function renderFilosofia(){
  const e = escN(FIL.s), recibe = e[9].map(escN), da = ESC.filter(x => x[9].includes(e[0]));
  const C = FIL.c != null ? CONCEPTOS[FIL.c] : null;
  $("#panelB").innerHTML = `<div class="fl">
    <header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><path d="M8 40h32M11 40V18M19 40V18M29 40V18M37 40V18M6 18h36L24 7z"/></svg>
      <div><h2>Filosofía y esoterismo</h2><p>Las escuelas de pensamiento de las que nacen las ideas del esoterismo occidental</p></div></header>
    <p class="hm-lead">El esoterismo no surgió al margen de la filosofía: la mayoría de sus ideas, del alma del mundo a la simpatía universal, nacieron en las escuelas griegas y se transmitieron, transformadas, hasta hoy. Toca una escuela en el río para ver qué recibió y a quién influyó.</p>
    <div class="fl-grid">
      <div class="fl-rio">${rioSVG()}</div>
      <article class="fl-d" aria-live="polite">
        <h3>${esc(e[1])}</h3><p class="fl-ep">${esc(e[2])}</p>
        <ul class="fl-ideas">${e[4].map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <h4>Su huella en el esoterismo</h4><p>${esc(e[5])}</p>
        ${e[6].length || e[7] ? `<h4>Figuras</h4><p class="fl-fig">${e[6].filter(id => IDX.p[id]).map(id => `<button class="cl" data-go="p:${id}">${esc(IDX.p[id].n)}</button>`).join("")}${e[7] ? `<span>${esc(e[7])}</span>` : ""}</p>` : ""}
        ${e[8] ? `<h4>Textos</h4><p>${esc(e[8])}</p>` : ""}
        ${recibe.length ? `<h4>Recibe de</h4><p class="fl-fig">${recibe.map(x => `<button class="cl" data-esc="${x[0]}">${esc(x[1])}</button>`).join("")}</p>` : ""}
        ${da.length ? `<h4>Influye en</h4><p class="fl-fig">${da.map(x => `<button class="cl" data-esc="${x[0]}">${esc(x[1])}</button>`).join("")}</p>` : ""}
        ${e[0] === "hermet" ? `<button class="btn pri" data-sec="hermes">Hermes Trismegisto en profundidad</button>` : ""}
      </article>
    </div>
    <h3 class="fl-h">Conceptos clave</h3>
    <div class="fl-con">${CONCEPTOS.map((c, i) => `<button class="${FIL.c === i ? "on" : ""}" data-con="${i}" aria-pressed="${FIL.c === i}">${esc(c[0])}</button>`).join("")}</div>
    ${C ? `<div class="fl-cd"><b>${esc(C[0])}</b><p>${esc(C[1])}</p><p class="fl-fig">${C[2].map(id => `<button class="cl" data-esc="${id}">${esc(escN(id)[1])}</button>`).join("")}</p></div>` : `<p class="fnote">Toca un concepto para ver su definición y las escuelas que lo usaron.</p>`}
    <div class="hm-f"><button class="btn" data-sec="itinerarios" data-itf="1">Itinerario de filosofía</button><button class="btn" data-mem="filosofia">Memoriza los conceptos</button><button class="btn" data-ia="Explícame cómo la filosofía de Platón y del neoplatonismo influyó en el esoterismo occidental, con ejemplos.">Preguntar a la IA</button></div></div>`;
  const B = $("#panelB");
  B.onclick = ev => {
    const b = ev.target.closest("[data-esc],[data-con],[data-go],[data-sec],[data-mem],[data-ia]"); if (!b) return;
    if (b.dataset.esc){ FIL.s = b.dataset.esc; const y = B.scrollTop; renderFilosofia(); B.scrollTop = y; if (matchMedia("(max-width:820px)").matches) $(".fl-d")?.scrollIntoView({block:"start", behavior:"smooth"}); return; }
    if (b.dataset.con){ FIL.c = FIL.c === +b.dataset.con ? null : +b.dataset.con; const y = B.scrollTop; renderFilosofia(); B.scrollTop = y; return; }
    if (b.dataset.itf){ ITA = "filosofia"; togglePanel("itinerarios", true); return; }
    if (b.dataset.sec){ togglePanel(b.dataset.sec, true); return; }
    if (b.dataset.mem){ memSesion(b.dataset.mem); togglePanel("memoria", true); return; }
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    const [k, id] = b.dataset.go.split(":"); open(k, id, true);
  };
  B.querySelectorAll(".rio-n").forEach(g => g.onkeydown = ev => { if (ev.key === "Enter" || ev.key === " "){ ev.preventDefault(); FIL.s = g.dataset.esc; renderFilosofia(); $(`.rio-n[data-esc="${FIL.s}"]`)?.focus(); } });
  progReg("filosofia");
}

/* ═══════════════ INTEGRACIÓN ═══════════════ */
MAZOS.hermetica = ["El Corpus Hermeticum", "El título y el tema de cada tratado hermético", () => CH.filter(c => c[0] !== "XV").map(c => ({k:c[0], f:`<p class="mf-big">CH ${c[0]}</p><p class="mf-q">¿Qué tratado es y de qué trata?</p>`, b:`<b>${esc(c[1])}</b><p>${esc(c[2])}</p>`}))];
MAZOS.filosofia = ["Conceptos de filosofía", "Los conceptos filosóficos que heredó el esoterismo", () => CONCEPTOS.map((c, i) => ({k:"c" + i, f:`<p class="mf-big">${esc(c[0])}</p><p class="mf-q">¿Qué significa y quién lo usó?</p>`, b:`<p>${esc(c[1])}</p><p class="mf-x">${c[2].map(id => escN(id)[1]).join(" · ")}</p>`}))];
ITIN.push(["filosofia", "Filosofía y esoterismo", "De Pitágoras a Jung: las ideas detrás de la tradición", [
  ["El río de las ideas", "sec:filosofia"], ["Pitágoras y el número", "p:pitagoras"], ["Platón y el Timeo", "p:platon"], ["Plotino y la emanación", "p:plotino"],
  ["Hermes Trismegisto en profundidad", "sec:hermes"], ["Lee «Hazte igual a Dios»", "lec:hacerse-dios"], ["Nicolás de Cusa", "p:cusa"], ["Lee a Pico della Mirandola", "lec:pico"],
  ["Kant contra Swedenborg", "p:kant"], ["Clase: cómo estudia el esoterismo la universidad", "cla:academia"], ["Memoriza los conceptos", "mem:filosofia"]]]);
const NUEVAS4 = [["hermes", "HERMES TRISMEGISTO"], ["filosofia", "FILOSOFÍA Y ESOTERISMO"]];
Object.assign(EN, {"HERMES TRISMEGISTO":"HERMES TRISMEGISTUS", "FILOSOFÍA Y ESOTERISMO":"PHILOSOPHY AND ESOTERICISM", "Quién fue":"Who he was", "Los textos":"The texts", "Doctrinas":"Doctrines", "Transmisión":"Transmission", "Legado":"Legacy", "ASCENDER":"ASCEND", "Conceptos clave":"Key concepts"});
SECC.push(...NUEVAS4.map(([id, t]) => [id, PREF.lang === "en" && EN[t] ? EN[t] : t]));
Object.assign(DESC, {hermes:"El dios egipcio que se convirtió en padre del esoterismo: textos, doctrinas e historia", filosofia:"Las escuelas filosóficas de las que nacen las ideas esotéricas, en un río interactivo"});
Object.assign(ICON, {
  hermes:'<path d="M12 3v18M8.5 5.5c0-2 7-2 7 0M7.5 9c2.5 1.5 6.5 1.5 9 0s-2.5 3.5-4.5 4.5-7 3-4.5 4.5 6.5 1.5 9 0"/>',
  filosofia:'<path d="M4 20h16M5.5 20V10M9.5 20V10M14.5 20V10M18.5 20V10M3 10h18L12 4z"/>'});
Object.assign(RENDER, {hermes:renderHermes, filosofia:renderFilosofia});
(() => { const s = GRUPOS.find(g => g[1].includes("arbol")); if (s) s[1].unshift("filosofia", "hermes"); })();
const _togglePanel5 = togglePanel;
togglePanel = function(p, force){ _togglePanel5(p, force); if (["hermes", "filosofia"].includes(S.panel)) $("#panel")?.classList.add("ancho"); };
// la ficha de Hermes enlaza con la sección
const _open5 = open;
open = function(k, id, fly){
  _open5(k, id, fly);
  if (k === "p" && id === "hermes"){ const a = $("#dsB .ds-acts"); if (a && !a.querySelector("[data-hms]")){ a.insertAdjacentHTML("afterbegin", `<button class="btn pri" data-hms="1">HERMES EN PROFUNDIDAD</button>`); a.querySelector("[data-hms]").addEventListener("click", e => { e.stopPropagation(); togglePanel("hermes", true); }); } }
};
