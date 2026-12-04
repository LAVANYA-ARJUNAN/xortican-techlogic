import { Link } from 'react-router-dom';

const StrategyContactCTA = () => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-white">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-120 h-72 bg-[#E6F5FB]/60 blur-[90px] rounded-full pointer-events-none" />

      <div className="container relative z-10 text-center">
        <div className="w-px h-14 bg-gradient-to-b from-transparent to-[#0894CC] mx-auto mb-6" />

        <p className="text-[#0894CC] text-xs font-bold tracking-[0.2em] uppercase mb-4">
          Ready to Initiate?
        </p>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#202B45] tracking-tight leading-tight mb-6">
          Your Vision. <span className="text-[#0894CC]">Our Execution.</span>
        </h2>

        <p className="max-w-xl mx-auto text-[#667085] text-sm md:text-base leading-relaxed mb-10">
          Transform your technical roadmap into a market-leading reality.
          Let’s architect your next move together.
        </p>

        <div className="flex justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0894CC] hover:bg-[#0679A8] text-white font-semibold text-sm rounded-full shadow-sm transition-all"
          >
            <span>Initiate Connection</span>
            <span>→</span>
          </Link>
        </div>

        <div className="mt-12 flex flex-wrap justify-center items-center gap-6 text-xs font-semibold text-[#667085]">
          <span>Global Ops · 2026</span>
          <div className="w-2 h-2 bg-[#0894CC] rounded-full" />
          <span>Encrypted Connection</span>
        </div>
      </div>
    </section>
  );
};

export default StrategyContactCTA;
