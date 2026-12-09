# ASSET MANIFEST

## Images (raster)
- Source: `<fig>/images/<sha1>` (235 files in the .fig, JPEG/PNG, named by content hash).
- Used by the 28 Website frames: 134 images, exported by `tools/export_images.py` to `public/images/<sha1>.webp` (max width 1600, quality 88, transparency kept).
- Mapping: render trees reference `url(__IMG__<sha1>)`; `FigmaNode.jsx` rewrites to `/images/<sha1>.webp`. The hash is the traceability key back to the .fig.
- Fit/crop: replicated from Figma paint transforms (cover/contain/crop offsets). Flipped/rotated image fills fall back to cover.

## Vectors / icons / logos
- Not exported as separate files. Each vector is embedded in the render tree as an SVG path (from Figma fillGeometry/strokeGeometry blobs) and drawn inline by `FigmaNode.jsx`. The Ecobazar logo, nav icons, feature icons and payment icons come from the original vector data.

## Fonts
- Poppins 300/400/500/600 via `@fontsource/poppins` (npm). The .fig contains no font files.
- Minor fonts used in a few layers (not installed, fall back to Poppins/sans-serif): Inter (37 text layers), Segoe Script (9), Roboto (7), Dancing Script (4), DM Sans (4).

## Not yet handled
- Images referenced only inside the Style Guide / Main Components pages (not in Website frames) were not exported.
