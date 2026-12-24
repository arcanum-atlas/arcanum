/* ARCANUM · service worker
   Red primero para lo propio; sin conexión sirve la última copia. Lo externo (APIs, Wikipedia) no se toca. */
const CACHE = "arcanum-fe5c747997";
const BASE = ["./", "index.html", "css/app.css", "dist/arcanum.js", "manifest.webmanifest",
  "data/world.json", "data/personas.json", "data/vinculos.json", "data/lugares.json",
  "data/corrientes.json", "data/teorias.json", "data/cronologia.json", "data/tarot.json", "data/textos.json", "data/sefirot.json", "data/fuentes.json", "data/obras.json", "data/recorridos.json", "data/menores.json", "data/astrologia.json", "data/glosario.json", "data/significados.json", "fonts/alegreya-latin-ext-wght-italic.woff2", "fonts/alegreya-latin-ext-wght-normal.woff2", "fonts/alegreya-latin-wght-italic.woff2", "fonts/alegreya-latin-wght-normal.woff2", "fonts/alegreya-sans-latin-400-normal.woff2", "fonts/alegreya-sans-latin-500-normal.woff2", "fonts/alegreya-sans-latin-700-normal.woff2", "fonts/alegreya-sans-latin-ext-400-normal.woff2", "fonts/alegreya-sans-latin-ext-500-normal.woff2", "fonts/alegreya-sans-latin-ext-700-normal.woff2", "fonts/arcanum-signos.woff2", "fonts/cormorant-garamond-latin-600-normal.woff2", "fonts/grenze-gotisch-latin-ext-wght-normal.woff2", "fonts/grenze-gotisch-latin-wght-normal.woff2", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-192.png", "icons/icon-maskable-512.png"];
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
