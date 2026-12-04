const EngineeringCore = () => {
  const systems = [
    {
      code: 'XRT_01',
      title: 'Frontend Architecture',
      tech: 'React · Next.js · GSAP',
      desc: 'Engineering smooth, high-fidelity interfaces with hardware-accelerated animations and clean component logic.',
    },
    {
      code: 'XRT_02',
      title: 'Backend Core',
      tech: 'Node.js · Express · MongoDB',
      desc: 'Robust API development featuring scalable database schemas and secure data pipelines for global traffic.',
    },
    {
      code: 'XRT_03',
      title: 'Logic & Automation',
      tech: 'FastAPI · Python · LangGraph',
      desc: 'Integrating intelligent workflows and AI modules to automate complex business processes with precision.',
    },
  ];

  return (
    <section className="bg-[#F7F9FC] py-16 md:py-24 border-y border-[#E8ECF3] relative overflow-hidden">
      <div className="container relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <p className="text-[#0894CC] text-xs font-bold tracking-[0.2em] uppercase mb-3">
            Core Architecture
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight mb-4">
            Building The <span className="text-[#0894CC]">Infrastructure</span>
          </h2>
          <div className="h-1 w-16 bg-[#0894CC] rounded-full" />
        </div>

        {/* System Rows */}
        <div className="space-y-4">
          {systems.map((sys, index) => (
            <div
              key={index}
              className="group bg-white border border-[#E8ECF3] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center shadow-xs hover:border-[#0894CC]/50 hover:shadow-md transition-all"
            >
              {/* Technical Code */}
              <div className="shrink-0">
                <span className="px-3.5 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold tracking-wider">
                  {sys.code}
                </span>
              </div>

              {/* Title & Tech Stack */}
              <div className="md:w-1/3">
                <h3 className="text-xl font-bold text-[#202B45] mb-1 group-hover:text-[#0894CC] transition-colors">
                  {sys.title}
                </h3>
                <p className="text-[#0894CC] text-xs font-semibold tracking-wider">
                  {sys.tech}
                </p>
              </div>

              {/* Description */}
              <div className="md:w-1/2">
                <p className="text-[#667085] text-sm leading-relaxed">
                  {sys.desc}
                </p>
              </div>

              {/* Status Indicator */}
              <div className="ml-auto hidden lg:block">
                <div className="w-10 h-10 rounded-full bg-[#F7F9FC] border border-[#E8ECF3] flex items-center justify-center group-hover:border-[#0894CC] group-hover:bg-[#E6F5FB] transition-all">
                  <div className="w-2 h-2 bg-[#0894CC] rounded-full" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringCore;
