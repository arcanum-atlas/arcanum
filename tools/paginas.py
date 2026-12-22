"""ARCANUM · genera una página HTML estática por ficha (f/), su imagen para compartir (og/),
el sitemap.xml y el robots.txt, para que los buscadores y las redes vean cada ficha.

Uso:  python tools/paginas.py      (tools/build.py lo ejecuta al final)
Las imágenes solo se regeneran si cambia su texto.
"""
import hashlib, html, json, math, os, pathlib, re, sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
BASE = json.loads((RAIZ / "sitio.json").read_text(encoding="utf8"))["web"]   # dirección pública, en sitio.json
FUENTES = pathlib.Path(os.environ.get("ARCANUM_FUENTES", "C:/Windows/Fonts"))

GRUPO = {"p": "Figuras", "l": "Lugares", "t": "Teorías y debates", "x": "Textos", "a": "Arcanos mayores", "n": "Arcanos menores"}

def cargar(n): return json.loads((RAIZ / "data" / f"{n}.json").read_text(encoding="utf8"))
def e(s): return html.escape(str(s or ""), quote=True)
def ref(k, id, nombre, nota=""): return (f"{k}-{id}.html", nombre, nota)   # enlace a otra página de ficha
def item(i):
    if isinstance(i, tuple): return f'<li><a href="{e(i[0])}">{e(i[1])}</a>{": " + e(i[2]) if i[2] else ""}</li>'
    return f"<li>{e(i)}</li>"
def corto(t, n=155):
    t = re.sub(r"\s+", " ", t or "").strip()
    return t if len(t) <= n else t[:n].rsplit(" ", 1)[0].rstrip(",;:") + "…"

def fichas():
    per, lug, teo, tar, men, tex, sig, cor, fu, vin = (cargar(n) for n in ["personas", "lugares", "teorias", "tarot", "menores", "textos", "significados", "corrientes", "fuentes", "vinculos"])
    C = {c["id"]: c["n"] for c in cor}
    P = {p["id"]: p for p in per}
    X = {}   # lo que habla de cada figura: lugares, textos y teorías
    for l in lug["l"]:
        for i in l["p"]: X.setdefault(i, {}).setdefault("l", []).append(ref("l", l["id"], l["n"]))
    for x in tex:
        for i in x["p"]: X.setdefault(i, {}).setdefault("x", []).append(ref("x", x["id"], x["n"]))
    for t in teo["t"]:
        for i in t["p"]: X.setdefault(i, {}).setdefault("t", []).append(ref("t", t["id"], t["n"]))
    def afines(p, n=8):
        """Figuras de la misma corriente principal, las más cercanas en el tiempo."""
        ya = {o for v in vin["v"] if p["id"] in v[:2] for o in v[:2]} | {p["id"]}
        an = lambda q: q["y0"] if q["y0"] is not None else (q["y1"] if q["y1"] is not None else -9999)
        mismos = [q for q in per if q["id"] not in ya and p["corr"][0] in q["corr"]]
        return [ref("p", q["id"], q["n"]) for q in sorted(mismos, key=lambda q: abs(an(q) - an(p)))[:n]]
    def figs(ids): return [ref("p", i, P[i]["n"]) for i in ids if i in P]
    def vecinas(xs, i, k): return [ref(k, xs[j]["id"], xs[j]["n"]) for j in (i - 1, i + 1) if 0 <= j < len(xs)]
    def cerca(l, n=5):
        d = lambda q: (q["lat"] - l["lat"]) ** 2 + ((q["lon"] - l["lon"]) * math.cos(math.radians(l["lat"]))) ** 2
        return [ref("l", q["id"], q["n"], q["pais"]) for q in sorted((q for q in lug["l"] if q["id"] != l["id"]), key=d)[:n]]
    def parecidos(x, n=6): return [ref("x", q["id"], q["n"]) for q in tex if q["id"] != x["id"] and x["corr"][0] in q["corr"]][:n]
    out = []
    for p in per:
        rel = [(v[1] if v[0] == p["id"] else v[0], v[3] + (f' ({fu["refs"][v[4]]["a"].split(",")[0].split("(")[0].strip()}, {fu["refs"][v[4]]["y"]})' if len(v) > 4 else "")) for v in vin["v"] if p["id"] in v[:2]]
        out.append({"k": "p", "id": p["id"], "tipo": "Figura", "n": p["n"], "sub": f'{p["a"]} · {p["rol"]}', "res": p["res"],
            "listas": [("Corrientes", [C.get(c, c) for c in p["corr"]]), ("Creencias y doctrinas", p["cree"]), ("Obras", p["obras"]),
                       ("Personas vinculadas", [ref("p", o, P[o]["n"], nota) for o, nota in rel if o in P]),
                       ("Lugares", X.get(p["id"], {}).get("l", [])), ("Textos", X.get(p["id"], {}).get("x", [])), ("Teorías y debates", X.get(p["id"], {}).get("t", [])),
                       (f'También en {C.get(p["corr"][0], "")}', afines(p))],
            "refs": fu["per"].get(p["id"], []), "etq": C.get(p["corr"][0], ""), "ld": {"@type": "Person", "name": p["n"], "description": corto(p["res"], 300)}})
    for l in lug["l"]:
        out.append({"k": "l", "id": l["id"], "tipo": "Lugar", "n": l["n"], "sub": f'{l["pais"]} · {l.get("era", "")}', "res": l["res"],
            "listas": [("Figuras vinculadas", figs(l["p"])), ("Corrientes", [C.get(c, c) for c in l.get("corr", [])]), ("Lugares más cercanos", cerca(l))],
            "refs": [], "etq": l["pais"], "ld": {"@type": "Place", "name": l["n"], "geo": {"@type": "GeoCoordinates", "latitude": l["lat"], "longitude": l["lon"]}}})
    for t in teo["t"]:
        est = teo["estados"][t["st"]]["n"]
        out.append({"k": "t", "id": t["id"], "tipo": "Teoría", "n": t["n"], "sub": f"Estado: {est}", "res": "La tesis: " + t["tesis"][:1].lower() + t["tesis"][1:] if t["tesis"].split()[0] in ("Una", "Un", "El", "La", "Los", "Las") else "La tesis: " + t["tesis"],
            "listas": [("Qué dice la investigación", [t["prueba"]]), ("Figuras", figs(t["p"])), ("Corrientes", [C.get(c, c) for c in t["corr"]]), ("Para leer", t["lee"])], "refs": [], "etq": est, "ld": {"@type": "CreativeWork", "name": t["n"]}})
    for i, a in enumerate(tar):
        s = sig.get(a["id"], {})
        out.append({"k": "a", "id": a["id"], "tipo": "Arcano mayor", "n": a["n"], "sub": f'{a["r"]} · letra {a["letra"]} · {a["atr"]}', "res": s.get("d") or a["sig"],
            "listas": [("Al derecho", [s.get("d", a["sig"])]), ("Invertida", [s.get("i", a.get("inv", ""))]), ("En el amor", [s.get("am", "")]), ("En el trabajo", [s.get("tr", "")]), ("Consejo", [s.get("c", "")]), ("Historia", [a.get("hist", "")]), ("Cartas vecinas", vecinas(tar, i, "a"))],
            "refs": [], "etq": "Tarot", "kw": s.get("k", ""), "ld": {"@type": "CreativeWork", "name": a["n"]}})
    for i, m in enumerate(men["cartas"]):
        s = sig.get(m["id"], {})
        out.append({"k": "n", "id": m["id"], "tipo": "Arcano menor", "n": m["n"], "sub": f'Golden Dawn: «{m["gd"]}»', "res": s.get("d") or m["sig"],
            "listas": [("Al derecho", [s.get("d", m["sig"])]), ("Invertida", [s.get("i", "")]), ("En el amor", [s.get("am", "")]), ("En el trabajo", [s.get("tr", "")]), ("Consejo", [s.get("c", "")]), ("Cartas vecinas", vecinas(men["cartas"], i, "n"))],
            "refs": [], "etq": "Tarot", "kw": s.get("k", ""), "ld": {"@type": "CreativeWork", "name": m["n"]}})
    for x in tex:
        out.append({"k": "x", "id": x["id"], "tipo": "Texto", "n": x["n"], "sub": f'{x["au"]} · {x["f"]}', "res": x["res"],
            "listas": [("Corrientes", [C.get(c, c) for c in x["corr"]]), ("Figuras", figs(x["p"])), ("Textos de la misma corriente", parecidos(x))],
            "refs": [], "etq": C.get(x["corr"][0], ""), "ld": {"@type": "Book", "name": x["n"], "author": x["au"]}})
    return out, fu["refs"]

def cita(r): return f'{r["a"]} ({r["y"]}). <i>{e(r["t"])}</i>. {e(r.get("ed", ""))}.'

def pagina(f, refs):
    url = f'{BASE}f/{f["k"]}-{f["id"]}.html'
    img = f'{BASE}og/{f["k"]}-{f["id"]}.jpg'
    titulo = f'{f["n"]} · ARCANUM'
    desc = corto(f["res"]) or f["sub"]
    ld = {"@context": "https://schema.org", **f["ld"], "url": url, "isPartOf": {"@type": "WebSite", "name": "ARCANUM", "url": BASE}}
    listas = "".join(f'<h2>{e(t)}</h2><ul>{"".join(item(i) for i in xs if i)}</ul>' for t, xs in f["listas"] if any(xs))
    fuentes = "".join(f"<li>{cita(refs[r])}</li>" for r in f["refs"] if r in refs)
    return f'''<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(titulo)}</title><meta name="description" content="{e(desc)}"><link rel="canonical" href="{url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="ARCANUM"><meta property="og:locale" content="es_ES">
<meta property="og:title" content="{e(f["n"])}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{url}">
<meta property="og:image" content="{img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{e(f["tipo"])}: {e(f["n"])}">
<meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="#07060a"><link rel="icon" href="../icons/icon.svg">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>@font-face{{font-family:"Cormorant Garamond";font-weight:500;font-display:swap;src:url(../fonts/cormorant-garamond-latin-500-normal.woff2) format("woff2")}}@font-face{{font-family:"Cormorant Garamond";font-weight:600;font-display:swap;src:url(../fonts/cormorant-garamond-latin-600-normal.woff2) format("woff2")}}:root{{color-scheme:dark}}body{{margin:0;background:#07060a;color:#e9dfc8;font:18px/1.65 "Cormorant Garamond",Garamond,Georgia,serif}}
main{{max-width:68ch;margin:0 auto;padding:32px 22px 60px}}a{{color:#f3d58c;text-underline-offset:3px}}
.m{{font:13px/1.6 ui-monospace,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase;color:#a99d84}}h1{{font-size:clamp(34px,6vw,52px);line-height:1.05;color:#f3d58c;margin:6px 0}}
h2{{font:13px/1.6 ui-monospace,Consolas,monospace;letter-spacing:.14em;text-transform:uppercase;color:#d9b25c;margin:28px 0 6px;font-weight:400}}
.ruta{{font-size:17px;color:#a99d84;margin-bottom:18px}}.lead{{font-size:21px}}ul{{padding-left:20px}}li::marker{{color:#d9b25c}}.cta{{display:inline-block;margin:22px 0 4px;padding:11px 18px;border:1px solid #d9b25c;color:#f3d58c;text-decoration:none;font:13px ui-monospace,Consolas,monospace;letter-spacing:.12em;text-transform:uppercase}}
.cta:hover{{background:rgba(217,178,92,.1)}}footer{{margin-top:40px;padding-top:14px;border-top:1px solid rgba(217,178,92,.2);font:13px/1.6 ui-monospace,Consolas,monospace;color:#a99d84}}::selection{{background:rgba(217,178,92,.32)}}</style></head>
<body><main><nav class="ruta" aria-label="Ruta de navegación"><a href="../">ARCANUM</a> <span aria-hidden="true">›</span> <a href="./#{f["k"]}">{GRUPO[f["k"]]}</a></nav>
<h1>{e(f["n"])}</h1><p class="m">{e(f["sub"])}</p>
<p class="lead">{e(f["res"])}</p>
<a class="cta" href="../#{f["k"]}={e(f["id"])}">Abrir en el atlas interactivo</a>
{listas}{f"<h2>Fuentes</h2><ul>{fuentes}</ul>" if fuentes else ""}
<footer>ARCANUM, atlas de investigación del esoterismo occidental. Describe creencias sin afirmarlas y separa la historia de la leyenda. <a href="../">Volver al atlas</a> · <a href="./">Todas las fichas</a></footer>
</main></body></html>'''

def indice(fs):
    """f/index.html: todas las fichas en una sola página, para llegar a cualquiera en dos pasos."""
    grupos = "".join(f'<h2 id="{k}">{n}</h2><ul>' + "".join(item(ref(f["k"], f["id"], f["n"])) for f in (sorted(g, key=lambda f: f["n"]) if k in "pltx" else g)) + "</ul>"
        for k, n in GRUPO.items() if (g := [f for f in fs if f["k"] == k]))
    titulo, desc, url = "Todas las fichas · ARCANUM", f"Índice de las {len(fs)} fichas de ARCANUM: figuras, lugares, teorías, textos y cartas del tarot.", BASE + "f/"
    estilo = re.search(r"<style>.*?</style>", pagina(fs[0], {}), re.S).group(0).replace("</style>", "main{max-width:1000px}ul{columns:3 230px;column-gap:28px}li{break-inside:avoid}h2{font-size:14px;scroll-margin-top:16px}</style>")
    return f'''<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{titulo}</title><meta name="description" content="{desc}"><link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="ARCANUM"><meta property="og:title" content="{titulo}"><meta property="og:description" content="{desc}"><meta property="og:url" content="{url}"><meta property="og:image" content="{BASE}icons/og.png">
<meta name="theme-color" content="#07060a"><link rel="icon" href="../icons/icon.svg">
{estilo}</head>
<body><main><nav class="ruta" aria-label="Ruta de navegación"><a href="../">ARCANUM</a> <span aria-hidden="true">›</span> Todas las fichas</nav>
<h1>Todas las fichas</h1><p class="lead">{desc}</p>
{grupos}
<footer>ARCANUM, atlas de investigación del esoterismo occidental. <a href="../">Volver al atlas</a></footer>
</main></body></html>'''

def imagen(f, ruta):
    from PIL import Image, ImageDraw, ImageFont
    W, H = 1200, 630
    im = Image.new("RGB", (W, H), (7, 6, 10)); d = ImageDraw.Draw(im)
    oro, claro, tinta, gris = (217, 178, 92), (243, 213, 140), (233, 223, 200), (169, 157, 132)
    d.rectangle([28, 28, W - 29, H - 29], outline=oro, width=2); d.rectangle([40, 40, W - 41, H - 41], outline=(110, 90, 50), width=1)
    cx, cy, r = 1040, 150, 54
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=oro, width=3)
    d.polygon([(cx, cy - 40), (cx + 35, cy + 22), (cx - 35, cy + 22)], outline=oro, width=3)
    d.ellipse([cx - 12, cy - 6, cx + 12, cy + 18], outline=oro, width=3); d.ellipse([cx - 4, cy + 2, cx + 4, cy + 10], fill=claro)
    mono = lambda s: ImageFont.truetype(str(FUENTES / "consola.ttf"), s)
    gar = lambda s, b=False: ImageFont.truetype(str(FUENTES / ("GARABD.TTF" if b else "GARA.TTF")), s)
    d.text((90, 96), (f["tipo"] + (" · " + f["etq"] if f["etq"] else "")).upper(), font=mono(24), fill=oro)
    # nombre en una o dos líneas
    tam = 92
    while tam > 50:
        fn = gar(tam, True); pal = f["n"].split(); lineas, act = [], ""
        for w in pal:
            prueba = (act + " " + w).strip()
            if d.textlength(prueba, font=fn) <= 880: act = prueba
            else: lineas.append(act); act = w
        lineas.append(act)
        if len(lineas) <= 2: break
        tam -= 8
    y = 160
    for ln in lineas: d.text((88, y), ln, font=fn, fill=claro); y += int(tam * 1.08)
    fs = gar(36); sub, linea = f["sub"], ""
    sub_l = []
    for w in sub.split():
        pr = (linea + " " + w).strip()
        if d.textlength(pr, font=fs) <= 1000: linea = pr
        else: sub_l.append(linea); linea = w
    sub_l.append(linea)
    for ln in sub_l[:2]: d.text((90, y + 14), ln, font=fs, fill=tinta); y += 46
    if f.get("kw"): d.text((90, y + 30), f["kw"], font=gar(32), fill=gris)
    d.text((90, H - 96), "ARCANUM · ATLAS DE LO OCULTO", font=mono(22), fill=gris)
    im.save(ruta, "JPEG", quality=82, optimize=True, progressive=True)

def main():
    fs, refs = fichas()
    (RAIZ / "f").mkdir(exist_ok=True); (RAIZ / "og").mkdir(exist_ok=True)
    hfile = RAIZ / "og" / "hashes.json"; hashes = json.loads(hfile.read_text()) if hfile.exists() else {}
    nuevas = 0; vivos = set()
    for f in fs:
        nom = f'{f["k"]}-{f["id"]}'; vivos.add(nom)
        (RAIZ / "f" / f"{nom}.html").write_text(pagina(f, refs), encoding="utf8", newline="\n")
        h = hashlib.sha1((f["tipo"] + f["etq"] + f["n"] + f["sub"] + f.get("kw", "")).encode()).hexdigest()[:12]
        jpg = RAIZ / "og" / f"{nom}.jpg"
        if hashes.get(nom) != h or not jpg.exists():
            imagen(f, jpg); hashes[nom] = h; nuevas += 1
    for viejo in (RAIZ / "f").glob("*.html"):
        if viejo.stem not in vivos and viejo.stem != "index": viejo.unlink()
    (RAIZ / "f" / "index.html").write_text(indice(fs), encoding="utf8", newline="\n")
    for viejo in (RAIZ / "og").glob("*.jpg"):
        if viejo.stem not in vivos: viejo.unlink(); hashes.pop(viejo.stem, None)
    hfile.write_text(json.dumps(hashes, sort_keys=True, indent=0), encoding="utf8")
    urls = [BASE, BASE + "f/"] + [f"{BASE}f/{n}.html" for n in sorted(vivos)]
    (RAIZ / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + "".join(f"<url><loc>{u}</loc></url>\n" for u in urls) + "</urlset>\n", encoding="utf8")
    (RAIZ / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n", encoding="utf8")
    (RAIZ / "f" / "index.json").write_text(json.dumps(sorted(vivos)), encoding="utf8")
    print(f"{len(fs)} páginas · {nuevas} imágenes nuevas · sitemap con {len(urls)} direcciones")

if __name__ == "__main__": main()
