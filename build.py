#!/usr/bin/env python3
"""Build the Wood Vinegar app.

Inputs:  src/template.html   markup and styles
         src/app.js          logic and pictures
         src/i18n/en.json, zh.json (Simplified), ms.json   language packs
         src/sources.json    reference list (kept in the language of publication)
Outputs: index.html          the standalone app (open it directly, or serve with GitHub Pages)
Traditional Chinese is generated from the Simplified pack with OpenCC (pip install opencc-python-reimplemented).
The QR code in the share box is embedded with tools/make_qr.py (pip install segno).
"""
import datetime, hashlib, json, re, subprocess, sys
from pathlib import Path

root = Path(__file__).parent
APP_URL = "https://stanleywoosweeleong.github.io/woodvinegar/"


UNIT = r"(?:ml|mL|L|kg|g|t|mg|µg|μg|ppm|cm|m²|m|%|°C)"
def pairs(t):
    """Number–unit pairs and ratios in a string, e.g. ['20 ml', '100 L', '1:400']."""
    t = re.sub(r"\{[^}]*\}", "", t).replace(",", "")
    for word, sym in (("毫升", "ml"), ("公斤", "kg"), ("千克", "kg"), ("吨", "t"), ("克", "g"), ("升", "L"), ("厘米", "cm"),
                      ("平方米", "m²"), ("tan", "t"), ("liter", "L"), ("gram", "g")):
        t = re.sub(r"(\d)\s*" + word + r"(?![A-Za-z])", r"\1 " + sym, t)
    out = re.findall(r"\d+(?:\.\d+)?\s*:\s*\d+(?:\.\d+)?", t)
    out = [re.sub(r"\s", "", x) for x in out]
    out += [f"{n} {u.replace('mL', 'ml').replace('μg', 'µg')}" for n, u in re.findall(r"(\d+(?:\.\d+)?)\s*(" + UNIT + r")(?![A-Za-z])", t)]
    return sorted(out)


def shape(a, b, where):
    """Fail the build if a translation does not have the same structure as English."""
    if type(a) is not type(b) and not (isinstance(a, (int, float)) and isinstance(b, (int, float))):
        sys.exit(f"{where}: type differs")
    if isinstance(a, dict):
        if a.keys() != b.keys():
            sys.exit(f"{where}: keys differ {sorted(set(a) ^ set(b))}")
        for k in a:
            shape(a[k], b[k], f"{where}.{k}")
    elif isinstance(a, list):
        if len(a) != len(b):
            sys.exit(f"{where}: list length differs ({len(a)} vs {len(b)})")
        for i, (x, y) in enumerate(zip(a, b)):
            shape(x, y, f"{where}[{i}]")
    elif isinstance(a, str):
        # citations, numbers in ratios and placeholders must survive translation
        for pat in (r"\{[\d,\s]+\}", r"\{[a-z]\w*\}"):
            if sorted(re.findall(pat, a)) != sorted(re.findall(pat, b)):
                sys.exit(f"{where}: citation/placeholder mismatch\n  en: {a}\n  tr: {b}")
        # every number in the text (doses, ratios, years) must match English, so a mistranslated dose fails the build
        nums = lambda t: sorted(x.replace(",", "") for x in re.findall(r"\d+(?:[.,]\d+)*", re.sub(r"\{[^}]*\}", "", t)))
        if nums(a) != nums(b):
            sys.exit(f"{where}: numbers differ\n  en: {a}\n  tr: {b}")
        # each number must keep its unit, and each ratio its two sides: "20 ml in 100 L" turned into
        # "100 ml in 20 L" has the same numbers but a dose 25 times too strong, and must fail
        if pairs(a) != pairs(b):
            sys.exit(f"{where}: a dose, unit or ratio differs\n  en: {sorted(pairs(a))}\n  tr: {sorted(pairs(b))}\n  en: {a}\n  tr: {b}")
    elif a != b and isinstance(a, (int, float)):
        sys.exit(f"{where}: number differs ({a} vs {b})")


def load(name):
    return json.loads((root / "src" / "i18n" / f"{name}.json").read_text(encoding="utf-8"))


en = load("en")
packs = {"en": en}
for code, file in (("zh-Hans", "zh"), ("ms", "ms")):
    f = root / "src" / "i18n" / f"{file}.json"
    if not f.exists():  # never ship English under another language's name
        sys.exit(f"{f.name} is missing")
    packs[code] = load(file)
    shape(en, packs[code], code)

if True:
    import opencc
    cc = opencc.OpenCC("s2t")
    conv = lambda v: cc.convert(v) if isinstance(v, str) else [conv(x) for x in v] if isinstance(v, list) else {k: conv(x) for k, x in v.items()} if isinstance(v, dict) else v
    packs["zh-Hant"] = conv(packs["zh-Hans"])
    packs["zh-Hant"]["ui"]["langShort"] = "繁"
else:
    packs["zh-Hant"] = en

sources = json.loads((root / "src" / "sources.json").read_text(encoding="utf-8"))
n = len(sources)
# every reference link must be a plain https address (they become links in the app)
for i, src in enumerate(sources, 1):
    for v in (src.values() if isinstance(src, dict) else [src]):
        for u in re.findall(r"(?:https?:|javascript:|data:)[^\s\"<>]*", str(v), re.I):
            if not re.fullmatch(r"https://[A-Za-z0-9.-]+(?:/[^\s\"<>']*)?", u):
                sys.exit(f"source {i}: link is not a plain https address: {u}")
for code, p in packs.items():
    for m in re.finditer(r"\{([\d,\s]+)\}", json.dumps(p, ensure_ascii=False)):
        for x in m.group(1).split(","):
            if x.strip() and not 1 <= int(x) <= n:
                sys.exit(f"{code}: citation {x} has no source (there are {n})")

template = (root / "src" / "template.html").read_text(encoding="utf-8")
js = (root / "src" / "app.js").read_text(encoding="utf-8")
data = json.dumps(packs, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
src = json.dumps(sources, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

# version stamp: changes only when the content does, so an unchanged rebuild gives an identical index.html
cid = hashlib.sha256((template + js + data + src).encode()).hexdigest()[:7]
stamp_file = root / "src" / "build-stamp.json"
stamp = json.loads(stamp_file.read_text()) if stamp_file.exists() else {}
if stamp.get("id") != cid:
    stamp = {"id": cid, "date": datetime.date.today().isoformat()}
    stamp_file.write_text(json.dumps(stamp) + "\n")

head = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{en['ui']['appName']} · {en['ui']['tagline']}</title>
<meta name="description" content="Wood vinegar (pyroligneous acid) for farmers: how it is made and refined, the compounds in it, and how to use it on soil, crops, compost and livestock, with a dilution calculator. English, Chinese and Malay. Works offline. By Woo Brothers.">
<meta name="theme-color" content="#5A3210">
<meta property="og:type" content="website">
<meta property="og:url" content="{APP_URL}">
<meta property="og:site_name" content="Wood Vinegar">
<meta property="og:title" content="Wood Vinegar · 木醋液 · Cuka Kayu">
<meta property="og:description" content="How wood vinegar is made, what is in it, and how to use it safely on the farm. Free, and works offline.">
<meta property="og:image" content="{APP_URL}icons/wood-vinegar-og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icons/wood-vinegar-favicon-64.png">
<link rel="apple-touch-icon" href="icons/wood-vinegar-apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<script>/* iPhone home-screen app: a light status bar in light mode, a see-through one (white clock over the dark header) in dark mode */
try{{var t=localStorage.getItem("wv-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");if(t==="dark")document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]').content="black-translucent";}}catch(e){{}}</script>
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Wood Vinegar">
</head>
<body>
"""
body = f"{template.rstrip()}\n\n<script>\nconst PACKS={data};\nconst SOURCES={src};\nconst BUILD={json.dumps(stamp)};\n{js}</script>\n"
out = root / "index.html"
out.write_text(head + body + "</body>\n</html>\n", encoding="utf-8")
subprocess.run([sys.executable, str(root / "tools" / "make_qr.py"), APP_URL, str(out), str(root / "qr.svg")], check=True)
print(f"built index.html ({out.stat().st_size // 1024} KB), {len(packs)} languages, {n} sources")
