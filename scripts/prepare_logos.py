"""Prepare contour logos with transparent backgrounds."""
from __future__ import annotations

import os
import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(r"D:\fbirussia_site")
OUT = ROOT / "assets" / "img" / "logos"
OUT.mkdir(parents=True, exist_ok=True)

ASSETS = Path(r"C:\Users\asus\.cursor\projects\d-fbirussia-site\assets")

# Contour references on white background
FBI_SRC = ASSETS / "photo_5244587361629315398_x-d3fbe7d3-c4a9-49cb-b757-b35ce25ea1e3.jpg"
SIVAKOV_SRC = ASSETS / "photo_5244587361629315397_x-d6038e0c-e82e-4e0d-9c5b-30b4e852ffdf.jpg"
VADA_GEN = ASSETS / "logo-vada-contour.jpg"


def white_to_transparent(src: Path, dst: Path, white_thresh: int = 242, soft: int = 22) -> Image.Image:
    im = Image.open(src).convert("RGBA")
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, _a = px[x, y]
            m = min(r, g, b)
            avg = (r + g + b) / 3
            # near-white / pale paper
            if avg >= white_thresh and abs(r - g) < 40 and abs(g - b) < 40:
                px[x, y] = (r, g, b, 0)
            elif avg > white_thresh - soft and abs(r - g) < 50:
                alpha = int(255 * (white_thresh - avg) / soft)
                px[x, y] = (r, g, b, max(0, min(255, alpha)))
            else:
                px[x, y] = (r, g, b, 255)
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    side = max(im.size) + 28
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    ox = (side - im.size[0]) // 2
    oy = (side - im.size[1]) // 2
    canvas.paste(im, (ox, oy), im)
    canvas.save(dst, "PNG")
    print(f"saved {dst} {canvas.size}")
    return canvas


def dark_or_white_to_transparent(src: Path, dst: Path) -> Image.Image:
    """Handle AI output that may have white OR dark leftover background."""
    im = Image.open(src).convert("RGBA")
    px = im.load()
    w, h = im.size
    # sample corners to detect bg type
    corners = [im.getpixel((2, 2)), im.getpixel((w - 3, 2)), im.getpixel((2, h - 3)), im.getpixel((w - 3, h - 3))]
    avg_corner = sum(sum(c[:3]) / 3 for c in corners) / 4
    light_bg = avg_corner > 180

    for y in range(h):
        for x in range(w):
            r, g, b, _a = px[x, y]
            avg = (r + g + b) / 3
            # keep brass/gold: warm tones where R > G > B-ish and not too dark/light
            is_brass = r > 90 and g > 55 and b < r - 15 and r >= g - 10 and (r + g) > b * 2.2
            if light_bg:
                if avg >= 235 and not is_brass:
                    px[x, y] = (r, g, b, 0)
                elif avg > 210 and not is_brass:
                    alpha = int(255 * (235 - avg) / 25)
                    px[x, y] = (r, g, b, max(0, min(255, alpha)))
                else:
                    px[x, y] = (r, g, b, 255)
            else:
                # dark bg: remove near-black / deep green felt leftovers
                is_dark = avg < 38
                is_felt = g > r + 25 and g > b + 15 and avg < 120
                if (is_dark or is_felt) and not is_brass:
                    px[x, y] = (r, g, b, 0)
                elif avg < 55 and not is_brass:
                    alpha = int(255 * (avg - 20) / 35)
                    px[x, y] = (r, g, b, max(0, min(255, alpha)))
                else:
                    px[x, y] = (r, g, b, 255)

    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    side = max(im.size) + 28
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    ox = (side - im.size[0]) // 2
    oy = (side - im.size[1]) // 2
    canvas.paste(im, (ox, oy), im)
    canvas.save(dst, "PNG")
    print(f"saved {dst} {canvas.size} light_bg={light_bg}")
    return canvas


def main() -> None:
    fbi = white_to_transparent(FBI_SRC, OUT / "logo-fbi-contour.png")
    siv = white_to_transparent(SIVAKOV_SRC, OUT / "logo-sivakov-contour.png")
    # Update brand favicon-size root logo used in header
    shutil.copy(OUT / "logo-fbi-contour.png", ROOT / "logo-fbi.png")
    print("updated logo-fbi.png")

    if VADA_GEN.exists():
        dark_or_white_to_transparent(VADA_GEN, OUT / "logo-vada-contour.png")
    else:
        print("WARNING: generated VADA missing:", VADA_GEN)


if __name__ == "__main__":
    main()
