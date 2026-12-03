import HeroIllustration from '../../assets/home/hero-illustration.jpg';

const AboutHero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-white py-16 md:py-24 lg:py-28 border-b border-[#E8ECF3]">
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#EAF0FF] opacity-75 pointer-events-none"
      />

      <div className="relative z-10 container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-6">
              Our Identity
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-extrabold text-[#202B45] leading-[1.15] tracking-tight">
              Architects of{' '}
              <span className="text-[#5279D9]">Digital Impact</span>
            </h1>

            <p className="mt-6 text-[#667085] text-base md:text-lg max-w-xl leading-relaxed">
              At Xortican, we don&apos;t just build software. We engineer competitive advantages. From frontend precision to scalable architectures, we bridge the gap between complex challenges and elegant solutions.
            </p>

            {/* Stats Bar */}
            <div className="mt-10 grid grid-cols-3 gap-6 sm:gap-10 border-t border-[#E8ECF3] pt-8 w-full max-w-lg">
              {[
                { val: '2026', label: 'Founded' },
                { val: '100%', label: 'Commitment' },
                { val: 'GLOBAL', label: 'Reach' },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col">
                  <span className="text-2xl md:text-3xl font-extrabold text-[#202B45] tracking-tight">
                    {stat.val}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5279D9] mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-xl rounded-3xl bg-white border border-[#E8ECF3] shadow-[0_24px_60px_-15px_rgba(82,121,217,0.16)] p-3 sm:p-4 overflow-hidden">
              <img
                src={HeroIllustration}
                alt="Xortican Technologies Engineering Team"
                className="w-full h-auto rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
