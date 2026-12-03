const ProcessSection = () => {
  const steps = [
    { num: '01', title: 'Strategic Audit', desc: 'We deconstruct your current ecosystem to identify technical bottlenecks and hidden growth vectors.' },
    { num: '02', title: 'Architecture', desc: 'Visual logic meets structural engineering. We map out every interaction before writing a single line of code.' },
    { num: '03', title: 'Core Engineering', desc: 'High-velocity development using React and Next.js, built for extreme scalability and speed.' },
    { num: '04', title: 'Global Launch', desc: 'Rigorous stress-testing and optimization to ensure your product dominates the digital landscape.' }
  ];

  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-[#F7F9FC] border-b border-[#E8ECF3]">
      <div className="relative z-10 container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
              Methodology
            </span>
            <h2 className="text-[#202B45] text-3xl md:text-5xl font-bold tracking-tight">
              Engineering <span className="text-[#5279D9]">Workflow.</span>
            </h2>
            <p className="text-[#667085] text-base md:text-lg mt-3 max-w-md">
              A systematic framework designed to transform complex ideas into elite digital products.
            </p>
          </div>

          <span className="text-[#667085] text-xs font-bold uppercase tracking-widest">
            Xortican Method // 2026
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {steps.map((step, i) => (
            <div
              key={i}
              className="group p-8 bg-white border border-[#E8ECF3] rounded-2xl shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.1)] transition-all duration-300 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="px-3 py-1 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold tracking-wider uppercase">
                    Phase {step.num}
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5279D9]/30 group-hover:bg-[#5279D9] transition-colors" />
                </div>

                <h3 className="text-[#202B45] text-xl font-bold mb-3 group-hover:text-[#5279D9] transition-colors">
                  {step.title}
                </h3>

                <p className="text-[#667085] text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
