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
      ? 'group inline-flex items-center justify-center gap-2 px-6 xl:px-7 py-3.5 rounded-full btn-gradient text-white text-sm font-semibold whitespace-nowrap hover:-translate-y-0.5 transition-all duration-200 cursor-pointer'
      : 'group inline-flex items-center justify-center gap-2 px-6 xl:px-7 py-3.5 rounded-full bg-[#16102C] hover:bg-[#2D1B4E] text-white hover:text-[#C084FC] border border-white/15 hover:border-[#A855F7]/50 text-sm font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer';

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
    {/* Cosmic Ambient Radial Lighting */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-32 right-0 w-[680px] h-[540px] rounded-full opacity-90"
      style={{
        background:
          'radial-gradient(circle at 65% 35%, rgba(168, 85, 247, 0.22), rgba(139, 92, 246, 0.08) 52%, transparent 72%)',
      }}
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-32 -left-24 w-[520px] h-[440px] rounded-full opacity-85"
      style={{
        background:
          'radial-gradient(circle at 35% 65%, rgba(34, 211, 238, 0.14), transparent 68%)',
      }}
    />

    {/* Subtle Cosmic Grid Pattern */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 cosmic-grid opacity-55"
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
          <ol className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
            {items.map((item, idx) => {
              const isLast = idx === items.length - 1;
              return (
                <li key={`${item.label}-${idx}`} className="inline-flex items-center gap-2">
                  {idx > 0 && (
                    <ChevronRight className="w-3.5 h-3.5 text-[#9CA3AF]/50 shrink-0" />
                  )}
                  {item.to && !isLast ? (
                    <Link
                      to={item.to}
                      onClick={item.onClick}
                      className="hover:text-[#C084FC] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      className={
                        item.accent
                          ? 'text-[#C084FC] font-semibold'
                          : isLast
                            ? 'text-white font-semibold truncate max-w-[200px] sm:max-w-md'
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
    className={`relative w-full overflow-hidden bg-[#0B0816] border-b border-white/10 ${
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
  floatingBadges = [],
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
    <section className="relative w-full overflow-hidden bg-[#0B0816] border-b border-white/10 pt-9 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20">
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
              className="font-heading text-[clamp(2.25rem,1.45rem+2.2vw,3.75rem)] font-extrabold text-white leading-[1.09] tracking-[-0.03em] max-w-[640px]"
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
                className="mt-5 text-[#9CA3AF] text-base md:text-[17px] leading-[1.68] max-w-[540px]"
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
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#16102C] border border-white/10 text-xs font-medium text-white"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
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
                className="mt-9 pt-6 border-t border-white/10 w-full max-w-[560px]"
              >
                {stats.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:gap-6 text-center lg:text-left">
                    {stats.map((stat) => (
                      <div key={stat.label}>
                        <span className="font-heading text-2xl font-bold text-white tracking-tight block">
                          <AnimatedCounter value={stat.val} />
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#22D3EE] mt-0.5 block">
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
                            className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#9CA3AF]"
                          >
                            <Icon className="w-4 h-4 text-[#C084FC] shrink-0" />
                            <span>{item.label}</span>
                          </div>
                        );
                      }
                      return (
                        <div
                          key={item.label}
                          className={`border-l-2 pl-3 text-left ${
                            item.tone === 'orange'
                              ? 'border-[#22D3EE]'
                              : 'border-[#A855F7]'
                          }`}
                        >
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                            {item.label}
                          </p>
                          <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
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
                  className="hidden sm:block absolute -inset-2.5 rounded-[28px] bg-gradient-to-br from-[#2D1B4E]/60 via-[#16102C]/70 to-[#16243B]/60 border border-white/10"
                />

                {/* Precision Glass-Bezel Frame */}
                <div className="group relative z-10 rounded-[24px] glass-card p-2.5 sm:p-3 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65),0_8px_24px_-10px_rgba(168,85,247,0.3)]">
                  <div
                    className={`relative w-full ${imageAspect} rounded-[16px] overflow-hidden bg-[#0B0816]`}
                  >
                    <img
                      src={image}
                      alt={imageAlt}
                      className={`w-full h-full object-cover ${imageObjectPosition} transition-transform duration-700 ease-out group-hover:scale-[1.02]`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[16px] ring-1 ring-inset ring-white/10"
                    />
                  </div>

                  {floatingBadges.length > 0 &&
                    floatingBadges.map((badge, idx) => {
                      const BadgeIcon = badge.icon;
                      return (
                        <motion.div
                          key={badge.title}
                          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.45,
                            delay: prefersReducedMotion ? 0 : 0.22 + idx * 0.1,
                            ease: HERO_EASE,
                          }}
                          className={`absolute z-20 pointer-events-none ${badge.positionClass}`}
                        >
                          <div
                            style={{ animationDelay: badge.floatDelay || '0s' }}
                            className="animate-float-badge flex items-center gap-2 sm:gap-2.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl sm:rounded-2xl bg-[rgba(20,15,35,0.72)] backdrop-blur-md border border-white/10 shadow-[0_12px_30px_rgba(0,0,0,0.5),0_0_22px_rgba(139,92,246,0.22)]"
                          >
                            {BadgeIcon && (
                              <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/30 text-[#C084FC] flex items-center justify-center shrink-0">
                                <BadgeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </span>
                            )}
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[11px] sm:text-xs font-bold text-white leading-tight whitespace-nowrap">
                                  {badge.title}
                                </span>
                                {badge.pulseDot && (
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse shrink-0"
                                  />
                                )}
                              </div>
                              {badge.subtitle && (
                                <span className="block text-[9.5px] sm:text-[11px] font-medium text-[#9CA3AF] leading-tight whitespace-nowrap mt-0.5">
                                  {badge.subtitle}
                                </span>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}

                  {visualBadge && (
                    <div className="mt-2.5 px-3 py-2 rounded-[14px] bg-[#120D24]/90 border border-white/10 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        {visualBadge.icon && (
                          <div className="w-7 h-7 rounded-lg bg-[#2D1B4E] text-[#C084FC] flex items-center justify-center shrink-0">
                            <visualBadge.icon className="w-3.5 h-3.5" />
                          </div>
                        )}
                        <span className="text-xs font-semibold text-white truncate">
                          {visualBadge.label}
                        </span>
                      </div>
                      {visualBadge.tag && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#C084FC] shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" />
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
