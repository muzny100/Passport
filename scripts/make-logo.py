"""Draws the Passport logo and app icons: a location pin holding a globe."""
from PIL import Image, ImageChops, ImageDraw

S = 2048  # drawn large, then scaled down for smooth edges
TOP, BOTTOM = (79, 70, 229), (6, 182, 212)


def gradient(size):
    """Indigo in the top left corner to cyan in the bottom right."""
    small = Image.new('RGB', (64, 64))
    for y in range(64):
        for x in range(64):
            t = (x + y) / 126
            small.putpixel((x, y), tuple(round(a + (b - a) * t) for a, b in zip(TOP, BOTTOM)))
    return small.resize((size, size), Image.BICUBIC)


def pin_mask():
    """White = painted. A pin with a globe cut out of its head."""
    k = S / 1000
    box = lambda a, b, c, d: (a * k, b * k, c * k, d * k)
    pin = Image.new('L', (S, S), 0)
    d = ImageDraw.Draw(pin)
    d.ellipse(box(190, 70, 810, 690), fill=255)
    d.polygon([(235 * k, 535 * k), (765 * k, 535 * k), (500 * k, 940 * k)], fill=255)

    globe = Image.new('L', (S, S), 0)
    g = ImageDraw.Draw(globe)
    g.ellipse(box(290, 170, 710, 590), fill=255)
    lines = Image.new('L', (S, S), 0)
    l = ImageDraw.Draw(lines)
    width = int(34 * k)
    l.ellipse(box(400, 160, 600, 600), outline=255, width=width)
    l.line(box(280, 380, 720, 380), fill=255, width=width)
    globe = ImageChops.subtract(globe, lines)
    return ImageChops.subtract(pin, globe)


def mark(size, scale, background=None):
    mask = pin_mask().crop(pin_mask().getbbox())
    height = int(size * scale)
    mask = mask.resize((round(mask.width * height / mask.height), height), Image.LANCZOS)
    out = background.convert('RGBA') if background else Image.new('RGBA', (size, size))
    white = Image.new('RGBA', mask.size, (255, 255, 255, 255))
    white.putalpha(mask)
    out.alpha_composite(white, ((size - mask.width) // 2, (size - mask.height) // 2))
    return out


mark(1024, 0.70, gradient(1024)).convert('RGB').save('assets/icon.png')
mark(512, 0.52).save('assets/android-icon-foreground.png')
gradient(512).save('assets/android-icon-background.png')
mark(432, 0.52).save('assets/android-icon-monochrome.png')
mark(48, 0.80, gradient(48)).save('assets/favicon.png')

logo = mark(384, 0.68, gradient(384))
corners = Image.new('L', (1536, 1536), 0)
ImageDraw.Draw(corners).rounded_rectangle((0, 0, 1535, 1535), radius=380, fill=255)
logo.putalpha(corners.resize((384, 384), Image.LANCZOS))
logo.save('assets/logo.png')
logo.resize((1024, 1024), Image.LANCZOS).save('assets/splash-icon.png')
