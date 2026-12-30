# Praveen Shoes website

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP.

## Run

```
npm install
npm run dev
npm run build && npm start
```

## Before going live

1. Copy `.env.example` to `.env.local` (or set the same variables on the host).
2. Set `NEXT_PUBLIC_SITE_URL` to the real domain, then rebuild. Canonical links, the sitemap and social images depend on it.
3. Set up enquiry delivery: Resend email, a webhook, or both. Until then the form tells visitors the enquiry was not sent and offers WhatsApp and email with their text filled in.
4. Confirm the product categories, materials and process stages in `src/lib/content.ts` with the factory.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, email, WhatsApp message, menu | `src/lib/site.ts` |
| Categories, materials, process stages, gallery | `src/lib/content.ts` |
| Photo alt text | `src/lib/images.ts` |
| Logo | `src/components/ui/logo.tsx`; icons in `src/app/icon.svg`, `apple-icon.png`, `favicon.ico` |
| 3D hero: words, labels, leather colours | `src/components/home/hero.tsx` |
| 3D hero: shape of the upper, scroll movement | `src/components/home/hero/upper-model.ts`, `upper-scene.ts` |
| Colours, type sizes | `src/app/globals.css` |
| Enquiry rules / delivery | `src/lib/enquiry.ts` / `src/app/api/enquiry/route.ts` |

## Replacing photographs

Overwrite the file in `src/assets/images`, keeping its name, and update the alt text.
When the factory's own photographs are in, set `imagesAreRepresentative` to `false` in `src/lib/site.ts` to remove the note on the gallery page.

The current photographs are placeholders under the Pexels and Unsplash licences (free for commercial use, no attribution required). Some are cropped, and the monogram on the women's boot zip is blurred out.

| File | Source |
| --- | --- |
| childrens-leather-shoe-upper.webp | https://www.pexels.com/photo/13823041/ |
| cutting-black-upper-leather.webp | https://www.pexels.com/photo/5894159/ |
| cutting-leather-on-workbench.webp | https://www.pexels.com/photo/5894145/ |
| cutting-upper-piece-by-hand.webp | https://www.pexels.com/photo/3084342/ |
| cylinder-arm-machine-stitching-leather.webp | https://www.pexels.com/photo/5894281/ |
| finishing-wheel-leather-component.webp | https://www.pexels.com/photo/5894223/ |
| genuine-leather-grain-brown.webp | https://images.unsplash.com/photo-1778882996716-72c204e3e14b |
| grey-synthetic-shoe-upper-stitching.webp | https://www.pexels.com/photo/35582921/ |
| hero-hands-holding-shoe-upper.webp | https://www.pexels.com/photo/3084332/ |
| knitted-upper-textile-macro.webp | https://www.pexels.com/photo/24506111/ |
| leather-rolls-material-selection.webp | https://www.pexels.com/photo/4452516/ |
| leather-rolls-stacked.webp | https://www.pexels.com/photo/6648403/ |
| leather-stitching-needle-close-up.webp | https://www.pexels.com/photo/6660956/ |
| marking-leather-in-workshop.webp | https://www.pexels.com/photo/5894221/ |
| measuring-leather-on-hide.webp | https://www.pexels.com/photo/5963059/ |
| mens-leather-shoe-upper-eyelets.webp | https://www.pexels.com/photo/10855836/ |
| operator-stitching-upper-component.webp | https://www.pexels.com/photo/5894244/ |
| pattern-cutting-hands.webp | https://www.pexels.com/photo/4452640/ |
| pebbled-leather-shoe-upper-detail.webp | https://images.unsplash.com/photo-1563433337461-5b65f0834f3a |
| post-bed-machine-closing-shoe-upper.webp | https://www.pexels.com/photo/5894247/ |
| post-bed-sewing-machine-operator.webp | https://www.pexels.com/photo/5894254/ |
| sewing-machine-workstation.webp | https://www.pexels.com/photo/5894218/ |
| shoe-lasts-in-crates.webp | https://www.pexels.com/photo/13524778/ |
| shoe-upper-stitch-lines-black-leather.webp | https://images.unsplash.com/photo-1710668908762-7a380246d98e |
| shoe-workshop-floor.webp | https://www.pexels.com/photo/5894231/ |
| stitching-tan-upper-leather.webp | https://www.pexels.com/photo/30902519/ |
| suede-leather-folds.webp | https://images.unsplash.com/photo-1599568723850-14196ee0f991 |
| synthetic-leather-black-grain.webp | https://images.unsplash.com/photo-1776278515610-7152762ef64d |
| textile-mesh-shoe-upper-panel.webp | https://images.unsplash.com/photo-1580570424315-b309019a033e |
| textile-perforated-mesh-white.webp | https://www.pexels.com/photo/10221743/ |
| thread-spools-and-stitching.webp | https://www.pexels.com/photo/5894272/ |
| upper-pattern-templates-on-hide.webp | https://www.pexels.com/photo/4452636/ |
| womens-leather-boot-upper-panel.webp | https://www.pexels.com/photo/27637738/ |

`hero-upper-still.webp` is a picture of the 3D model itself, not a stock photo. It shows while the model loads and where WebGL is unavailable.
