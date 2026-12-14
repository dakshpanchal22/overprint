# Overprint

A print-label shop front: six screen-printed tees, a real 3D shirt you can turn in the browser, and a logo waiting screen on first load.

The brand name is a placeholder. Everything is in one place so renaming is a single change: `index.html` (title, meta), `src/pages.ts` (copy, footer wordmark), `src/data.ts` (products), `src/styles.css` (`:root` colours and fonts).

## Stack

- Vite + TypeScript, no framework
- three.js for the shirt: a modelled crew-neck garment (see Asset credits) is loaded as a GLB in `src/shirt.ts` and given the brand's material; the print is projected onto the fabric in the shader, in the garment's own object space, so it wraps the chest, follows the folds and turns with the shirt instead of sitting on top as a flat image
- Print artwork is drawn on canvas at 1024px in `src/prints.ts`, so each design is generated rather than shipped as an image
- Photography in `public/photos/` is from Pexels (free to use)

## Run

```bash
npm install
npm run dev      # local dev
npm run build    # production build into dist/
npm run preview  # serve the build
```

Deployed with GitHub Pages from the `gh-pages` branch.

## Asset credits

- **3D garment** - "White Crew Neck T-Shirt", Mint (mint.gg), released under CC0 1.0 (public domain): https://mint.gg/free-3d-models/white-crew-neck-t-shirt, downloaded 14 Dec 2026. CC0 requires no attribution; recorded here so the provenance travels with the repo. File: `public/models/crew.glb`.
- **Photography** - Pexels, free to use under the Pexels licence.

## Notes

- Checkout and the mailing list are not connected. The bag persists in `localStorage`; the checkout button says plainly that nothing is charged.
- The shirt viewer works with mouse drag and touch. Arrow-free, but the "See back" button snaps it round.
