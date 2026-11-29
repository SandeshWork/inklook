import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import ProductSvg from "./ProductSvg.jsx";
import { H, W } from "./products.jsx";

function svgToImage(markup) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
  });
}

// Renders every view that has a print (or the given views) side by side on
// one sheet, with labels, and returns a data URL.
export async function exportProof({ product, colour, colourLabel, views, prints, arts, type = "image/png", quality }) {
  const scale = 1.6;
  const pad = 48;
  const labelH = 64;
  const cw = W * scale;
  const ch = H * scale;
  const sheet = document.createElement("canvas");
  sheet.width = pad + views.length * (cw + pad);
  sheet.height = pad + labelH + ch + pad;
  const ctx = sheet.getContext("2d");
  ctx.fillStyle = "#f5f3ef";
  ctx.fillRect(0, 0, sheet.width, sheet.height);
  await document.fonts.load('700 28px "Bricolage Grotesque"');

  for (let i = 0; i < views.length; i += 1) {
    const view = views[i];
    const markup = renderToStaticMarkup(
      createElement(ProductSvg, {
        product,
        view,
        colour,
        prints: prints.filter((p) => p.view === view),
        arts,
      }),
    );
    const img = await svgToImage(markup);
    const x = pad + i * (cw + pad);
    ctx.drawImage(img, x, pad + labelH, cw, ch);
    ctx.fillStyle = "#232323";
    ctx.font = '700 30px "Bricolage Grotesque", sans-serif';
    ctx.fillText(`${product.label} · ${product.views[view].label}`, x, pad + 30);
    ctx.fillStyle = "#6b6761";
    ctx.font = '500 20px "JetBrains Mono", monospace';
    ctx.fillText(`${colourLabel.toUpperCase()} · INKLOOK PROOF`, x, pad + 58);
  }
  return sheet.toDataURL(type, quality);
}
