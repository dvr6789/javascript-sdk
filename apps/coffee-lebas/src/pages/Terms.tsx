import { Link } from 'react-router-dom';
import { commerce } from '../data/site';
import { toPersianDigits } from '../lib/format';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import '../styles/pages.css';

export function Terms() {
  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'قوانین و مقررات' }]} />

      <header className="page-head">
        <span className="eyebrow">قوانین و مقررات</span>
        <h1 className="page-title">شرایط خرید از کافه لباس</h1>
        <p className="page-lead">
          این صفحه شرایط ثبت سفارش، ارسال، بازگشت کالا و حریم خصوصی را توضیح می‌دهد.
          با ثبت سفارش، این شرایط را می‌پذیرید.
        </p>
      </header>

      <div className="two-col">
        <div className="prose">
          <h2>۱. ثبت سفارش</h2>
          <p>
            ثبت سفارش از طریق سایت انجام می‌شود و پس از تأیید پرداخت، سفارش وارد مرحله
            آماده‌سازی می‌شود. در صورت ناموجود بودن کالا، مبلغ به‌صورت کامل بازگردانده
            می‌شود.
          </p>

          <h2>۲. قیمت‌ها</h2>
          <p>
            تمام قیمت‌ها به تومان و شامل مالیات بر ارزش افزوده است. هزینه ارسال جداگانه
            محاسبه می‌شود؛ سفارش‌های بالای {toPersianDigits(commerce.freeShippingThreshold)}{' '}
            تومان از ارسال رایگان برخوردارند.
          </p>

          <h2>۳. ارسال</h2>
          <p>
            ارسال در تهران ۱ تا ۲ روز کاری و در شهرستان‌ها ۲ تا ۴ روز کاری زمان
            می‌برد. زمان آماده‌سازی سفارش‌ها حداکثر ۲۴ ساعت کاری است.
          </p>

          <h2>۴. بازگشت و تعویض</h2>
          <p>
            تا {toPersianDigits(commerce.returnWindowDays)} روز پس از دریافت کالا، در
            صورت استفاده‌نشدن و سالم بودن برچسب، امکان تعویض سایز یا بازگشت وجه وجود
            دارد. هزینه ارسال مرجوعی در صورت مغایرت کالا با سفارش، بر عهده فروشگاه است.
          </p>

          <h2 id="privacy">۵. حریم خصوصی</h2>
          <p>
            اطلاعات شما فقط برای پردازش سفارش و اطلاع‌رسانی استفاده می‌شود و در اختیار
            شخص ثالث قرار نمی‌گیرد. شماره تماس و آدرس، تنها در اختیار شرکت حمل برای
            تحویل سفارش قرار می‌گیرد.
          </p>

          <h2 id="faq">۶. سوالات متداول</h2>
          <ul>
            <li>آیا امکان تغییر سایز پس از ثبت سفارش وجود دارد؟ بله، تا پیش از ارسال با پشتیبانی تماس بگیرید.</li>
            <li>رنگ محصولات با تصویر یکسان است؟ تفاوت جزئی رنگ به دلیل نور عکاسی ممکن است.</li>
            <li>آیا ارسال به خارج از ایران انجام می‌شود؟ در حال حاضر فقط داخل ایران.</li>
            <li>روش‌های پرداخت چیست؟ پرداخت آنلاین از طریق درگاه بانکی.</li>
          </ul>

          <h2>۷. مالکیت معنوی</h2>
          <p>
            تمام تصاویر، متن‌ها و طرح‌های این سایت متعلق به کافه لباس است و استفاده
            تجاری از آن‌ها بدون اجازه کتبی مجاز نیست.
          </p>
        </div>

        <aside className="terms-side">
          <div className="info-card">
            <h3>خلاصه شرایط</h3>
            <ul>
              <li>{toPersianDigits(commerce.returnWindowDays)} روز مهلت بازگشت</li>
              <li>ارسال رایگان بالای {toPersianDigits(commerce.freeShippingThreshold)} تومان</li>
              <li>پرداخت امن بانکی</li>
              <li>بسته‌بندی هدیه</li>
            </ul>
          </div>
          <div className="info-card">
            <h3>پرسشی دارید؟</h3>
            <p>تیم پشتیبانی در ساعات کاری پاسخگوی شماست.</p>
            <Link to="/contact" className="link-underline">
              تماس با ما
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
