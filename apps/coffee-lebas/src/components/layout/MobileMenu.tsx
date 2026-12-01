import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { brand, contact, mainNav, socials } from '../../data/site';
import { useScrollLock } from '../../lib/useReveal';
import { Icon } from '../ui/Icon';
import './MobileMenu.css';

const secondaryLinks = [
  { label: 'حساب کاربری', to: '/account' },
  { label: 'علاقه‌مندی‌ها', to: '/favorites' },
  { label: 'راهنمای سایزبندی', to: '/size-guide' },
  { label: 'پیگیری سفارش', to: '/track-order' },
];

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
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
      className={`mobile-menu${open ? ' is-open' : ''}`}
      aria-hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-label="منوی موبایل"
    >
      <button
        type="button"
        className="mobile-menu__scrim"
        aria-label="بستن منو"
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <div className="mobile-menu__panel">
        <div className="mobile-menu__head">
          <span className="brand__word">{brand.wordmark}</span>
          <button
            type="button"
            className="mobile-menu__close"
            aria-label="بستن منو"
            onClick={onClose}
          >
            <Icon name="close" size={22} />
          </button>
        </div>

        <nav className="mobile-menu__nav" aria-label="منوی اصلی موبایل">
          {mainNav.map((item, index) => (
            <Link
              key={item.to}
              to={item.to}
              className="mobile-menu__link"
              style={{ ['--i' as string]: index }}
              onClick={onClose}
            >
              <span>{item.label}</span>
              <Icon name="arrow" size={16} />
            </Link>
          ))}
        </nav>

        <div className="mobile-menu__secondary">
          {secondaryLinks.map((item) => (
            <Link key={item.to} to={item.to} onClick={onClose}>
              {item.label}
            </Link>
          ))}
        </div>

        <div className="mobile-menu__foot">
          <a href={contact.phoneHref} className="mobile-menu__phone">
            {contact.phone}
          </a>
          <p>{contact.hours}</p>
          <div className="mobile-menu__social">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
              >
                <Icon
                  name={
                    social.label === 'اینستاگرام'
                      ? 'instagram'
                      : social.label === 'تلگرام'
                        ? 'telegram'
                        : social.label === 'واتساپ'
                          ? 'whatsapp'
                          : 'pinterest'
                  }
                  size={18}
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
