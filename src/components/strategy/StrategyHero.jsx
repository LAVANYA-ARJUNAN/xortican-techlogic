import { useNavigate } from 'react-router-dom';
import Hero from '../../assets/strategy/main-hero.jpg';

const StrategyHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 w-full flex items-center justify-center overflow-hidden bg-[#120D24] border-b border-white/10">
      <div className="container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Content */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold tracking-[0.2em] uppercase mb-5">
            <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
            <span>Digital &amp; Product Strategy</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
            Clarity Before Code:{' '}
            <span className="heading-highlight text-[#A855F7]">Strategic Direction</span>
          </h1>

          <p className="max-w-xl mx-auto lg:mx-0 text-[#9CA3AF] text-base md:text-lg leading-relaxed mb-9">
            Xortican Technologies helps businesses align product vision, user workflows, and technology architecture before engineering begins—reducing rework and keeping digital investments focused on real outcomes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#A855F7] hover:bg-[#9333EA] text-white text-sm font-semibold rounded-full shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)] transition-all cursor-pointer"
            >
              Book Strategy Consultation →
            </button>

            <button
              type="button"
              onClick={() => navigate('/methods/design-thinking')}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#120D24] hover:bg-[#2D1B4E] hover:text-[#A855F7] border border-white/10 text-white text-sm font-semibold rounded-full transition-all cursor-pointer"
            >
              Explore Design Thinking
            </button>
          </div>
        </div>

        {/* Right Visual */}
        <div className="lg:col-span-5">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-[0_24px_60px_-15px_rgba(168,85,247,0.16)] bg-[#0B0816] p-3 sm:p-4">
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
