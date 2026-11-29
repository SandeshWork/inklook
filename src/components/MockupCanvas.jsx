import { useEffect, useState } from "react";
import ProductSvg from "../studio/ProductSvg.jsx";
import { findColour, findPreset, findProduct } from "../studio/products.jsx";
import { isDark } from "../studio/colour.js";
import { loadImage, renderArt } from "../studio/art.js";

let samplePromise;
function loadSamples() {
  samplePromise ||= Promise.all([loadImage("/inklook-logo.png"), loadImage("/inklook-logo-light.png")]);
  return samplePromise;
}

// Static product preview with the InkLook logo printed at a preset.
// Used by the hero press and the studio teaser.
export default function MockupCanvas({ product: productId = "tee", colour: colourId, preset, view = "front", withLogo = true, className, label }) {
  const product = findProduct(productId);
  const colour = findColour(product, colourId);
  const [samples, setSamples] = useState(null);

  useEffect(() => {
    let live = true;
    loadSamples()
      .then((s) => live && setSamples(s))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  const pos = findPreset(product, view, preset || product.start.preset) ?? product.views[view].presets[0];
  const prints = [];
  const arts = {};
  if (withLogo && samples) {
    const logo = isDark(colour.hex) ? samples[1] : samples[0];
    prints.push({ id: "p", view, ...pos });
    arts.p = renderArt({ content: "logo", logo, logoKey: isDark(colour.hex) ? "sample-light" : "sample", mode: "full", ink: "#000" });
  }

  return (
    <ProductSvg
      product={product}
      view={view}
      colour={colour.hex}
      prints={prints}
      arts={arts}
      className={`mockcanvas is-ready ${className || ""}`}
      title={label || `${colour.label} ${product.label} mock-up`}
    />
  );
}
