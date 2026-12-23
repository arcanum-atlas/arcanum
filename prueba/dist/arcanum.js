"use strict";
/* ARCANUM · archivo generado por tools/build.py: no lo edites a mano, edita js/ */
const SITIO = {"web": "https://arcanum-atlas.github.io/arcanum/prueba/", "repo": "https://github.com/arcanum-atlas/arcanum"};
const SITIO_CORTO = SITIO.web.replace(/^https?:\/\//, "").replace(/\/$/, "");
/* ════════════════ js/simbolos.js ════════════════ */
/* ARCANUM · símbolos dibujados en SVG (viewBox 0 0 100 100) */
(function(){
const P = (n, r=40, cx=50, cy=50, rot=-90) => Array.from({length:n}, (_,i) => {
  const a = (rot + i*360/n) * Math.PI/180;
  return [+(cx + r*Math.cos(a)).toFixed(2), +(cy + r*Math.sin(a)).toFixed(2)];
});
const star = (n, step, r=40) => { const p = P(n, r); let s = "", k = 0;
  for (let i=0;i<n;i++){ s += (i?"L":"M") + p[k].join(" "); k = (k+step)%n; } return `<path d="${s}Z"/>`; };
const poly = pts => `<path d="M${pts.map(p=>p.join(" ")).join("L")}Z"/>`;
const C = (x,y,r,f) => `<circle cx="${x}" cy="${y}" r="${r}"${f?' class="f"':""}/>`;
const L = (a,b,c,d) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}"/>`;
const T = (x,y,t,s=9) => `<text x="${x}" y="${y}" font-size="${s}">${t}</text>`;

/* árbol de la vida */
const S = {k:[50,8],ch:[78,22],bi:[22,22],che:[78,46],ge:[22,46],ti:[50,57],ne:[78,72],ho:[22,72],ye:[50,83],ma:[50,96]};
const paths = [["k","ch"],["k","bi"],["k","ti"],["ch","bi"],["ch","ti"],["ch","che"],["bi","ti"],["bi","ge"],["che","ge"],["che","ti"],["che","ne"],["ge","ti"],["ge","ho"],["ti","ne"],["ti","ho"],["ti","ye"],["ne","ho"],["ne","ye"],["ne","ma"],["ho","ye"],["ho","ma"],["ye","ma"]];
const arbol = paths.map(([a,b]) => L(...S[a],...S[b])).join("") + Object.values(S).map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5.2" class="bg"/>`).join("");

/* eneagrama */
const en = P(9, 40); const eIdx = i => en[i % 9];   // en[0] = 9 (arriba), en[k] = punto k
const enea = C(50,50,40) + poly([eIdx(3),eIdx(6),eIdx(0)]) + `<path d="M${[1,4,2,8,5,7,1].map(k=>eIdx(k).join(" ")).join("L")}"/>` + en.map(p => C(p[0],p[1],1.8,1)).join("");

/* semilla de la vida */
const semilla = C(50,50,16) + P(6,16).map(p => C(p[0],p[1],16)).join("") + C(50,50,32);

/* tetractys */
let tet = ""; [[50,18],[42,34],[58,34],[34,50],[50,50],[66,50],[26,66],[42,66],[58,66],[74,66]].forEach(p => tet += C(p[0],p[1],4.5,1));
tet += poly([[50,8],[86,74],[14,74]]);

/* planetas */
const cruz = (y=72) => L(50,y-10,50,y+14) + L(40,y,60,y);
const PL = {
  sol: C(50,50,30) + C(50,50,3.5,1),
  luna: `<path d="M60 18 A32 32 0 1 0 60 82 A26 26 0 1 1 60 18Z"/>`,
  mercurio: `<path d="M36 14 Q50 30 64 14"/>` + C(50,42,14) + cruz(72),
  venus: C(50,36,18) + cruz(70),
  marte: C(42,58,20) + L(56,44,80,20) + `<path d="M62 20 H80 V38"/>`,
  jupiter: `<path d="M30 34 Q30 18 44 18 Q58 18 52 34 L28 64 H76"/><line x1="64" y1="40" x2="64" y2="86"/>`,
  saturno: `<path d="M38 12 V60 M28 22 H50 M38 40 Q48 30 60 38 Q70 46 60 60 Q54 68 62 82"/>`
};

window.SIMBOLOS = [
 {id:"pentagrama",n:"Pentagrama",corr:["herm","gd","wicca","neop"],svg:C(50,52,44)+star(5,2,40).replace('d="','transform="translate(0 2)" d="'),
  sig:"Estrella de cinco puntas trazada sin levantar la mano. Con una punta arriba representa el espíritu gobernando los cuatro elementos; invertida, en la lectura de Lévi, la materia sobre el espíritu.",
  hist:"Signo de salud (hygieia) para los pitagóricos. Agrippa lo dibuja sobre el cuerpo humano. La Golden Dawn lo usa en los rituales de destierro e invocación y la Wicca como emblema principal."},
 {id:"hexagrama",n:"Hexagrama · Sello de Salomón",corr:["cab","gd","herm"],svg:poly([[50,10],[84.64,70],[15.36,70]])+poly([[50,90],[84.64,30],[15.36,30]]),
  sig:"Dos triángulos entrelazados: fuego y agua, cielo y tierra, unión de opuestos. En la magia ceremonial resume los siete planetas.",
  hist:"Ornamento antiguo de muchas culturas, llamado Sello de Salomón en la magia medieval y Estrella de David como emblema judío desde la Edad Moderna. Crowley creó una versión unicursal, trazada de un solo trazo."},
 {id:"heptagrama",n:"Heptagrama · Estrella de Babalon",corr:["thel","astro"],svg:C(50,50,44)+star(7,3,40),
  sig:"Estrella de siete puntas: los siete planetas clásicos y los siete días. En Thelema es el sello de Babalon, la Mujer Escarlata.",
  hist:"Aparece en grimorios renacentistas y en el sello de la A∴A∴ de Crowley. Los planetas se ordenan por su velocidad aparente y, recorriendo la estrella, sale el orden de los días de la semana."},
 {id:"ojo",n:"Ojo de la Providencia",corr:["mason","rosa"],svg:poly([[50,14],[88,80],[12,80]])+`<path d="M30 60 Q50 42 70 60 Q50 76 30 60Z"/>`+C(50,60,6,1)+[0,30,60,90,120,150,180].map(a=>{const r=a*Math.PI/180;return L(50-Math.cos(r)*46,60-Math.sin(r)*46-0,50-Math.cos(r)*52,60-Math.sin(r)*52);}).join(""),
  sig:"Un ojo dentro de un triángulo radiante: Dios que todo lo ve, la Trinidad que vigila.",
  hist:"Se difunde en el arte cristiano del siglo XVII. La masonería lo adopta a fines del XVIII y aparece en el reverso del Gran Sello de Estados Unidos (1782), lo que alimentó muchas teorías conspirativas."},
 {id:"ouroboros",n:"Ouroboros",corr:["alq","gnos","herm"],svg:`<path d="M50 14 A36 36 0 1 1 30 20" stroke-width="5"/><path d="M30 20 L22 10 L38 12 Z" class="f"/>`+C(33,15,1.5),
  sig:"La serpiente que se muerde la cola: el ciclo eterno, la unidad del todo («Uno es el Todo»), la materia que se regenera.",
  hist:"Aparece en Egipto y en la Crisopeya de Cleopatra, manuscrito alquímico griego, con la inscripción hen to pan. Jung lo leyó como símbolo del inconsciente que se alimenta de sí mismo."},
 {id:"caduceo",n:"Caduceo",corr:["herm","alq"],svg:L(50,12,50,92)+C(50,12,4,1)+`<path d="M50 22 Q30 10 16 22 Q30 22 50 28 M50 22 Q70 10 84 22 Q70 22 50 28"/><path d="M50 34 C30 40 30 50 50 56 C70 62 70 72 50 78 C38 82 40 88 50 90"/><path d="M50 34 C70 40 70 50 50 56 C30 62 30 72 50 78 C62 82 60 88 50 90"/>`,
  sig:"Vara alada con dos serpientes enroscadas: equilibrio de fuerzas opuestas, mediación, el mercurio de los alquimistas.",
  hist:"Atributo de Hermes, mensajero de los dioses. Su confusión con la vara de Asclepio (una serpiente, sin alas) lo convirtió en emblema médico en Estados Unidos."},
 {id:"ankh",n:"Ankh",corr:["herm","teos"],svg:`<ellipse cx="50" cy="28" rx="13" ry="17"/>`+L(24,50,76,50)+L(50,45,50,94),
  sig:"Cruz con asa: la vida. Los dioses egipcios la acercan a la nariz del faraón como soplo vital.",
  hist:"Jeroglífico egipcio que adoptó el cristianismo copto como crux ansata. La contracultura y el neopaganismo lo popularizaron en el siglo XX."},
 {id:"rosacruz",n:"Rosa-Cruz",corr:["rosa","gd","mason"],svg:L(50,8,50,92)+L(14,46,86,46)+C(50,46,13,0)+P(5,9,50,46).map(p=>C(p[0],p[1],5)).join("")+C(50,46,3,1),
  sig:"Una rosa en el centro de una cruz: el alma que florece en el cuerpo, el amor divino crucificado en la materia, la unión de lo femenino y lo masculino.",
  hist:"Emblema de la fraternidad de los manifiestos de 1614. La Golden Dawn diseñó una Rosa-Cruz con los 22 pétalos de las letras hebreas."},
 {id:"arbol",n:"Árbol de la Vida",corr:["cab","gd"],svg:arbol,cls:"tree",
  sig:"Diez sefirot (emanaciones divinas) unidas por 22 senderos: un mapa del cosmos, de Dios y del alma humana.",
  hist:"La disposición clásica se fija en el siglo XVI; la versión de Athanasius Kircher (1652) es la que adoptaron los ocultistas. La Golden Dawn le asignó los 22 arcanos mayores del tarot."},
 {id:"monada",n:"Mónada jeroglífica",corr:["herm","alq","rosa"],svg:`<path d="M30 16 Q50 34 70 16"/>`+C(50,40,13)+C(50,40,2.5,1)+L(50,53,50,80)+L(36,64,64,64)+`<path d="M50 80 Q36 76 34 92 M50 80 Q64 76 66 92"/>`,
  sig:"Un solo signo que contiene Luna, Sol, los cuatro elementos (la cruz) y el fuego (Aries). Para Dee, la clave de toda la ciencia.",
  hist:"John Dee la explicó en 24 teoremas en la Monas Hieroglyphica (1564). Aparece en la portada de las Bodas químicas rosacruces de 1616."},
 {id:"piedra",n:"Piedra filosofal",corr:["alq"],svg:C(50,52,42)+`<rect x="21" y="23" width="58" height="58"/>`+poly([[50,28],[73,72],[27,72]])+C(50,58,12),
  sig:"Círculo, cuadrado, triángulo y círculo: la cuadratura del círculo alquímica, unir cuerpo, alma y espíritu en la unidad.",
  hist:"Esquema derivado de Michael Maier (Atalanta fugiens, 1617), cuyo emblema XXI ordena trazar estas figuras una dentro de otra."},
 {id:"fuego",n:"Fuego",corr:["alq","gd"],svg:poly([[50,16],[86,80],[14,80]]),sig:"Triángulo hacia arriba: lo caliente y seco, la energía que asciende. Masculino.",hist:"Sistema de los cuatro elementos de Empédocles y Aristóteles, con estos signos usados por la alquimia medieval."},
 {id:"agua",n:"Agua",corr:["alq","gd"],svg:poly([[50,84],[86,20],[14,20]]),sig:"Triángulo hacia abajo: lo frío y húmedo, lo que desciende y llena. Femenino.",hist:"Unido al triángulo de fuego forma el hexagrama."},
 {id:"aire",n:"Aire",corr:["alq","gd"],svg:poly([[50,16],[86,80],[14,80]])+L(23,56,77,56),sig:"Triángulo de fuego atravesado: lo caliente y húmedo, el intelecto.",hist:"La línea indica que el aire es un fuego atemperado por la humedad."},
 {id:"tierra",n:"Tierra",corr:["alq","gd"],svg:poly([[50,84],[86,20],[14,20]])+L(23,44,77,44),sig:"Triángulo de agua atravesado: lo frío y seco, la materia estable.",hist:"Corresponde al disco o pentáculo del tarot."},
 {id:"azufre",n:"Azufre",corr:["alq"],svg:poly([[50,10],[78,58],[22,58]])+cruz(76),sig:"El principio del alma: lo combustible, la forma, el carácter de una sustancia.",hist:"Con el mercurio y la sal forma la tria prima de Paracelso."},
 {id:"sal",n:"Sal",corr:["alq"],svg:C(50,50,32)+L(18,50,82,50),sig:"El principio del cuerpo: lo fijo, lo que queda tras la combustión.",hist:"Paracelso la añadió a la pareja azufre–mercurio de la alquimia árabe."},
 {id:"sol",n:"Sol · Oro",corr:["alq","astro"],svg:PL.sol,sig:"Círculo con punto: el oro, el espíritu, el centro. Rige el corazón y el domingo.",hist:"Uno de los signos más antiguos; en alquimia es el fin de la Obra."},
 {id:"luna",n:"Luna · Plata",corr:["alq","astro"],svg:PL.luna,sig:"La plata, el alma receptiva, los ritmos y el inconsciente. Rige el lunes.",hist:"En la Obra, la albedo o blanqueo es la fase lunar."},
 {id:"mercurio",n:"Mercurio",corr:["alq","astro"],svg:PL.mercurio,sig:"Cuernos lunares, círculo solar y cruz elemental: el mercurio filosófico, mediador volátil entre opuestos. Rige el miércoles.",hist:"Dee lo usó como base de su Mónada."},
 {id:"venus",n:"Venus · Cobre",corr:["alq","astro"],svg:PL.venus,sig:"El cobre, el amor, la belleza y la armonía. Rige el viernes.",hist:"El círculo (espíritu) sobre la cruz (materia)."},
 {id:"marte",n:"Marte · Hierro",corr:["alq","astro"],svg:PL.marte,sig:"El hierro, la fuerza, la guerra y la voluntad. Rige el martes.",hist:"La flecha se deriva de una antigua cruz sobre el círculo."},
 {id:"jupiter",n:"Júpiter · Estaño",corr:["alq","astro"],svg:PL.jupiter,sig:"El estaño, la expansión, la ley y la abundancia. Rige el jueves.",hist:"Su signo deriva de una letra zeta o de un rayo estilizado."},
 {id:"saturno",n:"Saturno · Plomo",corr:["alq","astro"],svg:PL.saturno,sig:"El plomo, el tiempo, el límite y la melancolía. Rige el sábado. En alquimia es la nigredo.",hist:"Su signo deriva de la hoz de Cronos."},
 {id:"escuadra",n:"Escuadra y compás",corr:["mason"],svg:`<path d="M50 10 L24 88 M50 10 L76 88"/>`+C(50,12,4,1)+`<path d="M18 58 L50 90 L82 58"/>`+T(44,58,"G",16),
  sig:"La escuadra mide la materia (rectitud moral); el compás traza el espíritu (los límites del deseo). La G se lee como Dios o Geometría.",
  hist:"Herramientas de los canteros medievales que la masonería especulativa convirtió en su emblema principal."},
 {id:"vesica",n:"Vesica piscis",corr:["herm","neop"],svg:C(40,50,22)+C(60,50,22)+L(50,30,50,70),
  sig:"Intersección de dos círculos iguales: el nacimiento de la forma desde la unidad, la matriz, la puerta entre mundos.",
  hist:"Euclides la usa para construir el triángulo equilátero. El gótico la emplea para enmarcar a Cristo en majestad (mandorla)."},
 {id:"semilla",n:"Semilla de la vida",corr:["neop","herm"],svg:semilla,
  sig:"Siete círculos entrelazados: los siete días de la creación según la geometría sagrada moderna.",
  hist:"Patrón decorativo antiguo (Asiria, Egipto romano). Los nombres «semilla» y «flor de la vida» se popularizaron en la Nueva Era desde los años noventa."},
 {id:"tetractys",n:"Tetractys",corr:["neop","cab"],svg:tet,
  sig:"Diez puntos en cuatro filas: 1+2+3+4 = 10. Unidad, díada, tríada y tétrada contienen la armonía del cosmos.",
  hist:"Juramento sagrado de los pitagóricos. Las proporciones de sus filas dan los intervalos musicales de octava, quinta y cuarta."},
 {id:"eneagrama",n:"Eneagrama",corr:["cuarto"],svg:enea,
  sig:"Círculo con nueve puntos, un triángulo (ley del tres) y una figura de seis puntos (ley del siete): un proceso completo en movimiento.",
  hist:"Lo presentó Gurdjieff en Rusia hacia 1916. La tipología de personalidad que lleva su nombre es posterior (Ichazo y Naranjo, desde los años sesenta)."},
 {id:"triplediosa",n:"Triple luna",corr:["wicca"],svg:C(50,50,18)+`<path d="M28 18 A32 32 0 0 0 28 82 A26 26 0 0 1 28 18Z"/><path d="M72 18 A32 32 0 0 1 72 82 A26 26 0 0 0 72 18Z"/>`,
  sig:"Luna creciente, llena y menguante: la Diosa como doncella, madre y anciana.",
  hist:"Tomado de la tesis de la triple diosa de Robert Graves (La diosa blanca, 1948), es un emblema central de la Wicca y el neopaganismo."},
 {id:"sator",n:"Cuadrado Sator",corr:["herm"],svg:["SATOR","AREPO","TENET","OPERA","ROTAS"].map((w,r)=>[...w].map((ch,c)=>T(15+c*17.5,22+r*17.5,ch,13)).join("")).join("")+`<rect x="8" y="8" width="84" height="84"/>`,cls:"txt",
  sig:"Palíndromo de cinco palabras que se lee igual en cuatro direcciones. Usado como amuleto contra el fuego, la fiebre y la mordedura de perro.",
  hist:"El ejemplar más antiguo se halló en Pompeya (antes del 79 d.C.). Sus letras pueden reordenarse como PATERNOSTER en cruz con A y O."},
 {id:"abracadabra",n:"Abracadabra",corr:["herm"],svg:["ABRACADABRA","ABRACADABR","ABRACADAB","ABRACADA","ABRACAD","ABRACA","ABRAC","ABRA","ABR","AB","A"].map((w,i)=>T(50,12+i*7.6,w,7.4)).join(""),cls:"txt mid",
  sig:"Fórmula escrita en triángulo menguante: la enfermedad disminuye como la palabra.",
  hist:"Primera mención en el Liber medicinalis de Sereno Samónico (s. II–III) como remedio contra la fiebre."},
 {id:"sigilo",n:"Sigilo (método de Spare)",corr:["caos","thel"],svg:`<path d="M30 20 L30 80 L70 80 M30 50 L62 22 M48 36 L76 60 L56 72"/>`+C(30,20,3,1)+C(76,60,3,1)+`<path d="M38 88 Q50 80 62 88"/>`,
  sig:"Se escribe un deseo, se tachan las letras repetidas y se combinan las restantes en un signo abstracto. Se carga en estado de gnosis y se olvida, para que actúe desde el inconsciente.",
  hist:"Método de Austin Osman Spare (The Book of Pleasure, 1913), base de la magia del caos de los años setenta."},
 {id:"wedjat",n:"Ojo de Horus · Udyat",corr:["herm","thel"],svg:`<path d="M10 32 Q50 8 90 30"/><path d="M14 48 Q50 20 86 48 Q50 64 14 48Z"/>`+C(50,46,9,1)+`<path d="M46 57 L42 84"/><path d="M58 58 Q64 80 78 80 Q88 78 84 70 Q80 64 74 70"/>`,
  sig:"El ojo que Horus perdió luchando con Set y que Thot le devolvió sano. Significa protección, curación, integridad restaurada y poder real. Sus partes servían como signos para fracciones de medida.",
  hist:"Amuleto omnipresente en el Egipto antiguo, desde el Reino Antiguo. Crowley llamó Eón de Horus a la era que, según él, empezó en 1904, y el ojo reaparece en el simbolismo thelemita."},
 {id:"triqueta",n:"Triqueta",corr:["wicca"],svg:C(50,54,24)+`<path d="M50 54 A26 26 0 0 1 50 14 A26 26 0 0 1 50 54Z"/><path d="M50 54 A26 26 0 0 1 15.4 74 A26 26 0 0 1 50 54Z"/><path d="M50 54 A26 26 0 0 1 84.6 74 A26 26 0 0 1 50 54Z"/>`,
  sig:"Tres arcos entrelazados en un solo trazo: unidad de lo triple. Se ha leído como la Trinidad cristiana y, en el neopaganismo, como la Triple Diosa o la unión de mente, cuerpo y espíritu.",
  hist:"Aparece en piedras rúnicas y en manuscritos insulares como el Libro de Kells (c. 800). Su asociación con un paganismo celta es moderna; la Wicca y el neopaganismo la adoptaron en el siglo XX."},
 {id:"lemniscata",n:"Lemniscata · Infinito",corr:["gd","herm"],svg:`<path d="M50 50 C62 28 90 28 90 50 C90 72 62 72 50 50 C38 28 10 28 10 50 C10 72 38 72 50 50Z"/>`,
  sig:"El ocho tumbado: lo eterno, el flujo sin principio ni fin, el equilibrio entre dos polos. En el tarot flota sobre la cabeza del Mago y de la Fuerza como signo de dominio espiritual.",
  hist:"Introducido en matemáticas por John Wallis en 1655. El tarot Rider-Waite-Smith (1909) lo colocó sobre el Mago y la Fuerza, y desde entonces es un emblema esotérico habitual."},
 {id:"cuadratura",n:"Cuadratura del círculo",corr:["alq","rosa"],svg:C(50,52,42)+poly([[20.3,22.3],[79.7,22.3],[79.7,81.7],[20.3,81.7]])+poly([[50,22.3],[79.7,81.7],[20.3,81.7]])+C(50,62,13),
  sig:"Hacer de dos uno: del hombre y la mujer saca un círculo, de este un cuadrado, del cuadrado un triángulo y de él otro círculo, y tendrás la piedra. Es la reconciliación de lo divino (círculo) y lo material (cuadrado).",
  hist:"Emblema XXI de la Atalanta Fugiens de Michael Maier (1617), que ilustra una máxima alquímica atribuida al Rosarium philosophorum. Jung lo usó como ejemplo de mandala de la totalidad."},
 {id:"tripletau",n:"Triple tau",corr:["mason"],svg:C(50,52,44)+poly([[50,12],[88,74],[12,74]])+`<path d="M30 34 H70 M50 34 V52 M34 52 V66 M66 52 V66 M34 59 H66"/>`,
  sig:"Una T sobre una H, o tres taus unidas por la base. Se interpreta como Templum Hierosolymae (el templo de Jerusalén), como la clave de un tesoro escondido o como la unión de la trinidad divina.",
  hist:"Emblema del grado masónico del Arco Real, documentado desde el siglo XVIII. En la joya del grado aparece dentro de un triángulo y un círculo."},
 {id:"ishtar",n:"Estrella de Ishtar",corr:["astro"],svg:poly(Array.from({length:16}, (_, i) => { const a = (-90 + i * 22.5) * Math.PI / 180, r = i % 2 ? 15 : 42; return [+(50 + r * Math.cos(a)).toFixed(2), +(50 + r * Math.sin(a)).toFixed(2)]; }))+C(50,50,8,1),
  sig:"Estrella de ocho puntas de Ishtar (Inanna), diosa del amor y la guerra identificada con el planeta Venus. Representa la estrella de la mañana y de la tarde.",
  hist:"Aparece en kudurrus y sellos babilonios desde el II milenio a.C., junto al creciente de Sin y el disco solar de Shamash: la tríada astral de la que deriva la astrología occidental."}
];
})();

/* ════════════════ js/app.js ════════════════ */
/* ═══════════════ ARCANUM · núcleo ═══════════════ */
"use strict";
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm = s => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const yr = y => y == null ? "?" : y < 0 ? `${-y} a.C.` : String(y);

const D = {};                // datos
const IDX = {p:{}, l:{}, c:{}, s:{}, t:{}, a:{}, x:{}, f:{}, o:{}, n:{}};
const THUMB = {};            // id persona → url miniatura
const IMG = {};              // id persona → Image cargada
const S = {
  view:"mapa", panel:null, sel:null,
  cats:new Set(), births:true,
  gcorr:new Set(), gtypes:new Set(), timeAxis:false,
  pfilter:new Set(), pq:"", psort:"crono", year:null, xq:"", ra:"pitagoras", rb:"crowley", racad:false, route:null, ca:"blavatsky", cb:"crowley",
  nb: JSON.parse(localStorage.getItem("arcanum.nb") || "[]"),
  hover:null
};

/* ───────────── arranque ───────────── */
async function boot(){
  const log = t => $("#bootLog").textContent = t;
  try{
    log("Cargando cartografía…");
    const get = n => fetch("data/" + n + ".json").then(r => { if (!r.ok) throw new Error(n); return r.json(); });
    const [world, per, vin, lug, cor, teo, cro, tar, tex, sef, fu, obr, rec, men, astro] = await Promise.all(
      ["world","personas","vinculos","lugares","corrientes","teorias","cronologia","tarot","textos","sefirot","fuentes","obras","recorridos","menores","astrologia"].map(get));
    D.rec = rec; D.men = men; D.astro = astro; men.cartas.forEach(m => IDX.n[m.id] = m);
    D.obr = obr.sort((a, b) => a.y - b.y); obr.forEach(o => IDX.o[o.id] = o);
    D.fu = fu; D.sef = sef; sef.forEach(f => IDX.f[f.id] = f);
    D.per = per; D.vin = vin; D.lug = lug; D.cor = cor; D.teo = teo; D.cro = cro; D.sim = window.SIMBOLOS;
    D.tar = tar; D.tex = tex.sort((a, b) => a.y - b.y);
    tar.forEach(a => IDX.a[a.id] = a);
    tex.forEach(x => IDX.x[x.id] = x);
    per.forEach(p => IDX.p[p.id] = p);
    lug.l.forEach(l => IDX.l[l.id] = l);
    cor.forEach(c => IDX.c[c.id] = c);
    D.sim.forEach(s => IDX.s[s.id] = s);
    teo.t.forEach(t => IDX.t[t.id] = t);
    Object.keys(lug.cats).forEach(k => S.cats.add(k));
    Object.keys(vin.tipos).forEach(k => S.gtypes.add(k));
    log("Trazando costas…");
    prepWorld(world);
    buildGraph();
    $("#mFig").textContent = per.length;
    $("#mLug").textContent = lug.l.length;
    $("#mVin").textContent = vin.v.length;
    $("#mSim").textContent = D.sim.length;
    $("#mTeo").textContent = teo.t.length;
    buildRail(); bindUI(); resize();
    setView("mapa");
    $("#boot").classList.add("out");
    setTimeout(() => $("#boot").remove(), 600);
    loadThumbs();
    fromHash();
    hallazgo();
  }catch(e){
    console.error(e);
    log("No se pudo abrir el archivo · " + e.message);
  }
}

/* ───────────── lienzo ───────────── */
const cv = $("#stage"), ctx = cv.getContext("2d");
let W = 0, H = 0, DPR = 1, dirty = true;
function resize(){
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * DPR; cv.height = H * DPR;
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  dirty = true;
}
window.addEventListener("resize", resize);
function loop(){
  if (S.view === "red") { if (G.alpha > 0.002 || G.drag) { tick(); dirty = true; } }
  if (M.fly) { stepFly(); dirty = true; }
  if (dirty) { dirty = false; draw(); }
  requestAnimationFrame(loop);
}
function draw(){
  ctx.clearRect(0, 0, W, H);
  if (S.view === "mapa") drawMap();
  else if (S.view === "red") drawGraph();
}

/* ═══════════════ MAPA ═══════════════ */
const M = {cx:0.53, cy:0.36, z:3.2, fly:null};
let LAND = [], LAKES = [], BORD = [];
const mx = lon => (lon + 180) / 360;
const my = lat => { const f = Math.max(-85, Math.min(85, lat)) * Math.PI / 180; return (1 - Math.log(Math.tan(Math.PI/4 + f/2)) / Math.PI) / 2; };
function prepWorld(w){
  const pk = arr => arr.map(r => { const a = new Float32Array(r.length * 2); r.forEach((p, i) => { a[i*2] = mx(p[0]); a[i*2+1] = my(p[1]); }); return a; });
  LAND = pk(w.land); LAKES = pk(w.lakes || []); BORD = pk(w.borders || []);
  M.cx = mx(14); M.cy = my(41);
}
const msc = () => Math.max(W, 600) * M.z;
const toS = (X, Y) => [W/2 + (X - M.cx) * msc(), H/2 + (Y - M.cy) * msc()];
const toW = (sx, sy) => [M.cx + (sx - W/2) / msc(), M.cy + (sy - H/2) / msc()];
function clampMap(){
  M.z = Math.max(0.9, Math.min(60, M.z));
  M.cx = Math.max(0, Math.min(1, M.cx));
  M.cy = Math.max(0.05, Math.min(0.95, M.cy));
}
function polys(list, close){
  const k = msc(), ox = W/2 - M.cx * k, oy = H/2 - M.cy * k;
  ctx.beginPath();
  for (const a of list){
    ctx.moveTo(a[0]*k + ox, a[1]*k + oy);
    for (let i = 2; i < a.length; i += 2) ctx.lineTo(a[i]*k + ox, a[i+1]*k + oy);
    if (close) ctx.closePath();
  }
}
function mapPlaces(){ return D.lug.l.filter(l => S.cats.has(l.cat)); }
const alive = (p, y) => p.y0 != null && p.y0 <= y && (p.y1 ?? p.y0 + 70) >= y;
function mapPeople(){ return !S.births ? [] : S.year == null ? D.per : D.per.filter(p => alive(p, S.year)); }
/* tintas del mapa y de la red, de noche y de día */
const TINTAS = {
  noche:{mar0:"#22398c", mar1:"#111d54", red:"rgba(158,182,255,.10)", tierra:"#2c6070", costa:"rgba(196,232,218,.62)", lago:"#1b2d74", front:"rgba(196,232,218,.22)", hilo:"rgba(255,213,106,.75)", borde:"#0e1844", halo:"rgba(14,24,68,.88)", sel:"#ffd56a", rot:"#f2f1e6", nodo:"#152258"},
  dia:{mar0:"#d3e4ea", mar1:"#b4ccd9", red:"rgba(44,66,150,.10)", tierra:"#f3f3e4", costa:"rgba(36,56,130,.6)", lago:"#c6dbe4", front:"rgba(36,56,130,.24)", hilo:"rgba(168,50,29,.75)", borde:"#141f55", halo:"rgba(244,248,246,.92)", sel:"#a8321d", rot:"#141f55", nodo:"#f4f8f6"}
};
const TI = () => TINTAS[document.body.classList.contains("perg") ? "dia" : "noche"];
function drawMap(){
  const T = TI();
  // fondo
  const g = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, Math.max(W, H) * .7);
  g.addColorStop(0, T.mar0); g.addColorStop(1, T.mar1);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // retícula
  ctx.strokeStyle = T.red; ctx.lineWidth = 1;
  ctx.beginPath();
  for (let lon = -180; lon <= 180; lon += 15){ const [x] = toS(mx(lon), 0); ctx.moveTo(x, 0); ctx.lineTo(x, H); }
  for (let lat = -75; lat <= 75; lat += 15){ const [, y] = toS(0, my(lat)); ctx.moveTo(0, y); ctx.lineTo(W, y); }
  ctx.stroke();
  // tierra
  polys(LAND, true);
  ctx.fillStyle = T.tierra; ctx.fill();
  ctx.strokeStyle = T.costa; ctx.lineWidth = 1; ctx.stroke();
  polys(LAKES, true); ctx.fillStyle = T.lago; ctx.fill();
  ctx.strokeStyle = T.front; ctx.stroke();
  polys(BORD, false); ctx.strokeStyle = T.front; ctx.setLineDash([2, 3]); ctx.stroke(); ctx.setLineDash([]);

  const sel = S.sel;
  // vínculos geográficos de la figura seleccionada
  if (sel && sel.k === "p"){
    const p = IDX.p[sel.id];
    const [x0, y0] = toS(mx(p.lg.lon), my(p.lg.lat));
    ctx.lineWidth = 1;
    D.lug.l.filter(l => l.p.includes(p.id)).forEach(l => {
      const [x1, y1] = toS(mx(l.lon), my(l.lat));
      ctx.strokeStyle = T.hilo; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0+x1)/2, Math.min(y0, y1) - 30, x1, y1); ctx.stroke();
    });
    ctx.setLineDash([]);
  }
  if (sel && sel.k === "l"){
    const l = IDX.l[sel.id];
    const [x1, y1] = toS(mx(l.lon), my(l.lat));
    l.p.forEach(pid => { const p = IDX.p[pid]; if (!p) return;
      const [x0, y0] = toS(mx(p.lg.lon), my(p.lg.lat));
      ctx.strokeStyle = T.hilo; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0+x1)/2, Math.min(y0, y1) - 30, x1, y1); ctx.stroke();
    });
    ctx.setLineDash([]);
  }

  const boxes = [];
  const fits = (x, y, w) => { const b = [x - 2, y - 13, x + w + 2, y + 5]; if (boxes.some(o => b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1])) return false; boxes.push(b); return true; };
  const labels = [];
  // figuras (lugar de nacimiento)
  ctx.font = "500 14px 'Alegreya Sans', sans-serif";
  for (const p of mapPeople()){
    const [x, y] = toS(mx(p.lg.lon), my(p.lg.lat));
    if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue;
    const on = (sel && sel.k === "p" && sel.id === p.id) || (S.hover && S.hover.k === "p" && S.hover.id === p.id);
    const c = IDX.c[p.corr[0]]?.c || "#aaa";
    ctx.beginPath(); ctx.arc(x, y, on ? 7 : 4, 0, 7);
    ctx.fillStyle = c; ctx.fill();
    ctx.strokeStyle = on ? T.sel : T.borde; ctx.lineWidth = on ? 2.5 : 1.2; ctx.stroke();
    if (M.z > 7 || on) labels.push({x:x + 8, y:y + 4, t:p.n, on, pr:on ? 3 : 0, f:"500 14px 'Alegreya Sans', sans-serif"});
  }
  // lugares
  ctx.font = "600 16px 'Alegreya', serif";
  for (const l of mapPlaces()){
    const [x, y] = toS(mx(l.lon), my(l.lat));
    if (x < -30 || y < -30 || x > W + 30 || y > H + 30) continue;
    const on = (sel && sel.k === "l" && sel.id === l.id) || (S.hover && S.hover.k === "l" && S.hover.id === l.id);
    const c = D.lug.cats[l.cat].c, r = on ? 8 : 5.5;
    ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4);
    ctx.fillStyle = c; ctx.globalAlpha = on ? 1 : .9; ctx.fillRect(-r/2, -r/2, r, r);
    ctx.globalAlpha = 1; ctx.strokeStyle = T.borde; ctx.lineWidth = 1; ctx.strokeRect(-r/2, -r/2, r, r);
    if (on){ ctx.strokeStyle = c; ctx.strokeRect(-r, -r, r*2, r*2); }
    ctx.restore();
    if (M.z > 4.5 || on) labels.push({x:x + 10, y:y + 5, t:l.n, on, pr:on ? 3 : 1, f:"600 16px 'Alegreya', serif"});
  }
  labels.sort((a, b) => b.pr - a.pr);
  ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.strokeStyle = T.halo;
  for (const lb of labels){
    ctx.font = lb.f;
    if (!fits(lb.x, lb.y, ctx.measureText(lb.t).width) && !lb.on) continue;
    ctx.fillStyle = lb.on ? T.sel : T.rot;
    ctx.strokeText(lb.t, lb.x, lb.y); ctx.fillText(lb.t, lb.x, lb.y);
  }
}
function pickMap(sx, sy, dedo){
  let best = null, bd = dedo ? 22 * 22 : 14 * 14;
  for (const l of mapPlaces()){
    const [x, y] = toS(mx(l.lon), my(l.lat)); const d = (x-sx)**2 + (y-sy)**2;
    if (d < bd){ bd = d; best = {k:"l", id:l.id}; }
  }
  for (const p of mapPeople()){
    const [x, y] = toS(mx(p.lg.lon), my(p.lg.lat)); const d = (x-sx)**2 + (y-sy)**2;
    if (d < bd * .7){ bd = d; best = {k:"p", id:p.id}; }
  }
  return best;
}
function flyTo(lon, lat, z){
  M.fly = {x0:M.cx, y0:M.cy, z0:M.z, x1:mx(lon), y1:my(lat), z1:z ?? Math.max(M.z, 8), t0:performance.now()};
}
function stepFly(){
  const f = M.fly; f.t = Math.min(1, (performance.now() - f.t0) / 1100);
  const e = f.t < .5 ? 2*f.t*f.t : 1 - (-2*f.t + 2)**2 / 2;
  M.cx = f.x0 + (f.x1 - f.x0) * e; M.cy = f.y0 + (f.y1 - f.y0) * e;
  M.z = Math.exp(Math.log(f.z0) + (Math.log(f.z1) - Math.log(f.z0)) * e);
  if (f.t >= 1) M.fly = null;
}

/* ═══════════════ RED DE VÍNCULOS ═══════════════ */
const G = {nodes:[], edges:[], k:.75, x:0, y:0, alpha:1, drag:null};
const timeT = y => { if (y == null) y = -800; return y < 1400 ? (y + 800) / 2200 * .28 : .28 + (y - 1400) / 620 * .72; };
function buildGraph(){
  const deg = {};
  D.vin.v.forEach(([a, b]) => { deg[a] = (deg[a] || 0) + 1; deg[b] = (deg[b] || 0) + 1; });
  G.nodes = D.per.map(p => ({id:p.id, p, x:(timeT(p.y0) - .5) * 900 + (Math.random() - .5) * 60, y:(Math.random() - .5) * 500, vx:0, vy:0, r:6 + Math.sqrt(deg[p.id] || 0) * 3.2, deg:deg[p.id] || 0}));
  G.byId = {}; G.nodes.forEach(n => G.byId[n.id] = n);
  G.edges = D.vin.v.map(([a, b, t, note]) => ({a:G.byId[a], b:G.byId[b], t, note})).filter(e => e.a && e.b);
}
function gVisible(n){ return !S.gcorr.size || n.p.corr.some(c => S.gcorr.has(c)); }
function gEdges(){ return G.edges.filter(e => S.gtypes.has(e.t) && gVisible(e.a) && gVisible(e.b)); }
function tick(){
  const ns = G.nodes.filter(gVisible), es = gEdges(), a = G.alpha;
  for (let i = 0; i < ns.length; i++){
    const u = ns[i];
    for (let j = i + 1; j < ns.length; j++){
      const v = ns[j]; let dx = v.x - u.x, dy = v.y - u.y, d2 = dx*dx + dy*dy + .01;
      if (d2 > 250000) continue;
      const d = Math.sqrt(d2), mn = u.r + v.r + 46;
      const f = (5200 / d2 + (d < mn ? (mn - d) * .5 : 0)) * a;
      dx /= d; dy /= d; u.vx -= dx*f; u.vy -= dy*f; v.vx += dx*f; v.vy += dy*f;
    }
  }
  for (const e of es){
    const dx = e.b.x - e.a.x, dy = e.b.y - e.a.y, d = Math.sqrt(dx*dx + dy*dy) + .01;
    const f = (d - 125) * .03 * a; e.a.vx += dx/d*f; e.a.vy += dy/d*f; e.b.vx -= dx/d*f; e.b.vy -= dy/d*f;
  }
  for (const n of ns){
    if (S.timeAxis){ n.vx += ((timeT(n.p.y0) - .5) * 1400 - n.x) * .08 * a; }
    else n.vx -= n.x * .004 * a;
    n.vy -= n.y * .004 * a;
    if (G.drag && G.drag.n === n) { n.vx = n.vy = 0; continue; }
    n.vx *= .6; n.vy *= .6; n.x += n.vx; n.y += n.vy;
  }
  G.alpha *= .985;
}
function reheat(v = .7){ G.alpha = Math.max(G.alpha, v); }
const gS = (x, y) => [W/2 + (x + G.x) * G.k, H/2 + (y + G.y) * G.k];
const gW = (sx, sy) => [(sx - W/2) / G.k - G.x, (sy - H/2) / G.k - G.y];
function neighbors(id){
  const s = new Set([id]);
  gEdges().forEach(e => { if (e.a.id === id) s.add(e.b.id); if (e.b.id === id) s.add(e.a.id); });
  return s;
}
function drawGraph(){
  const T = TI();
  const g = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, Math.max(W, H) * .7);
  g.addColorStop(0, T.mar0); g.addColorStop(1, T.mar1);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // eje temporal
  if (S.timeAxis){
    ctx.font = "500 13px 'Alegreya Sans', sans-serif"; ctx.fillStyle = T.rot; ctx.strokeStyle = T.red;
    [-500, 0, 500, 1000, 1400, 1500, 1600, 1700, 1800, 1900, 2000].forEach(y => {
      const [sx] = gS((timeT(y) - .5) * 1400, 0);
      ctx.beginPath(); ctx.moveTo(sx, 70); ctx.lineTo(sx, H - 40); ctx.stroke();
      ctx.fillText(yr(y), sx + 4, 76);
    });
  }
  const focus = S.hover?.k === "p" ? S.hover.id : (S.sel?.k === "p" ? S.sel.id : null);
  const R = S.route, useR = !!R && !S.hover, rset = R && new Set(R);
  const onRoute = e => R.some((id, i) => i < R.length - 1 && ((e.a.id === id && e.b.id === R[i + 1]) || (e.b.id === id && e.a.id === R[i + 1])));
  const nb = useR ? rset : focus ? neighbors(focus) : null;
  const es = gEdges();
  for (const e of es){
    const on = nb && (useR ? onRoute(e) : (e.a.id === focus || e.b.id === focus));
    const [x1, y1] = gS(e.a.x, e.a.y), [x2, y2] = gS(e.b.x, e.b.y);
    ctx.strokeStyle = D.vin.tipos[e.t].c;
    ctx.globalAlpha = nb ? (on ? .95 : .06) : .38;
    ctx.lineWidth = on ? (useR ? 3.5 : 2) : 1.1;
    if (e.t === "rival") ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.setLineDash([]);
    if (e.t === "maestro" || e.t === "influencia" || e.t === "traduce"){
      const ang = Math.atan2(y2 - y1, x2 - x1), rr = e.b.r * G.k + 3;
      const ax = x2 - Math.cos(ang) * rr, ay = y2 - Math.sin(ang) * rr;
      ctx.fillStyle = D.vin.tipos[e.t].c;
      ctx.beginPath(); ctx.moveTo(ax, ay);
      ctx.lineTo(ax - Math.cos(ang - .4) * 7, ay - Math.sin(ang - .4) * 7);
      ctx.lineTo(ax - Math.cos(ang + .4) * 7, ay - Math.sin(ang + .4) * 7); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = "center";
  for (const n of G.nodes){
    if (!gVisible(n)) continue;
    const [x, y] = gS(n.x, n.y), r = n.r * Math.max(.6, Math.min(G.k, 1.8));
    if (x < -60 || y < -60 || x > W + 60 || y > H + 60) continue;
    const dim = nb && !nb.has(n.id);
    const c = IDX.c[n.p.corr[0]]?.c || "#aaa";
    ctx.globalAlpha = dim ? .18 : 1;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = T.nodo; ctx.fill();
    const im = IMG[n.id];
    if (im && r > 7){
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 1.5, 0, 7); ctx.clip();
      const s = Math.max((r*2) / im.width, (r*2) / im.height);
      ctx.drawImage(im, x - im.width * s / 2, y - im.height * s / 2.6, im.width * s, im.height * s);
      ctx.restore();
    }
    ctx.lineWidth = (focus === n.id || (useR && rset.has(n.id))) ? 3 : 1.8; ctx.strokeStyle = useR && rset.has(n.id) ? T.sel : c;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
    if (G.k > 1.05 || n.deg >= 4 || focus === n.id || (nb && nb.has(n.id))){
      ctx.font = (focus === n.id ? "700 18px" : "600 15.5px") + " 'Alegreya', serif";
      ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.strokeStyle = T.halo;
      ctx.strokeText(n.p.n, x, y + r + 14);
      ctx.fillStyle = focus === n.id ? T.sel : T.rot;
      ctx.fillText(n.p.n, x, y + r + 14);
    }
  }
  ctx.globalAlpha = 1; ctx.textAlign = "left";
}
function pickGraph(sx, sy, dedo){
  let best = null, bd = Infinity;
  for (const n of G.nodes){
    if (!gVisible(n)) continue;
    const [x, y] = gS(n.x, n.y), r = n.r * Math.max(.6, Math.min(G.k, 1.8)) + (dedo ? 14 : 4);
    const d = (x-sx)**2 + (y-sy)**2;
    if (d < r*r && d < bd){ bd = d; best = n; }
  }
  return best;
}
function centerNode(id){
  const n = G.byId[id]; if (!n) return;
  const sx = G.x, sy = G.y, tx = -n.x, ty = -n.y; let t = 0;
  const go = () => { t = Math.min(1, t + .06); const e = 1 - (1 - t) ** 3; G.x = sx + (tx - sx) * e; G.y = sy + (ty - sy) * e; dirty = true; if (t < 1) requestAnimationFrame(go); };
  go();
}

/* ───────────── interacción en el lienzo ───────────── */
const ptrs = new Map(); let pan = null, moved = false, pinch = null, gesto = false, p0 = null;
// tolerancia antes de que un toque se convierta en arrastre: un dedo nunca está quieto del todo
const umbral = e => e.pointerType === "touch" ? 10 : 4;
cv.addEventListener("pointerdown", e => {
  try { cv.setPointerCapture(e.pointerId); } catch {}
  ptrs.set(e.pointerId, [e.offsetX, e.offsetY]);
  if (ptrs.size === 1){ moved = false; gesto = false; p0 = [e.offsetX, e.offsetY]; }
  if (ptrs.size >= 2){
    // dos dedos: zoom. Nada de este gesto cuenta como toque, y se suelta cualquier nodo agarrado
    gesto = true; moved = true; G.drag = null; pan = null;
    const [a, b] = [...ptrs.values()];
    pinch = {d:Math.hypot(a[0]-b[0], a[1]-b[1]) || 1, z:S.view === "mapa" ? M.z : G.k};
    return;
  }
  if (S.view === "red"){
    const n = pickGraph(e.offsetX, e.offsetY, e.pointerType === "touch");
    if (n){ G.drag = {n, armado:false}; return; }
  }
  pan = {x:e.offsetX, y:e.offsetY, cx:M.cx, cy:M.cy, gx:G.x, gy:G.y};
  cv.classList.add("drag"); M.fly = null;
});
cv.addEventListener("pointermove", e => {
  const x = e.offsetX, y = e.offsetY;
  if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, [x, y]);
  if (pinch && ptrs.size >= 2){
    const [a, b] = [...ptrs.values()], d = Math.hypot(a[0]-b[0], a[1]-b[1]), mx0 = (a[0] + b[0]) / 2, my0 = (a[1] + b[1]) / 2;
    // el punto entre los dedos se queda quieto mientras se acerca o se aleja
    if (S.view === "mapa"){ const [wx, wy] = toW(mx0, my0); M.z = pinch.z * d / pinch.d; clampMap(); M.fly = null; const [nx, ny] = toW(mx0, my0); M.cx += wx - nx; M.cy += wy - ny; clampMap(); }
    else { const [wx, wy] = gW(mx0, my0); G.k = Math.max(.25, Math.min(4, pinch.z * d / pinch.d)); const [nx, ny] = gW(mx0, my0); G.x += nx - wx; G.y += ny - wy; }
    dirty = true; return;
  }
  if (gesto) return;   // queda un dedo tras el zoom: se ignora hasta soltarlo
  const lejos = p0 && Math.hypot(x - p0[0], y - p0[1]) > umbral(e);
  if (G.drag){
    if (!G.drag.armado){ if (!lejos) return; G.drag.armado = true; moved = true; reheat(.3); }
    const [wx, wy] = gW(x, y); G.drag.n.x = wx; G.drag.n.y = wy; reheat(.25); return;
  }
  if (pan){
    if (!moved && !lejos) return;
    moved = true;
    const dx = x - pan.x, dy = y - pan.y;
    if (S.view === "mapa"){ M.cx = pan.cx - dx / msc(); M.cy = pan.cy - dy / msc(); clampMap(); }
    else { G.x = pan.gx + dx / G.k; G.y = pan.gy + dy / G.k; }
    dirty = true; return;
  }
  if (e.pointerType !== "touch") hover(x, y);
});
const endPtr = e => {
  ptrs.delete(e.pointerId);
  if (ptrs.size < 2) pinch = null;
  if (ptrs.size){ return; }               // aún quedan dedos en la pantalla
  const wasDrag = G.drag; G.drag = null;
  if (!moved && !gesto && e.type === "pointerup"){
    const t = e.pointerType === "touch";
    if (S.view === "mapa"){ const h = pickMap(e.offsetX, e.offsetY, t); if (h) open(h.k, h.id); }
    else if (S.view === "red"){ const n = wasDrag?.n || pickGraph(e.offsetX, e.offsetY, t); if (n) open("p", n.id); }
  }
  pan = null; gesto = false; cv.classList.remove("drag");
};
cv.addEventListener("pointerup", endPtr);
cv.addEventListener("pointercancel", endPtr);
cv.addEventListener("pointerleave", () => { if (!pan) { S.hover = null; $("#tip").hidden = true; dirty = true; } });
cv.addEventListener("wheel", e => {
  e.preventDefault();
  const f = Math.exp(-e.deltaY * .0015);
  if (S.view === "mapa"){
    const [wx, wy] = toW(e.offsetX, e.offsetY);
    M.z *= f; clampMap(); M.fly = null;
    const [nx, ny] = toW(e.offsetX, e.offsetY); M.cx += wx - nx; M.cy += wy - ny; clampMap();
  } else {
    const [wx, wy] = gW(e.offsetX, e.offsetY);
    G.k = Math.max(.25, Math.min(4, G.k * f));
    const [nx, ny] = gW(e.offsetX, e.offsetY); G.x += nx - wx; G.y += ny - wy;
  }
  dirty = true;
}, {passive:false});
function hover(x, y){
  let h = null, html = "";
  if (S.view === "mapa"){
    h = pickMap(x, y);
    if (h?.k === "l"){ const l = IDX.l[h.id]; html = `<b>${esc(l.n)}</b><span>${esc(D.lug.cats[l.cat].n)} · ${esc(l.pais)} · ${esc(l.era)}</span>`; }
    if (h?.k === "p"){ const p = IDX.p[h.id]; html = `<b>${esc(p.n)}</b><span>Nace en ${esc(p.lg.n)} · ${esc(p.a)}</span>`; }
  } else if (S.view === "red"){
    const n = pickGraph(x, y);
    if (n){ h = {k:"p", id:n.id}; html = `<b>${esc(n.p.n)}</b><span>${esc(n.p.a)} · ${esc(n.p.rol)} · ${n.deg} vínculos</span>`; }
  }
  const same = (h?.id === S.hover?.id && h?.k === S.hover?.k);
  S.hover = h;
  const tip = $("#tip");
  if (h){ tip.innerHTML = html; tip.hidden = false; tip.style.left = Math.min(x + 16, W - 290) + "px"; tip.style.top = (y + 16) + "px"; }
  else tip.hidden = true;
  cv.classList.toggle("hov", !!h);
  if (!same) dirty = true;
}

/* ═══════════════ VISTAS ═══════════════ */
function setView(v){
  S.view = v;
  document.querySelectorAll("#views button").forEach(b => b.classList.toggle("on", b.dataset.v === v));
  $("#crono").hidden = v !== "crono";
  cv.style.visibility = v === "crono" ? "hidden" : "visible";
  $("#stMode").innerHTML = `<b>${{mapa:"Mapa", red:"Red de vínculos", crono:"Cronología"}[v]}</b>`;
  if (v === "red") reheat(.9);
  if (v === "crono") renderCrono();
  legend(); dirty = true;
}
const yearInfo = () => `Figuras vivas en ${yr(S.year)} · ${mapPeople().length}`;
function legend(){
  let h = "", info = "";
  if (S.view === "mapa"){
    h = Object.entries(D.lug.cats).map(([k, c]) => `<span><i style="background:${c.c}"></i>${esc(c.n)}</span>`).join("") + `<span><i style="border:1.5px solid var(--au);border-radius:50%;transform:none"></i>Nacimiento</span>`;
    h = `<button class="lg${S.year != null ? " on" : ""}" data-a="year">Época</button>` + (S.year != null ? `<input type="range" id="yrR" min="-600" max="2000" step="10" value="${S.year}" aria-label="Año"><b class="yrv" id="yrV">${yr(S.year)}</b>` : "") + h;
    info = S.year != null ? yearInfo() : "Arrastra · rueda para acercar · toca un punto";
  } else if (S.view === "red"){
    h = (S.route ? `<button class="lg on" data-a="ruta">Conexión: ${esc(IDX.p[S.route[0]].n)} → ${esc(IDX.p[S.route.at(-1)].n)} ✕</button>` : "") + `<button class="lg${S.timeAxis ? " on" : ""}" data-a="time">Eje temporal</button>` +
      (S.gcorr.size ? `<button class="lg on" data-a="all">${esc([...S.gcorr].map(k => IDX.c[k].n).join(", "))} ✕</button>` : "") +
      Object.entries(D.vin.tipos).map(([k, c]) => `<button class="lg${S.gtypes.has(k) ? " on" : ""}" data-t="${k}"><i class="ln" style="background:${c.c}"></i>${esc(c.n)}</button>`).join("");
    info = "Arrastra los nodos · → dirección de la influencia";
  } else info = `${D.cro.length} acontecimientos`;
  $("#legend").innerHTML = h; $("#stInfo").textContent = info;
}

/* ═══════════════ RAÍL Y PANELES ═══════════════ */
const ICON = {
  figuras:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4.5 4.5-6 8-6s6.5 1.5 8 6"/>',
  lugares:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  corrientes:'<path d="M4 6c4 0 4 4 8 4s4-4 8-4M4 12c4 0 4 4 8 4s4-4 8-4M4 18c4 0 4 3 8 3s4-3 8-3"/>',
  simbolos:'<path d="M12 3l2.6 6.3 6.9.5-5.3 4.4 1.7 6.6L12 17.3 6.1 20.8l1.7-6.6L2.5 9.8l6.9-.5z"/>',
  teorias:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',
  arbol:'<circle cx="12" cy="3.5" r="1.8"/><circle cx="7" cy="7" r="1.8"/><circle cx="17" cy="7" r="1.8"/><circle cx="7" cy="13" r="1.8"/><circle cx="17" cy="13" r="1.8"/><circle cx="12" cy="16" r="1.8"/><circle cx="12" cy="20.5" r="1.8"/><path d="M12 5.3v9M8.6 7h6.8M8.6 13h6.8M8.4 8.2l2.4 6.6M15.6 8.2l-2.4 6.6M7 8.8v2.4M17 8.8v2.4M12 17.8v.9"/>',
  influyentes:'<path d="M4 18h16l-1.5-9-4.5 4-2-7-2 7-4.5-4z"/><path d="M4 21h16"/>',
  comparar:'<rect x="3" y="4" width="7.5" height="16"/><rect x="13.5" y="4" width="7.5" height="16"/><path d="M5.5 8h2.5M5.5 11h2.5M16 8h2.5M16 11h2.5"/>',
  conexiones:'<circle cx="5" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><circle cx="12" cy="11" r="2"/><path d="M7.1 7.4l3.3 2.4M13.5 12.4l3.7 3.9"/>',
  tarot:'<rect x="6" y="3" width="12" height="18" rx="1"/><path d="M12 8l2 4-2 4-2-4z"/>',
  astrologia:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><path d="M12 3v3.5M12 17.5V21M3 12h3.5M17.5 12H21M5.6 5.6l2.5 2.5M15.9 15.9l2.5 2.5M5.6 18.4l2.5-2.5M15.9 8.1l2.5-2.5"/>',
  todo:'<rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><rect x="13.5" y="13.5" width="7" height="7"/>',
  cielo:'<path d="M15.5 4.5a7.5 7.5 0 1 0 4 12.5 6 6 0 1 1-4-12.5z"/><path d="M18 4l.6 1.4L20 6l-1.4.6L18 8l-.6-1.4L16 6l1.4-.6z"/>',
  prueba:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.3 2.4c-.5.2-.8.7-.8 1.2v.9"/><circle cx="12" cy="16.8" r=".6" fill="currentColor"/>',
  natal:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
  recorridos:'<path d="M5 19c3-1 3-5 6-6s5 2 8-3"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="7" r="2"/><path d="M19 3v2"/>',
  tirada:'<rect x="2.5" y="6" width="6" height="11" rx=".5" transform="rotate(-12 5.5 11.5)"/><rect x="9" y="4.5" width="6" height="11" rx=".5"/><rect x="15.5" y="6" width="6" height="11" rx=".5" transform="rotate(12 18.5 11.5)"/>',
  sigilos:'<rect x="3.5" y="3.5" width="17" height="17"/><path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17M14.8 3.5v17" opacity=".45"/><path d="M6.3 17.7L12 6.3l5.7 5.7-8.5 0"/><circle cx="6.3" cy="17.7" r="1.4"/>',
  obras:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 9h18M3 15h18M7 5v4M12 5v4M17 5v4M7 15v4M12 15v4M17 15v4"/>',
  biblioteca:'<path d="M4 4h4v16H4zM10 4h4v16h-4z"/><path d="M16 5l3.5-1 3 15.5-3.5 1z"/>',
  corresp:'<path d="M3 5h18v14H3zM3 10h18M3 14.5h18M9 5v14M15 5v14"/>',
  web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
  biblio:'<path d="M5 4h10l4 4v12H5z"/><path d="M15 4v4h4M8 12h8M8 15.5h8M8 9h4"/>',
  cuaderno:'<path d="M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6z"/><path d="M6 3v18M9 8h6M9 12h6"/>',
  acerca:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>'
};
let TTAB = "mayores";
const SECC = [["figuras","Figuras"],["influyentes","Personas influyentes"],["conexiones","Conexiones entre figuras"],["comparar","Comparar figuras"],["lugares","Lugares"],["corrientes","Corrientes y creencias"],["simbolos","Símbolos"],["arbol","Árbol de la vida"],["teorias","Teorías"],["tarot","Tarot: arcanos, mazos y manuales"],["astrologia","Astrología"],["cielo","El cielo de hoy"],["biblioteca","Biblioteca de textos clave"],["obras","Cine, literatura, arte y música"],null,["recorridos","Recorridos guiados"],["tirada","Tirada de tarot"],["sigilos","Taller de sigilos"],["natal","Tus correspondencias"],["prueba","Pon a prueba tu saber"],["corresp","Tabla de correspondencias"],null,["web","Búsqueda en la web"],["cuaderno","Cuaderno de investigación"],["biblio","Bibliografía y fuentes"],["acerca","Acerca de Arcanum"]];
function buildRail(){
  const ttl = id => id === "todo" ? "Índice de secciones · Ctrl+K" : SECC.find(s => s && s[0] === id)[1];
  $("#rail").innerHTML = ["todo", null, ...RAIL_MAIN.slice(0, -1), null, "cuaderno"].map(id => id ? `<button data-p="${id}" data-tip="${ttl(id)}" aria-label="${ttl(id)}"${id === "todo" ? ' class="rtodo"' : ""}><svg viewBox="0 0 24 24">${ICON[id]}</svg>${id === "cuaderno" ? '<span class="badge" id="nbBadge" hidden></span>' : ""}</button>` : "<hr>").join("");
  $("#rail").addEventListener("click", e => { const b = e.target.closest("button"); if (b) togglePanel(b.dataset.p); });
  if (!$("#rtip")) document.body.insertAdjacentHTML("beforeend", '<div class="rtip" id="rtip" hidden></div>');
  const rt = $("#rtip");
  $("#rail").addEventListener("mouseover", e => { const b = e.target.closest("button[data-tip]"); if (!b) return; const r = b.getBoundingClientRect(); rt.textContent = b.dataset.tip; rt.style.left = (r.right + 8) + "px"; rt.style.top = (r.top + r.height / 2) + "px"; rt.hidden = false; });
  $("#rail").addEventListener("mouseleave", () => rt.hidden = true);
  $("#rail").addEventListener("scroll", () => rt.hidden = true);
  nbBadge();
}
function togglePanel(p, force){
  if (p === "todo"){ $("#idx").hidden ? openIdx() : closeIdx(); return; }
  if (!$("#idx").hidden) closeIdx();
  if (p === "simbolos"){ openSala(); return; }
  if (p === "arbol"){ openArbol(); return; }
  if (p === "comparar"){ openCmp(); return; }
  if (S.panel === p && !force){ closePanel(); return; }
  S.panel = p;
  document.querySelectorAll("#rail button").forEach(b => b.classList.toggle("on", b.dataset.p === p));
  const t = SECC.find(s => s && s[0] === p)[1];
  $("#panelT").textContent = t; $("#panel").hidden = false;
  RENDER[p]();
}
function closePanel(){ S.panel = null; $("#panel").hidden = true; document.querySelectorAll("#rail button").forEach(b => b.classList.remove("on")); }
const corrChip = (id, on, attr = "data-c") => { const c = IDX.c[id]; return c ? `<button class="${on ? "on" : ""}" ${attr}="${id}"><i style="background:${c.c}"></i>${esc(c.n)}</button>` : ""; };
const avatar = p => THUMB[p.id] ? `<img src="${esc(THUMB[p.id])}" alt="" loading="lazy">` : esc(p.n[0]);

const RENDER = {
  figuras(){
    const B = $("#panelB");
    B.innerHTML = `<div class="fld"><input id="pq" type="search" placeholder="Filtrar figuras…" value="${esc(S.pq)}"></div>
      <div class="grp"><span>Corriente</span><button class="btn" id="psort" style="padding:2px 7px">${S.psort === "crono" ? "Orden: cronológico" : "Orden: A–Z"}</button></div>
      <div class="chips tira" id="pchips">${D.cor.map(c => corrChip(c.id, S.pfilter.has(c.id))).join("")}</div>
      <div id="plist"></div>`;
    const list = () => {
      const q = norm(S.pq);
      let ps = D.per.filter(p => (!S.pfilter.size || p.corr.some(c => S.pfilter.has(c))) && (!q || norm(p.n + " " + p.rol + " " + p.lg.n).includes(q)));
      ps.sort(S.psort === "crono" ? (a, b) => (a.y0 ?? -9999) - (b.y0 ?? -9999) : (a, b) => a.n.localeCompare(b.n, "es"));
      $("#plist").innerHTML = `<div class="grp"><span>${ps.length} figuras</span></div>` + ps.map(p =>
        `<button class="item${S.sel?.k === "p" && S.sel.id === p.id ? " on" : ""}" data-id="${p.id}"><span class="av">${avatar(p)}</span><span class="tx"><b>${esc(p.n)}</b><span>${esc(p.a)} · ${esc(p.rol)}</span></span><span class="dot" style="background:${IDX.c[p.corr[0]].c}"></span></button>`).join("");
    };
    list();
    $("#pq").oninput = e => { S.pq = e.target.value; list(); };
    $("#psort").onclick = () => { S.psort = S.psort === "crono" ? "az" : "crono"; RENDER.figuras(); };
    $("#pchips").onclick = e => { const b = e.target.closest("button"); if (!b) return; const c = b.dataset.c; S.pfilter.has(c) ? S.pfilter.delete(c) : S.pfilter.add(c); b.classList.toggle("on"); list(); };
    $("#plist").onclick = e => { const b = e.target.closest(".item"); if (b) open("p", b.dataset.id, true); };
  },
  lugares(){
    const B = $("#panelB"), cnt = {};
    D.lug.l.forEach(l => cnt[l.cat] = (cnt[l.cat] || 0) + 1);
    B.innerHTML = `<div class="grp"><span>Capas del mapa</span></div>` +
      Object.entries(D.lug.cats).map(([k, c]) => `<button class="toggle${S.cats.has(k) ? " on" : ""}" data-cat="${k}"><span class="sw"><i></i></span><span class="c" style="background:${c.c}"></span><span class="nm">${esc(c.n)}</span><span class="ct">${cnt[k] || 0}</span></button>`).join("") +
      `<button class="toggle${S.births ? " on" : ""}" data-cat="_births"><span class="sw"><i></i></span><span class="c" style="border:1.5px solid var(--au);border-radius:50%;transform:none"></span><span class="nm">Lugar de nacimiento de las figuras</span><span class="ct">${D.per.length}</span></button>
      <div class="fld"><input id="lq" type="search" placeholder="Filtrar lugares o países…"></div><div id="llist"></div>`;
    const list = (q = "") => {
      q = norm(q);
      const ls = D.lug.l.filter(l => !q || norm(l.n + " " + l.pais + " " + l.res).includes(q)).sort((a, b) => a.pais.localeCompare(b.pais, "es") || a.n.localeCompare(b.n, "es"));
      let last = "";
      $("#llist").innerHTML = ls.map(l => { const h = l.pais !== last ? `<div class="grp"><span>${esc(l.pais)}</span></div>` : ""; last = l.pais;
        return h + `<button class="item" data-id="${l.id}"><span class="dot" style="background:${D.lug.cats[l.cat].c}"></span><span class="tx"><b>${esc(l.n)}</b><span>${esc(D.lug.cats[l.cat].n)} · ${esc(l.era)}</span></span></button>`; }).join("");
    };
    list();
    $("#lq").oninput = e => list(e.target.value);
    B.querySelectorAll(".toggle").forEach(t => t.onclick = () => {
      const k = t.dataset.cat;
      if (k === "_births") S.births = !S.births; else S.cats.has(k) ? S.cats.delete(k) : S.cats.add(k);
      t.classList.toggle("on"); dirty = true;
    });
    $("#llist").onclick = e => { const b = e.target.closest(".item"); if (b) open("l", b.dataset.id, true); };
  },
  corrientes(){
    $("#panelB").innerHTML = `<p class="hint">Cada corriente con sus creencias centrales según sus propios textos. Describir una creencia no implica afirmarla.</p>` +
      D.cor.map(c => {
        const n = D.per.filter(p => p.corr.includes(c.id)).length;
        return `<div class="corr"><h3><i style="background:${c.c}"></i>${esc(c.n)}</h3><div class="era">${esc(c.era)} · ${n} figuras</div><p>${esc(c.res)}</p>
        <ul>${c.cree.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <p style="margin-top:7px;font-size:16px;color:var(--txt-dim)">Textos: ${c.textos.map(esc).join(" · ")}</p>
        <p class="fnote">Fuentes: ${(D.fu.corr[c.id] || []).map(k => { const r = D.fu.refs[k]; return `<button class="cl" data-biblio="1" title="${esc(citeTxt(r))}">${esc(r.a.split(/[,;(]/)[0] + " (" + r.y + ")")}</button>`; }).join(" · ")} · <a href="${wikiURL(c.wiki)}" target="_blank" rel="noopener">Wikipedia ↗</a></p>
        <div class="acts"><button class="btn" data-red="${c.id}">Ver en la red</button><button class="btn" data-fig="${c.id}">Figuras</button><button class="btn" data-web="${esc(c.n)}">Buscar en la web</button><button class="btn${inNb("c", c.id) ? " saved" : ""}" data-save="${c.id}">${inNb("c", c.id) ? "Guardado" : "Guardar"}</button></div></div>`;
      }).join("");
    $("#panelB").onclick = e => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.red){ S.gcorr = new Set([b.dataset.red]); setView("red"); reheat(1); }
      if (b.dataset.fig){ S.pfilter = new Set([b.dataset.fig]); togglePanel("figuras", true); }
      if (b.dataset.web){ webSearch(b.dataset.web); }
      if (b.dataset.biblio){ togglePanel("biblio", true); return; }
      if (b.dataset.save){ const c = IDX.c[b.dataset.save]; nbToggle({k:"c", id:c.id, t:c.n}); RENDER.corrientes(); }
    };
  },
  teorias(){
    const st = D.teo.estados;
    $("#panelB").innerHTML = `<p class="hint">Hipótesis, leyendas y debates del campo, con lo que dice hoy la investigación.</p>
      <div class="chips">${Object.entries(st).map(([k, s]) => `<span class="chip"><i style="background:${s.c}"></i>${esc(s.n)}</span>`).join("")}</div>` +
      D.teo.t.map(t => `<div class="teo" data-id="${t.id}"><span class="st" style="--c:${st[t.st].c};border-color:${st[t.st].c}">${esc(st[t.st].n)}</span><h3>${esc(t.n)}</h3><p>${esc(t.tesis)}</p></div>`).join("");
    $("#panelB").onclick = e => { const d = e.target.closest(".teo"); if (d) open("t", d.dataset.id); };
  },
  tarot(){
    const TT = [["mayores", "Mayores · 22"], ["menores", "Menores · 56"], ["mazos", "Mazos"], ["manuales", "Manuales"], ["historia", "Historia"]];
    let body = "";
    if (TTAB === "mayores") body = `<p class="hint">Los 22 arcanos mayores con su letra hebrea, su atribución astrológica y su sendero en el Árbol de la Vida según la Golden Dawn.</p><div class="tgrid">${D.tar.map(a => `<button class="tcard" data-go="a:${a.id}">${tcard(a)}</button>`).join("")}</div>`;
    if (TTAB === "menores") body = `<p class="hint">Los 56 arcanos menores en cuatro palos, uno por elemento. La Golden Dawn asignó a cada carta numerada un decanato del zodiaco y a cada figura una combinación de elementos.</p>` +
      Object.entries(D.men.palos).map(([k, P]) => `<div class="grp"><span style="color:${P.c}">${PALO_G[k]} ${esc(P.n)} · ${esc(P.el)}</span></div><p class="hint" style="padding-top:0">${esc(P.tema.charAt(0).toUpperCase() + P.tema.slice(1))}.</p><div class="tgrid mg">${D.men.cartas.filter(m => m.p === k).map(m => `<button class="tcard sm" data-go="n:${m.id}">${mcard(m)}</button>`).join("")}</div>`).join("");
    if (TTAB === "mazos") body = `<p class="hint">Los mazos que marcaron la historia del tarot, del juego de corte renacentista a las barajas ocultistas.</p>` + D.obr.filter(o => o.t === "mazo").map(o => `<button class="item" data-go="o:${o.id}"><span class="av ob" style="--ac:${OT.mazo.c}">${OT.mazo.g}</span><span class="tx"><b>${esc(o.n)}</b><span>${o.y} · ${esc(o.au)}</span></span></button>`).join("");
    if (TTAB === "manuales") body = `<p class="hint">Los libros que enseñaron a leer el tarot, del mito egipcio de 1781 a los manuales psicológicos actuales, y la historia académica.</p>` + D.tex.filter(x => x.man === "tarot").sort((a, b) => a.y - b.y).map(x => `<button class="item" data-go="x:${x.id}"><span class="av bk">${esc(x.n[0])}</span><span class="tx"><b>${esc(x.n)}</b><span>${esc(x.f)} · ${esc(x.au)}</span></span></button>`).join("");
    if (TTAB === "historia") body = `<div class="ahist">${D.men.historia.map(([y, t, x]) => `<div class="ah"><b>${yr(y)}</b><div><h4>${esc(t)}</h4><p>${esc(x)}</p></div></div>`).join("")}</div>`;
    $("#panelB").innerHTML = `<div class="chips">${TT.map(([k, n]) => `<button class="${TTAB === k ? "on" : ""}" data-tt2="${k}">${n}</button>`).join("")}</div>${body}
      <div class="grp"><span>Fuentes</span></div><ul class="refs pad">${D.fu.tema.tarot.map(refHTML).join("")}</ul>`;
    $("#panelB").onclick = e => { const b = e.target.closest("[data-tt2],[data-go]"); if (!b) return; if (b.dataset.tt2){ TTAB = b.dataset.tt2; RENDER.tarot(); return; } const [k, id] = b.dataset.go.split(":"); open(k, id); };
  },
  biblioteca(){
    const B = $("#panelB");
    B.innerHTML = `<div class="chips">${[["", "Todos"], ["tarot", "Manuales de tarot"], ["astrologia", "Manuales de astrología"]].map(([k, n]) => `<button class="${(S.xman || "") === k ? "on" : ""}" data-xm="${k}">${n}</button>`).join("")}</div><div class="fld"><input id="xq" type="search" placeholder="Filtrar textos o autores…" value="${esc(S.xq)}"></div><div id="xlist"></div>`;
    B.querySelector(".chips").onclick = e => { const b = e.target.closest("[data-xm]"); if (b){ S.xman = b.dataset.xm; RENDER.biblioteca(); } };
    const list = () => {
      const q = norm(S.xq);
      const xs = D.tex.filter(x => (!S.xman || x.man === S.xman) && (!q || norm(x.n + " " + x.au + " " + x.res).includes(q)));
      $("#xlist").innerHTML = `<div class="grp"><span>${xs.length} textos · orden cronológico</span></div>` + xs.map(x =>
        `<button class="item${S.sel?.k === "x" && S.sel.id === x.id ? " on" : ""}" data-id="${x.id}"><span class="av bk">${esc(x.n[0])}</span><span class="tx"><b>${esc(x.n)}</b><span>${esc(x.f)} · ${esc(x.au)}</span></span><span class="dot" style="background:${IDX.c[x.corr[0]].c}"></span></button>`).join("");
    };
    list();
    $("#xq").oninput = e => { S.xq = e.target.value; list(); };
    $("#xlist").onclick = e => { const b = e.target.closest(".item"); if (b) open("x", b.dataset.id); };
  },
  corresp(){ renderCorresp(); },
  obras(){ renderObras(); },
  astrologia(){ renderAstro(); },
  cielo(){ renderCielo(); },
  recorridos(){ renderRecorridos(); },
  tirada(){ renderTirada(); },
  sigilos(){ renderSigilos(); },
  natal(){ renderNatal(); },
  prueba(){ renderPrueba(); },
  influyentes(){
    const AMB = ["Política", "Ciencia", "Literatura", "Arte", "Música", "Cine", "Religión"];
    const ps = D.per.filter(p => p.inf);
    $("#panelB").innerHTML = `<p class="hint">Personas influyentes fuera del ocultismo (gobernantes, científicos, escritores, artistas, músicos y cineastas) que practicaron, estudiaron o tomaron estas ideas en serio. Cada ficha explica hasta dónde llegó su implicación y cita sus fuentes.</p>` +
      AMB.map(a => { const xs = ps.filter(p => p.inf === a).sort((x, y) => (x.y0 ?? 0) - (y.y0 ?? 0)); return xs.length ? `<div class="grp"><span>${a} · ${xs.length}</span></div>` + xs.map(p =>
        `<button class="item" data-id="${p.id}"><span class="av">${avatar(p)}</span><span class="tx"><b>${esc(p.n)}</b><span>${esc(p.a)} · ${esc(p.rol)}</span></span><span class="dot" style="background:${IDX.c[p.corr[0]].c}"></span></button>`).join("") : ""; }).join("");
    $("#panelB").onclick = e => { const b = e.target.closest(".item"); if (b) open("p", b.dataset.id, true); };
  },
  conexiones(){ renderRuta(); },
  web(){ renderWeb(); },
  cuaderno(){ renderNb(); },
  biblio(){ renderBiblio(); },
  acerca(){
    $("#panelB").innerHTML = `<div class="about">
      <h3>Qué es</h3><p><strong>Arcanum</strong> es un atlas para investigar la historia del ocultismo y el esoterismo occidental: quién creyó qué, dónde, cuándo y con quién se relacionó.</p>
      <h3>Cómo usarlo</h3><p><strong>Mapa</strong>: lugares de interés y lugares de nacimiento. <strong>Red</strong>: maestros, discípulos, influencias y rupturas; activa el eje temporal para ordenar por época. <strong>Cronología</strong>: hitos desde Pitágoras hasta hoy. Activa <strong>Época</strong> en el mapa para ver qué figuras vivían en un año concreto. Consulta los <strong>arcanos del tarot</strong>, la <strong>biblioteca</strong> de textos clave y la <strong>tabla de correspondencias</strong>. Busca con <strong>/</strong> y guarda lo que te interese en el <strong>cuaderno</strong>, que puedes exportar en Markdown.</p>
      <h3>Búsqueda en tiempo real</h3><p>Consulta en vivo Wikipedia (español e inglés), Wikidata, Internet Archive (libros y textos escaneados), Open Library, artículos académicos (Crossref) y, de forma opcional, noticias recientes vía GDELT. Las fichas de figuras cargan su resumen e imagen desde Wikipedia en el momento.</p>
      <h3>Fuentes</h3><p>Cada ficha termina con sus <strong>fuentes</strong>: estudios académicos de referencia, fuentes primarias cuando las hay y el artículo de Wikipedia que se consulta en vivo. El panel <strong>Bibliografía</strong> reúne todas las referencias, con enlaces a WorldCat y Google Libros y la lista de fichas que cita cada una. Los vínculos y los hitos remiten a las fichas de sus figuras.</p>
      <h3>Obras</h3><p>El panel <strong>Cine, literatura, arte y música</strong> reúne películas, novelas, poemas, cómics, pinturas, barajas de tarot, discos y óperas marcados por estas ideas. Cada ficha explica la influencia, enlaza con sus figuras y ofrece dónde verla, leerla o escucharla: enlaces directos cuando la obra es de dominio público y plataformas legales en los demás casos.</p>
      <h3>Recorridos, tirada y sigilos</h3><p>Los <strong>recorridos guiados</strong> son viajes narrados por el mapa: la voz cuenta cada parada y el mapa vuela a la siguiente. La <strong>tirada de tarot</strong> baraja los arcanos mayores para leerlos como símbolos. El <strong>taller de sigilos</strong> recrea los métodos históricos de Agrippa y de Austin Osman Spare.</p>
      <h3>Navegar</h3><p>El primer botón de la barra lateral (en el teléfono, la pestaña <strong>Índice</strong>) abre el <strong>índice</strong> con todas las secciones agrupadas y un buscador (también con Ctrl + K). La flecha <strong>←</strong> de cada sección y ficha vuelve un paso atrás, al punto donde dejaste la lectura; el botón «Atrás» del teléfono o del navegador hace lo mismo. <strong>El cielo de hoy</strong> calcula en tu dispositivo la posición del Sol y la fase y el signo de la Luna.</p>
      <h3>Tarot y astrología</h3><p>El panel de <strong>tarot</strong> reúne los 78 arcanos (los menores con los decanatos y las figuras de la Golden Dawn), los mazos históricos, los manuales y la historia del tarot. El de <strong>astrología</strong> presenta signos, planetas, casas y aspectos en una rueda interactiva, con su historia, sus manuales y lo que dice hoy la ciencia.</p>
      <h3>Juegos y descubrimientos</h3><p><strong>Pon a prueba tu saber</strong> genera rondas de diez preguntas a partir del atlas (teclas 1–4 para responder). <strong>Tus correspondencias</strong> muestra, para una fecha de nacimiento, el signo, el planeta, los arcanos y las sefirot que le asignaba la tradición, como sistema simbólico histórico. Cada día, al abrir la app, aparece un <strong>hallazgo del día</strong>.</p>
      <h3>Escuchar</h3><p>Cada ficha y cada comparación se pueden <strong>escuchar</strong> con el botón del altavoz. Se leen con las voces en español del dispositivo, sin enviar nada fuera. El reproductor permite pausar, saltar de sección, cambiar la velocidad y la voz. El botón <strong>Aa</strong> agranda la letra de las fichas.</p>
      <h3>Criterio</h3><p>Arcanum describe creencias, no las afirma. Cada teoría lleva su estado según la investigación actual (consenso, debatido, refutado o sin resolver). Las coordenadas de algunos lugares son aproximadas.</p>
      <h3>Atajos</h3><p><strong>/</strong> buscar · <strong>1 2 3</strong> cambiar de vista · <strong>← →</strong> pasar arcanos · <strong>Ctrl + K</strong> índice · <strong>L</strong> escuchar la ficha · <strong>Esc</strong> cerrar</p>
      <p style="margin-top:16px;color:var(--txt-faint)">Cartografía: Natural Earth (dominio público). Imágenes y resúmenes: Wikipedia, CC BY-SA. Código abierto.</p></div>`;
  }
};

/* ═══════════════ FICHAS ═══════════════ */
function open(k, id, fly){
  if (VOZ.src === "ds") vozStop();
  navPush(k, id);
  S.sel = {k, id}; dirty = true;
  const B = $("#dsB"); $("#dossier").hidden = false; B.scrollTop = 0;
  ({p:dsPersona, l:dsLugar, s:dsSimbolo, t:dsTeoria, w:dsWeb, a:dsTarot, x:dsTexto, f:dsSefira, o:dsObra, n:dsMenor, z:dsAstro}[k])(id, B);
  const fh = fuentesHTML(k, id), acts = B.querySelector(".ds-acts");
  if (fh) acts ? acts.insertAdjacentHTML("beforebegin", fh) : B.insertAdjacentHTML("beforeend", fh);
  if (canVoz && acts) acts.insertAdjacentHTML("afterbegin", `<button class="btn vzbtn" data-voz="ds">${IC_VOZ}<span>Escuchar</span></button>`);
  const AV = $("#arbolV"); if (AV){ AV.classList.add("ds"); if (!AV.hidden) drawArbol(); }
  if (k !== "w") history.replaceState(null, "", "#" + k + "=" + id);
  if (fly){
    if (k === "p" && S.view === "mapa") flyTo(IDX.p[id].lg.lon, IDX.p[id].lg.lat);
    if (k === "p" && S.view === "red") centerNode(id);
    if (k === "l"){ if (S.view !== "mapa") setView("mapa"); flyTo(IDX.l[id].lon, IDX.l[id].lat); }
  }
  if (S.panel === "obras") document.querySelectorAll("#olist .item").forEach(b => b.classList.toggle("on", k === "o" && b.dataset.id === id));
  if (S.panel === "biblioteca") document.querySelectorAll("#xlist .item").forEach(b => b.classList.toggle("on", k === "x" && b.dataset.id === id));
  if (S.panel === "figuras") document.querySelectorAll("#plist .item").forEach(b => b.classList.toggle("on", k === "p" && b.dataset.id === id));
}
function closeDs(){ if (VOZ.src === "ds") vozStop(); $("#dossier").hidden = true; S.sel = null; dirty = true; const AV = $("#arbolV"); if (AV){ AV.classList.remove("ds"); if (!AV.hidden) drawArbol(); } history.replaceState(null, "", location.pathname + location.search); }
const sec = (t, h) => h ? `<div class="ds-sec"><h4>${t}</h4>${h}</div>` : "";
const saveBtn = (k, id, t, u) => `<button class="btn${inNb(k, id) ? " saved" : ""}" data-save='${esc(JSON.stringify({k, id, t, u}))}'>${inNb(k, id) ? "✓ En el cuaderno" : "Guardar en cuaderno"}</button>`;
function bindDs(B){
  B.onclick = e => {
    const b = e.target.closest("[data-go],[data-save],[data-web],[data-fly],[data-gored],[data-arbol],[data-cmp],[data-biblio],[data-voz],[data-sig]"); if (!b) return;
    if (b.dataset.sig){ SIG.k = b.dataset.sig; closeDs(); togglePanel("sigilos", true); return; }
    if (b.dataset.voz){ vozRead("ds", $("#dsB h2")?.textContent || "Ficha"); return; }
    if (b.dataset.biblio){ togglePanel("biblio", true); return; }
    if (b.dataset.cmp){ const id = b.dataset.cmp; openCmp(id, S.cb !== id ? S.cb : S.ca !== id ? S.ca : [...nbrs(id)][0]); return; }
    if (b.dataset.arbol){ openArbol(); return; }
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id, true); }
    if (b.dataset.save){ const o = JSON.parse(b.dataset.save); nbToggle(o); const on = inNb(o.k, o.id); b.classList.toggle("saved", on); b.textContent = on ? "✓ En el cuaderno" : "Guardar en cuaderno"; }
    if (b.dataset.web){ webSearch(b.dataset.web); }
    if (b.dataset.fly){ const [lon, lat] = b.dataset.fly.split(",").map(Number); if (S.view !== "mapa") setView("mapa"); flyTo(lon, lat); }
    if (b.dataset.gored){ S.gcorr.clear(); setView("red"); centerNode(b.dataset.gored); }
  };
}
function dsPersona(id, B){
  const p = IDX.p[id];
  $("#dsT").textContent = "Figura";
  const links = D.vin.v.filter(v => v[0] === id || v[1] === id);
  const places = D.lug.l.filter(l => l.p.includes(id));
  const teos = D.teo.t.filter(t => t.p.includes(id));
  const ev = D.cro.filter(e => e[2].includes(id));
  const txs = D.tex.filter(x => x.p.includes(id));
  B.innerHTML = `<div class="ds-hero"><div class="ds-img" id="dsImg">${THUMB[id] ? "" : esc(p.n[0])}</div><div class="ds-t">
      <div class="ds-tag">${esc(p.rol)}</div>${p.inf ? `<span class="inf-tag">Influyente · ${esc(p.inf)}</span>` : ""}<h2>${esc(p.n)}</h2>
      <div class="sub">${esc(p.a)}<br>Nace en <button class="link" style="display:inline;border:0;padding:0;width:auto;color:var(--au-hi)" data-fly="${p.lg.lon},${p.lg.lat}">${esc(p.lg.n)}</button></div></div></div>` +
    sec("Corrientes", `<div class="chips">${p.corr.map(c => `<span class="chip"><i style="background:${IDX.c[c].c}"></i>${esc(IDX.c[c].n)}</span>`).join("")}</div>`) +
    sec("Semblanza", `<p>${esc(p.res)}</p>`) +
    sec("Creencias y doctrinas", `<ul>${p.cree.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`) +
    sec("Obras", `<ul>${p.obras.map(x => `<li><i>${esc(x)}</i></li>`).join("")}</ul>`) +
    sec(`Personas vinculadas · ${links.length}`, links.map(([a, b, t, note, fte]) => {
      const o = IDX.p[a === id ? b : a], dir = t === "maestro" ? (a === id ? "discípulo" : "maestro") : t === "influencia" ? (a === id ? "influyó en" : "influido por") : t === "traduce" ? (a === id ? "traducido por" : "tradujo a") : D.vin.tipos[t].n.toLowerCase();
      return `<button class="link" data-go="p:${o.id}" title="${esc(note)}"><span class="k" style="background:${D.vin.tipos[t].c}"></span><b>${esc(o.n)}</b><i>${esc(dir)} · ${esc(note)}${D.fu.refs[fte] ? `<em class="lk-f">Fuente: ${esc(D.fu.refs[fte].a.split(/[,(]/)[0].trim())}, ${esc(D.fu.refs[fte].y)}</em>` : ""}</i></button>`;
    }).join("")) +
    sec("En la biblioteca", txs.map(x => `<button class="link" data-go="x:${x.id}"><span class="k" style="background:${IDX.c[x.corr[0]].c}"></span><b>${esc(x.n)}</b><i>${esc(x.f)}</i></button>`).join("")) +
    sec("En el cine, la literatura y el arte", obraLinks(D.obr.filter(o => o.p.includes(id)))) +
    sec("Lugares de interés", places.map(l => `<button class="link" data-go="l:${l.id}"><span class="k" style="background:${D.lug.cats[l.cat].c}"></span><b>${esc(l.n)}</b><i>${esc(l.pais)}</i></button>`).join("")) +
    sec("Teorías y debates", teos.map(t => `<button class="link" data-go="t:${t.id}"><span class="k" style="background:${D.teo.estados[t.st].c}"></span><b>${esc(t.n)}</b><i>${esc(D.teo.estados[t.st].n)}</i></button>`).join("")) +
    sec("Cronología", ev.map(e => `<div class="link"><b style="color:var(--au);width:70px;flex:none">${yr(e[0])}</b><span>${esc(e[1])}</span></div>`).join("")) +
    sec("Wikipedia · en vivo", `<div class="ds-live" id="dsLive"><span class="spin"></span> Consultando…</div>`) +
    `<div class="ds-acts"><button class="btn pri" data-web="${esc(p.n)}">Investigar en la web</button><button class="btn" data-gored="${id}">Ver en la red</button><button class="btn" data-cmp="${id}">Comparar</button>${saveBtn("p", id, p.n)}</div>`;
  bindDs(B);
  if (THUMB[id]) $("#dsImg").style.backgroundImage = `url("${THUMB[id]}")`;
  wikiInto(p.wiki, "#dsLive", "#dsImg", id);
}
function dsLugar(id, B){
  const l = IDX.l[id], c = D.lug.cats[l.cat];
  $("#dsT").textContent = "Lugar";
  const ev = D.cro.filter(e => e[3] === id);
  B.innerHTML = `<div class="ds-hero"><div class="ds-img" id="dsImg" style="font-size:30px;--ac:${c.c}">◆</div><div class="ds-t">
      <div class="ds-tag" style="--tc:${c.c}">${esc(c.n)}</div><h2>${esc(l.n)}</h2>
      <div class="sub">${esc(l.pais)} · ${esc(l.era)}<br>${l.lat.toFixed(3)}°, ${l.lon.toFixed(3)}°</div></div></div>` +
    sec("Descripción", `<p>${esc(l.res)}</p>`) +
    sec("Corrientes", l.corr.length && `<div class="chips">${l.corr.map(k => `<span class="chip"><i style="background:${IDX.c[k].c}"></i>${esc(IDX.c[k].n)}</span>`).join("")}</div>`) +
    sec("Figuras vinculadas", l.p.map(pid => IDX.p[pid]).filter(Boolean).map(p => `<button class="link" data-go="p:${p.id}"><span class="k" style="background:${IDX.c[p.corr[0]].c}"></span><b>${esc(p.n)}</b><i>${esc(p.a)}</i></button>`).join("")) +
    sec("Wikipedia · en vivo", `<div class="ds-live" id="dsLive"><span class="spin"></span> Consultando…</div>`) +
    sec("Acontecimientos", ev.map(e => `<div class="link"><b style="color:var(--au);width:70px;flex:none">${yr(e[0])}</b><span>${esc(e[1])}</span></div>`).join("")) +
    `<div class="ds-acts"><button class="btn pri" data-fly="${l.lon},${l.lat}">Ver en el mapa</button><button class="btn" data-web="${esc(l.n)}">Buscar en la web</button>
     <a class="btn" target="_blank" rel="noopener" href="https://www.openstreetmap.org/?mlat=${l.lat}&mlon=${l.lon}#map=15/${l.lat}/${l.lon}">OPenStreetMap ↗</a>${saveBtn("l", id, l.n)}</div>`;
  bindDs(B);
  wikiInto(l.wiki || l.n, "#dsLive", "#dsImg");
}
function svgSym(s, cls = ""){ return `<svg class="sg ${s.cls || ""} ${cls}" viewBox="0 0 100 100" aria-hidden="true">${s.svg}</svg>`; }
function dsSimbolo(id, B){
  const s = IDX.s[id];
  $("#dsT").textContent = "Símbolo";
  const rel = D.sim.filter(o => o.id !== id && o.corr.some(c => s.corr.includes(c))).slice(0, 8);
  B.innerHTML = `<div class="ds-hero"><div class="ds-img sym">${svgSym(s)}</div><div class="ds-t"><div class="ds-tag">Símbolo</div><h2>${esc(s.n)}</h2></div></div>` +
    sec("Significado", `<p>${esc(s.sig)}</p>`) +
    sec("Historia", `<p>${esc(s.hist)}</p>`) +
    sec("Tradiciones", `<div class="chips">${s.corr.map(k => `<span class="chip"><i style="background:${IDX.c[k].c}"></i>${esc(IDX.c[k].n)}</span>`).join("")}</div>`) +
    sec("Símbolos emparentados", rel.map(o => `<button class="link" data-go="s:${o.id}"><b>${esc(o.n)}</b></button>`).join("")) +
    `<div class="ds-acts">${id === "arbol" ? '<button class="btn pri" data-arbol="1">Abrir el árbol interactivo</button>' : ""}<button class="btn${id === "arbol" ? "" : " pri"}" data-web="${esc(s.n.split("·")[0].trim())} símbolo">Buscar en la web</button>${saveBtn("s", id, s.n)}</div>`;
  bindDs(B);
}
function dsTeoria(id, B){
  const t = IDX.t[id], st = D.teo.estados[t.st];
  $("#dsT").textContent = "Teoría";
  B.innerHTML = `<div class="ds-hero" style="display:block"><span class="st" style="--c:${st.c};border-color:${st.c}">${esc(st.n)}</span>
      <div class="ds-t"><h2 style="margin-top:9px">${esc(t.n)}</h2></div></div>` +
    sec("La tesis", `<p>${esc(t.tesis)}</p>`) +
    sec("Qué dice la investigación", `<p>${esc(t.prueba)}</p>`) +
    sec("Figuras implicadas", t.p.map(pid => IDX.p[pid]).filter(Boolean).map(p => `<button class="link" data-go="p:${p.id}"><b>${esc(p.n)}</b><i>${esc(p.a)}</i></button>`).join("")) +
    `<div class="ds-acts"><button class="btn pri" data-web="${esc(t.n.replace(/[¿?()]/g, ""))}">Buscar en la web</button>${saveBtn("t", id, t.n)}</div>`;
  bindDs(B);
}
function tcard(a){ return `<span class="tn">${esc(a.r)}</span><span class="tg">${a.g}</span><span class="th">${a.heb}</span><b>${esc(a.n)}</b>`; }
function dsTarot(id, B){
  const a = IDX.a[id], i = D.tar.indexOf(a), prev = D.tar[i - 1], next = D.tar[i + 1];
  $("#dsT").textContent = "Arcano mayor";
  const sym = D.sim.find(s => norm(s.n).startsWith(norm(a.atr.split(" ·")[0])));
  B.innerHTML = `<div class="ds-hero"><div class="ds-img tc">${tcard(a)}</div><div class="ds-t">
      <div class="ds-tag">Arcano ${esc(a.r)}</div><h2>${esc(a.n)}</h2>
      <div class="sub">Letra ${esc(a.letra)} <span class="heb">${a.heb}</span><br>${esc(a.atr)} ${a.g}<br>Sendero ${esc(a.sen)}</div></div></div>` +
    sec("Significado", `<p>${esc(a.sig)}</p>`) +
    sec("Invertida", `<p>${esc(a.inv)}</p>`) +
    sec("Iconografía", `<p>${esc(a.ico)}</p>`) +
    sec("Historia e interpretación", `<p>${esc(a.hist)}</p>`) +
    sec("Relacionado", (sym ? `<button class="link" data-go="s:${sym.id}"><b>${esc(sym.n)}</b><i>símbolo</i></button>` : "") +
      a.sen.split(" · ")[1].split(" → ").map(k => D.sef.find(f => f.k === k)).filter(Boolean).map(f => `<button class="link" data-go="f:${f.id}"><span class="k" style="background:${f.hex}"></span><b>${esc(f.k)}</b><i>${esc(f.n)} · extremo del sendero</i></button>`).join("") +
      ["levi", "mathers", "waite", "smith", "crowley"].map(p => IDX.p[p]).filter(Boolean).map(p => `<button class="link" data-go="p:${p.id}"><b>${esc(p.n)}</b><i>${esc(p.rol)}</i></button>`).join("")) +
    `<div class="ds-acts">${prev ? `<button class="btn" data-go="a:${prev.id}">← ${esc(prev.r)}</button>` : ""}${next ? `<button class="btn" data-go="a:${next.id}">${esc(next.r)} →</button>` : ""}<button class="btn pri" data-arbol="1">Ver en el árbol</button><button class="btn" data-web="${esc(a.n)} tarot">Buscar en la web</button>${saveBtn("a", id, a.n)}</div>`;
  bindDs(B);
}
function dsTexto(id, B){
  const x = IDX.x[id];
  $("#dsT").textContent = "Texto";
  B.innerHTML = `<div class="ds-hero"><div class="ds-img bk" id="dsImg">${esc(x.n[0])}</div><div class="ds-t">
      <div class="ds-tag">${esc(x.f)}</div><h2>${esc(x.n)}</h2><div class="sub">${esc(x.au)}</div></div></div>` +
    sec("Corrientes", `<div class="chips">${x.corr.map(k => `<span class="chip"><i style="background:${IDX.c[k].c}"></i>${esc(IDX.c[k].n)}</span>`).join("")}</div>`) +
    sec("De qué trata", `<p>${esc(x.res)}</p>`) +
    sec("Figuras", x.p.map(pid => IDX.p[pid]).filter(Boolean).map(p => `<button class="link" data-go="p:${p.id}"><span class="k" style="background:${IDX.c[p.corr[0]].c}"></span><b>${esc(p.n)}</b><i>${esc(p.a)}</i></button>`).join("")) +
    sec("En el cine, la literatura y el arte", obraLinks(D.obr.filter(o => o.x.includes(id)))) +
    sec("Leer y consultar", `<a class="link" target="_blank" rel="noopener" href="https://archive.org/search?query=${encodeURIComponent(x.q)}&and[]=mediatype%3A%22texts%22"><b>Internet Archive</b><i>ediciones escaneadas ↗</i></a>
      <a class="link" target="_blank" rel="noopener" href="https://openlibrary.org/search?q=${encodeURIComponent(x.q)}"><b>Open Library</b><i>ediciones y préstamo ↗</i></a>
      <a class="link" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=bks&q=${encodeURIComponent(x.q)}"><b>Google Libros</b><i>vista previa ↗</i></a>`) +
    sec("Wikipedia · en vivo", `<div class="ds-live" id="dsLive"><span class="spin"></span> Consultando…</div>`) +
    `<div class="ds-acts"><button class="btn pri" data-web="${esc(x.q)}">Investigar en la web</button>${saveBtn("x", id, x.n)}</div>`;
  bindDs(B);
  wikiInto(x.wiki, "#dsLive", "#dsImg");
}


/* ═══════════════ ÁRBOL DE LA VIDA ═══════════════ */
const AU = 150, AR = 33;
let arbolMode = "letra";
const sefXY = f => [f.x * AU, f.y * AU];
function senderos(){
  const byK = {}; D.sef.forEach(f => byK[f.k] = f);
  return D.tar.map(a => { const m = a.sen.match(/^(\d+) · (\w+) → (\w+)$/); return m && {a, num:+m[1], f1:byK[m[2]], f2:byK[m[3]]}; }).filter(p => p && p.f1 && p.f2);
}
function openArbol(){
  $("#arbolV").hidden = false;
  $("#arbolV").classList.toggle("ds", !$("#dossier").hidden);
  $("#arbolF").innerHTML = [["letra","Letras"],["arcano","Arcanos"],["astro","Astros"],["num","Senderos"]].map(([k, n]) => `<button class="${arbolMode === k ? "on" : ""}" data-m="${k}">${n}</button>`).join("");
  drawArbol();
}
function closeArbol(){ $("#arbolV").hidden = true; }
function drawArbol(){
  const ps = senderos(), sel = S.sel;
  const selF = sel?.k === "f" ? sel.id : null, selA = sel?.k === "a" ? sel.id : null;
  const lab = p => ({letra:p.a.heb, arcano:p.a.r.split(" ")[0], astro:p.a.g, num:p.num})[arbolMode];
  const pil = [[-1, "Severidad"], [0, "Equilibrio"], [1, "Misericordia"]].map(([x, n]) =>
    `<line class="pil" x1="${x*AU}" y1="-40" x2="${x*AU}" y2="${4.62*AU + 40}"/><text class="pilt" x="${x*AU}" y="${4.62*AU + 80}">${n}</text>`).join("");
  const abis = `<line class="abismo" x1="${-1.45*AU}" y1="${1.15*AU}" x2="${1.45*AU}" y2="${1.15*AU}"/><text class="pilt abt" x="${1.7*AU}" y="${1.15*AU + 14}">Abismo</text>`;
  const paths = ps.map(p => {
    const [x1, y1] = sefXY(p.f1), [x2, y2] = sefXY(p.f2), mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    const on = selA === p.a.id || (selF && (p.f1.id === selF || p.f2.id === selF));
    return `<g class="sd${on ? " on" : ""}" data-a="${p.a.id}" tabindex="0" role="button" aria-label="Sendero ${p.num}: ${esc(p.a.n)}">
      <line class="hit" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line class="ln" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>
      <circle cx="${mx}" cy="${my}" r="15"/><text x="${mx}" y="${my}" class="pl ${arbolMode}">${esc(lab(p))}</text></g>`;
  }).join("");
  const sefs = D.sef.map(f => {
    const [x, y] = sefXY(f), dk = f.id === "daath";
    return `<g class="sf${dk ? " dk" : ""}${selF === f.id ? " on" : ""}" data-f="${f.id}" tabindex="0" role="button" aria-label="${esc(f.k)}: ${esc(f.n)}" style="--c:${f.hex}">
      <circle class="halo" cx="${x}" cy="${y}" r="${AR + 7}"/><circle class="orb" cx="${x}" cy="${y}" r="${AR}"/>
      <text class="sh" x="${x}" y="${y - 4}">${f.heb}</text><text class="sn" x="${x}" y="${y + 15}">${f.num ?? ""}</text>
      <text class="sk" x="${x}" y="${y + AR + 20}">${esc(f.k)}</text><text class="ss" x="${x}" y="${y + AR + 35}">${esc(f.n)}</text></g>`;
  }).join("");
  $("#arbolS").setAttribute("viewBox", `${-1.75*AU} ${-75} ${3.5*AU} ${4.62*AU + 175}`);
  $("#arbolS").innerHTML = pil + abis + paths + sefs;
}
function arbolInfo(el){
  const st = $("#arbolSt");
  if (!el){ st.innerHTML = "Toca una esfera o un sendero para abrir su ficha."; return; }
  if (el.dataset.f){ const f = IDX.f[el.dataset.f]; st.innerHTML = `<b>${esc(f.k)}</b> · ${esc(f.n)} · ${esc(f.esf)} · ${esc(f.dios)}`; }
  else { const a = IDX.a[el.dataset.a]; st.innerHTML = `<b>Sendero ${esc(a.sen.split(" ")[0])}</b> · ${esc(a.letra)} ${a.heb} · ${esc(a.n)} · ${esc(a.atr)} ${a.g} · ${esc(a.sen.split(" · ")[1])}`; }
}
function dsSefira(id, B){
  const f = IDX.f[id];
  $("#dsT").textContent = "Sefirá";
  const ps = senderos().filter(p => p.f1.id === id || p.f2.id === id);
  const kv = rows => `<dl class="kvl">${rows.filter(r => r[1] && r[1] !== "—").map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`;
  B.innerHTML = `<div class="ds-hero"><div class="ds-img sefi" style="--c:${f.hex}"><span>${f.heb}</span><b>${f.num ?? "·"}</b></div><div class="ds-t">
      <div class="ds-tag">${f.num ? "Sefirá " + f.num : "Sefirá oculta"} · pilar de ${esc(f.pilar)}</div><h2>${esc(f.k)}</h2>
      <div class="sub">${esc(f.n)}<br>${esc(f.esf)}</div></div></div>` +
    sec("Significado", `<p>${esc(f.res)}</p>`) +
    sec("En la tradición", `<p>${esc(f.cab)}</p>`) +
    sec("Correspondencias", kv([["Nombre divino", esc(f.dios)], ["Arcángel", esc(f.arc)], ["Coro angélico", esc(f.coro)], ["Esfera", esc(f.esf)], ["Color", esc(f.col)], ["Cartas menores", esc(f.men)]])) +
    sec(`Senderos · ${ps.length}`, ps.map(p => { const o = p.f1.id === id ? p.f2 : p.f1;
      return `<button class="link" data-go="a:${p.a.id}"><span class="k" style="background:${o.hex}"></span><b>${p.num} · ${esc(p.a.n)}</b><i>${p.a.heb} ${esc(p.a.letra)} · hacia ${esc(o.k)}</i></button>`; }).join("")) +
    sec("Relacionado", (f.sim && IDX.s[f.sim] ? `<button class="link" data-go="s:${f.sim}"><b>${esc(IDX.s[f.sim].n)}</b><i>símbolo</i></button>` : "") +
      ["luria", "moises", "scholem", "fortune", "mathers"].map(p => IDX.p[p]).filter(Boolean).map(p => `<button class="link" data-go="p:${p.id}"><b>${esc(p.n)}</b><i>${esc(p.rol)}</i></button>`).join("")) +
    `<div class="ds-acts"><button class="btn pri" data-arbol="1">Ver en el árbol</button><button class="btn" data-web="${esc(f.k)} sefirá">Buscar en la web</button>${saveBtn("f", id, f.k + " · " + f.n)}</div>`;
  bindDs(B);
}


/* ═══════════════ CONEXIONES ENTRE FIGURAS ═══════════════ */
function ruta(a, b, acad){
  if (a === b) return [a];
  const adj = {};
  D.vin.v.forEach(([x, y, t, n]) => {
    if (!acad && t === "estudia") return;
    (adj[x] = adj[x] || []).push(y); (adj[y] = adj[y] || []).push(x);
  });
  const prev = {[a]:null}, q = [a];
  while (q.length){
    const u = q.shift();
    for (const v of adj[u] || []) if (!(v in prev)){ prev[v] = u; if (v === b){ const r = [b]; let k = b; while (prev[k] != null){ k = prev[k]; r.unshift(k); } return r; } q.push(v); }
  }
  return null;
}
const linkOf = (x, y) => D.vin.v.find(v => (v[0] === x && v[1] === y) || (v[0] === y && v[1] === x));
function relTxt(v, from){
  const [a, , t] = v, fw = a === from;
  return ({maestro: fw ? "fue maestro de" : "fue discípulo de", influencia: fw ? "influyó en" : "recibió la influencia de", traduce: fw ? "fue traducido o editado por" : "tradujo o editó a", estudia: fw ? "fue estudiado por" : "estudió a"})[t] || D.vin.tipos[t].n.toLowerCase() + " con";
}
function renderRuta(){
  const ps = [...D.per].sort((x, y) => x.n.localeCompare(y.n, "es"));
  const opt = sel => ps.map(p => `<option value="${p.id}"${p.id === sel ? " selected" : ""}>${esc(p.n)}</option>`).join("");
  $("#panelB").innerHTML = `<p class="hint">Elige dos figuras y Arcanum busca la cadena más corta de vínculos documentados que las une.</p>
    <div class="fld rsel"><label>Desde<select id="ra">${opt(S.ra)}</select></label><button class="btn" id="rsw" aria-label="Intercambiar">⇅</button><label>Hasta<select id="rb">${opt(S.rb)}</select></label></div>
    <button class="toggle${S.racad ? " on" : ""}" id="racad"><span class="sw"><i></i></span><span class="nm">Incluir estudios académicos</span></button>
    <div class="chips"><button id="rrnd">Sorpréndeme</button>${S.route ? '<button id="rclr">Quitar de la red</button>' : ""}</div>
    <div id="rres"></div>`;
  const go = () => {
    S.ra = $("#ra").value; S.rb = $("#rb").value;
    const r = ruta(S.ra, S.rb, S.racad), box = $("#rres");
    if (!r){ box.innerHTML = `<p class="hint err">No hay ninguna cadena de vínculos entre estas dos figuras${S.racad ? "" : ". Prueba a incluir los estudios académicos"}.</p>`; return; }
    if (r.length === 1){ box.innerHTML = `<p class="hint">Es la misma figura.</p>`; return; }
    box.innerHTML = `<div class="grp"><span>${r.length - 1} ${r.length === 2 ? "paso" : "pasos"} · ${r.length} figuras</span></div><div class="ruta">` +
      r.map((id, i) => { const p = IDX.p[id];
        const node = `<button class="item rn" data-go="p:${id}"><span class="av">${avatar(p)}</span><span class="tx"><b>${esc(p.n)}</b><span>${esc(p.a)} · ${esc(p.rol)}</span></span></button>`;
        if (i === r.length - 1) return node;
        const v = linkOf(id, r[i + 1]);
        return node + `<div class="rl" style="--c:${D.vin.tipos[v[2]].c}"><b>${esc(relTxt(v, id))}</b><span>${esc(v[3])}</span></div>`;
      }).join("") + `</div><div class="ds-acts" style="padding:12px 13px"><button class="btn pri" id="rred">Ver en la red</button><button class="btn" id="rcmp">Comparar</button><button class="btn" id="rnb">Guardar en cuaderno</button></div>`;
    $("#rred").onclick = () => { S.route = r; S.gcorr.clear(); Object.keys(D.vin.tipos).forEach(k => S.gtypes.add(k)); setView("red"); reheat(.5); centerNode(r[Math.floor(r.length / 2)]); renderRuta(); };
    $("#rcmp").onclick = () => { closePanel(); openCmp(S.ra, S.rb); };
    $("#rnb").onclick = e => { const t = r.map(id => IDX.p[id].n).join(" → "); if (!inNb("r", r.join(">"))) nbToggle({k:"r", id:r.join(">"), t}); e.target.textContent = "✓ En el cuaderno"; e.target.classList.add("saved"); };
  };
  $("#ra").onchange = $("#rb").onchange = go;
  $("#rsw").onclick = () => { [S.ra, S.rb] = [S.rb, S.ra]; renderRuta(); };
  $("#racad").onclick = () => { S.racad = !S.racad; renderRuta(); };
  $("#rrnd").onclick = () => { const pick = () => D.per[Math.floor(Math.random() * D.per.length)].id; let a, b, r; for (let i = 0; i < 40; i++){ a = pick(); b = pick(); r = ruta(a, b, S.racad); if (r && r.length > 3) break; } S.ra = a; S.rb = b; renderRuta(); };
  if (S.route) $("#rclr").onclick = () => { S.route = null; dirty = true; renderRuta(); };
  $("#rres").onclick = e => { const b = e.target.closest("[data-go]"); if (b) open("p", b.dataset.go.slice(2), true); };
  go();
}


/* ═══════════════ COMPARADOR DE FIGURAS ═══════════════ */
const km = (a, b) => { const R = 6371, r = Math.PI / 180, dLa = (b.lat - a.lat) * r, dLo = (b.lon - a.lon) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLo / 2) ** 2; return Math.round(2 * R * Math.asin(Math.sqrt(h))); };
const nbrs = id => new Set(D.vin.v.flatMap(v => v[0] === id ? [v[1]] : v[1] === id ? [v[0]] : []));
function openCmp(a, b){
  if (a) S.ca = a; if (b) S.cb = b;
  if (S.ca === S.cb) S.cb = D.per.find(p => p.id !== S.ca).id;
  $("#cmpV").hidden = false; closeDs();
  history.replaceState(null, "", `#c=${S.ca},${S.cb}`);
  const ps = [...D.per].sort((x, y) => x.n.localeCompare(y.n, "es"));
  const opt = sel => ps.map(p => `<option value="${p.id}"${p.id === sel ? " selected" : ""}>${esc(p.n)}</option>`).join("");
  $("#cmpSel").innerHTML = `<select id="ca" aria-label="Primera figura">${opt(S.ca)}</select><button class="btn" id="csw" aria-label="Intercambiar">⇄</button><select id="cb" aria-label="Segunda figura">${opt(S.cb)}</select>`;
  $("#ca").onchange = e => openCmp(e.target.value);
  $("#cb").onchange = e => openCmp(null, e.target.value);
  $("#csw").onclick = () => openCmp(S.cb, S.ca);
  renderCmp();
}
function closeCmp(){ if (VOZ.src === "cmp") vozStop(); $("#cmpV").hidden = true; if (location.hash.startsWith("#c=")) history.replaceState(null, "", location.pathname + location.search); }
function renderCmp(){
  if (VOZ.src === "cmp") vozStop();
  const A = IDX.p[S.ca], B = IDX.p[S.cb], now = new Date().getFullYear();
  const end = p => p.y1 ?? (p.y0 != null && p.y0 > now - 110 ? now : null);
  // vidas
  let vida;
  if (A.y0 == null || B.y0 == null) vida = "Una de las dos figuras no tiene fechas históricas.";
  else {
    const a1 = end(A) ?? A.y0 + 70, b1 = end(B) ?? B.y0 + 70, o0 = Math.max(A.y0, B.y0), o1 = Math.min(a1, b1);
    vida = o1 >= o0 ? `<b>Coincidieron en vida ${o1 - o0} años</b>, de ${yr(o0)} a ${yr(o1)}.` : `<b>Les separan ${o0 - o1} años</b>: ${esc((A.y0 < B.y0 ? A : B).n)} murió ${o0 - o1} años antes de que naciera ${esc((A.y0 < B.y0 ? B : A).n)}.`;
  }
  const dist = km(A.lg, B.lg);
  const shared = (xs, f) => xs.filter(f);
  const corrC = A.corr.filter(c => B.corr.includes(c));
  const direct = D.vin.v.filter(v => (v[0] === A.id && v[1] === B.id) || (v[0] === B.id && v[1] === A.id));
  const r = direct.length ? null : ruta(A.id, B.id, true);
  const nA = nbrs(A.id), nB = nbrs(B.id), comunes = [...nA].filter(x => nB.has(x) && x !== A.id && x !== B.id).map(id => IDX.p[id]);
  const lugC = shared(D.lug.l, l => l.p.includes(A.id) && l.p.includes(B.id));
  const teoC = shared(D.teo.t, t => t.p.includes(A.id) && t.p.includes(B.id));
  const texC = shared(D.tex, x => x.p.includes(A.id) && x.p.includes(B.id));
  const chip = c => `<span class="chip"><i style="background:${IDX.c[c].c}"></i>${esc(IDX.c[c].n)}</span>`;
  const pl = p => `<button class="link" data-go="p:${p.id}"><span class="k" style="background:${IDX.c[p.corr[0]].c}"></span><b>${esc(p.n)}</b><i>${esc(p.a)}</i></button>`;
  const row = (t, h) => h ? `<div class="cm-row"><h4>${t}</h4><div>${h}</div></div>` : "";
  const hero = p => `<div class="cm-hero"><div class="ds-img" style="${THUMB[p.id] ? `background-image:url('${esc(THUMB[p.id])}')` : ""}">${THUMB[p.id] ? "" : esc(p.n[0])}</div><div>
      <div class="ds-tag">${esc(p.rol)}</div>${p.inf ? `<span class="inf-tag">Influyente · ${esc(p.inf)}</span>` : ""}<h2>${esc(p.n)}</h2><div class="sub">${esc(p.a)} · ${esc(p.lg.n)}</div>
      <div class="chips">${p.corr.map(chip).join("")}</div><button class="btn" data-go="p:${p.id}">Abrir ficha</button></div></div>`;
  const two = (t, f) => `<div class="cm-two"><h4>${t}</h4>${[A, B].map(p => `<div class="cm-c"><span class="cm-who">${esc(p.n)}</span>${f(p)}</div>`).join("")}</div>`;
  const ul = xs => xs.length ? `<ul>${xs.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : `<p class="hint" style="padding:0">—</p>`;
  $("#cmpB").innerHTML = `<div class="cm-heroes">${hero(A)}${hero(B)}</div>
    <div class="cm-common"><div class="grp"><span>Lo que les une y les separa</span></div>` +
    row("Época", vida) +
    row("Geografía", `Nacieron a <b>${dist.toLocaleString("es")} km</b> de distancia: ${esc(A.lg.n)} y ${esc(B.lg.n)}. <button class="cl" data-fly2="1">Ver en el mapa</button>`) +
    row("Corrientes en común", corrC.length ? `<div class="chips">${corrC.map(chip).join("")}</div>` : "Ninguna: pertenecen a tradiciones distintas.") +
    row("Relación", direct.length ? direct.map(v => `<b>${esc(IDX.p[v[0]].n)}</b> ${esc(relTxt(v, v[0]))} <b>${esc(IDX.p[v[1]].n)}</b>: ${esc(v[3])}`).join("<br>")
      : r ? `No hay vínculo directo. Les separan <b>${r.length - 1} pasos</b>: ${r.map(id => esc(IDX.p[id].n)).join(" → ")}. <button class="cl" data-ruta="1">Ver la conexión</button>` : "No hay ninguna cadena de vínculos entre ellas.") +
    row(`Figuras vinculadas a ambas · ${comunes.length}`, comunes.map(pl).join("")) +
    row("Lugares compartidos", lugC.map(l => `<button class="link" data-go="l:${l.id}"><span class="k" style="background:${D.lug.cats[l.cat].c}"></span><b>${esc(l.n)}</b><i>${esc(l.pais)}</i></button>`).join("")) +
    row("Teorías en las que aparecen", teoC.map(t => `<button class="link" data-go="t:${t.id}"><span class="k" style="background:${D.teo.estados[t.st].c}"></span><b>${esc(t.n)}</b><i>${esc(D.teo.estados[t.st].n)}</i></button>`).join("")) +
    row("Textos que les conciernen", texC.map(x => `<button class="link" data-go="x:${x.id}"><b>${esc(x.n)}</b><i>${esc(x.f)}</i></button>`).join("")) +
    `</div>` +
    two("Semblanza", p => `<p>${esc(p.res)}</p>`) +
    two("Creencias y doctrinas", p => ul(p.cree)) +
    two("Obras", p => ul(p.obras)) +
    two("Vínculos", p => `<p>${nbrs(p.id).size} figuras vinculadas</p>`) +
    two("Fuentes", p => `<ul class="refs">${refsFor("p", p.id).map(refHTML).join("")}</ul><p class="fnote"><a href="${wikiURL(p.wiki)}" target="_blank" rel="noopener">Wikipedia · ${esc(p.wiki)} ↗</a></p>`) +
    `<div class="ds-acts" style="padding:16px 0 30px">${canVoz ? `<button class="btn vzbtn" data-voz="cmp">${IC_VOZ}<span>Escuchar</span></button>` : ""}<button class="btn pri" data-web="${esc(A.n)} ${esc(B.n)}">Investigar ambas en la web</button><button class="btn" id="cmpNb">${inNb("m", A.id + "|" + B.id) ? "✓ En el cuaderno" : "Guardar en cuaderno"}</button></div>`;
}


/* ═══════════════ FUENTES ═══════════════ */
const uniq = xs => [...new Set(xs)].filter(k => D.fu.refs[k]);
const corrRefs = cs => cs.flatMap(c => D.fu.corr[c] || []);
function refsFor(k, id){
  const F = D.fu;
  switch (k){
    case "p": { const p = IDX.p[id]; return uniq([...(F.per[id] || []), ...corrRefs(p.corr)]).slice(0, 6); }
    case "l": { const l = IDX.l[id]; return uniq(l.corr.length ? corrRefs(l.corr) : F.tema.general.slice(0, 2)).slice(0, 5); }
    case "s": return uniq(F.sim[id]?.f || []);
    case "t": return uniq(["hanegraaff2006"]);
    case "a": return uniq(F.tema.tarot);
    case "x": return uniq(corrRefs(IDX.x[id].corr)).slice(0, 5);
    case "f": return uniq(F.tema.sefirot);
    case "n": return uniq(F.tema.tarot);
    case "z": return uniq(F.tema.astrologia);
    case "o": { const o = IDX.o[id]; return uniq([...o.p.flatMap(p => (F.per[p] || []).slice(0, 1)), ...corrRefs(o.corr)]).slice(0, 4); }
    case "c": return uniq(F.corr[id] || []);
    case "m": { const [a, b] = id.split("|"); return uniq([...refsFor("p", a), ...refsFor("p", b)]); }
    case "r": return uniq(id.split(">").flatMap(x => D.fu.per[x] || []));
    default: return [];
  }
}
function wikiFor(k, id){
  switch (k){
    case "p": return IDX.p[id].wiki;
    case "l": return IDX.l[id].wiki || IDX.l[id].n;
    case "s": return D.fu.sim[id]?.w;
    case "a": return IDX.a[id].n + " (tarot)";
    case "x": return IDX.x[id].wiki;
    case "f": return IDX.f[id].k;
    case "o": return IDX.o[id].wiki;
    case "n": return "Arcanos menores";
    case "z": return id[0] === "s" ? zName(id) + " (astrología)" : id[0] === "p" ? zName(id) + " (astrología)" : "Casa (astrología)";
    case "c": return IDX.c[id].wiki;
    default: return null;
  }
}
const wikiURL = t => `https://es.wikipedia.org/w/index.php?search=${encodeURIComponent(t)}&title=Especial:Buscar&go=Ir`;
const citeTxt = r => `${r.a} (${r.y}). ${r.t}. ${r.ed}.`;
function refHTML(key){
  const r = D.fu.refs[key], q = encodeURIComponent(r.t.replace(/\(fuente primaria\)|«|»/g, "") + " " + r.a.split(/[,;&(]/)[0]);
  return `<li class="ref"><span>${esc(r.a)} (${esc(r.y)}). <i>${esc(r.t)}</i>. ${esc(r.ed)}.</span>
    <span class="rl2"><a href="https://search.worldcat.org/search?q=${q}" target="_blank" rel="noopener">WorldCat ↗</a><a href="https://www.google.com/search?tbm=bks&q=${q}" target="_blank" rel="noopener">Google Libros ↗</a></span></li>`;
}
function fuentesHTML(k, id){
  if (k === "w") return "";
  let h = "";
  if (k === "t"){
    const t = IDX.t[id];
    h += `<ul class="refs">${t.lee.map(x => `<li class="ref"><span>${esc(x)}</span><span class="rl2"><a href="https://www.google.com/search?tbm=bks&q=${encodeURIComponent(x)}" target="_blank" rel="noopener">Google Libros ↗</a></span></li>`).join("")}</ul>`;
  }
  const keys = refsFor(k, id);
  if (keys.length) h += `<ul class="refs">${keys.map(refHTML).join("")}</ul>`;
  const w = wikiFor(k, id);
  if (w) h += `<p class="fnote">Obra de consulta general: <a href="${k === "o" && IDX.o[id].wl ? `https://${IDX.o[id].wl}.wikipedia.org/wiki/${encodeURIComponent(w.replace(/ /g, "_"))}` : wikiURL(w)}" target="_blank" rel="noopener">Wikipedia · ${esc(w)} ↗</a></p>`;
  if (k === "o") h += `<p class="fnote">Los enlaces para ver, leer o escuchar llevan a archivos públicos (Internet Archive, Proyecto Gutenberg, IMSLP, museos) o a buscadores de plataformas legales; la disponibilidad depende de cada país.</p>`;
  if (k === "p") h += `<p class="fnote">Fuentes primarias: las obras de la figura citadas arriba.</p>`;
  if (k === "l") h += `<p class="fnote">Coordenadas contrastadas con OpenStreetMap; algunas son aproximadas.</p>`;
  return h ? sec("Fuentes", h + `<p class="fnote"><button class="cl" data-biblio="1">Ver toda la bibliografía</button></p>`) : "";
}
let BIBQ = "";
function citers(){
  const m = {};
  const add = (key, o) => (m[key] = m[key] || []).push(o);
  D.per.forEach(p => refsFor("p", p.id).forEach(r => add(r, {k:"p", id:p.id, t:p.n})));
  D.lug.l.forEach(l => refsFor("l", l.id).forEach(r => add(r, {k:"l", id:l.id, t:l.n})));
  D.sim.forEach(s => refsFor("s", s.id).forEach(r => add(r, {k:"s", id:s.id, t:s.n})));
  D.tex.forEach(x => refsFor("x", x.id).forEach(r => add(r, {k:"x", id:x.id, t:x.n})));
  D.fu.tema.tarot.forEach(r => add(r, {k:"panel", id:"tarot", t:"Arcanos mayores"}));
  D.fu.tema.sefirot.forEach(r => add(r, {k:"arbol", id:"", t:"Árbol de la Vida"}));
  D.fu.tema.corresp.forEach(r => add(r, {k:"panel", id:"corresp", t:"Tabla de correspondencias"}));
  return m;
}
function renderBiblio(){
  const C = citers(), F = D.fu.refs;
  $("#panelB").innerHTML = `<p class="hint">Bibliografía en la que se apoyan las fichas: estudios académicos y, marcadas, fuentes primarias. Cada referencia enlaza a WorldCat y Google Libros para localizarla, e indica qué fichas la citan. Los resúmenes de Wikipedia se cargan en vivo y se citan en cada ficha.</p>
    <div class="fld"><input id="bq" type="search" placeholder="Filtrar por autor, título o tema…" value="${esc(BIBQ)}"></div><div id="blist"></div>`;
  const list = () => {
    const q = norm(BIBQ), groups = {};
    Object.entries(F).filter(([, r]) => !q || norm(r.a + " " + r.t + " " + r.g).includes(q)).forEach(([k, r]) => (groups[r.g] = groups[r.g] || []).push(k));
    const teo = D.teo.t.flatMap(t => t.lee.map(x => [x, t])).filter(([x]) => !q || norm(x).includes(q));
    $("#blist").innerHTML = Object.entries(groups).map(([g, ks]) => `<div class="grp"><span>${esc(g)} · ${ks.length}</span></div><ul class="refs bib">` +
      ks.sort((a, b) => F[a].a.localeCompare(F[b].a, "es")).map(k => refHTML(k).replace("</li>", (C[k] ? `<details><summary>Citada en ${C[k].length} ${C[k].length === 1 ? "ficha" : "fichas"}</summary>${C[k].map(o => `<button class="cl" data-cit="${o.k}:${o.id}">${esc(o.t)}</button>`).join(" · ")}</details>` : "") + "</li>")).join("") + `</ul>`).join("") +
      (teo.length ? `<div class="grp"><span>Lecturas de las teorías · ${teo.length}</span></div><ul class="refs bib">${teo.map(([x, t]) => `<li class="ref"><span>${esc(x)}</span><span class="rl2"><a href="https://www.google.com/search?tbm=bks&q=${encodeURIComponent(x)}" target="_blank" rel="noopener">Google Libros ↗</a><button class="cl" data-cit="t:${t.id}">${esc(t.n)}</button></span></li>`).join("")}</ul>` : "");
  };
  list();
  $("#bq").oninput = e => { BIBQ = e.target.value; list(); };
  $("#blist").onclick = e => {
    const b = e.target.closest("[data-cit]"); if (!b) return;
    const [k, id] = b.dataset.cit.split(":");
    if (k === "panel") togglePanel(id, true); else if (k === "arbol") openArbol(); else open(k, id, true);
  };
}


/* ═══════════════ LECTOR DE VOZ ═══════════════ */
const canVoz = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
const VOZ = {q:[], i:0, src:null, title:"", paused:false, tok:0, el:null, qid:0, loading:false, err:"",
  rate:+localStorage.getItem("arcanum.vrate") || 1, voice:localStorage.getItem("arcanum.voice") || ""};
const RATES = [0.8, 1, 1.2, 1.4, 1.7];
const IC_PLAY = '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/></svg>';
const IC_PAUSE = '<svg viewBox="0 0 24 24"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/></svg>';
const IC_VOZ = '<svg viewBox="0 0 24 24"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
/* Voces neuronales Piper (MIT) ejecutadas en el navegador con ONNX: gratis, sin servidor, se guardan en el dispositivo. */
const NEU = [
  {id:"es_ES-davefx-medium", n:"Dave · España", mb:60},
  {id:"es_ES-sharvard-medium", n:"Sharvard · España", mb:75},
  {id:"es_MX-claude-high", n:"Claude · México · alta calidad", mb:110},
  {id:"es_MX-ald-medium", n:"Ald · México", mb:60}
];
const NEU_LIB = "https://cdn.jsdelivr.net/npm/@diffusionstudio/vits-web@1.0.3/+esm";
const NEUX = {lib:null, chain:Promise.resolve(), cache:new Map(), audio:null, cur:-1, dl:null};
const isNeu = () => VOZ.voice.startsWith("neu:");
const neuId = () => VOZ.voice.slice(4);
const neuOk = () => JSON.parse(localStorage.getItem("arcanum.neuok") || "[]");
function neuLib(){ return NEUX.lib ||= import(NEU_LIB).catch(e => { NEUX.lib = null; throw e; }); }
function neuGet(i){
  const c = VOZ.q[i]; if (!c) return null;
  const vid = neuId(), key = vid + "|" + VOZ.qid + "|" + i;
  if (!NEUX.cache.has(key)){
    const p = NEUX.chain = NEUX.chain.catch(() => {}).then(async () => {
      const t = await neuLib();
      const wav = await t.predict({text:c.t, voiceId:vid}, pr => { if (pr && pr.total){ NEUX.dl = Math.round(pr.loaded / pr.total * 100); vozUI(); } });
      NEUX.dl = null;
      const ok = neuOk(); if (!ok.includes(vid)){ ok.push(vid); localStorage.setItem("arcanum.neuok", JSON.stringify(ok)); vozFillVoices(); }
      return URL.createObjectURL(wav);
    });
    NEUX.cache.set(key, p);
  }
  return NEUX.cache.get(key);
}
function neuClear(){
  NEUX.cache.forEach(p => p.then(u => URL.revokeObjectURL(u)).catch(() => {}));
  NEUX.cache.clear(); NEUX.cur = -1; NEUX.dl = null;
  if (NEUX.audio){ NEUX.audio.pause(); NEUX.audio.removeAttribute("src"); }
}
function vozVoices(){ return canVoz ? speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)) : []; }
const vozRank = v => (/natural|neural/i.test(v.name) ? 8 : 0) + (/google/i.test(v.name) ? 5 : 0) + (/online|premium|enhanced|mejorada/i.test(v.name) ? 3 : 0) + (/es-ES/i.test(v.lang) ? 1 : 0);
const vozHuman = v => v && vozRank(v) >= 5;
function vozPick(){
  const vs = vozVoices();
  return vs.find(v => v.name === VOZ.voice) || vs.slice().sort((a, b) => vozRank(b) - vozRank(a))[0] || null;
}
const vozClean = t => t.replace(/[↗✓◆★✕֐-׿☀-⛿✀-➿]|[\u{1F300}-\u{1FAFF}]/gu, "").replace(/\.(\s*\.)+/g, ".").replace(/\s*·\s*/g, ", ").replace(/\s*→\s*/g, " hacia ").replace(/\s*↔\s*/g, " y ")
  .replace(/\bc\.\s(?=\d)/g, "hacia ").replace(/\ba\.\s?C\./g, "antes de Cristo").replace(/\bd\.\s?C\./g, "después de Cristo")
  .replace(/\bs\.\s(?=[XVI])/g, "siglo ").replace(/\s+/g, " ").replace(/\s+([.,;:])/g, "$1").trim();
function vozSplit(t){
  const out = [];
  (vozClean(t).match(/[^.!?;:]+[.!?;:]*["»”)]*\s*/g) || []).forEach(s => {
    s = s.trim(); if (!s) return;
    while (s.length > 240){ let k = s.lastIndexOf(", ", 220); if (k < 60) k = s.lastIndexOf(" ", 220); out.push(s.slice(0, k + 1).trim()); s = s.slice(k + 1).trim(); }
    const L = out[out.length - 1];
    if (L && L.length + s.length < 160 && !/[.!?]$/.test(L)) out[out.length - 1] = L + " " + s; else out.push(s);
  });
  return out;
}
const cap = s => s ? s.charAt(0) + s.slice(1).toLowerCase() : s;
function vozTxt(el, drop){
  const c = el.cloneNode(true);
  if (drop) c.querySelectorAll(drop).forEach(e => e.remove());
  c.querySelectorAll("br").forEach(b => b.replaceWith(". "));
  c.querySelectorAll("li,p,tr,dd,h3,.lb").forEach(e => e.append(". "));
  c.querySelectorAll(".chip,td,th,dt").forEach(e => e.append(", "));
  return c.textContent.replace(/(\d)\s*[–-]\s*(\d)/g, "$1 a $2").replace(/,\s*\./g, ".").replace(/,\s*$/, ".");
}
function vozFromSecs(secs, add){
  secs.forEach(s => {
    const h = (s.querySelector("h4")?.textContent || "").replace(/\s*·\s*\d+$/, "").trim();
    if (/^(FUENTES|WIKIPEDIA)/.test(h)) return;
    let body = vozTxt(s, "h4,.link,button,.refs,.fnote,.cm-who");
    const links = [...s.querySelectorAll(".link")];
    if (links.length){
      const crono = links.filter(l => l.querySelector("span:not(.k)"));
      if (crono.length) body += " " + crono.map(l => l.querySelector("b").textContent + ": " + l.querySelector("span:not(.k)").textContent + ".").join(" ");
      else { const ns = links.map(l => l.querySelector("b")?.textContent).filter(Boolean); body += " " + ns.slice(0, 8).join(", ") + (ns.length > 8 ? `, y ${ns.length - 8} más.` : "."); }
    }
    if (body.trim()) add(s, cap(h) + ". " + body);
  });
}
function vozBuild(src){
  const out = [], add = (el, t) => vozSplit(t).forEach(x => out.push({t:x, el}));
  if (src === "ds"){
    const B = $("#dsB"), hero = B.querySelector(".ds-hero");
    if (hero){ const h2 = hero.querySelector("h2")?.textContent || ""; add(hero, h2 + ". " + [...hero.querySelectorAll(".ds-tag,.inf-tag")].map(e => cap(e.textContent.trim())).join(". ") + ". " + [...hero.querySelectorAll(".sub")].map(e => vozTxt(e)).join(". ")); }
    vozFromSecs([...B.querySelectorAll(".ds-sec")], add);
    const len = out.reduce((n, c) => n + c.t.length, 0), live = B.querySelector("#dsLive");
    if (live && len < 500 && !live.querySelector(".spin")){ const c = live.cloneNode(true); c.querySelectorAll(".src,a,button").forEach(e => e.remove()); if (c.textContent.trim()) add(live.closest(".ds-sec") || live, "Según Wikipedia. " + c.textContent); }
  } else if (src === "tour"){
    const c = $("#tourC"); if (c) add(c, [c.querySelector(".tr-y").textContent, c.querySelector("h3").textContent, c.querySelector("p").textContent].filter(Boolean).join(". "));
  } else if (src === "natal"){
    document.querySelectorAll("#panelB .vz-r").forEach(c => add(c, vozTxt(c, ".nat-sym,.fnote")));
  } else if (src === "tarot"){
    document.querySelectorAll(".tir-c.rev").forEach(c => { const t = c.querySelector(".tir-t"); if (t) add(c, c.querySelector(".tir-pos").textContent + ": " + t.querySelector("b").textContent + ". " + t.querySelector("p").textContent); });
  } else if (src === "cmp"){
    const C = $("#cmpB");
    C.querySelectorAll(".cm-hero").forEach(h => add(h, h.querySelector("h2").textContent + ". " + [...h.querySelectorAll(".sub")].map(e => vozTxt(e)).join(". ")));
    vozFromSecs([...C.querySelectorAll(".cm-row")], add);
    C.querySelectorAll(".cm-two").forEach(t => {
      const h = t.querySelector("h4").textContent; if (/FUENTES/.test(h)) return;
      t.querySelectorAll(".cm-c").forEach((c, i) => { const k = c.cloneNode(true); const who = k.querySelector(".cm-who")?.textContent || ""; add(c, (i === 0 ? cap(h) + ". " : "") + who + ". " + vozTxt(k, ".cm-who,.refs,.fnote")); });
    });
  }
  return out;
}
function vozHL(el){
  if (VOZ.el === el) return;
  VOZ.el?.classList.remove("vread"); VOZ.el = el;
  if (el && el.isConnected){ el.classList.add("vread"); el.scrollIntoView({block:"nearest", behavior:"smooth"}); }
}
function vozRead(src, title){
  if (!canVoz) return;
  if (VOZ.src === src && VOZ.q.length && VOZ.title === title){ vozToggle(); return; }
  vozStop(true);
  const q = vozBuild(src); if (!q.length) return;
  Object.assign(VOZ, {q, i:0, src, title, paused:false, err:"", qid:VOZ.qid + 1});
  if (isNeu()) NEUX.audio ||= new Audio();
  $("#voz").hidden = false; document.body.classList.add("voz-on");
  if ("mediaSession" in navigator && window.MediaMetadata) navigator.mediaSession.metadata = new MediaMetadata({title, artist:"Arcanum", album:"Atlas de lo oculto"});
  vozSay();
}
function vozSay(){
  const tok = ++VOZ.tok; if (canVoz) speechSynthesis.cancel();
  NEUX.audio?.pause();
  const c = VOZ.q[VOZ.i]; if (!c){ const was = VOZ.src; vozStop(); if (was === "tour") tourEnded(); return; }
  vozHL(c.el);
  if (isNeu()){
    const a = NEUX.audio ||= new Audio();
    VOZ.loading = true; vozUI();
    neuGet(VOZ.i).then(url => {
      if (tok !== VOZ.tok) return;
      VOZ.loading = false; NEUX.cur = VOZ.i;
      a.src = url; a.playbackRate = VOZ.rate;
      a.onended = () => { if (tok !== VOZ.tok) return; VOZ.i++; vozSay(); };
      if (!VOZ.paused) a.play().catch(() => { VOZ.paused = true; vozUI(); });
      neuGet(VOZ.i + 1); neuGet(VOZ.i + 2);
      vozUI();
    }).catch(err => {
      console.warn("Voz neuronal:", err);
      if (tok !== VOZ.tok) return;
      VOZ.loading = false; VOZ.err = "No se pudo cargar la voz neuronal; sigo con la del dispositivo.";
      VOZ.voice = ""; localStorage.setItem("arcanum.voice", ""); vozFillVoices(); vozSay();
    });
    return;
  }
  const u = new SpeechSynthesisUtterance(c.t), v = vozPick();
  u.lang = v ? v.lang : "es-ES"; if (v) u.voice = v; u.rate = VOZ.rate;
  u.onend = () => { if (tok !== VOZ.tok || VOZ.paused) return; VOZ.i++; vozSay(); };
  u.onerror = e => { if (tok !== VOZ.tok || /interrupted|canceled/.test(e.error)) return; VOZ.i++; setTimeout(() => tok === VOZ.tok && vozSay(), 60); };
  VOZ.u = u;
  setTimeout(() => { if (tok === VOZ.tok) speechSynthesis.speak(u); }, 30);
  vozUI();
}
function vozToggle(){
  if (!VOZ.q.length) return;
  VOZ.paused = !VOZ.paused;
  if (isNeu()){
    const a = NEUX.audio;
    if (VOZ.paused){ a?.pause(); vozUI(); }
    else if (a && NEUX.cur === VOZ.i && a.src && !a.ended){ a.play().catch(() => {}); vozUI(); }
    else vozSay();
    return;
  }
  if (VOZ.paused){ VOZ.tok++; speechSynthesis.cancel(); vozUI(); } else vozSay();
}
function vozJump(d){
  if (!VOZ.q.length) return;
  const el = VOZ.q[VOZ.i]?.el; let i = VOZ.i;
  if (d > 0){ while (i < VOZ.q.length && VOZ.q[i].el === el) i++; }
  else { while (i > 0 && VOZ.q[i - 1].el === el) i--; if (VOZ.i - i < 2 && i > 0){ i--; const pe = VOZ.q[i].el; while (i > 0 && VOZ.q[i - 1].el === pe) i--; } }
  VOZ.i = Math.max(0, i); VOZ.paused = false; vozSay();
}
function vozStop(keepBar){
  VOZ.tok++; if (canVoz) speechSynthesis.cancel();
  neuClear();
  vozHL(null); VOZ.q = []; VOZ.i = 0; VOZ.src = null; VOZ.title = ""; VOZ.paused = false; VOZ.loading = false;
  if (!keepBar && $("#voz")){ $("#voz").hidden = true; document.body.classList.remove("voz-on"); }
  vozUI();
}
function vozSetVoice(v){
  VOZ.voice = v; VOZ.err = ""; localStorage.setItem("arcanum.voice", v);
  if (isNeu()) NEUX.audio ||= new Audio();
  vozFillVoices();
  if (VOZ.q.length){ neuClear(); VOZ.qid++; VOZ.paused = false; vozSay(); } else vozUI();
}
function vozUI(){
  const on = VOZ.q.length > 0, playing = on && !VOZ.paused;
  document.querySelectorAll("[data-voz]").forEach(b => { const me = VOZ.src === b.dataset.voz && on; b.classList.toggle("on", me && playing); b.setAttribute("aria-pressed", me && playing ? "true" : "false"); const sp = b.querySelector("span"); if (sp) sp.textContent = me ? (playing ? "Pausar" : "Reanudar") : "Escuchar"; });
  if (!$("#voz")) return;
  $("#vzP").innerHTML = playing ? IC_PAUSE : IC_PLAY; $("#vzP").setAttribute("aria-label", playing ? "Pausar" : "Reanudar");
  $("#vzT").textContent = VOZ.title || "";
  const st = $("#vzS");
  st.classList.toggle("err", !!VOZ.err);
  st.textContent = VOZ.err ? VOZ.err : NEUX.dl != null ? `Descargando la voz · ${NEUX.dl} %` : VOZ.loading && playing ? "Preparando la voz…" : VOZ.paused ? "En pausa" : "Escuchando";
  $("#vzN").textContent = on ? `${Math.min(VOZ.i + 1, VOZ.q.length)} / ${VOZ.q.length}` : "";
  $("#vzBar").style.width = on ? (VOZ.i / VOZ.q.length * 100) + "%" : "0";
  $("#vzR").textContent = String(VOZ.rate).replace(".", ",") + "×";
  $("#vzH").hidden = !on || isNeu() || vozHuman(vozPick()) || localStorage.getItem("arcanum.vhint") === "0";
  if ("mediaSession" in navigator) navigator.mediaSession.playbackState = on ? (playing ? "playing" : "paused") : "none";
}
function vozFillVoices(){
  const sel = $("#vzV"); if (!sel) return;
  const vs = vozVoices().sort((a, b) => vozRank(b) - vozRank(a)), cur = isNeu() ? null : vozPick(), ok = neuOk();
  const short = v => v.name.replace(/Microsoft |Google |\s*\(.*\)|Online|Natural|Neural/g, " ").replace(/\s+-\s+Spanish.*$/i, "").replace(/\s+/g, " ").trim() || v.name;
  sel.innerHTML = `<optgroup label="Voces neuronales · gratis y más humanas">${NEU.map(n => `<option value="neu:${n.id}"${VOZ.voice === "neu:" + n.id ? " selected" : ""}>${esc(n.n)}${ok.includes(n.id) ? " · descargada" : ` · ${n.mb} MB`}</option>`).join("")}</optgroup>` +
    `<optgroup label="Voces del dispositivo">${vs.length ? vs.map(v => `<option value="${esc(v.name)}"${cur && v.name === cur.name ? " selected" : ""}>${vozHuman(v) ? "★ " : ""}${esc(short(v))} · ${esc(v.lang)}</option>`).join("") : `<option value=""${!isNeu() ? " selected" : ""}>Voz del sistema</option>`}</optgroup>`;
}
function initVoz(){
  if (!canVoz) return;
  $("#dsX").insertAdjacentHTML("beforebegin", `<div class="ph-a"><button class="x tz" id="dsZ" aria-label="Cambiar el tamaño de letra" title="Tamaño de letra">Aa</button><button class="x vz" data-voz="ds" id="dsVoz" aria-label="Escuchar la ficha" title="Escuchar la ficha (L)">${IC_VOZ}</button></div>`);
  $("#dsX").previousElementSibling.appendChild($("#dsX"));
  document.getElementById("app").insertAdjacentHTML("beforeend", `<div class="voz" id="voz" hidden role="region" aria-label="Lector de voz">
    <div class="vz-bar"><i id="vzBar"></i></div>
    <div class="vz-in">
      <button class="vz-b" id="vzPrev" aria-label="Sección anterior" title="Sección anterior"><svg viewBox="0 0 24 24"><path d="M6 5v14M19 5L9 12l10 7z" fill="currentColor"/></svg></button>
      <button class="vz-b pri" id="vzP" aria-label="Pausar">${IC_PAUSE}</button>
      <button class="vz-b" id="vzNext" aria-label="Sección siguiente" title="Sección siguiente"><svg viewBox="0 0 24 24"><path d="M18 5v14M5 5l10 7-10 7z" fill="currentColor"/></svg></button>
      <div class="vz-t"><span id="vzS">Escuchando</span><b id="vzT"></b></div>
      <span class="vz-n" id="vzN"></span>
      <button class="vz-b vz-r" id="vzR" title="Velocidad">1×</button>
      <select id="vzV" aria-label="Voz"></select>
      <button class="vz-b" id="vzX" aria-label="Detener la lectura" title="Detener">✕</button>
    </div>
    <div class="vz-h" id="vzH" hidden><span>¿Suena robótica? Prueba una voz neuronal gratuita: suena mucho más humana. Se descarga una sola vez (unos 60 MB) y luego funciona sin conexión.</span><button class="btn" id="vzHB">Usar voz humana</button><button class="x" id="vzHX" aria-label="Ocultar el consejo">✕</button></div></div>`);
  vozFillVoices(); speechSynthesis.onvoiceschanged = vozFillVoices;
  $("#vzP").onclick = vozToggle;
  $("#vzPrev").onclick = () => vozJump(-1);
  $("#vzNext").onclick = () => vozJump(1);
  $("#vzX").onclick = () => vozStop();
  $("#vzR").onclick = () => { VOZ.rate = RATES[(RATES.indexOf(VOZ.rate) + 1) % RATES.length] || 1; localStorage.setItem("arcanum.vrate", VOZ.rate); if (isNeu() && NEUX.audio){ NEUX.audio.playbackRate = VOZ.rate; vozUI(); } else if (VOZ.q.length && !VOZ.paused) vozSay(); else vozUI(); };
  $("#vzV").onchange = e => vozSetVoice(e.target.value);
  $("#vzHB").onclick = () => vozSetVoice("neu:" + NEU[0].id);
  $("#vzHX").onclick = () => { localStorage.setItem("arcanum.vhint", "0"); vozUI(); };
  if ("mediaSession" in navigator){ const ms = navigator.mediaSession; [["play", () => VOZ.paused && vozToggle()], ["pause", () => !VOZ.paused && vozToggle()], ["nexttrack", () => vozJump(1)], ["previoustrack", () => vozJump(-1)], ["stop", () => vozStop()]].forEach(([a, h]) => { try { ms.setActionHandler(a, h); } catch {} }); }
  $("#dsVoz").onclick = () => vozRead("ds", $("#dsB h2")?.textContent || "Ficha");
  const ZS = [1, 1.12, 1.25, 0.92]; let z = +localStorage.getItem("arcanum.dz") || 1;
  const setZ = () => { $("#dsB").style.setProperty("--dz", z); $("#dsZ").classList.toggle("on", z !== 1); };
  setZ();
  $("#dsZ").onclick = () => { z = ZS[(ZS.indexOf(z) + 1) % ZS.length] || 1; localStorage.setItem("arcanum.dz", z); setZ(); };
  window.addEventListener("beforeunload", () => { speechSynthesis.cancel(); NEUX.audio?.pause(); });
  vozUI();
}


/* ═══════════════ OBRAS: CINE, LITERATURA, ARTE Y MÚSICA ═══════════════ */
const OT = {
  cine:{n:"Cine", c:"#d9805f", g:"▶", v:"Dónde verla"},
  literatura:{n:"Literatura", c:"#d9b25c", g:"¶", v:"Dónde leerla"},
  comic:{n:"Cómic", c:"#8fbf6a", g:"▦", v:"Dónde leerlo"},
  arte:{n:"Arte", c:"#b48ce0", g:"◈", v:"Dónde verla"},
  musica:{n:"Música", c:"#5fc2c9", g:"♪", v:"Dónde escucharla"},
  mazo:{n:"Mazos de tarot", c:"#e0c06a", g:"✦", v:"Ver las cartas"}
};
let OF = "", OQ = "", OPD = false;
const obraLinks = os => os.map(o => `<button class="link" data-go="o:${o.id}"><span class="k" style="background:${OT[o.t].c}"></span><b>${esc(o.n)}</b><i>${esc(OT[o.t].n.toLowerCase())} · ${o.y}</i></button>`).join("");
function verLinks(o){
  const q = encodeURIComponent(o.q), L = [];
  const a = (u, b, i, cls = "") => L.push(`<a class="link ver${cls}" target="_blank" rel="noopener" href="${esc(u)}"><span class="k" style="background:${cls ? "var(--au)" : "var(--line-2)"}"></span><b>${esc(b)}</b><i>${esc(i)} ↗</i></a>`);
  (o.ver || []).forEach(v => a(v.u, v.t, v.s, " now"));
  if (o.t === "cine"){
    if (o.pd) a(`https://archive.org/search?query=${q}&and[]=mediatype%3A%22movies%22`, "Internet Archive", "copias de dominio público");
    a(`https://www.justwatch.com/es/buscar?q=${encodeURIComponent(o.ori || o.n)}`, "JustWatch", "en qué plataforma está en tu país");
    a(`https://www.filmaffinity.com/es/search.php?stext=${q}`, "FilmAffinity", "ficha, críticas y dónde verla");
    a(`https://www.youtube.com/results?search_query=${encodeURIComponent(o.q + (o.pd ? " película completa" : " tráiler"))}`, "YouTube", o.pd ? "película completa y restauraciones" : "tráiler");
  } else if (o.t === "literatura" || o.t === "comic"){
    if (o.pd) a(`https://www.gutenberg.org/ebooks/search/?query=${q}`, "Proyecto Gutenberg", "libro electrónico gratuito");
    if (o.pd) a(`https://archive.org/search?query=${q}&and[]=mediatype%3A%22texts%22`, "Internet Archive", "ediciones escaneadas");
    a(`https://openlibrary.org/search?q=${q}`, "Open Library", "ediciones y préstamo digital");
    a(`https://www.google.com/search?tbm=bks&q=${q}`, "Google Libros", "vista previa");
    a(`https://search.worldcat.org/search?q=${q}`, "WorldCat", "en qué biblioteca está");
  } else if (o.t === "arte" || o.t === "mazo"){
    a(`https://commons.wikimedia.org/w/index.php?search=${q}&title=Special:MediaSearch&type=image`, "Wikimedia Commons", "imágenes en alta resolución");
    a(`https://artsandculture.google.com/search?q=${q}`, "Google Arts & Culture", "museos y exposiciones");
  } else if (o.t === "musica"){
    a(`https://www.youtube.com/results?search_query=${q}`, "YouTube", "grabaciones y conciertos");
    a(`https://open.spotify.com/search/${q}`, "Spotify", "escuchar el disco o la obra");
    if (o.pd) a(`https://imslp.org/index.php?title=Special:Search&search=${q}`, "IMSLP", "partitura gratuita, dominio público");
    if (o.pd) a(`https://archive.org/search?query=${q}&and[]=mediatype%3A%22audio%22`, "Internet Archive", "grabaciones históricas");
  }
  return L.join("");
}
function renderObras(){
  const B = $("#panelB");
  B.innerHTML = `<p class="hint">Películas, novelas, poemas, cómics, pinturas, barajas de tarot, discos y óperas marcados por estas ideas. Cada ficha explica la influencia y dice dónde verla, leerla o escucharla: enlace directo si es de dominio público, plataformas legales si no.</p>
    <div class="chips ochips">${[["", "Todas"], ...Object.entries(OT).map(([k, t]) => [k, t.n])].map(([k, n]) => `<button class="chip${OF === k ? " on" : ""}" data-of="${k}">${k ? `<i style="background:${OT[k].c}"></i>` : ""}${esc(n)} · ${k ? D.obr.filter(o => o.t === k).length : D.obr.length}</button>`).join("")}
      <button class="chip${OPD ? " on" : ""}" data-pd="1">Gratis · dominio público</button></div>
    <div class="fld"><input id="oq" type="search" placeholder="Filtrar por título, autor o figura…" value="${esc(OQ)}"></div><div id="olist"></div>`;
  const list = () => {
    const q = norm(OQ);
    const os = D.obr.filter(o => (!OF || o.t === OF) && (!OPD || o.pd) && (!q || norm(o.n + " " + (o.ori || "") + " " + o.au + " " + o.p.map(p => IDX.p[p]?.n || "").join(" ")).includes(q)));
    const tipos = OF ? [OF] : Object.keys(OT);
    $("#olist").innerHTML = tipos.map(t => { const xs = os.filter(o => o.t === t); return xs.length ? `<div class="grp"><span>${OT[t].n} · ${xs.length}</span></div>` + xs.map(o =>
      `<button class="item${S.sel?.k === "o" && S.sel.id === o.id ? " on" : ""}" data-id="${o.id}"><span class="av ob" style="--ac:${OT[o.t].c}">${OT[o.t].g}</span><span class="tx"><b>${esc(o.n)}</b><span>${o.y} · ${esc(o.au)}${o.pd ? " · gratis" : ""}</span></span><span class="dot" style="background:${OT[o.t].c}"></span></button>`).join("") : ""; }).join("") || `<p class="hint">Ninguna obra coincide.</p>`;
  };
  list();
  $("#oq").oninput = e => { OQ = e.target.value; list(); };
  B.onclick = e => {
    const c = e.target.closest("[data-of],[data-pd]");
    if (c){ if (c.dataset.pd) OPD = !OPD; else OF = c.dataset.of; renderObras(); return; }
    const b = e.target.closest("#olist .item"); if (b) open("o", b.dataset.id);
  };
}
function dsObra(id, B){
  const o = IDX.o[id], T = OT[o.t];
  $("#dsT").textContent = T.n;
  const figs = o.p.map(p => IDX.p[p]).filter(Boolean), txs = o.x.map(x => IDX.x[x]).filter(Boolean);
  const rel = D.obr.filter(r => r.id !== id && (r.p.some(p => o.p.includes(p)) || r.x.some(x => o.x.includes(x)))).slice(0, 6);
  B.innerHTML = `<div class="ds-hero"><div class="ds-img ob" id="dsImg" style="--ac:${T.c}">${T.g}</div><div class="ds-t">
      <div class="ds-tag">${esc(T.n)} · ${o.y}</div>${o.pd ? `<span class="inf-tag">Dominio público · gratis</span>` : ""}<h2>${esc(o.n)}</h2>
      <div class="sub">${o.ori && o.ori !== o.n ? `<i>${esc(o.ori)}</i><br>` : ""}${esc(o.au)}</div></div></div>` +
    sec("De qué trata", `<p>${esc(o.res)}</p>`) +
    sec("La huella oculta", `<p>${esc(o.inf)}</p>`) +
    sec(T.v, `<div class="verl">${verLinks(o)}</div>${o.pd ? `<p class="fnote">Dominio público en EE. UU., donde se alojan Internet Archive y Proyecto Gutenberg. En otros países la situación puede variar según la fecha de muerte de sus autores.</p>` : ""}`) +
    (o.corr.length ? sec("Corrientes", `<div class="chips">${o.corr.map(k => `<span class="chip"><i style="background:${IDX.c[k].c}"></i>${esc(IDX.c[k].n)}</span>`).join("")}</div>`) : "") +
    sec("Figuras", figs.map(p => `<button class="link" data-go="p:${p.id}"><span class="k" style="background:${IDX.c[p.corr[0]].c}"></span><b>${esc(p.n)}</b><i>${esc(p.a)}</i></button>`).join("")) +
    sec("Textos", txs.map(x => `<button class="link" data-go="x:${x.id}"><span class="k" style="background:${IDX.c[x.corr[0]].c}"></span><b>${esc(x.n)}</b><i>${esc(x.f)}</i></button>`).join("")) +
    sec("Obras relacionadas", obraLinks(rel)) +
    sec("Wikipedia · en vivo", `<div class="ds-live" id="dsLive"><span class="spin"></span> Consultando…</div>`) +
    `<div class="ds-acts"><button class="btn pri" data-web="${esc(o.q)}">Investigar en la web</button>${saveBtn("o", id, o.n)}</div>`;
  bindDs(B);
  wikiInto(o.wiki, "#dsLive", "#dsImg", null, o.wl || "es");
}


/* ═══════════════ RECORRIDOS GUIADOS ═══════════════ */
const TOUR = {r:null, i:0, auto:false};
function renderRecorridos(){
  $("#panelB").innerHTML = `<p class="hint">Viajes narrados por el mapa: cada parada cuenta un episodio y el mapa vuela hasta él. Pulsa <b>Escuchar</b> en el recorrido y la voz lo narra de principio a fin, parada a parada.</p>` +
    D.rec.map(r => `<button class="tourc" data-tour="${r.id}" style="--c:${r.c}"><span class="tc-n">${r.pasos.length} paradas</span><b>${esc(r.n)}</b><span>${esc(r.sub)}</span>
      <span class="tc-p">${r.pasos.map(st => esc(stepName(st))).join(" · ")}</span></button>`).join("");
  $("#panelB").onclick = e => { const b = e.target.closest("[data-tour]"); if (b) startTour(b.dataset.tour); };
}
function stepName(st){ return st.k === "l" ? IDX.l[st.id].n.split(" · ")[0] : st.k === "p" ? IDX.p[st.id].n : IDX.o[st.id].n; }
function startTour(id, auto){
  closePanel();
  TOUR.r = D.rec.find(r => r.id === id); TOUR.auto = !!auto;
  $("#tour").hidden = false; document.body.classList.add("tour-on");
  tourGo(0);
}
function tourGo(i){
  const r = TOUR.r; if (!r) return;
  TOUR.i = Math.max(0, Math.min(r.pasos.length - 1, i));
  const st = r.pasos[TOUR.i];
  if (st.k === "o"){ open("o", st.id); }
  else {
    if (!$("#dossier").hidden) closeDs();
    if (S.view !== "mapa") setView("mapa");
    const g = st.k === "l" ? IDX.l[st.id] : IDX.p[st.id].lg;
    flyTo(g.lon, g.lat, 6.5); S.sel = {k:st.k, id:st.id}; dirty = true;
  }
  const where = st.k === "l" ? `${IDX.l[st.id].n} · ${IDX.l[st.id].pais}` : st.k === "p" ? `${IDX.p[st.id].n} · nace en ${IDX.p[st.id].lg.n}` : `${OT[IDX.o[st.id].t].n} · ${IDX.o[st.id].au}`;
  $("#tourB").innerHTML = `<div class="tr-h" style="--c:${r.c}"><span>${esc(r.n)}</span><span>${TOUR.i + 1} / ${r.pasos.length}</span></div>
    <div class="tr-dots">${r.pasos.map((_, k) => `<button class="${k === TOUR.i ? "on" : k < TOUR.i ? "past" : ""}" data-ti="${k}" aria-label="Parada ${k + 1}"></button>`).join("")}</div>
    <div class="tr-c" id="tourC"><div class="tr-y">${esc(st.y || "")}</div><h3>${esc(stepName(st))}</h3><div class="tr-w">${esc(where)}</div><p>${esc(st.t)}</p></div>
    <div class="tr-a">
      <button class="btn" data-tp="-1" ${TOUR.i === 0 ? "disabled" : ""} aria-label="Parada anterior">←</button>
      <button class="btn pri vzbtn" data-voz="tour" id="tourV">${IC_VOZ}<span>Escuchar</span></button>
      ${st.k !== "o" ? `<button class="btn" data-tf="1">Ficha</button>` : ""}
      <button class="btn" data-tp="1" aria-label="Parada siguiente">${TOUR.i === r.pasos.length - 1 ? "Fin" : "→"}</button>
    </div>`;
  vozUI();
}
function tourStop(){
  if (VOZ.src === "tour") vozStop();
  TOUR.r = null; TOUR.auto = false; $("#tour").hidden = true; document.body.classList.remove("tour-on");
}
function tourRead(){ vozRead("tour", TOUR.r.n + " · " + (TOUR.i + 1)); }
function tourEnded(){
  if (!TOUR.r || !TOUR.auto) return;
  if (TOUR.i >= TOUR.r.pasos.length - 1){ TOUR.auto = false; vozUI(); return; }
  setTimeout(() => { if (!TOUR.r || !TOUR.auto) return; tourGo(TOUR.i + 1); setTimeout(() => TOUR.auto && tourRead(), 900); }, 700);
}
function initTour(){
  document.getElementById("app").insertAdjacentHTML("beforeend", `<section class="tour" id="tour" hidden aria-label="Recorrido guiado"><button class="x" id="tourX" aria-label="Salir del recorrido">✕</button><div id="tourB"></div></section>`);
  $("#tourX").onclick = tourStop;
  $("#tourB").onclick = e => {
    const b = e.target.closest("[data-tp],[data-ti],[data-voz],[data-tf]"); if (!b) return;
    if (b.dataset.voz){ if (VOZ.src === "tour" && VOZ.q.length){ TOUR.auto = VOZ.paused; vozToggle(); } else { TOUR.auto = true; tourRead(); } return; }
    if (b.dataset.tf){ const st = TOUR.r.pasos[TOUR.i]; open(st.k, st.id); return; }
    const reading = VOZ.src === "tour" && VOZ.q.length && !VOZ.paused;
    if (VOZ.src === "tour") vozStop();
    if (b.dataset.tp === "1" && TOUR.i === TOUR.r.pasos.length - 1){ tourStop(); return; }
    tourGo(b.dataset.ti != null ? +b.dataset.ti : TOUR.i + +b.dataset.tp);
    if (reading) setTimeout(tourRead, 900);
  };
}

/* ═══════════════ TIRADA DE TAROT ═══════════════ */
const TIRADAS = {
  una:{n:"Una carta", p:["La carta del día"]},
  tres:{n:"Pasado · presente · futuro", p:["Pasado", "Presente", "Futuro"]},
  consejo:{n:"Situación · obstáculo · consejo", p:["Situación", "Obstáculo", "Consejo"]},
  cruz:{n:"Cruz de cinco", p:["Tú ahora", "Lo que te frena", "La raíz", "Lo que llega", "Hacia dónde va"]}
};
const TIR = {t:"tres", inv:true, full:false, cards:[], open:new Set()};
function rnd(n){ const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
function tirar(){
  const deck = [...D.tar.map(a => a.id), ...(TIR.full ? D.men.cartas.map(m => m.id) : [])];
  for (let i = deck.length - 1; i > 0; i--){ const j = rnd(i + 1); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  TIR.cards = TIRADAS[TIR.t].p.map((pos, i) => ({id:deck[i], pos, inv:TIR.inv && rnd(100) < 30}));
  TIR.open = new Set(); if (VOZ.src === "tarot") vozStop();
}
const first = t => t.split(/(?<=[.;])\s/)[0].replace(/[.;]$/, "");
function renderTirada(){
  if (!TIR.cards.length) tirar();
  const all = TIR.open.size === TIR.cards.length;
  $("#panelB").innerHTML = `<p class="hint">Baraja los 22 arcanos mayores, o las 78 cartas, y destapa las cartas una a una. Hoy el tarot se usa sobre todo como herramienta de reflexión y de lectura simbólica: la investigación no respalda que sirva para predecir.</p>
    <div class="chips">${Object.entries(TIRADAS).map(([k, t]) => `<button class="${TIR.t === k ? "on" : ""}" data-tt="${k}">${esc(t.n)}</button>`).join("")}<button class="${TIR.inv ? "on" : ""}" data-tinv="1">Con invertidas</button><button class="${TIR.full ? "on" : ""}" data-tfull="1">Baraja completa · 78</button></div>
    <div class="tir tir-${TIR.cards.length}">${TIR.cards.map((c, i) => { const mn = !IDX.a[c.id], a = mn ? IDX.n[c.id] : IDX.a[c.id], o = TIR.open.has(i), kk = mn ? "n" : "a";
      return `<div class="tir-c${o ? " rev" : ""}" data-ci="${i}"><div class="tir-pos">${esc(c.pos)}</div>
        <button class="tir-f" data-flip="${i}" aria-label="${o ? esc(a.n) : "Destapar la carta " + (i + 1)}"><span class="tir-in${c.inv ? " inv" : ""}"><span class="tir-back"><svg viewBox="0 0 40 64"><rect x="3" y="3" width="34" height="58" rx="1"/><circle cx="20" cy="32" r="9"/><path d="M20 19l11 19H9z"/><path d="M20 45L9 26h22z"/></svg></span><span class="tir-front tcard">${mn ? mcard(a) : tcard(a)}</span></span></button>
        ${o ? `<div class="tir-t"><b>${esc(a.n)}${c.inv ? " · invertida" : ""}</b><p>${esc(mn ? (c.inv ? "Invertida: su energía se bloquea, se retrasa o se desborda. " : "") + a.sig.replace(/\.$/, "") : first(c.inv ? a.inv : a.sig))}.</p><button class="cl" data-go="${kk}:${a.id}">Ver la carta →</button></div>` : ""}</div>`; }).join("")}</div>
    <div class="ds-acts tir-acts">${all ? `<button class="btn pri vzbtn" data-voz="tarot">${IC_VOZ}<span>Escuchar</span></button>` : `<button class="btn pri" data-all="1">Destapar todas</button>`}<button class="btn" data-re="1">Barajar de nuevo</button></div>
    <div class="grp"><span>Fuentes</span></div><ul class="refs pad">${D.fu.tema.tarot.map(refHTML).join("")}</ul>`;
  vozUI();
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-tt],[data-tinv],[data-tfull],[data-flip],[data-all],[data-re],[data-go],[data-voz]"); if (!b) return;
    if (b.dataset.tfull){ TIR.full = !TIR.full; tirar(); }
    if (b.dataset.tt){ TIR.t = b.dataset.tt; tirar(); }
    if (b.dataset.tinv){ TIR.inv = !TIR.inv; tirar(); }
    if (b.dataset.re) tirar();
    if (b.dataset.all) TIR.cards.forEach((_, i) => TIR.open.add(i));
    if (b.dataset.flip){ const i = +b.dataset.flip; if (TIR.open.has(i)){ open(IDX.a[TIR.cards[i].id] ? "a" : "n", TIR.cards[i].id); return; } TIR.open.add(i); b.closest(".tir-c").classList.add("rev"); setTimeout(renderTirada, 520); return; }
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.voz){ vozRead("tarot", "Tirada · " + TIRADAS[TIR.t].n); return; }
    renderTirada();
  };
}

/* ═══════════════ TALLER DE SIGILOS ═══════════════ */
const KAMEA = {"saturno":[[4,9,2],[3,5,7],[8,1,6]],"jupiter":[[4,14,15,1],[9,7,6,12],[5,11,10,8],[16,2,3,13]],"marte":[[11,24,7,20,3],[4,12,25,8,16],[17,5,13,21,9],[10,18,1,14,22],[23,6,19,2,15]],"sol":[[6,32,3,34,35,1],[7,11,27,28,8,30],[19,14,16,15,23,24],[18,20,22,21,17,13],[25,29,10,9,26,12],[36,5,33,4,2,31]],"venus":[[22,47,16,41,10,35,4],[5,23,48,17,42,11,29],[30,6,24,49,18,36,12],[13,31,7,25,43,19,37],[38,14,32,1,26,44,20],[21,39,8,33,2,27,45],[46,15,40,9,34,3,28]],"mercurio":[[8,58,59,5,4,62,63,1],[49,15,14,52,53,11,10,56],[41,23,22,44,45,19,18,48],[32,34,35,29,28,38,39,25],[40,26,27,37,36,30,31,33],[17,47,46,20,21,43,42,24],[9,55,54,12,13,51,50,16],[64,2,3,61,60,6,7,57]],"luna":[[37,78,29,70,21,62,13,54,5],[6,38,79,30,71,22,63,14,46],[47,7,39,80,31,72,23,55,15],[16,48,8,40,81,32,64,24,56],[57,17,49,9,41,73,33,65,25],[26,58,18,50,1,42,74,34,66],[67,27,59,10,51,2,43,75,35],[36,68,19,60,11,52,3,44,76],[77,28,69,20,61,12,53,4,45]]};
const KN2 = {saturno:["Saturno", "♄", "#8f8aa8", "tiempo, límites, estructura"], jupiter:["Júpiter", "♃", "#6b8fd6", "expansión, abundancia, generosidad"], marte:["Marte", "♂", "#d0614e", "fuerza, valor, acción"], sol:["Sol", "☉", "#e3b341", "vitalidad, éxito, claridad"], venus:["Venus", "♀", "#5fb07d", "amor, belleza, armonía"], mercurio:["Mercurio", "☿", "#d9905a", "comunicación, estudio, ingenio"], luna:["Luna", "☽", "#b8c4d6", "sueños, intuición, emociones"]};
const SIG = {txt:"Tengo la mente clara y serena", k:"sol", voc:false};
const ABC = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
function sigLetters(t, voc){
  const up = t.replace(/Ñ/g, "\u0001").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/\u0001/g, "Ñ");
  let ls = [...up].filter(c => ABC.includes(c));
  if (voc) ls = ls.filter(c => !"AEIOU".includes(c));
  return [...new Set(ls)];
}
function sigSVG(k, nums, big){
  const M = KAMEA[k], n = M.length, cs = 300 / n, pos = {}, col = KN2[k][2];
  M.forEach((r, y) => r.forEach((v, x) => pos[v] = [x * cs + cs / 2 + 10, y * cs + cs / 2 + 10]));
  const pts = nums.map(v => pos[v]).filter((p, i, a) => i === 0 || p !== a[i - 1]);
  let path = "";
  if (pts.length){
    path = `<polyline points="${pts.map(p => p.join(",")).join(" ")}" fill="none" stroke="${col}" stroke-width="${big ? 4 : 3}" stroke-linejoin="round" stroke-linecap="round"/>`;
    const [x0, y0] = pts[0]; path += `<circle cx="${x0}" cy="${y0}" r="${big ? 9 : 7}" fill="none" stroke="${col}" stroke-width="3"/>`;
    const L = pts[pts.length - 1], P = pts[pts.length - 2] || [L[0] - 1, L[1]];
    const dx = L[0] - P[0], dy = L[1] - P[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d * 11, ny = dx / d * 11;
    path += `<line x1="${L[0] - nx}" y1="${L[1] - ny}" x2="${L[0] + nx}" y2="${L[1] + ny}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;
  }
  const grid = big ? "" : M.map((r, y) => r.map((v, x) => `<rect x="${x * cs + 10}" y="${y * cs + 10}" width="${cs}" height="${cs}" class="kc${nums.includes(v) ? " on" : ""}"/><text x="${x * cs + cs / 2 + 10}" y="${y * cs + cs / 2 + 10}" class="kt" style="font-size:${Math.max(9, cs / 2.8)}px">${v}</text>`).join("")).join("");
  return `<svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" class="${big ? "sig-big" : "sig-k"}">${big ? `<rect width="320" height="320" fill="#0c0a10"/><circle cx="160" cy="160" r="150" fill="none" stroke="${col}" stroke-opacity=".35"/>` : ""}${grid}${path}</svg>`;
}
function renderSigilos(){
  const ls = sigLetters(SIG.txt, SIG.voc), n2 = KAMEA[SIG.k].length ** 2;
  const nums = ls.map(c => { let v = ABC.indexOf(c) + 1; while (v > n2) v -= n2; return v; });
  const K = KN2[SIG.k];
  $("#panelB").innerHTML = `<p class="hint">Recrea dos técnicas históricas: la de Austin Osman Spare, que reducía una frase de intención a sus letras únicas, y la de los cuadrados mágicos planetarios de Agrippa, sobre los que la Golden Dawn trazaba los nombres. Es una curiosidad histórica y un juego gráfico.</p>
    <div class="fld"><label class="lb" for="sgT">1 · Escribe una intención en presente</label><input id="sgT" type="text" maxlength="80" value="${esc(SIG.txt)}"></div>
    <div class="fld"><label class="lb">2 · Elige el cuadrado planetario</label></div>
    <div class="chips">${Object.entries(KN2).map(([k, p]) => `<button class="${SIG.k === k ? "on" : ""}" data-kk="${k}" title="${esc(p[3])}"><i style="background:${p[2]}"></i>${p[1]} ${esc(p[0])} · ${KAMEA[k].length}×${KAMEA[k].length}</button>`).join("")}<button class="${SIG.voc ? "on" : ""}" data-voc="1">Sin vocales</button></div>
    <div class="sig-steps">
      <div><span class="lb">Letras únicas · método de Spare</span><p class="sig-l">${ls.map(esc).join(" ") || "—"}</p></div>
      <div><span class="lb">Números · A=1 … Z=27${n2 < 27 ? `, REDUCIDOS A 1–${n2}` : ""}</span><p class="sig-l">${nums.join(" · ") || "—"}</p></div>
    </div>
    <div class="sig-wrap"><div><span class="lb">3 · Trazado · ${esc(K[1])} ${esc(K[0].toUpperCase())}</span>${sigSVG(SIG.k, nums)}</div>
      <div><span class="lb">4 · El sigilo</span>${sigSVG(SIG.k, nums, true)}<p class="fnote">El círculo marca el inicio y la barra el final. ${esc(K[0])} se asocia tradicionalmente con ${esc(K[3])}.</p></div></div>
    <div class="ds-acts tir-acts"><button class="btn pri" id="sgD">Descargar el sigilo (SVG)</button></div>
    <div class="grp"><span>Cómo funciona</span></div>
    <p class="hint">Agrippa publicó en <i>De occulta philosophia</i> (1533) siete cuadrados mágicos, uno por planeta, en los que filas, columnas y diagonales suman lo mismo. Los magos convertían cada letra de un nombre en un número y unían las casillas con una línea: el dibujo resultante era el sello del espíritu. A comienzos del siglo XX, Spare simplificó la idea: escribir el deseo, tachar las letras repetidas y fundir las restantes en un signo que se «olvida» para que actúe el inconsciente. La magia del caos retomó su método en los años setenta.</p>
    <ul class="refs pad">${["agrippa1533", "spare1913"].filter(k => D.fu.refs[k]).map(refHTML).join("")}</ul>`;
  const inp = $("#sgT");
  inp.oninput = () => { SIG.txt = inp.value; const p = inp.selectionStart; renderSigilos(); const i2 = $("#sgT"); i2.focus(); i2.setSelectionRange(p, p); };
  $("#sgD").onclick = () => {
    const svg = sigSVG(SIG.k, nums, true), a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([svg], {type:"image/svg+xml"})); a.download = "sigilo-" + SIG.k + ".svg"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-kk],[data-voc]"); if (!b) return;
    if (b.dataset.kk) SIG.k = b.dataset.kk; else SIG.voc = !SIG.voc;
    renderSigilos();
  };
}


/* ═══════════════ PRUEBA DE CONOCIMIENTOS ═══════════════ */
const QZ = {q:[], i:0, ok:0, streak:0, ans:null, best:+localStorage.getItem("arcanum.qbest") || 0, done:false};
const pick = a => a[rnd(a.length)];
const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--){ const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const roman = n => [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]].reduce((s, [v, r]) => { while (n >= v){ s += r; n -= v; } return s; }, "");
const siglo = y => y < 0 ? `siglo ${roman(Math.floor((-y - 1) / 100) + 1)} a. C.` : `siglo ${roman(Math.floor((y - 1) / 100) + 1)}`;
const s1 = t => (t || "").split(/(?<=\.)\s/)[0];
function qOpts(right, pool){ return shuf([right, ...shuf([...new Set(pool.filter(x => x && x !== right))]).slice(0, 3)]); }
const QGEN = [
  () => { const x = pick(D.tex.filter(t => !/^(Anónimo|Varios)/.test(t.au))); return {q:`¿Quién escribió «${x.n}»?`, a:x.au.replace(/\s*\(.*\)/, ""), o:D.tex.map(t => t.au.replace(/\s*\(.*\)/, "")).filter(a => !/^(Anónimo|Varios)/.test(a)), go:"x:" + x.id, ex:s1(x.res)}; },
  () => { const p = pick(D.per.filter(p => p.corr.length)); const c = IDX.c[p.corr[0]]; return {q:`¿Con qué corriente se asocia sobre todo a ${p.n}?`, a:c.n, o:D.cor.filter(k => !p.corr.includes(k.id)).map(k => k.n), go:"p:" + p.id, ex:s1(p.res)}; },
  () => { const p = pick(D.per.filter(p => p.y0 != null)); const a = siglo(p.y0); const n = p.y0 < 0 ? -1 : 1; return {q:`¿En qué siglo nació ${p.n}?`, a, o:[-300, -200, -100, 100, 200, 300, 400, 500].map(d => siglo(p.y0 + d)).filter(s => s !== a), go:"p:" + p.id, ex:`${p.n}: ${p.a}.`}; },
  () => { const t = pick(D.tar); return {q:`¿Qué arcano mayor corresponde a la letra hebrea ${t.letra}?`, a:t.n, o:D.tar.map(x => x.n), go:"a:" + t.id, ex:`Según la Golden Dawn, ${t.n} es el sendero ${t.sen}.`}; },
  () => { const t = pick(D.tar); const a = t.atr.split(" ·")[0].replace(/\s*[^\wáéíóúñ ]+$/i, "").trim(); return {q:`¿Qué atribución astrológica o elemental da la Golden Dawn a ${t.n}?`, a, o:D.tar.map(x => x.atr.split(" ·")[0].replace(/\s*[^\wáéíóúñ ]+$/i, "").trim()), go:"a:" + t.id, ex:s1(t.sig)}; },
  () => { const l = pick(D.lug.l); return {q:`¿En qué país está ${l.n.split(" · ")[0]}?`, a:l.pais, o:D.lug.l.map(x => x.pais), go:"l:" + l.id, ex:s1(l.res || l.d || "")}; },
  () => { const l = pick(D.lug.l.filter(l => l.p.length)); const p = IDX.p[l.p[0]]; return {q:`¿Qué figura está ligada a ${l.n.split(" · ")[0]}?`, a:p.n, o:D.per.filter(x => !l.p.includes(x.id)).map(x => x.n), go:"l:" + l.id, ex:s1(l.res || l.d || "")}; },
  () => { const o = pick(D.obr); return {q:`¿Quién creó «${o.n}» (${o.y})?`, a:o.au, o:shuf(D.obr).sort((a, b) => (b.t === o.t) - (a.t === o.t)).map(x => x.au), go:"o:" + o.id, ex:s1(o.inf)}; },
  () => { const o = pick(D.obr.filter(o => o.p.some(id => !o.au.includes(IDX.p[id].n.split(" ").pop())))); const p = IDX.p[o.p.find(id => !o.au.includes(IDX.p[id].n.split(" ").pop()))]; return {q:`¿Qué figura del ocultismo dejó su huella en «${o.n}»?`, a:p.n, o:D.per.filter(x => !o.p.includes(x.id)).map(x => x.n), go:"o:" + o.id, ex:s1(o.inf)}; },
  () => { const m = pick(D.men.cartas.filter(m => m.dec)); return {q:`¿Qué decanato atribuye la Golden Dawn al ${m.n}?`, a:m.atr, o:D.men.cartas.filter(x => x.dec).map(x => x.atr), go:"n:" + m.id, ex:`«${m.gd}»: ${m.sig}`}; },
  () => { const z = pick(D.astro.signos); return {q:`¿Qué planeta rige tradicionalmente ${z.n}?`, a:z.reg, o:D.astro.planetas.slice(0, 7).map(p => p.n), go:"z:s-" + z.id, ex:`${z.n}: ${z.clave}.`}; },
  () => { const z = pick(D.astro.signos); return {q:`Según la melotesia medieval, ¿qué parte del cuerpo gobierna ${z.n}?`, a:z.cuerpo, o:D.astro.signos.map(x => x.cuerpo), go:"z:s-" + z.id, ex:s1(z.mito)}; },
  () => { const s = pick(D.sim); return {q:`¿Qué símbolo es este?`, sym:s.id, a:s.n, o:D.sim.map(x => x.n), go:"s:" + s.id, ex:s1(s.sig)}; }
];
function qNew(){
  const out = [], seen = new Set();
  while (out.length < 10){ const g = QGEN[rnd(QGEN.length)](); if (!g || seen.has(g.q)) continue; const o = qOpts(g.a, g.o); if (o.length < 4) continue; seen.add(g.q); out.push({...g, o}); }
  Object.assign(QZ, {q:out, i:0, ok:0, streak:0, ans:null, done:false});
}
function renderPrueba(){
  if (!QZ.q.length) qNew();
  const B = $("#panelB");
  if (QZ.done){
    const msg = QZ.ok >= 9 ? "Magister templi: dominas el archivo." : QZ.ok >= 7 ? "Adepto: conoces bien el atlas." : QZ.ok >= 4 ? "Neófito aventajado: buen comienzo." : "Neófito: el archivo te espera.";
    B.innerHTML = `<div class="qz-end"><span class="lb">Resultado</span><b>${QZ.ok} / ${QZ.q.length}</b><p>${msg}</p><p class="fnote">Tu mejor marca: ${QZ.best} / 10</p>
      <div class="ds-acts tir-acts" style="justify-content:center"><button class="btn pri" data-qn="1">Otra ronda</button></div></div>
      <div class="grp"><span>Repaso</span></div>${QZ.q.map((q, i) => `<button class="link" data-go="${q.go}"><span class="k" style="background:${q.hit ? "var(--gr, #6ab08a)" : "var(--rd)"}"></span><b>${i + 1}. ${esc(q.a)}</b><i>${q.hit ? "acierto" : "fallo"} · ver ficha</i></button>`).join("")}`;
  } else {
    const q = QZ.q[QZ.i], an = QZ.ans != null;
    B.innerHTML = `<p class="hint">Diez preguntas generadas al azar a partir del atlas: figuras, textos, lugares, arcanos, símbolos y obras. Cada respuesta enlaza con su ficha.</p>
      <div class="qz-top"><span>Pregunta ${QZ.i + 1} / ${QZ.q.length}</span><span>Aciertos ${QZ.ok}${QZ.streak > 1 ? ` · Racha ${QZ.streak}` : ""}</span></div>
      <div class="qz-bar"><i style="width:${QZ.i / QZ.q.length * 100}%"></i></div>
      <div class="qz-q">${q.sym ? `<div class="qz-sym">${svgSym(IDX.s[q.sym])}</div>` : ""}<h3>${esc(q.q)}</h3></div>
      <div class="qz-o">${q.o.map((o, i) => `<button class="qz-b${an ? (o === q.a ? " ok" : i === QZ.ans ? " ko" : " off") : ""}" data-qa="${i}" ${an ? "disabled" : ""}><kbd>${i + 1}</kbd>${esc(o)}</button>`).join("")}</div>
      ${an ? `<div class="qz-ex ${q.hit ? "ok" : "ko"}"><b>${q.hit ? "¡Correcto!" : "No: era " + esc(q.a) + "."}</b>${q.ex ? `<p>${esc(q.ex)}</p>` : ""}<div class="tir-acts ds-acts" style="padding:8px 0 0"><button class="btn pri" data-qx="1">${QZ.i === QZ.q.length - 1 ? "Ver resultado" : "Siguiente →"}</button><button class="btn" data-go="${q.go}">Ver ficha</button></div></div>` : ""}`;
  }
  B.onclick = e => {
    const b = e.target.closest("[data-qa],[data-qx],[data-qn],[data-go]"); if (!b) return;
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.qn){ qNew(); }
    if (b.dataset.qa) qAnswer(+b.dataset.qa);
    if (b.dataset.qx){ if (QZ.i < QZ.q.length - 1){ QZ.i++; QZ.ans = null; } else QZ.done = true; }
    renderPrueba();
  };
}
function qAnswer(i){
  const q = QZ.q[QZ.i]; if (QZ.ans != null) return;
  QZ.ans = i; q.hit = q.o[i] === q.a;
  if (q.hit){ QZ.ok++; QZ.streak++; } else QZ.streak = 0;
  if (QZ.i === QZ.q.length - 1 && QZ.ok > QZ.best){ QZ.best = QZ.ok; localStorage.setItem("arcanum.qbest", QZ.best); }
}

/* ═══════════════ TUS CORRESPONDENCIAS ═══════════════ */
const ZFECHA = [[3,21,"Aries"],[4,20,"Tauro"],[5,21,"Géminis"],[6,21,"Cáncer"],[7,23,"Leo"],[8,23,"Virgo"],[9,23,"Libra"],[10,23,"Escorpio"],[11,22,"Sagitario"],[12,22,"Capricornio"],[1,20,"Acuario"],[2,19,"Piscis"]];
const DIAS = ["Sol", "Luna", "Marte", "Mercurio", "Júpiter", "Venus", "Saturno"];
const DIAN = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
let NATAL = "";
function signo(m, d){
  const md = m * 100 + d;
  const ord = ZFECHA.map(([mm, dd, n]) => [mm * 100 + dd, n]).sort((a, b) => a[0] - b[0]);
  let s = ord[ord.length - 1][1]; for (const [v, n] of ord) if (md >= v) s = n;
  return s;
}
const digits = n => String(n).split("").reduce((a, b) => a + +b, 0);
function cartaNac(y, m, d){
  let n = y + m + d; n = digits(n); while (n > 22) n = digits(n);
  const a = n === 22 ? 0 : n, b = n > 9 && n !== 22 ? digits(n) : null;
  return [a, b].filter(v => v != null);
}
function renderNatal(){
  const B = $("#panelB");
  B.innerHTML = `<p class="hint">Introduce una fecha de nacimiento y verás las correspondencias que le asignaba la tradición: signo, elemento, planeta regente, arcanos, sefirot, metales y colores. La astrología no tiene respaldo científico; aquí se muestra como sistema simbólico histórico. La fecha no sale de tu dispositivo.</p>
    <div class="fld"><label class="lb" for="natD">Fecha de nacimiento</label><input id="natD" type="date" min="1800-01-01" max="2100-12-31" value="${esc(NATAL)}"></div><div id="natR"></div>`;
  $("#natD").oninput = e => { NATAL = e.target.value; natalOut(); };
  B.onclick = e => { const b = e.target.closest("[data-go],[data-voz]"); if (!b) return; if (b.dataset.voz){ vozRead("natal", "Tus correspondencias"); return; } const [k, id] = b.dataset.go.split(":"); open(k, id); };
  natalOut();
}
function natalOut(){
  const R = $("#natR"); if (!R) return;
  const m = NATAL.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m){ R.innerHTML = `<p class="hint">Elige una fecha para empezar.</p>`; return; }
  const [y, mo, d] = [+m[1], +m[2], +m[3]];
  const sg = signo(mo, d), [, el, reg] = ZOD.find(z => z[0] === sg);
  const arc = n => D.tar.find(a => a.atr.split(" · ").some(x => x.startsWith(n)));
  const P = n => PLAN.find(p => p[1] === n), E = ELEM.find(e => e[1] === el);
  const dow = new Date(Date.UTC(y, mo - 1, d)).getUTCDay(), pd = DIAS[dow];
  const aS = arc(sg), aR = arc(reg), aE = arc(el), aD = arc(pd), nac = cartaNac(y, mo, d).map(n => D.tar[n]).filter(Boolean);
  const ab = a => a ? `<button class="cl" data-go="a:${a.id}">${esc(a.r.split(" ")[0])} · ${esc(a.n)}</button>` : "—";
  const fb = n => `<button class="cl" data-go="f:${n.toLowerCase()}">${esc(n)}</button>`;
  const sy = id => IDX.s[id] ? `<span class="nat-sym">${svgSym(IDX.s[id])}</span>` : "";
  const pid = n => n.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const kv = rows => `<dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`;
  const vivos = D.per.filter(p => p.y0 != null && p.y0 <= y && (p.y1 == null ? y - p.y0 < 100 : p.y1 >= y)).sort((a, b) => a.y0 - b.y0);
  const ev = D.cro.filter(e => Math.abs(e[0] - y) <= 3).slice(0, 4);
  const RP = P(reg), DP = P(pd);
  R.innerHTML = `<div class="nat-hero vz-r"><span class="lb">Signo solar</span><h3><button class="nat-l" data-go="z:s-${zid(sg)}">${esc(zS(sg)?.g || "")} ${esc(sg)}</button></h3><p>Signo de ${esc(el.toLowerCase())}, regido por ${esc(reg)}. Naciste en ${DIAN[dow]}, día de ${esc(pd)}.</p></div>
    <div class="cor vz-r">${sy(pid(reg))}<div><h3>Regente · <button class="nat-l" data-go="z:p-${zid(reg)}">${esc(reg)}</button></h3>${kv([["Arcano del signo", ab(aS)], ["Arcano del planeta", ab(aR)], ["Metal", RP[2]], ["Sefirá", fb(RP[4])], ["Arcángel", RP[5]], ["Color", RP[6]]])}</div></div>
    <div class="cor vz-r">${sy(pid(el))}<div><h3>Elemento · ${esc(el)}</h3>${kv([["Cualidad", E[2]], ["Punto cardinal", E[3]], ["Palo del tarot", E[4]], ["Humor", E[7]], ["Arcano", ab(aE)]])}</div></div>
    <div class="cor vz-r">${sy(pid(pd))}<div><h3>Día de nacimiento · ${esc(DIAN[dow])}</h3>${kv([["Planeta del día", pd], ["Metal", DP[2]], ["Sefirá", fb(DP[4])], ["Arcano", ab(aD)]])}</div></div>
    <div class="cor vz-r"><div><h3>Carta de nacimiento</h3><p class="fnote" style="margin:0 0 6px">Método moderno de Mary K. Greer: se suman día, mes y año y se reducen las cifras hasta 22 o menos.</p>${kv([["Arcano" + (nac.length > 1 ? "s" : ""), nac.map(ab).join(" y ")]])}</div></div>
    ${vivos.length ? `<div class="grp"><span>Figuras del atlas vivas en ${y} · ${vivos.length}</span></div><div class="pad2">${vivos.slice(0, 12).map(p => `<button class="link" data-go="p:${p.id}"><span class="k" style="background:${IDX.c[p.corr[0]].c}"></span><b>${esc(p.n)}</b><i>${esc(p.a)}</i></button>`).join("")}</div>` : ""}
    ${ev.length ? `<div class="grp"><span>Hitos cercanos a ${y}</span></div><div class="pad2">${ev.map(e => `<div class="link"><b style="color:var(--au);width:56px;flex:none">${yr(e[0])}</b><span>${esc(e[1])}</span></div>`).join("")}</div>` : ""}
    <div class="ds-acts tir-acts"><button class="btn pri vzbtn" data-voz="natal">${IC_VOZ}<span>Escuchar</span></button></div>
    <p class="hint">Fechas de signo aproximadas: el cambio puede variar un día según el año. Regencias tradicionales y atribuciones de la Golden Dawn.</p>
    <div class="grp"><span>Fuentes</span></div><ul class="refs pad">${D.fu.tema.corresp.map(refHTML).join("")}</ul>`;
  vozUI();
}

/* ═══════════════ HALLAZGO DEL DÍA ═══════════════ */
function hallazgo(){
  const hoy = new Date().toISOString().slice(0, 10);
  if (location.hash || localStorage.getItem("arcanum.hoy") === hoy) return;
  const seed = [...hoy].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const pools = [["p", D.per, p => p.n, p => p.res, "Figura"], ["o", D.obr, o => o.n, o => o.inf, "Obra"], ["l", D.lug.l, l => l.n.split(" · ")[0], l => l.res || l.d || "", "Lugar"], ["s", D.sim, s => s.n, s => s.sig, "Símbolo"], ["x", D.tex, x => x.n, x => x.res, "Texto"]];
  const [k, arr, tn, td, lab] = pools[seed % pools.length], it = arr[(seed >>> 3) % arr.length];
  document.getElementById("app").insertAdjacentHTML("beforeend", `<aside class="hoy" id="hoy" role="dialog" aria-label="Hallazgo del día"><button class="x" id="hoyX" aria-label="Cerrar">✕</button>
    <span class="lb">Hallazgo del día · ${lab}</span><h3>${esc(tn(it))}</h3><p>${esc(s1(td(it)))}</p>
    <div class="tr-a" style="padding:6px 0 0"><button class="btn pri" id="hoyA">Abrir la ficha</button><button class="btn" id="hoyR">Un recorrido</button></div></aside>`);
  const bye = () => { localStorage.setItem("arcanum.hoy", hoy); $("#hoy")?.remove(); };
  $("#hoyX").onclick = bye;
  $("#hoyA").onclick = () => { bye(); open(k, it.id, true); };
  $("#hoyR").onclick = () => { bye(); togglePanel("recorridos", true); };
}


/* ═══════════════ ARCANOS MENORES ═══════════════ */
const PALO_G = {bastos:"🜂", copas:"🜄", espadas:"🜁", oros:"🜃"};
const CORTE_SEF = {11:"malkuth", 12:"chokmah", 13:"binah", 14:"tiphareth"};
const SEF_NUM = ["", "kether", "chokmah", "binah", "chesed", "geburah", "tiphareth", "netzach", "hod", "yesod", "malkuth"];
function mcard(m){ const P = D.men.palos[m.p]; return `<span class="tn">${esc(m.num === 1 ? "AS" : m.num <= 10 ? m.r : ["Sota", "CAB.", "Reina", "Rey"][m.num - 11])}</span><span class="tg" style="color:${P.c}">${PALO_G[m.p]}</span><span class="th">${esc(P.n)}</span><b>${esc(m.n)}</b>`; }
const zid = n => n.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
function dsMenor(id, B){
  const m = IDX.n[id], P = D.men.palos[m.p], list = D.men.cartas, i = list.indexOf(m), prev = list[i - 1], next = list[i + 1];
  $("#dsT").textContent = "Arcano menor";
  const sef = m.num <= 10 ? SEF_NUM[m.num] : CORTE_SEF[m.num];
  const atr = m.dec ? `<p>Decanato de <button class="cl" data-go="z:p-${zid(m.dec[0])}">${esc(m.dec[0])}</button> en <button class="cl" data-go="z:s-${zid(m.dec[1])}">${esc(m.dec[1])}</button>: cada signo se divide en tres tramos de 10°, regidos por los planetas en el orden caldeo.</p>`
    : m.num === 1 ? `<p>Los ases son la raíz del elemento: su fuerza pura, antes de manifestarse.</p>` : `<p>Las figuras combinan dos elementos: ${esc(m.atr)}. Según la Golden Dawn (con la nomenclatura de Waite), el Caballero es Fuego, la Reina Agua, el Rey Aire y la Sota Tierra.</p>`;
  B.innerHTML = `<div class="ds-hero"><div class="ds-img tc">${mcard(m)}</div><div class="ds-t">
      <div class="ds-tag">Arcano menor · ${esc(P.n)} · ${esc(P.el)}</div><h2>${esc(m.n)}</h2>
      <div class="sub">Golden Dawn: «${esc(m.gd)}»<br>${esc(m.en)}</div></div></div>` +
    sec("Significado", `<p>${esc(m.sig)}</p>`) +
    sec("Atribución", atr + `<p style="margin-top:6px">En el Árbol de la Vida corresponde a <button class="cl" data-go="f:${sef}">${esc(IDX.f[sef]?.k || sef)}</button>${m.num <= 10 ? ", la sefirá de su número" : ""}.</p>`) +
    sec("El palo", `<p>${esc(P.n)} es el palo del ${esc(P.el.toLowerCase())}: habla de ${esc(P.tema)}. Sus signos son ${P.signs.map(s => `<button class="cl" data-go="z:s-${zid(s)}">${esc(s)}</button>`).join(", ")}.</p>`) +
    sec("Del mismo palo", `<div class="mgrid">${list.filter(x => x.p === m.p).map(x => `<button class="mmini${x.id === id ? " on" : ""}" data-go="n:${x.id}" title="${esc(x.n)}">${esc(x.num === 1 ? "As" : x.num <= 10 ? x.r : x.r.slice(0, 3))}</button>`).join("")}</div>`) +
    `<div class="ds-acts">${prev ? `<button class="btn" data-go="n:${prev.id}">← ${esc(prev.n)}</button>` : ""}${next ? `<button class="btn" data-go="n:${next.id}">${esc(next.n)} →</button>` : ""}<button class="btn pri" data-web="${esc(m.en)} tarot">Buscar en la web</button>${saveBtn("n", id, m.n)}</div>`;
  bindDs(B);
}

/* ═══════════════ ASTROLOGÍA ═══════════════ */
let ATAB = "signos";
const EL_C = {Fuego:"#d9805f", Tierra:"#b9a25e", Aire:"#9fb0d0", Agua:"#5fc2c9"};
function zWheel(){
  const S = D.astro.signos, R = 150, r1 = 112, r2 = 78, cx = 160, cy = 160;
  const pt = (a, r) => [cx + r * Math.cos(a), cy - r * Math.sin(a)];
  let h = "";
  S.forEach((s, i) => {
    const a0 = Math.PI + i * Math.PI / 6, a1 = a0 + Math.PI / 6, am = a0 + Math.PI / 12;
    const [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R), [x2, y2] = pt(a1, r1), [x3, y3] = pt(a0, r1);
    const [gx, gy] = pt(am, (R + r1) / 2), [rx, ry] = pt(am, (r1 + r2) / 2);
    const pl = D.astro.planetas.find(p => p.n === s.reg);
    h += `<g class="zs" data-go="z:s-${s.id}" tabindex="0" role="button" aria-label="${esc(s.n)}"><path d="M${x0} ${y0}A${R} ${R} 0 0 0 ${x1} ${y1}L${x2} ${y2}A${r1} ${r1} 0 0 1 ${x3} ${y3}Z" style="--c:${EL_C[s.el]}"/>
      <text x="${gx}" y="${gy}" class="zg">${s.g}</text><text x="${rx}" y="${ry}" class="zr">${pl.g}</text></g>`;
  });
  return `<svg viewBox="0 0 320 320" class="zwheel" aria-label="Rueda del zodiaco">${h}<circle cx="${cx}" cy="${cy}" r="${r2}" class="zin"/>
    <text x="${cx}" y="${cy - 6}" class="zc">Zodiaco</text><text x="${cx}" y="${cy + 10}" class="zc2">anillo exterior: signos</text><text x="${cx}" y="${cy + 23}" class="zc2">interior: regentes</text></svg>`;
}
function renderAstro(){
  const A = D.astro, TABS = [["signos", "Signos"], ["planetas", "Planetas"], ["casas", "Casas"], ["aspectos", "Aspectos"], ["historia", "Historia"], ["manuales", "Manuales"]];
  let body = "";
  if (ATAB === "signos") body = A.signos.map(s => `<button class="item" data-go="z:s-${s.id}"><span class="av zav" style="--ac:${EL_C[s.el]}">${s.g}</span><span class="tx"><b>${esc(s.n)}</b><span>${esc(s.fechas)} · ${esc(s.el)} · ${esc(s.mod)} · rige ${esc(s.reg)}</span></span><span class="dot" style="background:${EL_C[s.el]}"></span></button>`).join("");
  if (ATAB === "planetas") body = A.planetas.map(p => `<button class="item" data-go="z:p-${p.id}"><span class="av zav">${p.g}</span><span class="tx"><b>${esc(p.n)}</b><span>${esc(p.clave)}</span></span></button>`).join("");
  if (ATAB === "casas") body = `<p class="hint">La carta se divide en doce casas a partir del ascendente, el grado que sale por el horizonte este en el momento del nacimiento. Los nombres latinos proceden de la tradición medieval.</p>` + A.casas.map(c => `<button class="item" data-go="z:h-${c.num}"><span class="av zav">${roman(c.num)}</span><span class="tx"><b>Casa ${roman(c.num)} · ${esc(c.lat)}</b><span>${esc(c.sig)}</span></span></button>`).join("");
  if (ATAB === "aspectos") body = `<p class="hint">Los aspectos son los ángulos entre planetas. Los cinco ptolemaicos dividen el círculo por 1, 2, 3, 4 y 6. El orbe es el margen de grados admitido.</p>` + A.aspectos.map(a => `<div class="asp"><span class="asp-g">${a.g}</span><div><b>${esc(a.n)} · ${a.ang}°</b><span class="asp-n">${esc(a.nat)} · orbe ${esc(a.orbe)}</span><p>${esc(a.sig)}</p></div>${aspSVG(a.ang)}</div>`).join("");
  if (ATAB === "historia") body = `<div class="ahist">${A.historia.map(([y, t, x]) => `<div class="ah"><b>${yr(y)}</b><div><h4>${esc(t)}</h4><p>${esc(x)}</p></div></div>`).join("")}</div>`;
  if (ATAB === "manuales") body = D.tex.filter(x => x.man === "astrologia").sort((a, b) => a.y - b.y).map(x => `<button class="item" data-go="x:${x.id}"><span class="av bk">${esc(x.n[0])}</span><span class="tx"><b>${esc(x.n)}</b><span>${esc(x.f)} · ${esc(x.au)}</span></span></button>`).join("");
  $("#panelB").innerHTML = `<p class="hint">El sistema astrológico occidental: signos, planetas, casas y aspectos con sus regencias, mitos y correspondencias con el tarot. Toca la rueda para abrir cada signo.</p>
    <div class="zwrap">${zWheel()}</div>
    <div class="chips">${TABS.map(([k, n]) => `<button class="${ATAB === k ? "on" : ""}" data-at="${k}">${n}</button>`).join("")}</div>
    <div class="abody">${body}</div>
    <div class="ciencia"><span class="lb">Qué dice la ciencia</span><p>${esc(A.ciencia)}</p></div>
    <div class="grp"><span>Fuentes</span></div><ul class="refs pad">${D.fu.tema.astrologia.map(refHTML).join("")}</ul>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-at],[data-go]"); if (!b) return;
    if (b.dataset.at){ ATAB = b.dataset.at; renderAstro(); return; }
    const [k, id] = b.dataset.go.split(":"); open(k, id);
  };
  $("#panelB").onkeydown = e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches(".zs")){ e.preventDefault(); e.target.dispatchEvent(new MouseEvent("click", {bubbles:true})); } };
}
function aspSVG(ang){
  const a = ang * Math.PI / 180, p = r => [40 + r * Math.cos(-Math.PI / 2), 40 + r * Math.sin(-Math.PI / 2)], q = [40 + 28 * Math.cos(-Math.PI / 2 + a), 40 + 28 * Math.sin(-Math.PI / 2 + a)];
  const [x0, y0] = p(28);
  return `<svg viewBox="0 0 80 80" class="aspv"><circle cx="40" cy="40" r="28"/><line x1="40" y1="40" x2="${x0}" y2="${y0}"/><line x1="40" y1="40" x2="${q[0]}" y2="${q[1]}"/><circle cx="${x0}" cy="${y0}" r="3.5" class="d"/><circle cx="${q[0]}" cy="${q[1]}" r="3.5" class="d"/></svg>`;
}
const zS = n => D.astro.signos.find(s => s.n === n);
const zP = n => D.astro.planetas.find(p => p.n === n);
const zSB = n => { const s = zS(n); return s ? `<button class="cl" data-go="z:s-${s.id}">${s.g} ${esc(s.n)}</button>` : esc(n || "—"); };
const zPB = n => { const p = zP(n); return p ? `<button class="cl" data-go="z:p-${p.id}">${p.g} ${esc(p.n)}</button>` : esc(n || "—"); };
const aB = id => IDX.a[id] ? `<button class="cl" data-go="a:${id}">${esc(IDX.a[id].r.split(" ")[0])} · ${esc(IDX.a[id].n)}</button>` : "—";
function dsAstro(id, B){
  const [t, k] = [id.slice(0, 1), id.slice(2)], A = D.astro;
  const kv = rows => `<dl class="zkv">${rows.filter(r => r[1]).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`;
  let h = "";
  if (t === "s"){
    const s = A.signos.find(x => x.id === k), i = A.signos.indexOf(s);
    const decs = D.men.cartas.filter(m => m.dec && m.dec[1] === s.n);
    $("#dsT").textContent = "Signo del zodiaco";
    h = `<div class="ds-hero"><div class="ds-img zimg" style="--ac:${EL_C[s.el]}">${s.g}</div><div class="ds-t"><div class="ds-tag">${esc(s.el)} · ${esc(s.mod)} · ${esc(s.pol)}</div><h2>${esc(s.n)}</h2><div class="sub">${esc(s.fechas)} (aproximado)</div></div></div>` +
      sec("Claves", `<p>${esc(s.clave)}.</p>`) +
      sec("Dignidades", kv([["Regente tradicional", zPB(s.reg)], ["Regente moderno", s.regm !== s.reg ? zPB(s.regm) : ""], ["Exaltación", zPB(s.exal)], ["Exilio", zPB(s.det)], ["Caída", zPB(s.caida)]]) + `<p class="fnote">Un planeta está fuerte en su domicilio y su exaltación, y débil en el exilio (el signo opuesto) y la caída.</p>`) +
      sec("Tarot", kv([["Arcano mayor", aB(s.arc)], ["Decanatos", decs.map(m => `<button class="cl" data-go="n:${m.id}">${esc(m.n)}</button> <span class="fnote">(${esc(m.dec[0])})</span>`).join("<br>")]])) +
      sec("El cuerpo", `<p>En la melotesia medieval, ${esc(s.n)} gobierna: ${esc(s.cuerpo.toLowerCase())}. Por eso los médicos evitaban operar una parte del cuerpo con la Luna en su signo.</p>`) +
      sec("Mito", `<p>${esc(s.mito)}</p>`) +
      `<div class="ds-acts">${A.signos[i - 1] ? `<button class="btn" data-go="z:s-${A.signos[i - 1].id}">← ${esc(A.signos[i - 1].n)}</button>` : ""}${A.signos[i + 1] ? `<button class="btn" data-go="z:s-${A.signos[i + 1].id}">${esc(A.signos[i + 1].n)} →</button>` : ""}<button class="btn pri" data-web="${esc(s.n)} signo zodiaco historia">Buscar en la web</button>${saveBtn("z", id, s.n)}</div>`;
  } else if (t === "p"){
    const p = A.planetas.find(x => x.id === k), sef = p.sef ? p.sef.toLowerCase() : null;
    $("#dsT").textContent = "Planeta";
    h = `<div class="ds-hero"><div class="ds-img zimg">${p.g}</div><div class="ds-t"><div class="ds-tag">${esc(p.nat)}</div><h2>${esc(p.n)}</h2><div class="sub">Periodo: ${esc(p.ciclo)}</div></div></div>` +
      sec("Claves", `<p>${esc(p.clave)}.</p><p style="margin-top:6px">${esc(p.desc)}</p>`) +
      sec("Dignidades", kv([["Domicilio", p.dom.map(zSB).join(" ")], ["Exaltación", zSB(p.exal)], ["Exilio", p.det.map(zSB).join(" ")], ["Caída", zSB(p.caida)]].filter(r => r[1] && r[1] !== "—"))) +
      sec("Correspondencias", kv([["Día", esc(p.dia)], ["Metal", esc(p.metal)], ["Sefirá", sef && IDX.f[sef] ? `<button class="cl" data-go="f:${sef}">${esc(p.sef)}</button>` : ""], ["Arcano", aB(p.arc)], ["Decanatos", D.men.cartas.filter(m => m.dec && m.dec[0] === p.n).map(m => `<button class="cl" data-go="n:${m.id}">${esc(m.n)}</button>`).join(" · ")]])) +
      (KAMEA[p.id] ? sec("Cuadrado mágico", `<p>Agrippa le asigna un cuadrado de ${KAMEA[p.id].length}×${KAMEA[p.id].length}. <button class="cl" data-sig="${p.id}">Trazar un sigilo sobre él →</button></p>`) : "") +
      `<div class="ds-acts"><button class="btn pri" data-web="${esc(p.n)} astrología historia">Buscar en la web</button>${saveBtn("z", id, p.n)}</div>`;
  } else {
    const c = A.casas.find(x => String(x.num) === k);
    $("#dsT").textContent = "Casa astrológica";
    h = `<div class="ds-hero"><div class="ds-img zimg">${roman(c.num)}</div><div class="ds-t"><div class="ds-tag">Casa ${esc(c.tipo)}</div><h2>Casa ${roman(c.num)} · ${esc(c.lat)}</h2></div></div>` +
      sec("Significado", `<p>${esc(c.sig)}</p>`) +
      sec("Tipo", `<p>${c.tipo === "Angular" ? "Las casas angulares (I, IV, VII y X) son las más fuertes: sus cúspides son los cuatro ángulos de la carta." : c.tipo === "Sucedente" ? "Las casas sucedentes siguen a las angulares y tienen una fuerza intermedia." : "Las casas cadentes preceden a los ángulos y se consideraban las más débiles."}</p>`) +
      `<div class="ds-acts">${c.num > 1 ? `<button class="btn" data-go="z:h-${c.num - 1}">← Casa ${roman(c.num - 1)}</button>` : ""}${c.num < 12 ? `<button class="btn" data-go="z:h-${c.num + 1}">Casa ${roman(c.num + 1)} →</button>` : ""}${saveBtn("z", id, "Casa " + roman(c.num))}</div>`;
  }
  B.innerHTML = h;
  bindDs(B);
}
const zName = id => { const [t, k] = [id.slice(0, 1), id.slice(2)]; return t === "s" ? D.astro.signos.find(x => x.id === k)?.n : t === "p" ? D.astro.planetas.find(x => x.id === k)?.n : "Casa " + roman(+k); };


/* ═══════════════ ÍNDICE / LANZADOR ═══════════════ */
const GRUPOS = [
  ["Explorar", ["figuras", "influyentes", "lugares", "conexiones", "comparar", "corrientes", "teorias"]],
  ["Saberes", ["simbolos", "arbol", "tarot", "astrologia", "cielo", "corresp"]],
  ["Textos y obras", ["biblioteca", "obras", "biblio"]],
  ["Experiencias", ["recorridos", "tirada", "sigilos", "natal", "prueba"]],
  ["Herramientas", ["web", "cuaderno", "acerca"]]
];
const DESC = {
  figuras:"Magos, filósofos y ocultistas con su semblanza, obras y vínculos", influyentes:"Políticos, científicos y artistas que practicaron estas ideas",
  lugares:"Santuarios, sedes de órdenes, residencias y enigmas en el mapa", conexiones:"El camino más corto entre dos figuras de la red",
  comparar:"Dos figuras frente a frente", corrientes:"Hermetismo, cábala, alquimia, teosofía, Thelema y más",
  teorias:"Hipótesis y leyendas con lo que dice la investigación", simbolos:"La sala de los signos esotéricos",
  arbol:"Las sefirot y los 22 senderos interactivos", tarot:"78 arcanos, mazos históricos, manuales e historia",
  astrologia:"Rueda zodiacal, signos, planetas, casas y aspectos", cielo:"El Sol y la Luna ahora mismo, con su fase y sus signos",
  corresp:"Planetas, metales, días, elementos y arcanos", biblioteca:"Textos clave y manuales de tarot y astrología",
  obras:"Cine, literatura, arte, música y mazos con enlaces para verlos", biblio:"Todas las referencias académicas y primarias",
  recorridos:"Viajes narrados por el mapa", tirada:"Baraja y destapa las cartas", sigilos:"Los métodos de Agrippa y de Spare",
  natal:"Lo que la tradición asociaba a una fecha", prueba:"Rondas de diez preguntas sobre el atlas",
  web:"Busca en Wikipedia y en archivos abiertos", cuaderno:"Tus fichas guardadas con notas", acerca:"Qué es Arcanum y cómo se usa"
};
const RAIL_MAIN = ["figuras", "lugares", "conexiones", "simbolos", "arbol", "tarot", "astrologia", "biblioteca", "obras", "recorridos", "cuaderno"];
let IDXQ = "", IDXSEL = 0;
function openIdx(){
  $("#idx").hidden = false; IDXQ = ""; IDXSEL = 0;
  renderIdx(); const i = $("#idxQ"); i.value = ""; setTimeout(() => i.focus(), 30);
}
function closeIdx(){ $("#idx").hidden = true; }
function renderIdx(){
  const q = norm(IDXQ.trim()), name = id => SECC.find(s => s && s[0] === id)?.[1] || id;
  const secs = GRUPOS.map(([g, ids]) => [g, ids.filter(id => !q || norm(name(id) + " " + (DESC[id] || "")).includes(q))]).filter(([, ids]) => ids.length);
  const views = [["mapa", "Mapa", "El atlas geográfico de lugares y nacimientos"], ["red", "Red", "El grafo de vínculos entre figuras"], ["crono", "Cronología", "La historia de lo oculto, siglo a siglo"]].filter(v => !q || norm(v[1] + " " + v[2]).includes(q));
  const items = q.length >= 2 ? findItems(IDXQ.trim()).slice(0, 12) : [];
  const card = (attr, icon, t, d) => `<button class="ix" ${attr}><span class="ix-i"><svg viewBox="0 0 24 24">${icon}</svg></span><span class="ix-t"><b>${esc(t)}</b><span>${esc(d)}</span></span></button>`;
  $("#idxB").innerHTML =
    (views.length ? `<div class="ix-g"><h3>Vistas</h3><div class="ix-grid">${views.map(v => card(`data-iv="${v[0]}"`, '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c3 3 3 13 0 16M12 4c-3 3-3 13 0 16"/>', v[1], v[2])).join("")}</div></div>` : "") +
    secs.map(([g, ids]) => `<div class="ix-g"><h3>${esc(g)}</h3><div class="ix-grid">${ids.map(id => card(`data-ip="${id}"`, ICON[id] || "", name(id), DESC[id] || "")).join("")}</div></div>`).join("") +
    (items.length ? `<div class="ix-g"><h3>En el atlas</h3><div class="ix-res">${items.map(o => `<button class="ix-r" data-ik="${o.k}" data-iid="${esc(o.id)}"><i>${esc(o.c)}</i><b>${esc(o.t)}</b><span>${esc(o.s || "")}</span></button>`).join("")}</div></div>` : "") +
    (q && !secs.length && !items.length && !views.length ? `<p class="hint">Nada coincide. Pulsa Intro para buscarlo en la web.</p>` : "");
  const all = $("#idxB").querySelectorAll("button"); IDXSEL = Math.min(IDXSEL, all.length - 1);
  all.forEach((b, i) => b.classList.toggle("sel", i === IDXSEL && !!q));
}
function idxGo(b){
  if (!b) return;
  closeIdx();
  if (b.dataset.iv){ closePanel(); setView(b.dataset.iv); return; }
  if (b.dataset.ip){ togglePanel(b.dataset.ip, true); return; }
  if (b.dataset.ik === "c") togglePanel("corrientes", true); else open(b.dataset.ik, b.dataset.iid, true);
}
function initIdx(){
  document.getElementById("app").insertAdjacentHTML("beforeend", `<section class="sala idx" id="idx" hidden aria-label="Índice de Arcanum">
    <div class="sala-h"><h2>Índice</h2><p>Todas las secciones del atlas. Escribe para filtrar o para buscar figuras, lugares, cartas y obras.<span class="solo-pc"> Atajo: Ctrl + K.</span></p>
      <div class="fld idx-f"><input id="idxQ" type="search" placeholder="¿Qué buscas?" autocomplete="off" aria-label="Buscar en el índice"></div>
      <button class="x" id="idxX" aria-label="Cerrar el índice">✕</button></div>
    <div class="idx-b" id="idxB"></div></section>`);
  $("#idxX").onclick = closeIdx;
  $("#idxQ").oninput = e => { IDXQ = e.target.value; IDXSEL = 0; renderIdx(); };
  $("#idxQ").onkeydown = e => {
    const all = $("#idxB").querySelectorAll("button");
    if (e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); IDXSEL = (IDXSEL + (e.key === "ArrowDown" ? 1 : -1) + all.length) % all.length; all.forEach((b, i) => b.classList.toggle("sel", i === IDXSEL)); all[IDXSEL]?.scrollIntoView({block:"nearest"}); }
    if (e.key === "Enter"){ e.preventDefault(); if (all.length && IDXQ.trim()) idxGo(all[IDXSEL]); else if (IDXQ.trim()){ closeIdx(); webSearch(IDXQ.trim()); } }
    if (e.key === "Escape"){ closeIdx(); }
  };
  $("#idxB").onclick = e => idxGo(e.target.closest("button"));
  document.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k"){ e.preventDefault(); $("#idx").hidden ? openIdx() : closeIdx(); } });
}

/* ═══════════════ HISTORIAL DE FICHAS ═══════════════ */
const NAV = {st:[], i:-1, moving:false};
function navPush(k, id){
  if (NAV.moving) return;
  const cur = NAV.st[NAV.i];
  if (cur && cur.k === k && cur.id === id) return;
  NAV.st = NAV.st.slice(0, NAV.i + 1); NAV.st.push({k, id}); if (NAV.st.length > 60) NAV.st.shift(); NAV.i = NAV.st.length - 1;
  navUI();
}
function navGo(d){
  const t = NAV.st[NAV.i + d]; if (!t) return;
  NAV.i += d; NAV.moving = true; try { open(t.k, t.id); } finally { NAV.moving = false; } navUI();
}
function navUI(){
  const b = $("#dsBack"), f = $("#dsFwd"); if (!f) return;
  if (b) b.disabled = NAV.i <= 0;   // al arrancar lo reemplaza el botón de js/movil.js
  f.disabled = NAV.i >= NAV.st.length - 1;
  const lab = t => t ? (KN[t.k] || "") : "";
  if (b) b.title = NAV.i > 0 ? "Volver: " + lab(NAV.st[NAV.i - 1]).toLowerCase() : "Sin fichas anteriores";
  f.title = NAV.i < NAV.st.length - 1 ? "Avanzar: " + lab(NAV.st[NAV.i + 1]).toLowerCase() : "Sin fichas siguientes";
}
function initNav(){
  const a = $("#dossier .ph-a") || $("#dsX").parentElement;
  a.insertAdjacentHTML("afterbegin", `<button class="x nv" id="dsBack" aria-label="Ficha anterior" disabled>‹</button><button class="x nv" id="dsFwd" aria-label="Ficha siguiente" disabled>›</button>`);
  $("#dsBack").onclick = () => navGo(-1); $("#dsFwd").onclick = () => navGo(1);
}

/* ═══════════════ EL CIELO DE HOY ═══════════════ */
const rad = d => d * Math.PI / 180, nrm = d => ((d % 360) + 360) % 360;
function cielo(date){
  const n = date.getTime() / 86400000 + 2440587.5 - 2451545.0;
  const g = rad(357.528 + 0.9856003 * n);
  const sol = nrm(280.460 + 0.9856474 * n + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g));
  const Lp = 218.316 + 13.176396 * n, Mp = rad(134.963 + 13.064993 * n), Dm = rad(297.850 + 12.190749 * n);
  const luna = nrm(Lp + 6.289 * Math.sin(Mp) + 1.274 * Math.sin(2 * Dm - Mp) + 0.658 * Math.sin(2 * Dm) + 0.214 * Math.sin(2 * Mp) - 0.186 * Math.sin(g) - 0.114 * Math.sin(rad(2 * (93.272 + 13.229350 * n))));
  const el = nrm(luna - sol);
  return {sol, luna, el, ilu:(1 - Math.cos(rad(el))) / 2};
}
const FASES = [[0, "Luna nueva"], [22.5, "Luna creciente"], [67.5, "Cuarto creciente"], [112.5, "Gibosa creciente"], [157.5, "Luna llena"], [202.5, "Gibosa menguante"], [247.5, "Cuarto menguante"], [292.5, "Luna menguante"], [337.5, "Luna nueva"]];
const fase = el => FASES.filter(f => el >= f[0]).pop()[1];
function nextPhase(from, target){
  let t = from.getTime(), prev = cielo(from).el;
  for (let h = 1; h < 24 * 31; h++){
    const d = new Date(t + h * 3600000), e = cielo(d).el;
    const crossed = target === 0 ? prev > 300 && e < 60 : prev < target && e >= target;
    if (crossed) return d; prev = e;
  }
  return null;
}
function moonSVG(el){
  const k = Math.cos(rad(el)), waxing = el < 180, R = 46, rx = Math.abs(k) * R;
  const lit = waxing ? 1 : -1;
  const d = `M50 4 A${R} ${R} 0 0 ${lit > 0 ? 1 : 0} 50 96 A${rx} ${R} 0 0 ${(k > 0) === (lit > 0) ? 0 : 1} 50 4Z`;
  return `<svg viewBox="0 0 100 100" class="moon" aria-hidden="true"><circle cx="50" cy="50" r="${R}" class="m-dark"/><path d="${d}" class="m-lit"/><circle cx="50" cy="50" r="${R}" class="m-rim"/></svg>`;
}
function signOf(lon){ const s = D.astro.signos[Math.floor(lon / 30)]; return {s, deg:Math.floor(lon % 30)}; }
function renderCielo(){
  const now = new Date(), c = cielo(now), S1 = signOf(c.sol), M1 = signOf(c.luna), dow = now.getDay(), pd = DIAS[dow];
  const nf = nextPhase(now, 180), nn = nextPhase(now, 0), fmt = d => d ? d.toLocaleDateString("es", {weekday:"long", day:"numeric", month:"long"}) : "—";
  const P = zP(pd), cuartos = D.men.cartas.filter(m => m.dec && (m.dec[1] === S1.s.n));
  const decSol = D.men.cartas.find(m => m.dec && m.dec[1] === S1.s.n && (m.num - 2) % 3 === Math.floor(S1.deg / 10));
  $("#panelB").innerHTML = `<p class="hint">Posiciones aproximadas calculadas en tu dispositivo para ${now.toLocaleString("es", {dateStyle:"long", timeStyle:"short"})}, en el zodiaco tropical. Precisión de alrededor de un grado: suficiente para el signo y la fase, no para un horóscopo.</p>
    <div class="sky">
      <div class="sky-m">${moonSVG(c.el)}<div><span class="lb">La Luna</span><h3>${esc(fase(c.el))}</h3><p>Iluminada al ${Math.round(c.ilu * 100)} %. Está en ${M1.deg}° de <button class="cl" data-go="z:s-${M1.s.id}">${M1.s.g} ${esc(M1.s.n)}</button>.</p></div></div>
      <dl class="zkv sky-k"><dt>Próxima luna llena</dt><dd>${esc(fmt(nf))}</dd><dt>Próxima luna nueva</dt><dd>${esc(fmt(nn))}</dd></dl>
    </div>
    <div class="cor"><span class="nat-sym">${svgSym(IDX.s.sol)}</span><div><h3>El Sol en ${esc(S1.s.n)}</h3>${`<dl>${[["Posición", `${S1.deg}° de <button class="cl" data-go="z:s-${S1.s.id}">${S1.s.g} ${esc(S1.s.n)}</button>`], ["Decanato", decSol ? `${esc(decSol.dec[0])} · <button class="cl" data-go="n:${decSol.id}">${esc(decSol.n)}</button>` : "—"], ["Elemento", esc(S1.s.el)], ["Arcano", aB(S1.s.arc)]].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`}</div></div>
    <div class="cor"><span class="nat-sym">${svgSym(IDX.s[zid(pd)])}</span><div><h3>Hoy es ${DIAN[dow]}, día de ${esc(pd)}</h3><dl>${[["Metal", esc(P.metal)], ["Sefirá", P.sef ? `<button class="cl" data-go="f:${P.sef.toLowerCase()}">${esc(P.sef)}</button>` : "—"], ["Arcano", aB(P.arc)], ["Planeta", `<button class="cl" data-go="z:p-${P.id}">${P.g} ${esc(P.n)}</button>`]].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></div></div>
    <div class="grp"><span>El Sol y la Luna en la rueda</span></div><div class="zwrap">${skyWheel(c)}</div>
    <p class="hint">La astrología no tiene respaldo científico; las fases de la Luna y la posición del Sol, en cambio, son astronomía. Fórmulas simplificadas del Astronomical Almanac.</p>`;
  $("#panelB").onclick = e => { const b = e.target.closest("[data-go]"); if (b){ const [k, id] = b.dataset.go.split(":"); open(k, id); } };
}
function skyWheel(c){
  const cx = 160, cy = 160, pt = (lon, r) => { const a = Math.PI + rad(lon); return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
  let h = zWheel().replace('<svg viewBox="0 0 320 320" class="zwheel" aria-label="Rueda del zodiaco">', "").replace(/<text x="160"[^]*<\/svg>$/, "");
  const [sx, sy] = pt(c.sol, 60), [mx, my] = pt(c.luna, 60);
  return `<svg viewBox="0 0 320 320" class="zwheel" aria-label="El Sol y la Luna en el zodiaco">${h}
    <line x1="${cx}" y1="${cy}" x2="${sx}" y2="${sy}" class="sky-l"/><line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" class="sky-l m"/>
    <circle cx="${sx}" cy="${sy}" r="9" class="sky-s"/><text x="${sx}" y="${sy}" class="sky-t">☉</text>
    <circle cx="${mx}" cy="${my}" r="9" class="sky-mo"/><text x="${mx}" y="${my}" class="sky-t">☽</text></svg>`;
}

/* ═══════════════ CORRESPONDENCIAS ═══════════════ */
const PLAN = [
  ["saturno","Saturno","Plomo","Sábado","Binah","Tzaphkiel","Negro"],
  ["jupiter","Júpiter","Estaño","Jueves","Chesed","Tzadkiel","Azul"],
  ["marte","Marte","Hierro","Martes","Geburah","Kamael","Rojo"],
  ["sol","Sol","Oro","Domingo","Tiphareth","Rafael","Amarillo"],
  ["venus","Venus","Cobre","Viernes","Netzach","Haniel","Verde"],
  ["mercurio","Mercurio","Mercurio","Miércoles","Hod","Miguel","Naranja"],
  ["luna","Luna","Plata","Lunes","Yesod","Gabriel","Violeta"]
];
const ELEM = [
  ["fuego","Fuego","Caliente y seco","Sur","Bastos","Miguel","Yod","Bilis amarilla · colérico"],
  ["agua","Agua","Frío y húmedo","Oeste","Copas","Gabriel","Heh","Flema · flemático"],
  ["aire","Aire","Caliente y húmedo","Este","Espadas","Rafael","Vav","Sangre · sanguíneo"],
  ["tierra","Tierra","Frío y seco","Norte","Oros","Uriel","Heh final","Bilis negra · melancólico"]
];
const ZOD = [["Aries","Fuego","Marte"],["Tauro","Tierra","Venus"],["Géminis","Aire","Mercurio"],["Cáncer","Agua","Luna"],["Leo","Fuego","Sol"],["Virgo","Tierra","Mercurio"],["Libra","Aire","Venus"],["Escorpio","Agua","Marte"],["Sagitario","Fuego","Júpiter"],["Capricornio","Tierra","Saturno"],["Acuario","Aire","Saturno"],["Piscis","Agua","Júpiter"]];
function renderCorresp(){
  const arc = n => D.tar.find(a => a.atr.split(" · ").includes(n));
  const arcB = a => a ? `<button class="cl" data-go="a:${a.id}">${esc(a.r.split(" ")[0])} · ${esc(a.n)}</button>` : "—";
  const symB = id => IDX.s[id] ? `<button class="csym" data-go="s:${id}" aria-label="${esc(IDX.s[id].n)}">${svgSym(IDX.s[id])}</button>` : "";
  const kv = rows => `<dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>`;
  $("#panelB").innerHTML = `<p class="hint">Las correspondencias clásicas entre planetas, metales, días, sefirot, elementos y arcanos, según Agrippa y la Golden Dawn. Toca un símbolo o un arcano para abrir su ficha.</p>
    <div class="grp"><span>Los siete planetas</span></div>` +
    PLAN.map(([id, n, met, dia, sef, ang, col]) => `<div class="cor">${symB(id)}<div><h3>${n}</h3>${kv([["Metal", met], ["Día", dia], ["Sefirá", `<button class="cl" data-go="f:${sef.toLowerCase()}">${sef}</button>`], ["Arcángel", ang], ["Color", col], ["Arcano", arcB(arc(n))]])}</div></div>`).join("") +
    `<div class="grp"><span>Los cuatro elementos</span></div>` +
    ELEM.map(([id, n, q, pto, palo, ang, tetra, hum]) => `<div class="cor">${symB(id)}<div><h3>${n}</h3>${kv([["Cualidad", q], ["Punto", pto], ["Palo", palo], ["Arcángel", ang], ["Tetragrámaton", tetra], ["Humor", hum], ["Arcano", arcB(arc(n))]])}</div></div>`).join("") +
    `<div class="grp"><span>El zodiaco</span></div><table class="ztab"><thead><tr><th>Signo</th><th>Elemento</th><th>Regente</th><th>Arcano</th></tr></thead><tbody>` +
    ZOD.map(([n, el, reg]) => `<tr><td>${n}</td><td>${el}</td><td>${reg}</td><td>${arcB(arc(n))}</td></tr>`).join("") + `</tbody></table>
    <p class="hint">Regencias tradicionales, anteriores al descubrimiento de Urano, Neptuno y Plutón.</p>
    <div class="grp"><span>Fuentes</span></div><ul class="refs pad">${D.fu.tema.corresp.map(refHTML).join("")}</ul>`;
  $("#panelB").onclick = e => { const b = e.target.closest("[data-go]"); if (b){ const [k, id] = b.dataset.go.split(":"); open(k, id); } };
}

function dsWeb(key, B){
  const [lang, ...rest] = key.split(":"), title = rest.join(":");
  $("#dsT").textContent = "Wikipedia · " + lang;
  const url = `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;
  B.innerHTML = `<div class="ds-hero"><div class="ds-img" id="dsImg">W</div><div class="ds-t"><div class="ds-tag" style="--tc:var(--cy)">Resultado web</div><h2>${esc(title)}</h2></div></div>` +
    sec("Resumen · en vivo", `<div class="ds-live" id="dsLive"><span class="spin"></span> Consultando…</div>`) +
    `<div class="ds-acts"><a class="btn pri" href="${esc(url)}" target="_blank" rel="noopener">Abrir artículo ↗</a><button class="btn" data-web="${esc(title)}">Buscar más fuentes</button>${saveBtn("w", key, title, url)}</div>`;
  bindDs(B);
  wikiInto(title, "#dsLive", "#dsImg", null, lang);
}

/* ═══════════════ WIKIPEDIA ═══════════════ */
const WCACHE = new Map();
async function wikiSummary(title, lang = "es"){
  const key = lang + ":" + title;
  if (WCACHE.has(key)) return WCACHE.get(key);
  const pr = (async () => {
    const u = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, "_"))}?redirect=true`;
    let r = await fetch(u);
    if (r.status === 404){
      const s = await (await fetch(`https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(title)}&srlimit=1&format=json&origin=*`)).json();
      const t = s?.query?.search?.[0]?.title; if (!t) return null;
      r = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(t.replace(/ /g, "_"))}`);
    }
    if (!r.ok) return null;
    return r.json();
  })().catch(() => null);
  WCACHE.set(key, pr);
  return pr;
}
async function wikiInto(title, sel, imgSel, pid, lang = "es"){
  const box = $(sel); if (!box) return;
  const target = S.sel;
  const j = await wikiSummary(title, lang);
  if (S.sel !== target || !$(sel)) return;
  if (!j || !j.extract){ box.innerHTML = `Sin resumen disponible. <a href="https://${lang}.wikipedia.org/w/index.php?search=${encodeURIComponent(title)}" target="_blank" rel="noopener">Buscar en Wikipedia ↗</a>`; return; }
  box.innerHTML = `${esc(j.extract)}<a class="src" href="${esc(j.content_urls?.desktop?.page || "#")}" target="_blank" rel="noopener">Wikipedia · ${esc(j.title)} ↗</a>`;
  const img = j.thumbnail?.source;
  if (img && $(imgSel)){ $(imgSel).style.backgroundImage = `url("${img}")`; $(imgSel).textContent = ""; if (pid && !THUMB[pid]) THUMB[pid] = img; }
}
async function loadThumbs(){
  const titles = D.per.map(p => p.wiki);
  for (let i = 0; i < titles.length; i += 45){
    const chunk = titles.slice(i, i + 45);
    try{
      const u = `https://es.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(chunk.join("|"))}&prop=pageimages&piprop=thumbnail&pithumbsize=160&redirects=1&format=json&origin=*`;
      const j = await (await fetch(u)).json();
      const map = {};
      (j.query.normalized || []).forEach(n => map[n.to] = n.from);
      (j.query.redirects || []).forEach(n => map[n.to] = map[n.from] || n.from);
      Object.values(j.query.pages || {}).forEach(pg => {
        if (!pg.thumbnail) return;
        const orig = map[pg.title] || pg.title;
        D.per.filter(p => p.wiki === orig || p.wiki === pg.title).forEach(p => {
          THUMB[p.id] = pg.thumbnail.source;
          const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => { IMG[p.id] = im; dirty = true; }; im.src = pg.thumbnail.source;
        });
      });
    }catch(e){ console.warn("miniaturas", e); }
  }
  if (S.panel === "figuras") RENDER.figuras();
  if (S.panel === "influyentes") RENDER.influyentes();
  if ($("#cmpV")?.hidden === false) renderCmp();
}

/* ═══════════════ BÚSQUEDA WEB EN TIEMPO REAL ═══════════════ */
const SRC = {
  wes:{n:"Wikipedia ES", on:true},
  wen:{n:"Wikipedia EN", on:true},
  wd:{n:"Wikidata", on:false},
  ia:{n:"Internet Archive", on:true},
  ol:{n:"Open Library", on:true},
  cr:{n:"Artículos académicos", on:true},
  news:{n:"Noticias (GDELT)", on:false}
};
let WQ = "", WRES = {}, WSEQ = 0;
const stripSnip = h => esc(String(h || "").replace(/<span class="searchmatch">/g, "\u0001").replace(/<\/span>/g, "\u0002").replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/&#039;/g, "'")).replace(/\u0001/g, "<em>").replace(/\u0002/g, "</em>");
const J = async u => { let r; try { r = await fetch(u); } catch(e){ throw new Error("el servicio no responde o está saturado; reintenta en unos segundos"); } if (!r.ok) throw new Error(r.status === 429 ? "límite de consultas, prueba en un minuto" : "HTTP " + r.status); return r.json(); };
const FETCH = {
  async wes(q){ return wikiSearch("es", q); },
  async wen(q){ return wikiSearch("en", q); },
  async wd(q){
    const j = await J(`https://www.wikidata.org/w/api.php?action=wbsearchentities&search=${encodeURIComponent(q)}&language=es&uselang=es&limit=8&format=json&origin=*`);
    return (j.search || []).map(s => ({t:s.label, d:esc(s.description || ""), u:s.concepturi, m:s.id}));
  },
  async ia(q){
    const j = await J(`https://archive.org/advancedsearch.php?q=${encodeURIComponent("(" + q + ") AND mediatype:(texts)")}&fl[]=identifier&fl[]=title&fl[]=year&fl[]=creator&rows=8&output=json`);
    return (j.response?.docs || []).map(d => ({t:Array.isArray(d.title) ? d.title[0] : d.title, d:esc([].concat(d.creator || []).slice(0, 2).join(", ")), u:"https://archive.org/details/" + d.identifier, m:d.year || ""}));
  },
  async ol(q){
    const j = await J(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=8&fields=key,title,author_name,first_publish_year`);
    return (j.docs || []).map(d => ({t:d.title, d:esc((d.author_name || []).slice(0, 2).join(", ")), u:"https://openlibrary.org" + d.key, m:d.first_publish_year || ""}));
  },
  async cr(q){
    const j = await J(`https://api.crossref.org/works?query=${encodeURIComponent(q)}&rows=8&select=title,author,issued,DOI,container-title`);
    return (j.message?.items || []).filter(w => w.title?.[0]).map(w => ({t:w.title[0], d:esc([(w.author || []).slice(0, 2).map(a => [a.given, a.family].filter(Boolean).join(" ")).join(", "), w["container-title"]?.[0]].filter(Boolean).join(" · ")), u:"https://doi.org/" + w.DOI, m:w.issued?.["date-parts"]?.[0]?.[0] || ""}));
  },
  async news(q){
    const j = await J(`https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent('"' + q + '"')}&mode=artlist&maxrecords=10&format=json&sort=datedesc`);
    return (j.articles || []).map(a => ({t:a.title, d:esc(a.domain), u:a.url, m:a.seendate ? a.seendate.slice(0, 4) + "-" + a.seendate.slice(4, 6) + "-" + a.seendate.slice(6, 8) : ""}));
  }
};
async function wikiSearch(lang, q){
  const j = await J(`https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=8&format=json&origin=*`);
  return (j.query?.search || []).map(s => ({t:s.title, d:stripSnip(s.snippet), u:`https://${lang}.wikipedia.org/wiki/${encodeURIComponent(s.title.replace(/ /g, "_"))}`, wiki:lang + ":" + s.title}));
}
function webSearch(q){
  WQ = q; WRES = {};
  if (S.panel !== "web") togglePanel("web", true); else renderWeb();
  runWeb();
}
async function runWeb(){
  const q = WQ.trim(); if (!q) return;
  const seq = ++WSEQ;
  Object.entries(SRC).filter(([, s]) => s.on).forEach(([k]) => {
    WRES[k] = {loading:true};
    FETCH[k](q).then(r => { if (seq === WSEQ){ WRES[k] = {r}; renderWebRes(); } })
      .catch(e => { if (seq === WSEQ){ WRES[k] = {e:e.message || "error de red"}; renderWebRes(); } });
  });
  renderWebRes();
}
function renderWeb(){
  $("#panelB").innerHTML = `<div class="fld"><input id="wq" type="search" placeholder="Ej.: Crowley, alquimia, Golden Dawn…" value="${esc(WQ)}"></div>
    <div class="chips" id="wsrc">${Object.entries(SRC).map(([k, s]) => `<button class="${s.on ? "on" : ""}" data-s="${k}">${esc(s.n)}</button>`).join("")}</div>
    <p class="hint">Consulta en vivo fuentes abiertas. Los resultados de Wikipedia se abren dentro de Arcanum; el resto en una pestaña nueva.</p>
    <div id="wres" class="wres"></div>`;
  const inp = $("#wq");
  inp.onkeydown = e => { if (e.key === "Enter"){ WQ = inp.value; runWeb(); } };
  $("#wsrc").onclick = e => { const b = e.target.closest("button"); if (!b) return; SRC[b.dataset.s].on = !SRC[b.dataset.s].on; b.classList.toggle("on"); if (WQ) runWeb(); };
  $("#wres").onclick = e => { const a = e.target.closest("[data-wiki]"); if (a){ e.preventDefault(); open("w", a.dataset.wiki); } };
  if (!WQ) setTimeout(() => inp.focus(), 50);
  renderWebRes();
}
function renderWebRes(){
  const box = $("#wres"); if (!box) return;
  if (!WQ){ box.innerHTML = `<div class="grp"><span>Sugerencias</span></div><div class="chips">${["Hermetismo","Tabla de Esmeralda","Golden Dawn","Thelema","Nag Hammadi","Sefirot","Grimorio","Tarot de Marsella","Rosacruz","Teosofía"].map(s => `<button data-sug="${s}">${s}</button>`).join("")}</div>`;
    box.querySelectorAll("[data-sug]").forEach(b => b.onclick = () => webSearch(b.dataset.sug)); return; }
  box.innerHTML = Object.entries(SRC).filter(([k, s]) => s.on && WRES[k]).map(([k, s]) => {
    const R = WRES[k];
    const head = `<div class="wsrc">${esc(s.n)}<span>${R.loading ? '<span class="spin"></span>' : R.e ? "" : (R.r.length + " Resultados")}</span></div>`;
    if (R.loading) return head;
    if (R.e) return head + `<p class="hint err">No disponible: ${esc(R.e)}</p>`;
    if (!R.r.length) return head + `<p class="hint">Sin resultados.</p>`;
    return head + R.r.map(x => `<a class="wr" href="${esc(x.u)}" target="_blank" rel="noopener"${x.wiki ? ` data-wiki="${esc(x.wiki)}"` : ""}><b>${esc(x.t)}</b>${x.d ? `<span>${x.d}</span>` : ""}${x.m ? `<small>${esc(x.m)}</small>` : ""}</a>`).join("");
  }).join("");
}

/* ═══════════════ CUADERNO ═══════════════ */
const inNb = (k, id) => S.nb.some(n => n.k === k && n.id === id);
function nbSave(){ localStorage.setItem("arcanum.nb", JSON.stringify(S.nb)); nbBadge(); }
function nbBadge(){ const b = $("#nbBadge"); if (!b) return; b.textContent = S.nb.length; b.hidden = !S.nb.length; }
function nbToggle(o){
  const i = S.nb.findIndex(n => n.k === o.k && n.id === o.id);
  if (i >= 0) S.nb.splice(i, 1); else S.nb.unshift({...o, note:"", ts:Date.now()});
  nbSave(); if (S.panel === "cuaderno") renderNb();
}
const KN = {p:"Figura", l:"Lugar", s:"Símbolo", t:"Teoría", c:"Corriente", w:"Web", a:"Arcano", x:"Texto", f:"Sefirá", r:"Conexión", m:"Comparación", o:"Obra", n:"Arcano menor", z:"Astrología"};
function renderNb(){
  const B = $("#panelB");
  B.innerHTML = `<p class="hint">Guarda figuras, lugares, símbolos, teorías, arcanos, textos y resultados web, y añade tus notas. Se conserva en este navegador.</p>
    <div class="chips"><button id="nbExp">Exportar markdown</button>${S.nb.length ? '<button id="nbClr">Vaciar</button>' : ""}</div>` +
    (S.nb.length ? S.nb.map((n, i) => `<div class="nb"><div class="h"><i>${KN[n.k]}</i><b data-i="${i}">${esc(n.t)}</b><button class="x" data-del="${i}" aria-label="Quitar">✕</button></div><textarea data-note="${i}" placeholder="Notas…">${esc(n.note)}</textarea></div>`).join("")
      : `<p class="hint" style="padding-top:20px">El cuaderno está vacío. Usa «Guardar en cuaderno» en cualquier ficha.</p>`);
  B.onclick = e => {
    const t = e.target;
    if (t.dataset.i){ const n = S.nb[+t.dataset.i]; if (n.k === "c") togglePanel("corrientes", true); else if (n.k === "m"){ const [a, b] = n.id.split("|"); openCmp(a, b); } else if (n.k === "r"){ const ids = n.id.split(">"); S.ra = ids[0]; S.rb = ids.at(-1); togglePanel("conexiones", true); } else open(n.k, n.id, true); }
    if (t.dataset.del){ S.nb.splice(+t.dataset.del, 1); nbSave(); renderNb(); }
    if (t.id === "nbExp") exportNb();
    if (t.id === "nbClr" && confirm("¿Vaciar el cuaderno? Se borrarán todas las notas.")){ S.nb = []; nbSave(); renderNb(); }
  };
  B.oninput = e => { const i = e.target.dataset.note; if (i != null){ S.nb[+i].note = e.target.value; nbSave(); } };
}
function exportNb(){
  const base = location.origin + location.pathname;
  const md = `# Cuaderno Arcanum\n\n_Exportado el ${new Date().toLocaleString("es")}_\n\n` + S.nb.map(n => {
    const url = n.k === "w" ? n.u : n.k === "r" ? base : n.k === "m" ? `${base}#c=${n.id.replace("|", ",")}` : `${base}#${n.k}=${n.id}`;
    const fs = refsFor(n.k, n.id).map(k => "- " + citeTxt(D.fu.refs[k])).join("\n");
    return `## ${n.t}\n\n*${KN[n.k]}* · [enlace](${url})\n\n${n.note || ""}\n${fs ? "\n**Fuentes**\n\n" + fs + "\n" : ""}`;
  }).join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([md], {type:"text/markdown"}));
  a.download = "cuaderno-arcanum.md"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ═══════════════ SALA DE SÍMBOLOS ═══════════════ */
let salaF = null;
function openSala(){
  $("#sala").hidden = false;
  const cs = [...new Set(D.sim.flatMap(s => s.corr))];
  $("#salaF").innerHTML = `<button class="${!salaF ? "on" : ""}" data-c="">Todos</button>` + cs.map(c => corrChip(c, salaF === c)).join("");
  $("#salaG").innerHTML = D.sim.filter(s => !salaF || s.corr.includes(salaF)).map(s => `<button class="sym" data-id="${s.id}">${svgSym(s)}<b>${esc(s.n)}</b><span class="sx">${esc(s.sig.split(/(?<=[.:])\s/)[0])}</span><span class="sf2">${esc((D.fu.sim[s.id]?.f || []).map(k => D.fu.refs[k].a.split(/[,;(]/)[0] + " " + D.fu.refs[k].y).join(" · "))}</span></button>`).join("");
}
function closeSala(){ $("#sala").hidden = true; }

/* ═══════════════ CRONOLOGÍA ═══════════════ */
function renderCrono(){
  const eras = [[-9999, "Antigüedad"], [500, "Edad media"], [1400, "Renacimiento"], [1650, "Siglos XVII – XVIII"], [1800, "Siglo XIX"], [1900, "Siglos XX – XXI"]];
  let ei = -1, h = "";
  for (const e of D.cro){
    while (ei + 1 < eras.length && e[0] >= eras[ei + 1][0]){ ei++; h += `<div class="era-h">${eras[ei][1]}</div>`; }
    const ps = e[2].map(id => IDX.p[id]).filter(Boolean), l = e[3] && IDX.l[e[3]];
    h += `<div class="ev"><div class="yr${e[0] < 0 ? " bc" : ""}">${e[0] < 0 ? -e[0] + "<small style='font-size:12px'> a.C.</small>" : e[0]}</div><div class="bd"><p>${esc(e[1])}</p>
      ${ps.length || l ? `<div class="chips">${ps.map(p => `<button data-go="p:${p.id}"><i style="background:${IDX.c[p.corr[0]].c}"></i>${esc(p.n)}</button>`).join("")}${l ? `<button data-go="l:${l.id}"><i style="background:${D.lug.cats[l.cat].c};border-radius:0;transform:rotate(45deg)"></i>${esc(l.n)}</button>` : ""}</div>` : ""}</div></div>`;
  }
  h += `<div class="era-h">Fuentes</div><div class="crf"><p class="fnote">Cada hito remite a las fichas de sus figuras y lugares, donde están sus fuentes específicas. Obras de referencia generales:</p><ul class="refs">${D.fu.tema.cronologia.map(refHTML).join("")}</ul></div>`;
  $("#cronoIn").innerHTML = h;
}

/* ═══════════════ BÚSQUEDA GLOBAL ═══════════════ */
let gsel = 0, gitems = [];
function findItems(q){
  const n = norm(q), out = [];
  D.per.forEach(p => { if (norm(p.n + " " + (p.wiki || "")).includes(n)) out.push({k:"p", id:p.id, t:p.n, c:"Figura", s:p.a}); });
  D.lug.l.forEach(l => { if (norm(l.n + " " + l.pais).includes(n)) out.push({k:"l", id:l.id, t:l.n, c:"Lugar", s:l.pais}); });
  D.sim.forEach(s => { if (norm(s.n).includes(n)) out.push({k:"s", id:s.id, t:s.n, c:"Símbolo", s:""}); });
  D.teo.t.forEach(t => { if (norm(t.n).includes(n)) out.push({k:"t", id:t.id, t:t.n, c:"Teoría", s:""}); });
  D.cor.forEach(c => { if (norm(c.n).includes(n)) out.push({k:"c", id:c.id, t:c.n, c:"Corriente", s:c.era}); });
  D.sef.forEach(f => { if (norm(f.k + " " + f.n + " " + f.esf).includes(n)) out.push({k:"f", id:f.id, t:f.k + " · " + f.n, c:"Sefirá", s:f.esf}); });
  D.tar.forEach(a => { if (norm(a.n + " " + a.letra + " " + a.atr).includes(n)) out.push({k:"a", id:a.id, t:a.n, c:"Arcano", s:a.r}); });
  D.men.cartas.forEach(m => { if (norm(m.n + " " + m.gd + " " + m.en).includes(n)) out.push({k:"n", id:m.id, t:m.n, c:"Arcano menor", s:m.atr}); });
  D.astro.signos.forEach(z => { if (norm(z.n).includes(n)) out.push({k:"z", id:"s-" + z.id, t:z.g + " " + z.n, c:"Signo", s:z.fechas}); });
  D.astro.planetas.forEach(z => { if (norm(z.n).includes(n)) out.push({k:"z", id:"p-" + z.id, t:z.g + " " + z.n, c:"Planeta", s:z.clave}); });
  D.tex.forEach(x => { if (norm(x.n + " " + x.au).includes(n)) out.push({k:"x", id:x.id, t:x.n, c:"Texto", s:x.f}); });
  D.obr.forEach(o => { if (norm(o.n + " " + (o.ori || "") + " " + o.au).includes(n)) out.push({k:"o", id:o.id, t:o.n, c:OT[o.t].n, s:o.y + " · " + o.au}); });
  if (out.length < 6) D.per.forEach(p => { if (!out.some(o => o.id === p.id) && norm(p.res + " " + p.cree.join(" ") + " " + p.obras.join(" ")).includes(n)) out.push({k:"p", id:p.id, t:p.n, c:"Mención", s:p.a}); });
  return out;
}
function gsearch(q){
  const box = $("#gres"); q = q.trim();
  if (!q){ box.hidden = true; return; }
  const out = findItems(q);
  gitems = out.slice(0, 10); gitems.push({k:"web", t:q});
  gsel = 0;
  box.innerHTML = gitems.map((o, i) => o.k === "web"
    ? `<button data-i="${i}" class="${i === gsel ? "sel" : ""}"><i class="web">Web</i><b>Buscar «${esc(o.t)}» en la web en tiempo real →</b></button>`
    : `<button data-i="${i}" class="${i === gsel ? "sel" : ""}"><i>${o.c}</i><b>${esc(o.t)}</b><span style="color:var(--txt-faint);font-size:12px">${esc(o.s)}</span></button>`).join("");
  box.hidden = false;
}
function gpick(i){
  const o = gitems[i]; if (!o) return;
  $("#gres").hidden = true; $("#gq").blur();
  if (o.k === "web") webSearch(o.t);
  else if (o.k === "c") togglePanel("corrientes", true);
  else open(o.k, o.id, true);
}

/* ═══════════════ CONTROLES ═══════════════ */
function bindUI(){
  $("#views").onclick = e => { const b = e.target.closest("button"); if (b) setView(b.dataset.v); };
  $("#panelX").onclick = closePanel;
  initVoz(); initTour(); initIdx(); initNav();
  $("#dsX").onclick = closeDs;
  $("#salaX").onclick = closeSala;
  if ($("#cmpV")){
    $("#cmpX").onclick = closeCmp;
    $("#cmpB").onclick = e => {
      const b = e.target.closest("[data-go],[data-fly2],[data-ruta],[data-web],[data-voz],#cmpNb"); if (!b) return;
      const A = IDX.p[S.ca], B = IDX.p[S.cb];
      if (b.dataset.voz){ vozRead("cmp", A.n + " y " + B.n); return; }
      if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); }
      if (b.dataset.fly2){ closeCmp(); setView("mapa"); const d = km(A.lg, B.lg); flyTo((A.lg.lon + B.lg.lon) / 2, (A.lg.lat + B.lg.lat) / 2, d < 400 ? 9 : d < 1500 ? 5 : d < 5000 ? 2.6 : 1.3); S.sel = {k:"p", id:A.id}; dirty = true; }
      if (b.dataset.ruta){ S.ra = A.id; S.rb = B.id; closeCmp(); togglePanel("conexiones", true); }
      if (b.dataset.web){ closeCmp(); webSearch(b.dataset.web); }
      if (b.id === "cmpNb"){ nbToggle({k:"m", id:A.id + "|" + B.id, t:A.n + " ↔ " + B.n}); b.textContent = inNb("m", A.id + "|" + B.id) ? "✓ En el cuaderno" : "Guardar en cuaderno"; }
    };
  }
  if ($("#arbolV")){
  $("#arbolX").onclick = closeArbol;
  $("#arbolF").onclick = e => { const b = e.target.closest("button"); if (!b) return; arbolMode = b.dataset.m; openArbol(); };
  const AS = $("#arbolS");
  AS.onclick = e => { const g = e.target.closest("[data-f],[data-a]"); if (!g) return; g.dataset.f ? open("f", g.dataset.f) : open("a", g.dataset.a); };
  AS.onkeydown = e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); AS.onclick(e); } };
  AS.onmouseover = AS.onfocusin = e => arbolInfo(e.target.closest("[data-f],[data-a]"));
  AS.onmouseleave = () => arbolInfo(null);
  }
  $("#salaG").onclick = e => { const b = e.target.closest(".sym"); if (b) open("s", b.dataset.id); };
  $("#salaF").onclick = e => { const b = e.target.closest("button"); if (!b) return; salaF = b.dataset.c || null; openSala(); };
  $("#crono").onclick = e => { const b = e.target.closest("[data-go]"); if (b){ const [k, id] = b.dataset.go.split(":"); open(k, id, k === "l"); } };
  const gq = $("#gq");
  gq.oninput = () => gsearch(gq.value);
  gq.onfocus = () => gq.value && gsearch(gq.value);
  gq.onkeydown = e => {
    const bs = $("#gres").querySelectorAll("button");
    if (e.key === "ArrowDown" || e.key === "ArrowUp"){ e.preventDefault(); gsel = (gsel + (e.key === "ArrowDown" ? 1 : -1) + bs.length) % bs.length; bs.forEach((b, i) => b.classList.toggle("sel", i === gsel)); }
    if (e.key === "Enter"){ e.preventDefault(); gpick(gsel); }
    if (e.key === "Escape"){ $("#gres").hidden = true; gq.blur(); }
  };
  $("#gres").onmousedown = e => { const b = e.target.closest("button"); if (b){ e.preventDefault(); gpick(+b.dataset.i); } };
  gq.onblur = () => setTimeout(() => $("#gres").hidden = true, 150);
  document.addEventListener("keydown", e => {
    if (e.target.matches?.("input,textarea,select")) return;
    if (S.panel === "prueba" && !QZ.done && QZ.q.length){
      if (/^[1-4]$/.test(e.key)){ if (QZ.ans == null){ qAnswer(+e.key - 1); renderPrueba(); } return; }
      if (e.key === "Enter" && QZ.ans != null){ $("#panelB [data-qx]")?.click(); return; }
    }
    if (e.key === "/"){ e.preventDefault(); gq.focus(); }
    if (e.key === "1") setView("mapa");
    if (e.key === "2") setView("red");
    if (e.key === "3") setView("crono");
    if ((e.key === "l" || e.key === "L") && !e.ctrlKey && !e.metaKey && canVoz){ if (!$("#dossier").hidden) vozRead("ds", $("#dsB h2")?.textContent || "Ficha"); else if ($("#cmpV")?.hidden === false) $("#cmpB [data-voz]")?.click(); }
    if ((e.key === "ArrowLeft" || e.key === "ArrowRight") && S.sel?.k === "a" && !$("#dossier").hidden){ const i = D.tar.findIndex(a => a.id === S.sel.id) + (e.key === "ArrowRight" ? 1 : -1); if (D.tar[i]) open("a", D.tar[i].id); }
    if (e.key === "Escape" && !$("#idx").hidden){ closeIdx(); return; }
    if (e.key === "Escape"){ if (!$("#dossier").hidden && ($("#arbolV")?.hidden === false || $("#cmpV")?.hidden === false)) closeDs(); else if ($("#cmpV")?.hidden === false) closeCmp(); else if ($("#arbolV")?.hidden === false) closeArbol(); else if (!$("#sala").hidden) closeSala(); else if (!$("#dossier").hidden) closeDs(); else if (S.panel) closePanel(); else if (TOUR.r) tourStop(); }
  });
  window.addEventListener("hashchange", fromHash);
  $("#legend").oninput = e => {
    if (e.target.id !== "yrR") return;
    S.year = +e.target.value; $("#yrV").textContent = yr(S.year);
    $("#stInfo").textContent = yearInfo(); dirty = true;
  };
  $("#legend").onclick = e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.a === "time"){ S.timeAxis = !S.timeAxis; reheat(1); }
    if (b.dataset.a === "ruta"){ S.route = null; if (S.panel === "conexiones") renderRuta(); }
    if (b.dataset.a === "year"){ S.year = S.year == null ? 1600 : null; S.births = true; }
    if (b.dataset.a === "all"){ S.gcorr.clear(); reheat(.8); }
    if (b.dataset.t){ const t = b.dataset.t; S.gtypes.has(t) ? S.gtypes.delete(t) : S.gtypes.add(t); reheat(.4); }
    legend(); dirty = true;
  };
}
function fromHash(){
  const tm = location.hash.match(/^#tour=([\w-]+)$/);
  if (tm && D.rec.some(r => r.id === tm[1])){ startTour(tm[1]); return; }
  const c = location.hash.match(/^#c=([\w-]+),([\w-]+)$/);
  if (c && IDX.p[c[1]] && IDX.p[c[2]]){ openCmp(c[1], c[2]); return; }
  const m = location.hash.match(/^#([plstaxfonz])=(.+)$/);
  const ok = m && (m[1] === "z" ? !!zName(decodeURIComponent(m[2])) && /^(s|p|h)-/.test(m[2]) : IDX[m[1]]?.[decodeURIComponent(m[2])]);
  if (ok) open(m[1], decodeURIComponent(m[2]), true);
}

if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
boot().then(() => requestAnimationFrame(loop));

/* ════════════════ js/extra.js ════════════════ */
/* ARCANUM · ampliaciones: astronomía, adivinación, glosario, linajes, interfaz y accesibilidad.
   Se carga después de app.js y amplía sus secciones, su índice y algunas funciones. */
"use strict";
/* ═══════════════ ASTRONOMÍA: PLANETAS, ASCENDENTE, ORTO Y OCASO ═══════════════ */
const R2D = 180 / Math.PI, D2R = Math.PI / 180, N360 = d => ((d % 360) + 360) % 360;
// Elementos keplerianos aproximados (JPL, Standish, válidos 1800–2050): a, e, I, L, ϖ, Ω y sus tasas por siglo
const KEPL = {
  mercurio:[0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593, 0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081],
  venus:[0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255, 0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418],
  tierra:[1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0, 0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0],
  marte:[1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891, 0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343],
  jupiter:[5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, -0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106],
  saturno:[9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, -0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794],
  urano:[19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503, -0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589],
  neptuno:[30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574, 0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664],
  pluton:[39.48211675, 0.24882730, 17.14001206, 238.92903833, 224.06891629, 110.30393684, -0.00031596, 0.00005170, 0.00004818, 145.20780515, -0.04062942, -0.01183482]
};
const jdOf = date => date.getTime() / 86400000 + 2440587.5;
function helio(k, T){
  const E0 = KEPL[k], el = i => E0[i] + E0[i + 6] * T;
  const a = el(0), e = el(1), I = el(2) * D2R, L = el(3), w = el(4), O = el(5);
  const M = N360(L - w) * D2R, om = (w - O) * D2R, Om = O * D2R;
  let E = M + e * Math.sin(M);
  for (let i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  const xp = a * (Math.cos(E) - e), yp = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const co = Math.cos(om), so = Math.sin(om), cO = Math.cos(Om), sO = Math.sin(Om), cI = Math.cos(I), sI = Math.sin(I);
  return [(co * cO - so * sO * cI) * xp + (-so * cO - co * sO * cI) * yp,
          (co * sO + so * cO * cI) * xp + (-so * sO + co * cO * cI) * yp,
          (so * sI) * xp + (co * sI) * yp];
}
// longitud eclíptica geocéntrica, equinoccio de la fecha (precesión lineal)
function geoLon(k, date){
  const T = (jdOf(date) - 2451545) / 36525, prec = 1.3970 * T;
  if (k === "sol"){ const t = helio("tierra", T); return N360(Math.atan2(-t[1], -t[0]) * R2D + prec); }
  if (k === "luna") return cielo(date).luna;
  const p = helio(k, T), t = helio("tierra", T);
  return N360(Math.atan2(p[1] - t[1], p[0] - t[0]) * R2D + prec);
}
const ORDEN_P = ["sol", "luna", "mercurio", "venus", "marte", "jupiter", "saturno", "urano", "neptuno", "pluton"];
function planetas(date){
  const o = {}; ORDEN_P.forEach(k => { o[k] = geoLon(k, date); });
  const later = new Date(date.getTime() + 86400000);
  o.retro = ORDEN_P.filter(k => k !== "sol" && k !== "luna" && N360(geoLon(k, later) - o[k] + 180) - 180 < 0);
  return o;
}
function angulos(date, lat, lon){
  const d = jdOf(date) - 2451545, T = d / 36525;
  const th = N360(280.46061837 + 360.98564736629 * d + lon) * D2R, eps = (23.4393 - 0.0130 * T) * D2R, f = lat * D2R;
  const asc = N360(Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(eps) + Math.tan(f) * Math.sin(eps))) * R2D);
  const mc = N360(Math.atan2(Math.sin(th), Math.cos(th) * Math.cos(eps)) * R2D);
  return {asc, mc};
}
// Orto y ocaso del Sol (ecuación del amanecer). Devuelve Date o null en latitudes polares.
function ortoOcaso(y, m, d, lat, lon){
  const n = Math.round(Date.UTC(y, m - 1, d, 12) / 86400000 + 2440587.5 - 2451545), Js = n - lon / 360;
  const M = N360(357.5291 + 0.98560028 * Js), Mr = M * D2R;
  const C = 1.9148 * Math.sin(Mr) + 0.02 * Math.sin(2 * Mr) + 0.0003 * Math.sin(3 * Mr);
  const lam = N360(M + C + 180 + 102.9372) * D2R;
  const Jt = 2451545 + Js + 0.0053 * Math.sin(Mr) - 0.0069 * Math.sin(2 * lam);
  const sd = Math.sin(lam) * Math.sin(23.44 * D2R), cd = Math.cos(Math.asin(sd));
  const cw = (Math.sin(-0.833 * D2R) - Math.sin(lat * D2R) * sd) / (Math.cos(lat * D2R) * cd);
  if (cw < -1 || cw > 1) return null;
  const w = Math.acos(cw) * R2D / 360, toD = J => new Date((J - 2440587.5) * 86400000);
  return {orto:toD(Jt - w), ocaso:toD(Jt + w)};
}
// hora local de una zona IANA → instante UTC
function zonaUTC(y, m, d, h, mi, tz){
  const want = Date.UTC(y, m - 1, d, h, mi);
  let t = want;
  for (let i = 0; i < 3; i++){
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", {timeZone:tz, hourCycle:"h23", year:"numeric", month:"numeric", day:"numeric", hour:"numeric", minute:"numeric"}).formatToParts(new Date(t)).map(x => [x.type, x.value]));
    const got = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute);
    t += want - got;
  }
  return new Date(t);
}
function fechaEn(date, tz){
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", {timeZone:tz, hourCycle:"h23", year:"numeric", month:"numeric", day:"numeric", hour:"numeric", minute:"numeric", weekday:"short"}).formatToParts(date).map(x => [x.type, x.value]));
  return {y:+p.year, m:+p.month, d:+p.day, h:+p.hour % 24, mi:+p.minute, dow:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday)};
}

/* ═══════════════ CIUDADES ═══════════════ */
const CIUDADES = [
  ["Madrid", 40.4168, -3.7038, "Europe/Madrid"], ["Barcelona", 41.3874, 2.1686, "Europe/Madrid"], ["Sevilla", 37.3891, -5.9845, "Europe/Madrid"], ["Valencia", 39.4699, -0.3763, "Europe/Madrid"],
  ["Bilbao", 43.2630, -2.9350, "Europe/Madrid"], ["Las Palmas", 28.1235, -15.4363, "Atlantic/Canary"], ["Lisboa", 38.7223, -9.1393, "Europe/Lisbon"], ["París", 48.8566, 2.3522, "Europe/Paris"],
  ["Londres", 51.5072, -0.1276, "Europe/London"], ["Roma", 41.9028, 12.4964, "Europe/Rome"], ["Berlín", 52.5200, 13.4050, "Europe/Berlin"], ["Praga", 50.0755, 14.4378, "Europe/Prague"],
  ["Atenas", 37.9838, 23.7275, "Europe/Athens"], ["Estambul", 41.0082, 28.9784, "Europe/Istanbul"], ["El Cairo", 30.0444, 31.2357, "Africa/Cairo"], ["Jerusalén", 31.7683, 35.2137, "Asia/Jerusalem"],
  ["Moscú", 55.7558, 37.6173, "Europe/Moscow"], ["Bombay", 19.0760, 72.8777, "Asia/Kolkata"], ["Tokio", 35.6762, 139.6503, "Asia/Tokyo"], ["Sídney", -33.8688, 151.2093, "Australia/Sydney"],
  ["Nueva York", 40.7128, -74.0060, "America/New_York"], ["Los Ángeles", 34.0522, -118.2437, "America/Los_Angeles"], ["Chicago", 41.8781, -87.6298, "America/Chicago"], ["Miami", 25.7617, -80.1918, "America/New_York"],
  ["Ciudad de México", 19.4326, -99.1332, "America/Mexico_City"], ["Guadalajara", 20.6597, -103.3496, "America/Mexico_City"], ["Monterrey", 25.6866, -100.3161, "America/Monterrey"], ["Guatemala", 14.6349, -90.5069, "America/Guatemala"],
  ["San José (Costa Rica)", 9.9281, -84.0907, "America/Costa_Rica"], ["Panamá", 8.9824, -79.5199, "America/Panama"], ["La Habana", 23.1136, -82.3666, "America/Havana"], ["Santo Domingo", 18.4861, -69.9312, "America/Santo_Domingo"],
  ["San Juan", 18.4655, -66.1057, "America/Puerto_Rico"], ["Caracas", 10.4806, -66.9036, "America/Caracas"], ["Bogotá", 4.7110, -74.0721, "America/Bogota"], ["Medellín", 6.2442, -75.5812, "America/Bogota"],
  ["Quito", -0.1807, -78.4678, "America/Guayaquil"], ["Lima", -12.0464, -77.0428, "America/Lima"], ["La Paz", -16.4897, -68.1193, "America/La_Paz"], ["Santiago de Chile", -33.4489, -70.6693, "America/Santiago"],
  ["Buenos Aires", -34.6037, -58.3816, "America/Argentina/Buenos_Aires"], ["Córdoba (Argentina)", -31.4201, -64.1888, "America/Argentina/Cordoba"], ["Montevideo", -34.9011, -56.1645, "America/Montevideo"], ["Asunción", -25.2637, -57.5759, "America/Asuncion"],
  ["São Paulo", -23.5505, -46.6333, "America/Sao_Paulo"], ["Río de Janeiro", -22.9068, -43.1729, "America/Sao_Paulo"]
];
const cityKey = "arcanum.city";
function ciudadActual(){
  const s = JSON.parse(localStorage.getItem(cityKey) || "null"); if (s) return s;
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone, c = CIUDADES.find(c => c[3] === tz) || CIUDADES[0];
  return {n:c[0], lat:c[1], lon:c[2], tz:c[3]};
}
function ciudadSel(id, cur){
  return `<select id="${id}" class="fsel">${CIUDADES.map(c => `<option value="${esc(c[0])}"${cur && cur.n === c[0] ? " selected" : ""}>${esc(c[0])}</option>`).join("")}${cur && !CIUDADES.some(c => c[0] === cur.n) ? `<option selected value="${esc(cur.n)}">${esc(cur.n)}</option>` : ""}</select>`;
}
const ciudadDe = n => { const c = CIUDADES.find(c => c[0] === n); return c && {n:c[0], lat:c[1], lon:c[2], tz:c[3]}; };
function miUbicacion(cb){
  if (!navigator.geolocation){ alert("Tu navegador no permite obtener la ubicación."); return; }
  navigator.geolocation.getCurrentPosition(p => cb({n:"Mi ubicación", lat:+p.coords.latitude.toFixed(3), lon:+p.coords.longitude.toFixed(3), tz:Intl.DateTimeFormat().resolvedOptions().timeZone}),
    () => alert("No se pudo obtener la ubicación. Elige una ciudad de la lista."), {timeout:10000});
}
const hhmm = (d, tz) => d ? d.toLocaleTimeString("es", {hour:"2-digit", minute:"2-digit", timeZone:tz}) : "—";
const PG = {sol:"☉", luna:"☽", mercurio:"☿", venus:"♀", marte:"♂", jupiter:"♃", saturno:"♄", urano:"♅", neptuno:"♆", pluton:"♇"};
const PN = {sol:"Sol", luna:"Luna", mercurio:"Mercurio", venus:"Venus", marte:"Marte", jupiter:"Júpiter", saturno:"Saturno", urano:"Urano", neptuno:"Neptuno", pluton:"Plutón"};
const degTxt = lon => { const s = signOf(lon); return `${Math.floor(lon % 30)}° ${String(Math.floor((lon % 1) * 60)).padStart(2, "0")}′ ${s.s.g} ${s.s.n}`; };

/* ═══════════════ CARTA NATAL ═══════════════ */
const CN = JSON.parse(localStorage.getItem("arcanum.carta") || "null") || {f:"", h:"12:00", c:null, hu:true};
const ASPS = [[0, "Conjunción", "☌", 8, "#d9b25c"], [60, "Sextil", "⚹", 5, "#4fb5c9"], [90, "Cuadratura", "□", 7, "#d9483c"], [120, "Trígono", "△", 7, "#4fb59a"], [180, "Oposición", "☍", 8, "#d9483c"]];
function aspectos(P, keys){
  const out = [];
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++){
    const d = Math.abs(N360(P[keys[i]] - P[keys[j]] + 180) - 180);
    const a = ASPS.find(a => Math.abs(d - a[0]) <= a[3]); if (a) out.push({a:keys[i], b:keys[j], t:a, orb:Math.abs(d - a[0])});
  }
  return out.sort((x, y) => x.orb - y.orb);
}
function cartaSVG(P, ang, asp){
  const cx = 170, cy = 170, rot = ang ? ang.asc : 0;
  const pt = (lon, r) => { const a = Math.PI + (lon - rot) * D2R; return [cx + r * Math.cos(a), cy - r * Math.sin(a)]; };
  let h = `<circle cx="${cx}" cy="${cy}" r="160" class="cw-o"/><circle cx="${cx}" cy="${cy}" r="132" class="cw-o"/><circle cx="${cx}" cy="${cy}" r="92" class="cw-i"/>`;
  D.astro.signos.forEach((s, i) => {
    const [x1, y1] = pt(i * 30, 132), [x2, y2] = pt(i * 30, 160), [tx, ty] = pt(i * 30 + 15, 146);
    h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="cw-o"/><text x="${tx}" y="${ty}" class="cw-z" style="fill:${EL_C[s.el]}">${s.g}</text>`;
  });
  if (ang){
    for (let i = 0; i < 12; i++){ const lon = Math.floor(ang.asc / 30) * 30 + i * 30, [x1, y1] = pt(lon, 92), [x2, y2] = pt(lon, 132), [tx, ty] = pt(lon + 15, 100);
      h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="cw-h"/><text x="${tx}" y="${ty}" class="cw-hn">${i + 1}</text>`; }
    [["ASC", ang.asc], ["MC", ang.mc]].forEach(([n, l]) => { const [x1, y1] = pt(l, 0), [x2, y2] = pt(l, 165), [tx, ty] = pt(l, 172);
      h += `<line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" class="cw-ax"/><text x="${tx}" y="${ty}" class="cw-axt">${n}</text>`; });
  }
  asp.forEach(a => { const [x1, y1] = pt(P[a.a], 88), [x2, y2] = pt(P[a.b], 88);
    if (a.t[0]) h += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="cw-as" style="stroke:${a.t[4]}"/>`; });
  // evitar solapes: ordenar y separar
  const ks = ORDEN_P.slice().sort((a, b) => P[a] - P[b]), pos = {}; let last = -99;
  ks.forEach(k => { let l = P[k]; if (l - last < 9) l = last + 9; pos[k] = l; last = l; });
  ks.forEach(k => { const [x, y] = pt(pos[k], 116), [x0, y0] = pt(P[k], 132), [x1, y1] = pt(P[k], 125);
    h += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" class="cw-tk"/><text x="${x}" y="${y}" class="cw-p${P.retro.includes(k) ? " r" : ""}">${PG[k]}</text>`; });
  return `<svg viewBox="0 0 340 340" class="cwheel" role="img" aria-label="Carta natal: rueda con planetas, signos y casas">${h}</svg>`;
}
function renderCarta(){
  const c = CN.c || ciudadActual();
  $("#panelB").innerHTML = `<p class="hint">Calcula las posiciones del Sol, la Luna y los planetas en el momento de un nacimiento, y el ascendente si conoces la hora y el lugar. Cálculo astronómico en tu dispositivo (precisión de alrededor de un grado); los datos no salen de él. La interpretación astrológica es un sistema simbólico sin respaldo científico.</p>
    <div class="fld cn-f"><div><label class="lb" for="cnF">Fecha</label><input id="cnF" type="date" min="1800-01-01" max="2050-12-31" value="${esc(CN.f)}"></div>
      <div><label class="lb" for="cnH">Hora local</label><input id="cnH" type="time" value="${esc(CN.h)}"${CN.hu ? "" : " disabled"}></div></div>
    <div class="fld cn-f"><div><label class="lb" for="cnC">Lugar</label>${ciudadSel("cnC", c)}</div><div><span class="lb">&nbsp;</span><button class="btn" id="cnGeo">Mi ubicación</button></div></div>
    <div class="chips"><button class="${CN.hu ? "" : "on"}" id="cnNoH">No sé la hora</button></div>
    <div id="cnR"></div>`;
  const B = $("#panelB"), save = () => { localStorage.setItem("arcanum.carta", JSON.stringify(CN)); cartaOut(); };
  $("#cnF").oninput = e => { CN.f = e.target.value; save(); };
  $("#cnH").oninput = e => { CN.h = e.target.value; save(); };
  $("#cnC").onchange = e => { CN.c = ciudadDe(e.target.value) || CN.c; save(); };
  $("#cnGeo").onclick = () => miUbicacion(l => { CN.c = l; save(); renderCarta(); });
  $("#cnNoH").onclick = () => { CN.hu = !CN.hu; save(); renderCarta(); };
  B.onclick = e => { const b = e.target.closest("[data-go],[data-voz]"); if (!b) return; if (b.dataset.voz){ vozRead("natal", "Carta natal"); return; } const [k, id] = b.dataset.go.split(":"); open(k, id); };
  cartaOut();
}
function cartaOut(){
  const R = $("#cnR"); if (!R) return;
  const m = CN.f.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m){ R.innerHTML = `<p class="hint">Elige una fecha para dibujar la carta.</p>`; return; }
  const c = CN.c || ciudadActual(), [hh, mm] = (CN.hu ? CN.h : "12:00").split(":").map(Number);
  const date = zonaUTC(+m[1], +m[2], +m[3], hh || 0, mm || 0, c.tz), P = planetas(date), ang = CN.hu ? angulos(date, c.lat, c.lon) : null;
  const asp = aspectos(P, ORDEN_P);
  const casa = l => ang ? (Math.floor(N360(l - Math.floor(ang.asc / 30) * 30) / 30) + 1) : null;
  const zb = lon => { const s = signOf(lon).s; return `<button class="cl" data-go="z:s-${s.id}">${s.g} ${esc(s.n)}</button>`; };
  const rows = ORDEN_P.map(k => `<tr class="vz-r"><td><button class="cl" data-go="z:p-${k}">${PG[k]} ${PN[k]}</button></td><td>${Math.floor(P[k] % 30)}° ${String(Math.floor((P[k] % 1) * 60)).padStart(2, "0")}′ ${zb(P[k])}${P.retro.includes(k) ? ' <i class="rx" title="Retrógrado">℞</i>' : ""}</td><td>${ang ? "Casa " + casa(P[k]) : ""}</td></tr>`).join("");
  const S1 = signOf(P.sol).s, L1 = signOf(P.luna).s, A1 = ang && signOf(ang.asc).s;
  R.innerHTML = `<div class="nat-hero vz-r"><span class="lb">La tríada</span><h3>☉ ${esc(S1.n)} · ☽ ${esc(L1.n)}${A1 ? ` · ASC ${esc(A1.n)}` : ""}</h3>
      <p>Sol en ${esc(S1.n)}, signo de ${esc(S1.el.toLowerCase())}; Luna en ${esc(L1.n)}${A1 ? `; ascendente en ${esc(A1.n)} y medio cielo en ${esc(signOf(ang.mc).s.n)}` : ""}.${CN.hu ? "" : " Sin hora, la Luna puede haber estado en el signo vecino (se mueve unos 13° al día) y no se calculan ascendente ni casas."}</p></div>
    <div class="zwrap">${cartaSVG(P, ang, asp)}</div>
    <table class="cn-t"><thead><tr><th>Astro</th><th>Posición</th><th>${ang ? "Casa" : ""}</th></tr></thead><tbody>${rows}
      ${ang ? `<tr class="vz-r"><td>Ascendente</td><td>${Math.floor(ang.asc % 30)}° ${zb(ang.asc)}</td><td></td></tr><tr class="vz-r"><td>Medio cielo</td><td>${Math.floor(ang.mc % 30)}° ${zb(ang.mc)}</td><td></td></tr>` : ""}</tbody></table>
    <div class="grp"><span>Aspectos principales · ${asp.length}</span></div>
    <div class="pad2">${asp.slice(0, 14).map(a => `<div class="link vz-r"><span class="k" style="background:${a.t[4]}"></span><b>${PG[a.a]} ${PN[a.a]} ${a.t[2]} ${PG[a.b]} ${PN[a.b]}</b><i>${a.t[1].toLowerCase()} · orbe ${a.orb.toFixed(1)}°</i></div>`).join("") || '<p class="hint">Sin aspectos mayores dentro del orbe.</p>'}</div>
    <div class="ds-acts tir-acts"><button class="btn pri vzbtn" data-voz="natal">${IC_VOZ}<span>Escuchar</span></button></div>
    <p class="hint">Casas por signo entero, el sistema más antiguo (astrología helenística). Zodiaco tropical. Hora convertida con la base de husos horarios de tu navegador, que incluye los cambios históricos. Elementos orbitales del JPL (Standish), válidos de 1800 a 2050. ℞ indica movimiento retrógrado aparente.</p>`;
  vozUI();
}

/* ═══════════════ HORAS PLANETARIAS ═══════════════ */
const CALDEO = ["saturno", "jupiter", "marte", "sol", "venus", "mercurio", "luna"];
const DIA_P = ["sol", "luna", "marte", "mercurio", "jupiter", "venus", "saturno"];
let HT = null;
function horasDe(now, c){
  const t = fechaEn(now, c.tz);
  let oo = ortoOcaso(t.y, t.m, t.d, c.lat, c.lon); if (!oo) return null;
  let day = new Date(Date.UTC(t.y, t.m - 1, t.d)), dow = t.dow;
  if (now < oo.orto){ day = new Date(day.getTime() - 86400000); dow = (dow + 6) % 7; oo = ortoOcaso(day.getUTCFullYear(), day.getUTCMonth() + 1, day.getUTCDate(), c.lat, c.lon); }
  const nx = new Date(day.getTime() + 86400000), oo2 = ortoOcaso(nx.getUTCFullYear(), nx.getUTCMonth() + 1, nx.getUTCDate(), c.lat, c.lon);
  if (!oo || !oo2) return null;
  const dl = (oo.ocaso - oo.orto) / 12, nl = (oo2.orto - oo.ocaso) / 12, start = CALDEO.indexOf(DIA_P[dow]);
  const hs = [];
  for (let i = 0; i < 24; i++){
    const a = i < 12 ? new Date(oo.orto.getTime() + i * dl) : new Date(oo.ocaso.getTime() + (i - 12) * nl);
    const b = i < 12 ? new Date(oo.orto.getTime() + (i + 1) * dl) : new Date(oo.ocaso.getTime() + (i - 11) * nl);
    hs.push({i, a, b, p:CALDEO[(start + i) % 7], noche:i >= 12});
  }
  return {hs, dow, oo, oo2, dl, nl};
}
const USOS = {saturno:"límites, protección, tareas largas y meditación", jupiter:"prosperidad, estudio, generosidad y justicia", marte:"valor, defensa, esfuerzo físico y decisiones", sol:"éxito, salud, autoridad y claridad", venus:"amor, amistad, arte y reconciliación", mercurio:"estudio, escritura, comercio y viajes", luna:"sueños, intuición, hogar y viajes por agua"};
function renderHoras(){
  const c = ciudadActual(), now = new Date(), H = horasDe(now, c);
  clearInterval(HT); HT = setInterval(() => { if (S.panel === "horas") renderHoras(); else clearInterval(HT); }, 60000);
  if (!H){ $("#panelB").innerHTML = `<p class="hint">En ${esc(c.n)} hoy no hay orto u ocaso (latitud polar); las horas planetarias no se pueden calcular.</p>`; return; }
  const cur = H.hs.find(h => now >= h.a && now < h.b) || H.hs[0], P = zP(PN[cur.p]), left = Math.round((cur.b - now) / 60000);
  $("#panelB").innerHTML = `<p class="hint">Sistema de los grimorios (Clavícula de Salomón, Heptameron, Agrippa): el día, del orto al ocaso, y la noche se dividen cada uno en doce horas «desiguales», que se alargan o se acortan según la estación. Cada hora la rige un planeta en el orden caldeo, empezando por el regente del día.</p>
    <div class="fld cn-f"><div><label class="lb" for="hrC">Lugar</label>${ciudadSel("hrC", c)}</div><div><span class="lb">&nbsp;</span><button class="btn" id="hrGeo">Mi ubicación</button></div></div>
    <div class="hr-now"><span class="hr-g">${PG[cur.p]}</span><div><span class="lb">Ahora · hora ${cur.noche ? "nocturna" : "diurna"} ${(cur.i % 12) + 1}</span><h3>Hora de ${esc(PN[cur.p])}</h3>
      <p>De ${hhmm(cur.a, c.tz)} a ${hhmm(cur.b, c.tz)} · quedan ${left} min. Según la tradición, propicia para ${USOS[cur.p]}.</p>
      <p class="sub2">Día de <button class="cl" data-go="z:p-${DIA_P[H.dow]}">${PG[DIA_P[H.dow]]} ${PN[DIA_P[H.dow]]}</button> · metal: ${esc(P.metal)} · <button class="cl" data-go="z:p-${cur.p}">ficha del planeta</button></p></div></div>
    <dl class="zkv sky-k"><dt>Orto</dt><dd>${hhmm(H.oo.orto, c.tz)}</dd><dt>Ocaso</dt><dd>${hhmm(H.oo.ocaso, c.tz)}</dd><dt>Hora diurna</dt><dd>${Math.round(H.dl / 60000)} min</dd><dt>Hora nocturna</dt><dd>${Math.round(H.nl / 60000)} min</dd></dl>
    <div class="grp"><span>Las 24 horas</span></div>
    <div class="hr-l">${H.hs.map(h => `<div class="hr-r${h === cur ? " now" : ""}${h.noche ? " n" : ""}"><b>${h.noche ? "☾" : "☼"} ${(h.i % 12) + 1}</b><span>${hhmm(h.a, c.tz)} – ${hhmm(h.b, c.tz)}</span><i>${PG[h.p]} ${PN[h.p]}</i></div>`).join("")}</div>
    <p class="hint">Horas en la zona horaria de ${esc(c.n)}. Orto y ocaso calculados para el borde superior del Sol con refracción estándar.</p>`;
  $("#hrC").onchange = e => { const v = ciudadDe(e.target.value); if (v){ localStorage.setItem(cityKey, JSON.stringify(v)); renderHoras(); } };
  $("#hrGeo").onclick = () => miUbicacion(l => { localStorage.setItem(cityKey, JSON.stringify(l)); renderHoras(); });
  $("#panelB").onclick = e => { const b = e.target.closest("[data-go]"); if (b){ const [k, id] = b.dataset.go.split(":"); open(k, id); } };
}

/* ═══════════════ CALENDARIO DEL MES ═══════════════ */
let CALM = null;
const FIESTAS = [[2, 1, "Imbolc"], [5, 1, "Beltane"], [8, 1, "Lughnasadh"], [10, 31, "Samhain"]];
const SOLST = {0:["Ostara", "Equinoccio de marzo"], 90:["Litha", "Solsticio de junio"], 180:["Mabon", "Equinoccio de septiembre"], 270:["Yule", "Solsticio de diciembre"]};
function eventosMes(y, m, tz){
  const ev = {}, add = (d, o) => (ev[d] ||= []).push(o);
  const t0 = zonaUTC(y, m, 1, 0, 0, tz).getTime(), t1 = zonaUTC(m === 12 ? y + 1 : y, m === 12 ? 1 : m + 1, 1, 0, 0, tz).getTime();
  let prev = cielo(new Date(t0)), prevM = geoLon("mercurio", new Date(t0)), prevMd = null;
  for (let t = t0 + 3600000; t <= t1; t += 3600000){
    const d = new Date(t), c = cielo(d), day = fechaEn(new Date(t - 1), tz).d;
    [[0, "Luna nueva", "●"], [90, "Cuarto creciente", "◐"], [180, "Luna llena", "○"], [270, "Cuarto menguante", "◑"]].forEach(([a, n, g]) => {
      const crossed = a === 0 ? prev.el > 300 && c.el < 60 : prev.el < a && c.el >= a;
      if (crossed){
        const o = {g, n, t:d, k:"luna"};
        if (a === 0 || a === 180){
          const nd = d.getTime() / 86400000 + 2440587.5 - 2451545, F = N360(93.272 + 13.229350 * nd), dF = Math.min(F % 180, 180 - F % 180);
          if (a === 0 && dF < 14.6) o.ecl = "Eclipse de Sol posible";
          if (a === 180 && dF < 17.5) o.ecl = dF < 12 ? "Eclipse de Luna posible" : "Eclipse penumbral de Luna posible";
        }
        add(day, o);
      }
    });
    if (Math.floor(c.sol / 30) !== Math.floor(prev.sol / 30)){
      const s = D.astro.signos[Math.floor(c.sol / 30)], deg = Math.floor(c.sol / 30) * 30;
      add(day, {g:s.g, n:"El Sol entra en " + s.n, t:d, k:"sol", z:s.id});
      if (SOLST[deg]) add(day, {g:"✶", n:SOLST[deg][1] + " · " + SOLST[deg][0], t:d, k:"rueda"});
    }
    if (t % 86400000 < 3600000){
      const ml = geoLon("mercurio", d), md = N360(ml - prevM + 180) - 180 >= 0;
      if (prevMd !== null && md !== prevMd) add(day, {g:"☿", n:(md ? "Mercurio retoma el movimiento directo" : "Mercurio inicia su retrogradación") + " (±1 día)", k:"merc"});
      prevM = ml; prevMd = md;
    }
    prev = c;
  }
  FIESTAS.filter(f => f[0] === m).forEach(f => add(f[1], {g:"✶", n:f[2], k:"rueda"}));
  return ev;
}
function renderCalendario(){
  const c = ciudadActual(), now = fechaEn(new Date(), c.tz);
  if (!CALM) CALM = [now.y, now.m];
  const [y, m] = CALM, ev = eventosMes(y, m, c.tz), first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(), days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const mn = new Date(Date.UTC(y, m - 1, 15)).toLocaleDateString(PREF.lang === "en" ? "en" : "es", {month:"long", timeZone:"UTC"}), mes = mn.charAt(0).toUpperCase() + mn.slice(1) + (PREF.lang === "en" ? " " : " de ") + y;
  let cells = "", off = (first + 6) % 7;
  for (let i = 0; i < off; i++) cells += `<div class="cal-d e"></div>`;
  for (let d = 1; d <= days; d++){
    const es = ev[d] || [], today = y === now.y && m === now.m && d === now.d;
    cells += `<button class="cal-d${today ? " c-hoy" : ""}${es.length ? " c-ev" : ""}" data-d="${d}"><b>${d}</b><span>${es.map(e => `<i class="k-${e.k}${e.ecl ? " ecl" : ""}">${e.g}</i>`).join("")}</span></button>`;
  }
  const list = Object.entries(ev).sort((a, b) => a[0] - b[0]).flatMap(([d, es]) => es.map(e => `<div class="link vz-r cal-e" data-d="${d}"><b style="color:var(--au);width:34px;flex:none">${d}</b><span>${e.g} ${esc(e.n)}${e.ecl ? ` <em class="ecl-t">· ${esc(e.ecl)}</em>` : ""}${e.z ? ` <button class="cl" data-go="z:s-${e.z}">ficha</button>` : ""}</span><i>${e.t ? hhmm(e.t, c.tz) : ""}</i></div>`)).join("");
  $("#panelB").innerHTML = `<p class="hint">Fases de la Luna, cambios de signo del Sol, retrogradaciones de Mercurio, posibles eclipses y las fiestas de la «rueda del año» neopagana, calculados para la zona horaria de ${esc(c.n)}.</p>
    <div class="cal-h"><button class="btn" data-mv="-1" aria-label="Mes anterior">‹</button><h3>${esc(mes)}</h3><button class="btn" data-mv="1" aria-label="Mes siguiente">›</button></div>
    <div class="cal-g">${["L", "M", "X", "J", "V", "S", "D"].map(d => `<div class="cal-w">${d}</div>`).join("")}${cells}</div>
    <div class="grp"><span>Acontecimientos del mes</span></div><div class="pad2" id="calL">${list || '<p class="hint">Sin acontecimientos.</p>'}</div>
    <div class="ds-acts tir-acts"><button class="btn" data-hoy="1">Volver a hoy</button></div>
    <p class="hint">Los eclipses se marcan como «posibles» cuando la luna nueva o llena cae cerca de un nodo lunar; confírmalos en un almanaque. La rueda del año (Samhain, Yule, Imbolc, Ostara, Beltane, Litha, Lughnasadh, Mabon) la fijaron Gerald Gardner y Ross Nichols a mediados del siglo XX a partir de fiestas célticas y germánicas.</p>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-mv],[data-hoy],[data-d],[data-go]"); if (!b) return;
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.mv){ let [yy, mm] = CALM; mm += +b.dataset.mv; if (mm < 1){ mm = 12; yy--; } if (mm > 12){ mm = 1; yy++; } CALM = [yy, mm]; renderCalendario(); return; }
    if (b.dataset.hoy){ CALM = null; renderCalendario(); return; }
    if (b.dataset.d){ const r = $(`#calL [data-d="${b.dataset.d}"]`); if (r){ r.scrollIntoView({block:"center", behavior:"smooth"}); r.classList.add("flash"); setTimeout(() => r.classList.remove("flash"), 1200); } }
  };
}

/* ═══════════════ ÁRBOL: RAYO Y SERPIENTE ═══════════════ */
const ARB = {timer:null, i:0, mode:null};
const RAYO = ["kether", "chokmah", "binah", "chesed", "geburah", "tiphareth", "netzach", "hod", "yesod", "malkuth"];
function arbolAnim(mode){
  arbolStop();
  if (ARB.mode === mode){ ARB.mode = null; arbolChips(); return; }
  ARB.mode = mode; ARB.i = 0; arbolChips();
  const svg = $("#arbolS");
  if (mode === "rayo"){
    const pts = RAYO.map(id => sefXY(IDX.f[id]));
    let L, len;
    const ensure = () => { if ($("#rayoL")) return; ($("#arbolS .sf") || $("#arbolS")).insertAdjacentHTML($("#arbolS .sf") ? "beforebegin" : "beforeend", `<polyline id="rayoL" class="rayo" points="${pts.map(p => p.join(",")).join(" ")}"/>`);
      L = $("#rayoL"); len = L.getTotalLength(); L.style.strokeDasharray = len; L.style.strokeDashoffset = len * (1 - Math.max(0, ARB.i - 1) / (RAYO.length - 1)); L.getBoundingClientRect(); };
    const step = () => {
      ensure(); const svg = $("#arbolS"), f = IDX.f[RAYO[ARB.i]];
      svg.querySelectorAll(".sf").forEach(g => g.classList.toggle("on", g.dataset.f === f.id));
      L.style.strokeDashoffset = len * (1 - ARB.i / (RAYO.length - 1));
      $("#arbolSt").innerHTML = `<b>El rayo · ${ARB.i + 1}/10</b> · ${esc(f.k)}, ${esc(f.n.toLowerCase())}: ${esc(s1(f.res))}`;
      if (++ARB.i < RAYO.length) ARB.timer = setTimeout(step, 2600); else ARB.timer = setTimeout(() => { $("#arbolSt").innerHTML = "<b>El rayo</b> desciende de Kether a Malkuth en zigzag: así describe la cábala la emanación del mundo, de lo infinito a lo material. Pulsa SERPIENTE para el camino de vuelta."; ARB.mode = null; arbolChips(); }, 2600);
    };
    step();
  } else {
    const ps = senderos().sort((a, b) => b.num - a.num);
    const step = () => {
      const svg = $("#arbolS"), p = ps[ARB.i];
      svg.querySelectorAll(".sd").forEach(g => g.classList.toggle("on", g.dataset.a === p.a.id));
      svg.querySelectorAll(".sf").forEach(g => g.classList.toggle("on", g.dataset.f === p.f1.id || g.dataset.f === p.f2.id));
      $("#arbolSt").innerHTML = `<b>La serpiente · sendero ${p.num}</b> · ${esc(p.f2.k)} → ${esc(p.f1.k)} · ${p.a.heb} ${esc(p.a.letra)} · ${esc(p.a.n)} (${esc(p.a.atr)})`;
      if (++ARB.i < ps.length) ARB.timer = setTimeout(step, 1700); else ARB.timer = setTimeout(() => { $("#arbolSt").innerHTML = "<b>La serpiente de la sabiduría</b> sube por los 22 senderos, del 32 al 11: en la Golden Dawn es el camino del iniciado, de Malkuth de vuelta a Kether."; ARB.mode = null; arbolChips(); drawArbol(); }, 1700);
    };
    step();
  }
}
function arbolStop(){ clearTimeout(ARB.timer); ARB.timer = null; $("#rayoL")?.remove(); }
function arbolChips(){
  const F = $("#arbolF"); if (!F) return;
  F.querySelectorAll("[data-anim]").forEach(b => b.remove());
  F.insertAdjacentHTML("beforeend", `<span class="ch-sep"></span><button data-anim="rayo" class="${ARB.mode === "rayo" ? "on" : ""}">${ARB.mode === "rayo" ? "■ Detener" : "↯ El rayo"}</button><button data-anim="serp" class="${ARB.mode === "serp" ? "on" : ""}">${ARB.mode === "serp" ? "■ Detener" : "∿ La serpiente"}</button>`);
}

/* ═══════════════ GEOMANCIA ═══════════════ */
const GEO = [
  ["1111", "Via", "Camino", "luna", "Cambio, viaje, movimiento; buena para lo que debe moverse"],
  ["2222", "Populus", "Pueblo", "luna", "Multitud, estabilidad, lo colectivo; refleja lo que la rodea"],
  ["2112", "Conjunctio", "Conjunción", "mercurio", "Unión, encuentro, alianza; reúne lo que estaba separado"],
  ["1221", "Carcer", "Cárcel", "saturno", "Encierro, retraso, límites; buena para fijar y proteger"],
  ["2211", "Fortuna Major", "Fortuna Mayor", "sol", "Gran fortuna, éxito firme y duradero, ayuda desde dentro"],
  ["1122", "Fortuna Minor", "Fortuna Menor", "sol", "Éxito rápido y pasajero, ayuda exterior"],
  ["2121", "Acquisitio", "Ganancia", "jupiter", "Adquisición, beneficio, crecimiento"],
  ["1212", "Amissio", "Pérdida", "venus", "Pérdida, algo que se escapa; favorable para soltar"],
  ["1222", "Laetitia", "Alegría", "jupiter", "Alegría, salud, buen ánimo; mirada hacia arriba"],
  ["2221", "Tristitia", "Tristeza", "saturno", "Tristeza, peso, profundidad; buena para cimientos"],
  ["1211", "Puella", "Muchacha", "venus", "Armonía, belleza, amabilidad"],
  ["1121", "Puer", "Muchacho", "marte", "Ímpetu, combate, energía impulsiva"],
  ["2122", "Rubeus", "Rojo", "marte", "Pasión, ira, peligro; desaconseja casi todo"],
  ["2212", "Albus", "Blanco", "mercurio", "Paz, sabiduría, pureza, prudencia"],
  ["2111", "Caput Draconis", "Cabeza del Dragón", "nodo", "Entrada, comienzo, umbral favorable"],
  ["1112", "Cauda Draconis", "Cola del Dragón", "nodo", "Salida, final, cierre"]
];
const GEOK = Object.fromEntries(GEO.map(g => [g[0], g]));
const geoSum = (a, b) => a.split("").map((x, i) => ((+x + +b[i]) % 2 ? "1" : "2")).join("");
function geoFig(code, big){
  const r = big ? 6 : 4, gx = big ? 12 : 8, gy = big ? 16 : 11, w = gx * 2 + r * 2, h = gy * 3 + r * 2;
  let s = "";
  code.split("").forEach((c, i) => { const y = r + i * gy; if (c === "1") s += `<circle cx="${w / 2}" cy="${y}" r="${r}"/>`; else s += `<circle cx="${w / 2 - gx / 1.4}" cy="${y}" r="${r}"/><circle cx="${w / 2 + gx / 1.4}" cy="${y}" r="${r}"/>`; });
  return `<svg viewBox="0 0 ${w} ${h}" class="gfig" aria-hidden="true">${s}</svg>`;
}
let GS = null;
function geoTirar(){
  const M = [0, 1, 2, 3].map(() => [0, 1, 2, 3].map(() => rnd(2) ? "1" : "2").join(""));
  const Dg = [0, 1, 2, 3].map(i => M.map(m => m[i]).join(""));
  const N = [geoSum(M[0], M[1]), geoSum(M[2], M[3]), geoSum(Dg[0], Dg[1]), geoSum(Dg[2], Dg[3])];
  const RW = geoSum(N[0], N[1]), LW = geoSum(N[2], N[3]), J = geoSum(RW, LW), RC = geoSum(J, M[0]);
  GS = {M, D:Dg, N, RW, LW, J, RC, open:null};
}
function renderGeomancia(){
  if (!GS) geoTirar();
  const cell = (code, lab, k) => { const g = GEOK[code]; return `<button class="gcell${GS.open === k ? " on" : ""}" data-gk="${k}"><span class="gl2">${lab}</span>${geoFig(code)}<b>${esc(g[1])}</b></button>`; };
  const row = (arr, labs, ks) => arr.map((c, i) => cell(c, labs[i], ks[i])).reverse().join("");
  const sel = GS.open ? (() => { const code = ({m:GS.M, d:GS.D, n:GS.N}[GS.open[0]] || [])[+GS.open[1]] || GS[GS.open]; const g = GEOK[code], P = g[3] === "nodo" ? null : g[3];
    return `<div class="geo-det">${geoFig(code, true)}<div><span class="lb">${esc(g[2])}</span><h3>${esc(g[1])}</h3><p>${esc(g[4])}.</p><p class="sub2">Regente: ${P ? `<button class="cl" data-go="z:p-${P}">${PG[P]} ${PN[P]}</button>` : (code === "2111" ? "nodo norte de la Luna (benéfico)" : "nodo sur de la Luna (maléfico)")}</p></div></div>`; })() : "";
  const g = GEOK[GS.J];
  $("#panelB").innerHTML = `<p class="hint">La geomancia, «adivinación por la tierra», llegó del mundo árabe (ʿilm al-raml, la ciencia de la arena) a la Europa del siglo XII. Se trazaban al azar cuatro hileras de puntos; aquí las genera el ordenador. De las cuatro Madres salen, por reglas fijas, las Hijas, las Sobrinas, los Testigos y el Juez. El escudo se lee de derecha a izquierda. Toca una figura para ver su sentido.</p>
    <div class="geo-sh">
      <div class="geo-r">${row(GS.M, ["Madre 1", "Madre 2", "Madre 3", "Madre 4"], ["m0", "m1", "m2", "m3"])}</div><div class="geo-r">${row(GS.D, ["Hija 1", "Hija 2", "Hija 3", "Hija 4"], ["d0", "d1", "d2", "d3"])}</div>
      <div class="geo-r n">${row(GS.N, ["Sobrina 1", "Sobrina 2", "Sobrina 3", "Sobrina 4"], ["n0", "n1", "n2", "n3"])}</div>
      <div class="geo-r w">${cell(GS.LW, "Testigo izq.", "LW")}${cell(GS.RW, "Testigo der.", "RW")}</div>
      <div class="geo-r j">${cell(GS.J, "Juez", "J")}</div>
    </div>
    ${sel}
    <div class="nat-hero"><span class="lb">El juez</span><h3>${esc(g[1])} · ${esc(g[2])}</h3><p>${esc(g[4])}. El juez resume la respuesta; los testigos muestran de dónde viene (derecho) y adónde va (izquierdo). Reconciliador (juez + primera madre): ${esc(GEOK[GS.RC][1])}.</p></div>
    <div class="ds-acts tir-acts"><button class="btn pri" data-gre="1">Trazar de nuevo</button></div>
    <div class="grp"><span>Las 16 figuras</span></div>
    <div class="geo-all">${GEO.map(g => `<div class="geo-f">${geoFig(g[0])}<b>${esc(g[1])}</b><i>${esc(g[2])}${g[3] !== "nodo" ? " · " + PG[g[3]] : ""}</i></div>`).join("")}</div>
    <p class="hint">Atribuciones planetarias según Agrippa y la Golden Dawn. Como el resto de la adivinación, no tiene respaldo científico; se presenta como sistema histórico. Lectura recomendada: Stephen Skinner, Geomancy in Theory and Practice (2011).</p>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-gk],[data-gre],[data-go]"); if (!b) return;
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.gre){ geoTirar(); }
    if (b.dataset.gk) GS.open = GS.open === b.dataset.gk ? null : b.dataset.gk;
    renderGeomancia();
  };
}

/* ═══════════════ GEMATRÍA ═══════════════ */
const HEBV = {"א":1,"ב":2,"ג":3,"ד":4,"ה":5,"ו":6,"ז":7,"ח":8,"ט":9,"י":10,"כ":20,"ך":20,"ל":30,"מ":40,"ם":40,"נ":50,"ן":50,"ס":60,"ע":70,"פ":80,"ף":80,"צ":90,"ץ":90,"ק":100,"ר":200,"ש":300,"ת":400};
const GRKV = {"α":1,"β":2,"γ":3,"δ":4,"ε":5,"ϛ":6,"ϝ":6,"ζ":7,"η":8,"θ":9,"ι":10,"κ":20,"λ":30,"μ":40,"ν":50,"ξ":60,"ο":70,"π":80,"ϙ":90,"ϟ":90,"ρ":100,"σ":200,"ς":200,"τ":300,"υ":400,"φ":500,"χ":600,"ψ":700,"ω":800,"ϡ":900};
const GEMS = [
  ["heb", "יהוה", "Tetragrámaton", "El nombre de Dios de cuatro letras"], ["heb", "אהבה", "Ahavá · amor", "Igual que «uno» (ejad): el amor es unidad"], ["heb", "אחד", "Ejad · uno", "Igual que «amor» (ahavá)"],
  ["heb", "משיח", "Mashíaj · mesías", "Igual que «serpiente» (najash), paradoja muy comentada por los cabalistas"], ["heb", "נחש", "Najash · serpiente", "Igual que «mesías»"],
  ["heb", "יין", "Yayin · vino", "Igual que «secreto» (sod): «entra el vino, sale el secreto» (Talmud, Eruvín 65a)"], ["heb", "סוד", "Sod · secreto", "Igual que «vino»"],
  ["heb", "אלהים", "Elohim · Dios", "Igual que «la naturaleza» (ha-teva), equivalencia que se atribuye a la cábala posterior y a Spinoza"], ["heb", "הטבע", "Ha-teva · la naturaleza", "Igual que «Elohim»"],
  ["heb", "חי", "Jai · vida", "Por eso el 18 es número de buena suerte en la tradición judía"], ["heb", "אמן", "Amén", "Igual a YHVH (26) + Adonai (65)"], ["heb", "אדני", "Adonai · Señor", "Nombre divino que se pronuncia en lugar del Tetragrámaton"],
  ["grk", "αβρασαξ", "Abrasax", "365, los días del año: dios de las gemas gnósticas"], ["grk", "μειθρας", "Meithras · Mitra", "También 365, según san Jerónimo"], ["grk", "νειλος", "Neilos · Nilo", "365: el río que marca el año egipcio"],
  ["grk", "θελημα", "Thelema · voluntad", "Igual que «agapé» (amor): base de la doctrina de Crowley, «amor bajo voluntad»"], ["grk", "αγαπη", "Agapé · amor", "Igual que «thelema»"], ["grk", "ιησους", "Iesous · Jesús", "888, cifra comentada ya por los gnósticos (Ireneo)"]
];
const gemVal = (t, sys) => {
  const s = sys === "grk" ? norm(t).replace(/[^α-ωϛϝϙϟϡς]/g, "") : sys === "heb" ? t.replace(/[^א-ת]/g, "") : norm(t).replace(/[^a-z]/g, "");
  return [...s].reduce((a, c) => a + (sys === "heb" ? HEBV[c] || 0 : sys === "grk" ? GRKV[c] || 0 : c.charCodeAt(0) - 96), 0);
};
let GEM = {t:"אהבה", sys:"heb"};
const HEB_K = "אבגדהוזחטיכלמנסעפצקרשת ךםןףץ", GRK_K = "αβγδεζηθικλμνξοπρστυφχψω ςϛϙϡ";
function renderGematria(){
  $("#panelB").innerHTML = `<p class="hint">En hebreo y en griego cada letra es también un número. La gematría (y la isopsefía griega) suma las letras de una palabra y relaciona palabras de igual valor: un método de comentario de la cábala, de los gnósticos y de Crowley.</p>
    <div class="chips">${[["heb", "Hebreo"], ["grk", "Griego"], ["lat", "Latino simple (A=1 … Z=26)"]].map(([k, n]) => `<button class="${GEM.sys === k ? "on" : ""}" data-sys="${k}">${n}</button>`).join("")}</div>
    <div class="fld"><input id="gemQ" value="${esc(GEM.t)}" dir="auto" aria-label="Palabra" placeholder="Escribe o usa el teclado"></div>
    ${GEM.sys !== "lat" ? `<div class="gem-k">${[...(GEM.sys === "heb" ? HEB_K : GRK_K)].map(c => c === " " ? "<span></span>" : `<button data-k="${c}">${c}</button>`).join("")}<button data-k="⌫" aria-label="Borrar letra">⌫</button></div>` : ""}
    <div id="gemR"></div>`;
  const out = () => {
    const v = gemVal(GEM.t, GEM.sys), all = gemAll();
    const sist = GEM.sys === "heb" ? HEBV : GEM.sys === "grk" ? GRKV : null;
    const letters = GEM.sys === "lat" ? [...norm(GEM.t).replace(/[^a-z]/g, "")].map(c => [c.toUpperCase(), c.charCodeAt(0) - 96]) : [...(GEM.sys === "grk" ? norm(GEM.t) : GEM.t)].filter(c => sist[c]).map(c => [c, sist[c]]);
    const eq = all.filter(x => x.v === v && x.w !== GEM.t);
    $("#gemR").innerHTML = `<div class="gem-v"><b>${v}</b><span>${letters.map(([c, n]) => `<i><em>${c}</em>${n}</i>`).join("+")}</span></div>
      ${v ? `<div class="grp"><span>Con el mismo valor · ${eq.length}</span></div><div class="pad2">${eq.map(x => `<div class="link"><b dir="auto">${esc(x.w)}</b><span>${esc(x.n)}</span><i>${x.go ? `<button class="cl" data-go="${x.go}">ficha</button>` : esc(x.d || "")}</i></div>`).join("") || '<p class="hint">Ninguna palabra del atlas suma lo mismo.</p>'}</div>` : ""}
      <div class="grp"><span>Equivalencias clásicas</span></div><div class="pad2">${GEMS.filter(g => g[0] === GEM.sys).map(g => `<button class="link" data-w="${esc(g[1])}"><b dir="auto">${esc(g[1])} = ${gemVal(g[1], g[0])}</b><i>${esc(g[2])}</i></button>`).join("") || '<p class="hint">El sistema latino simple es moderno; sirve para jugar con palabras en español o inglés.</p>'}</div>
      <p class="hint">Valores estándar (mispar hechrechi en hebreo, con las letras finales al mismo valor que las normales). En griego se ignoran tildes y espíritus.</p>`;
  };
  $("#gemQ").oninput = e => { GEM.t = e.target.value; out(); };
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-sys],[data-k],[data-w],[data-go]"); if (!b) return;
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.sys){ GEM.sys = b.dataset.sys; GEM.t = {heb:"אהבה", grk:"θελημα", lat:"Arcanum"}[GEM.sys]; renderGematria(); return; }
    if (b.dataset.k){ GEM.t = b.dataset.k === "⌫" ? [...GEM.t].slice(0, -1).join("") : GEM.t + b.dataset.k; $("#gemQ").value = GEM.t; out(); return; }
    if (b.dataset.w){ GEM.t = b.dataset.w; $("#gemQ").value = GEM.t; out(); }
  };
  out();
}
function gemAll(){
  const sys = GEM.sys, o = [];
  if (sys === "heb"){
    D.sef.forEach(f => o.push({w:f.heb, n:f.k + " · " + f.n, go:"f:" + f.id}));
    D.tar.forEach(a => o.push({w:a.heb, n:"Letra " + a.letra + " · " + a.n, go:"a:" + a.id}));
  }
  GEMS.filter(g => g[0] === sys).forEach(g => o.push({w:g[1], n:g[2], d:g[3]}));
  if (sys === "lat") D.per.forEach(p => o.push({w:p.n.split(" ").pop(), n:p.n, go:"p:" + p.id}));
  o.forEach(x => x.v = gemVal(x.w, sys));
  return o;
}

/* ═══════════════ DIARIO DE TIRADAS ═══════════════ */
const DIA = JSON.parse(localStorage.getItem("arcanum.diario") || "[]");
const diaSave = () => localStorage.setItem("arcanum.diario", JSON.stringify(DIA));
const cardOf = id => IDX.a[id] || IDX.n[id];
function diarioGuardar(){
  if (!TIR.cards.length) return;
  DIA.unshift({ts:Date.now(), t:TIR.t, cards:TIR.cards.map(c => ({id:c.id, pos:c.pos, inv:c.inv})), note:""});
  diaSave();
}
function renderDiario(){
  const cnt = {}, palos = {Mayores:0, bastos:0, copas:0, espadas:0, oros:0}; let inv = 0, tot = 0;
  DIA.forEach(e => e.cards.forEach(c => { cnt[c.id] = (cnt[c.id] || 0) + 1; tot++; if (c.inv) inv++; const m = IDX.n[c.id]; palos[m ? m.p : "Mayores"]++; }));
  const top = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const pn = {Mayores:"Arcanos mayores", bastos:"Bastos", copas:"Copas", espadas:"Espadas", oros:"Oros"};
  $("#panelB").innerHTML = `<p class="hint">Guarda tus tiradas desde la sección «Tirada de tarot» con el botón «Guardar en el diario», añade notas y observa qué cartas se repiten. Se conserva solo en este navegador.</p>
    ${DIA.length ? `<div class="dia-st"><div><b>${DIA.length}</b><span>tiradas</span></div><div><b>${tot}</b><span>cartas</span></div><div><b>${tot ? Math.round(inv / tot * 100) : 0} %</b><span>invertidas</span></div></div>
      <div class="grp"><span>Las que más salen</span></div><div class="pad2">${top.map(([id, n]) => { const c = cardOf(id); return c ? `<button class="link" data-go="${IDX.a[id] ? "a" : "n"}:${id}"><b>${esc(c.n)}</b><i>${n} ${n === 1 ? "vez" : "veces"}</i></button>` : ""; }).join("")}</div>
      <div class="grp"><span>Reparto</span></div><div class="dia-bars">${Object.entries(palos).map(([k, n]) => `<div><span>${pn[k]}</span><i style="width:${tot ? n / tot * 100 : 0}%"></i><b>${n}</b></div>`).join("")}</div>
      <p class="hint">Con pocas tiradas, las repeticiones son puro azar: en 22 cartas, que una salga dos veces en diez tiradas es lo esperable.</p>
      <div class="grp"><span>Tus tiradas</span></div>
      ${DIA.map((e, i) => `<div class="nb dia-e"><div class="h"><i>${new Date(e.ts).toLocaleString("es", {dateStyle:"medium", timeStyle:"short"})}</i><b>${esc(TIRADAS[e.t]?.n || e.t)}</b><button class="x" data-del="${i}" aria-label="Borrar la tirada">✕</button></div>
        <div class="dia-c">${e.cards.map(c => { const k = cardOf(c.id); return k ? `<button class="cl" data-go="${IDX.a[c.id] ? "a" : "n"}:${c.id}">${esc(c.pos)}: ${esc(k.n)}${c.inv ? " (inv.)" : ""}</button>` : ""; }).join("")}</div>
        <textarea data-note="${i}" placeholder="¿Qué te sugirió?">${esc(e.note)}</textarea></div>`).join("")}
      <div class="chips"><button id="diaExp">Exportar markdown</button><button id="diaClr">Vaciar el diario</button></div>`
    : `<div class="ds-acts tir-acts"><button class="btn pri" data-tir="1">Hacer una tirada</button></div><p class="hint">Aún no hay tiradas guardadas.</p>`}`;
  const B = $("#panelB");
  B.onclick = e => {
    const b = e.target.closest("[data-go],[data-del],[data-tir],#diaExp,#diaClr"); if (!b) return;
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.tir){ togglePanel("tirada", true); return; }
    if (b.dataset.del){ if (confirm("¿Borrar esta tirada del diario?")){ DIA.splice(+b.dataset.del, 1); diaSave(); renderDiario(); } return; }
    if (b.id === "diaClr"){ if (confirm("¿Vaciar el diario? Se borrarán todas las tiradas y notas.")){ DIA.length = 0; diaSave(); renderDiario(); } return; }
    if (b.id === "diaExp"){
      const md = "# Diario de tiradas · Arcanum\n\n" + DIA.map(e => `## ${new Date(e.ts).toLocaleString("es")} · ${TIRADAS[e.t]?.n || e.t}\n\n${e.cards.map(c => `- ${c.pos}: ${cardOf(c.id)?.n || c.id}${c.inv ? " (invertida)" : ""}`).join("\n")}\n\n${e.note || ""}\n`).join("\n");
      descargar(new Blob([md], {type:"text/markdown"}), "diario-tiradas-arcanum.md");
    }
  };
  B.oninput = e => { const i = e.target.dataset.note; if (i != null){ DIA[+i].note = e.target.value; diaSave(); } };
}
function descargar(blob, name){
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ═══════════════ COMPARAR MAZOS ═══════════════ */
const RWS_N = ["Fool", "Magician", "High Priestess", "Empress", "Emperor", "Hierophant", "Lovers", "Chariot", "Strength", "Hermit", "Wheel of Fortune", "Justice", "Hanged Man", "Death", "Temperance", "Devil", "Tower", "Star", "Moon", "Sun", "Judgement", "World"];
const MARS_NUM = {fuerza:11, justicia:8};
const VIS_N = {loco:"00-fool", mago:"01-magician", sacerdotisa:"02-popess", emperatriz:"03-empress", emperador:"04-emperor", hierofante:"05-pope", enamorados:"06-love", carro:"07-chariot", justicia:"08-justice", ermitano:"09-time", rueda:"10-fortune", fuerza:"11-fortitude", colgado:"12-traitor", muerte:"13-death", templanza:"14-temperance", estrella:"17-star", luna:"18-moon", sol:"19-sun", juicio:"20-judgment", mundo:"21-world"};
const RWS_P = {bastos:"Wands", copas:"Cups", espadas:"Swords", oros:"Pentacles"}, VIS_P = {bastos:"staves", copas:"cups", espadas:"swords", oros:"coins"};
const VIS_MISS = new Set(["oros-12", "copas-14", "espadas-3"]);
const cfile = (f, w = 360) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${w}`;
const cpage = f => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
function mazoImgs(id){
  const a = IDX.a[id];
  if (a){
    const i = D.tar.indexOf(a), n = String(i).padStart(2, "0"), mn = MARS_NUM[id] ?? i;
    return [
      {d:"Visconti-Sforza", y:"h. 1450", f:VIS_N[id] ? `Visconti-sforza-${VIS_N[id]}.jpg` : null, why:"El Diablo y la Torre del mazo Visconti-Sforza se perdieron: no se conserva ningún ejemplar."},
      {d:"Marsella · Jean Dodal", y:"h. 1701", f:id === "loco" ? "Jean Dodal Tarot trump Fool.jpg" : `Jean Dodal Tarot trump ${String(mn).padStart(2, "0")}.jpg`},
      {d:"Rider-Waite-Smith", y:"1909", f:`Rws1909 - ${n} ${RWS_N[i]}.jpeg`}];
  }
  const m = IDX.n[id]; if (!m) return [];
  const vk = `${m.p}-${m.num}`, vn = m.num === 1 ? "01-ace" : m.num === 2 ? "02-deuce" : m.num <= 10 ? String(m.num).padStart(2, "0") : `${m.num}-${["knave", "knight", "queen", "king"][m.num - 11]}`;
  return [
    {d:"Visconti-Sforza", y:"h. 1450", f:VIS_MISS.has(vk) ? null : `Bembo-Visconti-tarot-${VIS_P[m.p]}-${vn}.jpg`, why:"Esta carta del mazo Visconti-Sforza no se ha conservado."},
    {d:"Rider-Waite-Smith", y:"1909", f:`Rws1909 - ${RWS_P[m.p]} ${String(m.num).padStart(2, "0")}.jpeg`}];
}
function mazosHTML(id, small){
  return `<div class="mz${small ? " sm" : ""}">${mazoImgs(id).map(x => `<figure>${x.f ? `<a href="${cpage(x.f)}" target="_blank" rel="noopener" title="Ver en Wikimedia Commons"><img src="${cfile(x.f, small ? 240 : 360)}" alt="${esc(x.d)}" loading="lazy" onerror="this.closest('figure').classList.add('err')"></a>` : `<div class="mz-no">${esc(x.why)}</div>`}<figcaption><b>${esc(x.d)}</b><span>${esc(x.y)}</span></figcaption></figure>`).join("")}</div>`;
}
let MZ = "mago";
function renderMazos(){
  const c = cardOf(MZ);
  $("#panelB").innerHTML = `<p class="hint">La misma carta en tres momentos de la historia del tarot: el mazo pintado para los duques de Milán, el modelo de Marsella grabado en madera y el mazo de Waite y Pamela Colman Smith. Las tres versiones son de dominio público; las imágenes vienen de Wikimedia Commons.</p>
    <div class="fld"><select id="mzS" class="fsel" aria-label="Carta">${D.tar.map(a => `<option value="${a.id}"${a.id === MZ ? " selected" : ""}>${esc(a.r.split(" ")[0])} · ${esc(a.n)}</option>`).join("")}${Object.keys(D.men.palos).map(p => `<optgroup label="${esc(D.men.palos[p].n)}">${D.men.cartas.filter(m => m.p === p).map(m => `<option value="${m.id}"${m.id === MZ ? " selected" : ""}>${esc(m.n)}</option>`).join("")}</optgroup>`).join("")}</select></div>
    <div class="cal-h"><button class="btn" data-mz="-1" aria-label="Carta anterior">‹</button><h3>${esc(c.n)}</h3><button class="btn" data-mz="1" aria-label="Carta siguiente">›</button></div>
    ${mazosHTML(MZ)}
    <div class="ds-acts tir-acts"><button class="btn pri" data-go="${IDX.a[MZ] ? "a" : "n"}:${MZ}">Abrir la ficha</button></div>
    <p class="hint">${IDX.a[MZ] ? "Fíjate en el orden: en Marsella la Justicia es el VIII y la Fuerza el XI; Waite los intercambió en 1909 para ajustarlos a las atribuciones astrológicas de la Golden Dawn." : "Los mazos antiguos muestran en las cartas numeradas solo los símbolos del palo; Pamela Colman Smith fue la primera en ilustrar las 56 con escenas."}</p>`;
  const ids = [...D.tar.map(a => a.id), ...D.men.cartas.map(m => m.id)];
  $("#mzS").onchange = e => { MZ = e.target.value; renderMazos(); };
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-mz],[data-go]"); if (!b) return;
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    MZ = ids[(ids.indexOf(MZ) + +b.dataset.mz + ids.length) % ids.length]; renderMazos();
  };
}

/* ═══════════════ GLOSARIO ═══════════════ */
let GLRX = null;
function glInit(){
  if (!D.glo) return;
  const vs = D.glo.flatMap((g, i) => g.v.map(v => [v, i])).sort((a, b) => b[0].length - a[0].length);
  GLRX = {re:new RegExp(`(?<![\\p{L}])(${vs.map(v => v[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?![\\p{L}])`, "giu"), map:Object.fromEntries(vs.map(([v, i]) => [norm(v), i]))};
}
function glLink(root){
  if (!GLRX || localStorage.getItem("arcanum.gl") === "0") return;
  const seen = new Set();
  root.querySelectorAll(".ds-sec p, .ds-sec li, .sub").forEach(el => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (w.nextNode()) if (!w.currentNode.parentElement.closest("button,a,abbr")) nodes.push(w.currentNode);
    nodes.forEach(n => {
      const t = n.nodeValue; GLRX.re.lastIndex = 0; let m, last = 0, frag = null;
      while ((m = GLRX.re.exec(t))){
        const i = GLRX.map[norm(m[1])]; if (i == null || seen.has(i)) continue;
        seen.add(i); frag ||= document.createDocumentFragment();
        frag.append(t.slice(last, m.index));
        const ab = document.createElement("abbr"); ab.className = "gl"; ab.dataset.gl = i; ab.tabIndex = 0; ab.textContent = m[1]; frag.append(ab);
        last = m.index + m[1].length;
      }
      if (frag){ frag.append(t.slice(last)); n.replaceWith(frag); }
    });
  });
}
let GLQ = "";
function renderGlosario(){
  const q = norm(GLQ), gs = D.glo.filter(g => !q || norm(g.t + " " + g.d).includes(q)).sort((a, b) => a.t.localeCompare(b.t, "es"));
  const on = localStorage.getItem("arcanum.gl") !== "0";
  $("#panelB").innerHTML = `<p class="hint">Términos que aparecen en las fichas. En los textos se subrayan con puntos: pasa el ratón o tócalos para ver la definición.</p>
    <div class="fld"><input id="glQ" type="search" placeholder="Buscar un término…" value="${esc(GLQ)}"></div>
    <div class="chips"><button class="${on ? "on" : ""}" id="glT">${on ? "✓ " : ""}Subrayar términos en las fichas</button></div>
    <div class="gl-l">${gs.map(g => `<div class="gl-i vz-r"><b>${esc(g.t)}</b><p>${esc(g.d)}</p></div>`).join("") || '<p class="hint">Ningún término coincide.</p>'}</div>`;
  $("#glQ").oninput = e => { GLQ = e.target.value; const p = e.target.selectionStart; renderGlosario(); const i = $("#glQ"); i.focus(); i.setSelectionRange(p, p); };
  $("#glT").onclick = () => { localStorage.setItem("arcanum.gl", on ? "0" : "1"); renderGlosario(); };
}

/* ═══════════════ FRAGMENTO DEL DÍA ═══════════════ */
const FRAG = [
  ["Lo que está abajo es como lo que está arriba, y lo que está arriba es como lo que está abajo, para obrar los milagros de una sola cosa.", "Tabla de Esmeralda", "versión latina medieval", "x:esmeralda"],
  ["Si no te haces igual a Dios, no puedes comprender a Dios: lo semejante solo es comprendido por lo semejante.", "Corpus Hermeticum", "tratado XI", "x:corpus"],
  ["Gran milagro es el hombre, Asclepio, un ser digno de reverencia y de honra.", "Asclepio", "§ 6", "x:asclepio"],
  ["Nunca el ojo habría visto el sol si no se hubiera hecho semejante al sol; tampoco el alma vería la belleza si no se hiciera bella.", "Plotino", "Enéadas I, 6, 9", "x:enneadas"],
  ["No te he dado, Adán, ni un lugar fijo, ni un rostro propio, ni una función peculiar, para que el lugar, el rostro y la función que desees los tengas según tu voluntad y tu juicio.", "Pico della Mirandola", "Discurso sobre la dignidad del hombre, 1486", "p:pico"],
  ["Todas las cosas son veneno y nada existe sin veneno; solo la dosis hace que algo no sea veneno.", "Paracelso", "Septem Defensiones, 1538", "p:paracelso"],
  ["Hay tres clases de mundo, el elemental, el celeste y el intelectual, y cada inferior es gobernado por su superior y recibe su influjo.", "Agrippa", "De occulta philosophia, libro I, cap. 1", "x:occulta"],
  ["Si las puertas de la percepción se depurasen, todo aparecería ante el hombre tal cual es: infinito.", "William Blake", "El matrimonio del cielo y el infierno, 1790", "p:blake"],
  ["Para llegar al santuario hacen falta cuatro cosas: saber, osar, querer y callar.", "Éliphas Lévi", "Dogma y ritual de la alta magia, 1856", "x:dogma"],
  ["Haz tu voluntad será toda la Ley.", "Aleister Crowley", "El libro de la Ley, I, 40 (1904)", "x:legis"],
  ["Amor es la ley, amor bajo voluntad.", "Aleister Crowley", "El libro de la Ley, I, 57 (1904)", "x:legis"],
  ["No hay religión más elevada que la verdad.", "Sociedad Teosófica", "lema adoptado por Blavatsky", "p:blavatsky"],
  ["Hay más cosas en el cielo y en la tierra, Horacio, de las que sueña tu filosofía.", "William Shakespeare", "Hamlet, acto I, 1603", null],
  ["Dos almas, ¡ay!, habitan en mi pecho, y una quiere separarse de la otra.", "Goethe", "Fausto I, 1808", "o:faustogoethe"],
  ["El tiempo es una imagen móvil de la eternidad.", "Platón", "Timeo, 37d", null],
  ["Conócete a ti mismo.", "Inscripción del templo de Apolo", "Delfos", null],
  ["Las cosas se desmoronan; el centro no se sostiene.", "W. B. Yeats", "El segundo advenimiento, 1920", "o:segundoadvenimiento"],
  ["Conocerás, en lo que es lícito al hombre, que la naturaleza es en todo semejante a sí misma.", "Versos de oro pitagóricos", "vv. 52–53", "p:pitagoras"],
  ["Todo el mundo exterior visible, con todo su ser, es una signatura o figura del mundo interior espiritual.", "Jakob Böhme", "De signatura rerum, 1622", "p:bohme"],
  ["El zodiaco y los planetas no obligan; inclinan.", "Máxima escolástica", "«astra inclinant, non necessitant»", null]
];
function fragHoy(){ const d = new Date().toISOString().slice(0, 10), s = [...d].reduce((a, c) => (a * 33 + c.charCodeAt(0)) >>> 0, 11); return FRAG[s % FRAG.length]; }
function fragHTML(){
  const f = fragHoy();
  return `<figure class="frag"><span class="lb">Fragmento del día</span><blockquote>«${esc(f[0])}»</blockquote><figcaption>${f[3] ? `<button class="cl" data-fgo="${f[3]}">${esc(f[1])}</button>` : esc(f[1])} · ${esc(f[2])}</figcaption>
    <div class="frag-a">${canVoz ? `<button class="btn" data-fvoz="1">${IC_VOZ} escuchar</button>` : ""}<span>Textos de dominio público en traducción libre.</span></div></figure>`;
}
function fragBind(root){
  root.querySelector("[data-fvoz]")?.addEventListener("click", e => { e.stopPropagation(); const f = fragHoy(); vozStop(); const u = new SpeechSynthesisUtterance(f[0] + ". " + f[1] + "."); u.lang = "es-ES"; const v = vozVoices().sort((a, b) => vozRank(b) - vozRank(a))[0]; if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); });
  root.querySelector("[data-fgo]")?.addEventListener("click", e => { e.stopPropagation(); const [k, id] = e.currentTarget.dataset.fgo.split(":"); if (!$("#idx").hidden) closeIdx(); open(k, id); });
}

/* ═══════════════ LINAJES ═══════════════ */
let LIN = {root:"crowley", inf:false};
function linEdges(){ return D.vin.v.filter(v => v[2] === "maestro" || (LIN.inf && v[2] === "influencia")); }
function linDesc(id, E, seen = new Set([id]), d = 0){
  if (d > 6) return [];
  return E.filter(v => v[0] === id && !seen.has(v[1])).map(v => { seen.add(v[1]); return {id:v[1], v, ch:linDesc(v[1], E, seen, d + 1)}; });
}
function linAsc(id, E){
  const out = [], seen = new Set([id]); let cur = id;
  for (let i = 0; i < 8; i++){ const v = E.find(v => v[1] === cur && v[2] === "maestro" && !seen.has(v[0])) || E.find(v => v[1] === cur && !seen.has(v[0])); if (!v) break; out.unshift({id:v[0], v}); seen.add(v[0]); cur = v[0]; }
  return out;
}
const linCount = n => n.ch.reduce((a, c) => a + 1 + linCount(c), 0);
function renderLinajes(){
  const E = linEdges(), ids = [...new Set(E.flatMap(v => [v[0], v[1]]))].filter(id => IDX.p[id]);
  if (!ids.includes(LIN.root)) LIN.root = ids[0];
  const roots = ids.filter(id => E.some(v => v[0] === id)).map(id => [id, linCount({ch:linDesc(id, E)})]).sort((a, b) => b[1] - a[1]);
  const tops = roots.filter(([id]) => !E.some(v => v[1] === id)).slice(0, 8);
  const node = (n, d) => { const p = IDX.p[n.id], c = IDX.c[p.corr[0]]?.c || "#999";
    return `<li><div class="lin-n"><button class="link" data-go="p:${p.id}"><span class="k" style="background:${c}"></span><b>${esc(p.n)}</b><i>${esc(p.a || "")}</i></button>${n.v ? `<span class="lin-v${n.v[2] === "influencia" ? " inf" : ""}">${esc(n.v[3])}</span>` : ""}</div>${n.ch.length ? `<ul>${n.ch.map(c => node(c, d + 1)).join("")}</ul>` : ""}</li>`; };
  const tree = {id:LIN.root, ch:linDesc(LIN.root, E)}, asc = linAsc(LIN.root, E);
  $("#panelB").innerHTML = `<p class="hint">Quién enseñó, inició o formó a quién. Elige una figura para ver sus discípulos y, hacia arriba, de quién procede. Las líneas de influencia indirecta pueden añadirse aparte.</p>
    <div class="fld"><select id="linS" class="fsel" aria-label="Figura">${ids.map(id => IDX.p[id]).sort((a, b) => a.n.localeCompare(b.n, "es")).map(p => `<option value="${p.id}"${p.id === LIN.root ? " selected" : ""}>${esc(p.n)}</option>`).join("")}</select></div>
    <div class="chips"><button class="${LIN.inf ? "" : "on"}" data-inf="0">Maestro y discípulo</button><button class="${LIN.inf ? "on" : ""}" data-inf="1">Con influencias</button></div>
    <div class="grp"><span>Grandes linajes</span></div><div class="chips">${tops.map(([id, n]) => `<button class="${id === LIN.root ? "on" : ""}" data-root="${id}">${esc(IDX.p[id].n)} · ${n}</button>`).join("")}</div>
    ${asc.length ? `<div class="grp"><span>Procede de</span></div><div class="lin-asc">${asc.map(a => `<button class="cl" data-root="${a.id}">${esc(IDX.p[a.id].n)}</button>`).join(" → ")} → <b>${esc(IDX.p[LIN.root].n)}</b></div>` : ""}
    <div class="grp"><span>Descendencia · ${linCount(tree)}</span></div>
    <ul class="lin">${node(tree, 0)}</ul>
    ${tree.ch.length ? "" : '<p class="hint">No hay discípulos registrados en el atlas para esta figura. Prueba «Con influencias».</p>'}
    <div class="ds-acts tir-acts"><button class="btn" data-red="${LIN.root}">Ver en la red</button></div>`;
  $("#linS").onchange = e => { LIN.root = e.target.value; renderLinajes(); };
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-go],[data-root],[data-inf],[data-red]"); if (!b) return;
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.red){ S.gcorr.clear(); setView("red"); centerNode(b.dataset.red); return; }
    if (b.dataset.root) LIN.root = b.dataset.root;
    if (b.dataset.inf) LIN.inf = b.dataset.inf === "1";
    renderLinajes();
  };
}

/* ═══════════════ CRONOLOGÍA ANIMADA SOBRE EL MAPA ═══════════════ */
const PLAY = {on:false, t:null, ev:null, pulse:null, t0:0};
function playToggle(){
  PLAY.on = !PLAY.on;
  if (PLAY.on){
    if (S.year == null || S.year >= 2000) S.year = -600;
    PLAY.t = setInterval(playStep, 140);
  } else { clearInterval(PLAY.t); }
  legend(); dirty = true;
}
function playStep(){
  if (S.view !== "mapa" || S.year == null){ PLAY.on = false; clearInterval(PLAY.t); legend(); return; }
  S.year += S.year < 1000 ? 10 : 5;
  if (S.year >= 2000){ S.year = 2000; PLAY.on = false; clearInterval(PLAY.t); legend(); }
  const r = $("#yrR"); if (r){ r.value = S.year; $("#yrV").textContent = yr(S.year); }
  $("#stInfo").textContent = yearInfo();
  const ev = D.cro.filter(e => e[0] <= S.year && e[0] > S.year - (S.year < 1000 ? 40 : 15)).pop();
  if (ev && ev !== PLAY.ev){
    PLAY.ev = ev;
    const l = ev[3] && IDX.l[ev[3]], p = ev[2].map(id => IDX.p[id]).find(Boolean), at = l ? {lon:l.lon, lat:l.lat} : p ? p.lg : null;
    PLAY.pulse = at; PLAY.t0 = performance.now();
    playCap(ev);
  }
  dirty = true;
}
function playCap(ev){
  let c = $("#playCap");
  if (!c){ document.getElementById("app").insertAdjacentHTML("beforeend", `<div class="playcap" id="playCap" aria-live="polite"></div>`); c = $("#playCap"); }
  c.hidden = !ev; if (!ev) return;
  c.innerHTML = `<b>${yr(ev[0])}</b><span>${esc(ev[1])}</span>`;
}
function drawPulse(){
  if (S.view !== "mapa" || !PLAY.pulse || S.year == null) return;
  const dt = (performance.now() - PLAY.t0) / 1000; if (dt > 4) return;
  const [x, y] = toS(mx(PLAY.pulse.lon), my(PLAY.pulse.lat));
  for (let i = 0; i < 2; i++){
    const k = ((dt + i * .6) % 1.2) / 1.2;
    ctx.beginPath(); ctx.arc(x, y, 6 + k * 34, 0, 7); ctx.strokeStyle = `rgba(243,213,140,${(1 - k) * .8})`; ctx.lineWidth = 1.5; ctx.stroke();
  }
  dirty = true;
}

/* ═══════════════ AJUSTES ═══════════════ */
const PREF = Object.assign({tema:"noche", letra:1, mov:"auto", pv:true, lang:"es"}, JSON.parse(localStorage.getItem("arcanum.pref") || "{}"));
const prefSave = () => localStorage.setItem("arcanum.pref", JSON.stringify(PREF));
function prefApply(){
  const b = document.body;
  b.classList.toggle("perg", PREF.tema === "perg");
  b.classList.toggle("rm", PREF.mov === "on" || (PREF.mov === "auto" && matchMedia("(prefers-reduced-motion: reduce)").matches));
  document.documentElement.style.setProperty("--uiz", PREF.letra);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", PREF.tema === "perg" ? "#f4f8f6" : "#0e1844");
}
function renderAjustes(){
  const ch = (k, opts) => `<div class="chips">${opts.map(([v, n]) => `<button class="${String(PREF[k]) === String(v) ? "on" : ""}" data-pk="${k}" data-pv="${v}">${n}</button>`).join("")}</div>`;
  const c = ciudadActual();
  $("#panelB").innerHTML = `<p class="hint">Preferencias de lectura y de accesibilidad. Se guardan en este navegador.</p>
    <div class="grp"><span>Tema</span></div>${ch("tema", [["noche", "Noche"], ["perg", "Día (claro)"]])}
    <div class="grp"><span>Tamaño de letra de los paneles</span></div>${ch("letra", [[0.92, "Pequeña"], [1, "Normal"], [1.12, "Grande"], [1.25, "Muy grande"]])}
    <div class="grp"><span>Animaciones</span></div>${ch("mov", [["auto", "Según el sistema"], ["on", "Reducir"], ["off", "Mostrar"]])}
    <div class="grp"><span>Ayudas</span></div>${ch("pv", [[true, "Vista previa al pasar el ratón"], [false, "Sin vista previa"]])}
    <div class="chips"><button class="${localStorage.getItem("arcanum.gl") !== "0" ? "on" : ""}" id="ajGl">Subrayar términos del glosario</button></div>
    <div class="grp"><span>Idioma de la interfaz</span></div>${ch("lang", [["es", "Español"], ["en", "English"]])}
    <p class="hint">En inglés se traducen los menús, los botones y los títulos. Las fichas, los textos y la voz de lectura siguen en español.</p>
    <div class="grp"><span>Lugar para las horas y el calendario</span></div>
    <div class="fld cn-f"><div>${ciudadSel("ajC", c)}</div><div><button class="btn" id="ajGeo">Mi ubicación</button></div></div>
    <div class="grp"><span>Teclado</span></div>
    <p class="hint"><strong>Ctrl + K</strong> índice · <strong>/</strong> buscar · <strong>1 2 3</strong> vistas · <strong>L</strong> escuchar la ficha · <strong>Esc</strong> cerrar · <strong>Tab</strong> recorre todos los controles. El mapa y la red se manejan con ratón o con el dedo; todo su contenido está también en las listas de Figuras, Lugares y Linajes.</p>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-pk],#ajGl,#ajGeo"); if (!b) return;
    if (b.id === "ajGl"){ localStorage.setItem("arcanum.gl", localStorage.getItem("arcanum.gl") === "0" ? "1" : "0"); renderAjustes(); return; }
    if (b.id === "ajGeo"){ miUbicacion(l => { localStorage.setItem(cityKey, JSON.stringify(l)); renderAjustes(); }); return; }
    const k = b.dataset.pk, v = b.dataset.pv;
    PREF[k] = k === "letra" ? +v : k === "pv" ? v === "true" : v; prefSave();
    if (k === "lang"){ location.reload(); return; }
    prefApply(); renderAjustes();
  };
  $("#ajC").onchange = e => { const v = ciudadDe(e.target.value); if (v) localStorage.setItem(cityKey, JSON.stringify(v)); };
}

/* ═══════════════ VISTA PREVIA DE ENLACES ═══════════════ */
const PVT = {t:null, el:null};
function prevData(k, id){
  try {
    if (k === "p"){ const p = IDX.p[id]; return {c:"Figura", t:p.n, s:p.a + " · " + p.rol, d:s1(p.res), img:THUMB[id]}; }
    if (k === "l"){ const l = IDX.l[id]; return {c:"Lugar", t:l.n, s:l.pais, d:s1(l.res)}; }
    if (k === "s"){ const s = IDX.s[id]; return {c:"Símbolo", t:s.n, d:s1(s.sig), svg:svgSym(s)}; }
    if (k === "t"){ const t = IDX.t[id]; return {c:"Teoría", t:t.n, d:s1(t.tesis)}; }
    if (k === "a"){ const a = IDX.a[id], i = D.tar.indexOf(a); return {c:"Arcano " + a.r, t:a.n, s:a.atr + " · " + a.letra, d:first(a.sig) + ".", img:cfile(`Rws1909 - ${String(i).padStart(2, "0")} ${RWS_N[i]}.jpeg`, 120)}; }
    if (k === "n"){ const m = IDX.n[id]; return {c:"Arcano menor", t:m.n, s:m.gd, d:s1(m.sig || ""), img:cfile(`Rws1909 - ${RWS_P[m.p]} ${String(m.num).padStart(2, "0")}.jpeg`, 120)}; }
    if (k === "x"){ const x = IDX.x[id]; return {c:"Texto", t:x.n, s:x.f + " · " + x.au, d:s1(x.res)}; }
    if (k === "f"){ const f = IDX.f[id]; return {c:"Sefirá", t:f.k + " · " + f.n, s:f.esf, d:s1(f.res)}; }
    if (k === "o"){ const o = IDX.o[id]; return {c:OT[o.t].n, t:o.n, s:o.y + " · " + o.au, d:s1(o.res || o.inf)}; }
    if (k === "z"){ const t = id[0], r = id.slice(2);
      if (t === "s"){ const s = D.astro.signos.find(x => x.id === r); return {c:"Signo", t:s.g + " " + s.n, s:s.fechas + " · " + s.el, d:s.clave}; }
      if (t === "p"){ const p = D.astro.planetas.find(x => x.id === r); return {c:"Planeta", t:p.g + " " + p.n, s:p.clave, d:s1(p.desc || "")}; }
      const h = D.astro.casas.find(x => String(x.num) === r); return {c:"Casa", t:"Casa " + roman(h.num) + " · " + h.lat, s:h.tipo, d:s1(h.sig)}; }
  } catch { return null; }
  return null;
}
function pvShow(el, data){
  if (!data) return;
  let p = $("#pv"); if (!p){ document.body.insertAdjacentHTML("beforeend", `<div class="pv" id="pv" role="tooltip" hidden></div>`); p = $("#pv"); }
  p.innerHTML = `${data.img ? `<img src="${esc(data.img)}" alt="" onerror="this.remove()">` : data.svg ? `<span class="pv-s">${data.svg}</span>` : ""}<div><span class="lb">${esc(data.c)}</span><b>${esc(data.t)}</b>${data.s ? `<i>${esc(data.s)}</i>` : ""}<p>${esc(data.d)}</p></div>`;
  p.hidden = false;
  const r = el.getBoundingClientRect(), w = p.offsetWidth, h = p.offsetHeight;
  let x = r.left, y = r.bottom + 8;
  if (x + w > innerWidth - 8) x = innerWidth - w - 8;
  if (y + h > innerHeight - 8) y = r.top - h - 8;
  p.style.left = Math.max(8, x) + "px"; p.style.top = Math.max(8, y) + "px";
  PVT.el = el;
}
function pvHide(){ clearTimeout(PVT.t); const p = $("#pv"); if (p) p.hidden = true; PVT.el = null; }
function glData(el){ const g = D.glo?.[+el.dataset.gl]; return g && {c:"Glosario", t:g.t, d:g.d}; }
function initPreview(){
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  document.addEventListener("mouseover", e => {
    if (!fine) return;
    const el = e.target.closest("[data-go],abbr.gl,[data-ik][data-iid]");
    if (!el || el === PVT.el || el.closest("#pv")) return;
    pvHide();
    if (el.matches("abbr.gl")){ PVT.t = setTimeout(() => pvShow(el, glData(el)), 150); return; }
    if (!PREF.pv) return;
    const [k, id] = el.dataset.go ? el.dataset.go.split(":") : [el.dataset.ik, el.dataset.iid];
    if (S.sel && S.sel.k === k && S.sel.id === id) return;
    PVT.t = setTimeout(() => pvShow(el, prevData(k, id)), 450);
  });
  document.addEventListener("mouseout", e => { if (PVT.el && !PVT.el.contains(e.relatedTarget)) pvHide(); else if (!PVT.el) clearTimeout(PVT.t); });
  document.addEventListener("focusin", e => { if (e.target.matches?.("abbr.gl")) pvShow(e.target, glData(e.target)); });
  document.addEventListener("focusout", e => { if (e.target.matches?.("abbr.gl")) pvHide(); });
  document.addEventListener("click", e => { const g = e.target.closest("abbr.gl"); if (g){ PVT.el === g ? pvHide() : pvShow(g, glData(g)); } else pvHide(); }, true);
  document.addEventListener("scroll", pvHide, true);
  document.addEventListener("keydown", e => { if (e.key === "Escape") pvHide(); });
}

/* ═══════════════ COMPARTIR COMO IMAGEN ═══════════════ */
async function shareCard(o){
  await document.fonts?.ready;
  const W = 1080, H = 1350, c = document.createElement("canvas"); c.width = W; c.height = H;
  const x = c.getContext("2d"), perg = PREF.tema === "perg";
  const bg = perg ? "#f4f8f6" : "#152258", fg = perg ? "#141f55" : "#f2f1e6", au = perg ? "#a8321d" : "#f0b93b", dim = perg ? "#4c588c" : "#c5cdea";
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  x.strokeStyle = au; x.globalAlpha = .55; x.lineWidth = 2; x.strokeRect(48, 48, W - 96, H - 96); x.globalAlpha = .25; x.strokeRect(62, 62, W - 124, H - 124); x.globalAlpha = 1;
  // emblema
  x.save(); x.translate(W / 2, 190); x.strokeStyle = au; x.lineWidth = 2.5;
  x.beginPath(); x.arc(0, 0, 54, 0, 7); x.stroke(); x.beginPath(); x.moveTo(0, -46); x.lineTo(40, 23); x.lineTo(-40, 23); x.closePath(); x.stroke(); x.beginPath(); x.arc(0, 0, 13, 0, 7); x.stroke(); x.restore();
  const wrap = (t, font, maxW, lh, y, color, maxL = 99, align = "center") => {
    x.font = font; x.fillStyle = color; x.textAlign = align; const words = String(t).split(/\s+/), lines = []; let l = "";
    for (const w of words){ const tt = l ? l + " " + w : w; if (x.measureText(tt).width > maxW && l){ lines.push(l); l = w; } else l = tt; } if (l) lines.push(l);
    const out = lines.slice(0, maxL); if (lines.length > maxL) out[maxL - 1] = out[maxL - 1].replace(/\s*\S*$/, "") + "…";
    out.forEach((s, i) => x.fillText(s, align === "center" ? W / 2 : 130, y + i * lh)); return y + out.length * lh;
  };
  x.letterSpacing = "8px"; let y = wrap((o.tag || ""), "500 26px 'Alegreya Sans', sans-serif", 820, 36, 320, au, 2); x.letterSpacing = "0px";
  y = wrap(o.title, "600 92px 'Alegreya', serif", 860, 96, y + 70, fg, 3);
  if (o.sub) y = wrap(o.sub, "italic 500 40px 'Alegreya', serif", 840, 50, y + 20, dim, 2);
  x.strokeStyle = au; x.globalAlpha = .5; x.beginPath(); x.moveTo(W / 2 - 60, y + 30); x.lineTo(W / 2 + 60, y + 30); x.stroke(); x.globalAlpha = 1;
  if (o.lines) o.lines.forEach((l, i) => { wrap(l[0].toUpperCase(), "500 24px 'Alegreya Sans', sans-serif", 820, 30, y + 100 + i * 120, au, 1); wrap(l[1], "600 46px 'Alegreya', serif", 860, 52, y + 140 + i * 120, fg, 1); });
  else if (o.body) wrap(o.body, "500 38px 'Alegreya', serif", 820, 54, y + 100, fg, Math.max(3, Math.floor((H - 200 - y - 100) / 54)));
  x.letterSpacing = "10px"; wrap("Arcanum", "600 34px 'Alegreya', serif", 800, 40, H - 132, au, 1); x.letterSpacing = "4px";
  wrap("Atlas de lo oculto", "500 18px 'Alegreya Sans', sans-serif", 800, 24, H - 96, dim, 1); x.letterSpacing = "0px";
  const blob = await new Promise(r => c.toBlob(r, "image/png")), name = "arcanum-" + norm(o.title).replace(/[^a-z0-9]+/g, "-").slice(0, 40) + ".png";
  const file = new File([blob], name, {type:"image/png"});
  if (navigator.canShare?.({files:[file]}) && matchMedia("(pointer: coarse)").matches){ try { await navigator.share({files:[file], title:o.title, url:o.url}); return; } catch {} }
  descargar(blob, name);
}
function shareDs(){
  const B = $("#dsB");
  shareCard({tag:B.querySelector(".ds-tag")?.textContent || $("#dsT").textContent, title:B.querySelector("h2")?.textContent || "Arcanum",
    sub:B.querySelector(".ds-t .sub")?.innerText.split("\n")[0], body:B.querySelector(".ds-sec p")?.textContent || "", url:location.href});
}

/* ═══════════════ RECIENTES ═══════════════ */
const REC = JSON.parse(localStorage.getItem("arcanum.rec") || "[]");
function recPush(k, id){
  if (k === "w") return;
  const t = $("#dsB h2")?.textContent || id, i = REC.findIndex(r => r.k === k && r.id === id);
  if (i >= 0) REC.splice(i, 1);
  REC.unshift({k, id, t, c:KN[k] || ""}); REC.length = Math.min(REC.length, 8);
  localStorage.setItem("arcanum.rec", JSON.stringify(REC));
}

/* ═══════════════ EXPORTAR A PDF ═══════════════ */
function exportPdf(){
  const base = location.origin + location.pathname;
  const items = S.nb.map(n => {
    const url = n.k === "w" ? n.u : n.k === "r" ? base : n.k === "m" ? `${base}#c=${n.id.replace("|", ",")}` : `${base}#${n.k}=${n.id}`;
    const fs = refsFor(n.k, n.id).map(k => `<li>${esc(citeTxt(D.fu.refs[k]))}</li>`).join("");
    return `<section><p class="k">${esc(KN[n.k] || "")}</p><h2>${esc(n.t)}</h2><p class="u"><a href="${esc(url)}">${esc(url)}</a></p>${n.note ? `<div class="n">${esc(n.note).replace(/\n/g, "<br>")}</div>` : ""}${fs ? `<h3>Fuentes</h3><ul>${fs}</ul>` : ""}</section>`;
  }).join("");
  const dia = DIA.length ? `<h1 class="sub">Diario de tiradas</h1>` + DIA.map(e => `<section><p class="k">${esc(new Date(e.ts).toLocaleString("es"))}</p><h2>${esc(TIRADAS[e.t]?.n || e.t)}</h2><ul>${e.cards.map(c => `<li>${esc(c.pos)}: ${esc(cardOf(c.id)?.n || c.id)}${c.inv ? " (invertida)" : ""}</li>`).join("")}</ul>${e.note ? `<div class="n">${esc(e.note)}</div>` : ""}</section>`).join("") : "";
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Cuaderno Arcanum</title><style>
    @page{margin:18mm} body{font:11pt/1.55 Georgia,"Times New Roman",serif;color:#222} h1{font-size:24pt;letter-spacing:.2em;margin:0 0 4pt} h1.sub{font-size:16pt;margin-top:24pt;page-break-before:always}
    .d{color:#777;font-size:9pt;margin-bottom:18pt} section{border-top:1px solid #bbb;padding:10pt 0;page-break-inside:avoid} .k{font:8pt monospace;letter-spacing:.2em;color:#8a6d2a;margin:0}
    h2{font-size:15pt;margin:2pt 0 4pt} h3{font:8pt monospace;letter-spacing:.2em;color:#777;margin:8pt 0 2pt} .u{font-size:8.5pt;margin:0;word-break:break-all} .u a{color:#555}
    .n{background:#f4efe4;padding:6pt 8pt;margin-top:6pt;white-space:pre-wrap} ul{margin:2pt 0 0 14pt;padding:0} li{font-size:9.5pt}</style></head><body>
    <h1>Arcanum</h1><p class="d">Cuaderno de investigación · ${esc(new Date().toLocaleString("es"))} · ${S.nb.length} fichas</p>${items || "<p>El cuaderno está vacío.</p>"}${dia}</body></html>`;
  const f = document.createElement("iframe"); f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
  document.body.appendChild(f);
  f.onload = () => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000); };
  f.srcdoc = html;
}

/* ═══════════════ IDIOMA: INGLÉS ═══════════════ */
const EN = {
  "Mapa":"Map", "Red":"Network", "Cronología":"Timeline", "Figuras":"Figures", "Lugares":"Places", "Vínculos":"Links", "Símbolos":"Symbols", "Teorías":"Theories", "Atlas de lo oculto":"Atlas of the occult",
  "Personas influyentes":"Influential people", "Conexiones entre figuras":"Connections between figures", "Comparar figuras":"Compare figures", "Corrientes y creencias":"Currents and beliefs", "Árbol de la vida":"Tree of life",
  "Tarot: arcanos, mazos y manuales":"Tarot: arcana, decks and manuals", "Astrología":"Astrology", "El cielo de hoy":"Today's sky", "Biblioteca de textos clave":"Library of key texts", "Cine, literatura, arte y música":"Film, literature, art and music",
  "Recorridos guiados":"Guided tours", "Tirada de tarot":"Tarot spread", "Taller de sigilos":"Sigil workshop", "Tus correspondencias":"Your correspondences", "Pon a prueba tu saber":"Test your knowledge", "Tabla de correspondencias":"Table of correspondences",
  "Búsqueda en la web":"Web search", "Cuaderno de investigación":"Research notebook", "Bibliografía y fuentes":"Bibliography and sources", "Acerca de Arcanum":"About Arcanum", "Índice de secciones · Ctrl+K":"Section index · Ctrl+K",
  "Carta natal":"Birth chart", "Horas planetarias":"Planetary hours", "Calendario del mes":"Monthly calendar", "Comparar mazos":"Compare decks", "Geomancia":"Geomancy", "Calculadora de gematría":"Gematria calculator", "Diario de tiradas":"Spread journal",
  "Linajes de maestros y discípulos":"Lineages of masters and disciples", "Glosario":"Glossary", "Ajustes y accesibilidad":"Settings and accessibility",
  "Índice":"Index", "Vistas":"Views", "Explorar":"Explore", "Saberes":"Knowledge", "Cielo y tiempo":"Sky and time", "Textos y obras":"Texts and works", "Experiencias":"Experiences", "Herramientas":"Tools", "En el atlas":"In the atlas",
  "Abiertas recientemente":"Recently opened", "En tu cuaderno":"In your notebook", "Fragmento del día":"Quote of the day", "Textos de dominio público en traducción libre.":"Public-domain texts, freely translated into Spanish.",
  "Todas las secciones del atlas. Escribe para filtrar o para buscar figuras, lugares, cartas y obras. Atajo: Ctrl + K.":"Every section of the atlas. Type to filter, or to search figures, places, cards and works. Shortcut: Ctrl + K.",
  "¿Qué buscas?":"What are you looking for?", "Buscar figura, lugar, símbolo… o en la web":"Search a figure, place, symbol… or the web", "Nada coincide. Pulsa Intro para buscarlo en la web.":"No match. Press Enter to search the web.",
  "El atlas geográfico de lugares y nacimientos":"The geographic atlas of places and births", "El grafo de vínculos entre figuras":"The graph of links between figures", "La historia de lo oculto, siglo a siglo":"The history of the occult, century by century",
  "Ficha":"Entry", "Escuchar":"Listen", "Guardar en cuaderno":"Save to notebook", "✓ En el cuaderno":"✓ In notebook", "Buscar en la web":"Search the web", "Ver en el árbol":"Show on the tree", "Abrir la ficha":"Open entry", "Imagen":"Image", "Linaje":"Lineage",
  "Significado":"Meaning", "Invertida":"Reversed", "Iconografía":"Iconography", "Historia e interpretación":"History and interpretation", "Relacionado":"Related", "Fuentes":"Sources", "Correspondencias":"Correspondences", "En la tradición":"In the tradition",
  "En los mazos históricos":"In historical decks", "Creencias":"Beliefs", "Obras":"Works", "Vínculos en la red":"Network links", "Lugares relacionados":"Related places", "Arcano mayor":"Major Arcanum", "Arcano menor":"Minor Arcanum", "Sefirá":"Sephirah",
  "Figura":"Figure", "Arcano":"Arcanum", "Corriente":"Current", "Conexión":"Connection", "Comparación":"Comparison", "Astrología ":"Astrology", "Mención":"Mention", "Lugar":"Place", "Símbolo":"Symbol", "Teoría":"Theory", "Texto":"Text", "Obra":"Work", "Signo":"Sign", "Planeta":"Planet", "Casa":"House", "Glosario ":"Glossary",
  "Época":"Era", "Eje temporal":"Time axis", "▶ Reproducir la historia":"▶ Play history", "❚❚ Pausa":"❚❚ Pause", "Nacimiento":"Birthplace", "Arrastra · rueda para acercar · toca un punto":"Drag · scroll to zoom · tap a point", "Arrastra los nodos · → dirección de la influencia":"Drag the nodes · → direction of influence",
  "Tema":"Theme", "Noche":"Night", "Pergamino (claro)":"Parchment (light)", "Tamaño de letra de los paneles":"Panel text size", "Pequeña":"Small", "Normal":"Normal", "Grande":"Large", "Muy grande":"Extra large", "Animaciones":"Animations", "Según el sistema":"Follow system", "Reducir":"Reduce", "Mostrar":"Show",
  "Ayudas":"Reading aids", "Vista previa al pasar el ratón":"Preview on hover", "Sin vista previa":"No preview", "Subrayar términos del glosario":"Underline glossary terms", "Idioma de la interfaz":"Interface language", "Lugar para las horas y el calendario":"Location for hours and calendar", "Mi ubicación":"My location", "Teclado":"Keyboard",
  "En inglés se traducen los menús, los botones y los títulos. Las fichas, los textos y la voz de lectura siguen en español.":"In English, menus, buttons and headings are translated. Entries, texts and the reading voice stay in Spanish.",
  "Preferencias de lectura y de accesibilidad. Se guardan en este navegador.":"Reading and accessibility preferences, stored in this browser.",
  "Letras":"Letters", "Arcanos":"Arcana", "Astros":"Planets", "Senderos":"Paths", "↯ El rayo":"↯ Lightning flash", "∿ La serpiente":"∿ The serpent", "■ Detener":"■ Stop", "Toca una esfera o un sendero para abrir su ficha.":"Tap a sphere or a path to open its entry.",
  "Árbol de la Vida":"Tree of Life", "Sala de símbolos":"Hall of symbols", "Comparar figuras":"Compare figures", "Saltar al índice de secciones":"Skip to the section index", "Modo lectura":"Reading mode", "Ficha anterior":"Previous entry", "Ficha siguiente":"Next entry", "Cerrar":"Close",
  "Hallazgo del día · figura":"Find of the day · figure", "Un recorrido":"A tour", "Exportar markdown":"Export markdown", "Exportar PDF":"Export PDF", "Vaciar":"Clear", "Guardar en el diario":"Save to journal", "✓ En el diario":"✓ In journal", "Destapar todas":"Reveal all", "Barajar de nuevo":"Shuffle again",
  "Trazar de nuevo":"Cast again", "El juez":"The judge", "Las 16 figuras":"The 16 figures", "Las 24 horas":"The 24 hours", "Acontecimientos del mes":"Events this month", "Volver a hoy":"Back to today", "La tríada":"The triad", "Grandes linajes":"Major lineages", "Procede de":"Descends from", "Ver en la red":"Show in network",
  "Maestro y discípulo":"Master and disciple", "Con influencias":"With influences", "No sé la hora":"Unknown time", "Fecha":"Date", "Hora local":"Local time", "Lugar":"Place", "Hebreo":"Hebrew", "Griego":"Greek", "Equivalencias clásicas":"Classic equivalences", "Hacer una tirada":"Draw a spread", "Vaciar el diario":"Clear journal"
};
const EN_DESC = {
  figuras:"Magicians, philosophers and occultists with biography, works and links", influyentes:"Politicians, scientists and artists who practised these ideas", lugares:"Shrines, lodges, residences and mysteries on the map", conexiones:"The shortest path between two figures",
  comparar:"Two figures side by side", corrientes:"Hermeticism, Kabbalah, alchemy, Theosophy, Thelema and more", teorias:"Hypotheses and legends with what research says", simbolos:"The hall of esoteric signs", arbol:"The sephiroth and the 22 interactive paths",
  tarot:"78 arcana, historical decks, manuals and history", astrologia:"Zodiac wheel, signs, planets, houses and aspects", cielo:"The Sun and Moon right now, with phase and signs", corresp:"Planets, metals, days, elements and arcana",
  biblioteca:"Key texts and tarot and astrology manuals", obras:"Film, literature, art, music and decks with links", biblio:"Every academic and primary reference", recorridos:"Narrated journeys across the map", tirada:"Shuffle and turn the cards",
  sigilos:"The methods of Agrippa and Spare", natal:"What tradition associated with a date", prueba:"Ten-question rounds about the atlas", web:"Search Wikipedia and open archives", cuaderno:"Your saved entries with notes", acerca:"What Arcanum is and how to use it",
  carta:"Planets, ascendant, houses and aspects of a birth", horas:"Which planet rules the current hour", calendario:"Moon phases, ingresses, eclipses and the wheel of the year", mazos:"The same card in Visconti, Marseille and Rider-Waite",
  geomancia:"The 16 figures and the geomantic shield", gematria:"Numerical value of Hebrew, Greek and Latin words", diario:"Your saved spreads and their statistics", linajes:"Who taught or initiated whom", glosario:"Key terms with definitions", ajustes:"Theme, text size, motion and language"
};
function i18nTxt(s){
  const t = s.trim(); if (!t) return null;
  if (EN[t]) return s.replace(t, EN[t]);
  const m = t.match(/^(.+?) · (.+)$/); if (m && EN[m[1]]) return s.replace(m[1], EN[m[1]]);
  return null;
}
function i18nNode(root){
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n = root;
  do {
    if (n.nodeType === 3){ const r = i18nTxt(n.nodeValue); if (r != null && r !== n.nodeValue) n.nodeValue = r; }
    else if (n.nodeType === 1) ["placeholder", "aria-label", "title", "data-tip"].forEach(a => { const v = n.getAttribute?.(a); if (v){ const r = i18nTxt(v); if (r != null && r !== v) n.setAttribute(a, r); } });
  } while ((n = w.nextNode()));
}
function initI18n(){
  if (PREF.lang !== "en") return;
  document.documentElement.lang = "en";
  Object.assign(DESC, EN_DESC);
  i18nNode(document.body);
  new MutationObserver(ms => ms.forEach(m => {
    if (m.type === "characterData"){ const r = i18nTxt(m.target.nodeValue); if (r != null && r !== m.target.nodeValue) m.target.nodeValue = r; }
    else m.addedNodes.forEach(n => (n.nodeType === 1 || n.nodeType === 3) && i18nNode(n));
  })).observe(document.body, {childList:true, subtree:true, characterData:true});
}

/* ═══════════════ INTEGRACIÓN ═══════════════ */
SECC.push(["carta", "Carta natal"], ["horas", "Horas planetarias"], ["calendario", "Calendario del mes"], ["mazos", "Comparar mazos"], ["geomancia", "Geomancia"], ["gematria", "Calculadora de gematría"], ["diario", "Diario de tiradas"], ["linajes", "Linajes de maestros y discípulos"], ["glosario", "Glosario"], ["ajustes", "Ajustes y accesibilidad"]);
GRUPOS.splice(0, GRUPOS.length,
  ["Explorar", ["figuras", "influyentes", "lugares", "conexiones", "comparar", "linajes", "corrientes", "teorias"]],
  ["Saberes", ["simbolos", "arbol", "tarot", "mazos", "corresp", "glosario"]],
  ["Cielo y tiempo", ["astrologia", "cielo", "carta", "horas", "calendario"]],
  ["Textos y obras", ["biblioteca", "obras", "biblio"]],
  ["Experiencias", ["recorridos", "tirada", "diario", "geomancia", "gematria", "sigilos", "natal", "prueba"]],
  ["Herramientas", ["web", "cuaderno", "ajustes", "acerca"]]);
Object.assign(DESC, {carta:"Planetas, ascendente, casas y aspectos de un nacimiento", horas:"Qué planeta rige la hora en que estás", calendario:"Fases, cambios de signo, eclipses y la rueda del año",
  mazos:"La misma carta en Visconti, Marsella y Rider-Waite", geomancia:"Las 16 figuras y el escudo geomántico", gematria:"El valor numérico de palabras hebreas, griegas y latinas", diario:"Tus tiradas guardadas y sus estadísticas",
  linajes:"Quién enseñó o inició a quién", glosario:"Los términos clave con su definición", ajustes:"Tema, tamaño de letra, animaciones e idioma"});
Object.assign(ICON, {
  carta:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/>',
  horas:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2.5h6"/>',
  calendario:'<rect x="3.5" y="5" width="17" height="15"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><circle cx="15.5" cy="15" r="2"/>',
  mazos:'<rect x="3" y="5" width="9" height="14" rx="1"/><rect x="12" y="5" width="9" height="14" rx="1"/><path d="M7.5 10v4M16.5 10v4"/>',
  geomancia:'<circle cx="12" cy="4.5" r="1.6"/><circle cx="8.5" cy="10" r="1.6"/><circle cx="15.5" cy="10" r="1.6"/><circle cx="12" cy="15" r="1.6"/><circle cx="8.5" cy="20" r="1.6"/><circle cx="15.5" cy="20" r="1.6"/>',
  gematria:'<path d="M5 5h6M8 5v14M14 8l5 0M14 12h5M14 16h5"/><path d="M4 19h8"/>',
  diario:'<path d="M5 3.5h11l3 3V20.5H5z"/><path d="M8.5 9h7M8.5 12.5h7M8.5 16h4"/>',
  linajes:'<circle cx="12" cy="4.5" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="12" r="2"/><circle cx="6" cy="19.5" r="2"/><path d="M12 6.5v2.5H6v1M12 9h6v1M6 14v3.5"/>',
  glosario:'<path d="M4 4.5h7a2 2 0 0 1 2 2V20a2 2 0 0 0-2-2H4zM20 4.5h-7a2 2 0 0 0-2 2"/><path d="M20 4.5V18h-7"/>',
  ajustes:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>'
});
Object.assign(RENDER, {carta:renderCarta, horas:renderHoras, calendario:renderCalendario, mazos:renderMazos, geomancia:renderGeomancia, gematria:renderGematria, diario:renderDiario, linajes:renderLinajes, glosario:renderGlosario, ajustes:renderAjustes});

let KBD = false;
document.addEventListener("keydown", e => { if (e.key === "Tab" || e.key === "Enter" || e.key === " ") KBD = true; }, true);
document.addEventListener("pointerdown", () => { KBD = false; }, true);

const _open = open;
open = function(k, id, fly){
  pvHide();
  _open(k, id, fly);
  const B = $("#dsB"), acts = B.querySelector(".ds-acts");
  const fuS = [...B.querySelectorAll(".ds-sec > h4")].find(h => h.textContent.startsWith("Fuentes"))?.parentElement || acts;
  if ((k === "a" || k === "n") && fuS) fuS.insertAdjacentHTML("beforebegin", sec("En los mazos históricos", mazosHTML(id, true) + `<button class="cl" data-mzgo="${id}">Comparar a tamaño grande →</button>`));
  if (k === "p" && acts && D.vin.v.some(v => v[2] === "maestro" && (v[0] === id || v[1] === id))) acts.insertAdjacentHTML("beforeend", `<button class="btn" data-lin="${id}">Linaje</button>`);
  if (acts) acts.insertAdjacentHTML("beforeend", `<button class="btn" data-shr="1" title="Descargar la ficha como imagen">Imagen</button>`);
  B.querySelector("[data-mzgo]")?.addEventListener("click", e => { MZ = e.currentTarget.dataset.mzgo; togglePanel("mazos", true); });
  B.querySelector("[data-lin]")?.addEventListener("click", e => { LIN.root = e.currentTarget.dataset.lin; LIN.inf = false; togglePanel("linajes", true); });
  B.querySelector("[data-shr]")?.addEventListener("click", shareDs);
  glLink(B);
  recPush(k, id);
  if (KBD){ const h = B.querySelector("h2"); if (h){ h.tabIndex = -1; h.focus({preventScroll:true}); } }
};
const _closeDs = closeDs;
closeDs = function(){ $("#dossier").classList.remove("lect"); $("#dsL")?.classList.remove("on"); _closeDs(); };
const _togglePanel = togglePanel;
togglePanel = function(p, force){
  if (S.panel === "horas" && p !== "horas") clearInterval(HT);
  _togglePanel(p, force);
  if (KBD && S.panel === p && !$("#panel").hidden){ const t = $("#panelT"); t.tabIndex = -1; t.focus({preventScroll:true}); }
};
const _renderTirada = renderTirada;
renderTirada = function(){
  _renderTirada();
  const a = $("#panelB .tir-acts"); if (!a) return;
  const saved = TIR.saved === TIR.cards;
  a.insertAdjacentHTML("beforeend", `<button class="btn${saved ? " saved" : ""}" id="tirD">${saved ? "✓ En el diario" : "Guardar en el diario"}</button>${TIR.open.size === TIR.cards.length ? `<button class="btn" id="tirI">Imagen</button>` : ""}`);
  $("#tirD").onclick = e => { e.stopPropagation(); if (TIR.saved !== TIR.cards){ TIR.cards.forEach((_, i) => TIR.open.add(i)); diarioGuardar(); TIR.saved = TIR.cards; } renderTirada(); };
  $("#tirI") && ($("#tirI").onclick = e => { e.stopPropagation(); shareCard({tag:"Tirada de tarot", title:TIRADAS[TIR.t].n, lines:TIR.cards.map(c => [c.pos, cardOf(c.id).n + (c.inv ? " (invertida)" : "")]), url:location.href}); });
};
const _renderNb = renderNb;
renderNb = function(){
  _renderNb();
  $("#nbExp")?.insertAdjacentHTML("afterend", `<button id="nbPdf">Exportar PDF</button>`);
  $("#nbPdf") && ($("#nbPdf").onclick = e => { e.stopPropagation(); exportPdf(); });
};
const _renderIdx = renderIdx;
renderIdx = function(){
  _renderIdx();
  if (IDXQ.trim()) return;
  const okRec = r => r.k === "z" ? !!zName(r.id) : IDX[r.k]?.[r.id];
  const rec = REC.filter(okRec).slice(0, 6), fav = S.nb.filter(n => n.k !== "w" && n.k !== "r" && n.k !== "m" && n.k !== "c" && okRec(n)).slice(0, 6);
  const row = r => `<button class="ix-r" data-ik="${r.k}" data-iid="${esc(r.id)}"><i>${esc(KN[r.k] || "")}</i><b>${esc(r.t)}</b></button>`;
  $("#idxB").insertAdjacentHTML("afterbegin", `<div class="ix-g ix-top">${fragHTML()}${rec.length || fav.length ? `<div class="ix-rf">${rec.length ? `<div><h3>Abiertas recientemente</h3><div class="ix-res">${rec.map(row).join("")}</div></div>` : ""}${fav.length ? `<div><h3>En tu cuaderno</h3><div class="ix-res">${fav.map(row).join("")}</div></div>` : ""}</div>` : ""}</div>`);
  fragBind($("#idxB"));
};
const _legend = legend;
legend = function(){
  _legend();
  if (S.view === "mapa" && S.year != null){
    $("#yrV")?.insertAdjacentHTML("afterend", `<button class="lg${PLAY.on ? " on" : ""}" data-a="play">${PLAY.on ? "❚❚ Pausa" : "▶ Reproducir la historia"}</button>`);
  } else if (PLAY.on || PLAY.ev){ PLAY.on = false; clearInterval(PLAY.t); PLAY.ev = null; PLAY.pulse = null; playCap(null); }
  if (!PLAY.on && PLAY.ev && S.view === "mapa" && S.year != null) playCap(PLAY.ev);
};
const _drawMap = drawMap;
drawMap = function(){ _drawMap(); drawPulse(); };
const _openArbol = openArbol;
openArbol = function(){ _openArbol(); arbolChips(); };
const _closeArbol = closeArbol;
closeArbol = function(){ arbolStop(); ARB.mode = null; _closeArbol(); };

function initExtra(){
  prefApply(); initPreview();
  fetch("data/glosario.json").then(r => r.json()).then(g => { D.glo = g; glInit(); }).catch(() => {});
  // modo lectura y botones de cabecera
  $("#dsVoz")?.insertAdjacentHTML("beforebegin", `<button class="x lt" id="dsL" aria-label="Modo lectura" title="Modo lectura"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`);
  $("#dsL") && ($("#dsL").onclick = () => { const on = $("#dossier").classList.toggle("lect"); $("#dsL").classList.toggle("on", on); });
  // accesibilidad
  document.body.insertAdjacentHTML("afterbegin", `<a href="#" class="skip" id="skip">Saltar al índice de secciones</a>`);
  $("#skip").onclick = e => { e.preventDefault(); openIdx(); };
  $("#panel").setAttribute("role", "region"); $("#panel").setAttribute("aria-labelledby", "panelT");
  $("#dossier").setAttribute("role", "region"); $("#dossier").setAttribute("aria-labelledby", "dsT");
  $("#stage").setAttribute("role", "img");
  $("#panelT").setAttribute("aria-live", "polite");
  // historia animada
  $("#legend").addEventListener("click", e => { const b = e.target.closest('[data-a="play"]'); if (b){ e.stopPropagation(); playToggle(); } }, true);
  $("#legend").addEventListener("input", e => { if (e.target.id === "yrR" && PLAY.on){ /* el usuario toma el control */ } });
  // árbol
  if ($("#arbolF")) $("#arbolF").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.anim){ arbolAnim(b.dataset.anim); return; } arbolStop(); ARB.mode = null; arbolMode = b.dataset.m; openArbol(); };
  matchMedia("(prefers-reduced-motion: reduce)").addEventListener?.("change", prefApply);
  initI18n();
}
const _bindUI = bindUI;
bindUI = function(){ _bindUI(); initExtra(); };
// i18n de la etiqueta de SECC antes de construir el raíl
if (PREF.lang === "en") SECC.forEach(s => { if (s && EN[s[1]]) s[1] = EN[s[1]]; });
if (PREF.lang === "en") GRUPOS.forEach(g => { if (EN[g[0]]) g[0] = EN[g[0]]; });

/* ═══════════════ ENLACES A SECCIONES Y COMPARTIR ═══════════════ */
const SALAS = ["simbolos", "arbol", "comparar"];
const secOk = id => !!RENDER[id] || SALAS.includes(id);
function toast(t){
  let el = $("#toast"); if (!el){ document.body.insertAdjacentHTML("beforeend", `<div class="toast" id="toast" role="status" aria-live="polite"></div>`); el = $("#toast"); }
  el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 2400);
}
async function compartir(url, title){
  if (navigator.share && matchMedia("(pointer: coarse)").matches){ try { await navigator.share({title, url}); return; } catch(e){ if (e.name === "AbortError") return; } }
  try { await navigator.clipboard.writeText(url); toast("Enlace copiado: " + url.replace(/^https?:\/\//, "")); }
  catch { prompt("Copia este enlace:", url); }
}
const baseURL = () => location.origin + location.pathname;
const secURL = id => baseURL() + "#ver=" + id;
const _togglePanel2 = togglePanel;
togglePanel = function(p, force){
  _togglePanel2(p, force);
  const on = (p === "simbolos" && !$("#sala").hidden) || (p === "arbol" && !$("#arbolV").hidden) || (S.panel === p && !$("#panel").hidden);
  if (on && $("#dossier").hidden) history.replaceState(null, "", "#ver=" + p);
};
const clearVer = () => { if (location.hash.startsWith("#ver=")) history.replaceState(null, "", location.pathname + location.search); };
const _closePanel = closePanel;
closePanel = function(){ _closePanel(); clearVer(); };
const _closeSala = closeSala;
closeSala = function(){ _closeSala(); if (location.hash === "#ver=simbolos") clearVer(); };
const _closeArbol2 = closeArbol;
closeArbol = function(){ _closeArbol2(); if (location.hash === "#ver=arbol") clearVer(); };
function verHash(){
  const m = location.hash.match(/^#ver=([\w-]+)$/);
  if (m && secOk(m[1])){ togglePanel(m[1], true); return true; }
  return false;
}
const _fromHash = fromHash;
fromHash = function(){ if (!verHash()) _fromHash(); };
window.addEventListener("hashchange", () => verHash());

/* ═══════════════ BIENVENIDA Y «POR DÓNDE EMPEZAR» ═══════════════ */
// tres puertas de entrada según lo que busca la persona; cada paso usa los mismos destinos que los itinerarios (irPaso)
const ENTRADAS = {
  investigar:{n:"Investigar", d:"Figuras, lugares y relaciones, con sus fuentes", ic:"figuras", pasos:[
    ["p:dee", "Abre una ficha", "John Dee: quién fue, con quién se relacionó y dónde"],
    ["sec:conexiones", "Une a dos figuras", "Encuentra la cadena de vínculos más corta entre ellas"],
    ["sec:recorridos", "Haz un recorrido narrado", "El mapa vuela de parada en parada con voz"],
    ["sec:cuaderno", "Guarda lo que encuentres", "Tu cuaderno, con notas y exportación"]]},
  aprender:{n:"Aprender", d:"Historias, itinerarios y juegos para empezar de cero", ic:"itinerarios", pasos:[
    ["cro:chiloe", "Vive una historia", "Chiloé, 1880: dicta sentencia en el proceso a los brujos"],
    ["sec:itinerarios", "Sigue un itinerario", "Tarot, cábala, astrología o hermetismo, paso a paso"],
    ["sec:simbolos", "Descifra los símbolos", "Qué significaba cada signo y para qué se usaba"],
    ["sec:prueba", "Ponte a prueba", "Diez preguntas sobre el atlas"]]},
  consultar:{n:"Consultar", d:"Tarot, carta natal y oráculos, como lectura simbólica", ic:"tirada", pasos:[
    ["sec:consulta", "Haz una consulta de tarot", "De tu pregunta a la lectura, con las 78 cartas"],
    ["sec:carta", "Calcula tu carta natal", "Planetas y ascendente; nada sale de tu dispositivo"],
    ["sec:cielo", "Mira el cielo de hoy", "La Luna y el Sol ahora mismo, con su simbolismo"],
    ["sec:iching", "Pregunta al I Ching", "Tres monedas y 64 hexagramas"]]}
};
let ENTRADA = null;
const puertasHTML = () => `<div class="pu-g">${Object.entries(ENTRADAS).map(([id, p]) => `<button data-pu="${id}"><span class="ix-i"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[p.ic] || ""}</svg></span><b>${p.n}</b><i>${p.d}</i></button>`).join("")}</div>`;
const pasosHTML = id => `<ol class="pu-l">${ENTRADAS[id].pasos.map(([go, t, d], i) => `<li><button data-pg="${go}"><span class="pu-n">${i + 1}</span><span><b>${t}</b><i>${d}</i></span></button></li>`).join("")}</ol>`;
function renderEmpezar(){
  const B = $("#panelB");
  B.innerHTML = ENTRADA ? `<div class="pu"><button class="cl" data-pu="">← Volver</button><h2>${ENTRADAS[ENTRADA].n}</h2>${pasosHTML(ENTRADA)}</div>`
    : `<div class="pu"><h2>¿Qué te trae por aquí?</h2><p>Elige una puerta y te propongo cuatro primeros pasos.</p>${puertasHTML()}</div>`;
  B.onclick = e => {
    const b = e.target.closest("[data-pu],[data-pg]"); if (!b) return;
    if (b.dataset.pg){ irPaso(b.dataset.pg); return; }
    ENTRADA = b.dataset.pu || null; renderEmpezar(); B.scrollTop = 0;
  };
}
function bienvenida(){
  if (localStorage.getItem("arcanum.bienv") || location.hash) return;
  localStorage.setItem("arcanum.hoy", new Date().toISOString().slice(0, 10));
  const antes = document.activeElement;
  document.body.insertAdjacentHTML("beforeend", `<div class="bv" id="bv" role="dialog" aria-modal="true" aria-labelledby="bvT"><div class="bv-in"><button class="x" id="bvX" aria-label="Cerrar">✕</button><div id="bvC"></div></div></div>`);
  const C = $("#bvC"), bye = () => { localStorage.setItem("arcanum.bienv", "1"); $("#bv")?.remove(); antes?.focus?.({preventScroll:true}); };
  const pinta = id => {
    C.innerHTML = id ? `<button class="cl" data-pu="">← Volver</button><h2 id="bvT">${ENTRADAS[id].n}</h2><p>Cuatro primeros pasos. Los encontrarás siempre en el índice, en «Por dónde empezar».</p>${pasosHTML(id)}`
      : `<h2 id="bvT">Arcanum, atlas de lo oculto</h2>
        <p>Un mapa para explorar la historia del esoterismo occidental: quién creyó qué, dónde, cuándo y con quién se relacionó. Separa la historia documentada de la leyenda.</p>
        <p class="pu-q">¿Qué te trae por aquí?</p>${puertasHTML()}
        <div class="bv-a"><button class="btn" id="bvGo">Ir directo al mapa</button><button class="btn" id="bvIdx">Ver todas las secciones</button></div>`;
    C.parentElement.scrollTop = 0; C.querySelector(id ? "[data-pg]" : ".pu-g [data-pu]")?.focus({preventScroll:true});
  };
  $("#bv").addEventListener("click", e => {
    if (e.target.id === "bv") return bye();
    const b = e.target.closest("button"); if (!b) return;
    if (b.id === "bvX" || b.id === "bvGo") return bye();
    if (b.id === "bvIdx"){ bye(); openIdx(); return; }
    if (b.dataset.pg){ bye(); irPaso(b.dataset.pg); return; }
    if (b.dataset.pu != null) pinta(b.dataset.pu);
  });
  $("#bv").onkeydown = e => {
    if (e.key === "Escape"){ e.stopPropagation(); bye(); return; }
    if (e.key !== "Tab") return;
    const f = [...$("#bv").querySelectorAll("button")], i = f.indexOf(document.activeElement);   // el foco no sale del diálogo
    if (e.shiftKey ? i <= 0 : i === f.length - 1){ e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
  };
  pinta("");
}

/* ═══════════════ BUSCADOR AMPLIADO ═══════════════ */
const _findItems = findItems;
findItems = function(q){
  const out = _findItems(q), n = norm(q);
  if (n.length < 2) return out;
  const secs = SECC.filter(s => s && secOk(s[0]) && norm(s[1] + " " + (DESC[s[0]] || "")).includes(n)).map(s => ({k:"sec", id:s[0], t:s[1], c:"Sección", s:DESC[s[0]] || ""}));
  const gl = (D.glo || []).filter(g => norm(g.t + " " + g.v.join(" ")).includes(n)).map(g => ({k:"gl", id:g.t, t:g.t, c:"Glosario", s:s1(g.d)}));
  const us = typeof SYMU !== "undefined" ? D.sim.filter(s => SYMU[s.id] && !out.some(o => o.k === "s" && o.id === s.id) && norm(SYMU[s.id].u + " " + SYMU[s.id].m).includes(n)).map(s => ({k:"s", id:s.id, t:s.n, c:"Símbolo", s:"uso: " + s1(SYMU[s.id].u)})) : [];
  return [...secs.slice(0, 3), ...out, ...gl.slice(0, 3), ...us.slice(0, 4)];
};
function irItem(o){
  if (o.k === "sec"){ togglePanel(o.id, true); return true; }
  if (o.k === "gl"){ GLQ = o.id; togglePanel("glosario", true); return true; }
  return false;
}
const _gpick = gpick;
gpick = function(i){ const o = gitems[i]; if (o && (o.k === "sec" || o.k === "gl")){ $("#gres").hidden = true; $("#gq").blur(); irItem(o); return; } _gpick(i); };
const _idxGo = idxGo;
idxGo = function(b){ if (b?.dataset.ik === "sec" || b?.dataset.ik === "gl"){ closeIdx(); irItem({k:b.dataset.ik, id:b.dataset.iid}); return; } _idxGo(b); };

/* botones de compartir en paneles, fichas y salas */
const IC_LINK = '<svg viewBox="0 0 24 24"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg>';
function initShare(){
  $("#panelX").insertAdjacentHTML("beforebegin", `<button class="x shr" id="panelS" aria-label="Copiar el enlace a esta sección" title="Copiar el enlace a esta sección">${IC_LINK}</button>`);
  $("#panelS").onclick = () => S.panel && compartir(secURL(S.panel), "Arcanum · " + $("#panelT").textContent);
  $("#dsX").insertAdjacentHTML("beforebegin", `<button class="x shr" id="dsS" aria-label="Copiar el enlace a esta ficha" title="Copiar el enlace a esta ficha">${IC_LINK}</button>`);
  $("#dsS").onclick = () => { const s = S.sel; if (!s) return; compartir(s.k === "w" ? baseURL() : baseURL() + "#" + s.k + "=" + s.id, "Arcanum · " + ($("#dsB h2")?.textContent || "")); };
  for (const [x, id] of [["#salaX", "simbolos"], ["#arbolX", "arbol"]]) $(x)?.insertAdjacentHTML("beforebegin", `<button class="x shr sl-sh" data-shs="${id}" aria-label="Copiar el enlace" title="Copiar el enlace">${IC_LINK}</button>`);
  document.querySelectorAll("[data-shs]").forEach(b => b.onclick = () => compartir(secURL(b.dataset.shs), "Arcanum"));
}
const _bindUI2 = bindUI;
bindUI = function(){ _bindUI2(); initShare(); bienvenida(); };
Object.assign(EN, {"Sección":"Section", "Glosario":"Glossary", "Bienvenida":"Welcome", "Empezar a explorar":"Start exploring", "Ver todas las secciones":"See all sections", "Copiar el enlace a esta sección":"Copy link to this section", "Copiar el enlace a esta ficha":"Copy link to this entry", "Copiar el enlace":"Copy link"});

/* ════════════════ js/sala.js ════════════════ */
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
  $("#salaF").innerHTML = `<div class="sl-top"><div class="sl-m"><button class="${SALA.mode === "ver" ? "on" : ""}" data-sm="ver">Explorar</button><button class="${SALA.mode === "jugar" ? "on" : ""}" data-sm="jugar">Adivina el símbolo</button></div>
      ${SALA.mode === "ver" ? `<input id="salaQ" type="search" placeholder="Buscar un símbolo o un uso…" value="${esc(SALA.q)}" aria-label="Buscar símbolo">` : ""}</div>
    ${SALA.mode === "ver" ? `<div class="sl-f"><span>Para qué se usaba</span><button class="${!SALA.uso ? "on" : ""}" data-u="">Todos</button>${Object.entries(USO_CAT).map(([k, [n, g]]) => `<button class="${SALA.uso === k ? "on" : ""}" data-u="${k}"><i class="ug">${g}</i>${esc(n)}</button>`).join("")}</div>
    <div class="sl-f"><span>Tradición</span><button class="${!salaF ? "on" : ""}" data-c="">Todas</button>${cs.map(c => corrChip(c, salaF === c)).join("")}</div>` : ""}`;
  const qi = $("#salaQ"); if (qi) qi.oninput = e => { SALA.q = e.target.value; salaGrid(); };
  SALA.mode === "ver" ? salaGrid() : salaJuego();
};
function salaGrid(){
  const q = norm(SALA.q.trim());
  const list = D.sim.filter(s => (!salaF || s.corr.includes(salaF)) && (!SALA.uso || SYMU[s.id]?.c.includes(SALA.uso)) && (!q || norm(s.n + " " + s.sig + " " + (SYMU[s.id] ? SYMU[s.id].u + " " + SYMU[s.id].m : "")).includes(q)));
  $("#salaG").className = "sala-grid";
  $("#salaG").innerHTML = list.map(s => { const u = SYMU[s.id];
    return `<button class="sym" data-id="${s.id}">${symDraw(svgSym(s))}<b>${esc(s.n)}</b>${u ? `<span class="sy-c">${u.c.map(c => `<i title="${esc(USO_CAT[c][0])}">${USO_CAT[c][1]}</i>`).join("")}</span><span class="sx"><em>Para qué se usaba</em>${esc(s1(u.u))}</span>` : `<span class="sx">${esc(s.sig.split(/(?<=[.:])\s/)[0])}</span>`}</button>`; }).join("") ||
    `<p class="hint" style="grid-column:1/-1">Ningún símbolo coincide con el filtro.</p>`;
}
const lc1 = t => t.charAt(0).toLowerCase() + t.slice(1);
function salaJuego(){
  if (!SALA.qz) salaQ();
  const Q = SALA.qz, r = Q.r, done = Q.ans != null;
  const optCls = s => done ? (s.id === r.id ? " ok" : s.id === Q.ans ? " ko" : " dim") : "";
  $("#salaG").className = "sala-grid sl-game";
  $("#salaG").innerHTML = `<div class="sg-q">
      <div class="sg-h"><span class="lb">Pregunta ${Q.n + (done ? 0 : 1)} · aciertos ${Q.ok}</span>
      ${Q.t ? `<h3>¿Qué símbolo se usaba así?</h3><blockquote>${esc(symMask(SYMU[r.id].u, r))}</blockquote>` : `<h3>¿Cómo se llama este símbolo?</h3><div class="sg-big">${svgSym(r)}</div>`}</div>
      <div class="sg-o${Q.t ? " sym4" : ""}">${Q.opts.map((s, i) => Q.t
        ? `<button class="sym${optCls(s)}" data-qa="${s.id}" ${done ? "disabled" : ""}><span class="sg-k">${i + 1}</span>${svgSym(s)}${done ? `<b>${esc(s.n)}</b>` : ""}</button>`
        : `<button class="btn sg-n${optCls(s)}" data-qa="${s.id}" ${done ? "disabled" : ""}><span class="sg-k">${i + 1}</span>${esc(s.n)}</button>`).join("")}</div>
      ${done ? `<div class="sg-r"><p><b>${Q.ans === r.id ? "¡Correcto!" : "No era ese."}</b> ${esc(r.n)}: ${esc(SYMU[r.id].u)}</p>
        <div class="tr-a"><button class="btn pri" data-qn="1">Siguiente →</button><button class="btn" data-qo="${r.id}">Ver la ficha</button></div></div>` : `<p class="hint">Teclas 1–4 para responder.</p>`}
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
  first?.insertAdjacentHTML("afterend", sec("Para qué se usaba", `<div class="sy-c big">${u.c.map(c => `<span class="chip"><i class="ug">${USO_CAT[c][1]}</i>${esc(USO_CAT[c][0])}</span>`).join("")}</div><p>${esc(u.u)}</p>`) +
    sec("Cómo y dónde se usaba", `<p>${esc(u.m)}</p>`) + sec("Hoy", `<p>${esc(u.h)}</p>`));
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
if (typeof EN !== "undefined") Object.assign(EN, {"Explorar":"Explore", "Adivina el símbolo":"Guess the symbol", "Para qué se usaba":"What it was used for", "Tradición":"Tradition", "Cómo y dónde se usaba":"How and where it was used", "Hoy":"Today", "Siguiente →":"Next →", "Ver la ficha":"Open entry", "Todos":"All", "Todas":"All", "Se usaba para":"Used to", "¿Qué símbolo se usaba así?":"Which symbol was used like this?", "¿Cómo se llama este símbolo?":"What is this symbol called?", "Buscar un símbolo o un uso…":"Search a symbol or a use…"});

/* ════════════════ js/mas.js ════════════════ */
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
  return `<div class="hx-card">${hexSVG(y, [], "big")}<div><span class="lb">Hexagrama ${n} · ${esc(H[0].toUpperCase())}</span><h3>${esc(H[1])}</h3>
    <p class="hx-tr">${up[1]} ${esc(up[2])} sobre ${lo[1]} ${esc(lo[2])}</p><p>${esc(H[2])}</p>${extra}</div></div>`;
}
function renderIChing(){
  const v = ICH.v, done = v.length === 6, yang = v.map(x => x === 7 || x === 9), mov = v.map((x, i) => x === 6 || x === 9 ? i : -1).filter(i => i >= 0);
  const LN = {6:"6 · yin viejo, cambia", 7:"7 · yang joven", 8:"8 · yin joven", 9:"9 · yang viejo, cambia"};
  let res = "";
  if (done){
    const n1 = hexOf(yang), y2 = yang.map((x, i) => mov.includes(i) ? !x : x), n2 = hexOf(y2);
    res = `<div class="grp"><span>Tu hexagrama</span></div>${hexCard(n1, mov.length ? `<p class="fnote">Líneas que cambian: ${mov.map(i => ["primera", "segunda", "tercera", "cuarta", "quinta", "sexta"][i]).join(", ")} (contadas desde abajo).</p>` : `<p class="fnote">Sin líneas mutables: la situación es estable y se lee solo este hexagrama.</p>`)}` +
      (mov.length ? `<div class="hx-arrow">↓ al cambiar las líneas se convierte en</div>${hexCard(n2, `<p class="fnote">El segundo hexagrama se lee como hacia dónde tiende la situación.</p>`)}` : "");
  }
  $("#panelB").innerHTML = `<p class="hint">El <i>Yijing</i> o <i>I Ching</i>, el «Libro de los cambios», es un manual chino de adivinación de hace casi tres mil años. Se lanzan tres monedas seis veces y cada lanzamiento da una línea, de abajo arriba. Piensa en tu pregunta antes de empezar.</p>
    <div class="ich-top">
      <div class="ich-coins">${(ICH.c || [0, 0, 0]).map((c, i) => `<span class="coin${ICH.c ? " flip" : ""}${c === 3 ? " yang" : ""}"><i style="animation-delay:${i * .08}s"></i><b>${ICH.c ? (c === 3 ? "cara · 3" : "cruz · 2") : "·"}</b></span>`).join("")}</div>
      <div class="ich-lines">${[5, 4, 3, 2, 1, 0].map(i => v[i] != null ? `<div class="ich-l${v[i] === 6 || v[i] === 9 ? " mv" : ""}">${hexLine(v[i] === 7 || v[i] === 9)}<span>${LN[v[i]]}</span></div>` : `<div class="ich-l e"><span>línea ${i + 1}</span></div>`).join("")}</div>
    </div>
    <div class="ds-acts tir-acts">${done ? `<button class="btn pri" data-ich="new">Nueva consulta</button>` : `<button class="btn pri" data-ich="one">Lanzar las monedas (${v.length + 1} / 6)</button><button class="btn" data-ich="all">Lanzar las seis</button>`}${v.length && !done ? `<button class="btn" data-ich="new">Empezar de nuevo</button>` : ""}</div>
    ${res}
    <div class="grp"><span>Los 64 hexagramas · toca uno</span></div>
    <div class="hx-grid">${Array.from({length:64}, (_, i) => i + 1).map(n => `<button class="${ICH.ver === n ? "on" : ""}" data-hx="${n}" title="${n}. ${esc(HEX[n][1])}">${hexSVG(HEXL[n])}<b>${n}</b></button>`).join("")}</div>
    <div id="hxVer">${ICH.ver ? hexCard(ICH.ver) : ""}</div>
    <div class="grp"><span>Historia</span></div>
    <p class="hint">El núcleo del libro, el <i>Zhouyi</i>, se compuso hacia el siglo IX a. C.; los comentarios llamados «Diez Alas», atribuidos sin fundamento a Confucio, se añadieron siglos después. En 1701 el jesuita Joachim Bouvet envió a Leibniz un diagrama de los hexagramas, y Leibniz vio en él su aritmética binaria. James Legge lo tradujo al inglés en 1882 y Richard Wilhelm al alemán en 1924; la versión inglesa de Wilhelm (1950) llevaba un prólogo de Jung sobre la sincronicidad. John Cage compuso con él <i>Music of Changes</i> (1951) y Philip K. Dick lo usó para decidir la trama de <i>El hombre en el castillo</i> (1962). Crowley lo estudió y lo integró en su sistema de correspondencias.</p>
    <p class="hint">Método de las tres monedas: cara vale 3 y cruz 2. La suma da 6, 7, 8 o 9; el 6 y el 9 son líneas «viejas» que se transforman en su contraria. Los textos de cada hexagrama son resúmenes propios de Arcanum; para el texto completo de cada línea consulta una traducción, como la de Legge, que es de dominio público.</p>
    <div class="ds-acts tir-acts"><a class="btn" target="_blank" rel="noopener" href="https://archive.org/search?query=Legge%20Yi%20King&and[]=mediatype%3A%22texts%22">Leer a Legge (1882) ↗</a></div>`;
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
    <div class="ds-acts tir-acts"><button class="btn pri" data-rdo="1">Sacar ${RUN.n === 1 ? "Una runa" : RUN.n + " Runas"} de la bolsa</button></div>
    ${out.length ? `<div class="rn-row">${out.map((o, i) => { const r = RUNAS[o.i]; return `<button class="rn-t" style="animation-delay:${i * .18}s" data-rv="${o.i}"><span class="rn-p">${esc(TIR_R[out.length][i])}</span>${runaSVG(r, o.inv)}<b>${esc(r[1])}</b><i>${esc(r[3])}${o.inv ? " · invertida" : ""}</i></button>`; }).join("")}</div>
      <div class="pad2">${out.map((o, i) => { const r = RUNAS[o.i]; return `<div class="rn-ex"><span class="lb">${esc(TIR_R[out.length][i])} · ${esc(r[1])}</span><p>${esc(r[6])}${o.inv ? " Invertida, la lectura moderna la entiende como ese mismo tema bloqueado o en su lado difícil." : ""}</p><p class="fnote">${esc(r[5])}</p></div>`; }).join("")}</div>` : ""}
    <div class="grp"><span>El futhark antiguo · tres familias de ocho</span></div>
    <div class="rn-grid">${RUNAS.map((r, i) => `<button class="${RUN.ver === i ? "on" : ""}" data-rv="${i}" title="${esc(r[1])}">${runaSVG(r)}<b>${esc(r[1])}</b><i>${esc(r[2])}</i></button>`).join("")}</div>
    <div id="rnVer">${RUN.ver != null ? runaFicha(RUN.ver) : ""}</div>
    <div class="grp"><span>Historia y leyenda</span></div>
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
  return `<div class="hx-card">${runaSVG(r)}<div><span class="lb">Runa ${i + 1} · familia ${aett}</span><h3>${esc(r[1])}</h3><p class="hx-tr">Sonido «${esc(r[2])}» · significa «${esc(r[3])}»</p>
    <p><b>En las fuentes:</b> ${esc(r[5])}</p><p><b>Lectura moderna:</b> ${esc(r[6])}</p>${r[8] ? `<p class="fnote">${esc(r[8])}</p>` : ""}</div></div>`;
}

/* ═══════════════ SIGILOS: TRAZO ANIMADO, PNG Y FUSIÓN DE SPARE ═══════════════ */
function spareSVG(ls){
  if (!ls.length) return "";
  const col = KN2[SIG.k][2];
  const g = ls.map((c, i) => {
    const rot = [0, 180, 90, 270][i % 4], fx = i % 2 ? -1 : 1, sc = 1 - (i % 3) * .1;
    const an = i / ls.length * Math.PI * 2, R = ls.length > 4 ? 24 : 10, ox = (Math.cos(an) * R).toFixed(1), oy = (Math.sin(an) * R).toFixed(1);
    return `<text x="0" y="0" transform="translate(${ox},${oy}) rotate(${rot}) scale(${fx * sc},${sc})" font-family="Alegreya, Garamond, Georgia, serif" font-size="84" font-weight="600" fill="none" stroke="${col}" stroke-width="1.5" stroke-linejoin="round" text-anchor="middle" dominant-baseline="central">${esc(c)}</text>`;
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
  $("#sgD")?.insertAdjacentHTML("afterend", `<button class="btn" id="sgP">Descargar en PNG</button><button class="btn" id="sgA">Repetir el trazo</button>`);
  $("#sgP").onclick = () => svgPNG(sigSVG(SIG.k, nums, true), "sigilo-" + SIG.k + ".png");
  $("#sgA").onclick = () => { const p = B.querySelector(".sig-big polyline"); if (!p) return; p.classList.remove("sg-drw"); void p.getBoundingClientRect(); p.classList.add("sg-drw"); };
  const how = [...B.querySelectorAll(".grp")].find(g => /CÓMO FUNCIONA|HOW IT WORKS/.test(g.textContent));
  how?.insertAdjacentHTML("beforebegin", `<div class="grp"><span>5 · La fusión al estilo de Spare</span></div>
    <div class="sp-wrap">${spareSVG(ls)}<div><p class="hint">Spare no usaba cuadrados: fundía a mano las letras únicas de la frase en un solo monograma, girándolas y superponiéndolas hasta que dejaban de leerse. Esta versión lo hace automáticamente, girando y reflejando cada letra; el resultado cambia con cada frase.</p>
    <div class="ds-acts tir-acts" style="padding:0"><button class="btn" id="spP">Descargar la fusión (PNG)</button></div></div></div>`);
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
  $("#rres").insertAdjacentHTML("afterend", `<div id="dgBox"><div class="ds-acts tir-acts" style="padding:4px 13px 0"><button class="btn" id="rsh">Copiar el enlace a esta conexión</button></div>
    <div class="grp"><span>Grados de separación desde ${esc(A.n)}</span></div>
    <div class="dg-bars">${Object.keys(byD).sort((a, b) => a - b).map(k => `<button data-dg="${k}"><span>${k} ${+k === 1 ? "grado" : "grados"}</span><i style="width:${byD[k].length / D.per.length * 100 * 2.2}%"></i><b>${byD[k].length}</b></button>`).join("")}</div>
    <div id="dgL"></div>
    <p class="hint">${far.length ? `La figura más alejada de ${esc(A.n)} ${far.length === 1 ? "es" : "son"} ${far.slice(0, 3).map(id => `<button class="cl" data-rto="${id}">${esc(IDX.p[id].n)}</button>`).join(", ")}, a ${max} pasos. ` : ""}${sinc ? `${sinc} figuras no tienen ningún camino hasta ${esc(A.n)}${S.racad ? "" : " sin contar los estudios académicos"}. ` : ""}${c ? `El centro de la red es <button class="cl" data-rto="${c.id}">${esc(IDX.p[c.id].n)}</button>: está, de media, a ${c.m.toFixed(1).replace(".", ",")} pasos de cualquier otra figura.` : ""}</p></div>`);
  $("#ra").onchange = $("#rb").onchange = () => { S.ra = $("#ra").value; S.rb = $("#rb").value; renderRuta(); };
  $("#rsh").onclick = () => compartir(baseURL() + "#ruta=" + S.ra + "," + S.rb, "Arcanum · " + IDX.p[S.ra].n + " → " + IDX.p[S.rb].n);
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
  if (!N){ B.innerHTML = `<p class="hint">Los tránsitos comparan el cielo de hoy con tu carta natal. Primero guarda tu fecha de nacimiento en la carta natal: se queda solo en este dispositivo.</p><div class="ds-acts tir-acts"><button class="btn pri" data-sec="carta">Ir a la carta natal</button></div>`;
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
    <div class="nat-hero"><span class="lb">Hoy · ${esc(fCorta(now))}</span><h3>☽ La Luna en ${esc(lu.n)}${casa ? ` · tu casa ${casa}` : ""}</h3><p>La Luna recorre toda tu carta en unos 27 días y marca el tono de cada jornada. Los tránsitos de los planetas lentos duran meses y son los que la tradición considera importantes.</p></div>
    ${biSVG(N.P, T, N.ang, cruzados(N.P, T, ORDEN_P, TK, .25), "Tu carta", "El cielo de hoy")}
    <div class="grp"><span>Tránsitos activos · ${act.length}</span></div>
    <div class="pad2">${act.map(x => `<div class="tr-i" style="--c:${x.a[4]}"><b>${PG[x.t]} ${PN[x.t]} ${x.a[2]} ${PGX(x.n)} ${PNX(x.n)}</b><span>${esc(x.a[1].toLowerCase())} · orbe ${x.o.toFixed(1)}° · del ${esc(fCorta(x.w.desde))} al ${esc(fCorta(x.w.hasta))}, exacto hacia el ${esc(fCorta(x.w.exacto))}</span><p>${esc(frase(x))}</p></div>`).join("") || '<p class="hint">Ningún planeta forma ahora un aspecto exacto (menos de 1,5°) con tu carta.</p>'}</div>
    <div class="grp"><span>Próximos 90 días</span></div>
    <div class="pad2">${prox.slice(0, 24).map(x => `<div class="link"><b style="color:var(--au);width:96px;flex:none">${esc(fCorta(x.d))}</b><span>${PG[x.t]} ${PN[x.t]} ${x.a[2]} ${PGX(x.n)} ${PNX(x.n)}</span><i>${esc(x.a[1].toLowerCase())}</i></div>`).join("") || '<p class="hint">Sin aspectos exactos en los próximos tres meses.</p>'}</div>
    <p class="hint">Orbes: 1° para el Sol y los planetas rápidos, 1,5° para los lentos. Los retrógrados pueden hacer que un mismo tránsito se repita hasta tres veces. Fechas aproximadas a uno o dos días.</p>
    <div class="ds-acts tir-acts"><button class="btn" data-sec="carta">Cambiar mis datos</button></div>`;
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
    out = `<div class="sin-pair"><div><span class="lb">${esc(na)}</span><b>${esc(tri(A))}</b></div><div><span class="lb">${esc(nb)}</span><b>${esc(tri(Bc))}</b></div></div>
      ${biSVG(A.P, Bc.P, A.ang, asp.slice(0, 18), na, nb)}
      <div class="dia-st"><div><b>${asp.length}</b><span>aspectos</span></div><div><b>${arm}</b><span>armónicos</span></div><div><b>${ten}</b><span>tensos</span></div></div>
      <div class="grp"><span>Los vínculos clásicos</span></div>
      <div class="pad2">${asp.filter(a => SIN_CLAS[key(a.a, a.b)]).map(a => `<div class="tr-i" style="--c:${a.t[4]}"><b>${PG[a.a]} ${PN[a.a]} de ${esc(na)} ${a.t[2]} ${PG[a.b]} ${PN[a.b]} de ${esc(nb)}</b><span>${esc(a.t[1].toLowerCase())} · orbe ${a.orb.toFixed(1)}°</span><p>${esc(SIN_CLAS[key(a.a, a.b)])}</p></div>`).join("") || '<p class="hint">Ninguno de los vínculos clásicos (Sol, Luna, Venus, Marte, Saturno) forma aspecto.</p>'}</div>
      <div class="grp"><span>Todos los aspectos cruzados</span></div>
      <div class="pad2">${asp.slice(0, 30).map(a => `<div class="link"><span class="k" style="background:${a.t[4]}"></span><b>${PG[a.a]} ${PN[a.a]} ${a.t[2]} ${PG[a.b]} ${PN[a.b]}</b><i>${esc(a.t[1].toLowerCase())} · ${a.orb.toFixed(1)}°</i></div>`).join("")}</div>
      <p class="hint">Contar aspectos armónicos y tensos no mide la compatibilidad de nadie: la astrología no ha superado ninguna prueba controlada sobre parejas. Úsalo como un juego simbólico.</p>`;
  }
  Pn.innerHTML = `<p class="hint">La sinastría superpone las cartas natales de dos personas y busca los aspectos entre los planetas de una y los de la otra. Los datos se guardan solo en este dispositivo.</p>
    <div class="grp"><span>Persona A · tu carta natal</span></div>
    <div class="fld cn-f"><div><label class="lb" for="snNa">Nombre</label><input id="snNa" type="text" maxlength="30" placeholder="Persona A" value="${esc(SIN.na)}"></div><div><span class="lb">&nbsp;</span><button class="btn" data-sec="carta">${A ? "Cambiar sus datos" : "Añadir sus datos"}</button></div></div>
    ${A ? `<p class="fnote pad2">Nacimiento: ${esc(CN.f)}${CN.hu ? " · " + esc(CN.h) : ""} · ${esc((CN.c || ciudadActual()).n)}</p>` : `<p class="hint">Primero guarda una fecha en la carta natal.</p>`}
    <div class="grp"><span>Persona B</span></div>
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
      L.push(icsFold("SUMMARY:" + icsTxt(e.g + " " + e.n + (e.ecl ? " · " + e.ecl : ""))), icsFold("DESCRIPTION:" + icsTxt("Calculado por Arcanum para la zona horaria " + c.tz + "." + (e.ecl ? " Eclipse posible: confírmalo en un almanaque." : ""))), "TRANSP:TRANSPARENT", "END:VEVENT");
    }));
  });
  L.push("END:VCALENDAR");
  return {txt:L.join("\r\n") + "\r\n", n};
}
const _renderCalendario = renderCalendario;
renderCalendario = function(){
  _renderCalendario();
  const acts = $("#panelB .ds-acts"); if (!acts) return;
  acts.insertAdjacentHTML("beforeend", `<button class="btn" id="icsM">Añadir este mes a mi calendario</button><button class="btn" id="icsY">LOS PRÓXIMOS 12 MESES (.ics)</button>`);
  const go = (meses, name) => { const r = icsCal(meses); descargar(new Blob([r.txt], {type:"text/calendar"}), name); toast(`${r.n} acontecimientos guardados en ${name}`); };
  $("#icsM").onclick = () => { const [y, m] = CALM; go([[y, m]], `arcanum-${y}-${String(m).padStart(2, "0")}.ics`); };
  $("#icsY").onclick = e => { const b = e.currentTarget; b.textContent = "Calculando…"; setTimeout(() => { let [y, m] = CALM; const ms = []; for (let i = 0; i < 12; i++){ ms.push([y, m]); if (++m > 12){ m = 1; y++; } } go(ms, `arcanum-cielo-${ms[0][0]}.ics`); b.textContent = "LOS PRÓXIMOS 12 MESES (.ics)"; }, 30); };
  acts.insertAdjacentHTML("afterend", `<p class="hint">El archivo .ics se abre con Google Calendar, el calendario del iPhone u Outlook: en el móvil, tócalo después de descargarlo; en Google Calendar, usa Configuración → Importar y exportar.</p>`);
};

/* ═══════════════ TEXTOS ORIGINALES ═══════════════ */
// Traducciones de ARCANUM a partir de originales y versiones de dominio público. Notas: {índice de párrafo: [[texto, destino]]}
const LECT = [
  {id:"esmeralda", x:"esmeralda", p:"hermes", n:"Tabla de Esmeralda", au:"Atribuida a Hermes Trismegisto", f:"Versión latina medieval (s. XII)", src:"Traducción de Arcanum a partir de la versión latina recogida por Hortulano (s. XIV).",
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
  {id:"poimandres", x:"corpus", p:"hermes", n:"Poimandres (Corpus Hermeticum I)", au:"Anónimo, atribuido a Hermes Trismegisto", f:"Griego, s. I–III", src:"Traducción de Arcanum a partir del griego y de la versión inglesa de G. R. S. Mead (1906).",
    par:["Una vez, mientras meditaba sobre las cosas que son y mi pensamiento se elevaba muy alto, con los sentidos del cuerpo adormecidos como les ocurre a quienes caen en un sueño pesado por exceso de comida o por cansancio, me pareció que un ser enorme, de tamaño sin medida, me llamaba por mi nombre y me decía: «¿Qué quieres oír y ver, y qué deseas aprender y conocer?».",
      "Yo le dije: «¿Quién eres tú?». «Yo soy Poimandres», respondió, «el Intelecto de la Soberanía. Sé lo que quieres y estoy contigo en todas partes».",
      "Yo dije: «Quiero aprender las cosas que son, comprender su naturaleza y conocer a Dios». Y él me dijo: «Ten presente en tu mente todo lo que quieras aprender, y yo te enseñaré».",
      "Dicho esto, cambió de aspecto, y al instante todo se me abrió de golpe. Vi una visión sin límites: todo se había vuelto luz, serena y alegre, y al verla me enamoré de ella.",
      "Poco después, en una parte, apareció una oscuridad que tendía hacia abajo, temible y sombría, enroscada en espirales como una serpiente."],
    notas:{1:[["«Poimandres» se ha interpretado como «pastor de hombres» en griego, o como una expresión copta: «el conocimiento de Ra».", ""], ["El «Intelecto» traduce el griego <i>nous</i>, la mente divina.", ""]], 3:[["La luz y la oscuridad abren un relato de la creación que recuerda al Génesis; el tratado mezcla ideas griegas, judías y egipcias.", "c:herm"]], 4:[["Marsilio Ficino tradujo este tratado al latín en 1463 con el título <i>Pimander</i>, y dio nombre a toda la colección.", "p:ficino"]]}},
  {id:"hacerse-dios", x:"corpus", p:"hermes", n:"«Hazte igual a Dios» (Corpus Hermeticum XI)", au:"Anónimo, atribuido a Hermes Trismegisto", f:"Griego, s. I–III", src:"Traducción de Arcanum a partir del griego y de la versión de Mead (1906), § 20.",
    par:["Si no te haces igual a Dios, no puedes comprender a Dios, porque lo semejante se comprende por lo semejante.",
      "Crece hasta una grandeza sin medida; libérate de todo cuerpo; elévate por encima de todo tiempo; hazte Eternidad, y comprenderás a Dios.",
      "No pienses que hay nada imposible para ti: considérate inmortal y capaz de comprenderlo todo, todo arte, toda ciencia, el carácter de todo ser vivo.",
      "Sube más alto que toda altura y desciende más hondo que toda profundidad. Reúne en ti las sensaciones de todo lo creado, del fuego y del agua, de lo seco y lo húmedo. Imagina que estás en todas partes a la vez, en la tierra, en el mar, en el cielo; que aún no has nacido, que estás en el vientre, que eres joven, que eres viejo, que has muerto, que estás más allá de la muerte.",
      "Si abarcas con el pensamiento todo esto a la vez, tiempos, lugares, cosas, cualidades y cantidades, podrás comprender a Dios."],
    notas:{0:[["El principio de que «lo semejante conoce lo semejante» viene de Empédocles y Platón.", ""]], 3:[["Frances Yates vio en este pasaje la raíz del arte de la memoria de Giordano Bruno: reflejar el universo entero dentro de la mente.", "p:bruno"]]}},
  {id:"estatuas", x:"asclepio", p:"hermes", n:"Las estatuas animadas (Asclepio)", au:"Anónimo, hermético", f:"Latín, s. III–IV", src:"Traducción de Arcanum a partir del texto latino, §§ 23–24.",
    par:["Y puesto que hemos llegado a hablar del parentesco y la comunión entre los hombres y los dioses, reconoce, Asclepio, el poder y la fuerza del hombre: así como el Señor y Padre es el creador de los dioses celestes, así el hombre es el artífice de los dioses que habitan en los templos, contentos con la cercanía de los hombres.",
      "—¿Hablas de las estatuas, Trismegisto?",
      "—De las estatuas, Asclepio. Estatuas animadas, llenas de sentido y de espíritu, que hacen tantas y tan grandes cosas; estatuas que conocen el futuro y lo predicen por suertes, por sueños y de muchas otras maneras; que causan enfermedades a los hombres y las curan, según el mérito de cada uno.",
      "¿No sabes, Asclepio, que Egipto es la imagen del cielo, o mejor dicho, el lugar al que se trasladan y descienden todas las cosas que se gobiernan en el cielo? Y si hay que decir la verdad, nuestra tierra es el templo del mundo entero."],
    notas:{0:[["Pico della Mirandola abrió su <i>Discurso</i> citando otro pasaje de este diálogo: «gran milagro es el hombre».", "p:pico"]], 2:[["San Agustín condenó este pasaje en <i>La ciudad de Dios</i> (libro VIII) como prueba de idolatría demoníaca.", ""]], 3:[["Sigue un lamento por la futura ruina de Egipto que los lectores renacentistas tomaron por una profecía.", ""]]}},
  {id:"pico", x:null, p:"pico", n:"Discurso sobre la dignidad del hombre", au:"Giovanni Pico della Mirandola", f:"Latín, 1486", src:"Traducción de Arcanum a partir del latín de la <i>Oratio</i>.",
    par:["Ya el sumo Padre, Dios arquitecto, había construido según las leyes de su arcana sabiduría esta casa del mundo que vemos. Pero, acabada la obra, deseaba el Artífice que hubiera alguien capaz de apreciar la razón de una obra tan grande, de amar su belleza y de admirar su grandeza.",
      "Decidió por fin el óptimo Artífice que aquel a quien no podía darle nada propio tuviera en común todo cuanto había dado a cada uno de los demás. Tomó, pues, al hombre, obra de naturaleza indefinida, lo colocó en el centro del mundo y le habló así:",
      "«No te he dado, Adán, ni un puesto determinado, ni un aspecto propio, ni una función peculiar, para que el puesto, el aspecto y las funciones que desees los tengas y poseas por tu propia decisión y elección. La naturaleza de los demás seres está contenida en las leyes que les he prescrito. Tú, sin ningún límite que te constriña, la determinarás según tu propio arbitrio, en cuyas manos te he puesto.",
      "Te coloqué en el centro del mundo para que desde allí observaras con más comodidad todo lo que hay en él. No te hice ni celeste ni terreno, ni mortal ni inmortal, para que tú mismo, como libre y soberano escultor de ti mismo, te des la forma que prefieras.",
      "Podrás degenerar en las cosas inferiores, que son las bestias; podrás regenerarte, si así lo decides, en las realidades superiores, que son divinas»."],
    notas:{0:[["Pico tenía veintitrés años. Escribió el discurso para presentar en Roma sus 900 tesis, que mezclaban cábala, hermetismo y teología.", "c:cab"]], 2:[["El papa Inocencio VIII condenó trece de las tesis en 1487 y el debate nunca llegó a celebrarse.", ""]], 4:[["Pico fue el primer cristiano que defendió que la cábala confirmaba el cristianismo: nacía la cábala cristiana.", "c:cab"]]}},
  {id:"agrippa", x:"occulta", p:"agrippa", n:"Los tres mundos (De occulta philosophia, I, 1)", au:"Heinrich Cornelius Agrippa", f:"Latín, 1533", src:"Traducción de Arcanum a partir del latín y de la versión inglesa de J. F. (1651).",
    par:["Puesto que hay un mundo triple, elemental, celeste e intelectual, y cada inferior es gobernado por su superior y recibe la influencia de sus virtudes, de modo que el arquetipo y supremo artífice nos transmite las virtudes de su omnipotencia por medio de los ángeles, los cielos, las estrellas, los elementos, los animales, las plantas, los metales y las piedras, para cuyo servicio lo hizo y creó todo,",
      "los sabios no consideran irracional que podamos ascender por esos mismos grados, a través de cada uno de los mundos, hasta el mismo mundo arquetipo, autor de todas las cosas y causa primera, del que todas las cosas son y proceden;",
      "y que podamos gozar no solo de las virtudes que ya están en las cosas más excelentes, sino también atraer otras nuevas desde lo alto.",
      "Por eso buscan las virtudes del mundo elemental con la ayuda de la medicina y de la filosofía natural; las del mundo celeste, con la astrología y las matemáticas; y confirman y fortalecen todo ello con las ceremonias sagradas de las religiones."],
    notas:{0:[["Los tres libros de la obra siguen estos tres mundos: magia natural, magia celeste y magia ceremonial.", ""]], 3:[["Agrippa escribió una primera versión hacia 1510 y la publicó en 1533, tres años después de haber renegado de las ciencias ocultas en <i>De vanitate</i>.", "x:occulta"]]}},
  {id:"levi", x:"dogma", p:"levi", n:"Una doctrina siempre oculta (Dogma y ritual de la alta magia)", au:"Éliphas Lévi", f:"Francés, 1854", src:"Traducción de Arcanum a partir del francés de la introducción.",
    par:["Tras el velo de todas las alegorías hieráticas y místicas de los antiguos dogmas, bajo las tinieblas y las pruebas extrañas de todas las iniciaciones, bajo el sello de todas las escrituras sagradas;",
      "en las ruinas de Nínive o de Tebas, en las piedras carcomidas de los templos antiguos y en el rostro ennegrecido de las esfinges de Asiria o de Egipto; en las pinturas monstruosas o maravillosas que traducen para los creyentes de la India las páginas sagradas de los Vedas; en los extraños emblemas de nuestros viejos libros de alquimia; en las ceremonias de recepción de todas las sociedades misteriosas,",
      "se encuentran las huellas de una doctrina siempre la misma y siempre cuidadosamente oculta."],
    notas:{2:[["La idea de una sola sabiduría secreta detrás de todas las religiones (la «filosofía perenne») sería el punto de partida de la teosofía y de la Golden Dawn.", "c:teos"]], 1:[["En este mismo libro, Lévi asoció por primera vez los 22 arcanos mayores con las 22 letras hebreas.", "a:mago"]]}},
  {id:"kybalion", x:"kybalion", p:null, n:"Los siete principios (El Kybalion)", au:"«Tres Iniciados» (probablemente William Walker Atkinson)", f:"Inglés, 1908", src:"Traducción de Arcanum a partir de la primera edición (Chicago, 1908), de dominio público.",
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
    B.innerHTML = `<p class="hint">Fragmentos de textos fundamentales, traducidos para Arcanum a partir de originales de dominio público, con notas que explican el contexto y enlazan con las fichas.</p>` +
      LECT.map(l => `<button class="item lec-i" data-lec="${l.id}"><span class="av bk">${esc(l.n[0] === "«" ? l.n[1] : l.n[0])}</span><span class="tx"><b>${esc(l.n)}</b><span>${esc(l.au)} · ${esc(l.f)}</span></span><span class="ct">${l.par.length} §</span></button>`).join("") +
      `<div class="ds-acts tir-acts"><button class="btn" data-sec="biblioteca">Ver toda la biblioteca</button></div>`;
  } else {
    const l = LECT.find(x => x.id === LEC);
    B.innerHTML = `<div class="lec"><button class="btn" data-lec="">← Todos los textos</button>
      <span class="lb">${esc(l.f)}</span><h2>${esc(l.n)}</h2><p class="lec-au">${esc(l.au)}</p>
      ${l.par.map((t, i) => `<p class="lec-p">${esc(t)}</p>${(l.notas[i] || []).map(([nt, go]) => `<aside class="lec-n">${nt}${go ? ` <button class="cl" data-go="${go}">ver ficha →</button>` : ""}</aside>`).join("")}`).join("")}
      <p class="fnote">${l.src}</p>
      <div class="ds-acts tir-acts" style="padding:8px 0">${l.x ? `<button class="btn" data-go="x:${l.x}">Ficha del texto</button>` : ""}${l.p ? `<button class="btn" data-go="p:${l.p}">Ficha del autor</button>` : ""}${LECT.indexOf(l) < LECT.length - 1 ? `<button class="btn pri" data-lec="${LECT[LECT.indexOf(l) + 1].id}">Siguiente texto →</button>` : ""}</div></div>`;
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
  B.querySelector(".ds-acts")?.insertAdjacentHTML("afterbegin", ls.map(l => `<button class="btn pri" data-lecgo="${l.id}">Leer: ${esc(l.n.split(" (")[0].toUpperCase())}</button>`).join(""));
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
    ${ls.map(l => { const h = l.pais !== last ? `<div class="grp"><span>${esc(l.pais)}</span></div>` : ""; last = l.pais; const [e, t] = VISITA[l.id];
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
  const h = `<div class="ds-sec"><h4>Visitarlo hoy</h4><p><span class="vis-b" style="--c:${VIS_E[v[0]][1]}">${VIS_E[v[0]][0]}</span> ${esc(v[1])}</p></div>`;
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
  return `<div class="pg-card"><div class="pg-lv"><span class="lb">Tu grado</span><b>${esc(N.n[1])}</b><i>${N.n[2]}</i></div>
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
    <div class="ds-acts tir-acts"><button class="btn pri" data-sec="prueba">Jugar una ronda</button>${sug ? `<button class="btn" data-go="p:${sug.id}">Descubre a ${esc(sug.n)}</button>` : ""}</div>
    <div class="grp"><span>Insignias</span></div>
    <div class="pg-ins">${ins.map(([t, d, ok, g]) => `<div class="${ok ? "ok" : ""}"><span>${g}</span><b>${esc(t)}</b><i>${esc(d)}</i></div>`).join("")}</div>
    <div class="grp"><span>Épocas exploradas</span></div>
    <div class="dia-bars">${ERAS.map((e, i) => `<div><span>${esc(e[0])}</span><i style="width:${eraV[i] / eraT[i] * 100}%"></i><b>${eraV[i]}/${eraT[i]}</b></div>`).join("")}</div>
    <div class="chips" style="margin-top:14px"><button id="pgRs">Borrar mi progreso</button></div>`;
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
const NUEVAS = [["iching", "I Ching"], ["runas", "Runas"], ["transitos", "Tus tránsitos"], ["sinastria", "Sinastría"], ["lecturas", "Textos originales"], ["visitar", "Lugares que puedes visitar"], ["progreso", "Tu progreso"]];
Object.assign(EN, {"I Ching":"I Ching", "Runas":"Runes", "Tus tránsitos":"Your transits", "Sinastría":"Synastry", "Textos originales":"Original texts", "Lugares que puedes visitar":"Places you can visit", "Tu progreso":"Your progress",
  "Nueva consulta":"New reading", "Lanzar las seis":"Throw all six", "Empezar de nuevo":"Start again", "Tu hexagrama":"Your hexagram", "Historia":"History", "Historia y leyenda":"History and legend",
  "Descargar en PNG":"Download PNG", "Repetir el trazo":"Replay the trace", "Tránsitos activos":"Active transits", "Próximos 90 días":"Next 90 days", "Insignias":"Badges", "Épocas exploradas":"Eras explored", "Tu grado":"Your grade",
  "Jugar una ronda":"Play a round", "Borrar mi progreso":"Reset my progress", "Visitarlo hoy":"Visiting today", "Todo":"All", "Figuras":"Figures", "Textos":"Texts", "Lugares":"Places", "Astrología":"Astrology", "Obras":"Works", "Símbolos":"Symbols"});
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
cartaOut = function(){ _cartaOut(); const a = $("#cnR .ds-acts"); if (a && CN.f){ a.insertAdjacentHTML("beforeend", `<button class="btn" data-sec3="transitos">Ver mis tránsitos</button><button class="btn" data-sec3="sinastria">Comparar con otra persona</button>`); a.querySelectorAll("[data-sec3]").forEach(b => b.onclick = e => { e.stopPropagation(); togglePanel(b.dataset.sec3, true); }); } };
const _fromHash3 = fromHash;
fromHash = function(){ if (!rutaHash()) _fromHash3(); };
window.addEventListener("hashchange", () => rutaHash());

/* ════════════════ js/ia.js ════════════════ */
/* ARCANUM · cuarta ampliación: significado de las cartas, psicomagia, IA conversacional
   (Ollama, Perplexica o en el navegador), clases de investigación, instalación y coherencia.
   Se carga después de mas.js. */
"use strict";

/* ═══════════════ INSTALACIÓN COMO APP ═══════════════ */
let INST = null;
window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); INST = e; instUI(); });
window.addEventListener("appinstalled", () => { INST = null; localStorage.setItem("arcanum.inst", "ok"); toast("Arcanum se ha instalado"); $("#instBar")?.remove(); instUI(); });
const esApp = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const esIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const esAndroid = () => /Android/.test(navigator.userAgent);
async function instalar(){
  if (INST){ INST.prompt(); const r = await INST.userChoice; if (r.outcome === "accepted") INST = null; instUI(); return; }
  togglePanel("instalar", true);
}
function instUI(){
  if (S.panel === "instalar") renderInstalar();
  const b = $("#hudInst"); if (b) b.hidden = esApp() || localStorage.getItem("arcanum.inst") === "ok" && !INST;
  if (INST && !matchMedia("(pointer: coarse)").matches) setTimeout(instBar, 1500);
}
function renderInstalar(){
  const ok = esApp(), ios = esIOS(), and = esAndroid(), pc = !ios && !and && !matchMedia("(pointer: coarse)").matches;
  const mac = /Macintosh/.test(navigator.userAgent), firefox = /Firefox\//.test(navigator.userAgent), safari = /Safari\//.test(navigator.userAgent) && !/Chrome|Chromium|Edg\//.test(navigator.userAgent);
  const bloquePC = `<div class="grp"><span>En el ordenador</span></div>
    <div class="pad2 inst">
      <div class="inst-p"><b>Windows, macOS, Linux o ChromeOS con Chrome o Edge</b><ol><li>Abre <code>${SITIO_CORTO}</code>.</li><li>Pulsa <b>Instalar Arcanum</b> en esta sección o en la cabecera, o el icono de instalar <span class="ios-sh" aria-hidden="true">⊕</span> a la derecha de la barra de direcciones.</li><li>Confirma. Arcanum se abre en su propia ventana y queda en el menú Inicio, el escritorio o el Dock, y en Windows puedes anclarla a la barra de tareas.</li></ol></div>
      <div class="inst-p"><b>Mac con Safari 17 o posterior</b><ol><li>Abre la página en Safari.</li><li>Menú <b>Archivo</b> → <b>Añadir al Dock</b>.</li></ol></div>
      <div class="inst-p"><b>Firefox</b><p>Firefox para ordenador no instala aplicaciones web: abre Arcanum en Chrome o Edge para instalarla.</p></div>
      <p class="hint">Para desinstalarla: en la ventana de la app, menú <b>⋮</b> → <b>Desinstalar Arcanum</b>; en el Mac, quítala del Dock y de la carpeta Aplicaciones.</p>
    </div>`;
  const avisoPC = pc && !ok && !INST ? `<p class="hint inst-av">${firefox ? "Estás en Firefox, que no instala aplicaciones web en el ordenador: abre esta página en Chrome o Edge." : safari && mac ? "En Safari: menú Archivo → Añadir al Dock." : "Si no ves el botón de instalar, mira el icono a la derecha de la barra de direcciones o el menú del navegador. Si ya la instalaste, ábrela desde el menú Inicio o el escritorio."}</p>` : "";
  $("#panelB").innerHTML = `<p class="hint">Arcanum es una aplicación web: se instala desde el navegador, ocupa muy poco (unos 3 MB), se abre a pantalla completa con su propio icono y funciona sin conexión con todo lo que ya hayas visitado. No pasa por ninguna tienda de aplicaciones.</p>
    ${ok ? `<div class="nat-hero"><span class="lb">Estado</span><h3>✓ Ya la estás usando como app</h3><p>Se actualiza sola cada vez que la abres con conexión.</p></div>` :
      INST ? `<div class="ds-acts tir-acts"><button class="btn pri" id="instGo">Instalar Arcanum</button></div>` : avisoPC}
    ${pc ? bloquePC : ""}
    <div class="grp"><span>${ios ? "En tu iPhone o iPad" : and ? "En tu Android" : "En el teléfono"}</span></div>
    <div class="pad2 inst">
      ${!ios ? `<div class="inst-p"><b>Android (Chrome, Edge, Samsung Internet)</b><ol><li>Abre <code>${SITIO_CORTO}</code>.</li><li>Toca el botón <b>Instalar Arcanum</b> de esta sección o, si no aparece, el menú <b>⋮</b> → <b>Instalar aplicación</b> (o «Añadir a pantalla de inicio»).</li><li>Confirma. El icono aparecerá junto a tus otras apps.</li></ol></div>` : ""}
      <div class="inst-p"><b>iPhone y iPad (Safari)</b><ol><li>Abre la página en <b>Safari</b> (en iOS 16.4 o posterior también sirven Chrome y Edge).</li><li>Toca el botón <b>Compartir</b> <span class="ios-sh" aria-hidden="true">⬆︎</span>.</li><li>Elige <b>Añadir a pantalla de inicio</b> y luego <b>Añadir</b>.</li></ol></div>
    </div>
    ${pc || ios || and ? "" : bloquePC}
    <div class="grp"><span>Qué funciona sin conexión</span></div>
    <p class="hint">El atlas, las fichas, el tarot, las tiradas, la astrología, el I Ching, las runas, los textos y tus notas. Necesitan internet la búsqueda en la web, los resúmenes en vivo de Wikipedia, las imágenes de los mazos y la IA (salvo el modelo descargado en el navegador).</p>
    <div class="grp"><span>Accesos directos</span></div>
    <p class="hint">Si mantienes pulsado el icono de la app en Android, o haces clic derecho en él en el ordenador, aparecen accesos directos a la IA, la tirada, el cielo de hoy y el significado de las cartas.</p>`;
  $("#instGo") && ($("#instGo").onclick = instalar);
}
function instBar(){
  if (esApp() || !localStorage.getItem("arcanum.bienv") || $("#instBar")) return;
  if (!matchMedia("(pointer: coarse)").matches && !INST) return;   // en el ordenador, solo si el navegador puede instalarla
  const t = +localStorage.getItem("arcanum.instNo") || 0; if (Date.now() - t < 14 * 864e5) return;
  document.body.insertAdjacentHTML("beforeend", `<div class="inst-bar" id="instBar" role="dialog" aria-label="Instalar Arcanum"><img src="icons/icon-192.png" alt=""><span><b>Instala Arcanum</b><i>A pantalla completa y sin conexión</i></span><button class="btn pri" id="instB">Instalar</button><button class="x" id="instX" aria-label="Ahora no">✕</button></div>`);
  $("#instB").onclick = () => { $("#instBar")?.remove(); instalar(); };
  $("#instX").onclick = () => { localStorage.setItem("arcanum.instNo", Date.now()); $("#instBar")?.remove(); };
}

/* ═══════════════ SIGNIFICADO DE LAS CARTAS ═══════════════ */
const SIGF = {f:"", q:"", inv:false};
const NUM_SIG = ["", "El comienzo, la semilla, la energía pura del palo", "La dualidad, el encuentro o la elección", "El primer fruto, la expansión, el grupo", "La estabilidad, la estructura, a veces el estancamiento", "La crisis, el conflicto o la prueba", "La armonía recuperada, el intercambio", "La evaluación, la estrategia, el esfuerzo interior", "El movimiento, el poder, la maestría", "La culminación del palo, en su forma más intensa", "El final del ciclo y el paso al siguiente"];
const cartaDeId = id => IDX.a[id] || IDX.n[id];
function sigHTML(id, full = true){
  const s = D.sig?.[id]; if (!s) return "";
  return `<div class="sg-k">${s.k.split(", ").map(k => `<span>${esc(k)}</span>`).join("")}</div>
    <dl class="sg-d"><dt>Al derecho</dt><dd>${esc(s.d)}</dd><dt>Invertida</dt><dd>${esc(s.i)}</dd>${full ? `<dt>En el amor</dt><dd>${esc(s.am)}</dd><dt>En el trabajo</dt><dd>${esc(s.tr)}</dd><dt>Consejo</dt><dd>${esc(s.c)}</dd>` : ""}</dl>`;
}
function renderSignificados(){
  const cs = [...D.tar.map(a => ({id:a.id, n:a.n, p:"mayores", h:a.r})), ...D.men.cartas.map(m => ({id:m.id, n:m.n, p:m.p, h:m.num === 1 ? "As" : m.num <= 10 ? m.r : m.r}))];
  const q = norm(SIGF.q), list = cs.filter(c => (!SIGF.f || c.p === SIGF.f) && (!q || norm(c.n + " " + (D.sig[c.id]?.k || "") + " " + (D.sig[c.id]?.d || "")).includes(q)));
  const hoy = (() => { const d = hoyISO(), s = [...d].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7); return cs[s % cs.length]; })();
  $("#panelB").innerHTML = `<p class="hint">El significado de los 78 arcanos tal como se leen hoy, en la tradición que va de la Golden Dawn a Waite y sus herederos. Son lecturas simbólicas, no predicciones: el mismo naipe se interpreta distinto según la pregunta y el resto de la tirada.</p>
    <button class="item sg-hoy" data-sg="${hoy.id}"><span class="av bk">✦</span><span class="tx"><b>Carta del día: ${esc(hoy.n)}</b><span>${esc(D.sig[hoy.id].d)}</span></span></button>
    <div class="chips">${[["", "Todas"], ["mayores", "Arcanos mayores"], ["bastos", "Bastos"], ["copas", "Copas"], ["espadas", "Espadas"], ["oros", "Oros"]].map(([k, n]) => `<button class="${SIGF.f === k ? "on" : ""}" data-sf="${k}">${n}</button>`).join("")}</div>
    <div class="fld"><input id="sgQ" type="search" placeholder="Busca una carta o una idea: amor, cambio, dinero…" value="${esc(SIGF.q)}"></div>
    <div id="sgL">${list.map(c => `<details class="sg-c" data-id="${c.id}"><summary><span class="sg-h">${esc(c.h)}</span><b>${esc(c.n)}</b><i>${esc(D.sig[c.id].k)}</i></summary>${sigHTML(c.id)}<button class="cl" data-go="${IDX.a[c.id] ? "a" : "n"}:${c.id}">Ficha completa, iconografía e historia →</button></details>`).join("") || '<p class="hint">Ninguna carta coincide.</p>'}</div>
    <div class="grp"><span>Cómo se leen</span></div>
    <div class="pad2 sg-how">
      <p><b>Arcanos mayores.</b> Veintidós cartas que hablan de grandes temas o etapas: se suele leer que, cuando dominan una tirada, la situación es importante o de fondo.</p>
      <p><b>Los palos.</b> Cada uno es un elemento y un ámbito: <b>Bastos</b>, fuego, la voluntad y los proyectos; <b>Copas</b>, agua, las emociones; <b>Espadas</b>, aire, la mente y el conflicto; <b>Oros</b>, tierra, el cuerpo, el trabajo y el dinero.</p>
      <p><b>Los números.</b> ${NUM_SIG.slice(1).map((t, i) => `<span class="sg-n"><b>${i + 1}</b> ${esc(t)}</span>`).join("")}</p>
      <p><b>Las figuras.</b> La Sota es el aprendiz o el mensaje; el Caballero, la acción y el movimiento; la Reina, el dominio interior del palo; el Rey, su dominio exterior. A menudo se leen como personas o actitudes.</p>
      <p><b>Las invertidas.</b> Son una costumbre moderna (Etteilla las sistematizó en el siglo XVIII); muchos lectores no las usan. Suelen leerse como la energía de la carta bloqueada, retrasada, interiorizada o en exceso.</p>
      <p><b>Dos escuelas.</b> La cartomancia busca predecir. La lectura simbólica, de Jung a la <button class="cl" data-sec="psicomagia">tarología de Jodorowsky</button>, usa las cartas como un espejo para pensar. La investigación no respalda ningún poder predictivo.</p>
    </div>
    <div class="ds-acts tir-acts"><button class="btn pri" data-sec="tirada">Hacer una tirada</button><button class="btn" data-sec="mazos">Ver los mazos</button><button class="btn" data-ia="Explícame cómo se combinan los significados de las cartas en una tirada de tres cartas, con un ejemplo.">Preguntar a la IA</button></div>`;
  const B = $("#panelB");
  $("#sgQ").oninput = e => { SIGF.q = e.target.value; const p = e.target.selectionStart; renderSignificados(); const i = $("#sgQ"); i.focus(); i.setSelectionRange(p, p); };
  B.onclick = e => {
    const b = e.target.closest("[data-sf],[data-go],[data-sec],[data-sg],[data-ia]"); if (!b) return;
    if (b.dataset.sf !== undefined){ SIGF.f = b.dataset.sf; renderSignificados(); return; }
    if (b.dataset.sg){ const d = B.querySelector(`details[data-id="${b.dataset.sg}"]`); if (!d){ SIGF.f = ""; SIGF.q = ""; renderSignificados(); } const d2 = $(`#sgL details[data-id="${b.dataset.sg}"]`); d2.open = true; d2.scrollIntoView({block:"start", behavior:"smooth"}); return; }
    if (b.dataset.sec){ togglePanel(b.dataset.sec, true); return; }
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    const [k, id] = b.dataset.go.split(":"); open(k, id);
  };
}
// el significado detallado en las fichas de cada carta
const _dsTarot = dsTarot;
dsTarot = function(id, B){ _dsTarot(id, B); sigEnFicha(id, B); };
const _dsMenor = dsMenor;
dsMenor = function(id, B){ _dsMenor(id, B); sigEnFicha(id, B); };
function sigEnFicha(id, B){
  if (!D.sig?.[id]) return;
  const secs = [...B.querySelectorAll(".ds-sec")], viejo = secs.filter(x => /^(Significado|Invertida)$/.test(x.querySelector("h4")?.textContent.trim()));
  const h = `<div class="ds-sec"><h4>Significado</h4>${sigHTML(id)}</div>`;
  if (viejo.length){ viejo[0].insertAdjacentHTML("beforebegin", h); viejo.forEach(x => x.remove()); }
  else secs[0] ? secs[0].insertAdjacentHTML("beforebegin", h) : B.insertAdjacentHTML("beforeend", h);
}
// en la tirada, el significado de la carta según su orientación
const _renderTirada4 = renderTirada;
renderTirada = function(){
  _renderTirada4();
  if (!D.sig) return;
  document.querySelectorAll("#panelB .tir-c").forEach(el => {
    const c = TIR.cards[+el.dataset.ci], s = c && D.sig[c.id], p = el.querySelector(".tir-t p");
    if (!s || !p) return;
    p.innerHTML = `${esc(c.inv ? s.i : s.d)} <span class="tir-c2">Consejo: ${esc(s.c)}</span>`;
  });
  const acts = $("#panelB .tir-acts");
  if (acts && TIR.open.size === TIR.cards.length && !$("#tirIA")) acts.insertAdjacentHTML("beforeend", `<button class="btn" id="tirIA">Interpretar con la IA</button>`);
  $("#tirIA") && ($("#tirIA").onclick = e => { e.stopPropagation(); const t = TIR.cards.map(c => `${c.pos}: ${cartaDeId(c.id)?.n}${c.inv ? " (invertida)" : ""}`).join("; "); iaPreguntar(`He hecho una tirada «${TIRADAS[TIR.t].n}» y han salido: ${t}. Ayúdame a leerla de forma simbólica, carta por carta y en conjunto.`); });
};

/* ═══════════════ PSICOMAGIA ═══════════════ */
function renderPsicomagia(){
  $("#panelB").innerHTML = `<div class="psm">
    <p class="hint">Describir una práctica no implica avalarla. La psicomagia no tiene validación clínica y no sustituye la atención psicológica ni médica.</p>
    <span class="lb">Alejandro Jodorowsky · desde los años setenta</span>
    <h2>Psicomagia</h2>
    <p class="psm-lead">Jodorowsky llamó así a una práctica de <b>actos simbólicos</b> diseñados a medida para cada persona. Su idea central: el inconsciente no entiende bien los razonamientos, pero sí los actos y las imágenes, y acepta el símbolo como si fuera real. En vez de hablar del problema, se le responde con un gesto.</p>
    <div class="grp"><span>De dónde viene</span></div>
    <ul class="psm-l">
      <li><b>El teatro pánico.</b> En 1962 fundó en París el Movimiento Pánico con Fernando Arrabal y Roland Topor: «efímeros», acciones teatrales irrepetibles que buscaban sacudir al espectador.</li>
      <li><b>El surrealismo.</b> El «acto poético», un gesto real e insólito hecho en la calle, heredado de la vanguardia.</li>
      <li><b>Pachita.</b> En México conoció a la curandera Bárbara Guerrero, «Pachita», famosa por sus «operaciones» rituales. Jodorowsky dijo haber aprendido de ella que el cuerpo responde a un teatro sagrado, aunque sea un engaño.</li>
      <li><b>El tarot.</b> Con Philippe Camoin restauró en 1997 el tarot de Marsella y propuso la <b>tarología</b>: el tarot como lenguaje para conocerse, no para adivinar.</li>
      <li><b>La familia.</b> Muchos actos trabajan con el árbol genealógico. Lo desarrolló como <b>metagenealogía</b>, cercana a la psicogenealogía de Anne Ancelin Schützenberger.</li>
    </ul>
    <div class="grp"><span>Anatomía de un acto</span></div>
    <div class="psm-steps">
      ${[["1", "La consulta", "Se escucha el problema, a menudo con una lectura de tarot o del árbol familiar."], ["2", "La metáfora", "Se busca la imagen que lo resume: una carga, una deuda, un vínculo que ata."], ["3", "La prescripción", "Un acto concreto con un objeto, un lugar, una acción y, a veces, otra persona."], ["4", "El acto real", "Debe hacerse de verdad, en el mundo físico, y llevarse hasta el final. Imaginarlo no basta."], ["5", "La carta", "La persona escribe contando lo que hizo y lo que sintió: así se cierra el proceso."]].map(([n, t, d]) => `<div><b>${n}</b><span><i>${t}</i>${d}</span></div>`).join("")}
    </div>
    <p class="hint">Estructura de los actos, a modo ilustrativo y sin valor de prescripción: <b>despedirse</b> (escribir a alguien que ya no está y enterrar la carta con una planta); <b>soltar una carga</b> (llevar durante días un peso que simboliza un problema y dejarlo en un lugar elegido); <b>reparar un vínculo</b> (devolver simbólicamente algo que se heredó y no se quería).</p>
    <div class="grp"><span>Obras</span></div>
    <ul class="psm-l">
      <li><i>Psicomagia</i> (1995), entrevistas con Gilles Farcet sobre el origen y los casos.</li>
      <li><i>La danza de la realidad</i> (2001), su autobiografía, y la película del mismo título (2013).</li>
      <li><i>Manual de psicomagia</i> (2009), consejos para casos concretos.</li>
      <li><i>Metagenealogía</i> (2011), con Marianne Costa, sobre el árbol genealógico.</li>
      <li><i>Psicomagia, un arte para sanar</i> (2019), documental en el que filma algunos actos.</li>
    </ul>
    <div class="grp"><span>Lo que dice la crítica</span></div>
    <p class="psm-p">No hay ensayos clínicos que la avalen; el propio Jodorowsky la presenta como «un arte para sanar», no como una ciencia. Sus defensores la comparan con prácticas sí estudiadas que también usan la acción simbólica: el <b>psicodrama</b> de Jacob L. Moreno, las terapias narrativas o los ritos de paso que describió la antropología (Arnold van Gennep, Victor Turner). Sus críticos señalan que algunos actos propuestos en sus libros son invasivos o polémicos, sobre todo los que implican a familiares, y advierten del riesgo de que sustituya un tratamiento necesario.</p>
    <div class="ds-acts tir-acts" style="padding:10px 0">
      <button class="btn pri" data-go="p:jodorowsky">Ficha de Jodorowsky</button>
      <button class="btn" data-sec="significados">El significado de las cartas</button>
      <button class="btn" data-ia="¿En qué se parece y en qué se diferencia la psicomagia de Jodorowsky del psicodrama de Moreno y de los rituales tradicionales?">Preguntar a la IA</button>
    </div></div>`;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-go],[data-sec],[data-ia]"); if (!b) return;
    if (b.dataset.sec){ togglePanel(b.dataset.sec, true); return; }
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    const [k, id] = b.dataset.go.split(":"); open(k, id, true);
  };
  if (typeof glLink === "function") glLink($("#panelB .psm"));
}

/* ═══════════════ IA: CONVERSAR SOBRE EL TEMA ═══════════════ */
const IA = Object.assign({motor:"ollama", ollama:"http://localhost:11434", perplexica:"http://localhost:8787/perplexica", modelo:"", pensar:true, atlas:true, aj:false, tutor:null},
  JSON.parse(localStorage.getItem("arcanum.ia") || "{}"));
const iaSave = () => { const {tutor, ...r} = IA; localStorage.setItem("arcanum.ia", JSON.stringify(r)); };
const CHAT = JSON.parse(localStorage.getItem("arcanum.chat") || "[]");
const chatSave = () => localStorage.setItem("arcanum.chat", JSON.stringify(CHAT.slice(-40)));
const IAX = {busy:false, ctrl:null, modelos:[], estado:"", wl:null, wlId:"", wlProg:""};
const MOTORES = {ollama:["Ollama", "Modelo abierto en tu ordenador (DeepSeek-R1, Qwen 3)"], perplexica:["Perplexica", "Investiga en la web y cita las fuentes"], navegador:["En el navegador", "Qwen 3 descargado en este dispositivo, sin servidor"]};
const STOP = new Set("para como cual cuales quien quienes donde cuando sobre entre desde hasta porque pero sino tambien esto esta este estos estas eso esos esas aquel tiene tienen tenia hacer hace dime explicame cuentame saber sabemos puedes podrias quiero queria fueron fue era eran sido ser estar segun cosa cosas tema forma manera algo alguien todo todos toda todas mucho muchos mas menos muy otro otra otros otras".split(" "));
const SISTEMA = `Eres el asistente de investigación de Arcanum, un atlas sobre la historia del esoterismo occidental (hermetismo, cábala, alquimia, astrología, tarot, magia, teosofía, Thelema, psicomagia y sus figuras).
Responde siempre en español, con claridad, rigor y un tono cercano.
Distingue siempre tres planos: lo que está documentado históricamente, lo que es leyenda o atribución tardía, y lo que es la creencia de una tradición. Describir una creencia no implica afirmarla.
Si no sabes algo o no hay fuentes fiables, dilo. No inventes fechas, citas ni títulos.
No des consejos médicos, psicológicos, legales ni financieros; si la pregunta toca la salud, recomienda acudir a un profesional.
Cuando te paso fichas del atlas, úsalas y cítalas con su código entre corchetes, por ejemplo [p:crowley] o [x:esmeralda]. Usa solo los códigos que te paso.
Sé conciso: unas 250 palabras como máximo, salvo que te pidan más. Usa listas o negritas solo cuando ayuden.`;
function ctxDe(k, id){
  const o = k === "gl" ? (D.glo || []).find(g => g.t === id) : IDX[k]?.[id]; if (!o) return "";
  if (k === "gl") return `[gl] ${o.t}: ${o.d}`;
  const sg = (k === "a" || k === "n") && D.sig?.[id] ? ` Significado: ${D.sig[id].d} Invertida: ${D.sig[id].i}` : "";
  const t = [o.n || o.k, o.a, o.rol, o.f, o.au, o.pais, o.era, o.res || o.sig || o.d || o.inf, o.cree ? "Creencias: " + o.cree.join("; ") : "", o.obras ? "Obras: " + o.obras.join("; ") : "", o.hist].filter(Boolean).join(". ");
  return `[${k}:${id}] ${t.replace(/\.\.+/g, ".").slice(0, 650)}${sg}`;
}
function iaContexto(q){
  const sc = new Map(), add = (o, w) => { if (!o || o.k === "sec") return; const key = o.k + ":" + o.id; sc.set(key, {o, s:(sc.get(key)?.s || 0) + w}); };
  const words = [...new Set(norm(q).split(/[^a-z0-9ñ]+/).filter(w => w.length > 3 && !STOP.has(w)))];
  try { findItems(q).slice(0, 4).forEach(o => add(o, 4)); } catch {}
  words.forEach(w => { try { findItems(w).slice(0, 5).forEach((o, i) => add(o, 2 - i * .2)); } catch {} });
  for (let i = 0; i < words.length - 1; i++){ try { findItems(words[i] + " " + words[i + 1]).slice(0, 3).forEach(o => add(o, 3)); } catch {} }
  (D.glo || []).forEach(g => { if (words.some(w => g.v.some(v => norm(v) === w))) add({k:"gl", id:g.t}, 2.5); });
  const top = [...sc.values()].sort((a, b) => b.s - a.s).slice(0, IA.motor === "navegador" ? 3 : 7);
  return {refs:top.map(x => x.o.k + ":" + x.o.id), txt:top.map(x => ctxDe(x.o.k, x.o.id)).filter(Boolean).join("\n")};
}
function mdIA(t){
  let h = esc(t.trim());
  h = h.replace(/^### (.*)$/gm, "<h5>$1</h5>").replace(/^## (.*)$/gm, "<h5>$1</h5>").replace(/^# (.*)$/gm, "<h5>$1</h5>");
  h = h.replace(/\*\*([^*\n]+)\*\*/g, "<b>$1</b>").replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<i>$2</i>").replace(/`([^`\n]+)`/g, "<code>$1</code>");
  h = h.replace(/\[(p|l|s|t|a|x|o|n|f|c|z|gl):([\w-]+)\]/g, (m, k, id) => { if (k === "gl") return ""; const o = IDX[k]?.[id]; return o ? `<button class="ia-ref" data-go="${k}:${id}">${esc(o.n || o.k || id)}</button>` : ""; });
  h = h.replace(/\[(\d{1,2})\]/g, '<sup class="ia-sup">$1</sup>');
  const lines = h.split("\n"), out = []; let list = null;
  for (const l of lines){
    const m = l.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (m){ const tag = /^\s*\d/.test(l) ? "ol" : "ul"; if (!list){ list = tag; out.push(`<${tag}>`); } out.push(`<li>${m[1]}</li>`); continue; }
    if (list){ out.push(`</${list}>`); list = null; }
    if (!l.trim()) out.push(""); else if (/^<h5>/.test(l)) out.push(l); else out.push(`<p>${l}</p>`);
  }
  if (list) out.push(`</${list}>`);
  return out.join("").replace(/<\/p><p>/g, "</p><p>");
}
function partirThink(t){
  const m = t.match(/^\s*<think>([\s\S]*?)(<\/think>|$)([\s\S]*)$/);
  return m ? {th:m[1], tx:m[3], abierto:!m[2]} : {th:"", tx:t, abierto:false};
}
function burbuja(m, i){
  if (m.r === "user") return `<div class="ia-m u"><p>${esc(m.t)}</p></div>`;
  const th = m.th || "", vivo = IAX.busy && i === CHAT.length - 1;
  return `<div class="ia-m a${m.err ? " err" : ""}">
    ${th ? `<details class="ia-th"${vivo && !m.t ? " open" : ""}><summary>${vivo && !m.t ? "Razonando…" : "Ver el razonamiento"}</summary><div>${esc(th).replace(/\n/g, "<br>")}</div></details>` : ""}
    <div class="ia-tx">${m.t ? mdIA(m.t) : vivo ? '<span class="spin"></span>' : ""}</div>
    ${m.src?.length ? `<div class="ia-src"><span class="lb">Fuentes</span>${m.src.map((s, j) => `<a href="${esc(s.u)}" target="_blank" rel="noopener"><sup>${j + 1}</sup>${esc(s.t || s.u)}</a>`).join("")}</div>` : ""}
    ${m.refs?.length && !vivo ? `<div class="ia-src"><span class="lb">Fichas consultadas</span>${m.refs.map(r => { const [k, id] = r.split(":"); const o = k === "gl" ? null : IDX[k]?.[id]; return o ? `<button class="ia-ref" data-go="${k}:${id}">${esc(o.n || o.k)}</button>` : ""; }).join("")}</div>` : ""}
    ${m.mot && !vivo ? `<span class="ia-mot">${esc(m.mot)}</span>` : ""}</div>`;
}
const SUGER = ["¿Quién fue John Dee y qué es leyenda en su historia?", "¿Qué es la psicomagia y de dónde viene?", "¿En qué se diferencia la cábala judía de la cábala hermética?", "¿Qué dice la investigación sobre el origen del tarot?", "¿Por qué se atribuyó a Hermes Trismegisto el Corpus Hermeticum?", "Explícame la Golden Dawn en cinco puntos"];
function renderIA(){
  const M = MOTORES[IA.motor], T = IA.tutor && CLASES.find(c => c.id === IA.tutor);
  $("#panelB").innerHTML = `<div class="ia">
    <div class="chips ia-mo">${Object.entries(MOTORES).map(([k, [n]]) => `<button class="${IA.motor === k ? "on" : ""}" data-mo="${k}">${n}</button>`).join("")}<button class="${IA.aj ? "on" : ""}" data-aj="1" aria-label="Ajustes de la IA">⚙ Ajustes</button></div>
    <p class="ia-st" id="iaSt"><i class="dot ${IAX.estado}"></i>${esc(IAX.estTxt || M[1])}</p>
    ${IA.aj ? iaAjustes() : ""}
    ${T ? `<div class="ia-tutor"><span class="lb">Modo tutor</span><b>${esc(T.n)}</b><button class="cl" data-tutoff="1">salir del modo tutor</button></div>` : ""}
    <div class="ia-log" id="iaLog">${CHAT.length ? CHAT.map(burbuja).join("") : `<div class="ia-vacio"><p>Pregunta lo que quieras sobre la historia del esoterismo, sus figuras, sus textos y sus prácticas. La IA consulta antes las fichas del atlas y las cita.</p><div class="ia-sug">${SUGER.map(s => `<button data-sug="${esc(s)}">${esc(s)}</button>`).join("")}</div><p class="fnote">Los modelos de lenguaje se equivocan: comprueba los datos en las fichas y las fuentes. Con Ollama y el modo en el navegador, tus preguntas no salen de tus dispositivos.</p></div>`}</div>
    <div class="ia-in"><textarea id="iaQ" rows="2" placeholder="Escribe tu pregunta…" aria-label="Pregunta para la IA"></textarea><button class="btn pri" id="iaGo">${IAX.busy ? "Detener" : "Enviar"}</button></div>
    <div class="ia-ft"><button class="cl" data-nuevo="1">Nueva conversación</button>${CHAT.length ? `<button class="cl" data-exp="1">Exportar (Markdown)</button>` : ""}<button class="cl" data-sec="clases">Clases de investigación</button><button class="cl" data-guia="1">Cómo instalar la IA local</button></div></div>`;
  const q = $("#iaQ");
  if (IAX.pref){ q.value = IAX.pref; IAX.pref = null; }
  q.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey){ e.preventDefault(); iaEnviar(); } };
  $("#iaGo").onclick = () => IAX.busy ? iaParar() : iaEnviar();
  $("#iaLog").scrollTop = 1e6;
  $("#panelB").onclick = e => {
    const b = e.target.closest("[data-mo],[data-aj],[data-sug],[data-go],[data-nuevo],[data-exp],[data-sec],[data-guia],[data-tutoff],[data-test],[data-wl]"); if (!b) return;
    if (b.dataset.mo){ IA.motor = b.dataset.mo; IAX.estado = ""; IAX.estTxt = ""; IAX.modelos = []; iaSave(); renderIA(); iaComprobar(); return; }
    if (b.dataset.aj){ IA.aj = !IA.aj; iaSave(); renderIA(); if (IA.aj) iaComprobar(); return; }
    if (b.dataset.sug){ $("#iaQ").value = b.dataset.sug; iaEnviar(); return; }
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id, true); return; }
    if (b.dataset.nuevo){ if (IAX.busy) iaParar(); CHAT.length = 0; chatSave(); renderIA(); return; }
    if (b.dataset.exp){ descargar(new Blob(["# Conversación con la IA · Arcanum\n\n" + CHAT.map(m => (m.r === "user" ? "**Pregunta:** " : "**Respuesta:** ") + m.t + (m.src?.length ? "\n\nFuentes:\n" + m.src.map(s => "- " + s.u).join("\n") : "")).join("\n\n")], {type:"text/markdown"}), "conversacion-arcanum.md"); return; }
    if (b.dataset.sec){ togglePanel(b.dataset.sec, true); return; }
    if (b.dataset.guia){ window.open(SITIO.repo + "/blob/main/ia/LEEME.md", "_blank", "noopener"); return; }
    if (b.dataset.tutoff){ IA.tutor = null; renderIA(); return; }
    if (b.dataset.test){ iaComprobar(true); return; }
    if (b.dataset.wl){ wlCargar().catch(() => {}); return; }
  };
  $("#panelB").onchange = e => {
    const t = e.target;
    if (t.id === "iaUrl"){ IA[IA.motor] = t.value.trim().replace(/\/+$/, ""); iaSave(); iaComprobar(true); }
    if (t.id === "iaMod"){ IA.modelo = t.value; iaSave(); renderIA(); }
    if (t.id === "iaPen"){ IA.pensar = t.checked; iaSave(); }
    if (t.id === "iaAt"){ IA.atlas = t.checked; iaSave(); }
  };
}
function iaAjustes(){
  const m = IA.motor;
  if (m === "navegador") return `<div class="ia-aj"><p>Descarga una vez un modelo Qwen 3 pequeño (alrededor de 1 GB) y lo ejecuta con la tarjeta gráfica del dispositivo mediante WebGPU. Funciona sin conexión después. Es mucho más limitado que un modelo de 8 000 millones de parámetros en Ollama.</p>
    <p>${"gpu" in navigator ? "✓ Este navegador tiene WebGPU." : "✗ Este navegador no tiene WebGPU: prueba con Chrome reciente en Android o en el ordenador, o con Safari en iOS 26."}</p>
    <div class="ds-acts" style="padding:4px 0"><button class="btn" data-wl="1">${IAX.wl ? "✓ Modelo cargado" : "Descargar y cargar el modelo"}</button></div><p class="fnote" id="wlP">${esc(IAX.wlProg)}</p>
    <label class="ia-ck"><input type="checkbox" id="iaAt"${IA.atlas ? " checked" : ""}> Consultar las fichas del atlas antes de responder</label></div>`;
  return `<div class="ia-aj">
    <label class="lb" for="iaUrl">Dirección de ${m === "ollama" ? "Ollama" : "Perplexica"}</label>
    <div class="ia-row"><input id="iaUrl" type="url" value="${esc(IA[m])}" placeholder="${m === "ollama" ? "http://localhost:11434" : "http://localhost:8787/perplexica"}"><button class="btn" data-test="1">Probar</button></div>
    <p class="fnote">${m === "ollama" ? "Con Docker y el puente, usa <code>http://localhost:8787/ollama</code>. Con Ollama instalado directamente, <code>http://localhost:11434</code> y la variable <code>OLLAMA_ORIGINS</code>." : "Perplexica necesita el puente de Arcanum para aceptar peticiones del navegador: <code>http://localhost:8787/perplexica</code>."}</p>
    <label class="lb" for="iaMod">Modelo</label>
    <select id="iaMod" class="fsel">${IAX.modelos.length ? IAX.modelos.map(n => `<option${n === IA.modelo ? " selected" : ""}>${esc(n)}</option>`).join("") : `<option value="${esc(IA.modelo)}">${esc(IA.modelo || "— pulsa Probar para ver los modelos —")}</option>`}</select>
    <p class="fnote">Recomendados: <code>qwen3:8b</code> o <code>deepseek-r1:8b</code> (unos 5 GB); <code>qwen3:14b</code> si tu equipo tiene 16 GB de memoria. Descárgalos con <code>ollama pull qwen3:8b</code>.</p>
    ${m === "ollama" ? `<label class="ia-ck"><input type="checkbox" id="iaPen"${IA.pensar ? " checked" : ""}> Mostrar el razonamiento del modelo (DeepSeek-R1, Qwen 3)</label>` : ""}
    <label class="ia-ck"><input type="checkbox" id="iaAt"${IA.atlas ? " checked" : ""}> Consultar las fichas del atlas antes de responder</label></div>`;
}
function iaEstado(cls, txt){ IAX.estado = cls; IAX.estTxt = txt; const s = $("#iaSt"); if (s) s.innerHTML = `<i class="dot ${cls}"></i>${esc(txt)}`; }
async function iaComprobar(forzar){
  if (IA.motor === "navegador"){ iaEstado("gpu" in navigator ? (IAX.wl ? "ok" : "") : "ko", "gpu" in navigator ? (IAX.wl ? "Modelo cargado: " + IAX.wlId : "Listo para descargar el modelo") : "Sin WebGPU en este navegador"); return; }
  const base = IA[IA.motor]; IAX.estado = "chk";
  try {
    if (IA.motor === "ollama"){
      const r = await fetch(base + "/api/tags", {signal:AbortSignal.timeout(4000)}); if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json(); IAX.modelos = j.models.map(m => m.name).filter(n => !/embed/.test(n));
      const pref = ["qwen3", "deepseek-r1", "qwen2.5", "llama", "gemma", "mistral"];
      if (!IAX.modelos.includes(IA.modelo)) IA.modelo = pref.map(p => IAX.modelos.find(n => n.startsWith(p))).find(Boolean) || IAX.modelos[0] || "";
      iaSave(); if (forzar || IA.aj) renderIA();
      iaEstado(IAX.modelos.length ? "ok" : "ko", IAX.modelos.length ? `Conectado a Ollama · ${IA.modelo}` : "Ollama responde, pero no tiene modelos: ejecuta «ollama pull qwen3:8b»");
    } else {
      const r = await fetch(base + "/api/providers", {signal:AbortSignal.timeout(5000)}); if (!r.ok) throw new Error("HTTP " + r.status);
      const j = await r.json(), ps = j.providers || [];
      IAX.modelos = ps.flatMap(p => (p.chatModels || []).map(m => m.key || m.name));
      if (!IAX.modelos.includes(IA.modelo)) IA.modelo = IAX.modelos[0] || IA.modelo;
      iaSave(); if (forzar || IA.aj) renderIA();
      iaEstado("ok", "Conectado a Perplexica" + (IA.modelo ? " · " + IA.modelo : ""));
    }
  } catch (e){
    iaEstado("ko", `No se pudo conectar con ${MOTORES[IA.motor][0]} en ${base}. ¿Está en marcha y permite este origen? Mira «Cómo instalar la IA local».`);
  }
}
function iaPreguntar(t){ IAX.pref = t; togglePanel("ia", true); setTimeout(() => $("#iaQ")?.focus(), 60); }
function iaParar(){ IAX.ctrl?.abort(); if (IAX.wl) try { IAX.wl.interruptGenerate(); } catch {} }
function iaPintar(){
  const log = $("#iaLog"); if (!log) return;
  const last = log.lastElementChild, m = CHAT[CHAT.length - 1];
  if (last && m) last.outerHTML = burbuja(m, CHAT.length - 1);
  log.scrollTop = 1e6;
}
let iaRAF = 0;
const iaPintarPronto = () => { if (!iaRAF) iaRAF = requestAnimationFrame(() => { iaRAF = 0; iaPintar(); }); };
async function iaEnviar(){
  const q = $("#iaQ")?.value.trim(); if (!q || IAX.busy) return;
  const hist = CHAT.filter(m => !m.err).slice(-8);
  const ctx = IA.atlas ? iaContexto(q) : {refs:[], txt:""};
  const T = IA.tutor && CLASES.find(c => c.id === IA.tutor);
  const sys = SISTEMA + (T ? `\n\nAhora actúas como tutor de la clase «${T.n}» de Arcanum. Objetivo de la clase: ${T.obj}. Enseña con preguntas socráticas, propone ejercicios cortos, corrige con amabilidad y no des la respuesta entera de golpe.` : "") +
    (ctx.txt ? `\n\nFichas del atlas relacionadas con la pregunta:\n${ctx.txt}` : "");
  CHAT.push({r:"user", t:q}); CHAT.push({r:"assistant", t:"", th:"", refs:ctx.refs, mot:""});
  IAX.busy = true; renderIA(); progReg("ia");
  const m = CHAT[CHAT.length - 1];
  const msgs = [{role:"system", content:sys}, ...hist.map(x => ({role:x.r, content:x.t})), {role:"user", content:q}];
  try {
    if (IA.motor === "ollama") await iaOllama(msgs, m);
    else if (IA.motor === "perplexica") await iaPerplexica(q, hist, m);
    else await iaNavegador(msgs, m);
    const p = partirThink(m.t); if (p.th){ m.th = (m.th || "") + p.th; m.t = p.tx; }
    m.t = m.t.trim(); if (!m.t && !IAX.ctrl?.signal.aborted) m.t = "(El modelo no devolvió texto.)";
  } catch (e){
    if (e.name === "AbortError") m.t = (m.t || "") + "\n\n*(Detenido.)*";
    else { m.err = true; m.t = `No se pudo obtener respuesta: ${e.message}. Revisa los ajustes o la guía de instalación.`; }
  }
  IAX.busy = false; IAX.ctrl = null; chatSave(); renderIA();
}
async function iaOllama(msgs, m){
  if (!IA.modelo) await iaComprobar();
  if (!IA.modelo) throw new Error("no hay ningún modelo elegido");
  m.mot = "Ollama · " + IA.modelo;
  const go = async think => {
    IAX.ctrl = new AbortController();
    const r = await fetch(IA.ollama + "/api/chat", {method:"POST", headers:{"Content-Type":"application/json"}, signal:IAX.ctrl.signal,
      body:JSON.stringify({model:IA.modelo, messages:msgs, stream:true, ...(think ? {think:true} : {}), options:{temperature:.6, num_ctx:8192}})});
    if (!r.ok){ const t = await r.text(); if (think && /think/i.test(t)) return go(false); throw new Error(`Ollama respondió ${r.status}: ${t.slice(0, 120)}`); }
    const rd = r.body.getReader(), dec = new TextDecoder(); let buf = "";
    for (;;){
      const {done, value} = await rd.read(); if (done) break;
      buf += dec.decode(value, {stream:true});
      let i; while ((i = buf.indexOf("\n")) >= 0){
        const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (!line) continue;
        const j = JSON.parse(line); if (j.error) throw new Error(j.error);
        if (j.message?.thinking) m.th += j.message.thinking;
        if (j.message?.content){ m.t += j.message.content; const p = partirThink(m.t); if (p.th && !IA.pensar){ /* se oculta al terminar */ } }
        iaPintarPronto();
      }
    }
    if (!IA.pensar) m.th = "";
  };
  await go(IA.pensar);
}
async function iaPerplexica(q, hist, m){
  const base = IA.perplexica; IAX.ctrl = new AbortController();
  const history = hist.map(x => [x.r === "user" ? "human" : "assistant", x.t]);
  const sysI = "Responde en español. Distingue lo documentado de la leyenda y de la creencia. Sé conciso.";
  let body = null;
  try {
    const j = await fetch(base + "/api/providers", {signal:AbortSignal.timeout(5000)}).then(r => r.ok ? r.json() : null), ps = j?.providers || [];
    const cp = ps.find(p => (p.chatModels || []).some(c => (c.key || c.name) === IA.modelo)) || ps.find(p => p.chatModels?.length), ep = ps.find(p => p.embeddingModels?.length);
    if (cp && ep && cp.id){ const cm = cp.chatModels.find(c => (c.key || c.name) === IA.modelo) || cp.chatModels[0];
      body = {chatModel:{providerId:cp.id, key:cm.key || cm.name}, embeddingModel:{providerId:ep.id, key:ep.embeddingModels[0].key || ep.embeddingModels[0].name}, optimizationMode:"balanced", focusMode:"webSearch", sources:["web"], query:q, history, systemInstructions:sysI, stream:false}; }
  } catch {}
  body ||= {chatModel:{provider:"ollama", name:IA.modelo || "qwen3:8b"}, embeddingModel:{provider:"ollama", name:"nomic-embed-text"}, optimizationMode:"balanced", focusMode:"webSearch", query:q, history, systemInstructions:sysI, stream:false};
  m.mot = "Perplexica · búsqueda web" + (IA.modelo ? " · " + IA.modelo : "");
  m.th = "Buscando en la web y leyendo las fuentes…"; iaPintarPronto();
  const r = await fetch(base + "/api/search", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(body), signal:IAX.ctrl.signal});
  if (!r.ok) throw new Error(`Perplexica respondió ${r.status}: ${(await r.text()).slice(0, 120)}`);
  const j = await r.json();
  m.th = ""; m.t = j.message || j.answer || "";
  m.src = (j.sources || []).map(s => ({t:s.metadata?.title || s.title, u:s.metadata?.url || s.url})).filter(s => s.u).slice(0, 10);
}
async function wlCargar(){
  if (IAX.wl) return IAX.wl;
  if (!("gpu" in navigator)) throw new Error("este navegador no tiene WebGPU");
  const setP = t => { IAX.wlProg = t; const p = $("#wlP"); if (p) p.textContent = t; iaEstado("", t.slice(0, 90)); };
  setP("Cargando la biblioteca WebLLM…");
  const W = await import("https://esm.run/@mlc-ai/web-llm");
  const ids = W.prebuiltAppConfig.model_list.map(x => x.model_id);
  const id = [/^Qwen3-1\.7B-q4f16_1-MLC$/, /^Qwen3-1\.7B/, /^Qwen3-0\.6B-q4f16_1-MLC$/, /^Qwen3-0\.6B/, /^Qwen2\.5-1\.5B-Instruct-q4f16_1-MLC$/].map(re => ids.find(i => re.test(i))).find(Boolean);
  if (!id) throw new Error("no se encontró un modelo Qwen compatible");
  IAX.wlId = id;
  IAX.wl = await W.CreateMLCEngine(id, {initProgressCallback:p => setP(p.text || "")});
  setP("Modelo listo: " + id); iaEstado("ok", "Modelo cargado en el navegador: " + id);
  return IAX.wl;
}
async function iaNavegador(msgs, m){
  m.mot = "En el navegador";
  const eng = await wlCargar(); m.mot = "En el navegador · " + IAX.wlId;
  IAX.ctrl = new AbortController();
  const it = await eng.chat.completions.create({messages:msgs, stream:true, temperature:.6, max_tokens:900});
  for await (const c of it){
    if (IAX.ctrl.signal.aborted) break;
    m.t += c.choices[0]?.delta?.content || "";
    const p = partirThink(m.t); if (p.th){ m.th = p.th; } iaPintarPronto();
  }
  const p = partirThink(m.t); if (p.th){ m.th = p.th; m.t = p.tx; }
}
// botón «Preguntar a la IA» en cada ficha
const _open4 = open;
open = function(k, id, fly){
  _open4(k, id, fly);
  if (k === "w") return;
  const acts = $("#dsB .ds-acts"), t = $("#dsB h2")?.textContent; if (!acts || !t || acts.querySelector("[data-iaf]")) return;
  acts.insertAdjacentHTML("beforeend", `<button class="btn" data-iaf="1">Preguntar a la IA</button>`);
  acts.querySelector("[data-iaf]").addEventListener("click", e => { e.stopPropagation(); iaPreguntar(`Sobre ${t}: ¿qué está documentado, qué es leyenda y por qué es importante en la historia del esoterismo?`); });
  if (k === "p" && id === "jodorowsky"){ acts.insertAdjacentHTML("afterbegin", `<button class="btn pri" data-psm="1">La psicomagia</button>`); acts.querySelector("[data-psm]").addEventListener("click", e => { e.stopPropagation(); togglePanel("psicomagia", true); }); }
};

/* ═══════════════ CLASES DE INVESTIGACIÓN ═══════════════ */
const CLASES = [
  {id:"fuentes", n:"Fuentes primarias y secundarias", min:10, obj:"distinguir una fuente primaria de una secundaria y saber cuándo usar cada una",
    par:["Una <b>fuente primaria</b> es un documento de la época o del protagonista: un tratado, un diario, una carta, un grimorio, una baraja. Una <b>fuente secundaria</b> es un estudio posterior que la interpreta: una biografía, una monografía académica, un artículo.", "En esoterismo la diferencia importa mucho, porque muchas obras se presentan como antiguas sin serlo, y muchas «historias del ocultismo» del siglo XIX repiten leyendas sin comprobarlas. Las primarias nos dicen qué se creía y cómo se escribía; las secundarias buenas nos dicen si eso es cierto y de dónde viene.", "Regla práctica: para saber qué pensaba alguien, lee su texto; para saber si algo pasó, busca un estudio académico reciente que cite documentos. Desconfía de cualquier afirmación sin cita."],
    ej:[["x:corpus", "Corpus Hermeticum (primaria)"], ["t:yates", "La tesis de Frances Yates (secundaria y su revisión)"], ["sec:biblio", "La bibliografía de Arcanum"]],
    tarea:"Elige una figura del atlas. En su ficha, separa las fuentes en dos columnas: primarias (escritas por ella o en su época) y secundarias (estudios). ¿Cuál es el estudio más reciente?",
    prompt:"Quiero practicar a distinguir fuentes primarias y secundarias. Ponme tres ejemplos sobre el esoterismo y pregúntame cuáles son primarias."},
  {id:"seudo", n:"Autores falsos y antigüedades inventadas", min:12, obj:"reconocer la seudoepigrafía y la falsa antigüedad, frecuentes en la literatura esotérica",
    par:["La <b>seudoepigrafía</b> es atribuir un texto a un autor famoso que no lo escribió. Era una práctica corriente en la Antigüedad: firmar como Hermes, Salomón o Pitágoras daba autoridad.", "El caso clásico es el Corpus Hermeticum: el Renacimiento lo creyó contemporáneo de Moisés, hasta que en 1614 Isaac Casaubon demostró, por su vocabulario griego, que era de los primeros siglos de nuestra era. El Zóhar, atribuido al rabino Simeón bar Yojai (siglo II), fue compuesto en Castilla a finales del siglo XIII, probablemente por Moisés de León. El Kybalion (1908) se presenta como sabiduría hermética, pero pertenece al Nuevo Pensamiento estadounidense.", "Pistas para detectarlo: anacronismos de lenguaje o de ideas, ausencia de manuscritos anteriores, una «cadena de transmisión» secreta que nadie puede comprobar y la coincidencia del texto con las preocupaciones de la época en que aparece."],
    ej:[["t:prisca", "La prisca theologia"], ["t:zohar", "La autoría del Zóhar"], ["t:kybalion", "El Kybalion"], ["t:tarotegipto", "El tarot «egipcio»"]],
    tarea:"Abre la teoría del tarot egipcio. ¿Quién lanzó la idea, en qué año y qué prueba se usó para refutarla?",
    prompt:"Quiero aprender a detectar textos con autor falso o antigüedad inventada. Hazme preguntas sobre el Corpus Hermeticum y el Zóhar."},
  {id:"leyenda", n:"Cómo evaluar una teoría o una leyenda", min:12, obj:"evaluar una teoría esotérica o histórica con criterios de evidencia",
    par:["Ante una afirmación extraordinaria, pregunta: ¿quién la hizo primero y cuándo?, ¿qué documento la sostiene?, ¿alguien la ha comprobado de forma independiente?, ¿qué explicación más sencilla existe?", "El Priorato de Sion parecía una sociedad secreta milenaria, pero sus «documentos» los depositó en la Biblioteca Nacional de Francia Pierre Plantard en los años sesenta, y él mismo admitió el fraude en 1993. El manuscrito Voynich, en cambio, sigue sin resolver: el pergamino se ha datado por carbono 14 a principios del siglo XV, pero su texto no se ha descifrado.", "Arcanum marca cada teoría con su estado: consenso académico, debatido, refutado o fraude probado, y sin resolver. Que algo esté «sin resolver» no significa que cualquier explicación valga lo mismo."],
    ej:[["t:priorato", "El Priorato de Sion"], ["t:voynich", "El manuscrito Voynich"], ["l:rennes", "Rennes-le-Château"], ["t:cifrados", "Los manuscritos cifrados de la Golden Dawn"]],
    tarea:"Elige una teoría marcada como «debatida». Escribe en tu cuaderno el mejor argumento a favor, el mejor en contra y qué prueba la resolvería.",
    prompt:"Quiero practicar cómo evaluar una leyenda esotérica. Usa el caso del Priorato de Sion y hazme preguntas paso a paso."},
  {id:"linajes", n:"Rastrear linajes e influencias", min:10, obj:"reconstruir quién influyó en quién y con qué grado de certeza",
    par:["No es lo mismo un <b>maestro</b> (relación personal documentada), una <b>influencia</b> (alguien leyó a otro) o una <b>afinidad</b> (ideas parecidas sin contacto probado). Muchas genealogías esotéricas convierten afinidades en linajes para ganar prestigio.", "La red de Arcanum distingue estos tipos de vínculo y cada uno lleva una nota. Las órdenes iniciáticas suelen reclamar linajes imposibles de verificar: la Golden Dawn decía descender de una adepta alemana, «Anna Sprengel», cuya existencia nunca se ha probado.", "Método: parte de una figura, busca sus maestros declarados, comprueba si hay cartas o testimonios de la época y anota la fuerza de cada vínculo (documentado, probable, legendario)."],
    ej:[["sec:conexiones", "Conexiones entre figuras"], ["sec:linajes", "Linajes de maestros"], ["p:mathers", "S. L. MacGregor Mathers"]],
    tarea:"En «Conexiones», busca el camino entre Pitágoras y Crowley. Para cada paso, indica si es una relación de maestro, una influencia o una traducción.",
    prompt:"Quiero aprender a distinguir una influencia documentada de un linaje legendario. Pregúntame sobre la Golden Dawn y Anna Sprengel."},
  {id:"archivos", n:"Investigar en archivos digitales", min:10, obj:"encontrar ediciones antiguas y estudios fiables en archivos abiertos y citarlos bien",
    par:["Gran parte de los textos esotéricos anteriores a 1930 son de dominio público y están digitalizados. Los mejores lugares para empezar son <b>Internet Archive</b> (libros escaneados), <b>Gallica</b> (Biblioteca Nacional de Francia), la <b>Wellcome Collection</b> (medicina, alquimia y magia), la <b>Biblioteca Digital Hispánica</b>, <b>e-rara</b> (Suiza) y la <b>Embassy of the Free Mind</b> (la Bibliotheca Philosophica Hermetica de Ámsterdam).", "Para estudios académicos: Google Académico, Dialnet (en español), la revista <i>Aries</i> y la colección del Centro de Historia de la Filosofía Hermética de Ámsterdam. Desconfía de las webs que reproducen textos sin decir de qué edición los toman.", "Al citar, anota autor, título, edición (año, editorial o impresor), página o folio y el enlace estable del archivo. Arcanum incluye un buscador web que consulta varias de estas fuentes a la vez."],
    ej:[["sec:web", "Búsqueda en la web"], ["sec:biblioteca", "Biblioteca de textos clave"], ["sec:lecturas", "Textos originales"]],
    tarea:"Busca en Internet Archive una edición de «De occulta philosophia» anterior a 1700. Anota el año, el impresor y el enlace en tu cuaderno.",
    prompt:"Quiero aprender a buscar fuentes en archivos digitales. Dame un pequeño reto para encontrar una edición antigua de un grimorio."},
  {id:"academia", n:"Cómo estudia el esoterismo la universidad", min:12, obj:"comprender el enfoque académico del esoterismo occidental y el agnosticismo metodológico",
    par:["Desde los años noventa, el esoterismo occidental es un campo universitario. Antoine Faivre lo definió por seis rasgos: las <b>correspondencias</b> entre todas las partes del universo, la <b>naturaleza viva</b>, la <b>imaginación y las mediaciones</b> (ángeles, símbolos), la experiencia de <b>transmutación</b> y, además, la <b>concordancia</b> entre tradiciones y la <b>transmisión</b> de maestro a discípulo.", "Wouter Hanegraaff propuso estudiarlo con <b>agnosticismo metodológico</b>: el historiador no decide si la magia funciona o si los ángeles existen, sino qué creían las personas, por qué y con qué consecuencias. También mostró que el esoterismo es, en buena parte, el «conocimiento rechazado» por la Ilustración y las Iglesias.", "Este es el criterio de Arcanum: describir las creencias con precisión, sin afirmarlas ni ridiculizarlas, y separar siempre la historia de la leyenda."],
    ej:[["p:faivre", "Antoine Faivre"], ["p:hanegraaff", "Wouter Hanegraaff"], ["p:yates", "Frances Yates"], ["p:scholem", "Gershom Scholem"]],
    tarea:"Elige una corriente del atlas y comprueba cuáles de los seis rasgos de Faivre aparecen en sus creencias.",
    prompt:"Explícame el agnosticismo metodológico con un ejemplo y luego hazme una pregunta para comprobar que lo entendí."},
  {id:"simbolos", n:"Leer una imagen simbólica", min:10, obj:"analizar un emblema o una carta en tres niveles: lo que se ve, lo que significaba y su contexto",
    par:["Los esoteristas pensaban con imágenes: emblemas alquímicos, cartas del tarot, diagramas cabalísticos. Para leerlos, el historiador del arte Erwin Panofsky propuso tres niveles: la <b>descripción</b> (qué se ve), la <b>iconografía</b> (qué significaban esos elementos en su época) y la <b>interpretación</b> (qué dice la imagen sobre la cultura que la produjo).", "Ejemplo: en el Mago del Rider-Waite se ve un joven ante una mesa con una copa, una espada, un basto y un oro; iconográficamente son los cuatro elementos y el símbolo del infinito; en su contexto, la carta expresa el ideal de la Golden Dawn del mago que domina la naturaleza, muy distinto del prestidigitador de feria del tarot de Marsella.", "Cuidado con las lecturas anacrónicas: un símbolo puede cambiar de sentido entre siglos, como la esvástica o el pentagrama."],
    ej:[["a:mago", "El Mago"], ["sec:mazos", "La misma carta en tres mazos"], ["sec:simbolos", "La sala de símbolos"]],
    tarea:"En «Comparar mazos», elige una carta y describe en tres frases sus tres niveles en el Marsella y en el Rider-Waite.",
    prompt:"Quiero practicar la lectura de una imagen simbólica en tres niveles. Elige un emblema alquímico o una carta y guíame."}
];
let CLA = null;
function renderClases(){
  const B = $("#panelB");
  if (!CLA){
    const hechas = CLASES.filter(c => PROG.usos["clase:" + c.id]).length;
    B.innerHTML = `<p class="hint">Siete clases breves para investigar el esoterismo con método: cómo usar las fuentes, detectar falsificaciones, evaluar leyendas y leer símbolos. Cada una incluye ejemplos del atlas, un ejercicio y la opción de practicar con la IA como tutora.</p>
      <div class="pg-bar" style="margin:4px 13px 2px"><i style="width:${hechas / CLASES.length * 100}%"></i></div><p class="fnote pad2">${hechas} de ${CLASES.length} completadas</p>` +
      CLASES.map((c, i) => `<button class="item cla-i" data-cla="${c.id}"><span class="av bk">${PROG.usos["clase:" + c.id] ? "✓" : i + 1}</span><span class="tx"><b>${esc(c.n)}</b><span>${c.min} min · Objetivo: ${esc(c.obj)}</span></span></button>`).join("");
  } else {
    const c = CLASES.find(x => x.id === CLA), i = CLASES.indexOf(c), hecha = !!PROG.usos["clase:" + c.id];
    B.innerHTML = `<div class="lec cla"><button class="btn" data-cla="">← Todas las clases</button>
      <span class="lb">Clase ${i + 1} DE ${CLASES.length} · ${c.min} minutos</span><h2>${esc(c.n)}</h2><p class="lec-au">Objetivo: ${esc(c.obj)}.</p>
      ${c.par.map(p => `<p class="cla-p">${p}</p>`).join("")}
      <div class="grp"><span>En el atlas</span></div>
      <div class="pad0">${c.ej.map(([go, t]) => `<button class="link" data-go="${go}"><span class="k" style="background:var(--au)"></span><b>${esc(t)}</b><i>abrir →</i></button>`).join("")}</div>
      <div class="cla-tarea"><span class="lb">Ejercicio</span><p>${esc(c.tarea)}</p></div>
      <div class="ds-acts tir-acts" style="padding:8px 0"><button class="btn pri" data-tut="${c.id}">Practicar con la IA</button><button class="btn${hecha ? " saved" : ""}" data-hecha="${c.id}">${hecha ? "✓ Completada" : "Marcar como completada"}</button>${CLASES[i + 1] ? `<button class="btn" data-cla="${CLASES[i + 1].id}">Siguiente clase →</button>` : ""}</div></div>`;
    if (typeof glLink === "function") glLink(B.querySelector(".cla"));
  }
  B.onclick = e => {
    const b = e.target.closest("[data-cla],[data-go],[data-tut],[data-hecha]"); if (!b) return;
    if (b.dataset.cla !== undefined){ CLA = b.dataset.cla || null; renderClases(); B.scrollTop = 0; return; }
    if (b.dataset.tut){ const c = CLASES.find(x => x.id === b.dataset.tut); IA.tutor = c.id; iaPreguntar(c.prompt); return; }
    if (b.dataset.hecha){ if (!PROG.usos["clase:" + b.dataset.hecha]) progReg("clase:" + b.dataset.hecha); renderClases(); toast("Clase completada"); return; }
    const [k, id] = b.dataset.go.split(":");
    if (k === "sec") togglePanel(id, true); else open(k, id, true);
  };
}
const _insignias = insignias;
insignias = function(){
  const ins = _insignias(), cl = Object.keys(PROG.usos).filter(k => k.startsWith("clase:")).length;
  ins.splice(9, 0, ["Investigador", "Completa tres clases de investigación", cl >= 3, "☿"], ["Metodólogo", "Completa todas las clases", cl >= CLASES.length, "⚖"], ["Conversador", "Haz diez preguntas a la IA", (PROG.usos.ia || 0) >= 10, "✎"]);
  return ins;
};

/* ═══════════════ COHERENCIA: ÍNDICE, RAÍL, ACERCA ═══════════════ */
const NUEVAS2 = [["significados", "Significado de las cartas"], ["psicomagia", "Psicomagia"], ["ia", "Conversa con la IA"], ["clases", "Clases de investigación"], ["instalar", "Instalar la app"]];
Object.assign(EN, {"Significado de las cartas":"Card meanings", "Psicomagia":"Psychomagic", "Conversa con la IA":"Talk with the AI", "Clases de investigación":"Research classes", "Instalar la app":"Install the app",
  "Enviar":"Send", "Detener":"Stop", "Preguntar a la IA":"Ask the AI", "Practicar con la IA":"Practise with the AI", "Marcar como completada":"Mark as done", "Instalar Arcanum":"Install Arcanum", "Instalar":"Install",
  "Qué significa hoy":"What it means today", "Al derecho":"Upright", "Invertida":"Reversed", "En el amor":"In love", "En el trabajo":"At work", "Consejo":"Advice", "Fuentes":"Sources", "Fichas consultadas":"Entries consulted",
  "Explorar":"Explore", "Saberes":"Knowledge", "Tarot":"Tarot", "Cielo y tiempo":"Sky and time", "Oráculos y prácticas":"Oracles and practices", "Textos y obras":"Texts and works", "Aprender":"Learn", "Herramientas":"Tools"});
SECC.push(...NUEVAS2.map(([id, t]) => [id, PREF.lang === "en" && EN[t] ? EN[t] : t]));
Object.assign(DESC, {significados:"Las 78 cartas: al derecho, invertidas, en el amor, el trabajo y un consejo", psicomagia:"Los actos simbólicos de Jodorowsky: origen, método y crítica",
  ia:"Pregunta y conversa sobre el esoterismo con un modelo abierto", clases:"Siete clases para investigar con método, con la IA como tutora", instalar:"Arcanum como app en el teléfono o el ordenador, con icono y sin conexión"});
Object.assign(ICON, {
  significados:'<rect x="5" y="3" width="11" height="17" rx="1"/><path d="M8.5 8h4M8.5 11h4M8.5 14h2.5"/><path d="M18 6.5l2 .5-3.5 14-5-1.3"/>',
  psicomagia:'<path d="M12 3a6 6 0 0 1 6 6c0 4-3 5-3 8H9c0-3-3-4-3-8a6 6 0 0 1 6-6z"/><path d="M9.5 20.5h5M12 9v4M10 11h4"/>',
  ia:'<path d="M4 5h16v11H9l-5 4z"/><circle cx="9" cy="10.5" r="1" fill="currentColor"/><circle cx="12" cy="10.5" r="1" fill="currentColor"/><circle cx="15" cy="10.5" r="1" fill="currentColor"/>',
  clases:'<path d="M2.5 9L12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.5c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3V11M21.5 9v5"/>',
  instalar:'<rect x="7" y="2.5" width="10" height="19" rx="1.5"/><path d="M12 7v7M9 11l3 3 3-3M10.5 18.5h3"/>'});
Object.assign(RENDER, {significados:renderSignificados, psicomagia:renderPsicomagia, ia:renderIA, clases:renderClases, instalar:renderInstalar});
// índice reorganizado por temas
GRUPOS.splice(0, GRUPOS.length,
  ["Explorar", ["figuras", "influyentes", "lugares", "visitar", "conexiones", "comparar", "linajes", "corrientes", "teorias"]],
  ["Aprender", ["ia", "clases", "recorridos", "lecturas", "prueba", "progreso"]],
  ["Tarot", ["tarot", "significados", "tirada", "mazos", "diario", "psicomagia"]],
  ["Cielo y tiempo", ["astrologia", "cielo", "carta", "transitos", "sinastria", "horas", "calendario"]],
  ["Oráculos y prácticas", ["iching", "runas", "geomancia", "gematria", "sigilos", "natal"]],
  ["Saberes", ["simbolos", "arbol", "corresp", "glosario"]],
  ["Textos y obras", ["biblioteca", "obras", "biblio"]],
  ["Herramientas", ["web", "cuaderno", "instalar", "ajustes", "acerca"]]);
if (PREF.lang === "en") GRUPOS.forEach(g => { if (EN[g[0]]) g[0] = EN[g[0]]; });
// la IA en la barra lateral
if (!RAIL_MAIN.includes("ia")) RAIL_MAIN.splice(RAIL_MAIN.indexOf("cuaderno"), 0, "ia");
// «Acerca de»: un solo mapa coherente de todo lo que hay
const _acerca3 = RENDER.acerca;
RENDER.acerca = function(){
  _acerca3();
  const ab = $("#panelB .about"); if (!ab) return;
  const nm = id => SECC.find(s => s && s[0] === id)?.[1] || id;
  ab.insertAdjacentHTML("afterbegin", `<h3>Todo Arcanum</h3><p>Ocho áreas, de lo histórico a lo práctico. Toca cualquier sección para abrirla.</p>
    <div class="ab-map">${GRUPOS.map(([g, ids]) => `<div><b>${esc(g)}</b>${ids.filter(id => RENDER[id] || SALAS.includes(id)).map(id => `<button class="cl" data-abp="${id}">${esc(nm(id))}</button>`).join("")}</div>`).join("")}</div>`);
  ab.querySelectorAll("[data-abp]").forEach(b => b.onclick = () => togglePanel(b.dataset.abp, true));
};
// panel más ancho para la conversación y las lecturas largas
const _togglePanel4 = togglePanel;
// paneles de lectura o trabajo que necesitan más anchura (cada ampliación añade los suyos)
const ANCHO = new Set(["ia", "clases", "lecturas", "psicomagia", "significados", "laboratorio", "musica", "itinerarios", "influyentes"]);
togglePanel = function(p, force){ _togglePanel4(p, force); $("#panel")?.classList.toggle("ancho", ANCHO.has(S.panel)); };
const _closePanel4 = closePanel;
closePanel = function(){ _closePanel4(); $("#panel")?.classList.remove("ancho"); };

const _bindUI4 = bindUI;
bindUI = function(){
  _bindUI4();
  fetch("data/significados.json").then(r => r.json()).then(s => { D.sig = s; if (S.panel === "significados") renderSignificados(); }).catch(() => {});
  setTimeout(instBar, 2500);
  $(".hud").insertAdjacentHTML("beforeend", `<button class="hud-inst" id="hudInst" aria-label="Instalar Arcanum en este ordenador"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/></svg><span>Instalar</span></button>`);
  $("#hudInst").onclick = instalar;
  instUI();
  if (S.panel === "ia") iaComprobar();
};
const _renderIA0 = renderIA;
renderIA = function(){ _renderIA0(); if (!IAX.estado && !IAX.busy) iaComprobar(); };

/* ════════════════ js/aprender.js ════════════════ */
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
      <div class="nat-hero"><span class="lb">Hoy</span><h3>${totPend ? `${totPend} tarjetas por repasar` : "Todo al día"}</h3><p>${totPend ? "Empieza por el mazo con más tarjetas pendientes." : "Puedes aprender tarjetas nuevas en cualquier mazo."}</p></div>
      ${Object.entries(MAZOS).map(([d, [n, desc]]) => { const s = st[d]; return `<button class="item mz-i" data-mz="${d}"><span class="mz-ring" style="--p:${s.dom / s.total * 100}"><b>${Math.round(s.dom / s.total * 100)}%</b></span><span class="tx"><b>${esc(n)}</b><span>${esc(desc)}</span><span class="mz-st">${s.pend ? `<em>${s.pend} por repasar</em> · ` : ""}${s.nuevas} nuevas · ${s.dom}/${s.total} dominadas</span></span></button>`; }).join("")}
      <p class="fnote pad2">«Dominada» quiere decir que ha subido a la caja 4 de 5: la has acertado varias veces seguidas, con días de separación.</p>`;
    B.onclick = e => { const b = e.target.closest("[data-mz]"); if (!b) return; memSesion(b.dataset.mz); renderMemoria(); };
    return;
  }
  const [n] = MAZOS[MS.d];
  if (MS.i >= MS.cola.length){
    const s = memEstado(MS.d);
    B.innerHTML = `<div class="qz-end"><span class="lb">${esc(n)}</span><b>${MS.ok}</b><p>${MS.cola.length ? `aciertos en esta sesión${MS.fallo ? `, ${MS.fallo} repeticiones` : ""}.` : "No había tarjetas pendientes."}</p><p class="fnote">${s.dom} de ${s.total} dominadas · ${s.nuevas} nuevas por aprender</p>
      <div class="ds-acts tir-acts" style="justify-content:center"><button class="btn pri" data-otra="1">${s.nuevas || s.pend ? "Seguir con este mazo" : "Repasar otra vez"}</button><button class="btn" data-salir="1">Todos los mazos</button></div></div>`;
    B.onclick = e => { const b = e.target.closest("[data-otra],[data-salir]"); if (!b) return; if (b.dataset.otra){ memSesion(MS.d); if (!MS.cola.length) MS.cola = shuf(MAZOS[MS.d][2]()).slice(0, 10); } else MS.d = null; renderMemoria(); };
    return;
  }
  const c = MS.cola[MS.i], s = MEM[memKey(MS.d, c.k)];
  B.innerHTML = `<div class="mf-top"><button class="cl" data-salir="1">← Mazos</button><span>${esc(n)} · ${MS.i + 1} / ${MS.cola.length}</span><span>${s ? "caja " + (s.b + 1) : "nueva"}</span></div>
    <div class="qz-bar"><i style="width:${MS.i / MS.cola.length * 100}%"></i></div>
    <div class="mf${MS.vuelta ? " vuelta" : ""}" id="mf" tabindex="0" role="button" aria-label="Dar la vuelta a la tarjeta"><div class="mf-in"><div class="mf-a">${c.f}</div><div class="mf-b">${c.b}${c.go ? `<button class="cl" data-go="${c.go}">ver la ficha →</button>` : ""}</div></div></div>
    ${MS.vuelta ? `<p class="mf-h">¿La sabías?</p><div class="mf-r"><button class="btn" data-nota="0"><kbd>1</kbd> Otra vez</button><button class="btn" data-nota="1"><kbd>2</kbd> Bien</button><button class="btn pri" data-nota="2"><kbd>3</kbd> Fácil</button></div>`
      : `<div class="mf-r"><button class="btn pri" data-girar="1">Mostrar la respuesta <kbd>espacio</kbd></button></div>`}`;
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
        dato:"Los grados de la Golden Dawn corresponden a las sefirot: Celador (1=10) a Malkuth, Teórico (2=9) a Yesod, y así hacia arriba. Son los mismos grados que usa la sección «Tu progreso» de Arcanum."},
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
    B.innerHTML = `<div class="cr"><span class="lb">${esc(C.n)}</span><h2>Fin de la crónica</h2><p class="cr-t">${esc(C.fin)} Has visitado ${CR.vis.length} de ${Object.keys(C.esc).length} escenas.</p>
      ${P ? `<div class="grp"><span>¿Qué recuerdas? · ${Q.i + 1} / ${C.pregs.length}</span></div><h3 class="cr-q">${esc(P[0])}</h3><div class="qz-o">${Q.ops[Q.i].map((o, i) => `<button class="qz-b${Q.ans != null ? (o === P[1] ? " ok" : i === Q.ans ? " ko" : " off") : ""}" data-cq="${i}" ${Q.ans != null ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>${Q.ans != null ? `<div class="ds-acts tir-acts"><button class="btn pri" data-cn="1">${Q.i < C.pregs.length - 1 ? "Siguiente →" : "Ver resultado"}</button></div>` : ""}`
        : `<div class="qz-end"><b>${Q.ok} / ${C.pregs.length}</b><p>${Q.ok === C.pregs.length ? "Memoria de cronista." : "Vuelve a recorrer la historia por otro camino."}</p></div>
        <div class="ds-acts tir-acts" style="justify-content:center"><button class="btn pri" data-rei="1">Recorrer otro camino</button><button class="btn" data-sal="1">Otras crónicas</button></div>`}</div>`;
  } else {
    const E = C.esc[CR.e], n = CR.vis.length;
    B.innerHTML = `<div class="cr"><button class="cl" data-sal="1">← Crónicas</button>
      <span class="lb">${esc(C.n)} · escena ${n}</span>
      <p class="cr-t">${E.t}</p>
      <details class="cr-d"><summary>Lo que dice la historia</summary><p>${esc(E.dato)}</p></details>
      ${E.go?.length ? `<div class="cr-go">${E.go.map(g => { const [k, id] = g.split(":"); const nm = k === "sec" ? SECC.find(s => s && s[0] === id)?.[1] : (IDX[k]?.[id]?.n || IDX[k]?.[id]?.k); return nm ? `<button class="cl" data-go="${g}">${esc(k === "sec" ? nm : nm)}</button>` : ""; }).join("")}</div>` : ""}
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
const FASES_A = [["", "Materia prima"], ["", "Preparación"], ["Nigredo", "La obra al negro"], ["Albedo", "La obra al blanco"], ["Citrinitas", "La obra al amarillo"], ["Rubedo", "La obra al rojo"], ["Rubedo", "La piedra filosofal"]];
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
      <div class="lab-p">${p ? `<span class="lb">Puerta ${LAB.i} · ${esc(p[0].toUpperCase())}</span><p>${esc(p[2])}</p><p class="fnote">Lectura espiritual: ${esc(p[3])}</p>` : `<span class="lb">El vaso sellado</span><p>En el «huevo filosófico» espera la materia prima, oscura y sin forma. El fuego del atanor está apagado.</p>`}
        ${LAB.err ? `<p class="lab-err">Esa no es la puerta que sigue. ${LAB.err} ${LAB.err === 1 ? "error" : "errores"}.</p>` : ""}</div>
    </div>
    <div class="lab-ops">${hecho ? `<div class="nat-hero"><span class="lb">La obra completa</span><h3>☉ La piedra filosofal</h3><p>Has recorrido las doce puertas${LAB.modo === "reto" ? ` con ${LAB.err} ${LAB.err === 1 ? "error" : "errores"}` : ""}. Ripley avisaba de que la mayoría fracasaba por impaciencia: el fuego debía ser lento.</p></div><button class="btn pri" data-lr="1">Empezar de nuevo</button>`
      : `<span class="lb">${LAB.modo === "guiado" ? "Siguiente puerta" : "¿Qué operación sigue?"}</span>${ops.map(o => `<button class="btn${LAB.modo === "guiado" ? " pri" : ""}" data-op="${o[1]}">${esc(o[0])}</button>`).join("")}`}</div>
    <div class="lab-tl">${PUERTAS.map((x, k) => `<span class="${k < LAB.i ? "on" : ""}" style="--c:${x[4]}" title="${k + 1}. ${esc(x[0])}"></span>`).join("")}</div>
    <div class="grp"><span>Los colores de la obra</span></div>
    <p class="hint">La secuencia de colores (negro, blanco, amarillo, rojo) viene de la alquimia griega de Zósimo de Panópolis; más tarde se redujo a tres, sin el amarillo. Las operaciones describen procesos reales de laboratorio, como la calcinación, la destilación o la sublimación, pero su orden y su número cambian de un autor a otro: Ripley da doce; otros, siete o catorce. Jung leyó todo el proceso como una imagen de la individuación psicológica.</p>
    <div class="ds-acts tir-acts"><button class="btn" data-go="p:zosimo">Zósimo</button><button class="btn" data-go="p:maier">Michael Maier</button><button class="btn" data-go="x:esmeralda">Tabla de esmeralda</button><button class="btn" data-sec="musica">Música de las esferas</button></div>`;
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
    <div class="grp"><span>1 · El monocordio de Pitágoras</span></div>
    <p class="hint">Según la tradición, Pitágoras descubrió que las consonancias nacen de dividir una cuerda en proporciones de números pequeños: 2:1 da la octava, 3:2 la quinta y 4:3 la cuarta. Toca un intervalo para oír la cuerda entera y la parte pisada a la vez.</p>
    <div class="chips">${INTERV.map((x, k) => `<button class="${MUS.iv === k ? "on" : ""}" data-iv="${k}">${x[0]} · ${x[1]}:${x[2]}</button>`).join("")}</div>
    <div class="pad2">${cuerdaSVG(a, b)}</div>
    <div class="ds-acts tir-acts"><button class="btn pri" data-play="iv">♪ Escuchar ${esc(n)}</button><button class="btn" data-play="escala">♪ Escala pitagórica</button></div>
    <div class="grp"><span>2 · La armonía de los mundos de Kepler</span></div>
    <p class="hint">Kepler midió la velocidad angular de cada planeta visto desde el Sol en su punto más lejano (afelio) y más cercano (perihelio). Las razones entre ambas le parecieron intervalos musicales: cada planeta canta una pequeña melodía que sube y baja a lo largo de su órbita. Buscando esta armonía encontró su tercera ley.</p>
    <div class="kep">${KEP.map((k, i) => { const e = KEPL[k[0]]?.[1] ?? .0167, real = ((1 - e) / (1 + e)) ** 2; return `<button data-kep="${i}"><b>${PG[k[0]] || "♁"} ${esc(k[1])}</b><span>${esc(k[3])}</span><i>razón actual de velocidades ${real.toFixed(3).replace(".", ",")} · Kepler ${k[2].toFixed(3).replace(".", ",")}</i></button>`; }).join("")}</div>
    <div class="ds-acts tir-acts"><button class="btn pri" data-play="coro">♪ El coro de los planetas</button><button class="btn" data-play="hoy">♪ El cielo de hoy</button></div>
    <p class="fnote pad2">«El cielo de hoy» es un juego de Arcanum: asigna a cada planeta la nota de la escala pitagórica que corresponde a su signo actual. La razón actual se calcula con la excentricidad de cada órbita (JPL); las de Kepler son las suyas.</p>
    <div class="grp"><span>De Pitágoras a hoy</span></div>
    <p class="hint">Platón describió en el mito de Er unas sirenas que cantan sobre las esferas celestes. Boecio llamó <i>musica mundana</i> a la armonía del cosmos, y Robert Fludd dibujó en 1617 un monocordio divino que une la tierra con el cielo. Michael Maier compuso para su <i>Atalanta fugiens</i> (1617) cincuenta fugas, una por emblema alquímico. Hoy sabemos que los planetas no suenan, pero la búsqueda de armonías matemáticas en la naturaleza fue un motor de la ciencia.</p>
    <div class="ds-acts tir-acts"><button class="btn" data-go="p:pitagoras">Pitágoras</button><button class="btn" data-go="p:fludd">Robert Fludd</button><button class="btn" data-go="p:maier">Michael Maier</button></div>`;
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
    B.innerHTML = `<div class="it"><button class="cl" data-it="">← Itinerarios</button><span class="lb">Itinerario · ${h} DE ${ps.length}</span><h2>${esc(n)}</h2><p class="lec-au">${esc(d)}</p>
      <div class="pg-bar"><i style="width:${h / ps.length * 100}%"></i></div>
      <ol class="it-l">${ps.map(([t, go], k) => { const ok = ITS[id + ":" + k]; return `<li class="${ok ? "ok" : ""}"><button class="it-ck" data-ck="${k}" aria-label="${ok ? "Desmarcar" : "Marcar como hecho"}">${ok ? "✓" : k + 1}</button><button class="it-go" data-paso="${esc(go)}" data-k="${k}">${esc(t)}<i>${{sec:"sección", p:"figura", t:"teoría", x:"texto", cla:"clase", lec:"lectura", mem:"memoria", cro:"crónica"}[go.split(":")[0]] || "ficha"} →</i></button></li>`; }).join("")}</ol>
      ${h === ps.length ? `<div class="nat-hero"><span class="lb">Completado</span><h3>✦ ${esc(n)}</h3><p>Pon a prueba lo aprendido con una ronda de preguntas o pide a la IA que te examine.</p></div><div class="ds-acts tir-acts"><button class="btn pri" data-paso="sec:prueba">Pon a prueba tu saber</button></div>` : ""}</div>`;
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
const NUEVAS3 = [["memoria", "Tarjetas de memoria"], ["cronicas", "Crónicas interactivas"], ["laboratorio", "Laboratorio alquímico"], ["musica", "Música de las esferas"], ["itinerarios", "Itinerarios de aprendizaje"]];
Object.assign(EN, {"Tarjetas de memoria":"Memory cards", "Crónicas interactivas":"Interactive chronicles", "Laboratorio alquímico":"Alchemical lab", "Música de las esferas":"Music of the spheres", "Itinerarios de aprendizaje":"Learning paths",
  "Mostrar la respuesta":"Show the answer", "Otra vez":"Again", "Bien":"Good", "Fácil":"Easy", "Lo que dice la historia":"What history says", "Modo guiado":"Guided mode", "Empezar de nuevo":"Start again"});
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

/* ════════════════ js/cultura.js ════════════════ */
/* ARCANUM · el ocultismo en la cultura: personas influyentes con su grado de implicación,
   línea del tiempo, filtros, tarjetas de memoria, preguntas e itinerario. Se carga después de aprender.js. */
"use strict";

const IMPL = {
  pr:["Practicante", "Practicó rituales, adivinación, alquimia o sesiones espiritistas.", "#d9b25c"],
  mi:["Miembro", "Perteneció a una orden, logia o sociedad esotérica.", "#8f7bd8"],
  es:["Estudioso", "Estudió o investigó estas ideas, con mayor o menor convicción.", "#4fb5c9"],
  in:["Inspiración", "Tomó sus símbolos e ideas para su obra, sin práctica conocida.", "#4fb59a"],
  co:["Consultante", "Consultó a astrólogos, videntes o médiums.", "#d48ab0"],
  me:["Mecenas", "Protegió y financió a quienes practicaban estas artes.", "#d9805f"]
};
const AMBITOS = ["Política", "Ciencia", "Literatura", "Arte", "Música", "Cine", "Religión"];
const INF = {amb:"", imp:"", q:"", orden:"crono"};
const impTag = p => p.imp && IMPL[p.imp] ? `<span class="imp" style="--c:${IMPL[p.imp][2]}">${IMPL[p.imp][0]}</span>` : "";
function lineaSVG(ps){
  const y0 = 1450, y1 = 2030, W = 600, R = 22, x = y => 46 + (y - y0) / (y1 - y0) * (W - 56);
  const cols = {Política:"#d9483c", Ciencia:"#4fb5c9", Literatura:"#d9b25c", Arte:"#4fb59a", Música:"#8f7bd8", Cine:"#d48ab0", Religión:"#9a9384"};
  const fil = AMBITOS.map(a => ps.filter(p => p.inf === a && p.y0 != null));
  let h = "";
  for (let s = 1500; s <= 2000; s += 100) h += `<line x1="${x(s)}" y1="4" x2="${x(s)}" y2="${8 + AMBITOS.length * R}" class="ln-g"/><text x="${x(s)}" y="${26 + AMBITOS.length * R}" class="ln-t">${s}</text>`;
  fil.forEach((arr, i) => {
    const y = 14 + i * R;
    h += `<text x="0" y="${y + 5}" class="ln-a">${AMBITOS[i].slice(0, 3)}</text>`;
    arr.forEach(p => { const a = Math.max(y0, p.y0), b = Math.min(y1, p.y1 ?? 2026);
      h += `<line x1="${x(a)}" y1="${y}" x2="${x(b)}" y2="${y}" stroke="${cols[p.inf]}" class="ln-p" data-id="${p.id}"><title>${esc(p.n)} (${esc(p.a)})</title></line>`; });
  });
  return `<svg viewBox="0 0 ${W} ${32 + AMBITOS.length * R}" class="ln-svg" role="img" aria-label="Línea del tiempo de las personas influyentes">${h}</svg>`;
}
RENDER.influyentes = function(){
  const all = D.per.filter(p => p.inf), q = norm(INF.q);
  const ps = all.filter(p => (!INF.amb || p.inf === INF.amb) && (!INF.imp || p.imp === INF.imp) && (!q || norm(p.n + " " + p.rol + " " + p.res + " " + p.obras.join(" ")).includes(q)));
  const cnt = k => all.filter(p => p.inf === k).length, cntI = k => all.filter(p => p.imp === k && (!INF.amb || p.inf === INF.amb)).length;
  const ord = INF.orden === "crono" ? (a, b) => (a.y0 ?? 0) - (b.y0 ?? 0) : (a, b) => a.n.localeCompare(b.n, "es");
  const grupos = INF.amb ? [INF.amb] : AMBITOS;
  $("#panelB").innerHTML = `<p class="hint">${all.length} personas célebres de la política, la ciencia, la literatura, el arte, la música y el cine que practicaron, estudiaron o se inspiraron en el esoterismo. La etiqueta de cada una indica hasta dónde llegó su implicación, según las fuentes: no es lo mismo pertenecer a una orden que citar a Crowley en una canción.</p>
    <div class="pad2">${lineaSVG(all)}</div>
    <div class="chips"><button class="${!INF.amb ? "on" : ""}" data-amb="">Todos · ${all.length}</button>${AMBITOS.filter(cnt).map(a => `<button class="${INF.amb === a ? "on" : ""}" data-amb="${a}">${a} · ${cnt(a)}</button>`).join("")}</div>
    <div class="chips imp-f">${Object.entries(IMPL).filter(([k]) => cntI(k)).map(([k, [n, d, c]]) => `<button class="${INF.imp === k ? "on" : ""}" data-imp="${k}" title="${esc(d)}"><i style="background:${c}"></i>${n} · ${cntI(k)}</button>`).join("")}</div>
    <div class="fld rsel"><input id="infQ" type="search" placeholder="Busca un nombre, una obra o una idea…" value="${esc(INF.q)}"><button class="btn" id="infO">${INF.orden === "crono" ? "Cronológico" : "A–Z"}</button></div>
    ${INF.imp ? `<p class="fnote pad2">${esc(IMPL[INF.imp][0])}: ${esc(IMPL[INF.imp][1])}</p>` : ""}
    <div id="infL">${grupos.map(a => { const xs = ps.filter(p => p.inf === a).sort(ord); return xs.length ? `<div class="grp"><span>${a} · ${xs.length}</span></div>` + xs.map(p =>
      `<button class="item" data-id="${p.id}"><span class="av">${avatar(p)}</span><span class="tx"><b>${esc(p.n)}</b><span>${esc(p.a)} · ${esc(p.rol)}</span></span>${impTag(p)}</button>`).join("") : ""; }).join("") || '<p class="hint">Nadie coincide con estos filtros.</p>'}</div>
    <div class="ds-acts tir-acts"><button class="btn" data-sec="itinerarios">Itinerario: el ocultismo en la cultura</button><button class="btn" data-mem="cultura">Tarjetas de memoria</button><button class="btn" data-ia="¿Qué artistas, escritores y científicos famosos se interesaron por el ocultismo y hasta dónde llegó su implicación?">Preguntar a la IA</button></div>`;
  const B = $("#panelB");
  $("#infQ").oninput = e => { INF.q = e.target.value; const p = e.target.selectionStart; RENDER.influyentes(); const i = $("#infQ"); i.focus(); i.setSelectionRange(p, p); };
  $("#infO").onclick = () => { INF.orden = INF.orden === "crono" ? "az" : "crono"; RENDER.influyentes(); };
  B.onclick = e => {
    const b = e.target.closest("[data-amb],[data-imp],[data-id],[data-sec],[data-mem],[data-ia]"); if (!b) return;
    if (b.dataset.amb !== undefined){ INF.amb = b.dataset.amb; INF.imp = ""; RENDER.influyentes(); return; }
    if (b.dataset.imp){ INF.imp = INF.imp === b.dataset.imp ? "" : b.dataset.imp; RENDER.influyentes(); return; }
    if (b.dataset.sec){ ITA = "cultura"; togglePanel("itinerarios", true); return; }
    if (b.dataset.mem){ memSesion("cultura"); togglePanel("memoria", true); return; }
    if (b.dataset.ia){ iaPreguntar(b.dataset.ia); return; }
    open("p", b.dataset.id, true);
  };
};
DESC.influyentes = "Gobernantes, científicos, escritores, artistas, músicos y cineastas atraídos por lo oculto";

// la ficha de cada figura explica su grado de implicación
const _dsPersona = dsPersona;
dsPersona = function(id, B){
  _dsPersona(id, B);
  const p = IDX.p[id]; if (!p?.imp || !IMPL[p.imp]) return;
  const [n, d, c] = IMPL[p.imp];
  const semb = [...B.querySelectorAll(".ds-sec")].find(s => /SEMBLANZA/.test(s.querySelector("h4")?.textContent || ""));
  const otros = D.per.filter(x => x.inf && x.inf === p.inf && x.id !== id).sort(() => Math.random() - .5).slice(0, 4);
  semb?.insertAdjacentHTML("beforebegin", `<div class="ds-sec"><h4>Su relación con lo oculto</h4><p><span class="imp" style="--c:${c}">${n}</span> ${esc(d)}</p></div>`);
  if (otros.length) B.querySelector(".ds-acts")?.insertAdjacentHTML("beforebegin", `<div class="ds-sec"><h4>Otras figuras de ${esc(p.inf)}</h4>${otros.map(o => `<button class="link" data-go="p:${o.id}"><span class="k" style="background:${IMPL[o.imp]?.[2] || "var(--au)"}"></span><b>${esc(o.n)}</b><i>${esc(o.rol)}</i></button>`).join("")}</div>`);
};

// tarjetas de memoria: el ocultismo en la cultura
MAZOS.cultura = ["El ocultismo en la cultura", "Quién fue cada figura célebre y qué relación tuvo con lo oculto",
  () => D.per.filter(p => p.inf).map(p => ({k:p.id, f:`<p class="mf-big">${esc(p.n)}</p><p class="mf-q">¿A qué se dedicó y qué relación tuvo con lo oculto?</p>`,
    b:`<b>${esc(p.rol)}</b><p>${esc(p.a)} · ${esc(p.inf)}${p.imp ? " · " + IMPL[p.imp][0].toLowerCase() : ""}</p><p class="mf-x">${esc(s1(p.res))}</p>`, go:"p:" + p.id}))];

// preguntas nuevas para «Pon a prueba tu saber»
QGEN.push(
  () => { const p = pick(D.per.filter(p => p.inf)); return {q:`¿En qué ámbito destacó ${p.n}?`, a:p.inf, o:AMBITOS, go:"p:" + p.id, ex:s1(p.res)}; },
  () => { const p = pick(D.per.filter(p => p.inf && p.obras.length)); const o = p.obras[0].replace(/\s*\(.*\)$/, ""); return {q:`¿Con qué figura se asocia «${o}»?`, a:p.n, o:D.per.filter(x => x.inf && x.inf === p.inf).map(x => x.n), go:"p:" + p.id, ex:s1(p.res)}; }
);
QCAT.splice(2, 0, ["cul", "Cultura", [QGEN.length - 2, QGEN.length - 1]]);
EN.Cultura = "Culture";

// itinerario
ITIN.push(["cultura", "El ocultismo en la cultura", "De Rodolfo II a Bowie: quién se acercó a lo oculto y cómo", [
  ["Explora las personas influyentes", "sec:influyentes"], ["La corte mágica de Rodolfo II", "p:rodolfo2"], ["Kepler, astrónomo y astrólogo", "p:kepler"],
  ["Victor Hugo y las mesas giratorias", "p:hugo"], ["Yeats y la Golden Dawn", "p:yeats"], ["Kandinsky y la pintura espiritual", "p:kandinsky"],
  ["Satie, compositor de los rosacruces", "p:satie"], ["Holst y Los planetas", "p:holst"], ["Borges, la cábala y el Aleph", "p:borges"],
  ["Fellini y los sueños", "p:fellini"], ["Bowie y la cábala", "p:bowie"], ["Memoriza las figuras de la cultura", "mem:cultura"]]]);

// sugerencias de la IA
SUGER.splice(1, 0, "¿Qué artistas y escritores famosos practicaron el ocultismo?");

/* ════════════════ js/filosofia.js ════════════════ */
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
        <div class="es-b"><button class="btn pri" data-asc="1">${HM.esf >= ESFERAS.length ? "Volver a empezar" : "Ascender"}</button></div></div></div>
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
const NUEVAS4 = [["hermes", "Hermes Trismegisto"], ["filosofia", "Filosofía y esoterismo"]];
Object.assign(EN, {"Hermes Trismegisto":"Hermes Trismegistus", "Filosofía y esoterismo":"Philosophy and esotericism", "Quién fue":"Who he was", "Los textos":"The texts", "Doctrinas":"Doctrines", "Transmisión":"Transmission", "Legado":"Legacy", "Ascender":"Ascend", "Conceptos clave":"Key concepts"});
SECC.push(...NUEVAS4.map(([id, t]) => [id, PREF.lang === "en" && EN[t] ? EN[t] : t]));
Object.assign(DESC, {hermes:"El dios egipcio que se convirtió en padre del esoterismo: textos, doctrinas e historia", filosofia:"Las escuelas filosóficas de las que nacen las ideas esotéricas, en un río interactivo"});
Object.assign(ICON, {
  hermes:'<path d="M12 3v18M8.5 5.5c0-2 7-2 7 0M7.5 9c2.5 1.5 6.5 1.5 9 0s-2.5 3.5-4.5 4.5-7 3-4.5 4.5 6.5 1.5 9 0"/>',
  filosofia:'<path d="M4 20h16M5.5 20V10M9.5 20V10M14.5 20V10M18.5 20V10M3 10h18L12 4z"/>'});
Object.assign(RENDER, {hermes:renderHermes, filosofia:renderFilosofia});
(() => { const s = GRUPOS.find(g => g[1].includes("arbol")); if (s) s[1].unshift("filosofia", "hermes"); })();
ANCHO.add("hermes").add("filosofia");
// la ficha de Hermes enlaza con la sección
const _open5 = open;
open = function(k, id, fly){
  _open5(k, id, fly);
  if (k === "p" && id === "hermes"){ const a = $("#dsB .ds-acts"); if (a && !a.querySelector("[data-hms]")){ a.insertAdjacentHTML("afterbegin", `<button class="btn pri" data-hms="1">Hermes en profundidad</button>`); a.querySelector("[data-hms]").addEventListener("click", e => { e.stopPropagation(); togglePanel("hermes", true); }); } }
};

/* ════════════════ js/porque.js ════════════════ */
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
      <p>Por eso Arcanum los presenta como historia del pensamiento: entender por qué personas inteligentes creyeron en ellos explica tanto como saber si eran ciertos.</p>`,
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
        <dt>Para pensar con más libertad</dt><dd>Saber cómo se fabrican una antigüedad falsa, un linaje inventado o una conspiración ayuda a reconocerlos hoy. Las clases de investigación de Arcanum practican ese método.</dd>
      </dl>
      <p>El criterio de Arcanum es el del estudio académico del esoterismo: describir con precisión lo que se creía y por qué, separar la historia de la leyenda y no afirmar ni ridiculizar ninguna creencia.</p>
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
SECC.push(["porque", PREF.lang === "en" ? "Why these knowledges?" : "¿Por qué estos saberes?"]);
Object.assign(EN, {"¿Por qué estos saberes?":"Why these knowledges?", "Las preguntas":"The questions", "Cada saber":"Each knowledge", "El rechazo":"The rejection", "Por qué persisten":"Why they persist", "Por qué estudiarlos":"Why study them", "Por qué surgió y qué dejó":"Why it arose and what it left"});
DESC.porque = "Para qué servían estos saberes, por qué se creyeron, por qué se rechazaron y por qué estudiarlos";
ICON.porque = '<circle cx="12" cy="12" r="9"/><path d="M9.3 9.5a2.8 2.8 0 1 1 3.9 2.5c-.7.3-1.2.9-1.2 1.6v.9"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/>';
RENDER.porque = renderPorque;
(() => { const s = GRUPOS.find(g => g[1].includes("filosofia")); if (s) s[1].unshift("porque"); })();
ANCHO.add("porque");
SUGER.splice(0, 0, "¿Por qué personas como Newton o Kepler practicaron la alquimia y la astrología?");
ITIN.find(x => x[0] === "metodo")?.[3].unshift(["¿Por qué estos saberes?", "sec:porque"]);

/* ════════════════ js/contenido.js ════════════════ */
/* ARCANUM · sexta ampliación: rigor (avisos de error y método), mujeres del esoterismo,
   América Latina, diálogos con Oriente. Se carga después de porque.js. */
"use strict";

/* ═══════════════ RIGOR: AVISAR DE UN ERROR Y MÉTODO ═══════════════ */
const REPO = SITIO.repo;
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
  {id:"fama", x:"fama", p:"andreae", n:"La Fraternidad de la Rosa Cruz (Fama Fraternitatis)", au:"Anónimo, círculo de Tubinga (Johann Valentin Andreae y sus amigos)", f:"Alemán, Kassel, 1614", src:"Traducción de Arcanum a partir del alemán y de la versión inglesa de Thomas Vaughan (1652).",
    par:["Puesto que el único, sabio y misericordioso Dios ha derramado en estos últimos tiempos tan rica y abundantemente su misericordia y su bondad sobre el género humano, de modo que llegamos cada vez más al perfecto conocimiento de su Hijo Jesucristo y de la Naturaleza, con razón podemos alegrarnos del tiempo feliz en que vivimos: no solo se nos ha descubierto la mitad del mundo hasta ahora desconocida y oculta, sino que se nos han revelado muchas obras y criaturas maravillosas de la Naturaleza, nunca vistas antes.",
      "En este propósito trabajó larga y diligentemente el muy piadoso e iluminado padre, nuestro hermano C. R., alemán, cabeza y origen de nuestra fraternidad. Por su pobreza, aunque descendía de padres nobles, fue puesto a los cinco años en un convento, donde aprendió razonablemente el griego y el latín.",
      "Siendo todavía un muchacho, se unió a un hermano, P. A. L., que había decidido peregrinar al Santo Sepulcro. Aunque este hermano murió en Chipre, nuestro hermano C. R. no regresó: siguió hasta Damcar, en Arabia.",
      "Allí los sabios lo recibieron no como a un extraño, sino como a alguien a quien esperaban desde hacía mucho tiempo; lo llamaron por su nombre y le mostraron otros secretos, de lo que él no pudo sino maravillarse. Aprendió mejor la lengua árabe, de modo que al año siguiente tradujo al latín el libro M, que se llevó consigo."],
    notas:{0:[["La alusión a «la mitad del mundo» descubierta remite a América: los manifiestos anuncian una reforma universal del saber en la era de los descubrimientos.", ""]], 1:[["Christian Rosenkreutz es casi con seguridad un personaje de ficción. Andreae calificó después Las bodas químicas de «juego» (ludibrium).", "x:bodas"]], 3:[["El viaje a Oriente en busca de una sabiduría perdida es el modelo de muchos relatos iniciáticos posteriores, de Blavatsky a Gurdjieff.", "sec:oriente"]]}},
  {id:"correspondencias", x:"cielo", p:"swedenborg", n:"Las correspondencias (Del cielo y del infierno)", au:"Emanuel Swedenborg", f:"Latín, Londres, 1758", src:"Traducción de Arcanum a partir del latín, §§ 87–89.",
    par:["Hoy se ignora por completo qué es la correspondencia. Las razones son muchas; la principal es que el ser humano se ha apartado del cielo por el amor de sí mismo y del mundo.",
      "Todo el mundo natural corresponde al mundo espiritual, y no solo en general, sino también en cada detalle. Por eso, todo lo que en el mundo natural procede del espiritual se dice que está en correspondencia con él.",
      "Hay que saber que el mundo natural existe y subsiste a partir del mundo espiritual, como un efecto a partir de su causa eficiente."],
    notas:{1:[["Esta doctrina inspiró a Baudelaire el soneto «Correspondencias» y, por esa vía, el simbolismo literario.", "p:baudelaire"]], 2:[["Kant ridiculizó las visiones de Swedenborg en Sueños de un visionario (1766).", "p:kant"]]}},
  {id:"veinticuatro", x:null, p:"hermes", n:"El libro de los veinticuatro filósofos", au:"Anónimo, atribuido a Hermes Trismegisto", f:"Latín, s. XII", src:"Traducción de Arcanum a partir del texto latino (Liber viginti quattuor philosophorum). Se recogen algunas de sus veinticuatro definiciones de Dios.",
    par:["Veinticuatro filósofos se reunieron y se preguntaron qué es Dios. Cada uno dio su definición.",
      "Dios es una mónada que engendra una mónada y refleja en sí un único ardor.",
      "Dios es una esfera infinita cuyo centro está en todas partes y cuya circunferencia no está en ninguna.",
      "Dios está entero en cualquier parte de sí mismo.",
      "Dios es principio sin principio, proceso sin variación, fin sin fin."],
    notas:{1:[["La mónada que engendra una mónada se leyó como una imagen de la Trinidad.", ""]], 2:[["La definición más célebre: la retomaron Alano de Lille, Nicolás de Cusa, Giordano Bruno y Pascal, y Borges le dedicó el ensayo «La esfera de Pascal».", "p:cusa"]]}},
  {id:"kardec", x:"espiritus", p:"kardec", n:"El libro de los espíritus", au:"Allan Kardec", f:"Francés, París, 1857", src:"Traducción de Arcanum a partir del francés: preguntas 1, 4 y 134, y el lema de El Evangelio según el espiritismo (1864).",
    par:["¿Qué es Dios? —Dios es la inteligencia suprema, causa primera de todas las cosas.",
      "¿Dónde puede encontrarse la prueba de la existencia de Dios? —En un axioma que aplicáis a vuestras ciencias: no hay efecto sin causa.",
      "¿Qué es el alma? —Un espíritu encarnado.",
      "Fuera de la caridad no hay salvación."],
    notas:{0:[["El libro tiene forma de catecismo: Kardec formuló las preguntas y atribuyó las respuestas a los espíritus, obtenidas en sesiones con varias médiums.", ""]], 3:[["Este lema resume el carácter moral y caritativo del espiritismo kardeciano, muy vivo en Brasil.", "p:chicoxavier"]]}}
);

/* ═══════════════ INTEGRACIÓN ═══════════════ */
const NUEVAS5 = [["mujeres", "Mujeres del esoterismo"], ["latam", "Esoterismo en América Latina"], ["oriente", "Diálogos con oriente"]];
Object.assign(EN, {"Mujeres del esoterismo":"Women of esotericism", "Esoterismo en América Latina":"Esotericism in Latin America", "Diálogos con oriente":"Dialogues with the east"});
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

/* ════════════════ js/galeria.js ════════════════ */
/* ARCANUM · séptima ampliación: galería de grabados con lectura guiada, audioguías
   y examen con diploma al final de cada itinerario. Se carga después de contenido.js. */
"use strict";

/* ═══════════════ GALERÍA DE GRABADOS ═══════════════ */
// [id, archivo de Wikimedia Commons, título, autor, año, qué se ve, qué significa, contexto, fichas, licencia]
const GAL = [
  ["melencolia", "Albrecht Dürer, Melencolia I, 1514, NGA 6640.jpg", "Melencolia I", "Alberto Durero", "1514",
    "Un ángel alado, pensativo, con la cabeza apoyada en la mano, rodeado de herramientas abandonadas: un compás, una esfera, un poliedro, una balanza, un reloj de arena y, en la pared, un cuadrado mágico de cuatro por cuatro.",
    "La melancolía era el humor de Saturno y, desde Ficino, también el temperamento del genio. El cuadrado mágico es el de Júpiter, que según la tradición astrológica contrarrestaba la influencia saturnina.",
    "Panofsky y Frances Yates lo leyeron a partir de la filosofía oculta de Agrippa. Las filas del cuadrado suman 34 y la fecha, 1514, aparece en sus casillas centrales inferiores.", ["p:durer", "p:agrippa", "sec:sigilos"], "CC0 · National Gallery of Art"],
  ["flammarion", "Flammarion.jpg", "El grabado Flammarion", "Anónimo, en un libro de Camille Flammarion", "1888",
    "Un viajero con bastón asoma la cabeza a través de la bóveda del cielo, en el lugar donde la tierra se junta con el firmamento, y contempla los mecanismos y las esferas que hay más allá.",
    "Suele presentarse como una imagen medieval del cosmos o del ansia de conocimiento místico.",
    "No es medieval: apareció en 1888 en L'atmosphère, un libro de divulgación de Flammarion, para ilustrar una creencia que él atribuía a la Edad Media. Es un buen ejemplo de antigüedad inventada, como las que estudia la clase de investigación.", ["cla:seudo"], "Dominio público"],
  ["khunrath", "Amphitheatrum sapientiae aeternae - Alchemist's Laboratory.jpg", "El oratorio y el laboratorio", "Heinrich Khunrath", "1595–1609",
    "A la izquierda, un hombre arrodillado reza en un oratorio; a la derecha, un laboratorio con un horno y vasijas; en el centro, una mesa con instrumentos musicales, bajo un rico artesonado lleno de inscripciones.",
    "La imagen une oración (oratorium) y trabajo de laboratorio (laboratorium): la alquimia era a la vez una práctica química y una vía espiritual. La música expresa la armonía entre ambas.",
    "Khunrath, médico paracelsiano, publicó su Anfiteatro de la sabiduría eterna en 1595 y una edición ampliada en 1609. La lámina es una de las imágenes más citadas de la alquimia espiritual.", ["sec:laboratorio", "p:paracelso"], "Dominio público"],
  ["fludd", "Integrae Naturae Speculum Artisque imago.tif", "El espejo de toda la naturaleza", "Robert Fludd (grabado de Johann Theodor de Bry)", "1617",
    "Una mujer desnuda, la Naturaleza, está de pie entre las esferas celestes; una cadena la une a la mano de Dios, y otra une a la Naturaleza con un mono sentado sobre la Tierra, rodeado de los oficios humanos.",
    "Es un mapa del cosmos hermético: Dios gobierna la Naturaleza, y el arte humano, el «mono de la Naturaleza», imita lo que ella produce. Cada círculo es un nivel del universo, de los ángeles a los minerales.",
    "Ilustra la Utriusque cosmi historia de Fludd, que defendió a los rosacruces y polemizó con Kepler y Mersenne. Es la imagen perfecta del pensamiento por correspondencias que la ciencia mecánica iba a abandonar.", ["p:fludd", "sec:porque"], "Dominio público (CC0)"],
  ["atalanta2", "Michael Maier Atalanta Fugiens Emblem 02.jpeg", "«Su nodriza es la tierra»", "Michael Maier, Atalanta fugiens (emblema II)", "1617",
    "Una figura femenina cuyo cuerpo es el globo terrestre amamanta a un niño; al fondo, una loba amamanta a Rómulo y Remo y una cabra a Júpiter.",
    "Ilustra una frase de la Tabla de Esmeralda: la piedra filosofal es alimentada por la tierra, como los héroes de los mitos fueron criados por nodrizas extraordinarias.",
    "La Atalanta fugiens tiene cincuenta emblemas, cada uno con un epigrama, un discurso y una fuga musical a tres voces: un libro para ver, leer y cantar.", ["p:maier", "lec:esmeralda", "sec:musica"], "Dominio público"],
  ["atalanta21", "Michael Maier Atalanta Fugiens Emblem 21.jpeg", "Cuadrar el círculo", "Michael Maier, Atalanta fugiens (emblema XXI)", "1617",
    "Un geómetra traza con un compás, sobre una pared, un círculo dentro de un triángulo, dentro de un cuadrado, dentro de otro círculo; en el centro, un hombre y una mujer.",
    "El lema dice: haz del hombre y la mujer un círculo, de él un cuadrado, de este un triángulo, y luego un círculo, y tendrás la piedra filosofal. La geometría representa la unión de los opuestos y su transformación.",
    "Jung reprodujo este emblema en Psicología y alquimia como imagen de la integración de la psique.", ["p:maier", "p:jung"], "Dominio público"],
  ["splendor7", "Splendor Solis 07 drowning king.jpg", "El rey que se ahoga", "Splendor Solis", "1582",
    "En primer plano, un rey coronado, con manto dorado, está de pie en un paisaje; al fondo, en el agua, una pequeña figura coronada se ahoga y pide ayuda. En el cielo brillan dos soles. Una orla de flores, pájaros y mariposas enmarca la escena.",
    "El rey que se ahoga es la materia que se disuelve en el «agua» filosófica; el rey renovado que aparece en primer plano es su renacimiento purificado: de la disolución nace la nueva vida.",
    "El Splendor Solis es uno de los manuscritos alquímicos más bellos, iluminado en Alemania; la copia de 1582 se conserva en la British Library.", ["sec:laboratorio"], "Dominio público"],
  ["splendor9", "Splendor Solis 09 hermaphrodite with egg.jpg", "El hermafrodita con el huevo", "Splendor Solis", "1582",
    "Una figura alada de dos cabezas, una masculina y otra femenina, sostiene un gran huevo blanco, de pie en un paisaje con árboles enmarcado por una orla de flores.",
    "El andrógino o rebis es la unión del principio masculino (el azufre, el Sol) y el femenino (el mercurio, la Luna); el huevo es el «huevo filosófico», el vaso donde ocurre la obra.",
    "La figura del andrógino reaparece en Balzac, en el surrealismo y en la psicología de Jung.", ["p:balzac", "sec:laboratorio"], "Dominio público"],
  ["leonverde", "Lion eating Sun Rosarium philosophorum.jpg", "El león verde devora el Sol", "Rosarium philosophorum", "1550",
    "Un león verde muerde un sol del que gotea sangre.",
    "El león verde es un disolvente potente, a menudo un ácido o el vitriolo, capaz de «devorar» incluso el oro. También es una imagen de la fuerza bruta de la naturaleza que el alquimista debe domar.",
    "El Rosario de los filósofos, impreso en Fráncfort en 1550, tiene veinte grabados que narran la obra como la unión de un rey y una reina. Jung le dedicó La psicología de la transferencia.", ["p:jung", "sec:laboratorio"], "Dominio público"],
  ["monas", "Monas Hieroglyphica.png", "La mónada jeroglífica", "John Dee", "1564",
    "Un signo único que combina la Luna creciente, el círculo del Sol con su punto central, una cruz y, abajo, el signo de Aries.",
    "Dee pretendía resumir en un solo jeroglífico todo el saber: los planetas, los elementos, el fuego alquímico y la unidad divina. Cada parte del signo se deduce de las otras con razonamientos geométricos.",
    "Lo dedicó al emperador Maximiliano II. El signo reaparece en Las bodas químicas de Christian Rosenkreutz (1616), lo que muestra la influencia de Dee en el rosacrucismo.", ["p:dee", "x:monas", "cro:praga"], "Dominio público"],
  ["baphomet", "Baphomet by Éliphas Lévi.jpg", "El Bafomet", "Éliphas Lévi", "1856",
    "Una figura alada con cabeza de macho cabrío y un pentagrama en la frente, cuerpo humano con pechos, una antorcha entre los cuernos; un brazo señala arriba la Luna blanca y el otro abajo la negra. En los brazos, las palabras solve y coagula.",
    "Lévi lo concibió como un símbolo del equilibrio de los opuestos: masculino y femenino, luz y oscuridad, disolver y coagular. No lo presentaba como un demonio, sino como una imagen del «agente universal».",
    "El nombre procede de las acusaciones contra los templarios en el siglo XIV. La imagen de Lévi fue adoptada después como icono del satanismo y de la cultura popular, un sentido que él no le dio.", ["p:levi", "lec:levi", "t:templarios"], "Dominio público"],
  ["michelspacher", "Cabala, Speculum Artis Et Naturae In Alchymia by Stephan Michelspacher (1654) (dresden).jpg", "Espejo del arte y de la naturaleza", "Stephan Michelspacher", "1616 (edición de 1654)",
    "Arriba, escudos de armas, animales heráldicos y figuras con inscripciones; en el centro, dos grandes diagramas circulares; abajo, un laboratorio donde varios alquimistas trabajan junto a hornos y vasijas.",
    "La lámina presenta la alquimia como un arte que refleja la naturaleza, organizado en esquemas circulares de correspondencias, y la cábala como clave para entenderla.",
    "Michelspacher publicó en 1616 una serie de cuatro láminas con el título de Cabala. Pertenece al ambiente rosacruz alemán de esos años.", ["c:rosa", "sec:laboratorio"], "Dominio público"],
  ["ripley", "Ripley Scroll (Huntington Library).png", "El rollo de Ripley", "Tradición de George Ripley", "s. XVI",
    "Un largo rollo vertical con escenas sucesivas: un alquimista con un vaso, figuras del Sol y la Luna, un dragón, un árbol y un pájaro, con versos en inglés.",
    "Se lee de arriba abajo como una narración de la obra alquímica, de la materia prima a la piedra, con sus símbolos tradicionales.",
    "Se conservan unas veinte copias de estos rollos, atribuidos al canónigo George Ripley, cuyas doce puertas recorre el laboratorio de Arcanum.", ["sec:laboratorio"], "Dominio público"]
];
const galURL = (f, w) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f.replace(/ /g, "_"))}?width=${w}`;
const galPag = f => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(f.replace(/ /g, "_"))}`;
let GV = {i:null, zoom:false};
function irGo(go){
  const [k, id] = go.split(":");
  if (k === "sec") return togglePanel(id, true);
  if (k === "lec"){ LEC = id; return togglePanel("lecturas", true); }
  if (k === "cla"){ CLA = id; return togglePanel("clases", true); }
  if (k === "cro"){ CR.id = id; CR.e = CRON[id].ini; CR.vis = [CR.e]; CR.q = null; return togglePanel("cronicas", true); }
  if (k === "c") return togglePanel("corrientes", true);
  open(k, id, true);
}
const goNombre = go => { const [k, id] = go.split(":"); if (k === "sec") { const s = SECC.find(x => x && x[0] === id)?.[1] || id; return s; } if (k === "lec") return LECT.find(l => l.id === id)?.n; if (k === "cla") return CLASES.find(c => c.id === id)?.n; if (k === "cro") return CRON[id]?.n; if (k === "c") return IDX.c[id]?.n; return IDX[k]?.[id]?.n; };
function renderGaleria(){
  const B = $("#panelB");
  if (GV.i == null){
    B.innerHTML = `<div class="hm">
      <header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><rect x="7" y="9" width="34" height="30"/><path d="M7 33l10-10 8 8 6-6 10 10"/><circle cx="31" cy="18" r="3"/></svg>
        <div><h2>Galería de grabados</h2><p>${GAL.length} imágenes emblemáticas, con su lectura guiada en tres niveles</p></div></header>
      <p class="hm-lead">Los esoteristas pensaban con imágenes. Cada grabado se lee en tres niveles: lo que se ve, lo que significaba y el contexto en que nació.</p>
      <div class="gal-g">${GAL.map((g, i) => `<button class="gal-t" data-gal="${i}"><span class="gal-im"><img src="${galURL(g[1], 320)}" alt="${esc(g[2])}" loading="lazy" decoding="async"></span><b>${esc(g[2])}</b><i>${esc(g[3])} · ${esc(g[4])}</i></button>`).join("")}</div>
      <p class="fnote">Imágenes de Wikimedia Commons, de dominio público. Se cargan desde Commons y necesitan conexión.</p></div>`;
  } else {
    const g = GAL[GV.i], prev = GAL[GV.i - 1], next = GAL[GV.i + 1];
    B.innerHTML = `<div class="hm gal-v">
      <div class="gal-nav"><button class="cl" data-gal="-1">← Toda la galería</button><span>${GV.i + 1} / ${GAL.length}</span></div>
      <figure class="gal-f${GV.zoom ? " zoom" : ""}"><button class="gal-z" data-zoom="1" aria-label="${GV.zoom ? "Reducir la imagen" : "Ampliar la imagen"}"><img src="${galURL(g[1], GV.zoom ? 2000 : 900)}" alt="${esc(g[2])}, ${esc(g[3])}, ${esc(g[4])}" decoding="async"></button>
        <figcaption>${esc(g[3])} · ${esc(g[4])} · <a href="${galPag(g[1])}" target="_blank" rel="noopener">${esc(g[9])} ↗</a></figcaption></figure>
      <h2 class="gal-h">${esc(g[2])}</h2>
      <dl class="hm-dl gal-dl"><dt>Qué se ve</dt><dd>${esc(g[5])}</dd><dt>Qué significa</dt><dd>${esc(g[6])}</dd><dt>Contexto</dt><dd>${esc(g[7])}</dd></dl>
      <p class="fl-fig">${g[8].map(go => { const n = goNombre(go); return n ? `<button class="cl" data-go="${go}">${esc(n)}</button>` : ""; }).join("")}</p>
      <div class="hm-f"><button class="btn pri" data-oir="1">${narrando() ? "Detener" : "Escuchar la lectura"}</button>${prev ? `<button class="btn" data-gal="${GV.i - 1}">← ${esc(prev[2])}</button>` : ""}${next ? `<button class="btn" data-gal="${GV.i + 1}">${esc(next[2])} →</button>` : ""}</div></div>`;
  }
  B.onclick = e => {
    const b = e.target.closest("[data-gal],[data-zoom],[data-go],[data-oir]"); if (!b) return;
    if (b.dataset.gal !== undefined){ narrar(null); GV.i = +b.dataset.gal < 0 ? null : +b.dataset.gal; GV.zoom = false; renderGaleria(); B.scrollTop = 0; if (GV.i != null) progReg("gal:" + GAL[GV.i][0]); return; }
    if (b.dataset.zoom){ GV.zoom = !GV.zoom; renderGaleria(); return; }
    if (b.dataset.oir){ const g = GAL[GV.i]; narrando() ? narrar(null) : narrar([`${g[2]}. ${g[3]}, ${g[4]}.`, "Qué se ve. " + g[5], "Qué significa. " + g[6], "Contexto. " + g[7]], () => renderGaleria()); renderGaleria(); return; }
    irGo(b.dataset.go);
  };
}

/* ═══════════════ AUDIOGUÍAS ═══════════════ */
// Narrador sencillo con las voces del dispositivo, para la galería y los itinerarios
const NAR = {on:false};
const narrando = () => NAR.on;
function narrar(partes, fin){
  if (!("speechSynthesis" in window)) { toast("Este navegador no puede leer en voz alta"); return; }
  speechSynthesis.cancel(); NAR.on = false;
  if (!partes) return;
  const voz = speechSynthesis.getVoices().find(v => /^es/i.test(v.lang) && /natural|google|neural/i.test(v.name)) || speechSynthesis.getVoices().find(v => /^es/i.test(v.lang));
  NAR.on = true;
  partes.forEach((t, i) => { const u = new SpeechSynthesisUtterance(t); u.lang = "es-ES"; if (voz) u.voice = voz; u.rate = 1; if (i === partes.length - 1) u.onend = () => { NAR.on = false; fin?.(); }; speechSynthesis.speak(u); });
}
const _renderItin2 = renderItinerarios;
renderItinerarios = function(){
  _renderItin2();
  if (!ITA) return;
  const it = ITIN.find(x => x[0] === ITA); if (!it) return;
  const [id, n, d, ps] = it, h = ps.filter((_, k) => ITS[id + ":" + k]).length;
  const acts = `<div class="it-acts"><button class="btn" data-aud="1">${narrando() ? "Detener la audioguía" : "Escuchar la audioguía"}</button>${h >= Math.ceil(ps.length / 2) ? `<button class="btn pri" data-exa="1">Hacer el examen</button>` : `<span class="fnote">El examen se abre al completar la mitad de los pasos.</span>`}</div>`;
  $("#panelB .it-l")?.insertAdjacentHTML("beforebegin", acts);
  $("#panelB .it-acts").addEventListener("click", e => {
    const b = e.target.closest("[data-aud],[data-exa]"); if (!b) return; e.stopPropagation();
    if (b.dataset.exa){ exaNuevo(id); togglePanel("examen", true); return; }
    if (narrando()){ narrar(null); renderItinerarios(); return; }
    narrar([`Itinerario: ${n}. ${d}.`, `Tiene ${ps.length} pasos.`, ...ps.map(([t], k) => `Paso ${k + 1}: ${t}.`), "Toca cada paso para abrirlo y márcalo al terminar. Al completar la mitad, podrás hacer el examen."], () => renderItinerarios());
    renderItinerarios();
  });
};
RENDER.itinerarios = renderItinerarios;

/* ═══════════════ EXAMEN Y DIPLOMA ═══════════════ */
const EXA = {it:null, q:[], i:0, ok:0, ans:null, fin:false, nombre:localStorage.getItem("arcanum.nombre") || ""};
function exaNuevo(itId){
  const it = ITIN.find(x => x[0] === itId), ps = it[3].map(([, go]) => go).filter(go => go.startsWith("p:")).map(go => IDX.p[go.slice(2)]).filter(Boolean);
  if (ps.length < 4){
    // itinerarios temáticos (tarot, astrología…): preguntas del juego de la categoría correspondiente
    const cat = {tarot:"tar", astro:"ast"}[itId], gens = (QCAT.find(c => c[0] === cat)?.[2] || QGEN.map((_, i) => i)).map(i => QGEN[i]), out = [], seen = new Set();
    for (let n = 0; out.length < 8 && n < 400; n++){ const g = gens[rnd(gens.length)](); if (!g || seen.has(g.q + g.a)) continue; const o = qOpts(g.a, g.o); if (o.length < 4) continue; seen.add(g.q + g.a); out.push({...g, o}); }
    Object.assign(EXA, {it:itId, q:out, i:0, ok:0, ans:null, fin:false}); return;
  }
  const pool = ps;
  const gen = [
    p => p.y0 != null && {q:`¿En qué siglo nació ${p.n}?`, a:siglo(p.y0), o:[-200, -100, 100, 200, 300].map(d => siglo(p.y0 + d))},
    p => ({q:`¿Con qué corriente se asocia sobre todo a ${p.n}?`, a:IDX.c[p.corr[0]].n, o:D.cor.filter(c => !p.corr.includes(c.id)).map(c => c.n)}),
    p => ({q:`¿Qué papel tuvo ${p.n}?`, a:p.rol, o:pool.filter(x => x.rol !== p.rol).map(x => x.rol).concat(D.per.filter(x => x.rol !== p.rol).map(x => x.rol))}),
    p => p.obras.length && {q:`¿Qué obra se asocia a ${p.n}?`, a:p.obras[0], o:pool.filter(x => x.id !== p.id && x.obras.length).map(x => x.obras[0]).concat(D.per.filter(x => x.id !== p.id && x.obras.length).map(x => x.obras[0]))}
  ];
  const out = [], seen = new Set();
  for (let n = 0; out.length < 8 && n < 300; n++){
    const p = pick(pool), g = gen[rnd(gen.length)](p); if (!g) continue;
    const k = g.q; if (seen.has(k)) continue;
    const o = qOpts(g.a, g.o); if (o.length < 4) continue; seen.add(k); out.push({...g, o, go:"p:" + p.id});
  }
  Object.assign(EXA, {it:itId, q:out, i:0, ok:0, ans:null, fin:false});
}
function renderExamen(){
  const B = $("#panelB");
  if (!EXA.it){ B.innerHTML = `<p class="hint">Elige un itinerario y completa al menos la mitad de sus pasos para hacer su examen.</p><div class="ds-acts tir-acts"><button class="btn pri" data-sec="itinerarios">Ver los itinerarios</button></div>`; B.onclick = e => { if (e.target.closest("[data-sec]")) togglePanel("itinerarios", true); }; return; }
  const it = ITIN.find(x => x[0] === EXA.it), N = EXA.q.length;
  if (EXA.fin){
    const apto = EXA.ok >= Math.ceil(N * .75);
    B.innerHTML = `<div class="hm"><div class="qz-end"><b>${EXA.ok} / ${N}</b><p>${apto ? `Has superado el examen de «${esc(it[1])}».` : `Necesitas ${Math.ceil(N * .75)} aciertos para el diploma. Repasa el itinerario y vuelve a intentarlo.`}</p></div>
      ${apto ? `<div class="dip-f"><label class="lb" for="dipN">Tu nombre para el diploma (se queda en este dispositivo)</label><div class="ia-row"><input id="dipN" type="text" maxlength="40" value="${esc(EXA.nombre)}" placeholder="Tu nombre"><button class="btn pri" id="dipD">Descargar el diploma</button></div><canvas id="dipC" width="1600" height="1130" class="dip-c" aria-label="Vista previa del diploma"></canvas></div>` : ""}
      <div class="hm-f"><button class="btn" data-rep="1">Repetir el examen</button><button class="btn" data-sec="itinerarios">Volver al itinerario</button></div></div>`;
    if (apto){ progReg("diploma:" + EXA.it); const dib = () => diploma($("#dipC"), EXA.nombre, it[1], EXA.ok, N); dib(); $("#dipN").oninput = e => { EXA.nombre = e.target.value; localStorage.setItem("arcanum.nombre", EXA.nombre); dib(); };
      $("#dipD").onclick = () => $("#dipC").toBlob(b => descargar(b, `diploma-arcanum-${EXA.it}.png`), "image/png"); }
  } else {
    const q = EXA.q[EXA.i], an = EXA.ans != null;
    B.innerHTML = `<div class="hm"><h2 class="gal-h">Examen: ${esc(it[1])}</h2>
      <div class="qz-top"><span>Pregunta ${EXA.i + 1} / ${N}</span><span>Aciertos ${EXA.ok}</span></div><div class="qz-bar"><i style="width:${EXA.i / N * 100}%"></i></div>
      <div class="qz-q"><h3>${esc(q.q)}</h3></div>
      <div class="qz-o">${q.o.map((o, i) => `<button class="qz-b${an ? (o === q.a ? " ok" : i === EXA.ans ? " ko" : " off") : ""}" data-ea="${i}" ${an ? "disabled" : ""}><kbd>${i + 1}</kbd>${esc(o)}</button>`).join("")}</div>
      ${an ? `<div class="ds-acts tir-acts"><button class="btn pri" data-en="1">${EXA.i < N - 1 ? "Siguiente →" : "Ver el resultado"}</button><button class="btn" data-go="${q.go}">Ver la ficha</button></div>` : ""}</div>`;
  }
  B.onclick = e => {
    const b = e.target.closest("[data-ea],[data-en],[data-rep],[data-sec],[data-go]"); if (!b) return;
    if (b.dataset.sec){ ITA = EXA.it; togglePanel("itinerarios", true); return; }
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.rep){ exaNuevo(EXA.it); renderExamen(); return; }
    if (b.dataset.ea && EXA.ans == null){ EXA.ans = +b.dataset.ea; if (EXA.q[EXA.i].o[EXA.ans] === EXA.q[EXA.i].a) EXA.ok++; }
    if (b.dataset.en){ if (EXA.i < EXA.q.length - 1){ EXA.i++; EXA.ans = null; } else EXA.fin = true; }
    renderExamen();
  };
}
function diploma(cv, nombre, it, ok, n){
  const x = cv.getContext("2d"), W = cv.width, H = cv.height, oro = "#d9b25c", claro = "#f3d58c", tinta = "#e9dfc8";
  x.fillStyle = "#0c0a10"; x.fillRect(0, 0, W, H);
  x.strokeStyle = oro; x.lineWidth = 3; x.strokeRect(50, 50, W - 100, H - 100); x.lineWidth = 1; x.strokeRect(68, 68, W - 136, H - 136);
  x.save(); x.translate(W / 2, 210); x.strokeStyle = oro; x.lineWidth = 3;
  x.beginPath(); x.arc(0, 0, 62, 0, Math.PI * 2); x.stroke();
  x.beginPath(); x.moveTo(0, -46); x.lineTo(40, 26); x.lineTo(-40, 26); x.closePath(); x.stroke();
  x.beginPath(); x.arc(0, 6, 14, 0, Math.PI * 2); x.stroke(); x.beginPath(); x.arc(0, 6, 3.5, 0, Math.PI * 2); x.fillStyle = claro; x.fill(); x.restore();
  x.textAlign = "center"; x.fillStyle = claro;
  x.font = "600 92px 'Grenze Gotisch', serif"; x.fillText("Arcanum", W / 2, 350);
  x.fillStyle = tinta; x.font = "28px 'Alegreya', Georgia, serif"; x.fillText("Atlas de lo oculto certifica que", W / 2, 440);
  x.fillStyle = claro; x.font = "italic 600 78px 'Alegreya', Georgia, serif"; x.fillText(nombre || "…", W / 2, 550);
  x.strokeStyle = oro; x.beginPath(); x.moveTo(W / 2 - 360, 580); x.lineTo(W / 2 + 360, 580); x.stroke();
  x.fillStyle = tinta; x.font = "30px 'Alegreya', Georgia, serif"; x.fillText("ha completado el itinerario", W / 2, 650);
  x.fillStyle = claro; x.font = "600 52px 'Alegreya', Georgia, serif"; x.fillText("«" + it + "»", W / 2, 730);
  x.fillStyle = tinta; x.font = "26px 'Alegreya', Georgia, serif"; x.fillText(`y ha superado su examen con ${ok} de ${n} aciertos`, W / 2, 800);
  const f = new Date().toLocaleDateString("es", {day:"numeric", month:"long", year:"numeric"});
  x.fillStyle = "#a99d84"; x.font = "22px 'Alegreya Sans', sans-serif"; x.fillText(f, W / 2, 930); x.fillText(SITIO_CORTO, W / 2, 970);
}

/* ═══════════════ INTEGRACIÓN ═══════════════ */
SECC.push(["galeria", PREF.lang === "en" ? "Gallery of engravings" : "Galería de grabados"], ["examen", PREF.lang === "en" ? "Exam" : "Examen del itinerario"]);
Object.assign(EN, {"Galería de grabados":"Gallery of engravings", "Examen del itinerario":"Exam", "Qué se ve":"What you see", "Qué significa":"What it means", "Contexto":"Context", "Escuchar la lectura":"Listen", "Hacer el examen":"Take the exam", "Descargar el diploma":"Download the diploma"});
Object.assign(DESC, {galeria:"Melencolia, Fludd, Maier, el Splendor Solis o el Bafomet, leídos en tres niveles", examen:"El examen final de cada itinerario, con diploma"});
Object.assign(ICON, {galeria:'<rect x="3.5" y="4.5" width="17" height="15"/><path d="M3.5 16l5-5 4 4 3-3 5 5"/><circle cx="15.5" cy="9" r="1.6"/>', examen:'<path d="M6 3.5h12v17H6z"/><path d="M9 8h6M9 11.5h6M9 15h3"/><path d="M14 16.5l1.5 1.5 3-3"/>'});
Object.assign(RENDER, {galeria:renderGaleria, examen:renderExamen});
ANCHO.add("galeria").add("examen");
(() => { const s = GRUPOS.find(g => g[1].includes("simbolos")); if (s) s[1].splice(s[1].indexOf("simbolos") + 1, 0, "galeria"); const a = GRUPOS.find(g => g[1].includes("itinerarios")); if (a) a[1].push("examen"); })();
const _insignias3 = insignias;
insignias = function(){
  const ins = _insignias3(), u = Object.keys(PROG.usos);
  ins.push(["Diplomado", "Supera el examen de un itinerario", u.some(k => k.startsWith("diploma:")), "✦"], ["Contemplativo", "Mira diez grabados de la galería", u.filter(k => k.startsWith("gal:")).length >= 10, "◉"]);
  return ins;
};

/* ═══════════════ PÁGINAS PROPIAS DE CADA FICHA ═══════════════ */
// Cada ficha tiene una página estática en f/ con su imagen para compartir; el botón de compartir la usa
let PAGINAS = new Set();
fetch("f/index.json").then(r => r.ok ? r.json() : []).then(a => { PAGINAS = new Set(a); }).catch(() => {});
const urlFicha = (k, id) => PAGINAS.has(`${k}-${id}`) ? `${baseURL()}f/${k}-${id}.html` : `${baseURL()}#${k}=${id}`;
const _bindUI7 = bindUI;
bindUI = function(){
  _bindUI7();
  const b = $("#dsS"); if (!b) return;
  b.onclick = () => { const s = S.sel; if (!s) return; compartir(s.k === "w" ? baseURL() : urlFicha(s.k, s.id), "Arcanum · " + ($("#dsB h2")?.textContent || "")); };
};

/* ═══════════════ INGLÉS: WIKIPEDIA EN INGLÉS Y DESCRIPCIONES ═══════════════ */
// En la interfaz en inglés, las fichas cargan el resumen de la Wikipedia inglesa (vía los enlaces entre idiomas)
const EN_TIT = new Map();
async function tituloEN(es){
  if (EN_TIT.has(es)) return EN_TIT.get(es);
  try {
    const j = await fetch(`https://es.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(es)}&redirects=1&prop=langlinks&lllang=en&format=json&origin=*`).then(r => r.json());
    const t = Object.values(j.query.pages)[0]?.langlinks?.[0]?.["*"] || null;
    EN_TIT.set(es, t); return t;
  } catch { return null; }
}
const _wikiInto = wikiInto;
wikiInto = async function(title, sel, img, pid, lang){
  if (PREF.lang === "en" && (!lang || lang === "es")){ const t = await tituloEN(title); if (t) return _wikiInto(t, sel, img, pid, "en"); }
  return _wikiInto(title, sel, img, pid, lang);
};
Object.assign(EN_DESC, {
  iching:"Throw the coins and consult the 64 hexagrams", runas:"Draw runes of the Elder Futhark and learn their history", transitos:"Which of today's planets touch your birth chart, and until when",
  sinastria:"Two birth charts overlaid, with their aspects", lecturas:"Fragments of original texts, translated with notes", visitar:"What remains of each place and how to visit it",
  progreso:"Your grade, your badges and the eras you have explored", significados:"All 78 cards: upright, reversed, love, work and advice", psicomagia:"Jodorowsky's symbolic acts: origins, method and criticism",
  ia:"Ask and talk about esotericism with an open model", clases:"Seven classes to research with method, with the AI as tutor", instalar:"Take Arcanum with you as an app, offline",
  memoria:"Spaced-repetition cards: arcana, symbols, signs, runes…", cronicas:"Stories where you choose: Prague 1584 and London 1888", laboratorio:"The twelve gates of the Great Work, from black to red",
  musica:"Hear Pythagoras and Kepler's planetary harmony", itinerarios:"Step-by-step study paths for every topic", hermes:"The Egyptian god who became the father of esotericism",
  filosofia:"The philosophical schools behind esoteric ideas, in an interactive river", porque:"What these knowledges were for, why they were believed and why study them",
  mujeres:"Mediums, theosophists, magicians, alchemists and artists", latam:"Spiritism and politics, Umbanda, curanderismo, Theosophy and literature",
  oriente:"China, India, Buddhism and Islam in Western esotericism", galeria:"Great esoteric engravings, read on three levels", examen:"The final exam of each path, with a diploma",
  influyentes:"Rulers, scientists, writers, artists and musicians drawn to the occult"
});
const _ajustes = RENDER.ajustes;
RENDER.ajustes = function(){ _ajustes(); if (PREF.lang === "en") $("#panelB")?.insertAdjacentHTML("beforeend", `<p class="hint">In English, the interface and the descriptions are translated, and every entry loads its summary from the English Wikipedia. The curated texts of the atlas are written in Spanish.</p>`); };

/* ════════════════ js/ilustra.js ════════════════ */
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
  ancla?.insertAdjacentHTML("beforebegin", `<div class="ds-sec"><h4>En la galería</h4><div class="ds-gal">${gs.map(g => `<button data-grab="${g[0]}"><img src="${galURL(g[1], 240)}" alt="" loading="lazy"><span><b>${esc(g[2])}</b><i>${esc(g[3])} · ${esc(g[4])}</i></span></button>`).join("")}</div></div>`);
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

/* ═══════════════ MÁS PUNTOS DE DETALLE ═══════════════ */
Object.assign(DETALLES, {
  fludd:[[50, 9, "Dios en la nube", "El nombre de Dios en hebreo (el Tetragrámaton) brilla en una nube: el origen de todo.", "sec:arbol"],
    [47, 17, "La cadena de oro", "Una cadena baja de la mano de Dios a la mano de la Naturaleza: la cadena del ser, que une todos los niveles del cosmos."],
    [50, 29, "La Naturaleza", "Una mujer desnuda, de pie entre las esferas, es el alma del mundo que gobierna lo que está debajo de ella.", "sec:filosofia"],
    [51, 46, "El mono de la Naturaleza", "Un mono sentado sobre la Tierra, unido a la Naturaleza por otra cadena: es el arte humano, que imita lo que ella produce."],
    [52, 62, "Las artes liberales", "Un anillo con los oficios y las artes humanas: medicina, astronomía, agricultura o pintura, todas imitaciones de la naturaleza."],
    [52, 67, "Minerales, plantas y animales", "Los reinos de la naturaleza, en anillos ordenados de lo más bajo a lo más alto."],
    [52, 78, "Las esferas", "La Luna, Mercurio, Venus, el Sol, Marte, Júpiter, Saturno y el cielo de las estrellas fijas: el cosmos de Ptolomeo.", "sec:astrologia"],
    [14, 46, "Los coros de ángeles", "El anillo exterior, lleno de figuras entre llamas, es el cielo empíreo, morada de los ángeles."]],
  khunrath:[[50, 11, "La inscripción del friso", "Una máxima de Cicerón: ningún hombre fue grande sin un soplo divino. La sabiduría se recibe de lo alto."],
    [17, 31, "El oratorio", "Una tienda con un altar y un libro abierto: el lugar de la oración, sin la que el alquimista no puede obtener nada."],
    [24, 56, "El orante", "El propio Khunrath, arrodillado ante el altar, con los brazos abiertos."],
    [48, 73, "La mesa de los instrumentos", "Laúdes, violas y partituras sobre la mesa central: la música santa, que según una inscripción ahuyenta la tristeza y a los malos espíritus.", "sec:musica"],
    [80, 74, "El laboratorio", "El horno, el atanor, y los aparatos de destilación: el lugar del trabajo con la materia.", "sec:laboratorio"],
    [86, 34, "Los frascos", "Estantes con vasijas y redomas: los materiales del alquimista."],
    [46, 19, "La lámpara", "Una lámpara en forma de estrella cuelga sobre el centro de la sala, entre la oración y el trabajo."],
    [48, 45, "La perspectiva", "La sala se abre hacia un fondo luminoso, como un templo: el laboratorio es también un lugar sagrado."]],
  agrippa:[[50, 8, "Marte en la cabeza", "Cada planeta ocupa un punto del cuerpo. Marte, el de la fuerza y la voluntad, rige la cabeza."],
    [9, 35, "Venus en la mano izquierda", "La mano izquierda, la del afecto, corresponde a Venus."],
    [91, 37, "Júpiter en la mano derecha", "La mano derecha, la de la autoridad y la bendición, corresponde a Júpiter."],
    [23, 83, "Mercurio en el pie izquierdo", "Mercurio, el mensajero, en el pie que pone en movimiento."],
    [79, 83, "Saturno en el pie derecho", "Saturno, el planeta más lento y pesado, en el pie, lo más cercano a la tierra."],
    [50, 40, "El Sol en el ombligo", "El Sol, centro del cosmos, ocupa el centro del cuerpo.", "z:p-sol"],
    [50, 55, "La Luna en los genitales", "La Luna, que gobierna la generación y los ciclos, en el lugar de la fecundidad.", "z:p-luna"]],
  templo:[[50, 5, "El nombre de Dios", "El Tetragrámaton hebreo brilla en las nubes, en el oriente, de donde viene la luz."],
    [27, 16, "La fecha de 1604", "Según la Fama Fraternitatis, el año en que los hermanos abrieron la tumba de Christian Rosenkreutz, conservada intacta durante 120 años.", "lec:fama"],
    [50, 19, "La banderola", "«Collegium Fraternitatis»: el colegio de la fraternidad, y debajo la palabra «Fama», el título del primer manifiesto."],
    [69, 32, "Las alas", "El templo tiene alas: puede trasladarse, y nadie sabe dónde está."],
    [40, 55, "Jesús lo es todo", "Una inscripción en el edificio dice «Jesus nobis omnia»: los rosacruces se presentaban como reformadores cristianos.", "t:rosacruz"],
    [46, 84, "Las ruedas", "También tiene ruedas: es un colegio invisible y móvil, inalcanzable para quien lo busca sin estar preparado."],
    [50, 98, "Oriente y occidente", "Arriba se lee «Oriens» y abajo «Occidens»: la luz de la sabiduría llega desde el oriente."]]
});

/* ═══════════════ JUEGO: ENCUENTRA EL DETALLE ═══════════════ */
const JG = {on:false, id:null, orden:[], i:0, ok:0, res:null, last:null};
function jgEmpezar(){ const id = GAL[GV.i][0]; Object.assign(JG, {on:true, id, orden:shuf(DETALLES[id].map((_, k) => k)).slice(0, 6), i:0, ok:0, res:null, last:null}); DET.on = false; DET.i = null; renderGaleria(); }
const _renderGal2 = renderGaleria;
renderGaleria = function(){
  _renderGal2();
  if (GV.i == null) { JG.on = false; return; }
  const g = GAL[GV.i], dets = DETALLES[g[0]]; if (!dets) return;
  const cap = $("#panelB .gal-f figcaption");
  if (!JG.on || JG.id !== g[0]){
    JG.on = false;
    cap?.insertAdjacentHTML("beforeend", ` · <button class="cl" data-jg="1">Jugar: encuentra el detalle</button>`);
    $("#panelB [data-jg]")?.addEventListener("click", e => { e.stopPropagation(); jgEmpezar(); });
    return;
  }
  // modo juego: sin puntos, con una pregunta y la imagen como blanco
  $("#panelB .gal-dc")?.remove(); $("#panelB .gal-v > .fnote")?.remove();
  const st = $("#panelB .gal-st"), fin = JG.i >= JG.orden.length, d = !fin && dets[JG.orden[JG.i]];
  if (JG.last) st.insertAdjacentHTML("beforeend", `<span class="jg-mk ${JG.last.ok ? "ok" : "ko"}" style="left:${JG.last.x}%;top:${JG.last.y}%"></span>${JG.last.ok ? "" : `<span class="gal-p on jg-sol" style="left:${JG.last.sx}%;top:${JG.last.sy}%">✓</span>`}`);
  $("#panelB .gal-f").insertAdjacentHTML("afterend", `<div class="jg" aria-live="polite">${fin
    ? `<b>${JG.ok} de ${JG.orden.length}</b><p>${JG.ok === JG.orden.length ? "Ojo de iniciado: los has encontrado todos." : JG.ok >= JG.orden.length / 2 ? "Buena vista. Repite para mejorar." : "Mira de nuevo la lectura guiada y vuelve a intentarlo."}</p><div class="jg-b"><button class="btn pri" data-jgr="1">Otra ronda</button><button class="btn" data-jgx="1">Ver los detalles</button></div>`
    : `<span class="lb">Encuentra ${JG.i + 1} / ${JG.orden.length} · aciertos ${JG.ok}</span><b>Toca en la imagen: ${esc(d[2])}</b>${JG.res ? `<p class="${JG.res.ok ? "jg-ok" : "jg-ko"}">${JG.res.ok ? "¡Bien visto!" : "No era ahí: está marcado con ✓."} ${esc(JG.res.t)}</p>` : `<p>Pista: ${esc(d[3].split(/[.:]/)[0])}.</p>`}<div class="jg-b"><button class="btn" data-jgx="1">Salir del juego</button></div>`}</div>`);
  const img = st.querySelector("img");
  st.querySelector(".gal-z").onclick = e => {
    e.preventDefault(); e.stopPropagation(); if (JG.i >= JG.orden.length) return;
    const r = img.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
    const t = dets[JG.orden[JG.i]], dx = (x - t[0]) * r.width / 100, dy = (y - t[1]) * r.height / 100, ok = Math.hypot(dx, dy) <= Math.max(34, r.width * .09);
    if (ok) JG.ok++;
    JG.res = {ok, t:t[3]}; JG.last = {x, y, ok, sx:t[0], sy:t[1]}; JG.i++;
    if (JG.i >= JG.orden.length){ progReg("juego:" + JG.id); if (JG.ok === JG.orden.length) progReg("juego-perfecto"); }
    renderGaleria();
  };
  $("#panelB .jg").addEventListener("click", e => {
    const b = e.target.closest("[data-jgr],[data-jgx]"); if (!b) return; e.stopPropagation();
    if (b.dataset.jgr) jgEmpezar(); else { JG.on = false; DET.on = true; renderGaleria(); }
  });
};
RENDER.galeria = renderGaleria;
const _insignias5 = insignias;
insignias = function(){ const ins = _insignias5(); ins.push(["Ojo de iniciado", "Encuentra todos los detalles de un grabado", (PROG.usos["juego-perfecto"] || 0) > 0, "◎"]); return ins; };

/* ═══════════════ CARTAS ILUSTRADAS (RIDER-WAITE, 1909) ═══════════════ */
const CARTA_IL = {on:localStorage.getItem("arcanum.cartasIl") !== "0"};
const rwsImg = (id, w = 300) => { const f = mazoImgs(id).find(x => /Rider/.test(x.d))?.f; return f ? cfile(f, w) : null; };
const _renderTirada5 = renderTirada;
renderTirada = function(){
  _renderTirada5();
  const ch = $("#panelB .chips");
  if (ch && !ch.querySelector("[data-cil]")) ch.insertAdjacentHTML("beforeend", `<button class="${CARTA_IL.on ? "on" : ""}" data-cil="1">Cartas ilustradas · Rider-Waite 1909</button>`);
  ch?.querySelector("[data-cil]")?.addEventListener("click", e => { e.stopPropagation(); CARTA_IL.on = !CARTA_IL.on; localStorage.setItem("arcanum.cartasIl", CARTA_IL.on ? "1" : "0"); renderTirada(); });
  if (!CARTA_IL.on) return;
  document.querySelectorAll("#panelB .tir-c").forEach(el => {
    const c = TIR.cards[+el.dataset.ci], src = c && rwsImg(c.id, 360), fr = el.querySelector(".tir-front"); if (!src || !fr) return;
    const n = cardOf(c.id)?.n || "";
    fr.classList.add("il"); fr.dataset.dib = fr.innerHTML;
    fr.innerHTML = `<img src="${src}" alt="${esc(n)}, Rider-Waite 1909" decoding="async">`;
    fr.querySelector("img").onerror = () => { fr.classList.remove("il"); fr.innerHTML = fr.dataset.dib; };
  });
};
RENDER.tirada = renderTirada;
const _renderSig5 = renderSignificados;
renderSignificados = function(){
  _renderSig5();
  if (!CARTA_IL.on) return;
  document.querySelectorAll("#panelB .sg-c").forEach(d => {
    const src = rwsImg(d.dataset.id, 120), h = d.querySelector(".sg-h"); if (!src || !h) return;
    h.classList.add("il"); h.innerHTML = `<img src="${src}" alt="" loading="lazy" decoding="async">`;
  });
  const hoy = $("#panelB [data-sg]"), src = hoy && rwsImg(hoy.dataset.sg, 160);
  if (src) hoy.querySelector(".av").outerHTML = `<span class="av sg-il"><img src="${src}" alt="" decoding="async"></span>`;
};
RENDER.significados = renderSignificados;

ANCHO.add("tirada");

/* ════════════════ js/chiloe.js ════════════════ */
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
  mapa:["El archipiélago rebautizado: Santiago, Lima, Buenos Aires y las Españas", `<rect width="400" height="200" fill="#d9c79c"/><path fill="#c4ae7e" opacity=".5" d="M0 0h400v12H0zM0 188h400v12H0zM0 0h12v200H0zM388 0h12v200h-12z"/><path fill="#b79f6b" stroke="#6b5230" stroke-width="1.4" d="M96 20c26-6 54 0 66 14 8 12-4 20 4 32 10 12 22 16 18 32-4 12-18 12-14 26 4 16 14 24 4 42-8 14-34 20-54 14-16-6-14-22-20-38-8-20-20-34-20-58 0-28-8-58 16-64z"/><g fill="#b79f6b" stroke="#6b5230" stroke-width="1.1"><path d="M206 92c10-6 24-2 24 6s-14 12-22 8-8-10-2-14zM214 122c12-4 30 2 28 12s-22 10-30 4-8-12 2-16zM250 108c6-4 14 0 12 6s-12 6-14 2 0-6 2-8z"/><path d="M322 14c-10 24 8 36 0 58s-16 30-6 54 0 40 8 62h64V14z"/></g><g stroke="#8b7247" stroke-width=".7" opacity=".7"><path d="M270 40h22M276 48h14M262 160h26M270 168h12M30 80h18M26 90h22M34 150h20"/></g><g fill="#7c1f16"><circle cx="177" cy="82" r="3.4"/><circle cx="174" cy="70" r="3.4"/><circle cx="222" cy="130" r="3.4"/><circle cx="160" cy="160" r="3.4"/></g><g font-family="Alegreya,Georgia,serif" font-weight="600" font-size="15" fill="#3a2614"><text x="184" y="66">Lima</text><text x="186" y="86">Santiago</text><text x="232" y="152">Buenos Aires</text><text x="176" y="176">las Españas</text></g>`],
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
  asalto:["Una figura con máscara negra ante una puerta con el número 36", `<rect width="400" height="200" fill="#15121b"/><path fill="#211b28" d="M0 0h400v176H0z"/><g stroke="#17131d" stroke-width="1.4"><path d="M0 30h400M0 60h400M0 90h400M0 120h400M0 150h400"/></g><path fill="#0d0a11" d="M218 22h92v154h-92z"/><path fill="#3b1c1a" d="M226 30h76v146h-76z"/><g fill="none" stroke="#5e302c" stroke-width="1.6"><path d="M234 40h26v50h-26zM268 40h26v50h-26zM234 102h26v62h-26zM268 102h26v62h-26z"/></g><circle cx="293" cy="98" r="3.4" fill="#d9b25c"/><text x="264" y="19" text-anchor="middle" font-family="Alegreya,Georgia,serif" font-weight="600" font-size="16" fill="#d9b25c">36</text><path fill="#0a080d" d="M0 176h400v24H0z"/><path fill="#1d3323" d="M104 196c-6-70 6-112 34-112s42 42 36 112z"/><path fill="#c9a08a" d="M126 58h24v26h-24z"/><path fill="#050408" d="M122 56c0-22 32-22 32 0l-2 16h-28z"/><path fill="#e9dcb8" d="M129 62h7v4h-7zM141 62h7v4h-7z"/><path fill="none" stroke="#d9b25c" stroke-width="2.6" d="M138 102v26M128 111h20"/><circle cx="138" cy="111" r="3" fill="#a8352b"/><path fill="#d8d2c4" d="m176 128 26-8 2 4-26 9z"/><path fill="#5a3f22" d="m168 128 9-2 2 8-9 2z"/>`]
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

/* ════════════════ js/consulta.js ════════════════ */
/* ARCANUM · novena ampliación: consulta de tarot virtual guiada.
   Pregunta, tirada, barajado, corte, elección de cartas, revelado sobre el tapete y lectura.
   Se carga después de ilustra.js. */
"use strict";

// posiciones: [nombre, qué significa, x, y (en unidades de carta), girada]
const CT_TIR = {
  una:{n:"Una carta", d:"Una respuesta breve, un tema para el día.", p:[["La carta", "El centro de la cuestión, lo que conviene mirar ahora.", 0, 0]]},
  tres:{n:"Pasado, presente y futuro", d:"Una línea de tiempo sencilla.", p:[["Pasado", "Lo que ha llevado hasta aquí.", 0, 0], ["Presente", "Lo que ocurre ahora.", 1.15, 0], ["Futuro", "Hacia dónde tiende la situación si nada cambia.", 2.3, 0]]},
  decision:{n:"Situación, obstáculo y consejo", d:"Para una decisión o un problema concreto.", p:[["Situación", "Cómo está la cuestión.", 0, 0], ["Obstáculo", "Lo que frena o complica.", 1.15, 0], ["Consejo", "La actitud que la tirada sugiere.", 2.3, 0]]},
  cruz:{n:"Cruz de cinco", d:"Una visión más completa en cinco posiciones.", p:[["Tú ahora", "La situación presente.", 1.15, 1.05], ["Lo que te frena", "El obstáculo o la tensión.", 0, 1.05], ["Lo que te favorece", "Los apoyos y recursos.", 2.3, 1.05], ["La raíz", "El origen de la cuestión.", 1.15, 2.1], ["Hacia dónde va", "El desarrollo posible.", 1.15, 0]]},
  celta:{n:"Cruz Celta", d:"La tirada clásica de diez cartas que difundió A. E. Waite en 1910.", p:[
    ["La situación", "El centro de la cuestión.", 1.15, 1.05], ["Lo que la cruza", "La fuerza que se opone o complica.", 1.15, 1.05, true], ["La raíz", "El fundamento inconsciente o lejano.", 1.15, 2.1],
    ["El pasado reciente", "Lo que se está alejando.", 0, 1.05], ["Lo que corona", "La meta o lo mejor posible.", 1.15, 0], ["El futuro próximo", "Lo que se acerca.", 2.3, 1.05],
    ["Tú mismo", "Tu actitud ante la cuestión.", 3.75, 3.15], ["El entorno", "Las personas y circunstancias que te rodean.", 3.75, 2.1], ["Esperanzas y temores", "Lo que deseas o temes.", 3.75, 1.05], ["El desenlace", "La resolución posible.", 3.75, 0]]}
};
const CT_TEMA = {general:["Lectura general", "d"], amor:["Amor y relaciones", "am"], trabajo:["Trabajo y proyectos", "tr"], personal:["Crecimiento personal", "c"]};
const PALO_TEMA = {bastos:"la energía, los proyectos y la voluntad", copas:"las emociones y los vínculos", espadas:"los pensamientos, las decisiones y los conflictos", oros:"el trabajo, el cuerpo y los recursos materiales"};
const CT = {paso:"pregunta", q:"", tema:"general", tir:"tres", inv:true, mazo:[], corte:null, elegidas:[], abiertas:new Set()};
const ctMazo = () => [...D.tar.map(a => a.id), ...D.men.cartas.map(m => m.id)];
const ctCarta = id => IDX.a[id] || IDX.n[id];
const DORSO = '<svg viewBox="0 0 40 64" aria-hidden="true"><rect x="3" y="3" width="34" height="58" rx="1"/><circle cx="20" cy="32" r="9"/><path d="M20 19l11 19H9z"/><path d="M20 45L9 26h22z"/></svg>';
function ctFrente(id, inv, w = 360){
  const c = ctCarta(id), src = CARTA_IL.on && rwsImg(id, w);
  return src ? `<img src="${src}" alt="${esc(c.n)}${inv ? ", invertida" : ""}" decoding="async">` : `<span class="tcard">${IDX.a[id] ? tcard(c) : mcard(c)}</span>`;
}
function ctLectura(){
  const T = CT_TIR[CT.tir], campo = CT_TEMA[CT.tema][1];
  const cs = CT.elegidas.map((e, i) => ({...e, c:ctCarta(e.id), s:D.sig[e.id], pos:T.p[i]}));
  const mayores = cs.filter(x => IDX.a[x.id]).length, inv = cs.filter(x => x.inv).length, palos = {}, nums = {}, corte = cs.filter(x => IDX.n[x.id]?.num > 10).length;
  cs.forEach(x => { const m = IDX.n[x.id]; if (m){ palos[m.p] = (palos[m.p] || 0) + 1; if (m.num <= 10) nums[m.num] = (nums[m.num] || 0) + 1; } });
  const sint = [];
  if (cs.length > 1){
    if (mayores / cs.length >= .5) sint.push("Predominan los arcanos mayores: la tirada habla de un momento de fondo, de grandes temas vitales más que de asuntos pasajeros.");
    else if (!mayores && cs.length >= 3) sint.push("No aparece ningún arcano mayor: la cuestión se juega en lo cotidiano y está en tus manos.");
    const top = Object.entries(palos).sort((a, b) => b[1] - a[1])[0];
    if (top && top[1] >= 2 && top[1] > (Object.values(palos).sort((a, b) => b - a)[1] || 0)) sint.push(`Domina el palo de ${D.men.palos[top[0]].n}: el centro de la tirada está en ${PALO_TEMA[top[0]]}.`);
    if (corte >= 2) sint.push("Aparecen varias figuras de la corte: personas o actitudes concretas tienen un papel importante.");
    Object.entries(nums).filter(([, n]) => n >= 2).forEach(([k]) => sint.push(`Se repite el número ${k}: ${NUM_SIG[+k].charAt(0).toLowerCase() + NUM_SIG[+k].slice(1)}.`));
    if (inv && inv >= cs.length / 2) sint.push("Muchas cartas salen invertidas: energías bloqueadas, retrasadas o que piden mirarse hacia dentro.");
  }
  const consejo = cs.find(x => /Consejo|Tú mismo|Tú ahora|La carta/.test(x.pos[0])) || cs[cs.length - 1];
  return {cs, sint, consejo, campo};
}
function ctTexto(L){
  return [CT.q ? `Tu pregunta: ${CT.q}.` : "", ...L.cs.map(x => `${x.pos[0]}: ${x.c.n}${x.inv ? ", invertida" : ""}. ${x.inv ? x.s.i : x.s[L.campo] || x.s.d}`), ...L.sint, `Consejo: ${L.consejo.s.c}`].filter(Boolean);
}
function renderConsulta(){
  const B = $("#panelB"), T = CT_TIR[CT.tir], n = T.p.length;
  let h = "";
  if (CT.paso === "pregunta"){
    h = `<p class="hm-lead">Una consulta guiada, paso a paso, con las 78 cartas del tarot. Tómate un momento, formula tu pregunta y deja que las cartas te ofrezcan imágenes para pensar.</p>
      <div class="ct-paso"><label class="lb" for="ctQ">1 · Tu pregunta (opcional, se queda en este dispositivo)</label>
        <textarea id="ctQ" rows="2" maxlength="200" placeholder="Por ejemplo: ¿qué necesito entender sobre mi trabajo?">${esc(CT.q)}</textarea></div>
      <div class="ct-paso"><span class="lb">2 · El tema</span><div class="chips">${Object.entries(CT_TEMA).map(([k, [nm]]) => `<button class="${CT.tema === k ? "on" : ""}" data-tema="${k}">${nm}</button>`).join("")}</div></div>
      <div class="ct-paso"><span class="lb">3 · La tirada</span><div class="ct-tirs">${Object.entries(CT_TIR).map(([k, t]) => `<button class="${CT.tir === k ? "on" : ""}" data-tir="${k}"><b>${esc(t.n)}</b><i>${t.p.length} ${t.p.length === 1 ? "carta" : "cartas"} · ${esc(t.d)}</i></button>`).join("")}</div></div>
      <div class="chips"><button class="${CT.inv ? "on" : ""}" data-inv="1">Permitir cartas invertidas</button></div>
      <div class="hm-f"><button class="btn pri" data-ir="barajar">Barajar las cartas</button></div>
      <p class="fnote">El tarot no predice el futuro: la investigación no ha encontrado ninguna capacidad adivinatoria. Úsalo como un espejo simbólico para reflexionar. Si atraviesas un momento difícil, habla con alguien de confianza o con un profesional.</p>`;
  } else if (CT.paso === "barajar"){
    h = `<p class="hm-lead">${CT.q ? `«${esc(CT.q)}»` : "Piensa en tu pregunta"} mientras barajas. Toca el mazo para barajar todas las veces que quieras.</p>
      <div class="ct-mesa"><button class="ct-mazo" data-baraja="1" aria-label="Barajar">${Array.from({length:6}, (_, i) => `<span class="tir-back" style="--i:${i}">${DORSO}</span>`).join("")}</button><p class="fnote ct-cnt">${CT.mazo.length ? `Barajado ${CT.barajes} ${CT.barajes === 1 ? "vez" : "veces"}` : "Sin barajar"}</p></div>
      <div class="hm-f"><button class="btn" data-ir="pregunta">← Volver</button><button class="btn pri" data-ir="cortar"${CT.mazo.length ? "" : " disabled"}>Cortar la baraja →</button></div>`;
  } else if (CT.paso === "cortar"){
    h = `<p class="hm-lead">Con la mano izquierda, dice la tradición. Elige uno de los tres montones: se pondrá encima.</p>
      <div class="ct-cortes">${[0, 1, 2].map(i => `<button class="ct-mon" data-corte="${i}" aria-label="Montón ${i + 1}">${Array.from({length:4}, (_, k) => `<span class="tir-back" style="--i:${k}">${DORSO}</span>`).join("")}<b>${["Primero", "Segundo", "Tercero"][i]}</b></button>`).join("")}</div>
      <div class="hm-f"><button class="btn" data-ir="barajar">← Volver a barajar</button></div>`;
  } else if (CT.paso === "elegir"){
    h = `<p class="hm-lead">Elige ${n === 1 ? "una carta" : n + " cartas"} de la baraja extendida, sin pensarlo demasiado. ${CT.elegidas.length ? `Llevas ${CT.elegidas.length} de ${n}.` : ""}</p>
      <div class="ct-abanico">${CT.mazo.map((id, i) => `<button class="tir-back${CT.elegidas.some(e => e.i === i) ? " fuera" : ""}" data-pick="${i}" style="--r:${((i % 13) - 6) * 1.2}deg" aria-label="Carta ${i + 1}"${CT.elegidas.some(e => e.i === i) ? " disabled" : ""}>${DORSO}</button>`).join("")}</div>
      <div class="hm-f"><button class="btn" data-ir="cortar">← Volver</button>${CT.elegidas.length === n ? `<button class="btn pri" data-ir="tapete">Colocarlas sobre el tapete →</button>` : ""}</div>`;
  } else if (CT.paso === "tapete" || CT.paso === "lectura"){
    const L = ctLectura(), todas = CT.abiertas.size === n;
    const maxX = Math.max(...T.p.map(p => p[2])) + 1, maxY = Math.max(...T.p.map(p => p[3])) + 1;
    h = `<div class="ct-cab"><span>${esc(T.n)} · ${esc(CT_TEMA[CT.tema][0])}</span>${CT.q ? `<b>«${esc(CT.q)}»</b>` : ""}</div>
      <div class="ct-tap-w"><div class="ct-tapete" style="--cols:${maxX};--rows:${maxY}">${T.p.map((p, i) => { const e = CT.elegidas[i], ab = CT.abiertas.has(i);
        return `<button class="ct-c${ab ? " rev" : ""}${p[4] ? " cruz" : ""}" style="--x:${p[2]};--y:${p[3]}" data-flip="${i}" aria-label="${esc(p[0])}${ab ? ": " + esc(ctCarta(e.id).n) : ", toca para destapar"}"><span class="ct-in${e.inv ? " inv" : ""}"><span class="tir-back">${DORSO}</span><span class="tir-front${CARTA_IL.on ? " il" : ""}">${ctFrente(e.id, e.inv)}</span></span><i class="ct-pn">${i + 1}</i></button>`; }).join("")}</div></div>
      ${todas ? "" : `<p class="fnote" style="text-align:center">Toca cada carta para destaparla, en el orden que quieras.</p><div class="hm-f" style="justify-content:center"><button class="btn" data-todas="1">Destaparlas todas</button></div>`}
      <ol class="ct-lect">${L.cs.map((x, i) => CT.abiertas.has(i) ? `<li><span class="ct-n">${i + 1}</span><div><span class="lb">${esc(x.pos[0].toUpperCase())}</span><b>${esc(x.c.n)}${x.inv ? " · invertida" : ""}</b><p class="ct-pos">${esc(x.pos[1])}</p><p>${esc(x.inv ? x.s.i : (x.s[L.campo] || x.s.d))}</p><button class="cl" data-go="${IDX.a[x.id] ? "a" : "n"}:${x.id}">Ficha de la carta →</button></div></li>` : "").join("")}</ol>
      ${todas ? `<div class="ct-sint"><h3>La lectura en conjunto</h3>${L.sint.length ? L.sint.map(s => `<p>${esc(s)}</p>`).join("") : ""}<p class="ct-cons"><span class="lb">El consejo de la tirada</span>${esc(L.consejo.s.c)} <i>(${esc(L.consejo.c.n)})</i></p></div>
        <div class="hm-f"><button class="btn pri" data-oir="1">${narrando() ? "Detener" : "Escuchar la lectura"}</button><button class="btn" data-guarda="1"${CT.guardada ? " disabled" : ""}>${CT.guardada ? "✓ En el diario" : "Guardar en el diario"}</button><button class="btn" data-ia="1">Profundizar con la IA</button><button class="btn" data-nueva="1">Nueva consulta</button></div>
        <p class="fnote">Las cartas ofrecen imágenes para pensar, no respuestas sobre el futuro. Tú decides qué te sugieren.</p>` : ""}`;
  }
  B.innerHTML = `<div class="hm ct">${CT.paso === "pregunta" ? `<header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><rect x="9" y="8" width="18" height="30" rx="1.5" transform="rotate(-8 18 23)"/><rect x="21" y="10" width="18" height="30" rx="1.5" transform="rotate(8 30 25)"/><circle cx="30" cy="25" r="4"/></svg><div><h2>Consulta de tarot</h2><p>Una tirada guiada con las 78 cartas, de la pregunta a la lectura</p></div></header>` : ""}
    <ol class="ct-pasos" aria-label="Pasos">${["Pregunta", "Barajar", "Cortar", "Elegir", "Lectura"].map((s, i) => `<li class="${["pregunta", "barajar", "cortar", "elegir", "tapete"].indexOf(CT.paso === "lectura" ? "tapete" : CT.paso) >= i ? "on" : ""}">${s}</li>`).join("")}</ol>${h}</div>`;
  B.onclick = e => {
    const b = e.target.closest("[data-tema],[data-tir],[data-inv],[data-ir],[data-baraja],[data-corte],[data-pick],[data-flip],[data-todas],[data-oir],[data-guarda],[data-ia],[data-nueva],[data-go]"); if (!b || b.disabled) return;
    const d = b.dataset;
    if (d.tema){ CT.tema = d.tema; return renderConsulta(); }
    if (d.tir){ CT.tir = d.tir; return renderConsulta(); }
    if (d.inv){ CT.inv = !CT.inv; return renderConsulta(); }
    if (d.ir){ if (d.ir === "barajar" && CT.paso === "pregunta"){ CT.mazo = []; CT.barajes = 0; } if (d.ir === "tapete"){ CT.abiertas = new Set(); CT.guardada = false; } CT.paso = d.ir; renderConsulta(); B.scrollTop = 0; return; }
    if (d.baraja){ CT.mazo = shuf(CT.mazo.length ? CT.mazo : ctMazo()); CT.barajes = (CT.barajes || 0) + 1; const m = B.querySelector(".ct-mazo"); m.classList.remove("anim"); void m.offsetWidth; m.classList.add("anim"); B.querySelector(".ct-cnt").textContent = `Barajado ${CT.barajes} ${CT.barajes === 1 ? "vez" : "veces"}`; B.querySelector('[data-ir="cortar"]').disabled = false; return; }
    if (d.corte){ const k = Math.floor(CT.mazo.length / 3), c = +d.corte; const mon = [CT.mazo.slice(0, k), CT.mazo.slice(k, 2 * k), CT.mazo.slice(2 * k)]; CT.mazo = [...mon[c], ...mon.filter((_, i) => i !== c).flat()]; CT.elegidas = []; CT.paso = "elegir"; renderConsulta(); B.scrollTop = 0; return; }
    if (d.pick){ if (CT.elegidas.length >= n) return; const i = +d.pick; CT.elegidas.push({i, id:CT.mazo[i], inv:CT.inv && rnd(3) === 0}); b.classList.add("fuera"); b.disabled = true; if (CT.elegidas.length === n){ renderConsulta(); B.querySelector('[data-ir="tapete"]')?.scrollIntoView({block:"center", behavior:"smooth"}); } else B.querySelector(".hm-lead").textContent = `Elige ${n === 1 ? "una carta" : n + " cartas"} de la baraja extendida, sin pensarlo demasiado. Llevas ${CT.elegidas.length} de ${n}.`; return; }
    if (d.flip !== undefined){ const i = +d.flip; if (CT.abiertas.has(i)){ const id = CT.elegidas[i].id; open(IDX.a[id] ? "a" : "n", id); return; } CT.abiertas.add(i); b.classList.add("rev"); setTimeout(() => { renderConsulta(); if (CT.abiertas.size === n){ progReg("consulta"); $(".ct-sint")?.scrollIntoView({block:"nearest", behavior:"smooth"}); } }, 520); return; }
    if (d.todas){ T.p.forEach((_, i) => CT.abiertas.add(i)); progReg("consulta"); return renderConsulta(); }
    if (d.oir){ narrando() ? narrar(null) : narrar(ctTexto(ctLectura()), () => renderConsulta()); return renderConsulta(); }
    if (d.guarda){ DIA.unshift({ts:Date.now(), t:T.n + (CT.q ? " · " + CT.q : ""), cards:CT.elegidas.map((e, i) => ({id:e.id, pos:T.p[i][0], inv:e.inv})), note:CT.q ? "Pregunta: " + CT.q : ""}); diaSave(); CT.guardada = true; toast("Consulta guardada en el diario"); return renderConsulta(); }
    if (d.ia){ const L = ctLectura(); iaPreguntar(`He hecho una consulta de tarot (${T.n}, tema: ${CT_TEMA[CT.tema][0].toLowerCase()})${CT.q ? ` sobre esta pregunta: «${CT.q}»` : ""}. Han salido: ${L.cs.map(x => `${x.pos[0]}: ${x.c.n}${x.inv ? " (invertida)" : ""}`).join("; ")}. Ayúdame a leerla de forma simbólica y reflexiva, carta por carta y en conjunto, sin presentarla como una predicción.`); return; }
    if (d.nueva){ narrar(null); Object.assign(CT, {paso:"pregunta", mazo:[], elegidas:[], abiertas:new Set(), guardada:false}); return renderConsulta(); }
    if (d.go){ const [k, id] = d.go.split(":"); open(k, id); }
  };
  const q = $("#ctQ"); if (q) q.oninput = e => { CT.q = e.target.value.trim(); };
}

/* ═══════════════ INTEGRACIÓN ═══════════════ */
SECC.push(["consulta", PREF.lang === "en" ? "Tarot reading" : "Consulta de tarot"]);
Object.assign(EN, {"Consulta de tarot":"Tarot reading", "Barajar las cartas":"Shuffle the cards", "Cortar la baraja →":"Cut the deck →", "La lectura en conjunto":"The reading as a whole", "Nueva consulta":"New reading"});
DESC.consulta = "Una tirada guiada: pregunta, barajado, corte, elección de cartas y lectura completa";
EN_DESC.consulta = "A guided reading: question, shuffle, cut, choose your cards and a full interpretation";
ICON.consulta = '<rect x="4" y="5" width="9" height="15" rx="1" transform="rotate(-8 8.5 12.5)"/><rect x="11" y="4" width="9" height="15" rx="1" transform="rotate(8 15.5 11.5)"/><circle cx="15.5" cy="11.5" r="2"/>';
RENDER.consulta = renderConsulta;
ANCHO.add("consulta");
(() => { const g = GRUPOS.find(g => g[1].includes("tirada")); if (g) g[1].unshift("consulta"); })();
// acceso desde la tirada rápida
const _renderTirada6 = renderTirada;
renderTirada = function(){ _renderTirada6(); const h = $("#panelB .hint"); if (h && !$("#panelB [data-cons]")){ h.insertAdjacentHTML("afterend", `<button class="item pq-cta" data-cons="1"><span class="tx"><b>Consulta guiada completa</b><span>Con tu pregunta, barajado, corte, elección de cartas, Cruz Celta y lectura en conjunto</span></span></button>`); $("#panelB [data-cons]").addEventListener("click", e => { e.stopPropagation(); togglePanel("consulta", true); }); } };
RENDER.tirada = renderTirada;
const _insignias6 = insignias;
insignias = function(){ const ins = _insignias6(); ins.push(["Consultante", "Completa una consulta de tarot", (PROG.usos.consulta || 0) > 0, "✧"]); return ins; };
ITIN.find(x => x[0] === "tarot")?.[3].splice(5, 0, ["Haz una consulta guiada", "sec:consulta"]);
SUGER.splice(1, 0, "¿Cómo se lee la Cruz Celta?");

/* ════════════════ js/viajes.js ════════════════ */
/* ARCANUM · décima ampliación: viajes animados sobre el mapa y la consulta de tarot como imagen.
   Se carga después de consulta.js. */
"use strict";

/* ═══════════════ VIAJES DE LOS MAGOS ═══════════════ */
// paradas: [año, lugar, lat, lon, texto, enlace opcional]
const VIAJES = [
  {id:"dee", n:"John Dee y Edward Kelley", sub:"De Mortlake a Bohemia, 1583–1589", p:"dee", col:"#d9b25c", paradas:[
    ["1583", "Mortlake", 51.468, -0.267, "Dee deja su casa y su biblioteca a orillas del Támesis con su familia, su vidente Edward Kelley y el noble polaco Olbracht Łaski.", "l:mortlake"],
    ["1584", "Cracovia", 50.065, 19.945, "Łaski está arruinado. En las sesiones con la piedra, los «ángeles» les mandan buscar al emperador.", "cro:praga"],
    ["1584", "Praga", 50.088, 14.421, "Rodolfo II recibe a Dee en el castillo el 3 de septiembre, lo escucha con cortesía y no se compromete a nada.", "p:rodolfo2"],
    ["1585", "Niepołomice", 50.034, 20.218, "Audiencia con el rey de Polonia, Esteban Báthory, que también acaba desconfiando de los ángeles."],
    ["1586", "Třeboň", 49.004, 14.771, "Expulsados de Praga, los acoge el conde Vilém de Rožmberk. Aquí, en 1587, Kelley anuncia el pacto que rompe la sociedad.", "p:kelley"],
    ["1589", "Mortlake", 51.468, -0.267, "Dee vuelve a Inglaterra y encuentra su biblioteca saqueada. Kelley se queda en Bohemia.", "p:dee"]]},
  {id:"blavatsky", n:"Helena Blavatsky", sub:"De Ucrania a la India, 1831–1891", p:"blavatsky", col:"#8f7bd8", paradas:[
    ["1831", "Ekaterinoslav", 48.465, 35.046, "Nace en una familia de la nobleza rusa en la actual Dnipró, en Ucrania."],
    ["1849", "Tiflis", 41.715, 44.827, "Se casa a los diecisiete años con un funcionario mucho mayor y lo abandona a los pocos meses. Empieza una década de viajes, muchos imposibles de verificar, incluida una supuesta estancia en el Tíbet."],
    ["1871", "El Cairo", 30.044, 31.236, "Funda una efímera sociedad espiritista que se disuelve entre acusaciones de fraude."],
    ["1873", "Nueva York", 40.713, -74.006, "Llega sin dinero, conoce a Henry Olcott en una granja espiritista y en 1875 fundan la Sociedad Teosófica.", "l:nyts"],
    ["1879", "Bombay", 19.076, 72.878, "Se instala en la India con Olcott; la teosofía se acerca al hinduismo y al budismo.", "sec:oriente"],
    ["1882", "Adyar", 13.007, 80.258, "La Sociedad compra una finca junto a Madrás, que sigue siendo su sede mundial.", "l:adyar"],
    ["1885", "Würzburg", 49.791, 9.953, "Tras el informe Hodgson, que la acusa de fraude, deja la India y escribe La doctrina secreta.", "t:hodgson"],
    ["1887", "Londres", 51.507, -0.128, "Últimos años en Londres, donde publica La doctrina secreta (1888) y muere en 1891.", "p:blavatsky"]]},
  {id:"crowley", n:"Aleister Crowley", sub:"De Inglaterra a Sicilia y de vuelta, 1875–1947", p:"crowley", col:"#d9483c", paradas:[
    ["1875", "Leamington Spa", 52.285, -1.520, "Nace en una familia acomodada de la estricta secta de los Hermanos de Plymouth."],
    ["1895", "Cambridge", 52.205, 0.122, "Estudia en el Trinity College, escribe poesía y escala montañas."],
    ["1898", "Londres", 51.507, -0.128, "Ingresa en la Golden Dawn.", "cro:londres"],
    ["1899", "Boleskine", 57.248, -4.469, "Compra una casa junto al lago Ness para la operación mágica de Abramelín.", "l:boleskine"],
    ["1900", "Ciudad de México", 19.433, -99.133, "Viaja por México, escala volcanes y practica la magia en solitario."],
    ["1902", "K2", 35.883, 76.513, "Participa en la primera expedición seria al K2, que fracasa a unos 6 500 metros."],
    ["1904", "El Cairo", 30.044, 31.236, "En su luna de miel con Rose Kelly afirma recibir por dictado el Libro de la Ley.", "l:cairo"],
    ["1905", "Kangchenjunga", 27.703, 88.148, "Dirige una expedición que termina en tragedia: mueren varios porteadores y un compañero."],
    ["1920", "Cefalú", 38.038, 14.022, "Funda la Abadía de Thelema. Mussolini lo expulsa de Italia en 1923.", "l:cefalu"],
    ["1930", "Cascais", 38.691, -9.422, "Con la ayuda de Fernando Pessoa escenifica su falso suicidio en la Boca do Inferno.", "l:boca"],
    ["1947", "Hastings", 50.854, 0.574, "Muere arruinado en una pensión junto al mar.", "p:crowley"]]},
  {id:"paracelso", n:"Paracelso", sub:"Un médico errante por media Europa, 1493–1541", p:"paracelso", col:"#4fb59a", paradas:[
    ["1493", "Einsiedeln", 47.129, 8.745, "Nace junto a la abadía, hijo de un médico."],
    ["1502", "Villach", 46.610, 13.856, "Crece entre minas y fundiciones, donde aprende de metales y de mineros."],
    ["1516", "Ferrara", 44.838, 11.620, "Según él, se doctora en medicina; no se conserva ningún documento que lo pruebe."],
    ["1526", "Estrasburgo", 48.573, 7.752, "Obtiene la ciudadanía y ejerce como cirujano."],
    ["1527", "Basilea", 47.560, 7.589, "Médico municipal y profesor; quema en público un libro de Avicena y escandaliza a la universidad. Tiene que huir al año siguiente."],
    ["1529", "Núremberg", 49.452, 11.077, "Publica sobre la sífilis y choca con los médicos de la ciudad."],
    ["1531", "San Galo", 47.425, 9.377, "Escribe el Paragranum y el Paramirum, la base de su medicina."],
    ["1541", "Salzburgo", 47.810, 13.055, "Muere a los cuarenta y siete años; su obra se publicará casi toda después.", "p:paracelso"]]},
  {id:"rosenkreutz", n:"Christian Rosenkreutz", sub:"Un viaje legendario, según la Fama Fraternitatis", p:"andreae", col:"#d48ab0", leyenda:true, paradas:[
    ["s. XIV", "Chipre", 35.126, 33.430, "Según la Fama, el joven C. R. acompaña a un hermano en peregrinación a Tierra Santa; el hermano muere en Chipre.", "lec:fama"],
    ["", "Damasco", 33.514, 36.277, "C. R. no regresa: sigue hacia Damasco, en busca de sabios."],
    ["", "Damcar", 14.543, 44.406, "En la misteriosa Damcar, en Arabia, los sabios lo reciben como si lo esperaran. Aprende árabe, física y matemáticas. Algunos la identifican con Dhamar, en Yemen."],
    ["", "Egipto", 30.044, 31.236, "Pasa por Egipto para estudiar la naturaleza."],
    ["", "Fez", 34.018, -5.008, "En Fez aprende magia y cábala de los sabios del islam."],
    ["", "España", 39.857, -4.024, "Quiere compartir su saber con los doctos españoles, que se burlan de él."],
    ["", "Alemania", 51.313, 9.479, "Vuelve a Alemania y funda la fraternidad con tres hermanos. Los manifiestos se imprimieron en Kassel en 1614: todo el relato es una ficción alegórica.", "t:rosacruz"]]}
];
const VJ = {id:null, i:0, t0:0, auto:false, tm:null};
const vjRuta = () => VIAJES.find(v => v.id === VJ.id);
// desplaza el destino del vuelo para que caiga en la parte del mapa que no tapa el panel
function vjAjuste(){
  const f = M.fly, pn = $("#panel"); if (!f || !pn || pn.hidden) return;
  const c = cv.getBoundingClientRect(), p = pn.getBoundingClientRect(), s = Math.max(W, 600) * f.z1;
  let vx = (c.left + c.right) / 2, vy = (c.top + c.bottom) / 2;
  const arriba = Math.max(c.top, $(".hud")?.getBoundingClientRect().bottom || 0) + 10;
  if (p.top > c.top + 80 && p.left <= c.left + 20) vy = (arriba + p.top) / 2;        // hoja inferior (móvil)
  else if (p.right < c.right - 200) vx = (p.right + c.right) / 2;                   // panel lateral
  f.x1 -= (vx - (c.left + c.right) / 2) / s; f.y1 -= (vy - (c.top + c.bottom) / 2) / s;
}
function vjEncuadre(r, hasta){
  const ps = r.paradas.slice(0, hasta == null ? r.paradas.length : hasta + 1), xs = ps.map(p => mx(p[3])), ys = ps.map(p => my(p[2]));
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), base = Math.max(W, 600);
  const pn = $("#panel"), pr = pn && !pn.hidden ? pn.getBoundingClientRect() : null, cr = cv.getBoundingClientRect();
  const vw = pr && pr.right < cr.right - 200 && pr.top <= cr.top + 80 ? cr.right - pr.right : cr.width, vh = (pr && pr.top > cr.top + 80 ? pr.top : cr.bottom) - Math.max(cr.top, $(".hud")?.getBoundingClientRect().bottom || 0);
  const z = Math.min(9, Math.max(1.2, Math.min((vw * .75) / ((x1 - x0 || .01) * base), (vh * .7) / ((y1 - y0 || .01) * base))));
  M.fly = {x0:M.cx, y0:M.cy, z0:M.z, x1:(x0 + x1) / 2, y1:(y0 + y1) / 2, z1:z, t0:performance.now()}; vjAjuste();
}
function vjIr(i){
  const r = vjRuta(); VJ.i = Math.max(0, Math.min(r.paradas.length - 1, i)); VJ.t0 = performance.now();
  const p = r.paradas[VJ.i]; flyTo(p[3], p[2], Math.max(M.z, 4.5)); vjAjuste(); dirty = true;
  if (VJ.auto) narrar([`${p[0] ? p[0] + ". " : ""}${p[1]}.`, p[4]], () => { if (VJ.auto && VJ.i < r.paradas.length - 1){ VJ.tm = setTimeout(() => { vjIr(VJ.i + 1); renderViajes(); }, 700); } else { VJ.auto = false; renderViajes(); } });
}
function vjPlay(){ if (VJ.auto){ VJ.auto = false; clearTimeout(VJ.tm); narrar(null); } else { VJ.auto = true; vjIr(VJ.i); } renderViajes(); }
const _drawMapVj = drawMap;
drawMap = function(){
  _drawMapVj();
  const r = VJ.id && vjRuta(); if (!r || S.view !== "mapa") return;
  const pts = r.paradas.map(p => toS(mx(p[3]), my(p[2]))), k = Math.min(1, (performance.now() - VJ.t0) / 1200);
  ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
  // ruta completa, tenue
  ctx.setLineDash([3, 6]); ctx.strokeStyle = "rgba(233,223,200,.25)"; ctx.lineWidth = 1.5;
  ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.setLineDash([]);
  // tramo recorrido, con el último tramo animado
  ctx.strokeStyle = r.col; ctx.lineWidth = 3; ctx.beginPath();
  for (let i = 0; i <= VJ.i; i++){
    const [x, y] = pts[i];
    if (!i) { ctx.moveTo(x, y); continue; }
    if (i === VJ.i && k < 1){ const [px, py] = pts[i - 1]; ctx.lineTo(px + (x - px) * k, py + (y - py) * k); }
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  // paradas
  ctx.font = "700 13px 'Alegreya Sans', sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
  const orden = pts.map((_, i) => i).filter(i => i !== VJ.i).concat(VJ.i);
  orden.forEach(i => {
    const [x, y] = pts[i], hecha = i <= VJ.i, cur = i === VJ.i;
    if (cur){ const t = (performance.now() / 1000) % 1.4 / 1.4; ctx.beginPath(); ctx.arc(x, y, 12 + t * 20, 0, 7); ctx.strokeStyle = r.col; ctx.globalAlpha = 1 - t; ctx.lineWidth = 1.5; ctx.stroke(); ctx.globalAlpha = 1; }
    ctx.beginPath(); ctx.arc(x, y, cur ? 11 : 9, 0, 7); ctx.fillStyle = hecha ? r.col : TI().nodo; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = hecha ? "#07060a" : r.col; ctx.stroke();
    ctx.fillStyle = hecha ? "#07060a" : r.col; ctx.fillText(i + 1, x, y + .5);
  });
  const [cx, cy] = pts[VJ.i], p = r.paradas[VJ.i];
  ctx.textAlign = "left"; ctx.font = "600 17px 'Alegreya', serif"; ctx.lineWidth = 4; ctx.strokeStyle = TI().halo;
  const et = `${p[1]}${p[0] ? " · " + p[0] : ""}`; ctx.strokeText(et, cx + 16, cy - 14); ctx.fillStyle = TI().sel; ctx.fillText(et, cx + 16, cy - 14);
  ctx.restore();
  dirty = true;
};
function renderViajes(){
  const B = $("#panelB"), r = VJ.id && vjRuta();
  if (!r){
    B.innerHTML = `<div class="hm"><header class="hm-h"><svg viewBox="0 0 48 48" class="hm-em" aria-hidden="true"><path d="M8 38c6-2 7-10 13-12s9 4 15-2 4-12 4-12"/><circle cx="8" cy="38" r="3"/><circle cx="40" cy="12" r="3"/></svg>
      <div><h2>Viajes de los magos</h2><p>Rutas animadas sobre el mapa, parada a parada</p></div></header>
      <p class="hm-lead">Muchos esoteristas fueron grandes viajeros: buscaban mecenas, maestros o libertad. Elige un viaje y síguelo sobre el mapa.</p>
      ${VIAJES.map(v => `<button class="item vj-i" data-vj="${v.id}"><span class="vj-c" style="--c:${v.col}"></span><span class="tx"><b>${esc(v.n)}${v.leyenda ? " · leyenda" : ""}</b><span>${esc(v.sub)} · ${v.paradas.length} paradas</span></span></button>`).join("")}</div>`;
  } else {
    const p = r.paradas[VJ.i];
    B.innerHTML = `<div class="hm vj"><button class="cl" data-vj="">← Todos los viajes</button>
      <h2 class="gal-h">${esc(r.n)}</h2><p class="lec-au">${esc(r.sub)}${r.leyenda ? " · relato legendario, no histórico" : ""}</p>
      <ol class="vj-l">${r.paradas.map((q, i) => `<li class="${i === VJ.i ? "on" : i < VJ.i ? "hecha" : ""}"><button data-st="${i}" style="--c:${r.col}"><span class="vj-n">${i + 1}</span><span><b>${esc(q[1])}</b>${q[0] ? `<i>${esc(q[0])}</i>` : ""}</span></button>${i === VJ.i ? `<p>${esc(q[4])}${q[5] && goNombre(q[5]) ? ` <button class="cl" data-go="${q[5]}">${esc(goNombre(q[5]))} →</button>` : ""}</p>` : ""}</li>`).join("")}</ol>
      <div class="hm-f vj-ctl"><button class="btn" data-mv="-1"${VJ.i ? "" : " disabled"}>← Anterior</button><button class="btn pri" data-play="1">${VJ.auto ? "Pausar" : "Reproducir con voz"}</button><button class="btn" data-mv="1"${VJ.i < r.paradas.length - 1 ? "" : " disabled"}>Siguiente →</button></div>
      <div class="hm-f" style="border:0;margin:0"><button class="btn" data-ver="1">Ver la ruta completa</button>${IDX.p[r.p] ? `<button class="btn" data-go="p:${r.p}">Ficha de ${esc(IDX.p[r.p].n.split(" ").slice(-1)[0])}</button>` : ""}</div></div>`;
  }
  B.onclick = e => {
    const b = e.target.closest("[data-vj],[data-st],[data-mv],[data-play],[data-ver],[data-go]"); if (!b || b.disabled) return;
    if (b.dataset.vj !== undefined){ VJ.auto = false; clearTimeout(VJ.tm); narrar(null); VJ.id = b.dataset.vj || null; VJ.i = 0; VJ.t0 = performance.now();
      if (VJ.id){ if (S.view !== "mapa") setView("mapa"); vjEncuadre(vjRuta()); progReg("viaje:" + VJ.id); setTimeout(() => vjIr(0), 1150); } dirty = true; renderViajes(); return; }
    if (b.dataset.st){ VJ.auto = false; narrar(null); vjIr(+b.dataset.st); return renderViajes(); }
    if (b.dataset.mv){ VJ.auto = false; narrar(null); vjIr(VJ.i + +b.dataset.mv); return renderViajes(); }
    if (b.dataset.play) return vjPlay();
    if (b.dataset.ver){ vjEncuadre(vjRuta()); return; }
    irGo(b.dataset.go);
  };
}
const _closePanel9 = closePanel;
closePanel = function(){ if (S.panel === "viajes"){ VJ.auto = false; clearTimeout(VJ.tm); narrar(null); VJ.id = null; dirty = true; } _closePanel9(); };

/* ═══════════════ LA CONSULTA COMO IMAGEN ═══════════════ */
async function urlsCommons(files, w){
  const q = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(files.map(f => "File:" + f).join("|"))}&prop=imageinfo&iiprop=url&iiurlwidth=${w}&format=json&origin=*`;
  const j = await fetch(q).then(r => r.json()), out = {};
  const norm = {}; (j.query.normalized || []).forEach(n => norm[n.to] = n.from);
  Object.values(j.query.pages).forEach(p => { const t = (norm[p.title] || p.title).replace(/^File:/, ""); out[t] = p.imageinfo?.[0]?.thumburl; });
  return out;
}
const cargaImg = src => new Promise((ok, ko) => { const i = new Image(); i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = ko; i.src = src; });
async function consultaImagen(){
  const T = CT_TIR[CT.tir], L = ctLectura(), n = L.cs.length;
  const files = L.cs.map(x => mazoImgs(x.id).find(m => /Rider/.test(m.d))?.f);
  let urls = {}; try { urls = await urlsCommons(files.filter(Boolean), 300); } catch {}
  const imgs = await Promise.all(files.map(f => urls[f] ? cargaImg(urls[f]).catch(() => null) : null));
  const por = n <= 5 ? n : 5, filas = Math.ceil(n / por), cw = 200, chh = 330, gap = 28, W2 = 1400;
  const H2 = 300 + filas * (chh + 120) + 260, cv = document.createElement("canvas"); cv.width = W2; cv.height = H2;
  const x = cv.getContext("2d"), oro = "#d9b25c", claro = "#f3d58c", tinta = "#e9dfc8", gris = "#a99d84";
  x.fillStyle = "#0c0a10"; x.fillRect(0, 0, W2, H2);
  x.strokeStyle = oro; x.lineWidth = 2; x.strokeRect(30, 30, W2 - 60, H2 - 60);
  x.textAlign = "center"; x.fillStyle = gris; x.font = "22px 'Alegreya Sans', sans-serif"; x.fillText(`${T.n} · ${CT_TEMA[CT.tema][0].toUpperCase()}`, W2 / 2, 110);
  x.fillStyle = claro; x.font = "italic 600 46px 'Alegreya', Georgia, serif"; x.fillText(CT.q ? `«${CT.q.length > 60 ? CT.q.slice(0, 58) + "…" : CT.q}»` : "Consulta de tarot", W2 / 2, 180);
  L.cs.forEach((c, i) => {
    const fila = Math.floor(i / por), col = i % por, enFila = Math.min(por, n - fila * por), x0 = (W2 - (enFila * cw + (enFila - 1) * gap)) / 2 + col * (cw + gap), y0 = 250 + fila * (chh + 120);
    x.save(); x.translate(x0 + cw / 2, y0 + chh / 2); if (c.inv) x.rotate(Math.PI);
    if (imgs[i]) x.drawImage(imgs[i], -cw / 2, -chh / 2, cw, chh); else { x.fillStyle = "#1a1510"; x.fillRect(-cw / 2, -chh / 2, cw, chh); }
    x.restore(); x.strokeStyle = oro; x.lineWidth = 1; x.strokeRect(x0, y0, cw, chh);
    x.fillStyle = oro; x.font = "16px 'Alegreya Sans', sans-serif"; x.fillText(c.pos[0].toUpperCase(), x0 + cw / 2, y0 + chh + 30);
    x.fillStyle = tinta; x.font = "600 24px 'Alegreya', Georgia, serif"; x.fillText(c.c.n + (c.inv ? " (inv.)" : ""), x0 + cw / 2, y0 + chh + 62);
  });
  let y = 250 + filas * (chh + 120) + 40;
  x.fillStyle = gris; x.font = "18px 'Alegreya Sans', sans-serif"; x.fillText("El consejo de la tirada", W2 / 2, y);
  x.fillStyle = claro; x.font = "italic 36px 'Alegreya', Georgia, serif"; const pal = L.consejo.s.c.split(" "), lin = [""]; pal.forEach(w => { const t = (lin[lin.length - 1] + " " + w).trim(); if (x.measureText(t).width > W2 - 200) lin.push(w); else lin[lin.length - 1] = t; });
  lin.slice(0, 3).forEach((l, k) => x.fillText(l, W2 / 2, y + 50 + k * 44));
  x.fillStyle = gris; x.font = "18px 'Alegreya Sans', sans-serif"; x.fillText("Arcanum · " + SITIO_CORTO, W2 / 2, H2 - 70);
  return new Promise(ok => cv.toBlob(ok, "image/png"));
}
const _renderConsulta = renderConsulta;
renderConsulta = function(){
  _renderConsulta();
  const f = $("#panelB .ct-sint + .hm-f"); if (!f) return;
  f.insertAdjacentHTML("beforeend", `<button class="btn" data-img="1">Compartir como imagen</button>`);
  f.querySelector("[data-img]").addEventListener("click", async e => {
    e.stopPropagation(); const b = e.currentTarget; b.textContent = "Preparando…"; b.disabled = true;
    try {
      const blob = await consultaImagen(), file = new File([blob], "consulta-arcanum.png", {type:"image/png"});
      if (navigator.canShare?.({files:[file]}) && matchMedia("(pointer: coarse)").matches) await navigator.share({files:[file], title:"Mi consulta de tarot · Arcanum"}).catch(() => {});
      else descargar(blob, "consulta-arcanum.png");
    } catch { toast("No se pudo preparar la imagen; comprueba la conexión"); }
    b.textContent = "Compartir como imagen"; b.disabled = false;
  });
};
RENDER.consulta = renderConsulta;

/* ═══════════════ INTEGRACIÓN ═══════════════ */
SECC.push(["viajes", PREF.lang === "en" ? "Travels of the magicians" : "Viajes de los magos"]);
Object.assign(EN, {"Viajes de los magos":"Travels of the magicians", "Reproducir con voz":"Play with voice", "Ver la ruta completa":"See the whole route", "Compartir como imagen":"Share as image"});
DESC.viajes = "Dee, Blavatsky, Crowley, Paracelso y Rosenkreutz, en rutas animadas sobre el mapa";
EN_DESC.viajes = "Dee, Blavatsky, Crowley, Paracelsus and Rosenkreutz, animated on the map";
ICON.viajes = '<path d="M4 19c3-1 3.5-5 6.5-6s4.5 2 7.5-1 2-6 2-6"/><circle cx="4" cy="19" r="1.6"/><circle cx="20" cy="6" r="1.6"/><path d="M14 4l6 2-2 6" opacity=".6"/>';
RENDER.viajes = renderViajes;
(() => { const g = GRUPOS.find(g => g[1].includes("lugares")); if (g) g[1].splice(g[1].indexOf("lugares") + 1, 0, "viajes"); })();
const _insignias7 = insignias;
insignias = function(){ const ins = _insignias7(); ins.push(["Trotamundos", "Sigue tres viajes de los magos", Object.keys(PROG.usos).filter(k => k.startsWith("viaje:")).length >= 3, "✈"]); return ins; };

/* ════════════════ js/movil.js ════════════════ */
/* ARCANUM · interfaz para teléfono: cabecera compacta, barra de pestañas inferior y paneles como hojas deslizables.
   Se carga al final. Todo lo visual está en css/app.css, bajo «interfaz de teléfono». */
"use strict";

const MOVIL = matchMedia("(max-width: 820px)");
// secciones que acompañan al mapa: se abren a media altura para que el mapa siga a la vista
const MEDIA_SECC = new Set(["viajes", "lugares", "visita", "recorridos"]);

const TABS = [
  ["mapa", "Mapa", '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>'],
  ["red", "Red", '<circle cx="5.5" cy="6" r="2.2"/><circle cx="18.5" cy="7.5" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="M7.5 7l9 .4M6.6 8l4.4 8M17.4 9.4L13 16.2"/>'],
  ["crono", "Tiempo", '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9"/>'],
  ["todo", "Índice", '<rect x="4" y="4" width="6.5" height="6.5"/><rect x="13.5" y="4" width="6.5" height="6.5"/><rect x="4" y="13.5" width="6.5" height="6.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5"/>'],
  ["cuaderno", "Cuaderno", '<path d="M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6z"/><path d="M6 3v18M9 8h6M9 12h6"/>']
];

function tabActiva(){
  const ix = $("#idx"); if (ix && !ix.hidden) return "todo";
  if (S.panel === "cuaderno") return "cuaderno";
  return S.view;
}
function tabSync(){
  const a = tabActiva();
  document.querySelectorAll("#tabs button").forEach(b => { const on = b.dataset.t === a; b.classList.toggle("on", on); b.setAttribute("aria-current", on ? "page" : "false"); });
}
// cierra todo lo que tapa el mapa: paneles, fichas y salas
function despejar(){
  if (S.panel) closePanel();
  if (!$("#dossier").hidden) $("#dsX").click();
  ["#idx", "#sala", "#arbolV", "#cmpV"].forEach(s => { const el = $(s); if (el && !el.hidden) (s === "#idx" ? closeIdx() : $(s + " .x")?.click()); });
}

(() => {
  // barra de pestañas
  $("#app").insertAdjacentHTML("beforeend", `<nav class="tabs" id="tabs" aria-label="Navegación principal">${TABS.map(([t, n, ic]) => `<button data-t="${t}"><span class="tb-i"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg>${t === "cuaderno" ? '<span class="badge" id="tbBadge" hidden></span>' : ""}</span><span class="tb-n">${n}</span></button>`).join("")}</nav>`);
  $("#tabs").addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return; const t = b.dataset.t;
    document.body.classList.remove("busca");
    if (t === "todo") { if ($("#idx").hidden){ despejar(); openIdx(); } else closeIdx(); }
    else if (t === "cuaderno") { if (S.panel === "cuaderno") closePanel(); else { despejar(); togglePanel("cuaderno", true); } }
    else { despejar(); if (S.view !== t) setView(t); }
    tabSync();
  });

  // buscador plegable en la cabecera
  $(".hud").insertAdjacentHTML("beforeend", `<button class="hb-q" id="hbQ" aria-label="Buscar" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg><svg viewBox="0 0 24 24" aria-hidden="true" class="hb-x"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`);
  const q = $("#gq"), hb = $("#hbQ");
  const busca = on => { document.body.classList.toggle("busca", on); hb.setAttribute("aria-expanded", on); hb.setAttribute("aria-label", on ? "Cerrar la búsqueda" : "Buscar"); if (on) setTimeout(() => q.focus(), 20); else { q.blur(); $("#gres").hidden = true; } };
  hb.addEventListener("click", () => busca(!document.body.classList.contains("busca")));
  q.addEventListener("keydown", e => { if (e.key === "Escape") busca(false); });
  $("#gres").addEventListener("click", () => setTimeout(() => busca(false), 50));

  // el globo del cuaderno también en la pestaña
  const nb = $("#nbBadge"), tb = $("#tbBadge");
  if (nb && tb) new MutationObserver(() => { tb.hidden = nb.hidden; tb.textContent = nb.textContent; }).observe(nb, {attributes:true, childList:true, characterData:true, subtree:true});

  // hojas deslizables: arrastra la cabecera para ampliar, reducir o cerrar
  const hoja = (el, cerrar) => {
    const h = el.querySelector(".ph"); let y0 = null, dy = 0;
    h.insertAdjacentHTML("afterbegin", `<button class="ph-g" aria-label="Ampliar o reducir el panel"></button>`);
    h.querySelector(".ph-g").addEventListener("click", e => { e.stopPropagation(); el.classList.toggle("media"); dirty = true; });
    h.addEventListener("pointerdown", e => { if (!MOVIL.matches || (e.target.closest("button,a,input") && !e.target.closest(".ph-g"))) return; y0 = e.clientY; dy = 0; el.style.transition = "none"; });
    addEventListener("pointermove", e => { if (y0 == null) return; dy = e.clientY - y0; el.style.transform = `translateY(${Math.max(-40, dy)}px)`; });
    addEventListener("pointerup", () => {
      if (y0 == null) return; y0 = null; el.style.transition = ""; el.style.transform = "";
      if (dy > 90) { if (el.classList.contains("media")) cerrar(); else el.classList.add("media"); }
      else if (dy < -50) el.classList.remove("media");
      dirty = true;
    });
  };
  hoja($("#panel"), () => closePanel());
  hoja($("#dossier"), () => $("#dsX").click());

  // mantener la pestaña activa al día
  const _setView = setView; setView = function(v){ _setView(v); tabSync(); };
  const _openIdx = openIdx; openIdx = function(){ _openIdx(); tabSync(); if (MOVIL.matches) setTimeout(() => $("#idxQ")?.blur(), 40); };
  const _closeIdx = closeIdx; closeIdx = function(){ _closeIdx(); tabSync(); };
  const _toggleM = togglePanel; togglePanel = function(p, force){ $("#panel").classList.toggle("media", MEDIA_SECC.has(p)); _toggleM(p, force); tabSync(); };
  const _closeM = closePanel; closePanel = function(){ _closeM(); $("#panel").classList.remove("media"); tabSync(); };
  const _openM = open; open = function(k, id, fly){
    const media = MOVIL.matches && S.view === "mapa" && k === "l";
    $("#dossier").classList.toggle("media", media);
    const r = _openM(k, id, fly);
    // con la ficha a media altura, el lugar debe caer en la franja de mapa que queda a la vista
    if (media && M.fly){ const arriba = $(".hud").getBoundingClientRect().bottom, vy = (arriba + innerHeight * .46) / 2, c = cv.getBoundingClientRect(); M.fly.y1 -= (vy - (c.top + c.bottom) / 2) / (Math.max(W, 600) * M.fly.z1); }
    return r;
  };
  tabSync();
})();

/* ═══════════════ RETROCEDER ═══════════════
   PASOS guarda, en orden, lo que se fue abriendo: secciones, fichas, índice, salas y vista. Retroceder deshace el último
   paso: vuelve a la ficha o sección anterior, donde se dejó la lectura, y si no hay ninguna, cierra. Cerrar con la ✕ borra
   los pasos de esa capa. El historial del navegador lleva la misma cuenta, así que el botón ‹, el «Atrás» del teléfono y
   el del navegador hacen lo mismo. */
const PASOS = [], PASOS_MAX = 40;
let retro = () => {};
function iniAtras(){
  const vis = s => { const e = $(s); return !!e && !e.hidden; };
  const CAPAS = {
    idx: {s:"#idx", cierra:() => closeIdx(), nom:() => "Índice"},
    panel: {s:"#panel", clave:() => S.panel, cierra:() => closePanel(), abre:c => togglePanel(c, true), rueda:"#panelB", nom:() => SECC.find(x => x && x[0] === S.panel)?.[1] || "la sección"},
    sala: {s:"#sala", cierra:() => $("#salaX").click()},
    arbolV: {s:"#arbolV", cierra:() => $("#arbolX").click()},
    cmpV: {s:"#cmpV", cierra:() => $("#cmpX").click()},
    ds: {s:"#dossier", clave:() => S.sel && S.sel.k + ":" + S.sel.id, cierra:() => $("#dsX").click(), rueda:"#dsB", nom:() => $("#dsB h2")?.textContent.trim() || "la ficha",
      abre:c => { const i = c.indexOf(":"), k = c.slice(0, i), id = c.slice(i + 1), v = NAV.st[NAV.i - 1];
        if (v && v.k === k && String(v.id) === id) navGo(-1); else open(k, id); }}
  };
  const clave = c => vis(CAPAS[c].s) ? (CAPAS[c].clave?.() || "x") : null;
  const ult = {}, pos = {}, nom = {};
  Object.keys(CAPAS).forEach(c => { ult[c] = null; pos[c] = 0; if (CAPAS[c].rueda) $(CAPAS[c].rueda).addEventListener("scroll", e => { pos[c] = e.target.scrollTop; }, {passive:true}); });
  let crudo = 0;   // altura real del panel: se conserva aunque esté oculto
  $("#panelB").addEventListener("scroll", e => { crudo = e.target.scrollTop; }, {passive:true});
  let vista = "mapa", desdeIdx = false, pend = false;

  // ── historial del navegador ──
  const _rs = history.replaceState.bind(history), limpia = () => location.pathname + location.search;
  history.replaceState = (st, t, u) => _rs(st ?? history.state, t, u);   // el resto del código pasa null: conserva la marca
  let n = 0, espera = null, tPop = -1e9;
  const cuenta = () => {
    if (espera) return;   // hay un retroceso en camino: se vuelve a contar cuando llegue
    const k = PASOS.length;
    try {
      if (k > n){ const url = location.href; _rs({capa:n}, "", limpia()); while (n < k){ history.pushState({capa:n + 1}, "", n + 1 === k ? url : limpia()); n++; } }
      else if (k < n){ const d = k - n; n = k; espera = {url:location.href, t:setTimeout(() => { espera = null; cuenta(); }, 600)}; history.go(d); }
    } catch(e){ /* el navegador limita cuántas entradas se crean por segundo: el botón ‹ sigue funcionando */ }
  };
  addEventListener("popstate", () => {
    const d = history.state?.capa || 0; tPop = performance.now();
    if (espera){ clearTimeout(espera.t); _rs(history.state, "", espera.url); espera = null; if (d === n) return cuenta(); }
    if (d > n){ history.go(n - d); return; }
    if (d === n) return;
    n = d;
    while (PASOS.length > d) deshacer(PASOS.length - 1);
    sincro();
  });
  // el cambio de dirección que provoca un retroceso no es un enlace que haya que abrir
  addEventListener("hashchange", e => { if (performance.now() - tPop < 150) e.stopImmediatePropagation(); }, true);

  // ── pasos ──
  const anota = () => { Object.keys(CAPAS).forEach(c => { ult[c] = clave(c); nom[c] = ult[c] && CAPAS[c].nom?.(); }); vista = S.view; };
  const quita = f => { for (let i = PASOS.length - 1; i >= 0; i--) if (f(PASOS[i], i)) PASOS.splice(i, 1); };
  function sincro(){
    pend = false;
    const nuevos = [];
    if (S.view !== vista){
      quita(p => p.c === "vista"); if (S.view !== "mapa") nuevos.push({c:"vista"});
      vista = S.view;
    }
    for (const c of Object.keys(CAPAS)){
      const k = clave(c), a = ult[c];
      if (k === a){ if (k) nom[c] = CAPAS[c].nom?.(); continue; }
      if (!k){ if (c === "idx" && desdeIdx) PASOS.forEach(p => { if (p.c === "idx") p.dorm = true; }); else quita(p => p.c === c); }
      else { nuevos.push({c, antes:a, pos:pos[c], nom:nom[c]}); pos[c] = 0; }
      ult[c] = k; nom[c] = k && CAPAS[c].nom?.();
    }
    PASOS.push(...nuevos); desdeIdx = false;
    // el índice desde el que se eligió algo solo cuenta mientras lo elegido siga abierto
    quita((p, i) => p.dorm && i === PASOS.length - 1);
    while (PASOS.length > PASOS_MAX){ const i = PASOS.findIndex(p => p.antes); PASOS.splice(i < 0 ? 0 : i, 1); }
    botones(); cuenta();
  }
  const luego = () => { if (!pend){ pend = true; queueMicrotask(sincro); } };
  function deshacer(i){
    const [p] = PASOS.splice(i, 1), C = CAPAS[p.c];
    if (p.c === "vista") setView("mapa");
    else if (p.antes){
      C.abre(p.antes);
      const el = $(C.rueda), baja = () => { el.scrollTop = p.pos; pos[p.c] = p.pos; };
      baja(); if (p.pos) setTimeout(() => { if (clave(p.c) === p.antes) baja(); }, 60);
    }
    else if (!p.dorm && vis(C.s)) C.cierra();
    const u = PASOS[PASOS.length - 1];
    if (u?.dorm && i === PASOS.length){ u.dorm = false; openIdx(); }
    anota(); pos[p.c] = p.antes ? p.pos : 0;
  }
  // retrocede un paso; con una capa, el último paso de esa capa
  retro = c => { let i = PASOS.length - 1; if (c) while (i >= 0 && PASOS[i].c !== c) i--; if (i >= 0) deshacer(i); else if (c && vis(CAPAS[c].s)) CAPAS[c].cierra(); sincro(); };

  // ── botones ──
  const IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 5.5 4.5 12l6.5 6.5"/></svg>';
  const pon = (sel, c) => $(sel)?.insertAdjacentHTML("beforebegin", `<button class="x atras" data-atras="${c}" aria-label="Volver">${IC}</button>`);
  $("#dsBack")?.remove();
  pon("#panelT", "panel"); pon("#dsT", "ds"); pon("#sala h2", "sala"); pon("#arbolV h2", "arbolV"); pon("#cmpV h2", "cmpV");
  document.querySelectorAll("[data-atras]").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); retro(b.dataset.atras); }));
  function botones(){
    document.querySelectorAll("[data-atras]").forEach(b => {
      const c = b.dataset.atras; let i = PASOS.length - 1; while (i >= 0 && PASOS[i].c !== c) i--;
      const p = PASOS[i], t = p?.antes ? "Volver a " + (p.nom || "lo anterior") : PASOS[i - 1]?.dorm ? "Volver al índice" : "Volver";
      b.title = t; b.setAttribute("aria-label", t);
    });
    const f = $("#dsFwd"); if (f) f.disabled = NAV.i >= NAV.st.length - 1;
  }

  // ── vigilar los cambios ──
  const _o = open; open = function(...a){ const r = _o(...a); luego(); return r; };
  const _t = togglePanel; togglePanel = function(...a){
    const antes = clave("panel"), b = $("#panelB"), r = _t(...a);
    if (clave("panel") !== antes && b.scrollTop === Math.min(crudo, b.scrollHeight - b.clientHeight)) b.scrollTop = 0;   // una sección nueva empieza desde arriba
    luego(); return r;
  };
  const _v = setView; setView = function(...a){ const r = _v(...a); luego(); return r; };
  const _g = idxGo; idxGo = function(b){ if (b) desdeIdx = true; return _g(b); };
  const obs = new MutationObserver(luego);
  Object.values(CAPAS).forEach(({s}) => { const e = $(s); if (e) obs.observe(e, {attributes:true, attributeFilter:["hidden"]}); });
  sincro();
}

/* ═══════════════ COMPARTIR LA APP ═══════════════ */
function iniCompartir(){
  const IC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.5M7.5 7.5 12 3l4.5 4.5M5 12v8h14v-8"/></svg>';
  $("#idxX").insertAdjacentHTML("beforebegin", `<button class="x ix-comp" id="idxComp" aria-label="Compartir Arcanum" title="Compartir Arcanum">${IC}</button>`);
  $("#idxComp").addEventListener("click", () => compartir(baseURL(), "Arcanum · Atlas de lo oculto"));
}
// el índice y las salas se crean al arrancar: se espera a que existan
const _initIdxM = initIdx;
initIdx = function(){ _initIdxM(); iniCompartir(); setTimeout(iniAtras); };

/* ════════════════ js/accesos.js ════════════════ */
/* ARCANUM · contadores de la cabecera como accesos y lectura en voz alta de las secciones del panel izquierdo.
   Se carga después de movil.js. */
"use strict";

/* ═══════════════ CONTADORES QUE LLEVAN A SU CONTENIDO ═══════════════ */
// figuras, lugares y teorías abren su sección; los vínculos, la red; los símbolos, su sala
const MET_IR = {mFig:["p", "figuras", "Ver las figuras"], mLug:["p", "lugares", "Ver los lugares"], mVin:["v", "red", "Ver la red de vínculos"], mSim:["p", "simbolos", "Abrir la sala de símbolos"], mTeo:["p", "teorias", "Ver las teorías"]};
(() => {
  document.querySelectorAll(".mets .met").forEach(m => {
    const id = m.querySelector("b")?.id, ir = MET_IR[id]; if (!ir) return;
    const b = document.createElement("button");
    b.className = "met"; b.dataset.met = id; b.title = ir[2]; b.innerHTML = m.innerHTML;
    b.setAttribute("aria-label", ir[2]);
    m.replaceWith(b);
  });
  $(".mets").addEventListener("click", e => {
    const b = e.target.closest("[data-met]"); if (!b) return;
    const [k, dest] = MET_IR[b.dataset.met];
    if (k === "v"){ if (S.panel) closePanel(); if (S.view !== dest) setView(dest); return; }
    togglePanel(dest, true);
  });
})();

/* ═══════════════ ESCUCHAR LA SECCIÓN DEL PANEL IZQUIERDO ═══════════════ */
// lee en orden los bloques de texto visibles de la sección abierta, con el mismo lector que las fichas
const VOZ_BLOQUES = "h2,h3,h4,p,li,blockquote,dt,dd,figcaption,.item,.lb";
const VOZ_FUERA = "input,select,textarea,svg,canvas,.chips,[aria-hidden='true'],.vz-skip";
function vozPanel(){
  const B = $("#panelB"), out = [], add = (el, t) => vozSplit(t).forEach(x => out.push({t:x, el}));
  const visto = new Set();
  B.querySelectorAll(VOZ_BLOQUES).forEach(el => {
    if (el.closest(VOZ_FUERA) || !el.getClientRects().length) return;
    // un bloque dentro de otro ya leído no se repite
    for (let p = el.parentElement; p && p !== B; p = p.parentElement) if (visto.has(p)) return;
    if (el.matches("button:not(.item)") || (el.closest("button") && !el.closest(".item"))) return;
    const t = vozTxt(el, "svg,.badge,.k,input,button:not(.item)").replace(/\s+/g, " ").trim();
    if (t.length < 2) return;
    visto.add(el); add(el, t);
  });
  return out;
}
const _vozBuildP = vozBuild;
vozBuild = function(src){ return src === "panel" ? vozPanel() : _vozBuildP(src); };

(() => {
  if (!canVoz) return;
  $("#panelX").insertAdjacentHTML("beforebegin", `<button class="x shr vz" data-voz="panel" id="panelVoz" aria-label="Escuchar esta sección" title="Escuchar esta sección">${IC_VOZ}</button>`);
  $("#panelVoz").onclick = () => vozRead("panel", ($("#panelB h2")?.textContent || cap($("#panelT").textContent.replace(/^[¿¡]/, ""))).trim());
  // al cambiar de sección o cerrar el panel, la lectura de la anterior se detiene
  const _toggleV = togglePanel;
  togglePanel = function(p, force){ const antes = S.panel; _toggleV(p, force); if (VOZ.src === "panel" && S.panel !== antes) vozStop(); };
  const _closeV = closePanel;
  closePanel = function(){ if (VOZ.src === "panel") vozStop(); _closeV(); };
})();

/* ════════════════ js/mexico.js ════════════════ */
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
EN["Don Juan y Pachita"] = "Don Juan and Pachita"; EN_DESC.mexico = "Castaneda's teachings, the healer Pachita, and what is actually known";
SECC.push(["mexico", PREF.lang === "en" ? EN["Don Juan y Pachita"] : "Don Juan y Pachita"]);
DESC.mexico = PREF.lang === "en" ? EN_DESC.mexico : "Las enseñanzas de los libros de Castaneda, la curandera Pachita y lo que se sabe de ambos";
ICON.mexico = '<path d="M10 21V7c0-4.5 4-4.5 4 0v14M10 15H8c-2.500 0-3.500-1.500-3.500-4V9M14 13h2c2.500 0 3.500-1.500 3.500-4V7M6 21h12"/>';
RENDER.mexico = renderMexico;
(() => { const g = GRUPOS.find(g => g[1].includes("teorias")); if (g) g[1].splice(g[1].indexOf("teorias") + 1, 0, "mexico"); })();
ANCHO.add("mexico");

/* ════════════════ js/predictiva.js ════════════════ */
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
    <p class="fnote">Los puntos son ejemplos para aprender, no medidas de casos reales. El juego del juramento es una lectura de Arcanum sobre las sociedades secretas, no una tesis histórica.</p>`;
}
const pvClase = ([n, t, id, r, go, gn]) => `<li><span class="prd-i">${n}</span><div><a href="${PV_YT + id}" target="_blank" rel="noopener">${esc(t)} ↗</a><p>${esc(r)}</p>${go ? `<button class="cl" data-go="${go}">${esc(gn)}</button>` : ""}</div></li>`;
const pvSerie = S => S.map(([t, l]) => `<h3>${esc(t)}</h3><ol class="prd-l">${l.map(pvClase).join("")}</ol>`).join("");
function renderPredictiva(){
  const t = {
    quien:() => `<p class="hm-lead"><b>Jiang Xueqin</b> es un educador chino-canadiense nacido en 1976. En su canal, Predictive History, se pregunta si la historia tiene patrones que permitan anticipar el futuro. La idea viene de la «psicohistoria» que Isaac Asimov inventó para sus novelas de la Fundación.</p>
      <p>Estudió literatura inglesa en Yale y trabajó como periodista y en la reforma escolar china. Desde 2022 enseña historia y filosofía en un colegio secundario de Pekín. Se presenta como «profesor Jiang», pero no es profesor universitario.</p>
      <h3>Por qué está en este atlas</h3>
      <p>Porque habla de lo mismo que Arcanum: cábala, gnosis, masonería, profecía y sociedades secretas. Es un caso actual de cómo esas tradiciones se convierten en un relato que explica el mundo. Aquí se cuenta lo que él sostiene y, aparte, lo que dice la investigación.</p>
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
    <p class="fnote">Los resúmenes de las clases parten de <a href="https://jianglens.com/episodes/" target="_blank" rel="noopener">Jiang Lens ↗</a>, un proyecto independiente, y no sustituyen a los videos. Arcanum no tiene relación con el canal.</p></div>`;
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
EN["Historia predictiva"] = "Predictive history"; EN_DESC.predictiva = "Jiang Xueqin's channel, a playable game theory lab, and what research says";
SECC.push(["predictiva", PREF.lang === "en" ? EN["Historia predictiva"] : "Historia predictiva"]);
DESC.predictiva = PREF.lang === "en" ? EN_DESC.predictiva : "El canal de Jiang Xueqin, un laboratorio de teoría de juegos y lo que dice la investigación";
ICON.predictiva = '<path d="M4 4h16v16H4zM9.3 4v16M14.7 4v16M4 9.3h16M4 14.7h16"/>';
RENDER.predictiva = renderPredictiva;
(() => { const g = GRUPOS.find(g => g[1].includes("teorias")); if (g) g[1].splice(g[1].indexOf("teorias") + 1, 0, "predictiva"); })();
ANCHO.add("predictiva");

/* ════════════════ js/respaldo.js ════════════════ */
/* ARCANUM · copia de seguridad: guarda en un archivo todo lo personal y lo restaura en este u otro dispositivo.
   Se carga después de accesos.js. Los datos no salen del navegador: la copia es un archivo que descarga la persona. */
"use strict";

/* ═══════════════ QUÉ ENTRA EN LA COPIA ═══════════════ */
// Cada clave tiene una función que reconstruye el dato con la forma esperada: lo que no encaja se descarta,
// de modo que un archivo dañado o manipulado no puede romper la app. Las claves del dispositivo
// (voces descargadas, instalación, motor de IA) no se copian.
const RP_CLAVE = /^(?!__proto__$|constructor$|prototype$)[^<>"'`&]{1,160}$/;
const rpT = (v, n = 20000) => typeof v === "string" ? v.slice(0, n) : "";
const rpN = v => typeof v === "number" && isFinite(v) ? v : 0;
const rpO = v => v && typeof v === "object" && !Array.isArray(v) ? v : {};
const rpA = (v, f) => Array.isArray(v) ? v.map(f).filter(Boolean) : [];
const rpId = v => typeof v === "string" && RP_CLAVE.test(v) ? v : "";
const rpWeb = u => /^https?:\/\//i.test(u || "") ? rpT(u, 2000) : "";
const rpMapa = (v, f) => Object.fromEntries(Object.entries(rpO(v)).filter(([k]) => RP_CLAVE.test(k)).map(([k, x]) => [k, f(x)]));
const rpFecha = v => /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : "";
const rpHora = v => /^\d{2}:\d{2}$/.test(v) ? v : "12:00";
function rpCiudad(c){
  if (!c || typeof c !== "object" || typeof c.lat !== "number" || typeof c.lon !== "number" || Math.abs(c.lat) > 90 || Math.abs(c.lon) > 180) return null;
  try { new Intl.DateTimeFormat("es", {timeZone:c.tz}); } catch { return null; }
  return {n:rpT(c.n, 80), lat:c.lat, lon:c.lon, tz:rpT(c.tz, 60)};
}
function rpNota(n){
  n = rpO(n); if (!KN[n.k] || typeof n.id !== "string" || !n.id) return null;
  const o = {k:n.k, id:rpT(n.id, 2000), t:rpT(n.t, 500), note:rpT(n.note), ts:rpN(n.ts)};
  if (n.k === "w"){ o.u = rpWeb(n.u); if (!o.u) return null; }
  else if (IDX[n.k] && n.k !== "z" && !IDX[n.k][n.id]) return null;
  return o;
}
const RP = {
  "arcanum.nb": v => rpA(v, rpNota),
  "arcanum.diario": v => rpA(v, e => { e = rpO(e); const cards = rpA(e.cards, c => cardOf(c?.id) ? {id:c.id, pos:rpT(c.pos, 80), inv:!!c.inv} : null); return cards.length ? {ts:rpN(e.ts), t:rpT(e.t, 60), cards, note:rpT(e.note)} : null; }),
  "arcanum.carta": v => ({f:rpFecha(rpO(v).f), h:rpHora(rpO(v).h), c:rpCiudad(rpO(v).c), hu:rpO(v).hu !== false}),
  "arcanum.sin": v => { v = rpO(v); return {na:rpT(v.na, 30), n:rpT(v.n, 30), f:rpFecha(v.f), h:rpHora(v.h), c:rpCiudad(v.c), hu:v.hu !== false}; },
  "arcanum.city": rpCiudad,
  "arcanum.prog": v => { v = rpO(v); return {ok:rpN(v.ok), rondas:rpN(v.rondas), perf:rpN(v.perf), dias:rpA(v.dias, d => typeof d === "number" ? d : rpId(d)), usos:rpMapa(v.usos, rpN), vistos:rpA(v.vistos, rpId)}; },
  "arcanum.mem": v => rpMapa(v, s => ({b:rpN(rpO(s).b), due:rpN(rpO(s).due), n:rpN(rpO(s).n)})),
  "arcanum.itin": v => rpMapa(v, x => typeof x === "number" ? rpN(x) : !!x),
  "arcanum.chat": v => rpA(v, m => { m = rpO(m); if (m.r !== "user" && m.r !== "assistant") return null;
    const o = {r:m.r, t:rpT(m.t)}; if (m.th) o.th = rpT(m.th); if (m.err) o.err = true; if (m.mot) o.mot = rpT(m.mot, 120);
    if (m.refs) o.refs = rpA(m.refs, rpId); if (m.src) o.src = rpA(m.src, s => rpWeb(s?.u) && {u:rpWeb(s.u), t:rpT(s.t, 300)}); return o; }).slice(-40),
  "arcanum.rec": v => rpA(v, r => { r = rpO(r); return KN[r.k] && rpId(r.id) ? {k:r.k, id:r.id, t:rpT(r.t, 200), c:KN[r.k]} : null; }).slice(0, 8),
  "arcanum.pref": v => { v = rpO(v); return {tema:v.tema === "perg" ? "perg" : "noche", letra:[.92, 1, 1.12, 1.25].includes(v.letra) ? v.letra : 1, mov:["on", "off"].includes(v.mov) ? v.mov : "auto", pv:v.pv !== false, lang:v.lang === "en" ? "en" : "es"}; }
};
// claves que se guardan como texto simple
const RP_TXT = {"arcanum.nombre":v => rpT(v, 80), "arcanum.qbest":v => /^\d{1,3}$/.test(v) ? v : null, "arcanum.gl":v => /^[01]$/.test(v) ? v : null, "arcanum.cartasIl":v => /^[01]$/.test(v) ? v : null};
const RP_TODAS = [...Object.keys(RP), ...Object.keys(RP_TXT)];
const RP_PREVIA = "arcanum.previa", RP_FECHA = "arcanum.copia";

function rpLeer(){
  const d = {};
  for (const k of RP_TODAS){
    const s = localStorage.getItem(k); if (s == null) continue;
    if (RP_TXT[k]) d[k] = s; else try { d[k] = JSON.parse(s); } catch { /* dato ilegible: no se copia */ }
  }
  return d;
}
function rpValidar(txt){
  let j; try { j = JSON.parse(txt); } catch { throw new Error("El archivo no se puede leer. Elige una copia guardada desde Arcanum (termina en .json)."); }
  if (rpO(j).app !== "arcanum" || !rpO(j.datos)) throw new Error("Este archivo no es una copia de Arcanum.");
  if (!(j.v >= 1)) throw new Error("La copia no indica su versión y no se puede restaurar.");
  if (j.v > 1) throw new Error("La copia se hizo con una versión más nueva de Arcanum. Recarga la app para actualizarla e inténtalo de nuevo.");
  const d = {};
  for (const k of RP_TODAS){
    if (!Object.hasOwn(rpO(j.datos), k)) continue;
    const v = (RP[k] || RP_TXT[k])(j.datos[k]); if (v != null) d[k] = v;
  }
  if (!Object.keys(d).length) throw new Error("La copia está vacía.");
  return {fecha:rpT(j.fecha, 40), d};
}
// sustituye todo lo personal; si algo falla (por ejemplo, falta espacio) deja las cosas como estaban
function rpAplicar(d){
  const antes = Object.fromEntries(RP_TODAS.map(k => [k, localStorage.getItem(k)]));
  const poner = m => RP_TODAS.forEach(k => { if (m[k] == null) localStorage.removeItem(k); });
  try {
    poner(d);
    for (const k of RP_TODAS) if (d[k] != null) localStorage.setItem(k, RP_TXT[k] ? d[k] : JSON.stringify(d[k]));
  } catch (e){
    RP_TODAS.forEach(k => localStorage.removeItem(k));
    for (const k of RP_TODAS) if (antes[k] != null) localStorage.setItem(k, antes[k]);
    throw new Error("No hay espacio suficiente en este navegador. No se ha cambiado nada.");
  }
}
function rpResumen(d){
  const p = rpO(d["arcanum.prog"]), n = (k, s, pl) => { const c = Array.isArray(d[k]) ? d[k].length : Object.keys(rpO(d[k])).length; return `${c} ${c === 1 ? s : pl}`; };
  return [["Cuaderno", n("arcanum.nb", "ficha", "fichas")], ["Diario de tiradas", n("arcanum.diario", "tirada", "tiradas")],
    ["Carta natal", rpO(d["arcanum.carta"]).f ? "guardada" : "sin guardar"], ["Sinastría", rpO(d["arcanum.sin"]).f ? "guardada" : "sin guardar"],
    ["Progreso", `${rpN(p.ok)} aciertos · ${rpA(p.vistos, x => x).length} fichas vistas`],
    ["Tarjetas de memoria", n("arcanum.mem", "estudiada", "estudiadas")], ["Itinerarios", n("arcanum.itin", "paso", "pasos")],
    ["Conversación con la IA", n("arcanum.chat", "mensaje", "mensajes")]];
}

/* ═══════════════ PANEL ═══════════════ */
let RP_PEND = null, RP_ERR = "";
const rpDia = v => { const t = new Date(v); return isNaN(t) ? "fecha desconocida" : t.toLocaleString(PREF.lang === "en" ? "en" : "es", {dateStyle:"long", timeStyle:"short"}); };
function rpGuardar(){
  const ahora = new Date(), blob = new Blob([JSON.stringify({app:"arcanum", v:1, fecha:ahora.toISOString(), datos:rpLeer()}, null, 1)], {type:"application/json"});
  descargar(blob, `arcanum-copia-${diaLocal(ahora)}.json`);
  localStorage.setItem(RP_FECHA, ahora.toISOString()); toast("Copia guardada en tus descargas"); renderRespaldo();
}
const diaLocal = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function rpRecargar(msg){ sessionStorage.setItem("arcanum.aviso", msg); history.replaceState(null, "", "#ver=respaldo"); location.reload(); }
function renderRespaldo(){
  const hoy = rpResumen(rpLeer()), ult = localStorage.getItem(RP_FECHA), P = RP_PEND, sus = P && rpResumen(P.d);
  const B = $("#panelB");
  B.innerHTML = `<p class="hint">Tu cuaderno, tu diario y tu progreso viven solo en este navegador: si borras sus datos o cambias de teléfono, se pierden. Guarda una copia en un archivo y restáurala cuando la necesites.</p>
    ${RP_ERR ? `<p class="rp-err" role="alert">${esc(RP_ERR)}</p>` : ""}
    ${P ? `<div class="rp-p"><span class="lb">Copia elegida</span><b>${esc(rpDia(P.fecha))}</b>
        <table class="rp-t"><thead><tr><th scope="col"></th><th scope="col">Ahora</th><th scope="col">En la copia</th></tr></thead><tbody>${hoy.map(([n, v], i) => `<tr><th scope="row">${n}</th><td>${esc(v)}</td><td class="${v !== sus[i][1] ? "dif" : ""}">${esc(sus[i][1])}</td></tr>`).join("")}</tbody></table>
        <p>Restaurar sustituye lo que tienes ahora por lo que hay en la copia. Podrás deshacerlo.</p>
        <div class="rp-a"><button class="btn pri" id="rpSi">Restaurar esta copia</button><button class="btn" id="rpNo">Cancelar</button></div></div>`
    : `<div class="grp"><span>Lo que hay en este navegador</span></div>
      <table class="rp-t pad"><tbody>${hoy.map(([n, v]) => `<tr><th scope="row">${n}</th><td>${esc(v)}</td></tr>`).join("")}</tbody></table>
      <div class="rp-a pad"><button class="btn pri" id="rpG">Guardar copia</button><button class="btn" id="rpE">Restaurar una copia</button></div>
      <p class="hint">${ult ? `Última copia: ${esc(rpDia(ult))}.` : "Todavía no has guardado ninguna copia."}</p>
      ${localStorage.getItem(RP_PREVIA) ? `<div class="rp-p"><p>Has restaurado una copia. Si no era la que querías, puedes volver a lo que tenías antes.</p><div class="rp-a"><button class="btn" id="rpU">Deshacer la restauración</button></div></div>` : ""}
      <p class="hint">El archivo no va cifrado e incluye tus notas y, si las guardaste, fechas de nacimiento: guárdalo en un lugar privado. No incluye las voces descargadas ni la configuración de la IA.</p>`}
    <input type="file" id="rpF" accept=".json,application/json" hidden aria-label="Archivo de la copia">`;
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  B.onclick = B.oninput = null;
  on("#rpG", rpGuardar);
  on("#rpE", () => $("#rpF").click());
  $("#rpF").onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    RP_PEND = null; RP_ERR = "";
    try { if (f.size > 12e6) throw new Error("El archivo es demasiado grande para ser una copia de Arcanum."); RP_PEND = rpValidar(await f.text()); }
    catch (err){ RP_ERR = err.message; }
    if (S.panel === "respaldo"){ renderRespaldo(); $("#panelB").scrollTop = 0; }
  };
  on("#rpNo", () => { RP_PEND = null; renderRespaldo(); });
  on("#rpSi", () => {
    try {
      const previa = JSON.stringify(rpLeer());
      rpAplicar(P.d);
      try { localStorage.setItem(RP_PREVIA, previa); }
      catch { rpAplicar(JSON.parse(previa)); throw new Error("No hay espacio suficiente para poder deshacer el cambio. No se ha cambiado nada."); }
      rpRecargar("Copia restaurada");
    } catch (err){ RP_PEND = null; RP_ERR = err.message; renderRespaldo(); }
  });
  on("#rpU", () => {
    if (!confirm("¿Volver a lo que tenías antes de restaurar? Se perderá lo que hayas guardado desde entonces.")) return;
    try { rpAplicar(JSON.parse(localStorage.getItem(RP_PREVIA))); localStorage.removeItem(RP_PREVIA); rpRecargar("Se ha deshecho la restauración"); }
    catch (err){ RP_ERR = err.message; renderRespaldo(); }
  });
}

/* ═══════════════ INTEGRACIÓN ═══════════════ */
Object.assign(EN, {"Copia de seguridad":"Backup", "Guardar copia":"Save a backup", "Restaurar una copia":"Restore a backup", "Restaurar esta copia":"Restore this backup", "Cancelar":"Cancel", "Deshacer la restauración":"Undo the restore", "Lo que hay en este navegador":"What is in this browser"});
EN_DESC.respaldo = "Save your notebook, diary and progress to a file, and restore them";
SECC.push(["respaldo", PREF.lang === "en" ? EN["Copia de seguridad"] : "Copia de seguridad"]);
DESC.respaldo = PREF.lang === "en" ? EN_DESC.respaldo : "Guarda tu cuaderno, diario y progreso en un archivo, y restáuralos";
ICON.respaldo = '<path d="M4 4h13l3 3v13H4z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>';
RENDER.respaldo = renderRespaldo;
(() => { const g = GRUPOS.find(g => g[1].includes("cuaderno")); if (g) g[1].splice(g[1].indexOf("cuaderno") + 1, 0, "respaldo"); })();
// «Por dónde empezar» (renderEmpezar, en extra.js)
EN["Por dónde empezar"] = "Where to start"; EN_DESC.empezar = "Three ways in: research, learn or consult";
SECC.push(["empezar", PREF.lang === "en" ? EN["Por dónde empezar"] : "Por dónde empezar"]);
DESC.empezar = PREF.lang === "en" ? EN_DESC.empezar : "Tres puertas de entrada: investigar, aprender o consultar";
ICON.empezar = '<path d="M5 21V4.5L14 2v20z"/><path d="M14 4.5h5V21h-5M3 21h18M11 11.5v1.5"/>';
RENDER.empezar = renderEmpezar;
GRUPOS[0][1].unshift("empezar");
// acceso desde el cuaderno, el diario y los ajustes
const rpAcceso = f => function(){
  f();
  if ($("#panelB [data-rp]")) return;
  const b = document.createElement("div"); b.className = "chips";
  b.innerHTML = `<button data-rp="1">${PREF.lang === "en" ? EN["Copia de seguridad"] : "Copia de seguridad"}</button>`;
  b.firstChild.onclick = e => { e.stopPropagation(); togglePanel("respaldo", true); };
  $("#panelB").append(b);
};
(() => {
  const nb = renderNb, di = renderDiario, aj = renderAjustes;
  renderNb = rpAcceso(nb); renderDiario = rpAcceso(di); renderAjustes = rpAcceso(aj);
  // RENDER llama a unas por su nombre y guarda otras ya ampliadas: rpAcceso no repite el botón
  for (const id of ["cuaderno", "diario", "ajustes"]) RENDER[id] = rpAcceso(RENDER[id]);
})();
// aviso tras recargar
(() => { const m = sessionStorage.getItem("arcanum.aviso"); if (m){ sessionStorage.removeItem("arcanum.aviso"); setTimeout(() => toast(m), 900); } })();

/* ════════════════ js/volvela.js ════════════════ */
/* ARCANUM · la volvela: el índice como disco giratorio, a la manera del Astronomicum Caesareum (Apiano, 1540).
   Cada sector es un grupo de secciones; el que queda frente al índice de bermellón muestra las suyas. */
"use strict";
const VLV = {i:0, a:0, svg:null};
// un pigmento por grupo: [fondo, tinta del rótulo]
const VLV_PIG = [["#f0b93b", "#141f55"], ["#4fae96", "#0b1a3e"], ["#c93c27", "#fff8ee"], ["#f2f1e6", "#141f55"], ["#7a4a9c", "#fff8ee"], ["#8fb65a", "#0b1a3e"], ["#e58a4e", "#141f55"], ["#7fb4e0", "#0b1a3e"]];
const vlvIds = g => g[1].filter(id => RENDER[id] || SALAS.includes(id));

function vlvSVG(){
  const n = GRUPOS.length, paso = 360 / n, C = 200, pt = (r, g) => { const a = g * Math.PI / 180; return [(C + r * Math.cos(a)).toFixed(2), (C + r * Math.sin(a)).toFixed(2)]; };
  const sector = (r0, r1, a, b) => { const [x0, y0] = pt(r1, a), [x1, y1] = pt(r1, b), [x2, y2] = pt(r0, b), [x3, y3] = pt(r0, a); return `M${x0} ${y0}A${r1} ${r1} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 0 0 ${x3} ${y3}Z`; };
  // limbo fijo, graduado cada 5 grados
  let limbo = "";
  for (let g = 0; g < 360; g += 5){ const [x0, y0] = pt(199, g), [x1, y1] = pt(g % 15 ? 194 : 189, g); limbo += `M${x0} ${y0}L${x1} ${y1}`; }
  const disco = GRUPOS.map((g, i) => {
    const m = i * paso, [f, t] = VLV_PIG[i % VLV_PIG.length], ids = vlvIds(g);
    // un punto por sección, en el borde interior
    const pts = ids.map((_, j) => { const [x, y] = pt(62, m + (j - (ids.length - 1) / 2) * Math.min(5, 38 / ids.length)); return `<circle cx="${x}" cy="${y}" r="${ids.length > 11 ? 1 : 1.7}"/>`; }).join("");
    const pal = g[0].split(" "), corte = g[0].length > 13 ? Math.ceil(pal.length / 2) : pal.length, lin = [pal.slice(0, corte).join(" "), pal.slice(corte).join(" ")].filter(Boolean);
    return `<g class="vlv-s" data-vi="${i}" style="color:${t}"><path d="${sector(54, 186, m - paso / 2, m + paso / 2)}" fill="${f}"/><g fill="currentColor">${pts}</g>
      <text transform="rotate(${m} ${C} ${C})" fill="currentColor">${lin.map((l, j) => `<tspan x="${C + 178}" y="${C + (j - (lin.length - 1) / 2) * 21}">${esc(l)}</tspan>`).join("")}</text></g>`;
  }).join("");
  return `<svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="199.5" class="vlv-l"/><path d="${limbo}" class="vlv-g"/>
    <g class="vlv-d">${disco}<circle cx="200" cy="200" r="186" class="vlv-r"/><circle cx="200" cy="200" r="54" class="vlv-r"/></g>
    <circle cx="200" cy="200" r="54" class="vlv-c"/><g class="vlv-sol">${Array.from({length:16}, (_, i) => { const a = i * 22.5, [x, y] = pt(i % 2 ? 34 : 45, a), [x1, y1] = pt(22, a - 7), [x2, y2] = pt(22, a + 7); return `<path d="M${x1} ${y1}L${x} ${y}L${x2} ${y2}Z"/>`; }).join("")}<circle cx="200" cy="200" r="19"/></g></svg>
    <i class="vlv-p" aria-hidden="true"></i>`;
}
function vlvGira(a, vivo){ VLV.a = a; const d = VLV.svg?.querySelector(".vlv-d"); if (d){ d.style.transition = vivo ? "none" : ""; d.style.transform = `rotate(${a}deg)`; } }
function vlvElige(i, foco){
  const n = GRUPOS.length, paso = 360 / n; i = ((i % n) + n) % n; VLV.i = i;
  const meta = -i * paso; vlvGira(VLV.a + ((((meta - VLV.a) % 360) + 540) % 360 - 180));   // por el camino más corto
  sessionStorage.setItem("arcanum.vlv", i);
  document.querySelectorAll("#vlvT button").forEach((b, j) => { const on = j === i; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; if (on && foco) b.focus(); });
  document.querySelectorAll("#idxB [data-vg]").forEach(g => { g.hidden = +g.dataset.vg !== i; });
}
const _initIdxV = initIdx;
initIdx = function(){
  _initIdxV();
  VLV.i = Math.min(+sessionStorage.getItem("arcanum.vlv") || 0, GRUPOS.length - 1);
  $("#idxB").insertAdjacentHTML("beforebegin", `<div class="vlv" id="vlv">${vlvSVG()}</div><div class="sr-vlv" id="vlvT" role="tablist" aria-label="Grupos de secciones">${GRUPOS.map((g, i) => `<button role="tab" data-vi="${i}" style="--p:${VLV_PIG[i % 8][0]}">${esc(g[0])}</button>`).join("")}</div>`);
  const v = VLV.svg = $("#vlv"), t = $("#vlvT");
  t.addEventListener("click", e => { const b = e.target.closest("button"); if (b) vlvElige(+b.dataset.vi); });
  t.addEventListener("keydown", e => { const d = {ArrowRight:1, ArrowDown:1, ArrowLeft:-1, ArrowUp:-1}[e.key]; if (d){ e.preventDefault(); e.stopPropagation(); vlvElige(VLV.i + d, true); } });
  // girar con el dedo o el ratón
  const ang = e => { const r = v.querySelector("svg").getBoundingClientRect(); return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
  let g0 = null, a0 = 0, mov = 0;
  v.addEventListener("pointerdown", e => { g0 = ang(e); a0 = VLV.a; mov = 0; v.setPointerCapture(e.pointerId); });
  v.addEventListener("pointermove", e => { if (g0 == null) return; const d = ((ang(e) - g0) % 360 + 540) % 360 - 180; g0 += d; a0 += d; mov += Math.abs(d); vlvGira(a0, true); });
  const suelta = e => {
    if (g0 == null) return; g0 = null; const paso = 360 / GRUPOS.length;
    if (mov < 3){ const s = document.elementFromPoint(e.clientX, e.clientY)?.closest?.("[data-vi]"); if (s) vlvElige(+s.dataset.vi); else vlvElige(VLV.i); }
    else vlvElige(Math.round(-a0 / paso));
  };
  v.addEventListener("pointerup", suelta); v.addEventListener("pointercancel", suelta);
  v.addEventListener("wheel", e => { e.preventDefault(); if (Math.abs(e.deltaY) < 8 || performance.now() - (VLV.t || 0) < 220) return; VLV.t = performance.now(); vlvElige(VLV.i + Math.sign(e.deltaY)); }, {passive:false});
};
const _renderIdxV = renderIdx;
renderIdx = function(){
  _renderIdxV();
  const q = !!IDXQ.trim(); $("#idx").classList.toggle("busca-ix", q);
  if (q) return;
  const nombres = GRUPOS.map(g => g[0]);
  document.querySelectorAll("#idxB > .ix-g").forEach(g => {
    if (g.classList.contains("ix-top")) return;
    const i = nombres.indexOf(g.querySelector("h3")?.textContent.trim());
    if (i < 0) g.hidden = true; else { g.dataset.vg = i; g.style.setProperty("--p", VLV_PIG[i % 8][0]); }
  });
  vlvElige(VLV.i);
};
