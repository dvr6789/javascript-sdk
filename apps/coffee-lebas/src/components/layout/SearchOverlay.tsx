import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { products } from '../../data/products';
import { wpImage } from '../../lib/image';
import { formatToman } from '../../lib/format';
import { priceOf } from '../../lib/catalog';
import { useScrollLock } from '../../lib/useReveal';
import { Icon } from '../ui/Icon';
import { SmartImage } from '../ui/SmartImage';
import './SearchOverlay.css';

const suggestions = ['مانتو', 'شومیز', 'بافت', 'مجلسی', 'ست', 'پالتو'];

type SearchOverlayProps = {
  open: boolean;
  onClose: () => void;
};

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const term = query.trim();
  const results = term
    ? products
        .filter(
          (product) =>
            product.name.includes(term) ||
            product.tags.some((tag) => tag.includes(term)) ||
            product.shortDescription.includes(term),
        )
        .slice(0, 4)
    : [];

  const submit = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    onClose();
  };

  return (
    <div
      className={`search-overlay${open ? ' is-open' : ''}`}
      aria-hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-label="جستجوی محصولات"
    >
      <button
        type="button"
        className="search-overlay__scrim"
        aria-label="بستن جستجو"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <div className="search-overlay__panel">
        <form
          className="search-overlay__form shell"
          onSubmit={(event) => {
            event.preventDefault();
            submit(query);
          }}
        >
          <Icon name="search" size={22} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="نام محصول را جستجو کنید…"
            aria-label="جستجوی محصول"
          />
          <button type="button" className="search-overlay__close" aria-label="بستن" onClick={onClose}>
            <Icon name="close" size={20} />
          </button>
        </form>

        <div className="search-overlay__body shell">
          {term && results.length === 0 && (
            <p className="search-overlay__empty">
              نتیجه‌ای برای «{term}» پیدا نشد. عبارت دیگری را امتحان کنید.
            </p>
          )}

          {results.length > 0 && (
            <ul className="search-results">
              {results.map((product) => (
                <li key={product.slug}>
                  <Link to={`/product/${product.slug}`} onClick={onClose}>
                    <SmartImage
                      src={wpImage(product.images[0].file)}
                      fallback={product.images[0].fallback}
                      alt={product.images[0].alt}
                      ratio="3 / 4"
                      className="search-results__thumb"
                      sizes="64px"
                    />
                    <span className="search-results__text">
                      <span className="search-results__name">{product.name}</span>
                      <span className="search-results__price">{formatToman(priceOf(product))}</span>
                    </span>
                    <Icon name="arrow" size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {!term && (
            <div className="search-overlay__suggest">
              <span className="eyebrow">پیشنهاد ما</span>
              <div className="search-overlay__chips">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className="chip"
                    onClick={() => submit(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {term && results.length > 0 && (
            <button
              type="button"
              className="search-overlay__all"
              onClick={() => submit(term)}
            >
              دیدن همه نتایج «{term}»
              <Icon name="arrow" size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
