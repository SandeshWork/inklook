// Turns a print's content (logo or text) into a data-URL image.
// Data URLs are required so the SVG can be rasterised for the download.

const FONT = '"Bricolage Grotesque", "Arial Black", sans-serif';
const cache = new Map();

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });
}

export function readFile(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result);
    r.onerror = () => reject(r.error);
    r.readAsDataURL(file);
  });
}

function canvas(w, h) {
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
}

// Near-white pixels become transparent (for logos supplied as JPG on white).
function knockOut(ctx, w, h, threshold = 236) {
  const data = ctx.getImageData(0, 0, w, h);
  const d = data.data;
  for (let i = 0; i < d.length; i += 4) {
    const min = Math.min(d[i], d[i + 1], d[i + 2]);
    if (min >= threshold) d[i + 3] = 0;
    else if (min > threshold - 30) d[i + 3] = Math.round(d[i + 3] * ((threshold - min) / 30));
  }
  ctx.putImageData(data, 0, 0);
}

function isLightInk(hex) {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 170;
}

/**
 * @param {object} o
 * @param {"logo"|"text"} o.content
 * @param {HTMLImageElement} [o.logo]
 * @param {string} [o.text]
 * @param {"full"|"ink"} o.mode   full colour logo, or one ink colour
 * @param {string} o.ink          hex
 * @param {boolean} [o.knockout]  remove white background
 * @returns {{url:string,w:number,h:number,light:boolean}}
 */
export function renderArt(o) {
  const key = JSON.stringify([o.content, o.logoKey, o.text, o.mode, o.ink, o.knockout]);
  if (cache.has(key)) return cache.get(key);
  let out;
  if (o.content === "text" || !o.logo) {
    const label = (o.text || "YOUR BRAND").trim().toUpperCase() || "YOUR BRAND";
    const size = 160;
    const probe = canvas(10, 10).getContext("2d");
    probe.font = `800 ${size}px ${FONT}`;
    const w = Math.ceil(probe.measureText(label).width) + 20;
    const c = canvas(w, size * 1.12);
    const ctx = c.getContext("2d");
    ctx.font = `800 ${size}px ${FONT}`;
    ctx.fillStyle = o.ink;
    ctx.textBaseline = "middle";
    ctx.fillText(label, 10, c.height / 2 + size * 0.04);
    out = { url: c.toDataURL("image/png"), w: c.width, h: c.height, light: isLightInk(o.ink) };
  } else {
    const img = o.logo;
    const iw = img.naturalWidth || img.width;
    const ih = img.naturalHeight || img.height;
    const s = Math.min(1, 900 / Math.max(iw, ih));
    const c = canvas(iw * s, ih * s);
    const ctx = c.getContext("2d");
    ctx.drawImage(img, 0, 0, c.width, c.height);
    if (o.knockout) knockOut(ctx, c.width, c.height);
    if (o.mode === "ink") {
      ctx.globalCompositeOperation = "source-in";
      ctx.fillStyle = o.ink;
      ctx.fillRect(0, 0, c.width, c.height);
    }
    out = { url: c.toDataURL("image/png"), w: c.width, h: c.height, light: o.mode === "ink" && isLightInk(o.ink) };
  }
  cache.set(key, out);
  return out;
}
