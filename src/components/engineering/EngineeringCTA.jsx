import { Link } from 'react-router-dom';

const EngineeringCTA = () => {
  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden border-t border-[#E8ECF3]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-120 h-120 bg-[#E6F5FB]/60 blur-[90px] rounded-full pointer-events-none" />

      <div className="container relative z-10 text-center">
        <div className="inline-flex items-center gap-2.5 mb-8 px-5 py-2 border border-[#F28533]/25 bg-[#FFF3E8] rounded-full">
          <div className="w-2 h-2 bg-[#F28533] rounded-full animate-pulse" />
          <p className="text-[#F28533] text-xs font-bold tracking-[0.2em] uppercase">
            Build Status: Compiled Successfully
          </p>
        </div>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#202B45] tracking-tight leading-tight mb-6">
          Ready For <span className="text-[#0894CC]">Production?</span>
        </h2>

        <p className="max-w-xl mx-auto text-[#667085] text-sm md:text-base leading-relaxed mb-10">
          Transition from blueprint to high-performance reality.
          Our engineers are standing by to scale your vision.
        </p>

        <div className="flex justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0894CC] hover:bg-[#0679A8] text-white font-semibold text-sm rounded-full shadow-sm transition-all"
          >
            <span>Deploy Your Project</span>
            <span>→</span>
          </Link>
        </div>

        <div className="mt-14 flex flex-wrap justify-center items-center gap-8 text-xs font-semibold text-[#667085]">
          <span>System Secure</span>
          <div className="w-1.5 h-1.5 bg-[#0894CC] rounded-full" />
          <span>Node Connected</span>
        </div>
      </div>
    </section>
  );
};

export default EngineeringCTA;
