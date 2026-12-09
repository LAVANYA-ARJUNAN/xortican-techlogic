import { ClipboardList, Code2, Compass, Rocket } from 'lucide-react';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We study your business goals, target users, and technical requirements to uncover opportunities and set a clear project scope.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Plan',
    description:
      'We define the product strategy, system architecture, UI wireframes, and delivery roadmap so every milestone stays well aligned.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'We build scalable, responsive, and user-friendly applications using clean code standards, modern stacks, and thorough QA testing.',
    icon: Code2,
  },
  {
    number: '04',
    title: 'Deliver',
    description:
      'We deploy your solution smoothly with performance tuning, security verification, team handover, and dependable ongoing support.',
    icon: Rocket,
  },
];

const DevelopmentProcessSection = () => {
  return (
    <section className="py-16 md:py-24 bg-[#F7F9FC] border-b border-[#E8ECF3] overflow-hidden">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span>Our Development Process</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-[#202B45] tracking-tight leading-[1.18] mb-4">
            From Idea to <span className="text-[#0894CC]">Reality</span>
          </h2>
          <p className="text-[#667085] text-base md:text-lg leading-relaxed">
            Our structured development process transforms your ideas into reliable digital solutions through collaboration, innovation and continuous improvement.
          </p>
        </div>

        {/* 4 Connected Process Cards / Horizontal Timeline */}
        <div className="relative">
          {/* Desktop Horizontal Connector Line */}
          <div
            aria-hidden="true"
            className="hidden xl:block absolute top-14 left-[12%] right-[12%] h-px bg-[#E8ECF3] z-0"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {PROCESS_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="group bg-white border border-[#E8ECF3] rounded-2xl p-7 shadow-[0_6px_24px_rgba(32,43,69,0.04)] hover:-translate-y-1 hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.12)] transition-all duration-300 flex flex-col h-full"
                >
                  {/* Step Icon & Number */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center group-hover:bg-[#0894CC] group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" strokeWidth={1.85} />
                    </div>
                    <span className="text-xs font-bold text-[#F28533] bg-[#FFF3E8] px-3 py-1 rounded-full tabular-nums">
                      {step.number}
                    </span>
                  </div>

                  {/* Step Title */}
                  <h3 className="text-xl font-bold text-[#202B45] mb-2.5 group-hover:text-[#0894CC] transition-colors duration-300">
                    {step.title}
                  </h3>

                  {/* Step Description */}
                  <p className="text-[#667085] text-sm md:text-[15px] leading-relaxed">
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
