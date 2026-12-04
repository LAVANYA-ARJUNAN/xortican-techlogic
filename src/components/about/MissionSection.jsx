import { Target, Compass } from 'lucide-react';

const MissionSection = () => {
  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden border-b border-[#E8ECF3]">
      <div className="relative z-10 container">
        {/* Section Header */}
        <div className="mb-12 md:mb-14 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span>Mission &amp; Vision</span>
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight">
            Purpose-Built Software.{' '}
            <span className="text-[#0894CC]">Meaningful Progress.</span>
          </h2>
        </div>

        {/* Two Differentiated Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* MISSION */}
          <div className="bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgba(32,43,69,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#E6F5FB] text-[#0894CC] flex items-center justify-center shrink-0">
                  <Target className="w-6 h-6" />
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest">
                  Our Mission
                </span>
              </div>

              <h3 className="text-2xl font-bold text-[#202B45] mb-4">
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

          {/* VISION */}
          <div className="bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgba(32,43,69,0.04)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#FFF3E8] text-[#F28533] flex items-center justify-center shrink-0">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest">
                  Our Vision
                </span>
                <h3 className="text-xl font-bold text-[#202B45] mb-3">
                  Empower Growth Through Engineering
                </h3>
                <p className="text-[#667085] text-sm leading-relaxed">
                  To empower businesses and institutions with fast, user-friendly websites, custom web applications, and dependable technical support that solve real operational challenges.
                </p>
              </div>
              <div className="pt-5 mt-6 border-t border-[#E8ECF3] text-xs font-semibold uppercase tracking-wider text-[#5279D9]">
                Practical · Reliable · Scalable
              </div>
            </div>

            <div className="bg-white border border-[#E8ECF3] rounded-3xl p-8 shadow-[0_8px_30px_rgba(32,43,69,0.04)] flex flex-col justify-between">
              <div>
                <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-wider mb-5">
                  Our Vision
                </span>
                <h3 className="text-xl font-bold text-[#202B45] mb-3">
                  Setting the Standard for Digital Craft
                </h3>
                <p className="text-[#667085] text-sm leading-relaxed">
                  To be a trusted global technology partner recognized for technical excellence, clean UI/UX design, and digital products built to stand the test of scale.
                </p>
              </div>
              <div className="pt-5 mt-6 border-t border-[#E8ECF3] text-xs font-semibold uppercase tracking-wider text-[#5279D9]">
                Xortican Techlogic // 2026
              </div>

              <h3 className="text-2xl font-bold text-[#202B45] mb-4">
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
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
