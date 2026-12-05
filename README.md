# Blank Slate Threads — Interactive Promotional Shopping Experience

A responsive, standalone React/Vite promotion that presents 28 shirt designs in four collections, across male and female lifestyle models. Each **Shop Now** button links to its corresponding product page at [Blank Slate Threads](https://blankslatethreads.com) in the same browser tab. Shopify owns variant selection, cart, and checkout.

[Annotated Figma source](https://www.figma.com/design/BBoPLIX1C2c3lJxpIsHoId/BST-Promo?node-id=112-29481)

## Current development status

This branch contains a **functional implementation scaffold** with collection selection, male/female selection, looping shirt navigation, clickable surrounding product cards, mobile swipe support, scene crossfades, responsive breakpoints, keyboard arrows, and all 28 annotated product URLs.

**Important: production assets are NOT yet included.** The live design will not visually match Figma until the actual 84 Figma photos and product artwork files are exported into `public/assets`. See [the asset manifest](public/assets/README.md). Missing files intentionally render placeholder tiles. This branch is for review, not production release. It has not yet undergone a successful local build, browser interaction test, accessibility review, or visual comparison against Figma.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Visit the URL printed by Vite. For a production bundle:

```bash
npm run check:assets
npm run build
npm run preview
```

The asset check currently exits nonzero until the real image files are added.

## Product data

Edit `src/data/products.js` to change a shirt's title, description, displayed price, Shopify product URL, or asset path. All 28 shirts are mapped, including the two corrected Pickleball product URLs:

- Shirt 1: `/products/pickleball-retro-tee-im-kind-of-a-big-dink-moisture-wicking-shirt`
- Shirt 4: `/products/pickleball-paddle-tee-retro-script-moisture-wicking-athletic-shirt`

Prices ($28 or $34) reproduce the Figma reference and are **not** synchronized from Shopify. Check product price and availability before launch.

## Interaction decisions

- Starts on **Modern Cowboy**, **Male**, **Shirt 1**
- Smooth transitions when changing product or model
- Side cards select their respective products
- Previous/next arrows loop across seven shirts
- Keyboard left/right arrows cycle through shirts
- On touch screens, horizontal swipes cycle through shirts
- Shopify product opens in the **same tab**
- Desktop, tablet and phone layouts

## Deployment

GitHub is the source-code repository. Because this is a commercial campaign, use a hosting platform that explicitly permits storefront/promotional content, e.g. Netlify or Vercel, connected to this GitHub repository. Hosting is not configured in this branch.

## Design QA remaining

- Export and integrate Figma's exact model background images, product artwork, and BST SVG logo.
- Validate scene crop, proportional placement, typography, animation, keyboard focus and responsive designs against all Figma screens.
- Test navigation and URLs in a real browser and compare displayed prices to Shopify.
- Run build and responsive/accessibility checks.

No secrets or payment credentials belong in this repository.
