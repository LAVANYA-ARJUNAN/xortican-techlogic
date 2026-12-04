import AboutHeroImg from '../../assets/strategy/about-hero.png';

const AboutHero = () => {
  const scrollToServices = () => {
    const el = document.getElementById('about-services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-white pt-24 pb-14 md:pt-28 md:pb-16 lg:pt-24 lg:pb-20 border-b border-[#E8ECF3]">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E6F5FB] opacity-75 pointer-events-none"
      />

      <div className="relative z-10 container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6">
              <span className="w-2 h-2 rounded-full bg-[#F28533]" />
              <span>ABOUT XORTICAN TECHLOGIC</span>
            </div>

            <h1 className="text-3xl sm:text-5xl xl:text-[52px] font-extrabold text-[#202B45] leading-[1.15] tracking-tight">
              Coimbatore&apos;s Digital{' '}
              <span className="text-[#0894CC]">Product Engineering</span>{' '}
              &amp; Software Studio
            </h1>

            <p className="mt-6 text-[#667085] text-base md:text-lg max-w-xl leading-relaxed">
              Operating from Gandhipuram, Coimbatore, Xortican Techlogic (Xortican Technologies) unites software architecture, UI/UX design, cloud engineering, and applied AI to build reliable digital products for modern businesses.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={scrollToServices}
                className="px-8 py-3.5 cursor-pointer bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
              >
                Explore Our Services →
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-xl rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(8,148,204,0.16)] p-3 sm:p-4 overflow-hidden">
              <img
                src={AboutHeroImg}
                alt="Xortican Techlogic Engineering Team in Coimbatore"
                className="w-full aspect-[16/10] rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
