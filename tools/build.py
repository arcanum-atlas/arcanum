"""ARCANUM · une los scripts de js/ en dist/arcanum.js y actualiza index.html y sw.js.

Uso (desde la carpeta del proyecto):  python tools/build.py

Los archivos de js/ son la fuente: se editan allí y después se ejecuta este script.
El orden importa, porque cada ampliación modifica funciones y tablas de las anteriores.
"""
import hashlib, json, pathlib, re, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
ORDEN = ["simbolos", "app", "extra", "sala", "mas", "ia", "aprender", "cultura", "filosofia", "porque", "contenido", "galeria", "ilustra", "chiloe", "consulta", "viajes", "movil", "accesos", "mexico", "predictiva", "respaldo", "volvela"]

def leer(p): return p.read_text(encoding="utf8").replace("\r\n", "\n")

def main():
    partes = []
    for n in ORDEN:
        f = RAIZ / "js" / f"{n}.js"
        if not f.exists(): sys.exit(f"Falta {f}")
        partes.append(f"\n/* ════════════════ js/{n}.js ════════════════ */\n" + leer(f).strip() + "\n")
    sobrantes = sorted({p.stem for p in (RAIZ / "js").glob("*.js")} - set(ORDEN))
    if sobrantes: sys.exit(f"Hay scripts sin incluir en ORDEN: {', '.join(sobrantes)}")
    sitio = json.loads(leer(RAIZ / "sitio.json"))
    cuerpo = '"use strict";\n/* ARCANUM · archivo generado por tools/build.py: no lo edites a mano, edita js/ */\n' + f"const SITIO = {json.dumps(sitio, ensure_ascii=False)};\n" + 'const SITIO_CORTO = SITIO.web.replace(/^https?:\\/\\//, "").replace(/\\/$/, "");' + "".join(partes)
    css = leer(RAIZ / "css" / "app.css")
    h = hashlib.sha1((cuerpo + css).encode()).hexdigest()[:10]
    (RAIZ / "dist").mkdir(exist_ok=True)
    (RAIZ / "dist" / "arcanum.js").write_text(cuerpo, encoding="utf8", newline="\n")

    idx = RAIZ / "index.html"; s = leer(idx)
    bloque = f'<!-- js -->\n<script src="dist/arcanum.js?v={h}"></script>\n<script>if (/[?&]test=1/.test(location.search)){{ const t = document.createElement("script"); t.src = "tests/smoke.js?v={h}"; document.body.appendChild(t); }}</script>\n<!-- /js -->'
    s = re.sub(r'href="css/app\.css(\?v=[^"]*)?"', f'href="css/app.css?v={h}"', s)
    # la dirección pública sale de sitio.json
    s = re.sub(r'(<meta property="og:url" content=")[^"]*"', lambda m: m.group(1) + sitio["web"] + '"', s)
    s = re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*"', lambda m: m.group(1) + sitio["web"] + 'icons/og.png"', s)
    s2, n = re.subn(r"<!-- js -->.*?<!-- /js -->", bloque, s, flags=re.S)
    if not n:
        s2, n = re.subn(r'(<script src="js/[^"]+"></script>\n?)+', bloque + "\n", s, count=1)
    if not n: sys.exit("No encontré dónde poner el script en index.html")
    idx.write_text(s2, encoding="utf8", newline="\r\n" if "\r\n" in idx.read_text(encoding="utf8", newline="") else "\n")

    sw = RAIZ / "sw.js"; t = leer(sw)
    t = re.sub(r'const CACHE = "arcanum-[^"]+";', f'const CACHE = "arcanum-{h}";', t)
    t = re.sub(r'"js/[a-z]+\.js",\s*', "", t)
    if '"dist/arcanum.js"' not in t: t = t.replace('"css/app.css",', '"css/app.css", "dist/arcanum.js",', 1)
    sw.write_text(t, encoding="utf8", newline="\r\n")
    kb = len(cuerpo.encode()) / 1024
    print(f"dist/arcanum.js · {kb:.0f} KB · versión {h} · {len(ORDEN)} archivos")
    import importlib.util
    spec = importlib.util.spec_from_file_location("paginas", RAIZ / "tools" / "paginas.py"); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); m.main()

if __name__ == "__main__": main()
