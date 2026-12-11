import { Reveal } from './MotionPrimitives';

/**
 * Small uppercase editorial section label placed cleanly above headings.
 */
export const EyebrowLabel = ({ children, align = 'left', className = '' }) => (
  <div
    className={`inline-flex items-center ${
      align === 'center' ? 'justify-center' : 'justify-start'
    } ${className}`.trim()}
  >
    <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#0894CC]">
      {children}
    </span>
  </div>
);

/**
 * Italicized editorial emphasis span using the existing Xortican brand color
 * with a slightly lighter contrasting weight for refined visual hierarchy.
 */
export const HighlightWord = ({ children, className = '' }) => (
  <span
    className={`font-heading italic font-semibold tracking-[-0.02em] text-[#0894CC] ${className}`.trim()}
  >
    {children}
  </span>
);

/**
 * Standardized editorial section header using Plus Jakarta Sans (700 bold + 600 italic)
 * paired with an uppercase section label and crisp Inter (400) supporting copy.
 */
const SectionHeading = ({
  eyebrow,
  titlePrefix = '',
  titleHighlight = '',
  titleSuffix = '',
  description = '',
  align = 'center',
  className = '',
  titleClassName = '',
  descriptionClassName = '',
}) => {
  const isCentered = align === 'center';

  return (
    <div
      className={`${
        isCentered ? 'max-w-2xl mx-auto text-center' : 'max-w-2xl text-left'
      } ${className}`.trim()}
    >
      {eyebrow && (
        <Reveal direction="down" distance={14} duration={0.48} className="mb-3.5">
          <EyebrowLabel align={align}>{eyebrow}</EyebrowLabel>
        </Reveal>
      )}

      <Reveal direction="up" delay={0.07}>
        <h2
          className={`font-heading text-[clamp(1.875rem,1.4rem+1.55vw,2.875rem)] font-bold text-[#1D2945] tracking-[-0.025em] leading-[1.15] ${
            description ? 'mb-4' : ''
          } ${titleClassName}`.trim()}
        >
          {titlePrefix}
          {titleHighlight && (
            <>
              {titlePrefix ? ' ' : ''}
              <HighlightWord>{titleHighlight}</HighlightWord>
            </>
          )}
          {titleSuffix}
        </h2>
      </Reveal>

      {description && (
        <Reveal direction="up" delay={0.14}>
          <p
            className={`text-[#667085] text-[15px] sm:text-base md:text-[17px] leading-[1.7] font-normal ${
              isCentered ? 'mx-auto max-w-xl' : 'max-w-xl'
            } ${descriptionClassName}`.trim()}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
};

export default SectionHeading;
