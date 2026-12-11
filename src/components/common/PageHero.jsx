import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { AnimatedCounter } from './MotionPrimitives';
import { EyebrowLabel, HighlightWord } from './SectionHeading';

const HERO_EASE = [0.22, 1, 0.36, 1];

const renderActionIcon = (iconType) => {
  if (iconType === 'none') return null;
  if (iconType === 'down') {
    return (
      <ArrowDown className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" />
    );
  }
  if (iconType && typeof iconType !== 'string') {
    const CustomIcon = iconType;
    return <CustomIcon className="w-4 h-4 shrink-0" />;
  }
  return (
    <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
  );
};

const HeroActionButton = ({ action, variant = 'primary' }) => {
  if (!action) return null;

  const { label, to, href, onClick, icon, className = '' } = action;
  const resolvedIcon =
    icon !== undefined ? icon : variant === 'primary' ? 'right' : 'none';

  const baseClass =
    variant === 'primary'
      ? 'group inline-flex items-center justify-center gap-2 px-6 xl:px-7 py-3.5 rounded-full bg-[#079BD0] hover:bg-[#0582B0] text-white text-sm font-semibold whitespace-nowrap shadow-[0_12px_24px_-8px_rgba(7,155,208,0.45)] hover:shadow-[0_16px_28px_-8px_rgba(7,155,208,0.55)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer'
      : 'group inline-flex items-center justify-center gap-2 px-6 xl:px-7 py-3.5 rounded-full bg-white hover:bg-[#F3FAFD] text-[#1D2945] hover:text-[#079BD0] border border-[#DCE4F0] hover:border-[#079BD0]/40 text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer';

  const classes = `${baseClass} ${className}`.trim();

  const content = (
    <>
      {variant === 'secondary' &&
        icon &&
        typeof icon !== 'string' &&
        renderActionIcon(icon)}
      <span>{label}</span>
      {(variant === 'primary' || typeof resolvedIcon === 'string') &&
        renderActionIcon(resolvedIcon)}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
};

export const HeroBackdrop = () => (
  <>
    {/* Restrained Ambient Radial Lighting */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-32 right-0 w-[640px] h-[520px] rounded-full opacity-80"
      style={{
        background:
          'radial-gradient(circle at 65% 35%, rgba(7, 155, 208, 0.085), rgba(7, 155, 208, 0.02) 52%, transparent 72%)',
      }}
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[420px] rounded-full opacity-75"
      style={{
        background:
          'radial-gradient(circle at 35% 65%, rgba(255, 135, 56, 0.055), transparent 68%)',
      }}
    />

    {/* Subtle Architectural Grid Pattern (Fades radially from top-right) */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-60"
      style={{
        backgroundImage:
          'radial-gradient(rgba(29, 41, 69, 0.11) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
        maskImage:
          'radial-gradient(ellipse 68% 72% at 78% 36%, #000 15%, transparent 78%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 68% 72% at 78% 36%, #000 15%, transparent 78%)',
      }}
    />
  </>
);

export const HeroEyebrow = ({ children }) => (
  <EyebrowLabel>{children}</EyebrowLabel>
);

export const HeroBreadcrumbs = ({ items = [], rightSlot = null }) => {
  if (!items.length && !rightSlot) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 mb-7 sm:mb-8">
      {items.length > 0 && (
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#667085]">
            {items.map((item, idx) => {
              const isLast = idx === items.length - 1;
              return (
                <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <ChevronRight className="w-3.5 h-3.5 text-[#667085]/50 shrink-0" />
                  )}
                  {item.to && !isLast ? (
                    <Link
                      to={item.to}
                      onClick={item.onClick}
                      className="hover:text-[#079BD0] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      className={
                        item.accent
                          ? 'text-[#079BD0] font-semibold'
                          : isLast
                            ? 'text-[#1D2945] font-semibold truncate max-w-[200px] sm:max-w-md'
                            : ''
                      }
                      aria-current={isLast ? 'page' : undefined}
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}
      {rightSlot}
    </div>
  );
};

/**
 * Shared editorial shell for detail, blog, and portal header sections that sit above
 * wide-format cover media or forms while sharing the exact PageHero typography & lighting.
 */
export const EditorialHeroShell = ({
  children,
  className = '',
  compact = false,
}) => (
  <section
    className={`relative w-full overflow-hidden bg-white border-b border-[#E8ECF3] ${
      compact
        ? 'pt-8 pb-10 sm:pt-10 sm:pb-12 lg:pt-12 lg:pb-14'
        : 'pt-10 pb-12 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16'
    } ${className}`.trim()}
  >
    <HeroBackdrop />
    <div className="relative z-10 container">{children}</div>
  </section>
);

const PageHero = ({
  eyebrow,
  titlePrefix,
  titleAccent,
  titleSuffix,
  title,
  description,
  highlights = [],
  primaryCta,
  secondaryCta,
  stats = [],
  metaItems = [],
  footerSlot = null,
  image,
  imageAlt,
  imageAspect = 'aspect-[16/10]',
  imageObjectPosition = 'object-center',
  visualBadge = null,
  visualSlot = null,
  breadcrumbs = [],
  afterSlot = null,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const enter = (delay = 0, y = 14) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.48, delay, ease: HERO_EASE },
        };

  const enterVisual = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14, scale: 0.985 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.55, delay: 0.08, ease: HERO_EASE },
      };

  const hasFooterContent =
    stats.length > 0 || metaItems.length > 0 || Boolean(footerSlot);

  return (
    <section className="relative w-full overflow-hidden bg-white border-b border-[#E8ECF3] pt-9 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
      <HeroBackdrop />

      <div className="relative z-10 container">
        {breadcrumbs.length > 0 && <HeroBreadcrumbs items={breadcrumbs} />}

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] gap-10 lg:gap-10 xl:gap-14 items-center">
          {/* Left Side (~52%): Editorial Hierarchy */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left min-w-0">
            {eyebrow && (
              <motion.div {...enter(0, -10)} className="mb-5 sm:mb-6">
                <HeroEyebrow>{eyebrow}</HeroEyebrow>
              </motion.div>
            )}

            <motion.h1
              {...enter(0.05, 14)}
              className="font-heading text-[clamp(2.25rem,1.45rem+2.2vw,3.75rem)] font-extrabold text-[#1D2945] leading-[1.09] tracking-[-0.03em] max-w-[640px]"
            >
              {title ? (
                title
              ) : (
                <>
                  {titlePrefix ? `${titlePrefix} ` : ''}
                  {titleAccent && (
                    <HighlightWord className="font-bold">
                      {titleAccent}
                    </HighlightWord>
                  )}
                  {titleSuffix ? `${titleSuffix.startsWith(',') || titleSuffix.startsWith('.') ? '' : ' '}${titleSuffix}` : ''}
                </>
              )}
            </motion.h1>

            {description && (
              <motion.p
                {...enter(0.1, 14)}
                className="mt-5 text-[#5B667E] text-base md:text-[17px] leading-[1.68] max-w-[540px]"
              >
                {description}
              </motion.p>
            )}

            {highlights.length > 0 && (
              <motion.div
                {...enter(0.14, 12)}
                className="mt-6 flex flex-wrap gap-2 justify-center lg:justify-start max-w-[560px]"
              >
                {highlights.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F7F9FC] border border-[#E4EAF2] text-xs font-medium text-[#1D2945]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#079BD0] shrink-0" />
                    <span>{tag}</span>
                  </span>
                ))}
              </motion.div>
            )}

            {(primaryCta || secondaryCta) && (
              <motion.div
                {...enter(0.16, 14)}
                className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 w-full sm:w-auto justify-center lg:justify-start"
              >
                <HeroActionButton action={primaryCta} variant="primary" />
                <HeroActionButton action={secondaryCta} variant="secondary" />
              </motion.div>
            )}

            {hasFooterContent && (
              <motion.div
                {...enter(0.22, 12)}
                className="mt-9 pt-6 border-t border-[#E6ECF4] w-full max-w-[560px]"
              >
                {stats.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 text-center lg:text-left">
                    {stats.map((stat) => (
                      <div key={stat.label}>
                        <span className="font-heading text-2xl font-bold text-[#1D2945] tracking-tight block">
                          <AnimatedCounter value={stat.val} />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#079BD0] mt-0.5 block">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {metaItems.length > 0 && (
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3">
                    {metaItems.map((item) => {
                      if (item.icon) {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#5B667E]"
                          >
                            <Icon className="w-4 h-4 text-[#079BD0] shrink-0" />
                            <span>{item.label}</span>
                          </div>
                        );
                      }
                      return (
                        <div
                          key={item.label}
                          className={`border-l-2 pl-3 text-left ${
                            item.tone === 'orange'
                              ? 'border-[#FF8738]'
                              : 'border-[#079BD0]'
                          }`}
                        >
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5B667E]">
                            {item.label}
                          </p>
                          <p className="text-xs sm:text-sm font-bold text-[#1D2945] mt-0.5">
                            {item.value}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {footerSlot}
              </motion.div>
            )}
          </div>

          {/* Right Side (~48%): Precision Framed Visual */}
          <motion.div
            {...enterVisual}
            className="w-full flex justify-center lg:justify-end min-w-0"
          >
            {visualSlot ? (
              <div className="w-full max-w-[560px]">{visualSlot}</div>
            ) : (
              <div className="relative w-full max-w-[560px]">
                {/* Architectural Hairline Offset Frame */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -inset-2.5 rounded-[28px] bg-gradient-to-br from-[#F6FAFD] via-white to-[#F7F9FC] border border-[#E6ECF4]"
                />

                {/* Precision Glass-Bezel Frame */}
                <div className="group relative z-10 rounded-[24px] bg-white/95 backdrop-blur-sm border border-[#DCE5F0] p-2.5 sm:p-3 shadow-[0_24px_60px_-20px_rgba(29,41,69,0.14),0_8px_20px_-10px_rgba(7,155,208,0.12)]">
                  <div
                    className={`relative w-full ${imageAspect} rounded-[16px] overflow-hidden bg-[#F7F9FC]`}
                  >
                    <img
                      src={image}
                      alt={imageAlt}
                      className={`w-full h-full object-cover ${imageObjectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[16px] ring-1 ring-inset ring-[#1D2945]/8"
                    />
                  </div>

                  {visualBadge && (
                    <div className="mt-2.5 px-3 py-2 rounded-[14px] bg-[#F7FAFC] border border-[#E6ECF4] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {visualBadge.icon && (
                          <div className="w-7 h-7 rounded-lg bg-[#E6F5FB] text-[#079BD0] flex items-center justify-center shrink-0">
                            <visualBadge.icon className="w-3.5 h-3.5" />
                          </div>
                        )}
                        <span className="text-xs font-semibold text-[#1D2945] truncate">
                          {visualBadge.label}
                        </span>
                      </div>
                      {visualBadge.tag && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#079BD0] shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF8738]" />
                          <span>{visualBadge.tag}</span>
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>

        {afterSlot && <div className="mt-10">{afterSlot}</div>}
      </div>
    </section>
  );
};

export default PageHero;
