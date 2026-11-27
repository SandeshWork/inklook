// Real-photo blanks for the Mock-up Studio.
//
// Each product has two files in /public/mockups, both 1000x1000:
//   <id>-base.webp  the photo, cut out, fabric converted to neutral grey so
//                   any blank colour can be multiplied over it
//   <id>-mask.png   alpha mask of the recolourable fabric only
//
// print: the printable area in the 1000px canvas (centre x, top y, width,
// height). Artwork is fitted inside it, centred.
//
// Photos: Pixabay Content License (free for commercial use, no attribution
// required). Credits kept here and shown on the Studio page anyway.

export const mockups = [
  {
    id: "tee",
    label: "T-Shirt",
    need: "Custom Apparel",
    print: { cx: 500, top: 300, w: 330, h: 380 },
    credit: { by: "nattyjeff", url: "https://pixabay.com/photos/blank-tshirt-male-fashion-top-1886008/" },
  },
  {
    id: "sweat",
    label: "Sweatshirt",
    need: "Custom Apparel",
    print: { cx: 515, top: 560, w: 270, h: 260 },
    credit: { by: "T-Shirtbedrucken", url: "https://pixabay.com/photos/girl-model-fashion-clothing-9627837/" },
  },
  {
    id: "tote",
    label: "Tote Bag",
    need: "Community Swag",
    print: { cx: 506, top: 560, w: 330, h: 300 },
    credit: { by: "BRRT", url: "https://pixabay.com/photos/bag-cotton-cotton-bag-textile-wall-4364558/" },
  },
  {
    id: "cap",
    label: "Cap",
    need: "Custom Apparel",
    print: { cx: 400, top: 330, w: 230, h: 150 },
    credit: { by: "Mediamodifier", url: "https://pixabay.com/illustrations/cap-hat-mockup-white-cap-fashion-6345767/" },
  },
  {
    id: "mug",
    label: "Mug",
    need: "Corporate Gifting",
    print: { cx: 400, top: 330, w: 330, h: 330 },
    credit: { by: "adonyig", url: "https://pixabay.com/photos/spawning-drink-porcelain-liquid-3935843/" },
  },
];

export const blankColours = [
  { id: "white", label: "White", hex: "#F7F4EE" },
  { id: "black", label: "Black", hex: "#2A2826" },
  { id: "grey", label: "Heather grey", hex: "#B8B5AE" },
  { id: "blue", label: "Riso blue", hex: "#2B78C2" },
  { id: "pink", label: "Fluoro pink", hex: "#FF5DB8" },
  { id: "yellow", label: "Yellow", hex: "#FFE433" },
  { id: "green", label: "Forest", hex: "#2F5D47" },
];

export const inkColours = [
  { id: "black", label: "Black ink", hex: "#141210" },
  { id: "white", label: "White ink", hex: "#FFFFFF" },
  { id: "pink", label: "Pink ink", hex: "#FF48B0" },
  { id: "blue", label: "Blue ink", hex: "#0078BF" },
  { id: "red", label: "Red ink", hex: "#FF4F28" },
  { id: "yellow", label: "Yellow ink", hex: "#FFE800" },
];

export const findMockup = (id) => mockups.find((m) => m.id === id) ?? mockups[0];
