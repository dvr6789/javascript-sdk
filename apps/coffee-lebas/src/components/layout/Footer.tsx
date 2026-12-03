import { Link } from 'react-router-dom';
import { wpImage } from '../../lib/image';
import {
  brand,
  contact,
  footerColumns,
  socials,
  trustBadges,
} from '../../data/site';
import { Icon, type IconName } from '../ui/Icon';
import { NewsletterForm } from './NewsletterForm';
import './Footer.css';

const socialIcons: Record<string, IconName> = {
  اینستاگرام: 'instagram',
  تلگرام: 'telegram',
  واتساپ: 'whatsapp',
  پینترست: 'pinterest',
};

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__top">
        <div className="site-footer__brand">
          <Link to="/" className="site-footer__wordmark">
            {brand.wordmark}
          </Link>
          <p className="site-footer__desc">{brand.description}</p>
          <div className="site-footer__newsletter">
            <span className="site-footer__label">عضویت در خبرنامه</span>
            <NewsletterForm />
          </div>
          <div className="site-footer__social">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                aria-label={social.label}
                title={`${social.label} — ${social.handle}`}
              >
                <Icon name={socialIcons[social.label] ?? 'instagram'} size={18} />
              </a>
            ))}
          </div>
        </div>

        {footerColumns.map((column) => (
          <nav
            key={column.title}
            className="site-footer__col"
            aria-label={column.title}
          >
            <h3 className="site-footer__col-title">{column.title}</h3>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="site-footer__col site-footer__contact">
          <h3 className="site-footer__col-title">تماس با ما</h3>
          <p>{contact.address}</p>
          <a href={contact.phoneHref} className="site-footer__phone">
            {contact.phone}
          </a>
          <a href={contact.mobileHref}>{contact.mobile}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <p className="site-footer__hours">{contact.hours}</p>
        </div>
      </div>

      <div className="shell site-footer__bottom">
        <div className="site-footer__badges" aria-label="نمادهای اعتماد">
          {trustBadges.map((badge) => (
            <span
              className={badge.src ? 'trust-badge trust-badge--seal' : 'trust-badge'}
              key={badge.file}
              title={badge.label}
            >
              <img
                src={badge.src ?? wpImage(badge.file)}
                alt={badge.label}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.display = 'none';
                }}
              />
              <span>{badge.label}</span>
            </span>
          ))}
        </div>
        <p className="site-footer__copy">
          © ۱۴۰۵ {brand.nameFa} — تمامی حقوق محفوظ است.
        </p>
        <p className="site-footer__note">
          <Link to="/terms">قوانین و مقررات</Link>
          <span aria-hidden="true">·</span>
          <Link to="/terms#privacy">حریم خصوصی</Link>
        </p>
      </div>
    </footer>
  );
}
