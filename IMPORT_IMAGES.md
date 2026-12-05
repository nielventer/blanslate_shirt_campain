# Import the approved BST images in GitHub Codespaces

The owner supplied `BST-Images.zip`. A matched and WebP-optimized asset package named **`BST-Website-Assets.zip`** has been prepared in ChatGPT. It contains all 84 images at the exact file paths already referenced in `src/data/products.js`.

## Upload and extract

1. Download `BST-Website-Assets.zip` from the current ChatGPT conversation.
2. Open the **`feat/bst-responsive-promo`** branch in GitHub Codespaces.
3. Use VS Code's **Explorer → ⋯ → Upload...** to upload the ZIP to the repository root. If drag-and-drop is supported, drop the ZIP into the Explorer instead.
4. In the Codespaces terminal, run:

```bash
unzip -o BST-Website-Assets.zip
npm run check:assets
npm run dev
```

5. Open the forwarded port 5173 browser preview and check all four collections, all seven shirts, and both model settings.
6. To save the images to the GitHub feature branch, run:

```bash
git status
git add public/assets/products public/assets/scenes
git commit -m "assets: add approved BST campaign images"
git push origin feat/bst-responsive-promo
```

The ZIP can be deleted from Codespaces afterward; it should **not** be committed. The asset check should report `Assets present: 84 / 84`.

### File mapping

- Modern Cowboy → `cowboy`
- Readers Society → `readers`
- Pickleball → `pickleball`
- Good Friction → `friction`

Each collection has `products/<key>/1.png` through `7.png` plus `scenes/<key>/male-1.webp` through `male-7.webp` and corresponding female variants.

**Special filename:** Original `Good-Friction/Product-17.png` is shirt 7, correctly renamed to `public/assets/products/friction/7.png` in the prepared archive.

The original photos are preserved compositionally; scenes have been converted to WebP at quality 88 for browser delivery, while product images retain their original PNG bytes. The exact BST logo SVG is **not included** in the uploaded archive and remains a separate design asset to integrate. Test the display in a real browser before merging the draft pull request.
