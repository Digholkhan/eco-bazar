# VALIDATION

| Check | Result |
|---|---|
| `npx vite build` | PASS (28 lazy page chunks; 05_homepage chunk 3.2 MB warning) |
| Lint / type check | Not configured (no ESLint/TS in project) |
| Console errors, homepage at 1920 | None |
| Visual comparison vs Figma, 01_Homepage (top ~1500px) | Close match by eye vs. the design; compared against rendering of Figma data, not an exported Figma PNG |
| Visual check, other frames | Spot-checked at 1920: shop, product, cart, checkout, about, sign-in, dashboard, blog (contact sheet) look correct after fixes (shared-style colors, paint layer order). Remaining ~19 frames unchecked |
| Known diff | Fixed: non-home 'Home' nav label now uses the inactive-link color; 'Shop Now' on the dark homepage card now uses white text |
| Responsive (tablet/mobile) | NOT DONE - pages only scale down |
| Interactions / API integration | NOT DONE |

Screenshot helper: tools/screenshots.py <comma-separated paths> (needs vite running on :5173; writes /home/claude/work/s_<path>.png).
