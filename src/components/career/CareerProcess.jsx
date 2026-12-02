import { hiringProcessSteps } from '../../data/careersData';
import { Clock } from 'lucide-react';

const CareerProcess = () => {
  return (
    <section className="md:py-24 py-16 bg-[#050505] text-white overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <h2 className="text-xs font-bold tracking-[0.5em] text-green-500 uppercase mb-4">
            Hiring Workflow
          </h2>
          <h3 className="xl:text-4xl lg:text-5xl md:text-4xl text-3xl font-black uppercase tracking-tighter">
            The <span className="text-gray-500">Blueprint</span> to Join Us
          </h3>
        </div>

        {/* 4-Column Process Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {hiringProcessSteps.map((step) => (
            <div
              key={step.step}
              className="group p-7 xl:p-8 bg-[#0C0C0C] border border-white/10 rounded-sm hover:border-green-500/50 transition-colors duration-300 flex flex-col justify-between h-full"
            >
              <div>
                {/* Top Bar: Step Tag & Duration */}
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="text-sm font-black uppercase tracking-widest text-green-400 whitespace-nowrap">
                    Step {step.step}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/10 text-[10px] font-bold uppercase tracking-widest text-gray-400 whitespace-nowrap">
                    <Clock size={11} className="text-green-400 shrink-0" />
                    {step.duration}
                  </span>
                </div>

                {/* Title */}
                <h4 className="text-xl font-black text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                  {step.title}
                </h4>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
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
