import { useNavigate } from 'react-router-dom';
import DesignHeroImg from '../../assets/strategy/design-hero.jpg';
import UiuxImg from '../../assets/course/UIUX.jpg';

const DesignHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 w-full overflow-hidden bg-white border-b border-[#E8ECF3]">
      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 bg-[#FFF3E8] rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span className="text-[#F28533] text-xs font-bold tracking-[0.2em] uppercase">
              UI/UX &amp; Product Design Studio
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-extrabold text-[#202B45] tracking-tight leading-[1.12] mb-5">
            Human-Centered{' '}
            <span className="text-[#0894CC]">Visual Design</span>
          </h1>

          <p className="max-w-2xl mx-auto text-[#667085] text-base md:text-lg leading-relaxed mb-8">
            Xortican Technologies creates intuitive websites, Figma design systems, wireframes, and SaaS product interfaces that balance visual polish with effortless everyday usability.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/portfolio')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#0894CC] hover:bg-[#0679A8] text-white text-sm font-semibold rounded-full shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] transition-all cursor-pointer"
            >
              View Design Work →
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#E6F5FB] hover:text-[#0894CC] border border-[#E8ECF3] text-[#202B45] text-sm font-semibold rounded-full transition-all cursor-pointer"
            >
              Discuss a Design Project
            </button>
          </div>
        </div>

        {/* Visual Composition Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch max-w-5xl mx-auto">
          <div className="md:col-span-8 rounded-3xl overflow-hidden border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(8,148,204,0.16)] bg-white p-3">
            <img
              src={DesignHeroImg}
              className="w-full aspect-[16/10] rounded-2xl object-cover"
              alt="Xortican UI/UX Design Studio Collaboration"
            />
          </div>
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="rounded-3xl overflow-hidden border border-[#E8ECF3] bg-white p-3 shadow-xs flex-1">
              <img
                src={UiuxImg}
                className="w-full h-full min-h-[160px] rounded-2xl object-cover"
                alt="UI Interface Prototyping and Systems"
              />
            </div>
            <div className="p-5 rounded-2xl bg-[#F7F9FC] border border-[#E8ECF3] text-left">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#F28533] mb-1">
                Design Core
              </p>
              <p className="text-sm font-bold text-[#202B45]">
                Figma · Design Systems · Prototypes
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignHero;
