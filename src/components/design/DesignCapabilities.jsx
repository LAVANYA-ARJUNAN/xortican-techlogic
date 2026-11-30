import React from 'react';

const DesignCapabilities = () => {
  const steps = [
    {
      label: "Phase 01",
      title: "Archetype",
      desc: "WIREFRAMING THE USER FLOW AND INFORMATION ARCHITECTURE."
    },
    {
      label: "Phase 02",
      title: "Visual DNA",
      desc: "ESTABLISHING TYPOGRAPHY, COLOR SEMANTICS, AND BRAND VOICES."
    },
    {
      label: "Phase 03",
      title: "High Fidelity",
      desc: "DEVELOPING PIXEL-PERFECT INTERFACES WITH INTERACTIVE LOGIC."
    }
  ];

  return (
    <section className="bg-black py-12 md:py-22 px-6 md:px-8 lg:px-0 border-t border-white/5 relative overflow-hidden">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '100px 100px' }}>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="mb-20">
          <p className="text-emerald-500 font-mono text-[10px] tracking-[0.5em] uppercase mb-4 text-center">Execution_Path</p>
          <h2 className=" font-black text-white uppercase tracking-tighter text-center">
            From Draft To <span className="text-emerald-600">Reality.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1px bg-emerald-900/30 -z-10"></div>

          {steps.map((step, i) => (
            <div key={i} className="group relative bg-[#080808] border border-white/5 p-10 hover:border-emerald-500/50 transition-all duration-500">
              <span className="text-emerald-500 font-mono text-[10px] tracking-[0.3em] uppercase block mb-6">
                {step.label}
              </span>
              
              {/* Abstract CSS Shape instead of image */}
              <div className="w-12 h-12 mb-8 relative">
                 <div className="absolute inset-0 border border-emerald-500/20 rotate-45 group-hover:rotate-90 transition-transform duration-700"></div>
                 <div className="absolute inset-2 border border-emerald-500/50 -rotate-45 group-hover:rotate-0 transition-transform duration-700"></div>
              </div>

              <h5 className=" font-bold text-white uppercase tracking-widest mb-4">
                {step.title}
              </h5>
              <p className="text-gray-500 text-xs leading-loose tracking-widest uppercase">
                {step.desc}
              </p>

              {/* Number Background */}
              <div className="absolute bottom-4 right-6 text-6xl font-black text-white/2 pointer-events-none">
                0{i + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignCapabilities;