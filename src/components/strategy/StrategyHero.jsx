import { useNavigate } from 'react-router-dom';
import Hero from '../../assets/strategy/main-hero.jpg';

const StrategyHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 w-full flex items-center justify-center overflow-hidden bg-white border-b border-[#E8ECF3]">
      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
        {/* Left Editorial Content */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold tracking-[0.2em] uppercase mb-5">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span>Digital &amp; Product Strategy</span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold text-[#202B45] tracking-tight leading-tight mb-6">
            Clarity Before Code:{' '}
            <span className="text-[#0894CC]">Strategic Direction</span>
          </h1>

          <p className="max-w-xl mx-auto lg:mx-0 text-[#667085] text-base md:text-lg leading-relaxed mb-9">
            Xortican Technologies helps businesses align product vision, user workflows, and technology architecture before engineering begins—reducing rework and keeping digital investments focused on real outcomes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 xl:gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-7 xl:px-8 py-3.5 bg-[#0894CC] hover:bg-[#0679A8] text-white text-sm font-semibold rounded-full shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)] transition-all cursor-pointer whitespace-nowrap"
            >
              Book Strategy Consultation →
            </button>

            <button
              type="button"
              onClick={() => navigate('/methods/design-thinking')}
              className="w-full sm:w-auto px-7 xl:px-8 py-3.5 bg-white hover:bg-[#E6F5FB] hover:text-[#0894CC] border border-[#E8ECF3] text-[#202B45] text-sm font-semibold rounded-full transition-all cursor-pointer whitespace-nowrap"
            >
              Explore Design Thinking
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(8,148,204,0.16)] bg-[#F7F9FC] p-3 sm:p-4">
            <img
              src={Hero}
              className="w-full aspect-[4/3] rounded-2xl object-cover object-center"
              alt="Xortican Technologies Digital Product Strategy Session"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default StrategyHero;
