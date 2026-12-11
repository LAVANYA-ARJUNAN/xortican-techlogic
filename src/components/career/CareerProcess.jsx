import { hiringProcessSteps } from '../../data/careersData';
import { Clock } from 'lucide-react';
import { Reveal, StaggerGroup, StaggerItem, TimelineProgressLine } from '../common/MotionPrimitives';

const CareerProcess = () => {
  return (
    <section className="py-16 md:py-24 bg-[#120D24] overflow-hidden border-b border-white/10">
      <div className="container">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-16">
          <Reveal direction="left" className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Hiring Workflow</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Our <span className="heading-highlight text-[#A855F7]">Hiring Process</span>
            </h2>
          </Reveal>

          <Reveal direction="right" delay={0.1}>
            <p className="text-[#9CA3AF] text-base max-w-md leading-relaxed">
              A clear, respectful four-step process focused on your actual work, technical clarity, and team fit.
            </p>
          </Reveal>
        </div>

        <div className="relative">
          <TimelineProgressLine className="hidden xl:block absolute top-11 left-[12%] right-[12%] h-px bg-[#E8ECF3] z-0" />
          <StaggerGroup staggerDelay={0.11} className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
            {hiringProcessSteps.map((step, idx) => (
              <StaggerItem
                key={step.step}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                className="h-full"
              >
                <div className="group p-7 bg-[#0B0816] border border-white/10 rounded-2xl hover:-translate-y-1.5 hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                      <span className="px-3 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-wider whitespace-nowrap">
                        Step {step.step}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#120D24] border border-white/10 text-[11px] font-semibold text-[#9CA3AF] whitespace-nowrap">
                        <Clock size={12} className="text-[#A855F7] shrink-0" />
                        {step.duration}
                      </span>
                    </div>

                    <h3 className="text-lg xl:text-xl font-bold text-white leading-snug mb-3 md:min-h-[3.25rem] lg:min-h-0 xl:min-h-[3.25rem] group-hover:text-[#A855F7] transition-colors">
                      {step.title}
                    </h3>

                    <p className="text-[#9CA3AF] text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>

      </div>
    </section>
  );
};

export default CareerProcess;
