import { useEffect } from 'react';
import { useScrollLock } from '../../lib/useReveal';
import { Icon } from '../ui/Icon';
import './SizeGuide.css';

const rows = [
  { size: 'XS', chest: 82, waist: 64, hip: 90, sleeve: 58 },
  { size: 'S', chest: 86, waist: 68, hip: 94, sleeve: 59 },
  { size: 'M', chest: 90, waist: 72, hip: 98, sleeve: 60 },
  { size: 'L', chest: 94, waist: 76, hip: 102, sleeve: 61 },
  { size: 'XL', chest: 98, waist: 80, hip: 106, sleeve: 62 },
  { size: 'XXL', chest: 102, waist: 84, hip: 110, sleeve: 63 },
];

export function SizeTable() {
  return (
    <div className="size-table-wrap">
      <table className="size-table">
        <thead>
          <tr>
            <th scope="col">سایز</th>
            <th scope="col">دور سینه (cm)</th>
            <th scope="col">دور کمر (cm)</th>
            <th scope="col">دور باسن (cm)</th>
            <th scope="col">قد آستین (cm)</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.size}>
              <th scope="row">{row.size}</th>
              <td>{row.chest}</td>
              <td>{row.waist}</td>
              <td>{row.hip}</td>
              <td>{row.sleeve}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="size-table__note">
        اندازه‌ها به سانتی‌متر و روی بدن اندازه‌گیری شده‌اند. اگر بین دو سایز هستید،
        سایز بزرگ‌تر را انتخاب کنید. مانتو و پالتو با فرم آزاد حدود ۴ سانتی‌متر
        گشادتر دوخته می‌شوند.
      </p>
    </div>
  );
}

type SizeGuidePanelProps = {
  open: boolean;
  onClose: () => void;
};

export function SizeGuidePanel({ open, onClose }: SizeGuidePanelProps) {
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <div
      className={`size-guide${open ? ' is-open' : ''}`}
      aria-hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-label="راهنمای سایزبندی"
    >
      <button
        type="button"
        className="size-guide__scrim"
        aria-label="بستن راهنمای سایز"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <aside className="size-guide__panel">
        <header className="size-guide__head">
          <div>
            <span className="eyebrow">راهنمای سایزبندی</span>
            <h2>سایز مناسب خودت را پیدا کن</h2>
          </div>
          <button type="button" aria-label="بستن" onClick={onClose}>
            <Icon name="close" size={20} />
          </button>
        </header>
        <div className="size-guide__body">
          <SizeTable />
          <div className="size-guide__tips">
            <h3>چطور اندازه بگیریم؟</h3>
            <ul>
              <li>دور سینه: متر را از برجسته‌ترین نقطه سینه دور بدن اندازه بگیرید.</li>
              <li>دور کمر: باریک‌ترین نقطه کمر، بدون فشار دادن متر.</li>
              <li>دور باسن: پهن‌ترین نقطه باسن با متر صاف.</li>
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
}
