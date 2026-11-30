import React from 'react';

const CapabilitiesSection = () => {
  const expertises = [
    { id: "01", title: "Enterprise Software", tag: "Scalability" },
    { id: "02", title: "Visual Storytelling", tag: "Creative" },
    { id: "03", title: "AI Integration", tag: "Intelligence" },
    { id: "04", title: "System Architecture", tag: "Foundation" },
  ];

  return (
    <section className="relative py-12 md:py-24 lg:py-20 bg-[#0a0a0a] text-white overflow-hidden">
      
      {/* Background Ambient Glow */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-green-500/3 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-20 gap-8">
          <div className="max-w-2xl">
            <h4 className="text-green-500 font-mono text-sm tracking-[0.5em] uppercase mb-4">
              Expertise
            </h4>
           <h1 className="text-4xl md:text-6xl lg:text-4xl font-black uppercase tracking-tighter italic leading-[1]">
  WE TURN COMPLEXITY
  <span className="block mt-4">
    <span className="text-gray-700">INTO COMPETITIVE</span> ADVANTAGE.
  </span>
</h1>
          </div>
          <div className="pb-2">
            <p className="text-gray-500 max-w-xs text-sm leading-relaxed uppercase tracking-widest font-bold">
              Engineering the standard for high-performance digital ecosystems.
            </p>
          </div>
        </div>

        {/* The List */}
        <div className="border-t border-white/10">
          {expertises.map((item) => (
            <div 
              key={item.id} 
              className="group relative border-b border-white/10 py-10 flex flex-col md:flex-row md:items-center justify-between cursor-pointer transition-all duration-700 hover:bg-white/2"
            >
              {/* Hover Side-Bar Accent */}
              <div className="absolute left-0 top-0 w-0 h-full bg-green-500 transition-all duration-500 group-hover:w-1 z-10"></div>

              <div className="flex items-center gap-8 z-20">
                <span className="text-gray-700 font-mono text-xl group-hover:text-green-500 transition-colors duration-500">
                  {item.id}
                </span>
                <h3 className="text-2xl md:text-2xl font-bold tracking-tight group-hover:translate-x-4 transition-transform duration-700 uppercase italic">
                  {item.title}
                </h3>
              </div>

              <div className="mt-4 md:mt-0 flex items-center gap-4 z-20 opacity-40 group-hover:opacity-100 transition-all duration-700">
                <span className="px-4 py-1 rounded-full border border-white/20 text-[15px] uppercase font-bold tracking-widest">
                  {item.tag}
                </span>
            
                <div className="w-12 h-px bg-white/20 group-hover:w-24 group-hover:bg-green-500 transition-all duration-700"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Quote */}
        <div className="mt-12 md:mt-20 text-center">
          <h5 className="text-gray-500 text-lg md:text-xl font-light italic">
            "Software is a tool, but <span className="text-white font-bold not-italic underline decoration-green-500/30 underline-offset-8">engineering is an art form.</span> We master both."
          </h5>
        </div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;