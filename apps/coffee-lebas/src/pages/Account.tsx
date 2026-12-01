import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../lib/store';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Icon } from '../components/ui/Icon';
import '../styles/pages.css';
import './ContentPages.css';

export function Account() {
  const { favorites } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'حساب کاربری' }]} />

      <header className="page-head">
        <span className="eyebrow">حساب کاربری</span>
        <h1 className="page-title">به کافه لباس خوش آمدید</h1>
        <p className="page-lead">
          با حساب کاربری، سفارش‌ها و آدرس‌های خود را در یک جا نگه می‌دارید.
        </p>
      </header>

      <div className="two-col">
        <div className="account-card">
          <div className="account-tabs" role="tablist" aria-label="ورود یا ثبت‌نام">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'login'}
              className={mode === 'login' ? 'is-active' : ''}
              onClick={() => setMode('login')}
            >
              ورود
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              className={mode === 'register' ? 'is-active' : ''}
              onClick={() => setMode('register')}
            >
              ثبت‌نام
            </button>
          </div>

          <form
            className="account-form"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            {mode === 'register' && (
              <label className="field">
                <span className="field__label">نام و نام خانوادگی</span>
                <input className="input" required autoComplete="name" />
              </label>
            )}
            <label className="field">
              <span className="field__label">شماره موبایل یا ایمیل</span>
              <input className="input" required autoComplete="username" />
            </label>
            <label className="field">
              <span className="field__label">رمز عبور</span>
              <input className="input" type="password" required autoComplete="current-password" />
            </label>

            <button type="submit" className="btn btn--solid btn--block">
              {mode === 'login' ? 'ورود به حساب' : 'ساخت حساب'}
            </button>

            {submitted && (
              <div className="form-success" role="status">
                <Icon name="check" size={17} />
                <span>
                  ورود کاربران پس از اتصال به وردپرس فعال می‌شود. در این نسخه نمایشی
                  اطلاعات حساب ذخیره نمی‌شود.
                </span>
              </div>
            )}

            <p className="form-note">
              با ادامه، <Link to="/terms" className="link-underline">قوانین و مقررات</Link>{' '}
              کافه لباس را می‌پذیرید.
            </p>
          </form>
        </div>

        <aside className="account-side">
          <div className="info-card">
            <h3>سفارش‌های من</h3>
            <p>هنوز سفارشی ثبت نشده است. پس از اولین خرید، وضعیت ارسال اینجا نمایش داده می‌شود.</p>
            <Link to="/track-order" className="link-underline">
              پیگیری سفارش
            </Link>
          </div>

          <div className="info-card">
            <h3>علاقه‌مندی‌ها</h3>
            <p className="info-card__value">{favorites.length} قطعه ذخیره شده</p>
            <Link to="/favorites" className="link-underline">
              مشاهده لیست
            </Link>
          </div>

          <div className="info-card">
            <h3>پشتیبانی</h3>
            <p>شنبه تا پنجشنبه، ۱۰:۰۰ تا ۱۹:۰۰ پاسخگوی شما هستیم.</p>
            <Link to="/contact" className="link-underline">
              تماس با ما
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
