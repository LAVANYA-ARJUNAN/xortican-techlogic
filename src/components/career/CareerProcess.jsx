import { hiringProcessSteps } from '../../data/careersData';
import { Clock } from 'lucide-react';

const CareerProcess = () => {
  return (
    <section className="py-16 md:py-24 bg-[#120D24] overflow-hidden border-b border-white/10">
      <div className="container">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Hiring Workflow</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              Our <span className="heading-highlight text-[#A855F7]">Hiring Process</span>
            </h2>
          </div>

          <p className="text-[#9CA3AF] text-base max-w-md leading-relaxed">
            A clear, respectful four-step process focused on your actual work, technical clarity, and team fit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {hiringProcessSteps.map((step) => (
            <div
              key={step.step}
              className="group p-7 bg-[#0B0816] border border-white/10 rounded-2xl hover:bg-[#120D24] hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="px-3 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-wider whitespace-nowrap">
                    Step {step.step}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#120D24] border border-white/10 text-[11px] font-semibold text-[#9CA3AF] whitespace-nowrap">
                    <Clock size={12} className="text-[#A855F7] shrink-0" />
                    {step.duration}
                  </span>
                </div>

                <h3 className="text-lg xl:text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors">
                  {step.title}
                </h3>

                <p className="text-[#9CA3AF] text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CareerProcess;
