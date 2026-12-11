import { culturePillars } from '../../data/careersData';

const CareerValues = () => {
  return (
    <section id="culture" className="py-16 md:py-24 bg-[#0B0816] w-full overflow-hidden border-b border-white/10">
      <div className="container">
        
        <div className="mb-14 md:mb-16 text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-[#22D3EE]" />
            <span>Work Culture &amp; Values</span>
          </span>
          <h2 className="font-bold text-white tracking-tight text-3xl sm:text-4xl md:text-5xl">
            How We Work at{' '}
            <span className="heading-highlight text-[#A855F7]">Xortican Techlogic</span>
          </h2>
          <p className="mt-4 text-[#9CA3AF] text-base md:text-lg leading-relaxed">
            We keep teams focused, collaborative, and close to real product decisions—giving engineers and designers room to do thoughtful work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {culturePillars.map((pillar) => (
            <div
              key={pillar.number}
              className="group bg-[#120D24] border border-white/10 rounded-2xl hover:border-[#A855F7]/50 hover:shadow-[0_14px_34px_rgba(168,85,247,0.1)] transition-all duration-300 p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-[#2D1B4E] text-[#A855F7] text-xs font-semibold">
                    {pillar.subtitle}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#16243B] text-[#22D3EE] text-xs font-bold tabular-nums">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#A855F7] transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-[#9CA3AF] text-sm leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CareerValues;
