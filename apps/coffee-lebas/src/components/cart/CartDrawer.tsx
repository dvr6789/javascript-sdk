import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { commerce } from '../../data/site';
import { productBySlug } from '../../data/products';
import { wpImage } from '../../lib/image';
import { formatPrice, formatToman, toPersianDigits } from '../../lib/format';
import {
  colorHex,
  colorName,
  findVariation,
  priceOf,
  sizeName,
} from '../../lib/catalog';
import { useStore } from '../../lib/store';
import { useScrollLock } from '../../lib/useReveal';
import { Icon } from '../ui/Icon';
import { SmartImage } from '../ui/SmartImage';
import './CartDrawer.css';

export function CartDrawer() {
  const {
    lines,
    cartOpen,
    closeCart,
    itemCount,
    subtotal,
    remainingForFreeShipping,
    updateQuantity,
    removeLine,
  } = useStore();

  useScrollLock(cartOpen);

  useEffect(() => {
    if (!cartOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cartOpen, closeCart]);

  const progress = Math.min(
    100,
    Math.round((subtotal / commerce.freeShippingThreshold) * 100),
  );

  return (
    <div
      className={`cart-drawer${cartOpen ? ' is-open' : ''}`}
      aria-hidden={!cartOpen}
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید"
    >
      <button
        type="button"
        className="cart-drawer__scrim"
        aria-label="بستن سبد خرید"
        tabIndex={cartOpen ? 0 : -1}
        onClick={closeCart}
      />
      <aside className="cart-drawer__panel">
        <header className="cart-drawer__head">
          <div>
            <span className="eyebrow">سبد خرید</span>
            <h2 className="cart-drawer__title">
              {itemCount > 0
                ? `${toPersianDigits(itemCount)} کالا در سبد شما`
                : 'سبد خرید شما خالی است'}
            </h2>
          </div>
          <button
            type="button"
            className="cart-drawer__close"
            aria-label="بستن"
            onClick={closeCart}
          >
            <Icon name="close" size={20} />
          </button>
        </header>

        {lines.length > 0 && (
          <div className="cart-drawer__shipping">
            <div className="cart-drawer__shipping-text">
              {remainingForFreeShipping > 0 ? (
                <>
                  <span>{formatPrice(remainingForFreeShipping)} تومان</span> تا ارسال
                  رایگان
                </>
              ) : (
                <>ارسال این سفارش رایگان است</>
              )}
            </div>
            <div className="cart-drawer__progress" aria-hidden="true">
              <span style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <div className="cart-drawer__body">
          {lines.length === 0 ? (
            <div className="cart-drawer__empty">
              <Icon name="bag" size={34} />
              <p>هنوز چیزی انتخاب نکرده‌اید. کالکشن جدید منتظر شماست.</p>
              <Link to="/shop" className="btn btn--solid" onClick={closeCart}>
                مشاهده فروشگاه
              </Link>
            </div>
          ) : (
            <ul className="cart-lines">
              {lines.map((line) => {
                const product = productBySlug(line.productSlug);
                if (!product) return null;
                const variation = findVariation(product, line.color, line.size);
                const max = variation?.stock ?? 1;

                return (
                  <li className="cart-line" key={line.key}>
                    <Link
                      to={`/product/${product.slug}`}
                      className="cart-line__media"
                      onClick={closeCart}
                    >
                      <SmartImage
                        src={wpImage(product.images[0].file)}
                        fallback={product.images[0].fallback}
                        alt={product.name}
                        ratio="3 / 4"
                        sizes="90px"
                      />
                    </Link>
                    <div className="cart-line__info">
                      <Link
                        to={`/product/${product.slug}`}
                        className="cart-line__name"
                        onClick={closeCart}
                      >
                        {product.name}
                      </Link>
                      <p className="cart-line__meta">
                        <span
                          className="swatch swatch--inline"
                          style={{ background: colorHex(line.color) }}
                          aria-hidden="true"
                        />
                        {colorName(line.color)} · سایز {sizeName(product, line.size)}
                      </p>
                      <div className="cart-line__row">
                        <div className="qty qty--sm">
                          <button
                            type="button"
                            aria-label="کاهش تعداد"
                            onClick={() => updateQuantity(line.key, line.quantity - 1)}
                            disabled={line.quantity <= 1}
                          >
                            <Icon name="minus" size={14} />
                          </button>
                          <span>{toPersianDigits(line.quantity)}</span>
                          <button
                            type="button"
                            aria-label="افزایش تعداد"
                            onClick={() => updateQuantity(line.key, line.quantity + 1)}
                            disabled={line.quantity >= max}
                          >
                            <Icon name="plus" size={14} />
                          </button>
                        </div>
                        <span className="cart-line__price">
                          {formatPrice(priceOf(product) * line.quantity)}
                          <span className="cart-line__unit"> تومان</span>
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="cart-line__remove"
                      aria-label={`حذف ${product.name}`}
                      onClick={() => removeLine(line.key)}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {lines.length > 0 && (
          <footer className="cart-drawer__foot">
            <div className="cart-drawer__row">
              <span>جمع کالاها</span>
              <span>{formatToman(subtotal)}</span>
            </div>
            <div className="cart-drawer__row cart-drawer__row--muted">
              <span>هزینه ارسال</span>
              <span>
                {remainingForFreeShipping === 0 ? 'رایگان' : formatToman(commerce.shippingCost)}
              </span>
            </div>
            <div className="cart-drawer__row cart-drawer__row--total">
              <span>مبلغ قابل پرداخت</span>
              <span>{formatToman(subtotal + (remainingForFreeShipping === 0 ? 0 : commerce.shippingCost))}</span>
            </div>
            <div className="cart-drawer__actions">
              <Link to="/checkout" className="btn btn--solid btn--block" onClick={closeCart}>
                ادامه فرایند خرید
              </Link>
              <Link to="/cart" className="btn btn--block" onClick={closeCart}>
                مشاهده سبد خرید
              </Link>
            </div>
          </footer>
        )}
      </aside>
    </div>
  );
}
