"""Crop (drop phone watermarks and faces) and export real swag photos as WebP."""
import sys, os
from PIL import Image, ImageOps

SRC, OUT = sys.argv[1], sys.argv[2]
os.makedirs(OUT, exist_ok=True)
# id: (output name, crop % [x0,y0,x1,y1])
C = {
    2: ("hashnode-docs-tee", [5, 9, 95, 85]),
    3: ("hashnode-tee-back", [0, 0, 100, 92]),
    5: ("postman-pen", [0, 0, 100, 100]),
    6: ("idea-2023-pen", [0, 0, 100, 100]),
    7: ("idea-2023-pen-detail", [0, 0, 100, 100]),
    10: ("pieds-pens", [0, 0, 100, 100]),
    11: ("postman-pen-box", [0, 0, 100, 100]),
    12: ("raise-the-bar-bottle", [0, 0, 100, 100]),
    13: ("pieds-kit", [0, 0, 100, 100]),
    14: ("postman-gift-set", [0, 0, 100, 100]),
    16: ("pieds-jute-bag", [0, 0, 100, 100]),
    17: ("pieds-diary", [0, 0, 100, 100]),
    18: ("pieds-jute-bag-2", [0, 0, 100, 100]),
    19: ("pieds-hoodie-mockup", [0, 0, 100, 100]),
    20: ("pieds-hoodie-back", [0, 0, 100, 100]),
    21: ("pieds-hoodie-front", [0, 0, 100, 100]),
    22: ("elastic-mug", [0, 0, 100, 100]),
    23: ("react-india-stickers", [0, 0, 100, 100]),
    25: ("hashnode-pen-closeup", [0, 0, 100, 100]),
    26: ("hashnode-pen-ribbon", [10, 0, 100, 100]),
    29: ("hashnode-travel-cup", [0, 0, 100, 100]),
    31: ("hashnode-flask", [0, 0, 100, 100]),
    33: ("hashnode-pen-box", [0, 0, 100, 100]),
    34: ("imagekit-tote", [0, 0, 100, 100]),
    35: ("coastal-ride-polo", [0, 8, 100, 92]),
    36: ("coastal-ride-sleeve", [0, 14, 100, 92]),
    37: ("hashnode-flask-2", [0, 0, 100, 100]),
    38: ("hashnode-notebook", [0, 0, 100, 100]),
    39: ("coastal-ride-name", [0, 10, 100, 92]),
    42: ("postman-stylus-pen", [0, 0, 100, 100]),
    46: ("postman-bottle", [0, 0, 100, 92]),
    47: ("devfest-tumbler-grey-batch", [0, 0, 100, 92]),
    51: ("devfest-tumbler-grey", [0, 0, 100, 92]),
    53: ("postman-bottles", [0, 0, 100, 86]),
    54: ("devfest-tumbler-grey-2", [0, 8, 100, 90]),
    55: ("devfest-tumbler-pink", [0, 10, 100, 90]),
    56: ("devfest-tumbler-black", [0, 8, 100, 90]),
    52: ("devfest-tumbler-white", [0, 8, 100, 90]),
    48: ("devfest-tumbler-pink-boxes", [0, 0, 100, 92]),
    58: ("edt-glass-bottle", [0, 0, 100, 92]),
    59: ("wedesi-hoodie-front", [0, 9, 100, 100]),
    60: ("wedesi-hoodie-back", [0, 0, 100, 100]),
    61: ("hashnode-jute-bag", [0, 0, 100, 100]),
    62: ("edt-bottle-blue", [0, 0, 100, 100]),
    63: ("edt-bottle-pink", [0, 0, 100, 100]),
    64: ("edt-bottle-studio", [0, 0, 100, 100]),
    65: ("edt-notebook", [0, 0, 100, 100]),
    66: ("edt-bottle-green", [0, 0, 100, 100]),
}
for i, (name, (x0, y0, x1, y1)) in C.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, f"{i}.jpg"))).convert("RGB")
    W, H = im.size
    im = im.crop((round(x0 / 100 * W), round(y0 / 100 * H), round(x1 / 100 * W), round(y1 / 100 * H)))
    im.thumbnail((1400, 1400), Image.LANCZOS)
    im.save(os.path.join(OUT, f"{name}.webp"), quality=80, method=6)
    print(name, im.size)
