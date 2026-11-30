import React from 'react';

const MissionSection = () => {
  return (
    <section className="relative py-12 md:py-24 lg:py-32 bg-[#0a0a0a] overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-125 h-125 bg-green-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-100 h-100 bg-green-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* LEFT SIDE */}
          <div className="lg:col-span-7">
  <div className="inline-flex items-center gap-3 mb-8">
    <div className="h-px w-10 bg-green-500" />
    <span className="text-green-400 text-xs font-bold uppercase tracking-[0.5em]">
      Our Mission
    </span>
  </div>

  <h1 className="text-4xl sm:text-5xl lg:text-5xl font-black text-white uppercase italic tracking-tight leading-[1]">
  <span className="block">
    Bridging
    <span className="inline-block ml-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600">
      The Gap
    </span>
  </span>

  <span className="block mt-2">
    Between Vision.
  </span>
</h1>
  {/* Decorative Accent */}
  <div className="flex items-center gap-4 mt-8">
    <div className="w-24 h-1 rounded-full bg-gradient-to-r from-green-400 to-green-600"></div>
    <div className="w-3 h-3 rounded-full bg-green-500"></div>
  </div>
</div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-5 flex flex-col justify-end pb-4">
            <div className="space-y-8">
              <p className="text-gray-300 text-xl md:text-2xl font-medium leading-relaxed">
                At Xortican, we empower businesses with digital solutions that are not only functional but <span className="text-green-400 underline decoration-1 underline-offset-8">transformative</span>.
              </p>
              
              <div className="h-px w-full bg-white/10" />

             <div className="mt-12 flex flex-col items-center">
  <p className="max-w-xl text-center text-gray-500 text-lg italic leading-8">
    "We don't just write code; we architect experiences. Our vision is to become the global benchmark for technical excellence."
  </p>

  <div className="flex items-center gap-4 mt-10">
    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center">
      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_12px_#22c55e]" />
    </div>

    <span className="text-[11px] font-bold uppercase tracking-[0.45em] text-gray-500">
      Xortican Engineering // 2026
    </span>
  </div>
</div>
            </div>
          </div>

        </div>
      </div>

      <div className="absolute left-0 right-0 bottom-0 h-px bg-linear-to-r from-transparent via-white/5 to-transparent" />
    </section>
  );
};

export default MissionSection;