import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Product } from '../types';
import { productBySlug } from '../data/products';
import { categoryName } from '../data/categories';
import { commerce } from '../data/site';
import { wpImage } from '../lib/image';
import { formatDiscount, formatPrice, toPersianDigits } from '../lib/format';
import {
  colorName,
  colorsForProduct,
  discountPercent,
  findVariation,
  isInStock,
  priceOf,
  relatedFor,
  sizesForColor,
} from '../lib/catalog';
import { useStore } from '../lib/store';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Icon } from '../components/ui/Icon';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SmartImage } from '../components/ui/SmartImage';
import { ProductGrid } from '../components/product/ProductCard';
import { SizeGuidePanel } from '../components/product/SizeGuide';
import { NotFound } from './NotFound';
import './ProductPage.css';

export function ProductPage() {
  const { slug } = useParams();
  const product = slug ? productBySlug(slug) : undefined;

  if (!product) return <NotFound />;

  return <ProductView key={product.slug} product={product} />;
}

function ProductView({ product }: { product: Product }) {
  const { addLine, toggleFavorite, isFavorite } = useStore();
  const [color, setColor] = useState(product.colors[0]?.slug ?? '');
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [guideOpen, setGuideOpen] = useState(false);

  useEffect(() => {
    setSize('');
    setQuantity(1);
    setActiveImage(0);
  }, [color]);

  const colorOptions = colorsForProduct(product);
  const sizeOptions = sizesForColor(product, color);
  const variation = size ? findVariation(product, color, size) : undefined;
  const maxQuantity = variation?.stock ?? 1;
  const favorite = isFavorite(product.slug);
  const discount = discountPercent(product);
  const related = relatedFor(product, 4);
  const inStock = isInStock(product);

  const add = () => {
    if (!size || !variation || variation.stock === 0) return;
    addLine(product, color, size, quantity);
  };

  return (
    <div className="pdp">
      <div className="shell">
        <Breadcrumbs
          items={[
            { label: 'فروشگاه', to: '/shop' },
            { label: categoryName(product.category), to: `/shop?category=${product.category}` },
            { label: product.name },
          ]}
        />
      </div>

      <div className="shell pdp__grid">
        {/* Gallery ---------------------------------------------------------- */}
        <div className="pdp__gallery">
          <div className="pdp__main">
            <SmartImage
              key={product.images[activeImage].file}
              src={wpImage(product.images[activeImage].file)}
              fallback={product.images[activeImage].fallback}
              alt={product.images[activeImage].alt}
              ratio="4 / 5"
              sizes="(max-width: 900px) 100vw, 55vw"
              eager
            />
            {discount > 0 && (
              <span className="pdp__badge">{formatDiscount(discount)} تخفیف</span>
            )}
          </div>
          <div className="pdp__thumbs" role="tablist" aria-label="تصاویر محصول">
            {product.images.map((image, index) => (
              <button
                key={image.file}
                type="button"
                role="tab"
                aria-selected={activeImage === index}
                aria-label={`تصویر ${toPersianDigits(index + 1)}`}
                className={`pdp__thumb${activeImage === index ? ' is-active' : ''}`}
                onClick={() => setActiveImage(index)}
              >
                <SmartImage
                  src={wpImage(image.file)}
                  fallback={image.fallback}
                  alt={image.alt}
                  ratio="4 / 5"
                  sizes="90px"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Info ------------------------------------------------------------- */}
        <div className="pdp__info">
          <div className="pdp__info-inner">
            <Link
              to={`/shop?category=${product.category}`}
              className="pdp__cat eyebrow eyebrow--plain"
            >
              {categoryName(product.category)}
            </Link>
            <h1 className="pdp__name">{product.name}</h1>

            <div className="pdp__price-row">
              <span className="pdp__price">{formatPrice(priceOf(product))}</span>
              <span className="pdp__unit">تومان</span>
              {product.salePrice && (
                <>
                  <span className="price__was">{formatPrice(product.regularPrice)}</span>
                  <span className="pdp__discount">{formatDiscount(discount)}</span>
                </>
              )}
            </div>

            <p className="pdp__short">{product.shortDescription}</p>

            <hr className="hairline" />

            {/* Colour */}
            <div className="pdp__option">
              <div className="pdp__option-head">
                <span className="pdp__option-label">
                  رنگ: <strong>{colorName(color)}</strong>
                </span>
              </div>
              <div className="pdp__swatches">
                {colorOptions.map((option) => (
                  <button
                    key={option.slug}
                    type="button"
                    className={`pdp__swatch${color === option.slug ? ' is-active' : ''}${
                      option.stock === 0 ? ' is-out' : ''
                    }`}
                    style={{ ['--swatch' as string]: option.hex }}
                    aria-pressed={color === option.slug}
                    aria-label={`رنگ ${option.name}`}
                    title={option.name}
                    onClick={() => setColor(option.slug)}
                  >
                    <span />
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="pdp__option">
              <div className="pdp__option-head">
                <span className="pdp__option-label">
                  سایز {size && <strong>{size.toUpperCase()}</strong>}
                </span>
                <button
                  type="button"
                  className="pdp__guide-btn"
                  onClick={() => setGuideOpen(true)}
                >
                  <Icon name="ruler" size={15} />
                  راهنمای سایزبندی
                </button>
              </div>
              <div className="pdp__sizes">
                {sizeOptions.map((option) => (
                  <button
                    key={option.slug}
                    type="button"
                    className={`pdp__size${size === option.slug ? ' is-active' : ''}${
                      option.stock === 0 ? ' is-out' : ''
                    }`}
                    aria-pressed={size === option.slug}
                    disabled={option.stock === 0}
                    title={option.stock === 0 ? 'ناموجود' : undefined}
                    onClick={() => {
                      setSize(option.slug);
                      setQuantity(1);
                    }}
                  >
                    {option.name}
                  </button>
                ))}
              </div>
              {!size && (
                <p className="pdp__hint">برای افزودن به سبد خرید، سایز را انتخاب کنید.</p>
              )}
            </div>

            {/* Quantity + actions */}
            <div className="pdp__actions">
              <div className="qty">
                <button
                  type="button"
                  aria-label="کاهش تعداد"
                  onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                  disabled={quantity <= 1}
                >
                  <Icon name="minus" size={14} />
                </button>
                <span>{toPersianDigits(quantity)}</span>
                <button
                  type="button"
                  aria-label="افزایش تعداد"
                  onClick={() => setQuantity((value) => Math.min(maxQuantity, value + 1))}
                  disabled={quantity >= maxQuantity}
                >
                  <Icon name="plus" size={14} />
                </button>
              </div>

              <button
                type="button"
                className="btn btn--solid pdp__add"
                onClick={add}
                disabled={!size || !inStock}
              >
                <Icon name="bag" size={17} />
                {inStock ? 'افزودن به سبد خرید' : 'ناموجود'}
              </button>

              <button
                type="button"
                className={`pdp__fav${favorite ? ' is-active' : ''}`}
                aria-pressed={favorite}
                aria-label="افزودن به علاقه‌مندی‌ها"
                onClick={() => toggleFavorite(product.slug)}
              >
                <Icon name="heart" size={19} filled={favorite} />
              </button>
            </div>

            {variation && variation.stock > 0 && variation.stock <= 3 && (
              <p className="pdp__stock">
                تنها {toPersianDigits(variation.stock)} عدد از این رنگ و سایز در انبار
                باقی مانده است.
              </p>
            )}

            <ul className="pdp__trust">
              <li>
                <Icon name="truck" size={18} />
                ارسال رایگان بالای {formatPrice(commerce.freeShippingThreshold)} تومان
              </li>
              <li>
                <Icon name="refresh" size={18} />
                {toPersianDigits(commerce.returnWindowDays)} روز مهلت بازگشت کالا
              </li>
              <li>
                <Icon name="shield" size={18} />
                پرداخت امن و بسته‌بندی هدیه
              </li>
            </ul>

            <p className="pdp__sku">کد محصول: {product.sku}</p>
          </div>
        </div>
      </div>

      {/* Details ------------------------------------------------------------ */}
      <div className="shell pdp__details">
        <div className="pdp__accordions">
          <details className="accordion" open>
            <summary>
              <span>توضیحات محصول</span>
              <Icon name="chevron-down" size={16} />
            </summary>
            <div className="accordion__body">
              <p>{product.description}</p>
              <ul className="pdp__features">
                {product.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          </details>

          <details className="accordion">
            <summary>
              <span>مشخصات پارچه</span>
              <Icon name="chevron-down" size={16} />
            </summary>
            <div className="accordion__body">
              <p>{product.fabric}</p>
            </div>
          </details>

          <details className="accordion">
            <summary>
              <span>شرایط نگهداری</span>
              <Icon name="chevron-down" size={16} />
            </summary>
            <div className="accordion__body">
              <p>{product.care}</p>
            </div>
          </details>

          <details className="accordion">
            <summary>
              <span>ارسال و بازگشت</span>
              <Icon name="chevron-down" size={16} />
            </summary>
            <div className="accordion__body">
              <p>
                سفارش‌های تهران در ۱ تا ۲ روز کاری و شهرستان‌ها در ۲ تا ۴ روز کاری
                ارسال می‌شوند. تا {toPersianDigits(commerce.returnWindowDays)} روز پس
                از دریافت، در صورت عدم استفاده و سالم بودن برچسب، امکان بازگشت کالا
                وجود دارد.
              </p>
              <Link to="/shipping" className="link-underline">
                روش‌های ارسال
              </Link>
            </div>
          </details>
        </div>
      </div>

      {/* Related ------------------------------------------------------------ */}
      {related.length > 0 && (
        <section className="section section--white pdp__related">
          <div className="shell">
            <SectionHeading
              eyebrow="استایل را کامل کن"
              title="محصولات مشابه"
              linkLabel="مشاهده فروشگاه"
              linkTo={`/shop?category=${product.category}`}
            />
            <Reveal>
              <ProductGrid products={related} />
            </Reveal>
          </div>
        </section>
      )}

      {/* Mobile sticky buy bar ---------------------------------------------- */}
      <div className="pdp__mobile-bar">
        <div>
          <span className="pdp__mobile-price">{formatPrice(priceOf(product))}</span>
          <span className="pdp__unit">تومان</span>
        </div>
        <button
          type="button"
          className="btn btn--solid"
          onClick={add}
          disabled={!size || !inStock}
        >
          {size ? 'افزودن به سبد' : 'انتخاب سایز'}
        </button>
      </div>

      <SizeGuidePanel open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
