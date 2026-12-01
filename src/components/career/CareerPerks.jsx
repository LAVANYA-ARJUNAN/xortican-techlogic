import { perksAndBenefits } from '../../data/careersData';
import { Laptop, Globe, Award, BookOpen, Coffee, Rocket } from 'lucide-react';

const iconMap = {
  Laptop,
  Globe,
  Award,
  BookOpen,
  Coffee,
  Rocket
};

const CareerPerks = () => {
  return (
    <section className="relative py-20 md:py-28 bg-[#070707] overflow-hidden border-t border-white/5">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-500/10 text-green-400 text-xs font-bold uppercase tracking-widest mb-4">
            Total Rewards // Investment in You
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white uppercase italic tracking-tight mb-6">
            ENGINEERED TO <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-white via-green-400 to-emerald-500">
              FUEL YOUR BEST WORK
            </span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            We provide comprehensive infrastructure, competitive financial upside, and holistic wellness support so you can concentrate purely on solving hard problems.
          </p>
        </div>

        {/* Perks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {perksAndBenefits.map((perk, index) => {
            const Icon = iconMap[perk.iconName] || Laptop;
            return (
              <div
                key={index}
                className="group relative p-8 bg-white/[0.02] border border-white/10 rounded-sm hover:border-green-500/50 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Icon badge */}
                  <div className="w-12 h-12 rounded-sm bg-black border border-white/10 flex items-center justify-center text-green-400 mb-6 group-hover:border-green-500/50 group-hover:scale-105 transition-all">
                    <Icon size={22} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-green-300 transition-colors">
                    {perk.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed font-light">
                    {perk.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                  <span className="uppercase tracking-widest">Benefit Included</span>
                  <span className="text-green-500">● Active</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default CareerPerks;
