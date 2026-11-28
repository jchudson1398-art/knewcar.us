"""Slide 4, "Live in Texas? Get the app.": a phone stands alone in a warm amber studio, showing the KnewCar app,
with a short caption for each step beside it and a neon lone star on the wall.

The studio picture in src/ is Jacob's (2026-11-28), made with an image tool: an empty room, no vehicle. It is
square, so the wall, ceiling and floor are extended here to fill a wide screen or a phone. The phone, the star and
all lettering are drawn here.

DRAFT: until Jacob's screen recording of the app arrives, the phone shows the app screenshots the site already has
(public/img/app), one per step. STEPS below is the only thing that changes when the recording is dropped in.

usage: python3 compose.py wide|phone out.mp4 [preview]        (run from scripts/app-video)"""
import math, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

shape, out_path, preview = sys.argv[1], sys.argv[2], len(sys.argv) > 3
PHONE = shape == "phone"
W, H = (1080, 1890) if PHONE else (1920, 1080)
FPS = 24
INTER = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
INTER_B = "/usr/share/fonts/opentype/inter/InterDisplay-Bold.otf"
INTER_M = "/usr/share/fonts/opentype/inter/InterDisplay-Medium.otf"
NARROW = "../intro-video/BarlowCondensed-Black.woff"
MINT = np.array([196, 255, 236], np.float32)
AMBER = np.array([255, 205, 120], np.float32)

STEPS = [("budget", "Set your budget"), ("browse", "Browse cars that fit, with current offers"),
         ("detail", "See incentives, rebates and special rates"), ("compare", "Compare your favorites side by side")]

SIDE = 1080
X0, Y0 = (0, 360) if PHONE else (420, 0)
def stage():
    sq = np.asarray(Image.open("src/studio-amber.png").convert("RGB").resize((SIDE, SIDE), Image.LANCZOS)).astype(np.float32)
    canvas = np.zeros((H, W, 3), np.float32)
    canvas[Y0:Y0 + SIDE, X0:X0 + SIDE] = sq
    if PHONE:
        top, bottom = sq[:6].mean(axis=0), sq[-6:].mean(axis=0)
        canvas[:Y0] = top[None] * np.linspace(0.45, 1.0, Y0)[:, None, None]
        canvas[Y0 + SIDE:] = bottom[None] * np.linspace(1.0, 0.3, H - Y0 - SIDE)[:, None, None]
    else:
        left, right = sq[:, :6].mean(axis=1), sq[:, -6:].mean(axis=1)
        canvas[:, :X0] = left[:, None] * np.linspace(0.5, 1.0, X0)[None, :, None]
        canvas[:, X0 + SIDE:] = right[:, None] * np.linspace(1.0, 0.5, W - X0 - SIDE)[None, :, None]
    return canvas
STAGE = stage()

def arr(layer): return np.asarray(layer).astype(np.float32) / 255
def lit(layer, glow=18, strength=0.35):
    g = layer.filter(ImageFilter.GaussianBlur(glow))
    return np.clip(arr(layer) * 0.92 + arr(g) * strength, 0, 1)
def ramp(t, a, b): return float(np.clip((t - a) / (b - a), 0, 1))
def tint(f, a, colour): return f + (colour - f * colour / 255.0) * a[..., None]
def white(f, a): return f + (255 - f) * a[..., None]

# ---- where things go
if PHONE:
    DEV = (336, 560, 744, 1396)                 # the phone: left, top, right, bottom
    STAR_C, STAR_R = (540, 1000), 470
    CAP_Y = None
else:
    DEV = (792, 236, 1128, 924)
    STAR_C, STAR_R = (960, 560), 400

# ---- the lone star, in thin neon on the wall behind the phone
def star():
    im = Image.new("L", (W, H), 0)
    cx, cy = STAR_C
    pts = []
    for k in range(10):
        r = STAR_R if k % 2 == 0 else STAR_R * 0.382
        a = -math.pi / 2 + k * math.pi / 5
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    ImageDraw.Draw(im).line(pts + [pts[0], pts[1]], fill=255, width=5, joint="curve")
    return np.clip(arr(im) * 0.75 + arr(im.filter(ImageFilter.GaussianBlur(14))) * 0.9 + arr(im.filter(ImageFilter.GaussianBlur(50))) * 0.6, 0, 1)
STAR = star()

# ---- the headline and the closing line
def words():
    im = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(im)
    if PHONE:
        for text, base, tall in (("LIVE IN TEXAS?", 330, 150), ("GET THE APP.", 496, 126)):
            size = 250
            while ImageFont.truetype(NARROW, size).getlength(text) > (900 if base < 400 else 760): size -= 2
            font = ImageFont.truetype(NARROW, size)
            cap = -font.getbbox("E", anchor="ls")[1]
            k = tall / cap
            line = Image.new("L", (W, cap + 80), 0)
            ImageDraw.Draw(line).text((W / 2, 40 + cap), text, font=font, fill=255, anchor="ms")
            line = line.resize((W, int(line.height * k)), Image.LANCZOS)
            im.paste(line, (0, int(base - (40 + cap) * k)), line)
    else:
        d.text((120, 470), "LIVE IN", font=ImageFont.truetype(INTER, 124), fill=255, anchor="ls")
        d.text((120, 596), "TEXAS?", font=ImageFont.truetype(INTER, 124), fill=255, anchor="ls")
        d.text((120, 690), "GET THE APP.", font=ImageFont.truetype(INTER, 62), fill=255, anchor="ls")
    return lit(im, 20, 0.35)
WORDS = words()

# ---- the phone: a dark body with a thin bright edge, the screen inside, and a soft reflection on the floor
BEZEL = 14
def device_layers():
    body = Image.new("L", (W, H), 0)
    ImageDraw.Draw(body).rounded_rectangle(DEV, radius=52 if PHONE else 44, fill=255)
    edge = Image.new("L", (W, H), 0)
    ImageDraw.Draw(edge).rounded_rectangle(DEV, radius=52 if PHONE else 44, outline=255, width=3)
    scr = Image.new("L", (W, H), 0)
    ImageDraw.Draw(scr).rounded_rectangle((DEV[0] + BEZEL, DEV[1] + BEZEL, DEV[2] - BEZEL, DEV[3] - BEZEL), radius=40 if PHONE else 32, fill=255)
    return arr(body.filter(ImageFilter.GaussianBlur(1))), arr(edge.filter(ImageFilter.GaussianBlur(1))), arr(scr.filter(ImageFilter.GaussianBlur(0.8))), arr(body.filter(ImageFilter.GaussianBlur(40)))
BODY, EDGE, SCREEN, SHADOW = device_layers()
SW, SH = DEV[2] - DEV[0] - 2 * BEZEL, DEV[3] - DEV[1] - 2 * BEZEL

def screen_image(name):
    """An app screen fitted to the phone's screen: full width, top of the screenshot."""
    im = Image.open(f"../../public/img/app/{name}.webp").convert("RGB")
    im = im.resize((SW, round(im.height * SW / im.width)), Image.LANCZOS).crop((0, 0, SW, SH))
    full = np.zeros((H, W, 3), np.float32)
    a = np.asarray(im).astype(np.float32)
    full[DEV[1] + BEZEL:DEV[1] + BEZEL + a.shape[0], DEV[0] + BEZEL:DEV[0] + BEZEL + SW] = a
    return full
SCREENS = [screen_image(n) for n, _ in STEPS]

# ---- captions: on a wide screen a list to the right with the current step lit; on a phone one line under the phone
def captions():
    out = []
    for k, (_, text) in enumerate(STEPS):
        on, off = Image.new("L", (W, H), 0), Image.new("L", (W, H), 0)
        if PHONE:
            f = ImageFont.truetype(INTER_B, 40)
            ImageDraw.Draw(on).text((W / 2, 1520), text, font=f, fill=255, anchor="ms")
        else:
            y = 400 + k * 96
            for layer, fill in ((on, 255), (off, 105)):
                d = ImageDraw.Draw(layer)
                d.text((1236, y), f"{k + 1}", font=ImageFont.truetype(INTER, 40), fill=fill, anchor="ls")
                words_, line, lines = text.split(" "), "", []
                f = ImageFont.truetype(INTER_B, 32)
                for w_ in words_:
                    if f.getlength((line + " " + w_).strip()) > 520: lines.append(line); line = w_
                    else: line = (line + " " + w_).strip()
                lines.append(line)
                for n, l in enumerate(lines): d.text((1290, y - 2 + n * 38), l, font=f, fill=fill, anchor="ls")
        out.append((arr(on), arr(off)))
    note = Image.new("L", (W, H), 0)
    if PHONE: ImageDraw.Draw(note).text((W / 2, DEV[3] + 40), "Example screens", font=ImageFont.truetype(INTER_M, 24), fill=150, anchor="ms")
    else: ImageDraw.Draw(note).text(((DEV[0] + DEV[2]) / 2, DEV[3] + 34), "Example screens", font=ImageFont.truetype(INTER_M, 18), fill=150, anchor="ms")
    return out, arr(note)
CAPS, NOTE = captions()
def list_card():
    im = Image.new("L", (W, H), 0)
    if not PHONE: ImageDraw.Draw(im).rounded_rectangle((1196, 330, 1840, 760), radius=22, fill=255)
    return arr(im.filter(ImageFilter.GaussianBlur(1.2)))
LIST_CARD = list_card()

STEP_T = 2.0
LENGTH = STEP_T * len(STEPS) + 0.8
N = int(LENGTH * FPS)

def compose(i):
    t = i / FPS
    f = STAGE.copy()
    f = tint(f, STAR * 0.32 * ramp(t, 0.0, 0.8), AMBER)
    f = f * (1 - 0.45 * SHADOW[..., None])
    f = tint(f, WORDS * ramp(t, 0.0, 0.4), MINT)
    pos = min(t / STEP_T, len(STEPS) - 1e-3)
    k = int(pos); frac = pos - k
    shot = SCREENS[k]
    if k + 1 < len(SCREENS) and frac > 0.85: shot = shot + (SCREENS[k + 1] - shot) * ((frac - 0.85) / 0.15)
    b = BODY[..., None]
    f = f * (1 - b) + np.array([10, 12, 12], np.float32) * b
    s = SCREEN[..., None]
    f = f * (1 - s) + shot * s
    f = white(f, EDGE * 0.35)
    f = white(f, NOTE * 0.9)
    c = (LIST_CARD * 0.78 * ramp(t, 0.2, 0.6))[..., None]
    f = f * (1 - c) + np.array([4, 16, 12], np.float32) * c
    for n, (on, off) in enumerate(CAPS):
        w = 1.0 if n == k else 0.0
        if PHONE: f = white(f, on * w)
        else: f = white(f, on * w + off * (1 - w) * (1.0 if n <= k + 3 else 0))
    return np.clip(f, 0, 255).astype(np.uint8)

if preview:
    picks = [int((k + 0.5) * STEP_T * FPS) for k in range(len(STEPS))]
    tiles = [Image.fromarray(compose(i)) for i in (picks if PHONE else picks[1:3])]
    tw = 432 if PHONE else 960
    th = tw * H // W
    sheet = Image.new("RGB", (tw * len(tiles), th))
    for n, tl in enumerate(tiles): sheet.paste(tl.resize((tw, th)), (n * tw, 0))
    sheet.save(out_path, quality=90)
else:
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-crf", "22", "-preset", "medium", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out_path], stdin=subprocess.PIPE)
    for i in range(N): ff.stdin.write(compose(i).tobytes())
    ff.stdin.close(); ff.wait()
    print("wrote", out_path, f"{LENGTH:.1f}s")
