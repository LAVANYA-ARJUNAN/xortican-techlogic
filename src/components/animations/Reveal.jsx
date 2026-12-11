import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const EASE_OUT_EXPO = [0.22, 1, 0.36, 1];

const getOffset = (direction, distance = 18) => {
  switch (direction) {
    case 'up':
      return { y: distance, x: 0 };
    case 'down':
      return { y: -distance, x: 0 };
    case 'left':
      return { x: -distance, y: 0 };
    case 'right':
      return { x: distance, y: 0 };
    case 'fade':
    case 'scale':
    default:
      return { x: 0, y: 0 };
  }
};

/**
 * Viewport-triggered directional reveal animation (once-only by default).
 * Pre-triggers near the viewport and includes a safety fallback so sections never stay hidden on refresh.
 */
export const Reveal = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.48,
  distance = 18,
  className = '',
  as = 'div',
  once = true,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once,
    amount: 'some',
    margin: '120px 0px 120px 0px',
  });
  const [forceVisible, setForceVisible] = useState(false);

  useEffect(() => {
    if (isInView) return undefined;
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        const raf = requestAnimationFrame(() => setForceVisible(true));
        return () => cancelAnimationFrame(raf);
      }
    }
    const timer = window.setTimeout(() => setForceVisible(true), 600);
    return () => window.clearTimeout(timer);
  }, [isInView]);

  const MotionTag = motion[as] || motion.div;
  const offset = getOffset(direction, distance);
  const isScale = direction === 'scale';
  const visible = isInView || forceVisible;

  return (
    <MotionTag
      ref={ref}
      data-motion-animated="true"
      initial={{
        opacity: 0,
        x: offset.x,
        y: offset.y,
        scale: isScale ? 0.95 : 1,
      }}
      animate={
        visible
          ? {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
            }
          : undefined
      }
      transition={{
        duration,
        delay: visible ? delay : 0,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
};

/**
 * Immediate mount-triggered reveal for above-the-fold page heroes.
 */
export const HeroReveal = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.5,
  distance = 18,
  className = '',
}) => {
  const offset = getOffset(direction, distance);
  const isScale = direction === 'scale';

  return (
    <motion.div
      data-motion-animated="true"
      initial={{
        opacity: 0,
        x: offset.x,
        y: offset.y,
        scale: isScale ? 0.95 : 1,
      }}
      animate={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      transition={{
        duration,
        delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Container that staggers its StaggerItem children when entering the viewport.
 */
export const StaggerGrid = ({
  children,
  staggerDelay = 0.06,
  delayChildren = 0.02,
  className = '',
  once = true,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once,
    amount: 'some',
    margin: '120px 0px 120px 0px',
  });
  const [forceVisible, setForceVisible] = useState(false);

  useEffect(() => {
    if (isInView) return undefined;
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        const raf = requestAnimationFrame(() => setForceVisible(true));
        return () => cancelAnimationFrame(raf);
      }
    }
    const timer = window.setTimeout(() => setForceVisible(true), 600);
    return () => window.clearTimeout(timer);
  }, [isInView]);

  const visible = isInView || forceVisible;

  return (
    <motion.div
      ref={ref}
      data-motion-animated="true"
      initial="hidden"
      animate={visible ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Child item for StaggerGrid with configurable entrance direction.
 */
export const StaggerItem = ({
  children,
  direction = 'up',
  duration = 0.45,
  distance = 18,
  className = '',
}) => {
  const offset = getOffset(direction, distance);
  const isScale = direction === 'scale';

  return (
    <motion.div
      data-motion-animated="true"
      variants={{
        hidden: {
          opacity: 0,
          x: offset.x,
          y: offset.y,
          scale: isScale ? 0.94 : 1,
        },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          transition: {
            duration,
            ease: EASE_OUT_EXPO,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Smooth viewport-triggered count-up animation for numeric statistics (e.g. "150+", "99.9%", "4.9/5").
 */
export const CountUp = ({ value, duration = 1100, className = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!isInView) return undefined;

    const str = String(value);
    const match = str.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      return undefined;
    }

    const prefix = match[1] || '';
    const targetNum = parseFloat(match[2]);
    const suffix = match[3] || '';
    const decimals = match[2].includes('.') ? match[2].split('.')[1].length : 0;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = targetNum * eased;
      setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(str);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
};
