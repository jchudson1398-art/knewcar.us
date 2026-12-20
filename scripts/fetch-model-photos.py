"""Saves each model's card photo as public/img/cars/<model key>.webp (560x420).

Input: scripts/catalog-rows.txt (written by scripts/export-catalog.py); the last field of each line is the photo's
path in the public vehicle-images bucket after hero/. A source photo that is not 4:3 is trimmed evenly to 4:3 first,
never squeezed. Photos already saved are skipped; --redo key,key,... saves those models again (export-catalog.py
lists the models whose card photo changed in scripts/photo-redo.json). --prune deletes photos of models no longer listed.

usage: python3 scripts/fetch-model-photos.py [--redo model-key,model-key,...] [--prune]
"""
import io, os, re, sys, time, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photo_frame import reframe
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

BASE = "https://fmuyjfhucjtjzkweeqyd.supabase.co/storage/v1/object/public/vehicle-images/hero/"
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
REDO = set(sys.argv[sys.argv.index("--redo") + 1].split(",")) if "--redo" in sys.argv else set()

def four_by_three(im):
    w, h = im.size
    if abs(w / h - 4 / 3) < 0.005: return im
    if w / h > 4 / 3:
        nw = round(h * 4 / 3); x = (w - nw) // 2
        return im.crop((x, 0, x + nw, h))
    nh = round(w * 3 / 4); y = (h - nh) // 2
    return im.crop((0, y, w, y + nh))

jobs = []
for l in open("scripts/catalog-rows.txt").read().strip().split("\n"):
    if l.startswith("#"): continue
    f = l.split("|")
    jobs.append((f"{slug(f[0])}-{slug(f[1])}", f[7]))

def fetch(job):
    key, path = job
    out = f"public/img/cars/{key}.webp"
    if os.path.exists(out) and key not in REDO: return None
    for attempt in range(4):
        try:
            raw = urllib.request.urlopen(BASE + path, timeout=60).read()
            reframe(four_by_three(Image.open(io.BytesIO(raw)).convert("RGB")), path).resize((560, 420), Image.LANCZOS).save(out, "WEBP", quality=72)
            return None
        except Exception as e:
            err = str(e); time.sleep(10 * (attempt + 1))
    return f"{key}: {path}: {err}"

with ThreadPoolExecutor(3) as pool:
    failed = [r for r in pool.map(fetch, jobs) if r]
print(len(jobs), "model photos listed;", len(failed), "failed")
for f in failed: print("FAILED", f)
if "--prune" in sys.argv:
    keep = {f"{k}.webp" for k, _ in jobs}
    gone = [n for n in os.listdir("public/img/cars") if n not in keep]
    for n in gone: os.remove(f"public/img/cars/{n}")
    print(len(gone), "photos of models no longer listed were deleted")
sys.exit(1 if failed else 0)
