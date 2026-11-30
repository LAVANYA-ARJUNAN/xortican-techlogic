import React from 'react';

const StrategicPillars = () => {
  return (
    <section className="bg-[#030303] py-10 md:py-24 px-6 md:px-8 lg-px-0 text-white font-sans">
      <div className="container mx-auto">
        
        {/* Header with Technical Metadata */}
        <div className="flex justify-between items-end mb-12 border-b border-white/10 pb-6">
          <div>
            <p className="text-green-500 font-mono text-[10px] tracking-[0.5em] uppercase mb-2">xortican.tech</p>
            <h2 className=" font-black uppercase tracking-tighter">Strategic <br/> Architecture</h2>
          </div>
          <div className="hidden md:block text-right">
            <p className="text-gray-600 font-mono text-[10px] uppercase">Coordination: International</p>
            <p className="text-gray-600 font-mono text-[10px] uppercase">Status: Optimal</p>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 h-full">
          
          {/* Box 1: The Vision (Large) */}
          <div className="md:col-span-8 relative group overflow-hidden border border-white/10 bg-[#0a0a0a] p-10 transition-all hover:border-green-500/50">
            <div className="absolute top-0 right-0 p-4 font-mono text-[10px] text-gray-700">01 // CORE</div>
            <h4 className=" font-black uppercase tracking-widest mb-6">Scalable <br/> Foundations</h4>
            <p className="text-gray-400 text-sm tracking-widest leading-relaxed uppercase max-w-md">
              WE BUILD STRATEGIES THAT DON'T JUST SOLVE TODAY'S PROBLEMS BUT ANTICIPATE TOMORROW'S GROWTH. USING THE MERN STACK PHILOSOPHY OF MODULARITY AND PERFORMANCE.
            </p>
            {/* Background Decorative Element */}
            <div className="absolute -bottom-10 -right-10 text-[120px] font-black text-white/2 select-none italic">XORTICAN</div>
          </div>

          {/* Box 2: Efficiency (Small Tall) */}
          <div className="md:col-span-4 border border-white/10 bg-green-600 p-8 flex flex-col justify-between group cursor-pointer transition-colors hover:bg-green-700">
             <div className="font-mono text-[10px] text-green-200">02 // PERFORMANCE</div>
             <div>
                <h5 className="font-black uppercase tracking-tight mb-2">99.9% Logic Accuracy</h5>
                <p className="text-green-100 text-[10px] uppercase tracking-widest">Optimized Execution Paths</p>
             </div>
          </div>

          {/* Box 3: Analysis (Square) */}
          <div className="md:col-span-4 border border-white/10 bg-[#0a0a0a] p-8 hover:bg-[#111] transition-all">
            <div className="w-10 h-1  bg-green-600 mb-6"></div>
            <h4 className=" font-bold uppercase tracking-widest mb-4">Deep Audit</h4>
            <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em] leading-loose">
              Comprehensive analysis of digital touchpoints to ensure seamless user flow and backend stability.
            </p>
          </div>

          {/* Box 4: Global Connectivity (Horizontal) */}
          <div className="md:col-span-8 border border-white/10 bg-[#0a0a0a] p-8 flex items-center justify-between group hover:border-white/30 transition-all">
            <div>
                <h4 className=" font-bold uppercase tracking-widest mb-2">Global Network</h4>
                <p className="text-gray-500 text-[10px] uppercase tracking-[0.2em]">Integrated logistics and trade corridor visualization.</p>
            </div>
            <div className="h-12 w-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-green-500 transition-colors">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default StrategicPillars;