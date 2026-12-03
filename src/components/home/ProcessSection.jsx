const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    description:
      "We dive deep into your business ecosystem to identify gaps and opportunities. This isn't just a meeting; it's a forensic analysis of your goals.",
    details: ['Market Analysis', 'User Personas', 'Technical Feasibility'],
  },
  {
    number: '02',
    title: 'Digital Architecture',
    description:
      'Before a single line of code is written, we blueprint the entire system. We map out user journeys and scalable infrastructure.',
    details: ['Wireframing', 'System Design', 'Cloud Mapping'],
  },
  {
    number: '03',
    title: 'High-Velocity Dev',
    description:
      'Our engineering team builds with precision. We use agile sprints to deliver functional milestones without compromising on code quality.',
    details: ['Next.js/React', 'API Integration', 'Performance Tuning'],
  },
  {
    number: '04',
    title: 'Quality Assurance',
    description:
      'Every pixel and function is stress-tested. We ensure the product is bulletproof before it ever reaches your audience.',
    details: ['Unit Testing', 'Load Balancing', 'UI/UX Audit'],
  },
];

const ProcessSection = () => {
  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="container">
        
        {/* Header */}
        <div className="mb-14 md:mb-20 text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
            Our Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight mb-4">
            The <span className="text-[#5279D9]">Blueprint</span> to Success
          </h2>
          <p className="text-[#667085] text-base md:text-lg leading-relaxed">
            A structured, transparent delivery process engineered for predictable quality and rapid time-to-market.
          </p>
        </div>

        {/* 4-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="group p-7 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:bg-white hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.1)] transition-all duration-300 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="w-11 h-11 rounded-xl bg-[#EAF0FF] text-[#5279D9] font-bold text-sm flex items-center justify-center group-hover:bg-[#5279D9] group-hover:text-white transition-colors">
                    {step.number}
                  </span>
                  <span className="h-px w-10 bg-[#E8ECF3] group-hover:bg-[#5279D9]/40 transition-colors" />
                </div>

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

export default ProcessSection;
