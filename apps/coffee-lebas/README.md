# COFFEE LEBAS — storefront

Persian (RTL) premium fashion storefront for the **کافه لباس / COFFEE LEBAS** brand.
Built as a standalone Vite + React + TypeScript app so the design and the catalogue
data can move to a custom WordPress + WooCommerce theme without reshaping.

```bash
npm install
npm run dev     # http://localhost:5173
npm run build   # type-check + production bundle
```

## Where things live

| Path | Purpose |
| --- | --- |
| `src/data/products.ts` | Product catalogue: variable products, `pa_color` / `pa_size` attributes, per-variation stock, cross-sells |
| `src/data/categories.ts` | `product_cat` terms + their upload file names |
| `src/data/site.ts` | Brand, navigation, contact, commerce rules, footer |
| `src/data/export-csv.ts` | WooCommerce product import CSV builder |
| `src/types.ts` | Data model, one type per WooCommerce concept |
| `src/lib/catalog.ts` | Queries: filtering, sorting, variant availability, related products |
| `src/lib/store.tsx` | Cart + favourites (persisted in `localStorage`) |
| `src/components` | Reusable UI (layout, product card, cart drawer, size guide) |
| `src/pages` | One file per route |

## Image contract

Every image is referenced by file name and resolved against the brand's WordPress
uploads folder:

```
https://coffeelebas.ir/wp-content/uploads/2026/11/<file>
```

Uploading a file with the expected name replaces the artwork — no code change.
Until an upload exists, `SmartImage` falls back to stand-in editorial photography
(set `VITE_DISABLE_IMAGE_FALLBACK=true` to preview with the real uploads only).

Naming:

- `category-<slug>.jpg` — category tiles (`category-manto.jpg`, `category-jaket.jpg` for کاپشن, …)
- `pro-<product-slug>-01.jpg` … `-04.jpg` — product gallery, first image is the card image,
  second one is the hover image
- `hero-main.jpg`, `collection-new.jpg`, `banner-sale.jpg`, `about-coffee-lebas.jpg`
- `trust-enamad.png`, `trust-samandehi.png`, `trust-secure-payment.png` — footer badges

## WooCommerce hand-off

Open `/woocommerce-export` in the running app to download the catalogue as a
WooCommerce product import CSV (variable products plus one row per variation, with
`Parent`, `Attribute 1 = رنگ`, `Attribute 2 = سایز`, stock and image URLs).

## Payments

No payment gateway is connected. `/checkout` validates the shipping form and states
plainly that payment is disabled; nothing is charged and no order is created.
