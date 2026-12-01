import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { SizeTable } from '../components/product/SizeGuide';
import { Icon } from '../components/ui/Icon';
import '../styles/pages.css';
import './ContentPages.css';

const tips = [
  {
    title: 'دور سینه',
    text: 'متر را از برجسته‌ترین نقطه سینه، موازی با زمین دور بدن اندازه بگیرید.',
  },
  {
    title: 'دور کمر',
    text: 'باریک‌ترین نقطه کمر را بدون فشار دادن متر اندازه بگیرید.',
  },
  {
    title: 'دور باسن',
    text: 'پهن‌ترین نقطه باسن را با متر صاف و موازی زمین اندازه بگیرید.',
  },
  {
    title: 'قد آستین',
    text: 'از نقطه شانه تا انتهای مچ دست، در حالتی که دست آویزان است.',
  },
];

export function SizeGuidePage() {
  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'راهنمای سایزبندی' }]} />

      <header className="page-head">
        <span className="eyebrow">راهنمای سایزبندی</span>
        <h1 className="page-title">سایز درست، اولین قدم برای استایل درست</h1>
        <p className="page-lead">
          اندازه‌ها روی بدن گرفته شده‌اند. اگر بین دو سایز هستید، سایز بزرگ‌تر را
          انتخاب کنید؛ تعویض سایز تا ۷ روز رایگان است.
        </p>
      </header>

      <div className="size-guide-page">
        <div className="size-guide-page__table">
          <h2 className="section-title">جدول سایز بانوان</h2>
          <SizeTable />
        </div>

        <aside className="size-guide-page__tips">
          {tips.map((tip) => (
            <div className="info-card" key={tip.title}>
              <h3>{tip.title}</h3>
              <p>{tip.text}</p>
            </div>
          ))}
        </aside>
      </div>

      <div className="band" style={{ marginTop: '3rem' }}>
        <div className="shell size-guide-page__help">
          <div>
            <h2 className="section-title">مطمئن نیستید؟</h2>
            <p className="page-lead">
              قد، وزن و سایز معمول خود را برای ما بفرستید؛ تیم استایل کافه لباس سایز
              پیشنهادی را اعلام می‌کند.
            </p>
          </div>
          <Link to="/contact" className="btn btn--solid">
            <Icon name="ruler" size={16} />
            مشاوره سایز
          </Link>
        </div>
      </div>
    </div>
  );
}
