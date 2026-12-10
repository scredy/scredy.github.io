# Demo content to confirm before launch

This branch fills every blank on the site so it can be shown to Mico as a preview.
Some of what fills those blanks is **invented sample content**. Nothing below should
go live until Mico confirms it or gives the real value.

While `demo.enabled` is `true` in `src/config.ts`:
- a yellow notice at the top of every page says the site is a preview, and
- the forms show a "nothing was sent" confirmation instead of sending.

Set `demo.enabled` to `false` only after every item below is resolved.
Search the code for `DEMO` to find each spot.

## Images (all need real photos eventually)

| Where | What it is now |
| --- | --- |
| Logo (`public/images/brand/logo-1*.png`) | Cut from logo concept 1. Six concepts are in that folder; change `logoConcept` in `src/config.ts`. Ask the designer for a proper SVG before launch. |
| 15 dried fruit products | Cropped from Mico's packaging concept renders (banana, mango, papaya, jackfruit, young jackfruit, banana blossom). These are concept art, not photos. |
| 24 other products (pineapple, powders, canned, coconut water, banana dices 5–7 mm, shredded jackfruit) | Pack illustrations generated in the same style as the concepts. Not real packaging. |
| Home hero, story, category tiles, gallery, process steps, blog images | Crops and group shots built from the same renders. |
| Process video | Poster with "Factory film coming soon". Add a YouTube ID in `processVideoId`. |
| CSR activities | Icon tiles instead of photos. |

## Real photos

Put real photos in `public/images/photos/` using the file names in `image-prompts.md`. Each one replaces the demo image in its slot automatically. AI-generated pictures of people, the team, the factory or CSR events must not ship as if they were Mico's own.

## Facts and figures (invented, must be confirmed)

- **Product specs** (`src/data/products.csv`): moisture, shelf life, minimum order, certifications per product, and size for dried fruit and powders.
- **Spec sheet PDFs** (`public/downloads/specs/`): generated from the CSV, marked "sample specification" at the top. Includes typical microbiological limits that are generic, not Mico's lab data.
- **Capacity table** (`src/pages/about/process.astro`): capacity per product, shifts, seasons, lead times, maximum order.
- **Quality control list** (process page): grading, moisture checks, lab testing, lot codes.
- **Milestones** (`src/pages/about/index.astro`): 2017, 2020 and 2023 events and the markets served. Only 2015 came from Mico.
- **Supply chain** (`src/pages/about/supply-chain.astro`): "more than 1,200 smallholder families", the four districts, traceability and farmer support, logistics and transit times.
- **Sustainability** (`src/pages/sustainability.astro`): every activity detail and the four CSR tiles.
- **Certifications** (`src/data/catalog.ts`): issuer is generic ("Accredited third-party certification body"); ROC scope is a guess. The page offers "Request a copy" instead of PDFs. The Awards section was replaced with a "supplier pack" section.
- **Home page story** (`src/pages/index.astro`): the origin line and the list of factory equipment are written from general knowledge. Mico should confirm the real story and the actual lines and machines.
- **Process page equipment list** (`src/pages/about/process.astro`): tray and belt dehydrators, powder mills, canning line. Confirm.
- **Farmer quote** on the home page: placeholder words and attribution. Record a real partner farmer (with permission) before launch.
- **Blog** (`src/content/blog/`): three sample articles. The mango season dates and booking deadline are examples.

## Still not connected

- Web3Forms access key (`forms.accessKey`)
- Google Analytics ID (`analyticsId`)
- Social media links (`site.social`), still hidden
