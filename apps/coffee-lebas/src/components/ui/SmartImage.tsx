import { useEffect, useRef, useState } from 'react';
import './SmartImage.css';

type SmartImageProps = {
  /** Primary source — the brand upload in /wp-content/uploads/2026/11/ */
  src: string;
  /** Editorial stand-in shown until the upload exists */
  fallback?: string;
  alt: string;
  /** CSS aspect-ratio, e.g. "3 / 4" */
  ratio?: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
};

const fallbackDisabled = import.meta.env.VITE_DISABLE_IMAGE_FALLBACK === 'true';

/**
 * The brand upload wins whenever it answers. A missing host (DNS failure, 404 or
 * a slow origin) must never leave a hole in the layout, so the stand-in is used
 * after a short grace period and immediately on error.
 */
const GRACE_MS = 700;

export function SmartImage({
  src,
  fallback,
  alt,
  ratio,
  className,
  sizes = '(max-width: 720px) 100vw, 50vw',
  eager = false,
}: SmartImageProps) {
  const [current, setCurrent] = useState(src);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const loadedRef = useRef(false);

  useEffect(() => {
    loadedRef.current = false;
    setCurrent(src);
    setLoaded(false);
    setFailed(false);

    if (fallbackDisabled || !fallback || !src) return;

    const timer = window.setTimeout(() => {
      if (!loadedRef.current) setCurrent(fallback);
    }, GRACE_MS);

    return () => window.clearTimeout(timer);
  }, [src, fallback]);

  const handleError = () => {
    if (!fallbackDisabled && fallback && current !== fallback) {
      setCurrent(fallback);
      return;
    }
    setFailed(true);
  };

  return (
    <div
      className={`smart-image${loaded ? ' is-loaded' : ''}${
        failed ? ' is-empty' : ''
      }${className ? ` ${className}` : ''}`}
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {!failed && (
        <img
          src={current}
          alt={alt}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => {
            loadedRef.current = true;
            setLoaded(true);
          }}
          onError={handleError}
        />
      )}
      <span className="smart-image__weave" aria-hidden="true" />
    </div>
  );
}
