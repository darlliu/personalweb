"""Export an abstract vector-style social card. Optional authoring step: Pillow."""
from pathlib import Path
from math import sin
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parents[1]
scale = 2
im = Image.new('RGB', (1200 * scale, 630 * scale), '#07141f')
draw = ImageDraw.Draw(im)
for layer in range(17):
    points = []
    for x in range(560, 1201, 4):
        phase = (x - 560) / 640
        crest = 345 - 138 * sin(phase * 4.8 - .51) - 47 * sin(phase * 9.2)
        y = crest + (layer - 8) * (8 + 4 * phase)
        points.append((x * scale, y * scale))
    draw.line(points, fill=('#272e49' if layer % 4 else '#444162'), width=scale)
for x, y in [(646, 132), (707, 110), (774, 155), (839, 87), (908, 120), (975, 76), (1066, 106), (1147, 165)]:
    draw.ellipse(((x-1)*scale, (y-1)*scale, (x+1)*scale, (y+1)*scale), fill='#6c6384')

font_root = Path('C:/Windows/Fonts')
def font(name, size):
    p = font_root / name
    return ImageFont.truetype(str(p), size * scale) if p.exists() else ImageFont.load_default()

draw.text((75 * scale, 75 * scale), 'YU LIU', font=font('arialbd.ttf', 18), fill='#b9ace1')
draw.text((75 * scale, 172 * scale), 'Machine learning.', font=font('arial.ttf', 63), fill='#edf3f5')
draw.text((75 * scale, 254 * scale), 'With depth.', font=font('arial.ttf', 63), fill='#c0b2e6')
draw.text((78 * scale, 375 * scale), 'Engineering  /  Research  /  Curiosity', font=font('arial.ttf', 21), fill='#adbec8')
draw.line((78 * scale, 490 * scale, 1120 * scale, 490 * scale), fill='#24404c', width=scale)
draw.text((78 * scale, 524 * scale), 'yuliublog.com', font=font('arial.ttf', 20), fill='#8aa9b6')
im.resize((1200, 630), Image.Resampling.LANCZOS).save(root / 'public/images/social-contours.png', optimize=True)
print(root / 'public/images/social-contours.png')
