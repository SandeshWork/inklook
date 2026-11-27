import { siteImages } from "./siteImages.js";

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

// PLACEHOLDER: real client names (or swap the text tape for logo images).
export const trustClients = [
  "Client 01",
  "Client 02",
  "Client 03",
  "Client 04",
  "Client 05",
  "Client 06",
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

export const productCategories = [
  {
    slug: "apparel",
    label: "Apparel",
    items: [
      { name: "T-Shirts", image: siteImages.productTshirt },
      { name: "Hoodies", image: siteImages.productHoodie },
      { name: "Jackets", image: siteImages.apparel },
      { name: "Polos", image: siteImages.productTshirt }, // PLACEHOLDER image (reuses T-shirt)
      { name: "Caps", image: siteImages.productCap },
    ],
  },
  {
    slug: "event-essentials",
    label: "Event Essentials",
    items: [
      { name: "Lanyards", image: siteImages.productLanyard },
      { name: "ID Cards", image: siteImages.productLanyard }, // PLACEHOLDER image
      { name: "Badges", image: siteImages.heroBadge }, // PLACEHOLDER image
      { name: "Tote Bags", image: siteImages.productTote },
      { name: "Wristbands", image: siteImages.productLanyard }, // PLACEHOLDER image
    ],
  },
  {
    slug: "brand-essentials",
    label: "Brand Essentials",
    items: [
      { name: "Stickers", image: siteImages.productSticker },
      { name: "Notebooks", image: siteImages.productNotebook },
      { name: "Bottles", image: siteImages.productBottle },
      { name: "Mugs", image: siteImages.productMug },
      { name: "Desk Accessories", image: siteImages.productNotebook }, // PLACEHOLDER image
    ],
  },
  {
    slug: "premium-gifting",
    label: "Premium Gifting",
    items: [
      { name: "Gift Boxes", image: siteImages.productGiftBox },
      { name: "Tech Kits", image: siteImages.gifting },
      { name: "Employee Kits", image: siteImages.productGiftBox }, // PLACEHOLDER image
      { name: "Partner Gifts", image: siteImages.gifting }, // PLACEHOLDER image
      { name: "Custom Hampers", image: siteImages.productGiftBox }, // PLACEHOLDER image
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

// PLACEHOLDER: fictional showcase projects. Replace with real InkLook work.
export const projects = [
  {
    slug: "community-event-kit",
    title: "Community Event Kit",
    category: "EVENT MERCHANDISE",
    description:
      "Custom merchandise and event kits designed for a high-energy community event.",
    image: siteImages.projectOne,
  },
  {
    slug: "developer-welcome-kit",
    title: "Developer Welcome Kit",
    category: "CORPORATE / COMMUNITY",
    description:
      "A complete branded kit designed to make onboarding feel memorable.",
    image: siteImages.projectTwo,
  },
  {
    slug: "conference-swag-system",
    title: "Conference Swag System",
    category: "EVENT EXPERIENCE",
    description:
      "Coordinated apparel, badges, packaging and attendee merchandise.",
    image: siteImages.projectThree,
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
