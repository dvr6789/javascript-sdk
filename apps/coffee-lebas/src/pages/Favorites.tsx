import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useStore } from '../lib/store';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Icon } from '../components/ui/Icon';
import { ProductGrid } from '../components/product/ProductCard';
import '../styles/pages.css';

export function Favorites() {
  const { favorites } = useStore();
  const items = products.filter((product) => favorites.includes(product.slug));

  return (
    <div className="shell page">
      <Breadcrumbs items={[{ label: 'علاقه‌مندی‌ها' }]} />

      <header className="page-head">
        <span className="eyebrow">لیست علاقه‌مندی</span>
        <h1 className="page-title">قطعه‌هایی که نگه داشتید</h1>
        <p className="page-lead">
          این لیست روی همین مرورگر ذخیره می‌شود تا هر زمان خواستید به آن برگردید.
        </p>
      </header>

      {items.length === 0 ? (
        <div className="empty-state">
          <Icon name="heart" size={34} />
          <h2>لیست علاقه‌مندی شما خالی است</h2>
          <p>
            روی آیکن قلب هر محصول بزنید تا اینجا ذخیره شود؛ می‌توانید بعداً راحت‌تر
            انتخاب کنید.
          </p>
          <div className="empty-state__actions">
            <Link to="/shop" className="btn btn--solid">
              مشاهده فروشگاه
            </Link>
            <Link to="/shop?sort=bestselling" className="btn">
              پرفروش‌ترین‌ها
            </Link>
          </div>
        </div>
      ) : (
        <ProductGrid products={items} />
      )}
    </div>
  );
}
