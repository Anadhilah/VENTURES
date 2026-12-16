# Tawiah Ventures frontend

A mobile-first, static storefront frontend for Tawiah Ventures. It can be hosted on any static web host; no build step or package installation is required.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. Product images and web fonts use external Unsplash and Google Fonts URLs; the storefront remains usable if those assets are unavailable.

## Included

- Home, product search and category filters, product cards, cart, checkout and contact pages.
- Shopping cart and catalogue edits saved to the current browser's local storage.
- WhatsApp order message with current catalogue prices, delivery/pickup details and call-for-price lines.
- A local admin preview for managing categories and editing, hiding, adding and deleting products, including variant prices and small product image uploads.

## Frontend-only limitations

The admin preview is not authenticated, is not protected by a server, and edits do not sync between devices. It is for local UI preview only and must not be used to manage a live store. This version does not include a database, authentication, shared file storage, or Pexels photo search. Connect a secure backend before publishing it as a live ordering service.

The attached brand logo was not present in the repository, so the current header uses a simple text-and-monogram placeholder. Replace it with the supplied logo when available.
