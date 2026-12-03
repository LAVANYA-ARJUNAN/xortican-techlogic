import HeroIllustration from '../../assets/home/hero-illustration.jpg';

const CareerHero = ({ onExploreRoles, onPitchProfile }) => {
  return (
    <section className="relative w-full overflow-hidden bg-white py-16 md:py-24 lg:py-28 border-b border-[#E8ECF3]">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#EAF0FF] opacity-75 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F7F9FC] border border-[#EAF0FF] pointer-events-none"
      />

      <div className="relative z-10 container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-[#5279D9]" />
            <span>Careers At Xortican</span>
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#202B45] leading-[1.15] tracking-tight">
            Engineering{' '}
            <span className="text-[#5279D9]">The Next</span>{' '}
            Frontier
          </h1>

          <p className="mt-6 text-[#667085] text-base md:text-lg max-w-xl leading-relaxed">
            Xortican delivers high-performance software and strategic innovation. Join our team of architects, engineers, and designers shaping the digital landscape.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center lg:justify-start">
            <button
              type="button"
              onClick={onExploreRoles}
              className="px-8 py-3.5 cursor-pointer bg-[#5279D9] text-white font-semibold text-sm rounded-full hover:bg-[#3F66C5] transition-colors shadow-[0_10px_25px_-5px_rgba(82,121,217,0.4)]"
            >
              Explore Open Roles →
            </button>

            <button
              type="button"
              onClick={onPitchProfile}
              className="px-8 py-3.5 cursor-pointer bg-white text-[#202B45] font-semibold text-sm border border-[#E8ECF3] rounded-full hover:bg-[#EAF0FF] hover:text-[#5279D9] hover:border-[#5279D9]/30 transition-colors"
            >
              Pitch Your Profile
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-xl rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(82,121,217,0.16)] p-3 sm:p-4 overflow-hidden">
            <img
              src={HeroIllustration}
              alt="Xortican Engineering Team Culture"
              className="w-full h-auto rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerHero;
