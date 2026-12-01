import { useState } from 'react';
import { hiringProcessSteps, candidateFaqs } from '../../data/careersData';
import { CheckCircle2, ChevronDown, Clock } from 'lucide-react';

const CareerProcess = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section className="relative py-20 md:py-28 bg-[#070707] overflow-hidden border-t border-white/5">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-green-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest mb-4">
            Candidate Journey // Zero Fluff
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight mb-6">
            TRANSPARENT, FAST & <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-green-400 to-emerald-500">
              RESPECTFUL INTERVIEWS
            </span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            We know what it feels like to be ghosted or asked trivial trivia questions. Our process is designed by engineers, for engineers: respectful, rapid, and centered on real craft.
          </p>
        </div>

        {/* Process Timeline Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative mb-24 items-stretch">
          {hiringProcessSteps.map((step, idx) => (
            <div
              key={step.step}
              className="group relative p-6 xl:p-8 bg-white/[0.02] border border-white/10 rounded-sm hover:border-green-500/50 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between h-full"
            >
              {/* Top Bar with Step & Duration */}
              <div className="flex flex-col">
                <div className="flex items-center justify-between gap-2 mb-6 min-h-[2rem]">
                  <span className="text-xl xl:text-2xl font-black font-mono text-green-500 whitespace-nowrap shrink-0">
                    Step {step.step}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xs bg-black/60 border border-white/10 text-[10px] font-mono text-gray-400 whitespace-nowrap shrink-0">
                    <Clock size={11} className="text-green-400 shrink-0" />
                    {step.duration}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-green-300 transition-colors lg:min-h-[3.5rem]">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed font-light">
                  {step.description}
                </p>
              </div>

              {/* Step indicator footer */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                <span>Phase {idx + 1} of 4</span>
                <CheckCircle2 size={14} className="text-green-500 shrink-0" />
              </div>
            </div>
          ))}
        </div>

        {/* Candidate FAQ Accordion */}
        <div className="max-w-4xl mx-auto pt-10 border-t border-white/10">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-white uppercase italic tracking-tight">
              Frequently Asked Questions
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm mt-2">
              Everything you need to know about working and interviewing at Xortican.
            </p>
          </div>

          <div className="space-y-4">
            {candidateFaqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="border border-white/10 bg-white/[0.02] rounded-sm transition-colors overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold text-white flex items-center gap-3">
                      <span className="text-green-400 font-mono text-xs">Q0{index + 1}.</span>
                      {faq.question}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`text-gray-400 transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-180 text-green-400' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-gray-400 leading-relaxed border-t border-white/5 animate-in fade-in duration-200">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default CareerProcess;
