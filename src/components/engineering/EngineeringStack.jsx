import React from 'react';

const EngineeringStack = () => {
  const stack = [
    { name: "Node.js", category: "Runtime", level: "98%" },
    { name: "MongoDB", category: "Database", level: "95%" },
    { name: "Next.js", category: "Frontend", level: "99%" },
    { name: "Express", category: "Backend", level: "96%" },
    { name: "FastAPI", category: "AI Logic", level: "92%" },
    { name: "Docker", category: "DevOps", level: "90%" },
  ];

  return (
    <section className="bg-black py-12 md:py-22 overflow-hidden border-t border-white/5">
      {/* 1. Continuous Technical Ticker */}
      <div className="flex whitespace-nowrap border-b border-white/5 pb-12 mb-20">
        <div className="flex animate-[marquee_30s_linear_infinite]  gap-12 items-center">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex  items-center gap-6">
              <span className="text-gray-700 font-mono text-[10px] uppercase tracking-[0.5em]">System_Status: Optimal</span>
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
              <span className="text-gray-700 font-mono text-[10px] uppercase tracking-[0.5em]">Latency: 24ms</span>
              <div className="w-1.5 h-1.5 bg-gray-800 rounded-full"></div>
              <span className="text-gray-700 font-mono text-[10px] uppercase tracking-[0.5em]">Security: Encrypted</span>
              <div className="w-1.5 h-1.5 bg-green-600 rounded-full"></div>
            </div>
          ))}
        </div>  
      </div>

      <div className="container mx-auto px-6 md:px-8 lg:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
          {/* Left: Content */}
          <div>
            <p className="text-green-500 font-mono text-[10px] tracking-[0.5em] uppercase mb-4">Stack.Configuration</p>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-none mb-8">
              Engineered <br /> To <span className="text-gray-600">Scale.</span>
            </h2>
            <p className="text-gray-500 text-xs md:text-sm uppercase tracking-[0.2em] leading-loose max-w-md">
              Our engineering philosophy is built on the MERN stack—prioritizing non-blocking I/O, 
              asynchronous data processing, and modular architecture.
            </p>
          </div>

          {/* Right: Technical Progress Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stack.map((item, i) => (
              <div key={i} className="p-6 border border-white/5 bg-[#050505] hover:border-green-600/50 transition-all group">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-green-500 font-mono text-[10px] uppercase">{item.category}</span>
                  <span className="text-white font-mono text-[10px] opacity-40 group-hover:opacity-100">{item.level}</span>
                </div>
                <h4 className="text-white font-bold uppercase tracking-widest text-sm">{item.name}</h4>
                <div className="mt-4 w-full h-px bg-white/5">
                  <div className="h-full bg-green-600 transition-all duration-1000 group-hover:w-full w-0"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tailwind Custom Marquee Animation (Add to your global CSS or tailwind config) */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default EngineeringStack;