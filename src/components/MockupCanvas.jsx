import { useEffect, useRef, useState } from "react";
import { spec } from "../studio/mockups.js";
import { loadBlank, loadImage, renderMockup } from "../studio/render.js";

const LOGO = "/inklook-logo.png";
const LOGO_LIGHT = "/inklook-logo-light.png";
// blanks where the light version of the logo reads better
const DARK = ["tee-black", "hoodie-front", "hoodie-back", "tumbler-black", "sports-bottle", "notebook-black", "pen-black"];

// One real-photo mock-up with the InkLook logo (or text) printed on it.
// Used by the hero press and the studio teaser.
export default function MockupCanvas({
  variant = "tee-black",
  inkHex = "#f7f7f4",
  logoMode = "full",
  text = "",
  withLogo = true,
  scale = 1,
  className,
  label,
}) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let live = true;
    Promise.all([
      loadBlank(variant),
      withLogo ? loadImage(DARK.includes(variant) ? LOGO_LIGHT : LOGO) : Promise.resolve(null),
      document.fonts.load('800 40px "Bricolage Grotesque"'),
    ])
      .then(([assets, logo]) => {
        if (!live || !ref.current) return;
        renderMockup(ref.current, assets, spec(variant), {
          logo,
          logoMode,
          inkHex,
          text,
          scale,
          offsetX: 0,
          offsetY: 0,
        });
        setReady(true);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [variant, inkHex, logoMode, text, withLogo, scale]);

  const s = spec(variant);
  return (
    <canvas
      ref={ref}
      width={s?.w}
      height={s?.h}
      className={`mockcanvas ${ready ? "is-ready" : ""} ${className || ""}`}
      role="img"
      aria-label={label || "Product mock-up"}
    />
  );
}
