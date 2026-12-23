# Frontend progress

## Status

The storefront now renders from React JSX components styled with Tailwind. The home page is rebuilt around the saved Ecobazar Figma design, while the shop, product, cart, checkout, blog, account, contact, and help routes use reusable React page components.

## Done

- Replaced the runtime Figma JSON renderer with JSX page and section components.
- Added reusable Tailwind product cards, section headings, navigation, benefits, categories, editorial sections, and footer.
- Kept cart actions and totals in Redux Toolkit.
- Connected the storefront, account, shopping, and help pages with React Router.
- Added root `npm run dev` and `npm run build` scripts that forward to `Front-end`.
- Removed the old frontend Python utility scripts.

## Notes

- `src/data/products.js` is the catalog data used by the home, shop, and product pages.
- The old Figma frame-tree JSON exports and recursive renderer have been removed.
- Checkout, contact, authentication, and newsletter forms currently provide local UI feedback and are not connected to backend services.
