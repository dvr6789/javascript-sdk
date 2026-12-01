import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { stockPhoto, wpImage } from '../../lib/image';
import { Icon } from '../ui/Icon';
import { SmartImage } from '../ui/SmartImage';
import './Hero.css';

export function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const offset = Math.min(window.scrollY, 900);
        if (mediaRef.current) {
          mediaRef.current.style.transform = `translate3d(0, ${offset * 0.14}px, 0)`;
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero" aria-label="کالکشن جدید کافه لباس">
      <div className="hero__media" ref={mediaRef}>
        <SmartImage
          src={wpImage('hero-main.jpg')}
          fallback={stockPhoto('photo-1490481651871-ab68de25d43d', 1800)}
          alt="مدل‌های کافه لباس با کالکشن جدید پاییز و زمستان"
          className="hero__image"
          sizes="100vw"
          eager
        />
      </div>
      <div className="hero__scrim" aria-hidden="true" />

      <div className="hero__content shell">
        <span className="hero__eyebrow latin">Autumn — Winter 2026</span>
        <h1 className="hero__title">استایل جدیدت را کشف کن</h1>
        <p className="hero__lead">
          جدیدترین ترندهای دنیای مد، انتخابی برای زیبایی و اعتمادبه‌نفس تو
        </p>
        <div className="hero__actions">
          <Link to="/shop" className="btn btn--light">
            مشاهده کالکشن
          </Link>
          <Link to="/about" className="hero__link">
            داستان کافه لباس
            <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>

      <span className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-line" />
        اسکرول کنید
      </span>
    </section>
  );
}
