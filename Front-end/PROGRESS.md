# PROGRESS (updated 2026-12-07)

## Status: IN PROGRESS - pixel-faithful desktop render of all 28 frames done; responsive/interactive/API work remaining

## Done
- [x] .fig unzipped. canvas.fig is fig-kiwi; 11,527 nodes decoded via tools/kiwi.py + tools/decode.py. images/ = 235 files named by SHA1 hash.
- [x] Vite + React + Tailwind v3 + react-router + lucide scaffold in /home/claude/ecobazar (npm install OK)
- [x] Node inventory at page/frame level (see FIGMA_INVENTORY.md)

- [x] tools/gen.py converter + export_images.py; all 28 Website frames -> src/data/trees/*.json; 134 images -> public/images
- [x] FigmaNode/DesignPage renderer, routes.js, lazy-route App.jsx, `vite build` passes
- [x] 01_Homepage visually checked (top section)
- [x] Fixed non-home navigation label contrast and dark homepage banner button text contrast

## Next (in order)
0. Visually check remaining frames (screenshots), fix any converter diffs
1. Extract Navigation + Footer into real components
2. Responsive rebuild (tablet/mobile) + interactions
3. API layer: src/services/api.js, endpoints.js, VITE_API_BASE_URL (ask user for backend contract; don't invent)
4. Final report

## Old next list (superseded)
1. Extract design tokens (colors, Poppins type scale, shadows) -> tailwind.config.js
2. Export used images + vector icons (SVG from commandsBlob) -> src/assets
3. Build Navigation + Footer, then pages 01..28 in order
4. Screenshot compare (Playwright installed), fix, build check

## Notes
- /mnt/user-data/outputs fails with node_modules (EIO). Work dir: /home/claude/ecobazar; source is synced to outputs/ecobazar.
- To resume: unzip figma-to-code-backup.zip, run `npm install`, read this file.

- Fixed since first zip: paint layer order (gradient overlays now above images), banner breadcrumbs. All trees regenerated.
