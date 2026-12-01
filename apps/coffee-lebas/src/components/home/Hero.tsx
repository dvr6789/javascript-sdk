import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { stockPhoto, wpImage } from '../../lib/image';
import { Icon } from '../ui/Icon';
import { SmartImage } from '../ui/SmartImage';
import './Hero.css';

/**
 * Scroll-scrubbed hero film.
 *
 * The clip is never played: no `autoplay`, no `loop`, and `play()` is never
 * called. The scroll position alone drives `video.currentTime`, so the scene
 * moves exactly while the page moves — forwards, backwards, and it freezes on
 * the frame the user stops at.
 *
 * How the seeking stays smooth:
 *  - the scroll listener only stores a target progress (passive, no DOM work);
 *  - one requestAnimationFrame loop eases the rendered progress toward that
 *    target (frame-rate independent exponential smoothing, ~85ms time constant,
 *    short enough that the film still feels bolted to the wheel);
 *  - only ONE seek is ever in flight: the loop records the time it wants and the
 *    next seek is issued from the `seeked` handler, so the media element is
 *    never flooded with seeks it would silently drop and restart (that flooding
 *    is what makes a scrubbed film feel stiff and lag behind the wheel);
 *  - the loop stops as soon as it converges, so an idle page does no work.
 *
 * Encoding notes (files in /public/media):
 *  - `hero-scrub.mp4` — H.264 High, 1600×908, 24fps, CRF 25, `+faststart` (moov
 *    atom first so seeking needs no full download) with a keyframe every 6
 *    frames (~0.25s). Dense keyframes are what makes random seeking fast: the
 *    decoder only walks a few frames from the nearest I-frame. A default 2–5s
 *    GOP is the usual cause of stuttering scrub video.
 *  - `hero-scrub-mobile.mp4` — same cut at 960×544 for phones.
 *  - Both are audio-free: smaller payload and nothing for autoplay policy to
 *    block.
 *  - H.264 is preferred over WebM/VP9 here on purpose: hardware-decoded H.264
 *    seeks noticeably faster in Chrome and Safari than VP9, and Safari's VP9
 *    support is partial. To ship a WebM cut later, drop `hero-scrub.webm` in
 *    /public/media and add it as a <source> before the MP4.
 */
const DESKTOP_SRC = '/media/hero-scrub.mp4';
const MOBILE_SRC = '/media/hero-scrub-mobile.mp4';
const POSTER_SRC = '/media/hero-poster.jpg';

/** Smoothing time constant in ms — small enough to stay attached to the scroll. */
const SMOOTHING_MS = 85;
/** Half a frame at 24fps; smaller seeks are invisible, so they are skipped. */
const MIN_SEEK = 0.018;
/** Text is fully gone after this fraction of the hero scroll. */
const TEXT_FADE_END = 0.3;

type Status = 'loading' | 'ready' | 'error';

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  const [reduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [source] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 820px)').matches
      ? MOBILE_SRC
      : DESKTOP_SRC,
  );
  const [status, setStatus] = useState<Status>('loading');

  useEffect(() => {
    if (reduced) return;

    const section = sectionRef.current;
    const video = videoRef.current;
    const stage = section?.querySelector<HTMLElement>('.hero__stage');
    if (!section || !video || !stage) return;

    let top = 0;
    let runway = 1;
    let duration = 0;
    let target = 0;
    let eased = 0;
    let raf = 0;
    let prev = 0;
    let ready = false;
    let revealTimer = 0;

    // The stage pins right under the sticky header; use its real height rather
    // than the design token so no sliver of page background shows through. The
    // header shrinks slightly once the page is scrolled, hence the observer.
    const header = document.querySelector<HTMLElement>('.site-header');

    const measure = () => {
      if (header) section.style.setProperty('--hero-offset', `${header.offsetHeight}px`);
      top = section.getBoundingClientRect().top + window.scrollY;
      runway = Math.max(1, section.offsetHeight - stage.offsetHeight);
    };

    const headerObserver = new ResizeObserver(() => {
      measure();
      if (ready) {
        read();
        start();
      }
    });
    if (header) headerObserver.observe(header);

    const paintText = () => {
      const content = contentRef.current;
      if (!content) return;
      const fade = Math.min(1, eased / TEXT_FADE_END);
      content.style.opacity = String(1 - fade);
      content.style.transform = `translate3d(0, ${(-fade * 26).toFixed(1)}px, 0)`;
      content.style.visibility = fade >= 1 ? 'hidden' : '';
    };

    // Seeking is the expensive part of a scrub: the decoder has to walk from the
    // nearest keyframe. Writing `currentTime` again before the previous seek has
    // committed makes Chrome abandon it and restart, which measured at ~2
    // completed seeks per second instead of ~30 when they are queued one by one.
    let seeking = false;
    let wanted = -1;
    let seekAt = 0;

    const seekTo = (time: number) => {
      if (seeking) {
        wanted = time;
        return;
      }
      if (Math.abs(time - video.currentTime) <= MIN_SEEK) return;
      seeking = true;
      seekAt = performance.now();
      wanted = -1;
      video.currentTime = time;
    };

    const onSeeked = () => {
      seeking = false;
      if (wanted < 0) return;
      const next = wanted;
      wanted = -1;
      seekTo(next);
    };

    const loop = (now: number) => {
      const dt = prev ? Math.min(now - prev, 48) : 16.7;
      prev = now;

      eased += (target - eased) * (1 - Math.exp(-dt / SMOOTHING_MS));
      if (Math.abs(target - eased) < 0.0005) eased = target;

      // Watchdog: a media element that never reports `seeked` (error, unseekable
      // source) must not leave the queue locked and the loop spinning.
      if (seeking && now - seekAt > 600) seeking = false;

      if (duration > 0) seekTo(Math.min(eased * duration, duration - 0.02));
      paintText();

      if (eased === target && !seeking && wanted < 0) {
        raf = 0;
        prev = 0;
        return;
      }
      raf = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (raf) return;
      prev = 0;
      raf = window.requestAnimationFrame(loop);
    };

    const read = () => {
      const progress = (window.scrollY - top) / runway;
      target = progress < 0 ? 0 : progress > 1 ? 1 : progress;
    };

    const onScroll = () => {
      if (!ready) return;
      read();
      start();
    };

    const onMeta = () => {
      duration = Number.isFinite(video.duration) ? video.duration : 0;
      // Belt and braces: the element must stay paused even if something
      // downstream ever tries to start it.
      video.pause();
    };

    const onReady = () => {
      if (ready) return;
      ready = true;
      window.clearTimeout(revealTimer);
      duration = Number.isFinite(video.duration) ? video.duration : duration;
      video.pause();
      setStatus('ready');
      measure();
      read();
      if (target > 0) start();
      else paintText();
    };

    const onError = () => {
      if (!ready) setStatus('error');
    };

    const onResize = () => {
      measure();
      if (ready) {
        read();
        start();
      }
    };

    video.addEventListener('loadedmetadata', onMeta);
    video.addEventListener('loadeddata', onMeta);
    video.addEventListener('canplay', onReady);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('error', onError);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    measure();
    if (video.readyState >= 3) onReady();
    // Never leave the hero stuck on its fallback if `canplay` never arrives.
    revealTimer = window.setTimeout(onReady, 7000);

    return () => {
      window.clearTimeout(revealTimer);
      headerObserver.disconnect();
      video.removeEventListener('loadedmetadata', onMeta);
      video.removeEventListener('loadeddata', onMeta);
      video.removeEventListener('canplay', onReady);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const staticMode = reduced || status === 'error';

  return (
    <section
      className={`hero${staticMode ? ' hero--static' : ''}`}
      ref={sectionRef}
      aria-label="کالکشن جدید کافه لباس"
    >
      <div className={`hero__stage${status === 'ready' ? ' is-ready' : ''}`}>
        <div className="hero__media">
          {reduced ? (
            <img
              className="hero__poster"
              src={POSTER_SRC}
              alt="صحنه کالکشن جدید کافه لباس"
              decoding="async"
            />
          ) : (
            <>
              {/* Brand photo: the loading frame and the fallback if the film fails. */}
              <SmartImage
                src={wpImage('hero-main.jpg')}
                fallback={stockPhoto('photo-1490481651871-ab68de25d43d', 1800)}
                alt="مدل‌های کافه لباس با کالکشن جدید پاییز و زمستان"
                className="hero__image"
                sizes="100vw"
                eager
              />

              {status !== 'error' && (
                <video
                  ref={videoRef}
                  className="hero__video"
                  src={source}
                  poster={POSTER_SRC}
                  preload="auto"
                  muted
                  playsInline
                  disablePictureInPicture
                  tabIndex={-1}
                  aria-hidden="true"
                />
              )}
            </>
          )}

          <div className="hero__scrim" aria-hidden="true" />

          {!reduced && status === 'loading' && (
            <div className="hero__loader" aria-hidden="true">
              <span className="hero__loader-line" />
              <span className="hero__loader-label">آماده‌سازی تجربه</span>
            </div>
          )}
        </div>

        <div className="hero__content shell" ref={contentRef}>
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

          <span className="hero__scroll">
            <span className="hero__scroll-line" />
            {reduced ? 'اسکرول کنید' : 'برای حرکت در صحنه اسکرول کنید'}
          </span>
        </div>
      </div>
    </section>
  );
}
