import { Link } from 'react-router-dom';
import { Icon } from '../components/ui/Icon';
import '../styles/pages.css';

export function NotFound() {
  return (
    <div className="shell page">
      <div className="empty-state" style={{ marginTop: '3rem' }}>
        <span className="latin" style={{ letterSpacing: '0.3em', color: 'var(--taupe)' }}>
          404
        </span>
        <h2>این صفحه در کافه لباس پیدا نشد</h2>
        <p>
          ممکن است آدرس تغییر کرده باشد یا محصول از کالکشن خارج شده باشد. از فروشگاه
          شروع کنید.
        </p>
        <div className="empty-state__actions">
          <Link to="/shop" className="btn btn--solid">
            رفتن به فروشگاه
          </Link>
          <Link to="/" className="btn">
            صفحه اصلی
          </Link>
        </div>
        <Icon name="heart" size={16} />
      </div>
    </div>
  );
}
