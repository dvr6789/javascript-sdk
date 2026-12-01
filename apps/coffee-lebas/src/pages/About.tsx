import { Link } from 'react-router-dom';
import { brand } from '../data/site';
import { stockPhoto, wpImage } from '../lib/image';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Reveal } from '../components/ui/Reveal';
import { SmartImage } from '../components/ui/SmartImage';
import '../styles/pages.css';
import './ContentPages.css';

const values = [
  {
    title: 'پارچه، اول از همه',
    text: 'هر قطعه از پارچه‌ای انتخاب می‌شود که هم دوام داشته باشد و هم روی پوست راحت باشد؛ لینن، پنبه و پشم مرینو در اولویت ما هستند.',
  },
  {
    title: 'برش برای بدن واقعی',
    text: 'الگوها روی بدن واقعی تنظیم می‌شوند، نه فقط روی مانکن. سایزبندی هر محصول پیش از تولید بررسی می‌شود.',
  },
  {
    title: 'تولید محدود',
    text: 'در هر فصل تعداد محدودی از هر قطعه تولید می‌شود تا کیفیت دوخت حفظ شود و کالکشن تکراری نشود.',
  },
  {
    title: 'استایل، نه ترند',
    text: 'هدف ما قطعه‌هایی است که سال آینده هم بپوشید؛ طراحی آرام و بدون تاریخ انقضا.',
  },
];

export function About() {
  return (
    <div className="page">
      <div className="shell">
        <Breadcrumbs items={[{ label: 'درباره ما' }]} />
        <header className="page-head">
          <span className="eyebrow">درباره {brand.nameFa}</span>
          <h1 className="page-title">
            کافه لباس؛ جایی که استایل، امضای توست
          </h1>
          <p className="page-lead">
            از {brand.since} با یک باور ساده شروع کردیم: لباس خوب، لباسی است که در آن
            احساس خودت را داشته باشی. امروز کافه لباس کالکشنی منتخب از پوشاک زنانه با
            پارچه‌های باکیفیت و برش‌های مینیمال است.
          </p>
        </header>

        <div className="about-hero">
          <Reveal>
            <SmartImage
              src={wpImage('about-coffee-lebas.jpg')}
              fallback={stockPhoto('photo-1441984904996-e0b6ba687e04', 1400)}
              alt="فضای فروشگاه کافه لباس"
              ratio="16 / 10"
              sizes="100vw"
            />
          </Reveal>
        </div>

        <div className="two-col" style={{ paddingTop: '2.6rem' }}>
          <div className="prose">
            <h2>داستان ما</h2>
            <p>
              کافه لباس از یک کارگاه کوچک دوخت شروع شد؛ جایی که دو نفر تصمیم گرفتند
              لباس‌هایی بسازند که هم کیفیت داشته باشند و هم قیمت‌شان منصفانه باشد. آن
              روزها همه‌چیز روی تعداد محدود و مشتری‌های ثابت می‌چرخید. امروز هم همان
              اصل را نگه داشته‌ایم: قطعه‌های محدود، دوخت تمیز و رابطه‌ای صمیمی با
              مشتری.
            </p>
            <p>
              ما معتقدیم خرید لباس نباید یک تصمیم شتاب‌زده باشد. برای همین در صفحه هر
              محصول، مشخصات پارچه، شرایط نگهداری و راهنمای سایز را کامل می‌نویسیم تا
              انتخاب شما دقیق‌تر باشد.
            </p>
            <h2>چه چیزی ما را متفاوت می‌کند</h2>
            <ul>
              <li>انتخاب پارچه پیش از طراحی؛ نه برعکس.</li>
              <li>تست پوشیدن هر نمونه روی چند اندام متفاوت.</li>
              <li>بسته‌بندی هدیه و امکان تعویض سایز تا ۷ روز.</li>
            </ul>
          </div>

          <aside className="about-side">
            {values.map((value) => (
              <div className="info-card" key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </aside>
        </div>

        <div className="about-cta">
          <div>
            <h2 className="section-title">کالکشن این فصل را ببینید</h2>
            <p className="page-lead">
              قطعه‌های تازه با پارچه‌های پاییزی و برش‌های مینیمال آماده‌اند.
            </p>
          </div>
          <div className="about-cta__actions">
            <Link to="/shop" className="btn btn--solid">
              مشاهده فروشگاه
            </Link>
            <Link to="/contact" className="btn">
              تماس با ما
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
