# Implementation notes

## App structure

- `src/App.jsx` connects the storefront routes with React Router. Screen content is written in JSX; routes no longer load Figma JSON.
- `src/pages/HomePage.jsx` composes the home page from reusable sections in `src/components/sections/StoreSections.jsx`.
- `src/pages/StorePages.jsx` contains reusable page patterns for the shop, product details, checkout, blog, account, and support screens.
- `src/components/layout/StoreHeader.jsx`, `src/components/common/ProductCard.jsx`, and `src/components/common/SectionHeading.jsx` are shared components styled with Tailwind classes.
- `src/data/products.js` holds product and category content, including prices, ratings, units, and image identifiers.
- `src/app/store.js` configures Redux Toolkit; `src/features/cart/cartSlice.js` owns cart actions and selectors.

## Figma source data

The old frame-tree exports and recursive JSON renderer have been removed. The active UI is composed directly from JSX components and Tailwind utility classes.

## Current limitations

- Checkout, contact, sign-in, and newsletter forms show local confirmation only; they do not submit to a backend.
- Homepage variants currently share the rebuilt homepage composition.
- Wishlist state is local to each product card and is not persisted between routes.
