const EngineeringLifecycle = () => {
  const callouts = [
    { side: 'left', top: '10%', title: 'Edge-Case Logic', desc: 'Handling complex errors with custom middleware protocols.' },
    { side: 'left', top: '60%', title: 'Atomic Design', desc: 'Modular component architecture for 100% reusability.' },
    { side: 'right', top: '25%', title: 'Data Integrity', desc: 'Strict schema validation and real-time sync locks.' },
    { side: 'right', top: '75%', title: 'Cloud Scale', desc: 'Auto-scaling node clusters for zero-downtime updates.' },
  ];

  return (
    <section className="bg-white py-16 md:py-24 relative overflow-hidden">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">
          <p className="text-[#5279D9] text-xs font-bold tracking-[0.2em] uppercase mb-3">
            Architecture Blueprint
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
            System <span className="text-[#5279D9]">Integrity.</span>
          </h2>
          <p className="text-[#667085] text-sm max-w-xl mx-auto">
            Every layer of our engineering stack is built for predictable execution, security, and scalability.
          </p>
        </div>

        {/* Desktop View: Schematic */}
        <div className="hidden md:block relative max-w-5xl mx-auto h-112">
          {/* Central Visual Element */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-80 h-80 border border-[#E8ECF3] bg-[#F7F9FC] rounded-full flex items-center justify-center shadow-xs">
              <div className="w-60 h-60 border border-[#5279D9]/25 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                <div className="w-full h-full border-t-2 border-[#5279D9] rounded-full" />
              </div>
              <div className="absolute font-bold text-[#5279D9] text-2xl tracking-tight">
                XRT CORE
              </div>
            </div>
          </div>

          {callouts.map((item, i) => (
            <div
              key={i}
              className={`absolute w-64 bg-white border border-[#E8ECF3] rounded-2xl p-5 shadow-xs hover:border-[#5279D9]/50 hover:shadow-md transition-all group ${
                item.side === 'left' ? 'left-0 text-left' : 'right-0 text-right'
              }`}
              style={{ top: item.top }}
            >
              <div
                className={`absolute top-1/2 w-16 h-px bg-[#5279D9]/30 group-hover:bg-[#5279D9] transition-all ${
                  item.side === 'left' ? 'left-full ml-2' : 'right-full mr-2'
                }`}
              />
              <h4 className="text-[#202B45] font-bold text-sm mb-1.5 group-hover:text-[#5279D9] transition-colors">
                {item.title}
              </h4>
              <p className="text-[#667085] text-xs leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile View: Vertical Grid */}
        <div className="md:hidden space-y-8">
          <div className="flex justify-center">
            <div className="w-40 h-40 border border-[#E8ECF3] bg-[#F7F9FC] rounded-full flex items-center justify-center relative">
              <div className="w-32 h-32 border border-[#5279D9]/25 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                <div className="w-full h-full border-t-2 border-[#5279D9] rounded-full" />
              </div>
              <div className="absolute font-bold text-[#5279D9] text-sm tracking-tight">
                XRT CORE
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {callouts.map((item, i) => (
              <div key={i} className="border-l-4 border-[#5279D9] bg-[#F7F9FC] rounded-r-xl pl-5 pr-4 py-4">
                <h4 className="text-[#202B45] font-bold text-base mb-1">
                  {item.title}
                </h4>
                <p className="text-[#667085] text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EngineeringLifecycle;
