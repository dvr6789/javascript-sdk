/**
 * COFFEE LEBAS — data model
 *
 * Every type here maps 1:1 to a WooCommerce concept so the sample catalogue can
 * be exported to a WooCommerce import CSV and re-imported without reshaping:
 *
 *   Category        -> product_cat term
 *   Product         -> variable product
 *   ColorAttribute  -> pa_color (hex kept for the swatch, as WooCommerce does)
 *   SizeAttribute   -> pa_size
 *   Variation       -> product variation (own SKU + stock)
 *   ProductImage    -> attachment in /wp-content/uploads/
 */

export type Category = {
  /** WooCommerce term slug */
  slug: string;
  name: string;
  nameEn: string;
  /** File name inside /wp-content/uploads/2026/11/ */
  image: string;
  /** Stand-in photography used until the brand upload exists */
  fallback: string;
  blurb: string;
};

export type ColorAttribute = {
  /** pa_color term slug */
  slug: string;
  name: string;
  /** Swatch colour, mirrored from the WooCommerce colour attribute */
  hex: string;
};

export type SizeAttribute = {
  /** pa_size term slug */
  slug: string;
  name: string;
};

export type Variation = {
  sku: string;
  color: string;
  size: string;
  /** 0 = out of stock, not purchasable */
  stock: number;
};

export type ProductImage = {
  /** File name inside /wp-content/uploads/2026/11/ */
  file: string;
  alt: string;
  fallback: string;
};

export type Product = {
  /** WooCommerce product ID */
  id: number;
  sku: string;
  slug: string;
  name: string;
  category: string;
  /** Second term, used for the "ست زنانه" cross-category products */
  extraCategories?: string[];
  regularPrice: number;
  salePrice?: number;
  shortDescription: string;
  description: string;
  /** WooCommerce attribute: پارچه */
  fabric: string;
  /** WooCommerce attribute: شرایط نگهداری */
  care: string;
  details: string[];
  images: ProductImage[];
  colors: ColorAttribute[];
  sizes: SizeAttribute[];
  variations: Variation[];
  featured: boolean;
  /** Lower is hotter; only ranked products appear in پرفروش‌ترین‌ها */
  bestsellerRank?: number;
  /** ISO date — drives the «جدیدترین» sort */
  publishedAt: string;
  tags: string[];
  /** WooCommerce cross-sells, by slug */
  crossSells: string[];
};

export type CartLine = {
  key: string;
  productSlug: string;
  color: string;
  size: string;
  quantity: number;
};
