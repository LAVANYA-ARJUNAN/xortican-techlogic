import { useNavigate } from 'react-router-dom';
import SolutionHeroImg from '../../assets/strategy/solution-hero.png';

const SolutionHero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative w-full overflow-hidden bg-[#120D24] pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 border-b border-white/10">
      <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
            Tailored Architecture
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-white leading-[1.15] tracking-tight">
            Precision{' '}
            <span className="heading-highlight text-[#A855F7]">Engineered</span>{' '}
            Solutions
          </h1>

          <p className="mt-6 text-[#9CA3AF] text-base md:text-lg max-w-xl leading-relaxed">
            From complex cloud infrastructure to bespoke enterprise software, we build the technical foundations that power industry leaders.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-8 py-3.5 cursor-pointer bg-[#A855F7] text-white font-semibold text-sm rounded-full hover:bg-[#9333EA] transition-colors shadow-[0_10px_25px_-5px_rgba(168,85,247,0.4)]"
            >
              Book a Consultation →
            </button>

            <button
              type="button"
              onClick={() => document.getElementById('solution-services')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-3.5 cursor-pointer bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] transition-colors"
            >
              Technical Specs
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-xl rounded-3xl bg-[#120D24] border border-white/10 shadow-[0_24px_60px_-15px_rgba(168,85,247,0.16)] p-3 sm:p-4 overflow-hidden">
            <img
              src={SolutionHeroImg}
              alt="Xortican Enterprise Solutions"
              className="w-full aspect-[16/10] rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionHero;
