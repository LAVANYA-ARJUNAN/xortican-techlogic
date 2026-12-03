import { culturePillars } from '../../data/careersData';

const CareerValues = () => {
  return (
    <section id="culture" className="py-16 md:py-24 bg-[#F7F9FC] w-full overflow-hidden border-b border-[#E8ECF3]">
      <div className="container">
        
        <div className="mb-14 md:mb-16 text-center max-w-2xl mx-auto">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-bold uppercase tracking-widest mb-4">
            Culture &amp; Ethos
          </span>
          <h2 className="font-bold text-[#202B45] tracking-tight text-3xl sm:text-4xl md:text-5xl">
            Built For <span className="text-[#5279D9]">Builders</span>
          </h2>
          <p className="mt-4 text-[#667085] text-base md:text-lg leading-relaxed">
            We discarded legacy bureaucracy to create an engineering sanctuary where exceptional talent has the space and trust to build extraordinary software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {culturePillars.map((pillar) => (
            <div
              key={pillar.number}
              className="group bg-white border border-[#E8ECF3] rounded-2xl hover:border-[#5279D9]/50 hover:shadow-[0_14px_34px_rgba(82,121,217,0.1)] transition-all duration-300 p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF0FF] text-[#5279D9] text-xs font-semibold">
                    {pillar.subtitle}
                  </span>
                  <span className="text-3xl font-bold text-[#EAF0FF] group-hover:text-[#5279D9]/40 transition-colors select-none leading-none">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#202B45] mb-3 group-hover:text-[#5279D9] transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-[#667085] text-sm leading-relaxed">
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
