import React from 'react';

const EngineeringLifecycle = () => {
  const callouts = [
    { side: "left", top: "10%", title: "Edge-Case Logic", desc: "HANDLING COMPLEX ERRORS WITH CUSTOM MIDDLEWARE PROTOCOLS." },
    { side: "left", top: "60%", title: "Atomic Design", desc: "MODULAR COMPONENT ARCHITECTURE FOR 100% REUSABILITY." },
    { side: "right", top: "25%", title: "Data Integrity", desc: "STRICT SCHEMA VALIDATION AND REAL-TIME SYNC LOCKS." },
    { side: "right", top: "75%", title: "Cloud Scale", desc: "AUTO-SCALING NODE CLUSTERS FOR ZERO-DOWNTIME UPDATES." }
  ];

  return (
    <section className="bg-black  px-6 md:px-8 lg:px-0 relative overflow-hidden">
      <div className="container mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-4">
          <h2 className="font-black text-white uppercase tracking-tighter mb-4">
            System <span className="text-green-600">Integrity.</span>
          </h2>
          <p className="text-gray-500 font-mono text-[10px] tracking-[0.4em] uppercase">
            Xortican_Internal_Architecture_Map
          </p>
        </div>

        {/* Desktop View: Schematic (Visible only on md and up) */}
        <div className="hidden md:block relative max-w-5xl mx-auto h-125">
          {/* Central Visual Element */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-80 h-80 border border-green-500/20 rounded-full flex items-center justify-center">
               <div className="w-60 h-60 border border-green-500/40 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                  <div className="w-full h-full border-t-2 border-green-600 rounded-full"></div>
               </div>
               <div className="absolute font-black text-green-600 text-4xl tracking-tighter opacity-20 uppercase">XRT_CORE</div>
            </div>
          </div>

          {callouts.map((item, i) => (
            <div 
              key={i} 
              className={`absolute w-64 group ${item.side === 'left' ? 'left-0 text-left' : 'right-0 text-right'}`}
              style={{ top: item.top }}
            >
              <div className={`absolute top-1/2 w-16 h-px bg-green-600/50 group-hover:bg-green-500 transition-all ${item.side === 'left' ? 'left-full ml-4' : 'right-full mr-4'}`}></div>
              <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-2 group-hover:text-green-500 transition-colors">
                {item.title}
              </h4>
              <p className="text-gray-500 text-[10px] leading-relaxed tracking-widest uppercase">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile View: Vertical Grid (Visible only on small screens) */}
        <div className="md:hidden space-y-12">
          {/* Smaller Core Visual for Mobile */}
          <div className="flex justify-center mb-12">
            <div className="w-40 h-40 border border-green-500/20 rounded-full flex items-center justify-center relative">
               <div className="w-32 h-32 border border-green-500/40 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                  <div className="w-full h-full border-t-2 border-green-600 rounded-full"></div>
               </div>
               <div className="absolute font-black text-green-600 text-xl tracking-tighter opacity-30">XRT_CORE</div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {callouts.map((item, i) => (
              <div key={i} className="border-l-2 border-green-600 pl-6 py-2">
                <h4 className="text-white font-bold uppercase tracking-widest text-base mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-[10px] leading-relaxed tracking-[0.2em] uppercase">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default EngineeringLifecycle;