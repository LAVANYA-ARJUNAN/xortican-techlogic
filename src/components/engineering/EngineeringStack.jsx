const EngineeringStack = () => {
  const stack = [
    { name: 'Node.js', category: 'Runtime', level: '98%' },
    { name: 'MongoDB', category: 'Database', level: '95%' },
    { name: 'Next.js', category: 'Frontend', level: '99%' },
    { name: 'Express', category: 'Backend', level: '96%' },
    { name: 'FastAPI', category: 'AI Logic', level: '92%' },
    { name: 'Docker', category: 'DevOps', level: '90%' },
  ];

  return (
    <section className="bg-[#F7F9FC] py-16 md:py-24 overflow-hidden border-t border-[#E8ECF3]">
      {/* Continuous Ticker */}
      <div className="flex whitespace-nowrap border-b border-[#E8ECF3] pb-10 mb-16">
        <div className="flex animate-[marquee_30s_linear_infinite] gap-12 items-center">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-6">
              <span className="text-[#667085] text-xs font-semibold uppercase tracking-widest">
                System Status: Optimal
              </span>
              <div className="w-2 h-2 bg-[#0894CC] rounded-full" />
              <span className="text-[#667085] text-xs font-semibold uppercase tracking-widest">
                Latency: 24ms
              </span>
              <div className="w-2 h-2 bg-[#E8ECF3] rounded-full" />
              <span className="text-[#667085] text-xs font-semibold uppercase tracking-widest">
                Security: Encrypted
              </span>
              <div className="w-2 h-2 bg-[#0894CC] rounded-full" />
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-end">
          {/* Left: Content */}
          <div>
            <p className="text-[#0894CC] text-xs font-bold tracking-[0.2em] uppercase mb-3">
              Stack Configuration
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight mb-6">
              Engineered To <span className="text-[#0894CC]">Scale.</span>
            </h2>
            <p className="text-[#667085] text-sm md:text-base leading-relaxed max-w-md">
              Our engineering philosophy is built on the MERN stack—prioritizing non-blocking I/O,
              asynchronous data processing, and modular architecture.
            </p>
          </div>

          {/* Right: Technical Progress Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stack.map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-[#E8ECF3] bg-white shadow-xs hover:border-[#0894CC]/50 hover:shadow-md transition-all group"
              >
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[#0894CC] text-xs font-semibold uppercase tracking-wider">
                    {item.category}
                  </span>
                  <span className="text-[#202B45] text-xs font-bold">{item.level}</span>
                </div>
                <h4 className="text-[#202B45] font-bold text-base mb-4">{item.name}</h4>
                <div className="w-full h-1.5 bg-[#E6F5FB] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0894CC] rounded-full transition-all duration-700"
                    style={{ width: item.level }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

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
