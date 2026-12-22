"""Downloads one photo per trim and saves it as public/img/trims/<model key>--<trim>.webp (560x420).

Input: scripts/trim-photos.txt, exported read-only from the catalog. One line per model:
  Make|Model|year|Trim~path;Trim~path;...
where path is the photo's location in the public vehicle-images bucket after hero/ (hero_v1/... or studio_v1/...).
When scripts/build-configs.py has already saved the same photo at the same size (public/img/cfg/<photo id>.webp),
that file is copied instead of downloading the original again, so run build-configs.py first.
Photos already saved are skipped, so this can be re-run; --redo key,key,... saves every trim of those models again
(export-catalog.py lists the models whose trim photos changed in scripts/photo-redo.json).
A source photo that is not 4:3 is trimmed evenly to 4:3 first, never squeezed (fixed 2026-11-29, HR-V). Then run
scripts/build-catalog.py.

usage: python3 scripts/fetch-trim-photos.py [--redo model-key,model-key,...]
"""
import io, os, re, shutil, sys, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photo_frame import reframe
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

BASE = "https://fmuyjfhucjtjzkweeqyd.supabase.co/storage/v1/object/public/vehicle-images/hero/"
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
# A "+" in a trim name is kept as "plus" in the file name, so "PREMIUM" and "PREMIUM+" do not share one photo.
tslug = lambda s: slug(s.replace("+", " plus "))
os.makedirs("public/img/trims", exist_ok=True)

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
for l in open("scripts/trim-photos.txt").read().strip().split("\n"):
    if l.startswith("#"): continue
    make, model, _year, items = l.split("|")
    for item in filter(None, items.split(";")):
        trim, path = item.split("~")
        jobs.append((f"public/img/trims/{slug(make)}-{slug(model)}--{tslug(trim)}.webp", path, f"{slug(make)}-{slug(model)}" in REDO))

def fetch(job):
    out, path, redo = job
    if os.path.exists(out) and not redo: return None
    same = f"public/img/cfg/{path.split('/')[-2][:6]}.webp"     # the same photo, saved by build-configs.py at 560x420
    if os.path.exists(same):
        shutil.copyfile(same, out); return None
    try:
        raw = urllib.request.urlopen(BASE + path, timeout=60).read()
        reframe(four_by_three(Image.open(io.BytesIO(raw)).convert("RGB")), path).resize((560, 420), Image.LANCZOS).save(out, "WEBP", quality=78)
        return None
    except Exception as e:
        return f"{out}: {path}: {e}"

with ThreadPoolExecutor(2) as pool:
    failed = [r for r in pool.map(fetch, jobs) if r]
# Short failure lines only; a re-run picks up where this one stopped.
print(len(jobs), "trim photos listed;", len(failed), "failed")
for f in failed: print("FAILED", f)
sys.exit(1 if failed else 0)
