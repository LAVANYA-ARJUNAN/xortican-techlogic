import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE, VIEWPORT_ONCE, useResponsiveMotion } from './motionConfig';

const getDirectionalHidden = (direction, distance, isCompact) => {
  const d = isCompact ? Math.min(distance, 18) : distance;
  switch (direction) {
    case 'down':
      return { opacity: 0, y: -d };
    case 'left':
      return { opacity: 0, x: -d };
    case 'right':
      return { opacity: 0, x: d };
    case 'scale':
      return { opacity: 0, scale: isCompact ? 0.96 : 0.94 };
    case 'none':
      return { opacity: 0 };
    case 'up':
    default:
      return { opacity: 0, y: d };
  }
};

const getDirectionalVisible = (direction) => {
  switch (direction) {
    case 'left':
    case 'right':
      return { opacity: 1, x: 0 };
    case 'scale':
      return { opacity: 1, scale: 1 };
    case 'none':
      return { opacity: 1 };
    case 'up':
    case 'down':
    default:
      return { opacity: 1, y: 0 };
  }
};

/**
 * Scroll-triggered (or mount-triggered) directional entrance wrapper.
 * Falls back cleanly to static visibility under prefers-reduced-motion.
 */
export const Reveal = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.62,
  distance = 26,
  trigger = 'view',
  className = '',
  as = 'div',
}) => {
  const { prefersReducedMotion, isCompactViewport } = useResponsiveMotion();
  const MotionComponent = motion[as] || motion.div;

  if (prefersReducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const effectiveDuration = isCompactViewport ? Math.min(duration, 0.52) : duration;
  const hidden = getDirectionalHidden(direction, distance, isCompactViewport);
  const visible = {
    ...getDirectionalVisible(direction),
    transition: {
      duration: effectiveDuration,
      delay,
      ease: MOTION_EASE,
    },
  };

  if (trigger === 'mount') {
    return (
      <MotionComponent
        initial={hidden}
        animate={visible}
        className={className}
      >
        {children}
      </MotionComponent>
    );
  }

  return (
    <MotionComponent
      initial={hidden}
      whileInView={visible}
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </MotionComponent>
  );
};

/**
 * Orchestrates staggered entrance for grids, lists, and multi-column sections.
 */
export const StaggerGroup = ({
  children,
  staggerDelay = 0.1,
  delayChildren = 0.05,
  trigger = 'view',
  className = '',
}) => {
  const { prefersReducedMotion, isCompactViewport } = useResponsiveMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const effectiveStagger = isCompactViewport
    ? Math.min(staggerDelay, 0.07)
    : staggerDelay;

  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: effectiveStagger,
        delayChildren,
      },
    },
  };

  if (trigger === 'mount') {
    return (
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Child item inside a <StaggerGroup>.
 */
export const StaggerItem = ({
  children,
  direction = 'up',
  distance = 24,
  duration = 0.56,
  className = '',
  as = 'div',
}) => {
  const { prefersReducedMotion, isCompactViewport } = useResponsiveMotion();
  const MotionComponent = motion[as] || motion.div;

  if (prefersReducedMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  const effectiveDuration = isCompactViewport ? Math.min(duration, 0.48) : duration;

  const variants = {
    hidden: getDirectionalHidden(direction, distance, isCompactViewport),
    visible: {
      ...getDirectionalVisible(direction),
      transition: {
        duration: effectiveDuration,
        ease: MOTION_EASE,
      },
    },
  };

  return (
    <MotionComponent variants={variants} className={className}>
      {children}
    </MotionComponent>
  );
};

/**
 * Progressive horizontal timeline connector that draws from left to right on scroll.
 */
export const TimelineProgressLine = ({ className = '', delay = 0.15 }) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div aria-hidden="true" className={className} />;
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.8, delay, ease: MOTION_EASE }}
      style={{ transformOrigin: 'left center' }}
      className={className}
    />
  );
};

/**
 * Smooth viewport-triggered number counter using IntersectionObserver + RAF.
 * Accepts formatted metric strings like "150+", "98%", "40+", or "24".
 */
export const AnimatedCounter = ({ value, duration = 1100 }) => {
  const prefersReducedMotion = useReducedMotion();
  const spanRef = useRef(null);
  const rawString = String(value ?? '');
  const match = rawString.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const prefix = match ? match[1] : '';
  const targetNum = match ? Number(match[2]) : null;
  const suffix = match ? match[3] : '';
  const hasDecimal = match ? match[2].includes('.') : false;

  const [displayValue, setDisplayValue] = useState(rawString);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion || targetNum === null || hasAnimatedRef.current) {
      return undefined;
    }

    const node = spanRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    let rafId = 0;

    const runCount = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = targetNum * eased;
        const formatted = hasDecimal
          ? current.toFixed(1)
          : Math.round(current).toString();
        setDisplayValue(`${prefix}${formatted}${suffix}`);

        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplayValue(rawString);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          runCount();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, targetNum, prefix, suffix, hasDecimal, duration, rawString]);

  return (
    <span ref={spanRef} className="tabular-nums">
      {prefersReducedMotion ? rawString : displayValue}
    </span>
  );
};
