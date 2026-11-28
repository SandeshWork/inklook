# Placeholder checklist

Everything on the site that is not real yet, or needs a sign-off. Almost all
copy lives in `src/data/siteData.js`; search the code for `PLACEHOLDER` or
`CHECK` to find each spot.

## Must fix before launch

| # | What | Where it shows | Edit here |
|---|------|----------------|-----------|
| 1 | **Quote form has no backend.** Submissions only go to the browser console; nobody receives them. Needs a form service (Formspree, Basin, Netlify Forms) or an API. | Contact page, every "Get a quote" | `src/components/WorkOrder.jsx` (search `PLACEHOLDER`) |
| 2 | **Enquiry email** is `hello@inklook.example` (not a real domain). | Footer, every page | `src/data/siteData.js` `company.email` |
| 3 | **Client permission.** The Work page, product shelf and "Made for" tape now show real clients from InkLook's own photos: Postman, Hashnode, DevFest Mumbai, Elastic, imagekit.io, React India, WeDesi, EDT and BITS Pilani PIEDS. Confirm each is happy to be named and shown. Remove any that aren't from `projects` and `trustClients`. | Home, Work, About | `src/data/siteData.js` (search `CHECK`) |
| 4 | **Privacy policy.** The form collects names and emails, so a privacy page and a link near the submit button are needed. | (new page) | (new) |

## Should fill soon

| # | What | Where it shows | Edit here |
|---|------|----------------|-----------|
| 5 | **Testimonials.** The placeholder quotes are no longer shown anywhere. Add real quotes (with permission) to bring the section back. | (hidden) | `src/data/siteData.js` `testimonials` |
| 6 | **Phone / WhatsApp** (optional). Hidden until filled. | Footer | `company.phone` |
| 7 | **City or service area.** The polo tag in the photos says "Made in India"; add the city, e.g. "Bengaluru, shipping across India". Hidden until filled. | Footer | `company.city` |
| 8 | **Instagram and LinkedIn URLs.** Hidden until filled. | Footer | `company.socials` |
| 9 | **Company story**: founding year, founders, where production happens, team. The About story block stays hidden until filled. | About | `about.story` |
| 10 | **Print methods offered** (screen print, DTF, embroidery, laser engraving, foil...). The photos show several of these, but the site doesn't name them yet. | Services | `services[0].details` |
| 11 | **Pricing, minimum order quantities, lead times.** Not stated anywhere. The quote form's quantity options start at 50, which implies a minimum; confirm it. The polo hang tag shows an MRP of Rs 1,499; decide whether to show retail prices at all. | Services, How It Works, Contact | `quoteQuantityOptions` |

## Photography

| # | What | Edit here |
|---|------|-----------|
| 12 | **4 shelf items still use Unsplash stock**: Jackets, Caps, Lanyards, Badges. Swap in InkLook photos when you have them. Every other product and project photo is now InkLook's own. | `src/data/siteData.js` (search `PLACEHOLDER image`) |
| 13 | **Event page hero photo** is Unsplash stock. | `src/data/siteImages.js` `event` |
| 14 | **Social share image** is the round logo. A 1200x630 banner would look better on WhatsApp and LinkedIn. | `index.html` `og:image` |
| 15 | **Photos with people.** The tee, polo and hoodie photos are cropped below the face. Two photos with a recognisable face (`40.jpg`, `27.jpg`, the imagekit tote being worn) were left out on purpose. | `public/work/` |

## Mock-up Studio

| # | What | Edit here |
|---|------|-----------|
| 16 | Blanks are InkLook production photos with the client print removed by an AI fill (LaMa). Check them at full size; a clean photo of each blank, shot without any print, will always look better. | `public/mockups/` |
| 17 | **Missing from the Studio**: caps, mugs, travel cups, jackets, lanyards. The photos either had a hand in shot (mug, travel cup) or don't exist yet. A plain, evenly lit shot of each blank is all that's needed. | `src/studio/mockups.js` |
| 18 | **Colours offered** in the Studio are only the ones photographed (tumbler: blush, slate, white, black; one colour for the rest). Add a photo per stocked colour to offer more. | `src/studio/mockups.js` |
| 19 | Print areas were placed to match where the original client prints sat. Check them against real print specs. | `scripts/build_mockups.py` (the `P` list), mirrored in `src/studio/manifest.json` |

## Before going live (technical)

- **Hosting:** deep links like `/studio` need a fallback to `index.html`. Configs for Netlify (`public/_redirects`) and Vercel (`vercel.json`) are included.
- **Domain, sitemap and canonical URLs** are not set (no domain yet).
- **Analytics** is not installed.

## Decorative, not placeholders

These look like data but are part of the print-shop design: "JOB Nº IL-2026", "SHEET 01 / 09", ink codes on service cards ("IL-02 PRINT BLUE"), "ORDER Nº 000-EVT" on the event receipt.
