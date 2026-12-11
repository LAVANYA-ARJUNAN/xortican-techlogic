import { useNavigate } from 'react-router-dom';
import { Reveal, StaggerGroup, StaggerItem } from '../common/MotionPrimitives';

const AIDataFinalCTA = () => {
  const navigate = useNavigate();

  return (
    <section className="relative py-16 md:py-24 bg-[#120D24] overflow-hidden">
      <div className="container relative z-10 text-center">
        <Reveal direction="scale" duration={0.65}>
          <div className="border border-white/10 bg-[#0B0816] rounded-3xl p-8 md:p-16 shadow-sm relative">
            <div className="mb-8">
              <Reveal direction="down" distance={14} delay={0.05}>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                  <span>AI &amp; Data Consultation</span>
                </span>
              </Reveal>
              <Reveal direction="up" delay={0.12}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-5">
                  Ready To <span className="text-[#A855F7]">Automate?</span>
                </h2>
              </Reveal>
              <Reveal direction="up" delay={0.18}>
                <p className="max-w-lg mx-auto text-[#9CA3AF] text-sm md:text-base leading-relaxed mb-10">
                  Turn scattered operational data into practical dashboards and intelligent workflows built for your business.
                </p>
              </Reveal>
            </div>

            <Reveal direction="scale" delay={0.22} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#A855F7] hover:bg-[#9333EA] text-white font-semibold text-sm rounded-full shadow-sm hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
              >
                Discuss an AI Project →
              </button>

              <button
                type="button"
                onClick={() => navigate('/services')}
                className="w-full sm:w-auto px-8 py-3.5 bg-[#120D24] hover:bg-[#2D1B4E] border border-white/10 text-white font-semibold text-sm rounded-full hover:-translate-y-0.5 active:scale-[0.98] transition-all cursor-pointer"
              >
                Explore All Services
              </button>
            </Reveal>

            <StaggerGroup staggerDelay={0.08} className="mt-12 pt-8 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
              <StaggerItem direction="up">
                <p className="text-[#9CA3AF] text-[10px] font-semibold uppercase tracking-wider">Engineering Hub</p>
                <p className="text-white text-xs font-bold">Gandhipuram, Coimbatore</p>
              </StaggerItem>
              <StaggerItem direction="up">
                <p className="text-[#9CA3AF] text-[10px] font-semibold uppercase tracking-wider">Backend Core</p>
                <p className="text-[#A855F7] text-xs font-bold">Python &amp; FastAPI</p>
              </StaggerItem>
              <StaggerItem direction="up">
                <p className="text-[#9CA3AF] text-[10px] font-semibold uppercase tracking-wider">Data Privacy</p>
                <p className="text-white text-xs font-bold">Scoped &amp; Access-Controlled</p>
              </StaggerItem>
              <StaggerItem direction="up">
                <p className="text-[#9CA3AF] text-[10px] font-semibold uppercase tracking-wider">Support</p>
                <p className="text-[#A855F7] text-xs font-bold">Direct Team Handover</p>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default AIDataFinalCTA;
