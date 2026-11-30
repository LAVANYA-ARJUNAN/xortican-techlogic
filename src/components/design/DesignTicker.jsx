import React from 'react';

const DesignTicker = () => {
  const designWords = [
    "Visual Identity", "UI Architecture", "Experience Design", 
    "Motion Graphics", "Brand DNA", "Prototyping", "Minimalism",
    "Digital Art", "Interaction Design", "User Research"
  ];

  return (
    <section className="bg-black py-12 md:py-22 border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 md:px-8 lg:px-0 mb-16">
        <p className="text-emerald-500 font-mono text-[10px] tracking-[0.5em] uppercase mb-4">Aesthetic_Consistency</p>
        <h2 className=" font-black text-white uppercase tracking-tighter">
          Our Design <span className="text-gray-700">Philosophy.</span>
        </h2>
      </div>

      {/* Infinite Scrolling Ticker */}
      <div className="relative flex overflow-hidden bg-emerald-600/5 py-10 border-y border-emerald-500/10">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex items-center">
              {designWords.map((word, index) => (
                <div key={index} className="flex items-center">
                  <span className="text-4xl md:text-7xl font-black text-transparent stroke-white stroke-1 hover:text-white transition-all duration-500 uppercase tracking-tighter mx-8"
                        style={{ WebkitTextStroke: '1px rgba(255,255,255,0.2)' }}>
                    {word}
                  </span>
                  <div className="w-3 h-3 bg-emerald-600 rounded-full mx-4"></div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Final Call to Action */}
      <div className="container mx-auto px-6 md:px-8 lg:px-0 mt-22 text-center">
        <h1 className=" font-black text-white uppercase tracking-tighter mb-10">
          Transform Your <br /> <span className="text-emerald-500">Visual Voice.</span>
        </h1>
        
        <div className="flex justify-center">
          <a 
            href="/contact" 
            className="group relative inline-flex items-center justify-center px-12 py-6 overflow-hidden border border-emerald-500/30 transition-all hover:border-emerald-500"
          >
            <div className="absolute inset-0 w-0 bg-emerald-600 transition-all duration-500 ease-out group-hover:w-full"></div>
            <span className="relative text-white font-black uppercase tracking-[0.3em] text-xs group-hover:text-black transition-colors">
              Begin Discovery
            </span>
          </a>
        </div>

        {/* Technical Footer Metadata */}
        <div className="mt-20 flex justify-center items-center gap-8 opacity-20">
          <div className="text-[9px] text-white font-mono uppercase tracking-[0.4em]">Grid_Standard: 12_Col</div>
          <div className="w-1 h-1 bg-white rounded-full"></div>
          <div className="text-[9px] text-white font-mono uppercase tracking-[0.4em]">Aesthetic_Lock: Verified</div>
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