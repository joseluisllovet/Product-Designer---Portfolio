"""Cut a device mockup out of its grey studio background, for the case images.

The site's mockup style (see CLAUDE.md, "Case image style"): the device has NO background (transparent
WebP), so it merges with whatever sits behind it in light and dark mode; the framing is close on the
screen, with no shadow and the bottom (keyboard) fading out over the last pixels. The same image goes
in the case header and on the Home and Work cards.

--screen puts a sharp screenshot inside the device's screen first (found automatically: the bright
rectangle inside the dark bezel; the rounded screen corners and the camera notch stay). The screenshot
should have the screen's proportions (the MacBook renders are ~1.546:1, e.g. a 1728×1117 capture).

--hole makes the screen transparent for a looping video placed behind the image (it prints the
video's position in % of the image, for the 4th element of `image` in CASES).

Needs Python 3 with Pillow and NumPy. Writes <out>.webp and <out>-1200.webp.

  python3 tools/cutout.py tools/sources/ds-laptop-closeup.webp images/cases/ds-hero \
    --box 200 150 1800 1217 --screen tools/sources/ds-reservations-screen.webp --hole

  python3 tools/cutout.py tools/sources/ds-laptop-closeup.webp images/cases/fz-hero \
    --box 200 150 1800 1217 --screen tools/sources/fz-tasks-board-screen.webp

José's original photos live in tools/sources/ (the lines above rebuild the Design System and
Formalize images).

--box is the crop (left top right bottom) in the source photo's pixels, kept at 1:1: use the
sharpest, closest photo available rather than enlarging a small crop.
"""

import argparse

import numpy as np
from PIL import Image, ImageDraw, ImageFilter


def find_screen(lum):
    """The screen: the bright rectangle inside the dark bezel, as (left, top, right, bottom), inclusive."""
    H, W = lum.shape
    lefts, rights = [], []
    for y in range(int(0.4 * H), int(0.6 * H), 10):
        dark = np.where(lum[y] < 60)[0]
        bright = np.where(lum[y] > 140)[0]
        inside = bright[(bright > dark.min()) & (bright < dark.max())]
        lefts.append(inside.min())
        rights.append(inside.max())
    left, right = int(np.median(lefts)), int(np.median(rights))
    tops, bottoms = [], []
    for x in np.linspace(left + 0.15 * (right - left), left + 0.35 * (right - left), 5).astype(int):
        col = lum[:, x]
        top = int(np.where((col > 140) & (np.arange(H) > np.where(col < 60)[0].min()))[0].min())
        tops.append(top)
        bottoms.append(top + int(np.where(col[top:] < 60)[0].min()) - 1)
    return left, int(np.median(tops)), right, int(np.median(bottoms))


def screen_weight(lum, rect):
    """1 where the screen shows, 0 on the bezel: the rectangle, minus what the photo keeps dark in
    its corners (the screen's rounded corners) and under the camera notch."""
    left, top, right, bottom = rect
    w, h = right - left + 1, bottom - top + 1
    weight = np.zeros(lum.shape)
    weight[top:bottom + 1, left:right + 1] = 1
    soft = np.clip((lum - 20) / 130, 0, 1)
    c = max(12, int(0.012 * w))
    zones = [
        (slice(top, top + c), slice(left, left + c)),
        (slice(top, top + c), slice(right + 1 - c, right + 1)),
        (slice(bottom + 1 - c, bottom + 1), slice(left, left + c)),
        (slice(bottom + 1 - c, bottom + 1), slice(right + 1 - c, right + 1)),
        (slice(top, top + int(0.06 * h)), slice(left + int(0.38 * w), left + int(0.62 * w))),  # notch
    ]
    for z in zones:
        weight[z] = soft[z]
    return weight


def put_screen(im, shot_path):
    """Paste a screenshot over the device's screen, keeping the photo's screen corners and notch."""
    lum = im.mean(2)
    rect = find_screen(lum)
    left, top, right, bottom = rect
    w, h = right - left + 1, bottom - top + 1
    shot = Image.open(shot_path).convert('RGB')
    print(f'screen {w}x{h} at {left},{top} (ratio {w / h:.3f}; screenshot {shot.width / shot.height:.3f})')
    weight = screen_weight(lum, rect)[..., None]
    pasted = im.copy()
    pasted[top:bottom + 1, left:right + 1] = np.asarray(shot.resize((w, h), Image.LANCZOS)).astype(float)
    return weight * pasted + (1 - weight) * im, rect, weight[..., 0]


def cut_out(im):
    """RGBA of the photo: device opaque, its edges unmixed from the grey, the background transparent."""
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
    rgb[a == 0] = 0
    return np.dstack([np.clip(rgb, 0, 255), a * 255])


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument('src')
    p.add_argument('out', help='output path without .webp')
    p.add_argument('--box', type=int, nargs=4, required=True, metavar=('L', 'T', 'R', 'B'))
    p.add_argument('--fade', type=int, default=170, help='height of the bottom fade, in px')
    p.add_argument('--screen', help='a screenshot to put inside the device screen first')
    p.add_argument('--hole', action='store_true',
                   help='make the screen transparent (corners and notch kept), for a video playing behind it; '
                   'prints where the video goes, in % of the image')
    args = p.parse_args()

    im = np.asarray(Image.open(args.src).convert('RGB')).astype(float)
    rect = weight = None
    if args.screen:
        im, rect, weight = put_screen(im, args.screen)
    rgba = cut_out(im)
    L, T, R, B = args.box
    if args.hole:
        if rect is None:
            rect = find_screen(im.mean(2))
            weight = screen_weight(im.mean(2), rect)
        # keep a 2 px rim of the screenshot so the video, sized to the whole screen, never shows a gap
        inner = np.zeros(weight.shape)
        inner[rect[1] + 2:rect[3] - 1, rect[0] + 2:rect[2] - 1] = 1
        rgba[..., 3] *= 1 - weight * inner
        pos = [(rect[0] - L) / (R - L), (rect[1] - T) / (B - T),
               (rect[2] + 1 - rect[0]) / (R - L), (rect[3] + 1 - rect[1]) / (B - T)]
        print('video at left/top/width/height %: ' + ' '.join(f'{v * 100:.3f}' for v in pos))
    rgba = rgba[T:B, L:R].copy()
    h, w = rgba.shape[:2]

    # the bottom of the device melts away
    t = np.clip((h - 1 - np.arange(h)) / args.fade, 0, 1)
    rgba[..., 3] *= (t * t * (3 - 2 * t))[:, None]

    out = Image.fromarray(rgba.round().astype(np.uint8), 'RGBA')
    out.save(args.out + '.webp', quality=90, method=6)
    out.resize((1200, round(1200 * h / w)), Image.LANCZOS).save(args.out + '-1200.webp', quality=90, method=6)
    print(f'{args.out}.webp {w}x{h}, {args.out}-1200.webp')


if __name__ == '__main__':
    main()
