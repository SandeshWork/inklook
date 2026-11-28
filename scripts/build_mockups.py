"""Build real-photo blanks for the Mock-up Studio.
For each product: remove the existing client print with LaMa, crop, export
<id>.webp (the blank) and <id>-shade.webp (surface detail map), plus
mockups.json with the print area in output pixels."""
import sys, os, json
import numpy as np
from PIL import Image, ImageDraw
import onnxruntime as ort
from scipy import ndimage as ndi

SRC, OUT, DBG, MODEL = sys.argv[1:5]
ONLY = set(sys.argv[5].split(",")) if len(sys.argv) > 5 else None
sess = ort.InferenceSession(MODEL, providers=["CPUExecutionProvider"])

# boxes are % of the ORIGINAL image: [x0, y0, x1, y1]
P = [
 dict(id="tumbler-grey",  src=54, crop=[0,10,100,82], masks=[([43,30,59,60],"dark")],  print=[37,33,61,57], rot=0, wrap=0.55),
 dict(id="tumbler-pink",  src=55, crop=[0,17,100,89], masks=[([47,37,65,65],"dark")],  print=[45,40,69,62], rot=0, wrap=0.55),
 dict(id="tumbler-black", src=56, crop=[0,13,100,85], masks=[([40,31,58,63],"light")], print=[40,35,64,60], rot=0, wrap=0.55),
 dict(id="tumbler-white", src=52, crop=[0,13,100,85], masks=[([48,31,66,60],"dark")],  print=[47,34,68,58], rot=0, wrap=0.55),
 dict(id="hoodie-front",  src=19, crop=[9,8,53,92],   masks=[([19.5,29.5,40,56.5],"all",(0,0))], print=[23.5,40,38.5,56], rot=0, wrap=0),
 dict(id="hoodie-back",   src=19, crop=[50,8,91,92],  masks=[([61,32,81,46],"notblack")], print=[61,29,80,48], rot=0, wrap=0, tex=(0,22)),
 dict(id="tee-black",     src=2,  crop=[12,15,88,87],  masks=[([26,22,65,52],"notblack")], print=[33,25,61,47], rot=0, wrap=0, tex=(0,30)),
 dict(id="polo-yellow",   src=35, crop=[8,7,100,100], masks=[([57.5,31,85,57.5],"all_ellipse",(-30,6)),([0,94,48,100],"all",(0,-8))], print=[62,35,81,54], rot=0, wrap=0),
 dict(id="glass-bottle",  src=62, crop=[24,8,76,92],  masks=[([43.5,36,56.5,77],"dark")], print=[43,37,56,76], rot=-90, wrap=0.5),
 dict(id="sports-bottle", src=53, crop=[27,2,70,92],  masks=[([29.5,37,39,81],"light"),([44,35,54.5,79],"light"),([56.5,37,66.5,78],"light")], print=[45.5,38,52.5,74], rot=-90, wrap=0.5),
 dict(id="notebook-black",src=38, crop=[8,0,94,100],  masks=[([16,16,83,45],"notblack")], print=[24,19,76,43], rot=0, wrap=0, tex=(0,40)),
 dict(id="notebook-wood", src=65, crop=[20,8,95,92],  masks=[([31,27,70,38],"dark",(0,14)),([36,52,67,76.5],"all",(0,-24)),([34,74,66,82],"diff",(0,-12)),([63,24,68,29],"dark",(0,8)),([57,60,68,68],"all",(0,-20))], print=[33,28,67,60], rot=0, wrap=0),
 dict(id="tote-canvas",   src=34, crop=[10,0,85,100], masks=[([24,46,70,90],"blue")], print=[29,50,65,85], rot=0, wrap=0),
 dict(id="jute-bag",      src=61, crop=[2,2,100,98],  masks=[([27,43,87,76],"diff")], print=[36,47,79,72], rot=0, wrap=0, tex=(0,-0)),
 dict(id="pen-black",     src=33, crop=[8,2,92,98],   masks=[([25.3,16.5,31.7,35.5],"gold")], print=[25.8,17,31.2,36], rot=-90, wrap=0.6),
]

def lama(img, mask):
    H, W = mask.shape
    ys, xs = np.where(mask)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    side = min(int(max(y1 - y0, x1 - x0) * 1.8) + 32, max(H, W))
    cy, cx = (y0 + y1) // 2, (x0 + x1) // 2
    sh, sw = min(side, H), min(side, W)
    ty, tx = max(0, min(H - sh, cy - sh // 2)), max(0, min(W - sw, cx - sw // 2))
    crop = img[ty:ty + sh, tx:tx + sw]; mcrop = mask[ty:ty + sh, tx:tx + sw]
    ci = Image.fromarray(crop).resize((512, 512), Image.BICUBIC)
    cm = Image.fromarray((mcrop * 255).astype(np.uint8)).resize((512, 512), Image.NEAREST)
    a = np.asarray(ci).astype(np.float32).transpose(2, 0, 1)[None] / 255.
    m = (np.asarray(cm) > 127).astype(np.float32)[None, None]
    out = sess.run(None, {"image": a, "mask": m})[0][0].transpose(1, 2, 0)
    if out.max() <= 1.5: out = out * 255
    res = np.asarray(Image.fromarray(np.clip(out, 0, 255).astype(np.uint8)).resize((sw, sh), Image.BICUBIC)).astype(np.float32)
    feather = ndi.gaussian_filter(ndi.binary_dilation(mcrop, iterations=2).astype(np.float32), 1.5)[..., None]
    img = img.copy()
    img[ty:ty + sh, tx:tx + sw] = (crop * (1 - feather) + res * feather).astype(np.uint8)
    return img

def build_mask(arr, box, mode):
    H, W = arr.shape[:2]
    x0, y0, x1, y1 = [int(round(v / 100 * (W if i % 2 == 0 else H))) for i, v in enumerate(box)]
    reg = arr[y0:y1, x0:x1].astype(np.float32) / 255
    lum = reg @ np.array([.299, .587, .114]); mx, mn = reg.max(2), reg.min(2)
    sat = (mx - mn) / np.maximum(mx, 1e-3)
    med = np.median(reg.reshape(-1, 3), 0); lmed = float(med @ np.array([.299, .587, .114]))
    if mode == "dark": m = lum < lmed - 0.16
    elif mode == "light": m = lum > max(lmed + 0.22, 0.42)
    elif mode == "notblack": m = (lum > 0.22) | (sat > 0.35)
    elif mode == "blue": m = (reg[..., 2] > reg[..., 0] + 0.05) & (sat > 0.07)
    elif mode == "gold": m = (lum > 0.33) & (reg[..., 0] > reg[..., 2] + 0.05)
    elif mode == "diff": m = np.linalg.norm(reg - med, axis=2) > 0.17
    elif mode == "all": m = np.ones(lum.shape, bool)
    elif mode == "all_ellipse":
        yy, xx = np.mgrid[0:y1 - y0, 0:x1 - x0]
        m = ((xx - (x1 - x0) / 2) / ((x1 - x0) / 2)) ** 2 + ((yy - (y1 - y0) / 2) / ((y1 - y0) / 2)) ** 2 <= 1
    if mode not in ("all", "all_ellipse"):
        m = ndi.binary_closing(m, iterations=6)
        m = ndi.binary_dilation(m, iterations=max(4, int(min(H, W) * 0.006)))
    full = np.zeros((H, W), bool); full[y0:y1, x0:x1] = m
    return full

def retexture(orig, img, mask, tex):
    """Match the filled area's colour to the ring around it and add back fabric
    grain copied (as high-pass) from a clean area offset by tex=(dx%,dy%)."""
    H, W = mask.shape
    f = img.astype(np.float32)
    ring = ndi.binary_dilation(mask, iterations=12) & ~mask
    shift = (f[ring].mean(0) - f[mask].mean(0)) * 0.85
    f[mask] += shift
    dx, dy = int(tex[0] / 100 * W), int(tex[1] / 100 * H)
    if dx or dy:
        g = orig.astype(np.float32)
        hp = g - ndi.gaussian_filter(g, (2.2, 2.2, 0))
        ys, xs = np.where(mask)
        sy, sx = np.clip(ys + dy, 0, H - 1), np.clip(xs + dx, 0, W - 1)
        f[ys, xs] += hp[sy, sx] * 0.9
    soft = ndi.gaussian_filter(mask.astype(np.float32), 2)[..., None]
    out = img.astype(np.float32) * (1 - soft) + np.clip(f, 0, 255) * soft
    return out.astype(np.uint8)

mpath = os.path.join(OUT, "mockups.json")
manifest = {m["id"]: m for m in json.load(open(mpath))} if (ONLY and os.path.exists(mpath)) else {}
for p in P:
    if ONLY and p["id"] not in ONLY: continue
    arr = np.asarray(Image.open(os.path.join(SRC, f"{p['src']}.jpg")).convert("RGB"))
    H, W = arr.shape[:2]
    work = arr
    for spec in p["masks"]:
        box, mode = spec[0], spec[1]
        mk = build_mask(work, box, mode)
        if not mk.sum(): continue
        before = work
        work = lama(work, mk)
        tex = spec[2] if len(spec) > 2 else p.get("tex")
        if tex is not None: work = retexture(before, work, mk, tex)
    cx0, cy0, cx1, cy1 = [int(round(v / 100 * (W if i % 2 == 0 else H))) for i, v in enumerate(p["crop"])]
    crop = Image.fromarray(work[cy0:cy1, cx0:cx1])
    scale = min(1.0, 1100 / max(crop.size))
    out = crop.resize((round(crop.width * scale), round(crop.height * scale)), Image.LANCZOS)
    out.save(os.path.join(OUT, f"{p['id']}.webp"), quality=86, method=6)
    g = np.asarray(out.convert("L")).astype(np.float32)
    hp = g - ndi.gaussian_filter(g, max(out.size) * 0.03)
    Image.fromarray(np.clip(128 + hp * 1.4, 0, 255).astype(np.uint8)).save(os.path.join(OUT, f"{p['id']}-shade.webp"), quality=80)
    px0, py0, px1, py1 = p["print"]
    to = lambda v, ax: round(((v / 100 * (W if ax == 0 else H)) - (cx0 if ax == 0 else cy0)) * scale)
    pr = dict(x=to(px0, 0), y=to(py0, 1), w=to(px1, 0) - to(px0, 0), h=to(py1, 1) - to(py0, 1))
    manifest[p["id"]] = dict(id=p["id"], w=out.width, h=out.height, print=pr, rot=p["rot"], wrap=p["wrap"])
    before = Image.fromarray(arr[cy0:cy1, cx0:cx1]).resize(out.size)
    dbg = Image.new("RGB", (out.width * 2 + 10, out.height), "white"); dbg.paste(before, (0, 0)); dbg.paste(out, (out.width + 10, 0))
    ImageDraw.Draw(dbg).rectangle((out.width + 10 + pr["x"], pr["y"], out.width + 10 + pr["x"] + pr["w"], pr["y"] + pr["h"]), outline=(0, 200, 255), width=3)
    dbg.thumbnail((700, 700)); dbg.save(os.path.join(DBG, f"{p['id']}.jpg"), quality=80)
    print("done", p["id"], out.size, pr, flush=True)
json.dump([manifest[p["id"]] for p in P if p["id"] in manifest], open(mpath, "w"), indent=1)
