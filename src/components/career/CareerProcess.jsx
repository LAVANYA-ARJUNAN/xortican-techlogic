import { hiringProcessSteps } from '../../data/careersData';
import { Clock } from 'lucide-react';

const CareerProcess = () => {
  return (
    <section className="py-16 md:py-24 bg-white overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        
        <div className="mb-14 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
            Hiring Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight">
            The <span className="text-[#5279D9]">Blueprint</span> to Join Us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {hiringProcessSteps.map((step) => (
            <div
              key={step.step}
              className="group p-7 bg-[#F7F9FC] border border-[#E8ECF3] rounded-2xl hover:bg-white hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.1)] transition-all duration-300 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="text-sm font-bold uppercase tracking-wider text-[#5279D9] whitespace-nowrap">
                    Step {step.step}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E8ECF3] text-[11px] font-semibold text-[#667085] whitespace-nowrap">
                    <Clock size={12} className="text-[#5279D9] shrink-0" />
                    {step.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#202B45] mb-3 group-hover:text-[#5279D9] transition-colors">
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
