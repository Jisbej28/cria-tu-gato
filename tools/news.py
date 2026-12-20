#!/usr/bin/env python3
"""Arma news.json: 10 titulares del día (5 economía + 5 tecnología) para Gatoworld.

Lo ejecuta GitHub Actions todas las mañanas (ver .github/workflows/noticias.yml).
Solo usa la biblioteca estándar de Python. Lee una lista fija de feeds RSS públicos,
guarda solo título, enlace, fuente, fecha, un extracto corto y la URL de la imagen
que el propio medio publica en su feed. Nada más se copia del sitio del medio.

Uso: python3 tools/news.py news.json [--force]
  Sin --force solo actualiza si ya son las 8:00 en Chile y la edición de hoy no existe.
"""
import html
import json
import re
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
from urllib.parse import urlsplit
from zoneinfo import ZoneInfo

try:
    TZ = ZoneInfo("America/Santiago")
except Exception:  # Windows sin base de zonas horarias: aproximación del horario chileno
    TZ = None


def chile_now():
    if TZ:
        return datetime.now(TZ)
    u = datetime.now(timezone.utc)
    off = -3 if (u.month >= 9 or u.month <= 3) else -4
    return u.astimezone(timezone(timedelta(hours=off)))
UA = "Mozilla/5.0 (compatible; GatoworldNews/1.0; +https://github.com/Jisbej28/cria-tu-gato)"
MAX_BYTES = 3_000_000
PER_CAT = 5

MAX_PER_SOURCE = 2
WINDOW_H = 96

TECH = re.compile(r"(inteligencia artificial|\bIA\b|tecnol|digital|ciber|hacke|software|internet|\bchips?\b|semiconduct|"
                  r"Apple|Google|Microsoft|Meta\b|OpenAI|Nvidia|Amazon|Tesla|SpaceX|Samsung|robot|móvil|smartphone|iPhone|"
                  r"Android|algoritm|cripto|bitcoin|startup|redes sociales|TikTok|satélite|cohete|espacial|videojuego|"
                  r"ordenador|computador|la nube|\b5G\b|datos personales|ciberataque|chatbot|ChatGPT|Gemini)", re.I)
ECON = re.compile(r"(econom|inflaci|arancel|dólar|bolsa|mercado|petróleo|banco|\bPIB\b|recesi|comercio|exporta|import|"
                  r"empleo|desempleo|salari|impuesto|deuda|\bFMI\b|Banco Mundial|Reserva Federal|\bFed\b|inversi|"
                  r"empresa|precio|tarifa|cobre|litio|materias primas|finanz|Wall Street|criptomoneda)", re.I)

# (categoría, medio, URL del feed, dominios permitidos para los enlaces, filtro de tema o None)
FEEDS = [
    ("eco", "France 24", "https://www.france24.com/es/econom%C3%ADa/rss", ("france24.com",), None),
    ("eco", "DW", "https://rss.dw.com/xml/rss-sp-eco", ("dw.com",), None),
    ("eco", "BBC Mundo", "https://feeds.bbci.co.uk/mundo/rss.xml", ("bbc.com", "bbc.co.uk"), ECON),
    ("eco", "El País", "https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/economia/portada", ("elpais.com",), None),
    ("tec", "BBC Mundo", "https://feeds.bbci.co.uk/mundo/rss.xml", ("bbc.com", "bbc.co.uk"), TECH),
    ("tec", "El País", "https://feeds.elpais.com/mrss-s/pages/ep/site/elpais.com/section/tecnologia/portada", ("elpais.com",), None),
    ("tec", "Xataka", "https://www.xataka.com/feedburner.xml", ("xataka.com",), TECH),
    ("tec", "El Mundo", "https://e00-elmundo.uecdn.es/elmundo/rss/navegante.xml", ("elmundo.es",), None),
]
# imágenes solo desde los servidores de los medios (deben coincidir con la CSP de la app)
IMG_HOSTS = ("imagenes.elpais.com", "s.france24.com", "e00-elmundo.uecdn.es", "i.blogs.es", "ichef.bbci.co.uk")

NS = {
    "media": "http://search.yahoo.com/mrss/",
    "content": "http://purl.org/rss/1.0/modules/content/",
}


def host_ok(url, allowed):
    try:
        p = urlsplit(url)
    except ValueError:
        return False
    if p.scheme != "https" or p.username or p.password or len(url) > 600:
        return False
    h = (p.hostname or "").lower()
    if isinstance(allowed, str):
        allowed = (allowed,)
    return any(h == a or h.endswith("." + a) for a in allowed)


def clean(text, limit):
    text = html.unescape(re.sub(r"<[^>]+>", " ", text or ""))
    text = re.sub(r"[\x00-\x1f\x7f​-‏‪-‮]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    if len(text) > limit:
        cut = text[:limit].rsplit(" ", 1)[0]
        text = cut.rstrip(" ,.;:") + "…"
    return text


def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/rss+xml, application/xml;q=0.9, */*;q=0.5"})
    with urllib.request.urlopen(req, timeout=25) as r:
        data = r.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        raise ValueError("feed demasiado grande")
    if b"<!ENTITY" in data[:4000]:
        raise ValueError("el feed declara entidades; se descarta por seguridad")
    return data


def image_of(item, desc_html):
    cands = []
    for tag in ("media:content", "media:thumbnail"):
        for el in item.findall(tag, NS):
            if el.get("url") and (el.get("medium") in (None, "image") or (el.get("type") or "").startswith("image")):
                cands.append(el.get("url"))
    for el in item.findall("enclosure"):
        if (el.get("type") or "").startswith("image") and el.get("url"):
            cands.append(el.get("url"))
    cands += re.findall(r'<img[^>]+src="([^"]+)"', desc_html or "")
    for u in cands:
        u = html.unescape(u.strip())
        if host_ok(u, IMG_HOSTS):
            return u
    return ""


_cache = {}


def parse(cat, source, url, link_domain, topic):
    if url not in _cache:
        _cache[url] = fetch(url)
    root = ET.fromstring(_cache[url])
    out = []
    for item in root.iter("item"):
        title = clean(item.findtext("title"), 180)
        link = (item.findtext("link") or "").strip()
        if not title or not host_ok(link, link_domain):
            continue
        if topic and not topic.search(title + " " + (item.findtext("description") or "")[:400]):
            continue
        date = None
        raw = item.findtext("pubDate") or item.findtext("{http://purl.org/dc/elements/1.1/}date")
        if raw:
            try:
                date = parsedate_to_datetime(raw)
            except (TypeError, ValueError):
                try:
                    date = datetime.fromisoformat(raw.strip().replace("Z", "+00:00"))
                except ValueError:
                    date = None
        if date and date.tzinfo is None:
            date = date.replace(tzinfo=timezone.utc)
        desc_html = item.findtext("description") or item.findtext("content:encoded", namespaces=NS) or ""
        out.append({
            "c": cat, "t": title, "s": source, "u": link,
            "d": date.astimezone(timezone.utc).isoformat() if date else "",
            "x": clean(desc_html, 220),
            "i": image_of(item, desc_html),
            "_ts": date.timestamp() if date else 0,
        })
    return out


def pick(items, now):
    """5 por categoría, alternando medios (máx. 2 por medio), de lo más reciente."""
    seen, result = set(), []
    for cat in ("eco", "tec"):
        pool = [i for i in items if i["c"] == cat]
        recent = [i for i in pool if i["_ts"] and now.timestamp() - i["_ts"] < WINDOW_H * 3600]
        if len(recent) >= PER_CAT:
            pool = recent
        by_src = {}
        for i in sorted(pool, key=lambda i: -i["_ts"]):
            by_src.setdefault(i["s"], []).append(i)
        chosen, count = [], {}
        for cap in (MAX_PER_SOURCE, PER_CAT):          # si faltan, se relaja el tope por medio
            while len(chosen) < PER_CAT and any(by_src[s] and count.get(s, 0) < cap for s in by_src):
                for src in sorted(by_src, key=lambda s: -(by_src[s][0]["_ts"] if by_src[s] else 0)):
                    if not by_src[src] or count.get(src, 0) >= cap:
                        continue
                    i = by_src[src].pop(0)
                    key = re.sub(r"\W+", "", i["t"].lower())[:60]
                    if key in seen:
                        continue
                    seen.add(key)
                    chosen.append(i)
                    count[src] = count.get(src, 0) + 1
                    if len(chosen) >= PER_CAT:
                        break
        result += sorted(chosen, key=lambda i: -i["_ts"])
    for i in result:
        i.pop("_ts", None)
    return result


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    path, force = sys.argv[1], "--force" in sys.argv
    now = chile_now()
    edition = (now - timedelta(hours=8)).date().isoformat()   # cambia a las 8:00 de Chile
    try:
        with open(path, encoding="utf-8") as f:
            current = json.load(f).get("date", "")
    except (OSError, ValueError, AttributeError):
        current = ""
    if not force and current >= edition:
        print(f"La edición {edition} ya existe (o aún no son las 8:00 en Chile). Nada que hacer.")
        return 0

    items, errors = [], []
    for cat, source, url, dom, topic in FEEDS:
        try:
            got = parse(cat, source, url, dom, topic)
            items += got
            print(f"ok   {source:9} {cat}: {len(got)} titulares")
        except Exception as e:  # un medio caído no debe botar la edición completa
            errors.append(f"{source} ({cat}): {e}")
            print(f"FALLO {source:9} {cat}: {e}")

    chosen = pick(items, now)
    if len([i for i in chosen if i["c"] == "eco"]) < 3 or len([i for i in chosen if i["c"] == "tec"]) < 3:
        print("No hay suficientes noticias; se conserva la edición anterior.")
        return 1
    doc = {"v": 1, "date": edition, "updated": datetime.now(timezone.utc).isoformat(timespec="seconds"), "items": chosen}
    with open(path, "w", encoding="utf-8") as f:
        json.dump(doc, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"Edición {edition}: {len(chosen)} noticias guardadas en {path}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
