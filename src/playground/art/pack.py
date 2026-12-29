"""Makes the WebP files of Banana Rally from the renders of sew.py.   python3 src/playground/art/pack.py <work folder> [name ...]
Needs Pillow. A contact shade is painted in here, so that no page needs a filter while things move."""
import os
import re
import sys
from PIL import Image, ImageChops, ImageFilter

HERE, SRC = os.path.dirname(os.path.abspath(__file__)), sys.argv[1]
# Names: width in pixels, quality, contact shade, cut to the outline
SIZES = {
    r"world-\d": (1600, 72, False, False), r"road-\d": (768, 76, False, False), "quilt": (320, 66, False, False),
    r"kart-\d": (300, 82, False, True), r"badge-\d|tick": (120, 80, True, True), "star|cap|bee": (190, 82, True, False), r"prop-\d": (200, 78, True, False),
    "finish": (640, 78, True, False), "btn|btn-go": (340, 80, True, False), r"board|board-on|panel-\d": (480, 74, True, False), "cell|cell-empty": (160, 76, True, False), r"rail-\d": (200, 74, False, False),
}


def shaded(im, w):
    alpha = im.getchannel("A"); shade = Image.new("L", im.size)
    for shift, blur, power in ((.012, .010, .42), (.030, .024, .34)):
        s = Image.new("L", im.size); s.paste(alpha, (-round(w * shift), round(w * shift)))
        shade = ImageChops.lighter(shade, s.filter(ImageFilter.GaussianBlur(w * blur)).point(lambda v, k=power: int(v * k)))
    under = Image.new("RGBA", im.size, (38, 26, 44, 255)); under.putalpha(shade)
    return Image.alpha_composite(under, im)


def card(k):
    """The button of a place shows the race itself: its world, its road, the toys and a kart. Same geometry as road.ts and Race.tsx."""
    W, H = 720, 460; part = lambda n: Image.open(os.path.join(HERE, n + ".webp")).convert("RGBA")
    world = part(f"world-{k}"); h = round(H * 1.12); world = world.resize((round(world.width * h / world.height), h), Image.LANCZOS)
    im = world.crop(((world.width - W) // 2, 0, (world.width + W) // 2, H)); tile = part(f"road-{k}"); tw, th = tile.size
    for y in range(round(.2 * h), H):
        half = (.19 + .39 * (y / h - .2) / .83) * W * .8; at = th * (1 - ((-(y / h - .66) / .2579 + .5) / 2) % 1)
        im.paste(tile.resize((round(half * 2), 1), Image.BILINEAR, (0, min(at, th - 2), tw, min(at, th - 2) + 1.5)), (round(W / 2 - half), y))
    def stand(name, lane, ahead, w):
        depth = ahead / 1.9; s = 1 - depth * .58; p = part(name); w = round(w * s); p = p.resize((w, round(p.height * w / p.width)), Image.LANCZOS)
        im.alpha_composite(p, (round(W / 2 + lane * .25 * W * .8 * s - w / 2), round((.66 - depth * .49) * h - p.height / 2)))
    for name, lane, ahead in [("star", (1, 0, -1)[k], 1.35), (("cap", "bee", "cap")[k], (-1, 1, 1)[k], .85)]: stand(name, lane, ahead, 118)
    stand(f"kart-{k % 2}", (0, -1, 0)[k], -.05, 128)
    return im.convert("RGB")


total = 0
for file in sorted(os.listdir(SRC)):
    name, end = os.path.splitext(file)
    if end != ".png" or (sys.argv[2:] and name not in sys.argv[2:]): continue
    rule = next((r for n, r in SIZES.items() if re.fullmatch(n, name)), None)
    if not rule: continue
    width, quality, shade, cut = rule
    im = Image.open(os.path.join(SRC, file)).convert("RGBA")
    if cut: im = im.crop(im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox())
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    if shade: im = shaded(im, min(im.size))
    if im.getchannel("A").getextrema()[0] == 255: im = im.convert("RGB")
    out = os.path.join(HERE, name + ".webp"); im.save(out, quality=quality, method=6); total += os.path.getsize(out)
    print(f"{name:14} {im.width}x{im.height} {os.path.getsize(out) / 1024:.1f} KB")
print(f"{total / 1024:.0f} KB")
if not sys.argv[2:] or any(n.startswith("card") for n in sys.argv[2:]):
    for k in range(3): card(k).resize((480, 307), Image.LANCZOS).save(os.path.join(HERE, f"card-{k}.webp"), quality=76, method=6)
