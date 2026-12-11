import { Target, Compass } from 'lucide-react';
import { Reveal } from '../common/MotionPrimitives';

const MissionSection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#120D24] overflow-hidden border-b border-white/10">
      <div className="relative z-10 container">
        {/* Section Header */}
        <div className="mb-12 md:mb-14 text-center max-w-2xl mx-auto">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>Mission &amp; Vision</span>
            </span>
          </Reveal>
          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight">
              Purpose-Built Software.{' '}
              <span className="text-[#0894CC]">Meaningful Progress.</span>
            </h2>
          </Reveal>
        </div>

        {/* Two Differentiated Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* MISSION */}
          <Reveal direction="left" className="h-full">
            <div className="bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgba(32,43,69,0.04)] hover:bg-white hover:border-[#0894CC]/40 transition-all duration-300 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center shrink-0">
                    <Target className="w-6 h-6" />
                  </div>
                  <span className="px-3.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest">
                    Our Mission
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#202B45] leading-snug mb-4 lg:min-h-[6.25rem] xl:min-h-[4.25rem]">
                  Architecting High-Performance Digital Products
                </h3>

                <p className="text-[#667085] text-base leading-relaxed">
                  At Xortican Techlogic, our mission is to turn business requirements into clean, dependable software—blending structured product strategy, intuitive UI/UX design, and full-stack engineering so organizations can streamline operations and launch products with confidence.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8ECF3] flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#0894CC]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#202B45]">
                  Xortican Techlogic · Engineering Discipline
                </span>
              </div>
            </div>
          </Reveal>

          {/* VISION */}
          <Reveal direction="right" delay={0.1} className="h-full">
            <div className="bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgba(32,43,69,0.04)] hover:bg-white hover:border-[#F28533]/40 transition-all duration-300 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-[#FFF3E8] text-[#F28533] flex items-center justify-center shrink-0">
                    <Compass className="w-6 h-6" />
                  </div>
                  <span className="px-3.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest">
                    Our Vision
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-[#202B45] leading-snug mb-4 lg:min-h-[6.25rem] xl:min-h-[4.25rem]">
                  Modernizing Operations Through Intelligent Technology
                </h3>

                <p className="text-[#667085] text-base leading-relaxed">
                  Our vision is to empower businesses—from growing regional enterprises in India to international teams—to adopt modern web, cloud, and AI capabilities as accessible, everyday business infrastructure rather than distant technical experiments.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#E8ECF3] flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-[#202B45]">
                  Sustainable Digital Modernization
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
