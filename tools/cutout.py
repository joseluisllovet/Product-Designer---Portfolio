"""Cut a device mockup out of its grey studio background, for the case images.

The site's mockup style (see CLAUDE.md, "Case image style"): the device has NO background (transparent
WebP), so it merges with whatever sits behind it in light and dark mode. Two framings:

  whole  the whole device cropped tight, with only the soft contact shadow under its base
         (Work card: images/cases/ds-laptop.webp)
  close  close on the screen, no shadow, the bottom (keyboard) fading out over the last pixels
         (case header and Home card: images/cases/ds-hero.webp)

Needs Python 3 with Pillow and NumPy. Writes <out>.webp and <out>-1200.webp.

  python3 tools/cutout.py tools/sources/ds-laptop-closeup.webp images/cases/ds-hero --mode close --box 200 150 1800 1217
  python3 tools/cutout.py tools/sources/ds-laptop-studio.webp images/cases/ds-laptop --mode whole \
    --box 390 218 1610 1236 --zoom 1.3115 --shadow-from 1110

José's original photos live in tools/sources/ (the two lines above rebuild the Design System images).

--box is the crop (left top right bottom) in the source photo's pixels. Use the sharpest, closest
photo available: --zoom only enlarges (default 1 = keep the source pixels; avoid going above ~1.3).
"""

import argparse

import numpy as np
from PIL import Image, ImageDraw, ImageFilter


def smooth(t):
    t = np.clip(t, 0, 1)
    return t * t * (3 - 2 * t)


def cut_out(path):
    """RGBA of the photo: device opaque, edges unmixed from the grey, background as a black shadow."""
    im = np.asarray(Image.open(path).convert('RGB')).astype(float)
    H, W, _ = im.shape
    lum = im.mean(2)

    # smooth background model, fitted on the clean strips (left, right, top)
    yy, xx = np.mgrid[0:H:4, 0:W:4]
    keep = (xx < 0.075 * W) | (xx > 0.925 * W) | (yy < 0.11 * H)

    def terms(x, y, d=3):
        return np.stack([x**i * y**j for i in range(d + 1) for j in range(d + 1 - i)], -1)

    coef, *_ = np.linalg.lstsq(terms(xx[keep] / W, yy[keep] / H), lum[0:H:4, 0:W:4][keep], rcond=None)
    Y, X = np.mgrid[0:H, 0:W]
    B = terms(X / W, Y / H) @ coef

    # device = clearly dark pixels, with the screen (a hole inside the bezel) filled in
    dark = Image.fromarray(((lum < 0.6 * B) * 255).astype(np.uint8))
    inv = Image.fromarray(255 - np.asarray(dark)).copy()
    for seed in [(0, 0), (W - 1, 0), (0, H - 1), (W - 1, H - 1)]:
        if inv.getpixel(seed) == 255:
            ImageDraw.floodfill(inv, seed, 128)
    filled = Image.fromarray(((np.asarray(inv) != 128) * 255).astype(np.uint8))
    core = np.asarray(filled.filter(ImageFilter.MinFilter(5))) > 0
    band = (np.asarray(filled.filter(ImageFilter.MaxFilter(7))) > 0) & ~core

    a = np.zeros((H, W))
    a[core] = 1
    a[band] = np.clip((B - lum) / np.maximum(B - 70, 1), 0, 1)[band]
    rgb = (im - (1 - a[..., None]) * B[..., None]) / np.maximum(a[..., None], 0.05)
    rgb[core] = im[core]
    shadow = (a == 0) & ~band
    rgb[shadow] = 0
    a[shadow] = np.clip(1 - lum / B, 0, 1)[shadow]  # how much darker than the floor
    return np.dstack([np.clip(rgb, 0, 255), a * 255]), shadow


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('src')
    p.add_argument('out', help='output path without .webp')
    p.add_argument('--mode', choices=['whole', 'close'], required=True)
    p.add_argument('--box', type=int, nargs=4, required=True, metavar=('L', 'T', 'R', 'B'))
    p.add_argument('--zoom', type=float, default=1.0, help='scale of the output (default 1)')
    p.add_argument('--shadow-from', type=int, default=None,
                   help='whole: keep the shadow only below this source row (the base); default: 92%% of the box')
    p.add_argument('--fade', type=int, default=170, help='close: height of the bottom fade, in source px')
    args = p.parse_args()

    rgba, shadow = cut_out(args.src)
    L, T, R, Bm = args.box
    rgba, shadow = rgba[T:Bm, L:R].copy(), shadow[T:Bm, L:R]
    h, w = shadow.shape
    rows = np.arange(T, Bm, dtype=float)

    if args.mode == 'whole':
        start = args.shadow_from or T + 0.92 * (Bm - T) - 50
        keep = smooth((rows - start) / 50)[:, None]
        # and fade it out towards the crop edges, so no rectangle shows
        x = np.arange(w)
        keep = keep * smooth(np.minimum(x, w - 1 - x) / 80)[None, :] * smooth((h - 1 - np.arange(h)) / 50)[:, None]
        rgba[..., 3] = np.where(shadow, rgba[..., 3] * keep, rgba[..., 3])
    else:
        rgba[..., 3] = np.where(shadow, 0, rgba[..., 3])
        rgba[..., 3] *= smooth((h - 1 - np.arange(h)) / args.fade)[:, None]

    out = Image.fromarray(rgba.round().astype(np.uint8), 'RGBA')
    size = (round(w * args.zoom), round(h * args.zoom))
    out = out.resize(size, Image.LANCZOS) if args.zoom != 1 else out
    out.save(args.out + '.webp', quality=90, method=6)
    out.resize((1200, round(1200 * h / w)), Image.LANCZOS).save(args.out + '-1200.webp', quality=90, method=6)
    print(f'{args.out}.webp {out.size[0]}x{out.size[1]}, {args.out}-1200.webp')


if __name__ == '__main__':
    main()
