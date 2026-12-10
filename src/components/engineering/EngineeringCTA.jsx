import { Link } from 'react-router-dom';
import { Reveal } from '../common/MotionPrimitives';

const EngineeringCTA = () => {
  return (
    <section className="relative py-16 md:py-24 bg-[#F7F9FC] overflow-hidden">
      <div className="container relative z-10 text-center">
        <div className="bg-white border border-[#E8ECF3] rounded-3xl p-8 sm:p-12 md:p-16 shadow-xs">
          <Reveal direction="down">
            <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 bg-[#FFF3E8] rounded-full">
              <span className="w-2 h-2 bg-[#F28533] rounded-full" />
              <span className="text-[#F28533] text-xs font-bold tracking-[0.2em] uppercase">
                Build With Xortican
              </span>
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#202B45] tracking-tight leading-tight mb-5">
              Ready to Engineer Your{' '}
              <span className="text-[#0894CC]">Next Platform?</span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.14}>
            <p className="max-w-xl mx-auto text-[#667085] text-sm md:text-base leading-relaxed mb-9">
              Share your application requirements, portal goals, or technical roadmap with our Coimbatore engineering team.
            </p>
          </Reveal>

          <Reveal direction="scale" delay={0.2} className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0894CC] hover:bg-[#0679A8] text-white font-semibold text-sm rounded-full shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] hover:-translate-y-0.5 transition-all"
            >
              <span>Start Engineering Consultation →</span>
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-white hover:bg-[#E6F5FB] text-[#202B45] hover:text-[#0894CC] font-semibold text-sm border border-[#E8ECF3] rounded-full transition-all"
            >
              View Live Projects
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default EngineeringCTA;
