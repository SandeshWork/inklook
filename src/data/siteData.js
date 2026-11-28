import { siteImages } from "./siteImages.js";

const work = (name) => `/work/${name}.webp`;

// Every piece of copy on the site lives here.
// Anything marked PLACEHOLDER is not real yet. See PLACEHOLDERS.md for the full list.

export const company = {
  name: "InkLook",
  tagline: "Merchandise. Gifting. Events.",
  email: "hello@inklook.example", // PLACEHOLDER: real enquiry inbox
  phone: "", // PLACEHOLDER: optional phone or WhatsApp number
  city: "", // PLACEHOLDER: city / service area, e.g. "Pune, shipping across India"
  socials: [
    // PLACEHOLDER: real profile URLs. Links with an empty href are hidden.
    { label: "Instagram", href: "" },
    { label: "LinkedIn", href: "" },
  ],
};

export const navLinks = [
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Mock-up Studio", to: "/studio" },
  { label: "Our Work", to: "/work" },
  { label: "How It Works", to: "/process" },
  { label: "About", to: "/about" },
];

export const footerLinks = [
  ...navLinks,
  { label: "Events", to: "/events" },
  { label: "Get a quote", to: "/contact" },
];

// Clients from InkLook's production photos.
// CHECK: confirm each client is happy to be named on the site.
export const trustClients = [
  "Postman",
  "Hashnode",
  "DevFest Mumbai",
  "Elastic",
  "imagekit.io",
  "React India",
  "WeDesi",
  "EDT",
  "BITS Pilani PIEDS",
];

export const services = [
  {
    number: "01",
    icon: "Shirt",
    title: "Custom Merchandise",
    description:
      "T-shirts, hoodies, jackets, caps, bags and more, customised around your brand.",
    details: [
      "T-shirts, hoodies, jackets and polos",
      "Caps, bags and accessories",
      "Designed around your brand, not just a logo",
    ],
    // PLACEHOLDER: print methods offered (screen print, embroidery, DTF...) not stated yet
  },
  {
    number: "02",
    icon: "Gift",
    title: "Corporate Gifting",
    description:
      "Curated gift kits for employees, clients, partners and communities.",
    details: [
      "Onboarding and welcome kits",
      "Festive and milestone gifting",
      "Client and partner thank-yous",
    ],
  },
  {
    number: "03",
    icon: "CalendarDays",
    title: "Event Merchandise",
    description:
      "Branded merchandise for conferences, meetups, hackathons, launches and community events.",
    details: [
      "Attendee, speaker and volunteer kits",
      "Lanyards, badges and wristbands",
      "Delivered to the venue on time",
    ],
  },
  {
    number: "04",
    icon: "PackageCheck",
    title: "Fulfilment",
    description:
      "From sourcing and production to packaging, warehousing and delivery, handled end to end.",
    details: [
      "Kitting and custom packaging",
      "Storage for repeat orders",
      "Delivery to offices, venues or home addresses",
    ],
  },
];

// Product photos are InkLook's own production shots (public/work), except
// the few marked PLACEHOLDER, which are still Unsplash stock.
export const productCategories = [
  {
    slug: "apparel",
    label: "Apparel",
    items: [
      { name: "T-Shirts", image: work("hashnode-docs-tee") },
      { name: "Hoodies", image: work("wedesi-hoodie-back") },
      { name: "Polos", image: work("coastal-ride-polo") },
      { name: "Jackets", image: siteImages.apparel }, // PLACEHOLDER image
      { name: "Caps", image: siteImages.productCap }, // PLACEHOLDER image
    ],
  },
  {
    slug: "event-essentials",
    label: "Event Essentials",
    items: [
      { name: "Canvas Totes", image: work("imagekit-tote") },
      { name: "Jute Bags", image: work("pieds-jute-bag") },
      { name: "Stickers", image: work("react-india-stickers") },
      { name: "Lanyards", image: siteImages.productLanyard }, // PLACEHOLDER image
      { name: "Badges", image: siteImages.heroBadge }, // PLACEHOLDER image
    ],
  },
  {
    slug: "brand-essentials",
    label: "Brand Essentials",
    items: [
      { name: "Notebooks", image: work("edt-notebook") },
      { name: "Diaries", image: work("pieds-diary") },
      { name: "Pens", image: work("hashnode-pen-box") },
      { name: "Sports Bottles", image: work("postman-bottles") },
      { name: "Tumblers", image: work("devfest-tumbler-pink") },
      { name: "Mugs", image: work("elastic-mug") },
      { name: "Travel Cups", image: work("hashnode-travel-cup") },
    ],
  },
  {
    slug: "premium-gifting",
    label: "Premium Gifting",
    items: [
      { name: "Executive Gift Sets", image: work("postman-gift-set") },
      { name: "Welcome Kits", image: work("pieds-kit") },
      { name: "Glass Bottles", image: work("edt-bottle-studio") },
      { name: "Flasks", image: work("hashnode-flask-2") },
      { name: "Pen Gift Boxes", image: work("postman-pen-box") },
    ],
  },
];

export const processSteps = [
  { number: "01", title: "Brief", description: "Tell us what you're building." },
  {
    number: "02",
    title: "Design",
    description: "We turn your idea into a merchandise concept.",
  },
  {
    number: "03",
    title: "Source",
    description: "We find the right products, materials and production methods.",
  },
  {
    number: "04",
    title: "Produce",
    description: "Your merchandise is manufactured and quality checked.",
  },
  {
    number: "05",
    title: "Pack",
    description: "Everything is packed exactly how your project needs it.",
  },
  {
    number: "06",
    title: "Deliver",
    description:
      "We get it where it needs to go: offices, events or individual addresses.",
  },
];

// PLACEHOLDER: typical lead times per stage, minimum order quantities and pricing
// are not stated anywhere on the site yet.

export const eventChecklist = [
  "Attendee T-shirts",
  "Speaker kits",
  "Volunteer kits",
  "Sponsor merchandise",
  "Lanyards & badges",
  "Stickers",
  "Tote bags",
  "Welcome kits",
  "Swag boxes",
];

// Real InkLook projects, from InkLook's own production photos.
// Descriptions only state what the photos show.
// CHECK: confirm each client is happy to be shown as a reference.
export const projects = [
  {
    slug: "postman",
    client: "Postman",
    category: "Corporate gifting",
    description:
      "Matte black pens, sports bottles and an executive gift set with notebook, pen, USB drive, card holder and flask.",
    image: work("postman-bottles"),
    gallery: ["postman-gift-set", "postman-pen-box", "postman-stylus-pen", "postman-bottle"].map(work),
  },
  {
    slug: "hashnode",
    client: "Hashnode",
    category: "Team & event merch",
    description:
      "Gold-printed pens in gift boxes, flasks, travel cups and tees, plus a Workcation 2024 Bangalore notebook and jute bag.",
    image: work("hashnode-jute-bag"),
    gallery: ["hashnode-pen-box", "hashnode-flask", "hashnode-travel-cup", "hashnode-notebook", "hashnode-docs-tee"].map(work),
  },
  {
    slug: "devfest-mumbai",
    client: "DevFest Mumbai",
    category: "Event merchandise",
    description: "Handled tumblers in four colours, printed “I’m famous at DevFest Mumbai” and boxed one by one.",
    image: work("devfest-tumbler-pink"),
    gallery: ["devfest-tumbler-grey-2", "devfest-tumbler-black", "devfest-tumbler-white", "devfest-tumbler-pink-boxes"].map(work),
  },
  {
    slug: "pieds",
    client: "Pilani Innovation & Entrepreneurship Development Society",
    category: "Community kit",
    description: "One geometric identity carried across jute bags, a 2022 diary, a bottle, pens and hoodies.",
    image: work("pieds-kit"),
    gallery: ["pieds-jute-bag", "pieds-diary", "pieds-hoodie-back", "pieds-hoodie-front", "pieds-pens"].map(work),
  },
  {
    slug: "edt",
    client: "EDT",
    category: "Brand essentials",
    description: "Glass bottles with bamboo lids and wood-cover notebooks.",
    image: work("edt-bottle-pink"),
    gallery: ["edt-notebook", "edt-bottle-blue", "edt-bottle-green", "edt-glass-bottle"].map(work),
  },
  {
    slug: "wedesi",
    client: "WeDesi",
    category: "Apparel",
    description: "Black hoodies with a chest logo and a full-back illustration.",
    image: work("wedesi-hoodie-back"),
    gallery: ["wedesi-hoodie-front"].map(work),
  },
  {
    slug: "coastal-ride",
    client: "Coastal Ride 2024",
    category: "Group apparel",
    description: "Yellow polos with a chest badge, a sleeve print and a name on every back.",
    image: work("coastal-ride-polo"),
    gallery: ["coastal-ride-sleeve", "coastal-ride-name"].map(work),
  },
  {
    slug: "imagekit",
    client: "imagekit.io",
    category: "Event swag",
    description: "Natural canvas totes with a one-colour illustration print.",
    image: work("imagekit-tote"),
    gallery: [],
  },
  {
    slug: "react-india",
    client: "React India",
    category: "Stickers",
    description: "Die-cut sticker sheets in the event's beach theme.",
    image: work("react-india-stickers"),
    gallery: [],
  },
  {
    slug: "elastic",
    client: "Elastic",
    category: "Drinkware",
    description: "Glazed ceramic mugs with a white logo print.",
    image: work("elastic-mug"),
    gallery: [],
  },
];

export const whyReasons = [
  {
    title: "Designed around your brand",
    description:
      "We don't believe in simply placing logos on products. Every piece should feel like it belongs to your brand.",
  },
  {
    title: "Flexible quantities",
    description:
      "Whether you're ordering for a small team or a large event, we work around your requirements.",
  },
  {
    title: "End-to-end execution",
    description:
      "Design, sourcing, production, packaging and delivery, handled through one partner.",
  },
  {
    title: "Built for fast-moving teams",
    description:
      "We understand startups, communities and events where timelines matter.",
  },
  {
    title: "Quality people actually want",
    description:
      "Because the best swag isn't the one people receive. It's the one they keep.",
  },
];

// PLACEHOLDER: replace with real client quotes (with permission to publish).
export const testimonials = [
  {
    quote:
      "Placeholder testimonial. Replace with a real client quote about working with InkLook.",
    name: "Client Name",
    role: "Role",
    company: "Company",
  },
  {
    quote:
      "Placeholder testimonial. Replace with a real client quote about the merchandise experience.",
    name: "Client Name",
    role: "Role",
    company: "Company",
  },
];

// PLACEHOLDER: company story for the About page (founding year, founders, where
// production happens, team size). Keep it factual; nothing here is published until filled.
export const about = {
  story: "",
  founded: "",
  team: [],
};

export const quoteNeedOptions = [
  "Event Merchandise",
  "Corporate Gifting",
  "Custom Apparel",
  "Community Swag",
  "Something Else",
];

export const quoteQuantityOptions = ["50–100", "100–250", "250–500", "500+"];
