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
    <div class="fld cn-f"><div><label class="lb" for="cnC">Lugar</label>${ciudadSel("cnC", c)}</div><div><span class="lb">&nbsp;</span><button class="btn" id="cnGeo">MI UBICACIÓN</button></div></div>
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
  R.innerHTML = `<div class="nat-hero vz-r"><span class="lb">LA TRÍADA</span><h3>☉ ${esc(S1.n)} · ☽ ${esc(L1.n)}${A1 ? ` · ASC ${esc(A1.n)}` : ""}</h3>
      <p>Sol en ${esc(S1.n)}, signo de ${esc(S1.el.toLowerCase())}; Luna en ${esc(L1.n)}${A1 ? `; ascendente en ${esc(A1.n)} y medio cielo en ${esc(signOf(ang.mc).s.n)}` : ""}.${CN.hu ? "" : " Sin hora, la Luna puede haber estado en el signo vecino (se mueve unos 13° al día) y no se calculan ascendente ni casas."}</p></div>
    <div class="zwrap">${cartaSVG(P, ang, asp)}</div>
    <table class="cn-t"><thead><tr><th>Astro</th><th>Posición</th><th>${ang ? "Casa" : ""}</th></tr></thead><tbody>${rows}
      ${ang ? `<tr class="vz-r"><td>Ascendente</td><td>${Math.floor(ang.asc % 30)}° ${zb(ang.asc)}</td><td></td></tr><tr class="vz-r"><td>Medio cielo</td><td>${Math.floor(ang.mc % 30)}° ${zb(ang.mc)}</td><td></td></tr>` : ""}</tbody></table>
    <div class="grp"><span>ASPECTOS PRINCIPALES · ${asp.length}</span></div>
    <div class="pad2">${asp.slice(0, 14).map(a => `<div class="link vz-r"><span class="k" style="background:${a.t[4]}"></span><b>${PG[a.a]} ${PN[a.a]} ${a.t[2]} ${PG[a.b]} ${PN[a.b]}</b><i>${a.t[1].toLowerCase()} · orbe ${a.orb.toFixed(1)}°</i></div>`).join("") || '<p class="hint">Sin aspectos mayores dentro del orbe.</p>'}</div>
    <div class="ds-acts tir-acts"><button class="btn pri vzbtn" data-voz="natal">${IC_VOZ}<span>ESCUCHAR</span></button></div>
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
    <div class="fld cn-f"><div><label class="lb" for="hrC">Lugar</label>${ciudadSel("hrC", c)}</div><div><span class="lb">&nbsp;</span><button class="btn" id="hrGeo">MI UBICACIÓN</button></div></div>
    <div class="hr-now"><span class="hr-g">${PG[cur.p]}</span><div><span class="lb">AHORA · HORA ${cur.noche ? "NOCTURNA" : "DIURNA"} ${(cur.i % 12) + 1}</span><h3>Hora de ${esc(PN[cur.p])}</h3>
      <p>De ${hhmm(cur.a, c.tz)} a ${hhmm(cur.b, c.tz)} · quedan ${left} min. Según la tradición, propicia para ${USOS[cur.p]}.</p>
      <p class="sub2">Día de <button class="cl" data-go="z:p-${DIA_P[H.dow]}">${PG[DIA_P[H.dow]]} ${PN[DIA_P[H.dow]]}</button> · metal: ${esc(P.metal)} · <button class="cl" data-go="z:p-${cur.p}">ficha del planeta</button></p></div></div>
    <dl class="zkv sky-k"><dt>Orto</dt><dd>${hhmm(H.oo.orto, c.tz)}</dd><dt>Ocaso</dt><dd>${hhmm(H.oo.ocaso, c.tz)}</dd><dt>Hora diurna</dt><dd>${Math.round(H.dl / 60000)} min</dd><dt>Hora nocturna</dt><dd>${Math.round(H.nl / 60000)} min</dd></dl>
    <div class="grp"><span>LAS 24 HORAS</span></div>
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
    <div class="grp"><span>ACONTECIMIENTOS DEL MES</span></div><div class="pad2" id="calL">${list || '<p class="hint">Sin acontecimientos.</p>'}</div>
    <div class="ds-acts tir-acts"><button class="btn" data-hoy="1">VOLVER A HOY</button></div>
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
  F.insertAdjacentHTML("beforeend", `<span class="ch-sep"></span><button data-anim="rayo" class="${ARB.mode === "rayo" ? "on" : ""}">${ARB.mode === "rayo" ? "■ DETENER" : "↯ EL RAYO"}</button><button data-anim="serp" class="${ARB.mode === "serp" ? "on" : ""}">${ARB.mode === "serp" ? "■ DETENER" : "∿ LA SERPIENTE"}</button>`);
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
    <div class="nat-hero"><span class="lb">EL JUEZ</span><h3>${esc(g[1])} · ${esc(g[2])}</h3><p>${esc(g[4])}. El juez resume la respuesta; los testigos muestran de dónde viene (derecho) y adónde va (izquierdo). Reconciliador (juez + primera madre): ${esc(GEOK[GS.RC][1])}.</p></div>
    <div class="ds-acts tir-acts"><button class="btn pri" data-gre="1">TRAZAR DE NUEVO</button></div>
    <div class="grp"><span>LAS 16 FIGURAS</span></div>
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
      ${v ? `<div class="grp"><span>CON EL MISMO VALOR · ${eq.length}</span></div><div class="pad2">${eq.map(x => `<div class="link"><b dir="auto">${esc(x.w)}</b><span>${esc(x.n)}</span><i>${x.go ? `<button class="cl" data-go="${x.go}">ficha</button>` : esc(x.d || "")}</i></div>`).join("") || '<p class="hint">Ninguna palabra del atlas suma lo mismo.</p>'}</div>` : ""}
      <div class="grp"><span>EQUIVALENCIAS CLÁSICAS</span></div><div class="pad2">${GEMS.filter(g => g[0] === GEM.sys).map(g => `<button class="link" data-w="${esc(g[1])}"><b dir="auto">${esc(g[1])} = ${gemVal(g[1], g[0])}</b><i>${esc(g[2])}</i></button>`).join("") || '<p class="hint">El sistema latino simple es moderno; sirve para jugar con palabras en español o inglés.</p>'}</div>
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
      <div class="grp"><span>LAS QUE MÁS SALEN</span></div><div class="pad2">${top.map(([id, n]) => { const c = cardOf(id); return c ? `<button class="link" data-go="${IDX.a[id] ? "a" : "n"}:${id}"><b>${esc(c.n)}</b><i>${n} ${n === 1 ? "vez" : "veces"}</i></button>` : ""; }).join("")}</div>
      <div class="grp"><span>REPARTO</span></div><div class="dia-bars">${Object.entries(palos).map(([k, n]) => `<div><span>${pn[k]}</span><i style="width:${tot ? n / tot * 100 : 0}%"></i><b>${n}</b></div>`).join("")}</div>
      <p class="hint">Con pocas tiradas, las repeticiones son puro azar: en 22 cartas, que una salga dos veces en diez tiradas es lo esperable.</p>
      <div class="grp"><span>TUS TIRADAS</span></div>
      ${DIA.map((e, i) => `<div class="nb dia-e"><div class="h"><i>${new Date(e.ts).toLocaleString("es", {dateStyle:"medium", timeStyle:"short"})}</i><b>${esc(TIRADAS[e.t]?.n || e.t)}</b><button class="x" data-del="${i}" aria-label="Borrar la tirada">✕</button></div>
        <div class="dia-c">${e.cards.map(c => { const k = cardOf(c.id); return k ? `<button class="cl" data-go="${IDX.a[c.id] ? "a" : "n"}:${c.id}">${esc(c.pos)}: ${esc(k.n)}${c.inv ? " (inv.)" : ""}</button>` : ""; }).join("")}</div>
        <textarea data-note="${i}" placeholder="¿Qué te sugirió?">${esc(e.note)}</textarea></div>`).join("")}
      <div class="chips"><button id="diaExp">EXPORTAR MARKDOWN</button><button id="diaClr">VACIAR EL DIARIO</button></div>`
    : `<div class="ds-acts tir-acts"><button class="btn pri" data-tir="1">HACER UNA TIRADA</button></div><p class="hint">Aún no hay tiradas guardadas.</p>`}`;
  const B = $("#panelB");
  B.onclick = e => {
    const b = e.target.closest("[data-go],[data-del],[data-tir],#diaExp,#diaClr"); if (!b) return;
    if (b.dataset.go){ const [k, id] = b.dataset.go.split(":"); open(k, id); return; }
    if (b.dataset.tir){ togglePanel("tirada", true); return; }
    if (b.dataset.del){ if (confirm("¿Borrar esta tirada del diario?")){ DIA.splice(+b.dataset.del, 1); diaSave(); renderDiario(); } return; }
    if (b.id === "diaClr"){ if (confirm("¿Vaciar el diario? Se borrarán todas las tiradas y notas.")){ DIA.length = 0; diaSave(); renderDiario(); } return; }
    if (b.id === "diaExp"){
      const md = "# Diario de tiradas · ARCANUM\n\n" + DIA.map(e => `## ${new Date(e.ts).toLocaleString("es")} · ${TIRADAS[e.t]?.n || e.t}\n\n${e.cards.map(c => `- ${c.pos}: ${cardOf(c.id)?.n || c.id}${c.inv ? " (invertida)" : ""}`).join("\n")}\n\n${e.note || ""}\n`).join("\n");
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
      {d:"Rider-Waite-Smith", y:"1909", f:`RWS1909 - ${n} ${RWS_N[i]}.jpeg`}];
  }
  const m = IDX.n[id]; if (!m) return [];
  const vk = `${m.p}-${m.num}`, vn = m.num === 1 ? "01-ace" : m.num === 2 ? "02-deuce" : m.num <= 10 ? String(m.num).padStart(2, "0") : `${m.num}-${["knave", "knight", "queen", "king"][m.num - 11]}`;
  return [
    {d:"Visconti-Sforza", y:"h. 1450", f:VIS_MISS.has(vk) ? null : `Bembo-Visconti-tarot-${VIS_P[m.p]}-${vn}.jpg`, why:"Esta carta del mazo Visconti-Sforza no se ha conservado."},
    {d:"Rider-Waite-Smith", y:"1909", f:`RWS1909 - ${RWS_P[m.p]} ${String(m.num).padStart(2, "0")}.jpeg`}];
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
    <div class="ds-acts tir-acts"><button class="btn pri" data-go="${IDX.a[MZ] ? "a" : "n"}:${MZ}">ABRIR LA FICHA</button></div>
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
  return `<figure class="frag"><span class="lb">FRAGMENTO DEL DÍA</span><blockquote>«${esc(f[0])}»</blockquote><figcaption>${f[3] ? `<button class="cl" data-fgo="${f[3]}">${esc(f[1])}</button>` : esc(f[1])} · ${esc(f[2])}</figcaption>
    <div class="frag-a">${canVoz ? `<button class="btn" data-fvoz="1">${IC_VOZ} ESCUCHAR</button>` : ""}<span>Textos de dominio público en traducción libre.</span></div></figure>`;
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
    <div class="grp"><span>GRANDES LINAJES</span></div><div class="chips">${tops.map(([id, n]) => `<button class="${id === LIN.root ? "on" : ""}" data-root="${id}">${esc(IDX.p[id].n)} · ${n}</button>`).join("")}</div>
    ${asc.length ? `<div class="grp"><span>PROCEDE DE</span></div><div class="lin-asc">${asc.map(a => `<button class="cl" data-root="${a.id}">${esc(IDX.p[a.id].n)}</button>`).join(" → ")} → <b>${esc(IDX.p[LIN.root].n)}</b></div>` : ""}
    <div class="grp"><span>DESCENDENCIA · ${linCount(tree)}</span></div>
    <ul class="lin">${node(tree, 0)}</ul>
    ${tree.ch.length ? "" : '<p class="hint">No hay discípulos registrados en el atlas para esta figura. Prueba «Con influencias».</p>'}
    <div class="ds-acts tir-acts"><button class="btn" data-red="${LIN.root}">VER EN LA RED</button></div>`;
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
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", PREF.tema === "perg" ? "#efe6d2" : "#07060a");
}
function renderAjustes(){
  const ch = (k, opts) => `<div class="chips">${opts.map(([v, n]) => `<button class="${String(PREF[k]) === String(v) ? "on" : ""}" data-pk="${k}" data-pv="${v}">${n}</button>`).join("")}</div>`;
  const c = ciudadActual();
  $("#panelB").innerHTML = `<p class="hint">Preferencias de lectura y de accesibilidad. Se guardan en este navegador.</p>
    <div class="grp"><span>TEMA</span></div>${ch("tema", [["noche", "Noche"], ["perg", "Pergamino (claro)"]])}
    <div class="grp"><span>TAMAÑO DE LETRA DE LOS PANELES</span></div>${ch("letra", [[0.92, "Pequeña"], [1, "Normal"], [1.12, "Grande"], [1.25, "Muy grande"]])}
    <div class="grp"><span>ANIMACIONES</span></div>${ch("mov", [["auto", "Según el sistema"], ["on", "Reducir"], ["off", "Mostrar"]])}
    <div class="grp"><span>AYUDAS</span></div>${ch("pv", [[true, "Vista previa al pasar el ratón"], [false, "Sin vista previa"]])}
    <div class="chips"><button class="${localStorage.getItem("arcanum.gl") !== "0" ? "on" : ""}" id="ajGl">Subrayar términos del glosario</button></div>
    <div class="grp"><span>IDIOMA DE LA INTERFAZ</span></div>${ch("lang", [["es", "Español"], ["en", "English"]])}
    <p class="hint">En inglés se traducen los menús, los botones y los títulos. Las fichas, los textos y la voz de lectura siguen en español.</p>
    <div class="grp"><span>LUGAR PARA LAS HORAS Y EL CALENDARIO</span></div>
    <div class="fld cn-f"><div>${ciudadSel("ajC", c)}</div><div><button class="btn" id="ajGeo">MI UBICACIÓN</button></div></div>
    <div class="grp"><span>TECLADO</span></div>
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
    if (k === "p"){ const p = IDX.p[id]; return {c:"FIGURA", t:p.n, s:p.a + " · " + p.rol, d:s1(p.res), img:THUMB[id]}; }
    if (k === "l"){ const l = IDX.l[id]; return {c:"LUGAR", t:l.n, s:l.pais, d:s1(l.res)}; }
    if (k === "s"){ const s = IDX.s[id]; return {c:"SÍMBOLO", t:s.n, d:s1(s.sig), svg:svgSym(s)}; }
    if (k === "t"){ const t = IDX.t[id]; return {c:"TEORÍA", t:t.n, d:s1(t.tesis)}; }
    if (k === "a"){ const a = IDX.a[id], i = D.tar.indexOf(a); return {c:"ARCANO " + a.r, t:a.n, s:a.atr + " · " + a.letra, d:first(a.sig) + ".", img:cfile(`RWS1909 - ${String(i).padStart(2, "0")} ${RWS_N[i]}.jpeg`, 120)}; }
    if (k === "n"){ const m = IDX.n[id]; return {c:"ARCANO MENOR", t:m.n, s:m.gd, d:s1(m.sig || ""), img:cfile(`RWS1909 - ${RWS_P[m.p]} ${String(m.num).padStart(2, "0")}.jpeg`, 120)}; }
    if (k === "x"){ const x = IDX.x[id]; return {c:"TEXTO", t:x.n, s:x.f + " · " + x.au, d:s1(x.res)}; }
    if (k === "f"){ const f = IDX.f[id]; return {c:"SEFIRÁ", t:f.k + " · " + f.n, s:f.esf, d:s1(f.res)}; }
    if (k === "o"){ const o = IDX.o[id]; return {c:OT[o.t].n.toUpperCase(), t:o.n, s:o.y + " · " + o.au, d:s1(o.res || o.inf)}; }
    if (k === "z"){ const t = id[0], r = id.slice(2);
      if (t === "s"){ const s = D.astro.signos.find(x => x.id === r); return {c:"SIGNO", t:s.g + " " + s.n, s:s.fechas + " · " + s.el, d:s.clave}; }
      if (t === "p"){ const p = D.astro.planetas.find(x => x.id === r); return {c:"PLANETA", t:p.g + " " + p.n, s:p.clave, d:s1(p.desc || "")}; }
      const h = D.astro.casas.find(x => String(x.num) === r); return {c:"CASA", t:"Casa " + roman(h.num) + " · " + h.lat, s:h.tipo, d:s1(h.sig)}; }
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
function glData(el){ const g = D.glo?.[+el.dataset.gl]; return g && {c:"GLOSARIO", t:g.t, d:g.d}; }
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
  const bg = perg ? "#efe6d2" : "#0c0a10", fg = perg ? "#2a2116" : "#e9dfc8", au = perg ? "#7a5a17" : "#d9b25c", dim = perg ? "#5e5140" : "#a99d84";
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
  x.letterSpacing = "8px"; let y = wrap((o.tag || "").toUpperCase(), "500 26px 'IBM Plex Mono', monospace", 820, 36, 320, au, 2); x.letterSpacing = "0px";
  y = wrap(o.title, "600 92px 'Cormorant Garamond', serif", 860, 96, y + 70, fg, 3);
  if (o.sub) y = wrap(o.sub, "italic 500 40px 'Cormorant Garamond', serif", 840, 50, y + 20, dim, 2);
  x.strokeStyle = au; x.globalAlpha = .5; x.beginPath(); x.moveTo(W / 2 - 60, y + 30); x.lineTo(W / 2 + 60, y + 30); x.stroke(); x.globalAlpha = 1;
  if (o.lines) o.lines.forEach((l, i) => { wrap(l[0].toUpperCase(), "500 24px 'IBM Plex Mono', monospace", 820, 30, y + 100 + i * 120, au, 1); wrap(l[1], "600 46px 'Cormorant Garamond', serif", 860, 52, y + 140 + i * 120, fg, 1); });
  else if (o.body) wrap(o.body, "500 38px 'Cormorant Garamond', serif", 820, 54, y + 100, fg, Math.max(3, Math.floor((H - 200 - y - 100) / 54)));
  x.letterSpacing = "10px"; wrap("ARCANUM", "600 34px 'Cormorant Garamond', serif", 800, 40, H - 132, au, 1); x.letterSpacing = "4px";
  wrap("ATLAS DE LO OCULTO", "500 18px 'IBM Plex Mono', monospace", 800, 24, H - 96, dim, 1); x.letterSpacing = "0px";
  const blob = await new Promise(r => c.toBlob(r, "image/png")), name = "arcanum-" + norm(o.title).replace(/[^a-z0-9]+/g, "-").slice(0, 40) + ".png";
  const file = new File([blob], name, {type:"image/png"});
  if (navigator.canShare?.({files:[file]}) && matchMedia("(pointer: coarse)").matches){ try { await navigator.share({files:[file], title:o.title, url:o.url}); return; } catch {} }
  descargar(blob, name);
}
function shareDs(){
  const B = $("#dsB");
  shareCard({tag:B.querySelector(".ds-tag")?.textContent || $("#dsT").textContent, title:B.querySelector("h2")?.textContent || "ARCANUM",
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
  const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Cuaderno ARCANUM</title><style>
    @page{margin:18mm} body{font:11pt/1.55 Georgia,"Times New Roman",serif;color:#222} h1{font-size:24pt;letter-spacing:.2em;margin:0 0 4pt} h1.sub{font-size:16pt;margin-top:24pt;page-break-before:always}
    .d{color:#777;font-size:9pt;margin-bottom:18pt} section{border-top:1px solid #bbb;padding:10pt 0;page-break-inside:avoid} .k{font:8pt monospace;letter-spacing:.2em;color:#8a6d2a;margin:0}
    h2{font-size:15pt;margin:2pt 0 4pt} h3{font:8pt monospace;letter-spacing:.2em;color:#777;margin:8pt 0 2pt} .u{font-size:8.5pt;margin:0;word-break:break-all} .u a{color:#555}
    .n{background:#f4efe4;padding:6pt 8pt;margin-top:6pt;white-space:pre-wrap} ul{margin:2pt 0 0 14pt;padding:0} li{font-size:9.5pt}</style></head><body>
    <h1>ARCANUM</h1><p class="d">Cuaderno de investigación · ${esc(new Date().toLocaleString("es"))} · ${S.nb.length} fichas</p>${items || "<p>El cuaderno está vacío.</p>"}${dia}</body></html>`;
  const f = document.createElement("iframe"); f.style.cssText = "position:fixed;width:0;height:0;border:0;right:0;bottom:0";
  document.body.appendChild(f);
  f.onload = () => { f.contentWindow.focus(); f.contentWindow.print(); setTimeout(() => f.remove(), 60000); };
  f.srcdoc = html;
}

/* ═══════════════ IDIOMA: INGLÉS ═══════════════ */
const EN = {
  "MAPA":"MAP", "RED":"NETWORK", "CRONOLOGÍA":"TIMELINE", "FIGURAS":"FIGURES", "LUGARES":"PLACES", "VÍNCULOS":"LINKS", "SÍMBOLOS":"SYMBOLS", "TEORÍAS":"THEORIES", "ATLAS DE LO OCULTO":"ATLAS OF THE OCCULT",
  "PERSONAS INFLUYENTES":"INFLUENTIAL PEOPLE", "CONEXIONES ENTRE FIGURAS":"CONNECTIONS BETWEEN FIGURES", "COMPARAR FIGURAS":"COMPARE FIGURES", "CORRIENTES Y CREENCIAS":"CURRENTS AND BELIEFS", "ÁRBOL DE LA VIDA":"TREE OF LIFE",
  "TAROT: ARCANOS, MAZOS Y MANUALES":"TAROT: ARCANA, DECKS AND MANUALS", "ASTROLOGÍA":"ASTROLOGY", "EL CIELO DE HOY":"TODAY'S SKY", "BIBLIOTECA DE TEXTOS CLAVE":"LIBRARY OF KEY TEXTS", "CINE, LITERATURA, ARTE Y MÚSICA":"FILM, LITERATURE, ART AND MUSIC",
  "RECORRIDOS GUIADOS":"GUIDED TOURS", "TIRADA DE TAROT":"TAROT SPREAD", "TALLER DE SIGILOS":"SIGIL WORKSHOP", "TUS CORRESPONDENCIAS":"YOUR CORRESPONDENCES", "PON A PRUEBA TU SABER":"TEST YOUR KNOWLEDGE", "TABLA DE CORRESPONDENCIAS":"TABLE OF CORRESPONDENCES",
  "BÚSQUEDA EN LA WEB":"WEB SEARCH", "CUADERNO DE INVESTIGACIÓN":"RESEARCH NOTEBOOK", "BIBLIOGRAFÍA Y FUENTES":"BIBLIOGRAPHY AND SOURCES", "ACERCA DE ARCANUM":"ABOUT ARCANUM", "ÍNDICE DE SECCIONES · CTRL+K":"SECTION INDEX · CTRL+K",
  "CARTA NATAL":"BIRTH CHART", "HORAS PLANETARIAS":"PLANETARY HOURS", "CALENDARIO DEL MES":"MONTHLY CALENDAR", "COMPARAR MAZOS":"COMPARE DECKS", "GEOMANCIA":"GEOMANCY", "CALCULADORA DE GEMATRÍA":"GEMATRIA CALCULATOR", "DIARIO DE TIRADAS":"SPREAD JOURNAL",
  "LINAJES DE MAESTROS Y DISCÍPULOS":"LINEAGES OF MASTERS AND DISCIPLES", "GLOSARIO":"GLOSSARY", "AJUSTES Y ACCESIBILIDAD":"SETTINGS AND ACCESSIBILITY",
  "Índice":"Index", "Vistas":"Views", "Explorar":"Explore", "Saberes":"Knowledge", "Cielo y tiempo":"Sky and time", "Textos y obras":"Texts and works", "Experiencias":"Experiences", "Herramientas":"Tools", "En el atlas":"In the atlas",
  "Abiertas recientemente":"Recently opened", "En tu cuaderno":"In your notebook", "FRAGMENTO DEL DÍA":"QUOTE OF THE DAY", "Textos de dominio público en traducción libre.":"Public-domain texts, freely translated into Spanish.",
  "Todas las secciones del atlas. Escribe para filtrar o para buscar figuras, lugares, cartas y obras. Atajo: Ctrl + K.":"Every section of the atlas. Type to filter, or to search figures, places, cards and works. Shortcut: Ctrl + K.",
  "¿Qué buscas?":"What are you looking for?", "Buscar figura, lugar, símbolo… o en la web":"Search a figure, place, symbol… or the web", "Nada coincide. Pulsa Intro para buscarlo en la web.":"No match. Press Enter to search the web.",
  "El atlas geográfico de lugares y nacimientos":"The geographic atlas of places and births", "El grafo de vínculos entre figuras":"The graph of links between figures", "La historia de lo oculto, siglo a siglo":"The history of the occult, century by century",
  "FICHA":"ENTRY", "ESCUCHAR":"LISTEN", "GUARDAR EN CUADERNO":"SAVE TO NOTEBOOK", "✓ EN EL CUADERNO":"✓ IN NOTEBOOK", "BUSCAR EN LA WEB":"SEARCH THE WEB", "VER EN EL ÁRBOL":"SHOW ON THE TREE", "ABRIR LA FICHA":"OPEN ENTRY", "IMAGEN":"IMAGE", "LINAJE":"LINEAGE",
  "SIGNIFICADO":"MEANING", "INVERTIDA":"REVERSED", "ICONOGRAFÍA":"ICONOGRAPHY", "HISTORIA E INTERPRETACIÓN":"HISTORY AND INTERPRETATION", "RELACIONADO":"RELATED", "FUENTES":"SOURCES", "CORRESPONDENCIAS":"CORRESPONDENCES", "EN LA TRADICIÓN":"IN THE TRADITION",
  "EN LOS MAZOS HISTÓRICOS":"IN HISTORICAL DECKS", "CREENCIAS":"BELIEFS", "OBRAS":"WORKS", "VÍNCULOS EN LA RED":"NETWORK LINKS", "LUGARES RELACIONADOS":"RELATED PLACES", "ARCANO MAYOR":"MAJOR ARCANUM", "ARCANO MENOR":"MINOR ARCANUM", "SEFIRÁ":"SEPHIRAH",
  "FIGURA":"FIGURE", "ARCANO":"ARCANUM", "CORRIENTE":"CURRENT", "CONEXIÓN":"CONNECTION", "COMPARACIÓN":"COMPARISON", "ASTROLOGÍA ":"ASTROLOGY", "MENCIÓN":"MENTION", "LUGAR":"PLACE", "SÍMBOLO":"SYMBOL", "TEORÍA":"THEORY", "TEXTO":"TEXT", "OBRA":"WORK", "SIGNO":"SIGN", "PLANETA":"PLANET", "CASA":"HOUSE", "GLOSARIO ":"GLOSSARY",
  "ÉPOCA":"ERA", "EJE TEMPORAL":"TIME AXIS", "▶ REPRODUCIR LA HISTORIA":"▶ PLAY HISTORY", "❚❚ PAUSA":"❚❚ PAUSE", "Nacimiento":"Birthplace", "ARRASTRA · RUEDA PARA ACERCAR · TOCA UN PUNTO":"DRAG · SCROLL TO ZOOM · TAP A POINT", "ARRASTRA LOS NODOS · → DIRECCIÓN DE LA INFLUENCIA":"DRAG THE NODES · → DIRECTION OF INFLUENCE",
  "TEMA":"THEME", "Noche":"Night", "Pergamino (claro)":"Parchment (light)", "TAMAÑO DE LETRA DE LOS PANELES":"PANEL TEXT SIZE", "Pequeña":"Small", "Normal":"Normal", "Grande":"Large", "Muy grande":"Extra large", "ANIMACIONES":"ANIMATIONS", "Según el sistema":"Follow system", "Reducir":"Reduce", "Mostrar":"Show",
  "AYUDAS":"AIDS", "Vista previa al pasar el ratón":"Preview on hover", "Sin vista previa":"No preview", "Subrayar términos del glosario":"Underline glossary terms", "IDIOMA DE LA INTERFAZ":"INTERFACE LANGUAGE", "LUGAR PARA LAS HORAS Y EL CALENDARIO":"LOCATION FOR HOURS AND CALENDAR", "MI UBICACIÓN":"MY LOCATION", "TECLADO":"KEYBOARD",
  "En inglés se traducen los menús, los botones y los títulos. Las fichas, los textos y la voz de lectura siguen en español.":"In English, menus, buttons and headings are translated. Entries, texts and the reading voice stay in Spanish.",
  "Preferencias de lectura y de accesibilidad. Se guardan en este navegador.":"Reading and accessibility preferences, stored in this browser.",
  "LETRAS":"LETTERS", "ARCANOS":"ARCANA", "ASTROS":"PLANETS", "SENDEROS":"PATHS", "↯ EL RAYO":"↯ LIGHTNING FLASH", "∿ LA SERPIENTE":"∿ THE SERPENT", "■ DETENER":"■ STOP", "Toca una esfera o un sendero para abrir su ficha.":"Tap a sphere or a path to open its entry.",
  "Árbol de la Vida":"Tree of Life", "Sala de símbolos":"Hall of symbols", "Comparar figuras":"Compare figures", "Saltar al índice de secciones":"Skip to the section index", "Modo lectura":"Reading mode", "Ficha anterior":"Previous entry", "Ficha siguiente":"Next entry", "Cerrar":"Close",
  "HALLAZGO DEL DÍA · FIGURA":"FIND OF THE DAY · FIGURE", "UN RECORRIDO":"A TOUR", "EXPORTAR MARKDOWN":"EXPORT MARKDOWN", "EXPORTAR PDF":"EXPORT PDF", "VACIAR":"CLEAR", "GUARDAR EN EL DIARIO":"SAVE TO JOURNAL", "✓ EN EL DIARIO":"✓ IN JOURNAL", "DESTAPAR TODAS":"REVEAL ALL", "BARAJAR DE NUEVO":"SHUFFLE AGAIN",
  "TRAZAR DE NUEVO":"CAST AGAIN", "EL JUEZ":"THE JUDGE", "LAS 16 FIGURAS":"THE 16 FIGURES", "LAS 24 HORAS":"THE 24 HOURS", "ACONTECIMIENTOS DEL MES":"EVENTS THIS MONTH", "VOLVER A HOY":"BACK TO TODAY", "LA TRÍADA":"THE TRIAD", "GRANDES LINAJES":"MAJOR LINEAGES", "PROCEDE DE":"DESCENDS FROM", "VER EN LA RED":"SHOW IN NETWORK",
  "Maestro y discípulo":"Master and disciple", "Con influencias":"With influences", "No sé la hora":"Unknown time", "Fecha":"Date", "Hora local":"Local time", "Lugar":"Place", "Hebreo":"Hebrew", "Griego":"Greek", "EQUIVALENCIAS CLÁSICAS":"CLASSIC EQUIVALENCES", "HACER UNA TIRADA":"DRAW A SPREAD", "VACIAR EL DIARIO":"CLEAR JOURNAL"
};
const EN_DESC = {
  figuras:"Magicians, philosophers and occultists with biography, works and links", influyentes:"Politicians, scientists and artists who practised these ideas", lugares:"Shrines, lodges, residences and mysteries on the map", conexiones:"The shortest path between two figures",
  comparar:"Two figures side by side", corrientes:"Hermeticism, Kabbalah, alchemy, Theosophy, Thelema and more", teorias:"Hypotheses and legends with what research says", simbolos:"The hall of esoteric signs", arbol:"The sephiroth and the 22 interactive paths",
  tarot:"78 arcana, historical decks, manuals and history", astrologia:"Zodiac wheel, signs, planets, houses and aspects", cielo:"The Sun and Moon right now, with phase and signs", corresp:"Planets, metals, days, elements and arcana",
  biblioteca:"Key texts and tarot and astrology manuals", obras:"Film, literature, art, music and decks with links", biblio:"Every academic and primary reference", recorridos:"Narrated journeys across the map", tirada:"Shuffle and turn the cards",
  sigilos:"The methods of Agrippa and Spare", natal:"What tradition associated with a date", prueba:"Ten-question rounds about the atlas", web:"Search Wikipedia and open archives", cuaderno:"Your saved entries with notes", acerca:"What ARCANUM is and how to use it",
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
SECC.push(["carta", "CARTA NATAL"], ["horas", "HORAS PLANETARIAS"], ["calendario", "CALENDARIO DEL MES"], ["mazos", "COMPARAR MAZOS"], ["geomancia", "GEOMANCIA"], ["gematria", "CALCULADORA DE GEMATRÍA"], ["diario", "DIARIO DE TIRADAS"], ["linajes", "LINAJES DE MAESTROS Y DISCÍPULOS"], ["glosario", "GLOSARIO"], ["ajustes", "AJUSTES Y ACCESIBILIDAD"]);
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
  const fuS = [...B.querySelectorAll(".ds-sec > h4")].find(h => h.textContent.startsWith("FUENTES"))?.parentElement || acts;
  if ((k === "a" || k === "n") && fuS) fuS.insertAdjacentHTML("beforebegin", sec("EN LOS MAZOS HISTÓRICOS", mazosHTML(id, true) + `<button class="cl" data-mzgo="${id}">Comparar a tamaño grande →</button>`));
  if (k === "p" && acts && D.vin.v.some(v => v[2] === "maestro" && (v[0] === id || v[1] === id))) acts.insertAdjacentHTML("beforeend", `<button class="btn" data-lin="${id}">LINAJE</button>`);
  if (acts) acts.insertAdjacentHTML("beforeend", `<button class="btn" data-shr="1" title="Descargar la ficha como imagen">IMAGEN</button>`);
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
  a.insertAdjacentHTML("beforeend", `<button class="btn${saved ? " saved" : ""}" id="tirD">${saved ? "✓ EN EL DIARIO" : "GUARDAR EN EL DIARIO"}</button>${TIR.open.size === TIR.cards.length ? `<button class="btn" id="tirI">IMAGEN</button>` : ""}`);
  $("#tirD").onclick = e => { e.stopPropagation(); if (TIR.saved !== TIR.cards){ TIR.cards.forEach((_, i) => TIR.open.add(i)); diarioGuardar(); TIR.saved = TIR.cards; } renderTirada(); };
  $("#tirI") && ($("#tirI").onclick = e => { e.stopPropagation(); shareCard({tag:"Tirada de tarot", title:TIRADAS[TIR.t].n, lines:TIR.cards.map(c => [c.pos, cardOf(c.id).n + (c.inv ? " (invertida)" : "")]), url:location.href}); });
};
const _renderNb = renderNb;
renderNb = function(){
  _renderNb();
  $("#nbExp")?.insertAdjacentHTML("afterend", `<button id="nbPdf">EXPORTAR PDF</button>`);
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
    $("#yrV")?.insertAdjacentHTML("afterend", `<button class="lg${PLAY.on ? " on" : ""}" data-a="play">${PLAY.on ? "❚❚ PAUSA" : "▶ REPRODUCIR LA HISTORIA"}</button>`);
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
      : `<h2 id="bvT">ARCANUM, atlas de lo oculto</h2>
        <p>Un mapa para explorar la historia del esoterismo occidental: quién creyó qué, dónde, cuándo y con quién se relacionó. Separa la historia documentada de la leyenda.</p>
        <p class="pu-q">¿Qué te trae por aquí?</p>${puertasHTML()}
        <div class="bv-a"><button class="btn" id="bvGo">IR DIRECTO AL MAPA</button><button class="btn" id="bvIdx">VER TODAS LAS SECCIONES</button></div>`;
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
  const secs = SECC.filter(s => s && secOk(s[0]) && norm(s[1] + " " + (DESC[s[0]] || "")).includes(n)).map(s => ({k:"sec", id:s[0], t:s[1].charAt(0) + s[1].slice(1).toLowerCase(), c:"SECCIÓN", s:DESC[s[0]] || ""}));
  const gl = (D.glo || []).filter(g => norm(g.t + " " + g.v.join(" ")).includes(n)).map(g => ({k:"gl", id:g.t, t:g.t, c:"GLOSARIO", s:s1(g.d)}));
  const us = typeof SYMU !== "undefined" ? D.sim.filter(s => SYMU[s.id] && !out.some(o => o.k === "s" && o.id === s.id) && norm(SYMU[s.id].u + " " + SYMU[s.id].m).includes(n)).map(s => ({k:"s", id:s.id, t:s.n, c:"SÍMBOLO", s:"uso: " + s1(SYMU[s.id].u)})) : [];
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
  $("#panelS").onclick = () => S.panel && compartir(secURL(S.panel), "ARCANUM · " + $("#panelT").textContent);
  $("#dsX").insertAdjacentHTML("beforebegin", `<button class="x shr" id="dsS" aria-label="Copiar el enlace a esta ficha" title="Copiar el enlace a esta ficha">${IC_LINK}</button>`);
  $("#dsS").onclick = () => { const s = S.sel; if (!s) return; compartir(s.k === "w" ? baseURL() : baseURL() + "#" + s.k + "=" + s.id, "ARCANUM · " + ($("#dsB h2")?.textContent || "")); };
  for (const [x, id] of [["#salaX", "simbolos"], ["#arbolX", "arbol"]]) $(x)?.insertAdjacentHTML("beforebegin", `<button class="x shr sl-sh" data-shs="${id}" aria-label="Copiar el enlace" title="Copiar el enlace">${IC_LINK}</button>`);
  document.querySelectorAll("[data-shs]").forEach(b => b.onclick = () => compartir(secURL(b.dataset.shs), "ARCANUM"));
}
const _bindUI2 = bindUI;
bindUI = function(){ _bindUI2(); initShare(); bienvenida(); };
Object.assign(EN, {"SECCIÓN":"SECTION", "GLOSARIO":"GLOSSARY", "BIENVENIDA":"WELCOME", "EMPEZAR A EXPLORAR":"START EXPLORING", "VER TODAS LAS SECCIONES":"SEE ALL SECTIONS", "Copiar el enlace a esta sección":"Copy link to this section", "Copiar el enlace a esta ficha":"Copy link to this entry", "Copiar el enlace":"Copy link"});
