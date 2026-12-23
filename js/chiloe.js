/* ARCANUM · crónica «Chiloé, 1880», ilustraciones y sonido ambiente de las crónicas.
   Se carga después de ilustra.js. Las escenas siguen el formato de CRON (aprender.js), con tres campos más:
   il = ilustración (IL), amb = ambiente sonoro (AMB) y, en la crónica, src = referencias de data/fuentes.json. */
"use strict";

CRON.chiloe = {n:"Chiloé, 1880: el proceso a los brujos", sub:"Toma declaración a la Recta Provincia y dicta tu propia sentencia", ini:"a",
  fin:"Has seguido el proceso desde las detenciones hasta la absolución. El escribiente es un personaje inventado; los acusados, las declaraciones y las sentencias no lo son.",
  src:["ferrer1904", "catepillan2019", "rojas2002", "valenzuela2014", "hernandez2015", "dash2013"],
  esc:{
    a:{il:"costa", amb:"lluvia", fly:"ancud", go:["l:ancud"],
      t:"Ancud, abril de 1880. Llueve sobre los techos de alerce. Eres escribiente del juzgado, y hace semanas que no paran de llegar presos: campesinos, pescadores, curanderas, ancianos. El intendente Luis Martiniano Rodríguez ha ordenado detener a todo el que tenga fama de brujo. Sobre tu mesa hay un expediente que no deja de crecer.",
      ch:[["Preguntar de qué se les puede acusar", "a2"], ["Mojar la pluma y llamar al primer declarante", "b"]],
      dato:"El decreto del 7 de abril de 1880 mandó arrestar a «machis, brujos o hechiceros». Las primeras órdenes eran de febrero y marzo. Hubo al menos 54 detenidos. Tú, el escribiente, eres la única invención de esta escena."},
    a2:{il:"tribunal", amb:"sala", go:[],
      t:"Buscas la palabra «brujería» en el Código Penal. No está. El código, de 1874, ya no la reconoce como delito. Si el juez quiere condenar a estos hombres y mujeres, tendrá que ser por otra cosa: por envenenar a alguien o por formar una asociación ilícita.",
      ch:[["Llamar al primer declarante", "b"]],
      dato:"Esto distingue el caso de Chiloé de las cazas de brujas europeas: no se juzgó un pacto con el diablo ni una herejía, sino delitos comunes, con leyes modernas."},
    b:{il:"tribunal", amb:"sala", go:["p:conuecar", "l:tenaun"],
      t:"Entra Mateo Coñuecar, un campesino de unos setenta años. Habla despacio y tú escribes. Cuenta que su hermano lo llevó ante un hombre llamado Juan Quinchepane, porque hacía falta gente para el consejo. Le hicieron la señal de la cruz y juró guardar los secretos y cumplir las sentencias. Faltar al juramento se pagaba con la vida.",
      ch:[["Preguntarle de dónde viene la hermandad", "c"], ["Preguntarle dónde se reunían", "d"]],
      dato:"Conocemos estas palabras porque Román Espech copió partes del expediente para el historiador Benjamín Vicuña Mackenna. La copia se conserva en Santiago. Es un resumen redactado por funcionarios, no la voz directa de los acusados."},
    c:{il:"barco", amb:"mar", go:["p:moraleda"],
      t:"«Es tradición», dice Coñuecar, que un español llamado Moraleda llegó en su barco y presumió de hechicero. Una mujer de Quetalco, la Chillpila, aceptó el desafío: dejó la nave en seco y luego la devolvió al agua. Vencido, Moraleda le regaló un libro de hechicería. Ella lo llevó a Quicaví para que otros aprendieran.",
      ch:[["Preguntarle por la casa de Quicaví", "d"], ["Preguntarle quién manda hoy", "e"]],
      dato:"José de Moraleda existió: fue un piloto y cartógrafo de la Armada española que levantó mapas de Chiloé entre 1786 y 1790. El duelo es leyenda. El propio declarante creía que ya había brujos antes de su llegada."},
    d:{il:"cueva", amb:"cueva", fly:"quicavi", go:["l:quicavi", "t:cuevaquicavi"],
      t:"Quicaví. En una quebrada, dice, hay una casa bajo tierra. La puerta está cubierta de césped y se abre con llave. Dentro, un cuarto enmaderado, una mesa, sillas, bancos, papeles, tinta y velas. Te detienes con la pluma en el aire: lo que describe se parece menos a una cueva de monstruos que a una oficina.",
      ch:[["Preguntarle quién cuidaba la entrada", "d2"], ["Pasar a cómo se gobernaban", "e"]],
      dato:"En la primavera de 1880 se buscó la cueva durante una semana y no apareció. Hoy se enseñan varios lugares con ese nombre, pero ninguno se ha identificado con el del proceso."},
    d2:{il:"guardianes", amb:"cueva", go:["t:cuevaquicavi"],
      t:"Baja la voz. Cuando era rey José Merimañ, le mandaron llevar carne de cabrito a la cueva. Allí vio dos seres: el Ibunche, un hombre desnudo de pelo y barba blancos hasta la cintura, y el Chivato, que se arrastraba cubierto de cerdas. No hacían nada. Solo los ponían junto a la puerta.",
      ch:[["Escribirlo tal como lo dice y seguir", "e"]],
      dato:"El invunche es una figura de la tradición mapuche y chilota, y aparece también en relatos ajenos al proceso. Los historiadores aconsejan cautela: no sabemos bajo qué presiones se declaró, y el diario El Liberal de Ancud habló de torturas."},
    e:{il:"mapa", amb:"viento", fly:"tenaun", go:["l:tenaun", "l:quicavi"],
      t:"Dibujas un mapa al margen, y ya no es el de Chiloé. Quicaví se llama Lima. Achao, Buenos Aires. Tenaún, Santiago. Los Payos, las Españas. Hay reyes, presidentes, diputados, secretarios, reparadores, porteros. La gente del campo les lleva sus pleitos y ellos dictan sentencia. Es otro país, con los nombres cambiados, encima del tuyo.",
      ch:[["Buscar en el archivo si hay antecedentes", "e2"], ["Llamar a la mujer que gobernó", "f"]],
      dato:"Se llamaban la Recta Provincia, la Mayoría o República de la Raza Indígena. Memoria Chilena la describe como un tribunal indígena que imitaba al Estado. El historiador Tomás Catepillan la lee como una organización política, no solo como una sociedad de hechiceros."},
    e2:{il:"tribunal", amb:"sala", go:[],
      t:"En un legajo viejo encuentras un nombre: Cosme Damián Antil. En 1856 lo apresaron en Castro por llamarse «procurador general» de los suyos. En 1864 volvieron a detenerlo por conspirar, y un juez lo mandó a la casa de orates. A un indígena que reclamaba autoridad lo declararon loco. A estos, dieciséis años después, los llaman brujos.",
      ch:[["Llamar a la mujer que gobernó", "f"]],
      dato:"Entre los papeles de los detenidos de 1880 apareció una carta dirigida a Antil en 1866. Es una de las pruebas de que la organización tenía una historia política anterior al proceso."},
    f:{il:"mujer", amb:"viento", fly:"quicavi", go:["p:quinchen"],
      t:"Aurora Quinchén tiene unos cuarenta años. Al morir su marido, José Chodil, ocupó su lugar al frente de Quicaví, hasta que hace un año la apartaron y pusieron a otros, entre ellos a Coñuecar. Le preguntas por el chayanco, la piedra cristalina que sirve para descubrir brujos. Contesta que se parece a la tapa de una botella de vidrio.",
      ch:[["Preguntar por las muertes", "g"]],
      dato:"El proceso revela una lucha interna por el mando. Los acusados se señalaban unos a otros: Pedro Lautaro Ferrer, que publicó las declaraciones, ya advirtió que lo hacían para parecer inocentes o para cobrarse venganzas antiguas."},
    g:{il:"tribunal", amb:"lluvia", go:[],
      t:"Llegan las preguntas difíciles. Coñuecar admite haber ordenado muertes por encargo, pagadas con aguardiente, tela o unas varas de tocuyo. Las víctimas morían a los pocos días. ¿Veneno? ¿Enfermedad? ¿Miedo? No hay autopsias ni un arma sobre la mesa: solo confesiones. El juez Beytía cierra el expediente y, antes de firmar, te pregunta qué harías tú.",
      ch:[["Condenarlos: una sociedad así no puede existir", "h1"], ["Absolverlos: no hay pruebas suficientes", "h2"]],
      dato:"La fiscalía describió la Recta Provincia como una asociación secreta, formada sobre todo por indígenas, que castigaba con la muerte y usaba venenos. En una isla casi sin médicos, muchas muertes sin explicación se atribuían a un «mal tirado»."},
    h1:{il:"sentencia", amb:"sala", go:["p:conuecar", "p:quinchen"],
      t:"El juez piensa como tú. El 2 de marzo de 1881 condena a nueve personas a tres años, solo por asociación ilícita. El menor, Juan Esteban Carimonei, tiene 26 años. El mayor, Santiago Rain, 98. Coñuecar y Aurora Quinchén están en la lista. Por homicidio, en esta sentencia, no hay ninguna condena.",
      ch:[["Enviar la causa a la Corte de Concepción", "i"]],
      dato:"Seguimos aquí el estudio de Tomás Catepillan (2019). Otros relatos dan cifras distintas, como penas de quince años por homicidio para dos acusados, así que conviene leerlas con prudencia."},
    h2:{il:"sentencia", amb:"sala", go:["p:conuecar", "p:quinchen"],
      t:"El juez niega con la cabeza. El 2 de marzo de 1881 condena a nueve personas a tres años, solo por asociación ilícita: el menor tiene 26 años y el mayor, 98. Coñuecar y Aurora Quinchén están en la lista. Copias la sentencia en limpio, pero no has perdido del todo: queda la apelación.",
      ch:[["Enviar la causa a la Corte de Concepción", "i"]],
      dato:"Seguimos aquí el estudio de Tomás Catepillan (2019). Otros relatos dan cifras distintas, como penas de quince años por homicidio para dos acusados, así que conviene leerlas con prudencia."},
    i:{il:"alba", amb:"mar", go:["l:ancud"],
      t:"Meses después llega la respuesta desde Concepción. La Corte de Apelaciones revoca la sentencia y absuelve a todos. A su juicio, la organización no atentaba contra el orden social, las personas ni las propiedades. Lees la última línea dos veces, y vas a la cárcel a decirles que pueden volver a casa.",
      ch:[["Volver a Quicaví, años más tarde", "j"]],
      dato:"El fallo se publicó en la Gaceta de los Tribunales en junio de 1881. La visita a la cárcel es parte de la ficción."},
    j:{il:"costa", amb:"mar", fly:"quicavi", go:["l:quicavi", "t:cuevaquicavi", "p:moraleda"],
      t:"La Recta Provincia no vuelve a reunirse. Queda otra cosa: la luz que alguien vio de noche en la quebrada, el barco que navega bajo el agua, la puerta que nadie encuentra. El Estado ganó el archipiélago, pero perdió el relato. De aquella república con sus reyes y secretarios, la memoria guardó sobre todo a los brujos.",
      ch:[["Terminar la crónica", "fin"]],
      dato:"Tras el proceso, la organización se desarticuló y cayó poco a poco en el olvido, mientras la tradición oral multiplicaba las leyendas. Esas historias siguen vivas en Chiloé."}
  },
  pregs:[["¿Por qué delito se condenó a los acusados en primera instancia?", "Asociación ilícita", ["Brujería", "Pacto con el diablo", "Rebelión armada"]],
    ["¿Qué resolvió la Corte de Apelaciones de Concepción?", "Absolvió a todos", ["Duplicó las penas", "Ordenó repetir el juicio", "Los desterró de la isla"]],
    ["¿Quién fue en realidad José de Moraleda?", "Un cartógrafo de la Armada española", ["Un inquisidor de Lima", "Un corsario inglés", "Un intendente de Ancud"]],
    ["¿Qué lugar llamaban «Santiago» en la Recta Provincia?", "Tenaún", ["Ancud", "Achao", "Castro"]]]
};

/* ═══════════════ ILUSTRACIONES ═══════════════ */
// dibujos propios, por capas; la niebla y el agua se mueven solo si la persona no ha pedido reducir el movimiento
const ilCerro = (y, c, s) => `<path fill="${c}" d="M0 ${y} C40 ${y - 22 * s} 78 ${y - 6 * s} 118 ${y - 26 * s} S196 ${y - 8 * s} 240 ${y - 30 * s} S332 ${y - 4 * s} 400 ${y - 22 * s} V200 H0Z"/>`;
const ilAgua = (y, c = "#c9a55a") => `<g class="il-agua" stroke="${c}" stroke-width=".8" stroke-linecap="round" opacity=".5">${[[30, 0, 46], [112, 7, 30], [190, 3, 60], [300, 9, 40], [64, 17, 34], [236, 19, 52], [340, 22, 30], [142, 27, 44]].map(([x, d, w]) => `<path d="M${x} ${y + d}h${w}"/>`).join("")}</g>`;
const ilNiebla = y => `<g class="il-niebla" fill="#b9b4c6" opacity=".1"><ellipse cx="90" cy="${y}" rx="120" ry="9"/><ellipse cx="290" cy="${y + 12}" rx="150" ry="8"/></g>`;
const ilCasa = (x, y, s, luz) => `<g transform="translate(${x} ${y}) scale(${s})"><path stroke="#0a0810" stroke-width="2" d="M4 22v20M14 22v20M26 22v20M36 22v20"/><path fill="#17121d" d="M0 6h40v17H0z"/><path fill="#0e0b13" d="M-3 7 20-9 43 7z"/>${luz ? '<path fill="#f0b95a" d="M8 11h7v7H8zM25 11h7v7h-7z"/><path fill="#f0b95a" opacity=".12" d="M2 6h36v18H2z"/>' : '<path fill="#262030" d="M8 11h7v7H8zM25 11h7v7h-7z"/>'}</g>`;
const ilMano = (x, y, c) => `<g fill="${c}"><circle cx="${x}" cy="${y}" r="8.5"/><path d="M${x - 17} ${y + 44}c0-24 7-33 17-33s17 9 17 33z"/></g>`;
const IL = {
  costa:["Palafitos bajo la luna en la costa de Chiloé", `<rect width="400" height="200" fill="#0f1220"/><circle cx="306" cy="46" r="17" fill="#e9dcb8"/><circle cx="306" cy="46" r="34" fill="#e9dcb8" opacity=".07"/>${ilCerro(112, "#161a2b", 1)}${ilCerro(130, "#10131f", .7)}<path fill="#0b0e18" d="M0 142h400v58H0z"/>${ilNiebla(126)}${ilCasa(34, 112, 1, 1)}${ilCasa(88, 116, .9, 0)}${ilCasa(136, 114, 1, 1)}${ilCasa(192, 119, .8, 0)}<path fill="#07080e" d="M262 160c14 9 44 9 58 0l-5 12h-48z"/><path stroke="#07080e" stroke-width="2" d="M291 160v-26"/>${ilAgua(158)}<path stroke="#e9dcb8" stroke-width="1" opacity=".5" d="M292 150h28M298 180h18M296 190h26"/>`],
  barco:["Un barco español varado con la marea baja, frente a una mujer en la orilla", `<rect width="400" height="200" fill="#141021"/><circle cx="84" cy="52" r="22" fill="#d9a24e" opacity=".9"/><circle cx="84" cy="52" r="44" fill="#d9a24e" opacity=".08"/>${ilCerro(118, "#1d1830", .9)}<path fill="#0e0b16" d="M0 138h400v62H0z"/><g transform="rotate(-11 236 130)"><path fill="#2b1c14" d="M168 118h136l-16 30H188z"/><path stroke="#c9a55a" stroke-width="1" d="M172 124h128"/><g stroke="#2b1c14" stroke-width="3"><path d="M204 118V42M240 118V28M276 118V50"/></g><g fill="#cbbd9c" opacity=".85"><path d="M190 54h28l-3 24h-22zM224 40h32l-3 28h-26zM264 60h24l-3 20h-18z"/><path d="M188 84h32l-3 22h-26zM222 74h36l-3 30h-30z"/></g></g><path fill="#241b14" d="M150 154c40-10 130-10 178 2l72 8v36H0v-30z"/>${ilNiebla(132)}<g fill="#08060c">${ilMano(94, 132, "#08060c")}<path d="m104 146 26-14 2 4-24 18z"/></g>`],
  cueva:["Una puerta cubierta de césped en una quebrada, con luz de velas dentro", `<rect width="400" height="200" fill="#0b0e12"/><path fill="#14201a" d="M0 30c60 20 90-10 140 14s70 10 120-6 90 12 140-8v170H0z"/><path fill="#0f1814" d="M0 70c50 14 84 6 122 26 24 14 20 60 30 104H0zM400 62c-52 18-84 8-120 34-26 18-22 62-30 104h150z"/><path fill="#120c08" d="M150 200v-62c0-34 22-52 50-52s50 18 50 52v62z"/><path fill="#d98f35" opacity=".22" d="M162 200v-58c0-28 18-42 38-42s38 14 38 42v58z"/><path fill="#f0b95a" opacity=".3" d="M178 200v-46c0-20 10-30 22-30s22 10 22 30v46z"/><g fill="#1c130c"><path d="M176 164h48v5h-48zM181 169h4v22h-4zM215 169h4v22h-4z"/></g><g class="il-luz"><path fill="#ffe2a0" d="M192 150c-4 5-1 9 1 9s5-4-1-9zM208 148c-4 5-1 9 1 9s5-4-1-9z"/></g><path fill="#e6d6ac" d="M191 159h4v6h-4zM207 157h4v8h-4z"/><g stroke="#2c4a35" stroke-width="2" stroke-linecap="round"><path d="M146 92c-4-8-10-10-14-9M158 82c-2-9-7-13-12-14M174 77c0-9-3-14-7-17M200 74c0-8 0-13-2-18M224 77c1-9 5-14 9-16M242 83c3-8 8-11 14-12M254 94c4-7 10-9 15-8"/></g>`],
  guardianes:["Dos siluetas inmóviles junto a la entrada de una cueva", `<rect width="400" height="200" fill="#0c0808"/><path fill="#d98f35" opacity=".13" d="M80 200 150 40h100l70 160z"/><path fill="#f0b95a" opacity=".12" d="M130 200 172 70h56l42 130z"/><path fill="#050305" d="M0 0h400v24C330 40 300 18 262 44c-20 14-40 6-62 8s-42 8-62-6C100 20 70 40 0 28zM0 20c30 40 44 100 40 180H0zM400 20c-30 40-46 100-42 180h42z"/><g fill="#08050a"><circle cx="142" cy="98" r="12"/><path d="M122 200c-2-50 2-88 20-88s22 38 20 88z"/></g><path fill="#cfc8bb" opacity=".75" d="M131 96c0-14 22-14 22 0 3 20 1 36-4 50-3 8-11 8-14 0-5-14-7-30-4-50z"/><ellipse cx="142" cy="98" rx="6.5" ry="8" fill="#1a1012"/><g fill="#08050a"><path d="M222 186c4-30 26-42 54-36 18 4 26 18 26 36l4 14h-90z"/><circle cx="224" cy="168" r="13"/><path d="m216 158-7-12 12 6zM230 156l5-13 3 14z"/></g><g stroke="#3a2a22" stroke-width="1.6" stroke-linecap="round"><path d="m240 160-3-9M250 155l-2-10M260 152v-10M270 151l2-10M280 154l4-9M290 160l6-8M296 169l8-5"/></g>`],
  tribunal:["Una mesa de juzgado con un expediente, un tintero y una lámpara", `<rect width="400" height="200" fill="#120e14"/><path fill="#1b151c" d="M236 18h104v92H236z"/><path fill="#1a2233" d="M243 25h43v78h-43zM291 25h43v78h-43z"/><g stroke="#8fa3c4" stroke-width=".8" opacity=".5"><path d="m250 32-4 14M266 30l-5 18M280 44l-4 15M256 62l-4 15M272 72l-5 18M299 34l-4 14M315 42l-5 18M328 30l-3 12M304 72l-4 14M322 78l-5 16"/></g><circle cx="116" cy="88" r="70" fill="#f0b95a" opacity=".08"/><circle cx="116" cy="88" r="36" fill="#f0b95a" opacity=".12"/><path fill="#c98a35" d="M100 76h32l8 22H92z"/><path fill="#6b4a22" d="M112 98h8v34h-8zM102 130h28v6h-28z"/><path fill="#33221a" d="M0 136h400v10H0z"/><path fill="#20150f" d="M0 146h400v54H0z"/><path fill="#d8c8a0" d="m170 134 62-12 26 10-60 13z"/><path fill="#efe2c0" d="m172 129 60-12 24 10-58 12z"/><g stroke="#7a6544" stroke-width=".9"><path d="m186 129 42-8M192 131l42-8M198 134l40-8"/></g><path fill="#0c0910" d="M276 122h18v14h-18z"/><path fill="none" stroke="#d8d2c4" stroke-width="2" d="M286 124c4-24 14-40 30-50"/><path fill="#d8d2c4" opacity=".8" d="M296 98c4-16 12-26 24-30-2 14-10 24-24 30z"/>`],
  sentencia:["Nueve siluetas de pie ante el estrado del juez", `<rect width="400" height="200" fill="#17131a"/><path fill="#221c24" d="M150 0h100v70H150z"/><path fill="#8fa3c4" opacity=".28" d="M156 0h41v64h-41zM203 0h41v64h-41z"/><path fill="#8fa3c4" opacity=".07" d="M156 64h88l70 136H86z"/><path fill="#33221a" d="M128 78h144v8H128z"/><path fill="#241812" d="M134 86h132v36H134z"/><g fill="#0a070c"><circle cx="200" cy="54" r="8"/><path d="M182 78c0-14 6-18 18-18s18 4 18 18z"/></g><path fill="#efe2c0" d="M212 73h18v5h-18z"/><path fill="#0f0b10" d="M0 176h400v24H0z"/><g fill="#060408">${[[28, 116, 1], [70, 110, 1], [110, 122, 1], [154, 114, 1], [198, 124, 1], [242, 112, 1], [286, 120, 1], [328, 110, 1], [370, 118, 1]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9.5"/><path d="M${x - 20} 200c0-${58 - (y - 110)} 6-${74 - (y - 110)} 20-${74 - (y - 110)}s20 16 20 ${74 - (y - 110)}z"/>`).join("")}</g>`],
  mapa:["El archipiélago rebautizado: Santiago, Lima, Buenos Aires y las Españas", `<rect width="400" height="200" fill="#d9c79c"/><path fill="#c4ae7e" opacity=".5" d="M0 0h400v12H0zM0 188h400v12H0zM0 0h12v200H0zM388 0h12v200h-12z"/><path fill="#b79f6b" stroke="#6b5230" stroke-width="1.4" d="M96 20c26-6 54 0 66 14 8 12-4 20 4 32 10 12 22 16 18 32-4 12-18 12-14 26 4 16 14 24 4 42-8 14-34 20-54 14-16-6-14-22-20-38-8-20-20-34-20-58 0-28-8-58 16-64z"/><g fill="#b79f6b" stroke="#6b5230" stroke-width="1.1"><path d="M206 92c10-6 24-2 24 6s-14 12-22 8-8-10-2-14zM214 122c12-4 30 2 28 12s-22 10-30 4-8-12 2-16zM250 108c6-4 14 0 12 6s-12 6-14 2 0-6 2-8z"/><path d="M322 14c-10 24 8 36 0 58s-16 30-6 54 0 40 8 62h64V14z"/></g><g stroke="#8b7247" stroke-width=".7" opacity=".7"><path d="M270 40h22M276 48h14M262 160h26M270 168h12M30 80h18M26 90h22M34 150h20"/></g><g fill="#7c1f16"><circle cx="177" cy="82" r="3.4"/><circle cx="174" cy="70" r="3.4"/><circle cx="222" cy="130" r="3.4"/><circle cx="160" cy="160" r="3.4"/></g><g font-family="Cormorant Garamond,Georgia,serif" font-weight="600" font-size="15" fill="#3a2614"><text x="184" y="66">Lima</text><text x="186" y="86">Santiago</text><text x="232" y="152">Buenos Aires</text><text x="176" y="176">las Españas</text></g>`],
  mujer:["Una mujer de espaldas ante una casa con humo, en la costa", `<rect width="400" height="200" fill="#191624"/><path fill="#2a2234" d="M0 60c80-14 130 10 200-4s140-8 200 4v60H0z" opacity=".6"/>${ilCerro(126, "#15121d", .9)}<path fill="#0d0b12" d="M0 146c90-14 300-10 400 0v54H0z"/><g transform="translate(60 96) scale(1.5)"><path fill="#1f1820" d="M0 6h40v28H0z"/><path fill="#120e14" d="M-4 7 20-10 44 7z"/><path fill="#f0b95a" d="M7 13h8v8H7z"/><path fill="#0d0a10" d="M24 14h9v20h-9z"/></g><path class="il-niebla" fill="none" stroke="#b9b4c6" stroke-width="5" stroke-linecap="round" opacity=".16" d="M104 78c-8-14 12-20 4-36s10-20 6-34"/><g><path fill="#08060b" d="M250 196c-4-50 6-78 26-78s32 28 28 78z"/><path fill="#5b2320" d="M252 178c0-36 8-58 24-58s26 22 27 58l-12-8-8 10-9-10-9 10z"/><circle cx="276" cy="104" r="12" fill="#08060b"/><path fill="#08060b" d="M272 108h9l3 44c-4 6-12 6-15 0z"/></g>`],
  alba:["Amanecer sobre el canal, con un bote que cruza", `<rect width="400" height="200" fill="#2a2338"/><path fill="#5c3a42" d="M0 62h400v50H0z" opacity=".55"/><path fill="#b56b3c" d="M0 92h400v26H0z" opacity=".5"/><circle cx="214" cy="116" r="22" fill="#f3c777"/><circle cx="214" cy="116" r="48" fill="#f3c777" opacity=".12"/>${ilCerro(126, "#1e1929", .7)}<path fill="#17131f" d="M0 126h400v74H0z"/>${ilAgua(136, "#f3c777")}<path stroke="#f3c777" stroke-width="1.4" opacity=".6" d="M196 134h36M202 144h26M198 156h34M206 168h18"/><g fill="#08060b"><path d="M96 152c18 10 58 10 76 0l-8 14h-60z"/>${ilMano(122, 130, "#08060b")}${ilMano(148, 132, "#08060b")}</g><path stroke="#08060b" stroke-width="2.4" d="m112 142-26 26"/><g fill="none" stroke="#08060b" stroke-width="1.6" stroke-linecap="round"><path d="M290 54q7-6 12 0q6-6 12 0M322 70q5-5 9 0q5-5 9 0"/></g>`]
};

Object.assign(IL, {
  rio:["Una casa junto al Támesis entre la niebla", `<rect width="400" height="200" fill="#1c1f2b"/><path fill="#2b2f3f" d="M0 40h400v70H0z" opacity=".6"/>${ilCerro(116, "#1a1d28", .5)}<path fill="#0f1119" d="M206 122V84l26-20 26 20 22-16 24 16v38z"/><path fill="#0a0b11" d="M200 86l32-26 32 26zM252 86l28-22 28 22zM240 50h9v16h-9zM288 52h8v14h-8z"/><path fill="#f0b95a" d="M224 94h10v12h-10zM274 96h9v11h-9z"/><path fill="#11141d" d="M0 122h400v78H0z"/><g stroke="#0a0b11" stroke-width="3" stroke-linecap="round"><path d="M340 124V66M340 88l-16-18M340 80l18-20M340 98l14-10"/></g>${ilNiebla(112)}${ilNiebla(128)}${ilAgua(142, "#8fa0b8")}<path fill="#06070b" d="M70 158c16 9 52 9 68 0l-7 13H77z"/><g fill="#06070b">${ilMano(98, 138, "#06070b")}</g>`],
  espejo:["Un espejo de obsidiana entre dos velas, sobre una mesa con tablas de letras", `<rect width="400" height="200" fill="#110d18"/><circle cx="200" cy="96" r="104" fill="#f0b95a" opacity=".06"/><path fill="#2c1d16" d="M0 150h400v50H0z"/><path fill="#3a271d" d="M0 146h400v7H0z"/><circle cx="200" cy="92" r="46" fill="#050408" stroke="#6d5730" stroke-width="2.5"/><path fill="none" stroke="#c9b9e8" stroke-width="1.4" opacity=".55" d="M170 74c8-14 24-22 40-20"/><g class="il-niebla" fill="none" stroke="#b9a6e6" stroke-width="1.6" opacity=".4"><path d="M182 104c8-12 16 8 24-4s10-10 14-4"/></g><path fill="#6d5730" d="M192 137h16v11h-16z"/><g fill="#e6d6ac"><path d="M104 104h10v42h-10zM286 112h10v34h-10z"/></g><g class="il-luz"><path fill="#ffe2a0" d="M109 84c-8 10-3 18 0 18s8-8 0-18zM291 92c-8 10-3 18 0 18s8-8 0-18z"/></g><circle cx="109" cy="94" r="24" fill="#f0b95a" opacity=".14"/><circle cx="291" cy="102" r="24" fill="#f0b95a" opacity=".14"/><path fill="#e2d3a9" d="m138 160 52-4 6 22-60 4z"/><g stroke="#6b5636" stroke-width=".8"><path d="m139 166 53-4M138 172l56-4M150 159l-1 22M162 158v22M174 157l2 22"/></g>`],
  torre:["Una figura desciende con una cuerda desde la torre de un castillo", `<rect width="400" height="200" fill="#12142a"/><circle cx="96" cy="44" r="15" fill="#e9dcb8"/><circle cx="96" cy="44" r="32" fill="#e9dcb8" opacity=".07"/>${ilCerro(150, "#1a1c36", 1)}<path fill="#0b0b16" d="M226 200V56h60v144z"/><path fill="#07070f" d="M220 58V44h10v7h9v-7h10v7h13v-7h10v7h9v-7h10v14zM286 112h114v88H286z"/><path fill="#07070f" d="M286 112v-9h10v5h10v-5h12v5h10v-5h12v5h10v-5h12v5h12v-5h12v5h14v4z"/><path fill="#f0b95a" d="M249 72h12v17h-12z"/><path stroke="#c9b48a" stroke-width="1.4" d="M249 88C236 104 214 116 212 158"/><g fill="#04040a"><circle cx="216" cy="122" r="6"/><path d="M209 128h11l3 20-4 14h-4l-1-13-4 13h-4l2-18z"/></g>${ilNiebla(172)}`],
  carta:["Una carta con sello de lacre sobre hojas cifradas", `<rect width="400" height="200" fill="#241812"/><g stroke="#1a110c" stroke-width="2"><path d="M0 48h400M0 104h400M0 158h400"/></g><g transform="rotate(-7 150 100)"><path fill="#d2c094" d="M66 34h132v142H66z"/><g fill="none" stroke="#5b4526" stroke-width="1.6" stroke-linecap="round">${[52, 70, 88, 106, 124, 142, 160].map((y, i) => `<path d="M80 ${y}l5-7 4 7M96 ${y - 7}v8h7M110 ${y}a4 4 0 1 1 7 0M126 ${y - 7}l8 7M142 ${y}v-8l7 4M158 ${y - 6}h8M${i % 2 ? 176 : 172} ${y}l5-8"/>`).join("")}</g></g><g transform="rotate(6 262 112)"><path fill="#efe4c6" d="M186 66h152v94H186z"/><path fill="none" stroke="#b9a57a" stroke-width="1.4" d="m186 66 76 54 76-54M186 160l58-52M338 160l-58-52"/><circle cx="262" cy="120" r="15" fill="#8d2019"/><circle cx="262" cy="120" r="10" fill="none" stroke="#c2564a" stroke-width="1.4"/><path fill="none" stroke="#e2a49a" stroke-width="1.4" d="M262 113v14M255 120h14"/></g>`],
  templo:["Un templo con dos columnas, una negra y otra blanca, y un altar entre ellas", `<rect width="400" height="200" fill="#120f1c"/><path fill="#c9a55a" opacity=".1" d="M200 0 96 200h208z"/><path fill="#1f1a2c" d="M0 162h400v38H0z"/><g fill="#2c263c"><path d="M40 162h40l-26 38H0v-6zM120 162h40l-10 38H92zM200 162h40l10 38h-58zM280 162h40l26 38h-56z"/></g><path fill="#050409" stroke="#6b6280" stroke-width="1.2" d="M116 44h28v122h-28z"/><path fill="#e2dccb" d="M256 44h28v122h-28z"/><path fill="#6b6280" d="M110 38h40v8h-40zM110 160h40v8h-40z"/><path fill="#b7ae97" d="M250 38h40v8h-40zM250 160h40v8h-40z"/><circle cx="200" cy="48" r="13" fill="none" stroke="#f3d58c" stroke-width="1.6"/><path fill="none" stroke="#f3d58c" stroke-width="1.6" d="m200 32 14 24h-28z"/><path fill="#2a2036" stroke="#6b6280" d="M180 126h40v40h-40z"/><path fill="#8d2019" d="M190 116h20v10h-20z"/><g class="il-luz"><path fill="#ffe2a0" d="M200 96c-8 10-3 18 0 18s8-8 0-18z"/></g><g fill="#08060d">${ilMano(66, 124, "#08060d")}${ilMano(334, 124, "#08060d")}</g>`],
  calle:["Una calle de Londres de noche, con farolas de gas y niebla", `<rect width="400" height="200" fill="#1a1a24"/><path fill="#0e0e16" d="M0 0h96v200H0zM312 0h88v200h-88z"/><path fill="#14141e" d="M96 34h54v110H96zM258 26h54v118h-54z"/><g fill="#f0b95a"><path d="M18 40h14v22H18zM56 92h14v22H56zM114 60h9v14h-9zM280 52h9v14h-9zM336 58h14v22h-14zM370 110h14v22h-14z" opacity=".8"/></g><path fill="#11111a" d="M96 144h216l88 56H0z"/><g stroke="#050509" stroke-width="3"><path d="M132 160V76M272 156V84"/></g><g><circle cx="132" cy="68" r="30" fill="#f3d58c" opacity=".14"/><circle cx="272" cy="77" r="24" fill="#f3d58c" opacity=".14"/><path fill="#f3d58c" d="M127 60h10l-2 16h-6zM268 70h8l-2 14h-4z"/></g>${ilNiebla(120)}${ilNiebla(146)}<g fill="#050509"><path d="M194 178c-3-30 0-46 10-46s14 16 11 46z"/><circle cx="204" cy="124" r="7"/><path d="M196 120h16v-3h-4v-10h-8v10h-4z"/></g>`],
  asalto:["Una figura con máscara negra ante una puerta con el número 36", `<rect width="400" height="200" fill="#15121b"/><path fill="#211b28" d="M0 0h400v176H0z"/><g stroke="#17131d" stroke-width="1.4"><path d="M0 30h400M0 60h400M0 90h400M0 120h400M0 150h400"/></g><path fill="#0d0a11" d="M218 22h92v154h-92z"/><path fill="#3b1c1a" d="M226 30h76v146h-76z"/><g fill="none" stroke="#5e302c" stroke-width="1.6"><path d="M234 40h26v50h-26zM268 40h26v50h-26zM234 102h26v62h-26zM268 102h26v62h-26z"/></g><circle cx="293" cy="98" r="3.4" fill="#d9b25c"/><text x="264" y="19" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-weight="600" font-size="16" fill="#d9b25c">36</text><path fill="#0a080d" d="M0 176h400v24H0z"/><path fill="#1d3323" d="M104 196c-6-70 6-112 34-112s42 42 36 112z"/><path fill="#c9a08a" d="M126 58h24v26h-24z"/><path fill="#050408" d="M122 56c0-22 32-22 32 0l-2 16h-28z"/><path fill="#e9dcb8" d="M129 62h7v4h-7zM141 62h7v4h-7z"/><path fill="none" stroke="#d9b25c" stroke-width="2.6" d="M138 102v26M128 111h20"/><circle cx="138" cy="111" r="3" fill="#a8352b"/><path fill="#d8d2c4" d="m176 128 26-8 2 4-26 9z"/><path fill="#5a3f22" d="m168 128 9-2 2 8-9 2z"/>`]
});
// ilustraciones y ambiente de las otras crónicas; las escenas que ya muestran un grabado lo conservan
const IL_OTRAS = {
  praga:{a:[, "sala"], a2:["rio", "mar"], b:["espejo", "sala"], b2:["espejo", "sala"], c:[, "sala"], c2:[, "sala"], d:[, "fuego"], e:["espejo", "viento"], f:["rio", "lluvia"], g:["torre", "viento"]},
  londres:{a:[, "sala"], a2:["carta", "lluvia"], b:[, "sala"], c:["templo", "sala"], c2:[, "sala"], d:["calle", "lluvia"], e:["calle", "viento"], f:["asalto", "lluvia"]}
};
for (const [id, es] of Object.entries(IL_OTRAS)) for (const [e, [il, amb]] of Object.entries(es)){ if (il) CRON[id].esc[e].il = il; CRON[id].esc[e].amb = amb; }

/* ═══════════════ SONIDO AMBIENTE ═══════════════ */
// ruido filtrado y osciladores: no descarga nada. Empieza apagado y solo suena mientras hay una crónica abierta
const AMB = {
  mar:[["lowpass", 480, .5, .55, .11], ["bandpass", 1500, .6, .07, .17]],
  lluvia:[["highpass", 2600, .4, .085, .05], ["lowpass", 260, .5, .28, .08]],
  viento:[["bandpass", 420, 2.2, .5, .07], ["bandpass", 900, 4, .14, .13]],
  cueva:[["lowpass", 150, .8, .55, .04]],
  fuego:[["lowpass", 320, .5, .3, .21], ["bandpass", 1900, .5, .03, .6]],
  sala:[["lowpass", 220, .4, .1, .05], ["highpass", 3600, .3, .02, .09]]
};
const SON = {on:false, tipo:null, g:null, nodos:[], tm:0, vig:0};
let SON_BUF = null;
function sonRuido(c){
  if (SON_BUF) return SON_BUF;
  const n = c.sampleRate * 5, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0), m = c.sampleRate / 4 | 0;
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  for (let i = 0; i < m; i++) d[i] = d[i] * (i / m) + d[n - m + i] * (1 - i / m);   // unión del bucle sin chasquido
  return SON_BUF = b;
}
function sonParar(seg = .8){
  clearTimeout(SON.tm); clearInterval(SON.vig);
  if (SON.g){ const c = actx(), g = SON.g, ns = SON.nodos; g.gain.cancelScheduledValues(c.currentTime); g.gain.setTargetAtTime(0, c.currentTime, seg / 3); setTimeout(() => { ns.forEach(n => { try { n.stop(); } catch {} }); g.disconnect(); }, seg * 1500); }
  SON.g = null; SON.nodos = []; SON.tipo = null;
}
function sonGota(){
  if (SON.tipo !== "cueva" || !SON.g) return;
  const c = actx(), o = c.createOscillator(), g = c.createGain(), t = c.currentTime + .02, f = 700 + Math.random() * 700;
  o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.7, t + .07);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + .35);
  o.connect(g).connect(SON.g); o.start(t); o.stop(t + .4);
  SON.tm = setTimeout(sonGota, 900 + Math.random() * 3200);
}
function sonChispa(){   // chisporroteo de la leña en el horno del alquimista
  if (SON.tipo !== "fuego" || !SON.g) return;
  const c = actx(), s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + .01;
  s.buffer = sonRuido(c); f.type = "bandpass"; f.frequency.value = 1400 + Math.random() * 2600; f.Q.value = 3;
  g.gain.setValueAtTime(.12 + Math.random() * .3, t); g.gain.exponentialRampToValueAtTime(.0001, t + .03 + Math.random() * .05);
  s.connect(f).connect(g).connect(SON.g); s.start(t, Math.random() * 4, .1);
  SON.tm = setTimeout(sonChispa, 60 + Math.random() * 420);
}
function sonPoner(tipo){
  if (!SON.on || !AMB[tipo] || SON.tipo === tipo) return;
  sonParar(1.4);
  const c = actx(); c.resume?.();
  const g = SON.g = c.createGain(); g.gain.value = 0; g.gain.setTargetAtTime(.5, c.currentTime, .9); g.connect(c.destination); SON.tipo = tipo;
  for (const [t, f, q, vol, vel] of AMB[tipo]){
    const s = c.createBufferSource(), fl = c.createBiquadFilter(), v = c.createGain(), l = c.createOscillator(), lg = c.createGain();
    s.buffer = sonRuido(c); s.loop = true; fl.type = t; fl.frequency.value = f; fl.Q.value = q; v.gain.value = vol; l.frequency.value = vel; lg.gain.value = vol * .55;
    l.connect(lg).connect(v.gain); s.connect(fl).connect(v).connect(g); s.start(0, Math.random() * 4); l.start(); SON.nodos.push(s, l);
  }
  if (tipo === "cueva") SON.tm = setTimeout(sonGota, 900);
  if (tipo === "fuego") SON.tm = setTimeout(sonChispa, 500);
  SON.vig = setInterval(() => { if (S.panel !== "cronicas" || !CR.id || CR.e === "fin" || document.hidden) sonParar(); }, 500);
}
document.addEventListener("visibilitychange", () => { if (!document.hidden && SON.on && S.panel === "cronicas" && CR.id) sonPoner(CRON[CR.id].esc[CR.e]?.amb); });

/* ═══════════════ INTEGRACIÓN ═══════════════ */
const _renderCronCh = renderCronicas;
renderCronicas = function(){
  _renderCronCh();
  const C = CRON[CR.id]; if (!C) return;
  const cr = $("#panelB .cr"), E = C.esc[CR.e];
  if (!E){
    if (C.src) cr.insertAdjacentHTML("beforeend", `<details class="cr-d"><summary>Fuentes de esta crónica</summary><ul class="refs">${C.src.map(refHTML).join("")}</ul></details>`);
    return;
  }
  const il = IL[E.il];
  if (il) cr.querySelector(".cr-t").insertAdjacentHTML("beforebegin", `<svg class="cr-il" viewBox="0 0 400 200" role="img" aria-label="${esc(il[0])}">${il[1]}</svg>`);
  if (E.amb){
    cr.querySelector(".lb").insertAdjacentHTML("afterend", `<button class="cr-son${SON.on ? " on" : ""}" aria-pressed="${SON.on}"><span aria-hidden="true">${SON.on ? "◉" : "○"}</span> Sonido ambiente</button>`);
    cr.querySelector(".cr-son").addEventListener("click", e => { e.stopPropagation(); const b = e.currentTarget; SON.on = !SON.on; SON.on ? sonPoner(E.amb) : sonParar(); b.classList.toggle("on", SON.on); b.setAttribute("aria-pressed", SON.on); b.firstElementChild.textContent = SON.on ? "◉" : "○"; });
    sonPoner(E.amb);
  }
};
RENDER.cronicas = renderCronicas;
DESC.cronicas = PREF.lang === "en" ? "Stories where you choose: Mexico 1978, Chiloé 1880, Prague 1584 and London 1888" : "Historias en las que eliges: México 1978, Chiloé 1880, Praga 1584 y Londres 1888";
EN_DESC.cronicas = "Stories where you choose: Mexico 1978, Chiloé 1880, Prague 1584 and London 1888";
POR.amer = ["En los territorios indígenas de América, la medicina, la justicia y el trato con los espíritus formaban un mismo saber, que la colonia persiguió y mezcló con la magia europea.", "Curar, proteger a la comunidad, resolver conflictos y explicar la desgracia.", "Tradiciones vivas, como la del machi mapuche, y una mitología mestiza de la que Chiloé es uno de los mejores ejemplos."];
