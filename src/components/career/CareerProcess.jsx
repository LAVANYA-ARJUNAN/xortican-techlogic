import { hiringProcessSteps } from '../../data/careersData';
import { Clock } from 'lucide-react';

const CareerProcess = () => {
  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-16">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Hiring Workflow</span>
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
              Our <span className="text-[#0894CC]">Hiring Process</span>
            </h2>
          </div>

          <p className="text-[#667085] text-base max-w-md leading-relaxed">
            A clear, respectful four-step process focused on your actual work, technical clarity, and team fit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {hiringProcessSteps.map((step) => (
            <div
              key={step.step}
              className="group p-7 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:bg-white hover:border-[#0894CC]/50 hover:shadow-[0_14px_34px_rgba(8,148,204,0.1)] transition-all duration-300 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                  <span className="px-3 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-wider whitespace-nowrap">
                    Step {step.step}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E8ECF3] text-[11px] font-semibold text-[#667085] whitespace-nowrap">
                    <Clock size={12} className="text-[#0894CC] shrink-0" />
                    {step.duration}
                  </span>
                </div>

                <h3 className="text-lg xl:text-xl font-bold text-[#202B45] leading-snug mb-3 md:min-h-[3.25rem] lg:min-h-0 xl:min-h-[3.25rem] group-hover:text-[#0894CC] transition-colors">
                  {step.title}
                </h3>

                <p className="text-[#667085] text-sm leading-relaxed">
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
