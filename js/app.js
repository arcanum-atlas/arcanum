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
  noche:{mar0:"#1d1113", mar1:"#060405", red:"rgba(217,178,92,.05)", tierra:"#17100f", costa:"rgba(217,178,92,.5)", lago:"#0b0708", front:"rgba(217,178,92,.14)", hilo:"rgba(243,213,140,.6)", borde:"#080607", halo:"rgba(8,6,7,.9)", sel:"#f3d58c", rot:"#efe5cf", nodo:"#160f10", luz:1},
  dia:{mar0:"#e6dcc4", mar1:"#d6c9aa", red:"rgba(122,90,23,.08)", tierra:"#f5eedd", costa:"rgba(122,90,23,.6)", lago:"#ddd1b5", front:"rgba(122,90,23,.24)", hilo:"rgba(122,35,24,.7)", borde:"#2a2116", halo:"rgba(243,236,220,.92)", sel:"#7a2318", rot:"#2a2116", nodo:"#f3ecdc", luz:0}
};
// cada figura es una lucecita: un halo desenfocado de su color, dibujado una vez y reutilizado
const LUZ = {};
function luz(c){
  if (LUZ[c]) return LUZ[c];
  const o = document.createElement("canvas"); o.width = o.height = 64; const x = o.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "#fff2cf"); g.addColorStop(.1, c); g.addColorStop(.34, c + "55"); g.addColorStop(1, c + "00");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64); return LUZ[c] = o;
}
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
  const luces = new Set();
  for (const p of mapPeople()){
    const [x, y] = toS(mx(p.lg.lon), my(p.lg.lat));
    if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue;
    const on = (sel && sel.k === "p" && sel.id === p.id) || (S.hover && S.hover.k === "p" && S.hover.id === p.id);
    const c = IDX.c[p.corr[0]]?.c || "#aaa";
    // donde se juntan muchas figuras se enciende una sola luz por zona, para que no se queme en blanco
    const zona = `${Math.round(x / 9)},${Math.round(y / 9)}`, sola = on || !luces.has(zona); luces.add(zona);
    if (T.luz && sola && c.length === 7){ const r = on ? 34 : 15; ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = on ? 1 : .62; ctx.drawImage(luz(c), x - r, y - r, r * 2, r * 2); ctx.globalAlpha = 1; ctx.globalCompositeOperation = "source-over"; }
    ctx.beginPath(); ctx.arc(x, y, on ? 6 : 2.8, 0, 7);
    ctx.fillStyle = c; ctx.fill();
    if (on || !T.luz){ ctx.strokeStyle = on ? T.sel : T.borde; ctx.lineWidth = on ? 2 : 1; ctx.stroke(); }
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
// retira la copia sin conexión de la antigua versión de prueba (/prueba/), si el teléfono la guardó
if ("serviceWorker" in navigator && location.protocol === "https:"){ navigator.serviceWorker.getRegistrations().then(rs => rs.forEach(r => new URL(r.scope).pathname === new URL("prueba/", location.href).pathname && r.unregister())).catch(() => {}); if (self.caches) caches.keys().then(ks => ks.forEach(k => k.startsWith("prueba-") && caches.delete(k))).catch(() => {}); }
boot().then(() => requestAnimationFrame(loop));
