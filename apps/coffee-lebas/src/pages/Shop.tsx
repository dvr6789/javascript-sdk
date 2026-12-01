import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { commerce } from '../data/site';
import { formatPrice, toPersianDigits } from '../lib/format';
import {
  catalogueColors,
  catalogueSizes,
  filterProducts,
  priceBounds,
  type ShopFilters,
} from '../lib/catalog';
import { useScrollLock } from '../lib/useReveal';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Icon } from '../components/ui/Icon';
import { ProductGrid } from '../components/product/ProductCard';
import './Shop.css';

const bounds = priceBounds();
const step = 50_000;
const minBound = Math.floor(bounds.min / step) * step;
const maxBound = Math.ceil(bounds.max / step) * step;
const colors = catalogueColors();
const sizes = catalogueSizes();

const sortOptions: { value: ShopFilters['sort']; label: string }[] = [
  { value: 'newest', label: 'جدیدترین' },
  { value: 'bestselling', label: 'پرفروش‌ترین' },
  { value: 'price-asc', label: 'قیمت: کم به زیاد' },
  { value: 'price-desc', label: 'قیمت: زیاد به کم' },
  { value: 'discount', label: 'بیشترین تخفیف' },
  { value: 'featured', label: 'منتخب کافه لباس' },
];

const countForCategory = (slug: string) =>
  products.filter(
    (product) =>
      product.category === slug || (product.extraCategories ?? []).includes(slug),
  ).length;

export function Shop() {
  const [params, setParams] = useSearchParams();
  const [drawerOpen, setDrawerOpen] = useState(false);
  useScrollLock(drawerOpen);

  const filters: ShopFilters = useMemo(() => {
    const sortParam = params.get('sort') as ShopFilters['sort'] | null;
    const min = Number(params.get('min'));
    const max = Number(params.get('max'));

    return {
      query: params.get('q') ?? '',
      categories: (params.get('category') ?? '').split(',').filter(Boolean),
      colors: (params.get('color') ?? '').split(',').filter(Boolean),
      sizes: (params.get('size') ?? '').split(',').filter(Boolean),
      minPrice: Number.isFinite(min) && min > 0 ? min : minBound,
      maxPrice: Number.isFinite(max) && max > 0 ? max : maxBound,
      saleOnly: params.get('sale') === '1',
      sort: sortParam ?? 'newest',
    };
  }, [params]);

  const results = useMemo(() => filterProducts(filters), [filters]);

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      if (!value) next.delete(key);
      else next.set(key, value);
    });
    setParams(next, { replace: true });
  };

  const toggleList = (key: 'category' | 'color' | 'size', value: string) => {
    const current = filters[
      key === 'category' ? 'categories' : key === 'color' ? 'colors' : 'sizes'
    ];
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    update({ [key]: next.join(',') || null });
  };

  const clearAll = () => setParams(new URLSearchParams(), { replace: true });

  const activeCount =
    filters.categories.length +
    filters.colors.length +
    filters.sizes.length +
    (filters.saleOnly ? 1 : 0) +
    (filters.minPrice > minBound || filters.maxPrice < maxBound ? 1 : 0) +
    (filters.query ? 1 : 0);

  const selectedCategory =
    filters.categories.length === 1
      ? categories.find((category) => category.slug === filters.categories[0])
      : undefined;

  const title = selectedCategory
    ? selectedCategory.name
    : filters.saleOnly
      ? 'تخفیف‌های ویژه'
      : filters.query
        ? `نتایج جستجو برای «${filters.query}»`
        : 'فروشگاه کافه لباس';

  const filterPanel = (
    <div className="filter-panel">
      <div className="filter-block">
        <h3 className="filter-block__title">دسته‌بندی</h3>
        <ul className="filter-list">
          {categories.map((category) => {
            const checked = filters.categories.includes(category.slug);
            return (
              <li key={category.slug}>
                <label className={`filter-check${checked ? ' is-checked' : ''}`}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleList('category', category.slug)}
                  />
                  <span className="filter-check__box" aria-hidden="true">
                    <Icon name="check" size={11} />
                  </span>
                  <span className="filter-check__label">{category.name}</span>
                  <span className="filter-check__count">
                    {toPersianDigits(countForCategory(category.slug))}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="filter-block">
        <h3 className="filter-block__title">قیمت</h3>
        <div className="price-filter">
          <div className="price-filter__values">
            <span>{formatPrice(filters.minPrice)}</span>
            <span className="price-filter__dash">—</span>
            <span>{formatPrice(filters.maxPrice)}</span>
          </div>
          <label className="price-filter__slider">
            <span>از</span>
            <input
              type="range"
              min={minBound}
              max={maxBound}
              step={step}
              value={filters.minPrice}
              onChange={(event) =>
                update({
                  min: String(Math.min(Number(event.target.value), filters.maxPrice - step)),
                })
              }
            />
          </label>
          <label className="price-filter__slider">
            <span>تا</span>
            <input
              type="range"
              min={minBound}
              max={maxBound}
              step={step}
              value={filters.maxPrice}
              onChange={(event) =>
                update({
                  max: String(Math.max(Number(event.target.value), filters.minPrice + step)),
                })
              }
            />
          </label>
          <p className="price-filter__note">
            ارسال رایگان برای خرید بالای {formatPrice(commerce.freeShippingThreshold)} تومان
          </p>
        </div>
      </div>

      <div className="filter-block">
        <h3 className="filter-block__title">رنگ</h3>
        <div className="filter-swatches">
          {colors.map((color) => {
            const checked = filters.colors.includes(color.slug);
            return (
              <button
                key={color.slug}
                type="button"
                className={`filter-swatch${checked ? ' is-checked' : ''}`}
                aria-pressed={checked}
                title={color.name}
                onClick={() => toggleList('color', color.slug)}
              >
                <span style={{ background: color.hex }} />
                <span className="filter-swatch__name">{color.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="filter-block">
        <h3 className="filter-block__title">سایز</h3>
        <div className="filter-sizes">
          {sizes.map((size) => {
            const checked = filters.sizes.includes(size.slug);
            return (
              <button
                key={size.slug}
                type="button"
                className={`filter-size${checked ? ' is-checked' : ''}`}
                aria-pressed={checked}
                onClick={() => toggleList('size', size.slug)}
              >
                {size.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="filter-block">
        <label className={`filter-check${filters.saleOnly ? ' is-checked' : ''}`}>
          <input
            type="checkbox"
            checked={filters.saleOnly}
            onChange={() => update({ sale: filters.saleOnly ? null : '1' })}
          />
          <span className="filter-check__box" aria-hidden="true">
            <Icon name="check" size={11} />
          </span>
          <span className="filter-check__label">فقط محصولات تخفیف‌دار</span>
        </label>
      </div>

      <button type="button" className="filter-reset" onClick={clearAll}>
        حذف همه فیلترها
      </button>
    </div>
  );

  return (
    <div className="shop-page">
      <div className="shell">
        <Breadcrumbs items={[{ label: 'فروشگاه', to: '/shop' }, ...(selectedCategory ? [{ label: selectedCategory.name }] : [])]} />

        <header className="shop-head">
          <div>
            <span className="eyebrow">کالکشن کافه لباس</span>
            <h1 className="shop-title">{title}</h1>
            <p className="shop-lead">
              {selectedCategory?.blurb ??
                'همه قطعه‌ها با پارچه‌های انتخاب‌شده و برش‌های مینیمال؛ فیلترها را برای رسیدن سریع‌تر به انتخاب خودت به کار ببر.'}
            </p>
          </div>
          <span className="shop-count">
            {toPersianDigits(results.length)} محصول
          </span>
        </header>

        <div className="shop-toolbar">
          <div className="shop-search">
            <Icon name="search" size={17} />
            <input
              type="search"
              value={filters.query}
              placeholder="جستجو بر اساس نام محصول…"
              aria-label="جستجوی محصولات"
              onChange={(event) => update({ q: event.target.value || null })}
            />
          </div>

          <div className="shop-toolbar__actions">
            <button
              type="button"
              className="shop-filter-toggle"
              onClick={() => setDrawerOpen(true)}
            >
              <Icon name="filter" size={17} />
              فیلترها
              {activeCount > 0 && (
                <span className="shop-filter-toggle__count">
                  {toPersianDigits(activeCount)}
                </span>
              )}
            </button>

            <label className="shop-sort">
              <span className="visually-hidden">مرتب‌سازی</span>
              <select
                value={filters.sort}
                onChange={(event) => update({ sort: event.target.value })}
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <Icon name="chevron-down" size={15} />
            </label>
          </div>
        </div>

        {activeCount > 0 && (
          <div className="active-filters">
            {filters.query && (
              <button type="button" className="active-chip" onClick={() => update({ q: null })}>
                «{filters.query}»
                <Icon name="close" size={12} />
              </button>
            )}
            {filters.categories.map((slug) => (
              <button
                key={slug}
                type="button"
                className="active-chip"
                onClick={() => toggleList('category', slug)}
              >
                {categories.find((category) => category.slug === slug)?.name ?? slug}
                <Icon name="close" size={12} />
              </button>
            ))}
            {filters.colors.map((slug) => (
              <button
                key={slug}
                type="button"
                className="active-chip"
                onClick={() => toggleList('color', slug)}
              >
                {colors.find((color) => color.slug === slug)?.name ?? slug}
                <Icon name="close" size={12} />
              </button>
            ))}
            {filters.sizes.map((slug) => (
              <button
                key={slug}
                type="button"
                className="active-chip"
                onClick={() => toggleList('size', slug)}
              >
                سایز {slug.toUpperCase()}
                <Icon name="close" size={12} />
              </button>
            ))}
            {filters.saleOnly && (
              <button type="button" className="active-chip" onClick={() => update({ sale: null })}>
                تخفیف‌دار
                <Icon name="close" size={12} />
              </button>
            )}
            <button type="button" className="active-filters__clear" onClick={clearAll}>
              حذف فیلترها
            </button>
          </div>
        )}

        <div className="shop-body">
          <aside className="shop-sidebar" aria-label="فیلتر محصولات">
            {filterPanel}
          </aside>

          <div className="shop-results">
            {results.length > 0 ? (
              <ProductGrid products={results} />
            ) : (
              <div className="shop-empty">
                <Icon name="search" size={30} />
                <h2>محصولی با این فیلترها پیدا نشد</h2>
                <p>فیلترها را کمی بازتر کنید یا از میان همه محصولات انتخاب کنید.</p>
                <div className="shop-empty__actions">
                  <button type="button" className="btn btn--solid" onClick={clearAll}>
                    حذف فیلترها
                  </button>
                  <Link to="/shop?sort=bestselling" className="btn">
                    پرفروش‌ترین‌ها
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div
        className={`filter-drawer${drawerOpen ? ' is-open' : ''}`}
        aria-hidden={!drawerOpen}
        role="dialog"
        aria-modal="true"
        aria-label="فیلتر محصولات"
      >
        <button
          type="button"
          className="filter-drawer__scrim"
          aria-label="بستن فیلترها"
          tabIndex={drawerOpen ? 0 : -1}
          onClick={() => setDrawerOpen(false)}
        />
        <div className="filter-drawer__panel">
          <header className="filter-drawer__head">
            <h2>فیلترها</h2>
            <button
              type="button"
              aria-label="بستن"
              onClick={() => setDrawerOpen(false)}
            >
              <Icon name="close" size={20} />
            </button>
          </header>
          <div className="filter-drawer__body">{filterPanel}</div>
          <footer className="filter-drawer__foot">
            <button
              type="button"
              className="btn btn--solid btn--block"
              onClick={() => setDrawerOpen(false)}
            >
              نمایش {toPersianDigits(results.length)} محصول
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
