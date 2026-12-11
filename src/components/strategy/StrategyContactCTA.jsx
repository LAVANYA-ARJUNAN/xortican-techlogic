import { Link } from 'react-router-dom';
import { Reveal } from '../common/MotionPrimitives';

const StrategyContactCTA = () => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-[#120D24]">
      <div className="container relative z-10 text-center">
        <div className="bg-[#0B0816] border border-white/10 rounded-3xl p-8 sm:p-12 md:p-16 shadow-xs">
          <Reveal direction="down">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-5">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Start Strategic Planning</span>
            </span>
          </Reveal>

          <Reveal direction="up" delay={0.08}>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-5">
              Ready to Plan Your{' '}
              <span className="text-[#A855F7]">Digital Roadmap?</span>
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.14}>
            <p className="max-w-xl mx-auto text-[#9CA3AF] text-sm md:text-base leading-relaxed mb-9">
              Share your product vision or operational challenge with Xortican Techlogic and leave with a clear technical scope and phased delivery plan.
            </p>
          </Reveal>

          <Reveal direction="scale" delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#A855F7] hover:bg-[#9333EA] text-white font-semibold text-sm rounded-full shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)] hover:-translate-y-0.5 transition-all"
            >
              <span>Schedule a Strategy Call →</span>
            </Link>
            <Link
              to="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-[#120D24] hover:bg-[#2D1B4E] text-white hover:text-[#A855F7] font-semibold text-sm border border-white/10 rounded-full transition-all"
            >
              Explore Core Services
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default StrategyContactCTA;
