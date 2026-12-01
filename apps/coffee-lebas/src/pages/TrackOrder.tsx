import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toPersianDigits } from '../lib/format';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Icon } from '../components/ui/Icon';
import '../styles/pages.css';
import './ContentPages.css';

const stages = ['ثبت سفارش', 'آماده‌سازی', 'تحویل به پست', 'تحویل به مشتری'];

export function TrackOrder() {
  const [searched, setSearched] = useState(false);

  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'پیگیری سفارش' }]} />

      <header className="page-head">
        <span className="eyebrow">پیگیری سفارش</span>
        <h1 className="page-title">سفارش خود را پیگیری کنید</h1>
        <p className="page-lead">
          شماره سفارش و شماره موبایل ثبت‌شده را وارد کنید تا وضعیت ارسال را ببینید.
        </p>
      </header>

      <div className="two-col">
        <form
          className="track-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSearched(true);
          }}
        >
          <div className="form-grid">
            <label className="field">
              <span className="field__label">شماره سفارش</span>
              <input className="input" required placeholder="CL-۱۴۰۵-۰۰۰۱" />
            </label>
            <label className="field">
              <span className="field__label">شماره موبایل</span>
              <input className="input" required inputMode="tel" placeholder="۰۹۱۲…" />
            </label>
          </div>
          <button type="submit" className="btn btn--solid">
            پیگیری سفارش
          </button>

          {searched && (
            <div className="notice" role="status">
              <strong>سفارشی با این مشخصات پیدا نشد.</strong>
              <p>
                در این نسخه نمایشی، سفارش واقعی ثبت نمی‌شود؛ بنابراین سابقه‌ای برای
                پیگیری وجود ندارد. پس از اتصال درگاه پرداخت و ووکامرس، سفارش‌ها همین
                جا نمایش داده می‌شوند.
              </p>
            </div>
          )}
        </form>

        <aside className="track-side">
          <div className="info-card">
            <h3>مراحل سفارش</h3>
            <ol className="track-stages">
              {stages.map((stage, index) => (
                <li key={stage}>
                  <span className="track-stages__index">{toPersianDigits(index + 1)}</span>
                  <span>{stage}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="info-card">
            <h3>کد رهگیری را پیدا نمی‌کنید؟</h3>
            <p>کد رهگیری پس از تحویل مرسوله به پست، پیامک می‌شود.</p>
            <Link to="/contact" className="link-underline">
              تماس با پشتیبانی
            </Link>
          </div>
          <div className="info-card">
            <h3>تعویض سایز</h3>
            <p>
              تا ۷ روز پس از دریافت، امکان تعویض سایز وجود دارد. کافی است شماره سفارش
              را برای پشتیبانی بفرستید.
            </p>
            <Icon name="refresh" size={17} />
          </div>
        </aside>
      </div>
    </div>
  );
}
