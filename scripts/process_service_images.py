"""Turn the client-supplied service images (source-assets/services/) into web-ready WebP.

Run from rightway-web/:  python scripts/process_service_images.py   (needs only Pillow)

Note: the source folder was sent to the Recycle Bin on 2026-11-23 once its output was in
public/images/services/. Restore it (or put new client images) at source-assets/services/
with the same file names before re-running.

- Removes the Gemini sparkle watermark from the three 1024x1024 exports that carry it
  (the mark is a white overlay at a fixed spot: its alpha shape is measured on the flat
  backdrop of one image, then un-blended from each image with a fitted strength).
- White-background carton mockups are re-framed on a square canvas at a consistent
  product size so the "Carton styles" grid looks even.
- The mono-carton hero is framed on a wide canvas so the boxes survive every crop the
  site uses (4:3 page hero, 2:1 / 16:11 listing cards).
- The bottle-label shot is widened to 3:2 for the label-type cards by extending its
  backdrop sideways.
"""
import math
from pathlib import Path
from statistics import median

from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "source-assets" / "services"
OUT = ROOT / "public" / "images" / "services"

WM_BOX = (868, 868, 940, 940)  # x0, y0, x1, y1 around the sparkle in 1024² Gemini exports


def load(name: str) -> Image.Image:
    return Image.open(SRC / name).convert("RGB")


def save(im: Image.Image, rel: str, max_side: int | None = None, quality: int = 82) -> None:
    if max_side and max(im.size) > max_side:
        im = im.copy()
        im.thumbnail((max_side, max_side), Image.LANCZOS)
    path = OUT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path, "WEBP", quality=quality, method=6)
    print(f"{rel:34s} {im.size[0]}x{im.size[1]}  {path.stat().st_size // 1024} KB")


# ---------- watermark ----------

def coons_fill(px, box):
    """Smooth surface spanning the box, interpolated from the pixels just outside it."""
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    c00, c10, c01, c11 = px[x0 - 1, y0 - 1], px[x1, y0 - 1], px[x0 - 1, y1], px[x1, y1]
    fill = {}
    for j in range(h):
        v = j / (h - 1)
        for i in range(w):
            u = i / (w - 1)
            top, bot = px[x0 + i, y0 - 1], px[x0 + i, y1]
            left, right = px[x0 - 1, y0 + j], px[x1, y0 + j]
            fill[i, j] = tuple(
                (1 - v) * top[c] + v * bot[c] + (1 - u) * left[c] + u * right[c]
                - ((1 - u) * (1 - v) * c00[c] + u * (1 - v) * c10[c] + (1 - u) * v * c01[c] + u * v * c11[c])
                for c in range(3)
            )
    return fill


def dilate(cells: set, r: int) -> set:
    return {(i + di, j + dj) for i, j in cells for di in range(-r, r + 1) for dj in range(-r, r + 1)}


def watermark_template(name: str) -> dict:
    """Alpha of the sparkle, measured on an image whose backdrop under it is flat."""
    x0, y0, x1, y1 = WM_BOX
    px = load(name).load()
    raw = {}
    for (i, j), b in coons_fill(px, WM_BOX).items():
        o = px[x0 + i, y0 + j]
        raw[i, j] = sum((o[c] - b[c]) / max(255 - b[c], 1) for c in range(3)) / 3
    # keep the largest connected blob of clearly-raised pixels (the sparkle), drop noise
    core, seen, best = {k for k, v in raw.items() if v >= 0.08}, set(), set()
    for start in core:
        if start in seen:
            continue
        blob, stack = set(), [start]
        while stack:
            k = stack.pop()
            if k in seen or k not in core:
                continue
            seen.add(k)
            blob.add(k)
            stack += [(k[0] + 1, k[1]), (k[0] - 1, k[1]), (k[0], k[1] + 1), (k[0], k[1] - 1)]
        best = max(best, blob, key=len)
    # grow by 2px to pick up the anti-aliased rim
    return {k: raw[k] for k in dilate(best, 2) if k in raw and raw[k] > 0.01}


def unblend(im: Image.Image, alpha: dict, scale: float) -> Image.Image:
    im = im.copy()
    px = im.load()
    x0, y0 = WM_BOX[:2]
    for (i, j), a in alpha.items():
        a = min(a * scale, 0.95)
        o = px[x0 + i, y0 + j]
        px[x0 + i, y0 + j] = tuple(max(0, min(255, round((o[c] - a * 255) / (1 - a)))) for c in range(3))
    return im


def remove_watermark(im: Image.Image, alpha: dict) -> Image.Image:
    """Un-blend the sparkle, with its strength fitted so it matches the surrounding backdrop."""
    x0, y0 = WM_BOX[:2]
    src = im.load()
    lum = lambda p: sum(p) / 3  # noqa: E731
    ring = [k for k in dilate(set(alpha), 6) - set(alpha) if 0 <= k[0] < 72 and 0 <= k[1] < 72]
    ref = median(lum(src[x0 + i, y0 + j]) for i, j in ring)
    # ignore artwork under/around the mark (e.g. dieline strokes): only backdrop-toned pixels count
    backdrop = lambda k: abs(lum(src[x0 + k[0], y0 + k[1]]) - ref) < 25  # noqa: E731
    ring = [k for k in ring if backdrop(k)]
    inner = [k for k, a in alpha.items() if a >= 0.15]

    def residual(scale: float) -> float:
        px = unblend(im, alpha, scale).load()
        vals = [lum(px[x0 + i, y0 + j]) for i, j in inner if lum(src[x0 + i, y0 + j]) > ref - 25]
        return sum(vals) / len(vals) - sum(lum(px[x0 + i, y0 + j]) for i, j in ring) / len(ring)

    scale = min((s / 20 for s in range(10, 41)), key=lambda s: abs(residual(s)))
    print(f"  watermark strength x{scale:.2f}")
    return unblend(im, alpha, scale)


# ---------- framing ----------

def border_colour(im: Image.Image) -> tuple[int, int, int]:
    w, h = im.size
    px = im.load()
    edge = [px[x, 0] for x in range(w)] + [px[x, h - 1] for x in range(w)]
    edge += [px[0, y] for y in range(h)] + [px[w - 1, y] for y in range(h)]
    return tuple(int(median(p[c] for p in edge)) for c in range(3))


def frame(im: Image.Image, size: tuple[int, int], fit: tuple[int, int], thr: int = 248, grow: float = 0.05) -> Image.Image:
    """Crop to the product (plus a little of its own backdrop) and centre it on a canvas."""
    r, g, b = (ch.point(lambda v: 255 if v < thr else 0) for ch in im.split())
    x0, y0, x1, y1 = ImageChops.lighter(ImageChops.lighter(r, g), b).getbbox()
    gx, gy = int((x1 - x0) * grow), int((y1 - y0) * grow)
    crop = im.crop((max(0, x0 - gx), max(0, y0 - gy), min(im.width, x1 + gx), min(im.height, y1 + gy)))
    s = min(fit[0] / crop.width, fit[1] / crop.height, 1.0)
    crop = crop.resize((round(crop.width * s), round(crop.height * s)), Image.LANCZOS)
    canvas = Image.new("RGB", size, border_colour(im))
    canvas.paste(crop, ((size[0] - crop.width) // 2, (size[1] - crop.height) // 2))
    return canvas


def widen(im: Image.Image, width: int) -> Image.Image:
    """Extend a backdrop sideways by repeating its (vertically smoothed) edge columns."""
    w, h = im.size
    px = im.load()
    kernel = [math.exp(-0.5 * (d / 8.0) ** 2) for d in range(-24, 25)]
    ksum = sum(kernel)

    def edge_strip(xs: range, pad: int) -> Image.Image:
        col = [tuple(sum(px[x, y][c] for x in xs) / len(xs) for c in range(3)) for y in range(h)]
        smooth = []
        for y in range(h):
            acc = [0.0, 0.0, 0.0]
            for k, d in zip(kernel, range(-24, 25)):
                p = col[min(h - 1, max(0, y + d))]
                for c in range(3):
                    acc[c] += k * p[c]
            smooth.append(tuple(round(a / ksum) for a in acc))
        strip = Image.new("RGB", (1, h))
        strip.putdata(smooth)
        return strip.resize((pad, h), Image.NEAREST)

    pad_l = (width - w) // 2
    pad_r = width - w - pad_l
    out = Image.new("RGB", (width, h))
    out.paste(edge_strip(range(0, 4), pad_l), (0, 0))
    out.paste(im, (pad_l, 0))
    out.paste(edge_strip(range(w - 4, w), pad_r), (pad_l + w, 0))
    return out


def main() -> None:
    # The "extra box" image is no longer shown on the site, but its flat backdrop is where the
    # watermark alpha is measured, so it is still needed as an input.
    alpha = watermark_template("extra box for monocarton.png")

    # Mono cartons (client calls the tuck box "Reverse Tucking Flap Box")
    save(frame(load("monocarton bottom lock.png"), (2000, 1000), (1200, 820)), "mono-cartons/hero.webp")
    save(remove_watermark(load("monocarton REGULAR TUCKING FLAP - BOX.png"), alpha), "mono-cartons/reverse-tuck.webp", 1000)
    for src, dst in [
        ("monocarton bottom lock.png", "bottom-lock"),
        ("monocarton gable top box.png", "gable-top"),
        ("monocarton display box.png", "display"),
        ("monocarton hang tab box.png", "hang-tab"),
        ("monocarton tray and sleeve box.png", "tray-sleeve"),
        ("monocarton window box.png", "window"),
    ]:
        save(frame(load(src), (1000, 1000), (820, 820)), f"mono-cartons/{dst}.webp")

    # Labels & stickers
    save(load("label main photo.jfif"), "labels/hero.webp", quality=88)
    save(load("roll labels.png"), "labels/roll.webp", 1200)
    save(load("Sticker Sheet label.png"), "labels/sheet.webp", 1200)
    save(widen(remove_watermark(load("BOTTLE LABEL.png"), alpha), 1536), "labels/bottle.webp", 1200)

    # Brochures
    save(load("brochure main photo.png"), "brochures/hero.webp", 1600)
    for src, dst in [
        ("brochure bifold.png", "bi-fold"),
        ("brochure tri fold.png", "tri-fold"),
        ("brochure gate fold.png", "gate-fold"),
    ]:
        save(load(src), f"brochures/{dst}.webp", 1200)

    # Other packaging solutions
    for src, dst in [
        ("catch cover.png", "catch-cover"),
        ("Insert Showcase.png", "inserts"),
        ("Flyer Display.png", "flyers"),
    ]:
        save(load(src), f"other-packaging/{dst}.webp", 1200)


if __name__ == "__main__":
    main()
