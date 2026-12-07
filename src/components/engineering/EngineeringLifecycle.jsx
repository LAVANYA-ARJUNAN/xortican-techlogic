const LEFT_CALLOUTS = [
  {
    title: 'Role-Based Auth & APIs',
    desc: 'JWT authentication, permission guards, and validated REST endpoint contracts.',
  },
  {
    title: 'Modular React UI',
    desc: 'Clean, reusable component libraries built for responsive multi-screen fidelity.',
  },
  {
    title: 'Payment & Email APIs',
    desc: 'Verified payment gateway hooks, notification triggers, and third-party syncs.',
  },
];

const RIGHT_CALLOUTS = [
  {
    title: 'Structured Data Layer',
    desc: 'Normalized PostgreSQL and MongoDB schemas with predictable input validation.',
  },
  {
    title: 'Cloud & CI/CD Ready',
    desc: 'Dockerized deployments, GitHub Actions pipelines, and scheduled backups.',
  },
  {
    title: 'Automated QA & Testing',
    desc: 'Playwright, Jest, and ESLint verification before every production release.',
  },
];

const EngineeringLifecycle = () => {
  const allCallouts = [...LEFT_CALLOUTS, ...RIGHT_CALLOUTS];

  return (
    <section className="bg-white py-16 md:py-24 relative overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-14 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span>Architecture &amp; Integration</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
            System <span className="text-[#0894CC]">Architecture.</span>
          </h2>
          <p className="text-[#667085] text-sm md:text-base max-w-xl mx-auto">
            Every layer—from UI components and API validation to third-party payment or email integrations—connects cleanly.
          </p>
        </div>

        {/* Desktop Schematic: 3 Left + Central Core + 3 Right (All Left-Aligned Text) */}
        <div className="hidden md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-6 lg:gap-10 items-center max-w-6xl mx-auto">
          <div className="space-y-4">
            {LEFT_CALLOUTS.map((item) => (
              <div
                key={item.title}
                className="relative bg-white border border-[#E8ECF3] rounded-2xl p-5 shadow-xs hover:border-[#0894CC]/50 hover:shadow-md transition-all group text-left"
              >
                <div className="hidden lg:block absolute top-1/2 left-full ml-2 w-8 h-px bg-[#0894CC]/30 group-hover:bg-[#0894CC] transition-colors" />
                <h3 className="text-[#202B45] font-bold text-sm mb-1.5 group-hover:text-[#0894CC] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#667085] text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-center px-2">
            <div className="relative w-64 h-64 lg:w-80 lg:h-80 border border-[#E8ECF3] bg-[#F7F9FC] rounded-full flex items-center justify-center shadow-xs shrink-0">
              <div className="w-48 h-48 lg:w-60 lg:h-60 border border-[#0894CC]/25 rounded-full flex items-center justify-center animate-[spin_20s_linear_infinite]">
                <div className="w-full h-full border-t-2 border-[#0894CC] rounded-full" />
              </div>
              <div className="absolute text-center">
                <span className="font-bold text-[#0894CC] text-lg lg:text-xl tracking-tight block">
                  XORTICAN
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#667085]">
                  Full-Stack Core
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {RIGHT_CALLOUTS.map((item) => (
              <div
                key={item.title}
                className="relative bg-white border border-[#E8ECF3] rounded-2xl p-5 shadow-xs hover:border-[#0894CC]/50 hover:shadow-md transition-all group text-left"
              >
                <div className="hidden lg:block absolute top-1/2 right-full mr-2 w-8 h-px bg-[#0894CC]/30 group-hover:bg-[#0894CC] transition-colors" />
                <h3 className="text-[#202B45] font-bold text-sm mb-1.5 group-hover:text-[#0894CC] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[#667085] text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile View */}
        <div className="md:hidden space-y-4">
          {allCallouts.map((item) => (
            <div
              key={item.title}
              className="border-l-4 border-[#0894CC] bg-[#F7F9FC] rounded-r-xl pl-5 pr-4 py-4 text-left"
            >
              <h3 className="text-[#202B45] font-bold text-base mb-1">{item.title}</h3>
              <p className="text-[#667085] text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EngineeringLifecycle;
