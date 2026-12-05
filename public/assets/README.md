# Exported Figma assets (not yet included)

These image slots must be populated with the **actual Figma images** before visual acceptance or production deployment. The Figma design is the source of truth. Do not use screenshots of whole frames as substitute implementation imagery.

Each collection has seven featured shirts and two model scenes per shirt.

| Collection key | Figma collection |
| --- | --- |
| `cowboy` | Modern Cowboy |
| `readers` | Readers Society |
| `pickleball` | Pickleball |
| `friction` | Good Friction / UX |

For each collection, save:

- `public/assets/products/<collection>/1.png` through `7.png`: the exact corresponding product artwork images used in the Figma card.
- `public/assets/scenes/<collection>/male-1.webp` through `male-7.webp`: the male model's original lifestyle scene image for each frame.
- `public/assets/scenes/<collection>/female-1.webp` through `female-7.webp`: the female model's original lifestyle scene image for each frame.

See `src/data/products.js` for the individual Figma node IDs (for example `60-19085`) and the product-to-scene mappings. Export original image layers at their appropriate visual resolution and save them at the listed paths, converting to WebP only for scene assets. Be sure the image shows only the intended background/model image, **not** the full Figma screenshot with UI baked in.

The currently generated UI deliberately displays a visible neutral BST placeholder for missing images rather than pretending the approved photographic assets are present.

Figma's temporary asset endpoints could not be downloaded from this runtime due to DNS/network restrictions. The images are deliberately **not** linked to temporary URLs, which expire.

Run `npm run check:assets` after exports. It should report all 84 required files present before visual QA.
