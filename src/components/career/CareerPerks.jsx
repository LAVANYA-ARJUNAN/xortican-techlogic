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
    <section className="md:py-24 py-16 bg-[#050505] w-full overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-0">
        
        {/* Header */}
        <div className="mb-16 md:mb-20 text-center">
          <h2 className="text-xs font-bold tracking-[0.4em] text-green-500 uppercase mb-4">
            Total Rewards
          </h2>
          <h1 className="font-black text-white uppercase tracking-tight text-4xl md:text-5xl">
            Perks & <span className="text-transparent bg-clip-text bg-linear-to-r from-green-400 to-emerald-600">Benefits</span>
          </h1>
          <p className="mt-4 text-gray-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Comprehensive infrastructure, competitive upside, and holistic wellness support so you can focus purely on solving hard problems.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {perksAndBenefits.map((perk, index) => {
            const Icon = iconMap[perk.iconName] || Laptop;
            return (
              <div
                key={index}
                className="group relative bg-[#0C0C0C] border border-white/10 rounded-sm overflow-hidden hover:border-green-500/50 transition-colors duration-300 p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-sm bg-[#050505] border border-white/10 flex items-center justify-center text-green-400 group-hover:border-green-500/50 transition-colors duration-300">
                      <Icon size={22} />
                    </div>
                    <span className="text-5xl font-black text-white/5 group-hover:text-green-500/15 transition-colors duration-300 select-none leading-none">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black text-white mb-3 group-hover:text-green-400 transition-colors duration-300">
                    {perk.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed">
                    {perk.description}
                  </p>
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
