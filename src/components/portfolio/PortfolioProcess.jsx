const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Brief & Discovery',
    description:
      'We start by understanding your brand, goals, audience, and competitive landscape. No assumptions — only forensic clarity.',
    details: ['Requirements Workshop', 'Competitor Audit', 'User Research'],
  },
  {
    number: '02',
    title: 'Architecture & Design',
    description:
      'From information architecture to high-fidelity prototypes, we blueprint every pixel and system before writing code.',
    details: ['Wireframes', 'Design System', 'Prototype Testing'],
  },
  {
    number: '03',
    title: 'Engineering & Build',
    description:
      'Our engineers build with precision using modern stacks. Agile sprints. Continuous integration. No technical debt.',
    details: ['Agile Sprints', 'Code Reviews', 'CI/CD Pipeline'],
  },
  {
    number: '04',
    title: 'Launch & Scale',
    description:
      'Go-live is just the beginning. We monitor, optimize, and scale your product as it grows in the real world.',
    details: ['Performance Audit', 'Monitoring', 'Growth Optimization'],
  },
];

const PortfolioProcess = () => {
  return (
    <section className="bg-white overflow-hidden py-16 md:py-24 border-b border-[#E8ECF3]">
      <div className="container">
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
            The <span className="text-[#5279D9]">Blueprint</span> Behind Every Project
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="group p-7 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:bg-white hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.1)] transition-all duration-300 flex flex-col justify-between h-full"
            >
              <div>
                <span className="inline-flex w-10 h-10 rounded-xl bg-[#EAF0FF] text-[#5279D9] font-bold text-sm items-center justify-center mb-6 group-hover:bg-[#5279D9] group-hover:text-white transition-colors">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-[#202B45] mb-3 group-hover:text-[#5279D9] transition-colors">
                  {step.title}
                </h3>
                <p className="text-[#667085] text-sm leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2 pt-4 border-t border-[#E8ECF3]">
                {step.details.map((detail) => (
                  <li
                    key={detail}
                    className="text-[11px] font-medium bg-white border border-[#E8ECF3] px-3 py-1 rounded-full text-[#667085]"
                  >
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioProcess;
