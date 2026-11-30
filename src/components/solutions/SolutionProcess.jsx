import React, { useState } from 'react';

const solutions = [
  {
    id: "01",
    tag: "Intelligence",
    title: "NEURAL NETWORK ARCHITECTURE",
    desc: "Custom-trained LLMs and computer vision systems integrated directly into your proprietary hardware.",
    color: "from-green-400 to-emerald-600"
  },
  {
    id: "02",
    tag: "Infrastructure",
    title: "CLOUD MESH SYSTEMS",
    desc: "Decentralized server clusters that self-heal and scale based on real-time traffic surges.",
    color: "from-emerald-500 to-teal-600"
  },
  {
    id: "03",
    tag: "Security",
    title: "QUANTUM-SAFE ENCRYPTION",
    desc: "Hardened security layers designed to withstand the next generation of cryptographic threats.",
    color: "from-green-300 to-green-500"
  }
];

const SolutionProcess = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative min-h-screen bg-[#050505] flex items-center py-12 md:py-22 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-green-500/10 rounded-full blur-[160px] opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 w-full">
        
        {/* --- DESKTOP VIEW (Visible on lg and up) --- */}
        <div className="hidden lg:grid grid-cols-12 gap-12  items-center">
          {/* Left Side: Interactive List */}
          <div className="col-span-5 flex flex-col gap-10">
            {solutions.map((item, index) => (
              <div 
                key={item.id}
                onMouseEnter={() => setActiveIndex(index)}
                className={`group cursor-pointer transition-all duration-500 border-l-2 pl-8 ${
                  activeIndex === index ? 'border-green-500' : 'border-white/10 opacity-30'
                }`}
              >
                <span className={`text-xs font-bold tracking-[0.3em] uppercase mb-2 block ${
                  activeIndex === index ? 'text-green-400' : 'text-gray-500'
                }`}>
                  {item.tag}
                </span>
                <h3 className={` font-black transition-all duration-500 ${
                  activeIndex === index ? 'text-white' : 'text-gray-600'
                }`}>
                  {item.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Right Side: Showcase Box */}
       <div className="col-span-6 relative flex justify-center">
  <div className="relative w-[420px] h-[420px] bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-3xl">
    <div className="absolute inset-0 p-10 flex flex-col justify-end">
      <div className="absolute top-0 right-0 text-[16rem] font-black text-white/3 leading-none select-none">
        {solutions[activeIndex].id}
      </div>

      <div
        key={activeIndex}
        className="relative z-10 animate-in fade-in slide-in-from-bottom-8 duration-700"
      >
        <div
          className={`h-1 w-20 mb-8 bg-gradient-to-r ${solutions[activeIndex].color}`}
        ></div>

        <h6 className="text-gray-300 leading-relaxed lg:text-3xl max-w-sm mb-8 font-light italic">
          "{solutions[activeIndex].desc}"
        </h6>

        <button className="flex items-center gap-4 text-white font-bold group">
          <span className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-green-500 group-hover:border-green-500 transition-all">
            →
          </span>

          <span className="tracking-widest uppercase text-sm">
            Case Study
          </span>
        </button>
      </div>
    </div>
  </div>
</div>
        </div>

        {/* --- MOBILE VIEW (Visible on md and down) --- */}
        <div className="lg:hidden flex flex-col gap-6">
          <div className="mb-8">
            <p className="text-green-500 font-bold tracking-widest text-xs  uppercase mb-2">Capabilities</p>
            <h2 className=" font-black text-white">THE <span className="italic text-green-400">EDGE</span></h2>
          </div>

          {solutions.map((item) => (
            <div 
              key={item.id}
              className="bg-white/5 border border-white/10 rounded-xl p-8 relative overflow-hidden"
            >
              {/* Giant Number Background for Mobile */}
              <div className="absolute -top-10 -right-4 text-8xl font-black text-white/3">
                {item.id}
              </div>

              <span className="text-green-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-3 block">
                {item.tag}
              </span>
              <h2 className=" font-black text-white mb-4 leading-tight">
                {item.title}
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {item.desc}
              </p>
              <button className="text-white text-xs font-bold border-b border-green-500 pb-1">
                LEARN MORE
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SolutionProcess;