# Placeholder checklist

Everything on the site that is not real yet. Almost all copy lives in
`src/data/siteData.js`; search the code for `PLACEHOLDER` to find each spot.

## Must fix before launch

| # | What | Where it shows | Edit here |
|---|------|----------------|-----------|
| 1 | **Quote form has no backend.** Submissions only go to the browser console; nobody receives them. Needs a form service (Formspree, Basin, Netlify Forms) or an API. | Contact page, every "Get a quote" | `src/components/WorkOrder.jsx:100` |
| 2 | **Enquiry email** is `hello@inklook.example` (not a real domain). | Footer, every page | `src/data/siteData.js:9` |
| 3 | **Client names** are "Client 01" to "Client 06". Replace with real names, or swap the tape for logo images. | "Trusted by" tape on Home and About | `src/data/siteData.js:34-41` |
| 4 | **Testimonials** are two placeholder quotes with "Client Name, Role, Company". Need real quotes and permission to publish. | Work page | `src/data/siteData.js:244-258` |
| 5 | **Case studies** are three fictional projects, labelled "Concept projects shown for illustration". Need real projects: title, category, one-line description, photo. | Home, Work page | `src/data/siteData.js:188-212` |
| 6 | **Privacy policy.** The form collects names and emails, so a privacy page and a link near the submit button are needed. Doesn't exist yet. | (new page) | (new) |

## Should fill soon

| # | What | Where it shows | Edit here |
|---|------|----------------|-----------|
| 7 | **Phone / WhatsApp** (optional). Hidden until filled. | Footer | `src/data/siteData.js:10` |
| 8 | **City or service area**, e.g. "Pune, shipping across India". Hidden until filled. | Footer | `src/data/siteData.js:11` |
| 9 | **Instagram and LinkedIn URLs.** Hidden until filled. | Footer | `src/data/siteData.js:13-16` |
| 10 | **Company story**: founding year, founders, where production happens, team. The About page story block stays hidden until `about.story` is filled. | About page | `src/data/siteData.js:262-268` |
| 11 | **Print methods offered** (screen print, embroidery, DTF, heat transfer...). Not stated anywhere yet. | Services page | `src/data/siteData.js:56` |
| 12 | **Pricing, minimum order quantities, lead times.** Not stated anywhere. The quote form's quantity options start at 50, which implies an MOQ; confirm it. | Services, How It Works, Contact | `src/data/siteData.js:173`, `quoteQuantityOptions` |

## Photography

| # | What | Edit here |
|---|------|-----------|
| 13 | **All product, event and project photos are Unsplash stock.** Swap for real InkLook photos when available. | `src/data/siteImages.js` |
| 14 | **8 products reuse another product's photo**: Polos (T-shirt), ID Cards, Badges, Wristbands (lanyard), Desk Accessories (notebook), Employee Kits, Partner Gifts, Custom Hampers (gift box). | `src/data/siteData.js:104-138` |
| 15 | **Social share image** is the favicon, so links shared on WhatsApp, LinkedIn or X show a tiny icon. Needs a 1200x630 image. | `index.html:21` |
| 16 | **Logo.** The site uses a type-only "INKLOOK" wordmark and a CMYK dot. Swap in the real logo if there is one. | `src/components/Nav.jsx`, `public/favicon.svg` |

## Mock-up Studio

| # | What | Edit here |
|---|------|-----------|
| 17 | Blank product photos are free Pixabay images (commercial use allowed, credited on the Studio page). Replace with InkLook's own blanks for a consistent look; the processing steps are in `src/studio/mockups.js`. | `public/mockups/` |
| 18 | **Bottles are not in the Studio**: no usable free photo of a plain bottle was found. Add one when you have a photo. | `src/studio/mockups.js` |
| 19 | Print-area positions were set by eye. Check them against real print specs (e.g. max print size on the cap front panel). | `src/studio/mockups.js` |

## Before going live (technical)

- **Hosting:** deep links like `/studio` need a fallback to `index.html`. Configs for Netlify (`public/_redirects`) and Vercel (`vercel.json`) are included; other hosts need the equivalent rule.
- **Domain, sitemap and canonical URLs** are not set (no domain yet).
- **Analytics** is not installed.

## Decorative, not placeholders

These look like data but are part of the print-shop design and can stay: "JOB Nº IL-2026", "SHEET 01 / 09", the SKU codes on product tags, ink codes on service cards ("IL-805 FLUORO PINK"), "ORDER Nº 000-EVT" on the event receipt.
