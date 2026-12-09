# IMPLEMENTATION NOTES

## Pipeline (Figma -> code)
1. `.fig` is a zip: `canvas.fig` (fig-kiwi), `images/`, `meta.json`, `thumbnail.png`.
2. `tools/decode.py` + `tools/kiwi.py`: decompress (chunk 0 raw deflate = schema, chunk 1 zstd = data), decode Kiwi -> `nodes.json` (11,527 nodes), `blobs.pkl` (vector path blobs). Needs `pip install zstandard`. Working copies lived in /home/claude/work (not in backup; regenerate from the .fig).
   - Note: kiwi.py main block writes nodes.json only; blobs.pkl was saved by an inline snippet: `pickle.dump(msg['blobs'], open('blobs.pkl','wb'))`. Add that to kiwi.py if re-running.
3. `tools/gen.py <work_dir> <out_dir> "" ` -> one JSON render tree per Website frame + `_images.json`.
4. `tools/export_images.py <fig>/images <out_dir> public/images`.
5. Copy `<out_dir>/[0-9f]*.json` into `src/data/trees/`.

## Converter rules (gen.py)
- Absolute positioning from Figma transform/size (pixel-faithful at 1920). Auto Layout is NOT converted to flex.
- Component instances expanded from SYMBOL nodes; `symbolOverrides` and `derivedSymbolData` applied by guid path.
- Shared styles (`styleIdForFill/StrokeFill/Effect/Text`) override stale stored paints (key fix: e.g. category cards are white, hero text white).
- Path blob commands: 0 close, 1 move, 2 line, 3 quad, 4 cubic (float32 LE).
- Strokes -> inset/outset box-shadow; effects -> box-shadow/filter/backdrop-filter; gradients approximated; masks (4 nodes) ignored.

## App
- `src/components/common/FigmaNode.jsx` renders a tree; `src/components/layout/DesignPage.jsx` scales the 1920 frame down to the viewport (NOT true responsive).
- `src/constants/routes.js` maps 28 frames to routes; `src/App.jsx` lazy-loads trees via `import.meta.glob`; `/screens` lists all screens.
- Tailwind config holds brand tokens (`brand #00b207`, `brand-dark #2c742f`, `ink #1a1a1a`, `soft #f2f2f2`, `line #e6e6e6`, `accent #ff8a00`).

## Known limitations / TODO
- Not responsive; no interactions (menus, cart, forms, navigation links); no API layer (`VITE_API_BASE_URL`, services/api.js, endpoints.js) yet. No backend code and no invented endpoints.
- Next architecture step: extract Navigation + Footer as real React components, then rebuild pages from them with responsive layouts, keeping the generated trees as pixel references.
- Page 05_homepage tree is 3.3 MB (very large vector/image data) - consider optimizing.
- Known visual diffs: "Shop Now" text on dark green homepage card appears green-on-green; others unverified.
