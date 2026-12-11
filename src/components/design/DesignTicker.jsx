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
    <section className="bg-[#0B0816] py-16 md:py-24 border-b border-white/10 overflow-hidden">
      <div className="container mb-10">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
          <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
          <span>Responsive &amp; Accessible</span>
        </span>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
          Consistent Across <span className="heading-highlight text-[#A855F7]">Every Viewport</span>
        </h2>
      </div>

      {/* Marquee Disciplines Strip */}
      <div className="relative flex overflow-hidden bg-[#120D24] py-6 border-y border-white/10 mb-12">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center">
              {designWords.map((word) => (
                <div key={word} className="flex items-center">
                  <span className="text-2xl md:text-4xl font-bold text-white/20 hover:text-[#A855F7] transition-colors duration-300 tracking-tight mx-8">
                    {word}
                  </span>
                  <div className="w-2 h-2 bg-[#22D3EE] rounded-full mx-2" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="container grid grid-cols-1 md:grid-cols-3 gap-6">
        {responsiveStandards.map((item) => (
          <div key={item.title} className="bg-[#120D24] border border-white/10 rounded-2xl p-7 shadow-xs">
            <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
            <p className="text-sm text-[#9CA3AF] leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default DesignTicker;
