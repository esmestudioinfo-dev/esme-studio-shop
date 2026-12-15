# Esmé Studio shop

The Astro site for esmestudiotemplates.com, built from the Esmé Studio Framer design. Checkout happens on Contra, so the site has no cart or payment code.

## Run it

```bash
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # static site in /dist
```

Pushing to GitHub redeploys the site on Cloudflare automatically (settings in `wrangler.jsonc`).

## Adding or editing a kit (Pages CMS)

Kits are edited at **app.pagescms.org**. Sign in with GitHub and open the `esme-studio-shop` repository, then choose **Kits**.

- **New kit:** click *Add a kit*, fill in the fields, upload the card image and gallery images, and save. The page address comes from the kit name when you first save it.
- **Edit a kit:** click it, change what you need, and save.
- Every save is a commit to GitHub, and Cloudflare rebuilds the site in about a minute.
- You can upload images at full size. The site makes resized WebP copies when it builds.
- Until a kit has a Contra link, its buy button shows *Coming soon*.

The fields and their help text are set in `.pages.yml`.

## Where things live

| What | File |
| --- | --- |
| Kits, one file each (what Pages CMS edits) | `src/content/products/*.json` |
| Kit images | `src/assets/products/` |
| Rules for kit fields | `src/content.config.ts` |
| Homepage filter buttons | `src/lib/products.ts` |
| Homepage text, steps and FAQ | `src/pages/index.astro` (top of file) |
| Product page layout | `src/pages/templates/[slug].astro` |
| Product gallery | `src/components/Carousel.astro` |
| Announcement bar | `src/components/AnnouncementBar.astro` |
| Navigation | `src/components/Nav.astro` |
| Footer and its scrolling audience list | `src/components/Footer.astro` |
| Colours, fonts, animation curves | `src/styles/global.css` (top of file) |

## Animations

They're copied from the Framer project and run on plain CSS and a little JavaScript:

- **Entrance animations:** any element with `data-appear="mount"` (plays on load) or `data-appear="view"` (plays when scrolled into view). Distance, length and delay are set inline, for example `style="--y:50px;--dur:0.8s;--delay:0.2s"`.
- **Tickers:** the red benefits strip and the footer list scroll at 30px per second and slow to 30% on hover. Change the speed with `speed` on the `Ticker` component.

Visitors who turn on "reduce motion" on their device see everything without animation.

## Fonts

STIX Two Text is self-hosted through `@fontsource`. Switzer loads from Fontshare, its official free host, using the link in `src/layouts/Base.astro`.
