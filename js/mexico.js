/* ARCANUM · Don Juan y Pachita: las enseñanzas de los libros de Castaneda, la curandera de la colonia Roma
   y la crónica «México, 1978». Se carga después de chiloe.js (usa CRON, IL y AMB) y reutiliza los estilos .hm y .prd. */
"use strict";

/* ═══════════════ CRÓNICA ═══════════════ */
CRON.pachita = {n:"México, 1978: la casa de Pachita", sub:"Acompaña a un enfermo a la consulta de la curandera y decide qué has visto", ini:"a",
  fin:"Has pasado una noche en la consulta de Pachita. Tu amigo Tomás y tú sois inventados. Ella, el Hermanito, el cuchillo y los testigos citados en las notas proceden de testimonios publicados. Ninguna prueba médica los confirma: ante una enfermedad, lo primero es un médico.",
  src:["avalos2025", "grinberg1981", "jodorowsky2001", "cocagnac1991", "acs1990"],
  esc:{
    a:{il:"casabrujas", amb:"lluvia", fly:"casabrujas", go:["l:casabrujas"],
      t:"Ciudad de México, enero de 1978. Llueve sobre la plaza Río de Janeiro. Tu amigo Tomás lleva meses con un dolor que los médicos no han sabido explicar, y alguien le ha dado una dirección en la colonia Roma. Levantan la vista: ladrillo rojo, una torre en punta como un sombrero. En el barrio lo llaman la Casa de las Brujas.",
      ch:[["Preguntar en la calle quién es ella", "a2"], ["Subir con Tomás", "b"]],
      dato:"El edificio existe y es de 1908. La mayoría de los relatos sitúa allí la consulta de Pachita en los años setenta. Tomás y tú sois los únicos inventados de esta escena."},
    a2:{il:"casabrujas", amb:"lluvia", go:["p:pachita"],
      t:"El vendedor de la esquina baja la voz. Dice que se llama Bárbara Guerrero, que nació en Parral y que anduvo con las tropas de Villa. Que vendió lotería y cantó en los camiones. Que la crio un hombre llamado Charles, que le enseñó a mirar las estrellas. «Eso cuenta ella», añade, y se encoge de hombros.",
      ch:[["Subir con Tomás", "b"]],
      dato:"Casi todo lo que se sabe de su vida viene de lo que contó a Jacobo Grinberg y a otros visitantes. Nació hacia 1900 y murió en 1979. Los detalles de su juventud no se han podido comprobar."},
    b:{il:"espera", amb:"sala", go:["p:pachita"],
      t:"La sala de espera está llena: una mujer con un niño dormido, un hombre de traje, un viejo que reza. Nadie habla del precio. Una ayudante pregunta si trajeron lo que se pide: una sábana, alcohol y vendas. Al fondo, una puerta entreabierta deja salir una luz de vela.",
      ch:[["Preguntar a la ayudante por qué hay tan poca luz", "b2"], ["Entrar cuando los llamen", "c"]],
      dato:"Los testimonios coinciden en que acudía gente de todas las clases sociales y en que a los pacientes se les pedía llevar sábana, alcohol y vendas."},
    b2:{il:"espera", amb:"sala", go:["t:pachitaop"],
      t:"«La luz fuerte daña los órganos», responde la ayudante, como quien repite algo sabido. Tomás asiente. Tú te quedas pensando que también hace más difícil ver bien.",
      ch:[["Entrar cuando los llamen", "c"]],
      dato:"Ella daba esa explicación, según los testigos. Para los críticos, la penumbra es justo lo que impide saber qué ocurría: una prueba seria exige buena luz y observadores independientes."},
    c:{il:"altar", amb:"fuego", go:["p:pachita"],
      t:"Pachita es una anciana pequeña y robusta. Se sienta ante el altar, cierra los ojos y respira despacio. Pasan los minutos. Entonces su espalda se endereza, y la voz que sale de ella es más grave y manda más. Los ayudantes inclinan la cabeza: ha llegado el Hermanito.",
      ch:[["Preguntar quién es el Hermanito", "c2"], ["Acercar a Tomás", "d"]],
      dato:"Contaba que un zumbido en los oídos le avisaba del trance. Ser la voz de un espíritu que cura es común a muchas tradiciones, también al espiritismo que se practicaba en México desde el siglo XIX."},
    c2:{il:"altar", amb:"fuego", go:["c:esp"],
      t:"«Cuauhtémoc», susurra un ayudante. El último tlatoani de México-Tenochtitlan, ejecutado por orden de Cortés en 1525. Aquí nadie lo llama por su nombre: es el Hermanito, y no viene a vengarse, sino a curar.",
      ch:[["Acercar a Tomás", "d"]],
      dato:"Cuauhtémoc fue un gobernante real y es un símbolo nacional. Que un héroe vencido vuelva como sanador dice mucho sobre la memoria mexicana, se crea o no en el trance."},
    d:{il:"cuchillo", amb:"fuego", go:["t:pachitaop"],
      t:"Tomás se tiende boca abajo sobre la sábana. La anciana pide el cuchillo: una hoja vieja, con el mango forrado de cinta. Sus manos se mueven deprisa bajo la tela. Tomás aprieta los dientes. Huele a alcohol y a sangre. Alguien pasa algo envuelto en papel negro. Todo dura muy poco.",
      ch:[["Fijarte solo en sus manos", "e1"], ["Fijarte en la cara de Tomás", "e2"], ["Mirar a los demás testigos", "e3"]],
      dato:"Jodorowsky contó que a él lo operó del hígado, con un dolor intenso que cesó de golpe. En enero de 1978, el investigador Andrija Puharich dijo que le operó los oídos ante tres testigos."},
    e1:{il:"cuchillo", amb:"fuego", go:["t:pachitaop"],
      t:"Buscas el truco: una manga, un doblez de la sábana, un relevo entre ayudantes. No lo encuentras. Tampoco puedes jurar que no lo haya: entre la penumbra, los cuerpos inclinados y la prisa, hay al menos tres momentos en los que no has visto nada.",
      ch:[["Ayudar a Tomás a levantarse", "f"]],
      dato:"Jodorowsky, que conocía a los magos de teatro, admitió que, si era prestidigitación, la ilusión era perfecta. Magos como James Randi reprodujeron ante el público operaciones parecidas de otros curanderos."},
    e2:{il:"cuchillo", amb:"fuego", go:["p:jodorowsky"],
      t:"Tomás tiene los ojos muy abiertos. No grita. Mira a la anciana como se mira a quien por fin te ha tomado en serio. Cuando ella pasa la mano por su espalda, suelta el aire que llevaba meses guardando.",
      ch:[["Ayudar a Tomás a levantarse", "f"]],
      dato:"La confianza, el ritual y la atención pueden aliviar el dolor y la angustia: es el efecto placebo. Eso no equivale a curar la enfermedad que los causa. Jodorowsky se inspiró en esa fuerza del acto para su psicomagia."},
    e3:{il:"espera", amb:"fuego", go:["p:grinberg"],
      t:"Junto a la pared, un hombre joven toma notas sin levantar la vista. Lleva meses viniendo. No parece un creyente ni un curioso: parece alguien que intenta que el mundo que ve quepa en el mundo que ha estudiado.",
      ch:[["Preguntarle qué escribe", "e4"], ["Ayudar a Tomás a levantarse", "f"]],
      dato:"Jacobo Grinberg, neurofisiólogo de la Universidad Nacional, acompañó a Pachita durante meses. Este encuentro contigo es inventado; su trabajo con ella no."},
    e4:{il:"espera", amb:"sala", go:["p:grinberg"],
      t:"«Todo lo que veo», dice. Cree que el cerebro no solo recibe la realidad, sino que la moldea, y que ella sabe hacerlo a voluntad. Le preguntas si eso se puede comprobar. Sonríe, cansado, y sigue escribiendo.",
      ch:[["Ayudar a Tomás a levantarse", "f"]],
      dato:"Llamó a su idea «teoría sintérgica». No ha sido confirmada por otros laboratorios. Grinberg publicó Pachita en 1981 y desapareció en diciembre de 1994; su caso sigue sin resolverse."},
    f:{il:"plaza", amb:"sala", go:["l:casabrujas"],
      t:"Amanece en la plaza. Tomás camina despacio, envuelto en su sábana, y dice que ya no le duele. Le han ordenado reposo. Te pregunta, casi con miedo: «Tú que estabas mirando, ¿qué has visto?».",
      ch:[["«He visto a alguien curarte»", "g1"], ["«He visto un truco muy bueno»", "g2"], ["«No lo sé. Vamos también al hospital»", "g3"]],
      dato:"Los testigos reales se dividieron igual. El artículo académico más reciente sobre ella estudia cómo la ciencia, el arte y la religión fracasaron al querer explicarla."},
    g1:{il:"plaza", amb:"sala", go:["p:pachita"],
      t:"Tomás te abraza. Tal vez vuelva a dolerle y tal vez no. Durante años contarán esta noche, y cada vez el cuchillo será un poco más grande y la luz un poco más tenue.",
      ch:[["Terminar la crónica", "fin"]],
      dato:"La memoria cambia al contarse, sobre todo con miedo y poca luz. Por eso un testimonio sincero no basta para probar un hecho extraordinario."},
    g2:{il:"plaza", amb:"sala", go:["t:pachitaop"],
      t:"Tomás se queda callado. «Entonces —dice al fin—, ¿por qué no me duele?». No tienes respuesta. Descubrir un truco, si lo hubo, no explicaría del todo por qué esa sala estaba llena.",
      ch:[["Terminar la crónica", "fin"]],
      dato:"En 1975, las autoridades de comercio de Estados Unidos calificaron la cirugía psíquica de engaño, por los viajes que se vendían a Filipinas. A Pachita nunca la investigaron en condiciones controladas."},
    g3:{il:"plaza", amb:"sala", go:["t:pachitaop"],
      t:"Tomás se ríe por primera vez en meses. «¿Las dos cosas?». Las dos cosas. Paran un taxi. Atrás queda la torre en punta, con una sola ventana encendida.",
      ch:[["Terminar la crónica", "fin"]],
      dato:"La Sociedad Americana del Cáncer revisó la cirugía psíquica en 1990 y no encontró pruebas de que cure ninguna enfermedad. El mayor peligro es abandonar un tratamiento que sí funciona."}
  },
  pregs:[["¿Qué espíritu decía encarnar Pachita?", "El de Cuauhtémoc", ["El de Moctezuma", "El de Pancho Villa", "El de sor Juana"]],
    ["¿Qué científico la acompañó durante meses?", "Jacobo Grinberg", ["Carlos Castaneda", "Stanislav Grof", "Carl Jung"]],
    ["¿Cómo se llamaba en realidad?", "Bárbara Guerrero", ["María Sabina", "Leonora Carrington", "Amalia Márquez"]],
    ["¿Se comprobaron sus operaciones en condiciones controladas?", "No, nunca", ["Sí, en la Universidad Nacional", "Sí, en Los Ángeles", "Sí, en París"]]]
};
const ilVela = (x, y, h = 22) => `<circle cx="${x}" cy="${y - 6}" r="26" fill="#f0b95a" opacity=".1"/><path fill="#e8dcc0" d="M${x - 4} ${y}h8v${h}h-8z"/><path fill="#f6c768" d="M${x} ${y - 14}c5 6 5 12 0 13-5-1-5-7 0-13z"/>`;
const ilSenta = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}"><circle cx="0" cy="0" r="9"/><path d="M-15 48c-2-22 3-37 15-37s17 15 15 37z"/><path d="M-15 46h36v9h-36z"/></g>`;
Object.assign(IL, {
  plaza:["Dos personas cruzan una plaza con árboles al amanecer; detrás, la torre en punta", `<rect width="400" height="200" fill="#3a2c44"/><path fill="#8a4f4a" opacity=".55" d="M0 58h400v60H0z"/><path fill="#d98d55" opacity=".5" d="M0 96h400v34H0z"/><path fill="#251c2e" d="M0 92h60v60H0zM330 84h70v68h-70z"/><path fill="#3b1c20" d="M214 74h104v78H214z"/><path fill="#472328" d="M252 58h28v94h-28z"/><path fill="#1c1322" d="M247 60 266 24l19 36z"/><path fill="#f0b95a" d="M260 68h12v15h-12z"/><g fill="#1c1322"><path d="M222 86h9v13h-9zM238 86h9v13h-9zM288 86h9v13h-9zM303 86h9v13h-9zM222 112h9v13h-9zM238 112h9v13h-9zM288 112h9v13h-9zM303 112h9v13h-9z"/></g><path fill="#1a131f" d="M0 148h400v52H0z"/><path fill="#d98d55" opacity=".16" d="M60 200 176 150h54l-20 50z"/><g fill="#141a1c"><path d="M46 90h7v66h-7zM348 96h7v60h-7z"/><circle cx="50" cy="74" r="28"/><circle cx="30" cy="90" r="18"/><circle cx="72" cy="90" r="19"/><circle cx="352" cy="82" r="25"/><circle cx="372" cy="98" r="17"/><circle cx="333" cy="98" r="16"/></g><g fill="#0b0810"><circle cx="152" cy="128" r="6.500"/><path d="M142 178l3-32c1-12 14-12 15 0l3 32z"/></g><circle cx="132" cy="130" r="6.500" fill="#0b0810"/><path fill="#cfc4ae" d="M118 180l5-34c2-12 17-12 19 0l5 34z"/>`],
  casabrujas:["Un edificio de ladrillo con una torre en punta, de noche y con lluvia", `<rect width="400" height="200" fill="#141827"/><path fill="#1c2236" d="M0 70h84v130H0zM318 58h82v142h-82z"/><path fill="#4a1f1c" d="M96 78h206v122H96z"/><path fill="#5a2723" d="M176 54h52v146h-52z"/><path fill="#1b1420" d="M168 56 202 2l34 54zM90 80l12-14h66v14zM236 80V66h60l12 14z"/><g fill="#1a1119"><path d="M108 94h18v26h-18zM142 94h18v26h-18zM244 94h18v26h-18zM276 94h18v26h-18zM108 136h18v26h-18zM142 136h18v26h-18zM276 136h18v26h-18z"/></g><path fill="#f0b95a" d="M192 72h20v28h-20zM244 136h18v26h-18z"/><path fill="#f0b95a" opacity=".1" d="M172 60h60v54h-60z"/><path fill="#0d0a12" d="M190 158c0-16 24-16 24 0v42h-24zM0 188h400v12H0z"/><g stroke="#9fb0d0" stroke-width=".8" opacity=".45">${[[20,10],[58,40],[92,18],[134,34],[166,8],[250,20],[292,38],[330,12],[372,44],[40,96],[84,128],[318,104],[352,86],[384,132],[232,60],[152,72]].map(([x, y]) => `<path d="m${x} ${y}-5 18"/>`).join("")}</g>`],
  espera:["Personas sentadas en una sala de espera, con una puerta entreabierta al fondo", `<rect width="400" height="200" fill="#1a1418"/><path fill="#241b20" d="M0 0h400v150H0z"/><path fill="#120d11" d="M0 150h400v50H0z"/><path fill="#0b080b" d="M284 34h58v116h-58z"/><path fill="#e0a04a" d="M284 34h16v116h-16z"/><path fill="#e0a04a" opacity=".12" d="M284 34 150 200h170l-20-50z"/><path fill="#3a2b26" d="M28 126h226v7H28zM36 133h6v24h-6zM238 133h6v24h-6z"/>${ilSenta(66, 80, 1, "#0c090d")}${ilSenta(118, 76, 1.05, "#0f0b10")}${ilSenta(172, 82, .96, "#0c090d")}${ilSenta(222, 78, 1, "#0f0b10")}<path fill="#0c090d" d="M130 100c10-6 22-2 24 8l-26 6z"/>`],
  altar:["Una anciana sentada ante un altar con velas y flores", `<rect width="400" height="200" fill="#150e12"/><circle cx="262" cy="84" r="112" fill="#f0b95a" opacity=".07"/><path fill="#3a2420" d="M196 118h140v82H196z"/><path fill="#7a2f2a" d="M190 112h152v12H190z"/>${ilVela(212, 88, 24)}${ilVela(240, 94, 18)}${ilVela(292, 94, 18)}${ilVela(320, 88, 24)}<path fill="#0d090c" d="M252 112V68c0-20 28-20 28 0v44z"/><path fill="none" stroke="#c9a55a" stroke-width="1.6" d="M252 112V68c0-20 28-20 28 0v44M258 72l-9-12M262 66l-4-15M266 64V47M270 66l4-15M274 72l9-12"/><g fill="#c2553f"><circle cx="202" cy="108" r="4"/><circle cx="226" cy="108" r="4"/><circle cx="306" cy="108" r="4"/><circle cx="332" cy="108" r="4"/></g><path fill="#0b0709" d="M0 184h400v16H0z"/>${ilSenta(120, 92, 1.7, "#080507")}<path fill="none" stroke="#e0a04a" stroke-width="1" opacity=".55" d="M133 82c5 7 3 18-3 24 10 8 15 28 15 54"/>`],
  cuchillo:["Unas manos y un cuchillo viejo sobre una sábana, a la luz de una vela", `<rect width="400" height="200" fill="#120c0f"/><circle cx="312" cy="58" r="120" fill="#f0b95a" opacity=".08"/><path fill="#cfc4ae" d="M0 128c60-16 110-6 164-14s120 2 236-10v96H0z"/><path fill="#a99e88" opacity=".5" d="M0 150c80-18 150 4 220-8s120-6 180-16v14c-70 8-120 6-180 14S70 150 0 168z"/><g transform="rotate(-14 180 116)"><path fill="#aab0b4" d="M170 108h92l22 8-22 6h-92z"/><path fill="#dfe3e4" d="M170 108h92l22 8H170z"/><path fill="#2a211d" d="M112 105h60v20h-60z"/><g stroke="#57483d" stroke-width="2.4"><path d="m120 105 6 20M134 105l6 20M148 105l6 20M160 105l6 20"/></g></g><path fill="#3a241c" d="M0 92c40-2 70 6 96 18 14 6 22 14 18 20-6 7-22 2-36 0-26-4-50 2-78 6zM400 142c-36-10-72-10-98 0-12 5-16 13-9 17 8 4 20-1 32-2 26-2 50 8 75 14z"/>${ilVela(330, 50, 40)}`]
});

/* ═══════════════ SECCIÓN ═══════════════ */
const MX_CAP = [["castaneda", "Castaneda"], ["ensena", "Enseñanzas"], ["pachita", "Pachita"], ["testigos", "Testigos"], ["saber", "Qué se sabe"]];
const MX_EN = [
  ["El miedo", "Aparece en cuanto se empieza a aprender, porque lo que se aprende nunca es lo que se esperaba.", "No hay que dejar de tenerlo, sino dar el paso siguiente a pesar de él."],
  ["La claridad", "Vencido el miedo, todo parece evidente. Esa seguridad ciega: uno se precipita, o se queda quieto creyendo que ya sabe.", "Conviene usarla con paciencia y sospechar de ella."],
  ["El poder", "Quien ve claro consigue lo que quiere. Es el enemigo más fuerte, porque vuelve caprichoso y cruel a quien no se da cuenta.", "Hay que comprender que ese poder no es de uno, y tenerlo a raya."],
  ["La vejez", "Llega al final y no se la puede vencer del todo: pide descansar y olvidar.", "Basta con resistirla un momento para haber sido, aunque sea por un instante, una persona de conocimiento."]
];
const MX_ID = [
  ["El camino con corazón", "Todos los caminos llevan al mismo sitio, a ninguna parte. La pregunta útil es si este tiene corazón: si lo tiene, el viaje se disfruta.", "Las enseñanzas de don Juan, 1968"],
  ["La muerte como consejera", "Camina siempre cerca. Preguntarle antes de decidir quita importancia a lo que no la tiene.", "Viaje a Ixtlán, 1972"],
  ["Perder la importancia", "Sentirse el centro del mundo gasta casi toda la energía. Don Juan hace a su alumno hablar con las plantas para curarlo de eso.", "Viaje a Ixtlán, 1972"],
  ["Borrar la historia personal", "Si nadie da por sabido quién eres, puedes cambiar. En la vida real, el grupo de Castaneda usó esta idea para separar a la gente de su familia.", "Viaje a Ixtlán, 1972"],
  ["Parar el mundo", "Lo que llamamos realidad es una descripción aprendida. Al callar el diálogo interno, esa descripción se detiene por un momento.", "Viaje a Ixtlán, 1972"],
  ["Tonal y nagual", "El tonal es todo lo que se puede nombrar; el nagual, lo que queda fuera. Las palabras son de origen náhuatl, pero el sentido es de Castaneda.", "Relatos de poder, 1974"],
  ["El acecho", "Observar la propia conducta como un cazador observa a su presa, para romper las rutinas.", "El don del águila, 1981"],
  ["El punto de encaje", "Un punto luminoso del cuerpo que, al moverse, cambiaría el mundo que percibimos.", "El fuego interno, 1984"],
  ["Ensoñar", "Aprender a darse cuenta de que se sueña. Un primer ejercicio es buscarse las manos dentro del sueño. Hoy se estudia, con otros métodos, como sueño lúcido.", "Viaje a Ixtlán y El arte de ensoñar"]
];
const MX_TL = [
  ["1925", "Nace en Cajamarca, Perú. Él daría otras fechas y otros países."], ["1951", "Emigra a Estados Unidos."],
  ["1960", "Año en que sitúa su encuentro con don Juan Matus, en una estación de autobuses de la frontera."],
  ["1968", "Publica Las enseñanzas de don Juan en la editorial de la Universidad de California.", "x:donjuanlib"],
  ["1973", "Recibe el doctorado por Viaje a Ixtlán.", "x:ixtlan"], ["1974", "Octavio Paz escribe el prólogo de la edición mexicana."],
  ["1976", "Richard de Mille publica las contradicciones entre los libros.", "t:donjuan"],
  ["1995", "Se funda Cleargreen, la empresa que vende los talleres de tensegridad."],
  ["1998", "Muere en Los Ángeles. Cinco mujeres de su grupo desaparecen en los días siguientes. En 2006 se identificaron los restos de una, Patricia Partin; de las otras cuatro no se sabe nada."]
];
let MX = {c:"castaneda", e:0};
const mxGo = (go, n) => `<button class="cl" data-go="${go}">${n}</button>`;
function renderMexico(){
  const e = MX_EN[MX.e], t = {
    castaneda:() => `<p class="hm-lead">En 1968, un estudiante de antropología contó que un viejo brujo yaqui lo había tomado como aprendiz. El libro cambió la vida de millones de lectores. Casi con seguridad, el maestro nunca existió.</p>
      <p>Las dos cosas importan. <b>Carlos Castaneda</b> llevó la palabra «chamán» a la contracultura y convenció a muchos jóvenes de que la realidad era más ancha de lo que les habían enseñado. También engañó a sus profesores y lectores, y acabó dirigiendo un grupo que hizo daño a quienes lo siguieron.</p>
      <h3>Cronología</h3><ol class="hm-tl">${MX_TL.map(([y, d, go]) => `<li><span class="hm-y">${y}</span><p>${esc(d)}${go ? " " + mxGo(go, "ver la ficha") : ""}</p></li>`).join("")}</ol>
      <div class="prd-b"><button class="btn pri" data-go="p:castaneda">Ficha de Castaneda</button><button class="btn" data-go="p:donjuan">Ficha de don Juan</button></div>`,
    ensena:() => `<p class="hm-lead">Leídas como literatura o como filosofía, estas ideas siguen teniendo fuerza. Aquí están explicadas con nuestras palabras y con el libro del que salen.</p>
      <h3>Los cuatro enemigos</h3><p>Quien busca el conocimiento se topa con cuatro enemigos, siempre en el mismo orden. Recórrelos.</p>
      <div class="chips prd-ch" role="group" aria-label="Enemigos">${MX_EN.map((x, i) => `<button data-mxe="${i}" aria-pressed="${MX.e === i}" class="${MX.e === i ? "on" : ""}">${i + 1}. ${x[0]}</button>`).join("")}</div>
      <div class="mx-e" aria-live="polite"><b>${e[0]}</b><p>${e[1]}</p><p><i>Cómo se le hace frente:</i> ${e[2]}</p><button class="btn" data-mxe="${(MX.e + 1) % 4}">${MX.e < 3 ? "Siguiente enemigo" : "Volver al primero"}</button></div>
      <h3>Otras ideas</h3><dl class="hm-doc">${MX_ID.map(([n, d, f]) => `<dt>${n}</dt><dd>${d} <cite>${f}</cite></dd>`).join("")}</dl>
      <h3>Sobre las plantas</h3><p>En los primeros libros, el aprendizaje pasa por el peyote, el toloache y unos hongos. Son relatos, no instrucciones: el <b>toloache es venenoso y puede matar</b>. Para el pueblo wixárika (huichol) el peyote es sagrado, y el turismo que atrajeron estos libros lo está agotando.</p>`,
    pachita:() => `<p class="hm-lead"><b>Bárbara Guerrero</b>, Pachita, nació hacia 1900 en Parral y murió en la Ciudad de México en 1979. No escribió nada. Lo que sabemos de ella lo contaron quienes hicieron cola en su puerta.</p>
      <p>Según su propio relato, la abandonaron de niña y la crio un hombre afrodescendiente llamado Charles, que le enseñó a mirar las estrellas y a curar. Decía haber andado con las tropas de Pancho Villa, trabajado en un cabaret, vendido lotería y cantado en los autobuses.</p>
      <h3>El Hermanito</h3><p>Ante su altar, cerraba los ojos hasta oír un zumbido. Entonces hablaba y actuaba como el Hermanito, el espíritu de Cuauhtémoc, el último tlatoani mexica. Quien curaba, decía, era él.</p>
      <h3>Las operaciones</h3><p>Los testigos describen una habitación en penumbra, un cuchillo viejo, uno o dos ayudantes y mucha rapidez. Contaban que abría el cuerpo, sacaba o cambiaba órganos y cerraba la herida con las manos.</p>
      <div class="prd-b"><button class="btn pri" data-cro="pachita">Vive la crónica: México, 1978</button><button class="btn" data-go="p:pachita">Ficha de Pachita</button><button class="btn" data-go="l:casabrujas">Ver en el mapa</button></div>
      <p class="fnote">Es historia y testimonio, no consejo médico. Ninguna de estas prácticas sustituye un tratamiento.</p>`,
    testigos:() => `<p class="hm-lead">Un científico, un artista, un fraile y un investigador de lo paranormal vieron a la misma mujer. Cada uno vio algo que cabía en su mundo.</p>
      <dl class="hm-dl">
        <dt>Jacobo Grinberg, el neurofisiólogo</dt><dd>La acompañó durante meses y dio por ciertas las operaciones. Propuso que la mente de ella modificaba la realidad, idea que llamó teoría sintérgica. Desapareció en 1994. ${mxGo("p:grinberg", "Su ficha")}</dd>
        <dt>Alejandro Jodorowsky, el artista</dt><dd>Contó que lo operó del hígado: un dolor atroz, olor a sangre y, de pronto, alivio. Admitió que, si era un truco, era perfecto. De ella tomó la idea de que un acto simbólico puede curar. ${mxGo("p:jodorowsky", "Su ficha")}</dd>
        <dt>Maurice Cocagnac, el dominico</dt><dd>Este fraile y pintor francés conoció a Pachita y a Castaneda, y en 1991 les dedicó un mismo libro. Le interesaba la dimensión espiritual de lo que presenciaba.</dd>
        <dt>Andrija Puharich, el parapsicólogo</dt><dd>La visitó en enero de 1978. Dijo que le operó los oídos, sin anestesia y con dolor, y que recuperó la audición en un mes. No hay informes médicos publicados que lo confirmen.</dd>
        <dt>Salvador Freixedo, el exjesuita</dt><dd>Describió un trozo de carne que aparecía entre los dedos de ella y que lanzó, casi sin mirar, a la herida abierta.</dd>
      </dl><h3>Qué tienen en común</h3><p>Ninguno controló las condiciones en que miraba, y varios publicaron su relato años después. Eso no los hace mentirosos: los hace testigos.</p>`,
    saber:() => `<p class="hm-lead">Son dos casos distintos. De don Juan se sabe bastante: casi todo apunta a que es un personaje. De Pachita, que existió, falta lo principal: pruebas.</p>
      <ul class="prd-c">${[["refutado", "Don Juan Matus fue un maestro real", "Las fechas se contradicen, la cultura yaqui descrita no es la yaqui y hay ideas tomadas de otros autores.", "t:donjuan"],
        ["abierto", "Las operaciones de Pachita", "Hubo sesiones y hubo testigos. Qué ocurría en ellas no se comprobó nunca, y en casos parecidos de otros países se hallaron trucos de manos.", "t:pachitaop"],
        ["debatido", "El valor de los libros de Castaneda", "Para unos, un fraude que dañó a los pueblos indígenas. Para otros, como Octavio Paz, una obra que importa como crítica de nuestra idea de la realidad.", "x:donjuanlib"],
        ["refutado", "La cirugía psíquica cura", "La Sociedad Americana del Cáncer revisó lo publicado y no halló beneficio objetivo en ninguna enfermedad.", "t:pachitaop"]].map(([s, n, d, go]) => `<li style="--e:${D.teo.estados[s].c}"><span class="prd-e">${esc(D.teo.estados[s].n)}</span><b>${n}</b><p>${d}</p>${mxGo(go, "Ver la ficha")}</li>`).join("")}</ul>
      <h3>Fuentes</h3><ul class="refs">${["castaneda1968", "demille1976", "fikes2021", "wallace2003", "avalos2025", "grinberg1981", "jodorowsky2001", "cocagnac1991", "acs1990"].map(refHTML).join("")}</ul>`
  }[MX.c]();
  const B = $("#panelB"), arr = B.scrollTop;
  B.innerHTML = `<div class="hm mx">
    <header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><path d="M24 44V14M24 30h-8c-5 0-7-3-7-8v-4M24 26h8c5 0 7-3 7-8v-4"/><path d="M20 44V14c0-9 8-9 8 0v30M12 44h24"/></svg>
      <div><h2>Don Juan y Pachita</h2><p>Un maestro inventado y una curandera real en el México del siglo XX</p></div></header>
    <nav class="hm-tabs" role="tablist" aria-label="Capítulos">${MX_CAP.map(([k, n]) => `<button role="tab" aria-selected="${MX.c === k}" data-cap="${k}">${n}</button>`).join("")}</nav>
    <div class="hm-b" role="tabpanel">${t}</div></div>`;
  B.scrollTop = arr;
  const nv = B.querySelector(".hm-tabs"), ac = nv.querySelector('[aria-selected="true"]'); nv.scrollLeft = ac.offsetLeft - (nv.clientWidth - ac.offsetWidth) / 2;
  B.onclick = ev => {
    const b = ev.target.closest("[data-cap],[data-go],[data-mxe],[data-cro]"); if (!b) return; const d = b.dataset;
    if (d.cap){ MX.c = d.cap; renderMexico(); B.scrollTop = 0; $(`.hm-tabs [data-cap="${d.cap}"]`)?.focus({preventScroll:true}); return; }
    if (d.mxe){ MX.e = +d.mxe; renderMexico(); $(`.prd-ch [data-mxe="${d.mxe}"]`)?.focus({preventScroll:true}); return; }
    if (d.cro){ CR.id = d.cro; CR.e = CRON[d.cro].ini; CR.vis = [CR.e]; CR.q = null; togglePanel("cronicas", true); return; }
    const [k, id] = d.go.split(":"); open(k, id, true);
  };
  nv.onkeydown = ev => {
    if (!["ArrowRight", "ArrowLeft"].includes(ev.key)) return;
    const i = MX_CAP.findIndex(c => c[0] === MX.c), j = (i + (ev.key === "ArrowRight" ? 1 : MX_CAP.length - 1)) % MX_CAP.length;
    MX.c = MX_CAP[j][0]; renderMexico(); B.scrollTop = 0; $(`.hm-tabs [data-cap="${MX.c}"]`)?.focus();
  };
  progReg("mexico:" + MX.c);
}
EN["DON JUAN Y PACHITA"] = "DON JUAN AND PACHITA"; EN_DESC.mexico = "Castaneda's teachings, the healer Pachita, and what is actually known";
SECC.push(["mexico", PREF.lang === "en" ? EN["DON JUAN Y PACHITA"] : "DON JUAN Y PACHITA"]);
DESC.mexico = PREF.lang === "en" ? EN_DESC.mexico : "Las enseñanzas de los libros de Castaneda, la curandera Pachita y lo que se sabe de ambos";
ICON.mexico = '<path d="M10 21V7c0-4.5 4-4.5 4 0v14M10 15H8c-2.500 0-3.500-1.500-3.500-4V9M14 13h2c2.500 0 3.500-1.500 3.500-4V7M6 21h12"/>';
RENDER.mexico = renderMexico;
(() => { const g = GRUPOS.find(g => g[1].includes("teorias")); if (g) g[1].splice(g[1].indexOf("teorias") + 1, 0, "mexico"); })();
ANCHO.add("mexico");
