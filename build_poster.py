#!/usr/bin/env python3
"""Build the 1024x1024 news poster for 29 November 2026.

Composites the verified story text onto the generated background art.
Deterministic: same input -> same output bytes.
"""
import textwrap
from PIL import Image, ImageDraw, ImageFont, ImageFilter

SRC = "media-generation-news-bg-20261129-0-e9445a58-3b23-407e-8817-492f4c5771e3.png"
OUT = "entry.png"

TITLE = "THE WORLD IN ONE DAY"
DATE = "Sunday, 29 November 2026"

STORIES = [
    ("1  SPAIN SWINGS RIGHT",
     "Sanchez concedes as the PP (133 seats) and Vox (52) win a majority, ending eight years of Socialist rule."),
    ("2  PAKISTAN SENDS TROOPS",
     "Islamabad deploys soldiers to defend Saudi Arabia from Houthi attacks under the Mecca defence pact."),
    ("3  ALASKA SHAKEN",
     "A magnitude 7.4 quake hits the Aleutian Islands; a tsunami warning is issued, then lifted with no destructive wave."),
    ("4  ISRAEL TALKS COLLAPSE",
     "Netanyahu and Eisenkot end two hours of unity-government talks in Tel Aviv with no deal."),
    ("5  LA STILL TREMBLING",
     "More than 90 aftershocks rattle Los Angeles a day after the magnitude 5.0 Manhattan Beach quake."),
    ("6  GAZA FORCE APPROVED",
     "Israel's security cabinet approves an international stabilisation force for Gaza."),
]

FOOTER = "Sources: BBC / AP / Reuters / USGS / AFP / ABC7  |  All six stories verified for 29 November 2026"

BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

def font(path, size):
    return ImageFont.truetype(path, size)

def main():
    bg = Image.open(SRC).convert("RGB").resize((1024, 1024), Image.LANCZOS)
    # Darken the whole background a little so text panels read clearly.
    dark = Image.new("RGB", bg.size, (8, 18, 38))
    bg = Image.blend(bg, dark, 0.35)
    d = ImageDraw.Draw(bg, "RGBA")

    # Masthead band
    d.rectangle([0, 0, 1024, 150], fill=(8, 18, 38, 255))
    d.rectangle([0, 150, 1024, 156], fill=(212, 175, 55, 255))
    t_font = font(BOLD, 58)
    d.text((512, 62), TITLE, font=t_font, fill=(255, 255, 255), anchor="mm")
    dt_font = font(REG, 30)
    d.text((512, 118), DATE, font=dt_font, fill=(212, 175, 55), anchor="mm")

    # Story cards: 2 columns x 3 rows
    margin, gap = 24, 16
    cw = (1024 - 2 * margin - gap) // 2
    ch = 236
    top = 176
    head_font = font(BOLD, 25)
    body_font = font(REG, 22)
    for i, (head, body) in enumerate(STORIES):
        col, row = i % 2, i // 2
        x = margin + col * (cw + gap)
        y = top + row * (ch + gap)
        d.rounded_rectangle([x, y, x + cw, y + ch], radius=14,
                            fill=(250, 248, 240, 242), outline=(212, 175, 55), width=3)
        d.text((x + 20, y + 16), head, font=head_font, fill=(8, 18, 38))
        lines = textwrap.wrap(body, width=36)
        ty = y + 58
        for line in lines[:4]:
            d.text((x + 20, ty), line, font=body_font, fill=(40, 40, 40))
            ty += 32

    # Footer
    d.rectangle([0, 972, 1024, 1024], fill=(8, 18, 38, 255))
    f_font = font(REG, 17)
    d.text((512, 998), FOOTER, font=f_font, fill=(200, 200, 200), anchor="mm")

    bg.save(OUT, "PNG", optimize=True)
    print("wrote", OUT)

if __name__ == "__main__":
    main()
