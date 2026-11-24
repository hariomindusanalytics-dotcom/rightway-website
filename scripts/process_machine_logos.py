"""Trim the client-supplied machine-brand logos (source-assets/machine-logos/) for the infrastructure page.

Run from rightway-web/:  python scripts/process_machine_logos.py   (needs only Pillow)

Each logo is cropped to its artwork (plus a small margin), Boxtech's 1px grey frame is
dropped, and the result is saved to public/logos/machines/<slug>.png at up to 480x160.
Logos that came with a white backdrop keep it (they sit on white tiles); transparent
ones stay transparent. Prints the width/height to paste into content/infrastructure.ts.
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "source-assets" / "machine-logos"  # originals stay outside public/ so they aren't deployed
OUT = ROOT / "public" / "logos" / "machines"

# brand (as in content/infrastructure.ts) -> (source file, output slug, px of frame to drop)
LOGOS = {
    "Komori": ("komori logo.png", "komori", 0),
    "Heidelberg": ("heidelberg.png", "heidelberg", 0),
    "Bobst": ("BOBST_Logo.png", "bobst", 0),
    "Gallus": ("gallus.png", "gallus", 0),
    "DGM": ("dgm.png", "dgm", 0),
    "Boxtech": ("boxtech.png", "boxtech", 3),
    "Cartonal": ("Cartonal in Bright Blue.png", "cartonal", 0),
    "Maxima": ("MAXIMA\N{REGISTERED SIGN} Orange Logo.png", "maxima", 0),
    "Wohlenberg": ("wohlenberg.png", "wohlenberg", 0),
    "Sigma": ("sigma.jfif", "sigma", 0),
    "UNQ Graphic": ("unq.jfif", "unq-graphic", 0),
    "Pratham": ("Pratham Technologies Gold Emblem.png", "pratham", 0),
    "HP": ("hp.png", "hp", 0),
}


def ink_bbox(im: Image.Image, transparent: bool):
    if transparent:
        mask = im.getchannel("A").point(lambda v: 255 if v > 12 else 0)
    else:
        # anything clearly darker than the white backdrop (ignores faint JPEG noise)
        r, g, b = (ch.point(lambda v: 255 if v < 235 else 0) for ch in im.convert("RGB").split())
        mask = Image.merge("RGB", (r, g, b)).convert("L").point(lambda v: 255 if v else 0)
    return mask.getbbox()


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for brand, (src, slug, frame) in LOGOS.items():
        im = Image.open(SRC / src).convert("RGBA")
        if frame:
            im = im.crop((frame, frame, im.width - frame, im.height - frame))
        transparent = im.getchannel("A").getextrema()[0] < 128
        x0, y0, x1, y1 = ink_bbox(im, transparent)
        pad = round(max(x1 - x0, y1 - y0) * 0.03)
        im = im.crop((max(0, x0 - pad), max(0, y0 - pad), min(im.width, x1 + pad), min(im.height, y1 + pad)))
        if not transparent:
            im = im.convert("RGB")
        im.thumbnail((480, 160), Image.LANCZOS)
        im.save(OUT / f"{slug}.png", optimize=True)
        size = (OUT / f"{slug}.png").stat().st_size // 1024
        print(f'  "{brand}": {{ src: "/logos/machines/{slug}.png", width: {im.width}, height: {im.height} }},  // {size} KB')


if __name__ == "__main__":
    main()
