import { Target, Compass } from 'lucide-react';

const MissionSection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#120D24] overflow-hidden border-b border-white/10">
      <div className="relative z-10 container">
        {/* Section Header */}
        <div className="mb-12 md:mb-14 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
            <span>Mission &amp; Vision</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            Purpose-Built Software.{' '}
            <span className="heading-highlight text-[#A855F7]">Meaningful Progress.</span>
          </h2>
        </div>

        {/* Two Differentiated Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* MISSION */}
          <div className="bg-[#0B0816] border border-white/10 rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#2D1B4E] text-[#A855F7] flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6" />
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest">
                  Our Mission
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Architecting High-Performance Digital Products
              </h3>

              <p className="text-[#9CA3AF] text-base leading-relaxed">
                At Xortican Techlogic, our mission is to turn business requirements into clean, dependable software—blending structured product strategy, intuitive UI/UX design, and full-stack engineering so organizations can streamline operations and launch products with confidence.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#A855F7]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-white">
                Xortican Techlogic · Engineering Discipline
              </span>
            </div>
          </div>

          {/* VISION */}
          <div className="bg-[#0B0816] border border-white/10 rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#16243B] text-[#22D3EE] flex items-center justify-center shrink-0">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest">
                  Our Vision
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Modernizing Operations Through Intelligent Technology
              </h3>

              <p className="text-[#9CA3AF] text-base leading-relaxed">
                Our vision is to empower businesses—from growing regional enterprises in India to international teams—to adopt modern web, cloud, and AI capabilities as accessible, everyday business infrastructure rather than distant technical experiments.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span className="text-xs font-semibold uppercase tracking-wider text-white">
                Sustainable Digital Modernization
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
