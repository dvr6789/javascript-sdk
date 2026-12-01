import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { brand, mainNav } from '../../data/site';
import { toPersianDigits } from '../../lib/format';
import { useStore } from '../../lib/store';
import { Icon } from '../ui/Icon';
import { MobileMenu } from './MobileMenu';
import { SearchOverlay } from './SearchOverlay';
import './Header.css';

export function Header() {
  const { itemCount, favorites, openCart } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (to: string) => {
    const [path, search] = to.split('?');
    if (search) return location.pathname === path && location.search.includes(search);
    return location.pathname === path && !location.search;
  };

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="site-header__inner shell">
          <Link to="/" className="brand" aria-label={`${brand.nameFa} — صفحه اصلی`}>
            <span className="brand__word">{brand.wordmark}</span>
            <span className="brand__fa">{brand.nameFa}</span>
          </Link>

          <nav className="main-nav" aria-label="منوی اصلی">
            {mainNav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`main-nav__link${isActive(item.to) ? ' is-active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              aria-label="جستجوی محصولات"
              onClick={() => setSearchOpen(true)}
            >
              <Icon name="search" />
            </button>
            <Link to="/account" className="icon-btn" aria-label="حساب کاربری">
              <Icon name="user" />
            </Link>
            <Link to="/favorites" className="icon-btn" aria-label="علاقه‌مندی‌ها">
              <Icon name="heart" />
              {favorites.length > 0 && (
                <span className="icon-btn__count">{toPersianDigits(favorites.length)}</span>
              )}
            </Link>
            <button
              type="button"
              className="icon-btn"
              aria-label="سبد خرید"
              onClick={openCart}
            >
              <Icon name="bag" />
              {itemCount > 0 && (
                <span className="icon-btn__count">{toPersianDigits(itemCount)}</span>
              )}
            </button>
            <button
              type="button"
              className="icon-btn icon-btn--menu"
              aria-label="باز کردن منو"
              onClick={() => setMenuOpen(true)}
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
