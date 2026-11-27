import { useEffect, useRef, useState } from "react";
import { findMockup } from "../studio/mockups.js";
import { loadMockup, renderMockup } from "../studio/render.js";

// Renders one real-photo mock-up. Used by the hero press and studio teasers.
export default function MockupCanvas({
  item = "tee",
  blankHex = "#F7F4EE",
  inkHex = "#141210",
  text = "",
  className,
  label,
}) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const product = findMockup(item);

  useEffect(() => {
    let live = true;
    Promise.all([loadMockup(product.id), document.fonts.load('800 40px "Bricolage Grotesque"')])
      .then(([assets]) => {
        if (!live || !ref.current) return;
        renderMockup(ref.current, assets, {
          print: product.print,
          blankHex,
          inkHex,
          text,
          scale: 1,
          offsetY: 0.08,
          logoMode: "ink",
        });
        setReady(true);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [product, blankHex, inkHex, text]);

  return (
    <canvas
      ref={ref}
      width="1000"
      height="1000"
      className={`mockcanvas ${ready ? "is-ready" : ""} ${className || ""}`}
      role="img"
      aria-label={label || `${product.label} mock-up`}
    />
  );
}
