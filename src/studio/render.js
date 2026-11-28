// Canvas renderer for the Mock-up Studio.
//
// The product is a real photo. The artwork (logo and/or text) is drawn into
// the print area, rotated for products printed along their length, bent
// around cylinders, then shaded with the photo's own surface detail so it
// sits on the material instead of floating over it.

const imageCache = new Map();

export function loadImage(src) {
  if (imageCache.has(src)) return imageCache.get(src);
  const p = new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => {
      imageCache.delete(src);
      reject(new Error(`Could not load ${src}`));
    };
    img.src = src;
  });
  imageCache.set(src, p);
  return p;
}

export function loadBlank(id) {
  return Promise.all([loadImage(`/mockups/${id}.webp`), loadImage(`/mockups/${id}-shade.webp`)]).then(
    ([base, shade]) => ({ base, shade }),
  );
}

function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

const FONT = '"Bricolage Grotesque", "Arial Black", sans-serif';

// Lays out logo + text centred in a w x h box (artwork orientation).
function drawArtwork(w, h, { logo, logoMode, inkHex, text, scale, offsetX, offsetY }) {
  const art = canvas(w, h);
  const ctx = art.getContext("2d");
  const label = (text || "").trim().toUpperCase();
  const hasText = label.length > 0;

  // measure text at a size relative to the box
  let fontSize = Math.round(h * (logo ? 0.16 : 0.42) * scale);
  ctx.font = `800 ${fontSize}px ${FONT}`;
  while (hasText && ctx.measureText(label).width > w * 0.94 && fontSize > 8) {
    fontSize -= 1;
    ctx.font = `800 ${fontSize}px ${FONT}`;
  }
  const textH = hasText ? fontSize * 1.05 : 0;
  const gap = hasText && logo ? fontSize * 0.45 : 0;

  let lw = 0;
  let lh = 0;
  if (logo) {
    const availH = Math.max(10, h * 0.92 * scale - textH - gap);
    const r = Math.min((w * 0.92 * scale) / logo.width, availH / logo.height);
    lw = logo.width * r;
    lh = logo.height * r;
  }

  const blockH = lh + gap + textH;
  const cx = w / 2 + offsetX * w;
  let y = (h - blockH) / 2 + offsetY * h;

  if (logo) {
    const lx = cx - lw / 2;
    if (logoMode === "ink") {
      const tmp = canvas(lw, lh);
      const t = tmp.getContext("2d");
      t.drawImage(logo, 0, 0, tmp.width, tmp.height);
      t.globalCompositeOperation = "source-in";
      t.fillStyle = inkHex;
      t.fillRect(0, 0, tmp.width, tmp.height);
      ctx.drawImage(tmp, lx, y);
    } else {
      ctx.drawImage(logo, lx, y, lw, lh);
    }
    y += lh + gap;
  }
  if (hasText) {
    ctx.fillStyle = inkHex;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.font = `800 ${fontSize}px ${FONT}`;
    ctx.fillText(label, cx, y);
  }
  return art;
}

// Bends a flat print around a cylinder whose axis is vertical in the photo:
// the middle is magnified, the sides compress and fade into the turn.
function wrapCylinder(src, amount) {
  if (!amount) return src;
  const w = src.width;
  const h = src.height;
  const out = canvas(w, h);
  const ctx = out.getContext("2d");
  const theta = amount * (Math.PI / 2);
  const s = Math.sin(theta);
  for (let x = 0; x < w; x += 1) {
    const u = ((x + 0.5) / w) * 2 - 1; // -1..1 across the visible face
    const a = Math.asin(u * s) / theta; // -1..1 position on the flat print
    const sx = Math.min(w - 1, Math.max(0, Math.floor(((a + 1) / 2) * w)));
    ctx.drawImage(src, sx, 0, 1, h, x, 0, 1, h);
  }
  // fade the edges as they turn away
  ctx.globalCompositeOperation = "destination-in";
  const g = ctx.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, "rgba(0,0,0,0.35)");
  g.addColorStop(0.18, "rgba(0,0,0,0.95)");
  g.addColorStop(0.82, "rgba(0,0,0,0.95)");
  g.addColorStop(1, "rgba(0,0,0,0.35)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  return out;
}

export function renderMockup(target, assets, spec, art) {
  const { base, shade } = assets;
  const { w: W, h: H, print, rot, wrap } = spec;
  target.width = W;
  target.height = H;
  const ctx = target.getContext("2d");
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(base, 0, 0, W, H);

  if (!art.logo && !(art.text || "").trim()) return;

  // 1. artwork in its own orientation. Long products (pens, bottles) print
  // along their length, but only wide artwork is turned: a round or square
  // logo stays upright.
  const wideArt = art.logo ? art.logo.width / art.logo.height > 1.6 : true;
  const slender = Math.max(print.w, print.h) / Math.min(print.w, print.h) > 3.5;
  const vertical = Math.abs(rot) === 90 && (wideArt || slender);
  const aw = vertical ? print.h : print.w;
  const ah = vertical ? print.w : print.h;
  const flat = drawArtwork(aw, ah, art);

  // 2. rotate into the photo's orientation
  let placed = flat;
  if (vertical) {
    placed = canvas(print.w, print.h);
    const p = placed.getContext("2d");
    p.translate(print.w / 2, print.h / 2);
    p.rotate((rot * Math.PI) / 180);
    p.drawImage(flat, -aw / 2, -ah / 2);
  }

  // 3. bend around the cylinder
  placed = wrapCylinder(placed, wrap);

  // 4. pick up the surface: soft-light the photo's detail map over the ink
  const shaded = canvas(print.w, print.h);
  const s = shaded.getContext("2d");
  s.drawImage(placed, 0, 0);
  s.globalCompositeOperation = "soft-light";
  s.drawImage(shade, print.x, print.y, print.w, print.h, 0, 0, print.w, print.h);
  s.globalCompositeOperation = "destination-in";
  s.drawImage(placed, 0, 0);

  ctx.save();
  ctx.globalAlpha = 0.95;
  ctx.drawImage(shaded, print.x, print.y);
  ctx.restore();
}

// Turns near-white pixels transparent, for logos supplied as JPG on white.
export function knockOutWhite(img, threshold = 236) {
  const c = canvas(img.naturalWidth || img.width, img.naturalHeight || img.height);
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, c.width, c.height);
  const d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    const min = Math.min(d[i], d[i + 1], d[i + 2]);
    if (min >= threshold) d[i + 3] = 0;
    else if (min > threshold - 30) d[i + 3] = Math.round(d[i + 3] * ((threshold - min) / 30));
  }
  ctx.putImageData(data, 0, 0);
  return c;
}
