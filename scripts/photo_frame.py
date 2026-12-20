"""Brand-specific framing of the catalog's photos, used by build-configs.py, fetch-model-photos.py and fetch-trim-photos.py.

Land Rover (Jacob, 2026-12-20: "make the size of some of these Land Rover pictures a little bit bigger? Specifically
the Defender, but some of the Range Rovers also are a little small"): every Land Rover studio photo has the car at
about half the width and high in the frame, where other brands fill about two thirds and sit lower. Those photos are
zoomed in 35% (a crop of 74% of the width and height, no stretching) and the car is moved down to where the other
brands' cars sit. The crop is checked by eye on a sheet of all Land Rover photos.
"""
ZOOM = {"/land-rover/": (0.127, 0.071, 0.74)}   # left, top and size of the crop, as fractions of the 4:3 photo

def reframe(im, path):
    for part, (x, y, s) in ZOOM.items():
        if part in path:
            w, h = im.size
            return im.crop((round(x * w), round(y * h), round((x + s) * w), round((y + s) * h)))
    return im
