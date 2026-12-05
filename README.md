# La Casa Decors website

An animated marketing and catalogue site for La Casa Decors, built with Next.js 16.5 (App Router, Cache Components), Tailwind CSS 4 and Motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, prerenders all 72 products and 6 projects
```

## Where the content lives

| File | Holds |
| --- | --- |
| `data/products.ts` | The 72 products from the catalogue sheet, with known site errors fixed. `notes` lists open questions for the owner. |
| `data/site.ts` | Brand, showrooms, hours, projects, services, process steps, clients and review summaries. |
| `data/image-manifest.csv` | Every image and video URL from lacasadecors.com. |
| `data/media.json` | Generated index of the photos saved in `public/media`. |

## Refreshing images

```bash
node scripts/download-images.mjs     # saves photos into public/media
node scripts/build-media-index.mjs   # rebuilds data/media.json
```

The download skips the gallery (duplicates), the 104 MB showroom film, and photos whose file names match Amazon, Etsy, Pinterest or retailer listings. Products left without photos show a "photos on the way" panel.
The hero uses a 12-second 540p cut of the showroom film at `public/media/brand/showroom-hero.mp4`, made with macOS `avconvert`.

## Before launch

- Replace the review summaries in `data/site.ts` with the exact Google reviews.
- Confirm the Kathmandu phone numbers and pick one email address.
- Swap the palette in `app/globals.css` and the fonts in `app/layout.tsx` for the owner's brand colours and fonts.
- Get own photos for the 11 products that currently have none.
