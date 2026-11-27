// Canvas renderer for the Mock-up Studio.
//
// Layers, bottom to top:
//   1. backdrop (optional, used for downloaded proofs)
//   2. the neutral-grey photo
//   3. blank colour, cut to the fabric mask, blended with multiply so the
//      folds and shadows of the real photo stay visible
//   4. the print (logo and/or text), multiplied on light blanks, laid on top
//      of dark blanks with the fabric shading multiplied back in

const SIZE = 1000;
const imageCache = new Map();

export function loadImage(src) {
  if (imageCache.has(src)) return imageCache.get(src);
  const p = new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });
  imageCache.set(src, p);
  return p;
}

export function loadMockup(id) {
  return Promise.all([
    loadImage(`/mockups/${id}-base.webp`),
    loadImage(`/mockups/${id}-mask.png`),
  ]).then(([base, mask]) => ({ base, mask }));
}

function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Draws logo + text into a transparent canvas the size of the print area.
function drawArtwork({ w, h }, { logo, logoMode, inkHex, text, scale, offsetY }) {
  const art = canvas(w, h);
  const ctx = art.getContext("2d");
  const pad = 0;
  let y = pad + offsetY * h;
  const hasText = Boolean(text && text.trim());
  const textSize = Math.round(Math.min(64, (w / Math.max(text?.length || 1, 4)) * 1.55) * scale);

  if (logo) {
    const maxW = w * 0.9 * scale;
    const maxH = (hasText ? h * 0.62 : h * 0.9) * scale;
    const r = Math.min(maxW / logo.width, maxH / logo.height);
    const lw = logo.width * r;
    const lh = logo.height * r;
    const lx = (w - lw) / 2;
    if (logoMode === "ink") {
      // one-colour screen print: logo shape filled with the ink colour
      const tmp = canvas(Math.ceil(lw), Math.ceil(lh));
      const t = tmp.getContext("2d");
      t.drawImage(logo, 0, 0, lw, lh);
      t.globalCompositeOperation = "source-in";
      t.fillStyle = inkHex;
      t.fillRect(0, 0, lw, lh);
      ctx.drawImage(tmp, lx, y);
    } else {
      ctx.drawImage(logo, lx, y, lw, lh);
    }
    y += lh + textSize * 0.35;
  } else if (hasText) {
    y += (h * 0.5 - textSize) * (1 - offsetY * 2) * 0.5;
  }

  if (hasText) {
    ctx.fillStyle = inkHex;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.font = `800 ${textSize}px "Bricolage Grotesque", "Arial Black", sans-serif`;
    // shrink to fit the print width
    let size = textSize;
    while (ctx.measureText(text.toUpperCase()).width > w * 0.96 && size > 10) {
      size -= 2;
      ctx.font = `800 ${size}px "Bricolage Grotesque", "Arial Black", sans-serif`;
    }
    ctx.fillText(text.toUpperCase(), w / 2, y);
  }
  return art;
}

export function renderMockup(target, assets, opts) {
  const { base, mask } = assets;
  const { print, blankHex, inkHex, backdrop } = opts;
  const ctx = target.getContext("2d");
  target.width = SIZE;
  target.height = SIZE;
  ctx.clearRect(0, 0, SIZE, SIZE);

  if (backdrop) {
    ctx.fillStyle = backdrop;
    ctx.fillRect(0, 0, SIZE, SIZE);
  }

  // 2 + 3: photo, then colour through the fabric mask
  const garment = canvas(SIZE, SIZE);
  const g = garment.getContext("2d");
  g.drawImage(base, 0, 0, SIZE, SIZE);
  const tint = canvas(SIZE, SIZE);
  const t = tint.getContext("2d");
  t.fillStyle = blankHex;
  t.fillRect(0, 0, SIZE, SIZE);
  t.globalCompositeOperation = "destination-in";
  t.drawImage(mask, 0, 0, SIZE, SIZE);
  g.globalCompositeOperation = "multiply";
  g.drawImage(tint, 0, 0);
  // multiply paints into transparent pixels too, so cut back to the photo
  g.globalCompositeOperation = "destination-in";
  g.drawImage(base, 0, 0, SIZE, SIZE);
  ctx.drawImage(garment, 0, 0);

  // 4: print
  const pw = print.w;
  const ph = print.h;
  const px = print.cx - pw / 2;
  const py = print.top;
  const art = drawArtwork({ w: pw, h: ph }, opts);
  const darkBlank = luminance(blankHex) < 0.3;
  const lightInk = luminance(inkHex) > luminance(blankHex);

  if (!darkBlank && !lightInk && opts.logoMode !== "full") {
    // ink soaks into a light blank
    ctx.save();
    ctx.globalCompositeOperation = "multiply";
    ctx.drawImage(art, px, py);
    ctx.restore();
  } else {
    // opaque ink on a dark blank (or a light ink): lay it down, then put the
    // fabric folds back over it
    const shaded = canvas(pw, ph);
    const s = shaded.getContext("2d");
    s.drawImage(art, 0, 0);
    s.globalCompositeOperation = "multiply";
    s.globalAlpha = 0.85;
    s.drawImage(base, px, py, pw, ph, 0, 0, pw, ph);
    s.globalAlpha = 1;
    s.globalCompositeOperation = "destination-in";
    s.drawImage(art, 0, 0);
    ctx.save();
    ctx.globalAlpha = 0.96;
    ctx.drawImage(shaded, px, py);
    ctx.restore();
  }

  // keep the print inside the product silhouette
  ctx.save();
  ctx.globalCompositeOperation = "destination-in";
  ctx.drawImage(base, 0, 0, SIZE, SIZE);
  ctx.restore();

  if (backdrop) {
    // the clip above removed the backdrop; paint it back underneath
    ctx.save();
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = backdrop;
    ctx.fillRect(0, 0, SIZE, SIZE);
    ctx.restore();
  }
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
