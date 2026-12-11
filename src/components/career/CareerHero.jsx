import CareerHeroImg from '../../assets/strategy/career-hero.jpg';
import { HeroReveal } from '../animations/Reveal';

const CareerHero = ({ onExploreRoles, onPitchProfile }) => {
  return (
    <section className="relative w-full overflow-hidden bg-[#120D24] pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 border-b border-white/10">
      <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <HeroReveal direction="down" delay={0.04} distance={18}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
              <span>Careers At Xortican</span>
            </div>
          </HeroReveal>

          <HeroReveal direction="up" delay={0.12} distance={24}>
            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-white leading-[1.15] tracking-tight">
              Build Meaningful{' '}
              <span className="heading-highlight text-[#A855F7]">Digital Software</span>{' '}
              With Us
            </h1>
          </HeroReveal>

          <HeroReveal direction="up" delay={0.22} distance={20}>
            <p className="mt-6 text-[#9CA3AF] text-base md:text-lg max-w-xl leading-relaxed">
              From our engineering studio in Gandhipuram, Coimbatore, Xortican Techlogic builds custom web applications, CRM/ERP platforms, UI/UX systems, and applied AI tools. Join a team that values clean craft and practical engineering.
            </p>
          </HeroReveal>

          <HeroReveal direction="up" delay={0.3} distance={18} className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
            <button
              type="button"
              onClick={onExploreRoles}
              className="px-8 py-3.5 cursor-pointer btn-gradient text-white font-semibold text-sm rounded-full transition-all hover:scale-[1.03] active:scale-[0.98]"
            >
              Explore Open Roles →
            </button>

            <button
              type="button"
              onClick={onPitchProfile}
              className="px-8 py-3.5 cursor-pointer bg-[#120D24] text-white font-semibold text-sm border border-white/10 rounded-full hover:bg-[#2D1B4E] hover:text-[#A855F7] hover:border-[#A855F7]/30 transition-colors"
            >
              Pitch Your Profile
            </button>
          </HeroReveal>
        </div>

        <HeroReveal direction="right" delay={0.16} className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-xl rounded-3xl bg-[#120D24] border border-white/10 shadow-[0_24px_60px_-15px_rgba(168,85,247,0.16)] p-3 sm:p-4 overflow-hidden">
            <img
              src={CareerHeroImg}
              alt="Xortican Engineering Team Culture"
              className="w-full aspect-[16/10] rounded-2xl object-cover"
            />
          </div>
        </HeroReveal>
      </div>
    </section>
  );
};

export default CareerHero;
