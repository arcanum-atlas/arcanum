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
