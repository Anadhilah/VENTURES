# Tawiah Ventures storefront

A mobile-first React storefront for Tawiah Ventures, built with Vite and reusable React components. Lucide provides a consistent SVG icon system instead of text or emoji glyphs.

## Source structure

- `src/App.jsx` — application state and route selection
- `src/pages/` — Home, Products, Cart, Checkout, Contact and Admin pages
- `src/components/` — reusable layout, product card and summary components
- `src/data/catalog.js` — seed catalogue and categories
- `src/utils/catalog.js` — storage, pricing and formatting helpers

## Run locally

Run `npm install`, then `npm run dev`. Create a production bundle with `npm run build`. Product images and web fonts use external Unsplash and Google Fonts URLs; the storefront remains usable if those assets are unavailable.

## Included

- Home, product search and category filters, product cards, cart, checkout and contact pages.
- Shopping cart and catalogue edits saved to the current browser's local storage.
- Professional catalogue admin with local image upload, drag-and-drop, inventory metrics, search, hide/show and category management.
- WhatsApp order message with current catalogue prices, delivery/pickup details and call-for-price lines.
- A local admin preview for managing categories and editing, hiding, adding and deleting products, including variant prices and small product image uploads.

## Frontend-only limitations

The admin preview is not authenticated, is not protected by a server, and edits do not sync between devices. It is for local UI preview only and must not be used to manage a live store. This version does not include a database, authentication, shared file storage, or Pexels photo search. Connect a secure backend before publishing it as a live ordering service.

The attached brand logo was not present in the repository, so the current header uses a simple text-and-monogram placeholder. Replace it with the supplied logo when available.
