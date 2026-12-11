import AboutHeroImg from '../../assets/strategy/about-hero.png';
import { HeroReveal } from '../animations/Reveal';

const AboutHero = () => {
  const scrollToServices = () => {
    const el = document.getElementById('about-services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#120D24] pt-8 pb-12 sm:pt-10 md:pt-12 md:pb-14 lg:pt-14 lg:pb-16 border-b border-white/10">
      <div className="relative z-10 container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <HeroReveal direction="down" delay={0.04} distance={18}>
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-6">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
                <span>ABOUT XORTICAN TECHLOGIC</span>
              </div>
            </HeroReveal>

            <HeroReveal direction="up" delay={0.12} distance={24}>
              <h1 className="text-3xl sm:text-5xl xl:text-[52px] font-extrabold text-white leading-[1.15] tracking-tight">
                Coimbatore&apos;s Digital{' '}
                <span className="heading-highlight text-[#A855F7]">Product Engineering</span>{' '}
                &amp; Software Studio
              </h1>
            </HeroReveal>

            <HeroReveal direction="up" delay={0.22} distance={20}>
              <p className="mt-6 text-[#9CA3AF] text-base md:text-lg max-w-xl leading-relaxed">
                Operating from Gandhipuram, Coimbatore, Xortican Techlogic (Xortican Technologies) unites software architecture, UI/UX design, cloud engineering, and applied AI to build reliable digital products for modern businesses.
              </p>
            </HeroReveal>

            <HeroReveal direction="up" delay={0.3} distance={18} className="mt-8">
              <button
                type="button"
                onClick={scrollToServices}
                className="px-8 py-3.5 cursor-pointer btn-gradient text-white font-semibold text-sm rounded-full transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                Explore Our Services →
              </button>
            </HeroReveal>
          </div>

          <HeroReveal direction="right" delay={0.16} className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-xl rounded-3xl bg-[#120D24] border border-white/10 shadow-[0_24px_60px_-15px_rgba(168,85,247,0.16)] p-3 sm:p-4 overflow-hidden">
              <img
                src={AboutHeroImg}
                alt="Xortican Techlogic Engineering Team in Coimbatore"
                className="w-full aspect-[16/10] rounded-2xl object-cover"
              />
            </div>
          </HeroReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
