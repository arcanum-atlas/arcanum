# La IA de ARCANUM en tu ordenador

ARCANUM puede conversar sobre esoterismo con tres motores. Los dos primeros usan **modelos abiertos que corren en tu propio ordenador**: no pagas nada, no hace falta crear cuentas y tus preguntas no salen de tu casa.

| Motor | Qué hace | Qué necesitas |
|---|---|---|
| **Ollama** | Conversación con un modelo de razonamiento abierto (DeepSeek-R1, Qwen 3). ARCANUM le pasa las fichas del atlas relacionadas con tu pregunta, y el modelo las cita. | Ollama instalado |
| **Perplexica** | Investigación en la web con fuentes, al estilo de Perplexity, usando el mismo modelo de Ollama. | Docker |
| **En el navegador** | Un modelo pequeño (Qwen 3) que se descarga una vez y funciona dentro del navegador, también en el móvil. Es más limitado. | Un navegador con WebGPU |

## Opción A · Todo con Docker (Ollama + Perplexica + puente)

1. Instala [Docker Desktop](https://www.docker.com/products/docker-desktop/).
2. Abre una terminal en esta carpeta (`ia/`) y arranca los servicios:

   ```
   docker compose up -d
   ```

3. Descarga un modelo de razonamiento (elige según la memoria de tu equipo):

   ```
   docker exec arcanum-ollama ollama pull qwen3:8b
   ```

   - `qwen3:8b`: unos 5 GB, buen equilibrio; razona y responde bien en español.
   - `deepseek-r1:8b`: unos 5 GB, razonamiento paso a paso.
   - `qwen3:14b` o `deepseek-r1:14b`: unos 9 GB, mejores respuestas si tienes 16 GB de RAM o una buena tarjeta gráfica.
   - `qwen3:4b`: unos 2,5 GB, para equipos modestos.

   Para Perplexica descarga también un modelo de *embeddings*:

   ```
   docker exec arcanum-ollama ollama pull nomic-embed-text
   ```

4. Abre <http://localhost:3000> y, en la configuración de Perplexica, añade Ollama con la dirección `http://ollama:11434`. Elige tu modelo de chat y `nomic-embed-text` como modelo de *embeddings*.
5. En ARCANUM, abre **Conversa con la IA → Ajustes** y elige:
   - Motor **Ollama**, dirección `http://localhost:8787/ollama`
   - Motor **Perplexica**, dirección `http://localhost:8787/perplexica`

El «puente» (Caddy, puerto 8787) solo acepta peticiones de la web de ARCANUM y de `localhost`, y todos los puertos están cerrados a la red: solo tu ordenador puede usarlos.

## Opción B · Solo Ollama, sin Docker

1. Instala Ollama desde <https://ollama.com/download>.
2. Permite que ARCANUM se conecte. En Windows, en PowerShell:

   ```
   setx OLLAMA_ORIGINS "https://simonrovi-web.github.io"
   ```

   En macOS: `launchctl setenv OLLAMA_ORIGINS "https://simonrovi-web.github.io"`. Después, cierra Ollama y vuelve a abrirlo.
3. Descarga un modelo: `ollama pull qwen3:8b`
4. En ARCANUM, elige el motor **Ollama** con la dirección `http://localhost:11434`.

Chrome puede pedirte permiso para que la página acceda a la red local: acéptalo.

## ¿Y en el teléfono?

El teléfono no puede llegar a `localhost` de tu ordenador. Tienes dos caminos:

- **Motor «En el navegador»**: funciona sin servidor en móviles con WebGPU (Chrome para Android reciente; Safari en iOS 26). La primera vez descarga alrededor de 1 GB.
- **Tu ordenador como servidor**: instala [Tailscale](https://tailscale.com) en el ordenador y en el teléfono, y publica el puente con HTTPS dentro de tu red privada:

  ```
  tailscale serve --bg 8787
  ```

  Tailscale te dará una dirección del tipo `https://tu-equipo.tu-red.ts.net`. En ARCANUM, en el teléfono, usa `https://tu-equipo.tu-red.ts.net/ollama` y `…/perplexica`. Añade esa dirección al `Caddyfile` (línea `@permitido`) solo si abres ARCANUM desde otro origen.

## Problemas frecuentes

- **«No se pudo conectar»**: comprueba que Ollama está abierto (`ollama list`) y que la dirección es correcta.
- **Error de CORS**: falta `OLLAMA_ORIGINS` (opción B) o el puente no está en marcha (opción A: `docker compose ps`).
- **Va muy lento**: usa un modelo más pequeño (`qwen3:4b`) o activa la tarjeta gráfica en `docker-compose.yml`.
- **Perplexica responde con error**: abre <http://localhost:3000>, revisa que el proveedor Ollama y los dos modelos estén configurados y prueba una búsqueda allí primero.
