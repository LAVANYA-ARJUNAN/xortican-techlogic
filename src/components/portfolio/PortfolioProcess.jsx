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
    <section className="bg-[#120D24] overflow-hidden py-16 md:py-24 border-b border-white/10">
      <div className="container">
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            The <span className="heading-highlight text-[#22D3EE]">Blueprint</span> Behind Every Project
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="group p-7 bg-[#0B0816] border border-white/10 rounded-2xl hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col justify-between h-full"
            >
              <div>
                <span className="inline-flex w-10 h-10 rounded-xl bg-[#2D1B4E] text-[#A855F7] font-bold text-sm items-center justify-center mb-6 group-hover:bg-[#A855F7] group-hover:text-white transition-colors">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors">
                  {step.title}
                </h3>
                <p className="text-[#9CA3AF] text-sm leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              <ul className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                {step.details.map((detail) => (
                  <li
                    key={detail}
                    className="text-[11px] font-medium bg-[#120D24] border border-white/10 px-3 py-1 rounded-full text-[#9CA3AF]"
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
