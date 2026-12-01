import type { Product } from '../types';
import { products } from './products';
import { wpImage } from '../lib/image';
import { categoryName } from './categories';

/**
 * WooCommerce product import CSV.
 *
 * One row per variable product plus one row per variation, using the column
 * names the WooCommerce "Product CSV Importer" maps automatically:
 * `Type`, `SKU`, `Parent`, `Attribute 1..2`, `Regular price`, `Sale price`, …
 *
 * Import in WooCommerce: Products › Import › choose the file › run the column
 * mapping (it is detected) › import. The `Images` column points at
 * /wp-content/uploads/2026/11/ so uploaded artwork is picked up as-is.
 */

const HEADER = [
  'Type',
  'SKU',
  'Name',
  'Published',
  'Is featured?',
  'Visibility',
  'Short description',
  'Description',
  'Regular price',
  'Sale price',
  'Categories',
  'Tags',
  'Images',
  'Position',
  'Attribute 1 name',
  'Attribute 1 value(s)',
  'Attribute 1 visible',
  'Attribute 1 global',
  'Attribute 2 name',
  'Attribute 2 value(s)',
  'Attribute 2 visible',
  'Attribute 2 global',
  'In stock?',
  'Stock',
  'Parent',
];

const escapeCell = (value: string | number | undefined) => {
  const text = value === undefined ? '' : String(value);
  return `"${text.replace(/"/g, '""')}"`;
};

const productRow = (product: Product, index: number) => {
  const categories = [product.category, ...(product.extraCategories ?? [])]
    .map(categoryName)
    .join(', ');

  return [
    'variable',
    product.sku,
    product.name,
    '1',
    product.featured ? '1' : '0',
    'visible',
    product.shortDescription,
    product.description,
    product.regularPrice,
    product.salePrice ?? '',
    categories,
    product.tags.join(', '),
    product.images.map((image) => wpImage(image.file)).join(', '),
    index,
    'رنگ',
    product.colors.map((color) => color.name).join(', '),
    '1',
    '1',
    'سایز',
    product.sizes.map((size) => size.name).join(', '),
    '1',
    '1',
    '1',
    '',
    '',
  ];
};

const variationRows = (product: Product) =>
  product.variations.map((variation) => {
    const color = product.colors.find((item) => item.slug === variation.color);
    const size = product.sizes.find((item) => item.slug === variation.size);

    return [
      'variation',
      variation.sku,
      product.name,
      '1',
      '0',
      'visible',
      '',
      '',
      product.regularPrice,
      product.salePrice ?? '',
      '',
      '',
      '',
      '',
      'رنگ',
      color?.name ?? '',
      '1',
      '1',
      'سایز',
      size?.name ?? '',
      '1',
      '1',
      variation.stock > 0 ? '1' : '0',
      variation.stock,
      product.sku,
    ];
  });

export const buildWooCommerceCsv = () => {
  const rows: (string | number)[][] = [HEADER];

  products.forEach((product, index) => {
    rows.push(productRow(product, index));
    rows.push(...variationRows(product));
  });

  return rows.map((row) => row.map(escapeCell).join(',')).join('\n');
};

export const downloadWooCommerceCsv = () => {
  const csv = `\uFEFF${buildWooCommerceCsv()}`;
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'coffee-lebas-woocommerce-products.csv';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
};
