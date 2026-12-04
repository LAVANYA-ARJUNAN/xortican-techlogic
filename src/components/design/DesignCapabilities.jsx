const DesignCapabilities = () => {
  const steps = [
    {
      label: 'Phase 01',
      title: 'Archetype',
      desc: 'Wireframing the user flow and information architecture.',
    },
    {
      label: 'Phase 02',
      title: 'Visual DNA',
      desc: 'Establishing typography, color semantics, and brand voices.',
    },
    {
      label: 'Phase 03',
      title: 'High Fidelity',
      desc: 'Developing pixel-perfect interfaces with interactive logic.',
    },
  ];

  return (
    <section className="bg-[#F7F9FC] py-16 md:py-24 border-y border-[#E8ECF3] relative overflow-hidden">
      <div className="container relative z-10">
        <div className="mb-14 text-center">
          <p className="text-[#0894CC] text-xs font-bold tracking-[0.2em] uppercase mb-3">
            Execution Path
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
            From Draft To <span className="text-[#0894CC]">Reality.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-[#E8ECF3] -z-10" />

          {steps.map((step, i) => (
            <div
              key={i}
              className="group relative bg-white border border-[#E8ECF3] rounded-2xl p-8 md:p-10 shadow-xs hover:border-[#0894CC]/50 hover:shadow-md transition-all duration-300"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-semibold tracking-wider uppercase mb-6">
                {step.label}
              </span>

              {/* Clean Geometric Icon */}
              <div className="w-12 h-12 mb-6 relative">
                <div className="absolute inset-0 border-2 border-[#0894CC]/25 rounded-xl rotate-45 group-hover:rotate-90 transition-transform duration-500" />
                <div className="absolute inset-2 border-2 border-[#0894CC] rounded-lg -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
              </div>

              <h5 className="text-xl font-bold text-[#202B45] mb-3 group-hover:text-[#0894CC] transition-colors">
                {step.title}
              </h5>
              <p className="text-[#667085] text-sm leading-relaxed">
                {step.desc}
              </p>

              {/* Number Background */}
              <div className="absolute bottom-4 right-6 text-5xl font-bold text-[#F7F9FC] pointer-events-none group-hover:text-[#E6F5FB] transition-colors">
                0{i + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DesignCapabilities;
