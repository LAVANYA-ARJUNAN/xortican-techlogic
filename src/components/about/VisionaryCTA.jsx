import { Link } from 'react-router-dom';
import { Reveal } from '../common/MotionPrimitives';

const VisionaryCTA = () => {
  return (
    <section className="relative py-16 md:py-24 bg-white overflow-hidden">
      <div className="container">
        <div className="relative border border-[#E8ECF3] bg-[#F7F9FC] p-8 sm:p-12 md:p-16 overflow-hidden rounded-3xl text-center shadow-[0_12px_40px_rgba(32,43,69,0.04)]">
          <div className="relative z-10 flex flex-col items-center">
            <Reveal direction="down">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Start a Project</span>
              </span>
            </Reveal>

            <Reveal direction="up" delay={0.08}>
              <h2 className="text-3xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight max-w-3xl">
                Let&apos;s Build Something{' '}
                <span className="text-[#0894CC]">Meaningful Together.</span>
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.14}>
              <p className="mt-6 text-[#667085] text-base md:text-lg max-w-2xl leading-relaxed">
                Have an idea or a business challenge? Let&apos;s discuss how technology can help turn your vision into a practical digital solution.
              </p>
            </Reveal>

            <Reveal direction="scale" delay={0.2} className="mt-10 flex flex-col sm:flex-row gap-4 items-center w-full sm:w-auto justify-center">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-3.5 bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] hover:-translate-y-0.5 transition-all shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] text-center"
              >
                Get in Touch →
              </Link>

              <Link
                to="/services"
                className="w-full sm:w-auto px-8 py-3.5 bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] transition-colors text-center"
              >
                Explore Our Services
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionaryCTA;
