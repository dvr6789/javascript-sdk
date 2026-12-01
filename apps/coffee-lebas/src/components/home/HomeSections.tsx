import { Link } from 'react-router-dom';
import { stockPhoto, wpImage } from '../../lib/image';
import { brand } from '../../data/site';
import { Icon } from '../ui/Icon';
import { NewsletterForm } from '../layout/NewsletterForm';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';
import { SmartImage } from '../ui/SmartImage';
import './HomeSections.css';

/* --------------------------------------------------------------------------
   New collection — editorial split
   -------------------------------------------------------------------------- */

export function NewCollection() {
  return (
    <section className="section section--white">
      <div className="shell split">
        <Reveal className="split__media">
          <SmartImage
            src={wpImage('collection-new.jpg')}
            fallback={stockPhoto('photo-1487412720507-e7ab37603c6f', 1200)}
            alt="کالکشن جدید کافه لباس روی مدل"
            ratio="4 / 5"
            sizes="(max-width: 900px) 100vw, 55vw"
          />
          <span className="split__caption latin">Coffee Lebas — New Collection</span>
        </Reveal>

        <Reveal className="split__panel" delay={120}>
          <span className="eyebrow">کالکشن جدید</span>
          <h2 className="split__title">سادگی، در کامل‌ترین شکلش</h2>
          <p className="split__text">
            کالکشن جدید کافه لباس با تمرکز بر پارچه‌های طبیعی و برش‌های مینیمال طراحی
            شده است؛ قطعه‌هایی که در کنار هم، یک استایل آرام و ماندگار می‌سازند. هر
            لباس در تعداد محدود تولید می‌شود تا کیفیت دوخت، همان‌طور که باید بماند.
          </p>
          <ul className="split__list">
            <li>پارچه‌های طبیعی با دوخت تمیز</li>
            <li>برش‌های مینیمال و قابل ست‌شدن</li>
            <li>تولید محدود در هر فصل</li>
          </ul>
          <Link to="/shop?sort=newest" className="btn">
            مشاهده کالکشن
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Sale banner
   -------------------------------------------------------------------------- */

export function SaleBanner() {
  return (
    <section className="sale-banner" aria-label="تخفیف ویژه">
      <SmartImage
        src={wpImage('banner-sale.jpg')}
        fallback={stockPhoto('photo-1469334031218-e382a71b716b', 1800)}
        alt="تخفیف ویژه کافه لباس"
        className="sale-banner__image"
        sizes="100vw"
      />
      <div className="sale-banner__scrim" aria-hidden="true" />
      <div className="sale-banner__content shell">
        <span className="sale-banner__eyebrow latin">Limited Offer</span>
        <h2 className="sale-banner__title">
          تا <span>۳۵٪</span> تخفیف روی کالکشن پاییز
        </h2>
        <p className="sale-banner__text">
          فرصت محدود؛ روی منتخبی از مانتو، شومیز و بافت‌های فصل.
        </p>
        <Link to="/shop?sale=1" className="btn btn--rose">
          مشاهده تخفیف‌ها
        </Link>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   About the brand
   -------------------------------------------------------------------------- */

const stats = [
  { value: '۸', label: 'سال تجربه در پوشاک زنانه' },
  { value: '۱۲٬۰۰۰+', label: 'مشتری همراه کافه لباس' },
  { value: '۴۰+', label: 'قطعه در هر فصل' },
];

export function AboutBrand() {
  return (
    <section className="section about-brand">
      <div className="shell split split--reverse">
        <Reveal className="split__panel">
          <span className="eyebrow">درباره کافه لباس</span>
          <h2 className="split__title">لباسی که شبیه خودت باشد</h2>
          <p className="split__text">
            کافه لباس از یک باور ساده شروع شد: لباس خوب، لباسی است که در آن احساس
            خودت را داشته باشی. ما هر قطعه را با پارچه‌ای انتخاب می‌کنیم که سال‌ها
            بماند و برشی که برای بدن واقعی طراحی شده باشد — نه فقط برای عکس.
          </p>
          <div className="about-brand__stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <span className="about-brand__value">{stat.value}</span>
                <span className="about-brand__label">{stat.label}</span>
              </div>
            ))}
          </div>
          <Link to="/about" className="btn">
            داستان ما را بخوانید
          </Link>
        </Reveal>

        <Reveal className="split__media" delay={120}>
          <SmartImage
            src={wpImage('about-coffee-lebas.jpg')}
            fallback={stockPhoto('photo-1441984904996-e0b6ba687e04', 1200)}
            alt="فضای فروشگاه کافه لباس"
            ratio="4 / 5"
            sizes="(max-width: 900px) 100vw, 55vw"
          />
          <span className="split__caption latin">{brand.since} — Tehran</span>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Newsletter
   -------------------------------------------------------------------------- */

export function NewsletterSection() {
  return (
    <section className="newsletter-section">
      <div className="shell newsletter-section__inner">
        <SectionHeading
          align="center"
          eyebrow="خبرنامه کافه لباس"
          title="اولین نفر از کالکشن‌های تازه باخبر شو"
          lead="هر دو هفته یک ایمیل کوتاه: قطعه‌های تازه، راهنمای استایل و تخفیف‌های ویژه اعضا."
        />
        <NewsletterForm variant="section" />
        <p className="newsletter-section__note">
          با عضویت، <span className="link-underline">قوانین و مقررات</span> کافه لباس را
          می‌پذیرید. هر زمان می‌توانید لغو عضویت کنید.
        </p>
        <Icon name="heart" size={18} className="newsletter-section__mark" />
      </div>
    </section>
  );
}
