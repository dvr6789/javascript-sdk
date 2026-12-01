import { Link } from 'react-router-dom';
import { commerce } from '../data/site';
import { productBySlug } from '../data/products';
import { wpImage } from '../lib/image';
import { formatPrice, formatToman, toPersianDigits } from '../lib/format';
import {
  colorHex,
  colorName,
  findVariation,
  priceOf,
  sizeName,
} from '../lib/catalog';
import { useStore } from '../lib/store';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Icon } from '../components/ui/Icon';
import { SmartImage } from '../components/ui/SmartImage';
import './CartPage.css';

export function CartPage() {
  const {
    lines,
    itemCount,
    subtotal,
    shipping,
    total,
    remainingForFreeShipping,
    updateQuantity,
    removeLine,
    clearCart,
  } = useStore();

  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'سبد خرید' }]} />

      <header className="page-head">
        <span className="eyebrow">سبد خرید</span>
        <h1 className="page-title">
          {itemCount > 0
            ? `${toPersianDigits(itemCount)} کالا در سبد شما`
            : 'سبد خرید شما خالی است'}
        </h1>
        {itemCount > 0 && (
          <p className="page-lead">
            کالاهای انتخابی شما تا ۳۰ دقیقه رزرو می‌مانند. پیش از تکمیل خرید، رنگ و
            سایز را یک بار دیگر بررسی کنید.
          </p>
        )}
      </header>

      {lines.length === 0 ? (
        <div className="empty-state">
          <Icon name="bag" size={34} />
          <h2>هنوز چیزی به سبد اضافه نکرده‌اید</h2>
          <p>کالکشن جدید کافه لباس تازه رسیده؛ از فروشگاه شروع کنید.</p>
          <div className="empty-state__actions">
            <Link to="/shop" className="btn btn--solid">
              مشاهده فروشگاه
            </Link>
            <Link to="/shop?sale=1" className="btn">
              تخفیف‌ها
            </Link>
          </div>
        </div>
      ) : (
        <div className="cart-page">
          <div className="cart-page__lines">
            {remainingForFreeShipping > 0 && (
              <p className="cart-page__shipping-note">
                <Icon name="truck" size={17} />
                {formatPrice(remainingForFreeShipping)} تومان تا ارسال رایگان باقی مانده
                است.
              </p>
            )}

            <ul>
              {lines.map((line) => {
                const product = productBySlug(line.productSlug);
                if (!product) return null;
                const variation = findVariation(product, line.color, line.size);
                const max = variation?.stock ?? 1;

                return (
                  <li className="cart-row" key={line.key}>
                    <Link to={`/product/${product.slug}`} className="cart-row__media">
                      <SmartImage
                        src={wpImage(product.images[0].file)}
                        fallback={product.images[0].fallback}
                        alt={product.name}
                        ratio="3 / 4"
                        sizes="120px"
                      />
                    </Link>

                    <div className="cart-row__info">
                      <Link to={`/product/${product.slug}`} className="cart-row__name">
                        {product.name}
                      </Link>
                      <p className="cart-row__meta">
                        <span
                          className="swatch swatch--inline"
                          style={{ background: colorHex(line.color) }}
                          aria-hidden="true"
                        />
                        رنگ {colorName(line.color)} · سایز {sizeName(product, line.size)}
                      </p>
                      <p className="cart-row__unit">{formatToman(priceOf(product))}</p>
                      {max <= 3 && (
                        <p className="cart-row__stock">
                          تنها {toPersianDigits(max)} عدد در انبار
                        </p>
                      )}

                      <div className="cart-row__controls">
                        <div className="qty">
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
                        <button
                          type="button"
                          className="cart-row__remove"
                          onClick={() => removeLine(line.key)}
                        >
                          <Icon name="trash" size={15} />
                          حذف
                        </button>
                      </div>
                    </div>

                    <span className="cart-row__total">
                      {formatPrice(priceOf(product) * line.quantity)}
                      <span className="cart-row__unit-inline"> تومان</span>
                    </span>
                  </li>
                );
              })}
            </ul>

            <div className="cart-page__lines-foot">
              <Link to="/shop" className="link-underline">
                ادامه خرید
              </Link>
              <button type="button" className="cart-page__clear" onClick={clearCart}>
                خالی کردن سبد
              </button>
            </div>
          </div>

          <aside className="cart-summary">
            <h2 className="cart-summary__title">خلاصه سفارش</h2>
            <div className="cart-summary__row">
              <span>جمع کالاها</span>
              <span>{formatToman(subtotal)}</span>
            </div>
            <div className="cart-summary__row">
              <span>هزینه ارسال</span>
              <span>{shipping === 0 ? 'رایگان' : formatToman(shipping)}</span>
            </div>
            <div className="cart-summary__row cart-summary__row--total">
              <span>مبلغ قابل پرداخت</span>
              <span>{formatToman(total)}</span>
            </div>
            <p className="cart-summary__note">
              ارسال رایگان برای سفارش‌های بالای{' '}
              {formatPrice(commerce.freeShippingThreshold)} تومان.
            </p>
            <Link to="/checkout" className="btn btn--solid btn--block">
              ادامه فرایند خرید
            </Link>
            <ul className="cart-summary__trust">
              <li>
                <Icon name="shield" size={16} />
                پرداخت امن
              </li>
              <li>
                <Icon name="refresh" size={16} />
                {toPersianDigits(commerce.returnWindowDays)} روز مهلت بازگشت
              </li>
              <li>
                <Icon name="truck" size={16} />
                بسته‌بندی هدیه
              </li>
            </ul>
          </aside>
        </div>
      )}
    </div>
  );
}
