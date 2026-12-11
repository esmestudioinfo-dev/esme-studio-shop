# Esmé Studio shop

An Astro storefront for Esmé Studio Canva templates. Checkout happens on Contra, so the site itself has no cart or payment code to maintain.

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in /dist
```

## Add or edit a template

Everything lives in `src/data/products.ts`. Each template is one block with its name, price, category, what's included and a `checkoutUrl`. Paste the product's Contra checkout link into `checkoutUrl` and the "Buy now on Contra" buttons use it.

A card on the home page and a page at `/templates/<slug>` are created for each block automatically.

### Product images

Drop images into `public/images/` and set `image: '/images/atelier.jpg'` on the product. Until an image is set, the card shows a placeholder cover built from the two `swatch` colours. Card images should be 4:5 portrait (the design uses 320 x 400), exported at 2x (640 x 800) so they stay sharp on retina screens. The current images came from the Figma file at 1x.

Other images: `hero-phones.png` (homepage hero), `testimonial-bg.jpg` (quote section background) and `free-instagram-feed-planner.png` (free planner banner).

## Brand colours and fonts

All colours and fonts are CSS variables at the top of `src/styles/global.css`. Fonts (STIX Two Text and Hanken Grotesk) are self-hosted through `@fontsource` packages, imported in `src/layouts/Base.astro`.

## Deploy

It builds to plain static files, so Netlify, Vercel or Cloudflare Pages all work with build command `npm run build` and output folder `dist`. Update `site` in `astro.config.mjs` to your real domain first.

## Files

- `src/pages/index.astro` home page (hero, shop grid with category filters, how it works, FAQ)
- `src/pages/templates/[slug].astro` individual template page with buy button and related templates
- `src/components/` header, footer, product card and placeholder cover
