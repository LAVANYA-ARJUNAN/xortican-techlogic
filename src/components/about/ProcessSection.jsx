import React from 'react';

const ProcessSection = () => {
  const steps = [
    { num: "01", title: "Strategic Audit", desc: "We deconstruct your current ecosystem to identify technical bottlenecks and hidden growth vectors." },
    { num: "02", title: "Architecture", desc: "Visual logic meets structural engineering. We map out every interaction before writing a single line of code." },
    { num: "03", title: "Core Engineering", desc: "High-velocity development using React and Next.js, built for extreme scalability and speed." },
    { num: "04", title: "Global Launch", desc: "Rigorous stress-testing and optimization to ensure your product dominates the digital landscape." }
  ];

  return (
    <section className="relative py-12 md:py-24 overflow-hidden bg-[#0a0a0a]">
      
      {/* 1. Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none">
        <div className="absolute inset-0 bg-green-500/5 blur-[120px] rounded-full" />
      </div>
      
      {/* 2. Technical Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg stroke='%23ffffff' stroke-width='1'%3E%3Cpath d='M30 30V0M30 60V30M30 30H0M60 30H30'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 md:mb-24 gap-8">
          <div className="max-w-2xl">
            <h1 className="text-white text-4xl md:text-6xl lg:text-5xl font-black uppercase tracking-tighter leading-[0.9] mb-6 italic">
              ENGINEERING {" "}<span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-green-600">WORKFLOW.</span>
            </h1>
            <p className="text-gray-400 font-medium text-base md:text-lg max-w-md">
              A systematic framework designed to transform complex ideas into elite digital products.
            </p>
          </div>
          
          <div className="hidden lg:block h-px grow bg-white/10 mx-8 mb-4"></div>
          
          <div className="text-white/20 font-mono text-xs uppercase tracking-[0.3em] lg:vertical-text">
            Xortican Method // 2026
          </div>
        </div>

        {/* The Premium Grid */}
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
  {steps.map((step, i) => (
    <div
      key={i}
      className="group relative flex flex-col h-full min-h-[340px] p-8 bg-white/2 backdrop-blur-md border border-white/5 hover:border-green-500/30 transition-all duration-500 overflow-hidden"
    >
      {/* Top */}
      <div className="flex items-center justify-between mb-10">
        <span className="text-green-500 font-mono text-xs font-bold tracking-[0.2em] uppercase">
          PHASE / {step.num}
        </span>

        <div className="w-7 h-7 rounded-full border border-green-500/20 flex items-center justify-center group-hover:bg-green-500 transition-all duration-500">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 group-hover:bg-black transition-all duration-500"></div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        <h5 className="text-white text-3xl font-black uppercase italic leading-tight min-h-[80px] flex items-center group-hover:text-green-400 transition-colors duration-500">
          {step.title}
        </h5>

        <p className="mt-5 text-gray-500 text-base leading-8 group-hover:text-gray-300 transition-colors duration-500">
          {step.desc}
        </p>
      </div>

      {/* Bottom Animated Line */}
      <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-green-400 to-green-600 group-hover:w-full transition-all duration-700"></div>
    </div>
  ))}
</div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-20 md:h-32 bg-linear-to-t from-[#0a0a0a] to-transparent"></div>
    </section>
  );
};

export default ProcessSection;