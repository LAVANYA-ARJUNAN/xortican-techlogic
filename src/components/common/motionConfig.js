import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export const MOTION_EASE = [0.22, 1, 0.36, 1];

export const VIEWPORT_ONCE = { once: true, amount: 'some' };

/**
 * Provides reduced-motion and compact-viewport flags so mobile/tablet
 * devices automatically receive lighter travel distances and snappier timings.
 */
export const useResponsiveMotion = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isCompactViewport, setIsCompactViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mediaQuery = window.matchMedia('(max-width: 767px)');

    const syncViewport = () => setIsCompactViewport(mediaQuery.matches);
    syncViewport();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', syncViewport);
      return () => mediaQuery.removeEventListener('change', syncViewport);
    }
    mediaQuery.addListener(syncViewport);
    return () => mediaQuery.removeListener(syncViewport);
  }, []);

  return { prefersReducedMotion, isCompactViewport };
};
