"""Cut phones out of a flat backdrop, dropping their soft shadow: the device shape comes from the
black bezel (filled), plus its metal rim; side buttons and the rim's outer edge are kept only where
they differ from the backdrop right next to them (shadowed or not). The result is centred on a
transparent 3:2 canvas, like the other case images (see CLAUDE.md, "Case image style").

Needs Python 3 with Pillow and NumPy. Writes <out>.webp and <out>-1200.webp. The Guest Initiated
Journey image is rebuilt with:

  python3 tools/phones_cut.py tools/sources/gij-phones.webp images/cases/gij-hero
"""
import sys
import numpy as np
from PIL import Image, ImageDraw

src, out = sys.argv[1], sys.argv[2]
im = np.asarray(Image.open(src).convert('RGB')).astype(np.float64)
H, W, _ = im.shape
lum = im.mean(-1)

# 1. the devices: everything enclosed by the black bezels
notdark = Image.fromarray(((lum > 40) * 255).astype(np.uint8), 'L').copy()
for x in range(0, W, 4):
    for y in (0, H - 1):
        if notdark.getpixel((x, y)) == 255:
            ImageDraw.floodfill(notdark, (x, y), 128)
core = np.asarray(notdark) != 128

def dilate(m, r):
    o = m.copy()
    p = np.pad(m, r)
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            if dx * dx + dy * dy <= r * r:
                o |= p[r + dy:r + dy + H, r + dx:r + dx + W]
    return o

sure = dilate(core, 5)  # bezel + the inner part of the metal rim
reach = dilate(core, 14)  # the rim's outer edge and the side buttons can't go further
ring = dilate(core, 40) & ~dilate(core, 15)  # backdrop (shadowed or not) next to the devices, gaps included

# 2. the backdrop right next to the devices: a normalised box blur of the ring
def boxblur(a, r):
    c = np.cumsum(np.cumsum(np.pad(a, ((r + 1, r), (r + 1, r)) + ((0, 0),) * (a.ndim - 2)), 0), 1)
    return c[2 * r + 1:, 2 * r + 1:] - c[:-2 * r - 1, 2 * r + 1:] - c[2 * r + 1:, :-2 * r - 1] + c[:-2 * r - 1, :-2 * r - 1]

w = boxblur(ring.astype(float), 16)
local = boxblur(im * ring[..., None], 16) / np.maximum(w, 1e-6)[..., None]
far = np.median(im[~reach], 0)
local[w < 1] = far
d = np.sqrt(((im - local) ** 2).sum(-1))

alpha = np.zeros((H, W))
alpha[reach] = np.clip((d[reach] - 14) / 26, 0, 1)
alpha[sure] = 1
# un-mix the backdrop from the soft edge pixels
aa = np.clip(alpha, 1e-3, 1)[..., None]
fg = np.clip((im - (1 - aa) * local) / aa, 0, 255)
fg[alpha >= 1] = im[alpha >= 1]
img = Image.fromarray(np.dstack([fg, alpha * 255]).round().astype(np.uint8), 'RGBA')

# 3. trim to the devices and centre them on a transparent 3:2 canvas
bbox = Image.fromarray(((alpha > 0.1) * 255).astype(np.uint8)).getbbox()
img = img.crop(bbox)
w_, h_ = img.size
pad = 24
CW = max(w_ + 2 * pad, round((h_ + 2 * pad) * 1.5))
CH = round(CW / 1.5)
canvas = Image.new('RGBA', (CW, CH), (0, 0, 0, 0))
canvas.paste(img, ((CW - w_) // 2, (CH - h_) // 2))
print('devices', bbox, 'canvas', canvas.size)
canvas.save(out + '.webp', 'WEBP', quality=90, method=6)
canvas.resize((1200, round(1200 * CH / CW)), Image.LANCZOS).save(out + '-1200.webp', 'WEBP', quality=88, method=6)
