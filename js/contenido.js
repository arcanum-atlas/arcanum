/* ARCANUM · sexta ampliación: rigor (avisos de error y método), mujeres del esoterismo,
   América Latina, diálogos con Oriente. Se carga después de porque.js. */
"use strict";

/* ═══════════════ RIGOR: AVISAR DE UN ERROR Y MÉTODO ═══════════════ */
const REPO = "https://github.com/simonrovi-web/arcanum";
function urlError(k, id, titulo){
  const t = `Error en la ficha «${titulo}» (${k}:${id})`;
  const b = `Ficha: ${titulo}\nEnlace: ${location.origin}${location.pathname}#${k}=${id}\n\n¿Qué dato es incorrecto?\n\n¿Cuál sería el correcto y en qué fuente se apoya?\n`;
  return `${REPO}/issues/new?title=${encodeURIComponent(t)}&body=${encodeURIComponent(b)}&labels=${encodeURIComponent("contenido")}`;
}
const _open6 = open;
open = function(k, id, fly){
  _open6(k, id, fly);
  if (k === "w") return;
  const B = $("#dsB"), t = B.querySelector("h2")?.textContent || id;
  if (B.querySelector(".err-r")) return;
  B.insertAdjacentHTML("beforeend", `<p class="err-r">¿Has visto un error? <a href="${esc(urlError(k, id, t))}" target="_blank" rel="noopener">Avísanos con la fuente correcta ↗</a></p>`);
};
const _acercaR = RENDER.acerca;
RENDER.acerca = function(){
  _acercaR();
  $("#panelB .about")?.insertAdjacentHTML("beforeend", `<h3>Cómo se revisa</h3><p>Cada ficha cita estudios académicos y fuentes primarias. Una prueba automática comprueba en cada versión que todas las fichas, enlaces y vínculos existen y que las fechas son coherentes. Los datos dudosos se presentan como tales, y las leyendas, como leyendas. Si encuentras un error, el enlace al pie de cada ficha abre un aviso público en <a href="${REPO}/issues" target="_blank" rel="noopener">GitHub</a>.</p>`);
};

/* ═══════════════ MUJERES DEL ESOTERISMO ═══════════════ */
const MUJERES = [
  ["Antigüedad", ["mariajudia", "hipatia"]],
  ["Renacimiento y poder", ["catalina", "isabel1"]],
  ["Espiritismo", ["fox", "britten", "piper", "palladino", "marytodd"]],
  ["Teosofía", ["blavatsky", "besant", "kingsford", "bailey", "hroerich", "davidneel"]],
  ["Golden Dawn y magia", ["moina", "farr", "smith", "fortune", "cameron"]],
  ["Arte", ["afklint", "carrington", "varo", "colquhoun"]],
  ["Brujería y nuevas religiones", ["valiente", "starhawk"]],
  ["Literatura e investigación", ["mistral", "yates", "quigley", "nancyreagan"]]
];
function renderMujeres(){
  const n = MUJERES.flatMap(g => g[1]).filter(id => IDX.p[id]).length;
  $("#panelB").innerHTML = `<div class="hm">
    <header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><circle cx="24" cy="17" r="10"/><path d="M24 27v16M17 36h14"/></svg>
      <div><h2>Mujeres del esoterismo</h2><p>${n} figuras, de la alquimista María la Judía a la brujería feminista</p></div></header>
    <p class="hm-lead">Las mujeres casi no aparecen en las historias clásicas del ocultismo, pero fueron protagonistas. Durante siglos el saber oficial les estuvo cerrado; en el espiritismo, la teosofía y las órdenes mágicas encontraron, a veces por primera vez, autoridad, voz pública y papeles de dirección.</p>
    <div class="hm-b">
      <p>La historiadora Ann Braude mostró que el espiritismo del siglo XIX fue uno de los primeros espacios donde las mujeres hablaban en público, a menudo «en trance», y que muchas médiums apoyaron el sufragio femenino. La Sociedad Teosófica estuvo dirigida durante décadas por mujeres, de Blavatsky a Annie Besant, y la Golden Dawn las admitió en igualdad con los hombres, algo impensable en la masonería de su tiempo.</p>
      ${MUJERES.map(([g, ids]) => { const ps = ids.map(id => IDX.p[id]).filter(Boolean); return ps.length ? `<h3>${esc(g)}</h3><div class="mj-l">${ps.map(p => `<button class="item" data-go="p:${p.id}"><span class="av">${avatar(p)}</span><span class="tx"><b>${esc(p.n)}</b><span>${esc(p.a)} · ${esc(p.rol)}</span></span></button>`).join("")}</div>` : ""; }).join("")}
    </div>
    <div class="hm-f"><button class="btn" data-itm="1">Itinerario: mujeres del esoterismo</button><button class="btn" data-ia="¿Por qué el espiritismo y la teosofía dieron a las mujeres un papel de autoridad que no tenían en otros ámbitos del siglo XIX?">Preguntar a la IA</button></div></div>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-go],[data-itm],[data-ia]"); if (!b) return;
    if (b.dataset.itm){ ITA = "mujeres"; togglePanel("itinerarios", true); return; }
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    const [k, id] = b.dataset.go.split(":"); open(k, id, true);
  };
}

/* ═══════════════ AMÉRICA LATINA ═══════════════ */
const LATAM = [
  ["El espiritismo y la política", "El espiritismo de Allan Kardec llegó a América Latina a mediados del siglo XIX y se mezcló con el liberalismo, la masonería y los movimientos de independencia y de reforma. En México, Francisco I. Madero, que inició la Revolución en 1910, era un espiritista convencido; en Nicaragua, Augusto C. Sandino abrazó una escuela espiritista de inspiración vasca. En Brasil, el kardecismo es hoy un movimiento de millones de personas, con Chico Xavier como gran figura.", ["madero", "sandino", "chicoxavier", "kardec"]],
  ["Religiones afroamericanas", "En el Caribe y Brasil, las religiones de los esclavos africanos sobrevivieron mezclándose con el catolicismo, las tradiciones indígenas y el espiritismo: el candomblé, la santería o el vodú. La umbanda, nacida en Río de Janeiro a comienzos del siglo XX, es una síntesis explícita de espiritismo kardecista, religiones africanas y figuras indígenas. Son religiones vivas con sus propias teologías, no «ocultismo», aunque dialogaron con él.", ["zelio"]],
  ["Teosofía y literatura", "La teosofía tuvo un enorme eco entre los escritores modernistas: Rubén Darío, Leopoldo Lugones, Amado Nervo o la joven Gabriela Mistral se acercaron a ella. Más tarde, Borges convirtió la cábala, la gnosis y Swedenborg en materia de sus cuentos, y Xul Solar inventó idiomas y un sistema astrológico propio.", ["dario", "lugones", "mistral", "borges", "xulsolar"]],
  ["Curanderismo", "En México, la tradición de los curanderos combina saberes indígenas y catolicismo popular. La más famosa en los ambientes intelectuales fue Pachita (Bárbara Guerrero), que hacía «operaciones» en trance; la estudiaron el neurofisiólogo Jacobo Grinberg y Alejandro Jodorowsky, que la consideró una maestra de la psicomagia.", ["grinberg", "jodorowsky"]],
  ["Nuevas órdenes y movimientos", "En el siglo XX nacieron en América Latina movimientos esotéricos propios, como el Movimiento Gnóstico Cristiano Universal del colombiano Samael Aun Weor, extendido por todo el continente, y se difundieron con fuerza la Rosacruz, la masonería y la Gran Fraternidad Universal.", ["samael"]],
  ["Arte y surrealismo", "México fue refugio de surrealistas europeas fascinadas por la alquimia y la magia, como Leonora Carrington y Remedios Varo; Jodorowsky llevó al cine el tarot y la alquimia, y en Brasil Paulo Coelho y Raul Seixas popularizaron la magia de Crowley y la búsqueda espiritual.", ["carrington", "varo", "jodorowsky", "coelho", "seixas"]]
];
function renderLatam(){
  $("#panelB").innerHTML = `<div class="hm">
    <header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><path d="M20 5c6 1 11 6 12 12 0 5-4 6-5 10-1 3 2 5 1 9-1 3-4 5-6 7 0-4-1-8-3-11s-5-6-5-10 3-6 5-9 0-6 1-8z"/></svg>
      <div><h2>Esoterismo en América Latina</h2><p>Espiritismo, teosofía, religiones afroamericanas, curanderismo y arte</p></div></header>
    <p class="hm-lead">América Latina no fue solo receptora del esoterismo europeo: lo mezcló con tradiciones indígenas y africanas, lo puso al servicio de la política y lo convirtió en literatura.</p>
    <div class="hm-b">${LATAM.map(([t, txt, ids]) => `<h3>${esc(t)}</h3><p>${esc(txt)}</p><p class="fl-fig">${ids.filter(id => IDX.p[id]).map(id => `<button class="cl" data-go="p:${id}">${esc(IDX.p[id].n)}</button>`).join("")}</p>`).join("")}</div>
    <div class="hm-f"><button class="btn" data-itl="1">Itinerario: América Latina</button><button class="btn" data-go="l:elqui">El valle de Elqui</button><button class="btn" data-ia="¿Cómo influyó el espiritismo en la política latinoamericana, de Madero a Sandino?">Preguntar a la IA</button></div></div>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-go],[data-itl],[data-ia]"); if (!b) return;
    if (b.dataset.itl){ ITA = "latam"; togglePanel("itinerarios", true); return; }
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    const [k, id] = b.dataset.go.split(":"); open(k, id, true);
  };
  if (typeof glLink === "function") glLink($("#panelB .hm-b"));
}

/* ═══════════════ DIÁLOGOS CON ORIENTE ═══════════════ */
const ORIENTE = [
  ["Alquimia china", "En China, la alquimia buscaba sobre todo la inmortalidad. La «alquimia exterior» preparaba elixires con cinabrio y otros compuestos de mercurio, que envenenaron a varios emperadores de la dinastía Tang; la «alquimia interior» trasladó el proceso al cuerpo, mediante la respiración y la meditación. En 1929, Richard Wilhelm y Jung publicaron El secreto de la flor de oro, un texto de alquimia interior que Jung comparó con la alquimia europea.", ["jung"], "sec:iching", "El I Ching"],
  ["India: karma, chakras y yoga", "La teosofía introdujo en Occidente palabras como karma, reencarnación o chakra, aunque reinterpretadas: el karma teosófico se parece más a una ley de evolución espiritual que a la doctrina hindú o budista. Los chakras que se popularizaron proceden en buena parte del libro de C. W. Leadbeater (1927) y de la traducción de textos tántricos de John Woodroffe, The Serpent Power (1919). En 1893, el monje Vivekananda presentó el vedanta en el Parlamento de las Religiones de Chicago.", ["blavatsky", "besant", "krishnamurti"], "l:adyar", "Adyar, sede de la Sociedad Teosófica"],
  ["Budismo", "Henry Olcott publicó en 1881 un Catecismo budista que todavía se usa en Sri Lanka y contribuyó al renacimiento budista frente a los misioneros. Alexandra David-Néel dio a conocer el budismo tibetano, y los Roerich buscaron en el Himalaya la mítica Shambhala.", ["olcott", "davidneel", "roerich", "hroerich"], "", ""],
  ["Islam y sufismo", "Gran parte del esoterismo occidental llegó a través del islam: la astrología de Abu Ma'shar, la alquimia atribuida a Jabir, el Picatrix y la propia Tabla de Esmeralda. En el siglo XX, René Guénon se convirtió al islam sufí y murió en El Cairo en 1951, y Gurdjieff afirmó haber aprendido de maestros sufíes de Asia central.", ["abumashar", "jabir", "guenon", "gurdjieff"], "lec:esmeralda", "La Tabla de Esmeralda"],
  ["Un Oriente imaginado", "El orientalismo esotérico construyó a menudo un Oriente idealizado, depositario de una sabiduría perdida, que tenía poco que ver con las tradiciones reales. En 1978, Edward Said criticó esa mirada como una forma de dominio cultural. Hoy los historiadores estudian estos intercambios como un diálogo de doble dirección: también los reformadores hindúes y budistas usaron la teosofía para defender sus tradiciones frente al colonialismo.", [], "sec:porque", "¿Por qué estos saberes?"]
];
function renderOriente(){
  $("#panelB").innerHTML = `<div class="hm">
    <header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><circle cx="24" cy="24" r="17"/><path d="M24 7a8.5 8.5 0 0 1 0 17 8.5 8.5 0 0 0 0 17"/><circle cx="24" cy="15.5" r="2"/><circle cx="24" cy="32.5" r="2"/></svg>
      <div><h2>Diálogos con Oriente</h2><p>Qué tomó el esoterismo occidental de China, la India y el islam, y qué imaginó</p></div></header>
    <p class="hm-lead">El esoterismo occidental nunca estuvo aislado. Recibió del islam buena parte de su astrología y su alquimia, y desde el siglo XIX buscó en la India, el Tíbet y China una sabiduría que creía perdida en Europa.</p>
    <div class="hm-b">${ORIENTE.map(([t, txt, ids, go, lab]) => `<h3>${esc(t)}</h3><p>${esc(txt)}</p><p class="fl-fig">${ids.filter(id => IDX.p[id]).map(id => `<button class="cl" data-go="p:${id}">${esc(IDX.p[id].n)}</button>`).join("")}${go ? `<button class="cl" data-go="${go}">${esc(lab)}</button>` : ""}</p>`).join("")}</div>
    <div class="hm-f"><button class="btn" data-ia="¿Qué diferencia hay entre el karma en el hinduismo y el karma tal como lo reinterpretó la teosofía?">Preguntar a la IA</button></div></div>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-go],[data-ia]"); if (!b) return;
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    const [k, id] = b.dataset.go.split(":");
    if (k === "sec") togglePanel(id, true); else if (k === "lec"){ LEC = id; togglePanel("lecturas", true); } else open(k, id, true);
  };
  if (typeof glLink === "function") glLink($("#panelB .hm-b"));
}

/* ═══════════════ MÁS TEXTOS ORIGINALES ═══════════════ */
LECT.push(
  {id:"fama", x:"fama", p:"andreae", n:"La Fraternidad de la Rosa Cruz (Fama Fraternitatis)", au:"Anónimo, círculo de Tubinga (Johann Valentin Andreae y sus amigos)", f:"Alemán, Kassel, 1614", src:"Traducción de ARCANUM a partir del alemán y de la versión inglesa de Thomas Vaughan (1652).",
    par:["Puesto que el único, sabio y misericordioso Dios ha derramado en estos últimos tiempos tan rica y abundantemente su misericordia y su bondad sobre el género humano, de modo que llegamos cada vez más al perfecto conocimiento de su Hijo Jesucristo y de la Naturaleza, con razón podemos alegrarnos del tiempo feliz en que vivimos: no solo se nos ha descubierto la mitad del mundo hasta ahora desconocida y oculta, sino que se nos han revelado muchas obras y criaturas maravillosas de la Naturaleza, nunca vistas antes.",
      "En este propósito trabajó larga y diligentemente el muy piadoso e iluminado padre, nuestro hermano C. R., alemán, cabeza y origen de nuestra fraternidad. Por su pobreza, aunque descendía de padres nobles, fue puesto a los cinco años en un convento, donde aprendió razonablemente el griego y el latín.",
      "Siendo todavía un muchacho, se unió a un hermano, P. A. L., que había decidido peregrinar al Santo Sepulcro. Aunque este hermano murió en Chipre, nuestro hermano C. R. no regresó: siguió hasta Damcar, en Arabia.",
      "Allí los sabios lo recibieron no como a un extraño, sino como a alguien a quien esperaban desde hacía mucho tiempo; lo llamaron por su nombre y le mostraron otros secretos, de lo que él no pudo sino maravillarse. Aprendió mejor la lengua árabe, de modo que al año siguiente tradujo al latín el libro M, que se llevó consigo."],
    notas:{0:[["La alusión a «la mitad del mundo» descubierta remite a América: los manifiestos anuncian una reforma universal del saber en la era de los descubrimientos.", ""]], 1:[["Christian Rosenkreutz es casi con seguridad un personaje de ficción. Andreae calificó después Las bodas químicas de «juego» (ludibrium).", "x:bodas"]], 3:[["El viaje a Oriente en busca de una sabiduría perdida es el modelo de muchos relatos iniciáticos posteriores, de Blavatsky a Gurdjieff.", "sec:oriente"]]}},
  {id:"correspondencias", x:"cielo", p:"swedenborg", n:"Las correspondencias (Del cielo y del infierno)", au:"Emanuel Swedenborg", f:"Latín, Londres, 1758", src:"Traducción de ARCANUM a partir del latín, §§ 87–89.",
    par:["Hoy se ignora por completo qué es la correspondencia. Las razones son muchas; la principal es que el ser humano se ha apartado del cielo por el amor de sí mismo y del mundo.",
      "Todo el mundo natural corresponde al mundo espiritual, y no solo en general, sino también en cada detalle. Por eso, todo lo que en el mundo natural procede del espiritual se dice que está en correspondencia con él.",
      "Hay que saber que el mundo natural existe y subsiste a partir del mundo espiritual, como un efecto a partir de su causa eficiente."],
    notas:{1:[["Esta doctrina inspiró a Baudelaire el soneto «Correspondencias» y, por esa vía, el simbolismo literario.", "p:baudelaire"]], 2:[["Kant ridiculizó las visiones de Swedenborg en Sueños de un visionario (1766).", "p:kant"]]}},
  {id:"veinticuatro", x:null, p:"hermes", n:"El libro de los veinticuatro filósofos", au:"Anónimo, atribuido a Hermes Trismegisto", f:"Latín, s. XII", src:"Traducción de ARCANUM a partir del texto latino (Liber viginti quattuor philosophorum). Se recogen algunas de sus veinticuatro definiciones de Dios.",
    par:["Veinticuatro filósofos se reunieron y se preguntaron qué es Dios. Cada uno dio su definición.",
      "Dios es una mónada que engendra una mónada y refleja en sí un único ardor.",
      "Dios es una esfera infinita cuyo centro está en todas partes y cuya circunferencia no está en ninguna.",
      "Dios está entero en cualquier parte de sí mismo.",
      "Dios es principio sin principio, proceso sin variación, fin sin fin."],
    notas:{1:[["La mónada que engendra una mónada se leyó como una imagen de la Trinidad.", ""]], 2:[["La definición más célebre: la retomaron Alano de Lille, Nicolás de Cusa, Giordano Bruno y Pascal, y Borges le dedicó el ensayo «La esfera de Pascal».", "p:cusa"]]}},
  {id:"kardec", x:"espiritus", p:"kardec", n:"El libro de los espíritus", au:"Allan Kardec", f:"Francés, París, 1857", src:"Traducción de ARCANUM a partir del francés: preguntas 1, 4 y 134, y el lema de El Evangelio según el espiritismo (1864).",
    par:["¿Qué es Dios? —Dios es la inteligencia suprema, causa primera de todas las cosas.",
      "¿Dónde puede encontrarse la prueba de la existencia de Dios? —En un axioma que aplicáis a vuestras ciencias: no hay efecto sin causa.",
      "¿Qué es el alma? —Un espíritu encarnado.",
      "Fuera de la caridad no hay salvación."],
    notas:{0:[["El libro tiene forma de catecismo: Kardec formuló las preguntas y atribuyó las respuestas a los espíritus, obtenidas en sesiones con varias médiums.", ""]], 3:[["Este lema resume el carácter moral y caritativo del espiritismo kardeciano, muy vivo en Brasil.", "p:chicoxavier"]]}}
);

/* ═══════════════ INTEGRACIÓN ═══════════════ */
const NUEVAS5 = [["mujeres", "MUJERES DEL ESOTERISMO"], ["latam", "ESOTERISMO EN AMÉRICA LATINA"], ["oriente", "DIÁLOGOS CON ORIENTE"]];
Object.assign(EN, {"MUJERES DEL ESOTERISMO":"WOMEN OF ESOTERICISM", "ESOTERISMO EN AMÉRICA LATINA":"ESOTERICISM IN LATIN AMERICA", "DIÁLOGOS CON ORIENTE":"DIALOGUES WITH THE EAST"});
SECC.push(...NUEVAS5.map(([id, t]) => [id, PREF.lang === "en" && EN[t] ? EN[t] : t]));
Object.assign(DESC, {mujeres:"Médiums, teósofas, magas, alquimistas y artistas: el papel de las mujeres", latam:"Espiritismo y política, umbanda, curanderismo, teosofía y literatura",
  oriente:"China, la India, el budismo y el islam en el esoterismo occidental"});
Object.assign(ICON, {
  mujeres:'<circle cx="12" cy="9" r="5.5"/><path d="M12 14.5V22M8.5 18.5h7"/>',
  latam:'<path d="M10 2.5c3.5.5 6 3 6.5 6 0 2.5-2 3-2.5 5-.5 1.5 1 2.5.5 4.5-.5 1.5-2 2.5-3 3.5 0-2-.5-4-1.5-5.5S7 13 7 11s1.5-3 2.5-4.5 0-3 .5-4z"/>',
  oriente:'<circle cx="12" cy="12" r="9"/><path d="M12 3a4.5 4.5 0 0 1 0 9 4.5 4.5 0 0 0 0 9"/><circle cx="12" cy="7.5" r="1"/><circle cx="12" cy="16.5" r="1"/>'});
Object.assign(RENDER, {mujeres:renderMujeres, latam:renderLatam, oriente:renderOriente});
["mujeres", "latam", "oriente"].forEach(id => ANCHO.add(id));
(() => { const g = GRUPOS.find(g => g[1].includes("figuras")); if (g) g[1].splice(2, 0, "mujeres", "latam", "oriente"); })();
ITIN.push(
  ["mujeres", "Mujeres del esoterismo", "De María la Judía a Starhawk", [["Mujeres del esoterismo", "sec:mujeres"], ["María la Judía, la primera alquimista", "p:mariajudia"], ["Hipatia de Alejandría", "p:hipatia"], ["Las hermanas Fox y el nacimiento del espiritismo", "p:fox"], ["Helena Blavatsky", "p:blavatsky"], ["Moina Mathers y la Golden Dawn", "p:moina"], ["Pamela Colman Smith y el tarot", "p:smith"], ["Hilma af Klint", "p:afklint"], ["Leonora Carrington", "p:carrington"], ["Doreen Valiente y Starhawk", "p:starhawk"]]],
  ["latam", "Esoterismo en América Latina", "Espiritismo, teosofía, umbanda y literatura", [["Esoterismo en América Latina", "sec:latam"], ["Lee El libro de los espíritus", "lec:kardec"], ["Francisco I. Madero", "p:madero"], ["Augusto C. Sandino", "p:sandino"], ["Chico Xavier", "p:chicoxavier"], ["Leopoldo Lugones", "p:lugones"], ["Borges y la cábala", "p:borges"], ["Xul Solar", "p:xulsolar"], ["Jodorowsky y la psicomagia", "sec:psicomagia"]]]
);
SUGER.push("¿Qué papel tuvieron las mujeres en el espiritismo y la teosofía?");
