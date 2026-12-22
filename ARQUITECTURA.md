# Arquitectura de ARCANUM

ARCANUM es una aplicación web estática (HTML, CSS y JavaScript sin dependencias) servida por GitHub Pages e instalable como PWA.

## Cómo trabajar

1. Edita los archivos de `js/`, `css/app.css` o `data/`.
2. Ejecuta `python tools/build.py`. Une los scripts en `dist/arcanum.js`, pone su versión en `index.html` y en `sw.js` (para que los móviles descarguen la versión nueva) y, con `tools/paginas.py`, regenera las páginas de cada ficha en `f/`, sus imágenes en `og/` (solo las que cambian), `sitemap.xml` y `robots.txt`.
3. Abre la app con `?test=1` (por ejemplo, `http://localhost:8791/?test=1`). La prueba de humo de `tests/smoke.js` abre todas las secciones y todas las fichas, revisa la integridad de los datos y muestra un informe en una esquina de la pantalla y en la consola.

Nunca edites `dist/arcanum.js` a mano.

## Scripts y orden de carga

Cada archivo es una ampliación que añade secciones y modifica funciones de los anteriores, así que el orden importa. Está fijado en `tools/build.py`.

| Archivo | Contenido |
|---|---|
| `simbolos.js` | Los 39 símbolos en SVG |
| `app.js` | Núcleo: datos, mapa, red, cronología, fichas, paneles, índice, voz, tarot, sigilos, prueba, búsqueda web y cuaderno |
| `extra.js` | Astronomía, carta natal, horas, calendario, geomancia, gematría, diario, mazos, glosario, linajes, ajustes, inglés, enlaces y bienvenida |
| `sala.js` | Sala de símbolos interactiva |
| `mas.js` | I Ching, runas, tránsitos, sinastría, calendario .ics, textos originales, lugares visitables y progreso |
| `ia.js` | Instalación, significados, psicomagia, IA, clases e índice por áreas |
| `aprender.js` | Tarjetas de memoria, crónicas, laboratorio, música de las esferas e itinerarios |
| `cultura.js` | Personas influyentes y su implicación |
| `filosofia.js` | Hermes Trismegisto y filosofía |
| `porque.js` | ¿Por qué estos saberes? |
| `contenido.js` | Avisos de error, mujeres, América Latina, Oriente y más textos originales |
| `galeria.js` | Galería de grabados, audioguías, examen y diploma, páginas por ficha e inglés |
| `consulta.js` | Consulta de tarot guiada |
| `chiloe.js` | Crónica «Chiloé, 1880», ilustraciones (`IL`) y sonido ambiente (`AMB`) de las crónicas |
| `respaldo.js` | Copia de seguridad: al añadir una clave personal a `localStorage`, añádela también a `RP` |
| `ilustra.js` | Más grabados, temas, puntos de detalle e ilustraciones en fichas, crónicas y Hermes |

## Cómo se añade una sección

Cada sección se registra en las tablas globales que define `app.js`:

- `SECC.push([id, "TÍTULO"])`: título del panel.
- `RENDER[id] = función`: dibuja el contenido en `#panelB`.
- `DESC[id]` e `ICON[id]`: descripción e icono SVG para el índice.
- `GRUPOS`: en qué área del índice aparece.
- `ANCHO.add(id)`: si el panel necesita más anchura.
- `EN[...]`: traducciones de la interfaz.

Así, la sección tiene automáticamente su enlace (`#ver=id`), su entrada en el índice y en el buscador, y su botón de copiar enlace.

Para cambiar el comportamiento de una función existente, una ampliación la envuelve:

```js
const _open = open;
open = function(k, id, fly){ _open(k, id, fly); /* añadido */ };
```

Si la función se llama a sí misma por su nombre (por ejemplo, `renderAstro` al cambiar de pestaña), hay que envolverla por su nombre y no solo en `RENDER`.

## Datos

Todo el contenido está en `data/*.json`, con identificadores cortos que enlazan unos con otros: figuras (`p`), lugares (`l`), símbolos (`s`), teorías (`t`), arcanos (`a` y `n`), textos (`x`), obras (`o`), sefirot (`f`) y astrología (`z`). Las fuentes de cada ficha están en `data/fuentes.json`.

## Estado guardado

Todo lo personal se guarda en `localStorage` del navegador, con el prefijo `arcanum.`: cuaderno, diario, carta natal, progreso, tarjetas, itinerarios, ajustes y conversación con la IA. Nada se envía a ningún servidor, salvo las consultas a Wikipedia, a los buscadores abiertos y, si se configura, a la IA local.

## IA local

La carpeta `ia/` contiene un `docker-compose.yml` con Ollama, Perplexica y un puente Caddy que añade las cabeceras CORS. Véase `ia/LEEME.md`.

## Dirección pública

`sitio.json` guarda la dirección de la web (`web`) y la del repositorio (`repo`). `tools/build.py` la inyecta en el script como `SITIO` (y `SITIO_CORTO`, sin protocolo), y la usa para los metadatos de `index.html`; `tools/paginas.py` la usa para las páginas de `f/`, el sitemap y el robots. Para mudar ARCANUM a otro dominio basta con cambiar `sitio.json` y ejecutar `python tools/build.py`. Fuera de ese flujo quedan `ia/LEEME.md` e `ia/Caddyfile`, que nombran el origen permitido para Ollama.
