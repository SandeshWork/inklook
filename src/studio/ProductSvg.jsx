import { forwardRef, useId } from "react";
import { H, W } from "./products.jsx";
import { tones } from "./colour.js";

// Renders one product view as SVG: under-parts, the coloured body, the prints
// (clipped to the body), then fabric shading, folds and seams on top so the
// print sits in the material rather than floating over it.
//
// Used interactively in the Studio and statically (renderToStaticMarkup) for
// downloads, so it only uses plain SVG and data-URL images.
const ProductSvg = forwardRef(function ProductSvg(
  { product, view, colour, prints = [], arts = {}, selectedId, interactive = false, onGrab, className, title },
  ref,
) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const v = product.views[view];
  const t = tones(colour);
  const clip = `${uid}-clip`;
  const blend = t.dark ? "normal" : "multiply";

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${W} ${H}`}
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      className={className}
      role="img"
      aria-label={title}
    >
      <defs>
        <clipPath id={clip}>
          {v.base.map((d) => (
            <path key={d} d={d} />
          ))}
        </clipPath>
        <linearGradient id={`${uid}-h`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity={t.dark ? 0.35 : 0.2} />
          <stop offset="0.2" stopColor="#000" stopOpacity="0.03" />
          <stop offset="0.5" stopColor="#fff" stopOpacity={t.dark ? 0.05 : 0.08} />
          <stop offset="0.8" stopColor="#000" stopOpacity="0.03" />
          <stop offset="1" stopColor="#000" stopOpacity={t.dark ? 0.35 : 0.2} />
        </linearGradient>
        <linearGradient id={`${uid}-v`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={t.dark ? 0.06 : 0.1} />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity={t.dark ? 0.2 : 0.1} />
        </linearGradient>
        <filter id={`${uid}-blur`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id={`${uid}-grain`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="3" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.09 0" />
        </filter>
        <filter id={`${uid}-shadow`} x="-10%" y="-10%" width="120%" height="125%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#000" floodOpacity="0.16" />
        </filter>
      </defs>

      <g filter={`url(#${uid}-shadow)`}>
        {v.under && v.under(t)}
        <g fill={t.c}>
          {v.base.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>

      <g clipPath={`url(#${clip})`}>
        {prints.map((p) => {
          const art = arts[p.id];
          if (!art) return null;
          const w = p.w;
          const h = (p.w * art.h) / art.w;
          return (
            <g
              key={p.id}
              transform={`translate(${p.x} ${p.y}) rotate(${p.rot || 0})`}
              style={{ mixBlendMode: art.light && !t.dark ? "normal" : blend }}
              opacity={t.dark ? 0.97 : 0.95}
            >
              <image href={art.url} x={-w / 2} y={-h / 2} width={w} height={h} preserveAspectRatio="none" />
            </g>
          );
        })}

        <rect x="0" y="0" width={W} height={H} fill={`url(#${uid}-h)`} />
        <rect x="0" y="0" width={W} height={H} fill={`url(#${uid}-v)`} />
        {v.folds && (
          <g filter={`url(#${uid}-blur)`} fill="none" strokeLinecap="round">
            {v.folds.map((d) => (
              <path key={d} d={d} stroke="#000" strokeOpacity={t.dark ? 0.32 : 0.12} strokeWidth="14" />
            ))}
            {v.folds.map((d) => (
              <path key={`${d}-hl`} d={d} transform="translate(12 0)" stroke="#fff" strokeOpacity={t.dark ? 0.05 : 0.18} strokeWidth="8" />
            ))}
          </g>
        )}
        <rect x="0" y="0" width={W} height={H} filter={`url(#${uid}-grain)`} />
      </g>

      {v.details && v.details(t)}
      <g fill="none" stroke={t.line} strokeWidth="2" strokeLinejoin="round">
        {v.base.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {interactive &&
        prints.map((p) => {
          const art = arts[p.id];
          if (!art) return null;
          const w = p.w;
          const h = (p.w * art.h) / art.w;
          const on = p.id === selectedId;
          return (
            <g key={`h-${p.id}`} transform={`translate(${p.x} ${p.y}) rotate(${p.rot || 0})`}>
              <rect
                x={-w / 2 - 6}
                y={-h / 2 - 6}
                width={w + 12}
                height={h + 12}
                fill="transparent"
                stroke={on ? "#3056d3" : "transparent"}
                strokeWidth="2"
                strokeDasharray="6 5"
                style={{ cursor: "move" }}
                onPointerDown={(e) => onGrab?.(e, p, "move")}
              />
              {on && (
                <>
                  <line x1="0" y1={-h / 2 - 6} x2="0" y2={-h / 2 - 30} stroke="#3056d3" strokeWidth="2" />
                  <circle
                    cx="0"
                    cy={-h / 2 - 34}
                    r="9"
                    fill="#fff"
                    stroke="#3056d3"
                    strokeWidth="2.5"
                    style={{ cursor: "grab" }}
                    onPointerDown={(e) => onGrab?.(e, p, "rotate")}
                  />
                  <rect
                    x={w / 2 - 3}
                    y={h / 2 - 3}
                    width="18"
                    height="18"
                    rx="3"
                    fill="#3056d3"
                    stroke="#fff"
                    strokeWidth="2"
                    style={{ cursor: "nwse-resize" }}
                    onPointerDown={(e) => onGrab?.(e, p, "resize")}
                  />
                </>
              )}
            </g>
          );
        })}
    </svg>
  );
});

export default ProductSvg;
