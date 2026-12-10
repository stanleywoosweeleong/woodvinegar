"""Draw the app icons (a bottle of amber wood vinegar with a green cap) and the link-preview image."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

out = Path(__file__).resolve().parent.parent / "icons"
out.mkdir(exist_ok=True)
BG, GLASS, LIQ, CAP, DROP = "#5A3210", "#F3D9A8", "#D9902B", "#2F6B2A", "#FFF3DC"


def icon(size, pad=0.0, radius=0.22):
    S = 1024
    im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * radius), fill=BG)
    k = (1 - 2 * pad)
    o = S * pad
    P = lambda pts: [(o + x * S / 64 * k, o + y * S / 64 * k) for x, y in pts]
    d.polygon(P([(24, 14), (40, 14), (40, 22), (46, 30), (46, 52), (42, 56), (22, 56), (18, 52), (18, 30), (24, 22)]), fill=GLASS)
    d.polygon(P([(19, 36), (45, 36), (45, 52), (41, 56), (23, 56), (19, 52)]), fill=LIQ)
    d.rounded_rectangle([*P([(23, 9)])[0], *P([(41, 16)])[0]], radius=int(S / 64 * 2 * k), fill=CAP)
    cx, cy = P([(32, 46)])[0]
    r = S / 64 * 4 * k
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=DROP)
    d.polygon([(cx - r * .95, cy - r * .3), (cx + r * .95, cy - r * .3), (cx, cy - r * 2.3)], fill=DROP)
    return im.resize((size, size), Image.LANCZOS)


icon(192).save(out / "wood-vinegar-icon-192.png")
icon(512).save(out / "wood-vinegar-icon-512.png")
icon(512, pad=0.12, radius=0).save(out / "wood-vinegar-icon-maskable-512.png")
icon(180, radius=0).convert("RGB").save(out / "wood-vinegar-apple-touch-icon.png")
icon(64).save(out / "wood-vinegar-favicon-64.png")

og = Image.new("RGB", (1200, 630), "#F6F1E7")
og.paste(icon(420), (70, 105), icon(420))
d = ImageDraw.Draw(og)
def font(names, size):
    for n in names:
        try:
            return ImageFont.truetype(n, size)
        except OSError:
            pass
    return ImageFont.load_default()
big = font(["DejaVuSans-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"], 78)
cjk = font(["/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc", "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc", "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc"], 64)
small = font(["DejaVuSans.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"], 34)
d.text((550, 170), "Wood Vinegar", font=big, fill="#241B12")
d.text((550, 270), "木醋液 · Cuka Kayu", font=cjk, fill="#8A4B12")
d.text((550, 380), "Make it · Know it · Use it", font=small, fill="#5E5245")
d.text((550, 430), "Free, works offline", font=small, fill="#5E5245")
og.save(out / "wood-vinegar-og-image.png")
print("icons written to", out)
