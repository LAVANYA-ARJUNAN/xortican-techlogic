import { useEffect } from 'react';

/**
 * Automatically applies subtle once-only IntersectionObserver scroll reveals
 * to un-annotated sections, headings, grids, and forms across all routes,
 * with clean teardown and a fast safety fallback so content never stays hidden on refresh.
 */
export const useScrollRevealObserver = (pathname) => {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return undefined;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const mainEl = document.querySelector('main');
    if (!mainEl) return undefined;

    let observer = null;
    let fallbackTimer = 0;

    // Wait one animation frame so browser scroll restoration settles on refresh
    const initRaf = requestAnimationFrame(() => {
      const candidates = Array.from(
        mainEl.querySelectorAll('section h2, section .grid > div, section .grid > a, section form')
      ).filter((el) => {
        if (el.closest('[data-motion-animated="true"]')) return false;
        if (el.dataset.revealBound === 'true') return false;
        const rect = el.getBoundingClientRect();
        // Never hide elements that are already in or above the current viewport (fixes scrolled refresh)
        if (rect.top < window.innerHeight + 80) return false;
        return true;
      });

      if (candidates.length === 0) return;

      candidates.forEach((el, idx) => {
        el.dataset.revealBound = 'true';
        el.classList.add('sr-hidden');
        const delay = (idx % 4) * 55;
        el.style.transitionDelay = `${delay}ms`;
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('sr-visible');
              entry.target.classList.remove('sr-hidden');
              observer?.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.01,
          rootMargin: '120px 0px 100px 0px',
        }
      );

      candidates.forEach((el) => observer.observe(el));

      fallbackTimer = window.setTimeout(() => {
        candidates.forEach((el) => {
          if (el.classList.contains('sr-hidden')) {
            el.classList.add('sr-visible');
            el.classList.remove('sr-hidden');
          }
        });
      }, 650);
    });

    return () => {
      cancelAnimationFrame(initRaf);
      window.clearTimeout(fallbackTimer);
      observer?.disconnect();
    };
  }, [pathname]);
};
