// Product templates for the Mock-up Studio.
//
// Every product is drawn in a 600 x 700 box. A view has:
//   base     path data for the printable silhouette (fill, print clip, outline)
//   under    parts drawn behind the body (inside of the neck, hood, handles)
//   details  seams, ribbing, pockets, drawstrings drawn on top of the print
//   folds    soft fabric folds, blurred and drawn on top of the print
//   presets  standard print positions: x/y = centre, w = width, rot = degrees
//
// "Left chest" means the wearer's left, which sits on the viewer's right in a
// front view. Prints can be dragged anywhere on the silhouette; presets are
// only starting points.

import { shade } from "./colour.js";

export const W = 600;
export const H = 700;

const dash = { strokeDasharray: "5 5" };

/* ---------------- T-shirt ---------------- */

const TEE_FRONT =
  "M214 92 C236 82 256 77 271 74 C281 103 319 103 329 74 C344 77 364 82 386 92 L466 124 C488 133 503 149 510 170 L546 266 C549 276 544 285 534 289 L476 309 C466 312 457 308 453 299 L438 262 L440 622 C440 638 430 648 414 649 C342 654 258 654 186 649 C170 648 160 638 160 622 L162 262 L147 299 C143 308 134 312 124 309 L66 289 C56 285 51 276 54 266 L90 170 C97 149 112 133 134 124 Z";
const TEE_BACK = TEE_FRONT.replace("C281 103 319 103 329 74", "C285 86 315 86 329 74");

const teeSeams = (t, back) => (
  <g fill="none" stroke={t.seam} strokeWidth="1.6" strokeLinecap="round">
    <path d="M134 124 C147 178 157 224 162 262" />
    <path d="M466 124 C453 178 443 224 438 262" />
    <path d="M62 277 C86 289 108 299 127 305" style={dash} />
    <path d="M538 277 C514 289 492 299 473 305" style={dash} />
    <path d="M162 632 C254 639 346 639 438 632" style={dash} />
    {back ? (
      <path d="M271 75 C285 89 315 89 329 75" stroke={t.rib} strokeWidth="9" />
    ) : (
      <>
        <path d="M268 73 C279 107 321 107 332 73" stroke={t.rib} strokeWidth="11" />
        <path d="M277 78 C287 99 313 99 323 78" style={dash} />
      </>
    )}
  </g>
);

const TEE_FOLDS = [
  "M176 300 C204 340 212 392 196 452",
  "M424 300 C396 340 388 392 404 452",
  "M120 200 C130 230 136 250 140 270",
];

const teePresetsFront = [
  { id: "left-chest", label: "Left chest", x: 372, y: 206, w: 80 },
  { id: "right-chest", label: "Right chest", x: 228, y: 206, w: 80 },
  { id: "center-chest", label: "Centre chest", x: 300, y: 238, w: 150 },
  { id: "full-front", label: "Full front", x: 300, y: 372, w: 250 },
  { id: "left-sleeve", label: "Left sleeve", x: 494, y: 226, w: 46, rot: 20 },
  { id: "right-sleeve", label: "Right sleeve", x: 106, y: 226, w: 46, rot: -20 },
  { id: "bottom-hem", label: "Bottom hem", x: 384, y: 590, w: 70 },
];

const teePresetsBack = [
  { id: "below-collar", label: "Below collar", x: 300, y: 128, w: 80 },
  { id: "upper-back", label: "Upper back", x: 300, y: 222, w: 210 },
  { id: "full-back", label: "Full back", x: 300, y: 370, w: 260 },
  { id: "lower-back", label: "Lower back", x: 300, y: 570, w: 130 },
];

/* ---------------- Hoodie / sweatshirt ---------------- */

const HOOD_BODY = (neck) =>
  `M206 104 C228 94 252 90 266 92 ${neck} C348 90 372 94 394 104 L466 132 C490 142 504 160 509 184 L540 510 L540 552 C540 560 534 566 526 566 L488 566 C480 566 474 560 473 552 L470 510 L442 274 L442 600 L444 640 C444 648 438 654 430 654 L170 654 C162 654 156 648 156 640 L158 600 L158 274 L130 510 L127 552 C126 560 120 566 112 566 L74 566 C66 566 60 560 60 552 L60 510 L91 184 C96 160 110 142 134 132 Z`;

const HOODIE_FRONT = HOOD_BODY("C282 118 318 118 334 92");
const HOODIE_BACK = HOOD_BODY("C282 102 318 102 334 92");
const SWEAT_FRONT = HOOD_BODY("C280 116 320 116 334 92");
const SWEAT_BACK = HOOD_BODY("C284 102 316 102 334 92");

const ribLines = (x0, x1, y0, y1, t) => {
  const lines = [];
  for (let x = x0 + 8; x < x1 - 4; x += 9) lines.push(<path key={x} d={`M${x} ${y0 + 4} L${x} ${y1 - 4}`} />);
  return (
    <g stroke={t.seam} strokeWidth="1" opacity="0.55">
      {lines}
    </g>
  );
};

const sleeveBodySeams = (t) => (
  <g fill="none" stroke={t.seam} strokeWidth="1.6" strokeLinecap="round">
    <path d="M134 132 C148 186 156 232 158 274" />
    <path d="M466 132 C452 186 444 232 442 274" />
    <path d="M60 512 L130 512" />
    <path d="M470 512 L540 512" />
    <path d="M158 600 L442 600" />
  </g>
);

const hoodieFrontDetails = (t) => {
  const string = t.dark ? shade(t.c, 0.62) : shade(t.c, -0.22);
  return (
    <g>
      {sleeveBodySeams(t)}
      {ribLines(60, 130, 512, 566, t)}
      {ribLines(470, 540, 512, 566, t)}
      {ribLines(156, 444, 600, 654, t)}
      <g fill="none" stroke={t.seam} strokeWidth="1.8">
        <path d="M196 452 L404 452 L432 590 L168 590 Z" />
        <path d="M200 458 L400 458" style={dash} />
      </g>
      <path d="M196 452 L168 590 M404 452 L432 590" stroke={t.line} strokeWidth="2.4" fill="none" />
      <g stroke={string} strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M286 114 C283 160 282 205 284 252" />
        <path d="M314 114 C317 160 318 205 316 252" />
      </g>
      <g fill={shade(string, -0.2)}>
        <rect x="280" y="248" width="8" height="20" rx="3" />
        <rect x="312" y="248" width="8" height="20" rx="3" />
      </g>
      <circle cx="286" cy="112" r="4.5" fill={t.inner} stroke={t.line} />
      <circle cx="314" cy="112" r="4.5" fill={t.inner} stroke={t.line} />
    </g>
  );
};

const hoodieUnderFront = (t) => (
  <g>
    <path d="M222 106 C210 50 252 14 300 14 C348 14 390 50 378 106 Z" fill={t.c} stroke={t.line} strokeWidth="2" />
    <path d="M256 102 C252 62 274 38 300 38 C326 38 348 62 344 102 C328 126 272 126 256 102 Z" fill={t.inner} />
    <path d="M256 102 C252 62 274 38 300 38 C326 38 348 62 344 102" fill="none" stroke={t.rib} strokeWidth="7" />
  </g>
);

const hoodieBackDetails = (t) => (
  <g>
    {sleeveBodySeams(t)}
    {ribLines(60, 130, 512, 566, t)}
    {ribLines(470, 540, 512, 566, t)}
    {ribLines(156, 444, 600, 654, t)}
    <path
      d="M222 98 C210 40 254 12 300 12 C346 12 390 40 378 98 C370 150 338 176 300 178 C262 176 230 150 222 98 Z"
      fill={t.c}
      stroke={t.line}
      strokeWidth="2"
    />
    <path d="M300 14 L300 176" stroke={t.seam} strokeWidth="1.6" fill="none" />
    <path d="M232 110 C246 150 270 166 300 168 C330 166 354 150 368 110" stroke={t.seam} strokeWidth="1.4" fill="none" style={dash} />
  </g>
);

const sweatFrontDetails = (t) => (
  <g>
    {sleeveBodySeams(t)}
    {ribLines(60, 130, 512, 566, t)}
    {ribLines(470, 540, 512, 566, t)}
    {ribLines(156, 444, 600, 654, t)}
    <path d="M262 90 C276 124 324 124 338 90" fill="none" stroke={t.rib} strokeWidth="16" />
    <path d="M270 96 C284 116 316 116 330 96" fill="none" stroke={t.seam} strokeWidth="1.4" style={dash} />
  </g>
);

const sweatBackDetails = (t) => (
  <g>
    {sleeveBodySeams(t)}
    {ribLines(60, 130, 512, 566, t)}
    {ribLines(470, 540, 512, 566, t)}
    {ribLines(156, 444, 600, 654, t)}
    <path d="M264 92 C280 106 320 106 336 92" fill="none" stroke={t.rib} strokeWidth="12" />
  </g>
);

const HOOD_FOLDS = [
  "M100 300 C108 360 112 420 108 480",
  "M500 300 C492 360 488 420 492 480",
  "M190 300 C210 350 214 400 204 440",
  "M410 300 C390 350 386 400 396 440",
];

const hoodiePresetsFront = [
  { id: "left-chest", label: "Left chest", x: 370, y: 214, w: 72 },
  { id: "right-chest", label: "Right chest", x: 230, y: 214, w: 72 },
  { id: "center-chest", label: "Centre chest", x: 300, y: 300, w: 150 },
  { id: "full-front", label: "Full front", x: 300, y: 320, w: 230 },
  { id: "pocket", label: "Pocket", x: 300, y: 520, w: 120 },
  { id: "left-sleeve", label: "Left sleeve", x: 498, y: 370, w: 44, rot: 6 },
  { id: "right-sleeve", label: "Right sleeve", x: 102, y: 370, w: 44, rot: -6 },
];

const hoodiePresetsBack = [
  { id: "hood", label: "On the hood", x: 300, y: 92, w: 90 },
  { id: "below-hood", label: "Below hood", x: 300, y: 232, w: 160 },
  { id: "full-back", label: "Full back", x: 300, y: 380, w: 260 },
  { id: "lower-back", label: "Lower back", x: 300, y: 560, w: 120 },
];

const sweatPresetsFront = [
  { id: "left-chest", label: "Left chest", x: 370, y: 210, w: 76 },
  { id: "right-chest", label: "Right chest", x: 230, y: 210, w: 76 },
  { id: "center-chest", label: "Centre chest", x: 300, y: 250, w: 160 },
  { id: "full-front", label: "Full front", x: 300, y: 380, w: 250 },
  { id: "left-sleeve", label: "Left sleeve", x: 498, y: 370, w: 44, rot: 6 },
  { id: "right-sleeve", label: "Right sleeve", x: 102, y: 370, w: 44, rot: -6 },
];

const sweatPresetsBack = [
  { id: "below-collar", label: "Below collar", x: 300, y: 140, w: 80 },
  { id: "upper-back", label: "Upper back", x: 300, y: 230, w: 210 },
  { id: "full-back", label: "Full back", x: 300, y: 380, w: 260 },
  { id: "lower-back", label: "Lower back", x: 300, y: 560, w: 120 },
];

/* ---------------- Polo ---------------- */

const POLO_FRONT = TEE_FRONT;
const POLO_BACK = TEE_BACK;

const poloFrontDetails = (t) => (
  <g>
    <g fill="none" stroke={t.seam} strokeWidth="1.6" strokeLinecap="round">
      <path d="M134 124 C147 178 157 224 162 262" />
      <path d="M466 124 C453 178 443 224 438 262" />
      <path d="M162 632 C254 639 346 639 438 632" style={dash} />
    </g>
    <g stroke={t.rib} strokeWidth="14" fill="none">
      <path d="M58 274 C84 287 108 298 128 305" />
      <path d="M542 274 C516 287 492 298 472 305" />
    </g>
    <path d="M287 100 L313 100 L313 238 L287 238 Z" fill="none" stroke={t.seam} strokeWidth="1.8" />
    {[132, 170, 208].map((y) => (
      <circle key={y} cx="300" cy={y} r="5.5" fill={t.inner} stroke={t.line} strokeWidth="1.2" />
    ))}
    <path d="M271 72 L299 130 L250 118 L234 86 C246 79 258 75 271 72 Z" fill={t.c} stroke={t.line} strokeWidth="2" />
    <path d="M329 72 L301 130 L350 118 L366 86 C354 79 342 75 329 72 Z" fill={t.c} stroke={t.line} strokeWidth="2" />
  </g>
);

const poloUnderFront = (t) => (
  <path d="M262 76 C280 56 320 56 338 76 L329 74 C318 64 282 64 271 74 Z" fill={t.inner} stroke={t.line} strokeWidth="1.5" />
);

const poloBackDetails = (t) => (
  <g>
    <g fill="none" stroke={t.seam} strokeWidth="1.6" strokeLinecap="round">
      <path d="M134 124 C147 178 157 224 162 262" />
      <path d="M466 124 C453 178 443 224 438 262" />
      <path d="M162 632 C254 639 346 639 438 632" style={dash} />
    </g>
    <g stroke={t.rib} strokeWidth="14" fill="none">
      <path d="M58 274 C84 287 108 298 128 305" />
      <path d="M542 274 C516 287 492 298 472 305" />
    </g>
    <path d="M258 70 C280 98 320 98 342 70" fill="none" stroke={t.c} strokeWidth="22" />
    <path d="M258 70 C280 98 320 98 342 70" fill="none" stroke={t.line} strokeWidth="1.5" />
    <path d="M255 82 C279 110 321 110 345 82" fill="none" stroke={t.line} strokeWidth="1.5" />
  </g>
);

const poloPresetsFront = [
  { id: "left-chest", label: "Left chest", x: 376, y: 216, w: 76 },
  { id: "right-chest", label: "Right chest", x: 224, y: 216, w: 76 },
  { id: "center", label: "Centre (below placket)", x: 300, y: 330, w: 150 },
  { id: "full-front", label: "Full front", x: 300, y: 420, w: 230 },
  { id: "left-sleeve", label: "Left sleeve", x: 494, y: 226, w: 44, rot: 20 },
  { id: "right-sleeve", label: "Right sleeve", x: 106, y: 226, w: 44, rot: -20 },
];

/* ---------------- Cap ---------------- */

const CAP_CROWN = "M118 420 C118 250 200 170 300 166 C400 170 482 250 482 420 Z";
const CAP_BRIM = "M86 420 C160 400 440 400 514 420 C528 462 470 500 300 498 C130 500 72 462 86 420 Z";

const capDetails = (t) => (
  <g>
    <path d={CAP_BRIM} fill={shade(t.c, t.dark ? 0.04 : -0.06)} stroke={t.line} strokeWidth="2" />
    <g fill="none" stroke={t.seam} strokeWidth="1.4">
      <path d="M102 432 C172 416 428 416 498 432" style={dash} />
      <path d="M110 448 C180 432 420 432 490 448" style={dash} />
    </g>
    <g fill="none" stroke={t.seam} strokeWidth="1.8">
      <path d="M300 168 L300 418" />
      <path d="M300 168 C236 210 206 300 204 418" />
      <path d="M300 168 C364 210 394 300 396 418" />
    </g>
    <circle cx="214" cy="262" r="6" fill={t.inner} stroke={t.line} />
    <circle cx="386" cy="262" r="6" fill={t.inner} stroke={t.line} />
    <circle cx="300" cy="166" r="12" fill={t.c} stroke={t.line} strokeWidth="2" />
  </g>
);

/* ---------------- Tote ---------------- */

const TOTE = "M128 248 L472 248 L488 640 C488 648 482 654 474 654 L126 654 C118 654 112 648 112 640 Z";

const toteUnder = (t) => (
  <g fill="none" strokeLinecap="round">
    <path d="M236 256 C240 146 270 116 300 116 C330 116 360 146 364 256" stroke={t.line} strokeWidth="28" />
    <path d="M236 256 C240 146 270 116 300 116 C330 116 360 146 364 256" stroke={shade(t.c, -0.1)} strokeWidth="24" />
    <path d="M214 256 C218 122 258 88 300 88 C342 88 382 122 386 256" stroke={t.line} strokeWidth="30" />
    <path d="M214 256 C218 122 258 88 300 88 C342 88 382 122 386 256" stroke={t.c} strokeWidth="26" />
  </g>
);

const toteDetails = (t) => (
  <g fill="none" stroke={t.seam} strokeWidth="1.6">
    <path d="M126 272 L474 272" style={dash} />
    <rect x="200" y="250" width="28" height="40" />
    <path d="M200 250 L228 290 M228 250 L200 290" />
    <rect x="372" y="250" width="28" height="40" />
    <path d="M372 250 L400 290 M400 250 L372 290" />
  </g>
);

/* ---------------- Mug ---------------- */

const MUG = "M156 176 L420 176 L420 496 C420 526 398 546 368 546 L208 546 C178 546 156 526 156 496 Z";

const mugUnder = (t) => (
  <g fill="none" strokeLinecap="round">
    <path d="M410 250 C500 250 522 300 522 360 C522 420 500 472 410 472" stroke={t.line} strokeWidth="38" />
    <path d="M410 250 C500 250 522 300 522 360 C522 420 500 472 410 472" stroke={t.c} strokeWidth="33" />
  </g>
);

const mugDetails = (t) => (
  <g>
    <path d="M156 176 C156 158 420 158 420 176 C420 194 156 194 156 176 Z" fill={t.c} stroke={t.line} strokeWidth="2" />
    <path d="M166 177 C166 165 410 165 410 177 C410 189 166 189 166 177 Z" fill={shade(t.c, t.dark ? 0.08 : -0.16)} />
    <rect x="190" y="200" width="16" height="320" rx="8" fill="#fff" opacity="0.28" />
  </g>
);

/* ---------------- Bottle ---------------- */

const BOTTLE = "M236 150 L364 150 C390 168 404 196 404 232 L404 628 C404 646 390 660 372 660 L228 660 C210 660 196 646 196 628 L196 232 C196 196 210 168 236 150 Z";

const bottleDetails = () => (
  <g>
    <path d="M252 70 L348 70 C356 70 362 76 362 84 L362 152 L238 152 L238 84 C238 76 244 70 252 70 Z" fill="#26272a" stroke="#111" strokeWidth="2" />
    <g stroke="#3a3b3f" strokeWidth="2">
      {[96, 112, 128].map((y) => (
        <path key={y} d={`M242 ${y} L358 ${y}`} />
      ))}
    </g>
    <path d="M300 44 C326 44 336 56 336 70 L264 70 C264 56 274 44 300 44 Z" fill="#1d1e20" />
    <rect x="224" y="230" width="14" height="380" rx="7" fill="#fff" opacity="0.3" />
  </g>
);

/* ---------------- Tumbler ---------------- */

const TUMBLER = "M178 160 L422 160 L410 470 C406 500 396 520 380 540 L372 640 C372 652 362 660 350 660 L250 660 C238 660 228 652 228 640 L220 540 C204 520 194 500 190 470 Z";

const tumblerUnder = (t) => (
  <g fill="none" strokeLinecap="round">
    <path d="M186 220 C112 220 100 262 100 322 C100 382 112 424 194 424" stroke={t.line} strokeWidth="36" />
    <path d="M186 220 C112 220 100 262 100 322 C100 382 112 424 194 424" stroke={t.c} strokeWidth="31" />
  </g>
);

const tumblerDetails = (t) => (
  <g>
    <path d="M170 126 L430 126 C436 126 440 130 440 136 L440 162 L160 162 L160 136 C160 130 164 126 170 126 Z" fill="#232427" stroke="#111" strokeWidth="2" />
    <rect x="320" y="56" width="20" height="72" rx="6" fill="#1d1e20" />
    <rect x="246" y="104" width="18" height="24" rx="5" fill="#1d1e20" />
    <path d="M190 470 C206 500 222 520 220 540 L380 540 C378 520 394 500 410 470" fill="none" stroke={t.seam} strokeWidth="1.6" />
    <rect x="206" y="190" width="14" height="320" rx="7" fill="#fff" opacity="0.26" />
  </g>
);

/* ---------------- Notebook ---------------- */

const NOTEBOOK = "M150 80 L462 80 C470 80 476 86 476 94 L476 616 C476 624 470 630 462 630 L150 630 C142 630 136 624 136 616 L136 94 C136 86 142 80 150 80 Z";

const notebookUnder = () => (
  <path d="M470 92 L488 98 L488 622 L470 628 Z" fill="#f2efe7" stroke="#c9c3b6" strokeWidth="1.5" />
);

const notebookDetails = (t) => (
  <g>
    <path d="M136 94 C136 86 142 80 150 80 L168 80 L168 630 L150 630 C142 630 136 624 136 616 Z" fill="#000" opacity="0.14" />
    <path d="M168 80 L168 630" stroke={t.seam} strokeWidth="1.5" />
    <rect x="424" y="80" width="14" height="550" fill={shade(t.c, t.dark ? 0.12 : -0.35)} stroke={t.line} />
    <path d="M300 630 L300 676 L312 664 L324 676 L324 630" fill="#b23a3a" />
  </g>
);

/* ---------------- Pen ---------------- */

const PEN = "M276 120 L324 120 L324 560 L276 560 Z";

const penDetails = (t) => (
  <g>
    <path d="M276 560 L324 560 L310 620 L300 646 L290 620 Z" fill="#c9a24a" stroke="#8a6c2a" strokeWidth="1.5" />
    <rect x="272" y="320" width="56" height="12" fill="#c9a24a" stroke="#8a6c2a" />
    <path d="M276 120 C276 96 324 96 324 120 Z" fill={t.c} stroke={t.line} strokeWidth="2" />
    <rect x="272" y="96" width="56" height="10" fill="#c9a24a" />
    <path d="M328 112 C344 112 346 124 346 140 L346 300 C346 312 338 316 334 306 L330 140" fill="#c9a24a" stroke="#8a6c2a" strokeWidth="1.5" />
    <rect x="284" y="130" width="6" height="420" rx="3" fill="#fff" opacity="0.28" />
  </g>
);

/* ---------------- Catalogue ---------------- */

const apparel = [
  { id: "white", label: "White", hex: "#f4f3ef" },
  { id: "black", label: "Black", hex: "#1d1e21" },
  { id: "heather", label: "Heather grey", hex: "#a9aaa6" },
  { id: "charcoal", label: "Charcoal", hex: "#3b3d40" },
  { id: "navy", label: "Navy", hex: "#1f2a44" },
  { id: "royal", label: "Royal blue", hex: "#2d4fa0" },
  { id: "sky", label: "Sky blue", hex: "#9cc3e4" },
  { id: "bottle", label: "Bottle green", hex: "#1f4a36" },
  { id: "maroon", label: "Maroon", hex: "#6b1f2b" },
  { id: "mustard", label: "Mustard", hex: "#d9a53a" },
  { id: "lavender", label: "Lavender", hex: "#b9aed6" },
  { id: "cream", label: "Cream", hex: "#ece5d4" },
];

const pick = (ids) => ids.map((id) => apparel.find((c) => c.id === id));

export const products = [
  {
    id: "tee",
    label: "T-Shirt",
    group: "Apparel",
    need: "Custom Apparel",
    colours: apparel,
    views: {
      front: { label: "Front", base: [TEE_FRONT], under: (t) => <path d="M271 74 C284 60 316 60 329 74 C321 96 279 96 271 74 Z" fill={t.inner} />, details: (t) => teeSeams(t, false), folds: TEE_FOLDS, presets: teePresetsFront },
      back: { label: "Back", base: [TEE_BACK], details: (t) => teeSeams(t, true), folds: TEE_FOLDS, presets: teePresetsBack },
    },
    start: { view: "front", preset: "center-chest" },
  },
  {
    id: "hoodie",
    label: "Hoodie",
    group: "Apparel",
    need: "Custom Apparel",
    colours: pick(["black", "charcoal", "heather", "navy", "bottle", "maroon", "royal", "white", "cream", "lavender"]),
    views: {
      front: { label: "Front", base: [HOODIE_FRONT], under: hoodieUnderFront, details: hoodieFrontDetails, folds: HOOD_FOLDS, presets: hoodiePresetsFront },
      back: { label: "Back", base: [HOODIE_BACK], details: hoodieBackDetails, folds: HOOD_FOLDS, presets: hoodiePresetsBack },
    },
    start: { view: "front", preset: "center-chest" },
  },
  {
    id: "sweatshirt",
    label: "Sweatshirt",
    group: "Apparel",
    need: "Custom Apparel",
    colours: pick(["heather", "black", "navy", "cream", "bottle", "maroon", "white", "lavender", "sky"]),
    views: {
      front: { label: "Front", base: [SWEAT_FRONT], under: (t) => <path d="M266 92 C282 74 318 74 334 92 C320 110 280 110 266 92 Z" fill={t.inner} />, details: sweatFrontDetails, folds: HOOD_FOLDS, presets: sweatPresetsFront },
      back: { label: "Back", base: [SWEAT_BACK], details: sweatBackDetails, folds: HOOD_FOLDS, presets: sweatPresetsBack },
    },
    start: { view: "front", preset: "center-chest" },
  },
  {
    id: "polo",
    label: "Polo",
    group: "Apparel",
    need: "Custom Apparel",
    colours: pick(["white", "black", "navy", "royal", "mustard", "bottle", "maroon", "heather", "sky"]),
    views: {
      front: { label: "Front", base: [POLO_FRONT], under: poloUnderFront, details: poloFrontDetails, folds: TEE_FOLDS, presets: poloPresetsFront },
      back: { label: "Back", base: [POLO_BACK], details: poloBackDetails, folds: TEE_FOLDS, presets: teePresetsBack },
    },
    start: { view: "front", preset: "left-chest" },
  },
  {
    id: "cap",
    label: "Cap",
    group: "Apparel",
    need: "Custom Apparel",
    colours: pick(["black", "white", "navy", "heather", "bottle", "maroon", "cream"]),
    views: {
      front: {
        label: "Front",
        base: [CAP_CROWN],
        details: capDetails,
        folds: ["M170 300 C180 340 186 380 186 410", "M430 300 C420 340 414 380 414 410"],
        presets: [
          { id: "front", label: "Front panel", x: 300, y: 320, w: 150 },
          { id: "front-small", label: "Front, small", x: 300, y: 340, w: 96 },
          { id: "left-panel", label: "Left panel", x: 372, y: 330, w: 64, rot: 8 },
          { id: "right-panel", label: "Right panel", x: 228, y: 330, w: 64, rot: -8 },
        ],
      },
    },
    start: { view: "front", preset: "front" },
  },
  {
    id: "tote",
    label: "Tote Bag",
    group: "Bags",
    need: "Community Swag",
    colours: [
      { id: "natural", label: "Natural", hex: "#ece4d2" },
      { id: "black", label: "Black", hex: "#1d1e21" },
      { id: "navy", label: "Navy", hex: "#1f2a44" },
      { id: "olive", label: "Olive", hex: "#5d6140" },
      { id: "jute", label: "Jute", hex: "#b99a6c" },
    ],
    views: {
      front: {
        label: "Front",
        base: [TOTE],
        under: toteUnder,
        details: toteDetails,
        folds: ["M180 300 C190 400 186 520 176 620", "M420 300 C410 400 414 520 424 620"],
        presets: [
          { id: "center", label: "Centre", x: 300, y: 450, w: 220 },
          { id: "full", label: "Full panel", x: 300, y: 455, w: 310 },
          { id: "top", label: "Top", x: 300, y: 340, w: 150 },
          { id: "bottom-right", label: "Bottom corner", x: 410, y: 600, w: 70 },
        ],
      },
    },
    start: { view: "front", preset: "center" },
  },
  {
    id: "mug",
    label: "Mug",
    group: "Drinkware",
    need: "Corporate Gifting",
    colours: [
      { id: "white", label: "White", hex: "#f5f5f2" },
      { id: "black", label: "Black", hex: "#1f2022" },
      { id: "navy", label: "Navy", hex: "#22304f" },
      { id: "sage", label: "Sage", hex: "#8fa58d" },
      { id: "blush", label: "Blush", hex: "#e8c7cf" },
    ],
    views: {
      front: {
        label: "Front",
        base: [MUG],
        under: mugUnder,
        details: mugDetails,
        presets: [
          { id: "center", label: "Centre", x: 288, y: 362, w: 160 },
          { id: "large", label: "Large", x: 288, y: 362, w: 220 },
          { id: "left", label: "Left of handle", x: 214, y: 362, w: 80 },
        ],
      },
    },
    start: { view: "front", preset: "center" },
  },
  {
    id: "bottle",
    label: "Steel Bottle",
    group: "Drinkware",
    need: "Corporate Gifting",
    colours: [
      { id: "black", label: "Black", hex: "#1d1e21" },
      { id: "white", label: "White", hex: "#f2f2ef" },
      { id: "steel", label: "Steel", hex: "#b9bcbf" },
      { id: "navy", label: "Navy", hex: "#22304f" },
      { id: "sage", label: "Sage", hex: "#8fa58d" },
      { id: "blush", label: "Blush", hex: "#e8c7cf" },
    ],
    views: {
      front: {
        label: "Front",
        base: [BOTTLE],
        details: bottleDetails,
        presets: [
          { id: "center", label: "Centre", x: 300, y: 410, w: 150 },
          { id: "vertical", label: "Down the side", x: 300, y: 420, w: 280, rot: -90 },
          { id: "top", label: "Top", x: 300, y: 270, w: 110 },
          { id: "bottom", label: "Bottom", x: 300, y: 590, w: 110 },
        ],
      },
    },
    start: { view: "front", preset: "center" },
  },
  {
    id: "tumbler",
    label: "Tumbler",
    group: "Drinkware",
    need: "Event Merchandise",
    colours: [
      { id: "blush", label: "Blush", hex: "#e8c9d2" },
      { id: "slate", label: "Slate", hex: "#8b8c8a" },
      { id: "white", label: "White", hex: "#eeeeea" },
      { id: "black", label: "Black", hex: "#232425" },
      { id: "sage", label: "Sage", hex: "#9bb09a" },
      { id: "lilac", label: "Lilac", hex: "#c4b8dc" },
    ],
    views: {
      front: {
        label: "Front",
        base: [TUMBLER],
        under: tumblerUnder,
        details: tumblerDetails,
        presets: [
          { id: "center", label: "Centre", x: 300, y: 330, w: 170 },
          { id: "vertical", label: "Down the side", x: 300, y: 330, w: 230, rot: -90 },
          { id: "small", label: "Small", x: 300, y: 300, w: 110 },
          { id: "lower", label: "Lower", x: 300, y: 600, w: 80 },
        ],
      },
    },
    start: { view: "front", preset: "center" },
  },
  {
    id: "notebook",
    label: "Notebook",
    group: "Desk",
    need: "Corporate Gifting",
    colours: [
      { id: "black", label: "Black", hex: "#1c1c1d" },
      { id: "tan", label: "Tan", hex: "#a8743f" },
      { id: "navy", label: "Navy", hex: "#22304f" },
      { id: "beech", label: "Beech wood", hex: "#d3a56e" },
      { id: "grey", label: "Grey", hex: "#8e8f8c" },
      { id: "white", label: "White", hex: "#f1efe9" },
    ],
    views: {
      front: {
        label: "Cover",
        base: [NOTEBOOK],
        under: notebookUnder,
        details: notebookDetails,
        presets: [
          { id: "center", label: "Centre", x: 294, y: 330, w: 190 },
          { id: "large", label: "Large", x: 294, y: 355, w: 240 },
          { id: "top", label: "Top", x: 294, y: 190, w: 150 },
          { id: "bottom-right", label: "Bottom corner", x: 372, y: 568, w: 70 },
          { id: "bottom-left", label: "Bottom left", x: 226, y: 568, w: 70 },
        ],
      },
    },
    start: { view: "front", preset: "center" },
  },
  {
    id: "pen",
    label: "Metal Pen",
    group: "Desk",
    need: "Corporate Gifting",
    colours: [
      { id: "black", label: "Black", hex: "#17181a" },
      { id: "navy", label: "Navy", hex: "#1f2a44" },
      { id: "silver", label: "Silver", hex: "#c7c9cc" },
      { id: "white", label: "White", hex: "#f2f2ef" },
    ],
    views: {
      front: {
        label: "Barrel",
        base: [PEN],
        details: penDetails,
        presets: [
          { id: "barrel", label: "Upper barrel", x: 300, y: 222, w: 150, rot: -90 },
          { id: "lower", label: "Lower barrel", x: 300, y: 446, w: 160, rot: -90 },
        ],
      },
    },
    start: { view: "front", preset: "barrel" },
    textFirst: true,
  },
];

export const groups = [...new Set(products.map((p) => p.group))];

export const findProduct = (id) => products.find((p) => p.id === id) ?? products[0];

export const findColour = (product, id) => product.colours.find((c) => c.id === id) ?? product.colours[0];

export const findPreset = (product, view, id) => product.views[view]?.presets.find((p) => p.id === id);

export const inkColours = [
  { id: "black", label: "Black", hex: "#1c1c1c" },
  { id: "white", label: "White", hex: "#f7f7f4" },
  { id: "gold", label: "Gold foil", hex: "#c9a24a" },
  { id: "silver", label: "Laser engrave", hex: "#c9c9c6" },
  { id: "blue", label: "Blue", hex: "#3056d3" },
  { id: "red", label: "Red", hex: "#cf5a3c" },
];
