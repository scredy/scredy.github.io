# Mico Ceylon Organics website

The website for micoceylonorganics.lk, built with [Astro](https://astro.build). It builds into plain, fast HTML files that you can host almost anywhere.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:4321 in your browser. Pages reload when you save a file.

To build the final website files into the `dist` folder:

```bash
npm run build
```

## Where to change things

| What | File |
| --- | --- |
| Email, phones, WhatsApp, address, social links | `src/config.ts` |
| Contact form connection (Web3Forms key) | `src/config.ts` |
| Google Analytics ID, process video | `src/config.ts` |
| **Products** (names, specs, photos, spec sheets) | `src/data/products.csv` |
| Product categories, certifications, key figures | `src/data/catalog.ts` |
| Colours and fonts | top of `src/styles/global.css` |
| Blog posts | `src/content/blog/` (one Markdown file per post) |
| Page text | `src/pages/` |

### Products spreadsheet

`src/data/products.csv` opens in Excel or Google Sheets. There is one row per product. Save it as CSV (UTF-8) after editing.

- `slug` is the end of the web address, such as `organic-dried-banana-coins`. Use lower-case letters, numbers and hyphens only, and don't change it after launch.
- `category` must be one of: `dehydrated-fruit`, `fruit-powders`, `canned-bottled` or `king-coconut-water`.
- `fruit` and `form` drive the filter buttons on category pages.
- If you leave a spec cell empty, the page shows "To be confirmed".
- `image` is a photo path such as `/images/products/banana-coins.webp`. Put the file in `public/images/products/`.
- `spec_pdf` is a PDF path such as `/downloads/specs/banana-coins.pdf`. Put the file in `public/downloads/specs/`.

### Photos, certificates and downloads

- Put photos in `public/images/`. Use WebP or JPEG, about 1600 px wide or smaller.
- Put certificates in `public/downloads/certificates/`, then add each path to `pdf` in `src/data/catalog.ts`.
- Any photo slot that has no image shows a striped placeholder telling you which photo belongs there.

### Connecting the forms

1. Create a free access key at https://web3forms.com using info@micoceylonorganics.lk.
2. Paste the key into `forms.accessKey` in `src/config.ts`.

Until the key is added, the forms ask visitors to email or WhatsApp you instead.

## Put it online

### GitHub Pages (set up)

Every push to `main` builds the site and publishes it at https://scredy.github.io/ using `.github/workflows/deploy.yml`. One-time setting: in the repository go to **Settings → Pages** and set **Source** to **GitHub Actions**.

### Other hosts

Any static host works. The free plans of these are enough:

- **Cloudflare Pages** or **Netlify**: connect your Git repository, or drag and drop the `dist` folder. Use build command `npm run build` and output folder `dist`.
- Then add the domain `micoceylonorganics.lk` in the host's settings and update your DNS records as the host explains. SSL is included automatically.

After launch, submit `https://micoceylonorganics.lk/sitemap-index.xml` in Google Search Console.

## Already included

- Mega menu that opens on hover on desktop and works as an accordion on mobile.
- 39 product pages with a spec table, a quote form that fills in the product name, WhatsApp links and related products.
- Search and filters on product listings.
- SEO features: a unique title and description on each page, clean URLs, Organization and Product schema, an XML sitemap and robots.txt.
- A floating WhatsApp button, a cookie notice (analytics loads only after consent) and a privacy policy template.
- Accessibility features: a skip link, visible focus, alt text, keyboard-friendly menus and readable contrast.
- Gentle scroll reveals, which are turned off for visitors who prefer reduced motion.

## Still needed from Mico

Logo and brand colours, photos and videos, certificate PDFs, spec sheets (moisture, shelf life, minimum order quantity), capacity and lead-time details, CSR details, logistics partners, and confirmation of FDA status, the spices range and the certification issuers. Search the code for `[Mico to add` and `to confirm` to find each spot.
