import { Link } from 'react-router-dom';
import { commerce, shippingMethods } from '../data/site';
import { toPersianDigits } from '../lib/format';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Icon } from '../components/ui/Icon';
import '../styles/pages.css';
import './ContentPages.css';

const steps = [
  { title: 'ثبت سفارش', text: 'انتخاب محصول، رنگ و سایز و تکمیل اطلاعات ارسال.' },
  { title: 'آماده‌سازی', text: 'بسته‌بندی هدیه و بررسی کیفیت، حداکثر ۲۴ ساعت کاری.' },
  { title: 'ارسال', text: 'تحویل به پست پیشتاز یا پیک تهران، همراه کد رهگیری.' },
  { title: 'تحویل', text: 'دریافت سفارش و امکان تعویض سایز تا ۷ روز.' },
];

export function Shipping() {
  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'روش‌های ارسال' }]} />

      <header className="page-head">
        <span className="eyebrow">روش‌های ارسال</span>
        <h1 className="page-title">سفارش شما، با بسته‌بندی هدیه</h1>
        <p className="page-lead">
          همه سفارش‌ها در بسته‌بندی پارچه‌ای و کارت تشکر ارسال می‌شوند. سفارش‌های بالای{' '}
          {toPersianDigits(commerce.freeShippingThreshold)} تومان از ارسال رایگان
          برخوردارند.
        </p>
      </header>

      <div className="cards-grid">
        {shippingMethods.map((method) => (
          <div className="info-card" key={method.title}>
            <Icon name="truck" size={20} />
            <h3>{method.title}</h3>
            <p className="info-card__value">{method.time}</p>
            <p>{method.cost}</p>
          </div>
        ))}
      </div>

      <div className="steps">
        {steps.map((step, index) => (
          <div className="step" key={step.title}>
            <span className="step__index">{toPersianDigits(index + 1)}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>

      <div className="two-col" style={{ marginTop: '3rem' }}>
        <div className="prose">
          <h2>بازگشت و تعویض</h2>
          <p>
            تا {toPersianDigits(commerce.returnWindowDays)} روز پس از دریافت، در صورت
            استفاده‌نشدن و سالم بودن برچسب، می‌توانید سایز را تعویض کنید یا کالا را
            بازگردانید. برای شروع، شماره سفارش را از طریق صفحه{' '}
            <Link to="/contact">تماس با ما</Link> ارسال کنید.
          </p>
          <ul>
            <li>هزینه ارسال مرجوعی در صورت مغایرت کالا با فروشگاه است.</li>
            <li>بازگشت وجه حداکثر تا ۷۲ ساعت کاری پس از تأیید انجام می‌شود.</li>
            <li>کالاهای تخفیف‌دار نیز مشمول شرایط بازگشت هستند.</li>
          </ul>
        </div>

        <aside>
          <div className="info-card">
            <h3>پیگیری سفارش</h3>
            <p>با کد رهگیری ارسال‌شده در پیامک، وضعیت مرسوله را ببینید.</p>
            <Link to="/track-order" className="link-underline">
              پیگیری سفارش
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
