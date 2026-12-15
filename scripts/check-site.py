#!/usr/bin/env python3
"""Check the built site in _site/: no external requests, one h1 and one main,
skip link, lang, no broken internal links.
Usage: scripts/check-site.py [--public] [dir]
--public: also check the deployed version (SITE_MODE=public build): no
placeholders, no about page or links to it, translation notice on /de/ pages."""
import sys, re, pathlib
from html.parser import HTMLParser
from urllib.parse import urlparse

args = [a for a in sys.argv[1:] if a != "--public"]
PUBLIC = "--public" in sys.argv[1:]
root = pathlib.Path(args[0] if args else "_site")
PREFIX = "/de-escalation/"
LINK_HOSTS = {"doi.org", "pubmed.ncbi.nlm.nih.gov", "fgz-risc.de", "mpadge.eu", "signal.me", "bsky.app"}  # outbound reference links only

class P(HTMLParser):
    def __init__(s):
        super().__init__(); s.tags = []; s.links = []; s.ids = set(); s.idlist = []; s.controls = []; s.lang = None
    def handle_starttag(s, t, a):
        d = dict(a); s.tags.append(t)
        if t == "html": s.lang = d.get("lang")
        if "id" in d: s.ids.add(d["id"]); s.idlist.append(d["id"])
        if "aria-controls" in d: s.controls.append(d["aria-controls"])
        for k in ("href", "src", "action", "data", "poster"):
            if k in d: s.links.append((t, k, d[k]))

pages = {}
errors = []
for f in sorted(root.rglob("*.html")):
    p = P(); p.feed(f.read_text()); pages[f] = p

def target(href, src):
    """Map a root-relative URL (with prefix) to a file in root."""
    path = urlparse(href).path[len(PREFIX):]
    t = root / path
    return t / "index.html" if (t.is_dir() or href.endswith("/")) else t

for f, p in pages.items():
    rel = f.relative_to(root)
    is404 = rel.name == "404.html"
    if not p.lang: errors.append(f"{rel}: no lang")
    if re.search(r"undefined|\[object Object\]", f.read_text()):
        errors.append(f"{rel}: stray 'undefined' or '[object Object]' in output (a shortcode returned nothing?)")
    for i in sorted({i for i in p.idlist if p.idlist.count(i) > 1}):
        errors.append(f"{rel}: duplicate id {i}")
    for c in p.controls:
        if c not in p.ids: errors.append(f"{rel}: aria-controls points to missing id {c}")
    if p.tags.count("h1") != 1: errors.append(f"{rel}: {p.tags.count('h1')} h1")
    if p.tags.count("main") != 1: errors.append(f"{rel}: {p.tags.count('main')} main")
    if not is404 and ("main" not in p.ids or ("a", "href", "#main") not in p.links):
        errors.append(f"{rel}: skip link or #main missing")
    for t, k, v in p.links:
        u = urlparse(v)
        # Figures are inlined as data URIs (no separate image request).
        if t == "img" and k == "src" and re.match(r"data:image/(png|svg\+xml);base64,", v):
            continue
        # Reference links to DOIs are plain links, not requests made by the page.
        if t == "a" and k == "href" and u.scheme == "https" and u.hostname in LINK_HOSTS:
            continue
        if u.scheme or v.startswith("//"):
            errors.append(f"{rel}: external {k}={v}"); continue
        if v.startswith("#"):
            if v[1:] not in p.ids: errors.append(f"{rel}: missing anchor {v}")
            continue
        if not v.startswith(PREFIX):
            errors.append(f"{rel}: link without prefix {v}"); continue
        tf = target(v, rel)
        if not tf.exists(): errors.append(f"{rel}: broken {v}"); continue
        if u.fragment and tf.suffix == ".html":
            tp = pages.get(tf)
            if tp and u.fragment not in tp.ids: errors.append(f"{rel}: missing anchor {v}")

if PUBLIC:
    for f in pages:
        rel = f.relative_to(root); text = f.read_text()
        if re.search(r"data-placeholder|Placeholder:|Platzhalter:", text):
            errors.append(f"{rel}: placeholder in the public build")
        if re.search(r'href="[^"]*/about/?"', text):
            errors.append(f"{rel}: link to the about page, which is not public")
        if rel.parts[0] == "de" and "data-translation-notice" not in text:
            errors.append(f"{rel}: German page without the translation notice")
    if (root / "about").exists() or (root / "de" / "about").exists():
        errors.append("about page was built in the public build")

# External references inside CSS (url(), @import).
for css in root.rglob("*.css"):
    for m in re.findall(r"(?:url\(|@import\s+)['\"]?([^'\")\s]+)", css.read_text()):
        if re.match(r"(https?:)?//", m): errors.append(f"{css.relative_to(root)}: external {m}")
        elif not m.startswith("data:") and not (css.parent / m).exists():
            errors.append(f"{css.relative_to(root)}: missing {m}")

print(f"{len(pages)} pages checked")
for e in errors: print("FAIL", e)
if not errors: print("OK")
sys.exit(1 if errors else 0)
