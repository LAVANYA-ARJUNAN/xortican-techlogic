import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const DesignTicker = () => {
  const designWords = [
    'Visual Identity',
    'UI Architecture',
    'Figma Systems',
    'Wireframing',
    'Prototyping',
    'Responsive Grids',
    'Accessibility',
    'User Research',
  ];

  const responsiveStandards = [
    {
      title: 'Mobile-First Breakpoints',
      detail: 'Clean layout scaling across 360px mobile, 768px tablet, 1024px laptop, and 1440px desktop viewports.',
    },
    {
      title: 'WCAG-Minded Contrast',
      detail: 'Legible font scales, high-contrast color pairings, and clear focus states for everyday accessibility.',
    },
    {
      title: 'Interactive Clarity',
      detail: 'Thoughtful hover states, form validation hints, and empty-state guidance across portals.',
    },
  ];

  return (
    <section className="bg-[#F7F9FC] py-16 md:py-24 border-b border-[#E8ECF3] overflow-hidden">
      <div className="container mb-10">
        <Reveal direction="down" distance={16} duration={0.5}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span>Responsive &amp; Accessible</span>
          </span>
        </Reveal>
        <Reveal direction="up" delay={0.08}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
            Consistent Across <span className="text-[#0894CC]">Every Viewport</span>
          </h2>
        </Reveal>
      </div>

      {/* Marquee Disciplines Strip */}
      <Reveal direction="none" delay={0.12}>
        <div className="relative flex overflow-hidden bg-white py-6 border-y border-[#E8ECF3] mb-12">
          <div className="animate-marquee whitespace-nowrap flex items-center">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center">
                {designWords.map((word) => (
                  <div key={word} className="flex items-center">
                    <span className="text-2xl md:text-4xl font-bold text-[#202B45]/20 hover:text-[#0894CC] transition-colors duration-300 tracking-tight mx-8">
                      {word}
                    </span>
                    <div className="w-2 h-2 bg-[#F28533] rounded-full mx-2" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <StaggerGroup staggerDelay={0.12} className="container grid grid-cols-1 md:grid-cols-3 gap-6">
        {responsiveStandards.map((item) => (
          <StaggerItem key={item.title} direction="up" className="h-full">
            <div className="bg-white border border-[#E8ECF3] rounded-2xl p-7 shadow-xs h-full xrt-card-hover">
              <h3 className="text-lg font-bold text-[#202B45] mb-2">{item.title}</h3>
              <p className="text-sm text-[#667085] leading-relaxed">{item.detail}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

export default DesignTicker;
