/* ARCANUM · Historia predictiva: el canal de Jiang Xueqin, su teoría de juegos y lo que dice la investigación.
   Se carga antes de respaldo.js. Reutiliza los estilos .hm de la sección de Hermes.
   Los resúmenes de las clases parten de las lecturas de Jiang Lens (jianglens.com), un proyecto independiente. */
"use strict";

const PV_CAP = [["quien", "Quién es"], ["secreta", "Historia secreta"], ["juegos", "Teoría de juegos"], ["lab", "Laboratorio"], ["contraste", "Contraste"]];
const PV_YT = "https://www.youtube.com/watch?v=", PV_LI = "https://www.youtube.com/playlist?list=";
// [n.º, título, id de YouTube, resumen de lo que sostiene, enlace en el atlas, nombre del enlace]
const PV_SH = [
  ["El poder y la imaginación", [
    ["1", "Cómo funciona el poder", "ajFXykT9Joo", "El poder es una alquimia: convierte abstracciones como el dinero, el individuo o la nación en algo que se vive como real.", "c:alq", "Alquimia"],
    ["2", "Cómo colapsan las sociedades", "K-_l9jBGo74", "Las sociedades caen de golpe cuando el dinero supera a la riqueza, el prestigio no tiene salida y criticar se castiga."],
    ["3", "Muerte por gerontocracia", "0g3yo1DjiLM", "El declive de Occidente vendría de generaciones mayores que protegen pensiones y propiedades a costa de los jóvenes."],
    ["4", "Cómo triunfa el mal", "BtlWoqWLm9Q", "Romper un tabú en público impide volver atrás y funde al grupo en un solo cuerpo."],
    ["5", "El nacimiento del mal", "EgGfQdv_rPc", "Recorre los modelos del mundo de la religión occidental y lee la poesía como un mapa cifrado hacia lo divino.", "c:gnos", "Gnosticismo"],
    ["6", "La psicología del mal", "6PdfD44DkqA", "El control social empieza al decidir qué puede experimentar la mente como real. El canal avisa de contenido perturbador."],
    ["7", "Muerte por meritocracia", "JU_8fJjtGxA", "La meritocracia seleccionaría élites heridas y leales a sus instituciones."],
    ["8", "Muerte por burocracia", "hk_yhi3-prw", "La burocracia vive de los problemas que ella misma crea y cambia la educación por los títulos."],
    ["9", "La teoría del todo", "9MURGjjG4aA", "Ataca el materialismo científico y propone que la realidad es vibración e información que el cerebro recibe.", "t:kybalion", "El Kybalion"],
    ["10", "La conspiración del mal", "ihh1fdW4-cA", "Lee el Apolo, el asesinato de Kennedy y el 11-S como un mismo modelo de espectáculo, culpa y control."]]],
  ["De las cavernas a Roma", [
    ["11", "Los albores de la imaginación", "LvHsg5qtDs8", "El arte de las cuevas y la religión temprana mostrarían que el mundo imaginado precede a la sociedad."],
    ["12", "El cielo en la Tierra", "VtnRA-GNKM8", "Los grandes monumentos antiguos nacieron de una devoción ritual compartida.", "t:piramidologia", "Piramidología"],
    ["13", "El mandato del Cielo", "FJF8oD_5c_w", "La escritura, los templos y los mitos celestes como herramientas de jerarquía."],
    ["14", "El legado de las estepas", "JpTI2gFYWrU", "Los pueblos de la estepa vencían a los imperios gracias a la movilidad, el juramento y el mito."],
    ["15", "El capital y la Edad del Bronce", "rkt0HQOogHE", "El bronce fue prestigio y moneda, y luego un ciclo de auge, concentración y colapso."],
    ["16", "El Big Bang de la civilización griega", "4ehovUNrSrw", "La Ilíada pone en el centro un problema: perdonar al enemigo."],
    ["17", "Génesis literario", "PlMNq44tBG0", "La Biblia habría empezado como propaganda de David; su valor está en cómo el error abre la imaginación."],
    ["18", "Así habló Zaratustra", "dELEdxh0ceg", "La verdad como práctica, y el mal como el terreno donde la virtud se vuelve real."],
    ["19", "El amanecer de los judíos", "3t0MeVBD24I", "Presenta la identidad judía como una construcción del Imperio persa. Es una tesis suya, muy discutible."],
    ["20", "El mundo helenístico", "z0AwFin83lo", "Los márgenes derrotan a los imperios estancados, y Grecia se hace imperio por la cultura.", "l:alejandria", "Alejandría"],
    ["21", "La anticivilización romana", "Y-gXVzwbFMU", "Roma habría convertido la humillación y la culpa en conquista."]]],
  ["Religión, capital y sociedades secretas", [
    ["22", "La chispa divina de Jesús", "pp0E1gb80WQ", "Jesús leído como poeta y profeta de la chispa divina, una imagen cercana a la de los gnósticos.", "c:gnos", "Gnosticismo"],
    ["23", "La organización del mal", "6XGAc_OqCbU", "Pablo transformaría una enseñanza interior en creencia, rito y jerarquía."],
    ["24", "El imperio de la Iglesia", "TEdVhyE8pO0", "La Iglesia medieval como un imperio que gobernaba las almas."],
    ["25", "El capital del mal", "B5FtHagng8c", "Las sociedades secretas serían la maquinaria de confianza que permite al capital coordinarse a distancia.", "c:mason", "Masonería"],
    ["26", "La fe del mal", "kULUM_eB8KI", "Sabbatai Zevi y Jacob Frank harían del pecado un método, y sus herederos dominarían Occidente. Lo primero parte de hechos; lo segundo está refutado.", "t:frankistas", "El veredicto"],
    ["27", "Imperio del mal", "ZPrecJHUOUs", "El capital moderno se escondería detrás de un chivo expiatorio."],
    ["Final", "Pax Judaica", "WFWizN3QoPg", "Imagina un orden mundial con sede en Jerusalén, coordinado por guiones del fin de los tiempos. Él mismo lo presenta como especulación.", "t:illuminati", "El veredicto"]]]
];
const PV_GT = [
  ["El método, con ejemplos cotidianos", [
    ["1", "El juego de las citas", "hE4l9WyLF3U", "Todo juego tiene jugadores, reglas e incentivos. Cuando el premio es el estatus, la competencia se vuelve de suma cero."],
    ["2", "Por qué la escuela falla", "kS-muAuq62E", "En la escuela pesarían más el estatus y la obediencia que aprender."],
    ["3", "Padre rico, padre pobre", "MX93U4KzA28", "El autocontrol sería, en el fondo, confianza en que las reglas se cumplirán."],
    ["4", "La trampa de la inmigración", "35HRPLVyF0g", "Quien sigue las reglas de un juego ajeno puede quedar atrapado en él."],
    ["5", "El juego mundial", "ybufqRY77PQ", "Los imperios suelen nacer de jugadores marginales, obligados a ser enérgicos y cohesionados."],
    ["6", "El Banco Mundial", "CbamEcNuDXo", "Un sistema financiero de origen británico habría dado forma al tablero global."],
    ["7", "El juego de Estados Unidos", "ijnkCt1QK6k", "Estados Unidos heredó el tablero británico; el dólar decide quién fija las reglas."],
    ["8", "El espectro comunista", "axqDLhWs93Q", "Propone que el comunismo despejó instituciones antiguas en beneficio del capital."]]],
  ["Las leyes y la guerra con Irán", [
    ["9", "La guerra entre Estados Unidos e Irán", "jIS2eB-rGv0", "La guerra pondría a prueba el petróleo pagado en dólares."],
    ["10", "La ley de la asimetría", "t5oisJiorsU", "Las ventajas del fuerte pueden volverse debilidades, y el débil gana cohesión."],
    ["11", "La ley de la escalada", "fz-Dan7NRss", "Importa más controlar la escalada que tener el arma mayor."],
    ["12", "La convergencia escatológica", "spg58Glfz68", "Creencias distintas sobre el fin del mundo pueden empujar hacia un mismo acto."],
    ["13", "El mundo de Epstein", "aQSDSqdlFxk", "El imperio se sostendría mientras parezca invencible."],
    ["14", "La ley de la proximidad", "nOQqGy4boBY", "Manda el juego más cercano: muchas guerras sirven a pleitos internos."],
    ["15", "El regreso de la historia", "zAer-Mqe7tQ", "El mundo que viene premiaría la resistencia, no la comodidad."],
    ["16", "El ascenso de la Pax Judaica", "0aASxQrJYuo", "La guerra en cuatro capas: relato, política, economía y ejército."]]],
  ["El orden que imagina", [
    ["17", "El gran reinicio", "VbowBTJWKBo", "Las crisis ocurrirían cuando romper el sistema rinde más que sostenerlo."],
    ["18", "El orden mundial de Trump", "xrmERlHUqBk", "Lo que parece irracional tendría sentido si la meta es desmontar el imperio."],
    ["19", "El complejo Hollywood-Pentágono", "0HYET47Cc-E", "El cine convierte el fracaso en espectáculo; la logística decide las guerras."],
    ["20", "Examen parcial", "ue8y5e3HnHE", "Preguntas de los alumnos: comunidad y relato para sobrevivir a un colapso."],
    ["21", "La guerra mundial de Trump", "Ts-AA6LQf6I", "Incluso una guerra perdida podría servir a otra estrategia."],
    ["22", "El ocaso del Estado nación", "txgPfnXgzcE", "La población misma se vuelve el arma."],
    ["23", "El tablero de la Tercera Guerra Mundial", "6aNh6sBpqvQ", "Un conflicto de visiones del mundo más que de líderes."],
    ["24", "El apocalipsis de la IA", "8nsxuB3Vsts", "La inteligencia artificial como herramienta para fijar lo que parece obvio."],
    ["25", "Trump visita China", "BIl5vJn6ohI", "La visita como escenario de un gran acuerdo."],
    ["26", "El Santo Imperio de la IA", "RG1clZlrfOo", "Repasa los mitos sobre órdenes secretas y admite que no hay pruebas de que sean ciertos; los usa como metáfora del poder.", "c:mason", "Masonería"],
    ["27", "Putin entra en la conversación", "x83HcLWvHI8", "La alianza entre China y Rusia sería más débil de lo que parece."],
    ["28", "Historia predictiva", "dja6dkCfngE", "Resume el método y pide a los alumnos que lo ataquen y busquen dónde falla."],
    ["29", "Examen final", "RE2UribEFIo", "Cierra con la imaginación, la comunidad y el propósito del alma."]]]
];
const PV_LEYES = [
  ["Asimetría", "La fuerza de un imperio puede ser su punto débil.", "Se parece al estudio de los conflictos asimétricos: quien se juega más está dispuesto a pagar más."],
  ["Escalada", "Gana quien controla cada paso, no quien tiene el arma mayor.", "La teoría clásica ya trata las amenazas creíbles y el riesgo compartido. No sostiene simplemente que gane el más armado."],
  ["Convergencia escatológica", "Grupos con profecías distintas actúan como si compartieran un plan.", "Recuerda a los puntos focales de Thomas Schelling: sin hablar, muchos coinciden en lo que todos esperan. Coincidir no prueba que haya un plan."],
  ["Proximidad", "El juego más cercano decide la conducta en el lejano.", "En ciencia política se estudia como juegos de dos niveles: negociar fuera y sobrevivir dentro."]
];
const PV_CON = [
  ["refutado", "Los frankistas gobiernan Occidente", "Sabbatai Zevi y Jacob Frank existieron, y sus movimientos fueron importantes. Que una secta heredera controle hoy el mundo no tiene pruebas, y es una vieja teoría conspirativa antisemita.", "t:frankistas"],
  ["refutado", "Illuminati, masones y jesuitas, aliados", "Los Illuminati de Baviera duraron unos diez años y nacieron contra la influencia de los jesuitas. La idea de que siguieron actuando viene de panfletos contra la Revolución francesa.", "t:illuminati"],
  ["refutado", "El origen jázaro de los judíos", "En la clase final recurre a La decimotercera tribu, de Arthur Koestler (1976). Los estudios genéticos e históricos posteriores no respaldan esa tesis.", ""],
  ["debatido", "Newton y las profecías", "Es cierto que Newton estudió durante años a Daniel y el Apocalipsis. Que esos escritos sean la raíz de un plan político actual es un salto sin pruebas.", "p:newton"],
  ["debatido", "Las creencias del fin del mundo mueven la política", "Es una pregunta seria: hay grupos religiosos que influyen en decisiones reales. Cuánto pesan frente a otros intereses se discute caso por caso.", ""],
  ["debatido", "Sus predicciones", "En 2024 anticipó la vuelta de Trump y una guerra con Irán, y las dos ocurrieron. También anunció una derrota de Estados Unidos, que a fines de 2026 no se daba por cumplida. Otros analistas habían previsto lo mismo, y unos aciertos no validan el método.", ""]
];

/* ═══════════════ LABORATORIO ═══════════════ */
// p[mi jugada][la del otro] = [mis puntos, los suyos]
const PV_J = {
  dilema:{n:"Dilema del prisionero", a:["Cooperar", "Traicionar"], p:[[[3,3],[0,5]],[[5,0],[1,1]]],
    d:"A cada uno le conviene traicionar, haga lo que haga el otro. Pero si los dos lo hacen, ambos quedan peor que cooperando."},
  ciervo:{n:"Caza del ciervo", a:["Ir por el ciervo", "Ir por la liebre"], p:[[[4,4],[0,3]],[[3,0],[3,3]]],
    d:"Juntos cazan el ciervo; solos, apenas una liebre. Hay dos equilibrios, y lo que decide entre ellos es la confianza."},
  gallina:{n:"El gallina", a:["Apartarse", "Seguir recto"], p:[[[3,3],[2,4]],[[4,2],[0,0]]],
    d:"Dos coches van de frente. Cada uno quiere que se aparte el otro, y si nadie cede, pierden los dos. Es el modelo de las crisis que escalan."},
  cero:{n:"Suma cero", a:["Cara", "Cruz"], p:[[[1,-1],[-1,1]],[[-1,1],[1,-1]]],
    d:"Tú ganas si las monedas coinciden; el otro, si no. Lo que gana uno lo pierde el otro. No hay una jugada segura: lo mejor es ser imprevisible."},
  juramento:{n:"El juramento secreto", a:["Guardar el secreto", "Delatar"], p:[[[3,3],[0,6]],[[6,0],[1,1]]],
    d:"Es el dilema del prisionero con un castigo para quien delata. Sube el castigo y mira cómo cambia el equilibrio: así un juramento puede sostener a un grupo sin que sus miembros confíen entre sí."}
};
const PV_R = {eco:["Toma y daca", "Empieza cooperando y luego repite lo que hiciste tú."], halcon:["Implacable", "Siempre elige la segunda opción."], azar:["Impredecible", "Elige al azar."]};
let PV = {c:"quien", j:"dilema", r:"eco", pena:0, h:[]};
const pvPagos = () => PV_J[PV.j].p.map((f, i) => f.map(([a, b], k) => PV.j === "juramento" ? [a - (i ? PV.pena : 0), b - (k ? PV.pena : 0)] : [a, b]));
const pvNash = p => [[0,0],[0,1],[1,0],[1,1]].filter(([i, k]) => p[i][k][0] >= p[1 - i][k][0] && p[i][k][1] >= p[i][1 - k][1]);
function pvJugar(yo){
  const u = PV.h[PV.h.length - 1], otro = PV.r === "azar" ? +(Math.random() < .5) : PV.r === "halcon" ? 1 : u ? u[0] : 0;
  const [a, b] = pvPagos()[yo][otro]; PV.h.push([yo, otro, a, b]);
}
function pvLab(){
  const J = PV_J[PV.j], p = pvPagos(), eq = pvNash(p), es = (i, k) => eq.some(e => e[0] === i && e[1] === k), u = PV.h[PV.h.length - 1];
  const tot = n => PV.h.reduce((s, r) => s + r[n], 0), par = ([i, k]) => i === k ? `los dos eligen «${J.a[i]}»` : `tú «${J.a[i]}» y el otro «${J.a[k]}»`;
  return `<p class="hm-lead">La teoría de juegos estudia decisiones en las que el resultado depende también de lo que hagan otros. Elige un juego, mira su tabla y juega unas rondas.</p>
    <div class="chips prd-ch" role="group" aria-label="Juego">${Object.entries(PV_J).map(([k, x]) => `<button data-pvj="${k}" aria-pressed="${PV.j === k}" class="${PV.j === k ? "on" : ""}">${x.n}</button>`).join("")}</div>
    <p>${J.d}</p>
    ${PV.j === "juramento" ? `<label class="prd-pena">Castigo por delatar: <b id="pvPv">${PV.pena}</b><input type="range" min="0" max="6" step="2" value="${PV.pena}" id="pvP"></label>` : ""}
    <table class="prd-t"><caption>En cada casilla: tus puntos y los del otro</caption>
      <thead><tr><td></td>${J.a.map(a => `<th scope="col"><small>El otro</small>${a}</th>`).join("")}</tr></thead>
      <tbody>${p.map((f, i) => `<tr><th scope="row"><small>Tú</small>${J.a[i]}</th>${f.map(([a, b], k) => `<td class="${es(i, k) ? "eq" : ""}${u && u[0] === i && u[1] === k ? " ul" : ""}"><b>${a}</b> · ${b}${es(i, k) ? "<small>equilibrio</small>" : ""}</td>`).join("")}</tr>`).join("")}</tbody></table>
    <p class="prd-eq">${eq.length ? `<b>Equilibrio de Nash:</b> ${eq.map(par).join("; o bien ")}. Ahí nadie mejora cambiando solo su jugada.` : `<b>No hay equilibrio con jugadas fijas:</b> siempre hay alguien a quien le conviene cambiar. El equilibrio está en elegir al azar, mitad y mitad.`}</p>
    <h3>Juega</h3>
    <div class="chips prd-ch" role="group" aria-label="Rival">${Object.entries(PV_R).map(([k, x]) => `<button data-pvr="${k}" aria-pressed="${PV.r === k}" class="${PV.r === k ? "on" : ""}">${x[0]}</button>`).join("")}</div>
    <p class="prd-n">${PV_R[PV.r][1]}</p>
    <div class="prd-b">${J.a.map((a, i) => `<button class="btn pri" data-pvm="${i}">${a}</button>`).join("")}${PV.h.length ? `<button class="btn" data-pvz="1">Reiniciar</button>` : ""}</div>
    <div class="prd-m" aria-live="polite">${u ? `<p><b>Ronda ${PV.h.length}.</b> Tú: ${J.a[u[0]]}. El otro: ${J.a[u[1]]}. Resultado: ${u[2]} y ${u[3]}.</p><p><b>Total:</b> tú ${tot(2)}, el otro ${tot(3)}.</p><div class="prd-h" aria-hidden="true">${PV.h.slice(-24).map(r => `<i class="j${r[0]}${r[1]}"></i>`).join("")}</div>` : `<p>Aún no has jugado ninguna ronda.</p>`}</div>
    <p class="fnote">Los puntos son ejemplos para aprender, no medidas de casos reales. El juego del juramento es una lectura de ARCANUM sobre las sociedades secretas, no una tesis histórica.</p>`;
}
const pvClase = ([n, t, id, r, go, gn]) => `<li><span class="prd-i">${n}</span><div><a href="${PV_YT + id}" target="_blank" rel="noopener">${esc(t)} ↗</a><p>${esc(r)}</p>${go ? `<button class="cl" data-go="${go}">${esc(gn)}</button>` : ""}</div></li>`;
const pvSerie = S => S.map(([t, l]) => `<h3>${esc(t)}</h3><ol class="prd-l">${l.map(pvClase).join("")}</ol>`).join("");
function renderPredictiva(){
  const t = {
    quien:() => `<p class="hm-lead"><b>Jiang Xueqin</b> es un educador chino-canadiense nacido en 1976. En su canal, Predictive History, se pregunta si la historia tiene patrones que permitan anticipar el futuro. La idea viene de la «psicohistoria» que Isaac Asimov inventó para sus novelas de la Fundación.</p>
      <p>Estudió literatura inglesa en Yale y trabajó como periodista y en la reforma escolar china. Desde 2022 enseña historia y filosofía en un colegio secundario de Pekín. Se presenta como «profesor Jiang», pero no es profesor universitario.</p>
      <h3>Por qué está en este atlas</h3>
      <p>Porque habla de lo mismo que ARCANUM: cábala, gnosis, masonería, profecía y sociedades secretas. Es un caso actual de cómo esas tradiciones se convierten en un relato que explica el mundo. Aquí se cuenta lo que él sostiene y, aparte, lo que dice la investigación.</p>
      <h3>Su método</h3>
      <dl class="hm-doc"><dt>Estructura</dt><dd>Busca ciclos que se repiten: auge, concentración del poder y colapso.</dd><dt>Teoría de juegos</dt><dd>Pregunta quién juega, con qué reglas y qué gana cada uno.</dd><dt>Escatología</dt><dd>Trata las profecías como guiones que la gente puede intentar cumplir.</dd></dl>
      <h3>Lo que se le critica</h3>
      <p>Newsweek señaló que elige las analogías históricas que le convienen y que no muestra el desarrollo de su teoría de juegos. The Free Press y el South China Morning Post lo vinculan con teorías conspirativas sobre Illuminati, masones, jesuitas y sabateos. Yang Meng, de la Universidad de Pekín, lo acusó de difundir el libelo de sangre, una calumnia antisemita. Él suele presentar sus ideas más extremas como especulación.</p>
      <div class="prd-b"><a class="btn pri" href="https://www.youtube.com/@PredictiveHistory" target="_blank" rel="noopener">Ver el canal ↗</a><a class="btn" href="${PV_LI}PLREQ8S3NPaQs5tLAZSG163pHGKcwDowVA" target="_blank" rel="noopener">Grandes libros: Homero y Dante ↗</a></div>`,
    secreta:() => `<p class="hm-lead">Una serie de 2025 que recorre la historia desde las cuevas pintadas hasta hoy como una lucha por controlar la imaginación. Es la parte del canal más cercana al esoterismo, y también la más discutida.</p>
      <p>Cada resumen dice lo que <b>él sostiene</b>, no lo que está probado. El veredicto está en <button class="cl" data-cap="contraste">Contraste</button>.</p>${pvSerie(PV_SH)}
      <div class="prd-b"><a class="btn" href="${PV_LI}PLREQ8S3NPaQsSGm4w6AUmRWYZwwl9glxP" target="_blank" rel="noopener">Lista completa en YouTube ↗</a></div>`,
    juegos:() => `<p class="hm-lead">En esta serie de 2026 aplica una idea sencilla, la de jugadores, reglas e incentivos, a las citas, la escuela, las finanzas y la guerra.</p>
      <h3>Sus cuatro leyes, junto a la teoría académica</h3>
      <dl class="hm-doc prd-ley">${PV_LEYES.map(([n, a, b]) => `<dt>${n}</dt><dd>${a}<br><b>En la academia:</b> ${b}</dd>`).join("")}</dl>
      <p>La diferencia principal es que la teoría de juegos académica escribe las opciones y las ganancias de cada jugador, y saca de ahí una conclusión que se puede comprobar. Jiang la usa sobre todo como metáfora. <button class="cl" data-cap="lab">Pruébala en el laboratorio</button></p>
      ${pvSerie(PV_GT)}
      <div class="prd-b"><a class="btn" href="${PV_LI}PLREQ8S3NPaQtA5_qIEiThLuhoFhssfcTV" target="_blank" rel="noopener">Lista completa en YouTube ↗</a></div>`,
    lab:pvLab,
    contraste:() => `<p class="hm-lead">Seis afirmaciones del canal, junto a lo que se sabe. Varias parten de un hecho real y luego van más lejos de lo que permiten las pruebas.</p>
      <ul class="prd-c">${PV_CON.map(([e, n, d, go]) => `<li style="--e:${D.teo.estados[e].c}"><span class="prd-e">${esc(D.teo.estados[e].n)}</span><b>${esc(n)}</b><p>${esc(d)}</p>${go ? `<button class="cl" data-go="${go}">Ver la ficha</button>` : ""}</li>`).join("")}</ul>
      <h3>Cuatro preguntas para cualquier teoría total</h3>
      <dl class="hm-doc"><dt>¿Qué la haría falsa?</dt><dd>Si cualquier resultado la confirma, no predice nada.</dd><dt>¿Se cuentan los fallos?</dt><dd>Un acierto llamativo pesa poco si no se sabe cuántas veces erró.</dd><dt>¿Coincidir es conspirar?</dt><dd>Mucha gente puede empujar en la misma dirección sin conocerse.</dd><dt>¿A quién culpa?</dt><dd>Las teorías que cargan los males del mundo a un pueblo o una secta tienen una larga historia de violencia.</dd></dl>`
  }[PV.c]();
  const B = $("#panelB"), arr = B.scrollTop;
  B.innerHTML = `<div class="hm prd">
    <header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><rect x="6" y="6" width="36" height="36"/><path d="M18 6v36M30 6v36M6 18h36M6 30h36"/><circle cx="24" cy="24" r="3"/></svg>
      <div><h2>Historia predictiva</h2><p>El canal de Jiang Xueqin, su teoría de juegos y lo que dice la investigación</p></div></header>
    <nav class="hm-tabs" role="tablist" aria-label="Capítulos">${PV_CAP.map(([k, n]) => `<button role="tab" aria-selected="${PV.c === k}" data-cap="${k}">${n}</button>`).join("")}</nav>
    <div class="hm-b" role="tabpanel">${t}</div>
    <p class="fnote">Los resúmenes de las clases parten de <a href="https://jianglens.com/episodes/" target="_blank" rel="noopener">Jiang Lens ↗</a>, un proyecto independiente, y no sustituyen a los videos. ARCANUM no tiene relación con el canal.</p></div>`;
  B.scrollTop = arr;
  const nv = B.querySelector(".hm-tabs"), ac = nv.querySelector('[aria-selected="true"]'); nv.scrollLeft = ac.offsetLeft - (nv.clientWidth - ac.offsetWidth) / 2;
  B.onclick = e => {
    const b = e.target.closest("[data-cap],[data-go],[data-pvj],[data-pvr],[data-pvm],[data-pvz]"); if (!b) return;
    const d = b.dataset, foco = s => $("#panelB " + s)?.focus({preventScroll:true});
    if (d.cap){ PV.c = d.cap; renderPredictiva(); B.scrollTop = 0; foco(`.hm-tabs [data-cap="${d.cap}"]`); return; }
    if (d.pvj){ PV.j = d.pvj; PV.h = []; renderPredictiva(); foco(`[data-pvj="${d.pvj}"]`); return; }
    if (d.pvr){ PV.r = d.pvr; PV.h = []; renderPredictiva(); foco(`[data-pvr="${d.pvr}"]`); return; }
    if (d.pvm){ pvJugar(+d.pvm); renderPredictiva(); foco(`[data-pvm="${d.pvm}"]`); return; }
    if (d.pvz){ PV.h = []; renderPredictiva(); foco(`[data-pvm="0"]`); return; }
    const [k, id] = d.go.split(":"); open(k, id, true);
  };
  const r = $("#pvP"); if (r) r.oninput = () => { PV.pena = +r.value; PV.h = []; renderPredictiva(); $("#pvP").focus({preventScroll:true}); };
  B.querySelector(".hm-tabs").onkeydown = e => {
    if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
    const i = PV_CAP.findIndex(c => c[0] === PV.c), j = (i + (e.key === "ArrowRight" ? 1 : PV_CAP.length - 1)) % PV_CAP.length;
    PV.c = PV_CAP[j][0]; renderPredictiva(); B.scrollTop = 0; $(`.hm-tabs [data-cap="${PV.c}"]`)?.focus();
  };
  if (PV.c !== "lab" && typeof glLink === "function") glLink(B.querySelector(".hm-b"));
  progReg("predictiva:" + PV.c);
}
EN["HISTORIA PREDICTIVA"] = "PREDICTIVE HISTORY"; EN_DESC.predictiva = "Jiang Xueqin's channel, a playable game theory lab, and what research says";
SECC.push(["predictiva", PREF.lang === "en" ? EN["HISTORIA PREDICTIVA"] : "HISTORIA PREDICTIVA"]);
DESC.predictiva = PREF.lang === "en" ? EN_DESC.predictiva : "El canal de Jiang Xueqin, un laboratorio de teoría de juegos y lo que dice la investigación";
ICON.predictiva = '<path d="M4 4h16v16H4zM9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>';
RENDER.predictiva = renderPredictiva;
(() => { const g = GRUPOS.find(g => g[1].includes("teorias")); if (g) g[1].splice(g[1].indexOf("teorias") + 1, 0, "predictiva"); })();
ANCHO.add("predictiva");
