import { ClipboardList, Code2, Compass, Rocket } from 'lucide-react';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand project goals and requirements.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Define strategy, design and development roadmap.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build scalable and user-friendly solutions.',
    icon: Code2,
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Complete the solution and provide ongoing support.',
    icon: Rocket,
  },
];

const DevelopmentProcessSection = () => {
  return (
    <section className="py-20 md:py-24 lg:py-28 bg-white border-b border-[#E6EAF2]">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-16">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#F5F7FC] border border-[#E6EAF2] text-[#4263EB] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
            Our Development Process
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-[#172033] tracking-tight leading-[1.18] mb-4">
            From Idea to Reality
          </h2>
          <p className="text-[#687386] text-base md:text-lg leading-relaxed">
            Our structured development process transforms your ideas into reliable digital solutions through collaboration, innovation and continuous improvement.
          </p>
        </div>

        {/* 4 Connected Process Cards / Horizontal Timeline */}
        <div className="relative">
          {/* Desktop Horizontal Connector Line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-px bg-[#E6EAF2] z-0"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group bg-white border border-[#E6EAF2] rounded-2xl p-7 shadow-[0_4px_20px_rgba(23,32,51,0.03)] hover:-translate-y-1 hover:border-[#4263EB]/40 hover:shadow-[0_16px_32px_-12px_rgba(66,99,235,0.14)] transition-all duration-300 flex flex-col"
                >
                  {/* Step Icon & Number */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#F5F7FC] border border-[#E6EAF2] text-[#4263EB] flex items-center justify-center group-hover:bg-[#4263EB] group-hover:text-white group-hover:border-[#4263EB] transition-colors duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.85} />
                    </div>
                    <span className="text-xs font-bold text-[#4263EB] bg-[#F5F7FC] border border-[#E6EAF2] px-3 py-1 rounded-full tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-xl font-bold text-[#172033] mb-2.5 group-hover:text-[#4263EB] transition-colors duration-300">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-[#687386] text-sm md:text-[15px] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentProcessSection;
