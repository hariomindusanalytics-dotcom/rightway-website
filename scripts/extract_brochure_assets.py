"""
Builds the temporary website image set from images extracted out of the client PDFs.
Usage: python scripts/extract_brochure_assets.py <raw_dir> <logo_png>
Replace the outputs in public/ once the client sends original photos.
"""
import os
import sys

from PIL import Image

RAW, LOGO = sys.argv[1], sys.argv[2]
OUT = os.path.join(os.path.dirname(__file__), "..", "public")


def src(name):
    return Image.open(os.path.join(RAW, name)).convert("RGB")


def crop(im, x0, y0, x1, y1):
    w, h = im.size
    return im.crop((round(x0 * w), round(y0 * h), round(x1 * w), round(y1 * h)))


def trim(im, pad=6, tol=18):
    """Crop away empty (transparent or near-white) margins around a logo."""
    rgba = im.convert("RGBA")
    px = rgba.load()
    w, h = rgba.size
    xs, ys = [], []
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a > 24 and not (r > 255 - tol and g > 255 - tol and b > 255 - tol):
                xs.append(x)
                ys.append(y)
    if not xs:
        return rgba
    box = (max(min(xs) - pad, 0), max(min(ys) - pad, 0), min(max(xs) + pad + 1, w), min(max(ys) + pad + 1, h))
    return rgba.crop(box)


def save(im, rel, max_w=2000, q=86):
    path = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    if im.width > max_w:
        im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
    if rel.endswith(".png"):
        im.save(path, optimize=True)
    else:
        im.save(path, "WEBP", quality=q, method=6)
    print(f"{rel:48s} {im.size}")


# Factory / hero
save(crop(src("b01_00.jpg"), 0, 0.275, 1, 0.79), "images/factory/plant-exterior.webp")

# Machines (real photos)
save(src("b05_01.jpg"), "images/machines/komori-press.webp")
save(crop(src("b05_00.jpg"), 0.005, 0.385, 0.665, 0.73), "images/machines/komori-press-wide.webp")

# Mono cartons
mc = src("b06_00.jpg")
save(crop(mc, 0, 0.075, 0.665, 0.585), "images/services/mono-cartons.webp")
save(crop(mc, 0.675, 0, 1, 0.585), "images/services/mono-carton-single.webp")
save(crop(mc, 0, 0.6, 0.325, 1), "images/services/mono-carton-lying.webp")
save(crop(mc, 0.335, 0.6, 0.665, 1), "images/services/mono-carton-back.webp")
save(crop(mc, 0.675, 0.6, 1, 1), "images/services/mono-carton-open.webp")

# Brochures & leaflets
br = src("b07_00.jpg")
save(crop(br, 0, 0.1, 0.525, 1), "images/services/brochure-trifold.webp")
save(crop(br, 0.535, 0, 1, 1), "images/services/brochure-flyers.webp")

# Design & pre-press
save(crop(src("b08_00.jpg"), 0, 0.29, 0.70, 0.75), "images/services/design-prepress.webp")

# Premium finishes: product shot + close-up per finish
fin = src("b09_00.jpg")
for i, key in enumerate(["uv-coating", "lamination", "drip-off", "foil-stamping", "embossing"]):
    x0, x1 = i * 0.2 + 0.006, (i + 1) * 0.2 - 0.006
    save(crop(fin, x0, 0.36, x1, 0.71), f"images/finishes/{key}.webp")
    save(crop(fin, x0, 0.725, x1, 0.985), f"images/finishes/{key}-detail.webp")

# Labels & stickers
lb = src("b10_00.jpg")
save(crop(lb, 0, 0.14, 0.495, 0.645), "images/services/labels-printed.webp")
save(crop(lb, 0.505, 0.14, 1, 0.66), "images/services/labels-stickers.webp")
save(crop(lb, 0, 0.66, 0.165, 1), "images/services/label-face-serum.webp")
save(crop(lb, 0.17, 0.66, 0.335, 1), "images/services/label-roll.webp")

# People
save(src("b03_00.jpg"), "images/people/director.webp")
for i, n in enumerate(["b14_00", "b14_01", "b14_02", "b14_03", "b14_04", "b14_05"]):
    save(src(f"{n}.jpg"), f"images/csr/csr-{i + 1}.webp", max_w=1400)

# Accessories packaging illustration
save(src("b04_06.jpg"), "images/services/accessories.webp")

# Certifications (keep PNG for crisp edges)
for n, key in [("b13_00", "iso-9001"), ("b13_01", "iso-22000"), ("b13_02", "sedex"), ("b13_03", "gmp")]:
    p = [f for f in os.listdir(RAW) if f.startswith(n)][0]
    os.makedirs(os.path.join(OUT, "logos", "certs"), exist_ok=True)
    Image.open(os.path.join(RAW, p)).convert("RGBA").save(os.path.join(OUT, "logos", "certs", f"{key}.png"))

# Client logos
CLIENTS = [
    "iba", "avantika", "biotech", "brukem", "candours", "cubit", "dial", "ronak", "edkem", "frisch-medical",
    "makin", "ohad", "ocean", "orley", "prince-care", "prince-supplico", "ratnatris", "rednex", "saga",
    "senores", "remus", "spatz", "cera", "everest-healthcare", "intas", "cadila", "tgb", "kepler", "dyna",
    "abaris", "sanjivani", "indbest", "nutra", "agl", "bfcl", "somany", "lincoln", "mahavir", "kayura",
]
os.makedirs(os.path.join(OUT, "logos", "clients"), exist_ok=True)
for i, key in enumerate(CLIENTS):
    p = [f for f in os.listdir(RAW) if f.startswith(f"b15_{i:02d}")][0]
    im = Image.open(os.path.join(RAW, p)).convert("RGBA")
    if key == "ratnatris":  # source image holds Ratnatris + Senores side by side
        im = im.crop((0, 0, round(im.width * 0.56), im.height))
    im = trim(im)
    if im.width > 600:
        im = im.resize((600, round(im.height * 600 / im.width)), Image.LANCZOS)
    im.save(os.path.join(OUT, "logos", "clients", f"{key}.png"), optimize=True)
print("clients:", len(CLIENTS))

# Brand logo
logo = Image.open(LOGO).convert("RGBA")
os.makedirs(os.path.join(OUT, "brand"), exist_ok=True)
logo.save(os.path.join(OUT, "brand", "rightway-logo.png"), optimize=True)
logo.crop((0, 0, 240, 240)).save(os.path.join(OUT, "brand", "rightway-mark.png"), optimize=True)
