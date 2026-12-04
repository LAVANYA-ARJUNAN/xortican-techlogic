const StrategicPillars = () => {
  return (
    <section className="bg-[#F7F9FC] py-14 md:py-24 border-y border-[#E8ECF3]">
      <div className="container">
        {/* Header with Technical Metadata */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-12 border-b border-[#E8ECF3] pb-6">
          <div>
            <p className="text-[#0894CC] text-xs font-bold tracking-[0.2em] uppercase mb-2">
              xortican.tech
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#202B45] tracking-tight leading-tight">
              Strategic <span className="text-[#0894CC]">Architecture</span>
            </h2>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-[#667085] text-xs font-medium uppercase tracking-wider">
              Coordination: International
            </p>
            <p className="text-[#0894CC] text-xs font-semibold uppercase tracking-wider">
              Status: Optimal
            </p>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Box 1: The Vision (Large) */}
          <div className="md:col-span-8 relative group overflow-hidden border border-[#E8ECF3] bg-white rounded-2xl p-8 md:p-10 shadow-xs hover:border-[#0894CC]/50 hover:shadow-md transition-all">
            <div className="inline-block px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-semibold mb-4">
              01 · Core Strategy
            </div>
            <h4 className="text-2xl font-bold text-[#202B45] mb-4">
              Scalable Foundations
            </h4>
            <p className="text-[#667085] text-sm md:text-base leading-relaxed max-w-xl">
              We build strategies that don't just solve today's problems but anticipate tomorrow's growth, using the MERN stack philosophy of modularity and performance.
            </p>
            {/* Background Decorative Element */}
            <div className="absolute -bottom-6 -right-4 text-7xl md:text-8xl font-bold text-[#F7F9FC] select-none pointer-events-none">
              XORTICAN
            </div>
          </div>

          {/* Box 2: Efficiency (Blue Accent Card) */}
          <div className="md:col-span-4 rounded-2xl bg-[#0894CC] p-8 flex flex-col justify-between text-white shadow-sm hover:bg-[#0679A8] transition-colors">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#E6F5FB]">
              02 · Performance
            </div>
            <div className="mt-8">
              <h5 className="text-2xl font-bold mb-2">99.9% Logic Accuracy</h5>
              <p className="text-[#E6F5FB] text-xs uppercase tracking-wider">
                Optimized Execution Paths
              </p>
            </div>
          </div>

          {/* Box 3: Analysis (Square) */}
          <div className="md:col-span-4 border border-[#E8ECF3] bg-white rounded-2xl p-8 shadow-xs hover:border-[#F28533]/50 hover:shadow-md transition-all">
            <div className="w-10 h-1 bg-[#F28533] rounded-full mb-6" />
            <h4 className="text-xl font-bold text-[#202B45] mb-3">Deep Audit</h4>
            <p className="text-[#667085] text-sm leading-relaxed">
              Comprehensive analysis of digital touchpoints to ensure seamless user flow and backend stability.
            </p>
          </div>

          {/* Box 4: Global Connectivity (Horizontal) */}
          <div className="md:col-span-8 border border-[#E8ECF3] bg-white rounded-2xl p-8 shadow-xs flex items-center justify-between gap-6 group hover:border-[#0894CC]/50 hover:shadow-md transition-all">
            <div>
              <h4 className="text-xl font-bold text-[#202B45] mb-2">Global Network</h4>
              <p className="text-[#667085] text-sm leading-relaxed">
                Integrated logistics and trade corridor visualization for connected operations worldwide.
              </p>
            </div>
            <div className="h-12 w-12 shrink-0 rounded-full bg-[#E6F5FB] border border-[#0894CC]/20 flex items-center justify-center group-hover:bg-[#0894CC] transition-colors">
              <div className="w-2.5 h-2.5 bg-[#0894CC] group-hover:bg-white rounded-full animate-pulse transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StrategicPillars;
