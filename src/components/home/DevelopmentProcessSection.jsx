import { ClipboardList, Code2, Compass, Rocket } from 'lucide-react';
import { Reveal } from '../animations/Reveal';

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
    <section className="py-16 md:py-24 bg-[#0B0816] border-b border-white/10 overflow-hidden">
      <div className="container">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-14 md:mb-16">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Our Development Process</span>
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-[42px] font-bold text-white tracking-tight leading-[1.18] mb-4">
              From Idea to <span className="heading-highlight text-[#A855F7]">Reality</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.16}>
            <p className="text-[#9CA3AF] text-base md:text-lg leading-relaxed">
              Our structured development process transforms your ideas into reliable digital solutions through collaboration, innovation and continuous improvement.
            </p>
          </Reveal>
        </div>

        {/* 4 Connected Process Cards / Horizontal Timeline */}
        <div className="relative">
          {/* Desktop Horizontal Connector Line */}
          <Reveal
            direction="fade"
            delay={0.2}
            aria-hidden="true"
            className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-px bg-gradient-to-r from-[#8B5CF6]/40 via-[#A855F7]/60 to-[#22D3EE]/40 z-0"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <Reveal
                  key={step.number}
                  direction={idx % 2 === 0 ? 'left' : 'right'}
                  delay={idx * 0.1}
                  className="h-full"
                >
                  <div className="group h-full glass-card rounded-2xl p-7 shadow-[0_10px_28px_rgba(0,0,0,0.4)] hover:-translate-y-1.5 hover:border-[#A855F7]/60 hover:shadow-[0_16px_38px_rgba(168,85,247,0.22)] transition-all duration-300 flex flex-col">
                    {/* Step Icon & Number */}
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center group-hover:bg-[#A855F7] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        <Icon className="w-5 h-5" strokeWidth={1.85} />
                      </div>
                      <span className="text-xs font-bold text-[#22D3EE] bg-[#16243B] px-3 py-1 rounded-full tabular-nums group-hover:scale-110 transition-transform duration-300">
                        {step.number}
                      </span>
                    </div>

                    {/* Step Title */}
                    <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-[#A855F7] transition-colors duration-300">
                      {step.title}
                    </h3>

                    {/* Step Description */}
                    <p className="text-[#9CA3AF] text-sm md:text-[15px] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevelopmentProcessSection;
