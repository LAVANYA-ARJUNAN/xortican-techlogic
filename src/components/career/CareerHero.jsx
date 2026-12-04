import CareerHeroImg from '../../assets/strategy/career-hero.jpg';

const CareerHero = ({ onExploreRoles, onPitchProfile }) => {
  return (
    <section className="relative w-full overflow-hidden bg-white pt-4 pb-12 md:pt-5 md:pb-14 lg:pt-6 lg:pb-16 border-b border-[#E8ECF3]">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#E6F5FB] opacity-75 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F7F9FC] border border-[#E6F5FB] pointer-events-none"
      />

      <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF3E8] text-[#F28533] text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-[#F28533]" />
            <span>Careers At Xortican</span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#202B45] leading-[1.15] tracking-tight">
            Build Meaningful{' '}
            <span className="text-[#0894CC]">Digital Software</span>{' '}
            With Us
          </h1>

          <p className="mt-6 text-[#667085] text-base md:text-lg max-w-xl leading-relaxed">
            From our engineering studio in Gandhipuram, Coimbatore, Xortican Techlogic builds custom web applications, CRM/ERP platforms, UI/UX systems, and applied AI tools. Join a team that values clean craft and practical engineering.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
            <button
              type="button"
              onClick={onExploreRoles}
              className="px-8 py-3.5 cursor-pointer bg-[#0894CC] text-white font-semibold text-sm rounded-full hover:bg-[#0679A8] transition-colors shadow-[0_10px_25px_-5px_rgba(8,148,204,0.4)]"
            >
              Explore Open Roles →
            </button>

            <button
              type="button"
              onClick={onPitchProfile}
              className="px-8 py-3.5 cursor-pointer bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#E6F5FB] hover:text-[#0894CC] hover:border-[#0894CC]/30 transition-colors"
            >
              Pitch Your Profile
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-xl rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(8,148,204,0.16)] p-3 sm:p-4 overflow-hidden">
            <img
              src={CareerHeroImg}
              alt="Xortican Engineering Team Culture"
              className="w-full aspect-[16/10] rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerHero;
