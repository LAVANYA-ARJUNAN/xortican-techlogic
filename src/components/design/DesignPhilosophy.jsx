import React from 'react';

const DesignPhilosophy = () => {
  return (
    <section className="bg-black py-12 md:py-22 px-6 md:px-8 lg:px-0 relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-white/10 border border-white/10">
          
          {/* Left Column: The Vision */}
          <div className="bg-[#050505] p-12 md:p-20 group hover:bg-emerald-950/10 transition-all duration-700">
            <span className="text-emerald-500 font-mono text-[10px] tracking-[0.5em] uppercase mb-8 block">
              Vision_Protocol
            </span>
            <h1 className=" font-black text-white uppercase tracking-tighter mb-8 leading-none">
              Aesthetic <br /> <span className="text-gray-700 group-hover:text-emerald-500 transition-colors">Precision.</span>
            </h1>
            <p className="text-gray-500 text-sm leading-relaxed tracking-widest uppercase mb-12">
              We eliminate the noise to focus on the signal. Every pixel serves a functional purpose within the user journey.
            </p>
            <div className="flex gap-4">
              <div className="h-0.5 w-12 bg-emerald-600"></div>
              <div className="h-0.5 w-4 bg-white/10"></div>
              <div className="h-0.5 w-4 bg-white/10"></div>
            </div>
          </div>

          {/* Right Column: The Logic */}
          <div className="bg-[#050505] p-12 md:p-20 group hover:bg-white/2 transition-all duration-700">
            <span className="text-emerald-500 font-mono text-[10px] tracking-[0.5em] uppercase mb-8 block">
              Interaction_Logic
            </span>
            <h1 className=" font-black text-white uppercase tracking-tighter mb-8 leading-none">
              Emotional <br /> <span className="text-gray-700 group-hover:text-white transition-colors">Response.</span>
            </h1>
            <p className="text-gray-500 text-sm leading-relaxed tracking-widest uppercase mb-12">
              Design is a dialogue. We engineer interfaces that react intuitively, creating a deep emotional connection with the user.
            </p>
            <div className="flex gap-4">
              <div className="h-0.5 w-4 bg-white/10"></div>
              <div className="h-0.5 w-4 bg-white/10"></div>
              <div className="h-0.5 w-12 bg-white"></div>
            </div>
          </div>

        </div>

        {/* Floating Technical Detail */}
        <div className="mt-20 flex flex-col md:flex-row justify-between items-center opacity-30">
            <div className="font-mono text-[9px] text-white uppercase tracking-[0.6em] mb-4 md:mb-0">
                User_Retention_Target: 85%
            </div>
            <div className="font-mono text-[9px] text-white uppercase tracking-[0.6em]">
                Micro-Interaction_Latency: 0ms
            </div>
        </div>
      </div>
    </section>
  );
};

export default DesignPhilosophy;