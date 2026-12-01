import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { wpImage } from '../../lib/image';
import { formatDiscount, formatPrice, toPersianDigits } from '../../lib/format';
import {
  colorsForProduct,
  discountPercent,
  isInStock,
  priceOf,
} from '../../lib/catalog';
import { categoryName } from '../../data/categories';
import { useStore } from '../../lib/store';
import { Icon } from '../ui/Icon';
import { SmartImage } from '../ui/SmartImage';
import './ProductCard.css';

type ProductCardProps = {
  product: Product;
  /** Hide the category line inside category-filtered grids */
  showCategory?: boolean;
};

export function ProductCard({ product, showCategory = true }: ProductCardProps) {
  const { toggleFavorite, isFavorite } = useStore();
  const favorite = isFavorite(product.slug);
  const discount = discountPercent(product);
  const colorOptions = colorsForProduct(product);
  const inStock = isInStock(product);
  const hoverImage = product.images[1] ?? product.images[0];

  return (
    <article className="product-card">
      <div className="product-card__media">
        <Link
          to={`/product/${product.slug}`}
          className="product-card__link"
          aria-label={product.name}
        >
          <SmartImage
            src={wpImage(product.images[0].file)}
            fallback={product.images[0].fallback}
            alt={product.images[0].alt}
            ratio="3 / 4"
            className="product-card__img product-card__img--front"
            sizes="(max-width: 720px) 50vw, 25vw"
          />
          <SmartImage
            src={wpImage(hoverImage.file)}
            fallback={hoverImage.fallback}
            alt={hoverImage.alt}
            ratio="3 / 4"
            className="product-card__img product-card__img--hover"
            sizes="(max-width: 720px) 50vw, 25vw"
          />
        </Link>

        {discount > 0 && (
          <span className="product-card__badge">{formatDiscount(discount)}</span>
        )}

        {!inStock && <span className="product-card__soldout">ناموجود</span>}

        <button
          type="button"
          className={`product-card__fav${favorite ? ' is-active' : ''}`}
          aria-pressed={favorite}
          aria-label={
            favorite
              ? `حذف ${product.name} از علاقه‌مندی‌ها`
              : `افزودن ${product.name} به علاقه‌مندی‌ها`
          }
          onClick={() => toggleFavorite(product.slug)}
        >
          <Icon name="heart" size={17} filled={favorite} />
        </button>

        <div className="product-card__hover-cta">
          <Link to={`/product/${product.slug}`}>
            مشاهده محصول
            <Icon name="arrow" size={15} />
          </Link>
        </div>
      </div>

      <div className="product-card__body">
        {showCategory && (
          <span className="product-card__cat">{categoryName(product.category)}</span>
        )}
        <h3 className="product-card__name">
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>

        <div className="product-card__price">
          <span className="price">
            <span className="price__now">{formatPrice(priceOf(product))}</span>
            <span className="price__unit">تومان</span>
          </span>
          {product.salePrice && (
            <span className="price__was">{formatPrice(product.regularPrice)}</span>
          )}
        </div>

        <div className="product-card__colors" aria-label="رنگ‌های موجود">
          {colorOptions.slice(0, 4).map((color) => (
            <span
              key={color.slug}
              className="swatch"
              style={{ background: color.hex }}
              title={color.name}
            />
          ))}
          {colorOptions.length > 4 && (
            <span className="product-card__colors-more">
              +{toPersianDigits(colorOptions.length - 4)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({
  products,
  showCategory = true,
}: {
  products: Product[];
  showCategory?: boolean;
}) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.slug}
          product={product}
          showCategory={showCategory}
        />
      ))}
    </div>
  );
}
