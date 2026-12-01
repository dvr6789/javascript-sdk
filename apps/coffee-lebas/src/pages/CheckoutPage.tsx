import { useState } from 'react';
import { Link } from 'react-router-dom';
import { commerce, shippingMethods } from '../data/site';
import { productBySlug } from '../data/products';
import { wpImage } from '../lib/image';
import { formatToman, toPersianDigits } from '../lib/format';
import { colorName, priceOf, sizeName } from '../lib/catalog';
import { useStore } from '../lib/store';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Icon } from '../components/ui/Icon';
import { SmartImage } from '../components/ui/SmartImage';
import './CartPage.css';
import './CheckoutPage.css';

export function CheckoutPage() {
  const { lines, subtotal, shipping, total, itemCount, clearCart } = useStore();
  const [method, setMethod] = useState(shippingMethods[0].title);
  const [notice, setNotice] = useState(false);

  if (lines.length === 0) {
    return (
      <div className="shell page">
        <Breadcrumbs items={[{ label: 'تکمیل خرید' }]} />
        <div className="empty-state" style={{ marginTop: '2rem' }}>
          <Icon name="bag" size={34} />
          <h2>برای تکمیل خرید، ابتدا کالایی به سبد اضافه کنید</h2>
          <p>پس از انتخاب محصول، اطلاعات ارسال و خلاصه سفارش در این صفحه نمایش داده می‌شود.</p>
          <div className="empty-state__actions">
            <Link to="/shop" className="btn btn--solid">
              مشاهده فروشگاه
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'سبد خرید', to: '/cart' }, { label: 'تکمیل خرید' }]} />

      <header className="page-head">
        <span className="eyebrow">تکمیل خرید</span>
        <h1 className="page-title">اطلاعات ارسال</h1>
        <p className="page-lead">
          سفارش شما با بسته‌بندی هدیه ارسال می‌شود. اطلاعات تماس برای هماهنگی ارسال
          استفاده می‌شود.
        </p>
      </header>

      <form
        className="checkout"
        onSubmit={(event) => {
          event.preventDefault();
          setNotice(true);
        }}
      >
        <div className="checkout__main">
          <section className="checkout__block">
            <h2 className="checkout__block-title">مشخصات گیرنده</h2>
            <div className="form-grid">
              <label className="field">
                <span className="field__label">نام و نام خانوادگی</span>
                <input className="input" name="name" required autoComplete="name" />
              </label>
              <label className="field">
                <span className="field__label">شماره موبایل</span>
                <input
                  className="input"
                  name="phone"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  placeholder="۰۹۱۲…"
                />
              </label>
              <label className="field">
                <span className="field__label">استان</span>
                <input className="input" name="province" required autoComplete="address-level1" />
              </label>
              <label className="field">
                <span className="field__label">شهر</span>
                <input className="input" name="city" required autoComplete="address-level2" />
              </label>
              <label className="field field--full">
                <span className="field__label">آدرس کامل پستی</span>
                <textarea
                  className="textarea"
                  name="address"
                  required
                  autoComplete="street-address"
                />
              </label>
              <label className="field">
                <span className="field__label">کد پستی</span>
                <input className="input" name="postal" inputMode="numeric" />
              </label>
              <label className="field">
                <span className="field__label">یادداشت سفارش (اختیاری)</span>
                <input className="input" name="note" />
              </label>
            </div>
          </section>

          <section className="checkout__block">
            <h2 className="checkout__block-title">روش ارسال</h2>
            <div className="checkout__methods">
              {shippingMethods.map((item) => (
                <label
                  key={item.title}
                  className={`checkout-method${method === item.title ? ' is-active' : ''}`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    value={item.title}
                    checked={method === item.title}
                    onChange={() => setMethod(item.title)}
                  />
                  <span className="checkout-method__body">
                    <span className="checkout-method__title">{item.title}</span>
                    <span className="checkout-method__meta">{item.time}</span>
                    <span className="checkout-method__cost">{item.cost}</span>
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="checkout__block">
            <h2 className="checkout__block-title">پرداخت</h2>
            <div className="notice checkout__pay-notice">
              <strong>درگاه پرداخت هنوز متصل نشده است.</strong>
              <span>
                این نسخه نمایشی هیچ پرداخت واقعی انجام نمی‌دهد و سفارشی ثبت نمی‌شود. پس
                از اتصال درگاه (زرین‌پال / ووکامرس) دکمه پرداخت فعال می‌شود.
              </span>
            </div>

            {notice && (
              <div className="form-success" role="status">
                <Icon name="check" size={17} />
                <span>
                  اطلاعات ارسال در این نسخه نمایشی ذخیره نمی‌شود. برای ثبت سفارش، تا
                  فعال‌سازی درگاه پرداخت با پشتیبانی کافه لباس تماس بگیرید.
                </span>
              </div>
            )}

            <button type="button" className="btn btn--solid btn--block" disabled>
              پرداخت و ثبت سفارش
            </button>
            <p className="form-note">
              پرداخت امن از طریق درگاه بانکی انجام می‌شود؛ کافه لباس هیچ اطلاعات
              کارت بانکی را ذخیره نمی‌کند.
            </p>
          </section>
        </div>

        <aside className="cart-summary checkout__summary">
          <h2 className="cart-summary__title">
            سفارش شما ({toPersianDigits(itemCount)} کالا)
          </h2>

          <ul className="checkout__lines">
            {lines.map((line) => {
              const product = productBySlug(line.productSlug);
              if (!product) return null;
              return (
                <li key={line.key}>
                  <SmartImage
                    src={wpImage(product.images[0].file)}
                    fallback={product.images[0].fallback}
                    alt={product.name}
                    ratio="3 / 4"
                    sizes="60px"
                    className="checkout__line-img"
                  />
                  <span className="checkout__line-info">
                    <span className="checkout__line-name">{product.name}</span>
                    <span className="checkout__line-meta">
                      {colorName(line.color)} · {sizeName(product, line.size)} ·{' '}
                      {toPersianDigits(line.quantity)} عدد
                    </span>
                  </span>
                  <span className="checkout__line-price">
                    {formatToman(priceOf(product) * line.quantity)}
                  </span>
                </li>
              );
            })}
          </ul>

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
            مبلغ ارسال بر اساس روش انتخابی در مرحله نهایی محاسبه می‌شود؛ سفارش‌های بالای{' '}
            {formatToman(commerce.freeShippingThreshold)} رایگان هستند.
          </p>
          <button type="button" className="checkout__clear" onClick={clearCart}>
            خالی کردن سبد خرید
          </button>
        </aside>
      </form>
    </div>
  );
}
