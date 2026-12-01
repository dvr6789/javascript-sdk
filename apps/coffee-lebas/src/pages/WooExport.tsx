import { useMemo, useState } from 'react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import {
  buildWooCommerceCsv,
  downloadWooCommerceCsv,
} from '../data/export-csv';
import { WP_UPLOAD_BASE } from '../lib/image';
import { toPersianDigits } from '../lib/format';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Icon } from '../components/ui/Icon';
import '../styles/pages.css';
import './ContentPages.css';

const mapping = [
  { field: 'Product.name', woo: 'Name', note: 'نام محصول' },
  { field: 'Product.sku', woo: 'SKU', note: 'شناسه یکتای محصول' },
  { field: 'Product.category', woo: 'Categories', note: 'ترم product_cat' },
  { field: 'Product.regularPrice', woo: 'Regular price', note: 'قیمت بدون تخفیف' },
  { field: 'Product.salePrice', woo: 'Sale price', note: 'قیمت تخفیف‌خورده' },
  { field: 'Product.colors', woo: 'pa_color', note: 'رنگ + کد هگز برای سوچ' },
  { field: 'Product.sizes', woo: 'pa_size', note: 'XS تا XXL' },
  { field: 'Product.variations', woo: 'Variation rows', note: 'SKU، موجودی و Parent' },
  { field: 'Product.images', woo: 'Images', note: 'آدرس کامل در uploads' },
  { field: 'Product.crossSells', woo: 'Cross-sells', note: 'محصولات مشابه' },
];

export function WooExport() {
  const [copied, setCopied] = useState(false);
  const csv = useMemo(() => buildWooCommerceCsv(), []);
  const preview = useMemo(() => csv.split('\n').slice(0, 3).join('\n'), [csv]);
  const variationCount = products.reduce(
    (sum, product) => sum + product.variations.length,
    0,
  );

  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'خروجی ووکامرس' }]} />

      <header className="page-head">
        <span className="eyebrow">WooCommerce ready</span>
        <h1 className="page-title">خروجی محصولات برای ووکامرس</h1>
        <p className="page-lead">
          داده‌های نمونه از ظاهر جدا نگه داشته شده‌اند و با ساختار ووکامرس تعریف
          شده‌اند: محصول متغیر، ویژگی‌های pa_color و pa_size، موجودی هر ترکیب و آدرس
          تصاویر. همین فایل را می‌توانید در ووکامرس ایمپورت کنید.
        </p>
      </header>

      <div className="export-stats">
        <div>
          <span className="export-stats__value">{toPersianDigits(products.length)}</span>
          <span className="export-stats__label">محصول متغیر</span>
        </div>
        <div>
          <span className="export-stats__value">{toPersianDigits(variationCount)}</span>
          <span className="export-stats__label">ترکیب رنگ و سایز</span>
        </div>
        <div>
          <span className="export-stats__value">{toPersianDigits(categories.length)}</span>
          <span className="export-stats__label">دسته‌بندی</span>
        </div>
      </div>

      <div className="export-actions">
        <button type="button" className="btn btn--solid" onClick={downloadWooCommerceCsv}>
          <Icon name="arrow" size={16} />
          دانلود CSV ووکامرس
        </button>
        <button
          type="button"
          className="btn"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(csv);
              setCopied(true);
            } catch {
              setCopied(false);
            }
          }}
        >
          {copied ? 'کپی شد' : 'کپی محتوای CSV'}
        </button>
      </div>

      <div className="two-col" style={{ marginTop: '2.6rem' }}>
        <div>
          <h2 className="section-title" style={{ marginBottom: '1rem' }}>
            نگاشت فیلدها
          </h2>
          <div className="export-table-wrap">
            <table className="size-table">
              <thead>
                <tr>
                  <th scope="col">فیلد داده</th>
                  <th scope="col">ستون ووکامرس</th>
                  <th scope="col">توضیح</th>
                </tr>
              </thead>
              <tbody>
                {mapping.map((row) => (
                  <tr key={row.field}>
                    <th scope="row" style={{ textAlign: 'start' }}>
                      {row.field}
                    </th>
                    <td>{row.woo}</td>
                    <td>{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="export-side">
          <div className="info-card">
            <h3>قرارداد نام‌گذاری تصاویر</h3>
            <p>
              همه تصاویر از پوشه زیر خوانده می‌شوند؛ کافی است فایل با همین نام را آپلود
              کنید:
            </p>
            <code className="export-code">{WP_UPLOAD_BASE}</code>
            <ul>
              <li>دسته‌بندی: category-manto.jpg</li>
              <li>محصول: pro-manto-linen-01.jpg</li>
              <li>بنرها: hero-main.jpg، banner-sale.jpg</li>
            </ul>
          </div>

          <div className="info-card">
            <h3>پیش‌نمایش CSV</h3>
            <pre className="export-preview">{preview}</pre>
          </div>
        </aside>
      </div>
    </div>
  );
}
