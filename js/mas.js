/* ARCANUM · tercera ampliación: I Ching, runas, tránsitos, sinastría, calendario exportable,
   textos originales, lugares visitables, progreso, y mejoras de sigilos y conexiones.
   Se carga después de sala.js. */
"use strict";

/* ═══════════════ I CHING ═══════════════ */
// trigramas: líneas de abajo arriba (1 = yang)
const TRIG = [["qian", "☰", "Cielo", "111"], ["dui", "☱", "Lago", "110"], ["li", "☲", "Fuego", "101"], ["zhen", "☳", "Trueno", "100"], ["xun", "☴", "Viento", "011"], ["kan", "☵", "Agua", "010"], ["gen", "☶", "Montaña", "001"], ["kun", "☷", "Tierra", "000"]];
const KW_ORD = ["qian", "zhen", "kan", "gen", "kun", "xun", "li", "dui"];
// secuencia del rey Wen: fila = trigrama superior, columna = inferior
const KW = [[1, 25, 6, 33, 12, 44, 13, 10], [34, 51, 40, 62, 16, 32, 55, 54], [5, 3, 29, 39, 8, 48, 63, 60], [26, 27, 4, 52, 23, 18, 22, 41], [11, 24, 7, 15, 2, 46, 36, 19], [9, 42, 59, 53, 20, 57, 37, 61], [14, 21, 64, 56, 35, 50, 30, 38], [43, 17, 47, 31, 45, 28, 49, 58]];
const HEX = [null,
  ["Qián", "Lo Creativo", "Fuerza que inicia. Es momento de actuar con constancia, sin caer en la arrogancia."],
  ["Kūn", "Lo Receptivo", "Acoger y sostener. Seguir en lugar de guiar es lo que ahora da fruto."],
  ["Zhūn", "La dificultad inicial", "Todo comienzo es caótico. Busca ayuda y no fuerces el paso."],
  ["Méng", "La inexperiencia", "El joven inexperto busca al maestro. Pregunta una vez y con sinceridad."],
  ["Xū", "La espera", "Las nubes cubren el cielo, pero aún no llueve. Paciencia confiada."],
  ["Sòng", "El conflicto", "Llevar la disputa hasta el final trae desgracia. Busca a alguien que medie."],
  ["Shī", "El ejército", "La fuerza organizada necesita un jefe justo y una causa recta."],
  ["Bǐ", "La solidaridad", "Unirse en torno a un centro. No tardes en sumarte."],
  ["Xiǎo Chù", "La pequeña domesticación", "Lo débil frena a lo fuerte con suavidad. Avanza a pasos pequeños."],
  ["Lǚ", "El porte", "Pisar la cola del tigre sin que muerda: cortesía y cuidado."],
  ["Tài", "La paz", "Cielo y tierra se comunican. Tiempo de armonía y florecimiento."],
  ["Pǐ", "El estancamiento", "Cielo y tierra se separan. Retírate y conserva tu integridad."],
  ["Tóng Rén", "La comunidad", "Unión abierta, a plena luz, por encima de los intereses de grupo."],
  ["Dà Yǒu", "La gran posesión", "Abundancia que pide modestia y generosidad."],
  ["Qiān", "La modestia", "La montaña bajo la tierra: quien se rebaja es elevado."],
  ["Yù", "El entusiasmo", "El trueno sale de la tierra. Una energía que mueve a los demás."],
  ["Suí", "El seguimiento", "Adaptarse a los tiempos para poder ser seguido."],
  ["Gǔ", "La corrección de lo corrompido", "Reparar lo que se echó a perder, empezando por la causa."],
  ["Lín", "El acercamiento", "Lo grande se aproxima. Aprovecha la buena estación, que no dura."],
  ["Guān", "La contemplación", "Mirar y dejarse ver. El ejemplo pesa más que las palabras."],
  ["Shì Kè", "La mordedura tajante", "Un obstáculo se rompe mordiendo. Justicia clara y firme."],
  ["Bì", "La gracia", "El adorno embellece, pero no sustituye a la sustancia."],
  ["Bō", "La desintegración", "Lo que sostenía se derrumba. No es momento de emprender."],
  ["Fù", "El retorno", "La luz vuelve tras el solsticio de invierno. Un nuevo comienzo natural."],
  ["Wú Wàng", "La inocencia", "Obrar sin segundas intenciones. Lo inesperado no daña al recto."],
  ["Dà Chù", "La gran domesticación", "Contener y acumular fuerza. Estudiar lo que hicieron otros antes."],
  ["Yí", "La nutrición", "Observa qué alimentas y cómo te alimentas: cuerpo y palabras."],
  ["Dà Guò", "La preponderancia de lo grande", "La viga se comba. Un momento excepcional que pide decisión."],
  ["Kǎn", "Lo abismal", "Agua sobre agua, peligro repetido. Fluye sin perder tu centro."],
  ["Lí", "Lo adherente", "El fuego necesita algo a lo que aferrarse. Claridad que depende de lo justo."],
  ["Xián", "El influjo", "Atracción mutua. La receptividad es lo que une."],
  ["Héng", "La duración", "El trueno y el viento: constancia dentro del cambio."],
  ["Dùn", "La retirada", "Replegarse a tiempo no es huir: preserva la fuerza."],
  ["Dà Zhuàng", "El poder de lo grande", "Hay mucha fuerza: úsala solo con rectitud."],
  ["Jìn", "El progreso", "El sol sale sobre la tierra. Avance rápido y reconocido."],
  ["Míng Yí", "El oscurecimiento de la luz", "La luz se oculta bajo la tierra. Guarda tu claridad por dentro."],
  ["Jiā Rén", "La familia", "Cada cual en su lugar. El orden pequeño sostiene el grande."],
  ["Kuí", "La oposición", "Fuego y lago se apartan. En lo pequeño todavía cabe el acuerdo."],
  ["Jiǎn", "El obstáculo", "Agua sobre la montaña. Detente, busca ayuda y revisa tu camino."],
  ["Xiè", "La liberación", "Tras la tormenta, el aire se aclara. Perdona y sigue adelante."],
  ["Sǔn", "La disminución", "Quitar abajo para dar arriba. Sencillez sincera."],
  ["Yì", "El aumento", "Una ganancia que circula. Buen momento para emprender."],
  ["Guài", "La resolución", "Se rompe el dique. Decide con verdad y sin violencia."],
  ["Gòu", "El encuentro", "Lo débil sale al encuentro de lo fuerte. Cautela ante lo que seduce."],
  ["Cuì", "La reunión", "Las aguas se juntan en el lago. Congregarse en torno a un propósito."],
  ["Shēng", "La subida", "El árbol crece desde la tierra. Esfuerzo paciente hacia arriba."],
  ["Kùn", "El agotamiento", "El lago se ha quedado sin agua. En la adversidad, las palabras pesan poco: actúa."],
  ["Jǐng", "El pozo", "La fuente común no cambia. Cuida la cuerda y el cántaro."],
  ["Gé", "La revolución", "Mudar la piel como el animal en su estación. Hazlo cuando llegue el día."],
  ["Dǐng", "El caldero", "La vasija de las ofrendas: transformar lo crudo en sustento."],
  ["Zhèn", "Lo suscitativo", "El trueno sacude. Tras el susto, llega la risa."],
  ["Gèn", "El aquietamiento", "La montaña quieta. Detenerse cuando es tiempo de detenerse."],
  ["Jiàn", "El desarrollo gradual", "El árbol de la montaña crece despacio. Paso a paso."],
  ["Guī Mèi", "La muchacha que se casa", "Una posición subordinada: tacto y conciencia de los límites."],
  ["Fēng", "La plenitud", "El sol en el cenit. Disfrútalo sin temer el ocaso."],
  ["Lǚ", "El viajero", "Fuego sobre la montaña. Viajero prudente, que está de paso."],
  ["Xùn", "Lo suave", "El viento penetra poco a poco. Una influencia constante."],
  ["Duì", "Lo sereno", "Dos lagos unidos. Alegría compartida y conversación."],
  ["Huàn", "La disolución", "El viento sobre el agua dispersa el hielo. Disolver rigideces."],
  ["Jié", "La limitación", "Los límites justos dan forma; los excesivos ahogan."],
  ["Zhōng Fú", "La verdad interior", "Una sinceridad que llega hasta los cerdos y los peces."],
  ["Xiǎo Guò", "La preponderancia de lo pequeño", "El pájaro no debe volar demasiado alto. Conviene lo modesto."],
  ["Jì Jì", "Después de la consumación", "Todo está en su sitio: justo ahora hay que vigilar."],
  ["Wèi Jì", "Antes de la consumación", "El zorro casi ha cruzado el río helado. Último tramo, con cuidado."]];
const trigOf = bits => TRIG.find(t => t[3] === bits);
const hexOf = yang => { const b = yang.map(x => x ? "1" : "0").join(""); return KW[KW_ORD.indexOf(trigOf(b.slice(3))[0])][KW_ORD.indexOf(trigOf(b.slice(0, 3))[0])]; };
const HEXL = {}; for (let i = 0; i < 64; i++){ const y = [0, 1, 2, 3, 4, 5].map(k => !!(i >> k & 1)); HEXL[hexOf(y)] = y; }
function hexSVG(yang, mov = [], cls = ""){
  const W = 60, h = 7, g = 5;
  let s = "";
  for (let i = 0; i < 6; i++){
    const y = (5 - i) * (h + g);
    s += yang[i] ? `<rect x="0" y="${y}" width="${W}" height="${h}"/>` : `<rect x="0" y="${y}" width="${W * .42}" height="${h}"/><rect x="${W * .58}" y="${y}" width="${W * .42}" height="${h}"/>`;
    if (mov.includes(i)) s += `<circle cx="${W + 9}" cy="${y + h / 2}" r="3.2" class="hx-m"/>`;
  }
  return `<svg class="hx ${cls}" viewBox="0 0 ${W + 14} ${6 * h + 5 * g}" aria-hidden="true">${s}</svg>`;
}
const ICH = {v:[], c:null, ver:null};
function ichLanzar(){
  const c = [0, 1, 2].map(() => rnd(2) ? 3 : 2);
  ICH.c = c; ICH.v.push(c.reduce((a, b) => a + b, 0));
}
function hexCard(n, extra = ""){
  const H = HEX[n], y = HEXL[n], up = trigOf(y.slice(3).map(x => x ? 1 : 0).join("")), lo = trigOf(y.slice(0, 3).map(x => x ? 1 : 0).join(""));
  return `<div class="hx-card">${hexSVG(y, [], "big")}<div><span class="lb">HEXAGRAMA ${n} · ${esc(H[0].toUpperCase())}</span><h3>${esc(H[1])}</h3>
    <p class="hx-tr">${up[1]} ${esc(up[2])} sobre ${lo[1]} ${esc(lo[2])}</p><p>${esc(H[2])}</p>${extra}</div></div>`;
}
function renderIChing(){
  const v = ICH.v, done = v.length === 6, yang = v.map(x => x === 7 || x === 9), mov = v.map((x, i) => x === 6 || x === 9 ? i : -1).filter(i => i >= 0);
  const LN = {6:"6 · yin viejo, cambia", 7:"7 · yang joven", 8:"8 · yin joven", 9:"9 · yang viejo, cambia"};
  let res = "";
  if (done){
    const n1 = hexOf(yang), y2 = yang.map((x, i) => mov.includes(i) ? !x : x), n2 = hexOf(y2);
    res = `<div class="grp"><span>TU HEXAGRAMA</span></div>${hexCard(n1, mov.length ? `<p class="fnote">Líneas que cambian: ${mov.map(i => ["primera", "segunda", "tercera", "cuarta", "quinta", "sexta"][i]).join(", ")} (contadas desde abajo).</p>` : `<p class="fnote">Sin líneas mutables: la situación es estable y se lee solo este hexagrama.</p>`)}` +
      (mov.length ? `<div class="hx-arrow">↓ al cambiar las líneas se convierte en</div>${hexCard(n2, `<p class="fnote">El segundo hexagrama se lee como hacia dónde tiende la situación.</p>`)}` : "");
  }
  $("#panelB").innerHTML = `<p class="hint">El <i>Yijing</i> o <i>I Ching</i>, el «Libro de los cambios», es un manual chino de adivinación de hace casi tres mil años. Se lanzan tres monedas seis veces y cada lanzamiento da una línea, de abajo arriba. Piensa en tu pregunta antes de empezar.</p>
    <div class="ich-top">
      <div class="ich-coins">${(ICH.c || [0, 0, 0]).map((c, i) => `<span class="coin${ICH.c ? " flip" : ""}${c === 3 ? " yang" : ""}"><i style="animation-delay:${i * .08}s"></i><b>${ICH.c ? (c === 3 ? "cara · 3" : "cruz · 2") : "·"}</b></span>`).join("")}</div>
      <div class="ich-lines">${[5, 4, 3, 2, 1, 0].map(i => v[i] != null ? `<div class="ich-l${v[i] === 6 || v[i] === 9 ? " mv" : ""}">${hexLine(v[i] === 7 || v[i] === 9)}<span>${LN[v[i]]}</span></div>` : `<div class="ich-l e"><span>línea ${i + 1}</span></div>`).join("")}</div>
    </div>
    <div class="ds-acts tir-acts">${done ? `<button class="btn pri" data-ich="new">NUEVA CONSULTA</button>` : `<button class="btn pri" data-ich="one">LANZAR LAS MONEDAS (${v.length + 1} / 6)</button><button class="btn" data-ich="all">LANZAR LAS SEIS</button>`}${v.length && !done ? `<button class="btn" data-ich="new">EMPEZAR DE NUEVO</button>` : ""}</div>
    ${res}
    <div class="grp"><span>LOS 64 HEXAGRAMAS · TOCA UNO</span></div>
    <div class="hx-grid">${Array.from({length:64}, (_, i) => i + 1).map(n => `<button class="${ICH.ver === n ? "on" : ""}" data-hx="${n}" title="${n}. ${esc(HEX[n][1])}">${hexSVG(HEXL[n])}<b>${n}</b></button>`).join("")}</div>
    <div id="hxVer">${ICH.ver ? hexCard(ICH.ver) : ""}</div>
    <div class="grp"><span>HISTORIA</span></div>
    <p class="hint">El núcleo del libro, el <i>Zhouyi</i>, se compuso hacia el siglo IX a. C.; los comentarios llamados «Diez Alas», atribuidos sin fundamento a Confucio, se añadieron siglos después. En 1701 el jesuita Joachim Bouvet envió a Leibniz un diagrama de los hexagramas, y Leibniz vio en él su aritmética binaria. James Legge lo tradujo al inglés en 1882 y Richard Wilhelm al alemán en 1924; la versión inglesa de Wilhelm (1950) llevaba un prólogo de Jung sobre la sincronicidad. John Cage compuso con él <i>Music of Changes</i> (1951) y Philip K. Dick lo usó para decidir la trama de <i>El hombre en el castillo</i> (1962). Crowley lo estudió y lo integró en su sistema de correspondencias.</p>
    <p class="hint">Método de las tres monedas: cara vale 3 y cruz 2. La suma da 6, 7, 8 o 9; el 6 y el 9 son líneas «viejas» que se transforman en su contraria. Los textos de cada hexagrama son resúmenes propios de ARCANUM; para el texto completo de cada línea consulta una traducción, como la de Legge, que es de dominio público.</p>
    <div class="ds-acts tir-acts"><a class="btn" target="_blank" rel="noopener" href="https://archive.org/search?query=Legge%20Yi%20King&and[]=mediatype%3A%22texts%22">LEER A LEGGE (1882) ↗</a></div>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-ich],[data-hx]"); if (!b) return;
    if (b.dataset.hx){ ICH.ver = ICH.ver === +b.dataset.hx ? null : +b.dataset.hx; renderIChing(); if (ICH.ver) $("#hxVer").scrollIntoView({block:"nearest", behavior:"smooth"}); return; }
    const a = b.dataset.ich;
    if (a === "new"){ ICH.v = []; ICH.c = null; }
    if (a === "one" && ICH.v.length < 6) ichLanzar();
    if (a === "all") while (ICH.v.length < 6) ichLanzar();
    renderIChing();
    if (ICH.v.length === 6 && a !== "new") progReg("iching");
  };
}
const hexLine = yang => `<svg viewBox="0 0 60 7" class="hl">${yang ? `<rect width="60" height="7"/>` : `<rect width="25" height="7"/><rect x="35" width="25" height="7"/>`}</svg>`;

/* ═══════════════ RUNAS ═══════════════ */
// [id, nombre, sonido, significado del nombre, trazo SVG (12×16), lo que dicen los poemas rúnicos, lectura moderna, nota]
const RUNAS = [
  ["fehu", "Fehu", "f", "ganado, riqueza", "M4 1V15M4 5L9 2M4 9L9 6", "El poema noruego dice que la riqueza causa discordia entre parientes.", "Prosperidad y ganancia, que conviene hacer circular."],
  ["uruz", "Ūruz", "u", "uro, el buey salvaje", "M3 15V2L9 6V15", "El poema anglosajón la describe como una bestia feroz de grandes cuernos.", "Fuerza vital, salud y vigor."],
  ["thurisaz", "Þurisaz", "þ (th)", "gigante", "M4 1V15M4 5L8 8L4 11", "Para el poema noruego, el gigante atormenta; el anglosajón la llama «espina».", "Fuerza que reacciona, defensa u obstáculo."],
  ["ansuz", "Ansuz", "a", "dios (los ases)", "M4 1V15M4 2L9 5M4 6L9 9", "El poema anglosajón la llama «boca», origen de todo discurso.", "Comunicación, inspiración y consejo."],
  ["raido", "Raidō", "r", "cabalgada, viaje", "M3 15V1L8 4L3 8L8 15", "Fácil para quien está sentado en la sala, dura para quien cabalga (poema anglosajón).", "Viaje, ritmo y decisión acertada."],
  ["kaunan", "Kaunan", "k", "llaga (o antorcha)", "M7 3L3 8L7 13", "Llaga en el poema noruego; antorcha que alumbra la sala en el anglosajón.", "Luz, conocimiento y oficio."],
  ["gebo", "Gebō", "g", "regalo", "M2 2L10 14M10 2L2 14", "Solo aparece en el poema anglosajón: el regalo honra a quien lo da.", "Intercambio, vínculo y reciprocidad.", 1],
  ["wunjo", "Wunjō", "w", "alegría", "M4 1V15M4 1L8 4L4 7", "Alegría de quien no conoce la pena (poema anglosajón).", "Gozo, armonía y pertenencia."],
  ["hagalaz", "Hagalaz", "h", "granizo", "M3 1V15M9 1V15M3 6L9 10", "El granizo es el grano más blanco y acaba convertido en agua (poema anglosajón).", "Una ruptura imprevista que despeja el camino.", 1],
  ["naudiz", "Naudiz", "n", "necesidad", "M6 1V15M3 6L9 10", "La necesidad oprime el pecho, pero puede ser ayuda si se atiende a tiempo.", "Carencia, resistencia que forja el carácter."],
  ["isaz", "Īsaz", "i", "hielo", "M6 1V15", "El hielo es un puente ancho (poemas noruego e islandés).", "Quietud, pausa y concentración.", 1],
  ["jera", "Jēra", "j (y)", "año, cosecha", "M5 3L2 6L5 9M7 7L10 10L7 13", "La buena cosecha es alegría para todos (poema anglosajón).", "Los frutos del esfuerzo, un ciclo que se cumple.", 1],
  ["eihwaz", "Eihwaz", "ï", "tejo", "M6 1V15M6 1L9 4M6 15L3 12", "El tejo, de corteza áspera, guardián del fuego (poema anglosajón).", "Resistencia, transición y eje.", 1],
  ["pertho", "Perþō", "p", "desconocido", "M3 1V15M3 2L8 5V6M3 14L8 11V10", "Su nombre y su sentido son inciertos; quizá un cubilete de dados o un árbol frutal.", "Misterio, azar, lo que permanece oculto."],
  ["algiz", "Algiz", "z", "alce (o protección)", "M6 1V15M6 7L2 3M6 7L10 3", "El poema anglosajón habla de una juncia que corta a quien la agarra.", "Protección y refugio."],
  ["sowilo", "Sōwilō", "s", "sol", "M8 1L3 6L9 10L4 15", "El sol es la esperanza de los navegantes (poema anglosajón).", "Éxito, energía y claridad.", 1, "Las SS usaron dos sōwilō como emblema."],
  ["tiwaz", "Tīwaz", "t", "el dios Tyr", "M6 1V15M2 5L6 1L10 5", "Tyr es el dios manco (poema noruego).", "Justicia, valor y sacrificio."],
  ["berkanan", "Berkanan", "b", "abedul", "M3 1V15M3 1L8 4.5L3 8L8 11.5L3 15", "El abedul, de ramas verdes (poemas noruego y anglosajón).", "Crecimiento, nacimiento y cuidado."],
  ["ehwaz", "Ehwaz", "e", "caballo", "M3 15V1L6 5L9 1V15", "El caballo es la alegría de los nobles (poema anglosajón).", "Movimiento, confianza y alianza."],
  ["mannaz", "Mannaz", "m", "ser humano", "M3 15V1L9 7M9 15V1L3 7", "El hombre es alegría para el hombre, pero todos acabarán en la tierra.", "Humanidad, identidad y comunidad."],
  ["laguz", "Laguz", "l", "agua, lago", "M4 1V15M4 1L9 5", "El agua cae de la montaña como una cascada (poema noruego).", "Intuición, flujo y emociones."],
  ["ingwaz", "Ingwaz", "ŋ (ng)", "el dios Ing", "M6 2L10 6L6 10L2 6Z", "Ing fue visto primero entre los daneses del este (poema anglosajón).", "Gestación, energía acumulada.", 1],
  ["dagaz", "Dagaz", "d", "día", "M2 2V14M10 2V14M2 2L10 14M10 2L2 14", "El día es enviado del Señor, luz para ricos y pobres (poema anglosajón).", "Despertar, cambio y claridad.", 1],
  ["othala", "Ōþala", "o", "heredad, la tierra de los antepasados", "M6 1L10 6L3 15M6 1L2 6L9 15", "La heredad es querida por todos (poema anglosajón).", "Herencia, hogar y raíces.", 0, "Algunos grupos neonazis la usan como emblema."]
];
const runaSVG = (r, inv) => `<svg class="rn-g${inv ? " inv" : ""}" viewBox="0 0 12 16" aria-hidden="true"><path d="${r[4]}"/></svg>`;
const TIR_R = {1:["Runa del día"], 3:["Lo que fue (Urd)", "Lo que está siendo (Verdandi)", "Lo que puede ser (Skuld)"], 5:["Situación", "Obstáculo", "Lo que ayuda", "Raíz", "Desenlace posible"]};
const RUN = {n:3, inv:false, out:[], ver:null};
function renderRunas(){
  const out = RUN.out;
  $("#panelB").innerHTML = `<p class="hint">Las runas son el alfabeto de los pueblos germánicos. El futhark antiguo, de 24 signos, se usó entre los siglos II y VIII. Saca runas de la bolsa y descubre qué significaba cada nombre y cómo se leen hoy.</p>
    <div class="chips">${Object.keys(TIR_R).map(n => `<button class="${RUN.n === +n ? "on" : ""}" data-rn="${n}">${n === "1" ? "1 runa" : n + " runas"}</button>`).join("")}<button class="${RUN.inv ? "on" : ""}" data-rinv="1">Runas invertidas (uso moderno)</button></div>
    <div class="ds-acts tir-acts"><button class="btn pri" data-rdo="1">SACAR ${RUN.n === 1 ? "UNA RUNA" : RUN.n + " RUNAS"} DE LA BOLSA</button></div>
    ${out.length ? `<div class="rn-row">${out.map((o, i) => { const r = RUNAS[o.i]; return `<button class="rn-t" style="animation-delay:${i * .18}s" data-rv="${o.i}"><span class="rn-p">${esc(TIR_R[out.length][i])}</span>${runaSVG(r, o.inv)}<b>${esc(r[1])}</b><i>${esc(r[3])}${o.inv ? " · invertida" : ""}</i></button>`; }).join("")}</div>
      <div class="pad2">${out.map((o, i) => { const r = RUNAS[o.i]; return `<div class="rn-ex"><span class="lb">${esc(TIR_R[out.length][i].toUpperCase())} · ${esc(r[1].toUpperCase())}</span><p>${esc(r[6])}${o.inv ? " Invertida, la lectura moderna la entiende como ese mismo tema bloqueado o en su lado difícil." : ""}</p><p class="fnote">${esc(r[5])}</p></div>`; }).join("")}</div>` : ""}
    <div class="grp"><span>EL FUTHARK ANTIGUO · TRES FAMILIAS DE OCHO</span></div>
    <div class="rn-grid">${RUNAS.map((r, i) => `<button class="${RUN.ver === i ? "on" : ""}" data-rv="${i}" title="${esc(r[1])}">${runaSVG(r)}<b>${esc(r[1])}</b><i>${esc(r[2])}</i></button>`).join("")}</div>
    <div id="rnVer">${RUN.ver != null ? runaFicha(RUN.ver) : ""}</div>
    <div class="grp"><span>HISTORIA Y LEYENDA</span></div>
    <p class="hint">Las inscripciones rúnicas son sobre todo nombres, dedicatorias y fórmulas breves. Los nombres de las runas se reconstruyen a partir de tres poemas rúnicos tardíos: el anglosajón (siglos VIII a X), el noruego (siglo XIII) y el islandés (siglo XV). Tácito cuenta en <i>Germania</i> (98 d. C.) que los germanos echaban a suertes tablillas marcadas con signos, pero no dice que fueran runas.</p>
    <p class="hint">La adivinación rúnica actual es moderna. Guido von List inventó en 1908 un sistema de 18 «runas armanas» cargado de ideología völkisch, que el nazismo aprovechó. El libro de Ralph Blum (1982) popularizó las tiradas, las runas invertidas y una runa en blanco que no existe en ninguna fuente antigua. Aquí se separan los significados documentados de esas lecturas modernas.</p>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-rn],[data-rinv],[data-rdo],[data-rv]"); if (!b) return;
    if (b.dataset.rn){ RUN.n = +b.dataset.rn; RUN.out = []; }
    if (b.dataset.rinv) RUN.inv = !RUN.inv;
    if (b.dataset.rdo){ RUN.out = shuf(RUNAS.map((_, i) => i)).slice(0, RUN.n).map(i => ({i, inv:RUN.inv && !RUNAS[i][7] && rnd(3) === 0})); progReg("runas"); }
    if (b.dataset.rv){ RUN.ver = RUN.ver === +b.dataset.rv ? null : +b.dataset.rv; renderRunas(); $("#rnVer").scrollIntoView({block:"nearest", behavior:"smooth"}); return; }
    renderRunas();
  };
}
function runaFicha(i){
  const r = RUNAS[i], aett = ["de Freyr", "de Hagal", "de Tyr"][Math.floor(i / 8)];
  return `<div class="hx-card">${runaSVG(r)}<div><span class="lb">RUNA ${i + 1} · FAMILIA ${aett.toUpperCase()}</span><h3>${esc(r[1])}</h3><p class="hx-tr">Sonido «${esc(r[2])}» · significa «${esc(r[3])}»</p>
    <p><b>En las fuentes:</b> ${esc(r[5])}</p><p><b>Lectura moderna:</b> ${esc(r[6])}</p>${r[8] ? `<p class="fnote">${esc(r[8])}</p>` : ""}</div></div>`;
}

/* ═══════════════ SIGILOS: TRAZO ANIMADO, PNG Y FUSIÓN DE SPARE ═══════════════ */
function spareSVG(ls){
  if (!ls.length) return "";
  const col = KN2[SIG.k][2];
  const g = ls.map((c, i) => {
    const rot = [0, 180, 90, 270][i % 4], fx = i % 2 ? -1 : 1, sc = 1 - (i % 3) * .1;
    const an = i / ls.length * Math.PI * 2, R = ls.length > 4 ? 24 : 10, ox = (Math.cos(an) * R).toFixed(1), oy = (Math.sin(an) * R).toFixed(1);
    return `<text x="0" y="0" transform="translate(${ox},${oy}) rotate(${rot}) scale(${fx * sc},${sc})" font-family="Cormorant Garamond, Garamond, Georgia, serif" font-size="84" font-weight="600" fill="none" stroke="${col}" stroke-width="1.5" stroke-linejoin="round" text-anchor="middle" dominant-baseline="central">${esc(c)}</text>`;
  }).join("");
  return `<svg viewBox="-80 -80 160 160" xmlns="http://www.w3.org/2000/svg" class="sp-svg"><rect x="-80" y="-80" width="160" height="160" fill="#0c0a10"/><circle r="74" fill="none" stroke="${col}" stroke-opacity=".3"/>${g}</svg>`;
}
function svgPNG(svg, name, size = 1024){
  const img = new Image(), url = URL.createObjectURL(new Blob([svg.replace("<svg ", `<svg width="${size}" height="${size}" `)], {type:"image/svg+xml"}));
  img.onload = () => { const cv = document.createElement("canvas"); cv.width = cv.height = size; const x = cv.getContext("2d"); x.fillStyle = "#0c0a10"; x.fillRect(0, 0, size, size); x.drawImage(img, 0, 0, size, size); URL.revokeObjectURL(url); cv.toBlob(b => descargar(b, name), "image/png"); };
  img.src = url;
}
const _renderSigilos = renderSigilos;
renderSigilos = function(){
  _renderSigilos();
  const B = $("#panelB"), big = B.querySelector(".sig-big polyline");
  if (big){ big.setAttribute("pathLength", "1"); big.classList.add("sg-drw"); }
  const ls = sigLetters(SIG.txt, SIG.voc), n2 = KAMEA[SIG.k].length ** 2;
  const nums = ls.map(c => { let v = ABC.indexOf(c) + 1; while (v > n2) v -= n2; return v; });
  $("#sgD")?.insertAdjacentHTML("afterend", `<button class="btn" id="sgP">DESCARGAR EN PNG</button><button class="btn" id="sgA">REPETIR EL TRAZO</button>`);
  $("#sgP").onclick = () => svgPNG(sigSVG(SIG.k, nums, true), "sigilo-" + SIG.k + ".png");
  $("#sgA").onclick = () => { const p = B.querySelector(".sig-big polyline"); if (!p) return; p.classList.remove("sg-drw"); void p.getBoundingClientRect(); p.classList.add("sg-drw"); };
  const how = [...B.querySelectorAll(".grp")].find(g => /CÓMO FUNCIONA|HOW IT WORKS/.test(g.textContent));
  how?.insertAdjacentHTML("beforebegin", `<div class="grp"><span>5 · LA FUSIÓN AL ESTILO DE SPARE</span></div>
    <div class="sp-wrap">${spareSVG(ls)}<div><p class="hint">Spare no usaba cuadrados: fundía a mano las letras únicas de la frase en un solo monograma, girándolas y superponiéndolas hasta que dejaban de leerse. Esta versión lo hace automáticamente, girando y reflejando cada letra; el resultado cambia con cada frase.</p>
    <div class="ds-acts tir-acts" style="padding:0"><button class="btn" id="spP">DESCARGAR LA FUSIÓN (PNG)</button></div></div></div>`);
  $("#spP") && ($("#spP").onclick = () => svgPNG(spareSVG(ls), "sigilo-spare.png"));
};

/* ═══════════════ CONEXIONES: DISTANCIAS, CENTRO DE LA RED Y ENLACE ═══════════════ */
function distDesde(a, acad){
  const adj = {};
  D.vin.v.forEach(([x, y, t]) => { if (!acad && t === "estudia") return; (adj[x] ||= []).push(y); (adj[y] ||= []).push(x); });
  const d = {[a]:0}, q = [a];
  while (q.length){ const u = q.shift(); for (const v of adj[u] || []) if (!(v in d)){ d[v] = d[u] + 1; q.push(v); } }
  return d;
}
let CENTRO = null;
function centroRed(){
  if (CENTRO) return CENTRO;
  let best = null;
  D.per.forEach(p => { const d = distDesde(p.id, false), vs = Object.values(d); if (vs.length < D.per.length * .6) return; const m = vs.reduce((a, b) => a + b, 0) / (vs.length - 1); if (!best || m < best.m) best = {id:p.id, m, n:vs.length}; });
  return CENTRO = best;
}
const _renderRuta = renderRuta;
renderRuta = function(){
  _renderRuta();
  const d = distDesde(S.ra, S.racad), byD = {};
  Object.entries(d).forEach(([id, k]) => { if (k) (byD[k] ||= []).push(id); });
  const max = Math.max(0, ...Object.keys(byD).map(Number)), far = byD[max] || [], sinc = D.per.length - Object.keys(d).length;
  const c = centroRed(), A = IDX.p[S.ra];
  $("#rres").insertAdjacentHTML("afterend", `<div id="dgBox"><div class="ds-acts tir-acts" style="padding:4px 13px 0"><button class="btn" id="rsh">COPIAR EL ENLACE A ESTA CONEXIÓN</button></div>
    <div class="grp"><span>GRADOS DE SEPARACIÓN DESDE ${esc(A.n.toUpperCase())}</span></div>
    <div class="dg-bars">${Object.keys(byD).sort((a, b) => a - b).map(k => `<button data-dg="${k}"><span>${k} ${+k === 1 ? "grado" : "grados"}</span><i style="width:${byD[k].length / D.per.length * 100 * 2.2}%"></i><b>${byD[k].length}</b></button>`).join("")}</div>
    <div id="dgL"></div>
    <p class="hint">${far.length ? `La figura más alejada de ${esc(A.n)} ${far.length === 1 ? "es" : "son"} ${far.slice(0, 3).map(id => `<button class="cl" data-rto="${id}">${esc(IDX.p[id].n)}</button>`).join(", ")}, a ${max} pasos. ` : ""}${sinc ? `${sinc} figuras no tienen ningún camino hasta ${esc(A.n)}${S.racad ? "" : " sin contar los estudios académicos"}. ` : ""}${c ? `El centro de la red es <button class="cl" data-rto="${c.id}">${esc(IDX.p[c.id].n)}</button>: está, de media, a ${c.m.toFixed(1).replace(".", ",")} pasos de cualquier otra figura.` : ""}</p></div>`);
  $("#ra").onchange = $("#rb").onchange = () => { S.ra = $("#ra").value; S.rb = $("#rb").value; renderRuta(); };
  $("#rsh").onclick = () => compartir(baseURL() + "#ruta=" + S.ra + "," + S.rb, "ARCANUM · " + IDX.p[S.ra].n + " → " + IDX.p[S.rb].n);
  $("#dgBox").addEventListener("click", e => {
    const t = e.target.closest("[data-rto],[data-dg]"); if (!t) return;
    if (t.dataset.rto){ S.rb = t.dataset.rto; renderRuta(); $("#rres").scrollIntoView({block:"start", behavior:"smooth"}); return; }
    const L = $("#dgL"), k = t.dataset.dg, on = L.dataset.k === k;
    L.dataset.k = on ? "" : k;
    L.innerHTML = on ? "" : `<div class="chips pad2">${byD[k].map(id => IDX.p[id]).sort((a, b) => a.n.localeCompare(b.n, "es")).map(p => `<button data-rto="${p.id}">${esc(p.n)}</button>`).join("")}</div>`;
  });
};
function rutaHash(){
  const m = location.hash.match(/^#ruta=([\w-]+),([\w-]+)$/);
  if (!m || !IDX.p[m[1]] || !IDX.p[m[2]]) return false;
  S.ra = m[1]; S.rb = m[2]; togglePanel("conexiones", true); return true;
}

/* ═══════════════ CARTAS: UTILIDADES COMUNES ═══════════════ */
const PTEMA = {sol:"la identidad y la vitalidad", luna:"las emociones y los hábitos", mercurio:"la mente y la comunicación", venus:"los afectos, el gusto y el dinero", marte:"la energía, el deseo y el conflicto", jupiter:"la expansión y las oportunidades", saturno:"los límites, la responsabilidad y la madurez", urano:"los cambios bruscos y la libertad", neptuno:"los sueños, la inspiración y la confusión", pluton:"la transformación profunda y el poder", asc:"la forma de presentarse", mc:"la vocación y la imagen pública"};
const PNX = k => k === "asc" ? "Ascendente" : k === "mc" ? "Medio cielo" : PN[k];
const PGX = k => k === "asc" ? "AC" : k === "mc" ? "MC" : PG[k];
const ATONO = {0:"se funde con", 60:"abre una oportunidad suave con", 90:"pone en tensión", 120:"armoniza con", 180:"se enfrenta a"};
function cartaDe(o){
  const m = (o.f || "").match(/^(\d{4})-(\d{2})-(\d{2})$/); if (!m) return null;
  const c = o.c || ciudadActual(), [hh, mm] = (o.hu ? o.h : "12:00").split(":").map(Number);
  const date = zonaUTC(+m[1], +m[2], +m[3], hh || 0, mm || 0, c.tz), P = planetas(date), ang = o.hu ? angulos(date, c.lat, c.lon) : null;
  if (ang){ P.asc = ang.asc; P.mc = ang.mc; }
  return {P, ang, date, c};
}
function cruzados(A, B, ka, kb, f = 1){
  const out = [];
  ka.forEach(a => kb.forEach(b => {
    const d = Math.abs(N360(A[a] - B[b] + 180) - 180), t = ASPS.find(t => Math.abs(d - t[0]) <= t[3] * f);
    if (t) out.push({a, b, t, orb:Math.abs(d - t[0])});
  }));
  return out.sort((x, y) => x.orb - y.orb);
}
// rueda doble: dentro A, fuera B
function biSVG(A, B, ang, asp, la, lb){
  const cx = 170, cy = 170, rot = ang ? ang.asc : 0;
  const pt = (lon, r) => { const a = Math.PI + (lon - rot) * D2R; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
  let h = `<circle cx="${cx}" cy="${cy}" r="164" class="cw-o"/><circle cx="${cx}" cy="${cy}" r="140" class="cw-o"/><circle cx="${cx}" cy="${cy}" r="106" class="cw-i"/><circle cx="${cx}" cy="${cy}" r="72" class="cw-i"/>`;
  D.astro.signos.forEach((s, i) => { const [x1, y1] = pt(i * 30, 140), [x2, y2] = pt(i * 30, 164), [tx, ty] = pt(i * 30 + 15, 152);
    h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="cw-o"/><text x="${tx}" y="${ty}" class="cw-z" style="fill:${EL_C[s.el]}">${s.g}</text>`; });
  if (ang) [ang.asc, ang.mc].forEach(l => { const [x2, y2] = pt(l, 72), [x1, y1] = pt(l, 140); h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="cw-ax"/>`; });
  asp.forEach(a => { if (!a.t[0]) return; const [x1, y1] = pt(A[a.a], 70), [x2, y2] = pt(B[a.b], 70); h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="cw-as" style="stroke:${a.t[4]}"/>`; });
  const ring = (P, r0, r1, cls) => { const ks = ORDEN_P.slice().sort((a, b) => P[a] - P[b]), pos = {}; let last = -99;
    ks.forEach(k => { let l = P[k]; if (l - last < 9) l = last + 9; pos[k] = l; last = l; });
    ks.forEach(k => { const [x, y] = pt(pos[k], r0), [x0, y0] = pt(P[k], r1), [x1, y1] = pt(P[k], r1 - 6);
      h += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="cw-tk"/><text x="${x}" y="${y}" class="cw-p ${cls}${P.retro?.includes(k) ? " r" : ""}">${PG[k]}</text>`; }); };
  ring(A, 89, 106, "in"); ring(B, 123, 140, "out");
  return `<div class="zwrap"><svg viewBox="0 0 340 340" class="cwheel bi" role="img" aria-label="Rueda doble: ${esc(la)} dentro, ${esc(lb)} fuera">${h}</svg></div>
    <div class="bi-ley"><span><i class="in"></i>${esc(la)} (anillo interior)</span><span><i class="out"></i>${esc(lb)} (anillo exterior)</span></div>`;
}

/* ═══════════════ TRÁNSITOS ═══════════════ */
const ORB_T = {sol:1, mercurio:1, venus:1, marte:1, jupiter:1.5, saturno:1.5, urano:1.5, neptuno:1.5, pluton:1.5};
const TK = ["sol", "mercurio", "venus", "marte", "jupiter", "saturno", "urano", "neptuno", "pluton"];
const fCorta = d => d.toLocaleDateString(PREF.lang === "en" ? "en" : "es", {day:"numeric", month:"short", year:"numeric"});
function ventana(t, nLon, a0, lim, now){
  const orb = dt => { const d = Math.abs(N360(geoLon(t, dt) - nLon + 180) - 180); return Math.abs(d - a0); };
  const max = {sol:20, mercurio:60, venus:80, marte:120, jupiter:300, saturno:400, urano:600, neptuno:700, pluton:800}[t], step = t === "sol" || t === "mercurio" || t === "venus" ? 1 : t === "marte" ? 2 : 5;
  let i0 = 0, i1 = 0, best = orb(now), bd = now;
  for (let i = step; i <= max; i += step){ const dt = new Date(now - i * 864e5), o = orb(dt); if (o > lim) break; i0 = i; if (o < best){ best = o; bd = dt; } }
  for (let i = step; i <= max; i += step){ const dt = new Date(+now + i * 864e5), o = orb(dt); if (o > lim) break; i1 = i; if (o < best){ best = o; bd = dt; } }
  return {desde:new Date(now - i0 * 864e5), hasta:new Date(+now + i1 * 864e5), exacto:bd};
}
function renderTransitos(){
  const N = cartaDe(CN), B = $("#panelB");
  if (!N){ B.innerHTML = `<p class="hint">Los tránsitos comparan el cielo de hoy con tu carta natal. Primero guarda tu fecha de nacimiento en la carta natal: se queda solo en este dispositivo.</p><div class="ds-acts tir-acts"><button class="btn pri" data-sec="carta">IR A LA CARTA NATAL</button></div>`;
    B.onclick = e => { if (e.target.closest("[data-sec]")) togglePanel("carta", true); }; return; }
  const now = new Date(), T = planetas(now), NK = ORDEN_P.concat(N.ang ? ["asc", "mc"] : []);
  const act = [];
  TK.forEach(t => NK.forEach(n => { const d = Math.abs(N360(T[t] - N.P[n] + 180) - 180); ASPS.forEach(a => { const o = Math.abs(d - a[0]); if (o <= ORB_T[t]) act.push({t, n, a, o, w:ventana(t, N.P[n], a[0], ORB_T[t], now)}); }); }));
  act.sort((x, y) => TK.indexOf(y.t) - TK.indexOf(x.t) || x.o - y.o);
  // momentos exactos en los próximos 90 días
  const prox = [];
  let prev = null;
  for (let i = 0; i <= 90; i++){
    const dt = new Date(+now + i * 864e5), cur = {};
    TK.forEach(t => cur[t] = geoLon(t, dt));
    if (prev) TK.forEach(t => NK.forEach(n => ASPS.forEach(a => (a[0] === 0 || a[0] === 180 ? [a[0]] : [a[0], -a[0]]).forEach(sg => {
      const s0 = N360(prev[t] - N.P[n] - sg + 180) - 180, s1 = N360(cur[t] - N.P[n] - sg + 180) - 180;
      if (Math.abs(s0) < 6 && Math.abs(s1) < 6 && Math.sign(s0) !== Math.sign(s1)) prox.push({t, n, a, d:dt});
    }))));
    prev = cur;
  }
  const lu = signOf(T.luna).s, casa = N.ang ? Math.floor(N360(T.luna - Math.floor(N.ang.asc / 30) * 30) / 30) + 1 : null;
  const frase = x => `${PN[x.t]} ${ATONO[x.a[0]]} tu ${PNX(x.n)} natal: según la tradición, ${PTEMA[x.t]} ${x.a[0] === 90 || x.a[0] === 180 ? "presionan sobre" : "se suman a"} ${PTEMA[x.n]}.`;
  B.innerHTML = `<p class="hint">Qué planetas del cielo actual forman aspectos con los de tu nacimiento, y durante cuánto tiempo. Es el método de predicción más usado en la astrología moderna; es un sistema simbólico sin respaldo científico.</p>
    <div class="nat-hero"><span class="lb">HOY · ${esc(fCorta(now).toUpperCase())}</span><h3>☽ La Luna en ${esc(lu.n)}${casa ? ` · tu casa ${casa}` : ""}</h3><p>La Luna recorre toda tu carta en unos 27 días y marca el tono de cada jornada. Los tránsitos de los planetas lentos duran meses y son los que la tradición considera importantes.</p></div>
    ${biSVG(N.P, T, N.ang, cruzados(N.P, T, ORDEN_P, TK, .25), "Tu carta", "El cielo de hoy")}
    <div class="grp"><span>TRÁNSITOS ACTIVOS · ${act.length}</span></div>
    <div class="pad2">${act.map(x => `<div class="tr-i" style="--c:${x.a[4]}"><b>${PG[x.t]} ${PN[x.t]} ${x.a[2]} ${PGX(x.n)} ${PNX(x.n)}</b><span>${esc(x.a[1].toLowerCase())} · orbe ${x.o.toFixed(1)}° · del ${esc(fCorta(x.w.desde))} al ${esc(fCorta(x.w.hasta))}, exacto hacia el ${esc(fCorta(x.w.exacto))}</span><p>${esc(frase(x))}</p></div>`).join("") || '<p class="hint">Ningún planeta forma ahora un aspecto exacto (menos de 1,5°) con tu carta.</p>'}</div>
    <div class="grp"><span>PRÓXIMOS 90 DÍAS</span></div>
    <div class="pad2">${prox.slice(0, 24).map(x => `<div class="link"><b style="color:var(--au);width:96px;flex:none">${esc(fCorta(x.d))}</b><span>${PG[x.t]} ${PN[x.t]} ${x.a[2]} ${PGX(x.n)} ${PNX(x.n)}</span><i>${esc(x.a[1].toLowerCase())}</i></div>`).join("") || '<p class="hint">Sin aspectos exactos en los próximos tres meses.</p>'}</div>
    <p class="hint">Orbes: 1° para el Sol y los planetas rápidos, 1,5° para los lentos. Los retrógrados pueden hacer que un mismo tránsito se repita hasta tres veces. Fechas aproximadas a uno o dos días.</p>
    <div class="ds-acts tir-acts"><button class="btn" data-sec="carta">CAMBIAR MIS DATOS</button></div>`;
  B.onclick = e => { if (e.target.closest("[data-sec]")) togglePanel("carta", true); };
}

/* ═══════════════ SINASTRÍA ═══════════════ */
const SIN = Object.assign({na:"", n:"", f:"", h:"12:00", c:null, hu:true}, JSON.parse(localStorage.getItem("arcanum.sin") || "{}"));
const sinSave = () => localStorage.setItem("arcanum.sin", JSON.stringify(SIN));
const SIN_CLAS = {"luna-sol":"El Sol de una persona con la Luna de la otra es el vínculo clásico: Ptolomeo, en el libro IV del Tetrabiblos, ya juzgaba la armonía de un matrimonio por cómo se miraban los luminares de los dos.",
  "luna-luna":"Dos Lunas en aspecto: ritmos emocionales y costumbres que se reconocen.", "marte-venus":"Venus y Marte cruzados: la atracción por excelencia en la astrología moderna.",
  "sol-sol":"Dos Soles en aspecto: voluntades que se suman o compiten.", "sol-venus":"Venus sobre el Sol: aprecio y afecto espontáneo.", "luna-venus":"Venus y Luna: ternura y cuidado mutuo.",
  "mercurio-mercurio":"Dos Mercurios: la facilidad o la dificultad para entenderse al hablar.", "saturno-sol":"Saturno sobre el Sol: compromiso y estructura, a veces sentidos como freno.",
  "luna-saturno":"Saturno sobre la Luna: estabilidad, o frialdad si el aspecto es tenso.", "saturno-venus":"Saturno y Venus: el amor que se pone a prueba con el tiempo.", "jupiter-sol":"Júpiter sobre el Sol: generosidad; uno hace crecer al otro."};
function renderSinastria(){
  const A = cartaDe(CN), Bc = cartaDe(SIN), Pn = $("#panelB");
  const na = SIN.na || "Persona A", nb = SIN.n || "Persona B";
  let out = "";
  if (A && Bc){
    const asp = cruzados(A.P, Bc.P, ORDEN_P, ORDEN_P, .75), arm = asp.filter(a => a.t[0] === 60 || a.t[0] === 120).length, ten = asp.filter(a => a.t[0] === 90 || a.t[0] === 180).length;
    const tri = C => `☉ ${signOf(C.P.sol).s.n} · ☽ ${signOf(C.P.luna).s.n}${C.ang ? " · AC " + signOf(C.ang.asc).s.n : ""}`;
    const key = (a, b) => [a, b].sort().join("-");
    out = `<div class="sin-pair"><div><span class="lb">${esc(na.toUpperCase())}</span><b>${esc(tri(A))}</b></div><div><span class="lb">${esc(nb.toUpperCase())}</span><b>${esc(tri(Bc))}</b></div></div>
      ${biSVG(A.P, Bc.P, A.ang, asp.slice(0, 18), na, nb)}
      <div class="dia-st"><div><b>${asp.length}</b><span>aspectos</span></div><div><b>${arm}</b><span>armónicos</span></div><div><b>${ten}</b><span>tensos</span></div></div>
      <div class="grp"><span>LOS VÍNCULOS CLÁSICOS</span></div>
      <div class="pad2">${asp.filter(a => SIN_CLAS[key(a.a, a.b)]).map(a => `<div class="tr-i" style="--c:${a.t[4]}"><b>${PG[a.a]} ${PN[a.a]} de ${esc(na)} ${a.t[2]} ${PG[a.b]} ${PN[a.b]} de ${esc(nb)}</b><span>${esc(a.t[1].toLowerCase())} · orbe ${a.orb.toFixed(1)}°</span><p>${esc(SIN_CLAS[key(a.a, a.b)])}</p></div>`).join("") || '<p class="hint">Ninguno de los vínculos clásicos (Sol, Luna, Venus, Marte, Saturno) forma aspecto.</p>'}</div>
      <div class="grp"><span>TODOS LOS ASPECTOS CRUZADOS</span></div>
      <div class="pad2">${asp.slice(0, 30).map(a => `<div class="link"><span class="k" style="background:${a.t[4]}"></span><b>${PG[a.a]} ${PN[a.a]} ${a.t[2]} ${PG[a.b]} ${PN[a.b]}</b><i>${esc(a.t[1].toLowerCase())} · ${a.orb.toFixed(1)}°</i></div>`).join("")}</div>
      <p class="hint">Contar aspectos armónicos y tensos no mide la compatibilidad de nadie: la astrología no ha superado ninguna prueba controlada sobre parejas. Úsalo como un juego simbólico.</p>`;
  }
  Pn.innerHTML = `<p class="hint">La sinastría superpone las cartas natales de dos personas y busca los aspectos entre los planetas de una y los de la otra. Los datos se guardan solo en este dispositivo.</p>
    <div class="grp"><span>PERSONA A · TU CARTA NATAL</span></div>
    <div class="fld cn-f"><div><label class="lb" for="snNa">Nombre</label><input id="snNa" type="text" maxlength="30" placeholder="Persona A" value="${esc(SIN.na)}"></div><div><span class="lb">&nbsp;</span><button class="btn" data-sec="carta">${A ? "CAMBIAR SUS DATOS" : "AÑADIR SUS DATOS"}</button></div></div>
    ${A ? `<p class="fnote pad2">Nacimiento: ${esc(CN.f)}${CN.hu ? " · " + esc(CN.h) : ""} · ${esc((CN.c || ciudadActual()).n)}</p>` : `<p class="hint">Primero guarda una fecha en la carta natal.</p>`}
    <div class="grp"><span>PERSONA B</span></div>
    <div class="fld cn-f"><div><label class="lb" for="snN">Nombre</label><input id="snN" type="text" maxlength="30" placeholder="Persona B" value="${esc(SIN.n)}"></div><div><label class="lb" for="snF">Fecha</label><input id="snF" type="date" min="1800-01-01" max="2050-12-31" value="${esc(SIN.f)}"></div></div>
    <div class="fld cn-f"><div><label class="lb" for="snH">Hora local</label><input id="snH" type="time" value="${esc(SIN.h)}"${SIN.hu ? "" : " disabled"}></div><div><label class="lb" for="snC">Lugar</label>${ciudadSel("snC", SIN.c || ciudadActual())}</div></div>
    <div class="chips"><button class="${SIN.hu ? "" : "on"}" id="snNoH">No sé su hora</button></div>
    <div id="snR">${out || (A ? '<p class="hint">Añade la fecha de nacimiento de la persona B.</p>' : "")}</div>`;
  const up = (k, v) => { SIN[k] = v; sinSave(); renderSinastria(); };
  $("#snNa").onchange = e => up("na", e.target.value.trim());
  $("#snN").onchange = e => up("n", e.target.value.trim());
  $("#snF").onchange = e => up("f", e.target.value);
  $("#snH").onchange = e => up("h", e.target.value);
  $("#snC").onchange = e => up("c", ciudadDe(e.target.value) || SIN.c);
  $("#snNoH").onclick = () => up("hu", !SIN.hu);
  Pn.onclick = e => { if (e.target.closest("[data-sec]")) togglePanel("carta", true); };
}

/* ═══════════════ CALENDARIO EXPORTABLE (.ics) ═══════════════ */
const icsTxt = s => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
function icsFold(l){ const o = []; while (l.length > 70){ o.push(l.slice(0, 70)); l = " " + l.slice(70); } o.push(l); return o.join("\r\n"); }
function icsCal(meses){
  const c = ciudadActual(), z = d => d.toISOString().replace(/[-:]/g, "").replace(/\.\d+/, ""), stamp = z(new Date());
  const ymd = (y, m, d) => `${y}${String(m).padStart(2, "0")}${String(d).padStart(2, "0")}`;
  const L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ARCANUM//Calendario del cielo//ES", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "X-WR-CALNAME:ARCANUM · Cielo"];
  let n = 0;
  meses.forEach(([y, m]) => {
    const ev = eventosMes(y, m, c.tz);
    Object.entries(ev).forEach(([d, es]) => es.forEach(e => {
      n++;
      L.push("BEGIN:VEVENT", `UID:${ymd(y, m, d)}-${n}-${e.k}@arcanum`, `DTSTAMP:${stamp}`);
      if (e.t) L.push(`DTSTART:${z(e.t)}`, `DTEND:${z(new Date(+e.t + 1800000))}`);
      else { const nx = new Date(Date.UTC(y, m - 1, +d + 1)); L.push(`DTSTART;VALUE=DATE:${ymd(y, m, d)}`, `DTEND;VALUE=DATE:${ymd(nx.getUTCFullYear(), nx.getUTCMonth() + 1, nx.getUTCDate())}`); }
      L.push(icsFold("SUMMARY:" + icsTxt(e.g + " " + e.n + (e.ecl ? " · " + e.ecl : ""))), icsFold("DESCRIPTION:" + icsTxt("Calculado por ARCANUM para la zona horaria " + c.tz + "." + (e.ecl ? " Eclipse posible: confírmalo en un almanaque." : ""))), "TRANSP:TRANSPARENT", "END:VEVENT");
    }));
  });
  L.push("END:VCALENDAR");
  return {txt:L.join("\r\n") + "\r\n", n};
}
const _renderCalendario = renderCalendario;
renderCalendario = function(){
  _renderCalendario();
  const acts = $("#panelB .ds-acts"); if (!acts) return;
  acts.insertAdjacentHTML("beforeend", `<button class="btn" id="icsM">AÑADIR ESTE MES A MI CALENDARIO</button><button class="btn" id="icsY">LOS PRÓXIMOS 12 MESES (.ics)</button>`);
  const go = (meses, name) => { const r = icsCal(meses); descargar(new Blob([r.txt], {type:"text/calendar"}), name); toast(`${r.n} acontecimientos guardados en ${name}`); };
  $("#icsM").onclick = () => { const [y, m] = CALM; go([[y, m]], `arcanum-${y}-${String(m).padStart(2, "0")}.ics`); };
  $("#icsY").onclick = e => { const b = e.currentTarget; b.textContent = "CALCULANDO…"; setTimeout(() => { let [y, m] = CALM; const ms = []; for (let i = 0; i < 12; i++){ ms.push([y, m]); if (++m > 12){ m = 1; y++; } } go(ms, `arcanum-cielo-${ms[0][0]}.ics`); b.textContent = "LOS PRÓXIMOS 12 MESES (.ics)"; }, 30); };
  acts.insertAdjacentHTML("afterend", `<p class="hint">El archivo .ics se abre con Google Calendar, el calendario del iPhone u Outlook: en el móvil, tócalo después de descargarlo; en Google Calendar, usa Configuración → Importar y exportar.</p>`);
};

/* ═══════════════ TEXTOS ORIGINALES ═══════════════ */
// Traducciones de ARCANUM a partir de originales y versiones de dominio público. Notas: {índice de párrafo: [[texto, destino]]}
const LECT = [
  {id:"esmeralda", x:"esmeralda", p:"hermes", n:"Tabla de Esmeralda", au:"Atribuida a Hermes Trismegisto", f:"Versión latina medieval (s. XII)", src:"Traducción de ARCANUM a partir de la versión latina recogida por Hortulano (s. XIV).",
    par:["Es verdad, sin mentira, cierto y verdaderísimo.",
      "Lo que está abajo es como lo que está arriba, y lo que está arriba es como lo que está abajo, para realizar los milagros de una sola cosa.",
      "Y así como todas las cosas provinieron del Uno, por la meditación del Uno, así todas las cosas nacieron de esta cosa única, por adaptación.",
      "Su padre es el Sol, su madre la Luna; el viento la llevó en su vientre; su nodriza es la tierra.",
      "Es el padre de todo el telesma del mundo entero. Su fuerza es íntegra si se vuelve hacia la tierra.",
      "Separarás la tierra del fuego, lo sutil de lo denso, suavemente y con gran ingenio.",
      "Asciende de la tierra al cielo y de nuevo desciende a la tierra, y recibe la fuerza de las cosas superiores y de las inferiores. Así tendrás la gloria del mundo entero, y por ello toda oscuridad huirá de ti.",
      "Esta es la fuerza fuerte de toda fortaleza, porque vencerá toda cosa sutil y penetrará toda cosa sólida. Así fue creado el mundo. De aquí saldrán admirables adaptaciones, cuyo modo es este.",
      "Por eso me llaman Hermes Trismegisto, pues poseo las tres partes de la filosofía del mundo entero. Se ha cumplido lo que dije de la operación del Sol."],
    notas:{1:[["La frase más citada del esoterismo occidental: la correspondencia entre el macrocosmos y el microcosmos.", "c:herm"]], 3:[["Los alquimistas leyeron el Sol y la Luna como el azufre y el mercurio filosóficos, los dos principios de la materia.", "c:alq"]], 4:[["«Telesma» es una palabra griega rara (perfección, consagración) de la que deriva «talismán».", ""]], 5:[["La separación de lo sutil y lo denso se convirtió en una operación de laboratorio: la destilación.", ""]], 8:[["El texto explica él mismo el epíteto «tres veces grande». Isaac Newton hizo su propia traducción inglesa hacia 1680.", "p:newton"]]}},
  {id:"poimandres", x:"corpus", p:"hermes", n:"Poimandres (Corpus Hermeticum I)", au:"Anónimo, atribuido a Hermes Trismegisto", f:"Griego, s. I–III", src:"Traducción de ARCANUM a partir del griego y de la versión inglesa de G. R. S. Mead (1906).",
    par:["Una vez, mientras meditaba sobre las cosas que son y mi pensamiento se elevaba muy alto, con los sentidos del cuerpo adormecidos como les ocurre a quienes caen en un sueño pesado por exceso de comida o por cansancio, me pareció que un ser enorme, de tamaño sin medida, me llamaba por mi nombre y me decía: «¿Qué quieres oír y ver, y qué deseas aprender y conocer?».",
      "Yo le dije: «¿Quién eres tú?». «Yo soy Poimandres», respondió, «el Intelecto de la Soberanía. Sé lo que quieres y estoy contigo en todas partes».",
      "Yo dije: «Quiero aprender las cosas que son, comprender su naturaleza y conocer a Dios». Y él me dijo: «Ten presente en tu mente todo lo que quieras aprender, y yo te enseñaré».",
      "Dicho esto, cambió de aspecto, y al instante todo se me abrió de golpe. Vi una visión sin límites: todo se había vuelto luz, serena y alegre, y al verla me enamoré de ella.",
      "Poco después, en una parte, apareció una oscuridad que tendía hacia abajo, temible y sombría, enroscada en espirales como una serpiente."],
    notas:{1:[["«Poimandres» se ha interpretado como «pastor de hombres» en griego, o como una expresión copta: «el conocimiento de Ra».", ""], ["El «Intelecto» traduce el griego <i>nous</i>, la mente divina.", ""]], 3:[["La luz y la oscuridad abren un relato de la creación que recuerda al Génesis; el tratado mezcla ideas griegas, judías y egipcias.", "c:herm"]], 4:[["Marsilio Ficino tradujo este tratado al latín en 1463 con el título <i>Pimander</i>, y dio nombre a toda la colección.", "p:ficino"]]}},
  {id:"hacerse-dios", x:"corpus", p:"hermes", n:"«Hazte igual a Dios» (Corpus Hermeticum XI)", au:"Anónimo, atribuido a Hermes Trismegisto", f:"Griego, s. I–III", src:"Traducción de ARCANUM a partir del griego y de la versión de Mead (1906), § 20.",
    par:["Si no te haces igual a Dios, no puedes comprender a Dios, porque lo semejante se comprende por lo semejante.",
      "Crece hasta una grandeza sin medida; libérate de todo cuerpo; elévate por encima de todo tiempo; hazte Eternidad, y comprenderás a Dios.",
      "No pienses que hay nada imposible para ti: considérate inmortal y capaz de comprenderlo todo, todo arte, toda ciencia, el carácter de todo ser vivo.",
      "Sube más alto que toda altura y desciende más hondo que toda profundidad. Reúne en ti las sensaciones de todo lo creado, del fuego y del agua, de lo seco y lo húmedo. Imagina que estás en todas partes a la vez, en la tierra, en el mar, en el cielo; que aún no has nacido, que estás en el vientre, que eres joven, que eres viejo, que has muerto, que estás más allá de la muerte.",
      "Si abarcas con el pensamiento todo esto a la vez, tiempos, lugares, cosas, cualidades y cantidades, podrás comprender a Dios."],
    notas:{0:[["El principio de que «lo semejante conoce lo semejante» viene de Empédocles y Platón.", ""]], 3:[["Frances Yates vio en este pasaje la raíz del arte de la memoria de Giordano Bruno: reflejar el universo entero dentro de la mente.", "p:bruno"]]}},
  {id:"estatuas", x:"asclepio", p:"hermes", n:"Las estatuas animadas (Asclepio)", au:"Anónimo, hermético", f:"Latín, s. III–IV", src:"Traducción de ARCANUM a partir del texto latino, §§ 23–24.",
    par:["Y puesto que hemos llegado a hablar del parentesco y la comunión entre los hombres y los dioses, reconoce, Asclepio, el poder y la fuerza del hombre: así como el Señor y Padre es el creador de los dioses celestes, así el hombre es el artífice de los dioses que habitan en los templos, contentos con la cercanía de los hombres.",
      "—¿Hablas de las estatuas, Trismegisto?",
      "—De las estatuas, Asclepio. Estatuas animadas, llenas de sentido y de espíritu, que hacen tantas y tan grandes cosas; estatuas que conocen el futuro y lo predicen por suertes, por sueños y de muchas otras maneras; que causan enfermedades a los hombres y las curan, según el mérito de cada uno.",
      "¿No sabes, Asclepio, que Egipto es la imagen del cielo, o mejor dicho, el lugar al que se trasladan y descienden todas las cosas que se gobiernan en el cielo? Y si hay que decir la verdad, nuestra tierra es el templo del mundo entero."],
    notas:{0:[["Pico della Mirandola abrió su <i>Discurso</i> citando otro pasaje de este diálogo: «gran milagro es el hombre».", "p:pico"]], 2:[["San Agustín condenó este pasaje en <i>La ciudad de Dios</i> (libro VIII) como prueba de idolatría demoníaca.", ""]], 3:[["Sigue un lamento por la futura ruina de Egipto que los lectores renacentistas tomaron por una profecía.", ""]]}},
  {id:"pico", x:null, p:"pico", n:"Discurso sobre la dignidad del hombre", au:"Giovanni Pico della Mirandola", f:"Latín, 1486", src:"Traducción de ARCANUM a partir del latín de la <i>Oratio</i>.",
    par:["Ya el sumo Padre, Dios arquitecto, había construido según las leyes de su arcana sabiduría esta casa del mundo que vemos. Pero, acabada la obra, deseaba el Artífice que hubiera alguien capaz de apreciar la razón de una obra tan grande, de amar su belleza y de admirar su grandeza.",
      "Decidió por fin el óptimo Artífice que aquel a quien no podía darle nada propio tuviera en común todo cuanto había dado a cada uno de los demás. Tomó, pues, al hombre, obra de naturaleza indefinida, lo colocó en el centro del mundo y le habló así:",
      "«No te he dado, Adán, ni un puesto determinado, ni un aspecto propio, ni una función peculiar, para que el puesto, el aspecto y las funciones que desees los tengas y poseas por tu propia decisión y elección. La naturaleza de los demás seres está contenida en las leyes que les he prescrito. Tú, sin ningún límite que te constriña, la determinarás según tu propio arbitrio, en cuyas manos te he puesto.",
      "Te coloqué en el centro del mundo para que desde allí observaras con más comodidad todo lo que hay en él. No te hice ni celeste ni terreno, ni mortal ni inmortal, para que tú mismo, como libre y soberano escultor de ti mismo, te des la forma que prefieras.",
      "Podrás degenerar en las cosas inferiores, que son las bestias; podrás regenerarte, si así lo decides, en las realidades superiores, que son divinas»."],
    notas:{0:[["Pico tenía veintitrés años. Escribió el discurso para presentar en Roma sus 900 tesis, que mezclaban cábala, hermetismo y teología.", "c:cab"]], 2:[["El papa Inocencio VIII condenó trece de las tesis en 1487 y el debate nunca llegó a celebrarse.", ""]], 4:[["Pico fue el primer cristiano que defendió que la cábala confirmaba el cristianismo: nacía la cábala cristiana.", "c:cab"]]}},
  {id:"agrippa", x:"occulta", p:"agrippa", n:"Los tres mundos (De occulta philosophia, I, 1)", au:"Heinrich Cornelius Agrippa", f:"Latín, 1533", src:"Traducción de ARCANUM a partir del latín y de la versión inglesa de J. F. (1651).",
    par:["Puesto que hay un mundo triple, elemental, celeste e intelectual, y cada inferior es gobernado por su superior y recibe la influencia de sus virtudes, de modo que el arquetipo y supremo artífice nos transmite las virtudes de su omnipotencia por medio de los ángeles, los cielos, las estrellas, los elementos, los animales, las plantas, los metales y las piedras, para cuyo servicio lo hizo y creó todo,",
      "los sabios no consideran irracional que podamos ascender por esos mismos grados, a través de cada uno de los mundos, hasta el mismo mundo arquetipo, autor de todas las cosas y causa primera, del que todas las cosas son y proceden;",
      "y que podamos gozar no solo de las virtudes que ya están en las cosas más excelentes, sino también atraer otras nuevas desde lo alto.",
      "Por eso buscan las virtudes del mundo elemental con la ayuda de la medicina y de la filosofía natural; las del mundo celeste, con la astrología y las matemáticas; y confirman y fortalecen todo ello con las ceremonias sagradas de las religiones."],
    notas:{0:[["Los tres libros de la obra siguen estos tres mundos: magia natural, magia celeste y magia ceremonial.", ""]], 3:[["Agrippa escribió una primera versión hacia 1510 y la publicó en 1533, tres años después de haber renegado de las ciencias ocultas en <i>De vanitate</i>.", "x:occulta"]]}},
  {id:"levi", x:"dogma", p:"levi", n:"Una doctrina siempre oculta (Dogma y ritual de la alta magia)", au:"Éliphas Lévi", f:"Francés, 1854", src:"Traducción de ARCANUM a partir del francés de la introducción.",
    par:["Tras el velo de todas las alegorías hieráticas y místicas de los antiguos dogmas, bajo las tinieblas y las pruebas extrañas de todas las iniciaciones, bajo el sello de todas las escrituras sagradas;",
      "en las ruinas de Nínive o de Tebas, en las piedras carcomidas de los templos antiguos y en el rostro ennegrecido de las esfinges de Asiria o de Egipto; en las pinturas monstruosas o maravillosas que traducen para los creyentes de la India las páginas sagradas de los Vedas; en los extraños emblemas de nuestros viejos libros de alquimia; en las ceremonias de recepción de todas las sociedades misteriosas,",
      "se encuentran las huellas de una doctrina siempre la misma y siempre cuidadosamente oculta."],
    notas:{2:[["La idea de una sola sabiduría secreta detrás de todas las religiones (la «filosofía perenne») sería el punto de partida de la teosofía y de la Golden Dawn.", "c:teos"]], 1:[["En este mismo libro, Lévi asoció por primera vez los 22 arcanos mayores con las 22 letras hebreas.", "a:mago"]]}},
  {id:"kybalion", x:"kybalion", p:null, n:"Los siete principios (El Kybalion)", au:"«Tres Iniciados» (probablemente William Walker Atkinson)", f:"Inglés, 1908", src:"Traducción de ARCANUM a partir de la primera edición (Chicago, 1908), de dominio público.",
    par:["Mentalismo. El Todo es Mente; el universo es mental.",
      "Correspondencia. Como es arriba, es abajo; como es abajo, es arriba.",
      "Vibración. Nada está quieto; todo se mueve; todo vibra.",
      "Polaridad. Todo es doble; todo tiene dos polos; todo tiene su par de opuestos. Los opuestos son idénticos en naturaleza, pero distintos en grado.",
      "Ritmo. Todo fluye y refluye; todo tiene sus mareas; todo sube y baja. La medida del vaivén hacia la derecha es la medida del vaivén hacia la izquierda.",
      "Causa y efecto. Toda causa tiene su efecto; todo efecto tiene su causa; todo sucede de acuerdo con una ley. El azar no es más que el nombre de una ley que no se conoce.",
      "Género. El género está en todo; todo tiene sus principios masculino y femenino."],
    notas:{0:[["Aunque se presenta como antigua sabiduría hermética, el libro pertenece al Nuevo Pensamiento estadounidense de principios del siglo XX.", "x:kybalion"]], 1:[["Es la única de las siete máximas que procede de verdad de un texto hermético: la Tabla de Esmeralda.", "x:esmeralda"]]}}
];
let LEC = null;
function renderLecturas(){
  const B = $("#panelB");
  if (!LEC){
    B.innerHTML = `<p class="hint">Fragmentos de textos fundamentales, traducidos para ARCANUM a partir de originales de dominio público, con notas que explican el contexto y enlazan con las fichas.</p>` +
      LECT.map(l => `<button class="item lec-i" data-lec="${l.id}"><span class="av bk">${esc(l.n[0] === "«" ? l.n[1] : l.n[0])}</span><span class="tx"><b>${esc(l.n)}</b><span>${esc(l.au)} · ${esc(l.f)}</span></span><span class="ct">${l.par.length} §</span></button>`).join("") +
      `<div class="ds-acts tir-acts"><button class="btn" data-sec="biblioteca">VER TODA LA BIBLIOTECA</button></div>`;
  } else {
    const l = LECT.find(x => x.id === LEC);
    B.innerHTML = `<div class="lec"><button class="btn" data-lec="">← TODOS LOS TEXTOS</button>
      <span class="lb">${esc(l.f.toUpperCase())}</span><h2>${esc(l.n)}</h2><p class="lec-au">${esc(l.au)}</p>
      ${l.par.map((t, i) => `<p class="lec-p">${esc(t)}</p>${(l.notas[i] || []).map(([nt, go]) => `<aside class="lec-n">${nt}${go ? ` <button class="cl" data-go="${go}">ver ficha →</button>` : ""}</aside>`).join("")}`).join("")}
      <p class="fnote">${l.src}</p>
      <div class="ds-acts tir-acts" style="padding:8px 0">${l.x ? `<button class="btn" data-go="x:${l.x}">FICHA DEL TEXTO</button>` : ""}${l.p ? `<button class="btn" data-go="p:${l.p}">FICHA DEL AUTOR</button>` : ""}${LECT.indexOf(l) < LECT.length - 1 ? `<button class="btn pri" data-lec="${LECT[LECT.indexOf(l) + 1].id}">SIGUIENTE TEXTO →</button>` : ""}</div></div>`;
    if (typeof glLink === "function") glLink(B.querySelector(".lec"));
    progReg("lect:" + l.id);
  }
  B.onclick = e => {
    const b = e.target.closest("[data-lec],[data-go],[data-sec]"); if (!b) return;
    if (b.dataset.sec){ togglePanel(b.dataset.sec, true); return; }
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); if (k === "c") togglePanel("corrientes", true); else if (IDX[k]?.[id] || k === "a") open(k, id); return; }
    LEC = b.dataset.lec || null; renderLecturas(); B.scrollTop = 0;
  };
}
const _dsTexto = dsTexto;
dsTexto = function(id, B){
  _dsTexto(id, B);
  const ls = LECT.filter(l => l.x === id); if (!ls.length) return;
  B.querySelector(".ds-acts")?.insertAdjacentHTML("afterbegin", ls.map(l => `<button class="btn pri" data-lecgo="${l.id}">LEER: ${esc(l.n.split(" (")[0].toUpperCase())}</button>`).join(""));
  B.querySelectorAll("[data-lecgo]").forEach(b => b.onclick = e => { e.stopPropagation(); LEC = b.dataset.lecgo; togglePanel("lecturas", true); });
};

/* ═══════════════ LUGARES QUE SE PUEDEN VISITAR ═══════════════ */
// a = abierto al público · r = ruinas o yacimiento visitable · x = solo por fuera · n = desaparecido o privado
const VISITA = {
  alejandria:["r", "La biblioteca antigua no se conserva. Se visitan las ruinas del Serapeo, con la llamada columna de Pompeyo, y la Bibliotheca Alexandrina moderna (2002)."],
  hermopolis:["r", "Yacimiento de El Ashmunein, cerca de Mallawi, con dos babuinos colosales de Thot. Cerca está la necrópolis de Tuna el-Gebel."],
  nagHammadi:["n", "No hay nada que ver en el lugar del hallazgo; los códices se conservan en el Museo Copto de El Cairo."],
  guiza:["a", "Meseta abierta al público con entrada; se puede entrar en la Gran Pirámide con un billete aparte."],
  cairo:["n", "El piso donde Crowley recibió el Libro de la Ley no se ha identificado con certeza."],
  delfos:["r", "Yacimiento y museo arqueológico, Patrimonio de la Humanidad, a unas dos horas y media de Atenas."],
  eleusis:["r", "Yacimiento arqueológico y museo en la actual Elefsina, a las afueras de Atenas."],
  crotona:["r", "No queda nada de la escuela pitagórica. En Capo Colonna se alza la única columna del templo de Hera Lacinia, y la ciudad tiene museo arqueológico."],
  careggi:["x", "La villa medicea pertenece a la región de Toscana y se abre solo en ocasiones; forma parte de las villas Médici declaradas Patrimonio de la Humanidad."],
  campofiori:["a", "Plaza pública de Roma con mercado por las mañanas. La estatua de Giordano Bruno, de 1889, mira al Vaticano."],
  bomarzo:["a", "El «Parque de los Monstruos» es privado y abre todo el año con entrada."],
  cefalu:["n", "La casa de la Abadía de Thelema está en ruinas, en terreno privado; los frescos de Crowley casi han desaparecido."],
  praga:["a", "El Callejón del Oro está dentro del recinto del Castillo de Praga y se visita con su entrada. La leyenda de los alquimistas no está documentada: vivían allí guardias y orfebres."],
  mortlake:["n", "La casa de John Dee desapareció. Se le cree enterrado en la iglesia de Santa María Virgen de Mortlake, sin lápida."],
  britishmuseum:["a", "La sala de lectura está cerrada al público, pero el museo, gratuito, expone el espejo de obsidiana y los discos de cera de John Dee."],
  warburg:["a", "Biblioteca de investigación de la Universidad de Londres; se puede consultar como lector registrado."],
  boleskine:["x", "Casa privada junto al lago Ness, dañada por incendios en 2015 y 2019 y en restauración; solo se ve desde la carretera."],
  glastonbury:["a", "Colina de acceso libre, gestionada por el National Trust, coronada por la torre de San Miguel."],
  stonehenge:["a", "Gestionado por English Heritage, con entrada. En los solsticios se permite el acceso libre al círculo."],
  rosslyn:["a", "Capilla abierta al público con entrada, en Roslin, a unos 12 km de Edimburgo."],
  newforest:["a", "Parque nacional de acceso libre."],
  boscastle:["a", "El Museo de la Brujería y la Magia abre de primavera a otoño."],
  newgrange:["a", "Solo se visita con guía desde el centro de Brú na Bóinne. Las plazas para ver entrar el sol en el solsticio se sortean."],
  notredame:["a", "Reabrió en diciembre de 2024 tras el incendio de 2019; la entrada a la catedral es gratuita."],
  flamel:["x", "La casa de 1407 de la calle Montmorency, la más antigua de París, conserva su fachada con inscripciones; en la planta baja hay un restaurante."],
  chartres:["a", "Catedral abierta al público. El laberinto del suelo suele estar cubierto de sillas y se despeja solo algunos días."],
  montsegur:["r", "Ruinas del castillo con entrada y una subida empinada a pie. Los muros actuales son posteriores a los cátaros."],
  rennes:["a", "El pueblo y el dominio del abad Saunière (villa Bethania y torre Magdala) se visitan; las excavaciones en busca del tesoro están prohibidas desde 1965."],
  salon:["a", "La casa de Nostradamus es un museo en Salon-de-Provence; su tumba está en la colegiata de San Lorenzo."],
  prieure:["n", "El edificio del Priorato es privado. Gurdjieff está enterrado en el cementerio de Avon, junto a Katherine Mansfield."],
  goetheanum:["a", "Abierto al público, con visitas guiadas, en Dornach, cerca de Basilea."],
  monteverita:["a", "El museo Casa Anatta y el parque abren por temporada en Ascona."],
  bollingen:["n", "La torre sigue siendo de la familia Jung y no se visita."],
  ritman:["a", "La Bibliotheca Philosophica Hermetica abre al público como museo y biblioteca, la «Embassy of the Free Mind», en Ámsterdam."],
  randa:["a", "El santuario de Cura, en la cima del Puig de Randa (Mallorca), conserva la cueva y el recuerdo de Ramon Llull; se sube en coche."],
  girona:["a", "El barrio judío se recorre libremente; el Museo de Historia de los Judíos explica la escuela cabalística de Girona."],
  toledo:["a", "El Museo Sefardí, en la sinagoga del Tránsito, y la Cueva de Hércules, que abre algunos días."],
  salamanca:["a", "La Cueva de Salamanca, antigua cripta de San Cebrián, es un espacio visitable junto a la torre de Villena."],
  regaleira:["a", "Quinta abierta al público con entrada, en Sintra; se puede bajar al pozo iniciático."],
  safed:["a", "Ciudad del norte de Israel con las sinagogas de Isaac Luria y el antiguo cementerio de los cabalistas."],
  adyar:["a", "La sede de la Sociedad Teosófica, en Chennai, tiene horario de visita; su gran baniano es famoso."],
  hydesville:["x", "La casa de las hermanas Fox ardió en 1955; queda un pequeño parque conmemorativo."],
  arroyo:["a", "El Jet Propulsion Laboratory ofrece visitas con reserva previa."],
  prs:["a", "La Philosophical Research Society de Manly P. Hall, en Los Ángeles, mantiene su biblioteca y programa actividades."],
  elqui:["a", "Valle abierto al turismo, con observatorios astronómicos para visitantes como el de Mamalluca."],
  externsteine:["a", "Las rocas se visitan libremente y se puede subir a ellas con una pequeña entrada. La «Ahnenerbe» de Himmler las convirtió en lugar de culto."],
  dendera:["a", "Templo visitable cerca de Qena. El zodiaco circular original está en el Louvre; en el techo hay una copia."],
  harran:["r", "Ruinas de la ciudad y sus casas de adobe en forma de colmena, cerca de Şanlıurfa."],
  samotracia:["r", "Yacimiento y museo en la isla. La Victoria alada de Samotracia está en el Louvre."],
  cumas:["r", "Parque arqueológico de Cumas, cerca de Nápoles; el antro de la Sibila es una galería trapezoidal excavada en la roca."],
  siwa:["r", "Ruinas del templo del oráculo de Amón en la colina de Aghurmi, en el oasis de Siwa."],
  wurzburg:["x", "Tritemio está enterrado en la iglesia del Neumünster de Würzburg, donde se conserva su lápida."],
  heidelberg:["r", "Quedan las terrazas del jardín en el recinto del castillo de Heidelberg."],
  ashmolean:["a", "Museo de la Universidad de Oxford, de entrada gratuita."],
  pasadena:["n", "La casa de Jack Parsons fue derribada en los años cincuenta."],
  oceanside:["a", "La sede de la Rosicrucian Fellowship en Mount Ecclesia tiene jardines y templo abiertos a visitantes."],
  ojai:["a", "La Fundación Krishnamurti mantiene su archivo y una biblioteca abierta al público."],
  castletown:["n", "El museo de Gerald Gardner cerró; su colección se vendió en los años setenta."],
  carnac:["a", "Los alineamientos se ven desde los caminos; en temporada, se entra en algunas zonas con visita guiada."],
  wellcome:["a", "La Wellcome Collection, en Euston Road, es gratuita y tiene una biblioteca abierta."],
  boca:["a", "Acantilado de acceso libre en Cascais, donde Crowley escenificó su falso suicidio en 1930 con ayuda de Pessoa."],
  casablanca:["a", "Las visitas públicas se solicitan con antelación."],
  laurier:["a", "Laurier House es un sitio histórico de Parks Canada que abre por temporada."]
};
const VIS_E = {a:["Abierto al público", "#4fb59a"], r:["Ruinas o yacimiento", "#d9b25c"], x:["Solo por fuera", "#4fb5c9"], n:["Desaparecido o privado", "#7a7484"]};
let VISF = null;
S.visOnly = false;
const _mapPlaces = mapPlaces;
mapPlaces = function(){ const l = _mapPlaces(); return S.visOnly ? l.filter(x => VISITA[x.id] && VISITA[x.id][0] !== "n") : l; };
function renderVisitar(){
  const ls = D.lug.l.filter(l => VISITA[l.id] && (!VISF || VISITA[l.id][0] === VISF)).sort((a, b) => a.pais.localeCompare(b.pais, "es") || a.n.localeCompare(b.n, "es"));
  const cnt = k => D.lug.l.filter(l => VISITA[l.id]?.[0] === k).length;
  let last = "";
  $("#panelB").innerHTML = `<p class="hint">Qué queda hoy de cada lugar del atlas y cómo visitarlo. Horarios y entradas cambian: confírmalos en la web oficial antes de ir.</p>
    <button class="toggle${S.visOnly ? " on" : ""}" id="visM"><span class="sw"><i></i></span><span class="nm">Mostrar en el mapa solo lugares visitables</span></button>
    <div class="chips"><button class="${!VISF ? "on" : ""}" data-vf="">Todos</button>${Object.entries(VIS_E).map(([k, [n, c]]) => `<button class="${VISF === k ? "on" : ""}" data-vf="${k}"><i style="background:${c}"></i>${n} · ${cnt(k)}</button>`).join("")}</div>
    ${ls.map(l => { const h = l.pais !== last ? `<div class="grp"><span>${esc(l.pais.toUpperCase())}</span></div>` : ""; last = l.pais; const [e, t] = VISITA[l.id];
      return h + `<button class="item vis-i" data-id="${l.id}"><span class="dot" style="background:${VIS_E[e][1]}"></span><span class="tx"><b>${esc(l.n)}</b><span>${esc(t)}</span></span></button>`; }).join("")}`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-vf],[data-id],#visM"); if (!b) return;
    if (b.id === "visM"){ S.visOnly = !S.visOnly; if (S.visOnly && S.view !== "mapa") setView("mapa"); dirty = true; renderVisitar(); return; }
    if (b.dataset.vf !== undefined){ VISF = b.dataset.vf || null; renderVisitar(); return; }
    open("l", b.dataset.id, true);
  };
}
const _dsLugar = dsLugar;
dsLugar = function(id, B){
  _dsLugar(id, B);
  const v = VISITA[id]; if (!v) return;
  const w = [...B.querySelectorAll(".ds-sec")].find(s => /WIKIPEDIA/.test(s.querySelector("h4")?.textContent || ""));
  const h = `<div class="ds-sec"><h4>VISITARLO HOY</h4><p><span class="vis-b" style="--c:${VIS_E[v[0]][1]}">${VIS_E[v[0]][0]}</span> ${esc(v[1])}</p></div>`;
  w ? w.insertAdjacentHTML("beforebegin", h) : B.querySelector(".ds-acts")?.insertAdjacentHTML("beforebegin", h);
};

/* ═══════════════ PROGRESO, NIVELES E INSIGNIAS ═══════════════ */
const PROG = Object.assign({ok:0, rondas:0, perf:0, dias:[], usos:{}, vistos:[]}, JSON.parse(localStorage.getItem("arcanum.prog") || "{}"));
const progSave = () => localStorage.setItem("arcanum.prog", JSON.stringify(PROG));
const hoyISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
function progReg(k){ PROG.usos[k] = (PROG.usos[k] || 0) + 1; progSave(); }
function progVisto(k, id){ const s = k + ":" + id; if (!PROG.vistos.includes(s)){ PROG.vistos.push(s); progSave(); } }
function racha(){
  const ds = new Set(PROG.dias); let n = 0; const d = new Date();
  if (!ds.has(hoyISO())) d.setDate(d.getDate() - 1);
  for (;;){ const s = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; if (!ds.has(s)) break; n++; d.setDate(d.getDate() - 1); }
  return n;
}
// los grados de la Golden Dawn
const NIVELES = [[0, "Neófito", "0=0"], [25, "Celador", "1=10"], [60, "Teórico", "2=9"], [120, "Práctico", "3=8"], [200, "Filósofo", "4=7"], [300, "Adepto menor", "5=6"], [450, "Adepto mayor", "6=5"], [650, "Adepto exento", "7=4"], [900, "Magister templi", "8=3"]];
function nivel(){ let i = 0; NIVELES.forEach((n, j) => { if (PROG.ok >= n[0]) i = j; }); return {i, n:NIVELES[i], sig:NIVELES[i + 1]}; }
const ERAS = [["Antigüedad", -9999, 500], ["Edad Media", 500, 1450], ["Renacimiento", 1450, 1650], ["Barroco e Ilustración", 1650, 1800], ["Siglo XIX", 1800, 1880], ["Siglo XX", 1880, 9999]];
const eraDe = p => ERAS.findIndex(e => (p.y0 ?? 0) >= e[1] && (p.y0 ?? 0) < e[2]);
function insignias(){
  const v = k => PROG.vistos.filter(s => s.startsWith(k + ":")).length, u = k => PROG.usos[k] || 0, r = racha();
  const eraV = ERAS.map((_, i) => PROG.vistos.filter(s => s.startsWith("p:") && IDX.p[s.slice(2)] && eraDe(IDX.p[s.slice(2)]) === i).length);
  return [
    ["Primera ronda", "Completa una ronda de preguntas", PROG.rondas >= 1, "✦"],
    ["Ronda perfecta", "Diez aciertos de diez", PROG.perf >= 1, "☉"],
    ["Constancia", "Juega tres días seguidos", r >= 3 || PROG.maxr >= 3, "☽"],
    ["Disciplina", "Juega siete días seguidos", r >= 7 || PROG.maxr >= 7, "♄"],
    ["Cien aciertos", "Acumula cien respuestas correctas", PROG.ok >= 100, "♃"],
    ["Oráculo", "Consulta el tarot, el I Ching, las runas y la geomancia", ["tirada", "iching", "runas", "geomancia"].every(k => u(k)), "☿"],
    ["Lector", "Lee tres textos originales", Object.keys(PROG.usos).filter(k => k.startsWith("lect:")).length >= 3, "♀"],
    ["Viajero", "Abre la ficha de quince lugares", v("l") >= 15, "♁"],
    ["Simbolista", "Abre veinte símbolos", v("s") >= 20, "✡"],
    ...ERAS.map((e, i) => [`Explorador · ${e[0]}`, `Abre cinco figuras de ${e[0].toLowerCase()}`, eraV[i] >= 5, "♂"])
  ];
}
function progCard(){
  const N = nivel(), r = racha(), pct = N.sig ? (PROG.ok - N.n[0]) / (N.sig[0] - N.n[0]) * 100 : 100;
  return `<div class="pg-card"><div class="pg-lv"><span class="lb">TU GRADO</span><b>${esc(N.n[1])}</b><i>${N.n[2]}</i></div>
    <div class="pg-bar"><i style="width:${pct}%"></i></div>
    <p>${PROG.ok} aciertos${N.sig ? ` · ${N.sig[0] - PROG.ok} para ${esc(N.sig[1])}` : " · has alcanzado el grado más alto"}${r ? ` · racha de ${r} ${r === 1 ? "día" : "días"}` : ""}</p></div>`;
}
function renderProgreso(){
  const ins = insignias(), got = ins.filter(x => x[2]).length;
  const eraT = ERAS.map((_, i) => D.per.filter(p => eraDe(p) === i).length), eraV = ERAS.map((_, i) => PROG.vistos.filter(s => s.startsWith("p:") && IDX.p[s.slice(2)] && eraDe(IDX.p[s.slice(2)]) === i).length);
  const low = eraV.map((v, i) => [v / eraT[i], i]).sort((a, b) => a[0] - b[0])[0][1], cand = D.per.filter(p => eraDe(p) === low && !PROG.vistos.includes("p:" + p.id)), sug = cand.length ? pick(cand) : null;
  $("#panelB").innerHTML = `<p class="hint">Tu avance por el atlas: los aciertos en las preguntas te hacen subir de grado (los de la Golden Dawn) y explorar fichas y oráculos desbloquea insignias. Todo se guarda solo en este navegador.</p>
    ${progCard()}
    <div class="dia-st"><div><b>${PROG.rondas}</b><span>rondas</span></div><div><b>${PROG.vistos.length}</b><span>fichas vistas</span></div><div><b>${got} / ${ins.length}</b><span>insignias</span></div></div>
    <div class="ds-acts tir-acts"><button class="btn pri" data-sec="prueba">JUGAR UNA RONDA</button>${sug ? `<button class="btn" data-go="p:${sug.id}">DESCUBRE A ${esc(sug.n.toUpperCase())}</button>` : ""}</div>
    <div class="grp"><span>INSIGNIAS</span></div>
    <div class="pg-ins">${ins.map(([t, d, ok, g]) => `<div class="${ok ? "ok" : ""}"><span>${g}</span><b>${esc(t)}</b><i>${esc(d)}</i></div>`).join("")}</div>
    <div class="grp"><span>ÉPOCAS EXPLORADAS</span></div>
    <div class="dia-bars">${ERAS.map((e, i) => `<div><span>${esc(e[0])}</span><i style="width:${eraV[i] / eraT[i] * 100}%"></i><b>${eraV[i]}/${eraT[i]}</b></div>`).join("")}</div>
    <div class="chips" style="margin-top:14px"><button id="pgRs">BORRAR MI PROGRESO</button></div>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-sec],[data-go],#pgRs"); if (!b) return;
    if (b.id === "pgRs"){ if (confirm("¿Borrar tu progreso, insignias y fichas vistas?")){ Object.assign(PROG, {ok:0, rondas:0, perf:0, dias:[], usos:{}, vistos:[], maxr:0}); progSave(); renderProgreso(); } return; }
    if (b.dataset.sec){ togglePanel(b.dataset.sec, true); return; }
    const [k, id] = b.dataset.go.split(":"); open(k, id, true);
  };
}
// categorías de preguntas
const QCAT = [["", "Todo", null], ["fig", "Figuras", [1, 2]], ["tex", "Textos", [0]], ["lug", "Lugares", [5, 6]], ["tar", "Tarot", [3, 4, 9]], ["ast", "Astrología", [10, 11]], ["obr", "Obras", [7, 8]], ["sim", "Símbolos", [12]]];
QZ.cat = "";
qNew = function(){
  const gens = (QCAT.find(c => c[0] === QZ.cat)?.[2] || QGEN.map((_, i) => i)).map(i => QGEN[i]);
  const out = [], seen = new Set();
  for (let n = 0; out.length < 10 && n < 600; n++){ const g = gens[rnd(gens.length)](); const key = g && g.q + "|" + g.a; if (!g || seen.has(key)) continue; const o = qOpts(g.a, g.o); if (o.length < 4) continue; seen.add(key); out.push({...g, o}); }
  Object.assign(QZ, {q:out, i:0, ok:0, streak:0, ans:null, done:false});
};
const _qAnswer = qAnswer;
qAnswer = function(i){
  const was = QZ.ans; _qAnswer(i); if (was != null) return;
  const q = QZ.q[QZ.i]; if (q.hit) PROG.ok++;
  if (QZ.i === QZ.q.length - 1){ PROG.rondas++; if (QZ.ok === QZ.q.length) PROG.perf++; if (!PROG.dias.includes(hoyISO())) PROG.dias.push(hoyISO()); PROG.dias = PROG.dias.slice(-400); PROG.maxr = Math.max(PROG.maxr || 0, racha()); }
  progSave();
};
const _renderPrueba = renderPrueba;
renderPrueba = function(){
  _renderPrueba();
  const B = $("#panelB");
  B.insertAdjacentHTML("afterbegin", `<div id="qzTop">${progCard()}<div class="chips">${QCAT.map(([k, n]) => `<button class="${QZ.cat === k ? "on" : ""}" data-qc="${k}">${n}</button>`).join("")}</div></div>`);
  $("#qzTop").onclick = e => { const b = e.target.closest("[data-qc]"); if (!b) return; e.stopPropagation(); QZ.cat = b.dataset.qc; qNew(); renderPrueba(); };
  if (QZ.done){
    const ins = insignias().filter(x => x[2]);
    B.querySelector(".qz-end")?.insertAdjacentHTML("beforeend", `<p class="fnote">Insignias: ${ins.length ? ins.map(x => x[3] + " " + esc(x[0])).join(" · ") : "todavía ninguna"}. <button class="cl" data-sec2="1">Ver tu progreso →</button></p>`);
    B.querySelector("[data-sec2]")?.addEventListener("click", e => { e.stopPropagation(); togglePanel("progreso", true); });
  }
};
// registrar uso de oráculos y fichas vistas
const _tirar = tirar; tirar = function(){ _tirar.apply(this, arguments); progReg("tirada"); };
const _geoTirar = geoTirar; geoTirar = function(){ const r = _geoTirar.apply(this, arguments); progReg("geomancia"); return r; };
const _open3 = open;
open = function(k, id, fly){ _open3(k, id, fly); if ("plsxao".includes(k)) progVisto(k, id); };

/* ═══════════════ INTEGRACIÓN ═══════════════ */
const NUEVAS = [["iching", "I CHING"], ["runas", "RUNAS"], ["transitos", "TUS TRÁNSITOS"], ["sinastria", "SINASTRÍA"], ["lecturas", "TEXTOS ORIGINALES"], ["visitar", "LUGARES QUE PUEDES VISITAR"], ["progreso", "TU PROGRESO"]];
Object.assign(EN, {"I CHING":"I CHING", "RUNAS":"RUNES", "TUS TRÁNSITOS":"YOUR TRANSITS", "SINASTRÍA":"SYNASTRY", "TEXTOS ORIGINALES":"ORIGINAL TEXTS", "LUGARES QUE PUEDES VISITAR":"PLACES YOU CAN VISIT", "TU PROGRESO":"YOUR PROGRESS",
  "NUEVA CONSULTA":"NEW READING", "LANZAR LAS SEIS":"THROW ALL SIX", "EMPEZAR DE NUEVO":"START AGAIN", "TU HEXAGRAMA":"YOUR HEXAGRAM", "HISTORIA":"HISTORY", "HISTORIA Y LEYENDA":"HISTORY AND LEGEND",
  "DESCARGAR EN PNG":"DOWNLOAD PNG", "REPETIR EL TRAZO":"REPLAY THE TRACE", "TRÁNSITOS ACTIVOS":"ACTIVE TRANSITS", "PRÓXIMOS 90 DÍAS":"NEXT 90 DAYS", "INSIGNIAS":"BADGES", "ÉPOCAS EXPLORADAS":"ERAS EXPLORED", "TU GRADO":"YOUR GRADE",
  "JUGAR UNA RONDA":"PLAY A ROUND", "BORRAR MI PROGRESO":"RESET MY PROGRESS", "VISITARLO HOY":"VISITING TODAY", "Todo":"All", "Figuras":"Figures", "Textos":"Texts", "Lugares":"Places", "Astrología":"Astrology", "Obras":"Works", "Símbolos":"Symbols"});
SECC.push(...NUEVAS.map(([id, t]) => [id, PREF.lang === "en" && EN[t] ? EN[t] : t]));
const grp = n => GRUPOS.find(g => g[1].includes(n))?.[1];
grp("conexiones")?.push("visitar");
grp("carta")?.push("transitos", "sinastria");
grp("biblioteca")?.splice(1, 0, "lecturas");
grp("tirada")?.splice(grp("tirada").indexOf("geomancia"), 0, "iching", "runas");
grp("prueba")?.push("progreso");
Object.assign(DESC, {iching:"Lanza las monedas y consulta los 64 hexagramas", runas:"Saca runas del futhark antiguo y conoce su historia", transitos:"Qué planetas de hoy tocan tu carta natal, y hasta cuándo",
  sinastria:"Dos cartas natales superpuestas y sus aspectos", lecturas:"Fragmentos de la Tabla de Esmeralda, el Corpus Hermeticum, Pico, Agrippa…", visitar:"Qué queda de cada lugar y cómo visitarlo",
  progreso:"Tu grado, tus insignias y las épocas que has explorado"});
Object.assign(ICON, {
  iching:'<path d="M5 4.5h14M5 8.5h5.5M13.5 8.5H19M5 12.5h14M5 16.5h5.5M13.5 16.5H19M5 20.5h14"/>',
  runas:'<path d="M8 3v18M8 7l7-4M8 12l7-4"/><path d="M17 14l-3 3 3 3" opacity=".6"/>',
  transitos:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><path d="M12 3l1.5 3M21 12l-3 1.5"/><circle cx="17.5" cy="6.5" r="1.4" fill="currentColor"/>',
  sinastria:'<circle cx="9" cy="12" r="6.5"/><circle cx="15" cy="12" r="6.5"/>',
  lecturas:'<path d="M3 5.5c3-1.5 6-1.5 9 1 3-2.5 6-2.5 9-1V19c-3-1.5-6-1.5-9 1-3-2.5-6-2.5-9-1z"/><path d="M12 6.5V20"/>',
  visitar:'<path d="M4 20l5-14 3 8 2-4 6 10z"/><circle cx="17" cy="5.5" r="1.8"/>',
  progreso:'<path d="M12 3l2.5 5 5.5.8-4 3.9.9 5.5L12 15.6 7.1 18.2l.9-5.5-4-3.9 5.5-.8z"/><path d="M5 21h14"/>'});
RENDER.calendario = renderCalendario;
Object.assign(RENDER, {iching:renderIChing, runas:renderRunas, transitos:renderTransitos, sinastria:renderSinastria, lecturas:renderLecturas, visitar:renderVisitar, progreso:renderProgreso});
const _bibRender = RENDER.biblioteca;
RENDER.biblioteca = function(){ _bibRender(); $("#panelB").insertAdjacentHTML("afterbegin", `<button class="item lec-cta" data-lecs="1"><span class="av bk">❦</span><span class="tx"><b>Leer textos originales</b><span>${LECT.length} fragmentos traducidos con notas: Tabla de Esmeralda, Poimandres, Pico, Agrippa…</span></span></button>`); $("#panelB [data-lecs]").onclick = () => { LEC = null; togglePanel("lecturas", true); }; };
const _cartaOut = cartaOut;
cartaOut = function(){ _cartaOut(); const a = $("#cnR .ds-acts"); if (a && CN.f){ a.insertAdjacentHTML("beforeend", `<button class="btn" data-sec3="transitos">VER MIS TRÁNSITOS</button><button class="btn" data-sec3="sinastria">COMPARAR CON OTRA PERSONA</button>`); a.querySelectorAll("[data-sec3]").forEach(b => b.onclick = e => { e.stopPropagation(); togglePanel(b.dataset.sec3, true); }); } };
const _acerca2 = RENDER.acerca;
RENDER.acerca = function(){ _acerca2(); $("#panelB .about")?.insertAdjacentHTML("afterbegin", `<h3>Lo último</h3><p>I Ching con las tres monedas, runas del futhark antiguo, tránsitos sobre tu carta natal, sinastría entre dos personas, calendario exportable a Google o iPhone, textos originales traducidos con notas, lugares que se pueden visitar hoy, grados e insignias, sigilos animados descargables en PNG y grados de separación en la red.</p>`); };
const _fromHash3 = fromHash;
fromHash = function(){ if (!rutaHash()) _fromHash3(); };
window.addEventListener("hashchange", () => rutaHash());
