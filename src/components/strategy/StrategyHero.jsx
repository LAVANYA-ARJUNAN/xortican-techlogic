import { useNavigate } from 'react-router-dom';
import Hero from '../../assets/strategy/main-hero.jpg';

const StrategyHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-8 pb-14 md:pt-10 md:pb-16 lg:pt-12 lg:pb-20 w-full flex items-center justify-center overflow-hidden bg-white border-b border-[#E8ECF3]">
      {/* Soft Light-Blue Background Shapes */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#E6F5FB] rounded-full opacity-70 pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#E6F5FB]/60 rounded-full opacity-60 pointer-events-none" />

      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold tracking-[0.2em] uppercase mb-5">
            Strategic Framework
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#202B45] tracking-tight leading-tight mb-6">
            Defining The <span className="text-[#0894CC]">Digital Edge</span>
          </h1>

          <p className="max-w-xl mx-auto lg:mx-0 text-[#667085] text-base md:text-lg leading-relaxed mb-9">
            Architecting scalable solutions with precision engineering and market logic.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button
              type="button"
              onClick={() => navigate('/solutions')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#0894CC] hover:bg-[#0679A8] text-white text-sm font-semibold rounded-full shadow-sm transition-all cursor-pointer"
            >
              View Methodology →
            </button>

            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-[#E6F5FB] border border-[#E8ECF3] text-[#202B45] text-sm font-semibold rounded-full transition-all cursor-pointer"
            >
              Contact Expert
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden border border-[#E8ECF3] shadow-lg bg-[#F7F9FC] aspect-[4/3]">
            <img
              src={Hero}
              className="w-full h-full object-cover object-center"
              alt="Xortican Strategic Framework"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StrategyHero;
