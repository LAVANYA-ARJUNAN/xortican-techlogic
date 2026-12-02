import { culturePillars } from '../../data/careersData';

const CareerValues = () => {
  return (
    <section id="culture" className="md:py-24 py-16 bg-[#050505] w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        
        {/* Header - Matching Home Page */}
        <div className="mb-16 md:mb-20 text-center">
          <h2 className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4">
            Culture & Ethos
          </h2>
          <h1 className="font-black text-white uppercase tracking-tight text-4xl md:text-5xl">
            Built For <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">Builders</span>
          </h1>
          <p className="mt-4 text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            We discarded legacy bureaucracy to create an engineering sanctuary where exceptional talent has the space and trust to build extraordinary software.
          </p>
        </div>

        {/* 2-Column Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {culturePillars.map((pillar) => (
            <div
              key={pillar.number}
              className="group relative bg-[#0C0C0C] border border-white/10 rounded-sm overflow-hidden hover:border-green-500/50 transition-colors duration-300 p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="inline-block px-3 py-1 rounded-full border border-green-500/30 bg-black/50 backdrop-blur-md text-green-400 text-[10px] font-bold uppercase tracking-widest">
                    {pillar.subtitle}
                  </span>
                  <span className="text-5xl font-black text-white/5 group-hover:text-green-500/15 transition-colors duration-300 select-none leading-none">
                    {pillar.number}
                  </span>
                </div>

                <h3 className="text-2xl font-black text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                  {pillar.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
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
