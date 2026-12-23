/* ARCANUM · prueba de humo. Se carga al abrir la app con ?test=1 (por ejemplo, /arcanum/?test=1#ver=acerca).
   Abre todas las secciones y todas las fichas, revisa la integridad de los datos y muestra un informe. */
(async () => {
  const espera = ms => new Promise(r => setTimeout(r, ms));
  for (let i = 0; i < 100 && !(D.per && D.sig && D.glo); i++) await espera(100);
  const fallos = [], cuenta = {secciones:0, fichas:0, enlaces:0};
  const mal = (donde, que) => fallos.push({donde, que});
  const prueba = (donde, fn) => { try { fn(); } catch (e){ mal(donde, e.message); } };
  const existe = go => {
    const [k, id] = go.split(":");
    if (k === "sec") return !!(RENDER[id] || SALAS.includes(id));
    if (k === "cla") return CLASES.some(c => c.id === id);
    if (k === "lec") return LECT.some(l => l.id === id);
    if (k === "mem") return !!MAZOS[id];
    if (k === "cro") return !!CRON[id];
    if (k === "c") return !!IDX.c[id];
    if (k === "z") return /^[sp]-/.test(id) || /^h-\d+$/.test(id);
    return !!IDX[k]?.[id];
  };
  const enlace = (donde, go) => { cuenta.enlaces++; if (!existe(go)) mal(donde, "enlace roto " + go); };
  // 1. secciones
  for (const s of SECC.filter(Boolean)){ prueba("sección " + s[0], () => { togglePanel(s[0], true); if (!RENDER[s[0]] && !SALAS.includes(s[0])) throw new Error("sin función de dibujo"); }); cuenta.secciones++; }
  // capítulos y juegos de Historia predictiva
  togglePanel("mexico", true);
  for (const [c] of MX_CAP) prueba("mexico " + c, () => { MX.c = c; renderMexico(); });
  MX = {c:"castaneda", e:0};
  // crónicas: todas las escenas se dibujan, todas las opciones llevan a algún sitio y ninguna escena queda aislada
  for (const [id, C] of Object.entries(CRON)){
    const vis = new Set([C.ini]);
    for (const [e, E] of Object.entries(C.esc)){
      for (const [, d] of E.ch || []){ vis.add(d); if (d !== "fin" && !C.esc[d]) mal("crónica " + id, `la escena ${e} lleva a ${d}, que no existe`); }
      for (const g of E.go || []) enlace(`crónica ${id}/${e}`, g);
      if (E.il && !IL[E.il]) mal("crónica " + id, "falta la ilustración " + E.il);
    }
    for (const e of Object.keys(C.esc)) if (!vis.has(e)) mal("crónica " + id, "no se llega a la escena " + e);
  }
  togglePanel("predictiva", true);
  for (const [c] of PV_CAP) prueba("predictiva " + c, () => { PV.c = c; renderPredictiva(); });
  for (const j in PV_J) prueba("juego " + j, () => { PV.c = "lab"; PV.j = j; PV.h = []; pvJugar(0); renderPredictiva(); });
  for (const x of [...PV_SH, ...PV_GT].flatMap(s => s[1])) if (x[4]) enlace("predictiva " + x[1], x[4]);
  for (const x of PV_CON) if (x[3]) enlace("predictiva " + x[1], x[3]);
  PV = {c:"quien", j:"dilema", r:"eco", pena:0, h:[]};
  closePanel(); closeSala?.(); closeArbol?.(); closeCmp?.();
  // 2. fichas
  const tipos = {p:D.per, l:D.lug.l, s:D.sim, t:D.teo.t, a:D.tar, x:D.tex, o:D.obr, n:D.men.cartas, f:D.sef};
  for (const [k, arr] of Object.entries(tipos)) for (const o of arr){ prueba(`ficha ${k}:${o.id}`, () => open(k, o.id)); cuenta.fichas++; }
  for (const z of D.astro.signos) prueba("ficha z:s-" + z.id, () => open("z", "s-" + z.id));
  for (const z of D.astro.planetas) prueba("ficha z:p-" + z.id, () => open("z", "p-" + z.id));
  closeDs();
  // 3. integridad de los datos
  const cor = new Set(D.cor.map(c => c.id));
  D.per.forEach(p => { p.corr.forEach(c => cor.has(c) || mal("figura " + p.id, "corriente desconocida " + c));
    if (p.y0 != null && p.y1 != null && p.y1 < p.y0) mal("figura " + p.id, "muere antes de nacer");
    if (Math.abs(p.lg.lat) > 90 || Math.abs(p.lg.lon) > 180) mal("figura " + p.id, "coordenadas imposibles"); });
  const vistos = new Set();
  D.vin.v.forEach(([a, b, t, , fte]) => { if (fte && !D.fu.refs[fte]) mal("vínculo", "fuente " + fte); if (!IDX.p[a] || !IDX.p[b]) mal("vínculo", `${a} → ${b}`); if (!D.vin.tipos[t]) mal("vínculo", "tipo " + t);
    const k = [a, b].sort().join("|") + t; if (vistos.has(k)) mal("vínculo", "repetido " + a + " · " + b); vistos.add(k); });
  D.lug.l.forEach(l => l.p.forEach(id => IDX.p[id] || mal("lugar " + l.id, "figura " + id)));
  D.tex.forEach(x => x.p.forEach(id => IDX.p[id] || mal("texto " + x.id, "figura " + id)));
  D.obr.forEach(o => o.p.forEach(id => IDX.p[id] || mal("obra " + o.id, "figura " + id)));
  Object.entries(D.fu.per).forEach(([id, rs]) => { IDX.p[id] || mal("fuentes", "figura " + id); rs.forEach(r => D.fu.refs[r] || mal("fuentes " + id, "referencia " + r)); });
  D.tar.concat(D.men.cartas).forEach(c => D.sig[c.id] || mal("significados", "falta " + c.id));
  GRUPOS.forEach(([g, ids]) => ids.forEach(id => (RENDER[id] || SALAS.includes(id)) || mal("índice " + g, "sección " + id)));
  ITIN.forEach(([id, , , ps]) => ps.forEach(([, go]) => enlace("itinerario " + id, go)));
  CLASES.forEach(c => c.ej.forEach(([go]) => enlace("clase " + c.id, go)));
  LECT.forEach(l => Object.values(l.notas).flat().forEach(([, go]) => go && enlace("lectura " + l.id, go)));
  Object.entries(CRON).forEach(([id, C]) => Object.entries(C.esc).forEach(([e, E]) => { if (E.il && !IL[E.il]) mal(`crónica ${id}.${e}`, "ilustración " + E.il); if (E.amb && !AMB[E.amb]) mal(`crónica ${id}.${e}`, "ambiente " + E.amb); E.ch.forEach(([, to]) => to === "fin" || C.esc[to] || mal(`crónica ${id}.${e}`, "escena " + to)); (E.go || []).forEach(g => enlace(`crónica ${id}.${e}`, g)); }));
  HM_LINEA.forEach(l => l[2] && enlace("Hermes", l[2]));
  ESC.forEach(e => e[6].forEach(id => IDX.p[id] || mal("escuela " + e[0], "figura " + id)));
  GAL.forEach(g => g[8].forEach(go => enlace("galería " + g[0], go)));
  Object.entries(DETALLES).forEach(([id, ds]) => { if (!GAL.some(g => g[0] === id)) mal("detalles", "grabado " + id); ds.forEach(d => { if (d[4]) enlace("detalle " + id, d[4]); if (d[0] < 0 || d[0] > 100 || d[1] < 0 || d[1] > 100) mal("detalle " + id, "fuera de la imagen"); }); });
  GAL.forEach(g => GAL_TEMA[g[0]] || mal("galería", "sin tema " + g[0]));
  ITIN.forEach(([id]) => prueba("examen " + id, () => { exaNuevo(id); if (EXA.q.length < 6) throw new Error("solo " + EXA.q.length + " preguntas"); }));
  Object.keys(MAZOS).forEach(d => prueba("mazo " + d, () => { if (!MAZOS[d][2]().length) throw new Error("vacío"); }));
  // 4. informe
  const ok = !fallos.length;
  window.SMOKE = {ok, fallos, cuenta};
  console[ok ? "log" : "error"](`ARCANUM · prueba de humo: ${ok ? "todo correcto" : fallos.length + " fallos"} · ${cuenta.secciones} secciones, ${cuenta.fichas} fichas, ${cuenta.enlaces} enlaces`);
  if (!ok) console.table(fallos);
  document.body.insertAdjacentHTML("beforeend", `<div id="smoke" role="status" style="position:fixed;right:12px;bottom:12px;z-index:99;max-width:420px;max-height:50vh;overflow:auto;padding:12px 14px;background:#0d0b12;border:1px solid ${ok ? "#4fb59a" : "#d9483c"};color:#e9dfc8;font:12px/1.5 monospace">
    <b>Prueba de humo: ${ok ? "todo correcto" : fallos.length + " fallos"}</b><br>${cuenta.secciones} secciones · ${cuenta.fichas} fichas · ${cuenta.enlaces} enlaces
    ${fallos.slice(0, 40).map(f => `<div>✗ ${f.donde}: ${f.que}</div>`).join("")}</div>`);
})();
