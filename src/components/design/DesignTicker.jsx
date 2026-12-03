import { Link } from 'react-router-dom';

const DesignTicker = () => {
  const designWords = [
    'Visual Identity',
    'UI Architecture',
    'Experience Design',
    'Motion Graphics',
    'Brand DNA',
    'Prototyping',
    'Minimalism',
    'Digital Art',
    'Interaction Design',
    'User Research',
  ];

  return (
    <section className="bg-white py-16 md:py-24 border-b border-[#E8ECF3] overflow-hidden">
      <div className="container mb-12">
        <p className="text-[#5279D9] text-xs font-bold tracking-[0.2em] uppercase mb-3">
          Aesthetic Consistency
        </p>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
          Our Design <span className="text-[#5279D9]">Philosophy.</span>
        </h2>
      </div>

      {/* Infinite Scrolling Ticker */}
      <div className="relative flex overflow-hidden bg-[#F7F9FC] py-8 border-y border-[#E8ECF3]">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center">
              {designWords.map((word, index) => (
                <div key={index} className="flex items-center">
                  <span className="text-3xl md:text-5xl font-bold text-[#202B45]/20 hover:text-[#5279D9] transition-colors duration-300 tracking-tight mx-8">
                    {word}
                  </span>
                  <div className="w-2.5 h-2.5 bg-[#5279D9] rounded-full mx-3" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Section CTA */}
      <div className="container mt-16 text-center">
        <h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-8">
          Transform Your <span className="text-[#5279D9]">Visual Voice.</span>
        </h3>

        <div className="flex justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#5279D9] hover:bg-[#3F66C5] text-white font-semibold text-sm rounded-full shadow-sm transition-all"
          >
            Begin Discovery →
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-xs font-semibold text-[#667085]">
          <span>Grid Standard: 12 Col</span>
          <span className="w-1.5 h-1.5 bg-[#5279D9] rounded-full" />
          <span>Aesthetic Lock: Verified</span>
        </div>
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
