// Small colour helpers for the product templates.

function parse(hex) {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function toHex([r, g, b]) {
  return `#${[r, g, b].map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("")}`;
}

// amt > 0 lightens toward white, amt < 0 darkens toward black.
export function shade(hex, amt) {
  const c = parse(hex);
  const t = amt < 0 ? 0 : 255;
  const p = Math.abs(amt);
  return toHex(c.map((v) => v + (t - v) * p));
}

export function luminance(hex) {
  const [r, g, b] = parse(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export const isDark = (hex) => luminance(hex) < 0.2;

// Palette passed to every template: base, seam/outline, inner, highlight.
export function tones(hex) {
  const dark = isDark(hex);
  return {
    c: hex,
    line: dark ? shade(hex, 0.22) : shade(hex, -0.28),
    seam: dark ? shade(hex, 0.12) : shade(hex, -0.14),
    inner: shade(hex, dark ? 0.06 : -0.2),
    rib: shade(hex, dark ? 0.05 : -0.08),
    dark,
  };
}
