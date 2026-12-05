/**
 * COFFEE LEBAS — home banner slider.
 *
 * Progressive: the track is a native horizontal scroller with scroll-snap, so
 * the banners stay browsable without JavaScript. This adds the arrows, the dots
 * and a gentle autoplay that pauses on hover, focus and tab switch.
 */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-banner-slider]').forEach(function (root) {
    var viewport = root.querySelector('[data-slider-viewport]');
    var slides = root.querySelectorAll('.banner-slide');
    var prevBtn = root.querySelector('[data-slider-prev]');
    var nextBtn = root.querySelector('[data-slider-next]');
    var dotsRoot = root.querySelector('[data-slider-dots]');

    if (!viewport || slides.length < 2) return;

    var dots = [];
    var timer = null;

    function closestIndex() {
      var box = viewport.getBoundingClientRect();
      var center = box.left + box.width / 2;
      var best = 0;
      var bestDistance = Infinity;

      slides.forEach(function (slide, index) {
        var rect = slide.getBoundingClientRect();
        var distance = Math.abs(rect.left + rect.width / 2 - center);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = index;
        }
      });

      return best;
    }

    function markActive(index) {
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === index);
      });
    }

    function goTo(index) {
      var target = slides[(index + slides.length) % slides.length];
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }

    if (dotsRoot) {
      slides.forEach(function (slide, index) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'banner-slider__dot';
        dot.setAttribute('aria-label', 'بنر ' + (index + 1));
        dot.addEventListener('click', function () {
          stop();
          goTo(index);
        });
        dotsRoot.appendChild(dot);
        dots.push(dot);
      });
    }

    var ticking = false;
    viewport.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        markActive(closestIndex());
        ticking = false;
      });
    }, { passive: true });

    if (prevBtn) prevBtn.addEventListener('click', function () { stop(); goTo(closestIndex() - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stop(); goTo(closestIndex() + 1); });

    viewport.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') { stop(); goTo(closestIndex() - 1); }
      if (event.key === 'ArrowRight') { stop(); goTo(closestIndex() + 1); }
    });

    function start() {
      if (reduceMotion || timer) return;
      timer = window.setInterval(function () { goTo(closestIndex() + 1); }, 6500);
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    ['mouseenter', 'focusin', 'touchstart'].forEach(function (type) {
      root.addEventListener(type, stop, { passive: true });
    });
    ['mouseleave', 'focusout'].forEach(function (type) {
      root.addEventListener(type, start);
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else start();
    });

    markActive(closestIndex());
    start();
  });
})();
