import { useNavigate } from 'react-router-dom';
import { Reveal } from '../common/MotionPrimitives';

const DesignFinalCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 md:py-24 bg-[#F7F9FC] overflow-hidden">
      <div className="container relative z-10">
        <Reveal direction="scale" duration={0.65}>
          <div className="border border-[#E8ECF3] bg-white rounded-3xl p-8 md:p-16 text-center shadow-sm">
            <Reveal direction="down" distance={14} delay={0.05} className="flex justify-center mb-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#FFF3E8] rounded-full text-[#F28533] text-xs font-bold tracking-[0.2em] uppercase">
                <span className="w-2 h-2 rounded-full bg-[#F28533]" />
                <span>Design Collaboration</span>
              </span>
            </Reveal>

            <Reveal direction="up" delay={0.12}>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#202B45] tracking-tight leading-tight mb-5">
                Ready to Refresh Your{' '}
                <span className="text-[#0894CC]">User Experience?</span>
              </h2>
            </Reveal>

            <Reveal direction="up" delay={0.18}>
              <p className="max-w-xl mx-auto text-[#667085] text-sm md:text-base leading-relaxed mb-9">
                Whether designing a brand-new product from wireframes or modernizing an existing portal UI, let our design team craft clean, intuitive screens.
              </p>
            </Reveal>

            <Reveal direction="scale" delay={0.24} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#0894CC] hover:bg-[#0679A8] text-white font-semibold text-sm rounded-full shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
              >
                Start a Design Consultation →
              </button>

              <button
                type="button"
                onClick={() => navigate('/services/uiux-design')}
                className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#E6F5FB] hover:text-[#0894CC] border border-[#E8ECF3] text-[#202B45] font-semibold text-sm rounded-full hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
              >
                Explore UI/UX Service Details
              </button>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default DesignFinalCTA;
