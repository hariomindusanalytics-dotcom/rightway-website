"""Build the home-hero carton film (public/videos/hero-carton-*) from the client's 16:9 source.

Run from rightway-web/:  python scripts/process_hero_video.py   (needs Pillow and ffmpeg on PATH)

Source: source-assets/hero-video/hero-source-final.mp4 — the client's final Clipchamp export of the Veo clip
(sharpened): 1920x1080, 10 s, carton on the right, light-grey vignetted backdrop, Veo sparkle watermark
bottom-right. Clipchamp padded the 24 fps footage to 30 fps by repeating every 5th frame and wrote no
colour tags (it encodes BT.709). Older clips and encodes were removed; this is the only source.

1. Drop the repeated frames (back to the clean 24 fps cadence, no judder), square-crop around the carton
   and remove the sparkle watermark (delogo).
2. Flat-field: divide every frame by a smooth map of the empty backdrop (measured on frame 0 with the
   carton masked out) so the grey vignette turns pure white while the carton and its floor shadow keep
   their contrast. The site composites the film with mix-blend-mode: multiply, so white = invisible.
3. Seamless loop: stop at the cream bloom (frame 218, before the rotated blank carton appears) and
   cross-fade its last 0.5 s into the opening plain-carton frames; the output starts right after them.
4. Encode 1080 (desktop) and 720 (phones) as WebM/VP9 + MP4/H.264 without audio, plus a poster
   (first frame) and a still of the finished carton for reduced motion.
"""
import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "source-assets" / "hero-video" / "hero-source-final.mp4"
OUT = ROOT / "public" / "videos" / "hero-carton"

FPS = 24                          # after decimate; frame numbers below are 24 fps source frames
CROP_X = 804                      # 1080x1080 window centred on the carton
DELOGO = "delogo=x=1695:y=855:w=90:h=90"
LOOP_END = 218                    # first frame after the bloom peak (exclusive end)
XFADE = 12                        # frames (0.5 s) blended into the opening
STILL_SRC_FRAME = 168             # source t = 7 s: finished carton, no scanner ring
HEADROOM = 0.98                   # backdrop within 2% of the map clips to pure white

PREP = f"decimate=cycle=5,setpts=N/{FPS}/TB,scale=in_color_matrix=bt709:in_range=tv,{DELOGO},crop=1080:1080:{CROP_X}:0"
# setparams tags the frames themselves; FFmpeg 9 otherwise lets the untagged frames override -color_* flags.
TO_YUV = ("scale=out_color_matrix=bt709:out_range=tv:flags=lanczos,format=yuv420p,"
          "setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv")
TAGS = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"]


def ffmpeg(*args: str) -> None:
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)


def backdrop_map(frame: Image.Image) -> Image.Image:
    """Smooth estimate of the empty backdrop behind the carton (10px cells, then blurred and upscaled)."""
    small = frame.convert("RGB").resize((108, 108), Image.BOX)
    px = small.load()
    # Behind the carton (x 340-750, y 160-910): interpolate each row between its clean left/right sides.
    for y in range(16, 92):
        left, right = px[33, y], px[76, y]
        for x in range(34, 76):
            t = (x - 33) / (76 - 33)
            px[x, y] = tuple(round(left[c] + (right[c] - left[c]) * t) for c in range(3))
    # Floor-shadow band (y 920-1010): interpolate each column between the clean rows above and below,
    # so the shadow is NOT part of the map and survives the division.
    for x in range(108):
        top, bot = px[x, 91], px[x, 102]
        for y in range(92, 102):
            t = (y - 91) / (102 - 91)
            px[x, y] = tuple(round(top[c] + (bot[c] - top[c]) * t) for c in range(3))
    return small.filter(ImageFilter.GaussianBlur(2)).resize((1080, 1080), Image.BICUBIC)


def main() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        first, field, master = tmp / "first.png", tmp / "field.png", tmp / "master.mkv"

        ffmpeg("-i", str(SRC), "-vf", f"{PREP},format=rgb24", "-frames:v", "1", str(first))
        backdrop_map(Image.open(first)).save(field)

        main_len = (LOOP_END - XFADE) / FPS
        graph = (
            f"[0:v]{PREP},format=gbrp[v];[1:v]format=gbrp[f];"
            f"[v][f]blend=all_expr='min(255,A*255/max(B*{HEADROOM},1))':shortest=1,split[a][b];"
            f"[a]trim=start_frame={XFADE}:end_frame={LOOP_END},setpts=PTS-STARTPTS[body];"
            f"[b]trim=start_frame=0:end_frame={XFADE},setpts=PTS-STARTPTS[head];"
            f"[body][head]xfade=transition=fade:duration={XFADE / FPS}:offset={main_len - XFADE / FPS:.6f}[out]"
        )
        ffmpeg("-i", str(SRC), "-loop", "1", "-framerate", str(FPS), "-i", str(field),
               "-filter_complex", graph, "-map", "[out]", "-an", "-c:v", "ffv1", "-pix_fmt", "gbrp", str(master))

        for size in (1080, 720):
            vf = f"scale={size}:{size}:flags=lanczos,{TO_YUV}" if size != 1080 else TO_YUV
            ffmpeg("-i", str(master), "-vf", vf, "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "25",
                   "-profile:v", "high", "-movflags", "+faststart", *TAGS, f"{OUT}-{size}.mp4")
            ffmpeg("-i", str(master), "-vf", vf, "-an", "-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "37",
                   "-row-mt", "1", "-deadline", "good", "-cpu-used", "2", *TAGS, f"{OUT}-{size}.webm")

        poster, still = tmp / "poster.png", tmp / "still.png"
        ffmpeg("-i", str(master), "-frames:v", "1", "-pix_fmt", "rgb24", str(poster))
        ffmpeg("-i", str(master), "-vf", f"select=eq(n\\,{STILL_SRC_FRAME - XFADE})", "-fps_mode", "vfr",
               "-frames:v", "1", "-pix_fmt", "rgb24", str(still))
        Image.open(poster).convert("RGB").save(f"{OUT}-poster.webp", "WEBP", quality=80, method=6)
        Image.open(still).convert("RGB").save(f"{OUT}-still.webp", "WEBP", quality=82, method=6)

    for f in sorted(OUT.parent.glob("hero-carton-*")):
        print(f"{f.name:28s} {f.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
