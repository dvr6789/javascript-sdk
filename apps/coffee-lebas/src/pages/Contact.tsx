import { useState } from 'react';
import { contact, socials } from '../data/site';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Icon } from '../components/ui/Icon';
import '../styles/pages.css';
import './ContentPages.css';

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'تماس با ما' }]} />

      <header className="page-head">
        <span className="eyebrow">تماس با ما</span>
        <h1 className="page-title">در کنار شما هستیم</h1>
        <p className="page-lead">
          برای مشاوره استایل، پیگیری سفارش یا هر پرسشی درباره پارچه و سایز، با ما در
          تماس باشید.
        </p>
      </header>

      <div className="two-col">
        <form
          className="contact-form"
          onSubmit={(event) => {
            event.preventDefault();
            setSent(true);
          }}
        >
          <div className="form-grid">
            <label className="field">
              <span className="field__label">نام و نام خانوادگی</span>
              <input className="input" required autoComplete="name" />
            </label>
            <label className="field">
              <span className="field__label">شماره تماس</span>
              <input className="input" required inputMode="tel" autoComplete="tel" />
            </label>
            <label className="field field--full">
              <span className="field__label">ایمیل</span>
              <input className="input" type="email" required autoComplete="email" />
            </label>
            <label className="field field--full">
              <span className="field__label">موضوع</span>
              <select className="select" defaultValue="سفارش">
                <option value="سفارش">پیگیری سفارش</option>
                <option value="سایز">مشاوره سایز</option>
                <option value="مرجوعی">مرجوعی و تعویض</option>
                <option value="همکاری">همکاری با کافه لباس</option>
              </select>
            </label>
            <label className="field field--full">
              <span className="field__label">پیام شما</span>
              <textarea className="textarea" required />
            </label>
          </div>

          <button type="submit" className="btn btn--solid">
            ارسال پیام
          </button>

          {sent && (
            <div className="form-success" role="status">
              <Icon name="check" size={17} />
              <span>
                پیام شما آماده ارسال است. این فرم نمایشی است و پس از اتصال سایت به
                ایمیل فروشگاه، پیام‌ها مستقیم به تیم پشتیبانی می‌رسد.
              </span>
            </div>
          )}

          <p className="form-note">
            پاسخ‌گویی در ساعات کاری، حداکثر تا ۲۴ ساعت انجام می‌شود.
          </p>
        </form>

        <aside className="contact-side">
          <div className="info-card">
            <h3>فروشگاه</h3>
            <p>{contact.address}</p>
            <p className="info-card__value">{contact.phone}</p>
            <p>{contact.hours}</p>
          </div>

          <div className="info-card">
            <h3>ارتباط مستقیم</h3>
            <a href={`mailto:${contact.email}`} className="link-underline">
              {contact.email}
            </a>
            <a href={contact.mobileHref} className="link-underline">
              {contact.mobile}
            </a>
          </div>

          <div className="info-card">
            <h3>شبکه‌های اجتماعی</h3>
            <ul className="contact-social">
              {socials.map((social) => (
                <li key={social.label}>
                  <a href={social.href} target="_blank" rel="noreferrer">
                    <Icon
                      name={
                        social.label === 'اینستاگرام'
                          ? 'instagram'
                          : social.label === 'تلگرام'
                            ? 'telegram'
                            : social.label === 'واتساپ'
                              ? 'whatsapp'
                              : 'pinterest'
                      }
                      size={17}
                    />
                    <span>{social.label}</span>
                    <span className="contact-social__handle">{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
