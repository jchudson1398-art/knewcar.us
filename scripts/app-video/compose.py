"""Slide 4, "Live in Texas? Get the app.": a phone stands alone in a warm amber studio, showing the KnewCar app,
with a short caption for each step beside it and a neon lone star on the wall.

The studio picture in src/ is Jacob's (2026-11-28), made with an image tool: an empty room, no vehicle. It is
square, so the wall, ceiling and floor are extended here to fill a wide screen or a phone. The phone, the star and
all lettering are drawn here.

The phone shows Jacob's own screen recording of the app (2026-11-28, src/app-recording.mp4, 56 seconds), cut down
to five steps. Each step plays a stretch of the recording at its own speed: quick through the scrolling, slower on
the screens worth reading. STEPS below holds the cut points. Before running, unpack the recording's frames:
    mkdir -p rec rec-onboarding
    ffmpeg -i src/app-recording.mp4 -q:v 3 rec/%05d.jpg
    ffmpeg -i src/onboarding-recording.mp4 -q:v 3 rec-onboarding/%05d.jpg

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

# A stretch from the onboarding recording is given as ("onb", from second, to second, seconds on screen).
# Each step: the short caption (the list on a wide screen), the longer two-line caption (under the phone on a phone
# screen), then stretches of the recording as (from second, to second, seconds on screen). About 20 seconds in all.
STEPS = [
    # Step 1 is Jacob's onboarding recording (2026-11-28): budget, down payment, trade-in, credit. No account screen.
    ("Set your budget", ["Set your budget, down payment,", "trade-in and credit range"],
     [("onb", 0.4, 8.4, 1.7), ("onb", 9.2, 12.7, 1.3), ("onb", 14.2, 16.4, 0.7), ("onb", 17.0, 21.6, 0.9), ("onb", 30.3, 33.0, 0.8), ("onb", 34.2, 40.4, 1.4)]),
    ("Browse cars with current offers", ["Browse cars that fit,", "with current offers and savings"], [(6.0, 16.0, 1.9), (16.0, 17.6, 1.5)]),
    ("See what is behind each payment", ["See the rate, rebates and", "incentives behind each payment"], [(19.3, 23.2, 3.4)]),
    ("Swipe through your matches", ["Swipe through", "your best matches"], [(24.0, 41.4, 3.0)]),
    ("Save your favorites", ["Save your favorites", "and come back anytime"], [(42.2, 46.6, 2.8)]),
]
SRC_FPS = 30
TAIL = 1.2                                      # the last screen holds this long at the end

SIDE = 1080
X0, Y0 = (0, 360) if PHONE else (420, 0)
def stage():
    src = Image.open("src/studio-amber.png").convert("RGB")
    canvas = np.zeros((H, W, 3), np.float32)
    if PHONE:
        sq = np.asarray(src.resize((SIDE, SIDE), Image.LANCZOS)).astype(np.float32)
        canvas[Y0:Y0 + SIDE, X0:X0 + SIDE] = sq
        top, bottom = sq[:6].mean(axis=0), sq[-6:].mean(axis=0)
        canvas[:Y0] = top[None] * np.linspace(0.45, 1.0, Y0)[:, None, None]
        canvas[Y0 + SIDE:] = bottom[None] * np.linspace(1.0, 0.3, H - Y0 - SIDE)[:, None, None]
    else:
        big, x0, yoff = 1620, 300, 173             # picture size on screen, its left edge, rows trimmed off the top
        sq = np.asarray(src.resize((big, big), Image.BICUBIC)).astype(np.float32)[yoff:yoff + H]
        canvas[:, x0:x0 + big] = sq
        left, right = sq[:, :6].mean(axis=1), sq[:, -6:].mean(axis=1)
        canvas[:, :x0] = left[:, None] * np.linspace(0.6, 1.0, x0)[None, :, None]
        canvas[:, x0 + big:] = right[:, None] * np.linspace(1.0, 0.6, W - x0 - big)[None, :, None]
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
    DEV = (366, 440, 714, 1140)
    CAP_TOP, CAP_H = 1192, 150               # the caption strip under the phone                 # the phone: left, top, right, bottom
    STAR_C, STAR_R = (540, 820), 450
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
        for text, base, tall in (("LIVE IN TEXAS?", 286, 116), ("GET THE APP.", 400, 90)):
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

_cache = {}
FRAMES = {"app": "rec", "onb": "rec-onboarding"}       # where each recording's frames are unpacked
def screen_at(src, sec):
    """A recording's frame at this second, fitted to the phone's screen (full width, cropped evenly top and bottom)."""
    n = (src, int(round(sec * SRC_FPS)) + 1)
    if n not in _cache:
        if len(_cache) > 40: _cache.clear()
        im = Image.open(f"{FRAMES[src]}/{n[1]:05d}.jpg").convert("RGB")
        im = im.resize((SW, round(im.height * SW / im.width)), Image.LANCZOS)
        off = max(0, (im.height - SH) // 2)
        _cache[n] = np.asarray(im.crop((0, off, SW, off + SH))).astype(np.float32)
    return _cache[n]

# The timeline: for every moment of the clip, which step is showing and which second of the recording.
TIMELINE = []                                   # (clip start, clip end, recording from, recording to, step)
_t = 0.0
STEP_START = []
for _k, (_, _, parts) in enumerate(STEPS):
    STEP_START.append(_t)
    for part in parts:
        src, a, b, dur = part if len(part) == 4 else ("app",) + tuple(part)
        TIMELINE.append((_t, _t + dur, src, a, b, _k)); _t += dur
LENGTH = _t + TAIL
N = int(LENGTH * FPS)
def where(t):
    for t0, t1, src, a, b, k in TIMELINE:
        if t < t1: return src, a + (b - a) * (t - t0) / (t1 - t0), k
    return TIMELINE[-1][2], TIMELINE[-1][4], TIMELINE[-1][5]

# ---- captions: on a wide screen a list to the right with the current step lit; on a phone a bold two-line caption under the phone that slides to the next
def captions():
    out = []
    for k, (text, long, _) in enumerate(STEPS):
        on, off = Image.new("L", (W, H), 0), Image.new("L", (W, H), 0)
        if PHONE:
            f = ImageFont.truetype(INTER, 50)           # bold, two lines, on a strip that slides (see compose)
            on = Image.new("L", (W, CAP_H), 0)
            for n, l in enumerate(long): ImageDraw.Draw(on).text((W / 2, 58 + n * 60), l, font=f, fill=255, anchor="ms")
        else:
            y = 334 + k * 80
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
    if PHONE: ImageDraw.Draw(note).text((W / 2, DEV[3] + 30), "Example screens", font=ImageFont.truetype(INTER_M, 22), fill=150, anchor="ms")
    else: ImageDraw.Draw(note).text(((DEV[0] + DEV[2]) / 2, DEV[3] + 34), "Example screens", font=ImageFont.truetype(INTER_M, 18), fill=150, anchor="ms")
    return out, arr(note)
CAPS, NOTE = captions()
def soft(a, r):
    return np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(r))).astype(np.float32) / 255
if PHONE: CAP_SHADOW = [np.clip(soft(on, 14) * 1.8, 0, 1) for on, _ in CAPS]
else: LIST_SHADOW = np.clip(soft(sum(on for on, _ in CAPS), 16) * 1.8, 0, 1)

def compose(i):
    t = i / FPS
    f = STAGE.copy()
    f = tint(f, STAR * 0.32 * ramp(t, 0.0, 0.8), AMBER)
    f = f * (1 - 0.45 * SHADOW[..., None])
    f = tint(f, WORDS * ramp(t, 0.0, 0.4), MINT)
    src, sec, k = where(t)
    shot = np.zeros((H, W, 3), np.float32)
    shot[DEV[1] + BEZEL:DEV[1] + BEZEL + SH, DEV[0] + BEZEL:DEV[0] + BEZEL + SW] = screen_at(src, sec)
    b = BODY[..., None]
    f = f * (1 - b) + np.array([10, 12, 12], np.float32) * b
    s = SCREEN[..., None]
    f = f * (1 - s) + shot * s
    f = white(f, EDGE * 0.35)
    f = white(f, NOTE * 0.9)
    if not PHONE: f = f * (1 - 0.6 * LIST_SHADOW[..., None])
    for n, (on, off) in enumerate(CAPS):
        w = 1.0 if n == k else 0.0
        if PHONE:
            # the caption slides up and away as the next one slides up into place
            SLIDE, DIST = 0.4, 70
            shift, alpha = None, 0.0
            if n == k:
                q = ramp(t, STEP_START[k], STEP_START[k] + SLIDE) if k > 0 else ramp(t, 0.2, 0.6)
                q = q * q * (3 - 2 * q); shift, alpha = (1 - q) * DIST, q
            elif n == k - 1:
                q = ramp(t, STEP_START[k], STEP_START[k] + SLIDE)
                q = q * q * (3 - 2 * q); shift, alpha = -q * DIST, 1 - q
            if shift is not None and alpha > 0:
                y = int(round(CAP_TOP + shift))
                lo, hi = max(CAP_TOP - 20, y), min(CAP_TOP + CAP_H + 24, y + CAP_H)   # stays in its own band
                if hi > lo:
                    a = on[lo - y:hi - y] * alpha
                    f[lo:hi] = f[lo:hi] * (1 - 0.6 * alpha * CAP_SHADOW[n][lo - y:hi - y, :, None])
                    f[lo:hi] = f[lo:hi] + (255 - f[lo:hi]) * a[..., None]
        else: f = white(f, on * w + off * (1 - w))
    return np.clip(f, 0, 255).astype(np.uint8)

if preview:
    mids = {}
    for t0, t1, _s, a, b, k in TIMELINE: mids[k] = int((t0 + t1) / 2 * FPS)
    picks = [mids[k] for k in sorted(mids)]
    tiles = [Image.fromarray(compose(i)) for i in (picks if PHONE else [picks[1], picks[2]])]
    tw = 432 if PHONE else 960
    th = tw * H // W
    sheet = Image.new("RGB", (tw * len(tiles), th))
    for n, tl in enumerate(tiles): sheet.paste(tl.resize((tw, th)), (n * tw, 0))
    sheet.save(out_path, quality=90)
else:
    ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                           "-c:v", "libx264", "-crf", "22", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out_path], stdin=subprocess.PIPE)
    last = None
    for i in range(N):
        last = compose(i)
        ff.stdin.write(last.tobytes())
    ff.stdin.close(); ff.wait()
    Image.fromarray(last).save(out_path.replace(".mp4", "-end.jpg"), quality=88)
    Image.fromarray(compose(int(1.2 * FPS))).save(out_path.replace(".mp4", "-start.jpg"), quality=85)
    print("wrote", out_path, f"{LENGTH:.1f}s")
