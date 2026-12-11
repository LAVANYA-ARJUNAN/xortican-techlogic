import { Reveal } from '../common/MotionPrimitives';

const CareerCTA = ({ onGeneralApply }) => {
  return (
    <section className="py-16 md:py-24 bg-white relative overflow-hidden">
      <div className="container relative z-10">
        <div className="relative bg-[#F7F9FC] border border-[#E8ECF3] rounded-3xl p-8 md:p-16 text-center overflow-hidden shadow-[0_12px_40px_rgba(32,43,69,0.04)]">
          <div className="relative z-10">
            <Reveal direction="down">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Open Applications</span>
              </span>
            </Reveal>

            <Reveal direction="up" delay={0.08}>
              <h3 className="font-bold text-[#202B45] mb-5 leading-tight text-3xl md:text-5xl tracking-tight">
                Don’t See an Exact Fit?{' '}
                <span className="text-[#0894CC]">Share Your Profile.</span>
              </h3>
            </Reveal>

            <Reveal direction="up" delay={0.14}>
              <p className="text-[#667085] text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
                We welcome developers, UI/UX designers, and problem-solvers who align with our work at Xortican Techlogic. Send your resume or portfolio for upcoming opportunities.
              </p>
            </Reveal>

            <Reveal direction="scale" delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={onGeneralApply}
                className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] hover:-translate-y-0.5 transition-all shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
              >
                Apply Now →
              </button>

              <a
                href="mailto:hr@xorticantechlogic.com?subject=Career%20Inquiry%20-%20Xortican%20Techlogic"
                className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors text-center"
              >
                Email Our Team
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerCTA;
