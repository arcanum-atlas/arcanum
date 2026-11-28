/* ARCANUM · service worker
   Red primero para lo propio; sin conexión sirve la última copia. Lo externo (APIs, Wikipedia) no se toca. */
const CACHE = "arcanum-v17";
const BASE = ["./", "index.html", "css/app.css", "js/app.js", "js/extra.js", "js/sala.js", "js/mas.js", "js/simbolos.js", "manifest.webmanifest",
  "data/world.json", "data/personas.json", "data/vinculos.json", "data/lugares.json",
  "data/corrientes.json", "data/teorias.json", "data/cronologia.json", "data/tarot.json", "data/textos.json", "data/sefirot.json", "data/fuentes.json", "data/obras.json", "data/recorridos.json", "data/menores.json", "data/astrologia.json", "data/glosario.json", "icons/icon.svg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("arcanum-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try { const res = await fetch(req, {cache: "no-cache"}); if (res.ok) cache.put(req, res.clone()); return res; }
    catch (err) { const hit = await cache.match(req, {ignoreSearch: true}); if (hit) return hit; if (req.mode === "navigate") return cache.match("index.html"); throw err; }
  })());
});
