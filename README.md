# Esmé Studio shop

The Astro site for esmestudiotemplates.com, built from the Esmé Studio Framer design. Checkout happens on Contra, so the site has no cart or payment code.

## Run it

```bash
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # static site in /dist
```

Pushing to GitHub redeploys the site on Cloudflare automatically (settings in `wrangler.jsonc`).

## Where things live

| What | File |
| --- | --- |
| Kits: names, prices, descriptions, Contra links, filters | `src/data/products.ts` |
| Kit images | `public/images/products/<slug>/` |
| Homepage text, steps and FAQ | `src/pages/index.astro` (top of file) |
| Product page layout | `src/pages/templates/[slug].astro` |
| Image carousel | `src/components/Carousel.astro` |
| Announcement bar | `src/components/AnnouncementBar.astro` |
| Navigation | `src/components/Nav.astro` |
| Footer and its scrolling audience list | `src/components/Footer.astro` |
| Colours, fonts, animation curves | `src/styles/global.css` (top of file) |

## Kit images

Each kit has a folder in `public/images/products/` named after its slug:

- `main.webp` is the card image (600 x 700)
- `hover.webp` is what the card fades to on hover
- `1.webp`, `2.webp`, … are the gallery images on the product page (landscape, 3:2)
- `thumbs/1.webp`, `thumbs/2.webp`, … are small copies (240px wide) for the thumbnail column

To add or remove slides, change the number in that kit's `img('<slug>', 6)` line in `products.ts`.

## Animations

They're copied from the Framer project and run on plain CSS and a little JavaScript:

- **Entrance animations:** any element with `data-appear="mount"` (plays on load) or `data-appear="view"` (plays when scrolled into view). Distance, length and delay are set inline, for example `style="--y:50px;--dur:0.8s;--delay:0.2s"`.
- **Tickers:** the red benefits strip and the footer list scroll at 30px per second and slow to 30% on hover. Change the speed with `speed` on the `Ticker` component.

Visitors who turn on "reduce motion" on their device see everything without animation.

## Fonts

STIX Two Text is self-hosted through `@fontsource`. Switzer loads from Fontshare, its official free host, using the link in `src/layouts/Base.astro`.
