import { useNavigate } from 'react-router-dom';
import { Reveal } from '../common/MotionPrimitives';

const PortfolioCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-24 bg-[#0B0816] overflow-hidden">
      <div className="container">
        <div className="relative border border-white/10 bg-[#120D24] p-10 md:p-20 overflow-hidden rounded-3xl text-center shadow-[0_12px_40px_rgba(0,0,0,0.05)]">
          <div className="relative z-10 flex flex-col items-center">
            <Reveal direction="down">
              <span className="px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6 inline-block">
                Your Project Is Next
              </span>
            </Reveal>

            <Reveal direction="up" delay={0.08}>
              <h2 className="text-3xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight max-w-3xl">
                Have a Project in Mind?{' '}
                <span className="text-[#0894CC]">Let&apos;s Build It Together.</span>
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.14}>
              <p className="mt-6 text-[#667085] text-base md:text-lg max-w-xl leading-relaxed">
                Whether you&apos;re a startup launching your first product or an enterprise modernizing legacy systems — we have the precision, process, and passion to deliver.
              </p>
            </Reveal>

            <Reveal direction="scale" delay={0.2} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-8 py-3.5 cursor-pointer bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] hover:-translate-y-0.5 transition-all shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
              >
                Start a Project →
              </button>

              <button
                type="button"
                onClick={() => document.getElementById('portfolio-work')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto cursor-pointer px-8 py-3.5 bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
              >
                Browse All Projects ↑
              </button>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioCTA;
