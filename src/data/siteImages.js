// Centralised image configuration.
//
// Replace any of these values with local paths (e.g. "/images/hero.jpg" placed
// in /public/images/) or your own hosted URLs. Components read images from this
// file only, so swapping the visual identity is a matter of editing this file.
//
// PLACEHOLDER: these are Unsplash stock photos. Swap in real InkLook product
// and event photography when available.

const unsplash = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const siteImages = {
  // Pixabay (free licence): "woman-guide-badge" by Surprising_Media, "name-tag" by BRRT. Rehosted in /public/stock.
  heroBadge: "/stock/badge-holders.webp",

  event: unsplash("photo-1540575467063-178a50c2df87", 1600),
  gifting: unsplash("photo-1549465220-1a8b9238cd48", 1600),
  apparel: unsplash("photo-1489987707025-afc232f7ea0f", 1600),
  packaging: unsplash("photo-1607344645866-009c320b63e0", 1600),

  productTshirt: unsplash("photo-1503341504253-dff4815485f1", 900),
  productHoodie: unsplash("photo-1556821840-3a63f95609a7", 900),
  productCap: unsplash("photo-1588850561407-ed78c282e89b", 900),
  productTote: unsplash("photo-1591561954557-26941169b49e", 900),
  productLanyard: "/stock/lanyard.webp",
  productNotebook: unsplash("photo-1531346878377-a5be20888e57", 900),
  productBottle: unsplash("photo-1602143407151-7111542de6e8", 900),
  productMug: unsplash("photo-1514228742587-6b1558fcca3d", 900),
  productSticker: unsplash("photo-1618004652321-13a63e576b80", 900),
  productGiftBox: unsplash("photo-1549465220-1a8b9238cd48", 900),

  projectOne: unsplash("photo-1540575467063-178a50c2df87", 1400),
  projectTwo: unsplash("photo-1556761175-5973dc0f32e7", 1400),
  projectThree: unsplash("photo-1511578314322-379afb476865", 1400),
};
